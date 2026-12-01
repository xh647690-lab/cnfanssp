import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { load } from 'cheerio';

const curl = promisify(execFile);
export const origin = 'https://www.cnfanssp.com';
const absolute = (path) => new URL(path, origin).href;
async function read(path) {
  const { stdout } = await curl('curl', ['-fsSL', '--max-time', '18', absolute(path)]);
  return load(stdout);
}
function products($) {
  return $('.product-grid .product-card').toArray().flatMap((card) => {
    const item = $(card);
    const image = item.find('.product-image img').attr('data-src');
    const path = item.find('a.product-image').attr('href');
    const name = item.find('.product-name').text().trim();
    const price = item.find('.product-price').text().trim();
    return image && path && name ? [{ image: absolute(image), href: absolute(path), name, price }] : [];
  });
}
export async function catalog() {
  const $ = await read('/AllProducts/');
  const categories = $('.filter-options button').toArray().flatMap((button) => {
    const path = $(button).attr('onclick')?.match(/href='([^']+)'/)?.[1];
    return path && path !== '/AllProducts/' ? [{ path, href: absolute(path), name: $(button).text().trim() }] : [];
  });
  const groups = await Promise.allSettled(['/jersey/', '/shoes/', '/hoodies-sweaters/', '/t-shirts/', '/accessories/'].map(async (path) => products(await read(path))));
  const cards = groups.flatMap((group) => group.status === 'fulfilled' ? group.value.slice(0, 2) : []);
  if (!cards.length) cards.push(...products($).slice(0, 10));
  return { categories, cards };
}
