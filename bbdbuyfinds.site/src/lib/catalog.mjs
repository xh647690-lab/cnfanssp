import {load} from 'cheerio';
import sourceProducts from './source-products.json';

export const origin = 'https://www.cnfanssp.com';
export const allProducts = origin + '/AllProducts/';
export const register = 'https://www.bbdbuy.com/register';
export const example = {
  title: 'Jersey-60',
  href: origin + '/AllProducts/6667.html',
  image: origin + '/uploads/allimg/20260430/1-26043021142K50.jpg',
  price: '99',
  itemId: '7632511460',
  buy: 'https://www.bbdbuy.com/goods/WEIDIAN/7632511460?from=search'
};
export const categories = [
  ['shoes','/shoes/'], ['hoodies','/hoodies-sweaters/'], ['shirts','/t-shirts/'],
  ['jackets','/jackets/'], ['pants','/pants-shorts/'], ['headwear','/headwear/'],
  ['accessories','/accessories/'], ['jersey','/Jersey/'],
  ['electronics','/electronics/'], ['other','/other-stuff/']
];

function sourceUrl(value) {
  if (!value) return '';
  const url = new URL(value, origin);
  return url.protocol === 'https:' && ['www.cnfanssp.com','cnfanssp.com'].includes(url.hostname) ? url.href : '';
}

async function sourceHtml(path) {
  const response = await fetch(origin + path, {signal: AbortSignal.timeout(6500)});
  if (!response.ok) throw new Error('CNFansSP HTTP ' + response.status);
  return response.text();
}

function productsFromHtml(html) {
  const $ = load(html);
  const results = new Map();
  $('a[href*="/AllProducts/"][href$=".html"]').each((_, link) => {
    const anchor = $(link);
    const href = sourceUrl(anchor.attr('href'));
    if (!href || results.has(href)) return;
    const titleInLink = anchor.find('h2,h3,h4,h5,h6').first().text().trim();
    const card = anchor.parents().filter((_, parent) =>
      $(parent).find('h2,h3,h4,h5,h6').length === 1 && $(parent).find('img').length === 1
    ).first();
    const photo = anchor.find('img').first().length ? anchor.find('img').first() : card.find('img').first();
    const title = titleInLink || card.find('h2,h3,h4,h5,h6').first().text().trim() || photo.attr('alt')?.trim();
    const image = sourceUrl(photo.attr('data-src') || photo.attr('data-original') || photo.attr('src'));
    if (!title || !image || !image.includes('/uploads/')) return;
    const priceText = card.find('[class*="price"]').first().text().trim();
    const price = priceText.match(/\d+(?:\.\d+)?/)?.[0] || '';
    results.set(href, {title, href, image, price});
  });
  return [...results.values()].slice(0, 13);
}

export async function getCatalog() {
  let products = [];
  try {
    products = productsFromHtml(await sourceHtml('/'));
  } catch {
    // The preview remains usable when the source temporarily cannot be reached at build time.
  }
  const additional = products.filter(product => product.href !== example.href);
  return (additional.length ? additional : sourceProducts).slice(0, 8);
}
