
export const origin = 'https://www.cnfanssp.com';
const entities = { amp: '&', quot: '"', apos: "'", lt: '<', gt: '>', nbsp: ' ' };
function decode(value = '') {
  return value.replace(/&(#x[\da-f]+|#\d+|amp|quot|apos|lt|gt|nbsp);/gi, (match, code) => {
    if (code[0] !== '#') return entities[code.toLowerCase()] ?? match;
    const hex = code[1].toLowerCase() === 'x';
    const number = Number.parseInt(code.slice(hex ? 2 : 1), hex ? 16 : 10);
    return number <= 0x10ffff ? String.fromCodePoint(number) : match;
  }).trim();
}
function mainUrl(path) {
  if (!path) return '';
  try {
    const url = new URL(decode(path), origin);
    return url.origin === origin ? url.href : '';
  } catch {
    return '';
  }
}
export function parseCatalog(html) {
  const categories = [...html.matchAll(/<a href="([^"]+)" class="category-item[^"]*">[\s\S]*?<h3>([^<]+)<\/h3>/g)]
    .map(([, path, name]) => ({ url: mainUrl(path), name: decode(name) }))
    .filter(category => category.url);
  const products = [...html.matchAll(/<a href="([^"]+)" class="product-image">\s*<img[^>]+data-src="([^"]+)"[^>]+alt="([^"]+)"[^>]*>[\s\S]*?<div class="product-price">([^<]*)/g)]
    .map(([, path, image, name, price]) => ({ url: mainUrl(path), image: mainUrl(image), name: decode(name), price: decode(price) }))
    .filter(product => product.url && product.image && product.name)
    .slice(0, 12);
  return { categories, products };
}

const assetUrl = "https://raw.githubusercontent.com/xh647690-lab/cnfanssp/5da917d65cdf1ef435ffcbeee1f7623360231b59/vigorbuyfindslist.store/deploy/site-data.txt";
let siteData;
function loadSite() {
  if (!siteData) {
    siteData = fetch(assetUrl, { cf: { cacheTtl: 86400, cacheEverything: true } }).then(async response => {
      if (!response.ok) throw new Error('Site assets unavailable');
      const encoded = (await response.text()).trim();
      const bytes = Uint8Array.from(atob(encoded), character => character.charCodeAt(0));
      const decoded = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
      return new Response(decoded).json();
    }).catch(error => {
      siteData = undefined;
      throw error;
    });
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
    const canonicalOrigin = env.SITE_ORIGIN || 'https://vigorbuyfindslist.store';
    const indexable = canonicalOrigin === url.origin;
    const headers = indexable ? {} : { 'X-Robots-Tag': 'noindex, nofollow' };
    const head = request.method === 'HEAD';
    if (path === '/robots.txt') {
      const robots = indexable ? 'User-agent: *\nAllow: /\nSitemap: ' + canonicalOrigin + '/sitemap.xml\n' : 'User-agent: *\nDisallow: /\n';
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
      const safeTranslations = JSON.stringify(translations).replaceAll('<', '\\u003c');
      html = html.replace('{"pageLanguagePlaceholder":true}', () => safeTranslations);
    }
    if (!head && catalogPages.has(path)) {
      const catalog = { ...await loadCatalog(snapshot) };
      if (path === '/') catalog.products = catalog.products.slice(0, 8);
      const safeJson = JSON.stringify(catalog).replaceAll('<', '\\u003c');
      html = html.replace('{"catalogPlaceholder":true}', () => safeJson);
    }
    if (indexable && !head) {
      const canonical = '<link rel="canonical" href="' + canonicalOrigin + path + '">';
      html = html.replace('<meta name="robots" content="noindex,nofollow">', canonical);
      const analytics = env.GA_MEASUREMENT_ID || 'G-T5V2YQQRND';
      if (/^G-[A-Z0-9]{6,16}$/.test(analytics ?? '')) {
        const ga = '<script async src="https://www.googletagmanager.com/gtag/js?id=' + analytics + '"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){window.dataLayer.push(arguments)}gtag("js",new Date());gtag("config",' + JSON.stringify(analytics) + ');</script>';
        html = html.replace('</head>', ga + '</head>');
      }
    }
    return new Response(head ? null : html, { headers: { ...headers, 'Content-Type': 'text/html; charset=utf-8' } });
  },
};
