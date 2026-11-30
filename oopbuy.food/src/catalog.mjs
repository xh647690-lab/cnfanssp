import {load} from 'cheerio';
export const main = 'https://www.cnfanssp.com';
async function loadCatalog(){
const response = await fetch(main, {signal: AbortSignal.timeout(20000)});
if (!response.ok) throw new Error('CNFansSP returned ' + response.status);
const $ = load(await response.text());
function source(path) {
  if (!path) return null;
  const url = new URL(path, main);
  return url.origin === main ? url.href : null;
}
const categories = $('.category-item').toArray().map(node => ({
  name: $(node).find('h3').text().trim(),
  url: source($(node).attr('href'))
})).filter(item => item.url && item.name);
const products = $('.product-card').slice(0, 8).toArray().map(node => ({
  name: $(node).find('h3').text().trim(),
  image: source($(node).find('img').attr('data-src')),
  url: source($(node).find('.product-title').attr('href'))
})).filter(item => item.url && item.image && item.name);
if (!products.length || !categories.length) throw new Error('CNFansSP catalog markup changed');
return {products,categories};
}
let data;
export function catalog(){return data ??= loadCatalog();}
