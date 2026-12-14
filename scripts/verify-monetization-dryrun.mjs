#!/usr/bin/env node
// Gate 4B Pre-2027 Zero-CLS Monetization Proof (Bangers & Mash v2.2.0-gm):
// Compiles temporary test build with PUBLIC_MONETIZATION_ADS="true", audits Desktop & Mobile CLS <= 0.005
// with reserved post-article .ad-slot visible (zero overlap in ingredients/steps/print),
// then cleanly rebuilds production dist/ with PUBLIC_MONETIZATION_ADS="false".

import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn, execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.avif': 'image/avif',
  '.webp': 'image/webp',
  '.png': 'image/png',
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
      try { urlPath = decodeURIComponent((req.url || '/').split('?')[0]); } catch { res.writeHead(400); res.end(); return; }
      const allowedFile = routeMap.get(urlPath);
      if (!allowedFile) { res.writeHead(404); res.end(); return; }
      const ext = path.extname(allowedFile).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      fs.createReadStream(allowedFile).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => resolve({ server, baseUrl: `http://127.0.0.1:${server.address().port}` }));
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
  throw new Error('No local Chrome/Edge binary found.');
}

async function runDryRun() {
  console.log('Gate 4B: Building temporary monetization dry-run with PUBLIC_MONETIZATION_ADS=true...');
  execSync('npm run build', { cwd: ROOT, stdio: 'inherit', env: { ...process.env, PUBLIC_MONETIZATION_ADS: 'true' } });

  const { server, baseUrl } = await startStaticServer();
  const chromeBin = findChrome();
  const debugPort = 9600 + Math.floor(Math.random() * 250);
  const userDataDir = path.join(os.tmpdir(), `bm-monetization-gm-${Date.now()}`);
  const chrome = spawn(
    chromeBin,
    ['--headless=new', '--disable-gpu', '--no-sandbox', `--remote-debugging-port=${debugPort}`, `--user-data-dir=${userDataDir}`, 'about:blank'],
    { stdio: 'ignore' },
  );

  const failures = [];
  try {
    let wsUrl = null;
    for (let i = 0; i < 40; i++) {
      try {
        const tabs = await (await fetch(`http://127.0.0.1:${debugPort}/json/list`)).json();
        const page = tabs.find((t) => t.type === 'page' && t.webSocketDebuggerUrl);
        if (page) { wsUrl = page.webSocketDebuggerUrl; break; }
      } catch (_) {}
      await new Promise((r) => setTimeout(r, 200));
    }
    if (!wsUrl) throw new Error('Timed out waiting for Chrome DevTools');

    const ws = new WebSocket(wsUrl);
    await new Promise((r) => ws.addEventListener('open', r, { once: true }));
    let id = 0;
    const pending = new Map();
    ws.addEventListener('message', (ev) => {
      const m = JSON.parse(ev.data);
      if (m.id && pending.has(m.id)) {
        const { resolve } = pending.get(m.id);
        pending.delete(m.id);
        resolve(m.result);
      }
    });
    const send = (method, params = {}) => new Promise((resolve) => {
      const cid = ++id;
      pending.set(cid, { resolve });
      ws.send(JSON.stringify({ id: cid, method, params }));
    });
    await send('Page.enable');
    await send('Runtime.enable');
    await send('Page.addScriptToEvaluateOnNewDocument', {
      source: `window.__bmCls = 0; try { new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__bmCls += e.value; }).observe({ type: 'layout-shift', buffered: true }); } catch (_) {}`,
    });

    for (const [label, metrics, route] of [
      ['Desktop /', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false }, '/'],
      ['Desktop /recipe/bangers-and-mash', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false }, '/recipe/bangers-and-mash'],
      ['Mobile /recipe/bangers-and-mash', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true }, '/recipe/bangers-and-mash'],
    ]) {
      await send('Emulation.setDeviceMetricsOverride', metrics);
      await send('Page.navigate', { url: `${baseUrl}${route}` });
      for (let w = 0; w < 20; w++) {
        await new Promise((r) => setTimeout(r, 200));
        const rs = await send('Runtime.evaluate', { expression: `document.readyState`, returnByValue: true });
        if (rs?.result?.value === 'complete') break;
      }
      await new Promise((r) => setTimeout(r, 400));
      const res = await send('Runtime.evaluate', {
        expression: `(() => {
          const ad = document.querySelector('[data-ad-slot="post-article"]');
          const rect = ad ? ad.getBoundingClientRect() : null;
          const cls = Number((window.__bmCls || 0).toFixed(4));
          const ws = document.getElementById('bm-recipe-workspace');
          const insideWorkspace = !!(ad && ws && ws.contains(ad));
          return {
            cls,
            visible: !!ad && !ad.hidden && !!rect && rect.height >= 100,
            rectHeight: rect ? Math.round(rect.height) : -1,
            insideWorkspace,
          };
        })()`,
        returnByValue: true,
      });
      const v = res.result.value;
      console.log(`Dry-Run (${label}):`, v);
      if (v.cls > 0.005) failures.push(`${label} ADS=true CLS ${v.cls}`);
      if (!v.visible) failures.push(`${label} reserved ad container failed height/visibility check`);
      if (v.insideWorkspace) failures.push(`${label} ad leaked inside #bm-recipe-workspace`);
    }
    ws.close();
  } finally {
    chrome.kill('SIGKILL');
    server.close();
    try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch (_) {}
    console.log('Gate 4B: Restoring clean production build with PUBLIC_MONETIZATION_ADS=false...');
    execSync('npm run build', { cwd: ROOT, stdio: 'inherit', env: { ...process.env, PUBLIC_MONETIZATION_ADS: 'false' } });
  }

  if (failures.length) {
    console.error(`GATE 4B FAILED:\n- ` + failures.join('\n- '));
    process.exit(1);
  }
  console.log('GATE 4B PASSED: Zero-CLS monetization dry-run verified and clean production PUBLIC_MONETIZATION_ADS=false restored.');
}

runDryRun().catch((err) => {
  console.error(err);
  process.exit(1);
});
