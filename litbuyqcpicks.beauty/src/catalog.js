import { load } from 'cheerio';

export const origin = 'https://www.cnfanssp.com';
export const catalog = origin + '/AllProducts/';

function sourceUrl(value) {
  if (!value) return '';
  const url = new URL(value, origin);
  return url.origin === origin ? url.href : '';
}

async function fetchPage(path) {
  const response = await fetch(origin + path, { signal: AbortSignal.timeout(20000) });
  if (!response.ok) throw new Error('cnfanssp returned ' + response.status);
  return load(await response.text());
}

export async function loadCategories() {
  const home = await fetchPage('/');
  const categories = home('a.category-item').map((_, item) => ({
    name: home(item).find('h3').text().trim(),
    url: sourceUrl(home(item).attr('href')),
  })).get().filter(item => item.name && item.url);
  if (!categories.length) throw new Error('cnfanssp category markup did not match');
  return categories;
}

export async function loadCatalog() {
  const [categories, listing] = await Promise.all([loadCategories(), fetchPage('/AllProducts/')]);
  const products = listing('.product-grid .product-card').slice(0, 8).map((_, item) => {
    const card = listing(item);
    return {
      name: card.find('.product-name').text().trim(),
      url: sourceUrl(card.find('a.product-image').attr('href')),
      image: sourceUrl(card.find('img').attr('data-src')),
    };
  }).get().filter(item => item.name && item.url && item.image);
  if (!products.length) throw new Error('cnfanssp catalogue markup did not match');
  return { categories, products };
}
