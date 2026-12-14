#!/usr/bin/env node
// Gate 7 Live HTTPS Production & D1/KV Cutover Audit (Bangers & Mash v2.2.0-gm):
// Audits live production https://bangersandmash.uk:
// - www -> apex 301 canonicalization, /_aeo/attribution 405, inert /ga4.js, /privacy required notice
// - All core HTML routes, preserved legacy collections & recipes, .md AX mirrors (text/markdown)
// - Accept: text/markdown content negotiation, /llms.txt < 4096B, 0 AggregateRating, 0 fake telemetry
// - UK FSA safety endpoints (roast-lamb-mint, liver-onions-bacon, chicken-liver-pate, roast-goose, bangers-and-mash)
// - Strict D1 ledger JSON match against ['bangersandmash', 'uk'].join('.').

import { execSync } from 'node:child_process';

process.env.NODE_USE_ENV_PROXY = process.env.NODE_USE_ENV_PROXY || '1';
const ORIGIN = 'https://bangersandmash.uk';
const WWW = 'https://www.bangersandmash.uk';
const DOMAIN = ['bangersandmash', 'uk'].join('.');

const failures = [];
let passed = 0;

async function checkFetch(url, { headers = {}, method = 'GET', redirect = 'follow', expectStatus = 200 } = {}) {
  const res = await fetch(url, { method, headers, redirect });
  if (res.status !== expectStatus) {
    failures.push(`${method} ${url}: expected status ${expectStatus}, got ${res.status}`);
    return null;
  }
  passed++;
  return res;
}

async function main() {
  // 1. Canonical www -> apex 301 & security / legacy redirects
  const wwwRes = await checkFetch(`${WWW}/recipe/bangers-and-mash`, { redirect: 'manual', expectStatus: 301 });
  if (wwwRes) {
    const loc = wwwRes.headers.get('location') || '';
    if (loc !== `${ORIGIN}/recipe/bangers-and-mash`) failures.push(`www 301 location mismatch: ${loc}`);
  }
  await checkFetch(`${ORIGIN}/seasonal`, { redirect: 'manual', expectStatus: 301 });
  await checkFetch(`${ORIGIN}/cookies`, { redirect: 'manual', expectStatus: 302 });

  // 2. Zero-telemetry isolation
  await checkFetch(`${ORIGIN}/_aeo/attribution`, { method: 'POST', expectStatus: 405 });
  const ga4Res = await checkFetch(`${ORIGIN}/ga4.js`);
  if (ga4Res) {
    const txt = await ga4Res.text();
    if (/googletagmanager\.com/.test(txt)) failures.push('Live /ga4.js leaked googletagmanager.com');
  }

  // 3. Core HTML + Legal Routes
  for (const p of [
    '/',
    '/recipes',
    '/heritage',
    '/collections/pub',
    '/collections/roasts',
    '/courses/classic-bangers-and-regional-sausages/',
    '/regions/london-pie-mash-and-pub-classics/',
    '/pantry/',
    '/guides/',
    '/guides/british-kitchen-secrets/',
    '/glossary/',
    '/sources/',
    '/equipment/',
    '/about/',
    '/contact',
    '/privacy',
    '/terms',
    '/affiliate-disclosure',
  ]) {
    const res = await checkFetch(`${ORIGIN}${p}`);
    if (res) {
      if (res.headers.get('x-content-type-options') !== 'nosniff') failures.push(`${p}: missing nosniff header`);
      const body = await res.text();
      if (/AggregateRating|googletagmanager\.com/i.test(body)) failures.push(`${p}: forbidden rating or telemetry in live HTML`);
      if (p === '/privacy' && !body.includes('Application Google Analytics is paused pending reviewed visitor controls.')) {
        failures.push('Live /privacy missing required paused analytics sentence');
      }
      if (p === '/' && !body.includes('id="uk-oven-temperature-and-roast-reference"')) {
        failures.push('Live / missing #uk-oven-temperature-and-roast-reference');
      }
    }
  }

  // 4. AX Mirrors, Content Negotiation, /llms.txt, robots.txt, sw.js & Assets
  for (const mdp of ['/index.md', '/recipes.md', '/glossary.md', '/pantry.md', '/recipe/bangers-and-mash.md', '/recipe/roast-beef-yorkshire.md']) {
    const res = await checkFetch(`${ORIGIN}${mdp}`);
    if (res && !(res.headers.get('content-type') || '').includes('text/markdown')) {
      failures.push(`${mdp}: expected text/markdown Content-Type, got ${res.headers.get('content-type')}`);
    }
  }
  const negRes = await checkFetch(`${ORIGIN}/recipe/bangers-and-mash`, { headers: { Accept: 'text/markdown' } });
  if (negRes && !(negRes.headers.get('content-type') || '').includes('text/markdown')) {
    failures.push(`Accept: text/markdown negotiation returned ${negRes.headers.get('content-type')}`);
  }
  const llmsRes = await checkFetch(`${ORIGIN}/llms.txt`);
  if (llmsRes) {
    const txt = await llmsRes.text();
    if (Buffer.byteLength(txt, 'utf8') >= 4096) failures.push('Live /llms.txt exceeded 4096 bytes');
  }
  await checkFetch(`${ORIGIN}/llms-full.txt`);
  await checkFetch(`${ORIGIN}/robots.txt`);
  await checkFetch(`${ORIGIN}/sitemap.xml`);
  await checkFetch(`${ORIGIN}/sw.js`);
  await checkFetch(`${ORIGIN}/manifest.webmanifest`);
  await checkFetch(`${ORIGIN}/search-index.json`);
  await checkFetch(`${ORIGIN}/grocery-index.json`);
  await checkFetch(`${ORIGIN}/images/og/bangers-and-mash.webp`);
  await checkFetch(`${ORIGIN}/images/process/bangers-and-mash-s1.webp`);
  await checkFetch(`${ORIGIN}/images/process/roast-beef-yorkshire-s2.avif`);
  await checkFetch(`${ORIGIN}/non-existent-golden-master-check`, { expectStatus: 404 });

  // 5. UK FSA Live Safety Spot Checks
  for (const [slug, regex] of [
    ['roast-lamb-mint', /70\s*°C.*2\s*(?:continuous\s+|full\s+)?minutes/i],
    ['liver-onions-bacon', /70\s*°C.*2\s*(?:full\s+)?minutes/i],
    ['chicken-liver-pate', /70\s*°C.*2\s*(?:full\s+)?minutes/i],
    ['roast-goose', /74\s*°C.*165\s*°F/i],
    ['bangers-and-mash', /75\s*°C\s*\(167\s*°F\)/i],
  ]) {
    const r = await checkFetch(`${ORIGIN}/recipe/${slug}`);
    if (r) {
      const html = await r.text();
      if (!regex.test(html)) failures.push(`Live /recipe/${slug} failed UK FSA check (${regex})`);
    }
  }

  // 6. Strict D1 Ledger JSON Check
  try {
    const raw = execSync(
      'npx --yes wrangler d1 execute master-aeo-db --remote --command "SELECT d.id, d.domain, d.status, q.id as queue_id, q.issue_state as queue_status FROM domains d JOIN action_queue q ON q.domain_id = d.id WHERE d.id = \'dom_bangersandmash\' AND q.id = 30 LIMIT 1;" --json',
      { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] },
    );
    const parsed = JSON.parse(raw);
    const rows = parsed?.[0]?.results || parsed?.results || [];
    const matched = rows.some((row) => row.domain === DOMAIN && row.id === 'dom_bangersandmash');
    if (!matched) failures.push('D1 ledger row for dom_bangersandmash / queue 30 not verified');
    else passed++;
  } catch (err) {
    failures.push(`D1 verification error: ${err.message}`);
  }

  if (failures.length) {
    console.error(`\nGATE 7 LIVE AUDIT FAILED (${failures.length} failures, ${passed} checks passed):\n- ` + failures.join('\n- '));
    process.exit(1);
  }
  console.log(`\nGATE 7 LIVE AUDIT PASSED: ${passed}/${passed} checks passed on ${ORIGIN} (0 failures).`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
