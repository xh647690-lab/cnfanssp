import { execFileSync } from 'node:child_process';

export const origin = 'https://www.cnfanssp.com';
const request = (path) => execFileSync('curl', ['--fail', '--silent', '--show-error', '--location', '--retry', '2', '--max-time', '15', new URL(path, origin).href], { encoding: 'utf8' });

export function loadCatalog() {
  const html = request('/');
  const categories = [...html.matchAll(/<a href="([^"]+)" class="category-item[^"]*">[\s\S]*?<h3>([^<]+)<\/h3>/g)]
    .map(([, path, name]) => ({ url: new URL(path, origin).href, name }));
  const products = [...html.matchAll(/<a href="(\/AllProducts\/\d+\.html)" class="product-image">\s*<img[^>]+data-src="([^"]+)"[^>]+alt="([^"]+)"[\s\S]*?<div class="product-price">([^<]+)<\/div>/g)]
    .slice(0, 8)
    .map(([, path, image, name, price]) => ({ url: new URL(path, origin).href, image: new URL(image, origin).href, name, price: price.trim() }));
  if (!categories.length || !products.length) throw new Error('CNFansSP catalog markup did not match');
  return { categories, products };
}
