import assert from 'node:assert/strict';
import test from 'node:test';
import {releaseGate,readJson} from './nutrition-integrity/release.mjs';

const pin = readJson(new URL('./nutrition-integrity/legacy.json',import.meta.url));
const d = readJson(new URL('../content/ingredient-nutrition.json',import.meta.url));
test('all legacy food identities and panels are frozen, holds carry no values', () => {
  const keys = Object.keys(d.entries);
  const gate = releaseGate(pin,keys);
  const selected = keys.filter(k => d.entries[k].resolved);
  gate.check(selected);
  for (const [k,row] of Object.entries(d.entries)) {
    if (row.resolved) {
      assert.ok(gate.accepts(k,row),k);
      assert.ok(!gate.accepts(k,{...row,fdcId:1+row.fdcId}));
      assert.ok(!gate.accepts(k,{...row,per100g:{...row.per100g,kcal:-1}}));
    } else {
      assert.equal(row.fdcId ?? null,null);
      assert.deepEqual(row.per100g ?? {},{});
    }
  }
  for(const k of ["water", "cold water", "ground almonds", "english mustard", "guinness extra stout", "eggs"]) assert.equal(d.entries[k].resolved,false,k);
  assert.equal(d.counts.resolved,selected.length);
});
