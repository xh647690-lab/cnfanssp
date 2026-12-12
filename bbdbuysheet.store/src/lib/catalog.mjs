const origin = 'https://www.cnfanssp.com';
const detailPath = /^\/AllProducts\/\d+\.html$/i;
const entities = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };

function plain(value) {
  return String(value ?? '').replace(/<[^>]*>/g, '').replace(/&(#x[\da-f]+|#\d+|[a-z]+);/gi, (original, key) => {
    if (key[0] !== '#') return entities[key] ?? original;
    const hex = key[1].toLowerCase() === 'x';
    const point = Number.parseInt(key.slice(hex ? 2 : 1), hex ? 16 : 10);
    return point <= 0x10ffff ? String.fromCodePoint(point) : original;
  }).trim();
}

function mainUrl(value) {
  if (typeof value !== 'string' || !value.trim()) return null;
  try {
    const url = new URL(plain(value), origin);
    return url.protocol === 'https:' && !url.username && !url.password &&
      ['cnfanssp.com', 'www.cnfanssp.com'].includes(url.host) ? url : null;
  } catch {
    return null;
  }
}

function attr(tag, name) {
  return tag.match(new RegExp(`\\s${name}\\s*=\\s*["']([^"']*)["']`, 'i'))?.[1];
}

export function parseCatalog(html) {
  const products = new Map();
  function add({ href, image, name, price }) {
    const url = mainUrl(href);
    const title = plain(name);
    if (!url || !detailPath.test(url.pathname) || !title || products.has(url.pathname.toLowerCase())) return;
    products.set(url.pathname.toLowerCase(), {
      href: url.href, image: mainUrl(image)?.href ?? '', name: title, price: plain(price),
    });
  }

  const cards = html.split(/<div\b[^>]*\bclass\s*=\s*["'][^"']*\bproduct-card\b[^"']*["'][^>]*>/gi).slice(1);
  for (const card of cards) {
    const link = [...card.matchAll(/<a\b[^>]*>/gi)]
      .map(([tag]) => attr(tag, 'href'))
      .find(href => detailPath.test(mainUrl(href)?.pathname ?? ''));
    const image = card.match(/<img\b[^>]*>/i)?.[0] ?? '';
    add({
      href: link,
      image: attr(image, 'data-src') ?? attr(image, 'data-original') ?? attr(image, 'src'),
      name: card.match(/<h[2-5]\b[^>]*>([\s\S]*?)<\/h[2-5]>/i)?.[1],
      price: card.match(/<[^>]*class=["'][^"']*\bproduct-price\b[^"']*["'][^>]*>([\s\S]*?)<\//i)?.[1],
    });
  }
  if (products.size) return [...products.values()].slice(0, 8);

  for (const [tag] of html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>/gi)) {
    try {
      const data = JSON.parse(tag.slice(tag.indexOf('>') + 1, tag.lastIndexOf('<')));
      const nodes = Array.isArray(data) ? data : (data['@graph'] ?? [data]);
      for (const list of nodes.filter(node => node['@type'] === 'ItemList')) {
        for (const record of (list.itemListElement ?? [])) {
          const item = record.item ?? record;
          const image = Array.isArray(item.image) ? item.image[0] : item.image;
          const offer = Array.isArray(item.offers) ? item.offers[0] : item.offers;
          const price = offer?.price;
          add({ href: record.url ?? item.url, image: image?.url ?? image, name: item.name, price: price ? [offer.priceCurrency, price].filter(Boolean).join(' ') : '' });
        }
      }
    } catch {
      // A malformed data block does not prevent reading other blocks.
    }
  }
  return [...products.values()].slice(0, 8);
}

export async function catalogResponse() {
  try {
    const result = await fetch(origin + '/AllProducts/', {
      redirect: 'error',
      headers: { Accept: 'text/html' },
      signal: AbortSignal.timeout(7000),
    });
    if (!result.ok) throw new Error('Upstream HTTP ' + result.status);
    const products = parseCatalog(await result.text());
    if (!products.length) throw new Error('Missing product records');
    return Response.json({ products }, { headers: { 'Cache-Control': 'public, max-age=60' } });
  } catch {
    return Response.json({ error: 'catalog_unavailable' }, { status: 503, headers: { 'Cache-Control': 'no-store' } });
  }
}
