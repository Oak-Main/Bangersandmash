#!/usr/bin/env node
// Merges legacy 92 recipes, dual metric+US ingredient parser, UK FSA safety parity,
// deterministic passive-rest timing math, 4-slot Plate Systems, and Top-25 3-Stage checkpoints
// in 3 sequential validated batches (001-031, 032-062, 063-092) into src/data/recipes/*.json.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { RECIPE_META } from './catalog-taxonomy.mjs';
import { EDITORIAL_BATCH_1 } from './editorial-batch-1.mjs';
import { EDITORIAL_BATCH_2 } from './editorial-batch-2.mjs';
import { EDITORIAL_BATCH_3 } from './editorial-batch-3.mjs';
import { parseLegacyIngredients } from './parse-ingredients.mjs';
import { RecipeV2Schema, findBannedSlop, wordCount } from '../../src/schemas/recipe.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..', '..');
const OUT_DIR = path.join(ROOT, 'src', 'data', 'recipes');
const LEGACY = JSON.parse(fs.readFileSync(path.join(__dirname, 'legacy-extracted.json'), 'utf8'));

const ALL_EDITORIAL = {
  ...EDITORIAL_BATCH_1,
  ...EDITORIAL_BATCH_2,
  ...EDITORIAL_BATCH_3,
};

function parseYield(servingsRaw, title) {
  const s = String(servingsRaw || 'Serves 4');
  const m = s.match(/(\d+(?:\.\d+)?)/);
  const num = m ? parseFloat(m[1]) : 4;
  let unitLabel = 'servings';
  if (/crumpets/i.test(s)) unitLabel = 'crumpets';
  else if (/pasties/i.test(s)) unitLabel = 'pasties';
  else if (/squares/i.test(s)) unitLabel = 'squares';
  else if (/jars/i.test(s)) unitLabel = 'jars';
  else if (/ml\b/i.test(s)) unitLabel = 'ml';
  else if (/Makes\s+\d+\s+large\s+pie/i.test(s)) unitLabel = 'slices';
  else if (/Makes/i.test(s) && /oyster/i.test(title)) unitLabel = 'servings';
  else if (/Makes/i.test(s)) unitLabel = 'pieces';

  const isDrinkOrSoup = /soup|gravy|sauce|mulligatawny/i.test(title);
  const portionSizeMetric = isDrinkOrSoup ? '300 ml generous ladle' : /cake|tart|pudding|pie|crumble|sponge/i.test(title) ? '1 generous slice (~145 g)' : '1 generous pub portion (~280 g)';
  const portionSizeUs = isDrinkOrSoup ? '1 1/4 cups ladle' : /cake|tart|pudding|pie|crumble|sponge/i.test(title) ? '1 generous slice (~5 oz)' : '1 generous pub portion (~10 oz)';
  return {
    baseServings: num === 600 ? 4 : num,
    unitLabel: num === 600 ? 'portions (150 ml each)' : unitLabel,
    portionSizeMetric,
    portionSizeUs,
    scaleMultipliers: [0.5, 1, 2, 3],
  };
}

function detectAllergens(ingredientsText, title, fsaMeta) {
  const txt = `${title} ${ingredientsText}`.toLowerCase();
  const a = new Set();
  if (/flour|bread|pastry|bap|crumb|oat|barley|cracker|digestive|biscuit|yeast/.test(txt)) a.add('Gluten');
  if (/butter|milk|cream|cheddar|cheese|yogurt|caerphilly|stilton|custard|milk\b/.test(txt)) a.add('Dairy');
  if (/\begg|yolk|meringue|mayonnaise/.test(txt)) a.add('Eggs');
  if (/mustard/.test(txt)) a.add('Mustard');
  if (/celery/.test(txt)) a.add('Celery');
  if (/haddock|cod|hake|sole|salmon|kipper|mackerel|eel|worcestershire|anchovy/.test(txt)) a.add('Fish');
  if (/prawn|scampi|langoustine|shrimp|crab/.test(txt)) a.add('Crustaceans');
  if (/oyster/.test(txt)) a.add('Molluscs');
  if (/almond|marzipan/.test(txt)) a.add('Tree Nuts (Almonds)');
  if (/vinegar|ale|stout|wine|sherry|brandy|cider|lager/.test(txt)) a.add('Sulphites');
  if (fsaMeta?.requiresOffalTemp) a.add('Offal (Consume Cooked >= 70 °C/2 min)');
  return [...a];
}

function buildTemperatures(legacyRec, meta, edit) {
  const temps = [];
  if (legacyRec.oven && typeof legacyRec.oven === 'object') {
    temps.push({
      label: 'Primary Oven Baking Temperature',
      celsius: legacyRec.oven.c,
      fanCelsius: legacyRec.oven.fan,
      fahrenheit: legacyRec.oven.f,
      gasMark: legacyRec.oven.gas ? `Gas ${legacyRec.oven.gas}` : undefined,
      note: 'Preheat oven 15 minutes early; fan temperatures read 20 °C lower than conventional static heat.',
    });
  }
  const fullText = `${edit.spoSummary} ${edit.steps.map((s) => s.instruction).join(' ')}`;
  if (/75\s*°C/.test(fullText) || meta.fsaPork) {
    if (meta.fsaOffal) {
      temps.push({
        label: 'UK FSA Safe Offal & Liver Core Hold',
        celsius: 70,
        fahrenheit: 158,
        note: 'Verify thickest core holds at least 70 °C (158 °F) for 2 full minutes using a clean food thermometer.',
      });
    } else if (legacyRec.slug === 'roast-goose') {
      temps.push({
        label: 'UK FSA Four-Point Poultry & Stuffing Target',
        celsius: 74,
        fahrenheit: 165,
        note: 'Verify thickest breast, innermost thigh, wing away from bone, and stuffing centre all hit 74 °C (165 °F) BEFORE 30-min rest.',
      });
    } else if (legacyRec.slug === 'roast-lamb-mint') {
      temps.push({
        label: 'UK FSA Pierced Roast Lamb Core Verification',
        celsius: 70,
        fahrenheit: 158,
        note: 'Because garlic slits pierce raw muscle, verify multiple places away from bone hold >= 70 °C (158 °F) for 2 minutes.',
      });
    } else if (/74\s*°C/.test(fullText)) {
      temps.push({
        label: 'UK FSA Poultry Safety Target',
        celsius: 74,
        fahrenheit: 165,
        note: 'Confirm deepest poultry muscle clear of bone reaches 74 °C (165 °F) before resting.',
      });
    } else {
      temps.push({
        label: 'UK FSA Pork Sausage & Pudding Core Target',
        celsius: 75,
        fahrenheit: 167,
        note: 'Confirm centre core reaches 75 °C (167 °F) for 30s (or 70 °C held 2 min); start bangers slow at 155 °C (310 °F) unpricked.',
      });
    }
  }
  if (/180\s*°C\s*\/\s*355|190\s*°C\s*\/\s*375|170\s*°C\s*\/\s*340/.test(fullText) && !legacyRec.oven) {
    temps.push({
      label: 'Two-Stage Oil Frying Temperature',
      celsius: legacyRec.slug === 'scotch-egg' ? 170 : 190,
      fahrenheit: legacyRec.slug === 'scotch-egg' ? 340 : 375,
      note: legacyRec.slug === 'scotch-egg' ? 'Hold crisp steady 170 °C so sausagemeat reaches 75 °C without hardening yolk.' : 'Blanch chips 130 °C (265 °F) first, rest, then finish crisp at 190 °C (375 °F).',
    });
  }
  if (temps.length === 0) {
    const isCold = (meta.cookMinutesOverride ?? legacyRec.cookMin ?? 0) === 0;
    temps.push(
      isCold
        ? {
            label: 'Chilled Prep & Serving Temperature',
            celsius: 4,
            fahrenheit: 39,
            note: 'Hold raw shellfish/dairy cold at <= 4 °C until service; temper aged cheeses to 18 °C (65 °F).',
          }
        : {
            label: 'Stovetop Pan & Simmer Control',
            celsius: 98,
            fahrenheit: 208,
            note: 'Maintain steady gentle hob heat avoiding hard scorching unless actively caramelising.',
          },
    );
  }
  return temps;
}

function buildFsaSafety(slug, meta, edit) {
  const fullText = `${edit.spoSummary} ${edit.steps.map((s) => s.instruction).join(' ')}`;
  if (slug === 'roast-lamb-mint') {
    return {
      requiresPorkOrPoultryTemp: true,
      requiresOffalTemp: false,
      requiresRestWindow: true,
      coreTempRule: 'Studded bone-in roast leg must reach at least 70 °C (158 °F) held for 2 continuous minutes across multiple pierced spots away from the femur bone, checked with a calibrated thermometer before resting 20 min.',
      storageAndReheatRule: 'Chill leftovers within 90 minutes at <= 4 °C for up to 3 days; reheat piping hot to >= 75 °C throughout once only.',
    };
  }
  if (slug === 'liver-onions-bacon' || slug === 'chicken-liver-pate') {
    return {
      requiresPorkOrPoultryTemp: true,
      requiresOffalTemp: true,
      requiresRestWindow: true,
      coreTempRule: 'All liver/offal cuts must reach 70 °C (158 °F) in the thickest centre and hold there for 2 minutes verified by food thermometer—colour and surface searing alone do not prove safe cooking.',
      storageAndReheatRule: slug === 'chicken-liver-pate' ? 'Keep pâté covered beneath clarified butter seal <= 4 °C for up to 4 days; never freeze emulsion.' : 'Serve liver freshly cooked; chill cooked leftovers <= 4 °C within 90 min and reheat piping >= 75 °C once.',
    };
  }
  if (slug === 'roast-goose') {
    return {
      requiresPorkOrPoultryTemp: true,
      requiresOffalTemp: false,
      requiresRestWindow: true,
      coreTempRule: 'Before beginning the mandatory 30-minute foil rest, check four separate points with a clean food thermometer: thickest breast, innermost thigh, innermost wing away from bone, and stuffing centre—each must hit >= 74 °C (165 °F).',
      storageAndReheatRule: 'Strip carved leftover meat cleanly within 90 minutes, refrigerate <= 4 °C up to 3 days, and reheat piping >= 75 °C.',
    };
  }
  if (meta.fsaOffal) {
    return {
      requiresPorkOrPoultryTemp: true,
      requiresOffalTemp: true,
      requiresRestWindow: true,
      coreTempRule: 'Braised ox/lamb kidney fillings must be held at or above 70 °C (158 °F) for 2 minutes (standard 90+ min braise passes this easily) prior to cooling cleanly under cold pie lids.',
      storageAndReheatRule: 'Refrigerate cooled pies below 4 °C within 90 min; reheat whole wedges piping hot >= 75 °C inside 200 °C oven.',
    };
  }
  if (meta.fsaPork || /74\s*°C|75\s*°C/.test(fullText)) {
    const isPoultry = /chicken|tikka|hunters|mulligatawny/i.test(slug);
    return {
      requiresPorkOrPoultryTemp: true,
      requiresOffalTemp: false,
      requiresRestWindow: true,
      coreTempRule: isPoultry
        ? 'UK FSA & food-safety standard: probe thickest poultry muscle away from bone to >= 74 °C (165 °F) / 75 °C prior to resting and serving.'
        : 'UK FSA Pork & Sausage Standard: probe sausage or pork core to >= 75 °C (167 °F) for 30s (or 70 °C / 2 min) with zero pink juices, then honour rest window.',
      storageAndReheatRule: 'Cool uneaten meat briskly within 90 minutes, store refrigerated <= 4 °C up to 3 days, and reheat steaming >= 75 °C throughout once.',
    };
  }
  return {
    requiresPorkOrPoultryTemp: false,
    requiresOffalTemp: false,
    requiresRestWindow: true,
    coreTempRule: /oyster|crab|prawn|shrimp|sole|haddock|kipper|eel|mackerel/i.test(slug)
      ? 'Keep fresh fish/shellfish chilled <= 4 °C prior to cooking or shucking; serve dressed shellfish immediately over ice and verify cooked reheated fish reaches >= 75 °C.'
      : 'Use British Lion-marked (or pasteurised abroad) eggs for runny/no-cook yolks, observe all pastry/soak chill times at <= 4 °C, and reheat baked left-overs >= 75 °C.',
    storageAndReheatRule: 'Follow make-ahead rest & chill windows strictly; refrigerate cooked portions below 4 °C within 90 minutes and reheat steaming throughout once.',
  };
}

// Track flagship index and verify exact counts
const allSlugs = new Set(LEGACY.recipes.map((r) => r.slug));
let flagshipCount = 0;
for (const [slug, m] of Object.entries(RECIPE_META)) {
  if (!allSlugs.has(slug)) throw new Error(`Unknown slug in RECIPE_META: ${slug}`);
  if (m.flagship) flagshipCount++;
  for (const ps of m.pairedSlugs) {
    if (!allSlugs.has(ps)) throw new Error(`Invalid pairedSlug ${ps} on ${slug}`);
  }
}
if (allSlugs.size !== 92) throw new Error(`Expected 92 legacy recipes, got ${allSlugs.size}`);
if (flagshipCount !== 25) throw new Error(`Expected 25 flagships (75 plates), found ${flagshipCount}`);

fs.mkdirSync(OUT_DIR, { recursive: true });
for (const f of fs.readdirSync(OUT_DIR)) {
  if (f.endsWith('.json')) fs.unlinkSync(path.join(OUT_DIR, f));
}

const batches = [
  { name: 'batch_1_001_031', items: LEGACY.recipes.slice(0, 31) },
  { name: 'batch_2_032_062', items: LEGACY.recipes.slice(31, 62) },
  { name: 'batch_3_063_092', items: LEGACY.recipes.slice(62, 92) },
];

const missionPath = path.join(ROOT, 'MISSION_STATE.json');
const mission = fs.existsSync(missionPath) ? JSON.parse(fs.readFileSync(missionPath, 'utf8')) : {};
mission.recipeBatches = mission.recipeBatches || {};

let totalValidated = 0;
let totalCheckpoints = 0;
const failureLog = [];

for (const batch of batches) {
  let batchOk = 0;
  for (const raw of batch.items) {
    const slug = raw.slug;
    const meta = RECIPE_META[slug];
    const edit = ALL_EDITORIAL[slug];
    if (!meta || !edit) {
      throw new Error(`Missing RECIPE_META or editorial block for ${slug}`);
    }

    const prepMinutes = Math.max(1, raw.prepMin || 5);
    const cookMinutes = meta.cookMinutesOverride !== undefined ? meta.cookMinutesOverride : Math.max(0, raw.cookMin ?? 0);
    const passiveMinutes = Math.max(1, meta.passiveMinutes);
    const totalMinutes = prepMinutes + cookMinutes + passiveMinutes;

    const ingredients = parseLegacyIngredients(raw.ingredients);
    const ingFlatText = ingredients.flatMap((g) => g.items.map((i) => `${i.item} ${i.prepNote}`)).join(' ');
    const fsaSafety = buildFsaSafety(slug, meta, edit);

    const visualCheckpoints = meta.flagship
      ? meta.checkpoints.map((c, idx) => {
          totalCheckpoints++;
          const stageNum = idx + 1;
          return {
            stageNumber: stageNum,
            stageLabel: c.stageLabel,
            tempC: c.tempC,
            tempF: c.tempF,
            textureCue: c.textureCue,
            imageAvif: `/images/process/${slug}-s${stageNum}.avif`,
            imageWebp: `/images/process/${slug}-s${stageNum}.webp`,
            alt: `${raw.title} Stage ${stageNum} (${c.stageLabel}): ${c.textureCue}`,
          };
        })
      : undefined;

    const recObj = {
      id: meta.id,
      slug,
      status: 'published',
      titleEn: raw.title,
      titleRegional: `${meta.countyOrigin.split('(')[0].trim()} · ${raw.era || 'English Classic'}`,
      pronunciationEn: meta.pronunciationEn,
      speechLang: 'en-GB',
      etymologyNote: meta.etymologyNote,
      spoSummary: edit.spoSummary,
      headnote: edit.headnote,
      course: meta.course,
      legacyCollection: raw.category,
      region: meta.region,
      countyOrigin: meta.countyOrigin,
      era: raw.era || 'English Classic',
      difficulty: raw.difficulty || 'Easy',
      dietaryTags: meta.dietaryTags || [],
      allergens: detectAllergens(ingFlatText, raw.title, fsaSafety),
      timings: {
        prepMinutes,
        cookMinutes,
        passiveMinutes,
        restSummary: meta.restSummary,
        totalMinutes,
      },
      temperatures: buildTemperatures(raw, meta, edit),
      yield: parseYield(raw.servings, raw.title),
      ingredients,
      steps: edit.steps.map((s, idx) => ({
        stepNumber: idx + 1,
        phaseTitle: s.phaseTitle,
        instruction: s.instruction,
        ...(s.timerMinutes ? { timerMinutes: s.timerMinutes } : {}),
        sensoryCue: s.sensoryCue,
      })),
      troubleshooting: edit.troubleshooting,
      chefTips: edit.chefTips,
      fsaSafety,
      ...(meta.plateSystem ? { plateSystem: meta.plateSystem } : {}),
      ...(meta.butcherSpecKey ? { butcherSpecKey: meta.butcherSpecKey } : {}),
      ...(visualCheckpoints ? { visualCheckpoints } : {}),
      pairedRecipeSlugs: meta.pairedSlugs,
      substitutionLimits: edit.substitutionLimits,
      media: {
        hero16x9: `/images/recipes/${slug}-16x9.avif`,
        hero16x9Webp: `/images/recipes/${slug}-16x9.webp`,
        card4x3: `/images/recipes/${slug}-4x3.avif`,
        card4x3Webp: `/images/recipes/${slug}-4x3.webp`,
        square1x1: `/images/recipes/${slug}-1x1.webp`,
        ogCard: `/images/og/${slug}.webp`,
        width: 1200,
        height: 675,
        alt: `${raw.title} plated warm on a traditional English stoneware dish`,
        license: 'Original Photographic Archive / Bangers & Mash Editorial',
        creator: 'Oak & Main Developers LLC',
        sourceUrl: `https://bangersandmash.uk/recipe/${slug}`,
        attributionRequired: false,
        attributionText: '',
      },
      datePublished: '2026-10-01',
      dateModified: '2026-12-14',
    };

    const slopHits = findBannedSlop(JSON.stringify(recObj));
    if (slopHits.length) {
      failureLog.push(`${slug}: BANNED SLOP DETECTED -> ${slopHits.join(', ')}`);
      continue;
    }

    const parsed = RecipeV2Schema.safeParse(recObj);
    if (!parsed.success) {
      const wc = wordCount(recObj.headnote);
      failureLog.push(
        `${slug} (headnote words=${wc}): ${parsed.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join(' | ')}`,
      );
      continue;
    }

    fs.writeFileSync(path.join(OUT_DIR, `${slug}.json`), JSON.stringify(parsed.data, null, 2));
    batchOk++;
    totalValidated++;
  }
  mission.recipeBatches[batch.name] = batchOk === batch.items.length ? 'COMPLETED' : `PARTIAL_${batchOk}/${batch.items.length}`;
  console.log(`Validated ${batch.name}: ${batchOk}/${batch.items.length}`);
}

mission.publishedRecipeCount = totalValidated;
mission.quarantinedStubCount = 0;
mission.currentPhase = totalValidated === 92 ? 'PHASE_2_MEDIA_AND_PLATES' : 'PHASE_1_ENRICHMENT_FIXES';
fs.writeFileSync(missionPath, JSON.stringify(mission, null, 2));

if (failureLog.length) {
  console.error(`\nFAILURES (${failureLog.length}):\n` + failureLog.join('\n'));
  process.exit(1);
}
console.log(`\nALL 92 RECIPES VALIDATED CLEANLY (${totalValidated}/92, ${totalCheckpoints} Top-25 process checkpoints).`);
