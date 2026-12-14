const media = new Set(['www.cnfanssp.com', 'cnfanssp.com']);
const productPath = /\/AllProducts\/\d+\.html/i;
const entities = {'&amp;':'&','&quot;':'"','&#39;':"'",'&nbsp;':' '};
const plain = html => html.replace(/<[^>]*>/g, '').replace(/&amp;|&quot;|&#39;|&nbsp;/g, match => entities[match]).trim();

function photoUrl(card) {
  const image = card.match(/<img\b[^>]*>/i)?.[0];
  if (!image) return '';
  const source = image.match(/\s(?:data-src|data-original)=["']([^"']+)["']/i)?.[1]
    ?? image.match(/\ssrc=["']([^"']+)["']/i)?.[1];
  if (!source) return '';
  try {
    const url = new URL(plain(source), origin);
    return url.protocol === 'https:' && media.has(url.hostname) ? url.href : '';
  } catch {
    return '';
  }
}

export function productsFrom(html) {
  const products = new Map();
  const cards = html.split(/<div\b[^>]*\bclass=["'][^"']*\bproduct-card\b[^"']*["'][^>]*>/gi).slice(1);
  for (const card of cards) {
    const path = card.match(productPath)?.[0];
    const heading = card.match(/<h[2-5]\b[^>]*>([\s\S]*?)<\/h[2-5]>/i)?.[1];
    if (!path || !heading || products.has(path.toLowerCase())) continue;
    const price = card.match(/<[^>]*class=["'][^"']*\bproduct-price\b[^"']*["'][^>]*>([\s\S]*?)<\//i)?.[1];
    products.set(path.toLowerCase(), { path, name: plain(heading), price: plain(price || ''), photo: photoUrl(card) });
    if (products.size === 24) break;
  }
  return [...products.values()];
}
