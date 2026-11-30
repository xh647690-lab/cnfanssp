import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

export const origin = 'https://www.cnfanssp.com';
const run = promisify(execFile);
async function read(path) {
  const { stdout } = await run('curl', ['-fsSL', '--retry', '2', '--max-time', '12', origin + path], {maxBuffer: 3_000_000});
  return stdout;
}
const detail = '/AllProducts/6667.html';
const [listing, sample] = await Promise.all([read('/AllProducts/'), read(detail)]);
const cards = [...listing.matchAll(/<a href="(\/AllProducts\/\d+\.html)" class="product-image">\s*<img[^>]*data-src="(\/uploads\/[^"]+)" alt="([^"]+)"[\s\S]*?<div class="product-price">([^<]+)<\/div>/g)];
const spotlight = cards.find(card => card[1] === detail);
if (!spotlight) throw new Error('CNFansSP sample missing from upstream catalog');
const toProduct = ([, path, image, name, price]) => ({ url: origin + path, image: origin + image, name, price });
export const feature = toProduct(spotlight);
export const products = cards.filter(card => card !== spotlight).slice(0, 4).map(toProduct);
export const buy = sample.match(/href="(https:\/\/www\.superbuy\.com\/en\/page\/buy\/\?[^"]+)"/)?.[1].replaceAll('&amp;', '&');
if (!buy || !buy.includes('7632511460') || !products.length) throw new Error('CNFansSP product links unavailable');
const filter = listing.match(/<div class="filter-options">([\s\S]*?)<\/div>/)?.[1] ?? '';
export const categories = [...filter.matchAll(/window.location.href='(\/[a-z-]+\/)'">\s*<span class="btn-text">([^<]+)<\/span>/g)].map(([, path, name]) => ({url: origin + path, name}));
