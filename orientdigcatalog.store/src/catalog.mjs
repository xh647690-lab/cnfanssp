import { load } from 'cheerio';

export const main = 'https://www.cnfanssp.com';
export const sample = main + '/AllProducts/6667.html';
export const buy = 'https://orientdig.com/product/?id=7632511460&shop_type=weidian';

async function readPage(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(15000) });
  if (!response.ok) throw new Error(`CNFansSP returned ${response.status} for ${url}`);
  return load(await response.text());
}

export async function readCatalog() {
  const $ = await readPage(main);
  const categories = $('.category-grid .category-item').map((_, element) => ({
    name: $(element).find('h3').text().trim(),
    href: new URL($(element).attr('href'), main).href
  })).get();
  const products = $('.carousel-track .product-card').slice(0, 12).map((_, element) => {
    const card = $(element);
    return {
      name: card.find('h3').text().trim(),
      href: new URL(card.find('.product-image').attr('href'), main).href,
      photo: new URL(card.find('img').attr('data-src'), main).href,
      price: card.find('.product-price').text().trim()
    };
  }).get();
  if (!categories.length || !products.length) throw new Error('CNFansSP catalog markup changed');
  return { categories, products };
}
