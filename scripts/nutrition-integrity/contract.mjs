import { createHash } from 'node:crypto';

export const ENGINE_VERSION = '0.1.0';
export const SCHEMA_VERSION = 1;
// One catalog drives both normalization and validation. Numbers are legacy USDA
// nutrient numbers; ids are the modern FDC namespace. Scope is deliberately small.
export const NUTRIENT_DEFINITIONS = Object.freeze([
  [1008,'208','kcal','kcal'], [1003,'203','protein_g','g'],
  [1004,'204','fat_g','g'], [1005,'205','carbs_g','g'],
  [1079,'291','fiber_g','g'], [2000,'269','sugar_g','g'],
  [1093,'307','sodium_mg','mg'], [1087,'301','calcium_mg','mg'],
  [1089,'303','iron_mg','mg'], [1092,'306','potassium_mg','mg'],
  [1018,'221','alcohol_g','g'], [1062,'268','kcal','kcal'],
  [2047,'957','kcal','kcal'], [2048,'958','kcal','kcal'],
].map(([id,number,slot,unit]) => Object.freeze({id,number,slot,unit})));

/** Deterministic JSON for fingerprints. No implicit coercion or non-JSON values. */
export function stableJson(value) {
  if (value === null || typeof value === 'string' || typeof value === 'boolean') return JSON.stringify(value);
  if (typeof value === 'number' && Number.isFinite(value)) return JSON.stringify(value);
  if (Array.isArray(value)) {
    if (Object.keys(value).length !== value.length) throw new TypeError('Sparse or extended array');
    return '[' + value.map(stableJson).join(',') + ']';
  }
  if (value && typeof value === 'object' && Object.getPrototypeOf(value) === Object.prototype) {
    return '{' + Object.keys(value).sort().map(k => JSON.stringify(k) + ':' + stableJson(value[k])).join(',') + '}';
  }
  throw new TypeError('Expected finite JSON data');
}

export const sha256 = text => createHash('sha256').update(text, 'utf8').digest('hex');
export const fingerprint = value => sha256(stableJson(value));

/** Duplicate JSON object members are ambiguous, even when values agree. */
export function parseUniqueJson(text) {
  let i = 0;
  const space = () => { while (/[ \t\r\n]/.test(text[i] ?? '') && i < text.length) i++; };
  function string() {
    const start = i++;
    while (i < text.length) {
      const c = text[i++];
      if (c === '\\') i++;
      else if (c === '"') return JSON.parse(text.slice(start, i));
    }
    throw new SyntaxError('Unterminated string');
  }
  function value(depth = 0) {
    if (depth > 100) throw new SyntaxError('JSON too deeply nested');
    space();
    if (text[i] === '"') return string();
    if (text[i] === '{') {
      i++; space(); const out = {}; const keys = new Set();
      if (text[i] === '}') { i++; return out; }
      for (;;) {
        space(); if (text[i] !== '"') throw new SyntaxError('Object key expected');
        const key = string();
        if (keys.has(key)) throw new SyntaxError('Duplicate JSON member');
        keys.add(key); space(); if (text[i++] !== ':') throw new SyntaxError('Colon expected');
        Object.defineProperty(out, key, {value: value(depth + 1), enumerable: true, writable: true, configurable: true});
        space(); const c = text[i++]; if (c === '}') return out;
        if (c !== ',') throw new SyntaxError('Object separator expected');
      }
    }
    if (text[i] === '[') {
      i++; space(); const out = []; if (text[i] === ']') { i++; return out; }
      for (;;) {
        out.push(value(depth + 1)); space(); const c = text[i++];
        if (c === ']') return out; if (c !== ',') throw new SyntaxError('Array separator expected');
      }
    }
    const token = text.slice(i).match(/^(?:null|true|false|-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?)/)?.[0];
    if (!token) throw new SyntaxError('Value expected');
    i += token.length; const result = JSON.parse(token);
    if (typeof result === 'number' && !Number.isFinite(result)) throw new SyntaxError('Nonfinite JSON number');
    return result;
  }
  const out = value(); space(); if (i !== text.length) throw new SyntaxError('Trailing JSON');
  return out;
}
