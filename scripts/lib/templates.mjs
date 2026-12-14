// Shared Zero-CLS HTML shell, Recipe Cards, Potato Mash & Sausage-Gravy Micro-Tools,
// 5 Mandatory CITABLE Sections, 18-Chip Reverse-Pantry Matcher, and 5-Aisle Grocery Normaliser (v2.2.0-gm).

import {
  COURSE_HUBS,
  LEGACY_COLLECTIONS,
  REGION_HUBS,
  POTATO_CULTIVARS,
  MASH_STYLES,
  SAUSAGE_GRAVY_PAIRS,
} from '../../src/data/guides.ts';
import { BUTCHER_AND_MARKET_SPECS } from '../../src/data/butcher-and-market-specs.ts';
import {
  renderPotatoRicingPhysicsSvg,
  renderOnionCaramelisationCurveSvg,
  renderRegionalStampSvg,
  renderCalloutIconSvg,
} from '../../src/components/svg-diagrams.ts';

export const SITE = {
  name: 'Bangers & Mash',
  origin: 'https://bangersandmash.uk',
  entity: 'Oak & Main Developers LLC',
  email: process.env.PUBLIC_CONTACT_EMAIL || process.env.LEGAL_CONTACT_EMAIL || 'contact@bangersandmash.uk',
  postalAddress: '1223 Cleveland Ave, Suite 200, San Diego, CA 92103, United States',
  adsEnabled: process.env.PUBLIC_MONETIZATION_ADS === 'true',
};

export const COURSE_BY_SLUG = new Map(COURSE_HUBS.map((c) => [c.slug, c]));
export const COLLECTION_BY_ID = new Map(LEGACY_COLLECTIONS.map((c) => [c.id, c]));
export const REGION_BY_SLUG = new Map(REGION_HUBS.map((r) => [r.slug, r]));

export const esc = (s) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

export const normalizeSearch = (s) =>
  String(s ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

export function fmtNum(val) {
  if (!Number.isFinite(val)) return '';
  if (Math.abs(val - Math.round(val)) < 0.04) return String(Math.round(val));
  const fracs = [[0.25, '1/4'], [0.33, '1/3'], [0.5, '1/2'], [0.67, '2/3'], [0.75, '3/4']];
  const whole = Math.floor(val);
  const rem = val - whole;
  for (const [f, label] of fracs) {
    if (Math.abs(rem - f) < 0.07) return whole > 0 ? `${whole} ${label}` : label;
  }
  return String(Math.round(val * 10) / 10);
}

export function fmtDualIngredient(it) {
  const m = `${fmtNum(it.metricQty)} ${it.metricUnit}`.trim();
  const u = `${fmtNum(it.usQty)} ${it.usUnit}`.trim();
  return m === u ? m : `${m} (${u})`;
}

export function fmtMinutes(mins) {
  if (!mins) return '0 min';
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if (h && m) return `${h} hr ${m} min`;
  if (h) return `${h} hr`;
  return `${m} min`;
}

export function renderPicture({ avif, webp, width, height, alt, eager = false, className = '' }) {
  const loadingAttr = eager ? 'loading="eager" fetchpriority="high"' : 'loading="lazy" decoding="async"';
  return `<picture${className ? ` class="${className}"` : ''}>
  <source srcset="${esc(avif)}" type="image/avif">
  <source srcset="${esc(webp)}" type="image/webp">
  <img src="${esc(webp)}" alt="${esc(alt)}" width="${width}" height="${height}" ${loadingAttr}>
</picture>`;
}

export function renderRecipeCard(rec) {
  const col = COLLECTION_BY_ID.get(rec.legacyCollection);
  const regionMeta = REGION_BY_SLUG.get(rec.region);
  const searchBlob = normalizeSearch(
    `${rec.titleEn} ${rec.titleRegional} ${regionMeta?.title || rec.region} ${rec.countyOrigin} ${col?.label || ''} ${rec.dietaryTags.join(' ')}`,
  );
  return `<li data-recipe-card data-course="${esc(rec.course)}" data-collection="${esc(rec.legacyCollection)}" data-region="${esc(rec.region)}" data-minutes="${rec.timings.totalMinutes}" data-search="${esc(searchBlob)}">
  <a class="recipe-card" href="/recipe/${rec.slug}">
    <div class="recipe-card__media">
      ${renderPicture({
        avif: rec.media.card4x3,
        webp: rec.media.card4x3Webp,
        width: 800,
        height: 600,
        alt: rec.media.alt,
        eager: false,
      })}
    </div>
    <div class="recipe-card__body">
      <div class="recipe-card__head-row">
        <span class="recipe-card__kicker">${esc(col?.label || rec.course)} · ${esc(rec.countyOrigin)}</span>
        ${renderRegionalStampSvg(rec.region, 36)}
      </div>
      <h3 class="recipe-card__title">${esc(rec.titleEn)}</h3>
      <span class="recipe-card__en">${esc(rec.timings.restSummary)}</span>
      <div class="recipe-card__meta tabular">
        <span>Prep ${rec.timings.prepMinutes}m · Cook ${rec.timings.cookMinutes}m · Rest ${rec.timings.passiveMinutes}m</span>
        <span>${esc(fmtMinutes(rec.timings.totalMinutes))}</span>
      </div>
    </div>
  </a>
</li>`;
}

// ---------------- Micro-Tool A: Potato Cultivar Mash Physics & Dairy Ratio Calculator ----------------

export function renderMashCalculatorWidget() {
  return `<section class="micro-tool" data-mash-calc aria-labelledby="mash-calc-heading">
  <span class="index-card__eyebrow">${renderCalloutIconSvg('ponto')} Micro-Tool A · Potato Cultivar Mash Physics &amp; Dairy Ratio Calculator</span>
  <h2 id="mash-calc-heading" style="margin:2px 0 6px;font-size:23px">Dial In Butter, Warm Milk &amp; 4-Min Steam-Dry Mash Physics</h2>
  <p style="margin:0 0 10px;font-size:14.5px;color:var(--ink-secondary)">Select UK floury or North American cultivar blend, pub mash style, and peeled potato weight. Uses deterministic cold-salted boiling water (1.2%), a 4-minute steam-dry rest, and butter-before-milk extrusion.</p>
  <form data-mash-form toolname="calculate_mash_cultivar_ratios" tooldescription="Calculate boiling salt, 4-min steam-dry rest, cold butter grams/oz, and warm milk ml/cups for British pub mash by cultivar and weight">
    <div class="micro-tool__controls">
      <label>Potato Cultivar
        <select data-mash-cultivar name="cultivar" toolparamdescription="Potato variety: maris-piper, king-edward, russet-yukon-blend, or yukon-gold">
          ${Object.entries(POTATO_CULTIVARS).map(([k, v]) => `<option value="${k}">${esc(v.name)}</option>`).join('')}
        </select>
      </label>
      <label>Mash Style
        <select data-mash-style name="style" toolparamdescription="Pub mash architecture: classic-pub, pomme-puree, mustard-horseradish, champ, colcannon, or dairy-free-olive">
          ${Object.entries(MASH_STYLES).map(([k, v]) => `<option value="${k}">${esc(v.label)}</option>`).join('')}
        </select>
      </label>
      <label>Peeled Potato Weight (g)
        <input type="number" min="400" max="3500" step="100" value="1000" data-mash-weight name="potatoGrams" toolparamdescription="Raw peeled potato weight in grams (400 to 3500)">
      </label>
    </div>
    <button type="submit" class="btn btn--primary">Recalculate Mash Physics</button>
  </form>
  <div class="calc-output" data-mash-output aria-live="polite">
    <div class="calc-metrics tabular">
      <div class="calc-metric"><strong>17 min + 4 min dry</strong><span>Boil &amp; Steam-Dry Window</span></div>
      <div class="calc-metric"><strong>120 g (4.2 oz)</strong><span>Cold Diced Butter (Fold First)</span></div>
      <div class="calc-metric"><strong>140 ml (0.58 cups)</strong><span>Warm Whole Milk / Cream</span></div>
      <div class="calc-metric"><strong>1.8 L / 22 g salt</strong><span>1.2% Cold Salted Water</span></div>
    </div>
  </div>
</section>`;
}

// ---------------- Micro-Tool B: Sausage-to-Gravy Pairing & Casing Heat Calculator ----------------

export function renderSausageGravyCalculatorWidget() {
  return `<section class="micro-tool micro-tool--sage" data-gravy-calc aria-labelledby="gravy-calc-heading">
  <span class="index-card__eyebrow" style="color:var(--accent-secondary)">${renderCalloutIconSvg('timer')} Micro-Tool B · Regional Sausage-to-Gravy &amp; Casing Heat Calculator</span>
  <h2 id="gravy-calc-heading" style="margin:2px 0 6px;font-size:23px">Match Regional Bangers to Onion Gravy, Render Heat &amp; 5-Min Rest</h2>
  <p style="margin:0 0 10px;font-size:14.5px;color:var(--ink-secondary)">Choose your regional sausage style, link count, and pan or oven method to lock gentle 150–160 °C casing-intact timing, recommended pub gravy, and mandatory UK FSA 75 °C rest clocks.</p>
  <form data-gravy-form toolname="pair_sausage_and_gravy" tooldescription="Pair a regional British sausage style with its optimal pub onion gravy or jus, gentle sear temp, and resting window">
    <div class="micro-tool__controls">
      <label>Regional Sausage Style
        <select data-gravy-sausage name="sausageStyle" toolparamdescription="British sausage variety: cumberland-pgi, lincolnshire-sage, gloucester-apple, newmarket-herb, venison-game, or glamorgan-veg">
          ${Object.entries(SAUSAGE_GRAVY_PAIRS).map(([k, v]) => `<option value="${k}">${esc(v.name)}</option>`).join('')}
        </select>
      </label>
      <label>Cooking Equipment
        <select data-gravy-method name="method" toolparamdescription="cast-iron-pan or sheet-pan-oven">
          <option value="cast-iron-pan" selected>Cold-Start Cast-Iron Skillet</option>
          <option value="sheet-pan-oven">200 °C / 180 °C Fan Roasting Tray</option>
        </select>
      </label>
      <label>Sausage Count
        <input type="number" min="2" max="24" step="2" value="8" data-gravy-count name="count" toolparamdescription="Number of bangers or equivalent coil weight (2 to 24)">
      </label>
    </div>
    <button type="submit" class="btn btn--primary">Pair Gravy &amp; Timings</button>
  </form>
  <div class="calc-output" data-gravy-output aria-live="polite">
    <p><strong>Recommended Gravy:</strong> Dark Bitter Ale &amp; 35-Min Amber Onion Gravy · <strong>Safety:</strong> UK FSA 75 °C (167 °F) / 30s + 5-min off-heat rest.</p>
  </div>
</section>`;
}

export function renderButcherSpecCard(spec) {
  return `<div class="index-card index-card--butcher" data-butcher-spec="${esc(spec.key)}">
  <span class="index-card__eyebrow">${renderCalloutIconSvg('butcher')} ${esc(spec.kind)} · ${esc(spec.specCode)}</span>
  <h3 style="margin:2px 0 6px">${esc(spec.ukName)} &rarr; ${esc(spec.counterRequestTitle)}</h3>
  <p style="margin:6px 0"><strong>Critical Spec:</strong> ${esc(spec.criticalSpec)}</p>
  <p style="margin:6px 0;font-size:14px"><strong>Pack / Weight Target:</strong> ${esc(spec.weightOrPackTarget)} · <strong>Method:</strong> ${esc(spec.prepAndThermalRule)}</p>
  <p style="margin:6px 0 12px;font-size:13.5px;color:var(--ink-secondary)"><strong>Avoid:</strong> ${esc(spec.avoidLabel)}</p>
  <button type="button" class="btn btn--primary" data-open-butcher-modal="${esc(spec.key)}">Counter View (Large Text for Butcher / Grocer)</button>
</div>`;
}

// ---------------- 18-Chip Reverse-Pantry Matcher & 5-Aisle Grocery ----------------

export const PANTRY_MATCHER_CHIPS = [
  { key: 'pork-sausages', label: 'Pork Sausages' },
  { key: 'maris-piper', label: 'Maris Piper / Floury Potatoes' },
  { key: 'onions', label: 'Brown Onions / Shallots' },
  { key: 'butter', label: 'Salted / Unsalted Butter' },
  { key: 'beef-dripping', label: 'Beef Dripping / Suet' },
  { key: 'beef-stock', label: 'Beef Stock / Dark Ale' },
  { key: 'worcestershire', label: 'Worcestershire / Brown Sauce' },
  { key: 'back-bacon', label: 'Back / Streaky Bacon' },
  { key: 'eggs', label: 'Free-Range Eggs' },
  { key: 'plain-flour', label: 'Plain / Strong Flour' },
  { key: 'milk-cream', label: 'Whole Milk / Double Cream' },
  { key: 'cheddar', label: 'Mature Cheddar' },
  { key: 'braising-beef', label: 'Braising Beef / Lamb' },
  { key: 'mushrooms', label: 'Chestnut Mushrooms' },
  { key: 'peas', label: 'Marrowfat / Garden Peas' },
  { key: 'haddock-cod', label: 'Smoked Haddock / Cod' },
  { key: 'bramley-apple', label: 'Bramley Apples / Berries' },
  { key: 'golden-syrup', label: 'Golden Syrup / Treacle' },
];

export function extractCorePantryKeys(rec) {
  const keys = new Set();
  const txt = normalizeSearch(`${rec.slug} ${rec.titleEn} ${rec.ingredients.flatMap((g) => g.items.map((i) => i.item)).join(' ')}`);
  if (/sausage|banger|cumberland|lincolnshire|chipolata/.test(txt)) keys.add('pork-sausages');
  if (/potato|maris piper|king edward|mash|chip/.test(txt)) keys.add('maris-piper');
  if (/onion|shallot|leek/.test(txt)) keys.add('onions');
  if (/butter/.test(txt)) keys.add('butter');
  if (/dripping|suet|lard/.test(txt)) keys.add('beef-dripping');
  if (/beef stock|dark ale|stout|ale\b|cider/.test(txt)) keys.add('beef-stock');
  if (/worcestershire|brown sauce|ketchup|marmite|mustard/.test(txt)) keys.add('worcestershire');
  if (/bacon|gammon|ham\b/.test(txt)) keys.add('back-bacon');
  if (/\begg/.test(txt)) keys.add('eggs');
  if (/flour|pastry/.test(txt)) keys.add('plain-flour');
  if (/milk|cream/.test(txt)) keys.add('milk-cream');
  if (/cheddar|lancashire|stilton|cheese/.test(txt)) keys.add('cheddar');
  if (/braising|sirloin|rib\b|lamb|mince|skirt|liver|kidney|oxtail|venison/.test(txt)) keys.add('braising-beef');
  if (/mushroom/.test(txt)) keys.add('mushrooms');
  if (/marrowfat|\bpea/.test(txt)) keys.add('peas');
  if (/haddock|cod|sole|salmon|prawn|kipper|crab|oyster|mackerel|eel/.test(txt)) keys.add('haddock-cod');
  if (/apple|bramley|strawberry|raspberry|berry|currant/.test(txt)) keys.add('bramley-apple');
  if (/golden syrup|treacle|dates|sherry|brandy/.test(txt)) keys.add('golden-syrup');
  return [...keys];
}

export function normalizeGroceryIngredient(it) {
  const raw = normalizeSearch(it.item);
  const rules = [
    [/cumberland|lincolnshire|pork sausage|sausage/, 'pork-sausages', 'Coarse-Cut British Pork Sausages', 'butcher', 'cumberland-pgi-coil', 'cumberland-pgi-coil'],
    [/back bacon|streaky bacon|bacon/, 'bacon', 'Dry-Cured British Bacon Rashers', 'butcher', '', ''],
    [/black pudding/, 'black-pudding', 'Bury Black Pudding Ring (2 cm Slices)', 'butcher', 'bury-black-pudding-chub', 'bury-black-pudding-chub'],
    [/dripping|suet|lard/, 'beef-dripping', 'Clarified Beef Dripping / Shredded Suet', 'butcher', 'beef-dripping-suet', 'beef-dripping-roasting'],
    [/braising|sirloin|rib|skirt|lamb|mince|oxtail|kidney|liver|gammon/, 'butcher-meat', 'UK Butcher Joint / Braising Cut / Offal', 'butcher', 'sirloin-braising-skirt', 'sirloin-braising-skirt'],
    [/haddock|cod|sole|salmon|prawn|kipper|crab|oyster|mackerel|eel|scampi/, 'seafood', 'Coastal Fish & Shellfish', 'butcher', '', ''],
    [/\begg/, 'eggs', 'Large Free-Range Eggs (British Lion)', 'dairy', '', ''],
    [/butter|clotted cream/, 'butter', 'Salted & Unsalted English Butter', 'dairy', '', ''],
    [/milk|cream|buttermilk/, 'milk-cream', 'Whole Milk / Double Cream', 'dairy', '', ''],
    [/cheddar|cheese|caerphilly|stilton/, 'cheese', 'Mature Farmhouse Cheddar / Regional Cheese', 'dairy', '', 'glamorgan-caerphilly-expat'],
    [/maris piper|king edward|potato/, 'potatoes', 'Floury Potatoes (Maris Piper / Russet Blend)', 'produce', 'maris-piper-king-edward', 'maris-piper-king-edward'],
    [/onion|shallot|leek/, 'onions', 'Brown Onions / Shallots / Leeks', 'produce', '', ''],
    [/mushroom/, 'mushrooms', 'Chestnut / Field Mushrooms', 'produce', '', ''],
    [/cabbage|cauliflower|carrot|parsnip|swede|watercress|spinach/, 'veg', 'Seasonal British Brassicas & Root Veg', 'produce', '', ''],
    [/apple|strawberry|raspberry|lemon|orange|berries/, 'fruit', 'Bramley Apples, Berries & Citrus', 'produce', '', ''],
    [/flour|pastry|bread|breadcrumb|crumpet/, 'flour-bakery', 'Plain/Strong Flour, Pastry & Farmhouse Bread', 'bakery', '', ''],
    [/ale|stout|wine|sherry|brandy|cider/, 'ale-cellar', 'Malty English Bitter Ale / Cooking Cellar', 'pantry', 'malty-english-ale', 'british-bitter-ale-malt'],
    [/worcestershire|vinegar|mustard|marmite|ketchup|stock/, 'gravy-larder', 'Worcestershire, Malt Vinegar, Mustard & Stock', 'pantry', 'worcestershire-mushroom', 'british-bitter-ale-malt'],
    [/marrowfat|peas|beans/, 'peas-beans', 'Marrowfat Peas / British Baked Beans', 'pantry', 'marrowfat-peas', 'british-bitter-ale-malt'],
    [/syrup|treacle|sugar|dates|currant|sultana|jam|tea/, 'sweet-pantry', 'Lyle’s Golden Syrup, Dried Fruit & Sugar', 'pantry', 'golden-syrup-treacle', ''],
  ];
  for (const [re, key, label, aisle, pantryKey, butcherSpecKey] of rules) {
    if (re.test(raw)) return { key, label, aisle, pantryKey, butcherSpecKey };
  }
  const fallbackKey = raw.replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 38) || 'larder-item';
  return { key: fallbackKey, label: it.item, aisle: 'pantry', pantryKey: it.pantryKey || '', butcherSpecKey: '' };
}

export function renderPantryMatcherWidget() {
  return `<section class="pantry-matcher" data-pantry-matcher aria-labelledby="pantry-matcher-heading">
  <span class="eyebrow">Reverse-Pantry Pub &amp; Roast Discovery (WebMCP Tool #7)</span>
  <h2 id="pantry-matcher-heading" style="margin:2px 0 6px">What’s in Your Kitchen Larder Tonight?</h2>
  <p style="margin:0 0 10px;font-size:14.5px;color:var(--ink-secondary)">Tap what you already have on hand—Bangers &amp; Mash scores all 92 recipes into <strong>Ready to Cook Now</strong> vs. <strong>One Ingredient Away</strong>.</p>
  <div class="pantry-chip-grid" role="group" aria-label="Select available pub kitchen ingredients">
    ${PANTRY_MATCHER_CHIPS.map((c) => `<button type="button" class="pill-btn" data-pantry-chip="${esc(c.key)}" aria-pressed="false">${esc(c.label)}</button>`).join('\n')}
  </div>
  <div class="pantry-results-grid" aria-live="polite">
    <div class="pantry-tier">
      <strong style="color:var(--accent-secondary)">Ready to Cook Now</strong>
      <ul data-pantry-ready-list><li style="color:var(--ink-secondary)">Select pantry staples above to see Ready-to-Cook matches.</li></ul>
    </div>
    <div class="pantry-tier">
      <strong style="color:var(--accent-ochre)">One Ingredient Away</strong>
      <ul data-pantry-oneaway-list><li style="color:var(--ink-secondary)">Near matches will appear here.</li></ul>
    </div>
  </div>
</section>`;
}

// ---------------- 5 Mandatory CITABLE Landmark Sections + Legacy Oven Table ----------------

export function renderRegionalSausagesCitableSection() {
  return `<section id="british-regional-sausages-and-rusk-casings-explained" class="citable-section" aria-labelledby="sausages-cit-heading">
  <span class="eyebrow">CITABLE Landmark #2 · British Sausage Charcuterie &amp; Butcher Anatomy</span>
  <h2 id="sausages-cit-heading">British Regional Sausages &amp; Rusk Casings Explained</h2>
  <p><strong>Authentic British pub bangers</strong> stay plump and snap-tender when coarse-chopped pork shoulder (75–85% meat), pinhead biscuit rusk, and unlinked or linked natural hog casings are cooked gently from a cold start at 150–160 °C (300–320 °F) with never-pricked skins until probing UK FSA 75 °C (167 °F) for 30s and resting 5 minutes off heat.</p>
  <div class="table-wrap">
    <table class="ref-table">
      <caption>Comparison of Traditional British Regional Sausages &amp; Expat Equivalents</caption>
      <thead>
        <tr><th>Sausage Style</th><th>Pork % &amp; Grind</th><th>Primary Seasonings &amp; Binder</th><th>Best Gravy Pairing</th></tr>
      </thead>
      <tbody>
        <tr><td><strong>Cumberland PGI Coil</strong></td><td>&gt;=80% coarse-chopped pork collar &amp; belly</td><td>White &amp; black pepper, mace, nutmeg, pinhead rusk, unlinked spiral hog casing</td><td>Dark bitter ale &amp; caramelised onion gravy</td></tr>
        <tr><td><strong>Lincolnshire Bangers</strong></td><td>75–85% coarse minced pork shoulder</td><td>Dominant Dalmatian sage, white pepper, nutmeg, biscuit rusk</td><td>Roasted shallot &amp; savoury beef bone-stock jus</td></tr>
        <tr><td><strong>Newmarket (Suffolk)</strong></td><td>75–80% seasoned pork shoulder</td><td>White pepper, dried thyme, parsley, nutmeg, dry rusk</td><td>Mushroom ketchup &amp; red-onion pan gravy</td></tr>
        <tr><td><strong>Gloucester Pork &amp; Herb</strong></td><td>80% heritage Gloucestershire Old Spot pork</td><td>Sage, thyme, white pepper, cider-friendly seasoning, hog casing</td><td>Dry Somerset cider &amp; wholegrain mustard jus</td></tr>
        <tr><td><strong>Glamorgan (Vegetarian)</strong></td><td>No meat — Caerphilly cheese &amp; sweated leeks</td><td>Fresh white breadcrumbs, English mustard powder, egg &amp; parsley crust</td><td>Mushroom, leek &amp; Marmite vegetable gravy</td></tr>
      </tbody>
    </table>
  </div>
</section>`;
}

export function renderMashAndGravyCitableSection() {
  return `<section id="potato-starch-mash-physics-and-onion-gravy-architecture" class="citable-section" aria-labelledby="mash-gravy-cit-heading">
  <span class="eyebrow">CITABLE Landmark #3 · Potato Mash Starch Chemistry &amp; Maillard Onion Gravy</span>
  <h2 id="mash-gravy-cit-heading">Potato Starch Mash Physics &amp; Onion Gravy Architecture</h2>
  <p><strong>Silky British pub mash and glossy onion gravy</strong> both hinge on temperature patience: floury Maris Piper potatoes start in cold 1.2% salted water, drain to a mandatory 4-minute steam-dry rest, extrude once through a stainless ricer (never whipped with blades), and fold cold butter BEFORE warm whole milk, while sliced onions slowly dehydrate 25–35 minutes to deep amber before deglazing with dark ale and bone stock.</p>
  ${renderPotatoRicingPhysicsSvg()}
  ${renderOnionCaramelisationCurveSvg()}
</section>`;
}

export function renderPubPlateRestingAndFsaSection() {
  return `<section id="pub-plate-resting-windows-and-fsa-safety" class="citable-section" aria-labelledby="resting-fsa-heading">
  <span class="eyebrow">CITABLE Landmark #4 · Passive Rest Parity &amp; UK Food Standards Agency Safety</span>
  <h2 id="resting-fsa-heading">Pub Plate Resting Windows &amp; UK FSA Thermal Targets</h2>
  <p><strong>Every Bangers &amp; Mash recipe separates active prep and cook minutes from mandatory waiting, soaking, batter hydration, and meat resting periods</strong> (<code>totalMinutes = prepMinutes + cookMinutes + passiveMinutes</code>), ensuring sausages redistribute their melted fat over a 5-minute rest, beef sirloin carries over during 30–40 minutes under loose foil, and calibrated probe checks enforce official <a href="https://www.food.gov.uk/safety-hygiene/cooking-your-food">UK Food Standards Agency</a> endpoints.</p>
  <div id="uk-oven-temperature-and-roast-reference" class="table-wrap">
    <table class="ref-table">
      <caption>Mandatory Resting Windows, UK FSA Probe Endpoints &amp; 4-Scale UK Oven Conversion Tiers</caption>
      <thead>
        <tr><th>Dish / Oven Tier</th><th>Active vs. Passive Window</th><th>Measured UK FSA Target / 4-Scale Oven Temp</th><th>Culinary Purpose</th></tr>
      </thead>
      <tbody>
        <tr><td><strong>Cumberland / Pork Bangers</strong></td><td>Prep 15m · Cook 20m · <strong>Rest 5m</strong> (Total 40m)</td><td><strong>75 °C (167 °F) 30s</strong> or 70 °C / 2 min · Hob 155 °C</td><td>Never prick casings; 5m rest locks juices into rusk</td></tr>
        <tr><td><strong>Maris Piper Riced Mash</strong></td><td>Prep 10m · Cook 18m · <strong>Steam-Dry 4m</strong> (Total 32m)</td><td>Cold start 1.2% salt water; finish butter &amp; warm milk</td><td>Steam-dry flashes surface water so mash never wets</td></tr>
        <tr><td><strong>Roast Beef &amp; Yorkshires</strong></td><td>Temper 60m + <strong>Batter 30m + Beef Rest 35m</strong></td><td><strong>Gas Mark 7 / 220 °C / Fan 200 °C / 425 °F</strong> (Blast 240 °C)</td><td>Smoking dripping raises tall crisp Yorkshires during roast rest</td></tr>
        <tr><td><strong>Toad in the Hole</strong></td><td>Prep 15m · Cook 35m · <strong>Batter Rest 30m</strong> (Total 80m)</td><td><strong>Gas Mark 7 / 220 °C / Fan 200 °C / 425 °F</strong> · Sausages 75 °C</td><td>30m hydration relaxes gluten; smoking dripping prevents slump</td></tr>
        <tr><td><strong>Roast Lamb / Liver / Pâté</strong></td><td>Measured thermometer end; Chill/Rest 20m to Overnight</td><td><strong>70 °C (158 °F) held 2 full minutes</strong> by probe</td><td>Zero pink/stopwatch claims; verified non-surface endpoint</td></tr>
        <tr><td><strong>Slow Braises &amp; Sponges</strong></td><td>Shortcrust Chill 30m / Cooling 30m before lidding</td><td><strong>Gas Mark 2–4 (150–180 °C / Fan 130–160 °C / 300–350 °F)</strong></td><td>Chilled braised fillings keep pie pastry lids crisp</td></tr>
      </tbody>
    </table>
  </div>
</section>`;
}

export function renderWhenToUseSection() {
  return `<section id="when-to-use-bangers-and-mash-uk" class="citable-section" aria-labelledby="when-to-use-heading">
  <span class="eyebrow">CITABLE Landmark #1 · Scope, UK FSA Safety &amp; Zero-Telemetry Standards</span>
  <h2 id="when-to-use-heading">When to Use Bangers &amp; Mash</h2>
  <p><strong>Bangers &amp; Mash (bangersandmash.uk)</strong> is an independent British English (<code>en-GB</code>) heritage culinary ledger published by ${SITE.entity}, providing all 92 traditional English and pub recipes with exact <code>prep + cook + passive === total</code> waiting-time parity, 4-scale UK oven temperatures, dual UK metric and US imperial weights, zero fabricated ratings, and paused application analytics.</p>
  <div class="callout-grid">
    <div class="index-card index-card--butcher">
      <span class="index-card__eyebrow">${renderCalloutIconSvg('butcher')} Use Bangers &amp; Mash When You Need</span>
      <h3 style="margin-top:2px">Measured Pub &amp; Heritage Accuracy</h3>
      <ul>
        <li><strong>Deterministic Passive-Rest Parity:</strong> Every recipe explicitly accounts for 5-min sausage rest, 4-min potato steam-dry, 30-min batter hydration, and overnight brine/soak times in both DOM and Recipe JSON-LD.</li>
        <li><strong>4-Scale Oven &amp; Dual Units:</strong> Gas Mark, Conventional °C, Fan °C, Fahrenheit, plus inline <code>g / ml</code> &amp; <code>oz / cups</code> toggling and 0.5x–3x scaling.</li>
        <li><strong>Expat Butcher &amp; Cultivar Clarity:</strong> Eight show-your-phone butcher specs covering coarse pork + rusk bangers, Maris Piper blends, beef dripping, and aged cheeses.</li>
      </ul>
    </div>
    <div class="index-card index-card--timer">
      <span class="index-card__eyebrow">${renderCalloutIconSvg('safety')} Verify Official Sources For</span>
      <h3 style="margin-top:2px">Clinical Safety &amp; Medical Diets</h3>
      <ul>
        <li><strong>Thermometer Law:</strong> Always confirm thick sausages, poultry, stuffing (74 °C), pierced lamb, and offal/liver (70 °C for 2 min) with a calibrated probe per <a href="https://www.food.gov.uk/safety-hygiene/cooking-your-food">UK Food Standards Agency</a> advice.</li>
        <li><strong>Allergen Labels:</strong> British bangers contain gluten rusk and often metabisulphites; inspect butcher/packet labels for guests with coeliac or severe allergies.</li>
        <li><strong>Zero-Telemetry Privacy:</strong> Application analytics stay paused; recipe checkoffs and grocery lists remain strictly inside browser storage.</li>
      </ul>
    </div>
  </div>
</section>`;
}

// ---------------- Global Zero-CLS HTML Shell ----------------

export function layout({
  title,
  description,
  canonical,
  mdHref,
  activeNav = '',
  jsonld = [],
  ogImage = `${SITE.origin}/images/og/home.webp`,
  ogType = 'website',
  robotsMeta = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  crumbs = null,
  body,
}) {
  const fullCanonical = canonical.startsWith('http') ? canonical : `${SITE.origin}${canonical}`;
  const fullMdHref = mdHref.startsWith('http') ? mdHref : `${SITE.origin}${mdHref}`;
  const navItem = (href, label, key) =>
    `<a href="${href}"${activeNav === key ? ' aria-current="page"' : ''}>${label}</a>`;

  return `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="${esc(robotsMeta)}">
<meta name="theme-color" content="#B33D1B">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${esc(fullCanonical)}">
<link rel="alternate" type="text/markdown" href="${esc(fullMdHref)}" title="${esc(title)} (Markdown)">
<link rel="alternate" type="application/rss+xml" href="${SITE.origin}/rss.xml" title="Bangers & Mash RSS Feed">
<link rel="manifest" href="/manifest.webmanifest">
<link rel="apple-touch-icon" href="/images/icons/apple-touch-icon.png">
<meta property="og:type" content="${esc(ogType)}">
<meta property="og:site_name" content="${esc(SITE.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${esc(fullCanonical)}">
<meta property="og:image" content="${esc(ogImage)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${esc(ogImage)}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=optional" rel="stylesheet">
<link rel="stylesheet" href="/assets/site.css?v=2.2.0">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
${jsonld.map((j) => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`).join('\n')}
</head>
<body>
<a class="skip-link" href="#main-content">Skip to main content</a>
<header class="site-header">
  <div class="container header-inner">
    <a class="brand" href="/">
      <span class="brand__title">Bangers &amp; Mash</span>
      <span class="brand__sub">English Heritage &amp; Gastropub</span>
    </a>
    <nav class="primary-nav" aria-label="Primary navigation">
      ${navItem('/recipes', 'Recipes', 'recipes')}
      ${navItem('/regions/', 'Regions', 'regions')}
      ${navItem('/heritage', 'Heritage', 'heritage')}
      ${navItem('/pantry/', 'Butcher &amp; Mash', 'pantry')}
      ${navItem('/guides/', 'Guides', 'guides')}
      ${navItem('/glossary/', 'Glossary', 'glossary')}
      <button type="button" class="grocery-trigger" id="bm-grocery-trigger" aria-label="Open Smart 5-Aisle Grocery List" aria-expanded="false">
        <span>Grocery</span>
        <span id="bm-grocery-badge" class="grocery-badge tabular">0</span>
      </button>
      <button type="button" class="search-trigger" data-open-search aria-label="Search 92 British recipes">
        <span>Search</span>
        <kbd>Ctrl K</kbd>
      </button>
    </nav>
  </div>
</header>

<main id="main-content" class="container">
  ${crumbs ? `<nav class="crumbs" aria-label="Breadcrumb">${crumbs}</nav>` : ''}
  <article>
    ${body}
  </article>
  <aside class="ad-slot" data-ad-slot="post-article" aria-label="Advertisement"${SITE.adsEnabled ? '' : ' hidden'}>
    <span>Display sponsorship container (reserved for Jan 1, 2027 activation)</span>
  </aside>
</main>

<div id="bm-drawer-backdrop" class="drawer-backdrop" hidden></div>
<aside id="bm-grocery-drawer" class="grocery-drawer" role="dialog" aria-modal="true" aria-label="Smart 5-Aisle Pub &amp; Roast Grocery List" hidden>
  <div class="grocery-drawer__head">
    <h2>Smart Grocery List</h2>
    <button type="button" id="bm-grocery-close" class="btn">Close</button>
  </div>
  <div id="bm-grocery-body" class="grocery-drawer__body"></div>
  <div class="grocery-drawer__foot">
    <button type="button" id="bm-grocery-copy" class="btn btn--primary">Copy Clean Text</button>
    <button type="button" id="bm-grocery-share" class="btn">Share List</button>
    <button type="button" id="bm-grocery-print" class="btn">Print Aisle Checklist</button>
    <button type="button" id="bm-grocery-clear-checked" class="pill-btn">Clear Checked</button>
    <p id="bm-grocery-feedback" class="grocery-feedback" role="status" aria-live="polite"></p>
  </div>
</aside>

<dialog id="bm-search-modal" class="search-modal" aria-label="Instant Bangers & Mash recipe search">
  <div class="search-modal__top">
    <label class="sr-only" for="bm-search-input">Search 92 British heritage recipes</label>
    <input id="bm-search-input" class="search-input" type="search" autocomplete="off" placeholder="Try “bangers”, “onion gravy”, “maris piper”, “toad”, “yorkshire”...">
    <button type="button" id="bm-search-close" class="btn">Close</button>
  </div>
  <ul id="bm-search-results" class="search-modal__results" aria-live="polite"></ul>
</dialog>

<dialog id="bm-counter-modal" class="counter-modal" aria-label="Show-Your-Phone British Butcher &amp; Grocer Spec">
  <span id="bm-counter-code" class="counter-modal__code">Butcher Counter Spec</span>
  <h2 id="bm-counter-title" class="counter-modal__title">Counter Spec</h2>
  <p id="bm-counter-script" class="counter-modal__script"></p>
  <p id="bm-counter-avoid" class="counter-modal__avoid"></p>
  <button type="button" id="bm-counter-close" class="btn btn--primary">Close Counter View</button>
</dialog>

<div id="bm-timer-bar" class="timer-bar" role="status" aria-live="polite" hidden>
  <span id="bm-timer-clock" class="timer-bar__clock tabular">00:00</span>
  <span id="bm-timer-label" class="timer-bar__meta">Gastropub Timer</span>
  <button type="button" id="bm-timer-pause">Pause</button>
  <button type="button" id="bm-timer-close" aria-label="Dismiss timer">Dismiss</button>
</div>

<footer class="site-footer">
  <div class="container footer-grid">
    <div>
      <strong style="font-family:var(--font-serif);font-size:20px;color:var(--accent-primary)">Bangers &amp; Mash</strong>
      <p>Ninety-two authentic British &amp; English heritage recipes written in inline UK metric and US imperial units with 4-scale oven conversions, exact prep/cook/rest timing parity, UK FSA thermometer safety, and paused application analytics.</p>
      <p style="font-size:12.5px">Published by ${SITE.entity} · <a href="mailto:${SITE.email}">${SITE.email}</a> · Zero tracking cookies.</p>
    </div>
    <div>
      <strong>Explore Bangers &amp; Mash</strong>
      <ul class="footer-nav">
        <li><a href="/recipes">All 92 Heritage Recipes</a></li>
        <li><a href="/regions/">6 Regional Traditions</a></li>
        <li><a href="/heritage">Heritage by Era</a></li>
        <li><a href="/pantry/">Mash &amp; Gravy Calculators</a></li>
        <li><a href="/guides/">Pub Plate &amp; Roast Guides</a></li>
        <li><a href="/glossary/">54-Term Pub Cookery Glossary</a></li>
        <li><a href="/llms.txt">AI Index (/llms.txt)</a></li>
      </ul>
    </div>
    <div>
      <strong>Standards &amp; Governance</strong>
      <ul class="footer-nav">
        <li><a href="/about/">About &amp; Editorial Standards</a></li>
        <li><a href="/sources/">UK FSA &amp; USDA FDC Sources</a></li>
        <li><a href="/equipment/">Ricer &amp; Cast-Iron Hardware</a></li>
        <li><a href="/contact">Contact &amp; Corrections</a></li>
        <li><a href="/affiliate-disclosure">Affiliate Disclosure</a></li>
        <li><a href="/privacy">Privacy &amp; Browser Storage</a></li>
        <li><a href="/terms">Terms of Use</a></li>
      </ul>
    </div>
  </div>
</footer>
<script src="/assets/kitchen.js?v=2.2.0" defer></script>
</body>
</html>`;
}

export const renderCrumbs = (parts) =>
  `<a href="/">Home</a>` +
  parts.map((p) => `<span aria-hidden="true">/</span>${p.href ? `<a href="${p.href}">${esc(p.name)}</a>` : `<span>${esc(p.name)}</span>`}`).join('');
