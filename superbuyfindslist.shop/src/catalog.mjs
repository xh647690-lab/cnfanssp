import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { load } from 'cheerio';

export const origin = 'https://www.cnfanssp.com';
export const catalog = origin + '/AllProducts/';
const request = promisify(execFile);
const get = async (url) => load((await request('curl', ['-fsSL', '--retry', '2', '--max-time', '15', url], {maxBuffer: 4000000})).stdout);
const absolute = (path) => new URL(path, origin).href;

function products($) {
  return $('.product-grid .product-card').toArray().flatMap((item) => {
    const card = $(item);
    const path = card.find('a.product-image').attr('href');
    const image = card.find('img').attr('data-src');
    const name = card.find('.product-name').text().trim();
    if (!path || !image || !name) return [];
    return [{ name, url: absolute(path), image: absolute(image), price: card.find('.product-price').text().trim() }];
  });
}

async function readCatalog() {
  const main = await get(catalog);
  const categories = main('.filter-options .filter-btn').toArray().flatMap((item) => {
    const button = main(item);
    const path = button.attr('onclick')?.match(/'(\/[^']+)'/)?.[1];
    return path && path !== '/AllProducts/' ? [{name:button.text().trim(), url:absolute(path)}] : [];
  });
  const samples = await Promise.allSettled(categories.map(async ({url}) => products(await get(url)).slice(0, 2)));
  const latest = products(main);
  const groups = samples.flatMap((sample) => sample.status === 'fulfilled' ? [sample.value] : []);
  const items = [...new Map([...groups.flatMap(group => group.slice(0, 1)), ...groups.flatMap(group => group.slice(1)), ...latest.slice(0, 12)].map(item => [item.url, item])).values()];
  if (!latest.length || !categories.length) throw new Error('CNFansSP catalog HTML did not contain product records.');
  const featured = latest.find((item) => item.url.endsWith('/6667.html')) ?? latest[0];
  const detail = await get(featured.url);
  const buy = detail('a[href*="superbuy.com/en/page/buy/"]').first().attr('href');
  return {categories, items: items.filter(item => item.url !== featured.url), featured, buy};
}

export const data = await readCatalog();
