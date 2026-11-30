import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

export const origin = 'https://www.cnfanssp.com';
const curl = promisify(execFile);

async function read(path) {
  const { stdout } = await curl('curl', ['-fsSL', '--max-time', '20', origin + path], { maxBuffer: 2_000_000 });
  return stdout;
}

function parseProducts(html, limit) {
  return Array.from(html.matchAll(/<a href="([^"]+)" class="product-image">\s*<img[^>]+data-src="([^"]+)"[^>]*>[\s\S]*?<h3 class="product-name">([^<]+)<\/h3>[\s\S]*?<div class="product-price">([^<]+)<\/div>/g))
    .slice(0, limit)
    .map(([, path, image, title, price]) => ({
      url: new URL(path, origin).href,
      image: new URL(image, origin).href,
      title, price
    }));
}

export async function loadCatalog() {
  const [all, shoes, jackets, detail] = await Promise.all([
    read('/AllProducts/'), read('/shoes/'), read('/jackets/'), read('/AllProducts/6667.html')
  ]);
  const categories = Array.from(all.matchAll(/class="filter-btn[^"]*" onclick="window\.location\.href='([^']+)'">\s*<span class="btn-text">([^<]+)<\/span>/g))
    .map(([, path, name]) => ({ url: new URL(path, origin).href, name }));
  const products = [...parseProducts(all, 2), ...parseProducts(shoes, 2), ...parseProducts(jackets, 2)];
  const purchase = detail.match(/href="(https:\/\/oopbuy\.com\/product\/weidian\/7632511460[^"]*)"/i)?.[1]?.replaceAll('&amp;', '&');
  if (products.length !== 6 || categories.length < 3 || !purchase) {
    throw new Error('CNFansSP catalog or purchase link could not be read.');
  }
  return { categories, products, purchase };
}
