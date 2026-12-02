const main = 'https://www.cnfanssp.com';
async function load(path) {
  const response = await fetch(main + path, { signal: AbortSignal.timeout(20000) });
  if (!response.ok) throw new Error('CNFansSP returned ' + response.status);
  return response.text();
}
const catalog = await load('/AllProducts/');
const categories = [...catalog.matchAll(/window\.location\.href='(\/[^']+\/)'">\s*<span class="btn-text">([^<]+)/g)].slice(1, 12);
const products = [...catalog.matchAll(/class="product-card glass-card"[\s\S]*?<a href="(\/AllProducts\/\d+\.html)" class="product-image">\s*<img[^>]+data-src="(\/uploads\/[^"]+)"[\s\S]*?<h3 class="product-name">([^<]+)<\/h3>[\s\S]*?<div class="product-price">([\d.]+)</g)].slice(0, 8);
if (products.length !== 8 || !categories.length) throw new Error('CNFansSP catalog markup changed');
export { main, load, categories, products };
