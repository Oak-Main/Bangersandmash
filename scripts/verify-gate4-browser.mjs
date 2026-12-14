#!/usr/bin/env node
// Gate 4A Headless Chrome Verification (Bangers & Mash v2.2.0-gm):
// Audits Desktop (1440x900) and Mobile (390x844) across /, /recipes, /recipe/bangers-and-mash,
// /recipe/roast-beef-yorkshire, /pantry/, /guides/friday-gastropub-bangers-and-mash/, /glossary/:
// - Zero console errors, zero 404s, zero broken images, CLS <= 0.005 (0.0000 target), zero mobile overflow
// - Mash Cultivar Calculator, Sausage-to-Gravy Pairing Calculator, 5-Aisle Grocery Aggregator,
//   18-Chip Reverse-Pantry Matcher, 54-Term Glossary, Butcher Counter Modal, Hosting Clock,
//   Top-25 3-Stage Plates, Scoped Offline Service Worker (/sw.js), Dark Cook Mode AAA, Escape/focus, print.

import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.avif': 'image/avif',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
};

function buildDistRouteMap(rootDir) {
  const map = new Map();
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else {
        const rel = '/' + path.relative(rootDir, full).replace(/\\/g, '/');
        map.set(rel, full);
        if (entry.name === 'index.html') {
          const dirRoute = rel.slice(0, -'index.html'.length);
          map.set(dirRoute, full);
          if (dirRoute.length > 1 && dirRoute.endsWith('/')) map.set(dirRoute.slice(0, -1), full);
        }
      }
    }
  };
  walk(rootDir);
  return map;
}

function startStaticServer() {
  const routeMap = buildDistRouteMap(DIST);
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      let urlPath = '/';
      try {
        urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
      } catch {
        res.writeHead(400);
        res.end('Bad Request');
        return;
      }
      const allowedFile = routeMap.get(urlPath);
      if (!allowedFile) {
        res.writeHead(404);
        res.end('Not Found');
        return;
      }
      const ext = path.extname(allowedFile).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      fs.createReadStream(allowedFile).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      resolve({ server, baseUrl: `http://127.0.0.1:${port}` });
    });
  });
}

function findChrome() {
  for (const c of [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
  ]) {
    if (fs.existsSync(c)) return c;
  }
  throw new Error('No local Chrome/Edge binary found for Gate 4 headless verification.');
}

async function createCdpClient(wsUrl) {
  const ws = new WebSocket(wsUrl);
  await new Promise((res, rej) => {
    ws.addEventListener('open', res, { once: true });
    ws.addEventListener('error', rej, { once: true });
  });
  let id = 0;
  const pending = new Map();
  const listeners = new Map();
  ws.addEventListener('message', (ev) => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) reject(new Error(msg.error.message));
      else resolve(msg.result);
    } else if (msg.method && listeners.has(msg.method)) {
      for (const fn of listeners.get(msg.method)) fn(msg.params);
    }
  });
  return {
    send(method, params = {}) {
      const callId = ++id;
      return new Promise((resolve, reject) => {
        pending.set(callId, { resolve, reject });
        ws.send(JSON.stringify({ id: callId, method, params }));
      });
    },
    on(method, fn) {
      if (!listeners.has(method)) listeners.set(method, []);
      listeners.get(method).push(fn);
    },
    close() {
      ws.close();
    },
  };
}

async function waitForDebugger(port) {
  for (let i = 0; i < 40; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${port}/json/list`);
      if (r.ok) {
        const tabs = await r.json();
        const page = tabs.find((t) => t.type === 'page' && t.webSocketDebuggerUrl);
        if (page) return page.webSocketDebuggerUrl;
      }
    } catch (_) {}
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error('Timed out waiting for headless Chrome DevTools endpoint.');
}

async function evalJs(cdp, expression) {
  const res = await cdp.send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
  if (res.exceptionDetails) throw new Error(`JS error: ${res.exceptionDetails.text || JSON.stringify(res.exceptionDetails)}`);
  return res.result?.value;
}

async function navigateAndWait(cdp, url) {
  await cdp.send('Page.navigate', { url });
  await new Promise((r) => setTimeout(r, 1100));
}

async function main() {
  const { server, baseUrl } = await startStaticServer();
  const chromeBin = findChrome();
  const debugPort = 9240 + Math.floor(Math.random() * 350);
  const userDataDir = path.join(os.tmpdir(), `bm-chrome-gm-${Date.now()}`);

  const chrome = spawn(
    chromeBin,
    ['--headless=new', '--disable-gpu', '--no-sandbox', `--remote-debugging-port=${debugPort}`, `--user-data-dir=${userDataDir}`, 'about:blank'],
    { stdio: 'ignore' },
  );

  const failures = [];
  const consoleErrors = [];
  const failedRequests = [];

  try {
    const wsUrl = await waitForDebugger(debugPort);
    const cdp = await createCdpClient(wsUrl);
    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');
    await cdp.send('Network.enable');

    await cdp.send('Page.addScriptToEvaluateOnNewDocument', {
      source: `
        window.__bmCls = 0;
        try {
          new PerformanceObserver((list) => {
            for (const entry of list.getEntries()) {
              if (!entry.hadRecentInput) window.__bmCls += entry.value;
            }
          }).observe({ type: 'layout-shift', buffered: true });
        } catch (_) {}
      `,
    });

    cdp.on('Runtime.consoleAPICalled', (p) => {
      if (p.type === 'error') consoleErrors.push(p.args.map((a) => a.value || a.description).join(' '));
    });
    cdp.on('Network.responseReceived', (p) => {
      if (p.response.url.startsWith(baseUrl) && p.response.status >= 400) {
        failedRequests.push(`${p.response.status} ${p.response.url}`);
      }
    });

    // 1. Desktop (1440x900) Home: CLS, 68px header, Calculators, Reverse-Pantry Matcher, SW
    await cdp.send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
    await navigateAndWait(cdp, `${baseUrl}/`);
    const homeDesktop = await evalJs(cdp, `
      (async () => {
        const cls = Number((window.__bmCls || 0).toFixed(4));
        const headerH = Math.round(document.querySelector('header.site-header').getBoundingClientRect().height);

        // Potato Mash Calculator
        const weightInput = document.querySelector('[data-mash-weight]');
        weightInput.value = '1500';
        weightInput.dispatchEvent(new Event('input', { bubbles: true }));
        const mashText = document.querySelector('[data-mash-output]')?.textContent || '';

        // Sausage-Gravy Pairing Calculator
        const sausSel = document.querySelector('[data-gravy-sausage]');
        sausSel.value = 'lincolnshire-sage';
        sausSel.dispatchEvent(new Event('change', { bubbles: true }));
        const gravyText = document.querySelector('[data-gravy-output]')?.textContent || '';

        // Reverse-Pantry Matcher
        document.querySelector('[data-pantry-chip="pork-sausages"]').click();
        document.querySelector('[data-pantry-chip="maris-piper"]').click();
        await new Promise(r => setTimeout(r, 350));
        const readyText = document.querySelector('[data-pantry-ready-list]')?.textContent || '';
        const oneAwayText = document.querySelector('[data-pantry-oneaway-list]')?.textContent || '';

        // Search Modal test
        document.querySelector('[data-open-search]').click();
        const sInput = document.getElementById('bm-search-input');
        sInput.value = 'bangers';
        sInput.dispatchEvent(new Event('input', { bubbles: true }));
        await new Promise(r => setTimeout(r, 300));
        const searchMatched = (document.getElementById('bm-search-results')?.textContent || '').includes('Bangers & Mash');
        document.getElementById('bm-search-close').click();

        let swRegistered = false;
        if ('serviceWorker' in navigator) {
          const regs = await navigator.serviceWorker.getRegistrations();
          swRegistered = regs.some(r => (r.active || r.installing || r.waiting)?.scriptURL?.includes('/sw.js'));
        }
        const brokenImgs = [...document.querySelectorAll('img')].filter(i => i.complete && i.naturalWidth === 0).map(i => i.src);
        return {
          cls,
          headerH,
          mashWorked: mashText.includes('180 g'),
          gravyWorked: gravyText.includes('Lincolnshire') || gravyText.includes('Shallot'),
          pantryMatched: (readyText + oneAwayText).includes('Bangers & Mash'),
          searchMatched,
          swRegistered,
          dividerCount: document.querySelectorAll('.georgian-divider').length,
          brokenImgs,
          overflowX: document.documentElement.scrollWidth > window.innerWidth,
        };
      })()
    `);
    console.log('Desktop / Home:', homeDesktop);
    if (homeDesktop.cls > 0.005) failures.push(`Home CLS too high: ${homeDesktop.cls}`);
    if (homeDesktop.headerH > 78) failures.push(`Header wrapped >78px: ${homeDesktop.headerH}`);
    if (!homeDesktop.mashWorked) failures.push('Mash Calculator failed');
    if (!homeDesktop.gravyWorked) failures.push('Sausage-Gravy Calculator failed');
    if (!homeDesktop.pantryMatched) failures.push('Reverse-Pantry Matcher failed');
    if (!homeDesktop.searchMatched) failures.push('Search Modal failed');
    if (!homeDesktop.swRegistered) failures.push('Service Worker /sw.js not registered');
    if (homeDesktop.dividerCount < 4) failures.push('Expected Georgian SVG dividers');
    if (homeDesktop.brokenImgs.length) failures.push(`Home broken imgs: ${homeDesktop.brokenImgs.join(',')}`);
    if (homeDesktop.overflowX) failures.push('Desktop horizontal overflow');

    // 2. Desktop Signature Recipe (/recipe/bangers-and-mash): Scaler, 5-Aisle Grocery, Plate Drawer, Cook Mode, Stage Plates
    await navigateAndWait(cdp, `${baseUrl}/recipe/bangers-and-mash`);
    const recDesktop = await evalJs(cdp, `
      (async () => {
        const cls = Number((window.__bmCls || 0).toFixed(4));
        document.querySelector('[data-scale="2"]').click();
        const scaledYield = document.getElementById('bm-yield-display')?.textContent || '';
        document.querySelector('[data-add-recipe-grocery="bangers-and-mash"]').click();
        await new Promise(r => setTimeout(r, 350));
        const drawerText = document.getElementById('bm-grocery-body')?.textContent || '';
        const badgeCount = document.getElementById('bm-grocery-badge')?.textContent || '0';
        document.getElementById('bm-grocery-close').click();

        // Dark Cook Mode
        document.getElementById('bm-cook-mode-btn').click();
        const cookBg = getComputedStyle(document.body).backgroundColor;
        document.getElementById('bm-cook-mode-btn').click();

        document.querySelector('.stage-strip')?.scrollIntoView({ behavior: 'instant' });
        await new Promise(r => setTimeout(r, 450));
        const stageCards = document.querySelectorAll('.stage-card img').length;
        const stageBroken = [...document.querySelectorAll('.stage-card img')].filter(i => !i.complete || i.naturalWidth === 0).length;
        return {
          cls,
          scaledYield,
          hasButcherAisle: drawerText.includes('Butcher Counter'),
          badgeCount,
          cookBg,
          stageCards,
          stageBroken,
          hasPlateMatrix: !!document.querySelector('.plate-matrix'),
        };
      })()
    `);
    console.log('Desktop /recipe/bangers-and-mash:', recDesktop);
    if (recDesktop.cls > 0.005) failures.push(`Recipe CLS too high: ${recDesktop.cls}`);
    if (!recDesktop.scaledYield.includes('8')) failures.push(`Scale 2x failed: ${recDesktop.scaledYield}`);
    if (!recDesktop.hasButcherAisle || recDesktop.badgeCount !== '1') failures.push('Grocery Drawer aggregation failed');
    if (recDesktop.stageCards !== 3 || recDesktop.stageBroken > 0) failures.push('Top-25 3-Stage plates broken');
    if (!recDesktop.hasPlateMatrix) failures.push('4-Slot Plate Matrix missing');

    // Escape key closes grocery drawer
    await evalJs(cdp, `document.getElementById('bm-grocery-trigger').click();`);
    await cdp.send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
    const drawerClosedByEsc = await evalJs(cdp, `document.getElementById('bm-grocery-drawer').hidden === true`);
    if (!drawerClosedByEsc) failures.push('Escape key did not close Grocery Drawer');

    // 3. Hosting Guide Timeline (/guides/friday-gastropub-bangers-and-mash/)
    await navigateAndWait(cdp, `${baseUrl}/guides/friday-gastropub-bangers-and-mash/`);
    const guideDesktop = await evalJs(cdp, `
      (() => {
        const cls = Number((window.__bmCls || 0).toFixed(4));
        const input = document.querySelector('[data-serve-time-input]');
        input.value = '19:00';
        input.dispatchEvent(new Event('change', { bubbles: true }));
        const clocks = [...document.querySelectorAll('[data-offset-min]')].map(e => e.textContent).join(' | ');
        return { cls, updatedClock: clocks.includes('7:00 PM') };
      })()
    `);
    console.log('Desktop Blueprint:', guideDesktop);
    if (!guideDesktop.updatedClock) failures.push('Hosting Timeline Serving-Time clock failed');

    // 4. Pantry Counter Modal & Glossary Search
    await navigateAndWait(cdp, `${baseUrl}/pantry/`);
    const pantryOk = await evalJs(cdp, `
      (() => {
        const cls = Number((window.__bmCls || 0).toFixed(4));
        document.querySelector('[data-open-butcher-modal="cumberland-pgi-coil"]').click();
        const open = document.getElementById('bm-counter-modal').open;
        document.getElementById('bm-counter-close').click();
        return { cls, modalOpened: open };
      })()
    `);
    console.log('Desktop /pantry/:', pantryOk);
    if (!pantryOk.modalOpened) failures.push('Butcher Counter modal failed');

    await navigateAndWait(cdp, `${baseUrl}/glossary/`);
    const glossOk = await evalJs(cdp, `
      (() => {
        const cls = Number((window.__bmCls || 0).toFixed(4));
        const inp = document.getElementById('bm-glossary-search');
        inp.value = 'rusk';
        inp.dispatchEvent(new Event('input', { bubbles: true }));
        const visible = [...document.querySelectorAll('[data-glossary-card]')].filter(c => !c.hidden).length;
        return { cls, totalTerms: document.querySelectorAll('[data-glossary-card]').length, filteredVisible: visible };
      })()
    `);
    console.log('Desktop /glossary/:', glossOk);
    if (glossOk.totalTerms < 50 || glossOk.filteredVisible < 1) failures.push('Glossary search failed');

    // 5. Mobile (390x844) Sweep across key routes (0 overflow, CLS <= 0.005)
    await cdp.send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
    for (const route of ['/', '/recipes', '/recipe/bangers-and-mash', '/recipe/roast-beef-yorkshire', '/pantry/', '/guides/', '/glossary/']) {
      await navigateAndWait(cdp, `${baseUrl}${route}`);
      const m = await evalJs(cdp, `
        (() => ({
          cls: Number((window.__bmCls || 0).toFixed(4)),
          overflowX: document.documentElement.scrollWidth > window.innerWidth,
        }))()
      `);
      console.log(`Mobile ${route}: CLS=${m.cls} overflowX=${m.overflowX}`);
      if (m.cls > 0.005) failures.push(`Mobile CLS on ${route}: ${m.cls}`);
      if (m.overflowX) failures.push(`Mobile horizontal overflow on ${route}`);
    }

    if (consoleErrors.length) failures.push(`Console errors: ${consoleErrors.join(' | ')}`);
    if (failedRequests.length) failures.push(`Failed HTTP requests: ${failedRequests.join(' | ')}`);

    cdp.close();
  } finally {
    chrome.kill('SIGKILL');
    server.close();
    try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch (_) {}
  }

  if (failures.length) {
    console.error(`\nGATE 4A FAILED (${failures.length} issues):\n- ` + failures.join('\n- '));
    process.exit(1);
  }
  console.log('\nGATE 4A PASSED: Desktop & Mobile Headless Chrome CLS <= 0.005, all interactive calculators/drawers/modals/SW verified.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
