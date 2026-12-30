#!/usr/bin/env node
// Gate 3 AEO, Structural DOM Landmarks, JSON-LD Timing Parity & AX Markdown Mirror Linter (Bangers & Mash v2.2.0-gm)

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const REC_DIR = path.join(ROOT, 'src', 'data', 'recipes');

const parseIsoMinutes = (iso) => {
  const m = String(iso || '').match(/^PT(?:(\d+)H)?(?:(\d+)M)?$/);
  if (!m) return null;
  return (parseInt(m[1] || '0', 10) * 60) + parseInt(m[2] || '0', 10);
};

const errors = [];

const requiredStatic = [
  'index.html',
  'index.md',
  'llms.txt',
  'llms-full.txt',
  'sitemap.xml',
  'rss.xml',
  'robots.txt',
  'manifest.webmanifest',
  'site.webmanifest',
  'sw.js',
  'ga4.js',
  '_headers',
  '_redirects',
  'search-index.json',
  'grocery-index.json',
  'glossary-index.json',
  'assets/site.css',
  'assets/kitchen.js',
];

for (const rel of requiredStatic) {
  if (!fs.existsSync(path.join(DIST, rel))) errors.push(`Missing built output: dist/${rel}`);
}

const llmsBytes = fs.existsSync(path.join(DIST, 'llms.txt')) ? fs.statSync(path.join(DIST, 'llms.txt')).size : 99999;
if (llmsBytes >= 4096) errors.push(`/llms.txt must stay < 4096 bytes (got ${llmsBytes})`);

const ga4Text = fs.existsSync(path.join(DIST, 'ga4.js')) ? fs.readFileSync(path.join(DIST, 'ga4.js'), 'utf8') : '';
if (/googletagmanager\.com|gtag\(/i.test(ga4Text)) errors.push('dist/ga4.js must stay paused without GA network code');

const swText = fs.existsSync(path.join(DIST, 'sw.js')) ? fs.readFileSync(path.join(DIST, 'sw.js'), 'utf8') : '';
for (const tok of ['/llms.txt', '/llms-full.txt', '.md', '/sitemap.xml', '/_aeo']) {
  if (!swText.includes(tok)) errors.push(`dist/sw.js missing AEO bypass token: ${tok}`);
}

const robotsText = fs.existsSync(path.join(DIST, 'robots.txt')) ? fs.readFileSync(path.join(DIST, 'robots.txt'), 'utf8') : '';
for (const bot of ['GPTBot', 'OAI-SearchBot', 'ClaudeBot', 'PerplexityBot', 'Google-Extended']) {
  if (!robotsText.includes(bot)) errors.push(`dist/robots.txt missing explicit allow for ${bot}`);
}

const kitchenJs = fs.readFileSync(path.join(DIST, 'assets/kitchen.js'), 'utf8');
for (const tool of [
  'search_bangers_and_mash_recipes',
  'scale_pub_recipe',
  'calculate_mash_cultivar_ratios',
  'pair_sausage_and_gravy',
  'get_british_sausage_butcher_spec',
  'check_sausage_resting_and_fsa_temp',
  'match_recipes_by_pantry',
  'define_british_pub_culinary_term',
]) {
  if (!kitchenJs.includes(tool)) errors.push(`Missing WebMCP tool registration: ${tool}`);
}
if (/toolautosubmit/i.test(kitchenJs)) errors.push('Forbidden toolautosubmit detected in kitchen.js');

// Audit Homepage CITABLE landmarks
const homeHtml = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');
for (const id of [
  'when-to-use-bangers-and-mash-uk',
  'british-regional-sausages-and-rusk-casings-explained',
  'potato-starch-mash-physics-and-onion-gravy-architecture',
  'pub-plate-resting-windows-and-fsa-safety',
  'uk-oven-temperature-and-roast-reference',
  'british-pub-cookery-glossary-and-techniques',
]) {
  if (!homeHtml.includes(`id="${id}"`)) errors.push(`dist/index.html missing CITABLE landmark #${id}`);
}

// Walk all public HTML files & verify 1:1 .md mirrors, zero AggregateRating, zero unresolved tokens, JSON-LD integrity
const htmlFiles = [];
const walkHtml = (dir) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walkHtml(full);
    else if (e.name === 'index.html') htmlFiles.push(full);
  }
};
walkHtml(DIST);

let checkedRecipes = 0;
let checkedMirrors = 0;

for (const file of htmlFiles) {
  const relDir = path.relative(DIST, path.dirname(file)).replace(/\\/g, '/');
  const route = relDir ? `/${relDir}` : '/';
  const mdRel = route === '/' ? 'index.md' : `${route.slice(1)}.md`;
  if (!fs.existsSync(path.join(DIST, mdRel))) {
    errors.push(`Missing 1:1 AX Markdown mirror for ${route} -> dist/${mdRel}`);
  } else {
    checkedMirrors++;
  }

  const html = fs.readFileSync(file, 'utf8');
  if (!html.includes('<main ') || !html.includes('<article>') || !html.includes('<h1')) {
    errors.push(`${route}: missing <main><article> or <h1>`);
  }
  if (!html.includes('type="text/markdown"')) {
    errors.push(`${route}: missing <link rel="alternate" type="text/markdown">`);
  }
  if (/AggregateRating|ratingValue|reviewCount|googletagmanager\.com|toolautosubmit|\{\{[A-Z_]+\}\}/i.test(html)) {
    errors.push(`${route}: contains forbidden AggregateRating, GA4, toolautosubmit, or unresolved {{TOKEN}}`);
  }

  if (route !== '/offline') {
    if (!html.includes('data-citable="spo-summary"')) errors.push(`${route}: missing [data-citable="spo-summary"]`);
    if (!html.includes('max-image-preview:large, max-snippet:-1, max-video-preview:-1')) {
      errors.push(`${route}: missing AEO robots meta directives`);
    }
  }

  if (route.startsWith('/recipe/')) {
    checkedRecipes++;
    const ldMatches = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
    let foundRecipeLd = false;
    for (const m of ldMatches) {
      const parsed = JSON.parse(m[1].replace(/\\u003c/g, '<'));
      const entities = Array.isArray(parsed?.['@graph']) ? parsed['@graph'] : Array.isArray(parsed) ? parsed : [parsed];
      for (const entity of entities) {
        if (entity && entity['@type'] === 'Recipe') {
          foundRecipeLd = true;
          const p = parseIsoMinutes(entity.prepTime);
          const c = parseIsoMinutes(entity.cookTime);
          const t = parseIsoMinutes(entity.totalTime);
          if (p === null || c === null || t === null || p + c !== t) {
            errors.push(`${route}: Recipe JSON-LD timing mismatch prep(${entity.prepTime}) + cook(${entity.cookTime}) !== total(${entity.totalTime})`);
          }
          if (entity.aggregateRating || entity.nutrition) {
            errors.push(`${route}: Forbidden aggregateRating or unverified nutrition in Recipe JSON-LD`);
          }
        }
      }
    }
    if (!foundRecipeLd) errors.push(`${route}: missing Recipe JSON-LD`);
  }

  if (route === '/pantry' || route === '/equipment') {
    if (!html.includes('rel="sponsored noopener noreferrer"') || !html.includes('Affiliate Disclosure')) {
      errors.push(`${route}: sponsored links missing rel="sponsored noopener noreferrer" or FTC/ASA disclosure`);
    }
  }
}

const glossHtml = fs.readFileSync(path.join(DIST, 'glossary/index.html'), 'utf8');
if (!glossHtml.includes('DefinedTermSet') || !glossHtml.includes('DefinedTerm')) {
  errors.push('/glossary/ missing DefinedTermSet JSON-LD');
}

const publishedFiles = fs.readdirSync(REC_DIR).filter((f) => f.endsWith('.json'));
if (checkedRecipes !== publishedFiles.length) {
  errors.push(`Recipe count mismatch: dist has ${checkedRecipes} pages, expected ${publishedFiles.length}`);
}

if (errors.length) {
  console.error(`GATE 3 AEO LINT FAILED (${errors.length} errors):\n- ` + errors.join('\n- '));
  process.exit(1);
}

console.log(
  `GATE 3 PASSED: ${htmlFiles.length} HTML pages paired 1:1 with ${checkedMirrors} AX .md mirrors (${checkedRecipes} Recipe JSON-LD verified), ` +
    `5 CITABLE landmarks + #uk-oven-temperature-and-roast-reference, /llms.txt = ${llmsBytes} B, 8 WebMCP tools, 0 telemetry/rating violations.`,
);
