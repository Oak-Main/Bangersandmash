#!/usr/bin/env node
// Gate 1 Strict Validator (Bangers & Mash v2.2.0-gm):
// Validates 92 recipes (Zod schema, deterministic passive-rest parity, UK FSA rules, dual units),
// anti-slop ban across recipes + guides + glossary + butcher specs, 54 glossary terms,
// and local media-manifest AAA contrast + byte budgets (zero third-party hotlinks).

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { RecipeV2Schema, findBannedSlop } from '../src/schemas/recipe.ts';
import { GLOSSARY_TERMS } from '../src/data/glossary.ts';
import { COURSE_HUBS, REGION_HUBS, REGIONAL_BLUEPRINTS, LEGACY_COLLECTIONS } from '../src/data/guides.ts';
import { BUTCHER_AND_MARKET_SPECS } from '../src/data/butcher-and-market-specs.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const REC_DIR = path.join(ROOT, 'src', 'data', 'recipes');
const PUB_IMG = path.join(ROOT, 'public');
const MANIFEST_PATH = path.join(ROOT, 'data', 'media-manifest.json');

const strict = process.argv.includes('--strict');
const files = fs.readdirSync(REC_DIR).filter((f) => f.endsWith('.json')).sort();

const publishedSlugs = new Set();
const publishedRecipes = [];
const quarantined = [];
const errors = [];

for (const file of files) {
  const full = path.join(REC_DIR, file);
  const raw = JSON.parse(fs.readFileSync(full, 'utf8'));
  if (raw.status === 'draft') {
    quarantined.push(raw.slug || file);
    continue;
  }

  const parsed = RecipeV2Schema.safeParse(raw);
  if (!parsed.success) {
    errors.push(`${file}: ${parsed.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join(' | ')}`);
    continue;
  }

  const rec = parsed.data;
  const slop = findBannedSlop(JSON.stringify(rec));
  if (slop.length) {
    errors.push(`${file}: BANNED SLOP (${slop.join(', ')})`);
    continue;
  }

  // Dual measurement & zero hotlink audit
  for (const grp of rec.ingredients) {
    for (const item of grp.items) {
      if (!(item.metricQty > 0) || !(item.usQty > 0) || !item.metricUnit || !item.usUnit) {
        errors.push(`${file}: incomplete dual unit on ingredient "${item.item}"`);
      }
    }
  }

  for (const [k, v] of Object.entries(rec.media)) {
    if (typeof v === 'string' && /^https?:\/\//i.test(v) && k !== 'sourceUrl') {
      errors.push(`${file}: prohibited third-party hotlink in media.${k}: ${v}`);
    }
    if ((k === 'hero16x9' || k === 'hero16x9Webp' || k === 'card4x3' || k === 'card4x3Webp' || k === 'square1x1' || k === 'ogCard') && typeof v === 'string') {
      const diskPath = path.join(PUB_IMG, v.replace(/^\//, ''));
      if (strict && !fs.existsSync(diskPath)) {
        errors.push(`${file}: missing local image file ${diskPath}`);
      }
    }
  }

  if (rec.visualCheckpoints) {
    for (const cp of rec.visualCheckpoints) {
      for (const field of ['imageAvif', 'imageWebp']) {
        const diskPath = path.join(PUB_IMG, cp[field].replace(/^\//, ''));
        if (strict && !fs.existsSync(diskPath)) {
          errors.push(`${file}: missing process plate ${diskPath}`);
        }
      }
    }
  }

  publishedSlugs.add(rec.slug);
  publishedRecipes.push(rec);
}

// Verify cross-links across published recipes, guides, butcher specs, and glossary
for (const rec of publishedRecipes) {
  for (const ps of rec.pairedRecipeSlugs) {
    if (!publishedSlugs.has(ps)) errors.push(`${rec.slug}: dangling pairedRecipeSlug "${ps}"`);
  }
  if (rec.plateSystem) {
    for (const key of ['mashSlug', 'gravySlug', 'sideCutSlug']) {
      if (!publishedSlugs.has(rec.plateSystem[key])) errors.push(`${rec.slug}: dangling plateSystem.${key} "${rec.plateSystem[key]}"`);
    }
  }
}

for (const term of GLOSSARY_TERMS) {
  const slop = findBannedSlop(`${term.termEn} ${term.termLocal || ''} ${term.definition} ${term.expatTakeaway}`);
  if (slop.length) errors.push(`Glossary term "${term.slug}": BANNED SLOP (${slop.join(', ')})`);
  if (!term.termEn || !term.definition || term.definition.length < 30) {
    errors.push(`Glossary term "${term.slug}": missing termEn or definition`);
  }
  for (const rs of term.relatedRecipeSlugs) {
    if (!publishedSlugs.has(rs)) errors.push(`Glossary term "${term.slug}": dangling recipe link "${rs}"`);
  }
}
if (GLOSSARY_TERMS.length < 50) errors.push(`Glossary requires >=50 entries, got ${GLOSSARY_TERMS.length}`);

for (const obj of [...COURSE_HUBS, ...REGION_HUBS, ...REGIONAL_BLUEPRINTS, ...LEGACY_COLLECTIONS, ...BUTCHER_AND_MARKET_SPECS]) {
  const slop = findBannedSlop(JSON.stringify(obj));
  if (slop.length) errors.push(`Guide/Spec "${obj.slug || obj.id || obj.key}": BANNED SLOP (${slop.join(', ')})`);
}

let processPlates = 0;
for (const r of publishedRecipes) processPlates += r.visualCheckpoints ? r.visualCheckpoints.length : 0;
if (processPlates < 75) errors.push(`Expected >=75 Top-25 visual checkpoints, got ${processPlates}`);

if (strict) {
  if (!fs.existsSync(MANIFEST_PATH)) {
    errors.push('Missing data/media-manifest.json (run npm run generate:media first)');
  } else {
    const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
    if (manifest.minContrastRatio < 7.0) errors.push(`Contrast below WCAG AAA 7.0:1 (${manifest.minContrastRatio})`);
    if (manifest.maxOgBytes > 110 * 1024) errors.push(`OG card budget > 110 KB (${manifest.maxOgBytes})`);
    if (manifest.maxPlateAvif > 40 * 1024 || manifest.maxPlateWebp > 40 * 1024) {
      errors.push(`Process plate budget > 40 KB (AVIF ${manifest.maxPlateAvif} / WebP ${manifest.maxPlateWebp})`);
    }
    if (manifest.maxHeroBytes > 120 * 1024) errors.push(`Hero image budget > 120 KB (${manifest.maxHeroBytes})`);
  }
}

if (errors.length) {
  console.error(`GATE 1 FAILED (${errors.length} errors):\n- ` + errors.join('\n- '));
  process.exit(1);
}

console.log(
  `GATE 1 PASSED: ${publishedRecipes.length}/92 published recipes (${quarantined.length} quarantined), ` +
    `${processPlates} process plates, ${GLOSSARY_TERMS.length} glossary terms, 0 slop, 0 hotlinks, passive-rest & UK FSA verified.`,
);
