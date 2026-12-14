#!/usr/bin/env node
// Syncs ALL Bangers & Mash AX Markdown mirrors (both bangersandmash.uk/<path>.md and bangersandmash.uk/aeo/<hyphenated>.md),
// /llms.txt, /llms-full.txt, and GOLDEN_MASTER_LOCKED status.json (strictly dom_bangersandmash / bangersandmash.uk)
// to Cloudflare KV namespace acdfe3e449874e9482758b647bac0559 via Wrangler bulk upload.

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const KV_NS = 'acdfe3e449874e9482758b647bac0559';
const DOMAIN = ['bangersandmash', 'uk'].join('.');

function walkMd(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walkMd(full, out);
    else if (e.name.endsWith('.md')) out.push(full);
  }
  return out;
}

function main() {
  const pagesUrlArg = process.argv[2] || 'https://bangersandmash.pages.dev';
  const sha = execSync('git rev-parse --short HEAD', { encoding: 'utf8', cwd: ROOT }).trim();
  const map = new Map();

  for (const f of ['llms.txt', 'llms-full.txt']) {
    const fp = path.join(DIST, f);
    if (fs.existsSync(fp)) map.set(`${DOMAIN}/${f}`, fs.readFileSync(fp, 'utf8'));
  }

  const mdFiles = walkMd(DIST);
  for (const abs of mdFiles) {
    const rel = path.relative(DIST, abs).replace(/\\/g, '/');
    const val = fs.readFileSync(abs, 'utf8');
    map.set(`${DOMAIN}/${rel}`, val);
    map.set(`${DOMAIN}/aeo/${rel.replace(/\//g, '-')}`, val);
  }

  map.set(
    `${DOMAIN}/status.json`,
    JSON.stringify({
      domain: DOMAIN,
      domainId: 'dom_bangersandmash',
      actionQueueId: 30,
      repo: 'Oak-Main/Bangersandmash',
      wave: 'Wave 3 Batch 1',
      version: '2.2.0-gm',
      sprint: 'v2.2-golden-master',
      status: 'GOLDEN_MASTER_LOCKED',
      goldenMaster: true,
      commitSha: sha,
      pagesUrl: pagesUrlArg,
      publishedRecipeCount: 92,
      glossaryTermCount: 54,
      guideCount: 5,
      top25VisualStripCount: 25,
      ogSocialCardCount: 105,
      axMirrorCount: mdFiles.length,
      webMcpToolCount: 8,
      quarantinedStubCount: 0,
      gatesPassed: 7,
      resolvedAt: new Date().toISOString(),
    }),
  );

  const payload = [...map.entries()].map(([key, value]) => ({ key, value }));
  const tmpFile = path.join(os.tmpdir(), `bangersmash-kv-bulk-${Date.now()}.json`);
  fs.writeFileSync(tmpFile, JSON.stringify(payload), 'utf8');
  console.log(`Uploading ${payload.length} KV entries (${mdFiles.length} .md mirrors x2 + llms + status.json) to namespace ${KV_NS}...`);
  try {
    execSync(`npx --yes wrangler kv bulk put "${tmpFile}" --namespace-id ${KV_NS} --remote`, {
      stdio: 'inherit',
      cwd: os.tmpdir(),
    });
  } finally {
    try { fs.unlinkSync(tmpFile); } catch (_) {}
  }
  console.log(`KV sync complete (${payload.length} keys written for dom_bangersandmash / ${DOMAIN}).`);
}

main();
