#!/usr/bin/env node
// Joins the English Heritage Cookbook's expansion ingredient vocabulary to the TrueAPI
// portfolio ingredient dictionary (static USDA FoodData Central data, resolved offline)
// and (re)writes content/ingredient-nutrition.json. Unresolved names keep resolved:false
// — downstream rendering must show "not yet verified", never invented numbers.
//
// Refresh: DICTIONARY_PATH=<bundle> node scripts/build-ingredient-nutrition.mjs
import { releaseGate, readJson, atomicWrite } from './nutrition-integrity/release.mjs';
const pin = readJson(new URL('./nutrition-integrity/legacy.json', import.meta.url));
const OUT = 'content/ingredient-nutrition.json'
const dict = readJson(process.env.DICTIONARY_PATH || OUT)
if (dict.publication === 'review-required') throw Error('Unreviewed export')
const catalog = process.env.CATALOG_PATH ? readJson(process.env.CATALOG_PATH).ingredients :
  Object.keys(readJson(OUT).entries)
const keys = catalog.map(k => k.trim().toLowerCase().replace(/\s+/g, ' '))
const gate = releaseGate(pin, keys)
const entries = {}
let resolved = 0
for (const key of keys) {
  const e = dict.entries[key]
  if (!e) throw Error('Incomplete dictionary')
  const ok = gate.accepts(key,e)
  entries[key] = {display:e.display,resolved:ok,fdcId:ok?e.fdcId:null,
    name:ok?e.name:null,dataType:ok?e.dataType:null,per100g:ok?e.per100g:{}}
  if (ok) resolved++
}
gate.check(keys.filter(k => entries[k].resolved))
atomicWrite(OUT, JSON.stringify({
  bundle: 'bangersandmash-ingredient-nutrition',
  source: 'USDA FoodData Central via TrueAPI portfolio dictionary',
  fetchedAt: dict.fetchedAt,
  counts: {catalog:keys.length,resolved},
  entries,
},null,1)+'\n')
console.log('FDC panels',resolved,'of',keys.length)
