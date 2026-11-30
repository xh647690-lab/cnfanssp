import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { load } from 'cheerio';

export const source = 'https://www.cnfanssp.com';
const itemPath = '/AllProducts/6667.html';
const run = promisify(execFile);

function sourceUrl(value) {
  if (!value) return undefined;
  const url = new URL(value, source);
  return url.origin === source || url.origin === 'https://cnfanssp.com' ? url.href : undefined;
}

async function page(path) {
  const { stdout } = await run('curl', ['-fsSL', '--retry', '2', '--max-time', '25', source + path]);
  return load(stdout);
}

async function readCatalog() {
  const [home, item] = await Promise.all([page('/'), page(itemPath)]);
  const categories = home('.category-item').map((_, el) => ({
    name: home(el).find('h3').text().trim(),
    url: sourceUrl(home(el).attr('href')),
  })).get().filter(entry => entry.name && entry.url);
  const products = home('.product-card').map((_, el) => {
    const card = home(el);
    return {
      name: card.find('.product-title').text().trim(),
      url: sourceUrl(card.find('.product-image').attr('href')),
      image: sourceUrl(card.find('.product-image img').attr('data-src')),
      price: card.find('.product-price').text().trim(),
    };
  }).get().filter(entry => entry.name && entry.url && entry.image);
  const buyLink = item('.platform-option[href^="https://oopbuy.com/product/"]').first();
  const featured = {
    name: item('h1.product-title').text().trim(),
    id: item('.product-id').first().text().trim().replace(/^ID:\s*/i, ''),
    url: source + itemPath,
    image: sourceUrl(item('img[data-src][alt="Jersey-60"]').first().attr('data-src')),
    buy: buyLink.attr('href'),
    logo: sourceUrl(buyLink.find('img').attr('data-src')),
  };
  if (!categories.length || !products.length || !featured.image || !featured.logo || featured.id !== '7632511460' || !featured.buy) {
    throw new Error('CNFansSP catalog or sample product is missing required data.');
  }
  return { categories, products, featured };
}

let catalog;
export function getCatalog() {
  return catalog ??= readCatalog();
}
