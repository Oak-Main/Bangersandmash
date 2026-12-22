// bangersandmash-v2 Edge Worker (v2.2.0-gm)
// Serves pre-built static dist/ assets via env.ASSETS with fallback to AEO_MD_KV / origin,
// enforces apex canonicalization (www -> apex 301), preserves extensionless legacy URLs,
// negotiates Accept: text/markdown, and maintains HTTP 405 zero-telemetry isolation on /_aeo/*.

const CANONICAL_ORIGIN = 'https://bangersandmash.uk';
const PAGES_FALLBACK_ORIGIN = 'https://bangersandmash.pages.dev';

const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
};

const CSP_HEADER = [
  "default-src 'self'",
  "script-src 'self' https://static.cloudflareinsights.com",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com",
  "img-src 'self' data:",
  "connect-src 'self' https://cloudflareinsights.com",
  "object-src 'none'",
  "base-uri 'self'",
  "frame-ancestors 'none'",
].join('; ');

function applySecurityHeaders(headers, contentType, cacheControl) {
  for (const [k, v] of Object.entries(SECURITY_HEADERS)) headers.set(k, v);
  if (contentType) headers.set('Content-Type', contentType);
  if (cacheControl) headers.set('Cache-Control', cacheControl);
  if (contentType && contentType.includes('text/html')) {
    headers.set('Content-Security-Policy', CSP_HEADER);
  }
}

async function fetchAssetPath(env, pathname) {
  if (!env?.ASSETS?.fetch) return null;
  const reqUrl = `https://assets.local${pathname}`;
  const res = await env.ASSETS.fetch(new Request(reqUrl, { method: 'GET' }));
  if (res && res.status === 200) return res;
  return null;
}

async function fetchFromKvMarkdown(env, mdPath) {
  if (!env?.AEO_MD_KV?.get) return null;
  const clean = mdPath.replace(/^\/+/, '');
  const slugPart = clean.replace(/\.md$/, '').replace(/\//g, '-');
  const candidates = [
    `bangersandmash.uk/${clean}`,
    `bangersandmash.uk/aeo/${slugPart}.md`,
    clean,
  ];
  for (const key of candidates) {
    const val = await env.AEO_MD_KV.get(key);
    if (val) return val;
  }
  return null;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const { hostname, pathname, search } = url;

    // 1. Canonical Apex Redirect (www.bangersandmash.uk -> https://bangersandmash.uk)
    if (hostname === 'www.bangersandmash.uk') {
      return Response.redirect(`${CANONICAL_ORIGIN}${pathname}${search}`, 301);
    }

    // 2. Zero-Telemetry Isolation: /_aeo/* strictly returns HTTP 405 with zero database writes
    if (pathname === '/_aeo' || pathname.startsWith('/_aeo/')) {
      const headers = new Headers({
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'no-store',
        Allow: '',
      });
      applySecurityHeaders(headers);
      return new Response('Method Not Allowed: telemetry and attribution logging are disabled.', { status: 405, headers });
    }

    // 3. Inert paused Google Analytics script
    if (pathname === '/ga4.js') {
      const headers = new Headers();
      applySecurityHeaders(headers, 'application/javascript; charset=utf-8', 'public, max-age=3600');
      return new Response('/* Google Analytics is paused pending reviewed visitor controls. */\n', { status: 200, headers });
    }

    // 4. Permanent Legacy Redirects
    if (pathname === '/seasonal' || pathname === '/seasonal/') {
      return Response.redirect(`${CANONICAL_ORIGIN}/recipes`, 301);
    }
    if (pathname === '/cookies' || pathname === '/cookies/') {
      return Response.redirect(`${CANONICAL_ORIGIN}/privacy`, 302);
    }
    if (pathname.startsWith('/categories/')) {
      const rest = pathname.slice('/categories/'.length).replace(/\/+$/, '');
      const map = {
        breakfast: 'classic-bangers-and-regional-sausages',
        pub: 'classic-bangers-and-regional-sausages',
        roasts: 'toad-in-the-hole-bakes-and-pies',
        pies: 'toad-in-the-hole-bakes-and-pies',
        seafood: 'pub-sides-peas-and-pickles',
        soups: 'pub-sides-peas-and-pickles',
        sides: 'onion-gravies-ale-jus-and-liquor',
        baking: 'puddings-and-pint-side-desserts',
        desserts: 'puddings-and-pint-side-desserts',
      };
      return Response.redirect(`${CANONICAL_ORIGIN}/courses/${map[rest] || rest}/`, 301);
    }
    if (/^\/recipes\/[a-z0-9-]+\/?$/.test(pathname)) {
      const slug = pathname.replace(/^\/recipes\//, '').replace(/\/+$/, '');
      return Response.redirect(`${CANONICAL_ORIGIN}/recipe/${slug}`, 301);
    }

    // Only GET/HEAD for normal content
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response('Method Not Allowed', { status: 405, headers: { 'Cache-Control': 'no-store' } });
    }

    // 5. Direct .md AX Mirrors or /llms.txt / /llms-full.txt
    if (pathname.endsWith('.md') || pathname === '/llms.txt' || pathname === '/llms-full.txt') {
      const assetRes = await fetchAssetPath(env, pathname);
      if (assetRes) {
        const headers = new Headers(assetRes.headers);
        const ct = pathname.endsWith('.md') ? 'text/markdown; charset=utf-8' : 'text/plain; charset=utf-8';
        applySecurityHeaders(headers, ct, 'public, max-age=3600, must-revalidate');
        headers.set('X-Robots-Tag', 'noindex');
        return new Response(request.method === 'HEAD' ? null : assetRes.body, { status: 200, headers });
      }
      const kvBody = await fetchFromKvMarkdown(env, pathname);
      if (kvBody) {
        const headers = new Headers();
        const ct = pathname.endsWith('.md') ? 'text/markdown; charset=utf-8' : 'text/plain; charset=utf-8';
        applySecurityHeaders(headers, ct, 'public, max-age=3600, must-revalidate');
        headers.set('X-Robots-Tag', 'noindex');
        return new Response(request.method === 'HEAD' ? null : kvBody, { status: 200, headers });
      }
    }

    // 6. Accept: text/markdown Content Negotiation for AI Clients
    const accept = request.headers.get('Accept') || '';
    const hasFileExt = /\.[a-z0-9]{1,8}$/i.test(pathname);
    if (!hasFileExt && accept.includes('text/markdown') && !accept.includes('text/html')) {
      const targetMd = pathname === '/' ? '/index.md' : `${pathname.replace(/\/$/, '')}.md`;
      const mdAsset = await fetchAssetPath(env, targetMd);
      if (mdAsset) {
        const headers = new Headers(mdAsset.headers);
        applySecurityHeaders(headers, 'text/markdown; charset=utf-8', 'public, max-age=3600, must-revalidate');
        headers.set('Vary', 'Accept');
        headers.set('X-Robots-Tag', 'noindex');
        return new Response(request.method === 'HEAD' ? null : mdAsset.body, { status: 200, headers });
      }
      const kvBody = await fetchFromKvMarkdown(env, targetMd);
      if (kvBody) {
        const headers = new Headers();
        applySecurityHeaders(headers, 'text/markdown; charset=utf-8', 'public, max-age=3600, must-revalidate');
        headers.set('Vary', 'Accept');
        headers.set('X-Robots-Tag', 'noindex');
        return new Response(request.method === 'HEAD' ? null : kvBody, { status: 200, headers });
      }
    }

    // 7. Static Asset File (CSS, JS, AVIF, WebP, XML, JSON, SVG, Webmanifest)
    if (hasFileExt && pathname !== '/404.html') {
      const exactAsset = await fetchAssetPath(env, pathname);
      if (exactAsset) {
        const headers = new Headers(exactAsset.headers);
        const isImmutable = pathname.startsWith('/images/') || pathname.startsWith('/assets/');
        applySecurityHeaders(
          headers,
          headers.get('Content-Type') || undefined,
          isImmutable ? 'public, max-age=31536000, immutable' : 'public, max-age=3600, must-revalidate',
        );
        return new Response(request.method === 'HEAD' ? null : exactAsset.body, { status: 200, headers });
      }
    }

    // 8. HTML Page Route Resolution (supports both preserved extensionless and trailing-slash routes)
    if (!hasFileExt) {
      const clean = pathname.replace(/\/$/, '');
      const candidateHtmlPaths = pathname === '/'
        ? ['/index.html', '/']
        : [`${clean}/index.html`, `${clean}/`, pathname];

      for (const candidate of candidateHtmlPaths) {
        const pageRes = await fetchAssetPath(env, candidate);
        if (pageRes) {
          const headers = new Headers(pageRes.headers);
          const mdHref = pathname === '/' ? '/index.md' : `${pathname.replace(/\/$/, '')}.md`;
          applySecurityHeaders(headers, 'text/html; charset=utf-8', 'public, max-age=3600, must-revalidate');
          headers.set('Link', `<${CANONICAL_ORIGIN}${mdHref}>; rel="alternate"; type="text/markdown"`);
          headers.set('Vary', 'Accept');
          return new Response(request.method === 'HEAD' ? null : pageRes.body, { status: 200, headers });
        }
      }
    }

    // 9. Origin Fallback only if local env.ASSETS wasn't mounted in isolated test harness
    if (!env?.ASSETS?.fetch) {
      try {
        const originRes = await fetch(`${PAGES_FALLBACK_ORIGIN}${pathname}${search}`, { method: request.method });
        if (originRes.ok) return originRes;
      } catch (_) {}
    }

    // 10. Genuine HTTP 404
    const notFoundAsset = await fetchAssetPath(env, '/404.html');
    const headers404 = new Headers();
    applySecurityHeaders(headers404, 'text/html; charset=utf-8', 'no-store');
    if (notFoundAsset) {
      return new Response(request.method === 'HEAD' ? null : notFoundAsset.body, { status: 404, headers: headers404 });
    }
    return new Response('404 Not Found', { status: 404, headers: headers404 });
  },
};
