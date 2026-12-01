import {load} from 'cheerio';
export const base = 'https://www.cnfanssp.com';
export const catalog = base + '/AllProducts/';
const detail = catalog + '6667.html';
const [listing, sample] = await Promise.all([catalog, detail].map(async url => {
  const response = await fetch(url, {signal: AbortSignal.timeout(20000)});
  if (!response.ok) throw new Error('CNFansSP HTTP ' + response.status);
  return load(await response.text());
}));
const absolute = path => {
  if (!path) return '';
  const url = new URL(path, base);
  return url.origin === base ? url.href : '';
};
const categories = listing('.filter-btn[onclick]').map((_, node) => ({
  label: listing(node).text().trim(),
  href: absolute(listing(node).attr('onclick').match(/href='([^']+)'/)?.[1])
})).get().filter(category => category.href && category.label !== 'ALL');
const products = listing('.product-card').slice(0, 12).map((_, node) => {
  const card = listing(node);
  return {title: card.find('.product-name').text().trim(), href: absolute(card.find('a.product-image').attr('href')), image: absolute(card.find('img').attr('data-src')), price: card.find('.product-price').text().trim()};
}).get().filter(product => product.href && product.image && product.title);
const featured = {title: sample('h1').first().text().trim(), href: detail, image: absolute(sample('img').filter((_, el) => sample(el).attr('alt') === 'Jersey-60').first().attr('src')) || base + '/uploads/allimg/20260430/1-26043021142K50.jpg'};
if (!products.length || !categories.length || !featured.title) throw new Error('CNFansSP catalog markup changed');

export {categories, products, featured};
