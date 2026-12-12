const origin = 'https://www.cnfanssp.com';
const allowedHosts = new Set(['cnfanssp.com','www.cnfanssp.com']);
const attrs = (markup, name) => markup.match(new RegExp('(?:^|\\s)' + name + '\\s*=\\s*["\']([^"\']+)["\']', 'i'))?.[1];

function sourceUrl(path) {
  try {
    const url = new URL(path, origin);
    return url.protocol === 'https:' && allowedHosts.has(url.hostname) ? url.href : '';
  } catch {
    return '';
  }
}

function label(html) {
  return html.replace(/<[^>]*>/g, '').replace(/&(amp|lt|gt|quot|apos|#39|nbsp);/g, (_, key) => ({
    amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", '#39': "'", nbsp: ' ',
  })[key]).trim();
}

export function parseProducts(html) {
  const cards = html.split(/<div\b[^>]*\bclass\s*=\s*["'][^"']*\bproduct-card\b[^"']*["'][^>]*>/gi).slice(1);
  const products = new Map();
  for (const card of cards) {
    const path = card.match(/\bhref\s*=\s*["'](\/AllProducts\/\d+\.html)["']/i)?.[1];
    const name = card.match(/<h[2-5]\b[^>]*>([\s\S]*?)<\/h[2-5]>/i)?.[1];
    if (!path || !name || products.has(path)) continue;
    const img = card.match(/<img\b[^>]+>/i)?.[0] ?? '';
    const image = attrs(img, 'data-src') || attrs(img, 'data-original') || attrs(img, 'src');
    const price = card.match(/\bclass\s*=\s*["'][^"']*\bproduct-price\b[^"']*["'][^>]*>([\s\S]*?)<\//i)?.[1];
    products.set(path, {name:label(name), detail:sourceUrl(path), image:image ? sourceUrl(image) : '', price:price ? label(price) : ''});
    if (products.size === 12) break;
  }
  return [...products.values()];
}

export async function catalog() {
  for (const path of ['/AllProducts/', '/']) {
    try {
      const result = await fetch(origin + path, {signal:AbortSignal.timeout(4500)});
      if (!result.ok || !sourceUrl(result.url)) continue;
      const products = parseProducts(await result.text());
      if (products.length) return products;
    } catch {}
  }
  throw new Error('CNFansSP unavailable');
}
