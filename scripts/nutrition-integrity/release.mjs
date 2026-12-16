// Shared offline transition guard. A legacy pin prevents drift. It is never
// evidence for a new identity, a serving estimate, or an approval in core.mjs.
import { randomUUID } from 'node:crypto';
import { readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { fingerprint, parseUniqueJson, ENGINE_VERSION } from './contract.mjs';

export const readJson = path => parseUniqueJson(readFileSync(path, 'utf8'));
export function atomicWrite(path, content) {
  const tmp = path + '.' + randomUUID() + '.tmp';
  try {
    writeFileSync(tmp, content, {flag: 'wx'});
    renameSync(tmp, path);
  } finally {
    rmSync(tmp, {force: true});
  }
}

export function panelHash(key, row) {
  const {display, fdcId, name, dataType, per100g} = row;
  return fingerprint({key, display, fdcId, name, dataType, per100g});
}

export function plausible(key, row) {
  const p = row?.per100g;
  if (row?.resolved !== true || !Number.isSafeInteger(row.fdcId) || row.fdcId <= 0 ||
      ![row.name,row.dataType,row.display].every(s => typeof s === 'string' && s.trim()) ||
      !p || !['kcal','protein_g','fat_g','carbs_g'].every(n => Object.hasOwn(p,n))) return false;
  for (const [n,x] of Object.entries(p)) {
    if (!Number.isFinite(x) || x < 0 || x > (n === 'kcal' ? 905 : n.endsWith('_g') ? 100 : 100000)) return false;
  }
  const total = p.protein_g + p.fat_g + p.carbs_g;
  if (total > 105 || p.fiber_g > p.carbs_g + 1 || p.sugar_g > p.carbs_g + 1) return false;
  if (!p.kcal && !total && !/^(ice|water|baking soda|(?:fine sea |kosher |sea )?salt)$/.test(key)) return false;
  return true;
}

export function releaseGate(pin, keys) {
  if (pin.version !== ENGINE_VERSION || !keys.length || new Set(keys).size !== keys.length ||
      keys.some(k => typeof k !== 'string' || !k || k !== k.trim().toLowerCase().replace(/\s+/g,' ')) ||
      fingerprint([...keys].sort()) !== pin.catalog || !Object.keys(pin.panels).length)
    throw Error('Review the catalog before replacing the published snapshot');
  return {
    accepts(key, row) {
      return Object.hasOwn(pin.panels,key) && plausible(key,row) && panelHash(key,row) === pin.panels[key];
    },
    check(selected) {
      if (fingerprint([...selected].sort()) !== fingerprint(Object.keys(pin.panels).sort()))
        throw Error('Release differs from pinned panels. Keep prior artifact and review the diff');
    }
  };
}
