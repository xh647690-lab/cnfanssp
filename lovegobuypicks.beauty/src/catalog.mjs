import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

export const origin = 'https://www.cnfanssp.com';
const curl = promisify(execFile);

async function read(path) {
  try {
    const url = new URL(path, origin);
    const { stdout } = await curl('curl', ['-fsSL', '--max-time', '20', url.href]);
    return stdout;
  } catch (error) {
    console.warn('CNFansSP fetch failed', path, error.code);
    return '';
  }
}

const decode = (value) => value.trim().replaceAll('&amp;', '&').replaceAll('&quot;', '"').replaceAll('&#39;', "'").replaceAll('&nbsp;', ' ');
const absolute = (value) => new URL(value, origin).href;

function products(html) {
  return [...html.matchAll(/<a href="(\/AllProducts\/\d+\.html)" class="product-image">\s*<img[^>]*data-src="(\/uploads\/[^"]+)"[^>]*alt="([^"]*)"/g)]
    .map(([, path, image, title]) => ({ url: absolute(path), image: absolute(image), title: decode(title) }));
}

const catalog = Promise.all([read('/'), read('/AllProducts/'), read('/AllProducts/6667.html')])
  .then(([home, listing, item]) => ({
    categories: [...home.matchAll(/<a href="(https:\/\/www\.cnfanssp\.com\/[^"]+)" class="category-item glass-card">[\s\S]*?<h3>([^<]+)<\/h3>/g)]
      .map(([, url, title]) => ({ url, title: decode(title) })),
    products: [...new Map(products(listing).map((product) => [product.url, product])).values()].slice(0, 8),
    featured: products(item).find((product) => product.url.endsWith('/6667.html')),
    itemId: item.match(/class="product-id">ID:(\d+)/)?.[1],
    buy: decode(item.match(/href="(https:\/\/www\.lovegobuy\.com\/product\?[^"]+)"/)?.[1] || '')
  }));

export const getCatalog = () => catalog;
