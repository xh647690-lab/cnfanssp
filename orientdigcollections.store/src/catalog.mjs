import { load } from 'cheerio';

export const source = 'https://www.cnfanssp.com';
const absolute = (path) => new URL(path, source).href;

async function read(path) {
  const response = await fetch(source + path, { signal: AbortSignal.timeout(25000) });
  if (!response.ok) throw new Error('CNFansSP returned HTTP ' + response.status);
  return load(await response.text());
}

let catalog;
export function getCatalog() {
  return catalog ??= loadCatalog();
}

async function loadCatalog() {
  const [home, detail] = await Promise.all([read('/'), read('/AllProducts/6667.html')]);
  const categories = home('.category-item').toArray().map((node) => ({
    name: home(node).text().trim(),
    href: absolute(home(node).attr('href')),
  }));
  const products = home('.product-card').slice(0, 12).toArray().map((node) => {
    const card = home(node);
    return {
      name: card.find('.product-title').text().trim(),
      href: absolute(card.find('.product-image').attr('href')),
      image: absolute(card.find('img').attr('data-src')),
      price: card.find('.product-price').text().trim(),
    };
  });
  const featuredName = detail('h1.product-title').text().trim();
  const featuredImage = detail('img[data-src]').filter((_, image) => detail(image).attr('alt') === featuredName).first().attr('data-src');
  const purchase = detail('a[href*="orientdig.com/product"]').attr('href');
  if (!featuredName || !featuredImage || !purchase || !categories.length || products.length < 4 || !detail.text().includes('7632511460')) {
    throw new Error('CNFansSP catalog markup changed or the featured product is unavailable.');
  }
  const featured = {
    name: featuredName,
    href: absolute('/AllProducts/6667.html'),
    image: absolute(featuredImage),
  };
  const purchaseUrl = new URL(purchase);
  purchaseUrl.searchParams.delete('ref');
  return { categories, products, featured, purchase: purchaseUrl.href };
}
