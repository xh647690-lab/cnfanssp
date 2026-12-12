export const origin = 'https://www.cnfanssp.com';
export const listingUrl = origin + '/AllProducts/';
export const featureUrl = listingUrl + '6667.html';
export const signUpUrl = 'https://vigorbuy.com/signUp';

function decode(value) {
  return value.replace(/&(?:amp|quot|apos|lt|gt|nbsp|#\d+|#x[\da-f]+);/gi, (entity) => {
    const key = entity.slice(1, -1);
    const named = { amp: '&', quot: '"', apos: "'", lt: '<', gt: '>', nbsp: ' ' };
    if (key[0] !== '#') return named[key] ?? entity;
    const point = key[1].toLowerCase() === 'x' ? parseInt(key.slice(2), 16) : Number(key.slice(1));
    return point <= 0x10ffff ? String.fromCodePoint(point) : entity;
  });
}

async function readPage(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(20_000) });
  if (!response.ok) throw new Error('CNFansSP returned ' + response.status + ' for ' + url);
  return response.text();
}

export async function getCatalog() {
  const [catalog, detail] = await Promise.all([readPage(listingUrl), readPage(featureUrl)]);
  const products = [...catalog.matchAll(/<a href="(\/AllProducts\/\d+\.html)" class="product-image">([\s\S]*?)<h3 class="product-name">([^<]+)<\/h3>[\s\S]*?<div class="product-price">\s*([\d.]+)\s*<\/div>/g)].flatMap(([, path, imageMarkup, name, price]) => {
    const pathToImage = imageMarkup.match(/data-src="(\/uploads\/[^"]+)"/)?.[1];
    return pathToImage ? [{ url: new URL(path, origin).href, image: new URL(decode(pathToImage), origin).href, name: decode(name.trim()), price: Number(price) }] : [];
  });
  const feature = products.find((product) => product.url === featureUrl);
  const itemId = detail.match(/https:\/\/weidian\.com\/item\.html\?itemID=(7632511460)"/)?.[1];
  const categories = [...catalog.matchAll(/<button class="filter-btn[^"]*" onclick="window\.location\.href='(\/[a-z-]+\/)'">\s*<span class="btn-text">([^<]+)<\/span>/g)]
    .filter(([, , name]) => name !== 'ALL')
    .map(([, path, name]) => ({ url: origin + path, name: decode(name) }));
  if (!feature || !itemId || !categories.length || products.length < 8) throw new Error('Could not verify the CNFansSP catalog or featured product.');
  return {
    feature: { ...feature, itemId, buyUrl: 'https://vigorbuy.com/product/2/' + itemId },
    products: products.filter((product) => product.url !== feature.url).slice(0, 12),
    categories,
  };
}

export const formatPrice = (value, locale = 'en') => new Intl.NumberFormat(locale, {
  style: 'currency', currency: 'CNY', maximumFractionDigits: 2, minimumFractionDigits: 0,
}).format(value);

export const categoryMessages = {
  'Shoes': 'shoes', 'Sweatshirts': 'sweatshirts', 'T-Shirts': 'tshirts',
  'Jackets': 'jackets', 'Pants/Shorts': 'pants', 'Headwear': 'headwear',
  'Accessories': 'accessories', 'Short Sets': 'sets', 'Electronics': 'electronics',
  'Other Stuff': 'other', 'Jersey': 'jersey',
};
