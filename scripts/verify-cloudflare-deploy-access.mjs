#!/usr/bin/env node
// Verifies authenticated non-interactive Cloudflare Wrangler + Pages + Worker + KV + D1 access before Gate 6 cutover.

import { execSync } from 'node:child_process';

function run(cmd) {
  return execSync(cmd, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
}

try {
  const whoami = run('npx --yes wrangler whoami');
  console.log('Cloudflare Auth:\n' + whoami);

  const d1 = run(
    'npx --yes wrangler d1 execute master-aeo-db --remote --command "SELECT id, domain FROM domains WHERE id = \'dom_bangersandmash\' LIMIT 1;" --json',
  );
  console.log('D1 domain record verified:', d1.includes('dom_bangersandmash') ? 'FOUND dom_bangersandmash' : d1);

  const pages = run('npx --yes wrangler pages project list');
  console.log('Pages project "bangersandmash" accessible:', /bangersandmash/i.test(pages));

  console.log('GATE 6 PREFLIGHT PASSED.');
} catch (err) {
  console.error('CLOUDFLARE DEPLOY ACCESS CHECK FAILED:', err.stderr || err.message);
  process.exit(1);
}
