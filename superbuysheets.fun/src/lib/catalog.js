import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { load } from 'cheerio';

const curl = promisify(execFile);
export const origin = 'https://www.cnfanssp.com';
const sourceUrl = (value) => new URL(value, origin).href;
async function read(path) {
  const { stdout } = await curl('curl', ['--fail', '--silent', '--show-error', '--location', '--retry', '2', '--max-time', '20', sourceUrl(path)], { maxBuffer: 4_000_000 });
  return load(stdout);
}

async function getCatalog() {
  const $ = await read('/');
  const categories = $('.category-grid a.category-item').map((_index, item) => ({
    name: $('h3', item).text().trim(),
    url: sourceUrl($(item).attr('href')),
  })).get();
  const products = $('.products-carousel .product-card').slice(0, 6).map((_index, item) => ({
    name: $('.product-title', item).text().trim(),
    image: sourceUrl($('img', item).attr('data-src')),
    url: sourceUrl($('.product-title', item).attr('href')),
    price: $('.product-price', item).text().trim(),
  })).get();
  const detail = await read('/AllProducts/6667.html');
  const seller = detail('a[href*="itemID=7632511460"]').first().attr('href');
  const buy = detail('a[href*="superbuy.com/en/page/buy/"]').first().attr('href');
  const featured = products.find(({url}) => url.endsWith('/6667.html'));
  if (!featured || !seller || !buy || categories.length === 0) throw new Error('CNFansSP did not return the expected preview data.');
  return { categories, products, featured: {...featured, buy, seller, id:'7632511460'} };
}

export const catalog = getCatalog();
