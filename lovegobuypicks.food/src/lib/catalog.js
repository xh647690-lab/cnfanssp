import { load } from 'cheerio';

export const origin = 'https://www.cnfanssp.com';
const response = await fetch(origin, { signal: AbortSignal.timeout(25000) }).catch(async () => {
  // Node may require the execution environment's HTTP proxy.
  const { execFileSync } = await import('node:child_process');
  const html = execFileSync('curl', ['-fsSL', '--max-time', '25', origin], { encoding: 'utf8' });
  return new Response(html);
});
if (!response.ok) throw new Error(`CNFansSP returned ${response.status}`);
const $ = load(await response.text());
const sourceUrl = (path) => {
  if (!path) return;
  const url = new URL(path, origin);
  if (url.origin === origin) return url.href;
};
export const categories = $('a.category-item').toArray().map((node) => ({
  title: $(node).find('h3').text().trim(),
  url: sourceUrl($(node).attr('href')),
})).filter(({ url, title }) => url && title);
export const products = $('.product-card').toArray().map((node) => ({
  title: $(node).find('h3').text().trim(),
  url: sourceUrl($(node).find('a.product-title').attr('href')),
  image: sourceUrl($(node).find('img').attr('data-src')),
  price: $(node).find('.product-price').text().trim(),
})).filter(({ url, image, title }) => url && image && title).slice(0, 8);
if (!products.length || !categories.length) throw new Error('CNFansSP catalog could not be read');
