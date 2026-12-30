import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import worker from './worker.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.resolve(__dirname, '..', 'dist');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.avif': 'image/avif',
  '.webp': 'image/webp',
  '.png': 'image/png',
};

function createDistEnv() {
  let d1Touched = false;
  const assetsMap = new Map();
  const walk = (dir) => {
    if (!fs.existsSync(dir)) return;
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, e.name);
      if (e.isDirectory()) walk(full);
      else assetsMap.set('/' + path.relative(DIST_DIR, full).replace(/\\/g, '/'), full);
    }
  };
  walk(DIST_DIR);

  return {
    env: {
      ASSETS: {
        async fetch(req) {
          const u = new URL(req.url);
          const disk = assetsMap.get(u.pathname);
          if (!disk) return new Response('Not found', { status: 404 });
          const ext = path.extname(disk).toLowerCase();
          return new Response(fs.readFileSync(disk), {
            status: 200,
            headers: { 'Content-Type': MIME[ext] || 'application/octet-stream' },
          });
        },
      },
      AEO_MD_KV: {
        async get(key) {
          const rel = key.replace(/^bangersandmash\.uk\//, '');
          const p = path.join(DIST_DIR, rel);
          return fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : null;
        },
      },
      AEO_DB: {
        prepare() {
          d1Touched = true;
          throw new Error('Zero-telemetry invariant violated: AEO_DB must never be called');
        },
      },
    },
    wasD1Touched: () => d1Touched,
  };
}

async function reqPath(pathname, { host = 'bangersandmash.uk', method = 'GET', headers = {} } = {}) {
  const ctx = createDistEnv();
  const request = new Request(`https://${host}${pathname}`, { method, headers });
  const res = await worker.fetch(request, ctx.env);
  assert.equal(ctx.wasD1Touched(), false, `D1 touched during ${method} ${pathname}`);
  return res;
}

test('Canonical www -> apex 301 & legacy redirects work cleanly', async () => {
  const r1 = await reqPath('/recipe/bangers-and-mash', { host: 'www.bangersandmash.uk' });
  assert.equal(r1.status, 301);
  assert.equal(r1.headers.get('location'), 'https://bangersandmash.uk/recipe/bangers-and-mash');

  const r2 = await reqPath('/seasonal');
  assert.equal(r2.status, 301);
  assert.equal(r2.headers.get('location'), 'https://bangersandmash.uk/recipes');

  const r3 = await reqPath('/cookies');
  assert.equal(r3.status, 302);
  assert.equal(r3.headers.get('location'), 'https://bangersandmash.uk/privacy');

  const r4 = await reqPath('/categories/pies');
  assert.equal(r4.status, 301);
  assert.equal(r4.headers.get('location'), 'https://bangersandmash.uk/courses/toad-in-the-hole-bakes-and-pies/');
});

test('Zero-telemetry isolation: /_aeo/* returns 405, /ga4.js inert, /privacy retains required notice', async () => {
  const aeoPost = await reqPath('/_aeo/attribution', { method: 'POST' });
  assert.equal(aeoPost.status, 405);
  assert.equal(aeoPost.headers.get('cache-control'), 'no-store');

  const ga4 = await reqPath('/ga4.js');
  assert.equal(ga4.status, 200);
  const ga4Text = await ga4.text();
  assert.doesNotMatch(ga4Text, /googletagmanager\.com/);

  const priv = await reqPath('/privacy');
  assert.equal(priv.status, 200);
  const privHtml = await priv.text();
  assert.match(privHtml, /Application Google Analytics is paused pending reviewed visitor controls\./);
});

test('Preserved HTML routes serve 200 OK with AX Link headers, security headers & Accept: text/markdown', async () => {
  for (const route of [
    '/',
    '/recipes',
    '/heritage',
    '/collections/pub',
    '/recipe/bangers-and-mash',
    '/recipe/roast-beef-yorkshire',
    '/recipe/roast-lamb-mint',
    '/recipe/roast-goose',
    '/recipe/liver-onions-bacon',
    '/recipe/chicken-liver-pate',
    '/glossary/',
    '/pantry/',
    '/guides/',
    '/contact',
    '/privacy',
    '/terms',
    '/affiliate-disclosure',
  ]) {
    const res = await reqPath(route);
    assert.equal(res.status, 200, `${route} expected 200`);
    assert.equal(res.headers.get('x-content-type-options'), 'nosniff');
    assert.ok(res.headers.get('link')?.includes('rel="alternate"; type="text/markdown"'), `${route} missing AX Link header`);
  }

  const mdNegotiated = await reqPath('/recipe/bangers-and-mash', { headers: { Accept: 'text/markdown' } });
  assert.equal(mdNegotiated.status, 200);
  assert.match(mdNegotiated.headers.get('content-type') || '', /text\/markdown/);
  assert.equal(mdNegotiated.headers.get('x-robots-tag'), 'noindex');
  const mdText = await mdNegotiated.text();
  assert.match(mdText, /Rest \/ Soak \/ Wait/);

  const llms = await reqPath('/llms.txt');
  assert.equal(llms.status, 200);
  const llmsBody = await llms.text();
  assert.ok(Buffer.byteLength(llmsBody, 'utf8') < 4096);

  const facts = await reqPath('/data/page-facts.json');
  assert.equal(facts.status, 200);
  const factsJson = JSON.parse(await facts.text());
  assert.equal(factsJson.domain_id, 'dom_bangersandmash');
  assert.ok(Array.isArray(factsJson.pages) && factsJson.pages.length >= 120);

  const keyRes = await reqPath(`/${factsJson.indexnow_key}.txt`);
  assert.equal(keyRes.status, 200);
  assert.equal((await keyRes.text()).trim(), factsJson.indexnow_key);
});

test('Passive-rest timing parity, UK FSA rules, and zero fake ratings hold on rendered Worker pages', async () => {
  const lambHtml = await (await reqPath('/recipe/roast-lamb-mint')).text();
  assert.match(lambHtml, /70\s*°C.*2\s*(?:continuous\s+|full\s+)?minutes/i);
  assert.doesNotMatch(lambHtml, /pink inside|AggregateRating|googletagmanager\.com/i);

  const liverHtml = await (await reqPath('/recipe/liver-onions-bacon')).text();
  assert.match(liverHtml, /70\s*°C.*2\s*(?:full\s+)?minutes/i);
  assert.doesNotMatch(liverHtml, /sear 90 seconds|sear 2[–-]3 minutes|flashed in the pan|pink inside/i);

  const gooseHtml = await (await reqPath('/recipe/roast-goose')).text();
  assert.match(gooseHtml, /74\s*°C.*165\s*°F/i);
  assert.match(gooseHtml, /breast.*thigh.*wing.*stuffing/i);
  assert.match(gooseHtml, /30\s*min/i);

  const notFound = await reqPath('/recipe/non-existent-slug-v2');
  assert.equal(notFound.status, 404);
});
