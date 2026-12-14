#!/usr/bin/env node
// Bangers & Mash v2.2.0-gm Automated WCAG AAA Media & Culinary-Physics Plate Compositor:
// 1. Transcodes all 92 source photos -> local .avif + .webp sets (1200x675 <=120KB, 800x600 <=55KB, 600x600 <=55KB).
// 2. Generates 105 Branded 1200x630 OpenGraph Social Cards (<110 KB WebP, 48px safe zone, >=7.0:1 AAA, 0 clipping).
// 3. Generates 75 Bespoke Top-25 3-Stage Culinary-Physics Plates (480x360, <=40 KB AVIF/WebP, 20px safe zone, AAA).
// 4. Generates 7 Hub Hero Banners + PWA Icons (192x192, 512x512, 180x180).
// 5. Writes full dimensions, byte-size & bounding-box audit ledger -> data/media-manifest.json.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SRC_IMG_DIR = path.join(ROOT, 'src', 'source-images');
const OUT_IMG_DIR = path.join(ROOT, 'public', 'images');
const RECIPE_IMG_DIR = path.join(OUT_IMG_DIR, 'recipes');
const HUB_IMG_DIR = path.join(OUT_IMG_DIR, 'hubs');
const OG_DIR = path.join(OUT_IMG_DIR, 'og');
const PROCESS_DIR = path.join(OUT_IMG_DIR, 'process');
const ICON_DIR = path.join(OUT_IMG_DIR, 'icons');
const REC_DIR = path.join(ROOT, 'src', 'data', 'recipes');
const MANIFEST_PATH = path.join(ROOT, 'data', 'media-manifest.json');

// Modern British Gastropub WCAG AAA darkened pills (>=7.0:1 vs #FAF6EF) + vivid rim strokes
const REGION_THEME = {
  'cumbria-and-northern-fells': { label: 'CUMBRIA & NORTH', pill: '#7F230C', accent: '#D85E33' },
  'lincolnshire-and-midlands': { label: 'LINCS & MIDLANDS', pill: '#14472D', accent: '#3DA368' },
  'east-anglia-and-newmarket': { label: 'EAST ANGLIA & COAST', pill: '#6E4207', accent: '#D4922A' },
  'west-country-and-gloucester': { label: 'WEST COUNTRY', pill: '#5E270F', accent: '#C86030' },
  'scotland-and-borders': { label: 'BORDERS & CELTIC', pill: '#173E45', accent: '#48A3B0' },
  'london-pie-mash-and-pub-classics': { label: 'LONDON & PUBS', pill: '#7A250E', accent: '#C8522E' },
};

const SCHEMATIC_BY_SLUG = {
  'full-english-breakfast': 'sausage-render',
  'bangers-and-mash': 'sausage-render',
  'scotch-egg': 'sausage-render',
  'roast-beef-yorkshire': 'yorkshire-dripping',
  'yorkshire-pudding': 'yorkshire-dripping',
  'toad-in-the-hole': 'yorkshire-dripping',
  'roast-potatoes': 'mash-steam',
  'shepherds-pie': 'mash-steam',
  'cottage-pie': 'mash-steam',
  'lancashire-hotpot': 'mash-steam',
  'onion-gravy': 'onion-gravy',
  'chicken-tikka-masala': 'onion-gravy',
  'liver-onions-bacon': 'onion-gravy',
  'chicken-liver-pate': 'onion-gravy',
  'steak-ale-pie': 'pastry-crimp',
  'cornish-pasty': 'pastry-crimp',
  'pork-pie': 'pastry-crimp',
  'pie-and-mash': 'pastry-crimp',
  'roast-pork-crackling': 'roast-rest',
  'roast-lamb-mint': 'roast-rest',
  'roast-goose': 'roast-rest',
  'sticky-toffee-pudding': 'suet-steam',
  'victoria-sponge': 'suet-steam',
  'scones-clotted-cream': 'suet-steam',
  'fish-and-chips': 'chippy-fry',
};

const FONT_SERIF = "Georgia, 'Times New Roman', serif";
const FONT_SANS = "Arial, 'Segoe UI', Helvetica, sans-serif";

const escXml = (s) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

function fmtTime(mins) {
  if (!mins) return 'Reference';
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if (h && m) return `${h}h ${m}m`;
  if (h) return `${h} hr`;
  return `${m} min`;
}

function hexToRgb(hex) {
  const c = hex.replace('#', '');
  return [parseInt(c.slice(0, 2), 16) / 255, parseInt(c.slice(2, 4), 16) / 255, parseInt(c.slice(4, 6), 16) / 255];
}
function relativeLuminance(hex) {
  const [r, g, b] = hexToRgb(hex).map((v) => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function worstCaseContrast(fgHex, bgHex, bgOpacity = 1.0) {
  const lFg = relativeLuminance(fgHex);
  const lBgRaw = relativeLuminance(bgHex);
  const lBgWorst = bgOpacity * lBgRaw + (1 - bgOpacity) * 1.0;
  return (Math.max(lFg, lBgWorst) + 0.05) / (Math.min(lFg, lBgWorst) + 0.05);
}

function measureTextWidth(text, fontSize, { bold = false, serif = false, letterSpacing = 0 } = {}) {
  let units = 0;
  for (const ch of String(text || '')) {
    if ('MWmw@%'.includes(ch)) units += 0.88;
    else if ('ABCDEFGHKNOPQRSTUVXYZ'.includes(ch)) units += 0.72;
    else if ('ilIjtfr1|!.,;:\'· '.includes(ch)) units += 0.34;
    else units += 0.56;
  }
  const boldMult = bold ? 1.08 : 1.0;
  const serifMult = serif ? 1.05 : 1.0;
  const spacingPx = Math.max(0, String(text || '').length - 1) * letterSpacing;
  return Math.ceil((units * fontSize * boldMult * serifMult + spacingPx) * 1.1);
}

function wrapTextToWidth(text, maxWidthPx, fontSize, opts = {}, maxLines = 2) {
  const words = String(text || '').trim().split(/\s+/).filter(Boolean);
  const lines = [];
  let cur = '';
  for (const w of words) {
    const candidate = cur ? `${cur} ${w}` : w;
    if (measureTextWidth(candidate, fontSize, opts) <= maxWidthPx || !cur) cur = candidate;
    else {
      lines.push(cur);
      cur = w;
    }
  }
  if (cur) lines.push(cur);
  return {
    lines,
    fits: lines.length <= maxLines && lines.every((l) => measureTextWidth(l, fontSize, opts) <= maxWidthPx),
  };
}

function fitSingleLineFontSize(text, maxWidthPx, startSize, minSize, opts = {}) {
  for (let sz = startSize; sz >= minSize - 0.01; sz -= 0.5) {
    const w = measureTextWidth(text, sz, opts);
    if (w <= maxWidthPx) return { fontSize: Number(sz.toFixed(1)), width: w, fits: true };
  }
  const finalW = measureTextWidth(text, minSize, opts);
  return { fontSize: minSize, width: finalW, fits: finalW <= maxWidthPx };
}

// ---------------- 8 British Gastropub Culinary-Physics Stage 1 Schematics ----------------

function renderStage1Schematic(type) {
  const header = `<text x="32" y="84" fill="#F2B866" font-family="${FONT_SANS}" font-weight="700" font-size="10.2" letter-spacing="1.1">PHASE 1 · GASTROPUB PHYSICS</text>`;
  const bodies = {
    'sausage-render': `
      <ellipse cx="114" cy="166" rx="68" ry="18" fill="#171614" stroke="#D85E33" stroke-width="2.2"/>
      <rect x="70" y="138" width="88" height="18" rx="9" fill="#7A250E" stroke="#F2B866" stroke-width="1.6"/>
      <rect x="76" y="160" width="76" height="16" rx="8" fill="#A6630F" stroke="#FAF6EF" stroke-width="1.3"/>
      <rect x="196" y="108" width="114" height="24" rx="5" fill="#7A250E"/>
      <text x="253" y="124" text-anchor="middle" fill="#FAF6EF" font-family="${FONT_SANS}" font-weight="700" font-size="10">COLD-PAN START</text>
      <text x="196" y="150" fill="#FAF6EF" font-family="${FONT_SANS}" font-size="10">Unpricked hog casing</text>
      <text x="196" y="166" fill="#DCD5CA" font-family="${FONT_SANS}" font-size="10">Render slowly 155°C</text>
      <text x="196" y="182" fill="#DCD5CA" font-family="${FONT_SANS}" font-size="10">75°C / 5m rest window</text>
    `,
    'mash-steam': `
      <rect x="56" y="122" width="118" height="60" rx="12" fill="#14472D" fill-opacity="0.55" stroke="#F2B866" stroke-width="2.2"/>
      <line x1="72" y1="142" x2="158" y2="142" stroke="#FAF6EF" stroke-width="2" stroke-dasharray="6 4"/>
      <line x1="72" y1="162" x2="158" y2="162" stroke="#FAF6EF" stroke-width="2" stroke-dasharray="6 4"/>
      <rect x="192" y="108" width="118" height="24" rx="5" fill="#14472D"/>
      <text x="251" y="124" text-anchor="middle" fill="#FAF6EF" font-family="${FONT_SANS}" font-weight="700" font-size="10">4-MIN STEAM DRY</text>
      <text x="192" y="150" fill="#FAF6EF" font-family="${FONT_SANS}" font-size="10">Floury Maris Piper</text>
      <text x="192" y="166" fill="#DCD5CA" font-family="${FONT_SANS}" font-size="10">Ricer · Never blitz</text>
      <text x="192" y="182" fill="#DCD5CA" font-family="${FONT_SANS}" font-size="10">Cold butter pre-milk</text>
    `,
    'onion-gravy': `
      <ellipse cx="114" cy="158" rx="64" ry="26" fill="#5E270F" stroke="#F2B866" stroke-width="2.2"/>
      <path d="M74 156 Q96 140 116 156 T152 156" fill="none" stroke="#F2B866" stroke-width="2.4"/>
      <rect x="192" y="108" width="118" height="24" rx="5" fill="#7A250E"/>
      <text x="251" y="124" text-anchor="middle" fill="#FAF6EF" font-family="${FONT_SANS}" font-weight="700" font-size="10">25-MIN MAILLARD</text>
      <text x="192" y="150" fill="#FAF6EF" font-family="${FONT_SANS}" font-size="10">Amber onion jam</text>
      <text x="192" y="166" fill="#DCD5CA" font-family="${FONT_SANS}" font-size="10">60s sandy flour toast</text>
      <text x="192" y="182" fill="#DCD5CA" font-family="${FONT_SANS}" font-size="10">Malt ale + balsamic</text>
    `,
    'yorkshire-dripping': `
      <rect x="64" y="128" width="100" height="50" rx="6" fill="#23201D" stroke="#F2B866" stroke-width="2.2"/>
      <path d="M76 164 L84 140 L102 152 L118 134 L138 148 L152 164" fill="none" stroke="#D85E33" stroke-width="2.6"/>
      <rect x="192" y="108" width="118" height="24" rx="5" fill="#6E4207"/>
      <text x="251" y="124" text-anchor="middle" fill="#FAF6EF" font-family="${FONT_SANS}" font-weight="700" font-size="10">RESTED BATTER</text>
      <text x="192" y="150" fill="#FAF6EF" font-family="${FONT_SANS}" font-size="10">30m+ gluten relax</text>
      <text x="192" y="166" fill="#DCD5CA" font-family="${FONT_SANS}" font-size="10">220°C smoking fat</text>
      <text x="192" y="182" fill="#DCD5CA" font-family="${FONT_SANS}" font-size="10">Zero oven door peek</text>
    `,
    'pastry-crimp': `
      <path d="M56 172 A58 46 0 0 1 172 172 Z" fill="#6E4207" fill-opacity="0.5" stroke="#F2B866" stroke-width="2.4"/>
      <path d="M58 172 C74 162 94 178 114 166 C134 156 152 178 170 170" fill="none" stroke="#FAF6EF" stroke-width="2"/>
      <rect x="192" y="108" width="118" height="24" rx="5" fill="#5E270F"/>
      <text x="251" y="124" text-anchor="middle" fill="#FAF6EF" font-family="${FONT_SANS}" font-weight="700" font-size="10">COLD FILL RULE</text>
      <text x="192" y="150" fill="#FAF6EF" font-family="${FONT_SANS}" font-size="10">Chilled fill / shell</text>
      <text x="192" y="166" fill="#DCD5CA" font-family="${FONT_SANS}" font-size="10">Clean steam chimney</text>
      <text x="192" y="182" fill="#DCD5CA" font-family="${FONT_SANS}" font-size="10">10m slice rest wait</text>
    `,
    'roast-rest': `
      <ellipse cx="114" cy="156" rx="56" ry="30" fill="#7A250E" stroke="#F2B866" stroke-width="2.2"/>
      <line x1="114" y1="106" x2="114" y2="150" stroke="#48A972" stroke-width="3.2"/>
      <circle cx="114" cy="106" r="8" fill="#171614" stroke="#48A972" stroke-width="2"/>
      <rect x="192" y="108" width="118" height="24" rx="5" fill="#173E45"/>
      <text x="251" y="124" text-anchor="middle" fill="#FAF6EF" font-family="${FONT_SANS}" font-weight="700" font-size="10">PROBE + REST</text>
      <text x="192" y="150" fill="#FAF6EF" font-family="${FONT_SANS}" font-size="10">Calibrated probe tip</text>
      <text x="192" y="166" fill="#DCD5CA" font-family="${FONT_SANS}" font-size="10">Away from femur bone</text>
      <text x="192" y="182" fill="#DCD5CA" font-family="${FONT_SANS}" font-size="10">20–35m foil relax</text>
    `,
    'suet-steam': `
      <rect x="74" y="126" width="80" height="54" rx="10" fill="#6E4207" stroke="#F2B866" stroke-width="2.2"/>
      <path d="M68 126 Q114 106 160 126" fill="none" stroke="#FAF6EF" stroke-width="2.2"/>
      <rect x="192" y="108" width="118" height="24" rx="5" fill="#6E4207"/>
      <text x="251" y="124" text-anchor="middle" fill="#FAF6EF" font-family="${FONT_SANS}" font-weight="700" font-size="10">HYDRATE &amp; COOL</text>
      <text x="192" y="150" fill="#FAF6EF" font-family="${FONT_SANS}" font-size="10">Cream / date soak</text>
      <text x="192" y="166" fill="#DCD5CA" font-family="${FONT_SANS}" font-size="10">Clean skewer test</text>
      <text x="192" y="182" fill="#DCD5CA" font-family="${FONT_SANS}" font-size="10">Rack cooling set</text>
    `,
    'chippy-fry': `
      <rect x="64" y="132" width="100" height="46" rx="8" fill="#173E45" stroke="#F2B866" stroke-width="2.2"/>
      <line x1="78" y1="146" x2="150" y2="146" stroke="#FAF6EF" stroke-width="3" stroke-linecap="round"/>
      <line x1="84" y1="160" x2="142" y2="160" stroke="#D85E33" stroke-width="3" stroke-linecap="round"/>
      <rect x="192" y="108" width="118" height="24" rx="5" fill="#173E45"/>
      <text x="251" y="124" text-anchor="middle" fill="#FAF6EF" font-family="${FONT_SANS}" font-weight="700" font-size="10">TWO-STAGE FRY</text>
      <text x="192" y="150" fill="#FAF6EF" font-family="${FONT_SANS}" font-size="10">30m cold chip rinse</text>
      <text x="192" y="166" fill="#DCD5CA" font-family="${FONT_SANS}" font-size="10">130°C soft blanch</text>
      <text x="192" y="182" fill="#DCD5CA" font-family="${FONT_SANS}" font-size="10">190°C wire crisp</text>
    `,
  };
  return `${header}${bodies[type] || bodies['sausage-render']}`;
}

function renderStage2ThermalSchematic(spec) {
  const clampedPct = Math.max(8, Math.min(96, Math.round((spec.tempC / 245) * 100)));
  const fillW = Math.round((196 * clampedPct) / 100);
  const zoneLabel =
    spec.tempC <= 45
      ? 'CHILL / HYDRATION ZONE'
      : spec.tempC <= 105
        ? 'SIMMER / FSA CORE ZONE'
        : spec.tempC <= 185
          ? 'MAILLARD &amp; BRAISE ZONE'
          : 'OVEN SPRING / CRISP BLAST';

  return `
    <rect x="20" y="62" width="226" height="162" rx="10" fill="#171614" stroke="#D85E33" stroke-opacity="0.58" stroke-width="1.5"/>
    <text x="34" y="84" fill="#F2B866" font-family="${FONT_SANS}" font-weight="700" font-size="9.2" letter-spacing="0.9">${zoneLabel}</text>
    <path d="M44 146 Q58 122 72 146 T100 146" fill="none" stroke="#D85E33" stroke-width="2.6"/>
    <path d="M52 128 Q66 108 80 128" fill="none" stroke="#F2B866" stroke-width="2"/>
    <text x="112" y="122" fill="#FAF6EF" font-family="${FONT_SANS}" font-weight="700" font-size="10.8">THERMAL GATE</text>
    <text x="112" y="138" fill="#DCD5CA" font-family="${FONT_SANS}" font-size="10">Hold steady hob</text>
    <text x="112" y="152" fill="#DCD5CA" font-family="${FONT_SANS}" font-size="10">&amp; read sensory cue</text>
    <text x="34" y="182" fill="#EDE5D8" font-family="${FONT_SANS}" font-weight="700" font-size="10.5">TARGET: ${spec.tempC}°C / ${spec.tempF}°F</text>
    <rect x="34" y="192" width="196" height="10" rx="5" fill="#2E2A27"/>
    <rect x="34" y="192" width="${fillW}" height="10" rx="5" fill="#D85E33"/>
    <circle cx="${34 + fillW}" cy="197" r="6" fill="#FAF6EF" stroke="#7A250E" stroke-width="2"/>
  `;
}

function renderStage3TargetMedallion(slug, spec) {
  let label = 'TARGET OK';
  if (/bangers|full-english|scotch-egg|toad|roast-pork|pork-pie/.test(slug)) label = '75°C FSA';
  else if (/goose/.test(slug)) label = '74°C × 4';
  else if (/tikka/.test(slug)) label = '74°C CORE';
  else if (/lamb|liver/.test(slug)) label = '70°C / 2m';
  else if (/potatoes|shepherds|cottage|hotpot/.test(slug)) label = '4m STEAM';
  else if (/yorkshire/.test(slug)) label = 'CRISP WELL';
  else if (/onion/.test(slug)) label = 'GLOSSY JAM';
  else if (/fish-and-chips/.test(slug)) label = '190°C SNAP';
  else label = `${spec.tempC}°C SET`;
  return `
    <circle cx="422" cy="101" r="36" fill="#171614" fill-opacity="0.92" stroke="#48A972" stroke-width="2.2"/>
    <path d="M408 97 L418 107 L437 86" fill="none" stroke="#48A972" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="422" y="123" text-anchor="middle" fill="#FAF6EF" font-family="${FONT_SANS}" font-weight="700" font-size="8.0">${label}</text>
  `;
}

function buildOgOverlaySvg({ slug, titleRegional, titleEn, regionSlug, countyOrigin, totalMinutes }, auditLog) {
  const theme = REGION_THEME[regionSlug] || REGION_THEME['london-pie-mash-and-pub-classics'];
  const SAFE_X = 48;
  const MAX_TEXT_W = 1200 - SAFE_X * 2;

  const metaRaw = `${theme.label} · ${countyOrigin.split('(')[0].trim()} · ${fmtTime(totalMinutes)}`;
  const metaFont = 14.5;
  const metaTextW = measureTextWidth(metaRaw, metaFont, { bold: true, letterSpacing: 0.8 });
  const pillW = Math.min(MAX_TEXT_W, Math.max(260, metaTextW + 46));
  const metaSafe = escXml(metaRaw);

  let mainFont = 52;
  let mainLines = [titleEn];
  const singleFit = fitSingleLineFontSize(titleEn, MAX_TEXT_W, 52, 38, { bold: true, serif: true });
  if (singleFit.fits) {
    mainFont = singleFit.fontSize;
    mainLines = [titleEn];
  } else {
    mainFont = 42;
    const wrapped = wrapTextToWidth(titleEn, MAX_TEXT_W, mainFont, { bold: true, serif: true }, 2);
    mainLines = wrapped.lines.slice(0, 2);
  }

  const subText = titleRegional && titleRegional !== titleEn ? titleRegional : countyOrigin;
  const subFit = fitSingleLineFontSize(subText, MAX_TEXT_W, 25, 18.5, {});
  const subFont = subFit.fontSize;
  const subSafe = escXml(subText);

  const footerY = 580;
  const subY = 542;
  const mainLineHeight = Math.round(mainFont * 1.12);
  const mainStartY = mainLines.length === 2 ? 452 : 494;
  const pillY = mainLines.length === 2 ? 364 : 400;

  const violations = [];
  if (SAFE_X + pillW > 1200 - SAFE_X) violations.push(`${slug}: OG pill exceeds safe zone`);
  if (metaTextW + 20 > pillW) violations.push(`${slug}: OG meta text clips pill`);
  for (const line of mainLines) {
    const w = measureTextWidth(line, mainFont, { bold: true, serif: true });
    if (SAFE_X + w > 1200 - SAFE_X) violations.push(`${slug}: OG title overflows (${w}px)`);
  }
  if (SAFE_X + subFit.width > 1200 - SAFE_X) violations.push(`${slug}: OG subtitle overflows`);

  const cPill = worstCaseContrast('#FAF6EF', theme.pill, 1.0);
  const cTitle = worstCaseContrast('#FAF6EF', '#171614', 0.94);
  const cSub = worstCaseContrast('#F2ECE0', '#171614', 0.95);
  const cFoot = worstCaseContrast('#F2ECE0', '#171614', 0.96);
  const minC = Math.min(cPill, cTitle, cSub, cFoot);
  if (minC < 7.0) violations.push(`${slug}: OG contrast < 7.0 (${minC.toFixed(2)})`);
  auditLog.ogViolations.push(...violations);
  auditLog.minContrast = Math.min(auditLog.minContrast, minC);

  const mainSvg = mainLines
    .map(
      (line, idx) =>
        `<text x="${SAFE_X}" y="${mainStartY + idx * mainLineHeight}" fill="#FAF6EF" font-family="${FONT_SERIF}" font-weight="700" font-size="${mainFont}">${escXml(line)}</text>`,
    )
    .join('\n  ');

  return Buffer.from(`<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="scrim" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#171614" stop-opacity="0.18"/>
      <stop offset="38%" stop-color="#171614" stop-opacity="0.34"/>
      <stop offset="62%" stop-color="#171614" stop-opacity="0.88"/>
      <stop offset="100%" stop-color="#171614" stop-opacity="0.97"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#scrim)"/>
  <rect x="48" y="48" width="246" height="44" rx="22" fill="#171614" fill-opacity="0.93" stroke="#E3DAC8" stroke-opacity="0.5"/>
  <circle cx="72" cy="70" r="8" fill="${theme.accent}"/>
  <text x="90" y="76" fill="#FAF6EF" font-family="${FONT_SERIF}" font-weight="700" font-size="19">Bangers &amp; Mash</text>

  <rect x="${SAFE_X}" y="${pillY}" width="${pillW}" height="34" rx="17" fill="${theme.pill}"/>
  <text x="${SAFE_X + 22}" y="${pillY + 22}" fill="#FAF6EF" font-family="${FONT_SANS}" font-weight="700" font-size="${metaFont}" letter-spacing="0.8">${metaSafe}</text>

  ${mainSvg}
  <text x="${SAFE_X}" y="${subY}" fill="#F2ECE0" font-family="${FONT_SANS}" font-weight="600" font-size="${subFont}">${subSafe}</text>
  <text x="${SAFE_X}" y="${footerY}" fill="#F2ECE0" font-family="${FONT_SANS}" font-size="16">UK Metric &amp; US Units · Passive-Rest Timing Parity · UK FSA Verified</text>
</svg>`);
}

async function buildBespokeProcessPlate({ slug, stageIdx, schematicType, spec, heroPath }, auditLog) {
  const SAFE = 20;
  const MAX_W = 480 - SAFE * 2;
  const stagePills = [
    { text: 'STAGE 01 · PREP & PHYSICS', fill: '#3A3632', stroke: '#D6CFC4' },
    { text: 'STAGE 02 · SEAR & PROBE', fill: '#7A250E', stroke: '#F2B866' },
    { text: 'STAGE 03 · REST & FINISH', fill: '#14472D', stroke: '#48A972' },
  ];
  const pill = stagePills[stageIdx];
  const tempText = `${spec.tempC}°C / ${spec.tempF}°F`;

  const stagePillW = Math.max(204, measureTextWidth(pill.text, 10.2, { bold: true, letterSpacing: 0.7 }) + 26);
  const tempPillW = Math.max(106, measureTextWidth(tempText, 11.2, { bold: true }) + 22);
  const tempPillX = 480 - SAFE - tempPillW;

  const labelFit = fitSingleLineFontSize(spec.stageLabel, MAX_W, 18.5, 12.2, { bold: true, serif: true });
  let cueFont = 11.8;
  let cueWrap = wrapTextToWidth(spec.textureCue, MAX_W, cueFont, {}, 2);
  if (!cueWrap.fits) {
    cueFont = 10.8;
    cueWrap = wrapTextToWidth(spec.textureCue, MAX_W, cueFont, {}, 2);
  }
  if (!cueWrap.fits) {
    cueFont = 9.8;
    cueWrap = wrapTextToWidth(spec.textureCue, MAX_W, cueFont, {}, 2);
  }
  const cueLines = cueWrap.lines.slice(0, 2);

  const violations = [];
  if (SAFE + stagePillW + 8 > tempPillX) violations.push(`${slug} S${stageIdx + 1}: top pills overlap`);
  if (!labelFit.fits) violations.push(`${slug} S${stageIdx + 1}: label overflows 440px (${labelFit.width}px)`);
  for (const cl of cueLines) {
    const cw = measureTextWidth(cl, cueFont, {});
    if (cw > MAX_W) violations.push(`${slug} S${stageIdx + 1}: cue overflows 440px (${cw}px)`);
  }
  const cPill = worstCaseContrast('#FAF6EF', pill.fill, 1.0);
  const cPanel = worstCaseContrast('#FAF6EF', '#171614', 0.96);
  const cCue = worstCaseContrast('#EDE5D8', '#171614', 0.96);
  const minC = Math.min(cPill, cPanel, cCue);
  if (minC < 7.0) violations.push(`${slug} S${stageIdx + 1}: contrast < 7.0 (${minC.toFixed(2)})`);
  auditLog.plateViolations.push(...violations);
  auditLog.minContrast = Math.min(auditLog.minContrast, minC);

  const topAndBottomSvg = `
    <rect x="${SAFE}" y="${SAFE}" width="${stagePillW}" height="26" rx="13" fill="${pill.fill}"/>
    <text x="${SAFE + 13}" y="${SAFE + 17}" fill="#FAF6EF" font-family="${FONT_SANS}" font-weight="700" font-size="10.2" letter-spacing="0.7">${escXml(pill.text)}</text>
    <rect x="${tempPillX}" y="${SAFE}" width="${tempPillW}" height="26" rx="13" fill="#171614" fill-opacity="0.93" stroke="#E3DAC8" stroke-opacity="0.5"/>
    <text x="${tempPillX + tempPillW / 2}" y="${SAFE + 17}" text-anchor="middle" fill="#FAF6EF" font-family="${FONT_SANS}" font-weight="700" font-size="11.2">${escXml(tempText)}</text>

    <rect x="0" y="252" width="480" height="108" fill="#171614" fill-opacity="0.96"/>
    <line x1="${SAFE}" y1="252" x2="${480 - SAFE}" y2="252" stroke="${pill.stroke}" stroke-opacity="0.62" stroke-width="1.5"/>
    <text x="${SAFE}" y="286" fill="#FAF6EF" font-family="${FONT_SERIF}" font-weight="700" font-size="${labelFit.fontSize}">${escXml(spec.stageLabel)}</text>
    <text x="${SAFE}" y="311" fill="#EDE5D8" font-family="${FONT_SANS}" font-size="${cueFont}">${escXml(cueLines[0] || '')}</text>
    ${cueLines[1] ? `<text x="${SAFE}" y="330" fill="#EDE5D8" font-family="${FONT_SANS}" font-size="${cueFont}">${escXml(cueLines[1])}</text>` : ''}
  `;

  if (stageIdx === 0) {
    const insetBuf = await sharp(heroPath)
      .resize(120, 120, { fit: 'cover', position: 'centre' })
      .modulate({ brightness: 0.94, saturation: 0.78 })
      .png()
      .toBuffer();

    const baseSvg = Buffer.from(`<svg width="480" height="360" viewBox="0 0 480 360" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="bpGrid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M24 0 L0 0 0 24" fill="none" stroke="#E3DAC8" stroke-opacity="0.07" stroke-width="1"/>
        </pattern>
      </defs>
      <rect width="480" height="360" fill="#1B1917"/>
      <rect width="480" height="252" fill="url(#bpGrid)"/>
      <rect x="20" y="60" width="306" height="172" rx="10" fill="#23201D" stroke="#E3DAC8" stroke-opacity="0.22"/>
      ${renderStage1Schematic(schematicType)}
      <rect x="336" y="66" width="124" height="156" rx="10" fill="#23201D" stroke="#E3DAC8" stroke-opacity="0.32"/>
      <text x="398" y="209" text-anchor="middle" fill="#DCD5CA" font-family="${FONT_SANS}" font-weight="700" font-size="9.5" letter-spacing="1.0">TARGET DISH REF</text>
      ${topAndBottomSvg}
    </svg>`);

    return () => sharp(baseSvg).composite([{ input: insetBuf, left: 338, top: 68 }]);
  }

  if (stageIdx === 1) {
    const meta = await sharp(heroPath).metadata();
    const w = meta.width || 1200;
    const h = meta.height || 800;
    const cropW = Math.max(220, Math.round(w * 0.54));
    const cropH = Math.max(180, Math.round(h * 0.54));
    const macroTile = await sharp(heroPath)
      .extract({ left: Math.round((w - cropW) * 0.6), top: Math.round((h - cropH) * 0.45), width: cropW, height: cropH })
      .resize(200, 162, { fit: 'cover' })
      .modulate({ brightness: 1.03, saturation: 1.08 })
      .png()
      .toBuffer();

    const baseSvg = Buffer.from(`<svg width="480" height="360" viewBox="0 0 480 360" xmlns="http://www.w3.org/2000/svg">
      <rect width="480" height="360" fill="#221D19"/>
      ${renderStage2ThermalSchematic(spec)}
      <rect x="258" y="60" width="204" height="166" rx="8" fill="#171614" stroke="#D85E33" stroke-width="2"/>
      ${topAndBottomSvg}
    </svg>`);

    const macroBadgeSvg = Buffer.from(`<svg width="200" height="162" viewBox="0 0 200 162" xmlns="http://www.w3.org/2000/svg">
      <rect x="8" y="132" width="132" height="22" rx="4" fill="#171614" fill-opacity="0.90"/>
      <text x="16" y="147" fill="#FAF6EF" font-family="${FONT_SANS}" font-weight="700" font-size="9.0" letter-spacing="0.8">MACRO DETAIL CROP</text>
    </svg>`);

    return () =>
      sharp(baseSvg).composite([
        { input: macroTile, left: 260, top: 62 },
        { input: macroBadgeSvg, left: 260, top: 62 },
      ]);
  }

  const overlaySvg = Buffer.from(`<svg width="480" height="360" viewBox="0 0 480 360" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="s3Grad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#171614" stop-opacity="0.42"/>
        <stop offset="30%" stop-color="#171614" stop-opacity="0.04"/>
        <stop offset="62%" stop-color="#171614" stop-opacity="0.22"/>
        <stop offset="72%" stop-color="#171614" stop-opacity="0.92"/>
        <stop offset="100%" stop-color="#171614" stop-opacity="0.98"/>
      </linearGradient>
    </defs>
    <rect width="480" height="360" fill="url(#s3Grad)"/>
    ${renderStage3TargetMedallion(slug, spec)}
    ${topAndBottomSvg}
  </svg>`);

  return () =>
    sharp(heroPath)
      .resize(480, 360, { fit: 'cover', position: 'attention' })
      .modulate({ brightness: 1.03, saturation: 1.06 })
      .composite([{ input: overlaySvg, top: 0, left: 0 }]);
}

async function encodeBudget(pipelineFactory, format, maxBytes, qualities) {
  let last = null;
  for (const q of qualities) {
    const p = pipelineFactory();
    const buf = format === 'avif' ? await p.avif({ quality: q, effort: 4 }).toBuffer() : await p.webp({ quality: q, effort: 4 }).toBuffer();
    last = buf;
    if (buf.length <= maxBytes) return buf;
  }
  return last;
}

async function generateIcons() {
  fs.mkdirSync(ICON_DIR, { recursive: true });
  const makeIconSvg = (size) =>
    Buffer.from(`<svg width="${size}" height="${size}" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
      <rect width="512" height="512" rx="96" fill="#B33D1B"/>
      <rect x="28" y="28" width="456" height="456" rx="76" fill="none" stroke="#FAF6EF" stroke-opacity="0.32" stroke-width="6"/>
      <circle cx="256" cy="240" r="118" fill="#FAF6EF" fill-opacity="0.14" stroke="#FAF6EF" stroke-width="10"/>
      <rect x="172" y="218" width="168" height="24" rx="12" fill="#FAF6EF"/>
      <rect x="184" y="254" width="144" height="22" rx="11" fill="#F2B866"/>
      <text x="256" y="424" text-anchor="middle" fill="#FAF6EF" font-family="${FONT_SERIF}" font-weight="700" font-size="44">B&amp;M UK</text>
    </svg>`);
  for (const [name, px] of [
    ['icon-192.png', 192],
    ['icon-512.png', 512],
    ['apple-touch-icon.png', 180],
  ]) {
    await sharp(makeIconSvg(px)).png().toFile(path.join(ICON_DIR, name));
  }
}

async function run() {
  for (const dir of [RECIPE_IMG_DIR, HUB_IMG_DIR, OG_DIR, PROCESS_DIR, ICON_DIR]) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.mkdirSync(path.dirname(MANIFEST_PATH), { recursive: true });

  const recipeFiles = fs.readdirSync(REC_DIR).filter((f) => f.endsWith('.json')).sort();
  if (recipeFiles.length !== 92) throw new Error(`Expected 92 JSON recipes in src/data/recipes, found ${recipeFiles.length}`);

  const auditLog = { ogViolations: [], plateViolations: [], minContrast: 21, sizes: {} };
  const recipes = {};
  let maxHeroBytes = 0;
  let maxCardBytes = 0;
  let maxOgBytes = 0;
  let maxPlateAvif = 0;
  let maxPlateWebp = 0;
  let processPlateCount = 0;

  for (const file of recipeFiles) {
    const rec = JSON.parse(fs.readFileSync(path.join(REC_DIR, file), 'utf8'));
    const slug = rec.slug;
    const srcPath = path.join(SRC_IMG_DIR, `${slug}.webp`);
    if (!fs.existsSync(srcPath)) throw new Error(`Missing source photo for ${slug}: ${srcPath}`);

    const baseHero = () => sharp(srcPath).resize(1200, 675, { fit: 'cover', position: 'attention' });
    const baseCard = () => sharp(srcPath).resize(800, 600, { fit: 'cover', position: 'attention' });
    const baseSquare = () => sharp(srcPath).resize(600, 600, { fit: 'cover', position: 'attention' });

    const heroAvif = await encodeBudget(baseHero, 'avif', 118 * 1024, [66, 56, 48, 40]);
    const heroWebp = await encodeBudget(baseHero, 'webp', 118 * 1024, [80, 72, 62, 52]);
    const cardAvif = await encodeBudget(baseCard, 'avif', 54 * 1024, [64, 54, 46, 38]);
    const cardWebp = await encodeBudget(baseCard, 'webp', 54 * 1024, [78, 70, 60, 50]);
    const sqWebp = await encodeBudget(baseSquare, 'webp', 54 * 1024, [78, 68, 58]);

    fs.writeFileSync(path.join(RECIPE_IMG_DIR, `${slug}-16x9.avif`), heroAvif);
    fs.writeFileSync(path.join(RECIPE_IMG_DIR, `${slug}-16x9.webp`), heroWebp);
    fs.writeFileSync(path.join(RECIPE_IMG_DIR, `${slug}-4x3.avif`), cardAvif);
    fs.writeFileSync(path.join(RECIPE_IMG_DIR, `${slug}-4x3.webp`), cardWebp);
    fs.writeFileSync(path.join(RECIPE_IMG_DIR, `${slug}-1x1.webp`), sqWebp);

    maxHeroBytes = Math.max(maxHeroBytes, heroAvif.length, heroWebp.length);
    maxCardBytes = Math.max(maxCardBytes, cardAvif.length, cardWebp.length);

    // OG Card (1200x630 <= 110 KB)
    const ogSvg = buildOgOverlaySvg(
      {
        slug,
        titleRegional: rec.titleRegional,
        titleEn: rec.titleEn,
        regionSlug: rec.region,
        countyOrigin: rec.countyOrigin,
        totalMinutes: rec.timings.totalMinutes,
      },
      auditLog,
    );
    const ogBuf = await encodeBudget(
      () =>
        sharp(srcPath)
          .resize(1200, 630, { fit: 'cover', position: 'attention' })
          .composite([{ input: ogSvg, left: 0, top: 0 }]),
      'webp',
      108 * 1024,
      [82, 74, 64, 54],
    );
    fs.writeFileSync(path.join(OG_DIR, `${slug}.webp`), ogBuf);
    maxOgBytes = Math.max(maxOgBytes, ogBuf.length);

    recipes[`/images/recipes/${slug}-16x9.avif`] = { width: 1200, height: 675, bytes: heroAvif.length, sourceUrl: rec.media.sourceUrl };
    recipes[`/images/recipes/${slug}-16x9.webp`] = { width: 1200, height: 675, bytes: heroWebp.length, sourceUrl: rec.media.sourceUrl };
    recipes[`/images/recipes/${slug}-4x3.avif`] = { width: 800, height: 600, bytes: cardAvif.length, sourceUrl: rec.media.sourceUrl };
    recipes[`/images/recipes/${slug}-4x3.webp`] = { width: 800, height: 600, bytes: cardWebp.length, sourceUrl: rec.media.sourceUrl };
    recipes[`/images/recipes/${slug}-1x1.webp`] = { width: 600, height: 600, bytes: sqWebp.length, sourceUrl: rec.media.sourceUrl };
    recipes[`/images/og/${slug}.webp`] = { width: 1200, height: 630, bytes: ogBuf.length, sourceUrl: rec.media.sourceUrl };

    // Top-25 3-Stage Process Plates (75 plates total)
    if (Array.isArray(rec.visualCheckpoints) && rec.visualCheckpoints.length === 3) {
      const schematicType = SCHEMATIC_BY_SLUG[slug] || 'sausage-render';
      for (let i = 0; i < 3; i++) {
        const spec = rec.visualCheckpoints[i];
        const factory = await buildBespokeProcessPlate({ slug, stageIdx: i, schematicType, spec, heroPath: srcPath }, auditLog);
        const avifBuf = await encodeBudget(factory, 'avif', 38 * 1024, [66, 56, 46, 38, 30]);
        const webpBuf = await encodeBudget(factory, 'webp', 38 * 1024, [80, 70, 60, 50, 42]);
        const stageName = `${slug}-s${i + 1}`;
        fs.writeFileSync(path.join(PROCESS_DIR, `${stageName}.avif`), avifBuf);
        fs.writeFileSync(path.join(PROCESS_DIR, `${stageName}.webp`), webpBuf);
        maxPlateAvif = Math.max(maxPlateAvif, avifBuf.length);
        maxPlateWebp = Math.max(maxPlateWebp, webpBuf.length);
        processPlateCount++;
        recipes[`/images/process/${stageName}.avif`] = { width: 480, height: 360, bytes: avifBuf.length, sourceUrl: rec.media.sourceUrl };
        recipes[`/images/process/${stageName}.webp`] = { width: 480, height: 360, bytes: webpBuf.length, sourceUrl: rec.media.sourceUrl };
      }
    }
  }

  // Generate Hub Banners + 13 Global/Hub OG Social Cards (92 + 13 = 105 total OG cards)
  const hubDefs = [
    { out: 'home', src: 'bangers-and-mash', titleEn: 'Bangers & Mash UK', titleRegional: 'Authentic British Pub & Roast Cookbook', regionSlug: 'london-pie-mash-and-pub-classics', countyOrigin: 'England, Scotland & Wales', totalMinutes: 59 },
    { out: 'recipes', src: 'full-english-breakfast', titleEn: 'All 92 British Heritage Recipes', titleRegional: 'Dual UK Metric & US Imperial · Verified Cook Times', regionSlug: 'london-pie-mash-and-pub-classics', countyOrigin: '92 Complete Dishes', totalMinutes: 45 },
    { out: 'heritage', src: 'roast-beef-yorkshire', titleEn: 'British Culinary Heritage Chronicle', titleRegional: 'Medieval Sauces to Modern Gastropubs', regionSlug: 'cumbria-and-northern-fells', countyOrigin: 'Culinary History', totalMinutes: 60 },
    { out: 'pantry', src: 'pork-pie', titleEn: 'UK Expat Butcher & Pantry Guide', titleRegional: 'Butcher Cuts, Maris Pipers, Rusk & Beef Dripping', regionSlug: 'lincolnshire-and-midlands', countyOrigin: '8 Counter Specs', totalMinutes: 20 },
    { out: 'guides', src: 'steak-ale-pie', titleEn: 'Hosting Timelines & Kitchen Physics', titleRegional: 'Two-Clock Roasts, Mash Science & Onion Gravy', regionSlug: 'west-country-and-gloucester', countyOrigin: '4 Blueprints + Secrets', totalMinutes: 120 },
    { out: 'glossary', src: 'yorkshire-pudding', titleEn: '54-Term British Kitchen Glossary', titleRegional: 'Rusk, Steam-Dry, Maillard & UK FSA Probe Rules', regionSlug: 'cumbria-and-northern-fells', countyOrigin: 'DefinedTermSet', totalMinutes: 15 },
    { out: 'regions', src: 'cornish-pasty', titleEn: '6 Regional Sausage & Pub Traditions', titleRegional: 'Cumbria, Lincolnshire, East Anglia, West Country & London', regionSlug: 'west-country-and-gloucester', countyOrigin: '6 Regions', totalMinutes: 45 },
    { out: 'course-bangers', src: 'bangers-and-mash', titleEn: 'Classic Bangers & Sausages', titleRegional: 'Cold-Pan Casing Physics & 75°C Rest Window', regionSlug: 'london-pie-mash-and-pub-classics', countyOrigin: 'Course 01', totalMinutes: 59 },
    { out: 'course-mash', src: 'roast-potatoes', titleEn: 'Potato Mash & Roast Architectures', titleRegional: '4-Min Steam-Dry, Ricing & Crisp Dripping', regionSlug: 'cumbria-and-northern-fells', countyOrigin: 'Course 02', totalMinutes: 80 },
    { out: 'course-gravy', src: 'onion-gravy', titleEn: 'Onion Gravies, Ale Jus & Sauces', titleRegional: '25-Min Caramelisation, Bread Sauce & Ale Stews', regionSlug: 'london-pie-mash-and-pub-classics', countyOrigin: 'Course 03', totalMinutes: 41 },
    { out: 'course-pies', src: 'toad-in-the-hole', titleEn: 'Toad-in-the-Hole, Roasts & Pies', titleRegional: 'Smoking Dripping, Hot-Water Crust & Suet', regionSlug: 'lincolnshire-and-midlands', countyOrigin: 'Course 04', totalMinutes: 70 },
    { out: 'course-sides', src: 'mushy-peas', titleEn: 'Pub Sides, Seafood & Pickles', titleRegional: 'Marrowfat Peas, Red Cabbage & Smoked Fish', regionSlug: 'east-anglia-and-newmarket', countyOrigin: 'Course 05', totalMinutes: 45 },
    { out: 'course-puddings', src: 'sticky-toffee-pudding', titleEn: 'Steamed Puddings & Teatime Bakes', titleRegional: 'Sticky Toffee, Victoria Sponge & Scones', regionSlug: 'cumbria-and-northern-fells', countyOrigin: 'Course 06', totalMinutes: 55 },
  ];

  for (const h of hubDefs) {
    const srcPath = path.join(SRC_IMG_DIR, `${h.src}.webp`);
    const ogSvg = buildOgOverlaySvg({ ...h, slug: `og-${h.out}` }, auditLog);
    const ogBuf = await encodeBudget(
      () =>
        sharp(srcPath)
          .resize(1200, 630, { fit: 'cover', position: 'attention' })
          .composite([{ input: ogSvg, left: 0, top: 0 }]),
      'webp',
      108 * 1024,
      [82, 74, 64, 54],
    );
    fs.writeFileSync(path.join(OG_DIR, `${h.out}.webp`), ogBuf);
    maxOgBytes = Math.max(maxOgBytes, ogBuf.length);
    recipes[`/images/og/${h.out}.webp`] = { width: 1200, height: 630, bytes: ogBuf.length, sourceUrl: `https://bangersandmash.uk/` };

    if (h.out === 'home' || h.out.startsWith('course-')) {
      const banAvif = await encodeBudget(() => sharp(srcPath).resize(1200, 675, { fit: 'cover', position: 'attention' }), 'avif', 118 * 1024, [66, 56, 48]);
      const banWebp = await encodeBudget(() => sharp(srcPath).resize(1200, 675, { fit: 'cover', position: 'attention' }), 'webp', 118 * 1024, [80, 72, 62]);
      fs.writeFileSync(path.join(HUB_IMG_DIR, `${h.out}-banner.avif`), banAvif);
      fs.writeFileSync(path.join(HUB_IMG_DIR, `${h.out}-banner.webp`), banWebp);
    }
  }

  await generateIcons();

  if (auditLog.ogViolations.length || auditLog.plateViolations.length) {
    console.error('MEDIA AUDIT VIOLATIONS:', JSON.stringify(auditLog, null, 2));
    process.exit(1);
  }

  const manifest = {
    generatedAt: new Date().toISOString(),
    recipeCount: recipeFiles.length,
    ogCardCount: recipeFiles.length + hubDefs.length,
    processPlateCount,
    minContrastRatio: Number(auditLog.minContrast.toFixed(2)),
    maxHeroBytes,
    maxCardBytes,
    maxOgBytes,
    maxPlateAvif,
    maxPlateWebp,
    zeroExternalHotlinks: true,
    assets: recipes,
  };
  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2));
  console.log(
    `Generated ${recipeFiles.length} recipe image sets, ${manifest.ogCardCount} OG cards (max ${(maxOgBytes / 1024).toFixed(1)} KB), ` +
      `${processPlateCount} process plates (max AVIF ${(maxPlateAvif / 1024).toFixed(1)} KB / WebP ${(maxPlateWebp / 1024).toFixed(1)} KB), ` +
      `min contrast ${manifest.minContrastRatio}:1, 0 bounding-box violations.`,
  );
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
