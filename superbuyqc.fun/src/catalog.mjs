import { load } from 'cheerio';
export const origin = 'https://www.cnfanssp.com';
export const catalog = origin + '/AllProducts/';
async function read(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(20000) });
  if (!response.ok) throw new Error(`CNFansSP returned ${response.status}`);
  return load(await response.text());
}
const [$, detail] = await Promise.all([read(catalog), read(catalog + '6667.html')]);
function sourceUrl(value) {
  if (!value) return null;
  const url = new URL(value, origin);
  return url.origin === origin ? url.href : null;
}
export const products = $('.product-grid .product-card').toArray().slice(0, 8).map(card => {
  const el = $(card);
  return {
    name: el.find('.product-name').text().trim(),
    url: sourceUrl(el.find('.product-image').attr('href')),
    image: sourceUrl(el.find('img').attr('data-src')),
    price: el.find('.product-price').text().trim(),
  };
}).filter(item => item.name && item.url && item.image);
export const categories = $('button.filter-btn[onclick]').toArray().flatMap(button => {
  const el = $(button);
  const path = el.attr('onclick')?.match(/href='(\/[^']*)'/)?.[1];
  const url = sourceUrl(path);
  return url && url !== catalog ? [{ name: el.text().trim(), url }] : [];
});
const seller = detail('a[href*="weidian.com/item.html"]').first().attr('href');
if (!products.length || !categories.length || !seller) throw new Error('CNFansSP catalog format changed');
export const buy = new URL('https://www.superbuy.com/en/page/buy/');
buy.search = new URLSearchParams({ nTag: 'Home-search', from: 'search-input', url: new URL(seller, origin).href }).toString();
