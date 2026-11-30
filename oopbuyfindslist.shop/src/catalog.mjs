import { load } from 'cheerio';

export const origin = 'https://www.cnfanssp.com';
export const catalog = origin + '/AllProducts/';
export const sample = origin + '/AllProducts/6667.html';

const requests = new Map();
function read(url) {
  if (!requests.has(url)) requests.set(url, fetchMarkup(url));
  return requests.get(url);
}

async function fetchMarkup(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(20000) });
  if (!response.ok) throw new Error(`CNFansSP responded with ${response.status}`);
  return load(await response.text());
}

function sourceUrl(path) {
  if (!path?.startsWith('/') || path.startsWith('//')) return;
  return new URL(path, origin).href;
}

export async function loadCatalog() {
  const [listing, detail] = await Promise.all([read(catalog), read(sample)]);
  const categories = listing('.filter-options .filter-btn').toArray().map(node => {
    const button = listing(node);
    const link = sourceUrl(button.attr('onclick')?.match(/href='([^']+)'/)?.[1]);
    return { link, name: button.text().trim() };
  }).filter(category => category.link && category.link !== catalog);
  const products = listing('.product-card').toArray().map(node => {
    const card = listing(node);
    return {
      link: sourceUrl(card.find('a.product-image').attr('href')),
      photo: sourceUrl(card.find('a.product-image img').attr('data-src')),
      name: card.find('.product-name').text().trim(),
      price: card.find('.product-price').text().trim()
    };
  }).filter(product => product.link && product.photo && product.name).slice(0, 8);
  const featured = {
    link: sample,
    photo: sourceUrl(detail('img[alt="Jersey-60"]').attr('data-src')),
    name: detail('h1.product-title').text().trim(),
    id: detail('.product-id').text().trim().replace(/^ID:\s*/, ''),
    price: detail('.product-price').first().text().trim(),
    buy: detail('a[href^="https://oopbuy.com/product/"]').first().attr('href')
  };
  if (!categories.length || !products.length || featured.id !== '7632511460' || !featured.photo || !featured.buy) {
    throw new Error('CNFansSP catalog markup has changed');
  }
  return { categories, products, featured };
}
