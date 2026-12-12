const origin = 'https://www.cnfanssp.com';
const allowedHosts = new Set(['cnfanssp.com', 'www.cnfanssp.com']);
const entities = { amp: '&', quot: '"', apos: "'", lt: '<', gt: '>', nbsp: ' ' };

function decode(value) {
  return value.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (entity, key) => {
    if (key[0] !== '#') return entities[key] ?? entity;
    const hex = key[1].toLowerCase() === 'x';
    const point = Number.parseInt(key.slice(hex ? 2 : 1), hex ? 16 : 10);
    return point > 0 && point <= 0x10ffff && (point < 0xd800 || point > 0xdfff)
      ? String.fromCodePoint(point) : entity;
  });
}

function label(value) {
  return decode(value.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim());
}

function sourceURL(path, pattern) {
  if (typeof path !== 'string' || !path.trim()) return;
  try {
    const url = new URL(decode(path), origin);
    if (url.protocol === 'https:' && allowedHosts.has(url.hostname) &&
        !url.username && !url.password && !url.port && pattern.test(url.pathname)) return url.href;
  } catch {}
}

const detailPath = /^\/AllProducts\/\d+\.html$/i;
const imagePath = /^\/uploads\//i;
const categoryPath = /^\/[\w/-]+$/;

export function parseCatalog(html) {
  const products = new Map();
  const categories = new Map();
  const addCategory = (href, name) => {
    const url = sourceURL(href, categoryPath);
    if (url && name && new URL(url).pathname !== '/AllProducts/') {
      categories.set(url, { url, name });
    }
  };
  const addProduct = (href, image, name, price) => {
    const detail = sourceURL(href, detailPath);
    if (!detail || !name || products.has(detail)) return;
    products.set(detail, { detail, image: sourceURL(image, imagePath), name, price });
  };

  for (const [, detail, imgTag, name, price] of html.matchAll(
    /href=["'](\/AllProducts\/\d+\.html)["']\s+class=["']product-image["'][^>]*>\s*(<img\b[^>]*>)[\s\S]*?<h3\s+class=["']product-name["'][^>]*>([\s\S]*?)<\/h3>[\s\S]*?<div\s+class=["']product-price["'][^>]*>([\s\S]*?)<\/div>/gi
  )) {
    const image = imgTag.match(/\bdata-src=["']([^"']+)/i)?.[1] ?? imgTag.match(/\bsrc=["']([^"']+)/i)?.[1];
    addProduct(detail, image, label(name), label(price));
  }
  for (const [, href, name] of html.matchAll(
    /class=["']filter-btn[^"']*["']\s+onclick="window\.location\.href='([^']+)'"[^>]*>([\s\S]*?)<\/button>/gi
  )) addCategory(href, label(name));
  for (const [, href, name] of html.matchAll(
    /<a\s+href=["']([^"']+)["']\s+class=["']category-item[^"']*["'][^>]*>[\s\S]*?<h3[^>]*>([\s\S]*?)<\/h3>/gi
  )) addCategory(href, label(name));

  for (const [, data] of html.matchAll(/<script\b[^>]*\btype=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      const structured = JSON.parse(data);
      for (const list of structured['@graph'] ?? [structured]) {
        if (list['@type'] !== 'ItemList' || !Array.isArray(list.itemListElement)) continue;
        for (const { item } of list.itemListElement) {
          if (typeof item?.name !== 'string') continue;
          const image = Array.isArray(item.image) ? item.image[0] : item.image;
          const amount = item.offers?.price;
          const currency = item.offers?.priceCurrency;
          const price = typeof amount === 'number' || typeof amount === 'string'
            ? [currency, amount].filter(value => typeof value === 'number' || typeof value === 'string').join(' ')
            : undefined;
          addProduct(item.url, image, decode(item.name), price);
        }
      }
    } catch {}
  }
  return { categories: [...categories.values()], products: [...products.values()].slice(0, 12) };
}

async function readPage(path) {
  try {
    const response = await fetch(new URL(path, origin), {
      signal: AbortSignal.timeout(8000),
      redirect: 'error',
      headers: { Accept: 'text/html' },
    });
    if (response.ok) return parseCatalog(await response.text());
  } catch {}
  return { categories: [], products: [] };
}

export async function loadCatalog() {
  const catalog = await readPage('/AllProducts/');
  if (catalog.categories.length && catalog.products.length) return catalog;
  const home = await readPage('/');
  return {
    categories: catalog.categories.length ? catalog.categories : home.categories,
    products: catalog.products.length ? catalog.products : home.products,
  };
}
