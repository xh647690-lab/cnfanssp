import { load } from 'cheerio';
export const origin = 'https://www.cnfanssp.com';
const listingURL = new URL('/AllProducts/', origin);
export const listing = listingURL.href;
export const sample = new URL('/AllProducts/6667.html', origin).href;
export const seller = 'https://weidian.com/item.html?itemID=7632511460';
export const agent = 'https://www.sugargoo.com/';
export const registration = agent + 'register';
export const purchase = agent + 'productDetail?productLink=' + encodeURIComponent(seller);

function sourceURL(path) {
  if (!path) return '';
  const url = new URL(path, origin);
  return url.origin === origin ? url.href : '';
}
async function page(url) {
  const env = process.env;
  // Local build networks may require their configured HTTPS proxy.
  const proxy = env.HTTPS_PROXY;
  if (proxy) {
    const { execFile } = await import('node:child_process');
    const { promisify } = await import('node:util');
    return load((await promisify(execFile)('curl', ['-fsSL', '--retry', '2', '--max-time', '20', url], {maxBuffer: 2_000_000})).stdout);
  }
  const response = await fetch(url, {signal: AbortSignal.timeout(15000)});
  if (!response.ok) throw new Error(`CNFansSP responded with ${response.status}`);
  return load(await response.text());
}

const $ = await page(listing);
export const categories = $('.filter-btn[onclick]').map((_, element) => {
  const path = $(element).attr('onclick')?.match(/href='([^']+)'/)?.[1];
  return {label: $(element).text().trim(), href: sourceURL(path)};
}).get().filter(item => item.href && item.href !== listing);

export const products = $('.product-card').map((_, element) => {
  const card = $(element);
  return {
    name: card.find('.product-name').text().trim(),
    image: sourceURL(card.find('.product-image img').attr('data-src')),
    href: sourceURL(card.find('.product-image').attr('href')),
    price: card.find('.product-price').text().trim()
  };
}).get().filter(product => product.name && product.image && product.href).slice(0, 12);

if (!categories.length || !products.length) throw new Error('CNFansSP catalog selectors returned no items');
