import test from 'node:test';
import vm from 'node:vm';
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

test('Chicken liver pâté keeps toast allergens separate from cooking and uses a 48-hour storage limit', () => {
  const pate = allRecipes.find((r) => r.slug === 'chicken-liver-pate');
  assert.ok(pate);
  assert.ok(pate.allergens.some((a) => /wheat\/gluten if served with ordinary wheat toast; check the bread label/i.test(a)));
  assert.ok(pate.allergens.includes('Dairy'));
  assert.ok(pate.allergens.includes('Sulphites'));
  assert.ok(pate.allergens.every((a) => !/offal|70\s*°C|cooked/i.test(a)));
  const toast = pate.ingredients.flatMap((g) => g.items).find((i) => i.item === 'Toast');
  assert.match(toast.prepNote, /ordinary wheat toast contains wheat\/gluten\. Check the bread label/i);
  for (const text of [pate.fsaSafety.storageAndReheatRule, pate.steps.at(-1).instruction]) {
    assert.match(text, /refrigerate within two hours of preparation, covered at 4 °C or colder/i);
    assert.match(text, /consume within 48 hours of preparation/i);
  }
  assert.doesNotMatch(JSON.stringify(pate), /(?:4|four) days/i);
  assert.match(pate.fsaSafety.coreTempRule, /70\s*°C.*2 minutes/i);
});

test('Potato cultivar mash physics & sausage-to-gravy calculator math remain consistent', () => {
  assert.ok(POTATO_CULTIVARS['maris-piper']);
  assert.equal(POTATO_CULTIVARS['maris-piper'].steamDryMinutes, 4);
  assert.ok(MASH_STYLES['classic-pub'].butterPct > 0);
  assert.ok(SAUSAGE_GRAVY_PAIRS['cumberland-pgi'].searTempC >= 150);
  assert.equal(SAUSAGE_GRAVY_PAIRS['cumberland-pgi'].restMinutes, 5);
});

// Food Standards Agency guidance for UK households
// https://www.gov.uk/government/publications/cooking-your-food/cooking-your-food
// https://www.food.gov.uk/print/pdf/node/4286
test('Household leftovers use the shorter rice window where applicable', () => {
  const affected = [
    'bangers-and-mash',
    'black-pudding-egg-toast',
    'chicken-mushroom-pie',
    'chicken-tikka-masala',
    'full-english-breakfast',
    'gammon-egg-chips',
    'honey-glazed-gammon',
    'hunters-chicken',
    'mulligatawny',
    'pork-pie',
    'roast-chicken-bread-sauce',
    'roast-goose',
    'roast-lamb-mint',
    'roast-pork-crackling',
    'sausage-casserole',
    'scotch-egg',
    'toad-in-the-hole',
  ];
  for (const slug of affected) {
    const rule = allRecipes.find(r => r.slug === slug).fsaSafety.storageAndReheatRule;
    assert.doesNotMatch(rule, /3 days|72 hours|three days/i, slug);
    assert.match(rule, /4 °C or colder/, slug);
    assert.match(rule, /only once.*steaming hot throughout/, slug);
    if (slug !== 'mulligatawny') assert.match(rule, /90 minutes.*48 hours/, slug);
    if (slug === 'mulligatawny' || slug === 'chicken-tikka-masala') {
      assert.match(rule, /rice.*1 hour.*24 hours/i, slug);
    }
  }
});

test('Five chicken recipes keep the probe hold in the method and temperature panel', () => {
  for (const slug of [
    'chicken-mushroom-pie', 'chicken-tikka-masala', 'hunters-chicken',
    'mulligatawny', 'roast-chicken-bread-sauce',
  ]) {
    const recipe = allRecipes.find(r => r.slug === slug);
    const target = /75 °C \(167 °F\) for 30 seconds/;
    const panel = recipe.temperatures.find(t => t.celsius === 75);
    assert.equal(panel.fahrenheit, 167, slug);
    for (const text of [panel.note, recipe.fsaSafety.coreTempRule, recipe.steps.map(s => s.instruction).join(' ')]) {
      assert.match(text, target, slug);
      assert.match(text, /thermometer/i, slug);
    }
    assert.doesNotMatch(JSON.stringify(recipe), /74\s*°C|165\s*°F|Pork Sausage & Pudding|start bangers slow/i, slug);
  }
});

test('Recipe navigation serves corrections immediately and keeps offline fallback', async () => {
  const listeners = {};
  const origin = 'https://bangersandmash.uk';
  const cached = new Map([['/offline/', new Response('offline shell')]]);
  const pathKey = req => typeof req === 'string' ? req : new URL(req.url).pathname;
  const cache = {
    match: async req => cached.get(pathKey(req))?.clone(),
    put: async (req, response) => cached.set(pathKey(req), response),
  };
  let online = true;
  const env = {
    self: { location: { origin }, addEventListener: (name, fn) => { listeners[name] = fn; } },
    caches: { open: async () => cache },
    fetch: async () => {
      if (!online) throw new Error('offline');
      return new Response('current');
    },
    URL, Response,
  };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'dist', 'sw.js'), 'utf8'), env);
  const navigate = route => {
    let reply;
    listeners.fetch({
      request: { method: 'GET', mode: 'navigate', url: origin + route },
      respondWith: result => { reply = result; },
    });
    return reply;
  };
  const route = '/recipe/roast-chicken-bread-sauce/';
  cached.set(route, new Response('previous'));
  assert.equal(await (await navigate(route)).text(), 'current');
  online = false;
  assert.equal(await (await navigate(route)).text(), 'current');
  assert.equal(await (await navigate('/recipe/another/')).text(), 'offline shell');
  assert.equal(navigate('/recipe/roast-chicken-bread-sauce.md'), undefined);
  online = true;
  cache.put = async () => { throw new Error('quota exceeded'); };
  assert.equal(await (await navigate(route)).text(), 'current');
});
