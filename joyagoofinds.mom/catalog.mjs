const origin = 'https://www.cnfanssp.com';
const mediaHosts = new Set(['www.cnfanssp.com', 'cnfanssp.com']);
const entities = {amp:'&', quot:'"', apos:"'", lt:'<', gt:'>', nbsp:' '};

function decode(text = '') {
  return text.replace(/&(#x[\da-f]+|#\d+|\w+);/gi, (entity, key) => {
    if (!key.startsWith('#')) return entities[key] ?? entity;
    const value = key[1].toLowerCase() === 'x' ? Number.parseInt(key.slice(2), 16) : Number(key.slice(1));
    return value > 0 && value <= 0x10ffff ? String.fromCodePoint(value) : entity;
  }).trim();
}

function sourceUrl(path) {
  if (!path) return null;
  try {
    const url = new URL(decode(path), origin);
    return url.protocol === 'https:' && mediaHosts.has(url.hostname) ? url.href : null;
  } catch {
    return null;
  }
}

export function parseListing(html) {
  const categories = Array.from(html.matchAll(/class="filter-btn[^"]*"\s+onclick="window\.location\.href='([^']+)'">\s*<span class="btn-text">([^<]+)<\/span>/g), match => ({
    name: decode(match[2]),
    url: sourceUrl(match[1])
  })).filter(category => category.name && category.url);

  const products = [];
  for (const card of html.split('<div class="product-card').slice(1)) {
    const name = decode(card.match(/<h3 class="product-name">([^<]+)<\/h3>/)?.[1]);
    const url = sourceUrl(card.match(/<a href="([^"]+)" class="product-image">/)?.[1]);
    if (!name || !url) continue;
    products.push({
      name,
      url,
      image: sourceUrl(card.match(/data-src="([^"]+)"/)?.[1]),
      price: decode(card.match(/class="product-price">([^<]+)</)?.[1])
    });
    if (products.length === 12) break;
  }
  return {categories, products};
}

export function parseFeatured(html) {
  const name = decode(html.match(/<h1 class="product-title">([^<]+)<\/h1>/)?.[1]);
  if (!name || !html.includes('ID:7632511460')) return null;
  return {name, image:sourceUrl(html.match(/property="og:image" content="([^"]+)"/)?.[1])};
}

async function fetchPage(path) {
  const response = await fetch(origin + path, {signal: AbortSignal.timeout(7000)});
  if (!response.ok) throw new Error('CNFansSP returned ' + response.status);
  return response.text();
}

export async function catalogResponse() {
  try {
    const [listing, detail] = await Promise.all([
      fetchPage('/AllProducts/'),
      fetchPage('/AllProducts/6667.html').catch(() => '')
    ]);
    const catalog = parseListing(listing);
    if (!catalog.products.length) throw new Error('No products found');
    return Response.json({...catalog, featured:parseFeatured(detail)}, {
      headers: {'Cache-Control':'public, max-age=120'}
    });
  } catch {
    return Response.json({error:'CNFansSP unavailable'}, {status:502});
  }
}
