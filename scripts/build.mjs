#!/usr/bin/env node
// Bangers & Mash (bangersandmash.uk) Golden-Master Static Site Generator (v2.2.0-gm)
// Builds complete static HTML, Schema.org JSON-LD, 1:1 synchronized AX Markdown (.md) mirrors,
// /llms.txt (<4096B), /llms-full.txt, /sitemap.xml, /rss.xml, AI-friendly /robots.txt,
// scoped /sw.js + /manifest.webmanifest, /search-index.json, /grocery-index.json, /glossary-index.json,
// edge _headers & _redirects, and zero-telemetry /ga4.js.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  COURSE_HUBS,
  LEGACY_COLLECTIONS,
  REGION_HUBS,
  REGIONAL_BLUEPRINTS,
} from '../src/data/guides.ts';
import { BUTCHER_AND_MARKET_SPECS, BUTCHER_SPEC_BY_KEY } from '../src/data/butcher-and-market-specs.ts';
import { PANTRY_ITEMS, AFFILIATE_DISCLOSURE_TEXT } from '../src/data/affiliate-map.ts';
import { GLOSSARY_CATEGORIES, GLOSSARY_TERMS } from '../src/data/glossary.ts';
import { formatIsoDuration } from '../src/schemas/recipe.ts';
import {
  renderGeorgianDividerSvg,
  renderCalloutIconSvg,
  renderRegionalStampSvg,
  renderRegionalSausageMapSvg,
  renderPotatoRicingPhysicsSvg,
  renderOnionCaramelisationCurveSvg,
} from '../src/components/svg-diagrams.ts';
import {
  SITE,
  COURSE_BY_SLUG,
  COLLECTION_BY_ID,
  REGION_BY_SLUG,
  esc,
  normalizeSearch,
  fmtDualIngredient,
  fmtMinutes,
  renderPicture,
  renderRecipeCard,
  renderMashCalculatorWidget,
  renderSausageGravyCalculatorWidget,
  renderButcherSpecCard,
  extractCorePantryKeys,
  normalizeGroceryIngredient,
  renderPantryMatcherWidget,
  renderRegionalSausagesCitableSection,
  renderMashAndGravyCitableSection,
  renderPubPlateRestingAndFsaSection,
  renderWhenToUseSection,
  layout,
  renderCrumbs,
} from './lib/templates.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const REC_DIR = path.join(ROOT, 'src', 'data', 'recipes');
const PUB_DIR = path.join(ROOT, 'public');

function syncDirIncremental(srcDir, dstDir) {
  fs.mkdirSync(dstDir, { recursive: true });
  const srcEntries = fs.readdirSync(srcDir, { withFileTypes: true });
  const wanted = new Set(srcEntries.map((e) => e.name));
  for (const existing of fs.readdirSync(dstDir, { withFileTypes: true })) {
    if (!wanted.has(existing.name)) {
      fs.rmSync(path.join(dstDir, existing.name), { recursive: true, force: true });
    }
  }
  for (const entry of srcEntries) {
    const s = path.join(srcDir, entry.name);
    const d = path.join(dstDir, entry.name);
    if (entry.isDirectory()) {
      syncDirIncremental(s, d);
    } else {
      const sStat = fs.statSync(s);
      let same = false;
      if (fs.existsSync(d)) {
        const dStat = fs.statSync(d);
        same = dStat.size === sStat.size && Math.floor(dStat.mtimeMs) === Math.floor(sStat.mtimeMs);
      }
      if (!same) {
        fs.copyFileSync(s, d);
        fs.utimesSync(d, sStat.atime, sStat.mtime);
      }
    }
  }
}

function cleanAndPrepareDist() {
  fs.mkdirSync(DIST, { recursive: true });
  for (const entry of fs.readdirSync(DIST, { withFileTypes: true })) {
    if (entry.name === 'images') continue;
    fs.rmSync(path.join(DIST, entry.name), { recursive: true, force: true });
  }
  const pubImages = path.join(PUB_DIR, 'images');
  if (fs.existsSync(pubImages)) {
    syncDirIncremental(pubImages, path.join(DIST, 'images'));
  }
  fs.mkdirSync(path.join(DIST, 'assets'), { recursive: true });
  fs.copyFileSync(path.join(ROOT, 'src', 'assets', 'site.css'), path.join(DIST, 'assets', 'site.css'));
  fs.copyFileSync(path.join(ROOT, 'src', 'assets', 'kitchen.js'), path.join(DIST, 'assets', 'kitchen.js'));
}

const sitemapRoutes = [];
const axMirrorRoutes = [];
const PRIMARY_FSA_CITATION = 'https://www.food.gov.uk/safety-hygiene/cooking-your-food';
const SITE_LASTMOD = '2026-12-14';

function makeHubItemListJsonLd({ routePath, name, description, itemUrls = [] }) {
  const normalized = routePath === '/' ? '/' : routePath.startsWith('/') ? routePath : `/${routePath}`;
  const pageUrl = `${SITE.origin}${normalized}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    description,
    url: pageUrl,
    dateModified: SITE_LASTMOD,
    citation: [PRIMARY_FSA_CITATION],
    isBasedOn: [PRIMARY_FSA_CITATION],
    numberOfItems: itemUrls.length,
    itemListElement: itemUrls.map((u, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      url: u.startsWith('http') ? u : `${SITE.origin}${u}`,
    })),
  };
}

function writeHtmlAndMd(routePath, html, mdContent, { includeInSitemap = true, includeInMirrorList = true } = {}) {
  const normalized = routePath === '/' ? '/' : routePath.startsWith('/') ? routePath : `/${routePath}`;
  const cleanRel = normalized === '/' ? '' : normalized.replace(/^\/|\/$/g, '');
  const htmlDest = cleanRel ? path.join(DIST, cleanRel, 'index.html') : path.join(DIST, 'index.html');
  fs.mkdirSync(path.dirname(htmlDest), { recursive: true });
  fs.writeFileSync(htmlDest, html, 'utf8');

  const mdRelPath = normalized === '/' ? '/index.md' : `${normalized.replace(/\/$/, '')}.md`;
  const mdDest = path.join(DIST, mdRelPath.slice(1));
  fs.mkdirSync(path.dirname(mdDest), { recursive: true });
  fs.writeFileSync(mdDest, mdContent.trim() + '\n', 'utf8');

  if (includeInSitemap) {
    sitemapRoutes.push({ path: normalized, canonical: `${SITE.origin}${normalized}`, mdRelPath });
  }
  if (includeInMirrorList) {
    axMirrorRoutes.push({ route: normalized, mdRelPath });
  }
}

function makeGlossaryLandmarkHtml(limit = 16) {
  const catLabelById = new Map(GLOSSARY_CATEGORIES.map((c) => [c.id, c.label]));
  const sample = GLOSSARY_TERMS.slice(0, limit);
  return `<section id="british-pub-cookery-glossary-and-techniques" class="citable-section" aria-labelledby="glossary-cit-heading">
  <span class="eyebrow">CITABLE Landmark #5 · 54-Term British Kitchen Dictionary</span>
  <h2 id="glossary-cit-heading">British Pub Cookery Glossary &amp; Techniques</h2>
  <p><strong>Our 54-term semantic dictionary (<a href="/glossary/">/glossary/</a>)</strong> codifies the non-negotiable grammar of traditional British cookery—from <em>cold-pan sausage rendering</em> and <em>4-minute potato steam-drying</em> to <em>25-minute Maillard onion reduction</em> and <em>UK FSA 70 °C / 75 °C core probe checkpoints</em>.</p>
  <ul class="card-grid card-grid--2">
    ${sample
      .map(
        (t) => `<li class="index-card index-card--rest">
      <span class="index-card__eyebrow">${esc(catLabelById.get(t.category) || t.category)} · ${esc(t.pronunciationEn)}</span>
      <h3 style="margin:2px 0 4px"><a href="/glossary/#term-${esc(t.slug)}">${esc(t.termEn)}</a></h3>
      <p style="margin:0;font-size:14px">${esc(t.definition)}</p>
    </li>`,
      )
      .join('\n')}
  </ul>
  <p style="margin-top:12px"><a class="btn btn--primary" href="/glossary/">Browse All 54 Terms &amp; Audio Pronunciations &rarr;</a></p>
</section>`;
}

// ---------------- Builders ----------------

const recipes = fs
  .readdirSync(REC_DIR)
  .filter((f) => f.endsWith('.json'))
  .sort()
  .map((f) => JSON.parse(fs.readFileSync(path.join(REC_DIR, f), 'utf8')))
  .filter((r) => r.status === 'published');

if (recipes.length !== 92) {
  throw new Error(`Expected 92 published recipes during build, got ${recipes.length}`);
}

const bySlug = new Map(recipes.map((r) => [r.slug, r]));
const legalCfg = JSON.parse(fs.readFileSync(path.join(ROOT, 'legal', 'legal.config.json'), 'utf8'));

function fillLegalTemplate(tplName) {
  const tpl = fs.readFileSync(path.join(ROOT, 'legal', 'templates', `${tplName}.html`), 'utf8');
  return tpl.replace(/\{\{([A-Z_]+)\}\}/g, (_, k) => String(legalCfg[k.toLowerCase()] ?? ''));
}

cleanAndPrepareDist();

// ---------------- 1. Static Infra Assets ----------------

fs.writeFileSync(
  path.join(DIST, 'favicon.svg'),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#B33D1B"/><rect x="14" y="22" width="36" height="8" rx="4" fill="#FAF6EF"/><rect x="16" y="34" width="32" height="8" rx="4" fill="#F2B866"/></svg>`,
  'utf8',
);

fs.writeFileSync(path.join(DIST, 'ga4.js'), '/* Google Analytics is paused pending reviewed visitor controls. */\n', 'utf8');

fs.writeFileSync(
  path.join(DIST, 'robots.txt'),
  `User-agent: *\nAllow: /\nDisallow: /_aeo/\n\nUser-agent: GPTBot\nAllow: /\n\nUser-agent: OAI-SearchBot\nAllow: /\n\nUser-agent: ChatGPT-User\nAllow: /\n\nUser-agent: ClaudeBot\nAllow: /\n\nUser-agent: PerplexityBot\nAllow: /\n\nUser-agent: Google-Extended\nAllow: /\n\nUser-agent: Applebot-Extended\nAllow: /\n\nSitemap: ${SITE.origin}/sitemap.xml\n`,
  'utf8',
);

const webmanifest = {
  name: 'Bangers & Mash — Authentic British Kitchen',
  short_name: 'Bangers & Mash',
  description: '92 English heritage & pub recipes with passive-rest timing parity, Potato Mash & Gravy calculators, 5-Aisle Grocery List, and UK FSA verification.',
  start_url: '/',
  display: 'standalone',
  background_color: '#FAF6EF',
  theme_color: '#B33D1B',
  icons: [
    { src: '/images/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
    { src: '/images/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
  ],
};
fs.writeFileSync(path.join(DIST, 'manifest.webmanifest'), JSON.stringify(webmanifest, null, 2));
fs.writeFileSync(path.join(DIST, 'site.webmanifest'), JSON.stringify(webmanifest, null, 2));

fs.writeFileSync(
  path.join(DIST, 'sw.js'),
  `const CACHE_NAME = 'bangersmash-v2.2.0-gm';
const CORE_SHELL = [
  '/',
  '/recipes',
  '/pantry/',
  '/guides/',
  '/glossary/',
  '/offline/',
  '/assets/site.css?v=2.2.0',
  '/assets/kitchen.js?v=2.2.0',
  '/search-index.json',
  '/grocery-index.json',
  '/glossary-index.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  // Hard AEO & AX Mirror Bypass Rule: never intercept .md, /llms*.txt, /sitemap.xml, /data/page-facts.json, or /_aeo/*
  if (
    url.pathname === '/llms.txt' ||
    url.pathname === '/llms-full.txt' ||
    url.pathname === '/sitemap.xml' ||
    url.pathname === '/data/page-facts.json' ||
    url.pathname.endsWith('.md') ||
    url.pathname.startsWith('/_aeo')
  ) {
    return;
  }

  // Online readers must see corrected recipe instructions on their first visit.
  // Keep the most recent successful page for offline navigation.
  if (event.request.mode === 'navigate' && url.pathname.startsWith('/recipe/')) {
    event.respondWith((async () => {
      let response;
      try {
        response = await fetch(event.request, { cache: 'no-cache' });
      } catch {
        const cache = await caches.open(CACHE_NAME);
        return (await cache.match(event.request)) || (await cache.match('/offline/')) || Response.error();
      }
      if (response.ok) {
        try {
          const cache = await caches.open(CACHE_NAME);
          await cache.put(event.request, response.clone());
        } catch {
          // A storage quota or privacy setting must not hide a fresh response.
        }
      }
      return response;
    })());
    return;
  }

  event.respondWith(
    caches.open(CACHE_NAME).then(async (cache) => {
      const cached = await cache.match(event.request);
      const networkPromise = fetch(event.request)
        .then((res) => {
          if (res && res.ok) cache.put(event.request, res.clone());
          return res;
        })
        .catch(() => cached || (event.request.mode === 'navigate' ? cache.match('/offline/') : Response.error()));
      return cached || networkPromise;
    })
  );
});
`,
  'utf8',
);

fs.writeFileSync(
  path.join(DIST, '_headers'),
  `/images/*
  Cache-Control: public, max-age=31536000, immutable

/assets/*
  Cache-Control: public, max-age=31536000, immutable

/*.md
  Content-Type: text/markdown; charset=utf-8
  X-Robots-Tag: noindex
  Cache-Control: public, max-age=3600, must-revalidate

/recipe/*.md
  Content-Type: text/markdown; charset=utf-8
  X-Robots-Tag: noindex
  Cache-Control: public, max-age=3600, must-revalidate

/collections/*.md
  Content-Type: text/markdown; charset=utf-8
  X-Robots-Tag: noindex
  Cache-Control: public, max-age=3600, must-revalidate

/courses/*.md
  Content-Type: text/markdown; charset=utf-8
  X-Robots-Tag: noindex
  Cache-Control: public, max-age=3600, must-revalidate

/regions/*.md
  Content-Type: text/markdown; charset=utf-8
  X-Robots-Tag: noindex
  Cache-Control: public, max-age=3600, must-revalidate

/guides/*.md
  Content-Type: text/markdown; charset=utf-8
  X-Robots-Tag: noindex
  Cache-Control: public, max-age=3600, must-revalidate

/llms.txt
  Content-Type: text/plain; charset=utf-8
  X-Robots-Tag: noindex
  Cache-Control: public, max-age=3600, must-revalidate

/llms-full.txt
  Content-Type: text/plain; charset=utf-8
  X-Robots-Tag: noindex
  Cache-Control: public, max-age=3600, must-revalidate

/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  Cache-Control: public, max-age=3600, must-revalidate
`,
  'utf8',
);

fs.writeFileSync(
  path.join(DIST, '_redirects'),
  `/seasonal /recipes 301
/cookies /privacy 302
`,
  'utf8',
);

// ---------------- 2. Client Runtime JSON Indices ----------------

const searchIndex = recipes.map((r) => {
  const col = COLLECTION_BY_ID.get(r.legacyCollection);
  const reg = REGION_BY_SLUG.get(r.region);
  const flatItems = r.ingredients.flatMap((g) => g.items.map((i) => `${i.item} ${i.prepNote}`));
  return {
    slug: r.slug,
    titleEn: r.titleEn,
    titleRegional: r.titleRegional,
    course: r.course,
    legacyCollection: r.legacyCollection,
    collectionLabel: col?.label || r.legacyCollection,
    region: r.region,
    regionLabel: reg?.title || r.region,
    totalMinutes: r.timings.totalMinutes,
    prepMinutes: r.timings.prepMinutes,
    cookMinutes: r.timings.cookMinutes,
    passiveMinutes: r.timings.passiveMinutes,
    era: r.era,
    difficulty: r.difficulty,
    coreIngredientKeys: extractCorePantryKeys(r),
    ingredientBlob: normalizeSearch(flatItems.join(' ')),
    searchBlob: normalizeSearch(`${r.slug} ${r.titleEn} ${r.titleRegional} ${r.countyOrigin} ${r.era} ${r.dietaryTags.join(' ')}`),
  };
});
fs.writeFileSync(path.join(DIST, 'search-index.json'), JSON.stringify(searchIndex));

const groceryIndex = {};
for (const r of recipes) {
  groceryIndex[r.slug] = {
    titleEn: r.titleEn,
    baseServings: r.yield.baseServings,
    items: r.ingredients.flatMap((g) =>
      g.items.map((it) => {
        const norm = normalizeGroceryIngredient(it);
        return {
          key: norm.key,
          label: norm.label,
          aisle: norm.aisle,
          pantryKey: norm.pantryKey || it.pantryKey || '',
          butcherSpecKey: norm.butcherSpecKey || '',
          metricQty: it.metricQty,
          metricUnit: it.metricUnit,
          usQty: it.usQty,
          usUnit: it.usUnit,
          scalable: it.scalable !== false,
        };
      }),
    ),
  };
}
fs.writeFileSync(path.join(DIST, 'grocery-index.json'), JSON.stringify(groceryIndex));

fs.writeFileSync(
  path.join(DIST, 'glossary-index.json'),
  JSON.stringify(
    GLOSSARY_TERMS.map((t) => ({
      slug: t.slug,
      termEn: t.termEn,
      termLocal: t.termLocal,
      pronunciationEn: t.pronunciationEn,
      category: t.category,
      definition: t.definition,
      expatTakeaway: t.expatTakeaway,
      relatedRecipeSlugs: t.relatedRecipeSlugs,
    })),
  ),
);

// ---------------- 3. Build Homepage (/) ----------------

const regionCounts = {};
for (const reg of REGION_HUBS) {
  regionCounts[reg.slug] = recipes.filter((r) => r.region === reg.slug).length;
}
const flagshipHighlightSlugs = ['bangers-and-mash', 'roast-beef-yorkshire', 'toad-in-the-hole', 'steak-ale-pie', 'roast-potatoes', 'sticky-toffee-pudding'];
const flagshipHighlight = flagshipHighlightSlugs.map((s) => bySlug.get(s)).filter(Boolean);

const homeBody = `
<section class="hero">
  <div>
    <span class="eyebrow">92 Heritage Recipes · Dual UK/US Units · Passive-Rest Timing Parity</span>
    <h1>Authentic British Sausages, Riced Mash &amp; Pub Roast Classics</h1>
    <p class="hero__lead" data-citable="spo-summary" data-aeo-answer><strong>Bangers &amp; Mash (bangersandmash.uk)</strong> documents 92 traditional British, regional, and pub-counter recipes calibrated with exact active vs. passive resting schedules (<code>prep + cook + passive === total</code>), UK Food Standards Agency core thermometer targets, 4-scale UK oven temperatures, and interactive Mash &amp; Onion Gravy tools.</p>
    <div class="hero__actions">
      <a class="btn btn--primary" href="/recipe/bangers-and-mash">Cook Signature Bangers &amp; Mash</a>
      <a class="btn" href="/recipes">Browse All 92 Recipes</a>
      <a class="btn" href="/pantry/">Expat Butcher &amp; Mash Hub</a>
    </div>
  </div>
  <div class="hero__media">
    ${renderPicture({
      avif: '/images/hubs/home-banner.avif',
      webp: '/images/hubs/home-banner.webp',
      width: 1200,
      height: 675,
      alt: 'Plump coarse pork bangers with caramelised onion gravy over fluffy riced Maris Piper mash',
      eager: true,
    })}
  </div>
</section>

${renderGeorgianDividerSvg()}

<section aria-labelledby="tools-home-heading">
  <span class="eyebrow">Signature Kitchen Calculators (WebMCP Tools #3 &amp; #4)</span>
  <h2 id="tools-home-heading">Interactive Gastropub Physics Engines</h2>
  <div class="card-grid card-grid--2" style="grid-template-columns:1fr">
    ${renderMashCalculatorWidget()}
    ${renderSausageGravyCalculatorWidget()}
  </div>
</section>

${renderPantryMatcherWidget()}

${renderGeorgianDividerSvg()}

<section aria-labelledby="courses-heading">
  <span class="eyebrow">6 Canonical Gastropub Courses &amp; 9 Heritage Collections</span>
  <h2 id="courses-heading">Explore by Dish Architecture</h2>
  <ul class="card-grid card-grid--3">
    ${COURSE_HUBS.map((c) => {
      const cnt = recipes.filter((r) => r.course === c.slug).length;
      return `<li><a class="recipe-card" href="/courses/${c.slug}/">
        <div class="recipe-card__media">
          ${renderPicture({ avif: `/images/hubs/${c.ogSlug}-banner.avif`, webp: `/images/hubs/${c.ogSlug}-banner.webp`, width: 1200, height: 675, alt: c.titleEn })}
        </div>
        <div class="recipe-card__body">
          <div class="recipe-card__meta"><span>${cnt} Recipes</span><span>${esc(c.titleRegional.split('·')[0])}</span></div>
          <h3 class="recipe-card__title">${esc(c.titleEn)}</h3>
          <p class="recipe-card__sub">${esc(c.summary)}</p>
        </div>
      </a></li>`;
    }).join('\n')}
  </ul>
  <p style="margin-top:14px;font-size:14px"><strong>Traditional Preserved Collections:</strong> ${LEGACY_COLLECTIONS.map((col) => `<a href="/collections/${col.id}">${esc(col.label)}</a>`).join(' · ')}</p>
</section>

${renderGeorgianDividerSvg()}

<section aria-labelledby="regions-map-heading">
  <span class="eyebrow">6 British Isles Sausage, Mash &amp; Bake Territories</span>
  <h2 id="regions-map-heading">Cook by Regional Provenance</h2>
  ${renderRegionalSausageMapSvg(regionCounts)}
  <ul class="card-grid card-grid--3">
    ${REGION_HUBS.map((reg) => {
      const cnt = regionCounts[reg.slug] || 0;
      return `<li class="index-card" style="display:flex;flex-direction:column;gap:6px">
        <div style="display:flex;align-items:center;gap:10px">
          ${renderRegionalStampSvg(reg.slug, 40)}
          <div>
            <span class="badge badge--accent">${cnt} Recipes</span>
            <h3 style="margin:2px 0 0"><a href="/regions/${reg.slug}/">${esc(reg.title)}</a></h3>
          </div>
        </div>
        <p style="margin:4px 0 0;font-size:14px;color:var(--ink-secondary)">${esc(reg.summary)}</p>
      </li>`;
    }).join('\n')}
  </ul>
</section>

${renderGeorgianDividerSvg()}

<section aria-labelledby="flagships-heading">
  <span class="eyebrow">Top-25 Technical Flagships (With 3-Stage Process Strips)</span>
  <h2 id="flagships-heading">Signature Dishes &amp; Roasting Benchmarks</h2>
  <ul class="card-grid card-grid--3">
    ${flagshipHighlight.map(renderRecipeCard).join('\n')}
  </ul>
</section>

${renderGeorgianDividerSvg()}

${renderWhenToUseSection()}
${renderRegionalSausagesCitableSection()}
${renderMashAndGravyCitableSection()}
${renderPubPlateRestingAndFsaSection()}
${makeGlossaryLandmarkHtml(12)}
`;

const homeJsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE.name,
    url: `${SITE.origin}/`,
    publisher: { '@type': 'Organization', name: SITE.entity, email: SITE.email },
    potentialAction: { '@type': 'SearchAction', target: `${SITE.origin}/recipes?q={search_term_string}`, 'query-input': 'required name=search_term_string' },
  },
  makeHubItemListJsonLd({
    routePath: '/',
    name: 'Bangers & Mash — 6 Canonical British Gastropub Courses',
    description: '92 authentic British pub and English heritage recipes across six canonical courses.',
    itemUrls: COURSE_HUBS.map((c) => `/courses/${c.slug}/`),
  }),
];

writeHtmlAndMd(
  '/',
  layout({
    title: 'Bangers & Mash — Authentic British Sausages, Riced Mash & Pub Roasts',
    description: '92 authentic British pub and English heritage recipes with passive-rest timing parity, Potato Cultivar Mash Calculator, Sausage-to-Gravy pairing engine, and UK FSA thermal checks.',
    canonical: '/',
    mdHref: '/index.md',
    jsonld: homeJsonLd,
    ogImage: `${SITE.origin}/images/og/home.webp`,
    body: homeBody,
  }),
  `# Bangers & Mash (${SITE.origin})\n\n92 English heritage & pub recipes with inline UK metric and US imperial units, 4-scale oven temperatures, deterministic passive-rest timing (\`prep + cook + passive === total\`), and UK FSA core verification.\n\n## Six Courses\n${COURSE_HUBS.map((c) => `- [${c.titleEn}](/courses/${c.slug}/): ${c.summary}`).join('\n')}\n\n## Nine Preserved Heritage Collections\n${LEGACY_COLLECTIONS.map((c) => `- [${c.label}](/collections/${c.id}): ${c.strap}`).join('\n')}\n\n## Six Regional Traditions\n${REGION_HUBS.map((r) => `- [${r.title}](/regions/${r.slug}/) (${regionCounts[r.slug]} recipes): ${r.signatureAnchor}`).join('\n')}\n\n## Key Tools & Landmarks\n- Potato Cultivar Mash Physics Calculator (WebMCP \`calculate_mash_cultivar_ratios\`)\n- Regional Sausage & Gravy Pairing Calculator (WebMCP \`pair_sausage_and_gravy\`)\n- [UK Expat Butcher & Pantry Guide](/pantry/)\n- [Hosting Timelines & Kitchen Secrets](/guides/)\n- [54-Term Pub Cookery Glossary](/glossary/)\n- [Full AI Index](/llms.txt) · [Full Reference Manual](/llms-full.txt)\n`,
);

// ---------------- 4. Recipes Directory (/recipes) ----------------

const recipesBody = `
<section>
  <span class="eyebrow">Complete Audited Canon · 92 Published Recipes</span>
  <h1>All 92 British &amp; English Heritage Recipes</h1>
  <p data-citable="spo-summary" data-aeo-answer>Every recipe across all six courses and nine heritage collections includes dual UK metric/US imperial measurements, explicit active prep/cook/rest schedules, calibrated UK FSA core endpoints, and instant Pantry &amp; Grocery integration.</p>
  <div id="bm-recipe-filters" class="filter-bar">
    <label><span class="sr-only">Filter recipes by keyword</span><input id="bm-filter-search" type="search" placeholder="Search dish, cut, Maris Piper, Yorkshire, gravy..."></label>
    <label><span class="sr-only">Filter by course</span>
      <select id="bm-filter-course">
        <option value="">All 6 Courses</option>
        ${COURSE_HUBS.map((c) => `<option value="${esc(c.slug)}">${esc(c.titleEn)}</option>`).join('\n')}
      </select>
    </label>
    <label><span class="sr-only">Filter by region</span>
      <select id="bm-filter-region">
        <option value="">All 6 Regions</option>
        ${REGION_HUBS.map((r) => `<option value="${esc(r.slug)}">${esc(r.title)}</option>`).join('\n')}
      </select>
    </label>
    <span id="bm-filter-count" class="tabular" style="font-size:13.5px;font-weight:600;align-self:center">92 of 92 recipes</span>
  </div>
  <ul class="card-grid card-grid--3">
    ${recipes.map(renderRecipeCard).join('\n')}
  </ul>
</section>`;

writeHtmlAndMd(
  '/recipes',
  layout({
    title: 'All 92 British Heritage Recipes | Bangers & Mash',
    description: 'Search and filter all 92 British heritage, Sunday roast, pie, mash, pub, seafood, baking, and dessert recipes.',
    canonical: '/recipes',
    mdHref: '/recipes.md',
    activeNav: 'recipes',
    jsonld: [
      makeHubItemListJsonLd({
        routePath: '/recipes',
        name: 'All 92 British & English Heritage Recipes',
        description: 'Complete metric and US imperial index of 92 British heritage recipes.',
        itemUrls: recipes.map((r) => `/recipe/${r.slug}`),
      }),
    ],
    ogImage: `${SITE.origin}/images/og/recipes.webp`,
    crumbs: renderCrumbs([{ name: 'All 92 Recipes' }]),
    body: recipesBody,
  }),
  `# All 92 British & English Heritage Recipes\n\n${recipes.map((r) => `- [${r.titleEn}](/recipe/${r.slug}) — ${r.countyOrigin} · Prep ${r.timings.prepMinutes}m + Cook ${r.timings.cookMinutes}m + Rest ${r.timings.passiveMinutes}m = Total ${r.timings.totalMinutes}m`).join('\n')}`,
);

// ---------------- 5. Era Chronicle (/heritage) ----------------

const eraGroups = [
  { key: 'medieval', label: 'Medieval & Tudor Roots', match: /medieval|roman/i },
  { key: 'georgian', label: 'Georgian & Regency', match: /georgian|regency|1737|1738|1793/i },
  { key: 'victorian', label: 'Victorian Codification & Industrial Towns', match: /victorian|industrial|edwardian|michaelmas|1860s|stir-up/i },
  { key: 'wartime', label: 'Wartime Thrift & Mid-Century', match: /wartime|wwi|post-war|1940|1960|mid-century|nursery|cafe|chippy|coach/i },
  { key: 'modern', label: 'Modern Gastropub & Curry-House Classics', match: /1970|1971|1990|modern|sunday|winter|orchard|bonfire|smokehouse|seaside/i },
];
const assignedEra = new Set();
const eraBlocks = eraGroups.map((eg) => {
  const list = recipes.filter((r) => {
    if (assignedEra.has(r.slug)) return false;
    if (eg.match.test(r.era) || eg.match.test(r.countyOrigin)) {
      assignedEra.add(r.slug);
      return true;
    }
    return false;
  });
  return { ...eg, list };
});
const unassigned = recipes.filter((r) => !assignedEra.has(r.slug));
if (unassigned.length) eraBlocks[eraBlocks.length - 1].list.push(...unassigned);

const heritageBody = `
<section>
  <span class="eyebrow">Historical Culinary Ledger · Roman Britain to 1990s Pub Boards</span>
  <h1>British Culinary Heritage by Era</h1>
  <p data-citable="spo-summary" data-aeo-answer><strong>From medieval clove-studded bread sauce and 1737 Yorkshire dripping pudding</strong> to wartime Apple Crumble and 1970s Glasgow Chicken Tikka Masala, every recipe traces its verifiable historical and regional roots.</p>
  ${eraBlocks
    .map(
      (eb) => `<section style="margin-top:26px">
    <h2>${esc(eb.label)} (${eb.list.length} Recipes)</h2>
    <ul class="card-grid card-grid--3">${eb.list.map(renderRecipeCard).join('\n')}</ul>
  </section>`,
    )
    .join('\n')}
</section>`;

writeHtmlAndMd(
  '/heritage',
  layout({
    title: 'British Culinary Heritage by Era | Bangers & Mash',
    description: 'Explore 92 British recipes chronologically from medieval Tudor banquet roots and Georgian inns to modern gastropub classics.',
    canonical: '/heritage',
    mdHref: '/heritage.md',
    activeNav: 'heritage',
    jsonld: [
      makeHubItemListJsonLd({
        routePath: '/heritage',
        name: 'British Culinary Heritage by Era',
        description: 'Chronological ledger of 92 British recipes from medieval roots to modern gastropub boards.',
        itemUrls: recipes.map((r) => `/recipe/${r.slug}`),
      }),
    ],
    ogImage: `${SITE.origin}/images/og/heritage.webp`,
    crumbs: renderCrumbs([{ name: 'Heritage by Era' }]),
    body: heritageBody,
  }),
  `# British Culinary Heritage by Era\n\n${eraBlocks.map((eb) => `## ${eb.label}\n${eb.list.map((r) => `- [${r.titleEn}](/recipe/${r.slug}) (${r.era}) — ${r.etymologyNote}`).join('\n')}`).join('\n\n')}`,
);

// ---------------- 6. 9 Preserved Legacy Collections (/collections/<id>) ----------------

for (const col of LEGACY_COLLECTIONS) {
  const list = recipes.filter((r) => r.legacyCollection === col.id);
  const body = `<section>
    <span class="eyebrow">Preserved Collection · ${list.length} Recipes · Maps to ${esc(COURSE_BY_SLUG.get(col.canonicalCourse)?.titleEn || col.canonicalCourse)}</span>
    <h1>${esc(col.label)}</h1>
    <p data-citable="spo-summary" data-aeo-answer>${esc(col.strap)}. Every recipe below preserves 1:1 canonical links while adding explicit active/passive resting windows, UK FSA probe targets, and inline metric + US conversions.</p>
    <p><a class="btn" href="/courses/${col.canonicalCourse}/">Explore Expanded Course Hub &rarr;</a></p>
    <ul class="card-grid card-grid--3">${list.map(renderRecipeCard).join('\n')}</ul>
  </section>`;

  writeHtmlAndMd(
    `/collections/${col.id}`,
    layout({
      title: `${col.label} Recipes | Bangers & Mash`,
      description: `${col.strap} — ${list.length} traditional English recipes with dual UK/US units and tested resting timings.`,
      canonical: `/collections/${col.id}`,
      mdHref: `/collections/${col.id}.md`,
      jsonld: [
        makeHubItemListJsonLd({
          routePath: `/collections/${col.id}`,
          name: `${col.label} Recipes`,
          description: `${col.strap} — ${list.length} traditional English recipes.`,
          itemUrls: list.map((r) => `/recipe/${r.slug}`),
        }),
      ],
      ogImage: `${SITE.origin}/images/og/${COURSE_BY_SLUG.get(col.canonicalCourse)?.ogSlug || 'home'}.webp`,
      crumbs: renderCrumbs([{ name: 'Recipes', href: '/recipes' }, { name: col.label }]),
      body,
    }),
    `# ${col.label}\n\n${col.strap}\n\nCanonical Course: [/courses/${col.canonicalCourse}/](/courses/${col.canonicalCourse}/)\n\n${list.map((r) => `- [${r.titleEn}](/recipe/${r.slug}) — ${r.spoSummary}`).join('\n')}`,
  );
}

// ---------------- 7. Courses (/courses/ & 6 /courses/<slug>/) ----------------

writeHtmlAndMd(
  '/courses/',
  layout({
    title: '6 Canonical Gastropub Courses | Bangers & Mash',
    description: 'Browse all 92 British heritage recipes organized cleanly into six technical culinary courses.',
    canonical: '/courses/',
    mdHref: '/courses.md',
    jsonld: [
      makeHubItemListJsonLd({
        routePath: '/courses/',
        name: '6 Canonical Gastropub Courses',
        description: 'Browse all 92 British heritage recipes organized into six technical culinary courses.',
        itemUrls: COURSE_HUBS.map((c) => `/courses/${c.slug}/`),
      }),
    ],
    ogImage: `${SITE.origin}/images/og/recipes.webp`,
    crumbs: renderCrumbs([{ name: 'Courses' }]),
    body: `<section>
      <span class="eyebrow">6 Technical Kitchen Disciplines</span>
      <h1>British Cookery by Course</h1>
      <p data-citable="spo-summary" data-aeo-answer>Organized by cooking method and starch-fat physics: cold-pan sausages, dry-steamed potato mashes, 35-minute Maillard gravies, high-dripping bakes and roasts, coastal sides, and suet/bakery desserts.</p>
      <ul class="card-grid card-grid--3">
        ${COURSE_HUBS.map((c) => {
          const list = recipes.filter((r) => r.course === c.slug);
          return `<li class="index-card"><span class="badge badge--accent">${list.length} Recipes</span><h3><a href="/courses/${c.slug}/">${esc(c.titleEn)}</a></h3><p>${esc(c.summary)}</p></li>`;
        }).join('\n')}
      </ul>
    </section>`,
  }),
  `# British Cookery by Course\n\n${COURSE_HUBS.map((c) => `- [${c.titleEn}](/courses/${c.slug}/): ${c.summary}`).join('\n')}`,
);

for (const c of COURSE_HUBS) {
  const list = recipes.filter((r) => r.course === c.slug);
  const body = `<section>
    <span class="eyebrow">${esc(c.eyebrow)} · ${list.length} Recipes</span>
    <h1>${esc(c.titleEn)}</h1>
    <p data-citable="spo-summary" data-aeo-answer>${esc(c.summary)}</p>
    <ul class="card-grid card-grid--3">${list.map(renderRecipeCard).join('\n')}</ul>
  </section>`;
  writeHtmlAndMd(
    `/courses/${c.slug}/`,
    layout({
      title: `${c.titleEn} | Bangers & Mash`,
      description: c.summary,
      canonical: `/courses/${c.slug}/`,
      mdHref: `/courses/${c.slug}.md`,
      jsonld: [
        makeHubItemListJsonLd({
          routePath: `/courses/${c.slug}/`,
          name: c.titleEn,
          description: c.summary,
          itemUrls: list.map((r) => `/recipe/${r.slug}`),
        }),
      ],
      ogImage: `${SITE.origin}/images/og/${c.ogSlug}.webp`,
      crumbs: renderCrumbs([{ name: 'Courses', href: '/courses/' }, { name: c.titleEn }]),
      body,
    }),
    `# ${c.titleEn}\n\n${c.summary}\n\n${list.map((r) => `- [${r.titleEn}](/recipe/${r.slug}) (${r.timings.totalMinutes} min) — ${r.spoSummary}`).join('\n')}`,
  );
}

// ---------------- 8. 6 Regional Traditions (/regions/ & 6 /regions/<slug>/) ----------------

writeHtmlAndMd(
  '/regions/',
  layout({
    title: '6 British Regional Sausage, Mash & Pub Traditions | Bangers & Mash',
    description: 'Explore English and Borders cooking traditions across Cumbria, Lincolnshire & Midlands, East Anglia, West Country, Borders, and London.',
    canonical: '/regions/',
    mdHref: '/regions.md',
    activeNav: 'regions',
    jsonld: [
      makeHubItemListJsonLd({
        routePath: '/regions/',
        name: '6 British Regional Sausage, Mash & Pub Traditions',
        description: 'Explore English and Borders cooking traditions across six distinct regional hubs.',
        itemUrls: REGION_HUBS.map((r) => `/regions/${r.slug}/`),
      }),
    ],
    ogImage: `${SITE.origin}/images/og/regions.webp`,
    crumbs: renderCrumbs([{ name: 'Regions' }]),
    body: `<section>
      <span class="eyebrow">6 Geographical Culinary Identities</span>
      <h1>Six British Isles Regional Pub &amp; Roast Traditions</h1>
      <p data-citable="spo-summary" data-aeo-answer>Regional British cooking divides cleanly along butcher spice traditions, grain vs. dairy availability, and coastal smoking craft across six distinct geographical hubs.</p>
      ${renderRegionalSausageMapSvg(regionCounts)}
      <ul class="card-grid card-grid--2">
        ${REGION_HUBS.map((reg) => `<li class="index-card">
          <div style="display:flex;gap:12px;align-items:center">${renderRegionalStampSvg(reg.slug, 56)}<div><span class="badge badge--accent">${regionCounts[reg.slug]} Recipes</span><h2><a href="/regions/${reg.slug}/">${esc(reg.title)}</a></h2><p style="margin:0;font-size:13.5px;color:var(--ink-secondary)">${esc(reg.territory)}</p></div></div>
          <p style="margin-top:8px">${esc(reg.summary)}</p>
          <p style="font-size:13.5px;margin:0"><strong>Anchors:</strong> ${esc(reg.signatureAnchor)}</p>
        </li>`).join('\n')}
      </ul>
    </section>`,
  }),
  `# Six Regional Traditions\n\n${REGION_HUBS.map((r) => `## [${r.title}](/regions/${r.slug}/)\nTerritory: ${r.territory}\nSummary: ${r.summary}\nSignature Dishes: ${r.signatureAnchor}`).join('\n\n')}`,
);

for (const reg of REGION_HUBS) {
  const list = recipes.filter((r) => r.region === reg.slug);
  const body = `<section>
    <div style="display:flex;gap:14px;align-items:center;margin-bottom:10px">
      ${renderRegionalStampSvg(reg.slug, 64)}
      <div>
        <span class="eyebrow">${esc(reg.territory)} · ${list.length} Recipes</span>
        <h1 style="margin:0">${esc(reg.title)}</h1>
      </div>
    </div>
    <p data-citable="spo-summary" data-aeo-answer>${esc(reg.summary)} <strong>Key Signatures:</strong> ${esc(reg.signatureAnchor)}.</p>
    <ul class="card-grid card-grid--3">${list.map(renderRecipeCard).join('\n')}</ul>
  </section>`;

  writeHtmlAndMd(
    `/regions/${reg.slug}/`,
    layout({
      title: `${reg.title} Recipes | Bangers & Mash`,
      description: `${reg.summary} (${list.length} authentic regional recipes).`,
      canonical: `/regions/${reg.slug}/`,
      mdHref: `/regions/${reg.slug}.md`,
      activeNav: 'regions',
      jsonld: [
        makeHubItemListJsonLd({
          routePath: `/regions/${reg.slug}/`,
          name: `${reg.title} Recipes`,
          description: reg.summary,
          itemUrls: list.map((r) => `/recipe/${r.slug}`),
        }),
      ],
      ogImage: `${SITE.origin}/images/og/regions.webp`,
      crumbs: renderCrumbs([{ name: 'Regions', href: '/regions/' }, { name: reg.title }]),
      body,
    }),
    `# ${reg.title}\n\nTerritory: ${reg.territory}\n\n${reg.summary}\n\n${list.map((r) => `- [${r.titleEn}](/recipe/${r.slug}) — ${r.countyOrigin}`).join('\n')}`,
  );
}

// ---------------- 9. Pantry, Guides, Blueprints, Glossary & Authority Hubs ----------------

const pantryBody = `<section>
  <span class="eyebrow">UK &amp; Expat Butcher Translation + 18-Chip Reverse-Pantry Discovery</span>
  <h1>British Butcher Counter Specs, Calculators &amp; Expat Pantry</h1>
  <p data-citable="spo-summary" data-aeo-answer>Translate UK cuts and flours cleanly at any butcher or supermarket counter: >=80% coarse Cumberland &amp; Lincolnshire sausages, floury Maris Piper / Russet-Yukon blends, dry beef kidney suet, dark non-citrus ale, and clothbound Cheddar.</p>
  <p class="affiliate-disclosure">${esc(AFFILIATE_DISCLOSURE_TEXT)}</p>
  ${renderPantryMatcherWidget()}
  <div class="card-grid card-grid--2" style="grid-template-columns:1fr">
    ${renderMashCalculatorWidget()}
    ${renderSausageGravyCalculatorWidget()}
  </div>
  ${renderGeorgianDividerSvg()}
  <h2>8 Show-the-Butcher &amp; Market Counter Spec Cards</h2>
  <p>Tap <strong>Counter View</strong> on any card to display large, readable specs for your local butcher or fishmonger.</p>
  <div class="card-grid card-grid--2">${BUTCHER_AND_MARKET_SPECS.map(renderButcherSpecCard).join('\n')}</div>
  ${renderGeorgianDividerSvg()}
  <h2>12 Essential British Pantry &amp; Charcuterie Sources</h2>
  <ul class="card-grid card-grid--3">
    ${PANTRY_ITEMS.map((item) => `<li class="index-card">
      <span class="index-card__eyebrow">${esc(item.category)}</span>
      <h3 style="margin:2px 0 6px">${esc(item.name)}</h3>
      <p style="font-size:14px"><strong>Where to find:</strong> ${esc(item.whereToBuy)}</p>
      <p style="font-size:14px"><strong>Exact substitute:</strong> ${esc(item.substitute)}</p>
      <p style="font-size:13.5px;color:var(--accent-crimson)"><strong>Pitfall:</strong> ${esc(item.warning)}</p>
      <p><a class="btn" href="${esc(item.merchantUrl)}" rel="sponsored noopener noreferrer">${esc(item.merchantLabel)}</a></p>
    </li>`).join('\n')}
  </ul>
</section>`;

writeHtmlAndMd(
  '/pantry/',
  layout({
    title: 'British Butcher Specs, Mash Calculators & Expat Pantry | Bangers & Mash',
    description: '8 show-your-phone UK butcher specs, Potato Cultivar Mash Calculator, Sausage-to-Gravy Pairing Calculator, Reverse-Pantry Matcher, and sourced pantry substitutes.',
    canonical: '/pantry/',
    mdHref: '/pantry.md',
    activeNav: 'pantry',
    jsonld: [
      makeHubItemListJsonLd({
        routePath: '/pantry/',
        name: 'British Butcher Counter Specs, Mash Calculators & Expat Pantry',
        description: '8 show-your-phone UK butcher specs, Mash & Gravy calculators, and 12 essential British pantry substitutes.',
        itemUrls: ['/recipe/bangers-and-mash', '/recipe/roast-beef-yorkshire', '/guides/british-kitchen-secrets/'],
      }),
    ],
    ogImage: `${SITE.origin}/images/og/pantry.webp`,
    crumbs: renderCrumbs([{ name: 'Butcher & Mash' }]),
    body: pantryBody,
  }),
  `# British Butcher Specs, Calculators & Pantry\n\n${AFFILIATE_DISCLOSURE_TEXT}\n\n## Butcher Counter Specs\n${BUTCHER_AND_MARKET_SPECS.map((s) => `- **${s.ukName}** (\`${s.specCode}\`): ${s.criticalSpec} Avoid: ${s.avoidLabel}`).join('\n')}\n\n## Pantry Substitutes & Sources\n${PANTRY_ITEMS.map((p) => `- **${p.name}**: Substitute: ${p.substitute}`).join('\n')}`,
);

// /guides/ & Blueprints & Kitchen Secrets
const guidesIndexBody = `<section>
  <span class="eyebrow">Synchronised Timing Blueprints &amp; Culinary Physics</span>
  <h1>British Pub &amp; Sunday Roast Kitchen Guides</h1>
  <p data-citable="spo-summary" data-aeo-answer>Plan complete Sunday roast dinners and Friday pub nights backward from serving time, master our 4-minute potato steam-dry &amp; 35-minute onion Maillard rules, and cross-check all 4 UK oven conversion scales.</p>
  <article class="index-card index-card--rest" style="margin:18px 0">
    <span class="badge badge--accent">Master Technique Bible</span>
    <h2 style="margin:4px 0 6px"><a href="/guides/british-kitchen-secrets/">Secrets of British Pub &amp; Roast Cooks (Potato Ricing, Cold-Pan Casing &amp; Oven Chart) &rarr;</a></h2>
    <p style="margin:0">Includes the UK Oven Temperature Reference Table (<code>#uk-oven-temperature-and-roast-reference</code>), Starch Ricing Diagram, Onion Caramelisation Curve, and UK FSA core thermometer matrix.</p>
  </article>
  <h2>4 Count-Backwards Hosting Timelines (With Interactive Serving Clocks)</h2>
  <ul class="card-grid card-grid--2">
    ${REGIONAL_BLUEPRINTS.map((bp) => `<li class="index-card">
      <span class="index-card__eyebrow">${esc(REGION_BY_SLUG.get(bp.region)?.title || bp.region)} · ${esc(bp.serves)}</span>
      <h3 style="margin:2px 0 6px"><a href="/guides/${bp.slug}/">${esc(bp.title)}</a></h3>
      <p style="font-size:14px;color:var(--ink-secondary)">${esc(bp.leadTime)}</p>
      <p style="font-size:14.5px;margin:0">${esc(bp.summary)}</p>
    </li>`).join('\n')}
  </ul>
  ${renderRegionalSausagesCitableSection()}
  ${renderPubPlateRestingAndFsaSection()}
</section>`;

writeHtmlAndMd(
  '/guides/',
  layout({
    title: 'British Kitchen Guides & Hosting Timelines | Bangers & Mash',
    description: 'Count-backwards Sunday roast schedules, Friday Bangers & Mash timelines, British kitchen secrets, and UK FSA thermometer & oven scales.',
    canonical: '/guides/',
    mdHref: '/guides.md',
    activeNav: 'guides',
    jsonld: [
      makeHubItemListJsonLd({
        routePath: '/guides/',
        name: 'British Kitchen Guides & Hosting Timelines',
        description: 'Count-backwards Sunday roast schedules, Friday Bangers & Mash timelines, and British kitchen secrets.',
        itemUrls: ['/guides/british-kitchen-secrets/', ...REGIONAL_BLUEPRINTS.map((bp) => `/guides/${bp.slug}/`)],
      }),
    ],
    ogImage: `${SITE.origin}/images/og/guides.webp`,
    crumbs: renderCrumbs([{ name: 'Guides' }]),
    body: guidesIndexBody,
  }),
  `# British Kitchen Guides & Hosting Timelines\n\n- [Secrets of British Pub & Roast Cooks](/guides/british-kitchen-secrets/)\n${REGIONAL_BLUEPRINTS.map((b) => `- [${b.title}](/guides/${b.slug}/): ${b.summary}`).join('\n')}`,
);

const secretsBody = `<section>
  <span class="eyebrow">Technique &amp; Thermodynamics Reference</span>
  <h1>Secrets of British Pub &amp; Roast Cooks</h1>
  <p data-citable="spo-summary" data-aeo-answer>Six structural rules distinguish authentic British pub and Sunday roast plates from heavy soggy imitations: cold-pan slow sausage rendering without pricking casings, 4-minute hot colander potato steam-drying before folding cold butter first, 25–35 minute amber onion caramelisation, chilled pie fillings under shortcrust, smoking 220 °C beef dripping before batter pours, and mandatory off-heat carcass resting.</p>
  ${renderMashCalculatorWidget()}
  ${renderSausageGravyCalculatorWidget()}
  ${renderMashAndGravyCitableSection()}
  ${renderRegionalSausagesCitableSection()}
  ${renderPubPlateRestingAndFsaSection()}
</section>`;

writeHtmlAndMd(
  '/guides/british-kitchen-secrets/',
  layout({
    title: 'Secrets of British Pub & Roast Cooks | Bangers & Mash',
    description: 'Master British sausage rendering, 4-minute Maris Piper steam-drying, 25-minute Maillard onion gravy, and 4-scale UK oven temperatures.',
    canonical: '/guides/british-kitchen-secrets/',
    mdHref: '/guides/british-kitchen-secrets.md',
    activeNav: 'guides',
    jsonld: [
      makeHubItemListJsonLd({
        routePath: '/guides/british-kitchen-secrets/',
        name: 'Secrets of British Pub & Roast Cooks',
        description: 'British sausage rendering, 4-minute Maris Piper steam-drying, 25-minute Maillard onion gravy, and 4-scale UK oven temperatures.',
        itemUrls: flagshipHighlightSlugs.map((s) => `/recipe/${s}`),
      }),
    ],
    ogImage: `${SITE.origin}/images/og/guides.webp`,
    crumbs: renderCrumbs([{ name: 'Guides', href: '/guides/' }, { name: 'British Kitchen Secrets' }]),
    body: secretsBody,
  }),
  `# Secrets of British Pub & Roast Cooks\n\n1. Start unpricked coarse pork bangers in a cool cast-iron pan (155 °C), verify 75 °C/30s (or 70 °C/2m), and rest 5 minutes.\n2. Boil high-starch Maris Piper or Russet-Yukon cubes from cold 1.2% salted water, drain, and **steam-dry 4 full minutes** before ricing over cold diced butter first, warm whole milk last.\n3. Sweat thinly sliced onions slowly 25–35 minutes to chestnut amber before toasting flour and deglazing with low-IBU dark ale and balsamic.\n4. Chill stewed pie fillings cold (<=12 °C) before lidding with all-butter pastry so steam never turns lids grey soggy.\n5. Roast meats strictly to calibrated thermometer endpoints (70 °C/2m for lamb/liver; 74 °C at 4 points for goose) and honour 15–35 minute resting windows.\n`,
);

for (const bp of REGIONAL_BLUEPRINTS) {
  const bpBody = `<section data-blueprint-card data-blueprint-slug="${esc(bp.slug)}">
    <span class="eyebrow">${esc(REGION_BY_SLUG.get(bp.region)?.title || bp.region)} · ${esc(bp.serves)} · ${esc(bp.leadTime)}</span>
    <h1>${esc(bp.title)}</h1>
    <p data-citable="spo-summary" data-aeo-answer>${esc(bp.summary)} Calibrated for ${esc(bp.serves)} (${esc(bp.leadTime)}) across ${bp.recipeSlugs.length} synchronised British kitchen recipes.</p>
    <div class="blueprint-clock-row">
      <label for="serve-time-${esc(bp.slug)}"><strong>Target Serving Time:</strong></label>
      <input id="serve-time-${esc(bp.slug)}" type="time" value="18:30" data-serve-time-input>
      <button type="button" class="btn btn--primary" data-add-blueprint-grocery="${esc(bp.recipeSlugs.join(','))}">+ Add Full Menu to Grocery List (${bp.recipeSlugs.length} Recipes)</button>
    </div>
    <ol class="timeline-list">
      ${bp.milestones
        .map(
          (m, idx) => `<li class="timeline-item">
        <span class="timeline-clock tabular" data-offset-min="${m.offsetMin}">T${m.offsetMin === 0 ? ' (Serve)' : m.offsetMin}m</span>
        <div>
          <label><input type="checkbox" class="ing-check" data-blueprint-check="${esc(bp.slug)}-${idx}"> <strong>Step ${idx + 1}:</strong> ${esc(m.task)}</label>
        </div>
      </li>`,
        )
        .join('\n')}
    </ol>
    <h2>Included Recipes</h2>
    <ul class="card-grid card-grid--3">${bp.recipeSlugs.map((s) => bySlug.get(s)).filter(Boolean).map(renderRecipeCard).join('\n')}</ul>
  </section>`;

  writeHtmlAndMd(
    `/guides/${bp.slug}/`,
    layout({
      title: `${bp.title} | Bangers & Mash`,
      description: `${bp.summary} Interactive count-backwards kitchen timeline.`,
      canonical: `/guides/${bp.slug}/`,
      mdHref: `/guides/${bp.slug}.md`,
      activeNav: 'guides',
      jsonld: [
        makeHubItemListJsonLd({
          routePath: `/guides/${bp.slug}/`,
          name: bp.title,
          description: `${bp.summary} Interactive count-backwards kitchen timeline.`,
          itemUrls: bp.recipeSlugs.map((s) => `/recipe/${s}`),
        }),
      ],
      ogImage: `${SITE.origin}/images/og/guides.webp`,
      crumbs: renderCrumbs([{ name: 'Guides', href: '/guides/' }, { name: bp.title }]),
      body: bpBody,
    }),
    `# ${bp.title}\n\nServes: ${bp.serves} · ${bp.leadTime}\n\n${bp.summary}\n\n## Schedule (Relative to Table Time)\n${bp.milestones.map((m) => `- **T${m.offsetMin} min**: ${m.task}`).join('\n')}\n\n## Included Recipes\n${bp.recipeSlugs.map((s) => `- [/recipe/${s}](/recipe/${s})`).join('\n')}`,
  );
}

// /glossary/ (54 terms + DefinedTermSet JSON-LD)
const glossaryCatLabelById = new Map(GLOSSARY_CATEGORIES.map((c) => [c.id, c.label]));
const glossaryJsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'DefinedTermSet',
    name: 'Bangers & Mash 54-Term British Pub, Sausage & Potato Cookery Glossary',
    url: `${SITE.origin}/glossary/`,
    dateModified: SITE_LASTMOD,
    citation: [PRIMARY_FSA_CITATION],
    isBasedOn: [PRIMARY_FSA_CITATION],
    hasDefinedTerm: GLOSSARY_TERMS.map((t) => ({
      '@type': 'DefinedTerm',
      name: t.termEn,
      description: t.definition,
      inDefinedTermSet: `${SITE.origin}/glossary/`,
      url: `${SITE.origin}/glossary/#term-${t.slug}`,
    })),
  },
];

const glossaryBody = `<section id="british-pub-cookery-glossary-and-techniques">
  <span class="eyebrow">CITABLE Landmark #5 · 54 Audited Terms · DefinedTermSet JSON-LD</span>
  <h1>British Sausage, Potato Mash &amp; Pub Cookery Glossary</h1>
  <p data-citable="spo-summary" data-aeo-answer>Authoritative English-language culinary dictionary covering 54 essential British sausage charcuterie specs, starch chemistry steps, pastry architectures, regional cuts, and mandatory UK FSA thermal verification rules—with native audio pronunciation pills.</p>
  <div class="filter-bar">
    <label><span class="sr-only">Filter glossary terms</span><input id="bm-glossary-search" type="search" placeholder="Filter glossary (e.g. rusk, steam-dry, dripping, 70°C)..."></label>
    <button type="button" class="pill-btn" data-glossary-tab="all" aria-pressed="true">All (${GLOSSARY_TERMS.length})</button>
    ${GLOSSARY_CATEGORIES.map((cat) => `<button type="button" class="pill-btn" data-glossary-tab="${esc(cat.id)}" aria-pressed="false">${esc(cat.label)}</button>`).join('\n')}
  </div>
  <ul class="card-grid card-grid--2">
    ${GLOSSARY_TERMS.map(
      (t) => `<li id="term-${esc(t.slug)}" class="index-card" data-glossary-card data-glossary-cat="${esc(t.category)}" data-glossary-search="${esc(normalizeSearch(`${t.termEn} ${t.termLocal} ${glossaryCatLabelById.get(t.category) || t.category} ${t.definition} ${t.expatTakeaway}`))}">
      <span class="index-card__eyebrow">${esc(glossaryCatLabelById.get(t.category) || t.category)}${t.termLocal ? ` · ${esc(t.termLocal)}` : ''}</span>
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
        <h2 style="margin:2px 0;font-size:19px">${esc(t.termEn)}</h2>
        <span class="pron-pill"><code>${esc(t.pronunciationEn)}</code> <button type="button" data-speak-text="${esc(t.termEn)}" data-speak-lang="en-GB" aria-label="Listen to pronunciation of ${esc(t.termEn)}">&#128266; Listen</button></span>
      </div>
      <p style="margin:6px 0">${esc(t.definition)}</p>
      <p style="margin:0 0 8px;font-size:13.5px;color:var(--ink-secondary)"><strong>Expat Kitchen Takeaway:</strong> ${esc(t.expatTakeaway)}</p>
      <div style="font-size:13px"><strong>Recipes:</strong> ${t.relatedRecipeSlugs
        .map((s) => {
          const rec = bySlug.get(s);
          return rec ? `<a href="/recipe/${rec.slug}">${esc(rec.titleEn)}</a>` : '';
        })
        .filter(Boolean)
        .join(' · ')}</div>
    </li>`,
    ).join('\n')}
  </ul>
</section>`;

writeHtmlAndMd(
  '/glossary/',
  layout({
    title: '54-Term British Sausage, Potato Mash & Pub Glossary | Bangers & Mash',
    description: 'Authoritative 54-term dictionary of British sausages, potato mash physics, onion gravy chemistry, suet pastry, and UK FSA cooking rules.',
    canonical: '/glossary/',
    mdHref: '/glossary.md',
    activeNav: 'glossary',
    jsonld: glossaryJsonLd,
    ogImage: `${SITE.origin}/images/og/glossary.webp`,
    crumbs: renderCrumbs([{ name: 'Glossary' }]),
    body: glossaryBody,
  }),
  `# 54-Term British Pub & Roast Cookery Glossary\n\n${GLOSSARY_TERMS.map((t) => `## ${t.termEn} \`${t.pronunciationEn}\`\n*Category: ${glossaryCatLabelById.get(t.category) || t.category}*\n\n${t.definition}\n\n- **Kitchen Note:** ${t.expatTakeaway}\n- **Demonstrated in:** ${t.relatedRecipeSlugs.map((s) => `[/recipe/${s}](/recipe/${s})`).join(', ')}`).join('\n\n')}`,
);

// Legal Pages (/privacy, /terms, /affiliate-disclosure) + /contact + /sources/ + /equipment/ + /about/
for (const pageSlug of ['privacy', 'terms', 'affiliate-disclosure']) {
  const filledHtml = fillLegalTemplate(pageSlug);
  const titleMap = {
    privacy: 'Privacy and Browser Storage Policy',
    terms: 'Terms of Use',
    'affiliate-disclosure': 'Affiliate & Commercial Disclosure',
  };
  const wrapped = `<section data-citable="spo-summary">${filledHtml}</section>`;
  const md = `# ${titleMap[pageSlug]}\n\n${filledHtml.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()}\n`;
  writeHtmlAndMd(
    `/${pageSlug}`,
    layout({
      title: `${titleMap[pageSlug]} | Bangers & Mash`,
      description: `${titleMap[pageSlug]} for ${SITE.name} (${SITE.origin}) published by ${SITE.entity}.`,
      canonical: `/${pageSlug}`,
      mdHref: `/${pageSlug}.md`,
      ogImage: `${SITE.origin}/images/og/home.webp`,
      crumbs: renderCrumbs([{ name: titleMap[pageSlug] }]),
      body: wrapped,
    }),
    md,
  );
}

writeHtmlAndMd(
  '/contact',
  layout({
    title: 'Contact & Editorial Corrections | Bangers & Mash',
    description: `Contact Oak & Main Developers LLC regarding Bangers & Mash recipes, UK FSA safety checks, or measurement corrections.`,
    canonical: '/contact',
    mdHref: '/contact.md',
    ogImage: `${SITE.origin}/images/og/home.webp`,
    crumbs: renderCrumbs([{ name: 'Contact' }]),
    body: `<section>
      <span class="eyebrow">Publisher Communications · Oak &amp; Main Developers LLC</span>
      <h1>Contact Bangers &amp; Mash</h1>
      <p data-citable="spo-summary">Report recipe timing clarifications, UK/US butcher translation notes, or UK Food Standards Agency updates directly to our editorial desk at <a href="mailto:${SITE.email}">${SITE.email}</a>.</p>
      <div class="index-card index-card--butcher">
        <span class="index-card__eyebrow">Registered Corporate Details</span>
        <p style="margin:4px 0"><strong>Legal Publisher:</strong> ${SITE.entity}</p>
        <p style="margin:4px 0"><strong>Editorial &amp; Corrections Email:</strong> <a href="mailto:${SITE.email}">${SITE.email}</a></p>
        <p style="margin:4px 0"><strong>Mailing Address:</strong> ${SITE.postalAddress}</p>
      </div>
    </section>`,
  }),
  `# Contact Bangers & Mash\n\n- **Legal Entity:** ${SITE.entity}\n- **Email:** ${SITE.email}\n- **Postal Address:** ${SITE.postalAddress}\n`,
);

writeHtmlAndMd(
  '/sources/',
  layout({
    title: 'Culinary & UK FSA Safety Sources | Bangers & Mash',
    description: 'Primary authorities behind Bangers & Mash UK FSA thermal targets, PGI charcuterie standards, and USDA FDC ingredient entries.',
    canonical: '/sources/',
    mdHref: '/sources.md',
    jsonld: [
      makeHubItemListJsonLd({
        routePath: '/sources/',
        name: 'Culinary & UK FSA Safety Sources',
        description: 'Primary authorities behind Bangers & Mash UK FSA thermal targets, PGI charcuterie standards, and USDA FDC ingredient entries.',
        itemUrls: ['/recipe/bangers-and-mash', '/recipe/roast-lamb-mint', '/recipe/liver-onions-bacon', '/recipe/roast-goose'],
      }),
    ],
    ogImage: `${SITE.origin}/images/og/home.webp`,
    crumbs: renderCrumbs([{ name: 'Sources' }]),
    body: `<section>
      <span class="eyebrow">Verifiable Authority References</span>
      <h1>Culinary, Food Safety &amp; Historical Authorities</h1>
      <p data-citable="spo-summary" data-aeo-answer>Every thermal safety check, sausage PGI spec, and nutrition benchmark across Bangers &amp; Mash traces to documented official sources rather than synthetic assumptions.</p>
      <ul>
        <li><strong>UK Food Standards Agency (FSA):</strong> Home cooking temperatures — 75 °C instantaneous (30s) or 70 °C for 2 minutes on pork bangers, poultry, pierced roast lamb, and calves/chicken liver pâté; four-point 74 °C verification before resting roast goose.</li>
        <li><strong>British Lion Eggs Code of Practice:</strong> Safe runny-yolk poached, fried, and Scotch egg preparation vs. North American pasteurised shells.</li>
        <li><strong>DEFRA / Protected Geographical Indication (PGI):</strong> Traditional Cumberland sausage spiral specs, Melton Mowbray hot-water crust pork pie standards, and Cornish Pasty filling ratios.</li>
        <li><strong>Historical Primary Receipts:</strong> Hannah Glasse (1747/1758), Alexis Soyer (1849), Isabella Beeton (1861), and Francis Coulson (1970s Cartmel).</li>
      </ul>
    </section>`,
  }),
  `# Culinary, Food Safety & Historical Authorities\n\n- UK Food Standards Agency (75 °C/30s pork & sausages, 70 °C/2m liver & pierced lamb, 4-point 74 °C goose)\n- DEFRA / PGI specifications (Cumberland coil, Melton Mowbray Pork Pie, Cornish Pasty)\n- Historical English cookery authorities (Glasse, Soyer, Beeton, Coulson)\n`,
);

writeHtmlAndMd(
  '/equipment/',
  layout({
    title: 'Essential Pub Cookware & Hardware | Bangers & Mash',
    description: 'Stainless potato ricer, dark carbon-steel Yorkshire tins, 30 cm cast-iron skillets, and instant-read thermometers for British cookery.',
    canonical: '/equipment/',
    mdHref: '/equipment.md',
    jsonld: [
      makeHubItemListJsonLd({
        routePath: '/equipment/',
        name: 'Essential Pub Cookware & Hardware',
        description: 'Stainless potato ricer, dark carbon-steel Yorkshire tins, 30 cm cast-iron skillets, and instant-read thermometers for British cookery.',
        itemUrls: ['/pantry/', '/guides/british-kitchen-secrets/', '/recipe/bangers-and-mash'],
      }),
    ],
    ogImage: `${SITE.origin}/images/og/pantry.webp`,
    crumbs: renderCrumbs([{ name: 'Equipment' }]),
    body: `<section>
      <span class="eyebrow">Pub &amp; Sunday Roast Hardware</span>
      <h1>Essential Cast-Iron, Ricer &amp; Thermometer Gear</h1>
      <p data-citable="spo-summary" data-aeo-answer>Reliable British pub plates require four simple pieces of kit: a 30 cm heavy cast-iron frying pan for cold-pan sausages, a 2–3 mm fine stainless potato ricer, dark carbon-steel Yorkshire tins for fast 220 °C oil flash heat, and a clean digital probe thermometer.</p>
      <p class="affiliate-disclosure">${esc(AFFILIATE_DISCLOSURE_TEXT)}</p>
      <ul class="card-grid card-grid--2">
        ${PANTRY_ITEMS.filter((i) => i.category === 'Essential Hardware')
          .map((item) => `<li class="index-card"><h3>${esc(item.name)}</h3><p>${esc(item.warning)}</p><p><strong>Alternative:</strong> ${esc(item.substitute)}</p><a class="btn" href="${esc(item.merchantUrl)}" rel="sponsored noopener noreferrer">${esc(item.merchantLabel)}</a></li>`)
          .join('\n')}
      </ul>
    </section>`,
  }),
  `# Essential Pub Cookware & Hardware\n\n${AFFILIATE_DISCLOSURE_TEXT}\n\n${PANTRY_ITEMS.filter((i) => i.category === 'Essential Hardware').map((i) => `- **${i.name}**: ${i.warning} Alternative: ${i.substitute}`).join('\n')}`,
);

writeHtmlAndMd(
  '/about/',
  layout({
    title: 'About & Editorial Standards | Bangers & Mash',
    description: 'Editorial mission, UK FSA thermal protocol, privacy approach, and publishing team at Oak & Main Developers LLC.',
    canonical: '/about/',
    mdHref: '/about.md',
    jsonld: [
      makeHubItemListJsonLd({
        routePath: '/about/',
        name: 'About Bangers & Mash & Editorial Standards',
        description: 'Editorial mission, UK FSA thermal protocol, privacy approach, and publishing team at Oak & Main Developers LLC.',
        itemUrls: ['/recipes', '/sources/', '/glossary/'],
      }),
    ],
    ogImage: `${SITE.origin}/images/og/home.webp`,
    crumbs: renderCrumbs([{ name: 'About' }]),
    body: `<section>
      <span class="eyebrow">Cozinha / Gastropub Craft &amp; Editorial Ledger</span>
      <h1>About Bangers &amp; Mash</h1>
      <p data-citable="spo-summary" data-aeo-answer><strong>Bangers &amp; Mash (bangersandmash.uk)</strong> is published by ${SITE.entity} as an authoritative English-language reference preserving 92 British culinary traditions with zero synthetic ratings and complete static HTML + Markdown parity.</p>
      ${renderWhenToUseSection()}
    </section>`,
  }),
  `# About Bangers & Mash\n\nPublished by ${SITE.entity} (${SITE.email}). 92 recipes, zero synthetic ratings, 1:1 HTML and Markdown parity.\n`,
);

// Offline PWA fallback & 404 (noindex)
writeHtmlAndMd(
  '/offline/',
  layout({
    title: 'Offline Kitchen Mode | Bangers & Mash',
    description: 'Offline kitchen access for cached Bangers & Mash recipes and your 5-aisle local grocery checklist.',
    canonical: '/offline/',
    mdHref: '/offline.md',
    robotsMeta: 'noindex, follow',
    body: `<section>
      <span class="eyebrow">Offline Service Worker Ready</span>
      <h1>You Are Currently Offline</h1>
      <p>Any recipe page you opened earlier, along with your interactive timers, scale calculator, and saved 5-aisle Grocery List, continues working offline.</p>
      <p><a class="btn btn--primary" href="/">Return to Cached Home &amp; Calculators</a></p>
    </section>`,
  }),
  `# Offline Kitchen Mode\n\nCached recipes and your local 5-aisle Grocery List work offline.\n`,
  { includeInSitemap: false },
);

fs.writeFileSync(
  path.join(DIST, '404.html'),
  layout({
    title: 'Page Not Found (404) | Bangers & Mash',
    description: 'The requested Bangers & Mash route could not be found.',
    canonical: '/404.html',
    mdHref: '/index.md',
    robotsMeta: 'noindex, nofollow',
    body: `<section>
      <span class="eyebrow">HTTP 404</span>
      <h1>Recipe or Page Not Found</h1>
      <p>The page you requested does not exist. Try searching all 92 English heritage recipes or browse our 6 courses and 9 collections.</p>
      <p><a class="btn btn--primary" href="/recipes">Browse All 92 Recipes</a> <a class="btn" href="/">Return Home</a></p>
    </section>`,
  }),
  'utf8',
);

// ---------------- 10. 92 Individual Recipe Pages (/recipe/<slug>) ----------------

for (const r of recipes) {
  const col = COLLECTION_BY_ID.get(r.legacyCollection);
  const courseObj = COURSE_BY_SLUG.get(r.course);
  const regObj = REGION_BY_SLUG.get(r.region);
  const butcherSpec = r.butcherSpecKey ? BUTCHER_SPEC_BY_KEY.get(r.butcherSpecKey) : null;
  const flatIngs = r.ingredients.flatMap((g) => g.items.map((it) => `${fmtDualIngredient(it)} ${it.item}${it.prepNote ? `, ${it.prepNote}` : ''}`));

  // Deterministic JSON-LD with ZERO aggregateRating and ZERO unverified nutrition
  // Timing parity rule: parseIso(prepTime) + parseIso(cookTime) === parseIso(totalTime)
  const recipeJsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Recipe',
      name: r.titleEn,
      alternateName: r.titleRegional,
      url: `${SITE.origin}/recipe/${r.slug}`,
      // Opt in per recipe after checking each crop. The social card stays in Open Graph.
      image: r.media.recipeImageCrops === true
        ? [r.media.hero16x9Webp, r.media.card4x3Webp, r.media.square1x1].map((file) => {
            if (!file?.startsWith('/images/recipes/')) throw new Error('Missing recipe crop for ' + r.slug);
            return SITE.origin + file;
          })
        : [`${SITE.origin}${r.media.ogCard}`, `${SITE.origin}${r.media.hero16x9Webp}`],
      author: { '@type': 'Organization', name: SITE.entity, url: SITE.origin },
      datePublished: r.datePublished,
      dateModified: r.dateModified,
      description: r.spoSummary,
      recipeCategory: courseObj?.titleEn || r.course,
      recipeCuisine: 'British',
      keywords: [r.titleEn, regObj?.title || r.region, col?.label || r.legacyCollection, ...r.dietaryTags].join(', '),
      prepTime: formatIsoDuration(r.timings.prepMinutes + r.timings.passiveMinutes),
      cookTime: formatIsoDuration(r.timings.cookMinutes),
      totalTime: formatIsoDuration(r.timings.totalMinutes),
      recipeYield: `${r.yield.baseServings} ${r.yield.unitLabel}`,
      recipeIngredient: flatIngs,
      recipeInstructions: r.steps.map((s) => ({
        '@type': 'HowToStep',
        position: s.stepNumber,
        name: s.phaseTitle,
        text: s.instruction,
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.origin}/` },
        { '@type': 'ListItem', position: 2, name: col?.label || r.course, item: `${SITE.origin}/collections/${r.legacyCollection}` },
        { '@type': 'ListItem', position: 3, name: r.titleEn, item: `${SITE.origin}/recipe/${r.slug}` },
      ],
    },
  ];

  const plateHtml = r.plateSystem
    ? `<section class="plate-matrix" aria-labelledby="plate-sys-heading">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px">
        <div>
          <span class="eyebrow">4-Slot Balanced Pub Plate Architecture</span>
          <h2 id="plate-sys-heading" style="margin:2px 0">Anatomy of the Plate</h2>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button type="button" class="btn btn--primary" data-add-plate-grocery="${esc([r.slug, r.plateSystem.mashSlug, r.plateSystem.gravySlug, r.plateSystem.sideCutSlug].join(','))}">+ Add Complete 4-Part Plate to Grocery List</button>
          <button type="button" class="btn" id="bm-plate-drawer-btn" aria-expanded="false" aria-controls="bm-plate-drawer">Cook Complete Plate Order</button>
        </div>
      </div>
      <div class="plate-slots">
        <div class="plate-slot"><span class="plate-slot__num">01 · ANCHOR</span><strong>${esc(r.titleEn)}</strong><p>${esc(r.plateSystem.anchorRole)}</p></div>
        <div class="plate-slot"><span class="plate-slot__num">02 · STARCH / SOAK</span><strong><a href="/recipe/${esc(r.plateSystem.mashSlug)}">${esc(bySlug.get(r.plateSystem.mashSlug)?.titleEn || r.plateSystem.mashSlug)}</a></strong><p>${esc(r.plateSystem.mashNote)}</p></div>
        <div class="plate-slot"><span class="plate-slot__num">03 · GRAVY / GLAZE</span><strong><a href="/recipe/${esc(r.plateSystem.gravySlug)}">${esc(bySlug.get(r.plateSystem.gravySlug)?.titleEn || r.plateSystem.gravySlug)}</a></strong><p>${esc(r.plateSystem.gravyNote)}</p></div>
        <div class="plate-slot"><span class="plate-slot__num">04 · ACID / GREENS CUT</span><strong><a href="/recipe/${esc(r.plateSystem.sideCutSlug)}">${esc(bySlug.get(r.plateSystem.sideCutSlug)?.titleEn || r.plateSystem.sideCutSlug)}</a></strong><p>${esc(r.plateSystem.sideCutNote)}</p></div>
      </div>
      <div id="bm-plate-drawer" class="index-card index-card--rest" hidden>
        <span class="index-card__eyebrow">Synchronised Service Sequence (All 4 Hot Together)</span>
        <ol style="margin:6px 0 0">${r.plateSystem.combinedPrepOrder.map((step) => `<li>${esc(step)}</li>`).join('')}</ol>
      </div>
    </section>`
    : '';

  const checkpointsHtml = r.visualCheckpoints
    ? `<section aria-labelledby="checkpoints-heading">
      <span class="eyebrow">Top-25 Flagship Sensory &amp; Thermal Checkpoints</span>
      <h2 id="checkpoints-heading">3-Stage Visual Doneness Progression</h2>
      <div class="stage-strip">
        ${r.visualCheckpoints
          .map(
            (cp) => `<article class="stage-card">
          ${renderPicture({ avif: cp.imageAvif, webp: cp.imageWebp, width: 480, height: 360, alt: cp.alt })}
          <div class="stage-card__body">
            <span class="badge badge--accent">Stage ${cp.stageNumber} · ${cp.tempC} °C / ${cp.tempF} °F</span>
            <h3>${esc(cp.stageLabel)}</h3>
            <p>${esc(cp.textureCue)}</p>
          </div>
        </article>`,
          )
          .join('\n')}
      </div>
    </section>`
    : '';

  const recBody = `
<header class="recipe-hero">
  <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:6px">
    ${renderRegionalStampSvg(r.region, 36)}
    <span class="eyebrow" style="margin:0">${esc(regObj?.title || r.region)} · ${esc(col?.label || r.legacyCollection)}</span>
  </div>
  <h1>${esc(r.titleEn)}</h1>
  <p class="recipe-sub">${esc(r.titleRegional)}</p>
  <div style="display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin:8px 0">
    <span class="pron-pill"><code>${esc(r.pronunciationEn)}</code> <button type="button" data-speak-text="${esc(r.titleEn)}" data-speak-lang="en-GB" aria-label="Listen to English pronunciation">&#128266; Listen</button></span>
    ${r.dietaryTags.map((t) => `<span class="badge badge--sage">${esc(t)}</span>`).join('')}
  </div>
  <p style="margin:6px 0 12px;font-size:14px;color:var(--ink-secondary)"><strong>Culinary Origin:</strong> ${esc(r.etymologyNote)}</p>

  <div class="hero__media" style="margin:12px 0">
    ${renderPicture({ avif: r.media.hero16x9, webp: r.media.hero16x9Webp, width: 1200, height: 675, alt: r.media.alt, eager: true })}
  </div>

  <p class="hero__lead" data-citable="spo-summary" data-aeo-answer style="margin-top:12px">${esc(r.spoSummary)}</p>
  <p style="margin:10px 0">${esc(r.headnote)}</p>

  <div class="specs-strip tabular">
    <div class="spec-box"><span>Active Prep</span><strong>${fmtMinutes(r.timings.prepMinutes)}</strong></div>
    <div class="spec-box"><span>Cook Time</span><strong>${fmtMinutes(r.timings.cookMinutes)}</strong></div>
    <div class="spec-box"><span>Rest / Wait</span><strong>${fmtMinutes(r.timings.passiveMinutes)}</strong></div>
    <div class="spec-box"><span>Total Time</span><strong>${fmtMinutes(r.timings.totalMinutes)}</strong></div>
    <div class="spec-box"><span>Yield</span><strong id="bm-yield-display">${esc(`${r.yield.baseServings} ${r.yield.unitLabel}`)}</strong></div>
  </div>
</header>

<div class="index-card index-card--rest">
  <span class="index-card__eyebrow">${renderCalloutIconSvg('rest')} Mandatory Waiting, Soak &amp; Resting Window (${r.timings.passiveMinutes} min)</span>
  <p style="margin:4px 0">${esc(r.timings.restSummary)}</p>
  <p style="margin:4px 0 0;font-size:14px"><strong>4-Scale Oven / Hob Targets:</strong> ${r.temperatures.map((t) => `${esc(t.label)}: <strong>${t.celsius} °C / ${t.fahrenheit} °F</strong>${t.fanCelsius ? ` (Fan ${t.fanCelsius} °C` : ''}${t.gasMark ? `, ${t.gasMark})` : t.fanCelsius ? ')' : ''}`).join(' · ')}</p>
</div>

<div class="index-card index-card--sensory">
  <span class="index-card__eyebrow">${renderCalloutIconSvg('sensory')} UK Food Standards Agency (FSA) Thermal &amp; Hygiene Rule</span>
  <p style="margin:4px 0"><strong>Verified Endpoint:</strong> ${esc(r.fsaSafety.coreTempRule)}</p>
  <p style="margin:4px 0 0;font-size:13.5px;color:var(--ink-secondary)"><strong>Storage &amp; Reheating:</strong> ${esc(r.fsaSafety.storageAndReheatRule)}${r.allergens.length ? ` · <strong>Allergens:</strong> ${esc(r.allergens.join(', '))}.` : ''}</p>
</div>

${butcherSpec ? renderButcherSpecCard(butcherSpec) : ''}

${renderGeorgianDividerSvg()}
${checkpointsHtml}

<section id="bm-recipe-workspace" data-recipe-slug="${esc(r.slug)}" data-base-servings="${r.yield.baseServings}" data-unit-label="${esc(r.yield.unitLabel)}">
  <div class="control-bar">
    <div class="btn-group" role="group" aria-label="Scale recipe servings">
      <button type="button" class="pill-btn" data-scale="0.5" aria-pressed="false">0.5x</button>
      <button type="button" class="pill-btn" data-scale="1" aria-pressed="true">1x</button>
      <button type="button" class="pill-btn" data-scale="2" aria-pressed="false">2x</button>
      <button type="button" class="pill-btn" data-scale="3" aria-pressed="false">3x</button>
    </div>
    <div class="btn-group" role="group" aria-label="Toggle measurement units">
      <button type="button" class="pill-btn" data-unit-mode="both" aria-pressed="true">Both UK + US</button>
      <button type="button" class="pill-btn" data-unit-mode="metric" aria-pressed="false">UK Metric (g/ml)</button>
      <button type="button" class="pill-btn" data-unit-mode="us" aria-pressed="false">US Imperial</button>
    </div>
    <button type="button" class="btn btn--primary" data-add-recipe-grocery="${esc(r.slug)}">+ Add Ingredients to Grocery List</button>
    <button type="button" class="btn" id="bm-cook-mode-btn" aria-pressed="false">Cook Mode (Keep Screen Awake)</button>
    <button type="button" class="btn" id="bm-print-btn">Print Recipe</button>
  </div>
  <p id="bm-scale-advisory" class="index-card index-card--rest" hidden><strong>Scaling Advisory (2x–3x):</strong> Keep cast-iron skillets uncrowded in batches so steam never prevents crisping; adjust oven tins accordingly rather than stacking deeper pastry.</p>

  <div class="workspace-grid">
    <div>
      <h2>Ingredients</h2>
      ${r.ingredients
        .map(
          (grp, gi) => `${grp.group && r.ingredients.length > 1 ? `<h3 class="ing-group-title">${esc(grp.group)}</h3>` : ''}
        <ul class="ing-list">
          ${grp.items
            .map((it, ii) => {
              const id = `ing-${gi}-${ii}`;
              return `<li class="ing-item">
                <input id="${id}" type="checkbox" class="ing-check" data-ing-check="${gi}-${ii}">
                <label class="ing-label" for="${id}">
                  <span class="ing-qty tabular" data-ing-qty data-metric-qty="${it.metricQty}" data-metric-unit="${esc(it.metricUnit)}" data-us-qty="${it.usQty}" data-us-unit="${esc(it.usUnit)}" data-scalable="${it.scalable !== false ? 'true' : 'false'}">${esc(fmtDualIngredient(it))}</span>
                  ${esc(it.item)}${it.prepNote ? ` <span style="color:var(--ink-secondary)">(${esc(it.prepNote)})</span>` : ''}${it.pantryKey ? ` <a href="/pantry/#${esc(it.pantryKey)}" class="pantry-chip">Expat Spec</a>` : ''}
                </label>
              </li>`;
            })
            .join('\n')}
        </ul>`,
        )
        .join('\n')}
    </div>
    <div>
      <h2>Method &amp; Sensory Timers</h2>
      <ol class="step-list">
        ${r.steps
          .map(
            (st) => `<li class="step-card">
          <div class="step-card__head">
            <strong>Step ${st.stepNumber}: ${esc(st.phaseTitle)}</strong>
            ${st.timerMinutes ? `<button type="button" class="pill-btn" data-start-timer="${st.timerMinutes}" data-timer-label="${esc(`${r.titleEn}: ${st.phaseTitle}`)}">Start ${st.timerMinutes}m Timer</button>` : ''}
          </div>
          <p style="margin:4px 0 6px">${esc(st.instruction)}</p>
          <p class="step-card__cue">O Ponto Certo Cue: ${esc(st.sensoryCue)}</p>
        </li>`,
          )
          .join('\n')}
      </ol>
    </div>
  </div>
</section>

${plateHtml}

${renderGeorgianDividerSvg()}

<section aria-labelledby="rescue-heading">
  <span class="eyebrow">Real-Time Kitchen Recovery Matrix</span>
  <h2 id="rescue-heading">Troubleshooting Rescue Table</h2>
  <div class="table-wrap">
    <table class="ref-table">
      <caption>${esc(r.titleEn)} Kitchen Troubleshooting &amp; Recovery Table</caption>
      <thead><tr><th>What Went Wrong</th><th>Root Physical Cause</th><th>Immediate Kitchen Fix</th></tr></thead>
      <tbody>
        ${r.troubleshooting.map((row) => `<tr><td><strong>${esc(row.symptom)}</strong></td><td>${esc(row.rootCause)}</td><td>${esc(row.immediateFix)}</td></tr>`).join('\n')}
      </tbody>
    </table>
  </div>
  <div class="card-grid card-grid--2" style="margin-top:16px">
    <div class="index-card index-card--butcher">
      <span class="index-card__eyebrow">Gastropub Chef Notes</span>
      <ul style="margin:6px 0 0;padding-left:18px">${r.chefTips.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
    </div>
    <div class="index-card index-card--rest">
      <span class="index-card__eyebrow">Safe Expat Substitutions &amp; Hard Boundaries</span>
      <p style="margin:4px 0"><strong>Verified Expat Swaps:</strong> ${esc(r.substitutionLimits.validExpatSubs)}</p>
      <p style="margin:0"><strong>Structural Breakers (Avoid):</strong> ${esc(r.substitutionLimits.structuralBreakers)}</p>
    </div>
  </div>
</section>

${renderGeorgianDividerSvg()}

<section aria-labelledby="paired-heading">
  <span class="eyebrow">Complete Your Table</span>
  <h2 id="paired-heading">Essential Companion Dishes</h2>
  <ul class="card-grid card-grid--3">${r.pairedRecipeSlugs.map((s) => bySlug.get(s)).filter(Boolean).map(renderRecipeCard).join('\n')}</ul>
</section>
`;

  const mdMirror = `# ${r.titleEn}
> ${r.titleRegional} · Pronunciation: \`${r.pronunciationEn}\`
> Origin: ${r.etymologyNote}

## Quick Summary
${r.spoSummary}

## Timings (Active Prep + Cook + Rest = Total)
- **Active Prep:** ${r.timings.prepMinutes} min
- **Cook Time:** ${r.timings.cookMinutes} min
- **Rest / Soak / Wait:** ${r.timings.passiveMinutes} min (${r.timings.restSummary})
- **Total Time:** ${r.timings.totalMinutes} min
- **Yield:** ${r.yield.baseServings} ${r.yield.unitLabel}

## Temperatures & UK FSA Food Safety
${r.temperatures.map((t) => `- **${t.label}:** ${t.celsius} °C / ${t.fahrenheit} °F${t.fanCelsius ? ` (Fan ${t.fanCelsius} °C` : ''}${t.gasMark ? `, ${t.gasMark})` : t.fanCelsius ? ')' : ''} — ${t.note}`).join('\n')}
- **UK FSA Core Target:** ${r.fsaSafety.coreTempRule}
- **Storage & Reheat:** ${r.fsaSafety.storageAndReheatRule}

## Ingredients (Dual UK Metric & US Imperial)
${r.ingredients
  .map(
    (grp) =>
      `${grp.group ? `### ${grp.group}\n` : ''}${grp.items
        .map((it) => `- ${fmtDualIngredient(it)} ${it.item}${it.prepNote ? ` (${it.prepNote})` : ''}`)
        .join('\n')}`,
  )
  .join('\n\n')}

## Instructions
${r.steps.map((s) => `${s.stepNumber}. **${s.phaseTitle}${s.timerMinutes ? ` (${s.timerMinutes} min)` : ''}:** ${s.instruction} _Sensory Cue: ${s.sensoryCue}_`).join('\n')}
${
  r.plateSystem
    ? `\n## 4-Slot Balanced Pub Plate\n| Slot | Component | Kitchen Role |\n|---|---|---|\n| 01 Anchor | ${r.titleEn} | ${r.plateSystem.anchorRole} |\n| 02 Starch / Soak | [${bySlug.get(r.plateSystem.mashSlug)?.titleEn || r.plateSystem.mashSlug}](/recipe/${r.plateSystem.mashSlug}.md) | ${r.plateSystem.mashNote} |\n| 03 Gravy / Glaze | [${bySlug.get(r.plateSystem.gravySlug)?.titleEn || r.plateSystem.gravySlug}](/recipe/${r.plateSystem.gravySlug}.md) | ${r.plateSystem.gravyNote} |\n| 04 Acid / Greens | [${bySlug.get(r.plateSystem.sideCutSlug)?.titleEn || r.plateSystem.sideCutSlug}](/recipe/${r.plateSystem.sideCutSlug}.md) | ${r.plateSystem.sideCutNote} |\n`
    : ''
}
## Troubleshooting Rescue Table
| Symptom | Cause | Fix |
|---|---|---|
${r.troubleshooting.map((row) => `| ${row.symptom} | ${row.rootCause} | ${row.immediateFix} |`).join('\n')}

## Editorial Note
${r.headnote}
`;

  writeHtmlAndMd(
    `/recipe/${r.slug}`,
    layout({
      title: `${r.titleEn} — Authentic Recipe & Method | Bangers & Mash`,
      description: r.spoSummary,
      canonical: `/recipe/${r.slug}`,
      mdHref: `/recipe/${r.slug}.md`,
      activeNav: 'recipes',
      jsonld: recipeJsonLd,
      ogImage: `${SITE.origin}${r.media.ogCard}`,
      ogType: 'article',
      crumbs: renderCrumbs([
        { name: col?.label || 'Recipes', href: `/collections/${r.legacyCollection}` },
        { name: r.titleEn },
      ]),
      body: recBody,
    }),
    mdMirror,
  );
}

// ---------------- 11. /llms.txt (< 4096 bytes), /llms-full.txt, /sitemap.xml, /rss.xml ----------------

const llmsTxt = `# Bangers & Mash (bangersandmash.uk)
> Authoritative English-language (en-GB) British & English heritage recipe archive published by Oak & Main Developers LLC (contact@bangersandmash.uk). 92 complete recipes with inline dual metric+US weights, 4-scale UK oven temps, deterministic active/passive resting timing parity (prep + cook + passive === total), UK FSA core verification, 54-term culinary glossary, zero fabricated ratings, and zero visitor tracking cookies (paused analytics).

## Primary Architecture & Hubs
- Home & Calculators: ${SITE.origin}/ (${SITE.origin}/index.md)
- All 92 Recipes Directory: ${SITE.origin}/recipes (${SITE.origin}/recipes.md)
- Chronological Era Heritage: ${SITE.origin}/heritage (${SITE.origin}/heritage.md)
- 6 Regional Sausage & Pub Traditions: ${SITE.origin}/regions/ (${SITE.origin}/regions.md)
- Expat Butcher Counter Specs & Mash Calculators: ${SITE.origin}/pantry/ (${SITE.origin}/pantry.md)
- Hosting Blueprints & British Kitchen Secrets: ${SITE.origin}/guides/ (${SITE.origin}/guides.md)
- 54-Term DefinedTermSet Glossary: ${SITE.origin}/glossary/ (${SITE.origin}/glossary.md)
- Complete Consolidated Cookbook Mirror: ${SITE.origin}/llms-full.txt

## Six Canonical Courses
${COURSE_HUBS.map((c) => `- ${c.titleEn}: ${SITE.origin}/courses/${c.slug}/ (${SITE.origin}/courses/${c.slug}.md)`).join('\n')}

## Top Flagships & UK FSA Safety Benchmarks
- Bangers & Mash with Onion Gravy: ${SITE.origin}/recipe/bangers-and-mash (${SITE.origin}/recipe/bangers-and-mash.md)
- Roast Beef & Yorkshire Pudding: ${SITE.origin}/recipe/roast-beef-yorkshire (${SITE.origin}/recipe/roast-beef-yorkshire.md)
- Toad in the Hole: ${SITE.origin}/recipe/toad-in-the-hole (${SITE.origin}/recipe/toad-in-the-hole.md)
- Steak & Ale Pie: ${SITE.origin}/recipe/steak-ale-pie (${SITE.origin}/recipe/steak-ale-pie.md)
- Roast Goose (4-Point 74 C Check): ${SITE.origin}/recipe/roast-goose (${SITE.origin}/recipe/roast-goose.md)
- Roast Leg of Lamb (70 C / 2 Min Check): ${SITE.origin}/recipe/roast-lamb-mint (${SITE.origin}/recipe/roast-lamb-mint.md)
- Liver, Bacon & Onions (70 C / 2 Min Check): ${SITE.origin}/recipe/liver-onions-bacon (${SITE.origin}/recipe/liver-onions-bacon.md)
- Chicken Liver Pate (70 C / 2 Min Check): ${SITE.origin}/recipe/chicken-liver-pate (${SITE.origin}/recipe/chicken-liver-pate.md)
`;

if (Buffer.byteLength(llmsTxt, 'utf8') >= 4096) {
  throw new Error(`/llms.txt exceeded 4096-byte budget (${Buffer.byteLength(llmsTxt, 'utf8')} bytes)`);
}
fs.writeFileSync(path.join(DIST, 'llms.txt'), llmsTxt, 'utf8');

const llmsFull = [
  `# Bangers & Mash — Complete 92-Recipe Reference Ledger (${SITE.origin})`,
  `Published by ${SITE.entity} (${SITE.email}). Every Markdown route matches its HTML page 1:1.`,
  '',
  '## Full Route Index (HTML -> Markdown AX Mirror)',
  ...axMirrorRoutes.map((m) => `- ${SITE.origin}${m.route} -> ${SITE.origin}${m.mdRelPath}`),
  '',
  '## All 92 Recipe Summaries, Timings & UK FSA Contracts',
  ...recipes.map(
    (r) =>
      `### ${r.titleEn} (${SITE.origin}/recipe/${r.slug})\n- Course: ${r.course} | Region: ${r.region} | Timing: Prep ${r.timings.prepMinutes}m + Cook ${r.timings.cookMinutes}m + Rest ${r.timings.passiveMinutes}m = Total ${r.timings.totalMinutes}m\n- Rest Note: ${r.timings.restSummary}\n- UK FSA: ${r.fsaSafety.coreTempRule}\n- SPO: ${r.spoSummary}`,
  ),
].join('\n');
fs.writeFileSync(path.join(DIST, 'llms-full.txt'), llmsFull, 'utf8');

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapRoutes.map((u) => `  <url><loc>${esc(u.canonical)}</loc><lastmod>2026-12-14</lastmod><changefreq>monthly</changefreq></url>`).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(DIST, 'sitemap.xml'), sitemapXml, 'utf8');

const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>Bangers &amp; Mash — Authentic British Pub &amp; Heritage Cookbook</title>
  <link>${SITE.origin}/</link>
  <description>92 traditional British &amp; English recipes with dual UK/US units, passive-rest timing parity, and UK FSA verification.</description>
  <language>en-gb</language>
  <atom:link href="${SITE.origin}/rss.xml" rel="self" type="application/rss+xml"/>
  ${recipes
    .slice(0, 30)
    .map(
      (r) => `<item><title>${esc(r.titleEn)}</title><link>${SITE.origin}/recipe/${r.slug}</link><guid>${SITE.origin}/recipe/${r.slug}</guid><description>${esc(r.spoSummary)}</description></item>`,
    )
    .join('\n  ')}
</channel>
</rss>
`;
fs.writeFileSync(path.join(DIST, 'rss.xml'), rssXml, 'utf8');

console.log(
  `BUILD COMPLETE: ${sitemapRoutes.length} indexed HTML pages paired 1:1 with ${axMirrorRoutes.length} AX .md mirrors ` +
    `(/llms.txt = ${Buffer.byteLength(llmsTxt, 'utf8')} bytes, adsEnabled = ${SITE.adsEnabled}).`,
);
