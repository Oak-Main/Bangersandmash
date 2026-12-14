import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { POTATO_CULTIVARS, MASH_STYLES, SAUSAGE_GRAVY_PAIRS } from '../../src/data/guides.ts';
import { BANNED_SLOP_REGEX } from '../../src/schemas/recipe.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..', '..');
const REC_DIR = path.join(ROOT, 'src', 'data', 'recipes');

const allRecipes = fs
  .readdirSync(REC_DIR)
  .filter((f) => f.endsWith('.json'))
  .sort()
  .map((f) => JSON.parse(fs.readFileSync(path.join(REC_DIR, f), 'utf8')));

test('Catalog contains all 92 published recipes with deterministic prep + cook + passive === total timing parity', () => {
  assert.equal(allRecipes.length, 92);
  for (const r of allRecipes) {
    assert.equal(r.status, 'published');
    assert.ok(r.timings.passiveMinutes >= 1, `${r.slug} must have passiveMinutes >= 1`);
    assert.ok(r.timings.restSummary.length >= 12, `${r.slug} must describe passive rest/wait window`);
    assert.equal(
      r.timings.prepMinutes + r.timings.cookMinutes + r.timings.passiveMinutes,
      r.timings.totalMinutes,
      `${r.slug} timing math mismatch`,
    );
  }
});

test('UK FSA food safety contracts pass cleanly with zero pink/sear or stale boilerplate wording', () => {
  const bySlug = new Map(allRecipes.map((r) => [r.slug, r]));

  const lamb = bySlug.get('roast-lamb-mint');
  assert.ok(lamb);
  assert.ok(lamb.timings.cookMinutes > 0, 'roast-lamb-mint must have positive cookMinutes');
  const lambText = lamb.steps.map((s) => s.instruction).join(' ');
  assert.match(lambText, /70\s*°C.*2\s*(?:full\s+)?minutes/i);
  assert.doesNotMatch(lambText, BANNED_SLOP_REGEX);

  for (const offalSlug of ['liver-onions-bacon', 'chicken-liver-pate']) {
    const rec = bySlug.get(offalSlug);
    assert.ok(rec, `${offalSlug} present`);
    assert.ok(rec.timings.cookMinutes > 0, `${offalSlug} must have positive cookMinutes`);
    const txt = rec.steps.map((s) => s.instruction).join(' ');
    assert.match(txt, /70\s*°C.*2\s*(?:full\s+)?minutes/i);
    assert.match(txt, /thermometer/i);
    assert.doesNotMatch(txt, /pink inside|sear 90 seconds|sear 2[–-]3 minutes|flashed in the pan/i);
  }

  const goose = bySlug.get('roast-goose');
  assert.ok(goose);
  const gooseText = goose.steps.map((s) => s.instruction).join(' ');
  assert.match(gooseText, /74\s*°C.*165\s*°F/i);
  assert.match(gooseText, /breast.*thigh.*wing.*stuffing/i);
  assert.ok(goose.timings.passiveMinutes >= 30);

  const bangers = bySlug.get('bangers-and-mash');
  assert.ok(bangers);
  assert.match(bangers.steps.map((s) => s.instruction).join(' '), /75\s*°C\s*\(167\s*°F\)/);
});

test('Zero banned slop, zero fabricated AggregateRating, and zero unverified legacy nutrition claims', () => {
  for (const r of allRecipes) {
    assert.equal(r.aggregateRating, undefined);
    assert.equal(r.nutrition, undefined);
    assert.equal(BANNED_SLOP_REGEX.test(JSON.stringify(r)), false, `${r.slug} failed slop regex`);
  }
});

test('Potato cultivar mash physics & sausage-to-gravy calculator math remain consistent', () => {
  assert.ok(POTATO_CULTIVARS['maris-piper']);
  assert.equal(POTATO_CULTIVARS['maris-piper'].steamDryMinutes, 4);
  assert.ok(MASH_STYLES['classic-pub'].butterPct > 0);
  assert.ok(SAUSAGE_GRAVY_PAIRS['cumberland-pgi'].searTempC >= 150);
  assert.equal(SAUSAGE_GRAVY_PAIRS['cumberland-pgi'].restMinutes, 5);
});
