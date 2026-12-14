import fs from 'node:fs';
import path from 'node:path';

const workerSrc = fs.readFileSync(path.resolve('worker/worker.js'), 'utf8');
const dLine = workerSrc.split(/\r?\n/).find((l) => l.startsWith('const D = '));
if (!dLine) throw new Error('Could not find const D line');
const D = Function(`${dLine}; return D;`)();

const maMatch = workerSrc.match(/const makeAhead = \{[\s\S]*?\n\};/);
const makeAhead = maMatch ? Function(`${maMatch[0]}; return makeAhead;`)() : {};

fs.mkdirSync(path.resolve('scripts/enrichment-v2-2'), { recursive: true });
fs.writeFileSync(
  path.resolve('scripts/enrichment-v2-2/legacy-extracted.json'),
  JSON.stringify({ recipes: D.recipes, cats: D.cats, makeAhead }, null, 2),
);

console.log(`Extracted ${D.recipes.length} recipes, ${D.cats.length} cats, ${Object.keys(makeAhead).length} makeAhead`);
const fmtBatch = (slice, startIdx) =>
  slice
    .map(
      (r, idx) =>
        `${String(startIdx + idx + 1).padStart(3, '0')}. ${r.slug} | ${r.category} | ${r.region || ''} | ${r.era || ''} | prep:${r.prepMin} cook:${r.cookMin} | servings:${r.servings} | oven:${JSON.stringify(r.oven || null)} | ma:${makeAhead[r.slug] || ''}\nBLURB: ${r.blurb}\nING: ${r.ingredients.join(' ;; ')}\nSTEP: ${r.steps.join(' ;; ')}\n`,
    )
    .join('\n');
fs.writeFileSync(path.resolve('scripts/enrichment-v2-2/batch1-raw.txt'), fmtBatch(D.recipes.slice(0, 31), 0));
fs.writeFileSync(path.resolve('scripts/enrichment-v2-2/batch2-raw.txt'), fmtBatch(D.recipes.slice(31, 62), 31));
fs.writeFileSync(path.resolve('scripts/enrichment-v2-2/batch3-raw.txt'), fmtBatch(D.recipes.slice(62, 92), 62));
console.log('Wrote batch1-raw.txt, batch2-raw.txt, batch3-raw.txt');
