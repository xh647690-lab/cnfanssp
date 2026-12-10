import { load } from 'cheerio';

export const source = 'https://www.cnfanssp.com';
export const register = 'https://cnshopper.com/register';
export const buy = 'https://cnshopper.com/goods/detail?keyword=7632511460&platform=weidian';

function sourceURL(value) {
  if (!value) return null;
  const url = new URL(value, source);
  return url.origin === source ? url.href : null;
}

export async function getCatalog() {
  const response = await fetch(source, {signal: AbortSignal.timeout(20000)});
  if (!response.ok) throw new Error('CNFansSP catalog returned ' + response.status);
  const $ = load(await response.text());
  const categories = $('.category-item').toArray().flatMap(node => {
    const link = sourceURL($(node).attr('href'));
    return link ? [{link, name: $(node).find('h3').text().trim()}] : [];
  }).slice(0, 8);
  const products = $('.product-card').toArray().flatMap(node => {
    const card = $(node);
    const image = sourceURL(card.find('img').attr('data-src'));
    const link = sourceURL(card.find('.product-title').attr('href'));
    const name = card.find('h3').text().trim();
    return image && link && name ? [{image, link, name}] : [];
  }).slice(0, 12);
  if (!categories.length || products.length < 4) throw new Error('CNFansSP catalog markup has changed');
  return {categories, products};
}
