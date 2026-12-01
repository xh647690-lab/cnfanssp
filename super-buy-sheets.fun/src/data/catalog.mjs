import { execFileSync } from 'node:child_process';
import { load } from 'cheerio';

export const origin = 'https://www.cnfanssp.com';
let catalog;

function sourceUrl(value) {
 if (!value) return null;
 const url = new URL(value, origin);
 return url.protocol === 'https:' && ['www.cnfanssp.com', 'cnfanssp.com'].includes(url.hostname) ? url.href : null;
}

export function getCatalog() {
 if (catalog) return catalog;

 const html = execFileSync('curl', ['-fsSL', '--retry', '2', '--max-time', '25', origin], { encoding: 'utf8' });
 const $ = load(html);
 const categories = $('.category-grid .category-item').map((_, element) => ({
  name: $(element).find('h3').text().trim(),
  url: sourceUrl($(element).attr('href'))
 })).get().filter(item => item.name && item.url);
 const products = $('.products-carousel .product-card').map((_, element) => ({
  name: $(element).find('h3').text().trim(),
  url: sourceUrl($(element).find('a.product-image').attr('href')),
  image: sourceUrl($(element).find('img').attr('data-src')),
  price: $(element).find('.product-price').text().trim()
 })).get().filter(item => item.name && item.url && item.image).slice(0, 12);

 if (!categories.length || !products.length) {
  throw new Error('CNFansSP catalog extraction returned no products or categories.');
 }

 catalog = { categories, products };
 return catalog;
}
