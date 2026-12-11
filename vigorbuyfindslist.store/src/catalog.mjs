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
