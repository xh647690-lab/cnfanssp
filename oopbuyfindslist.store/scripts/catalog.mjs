import { readFile, writeFile } from 'node:fs/promises';

const origin = 'https://www.cnfanssp.com';
async function getSource() {
  if (process.env.CNFANSSP_HTML) return readFile(process.env.CNFANSSP_HTML, 'utf8');
  const response = await fetch(origin, { signal: AbortSignal.timeout(15000) });
  if (!response.ok) throw new Error(`CNFansSP returned ${response.status}`);
  return response.text();
}
const html = await getSource();
const absolute = (path) => {
  const url = new URL(path, origin);
  if (url.origin !== origin) throw new Error('Unexpected catalog origin');
  return url.href;
};
const categories = Array.from(html.matchAll(/href="([^"]+)" class="category-item[^"]*">[\s\S]*?<h3>([^<]+)<\/h3>/g), ([, url, name]) => ({ url: absolute(url), name }));
const products = Array.from(html.matchAll(/href="(\/AllProducts\/\d+\.html)" class="product-image">\s*<img[^>]*data-src="([^"]+)"[^>]*alt="([^"]+)"[\s\S]*?<div class="product-price">([^<]+)<\/div>/g), ([, url, photo, name, price]) => ({ url: absolute(url), photo: absolute(photo), name, price: price.trim() })).slice(0, 8);
if (!categories.length || !products.length) throw new Error('CNFansSP catalog markup changed');
await writeFile(new URL('../src/catalog.json', import.meta.url), JSON.stringify({ categories, products }));
