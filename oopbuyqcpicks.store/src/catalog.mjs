import { load } from 'cheerio';

export const origin = 'https://www.cnfanssp.com';
const catalog = new URL('/AllProducts/', origin);
const sample = new URL('/AllProducts/6667.html', origin);

async function read(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(20000) });
  if (!response.ok) throw new Error(`CNFansSP returned ${response.status} for ${url}`);
  return load(await response.text());
}

function sourceUrl(path) {
  if (!path) throw new Error('Missing CNFansSP link');
  const url = new URL(path, origin);
  if (url.origin !== origin) throw new Error('Unexpected CNFansSP URL origin');
  return url.href;
}

export async function getCatalog() {
  const [$, detail] = await Promise.all([read(catalog), read(sample)]);
  const products = $('.product-card').slice(0, 7).map((_, card) => {
    const row = $(card);
    return {
      title: row.find('.product-name').text().trim(),
      price: row.find('.product-price').text().trim(),
      image: sourceUrl(row.find('img').attr('data-src')),
      url: sourceUrl(row.find('a.product-image').attr('href')),
    };
  }).get();
  const categories = $('.filter-options .filter-btn').map((_, button) => ({
    title: $(button).text().trim(),
    url: sourceUrl($(button).attr('onclick')?.match(/href='([^']+)'/)?.[1]),
  })).get().slice(1);
  const purchase = detail('a.platform-option[href^="https://oopbuy.com/product/"]').attr('href');
  const featured = {
    title: detail('h1.product-title').text().trim(),
    id: detail('.product-id').text().trim().replace(/^ID:\s*/, ''),
    price: detail('.product-price').first().text().trim(),
    image: sourceUrl(detail('img.lazy-image').first().attr('data-src')),
    url: sample.href,
    purchase,
  };
  if (!products.length || !categories.length || featured.id !== '7632511460' || !purchase) {
    throw new Error('CNFansSP catalog markup has changed');
  }
  return { featured, products: products.filter(product => product.url !== sample.href), categories };
}
