#!/usr/bin/env node
// Render all public Bangers & Mash HTML routes from worker/worker.js into dist/
// for deterministic AEO Markdown mirror compilation and CITABLE DOM linting.
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import worker from '../worker/worker.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ORIGIN = 'https://bangersandmash.uk';

async function main() {
  const sitemapRes = await worker.fetch(new Request(`${ORIGIN}/sitemap.xml`), {});
  if (sitemapRes.status !== 200) {
    throw new Error(`Expected 200 for /sitemap.xml, got ${sitemapRes.status}`);
  }
  const sitemapXml = await sitemapRes.text();
  const locs = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const excluded = new Set(['/privacy', '/terms', '/affiliate-disclosure', '/contact']);
  const routes = locs
    .map((loc) => new URL(loc).pathname)
    .filter((route) => !excluded.has(route));

  await fs.rm(distDir, { recursive: true, force: true });
  await fs.mkdir(distDir, { recursive: true });

  let rendered = 0;
  for (const route of routes) {
    const res = await worker.fetch(new Request(`${ORIGIN}${route}`), {});
    if (res.status !== 200) {
      throw new Error(`Route ${route} returned HTTP ${res.status}`);
    }
    const contentType = (res.headers.get('content-type') || '').toLowerCase();
    if (!contentType.includes('text/html')) {
      throw new Error(`Route ${route} returned unexpected content-type: ${contentType}`);
    }
    const linkHeader = res.headers.get('link') || '';
    const varyHeader = (res.headers.get('vary') || '').toLowerCase();
    const expectedMd = route === '/' ? '/index.md' : `${route}.md`;
    if (!linkHeader.includes(`<${ORIGIN}${expectedMd}>; rel="alternate"; type="text/markdown"`)) {
      throw new Error(`Route ${route} missing markdown Link alternate header (got: ${linkHeader})`);
    }
    if (!varyHeader.includes('accept')) {
      throw new Error(`Route ${route} missing Vary: Accept header`);
    }

    const html = await res.text();
    const outPath =
      route === '/'
        ? path.join(distDir, 'index.html')
        : path.join(distDir, route.replace(/^\/+/, ''), 'index.html');
    await fs.mkdir(path.dirname(outPath), { recursive: true });
    await fs.writeFile(outPath, html, 'utf8');
    rendered += 1;
  }

  console.log(JSON.stringify({ origin: ORIGIN, rendered_routes: rendered, dist_dir: distDir }));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
