import { execFileSync } from 'node:child_process';
import { load } from 'cheerio';
import { writeFileSync } from 'node:fs';

const origin = 'https://www.cnfanssp.com';
const readPage = (path) => load(execFileSync('curl', ['-fsSL', '--retry', '2', '--max-time', '25', origin + path], { encoding: 'utf8' }));
const url = (path) => new URL(path, origin).href;
const catalog = readPage('/AllProducts/');
const categories = catalog('button.filter-btn[onclick]').toArray().flatMap((element) => {
  const button = catalog(element);
  const path = button.attr('onclick').match(/href='(\/[^']*)'/)?.[1];
  return path && path !== '/AllProducts/' ? [{ href: url(path), name: button.text().trim() }] : [];
});
const products = catalog('.product-grid .product-card').slice(0, 8).toArray().map((element) => {
  const card = catalog(element);
  return {
    name: card.find('.product-name').text().trim(),
    price: card.find('.product-price').text().trim(),
    href: url(card.find('a.product-image').attr('href')),
    image: url(card.find('img').attr('data-src')),
  };
});
const detail = readPage('/AllProducts/6667.html');
const image = detail('.lazy-image[data-src]').first().attr('data-src');
const purchase = detail('a[href*="oopbuy.com/"][href*="7632511460"]').first().attr('href');
if (!image || !purchase || !categories.length || !products.length) throw new Error('CNFansSP catalog markup was incomplete.');
const sample = {
  name: detail('.product-title').first().text().trim(),
  image: url(image),
  href: url('/AllProducts/6667.html'),
  id: '7632511460',
  purchase,
};
writeFileSync(new URL('../src/catalog.json', import.meta.url), JSON.stringify({ categories, products, sample }));
