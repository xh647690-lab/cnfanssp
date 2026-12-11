import { load } from 'cheerio';

export const source = 'https://www.cnfanssp.com';
export const catalogUrl = source + '/AllProducts/';
export const searchUrl = source + '/search.html';
const home = await read('/');
const detail = await read('/AllProducts/6667.html');

function sourceUrl(value) {
  if (!value) return null;
  const url = new URL(value, source);
  return url.origin === source ? url.href : null;
}

async function read(path) {
  const response = await fetch(new URL(path, source), { signal: AbortSignal.timeout(16000) });
  if (!response.ok || new URL(response.url).origin !== source) {
    throw new Error(`CNFansSP returned ${response.status} for ${path}`);
  }
  return load(await response.text());
}

function cards(page) {
  return page('.product-card').toArray().map(card => {
    const item = page(card);
    const name = item.find('.product-title').first().text().trim() || item.find('h3').first().text().trim();
    const url = sourceUrl(item.find('a[href*=".html"]').first().attr('href'));
    const img = item.find('img').first();
    const image = sourceUrl(img.attr('data-src') || img.attr('src'));
    const price = item.find('.product-price').first().text().trim();
    return { name, url, image, price };
  }).filter(({ name, url, image }) => name && url && image);
}

export const categories = home('#categories a.category-item').toArray().map(link => ({
  name: home(link).find('h3').text().trim(),
  url: sourceUrl(home(link).attr('href'))
})).filter(({ name, url }) => name && url);
const latest = cards(home);
const original = detail('a[href*="weidian.com/item.html"]').first().attr('href');
const sellerUrl = original && new URL(original);
const sellerId = sellerUrl?.searchParams.get('itemID');
const primary = latest.find(item => item.url.endsWith('/6667.html'));
if (!primary || sellerUrl?.hostname !== 'weidian.com' || !/^\d+$/.test(sellerId ?? '') || categories.length === 0) {
  throw new Error('CNFansSP catalog or example seller link is unavailable');
}
export const featured = { ...primary, sellerId, buy: `https://vigorbuy.com/product/2/${sellerId}` };

const categoryResults = await Promise.allSettled(categories.slice(0, 7).map(async category => cards(await read(category.url))));
const varied = categoryResults.flatMap(result => result.status === 'fulfilled' ? result.value.slice(0, 2) : []);
export const products = [...new Map([featured, ...varied, ...latest].map(item => [item.url, item])).values()].slice(0, 12);
