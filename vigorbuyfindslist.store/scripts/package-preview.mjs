import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';
import { origin, parseCatalog } from '../src/catalog.mjs';
import { strings } from '../src/editorial/locale.mjs';

const pageFiles = (await readdir('dist', { recursive: true })).filter(file => file.endsWith('index.html'));
const templates = Object.fromEntries(await Promise.all(pageFiles.map(async file => [
  '/' + file.slice(0, -'index.html'.length),
  await readFile('dist/' + file, 'utf8'),
])));
const localeDirectory = 'src/editorial/locales/';
const locales = Object.fromEntries(await Promise.all((await readdir(localeDirectory)).map(async file => {
  const data = JSON.parse(await readFile(localeDirectory + file, 'utf8'));
  if (data.length !== strings.length || data.some(value => typeof value !== 'string' || !value.trim())) {
    throw new Error('Incomplete localization in ' + file);
  }
  return ['/locales/' + file, data];
})));
const pageMessageIds = Object.fromEntries(Object.entries(templates).map(([path, html]) => {
  const usedIds = [...new Set([...html.matchAll(/data-(?:description-)?copy="(\d+)"/g)].map(match => Number(match[1])))];
  if (usedIds.some(id => !strings[id])) throw new Error('Unexpected localization key on ' + path);
  return [path, usedIds];
}));
const source = await fetch(origin, { signal: AbortSignal.timeout(15000) });
if (!source.ok) throw new Error('CNFansSP responded with HTTP ' + source.status);
const snapshot = parseCatalog(await source.text());
if (snapshot.products.length < 3 || snapshot.categories.length < 3) {
  throw new Error('CNFansSP did not return enough products and categories');
}
const parser = await readFile('src/catalog.mjs', 'utf8');
const encoded = gzipSync(JSON.stringify({ pages: templates, pageMessageIds, locales, snapshot })).toString('base64');
const worker = `
${parser}
const encoded = '${encoded}';
let siteData;
function loadSite() {
  if (!siteData) {
    const bytes = Uint8Array.from(atob(encoded), character => character.charCodeAt(0));
    const decoded = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
    siteData = new Response(decoded).json();
  }
  return siteData;
}
const catalogPages = new Set(['/', '/catalog/', '/categories/']);
let cache;
let pending;
async function loadCatalog(snapshot) {
  if (cache && cache.until > Date.now()) return cache.data;
  pending ??= (async () => {
    try {
      const response = await fetch(origin, { signal: AbortSignal.timeout(4000) });
      if (!response.ok) return snapshot;
      const data = parseCatalog(await response.text());
      if (!data.products.length || !data.categories.length) return snapshot;
      cache = { until: Date.now() + 300000, data };
      return data;
    } catch {
      return snapshot;
    } finally {
      pending = undefined;
    }
  })();
  return pending;
}
export default {
  async fetch(request, env = {}) {
    if (request.method !== 'GET' && request.method !== 'HEAD') return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } });
    const url = new URL(request.url);
    const path = url.pathname;
    const { pages, pageMessageIds, locales, snapshot } = await loadSite();
    const canonicalOrigin = env.SITE_ORIGIN;
    const indexable = canonicalOrigin === url.origin;
    const headers = indexable ? {} : { 'X-Robots-Tag': 'noindex, nofollow' };
    const head = request.method === 'HEAD';
    if (path === '/robots.txt') {
      const robots = indexable ? 'User-agent: *\\nAllow: /\\nSitemap: ' + canonicalOrigin + '/sitemap.xml\\n' : 'User-agent: *\\nDisallow: /\\n';
      return new Response(head ? null : robots, { headers: { ...headers, 'Content-Type': 'text/plain; charset=utf-8' } });
    }
    if (path === '/sitemap.xml') {
      if (!indexable) return new Response(null, { status: 404, headers });
      const entries = Object.keys(pages).map(page => '<url><loc>' + canonicalOrigin + page + '</loc></url>').join('');
      const sitemap = '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + entries + '</urlset>';
      return new Response(head ? null : sitemap, { headers: { ...headers, 'Content-Type': 'application/xml; charset=utf-8' } });
    }
    if (Object.hasOwn(locales, path)) return new Response(head ? null : JSON.stringify(locales[path]), { headers: { ...headers, 'Content-Type': 'application/json; charset=utf-8' } });
    if (Object.hasOwn(pages, path + '/')) {
      url.pathname += '/';
      return new Response(null, { status: 308, headers: { ...headers, Location: url.href } });
    }
    if (!Object.hasOwn(pages, path)) return new Response(head ? null : 'Not found', { status: 404, headers });
    let html = pages[path];
    if (!head) {
      const usedIds = pageMessageIds[path];
      const translations = Object.fromEntries(Object.entries(locales).map(([route, data]) => [
        route.slice('/locales/'.length, -'.json'.length),
        Object.fromEntries(usedIds.map(id => [id, data[id]])),
      ]));
      const safeTranslations = JSON.stringify(translations).replaceAll('<', '\\\\u003c');
      html = html.replace('{"pageLanguagePlaceholder":true}', () => safeTranslations);
    }
    if (!head && catalogPages.has(path)) {
      const catalog = { ...await loadCatalog(snapshot) };
      if (path === '/') catalog.products = catalog.products.slice(0, 8);
      const safeJson = JSON.stringify(catalog).replaceAll('<', '\\\\u003c');
      html = html.replace('{"catalogPlaceholder":true}', () => safeJson);
    }
    if (indexable && !head) {
      const canonical = '<link rel="canonical" href="' + canonicalOrigin + path + '">';
      html = html.replace('<meta name="robots" content="noindex,nofollow">', canonical);
      const analytics = env.GA_MEASUREMENT_ID;
      if (/^G-[A-Z0-9]{6,16}$/.test(analytics ?? '')) {
        const ga = '<script async src="https://www.googletagmanager.com/gtag/js?id=' + analytics + '"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){window.dataLayer.push(arguments)}gtag("js",new Date());gtag("config",' + JSON.stringify(analytics) + ');</script>';
        html = html.replace('</head>', ga + '</head>');
      }
    }
    return new Response(head ? null : html, { headers: { ...headers, 'Content-Type': 'text/html; charset=utf-8' } });
  },
};
`;
await mkdir('dist/server', { recursive: true });
await writeFile('dist/server/index.js', worker);
