import { readFile } from 'node:fs/promises';

export const origin = 'https://www.cnfanssp.com';
export async function catalog() {
  const fixture = process.env.CNFANSSP_BUILD_INPUT;
  const html = fixture ? await readFile(fixture, 'utf8') : await fetch(origin + '/AllProducts/', { signal: AbortSignal.timeout(25000) }).then(response => {
    if (!response.ok) throw new Error('CNFansSP catalog returned ' + response.status);
    return response.text();
  });
  const products = [...html.matchAll(/<a href="(\/AllProducts\/\d+\.html)" class="product-image">\s*<img[^>]+data-src="(\/uploads\/[^"]+)" alt="([^"]+)"[\s\S]*?class="product-price">([\d.]+)</g)].map(([, url, image, name, price]) => ({url, image, name, price}));
  const categories = [...html.matchAll(/class="filter-btn[^"]*" onclick="window\.location\.href='(\/[^']+)'">\s*<span class="btn-text">([^<]+)/g)].map(([,url,name]) => ({url,name}));
  if (!products.length || !categories.length) throw new Error('CNFansSP catalog structure changed');
  return {products: products.slice(0,12), categories};
}
