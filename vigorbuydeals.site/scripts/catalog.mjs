import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { writeFile } from 'node:fs/promises';
import { load } from 'cheerio';

const origin = 'https://www.cnfanssp.com';
const request = promisify(execFile);
async function read(path) {
  const { stdout } = await request('curl', ['-fsSL', '--retry', '2', '--max-time', '25', origin + path], { maxBuffer: 4 * 1024 * 1024 });
  return load(stdout);
}
function sourceUrl(path) {
  if (!path) return null;
  const url = new URL(path, origin);
  return url.origin === origin ? url.href : null;
}
function cards($) {
  return $('.product-card').toArray().flatMap(element => {
    const card = $(element);
    const image = card.find('.product-image img').first();
    const title = image.attr('alt')?.trim();
    const picture = sourceUrl(image.attr('data-src'));
    const href = sourceUrl(card.find('.product-image').attr('href'));
    const price = card.find('.product-price').first().text().trim();
    return title && picture && href ? [{ title, picture, href, price }] : [];
  });
}
const [home, shoes, detail] = await Promise.all([read('/'),read('/shoes/'),read('/AllProducts/6667.html')]);
const products = cards(home).slice(0, 8);
const sample = products.find(product => product.href.endsWith('/6667.html'));
const vendor = new URL(detail('.weidian-btn').attr('href'));
const itemId = vendor.searchParams.get('itemID');
const categories = home('a.category-item').toArray().flatMap(element => {
  const entry = home(element);
  const href = sourceUrl(entry.attr('href'));
  const label = entry.find('h3').text().trim();
  return label && href ? [{label, href}] : [];
});
const hero = cards(shoes)[0];
if (!sample || itemId !== '7632511460' || products.length < 8 || !categories.length || !hero) {
  throw new Error('CNFansSP catalogue could not be verified.');
}
await writeFile(new URL('../src/catalog.generated.json', import.meta.url), JSON.stringify({
  origin, products, sample, itemId, hero, categories,
  favicon: sourceUrl(home('link[rel="icon"]').first().attr('href')),
}));
console.log(`Loaded ${products.length} products and ${categories.length} categories from CNFansSP.`);
