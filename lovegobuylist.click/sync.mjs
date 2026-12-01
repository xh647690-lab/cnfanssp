import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { load } from 'cheerio';

const origin = 'https://www.cnfanssp.com';
const html = execFileSync('curl', ['-fsSL', '--retry', '2', '--max-time', '25', origin], {encoding:'utf8'});
const $ = load(html);
function sourceUrl(path) {
  if (!path) throw new Error('CNFansSP link missing');
  const url = new URL(path, origin);
  if (url.origin !== origin) throw new Error('Unexpected catalog host');
  return url.href;
}
const categories = $('.category-item').map((_, item) => ({
  name: $(item).find('h3').text().trim(), href: sourceUrl($(item).attr('href'))
})).get();
const products = $('.products-carousel .product-card').slice(0,12).map((_, item) => ({
  name: $(item).find('h3').text().trim(),
  href: sourceUrl($(item).find('.product-title').attr('href')),
  image: sourceUrl($(item).find('img').attr('data-src')),
  price: $(item).find('.product-price').text().trim()
})).get();
if (!categories.length || !products.length) throw new Error('CNFansSP catalog is empty');
writeFileSync('.catalog.json', JSON.stringify({categories, products}));
