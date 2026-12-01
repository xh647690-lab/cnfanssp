export const origin = 'https://www.cnfanssp.com';
const response = await fetch(origin, {signal: AbortSignal.timeout(20000)});
if (!response.ok) throw new Error(`CNFansSP returned ${response.status}`);
const html = await response.text();
const absolute = (path) => new URL(path, origin).href;
export const categories = [...html.matchAll(/<a href="([^"]+)" class="category-item[^"]*">[\s\S]*?<h3>([^<]+)<\/h3>/g)]
  .map(([, url, name]) => ({url: absolute(url), name}));
export const products = [...html.matchAll(/<a href="([^"]+)" class="product-image">\s*<img[^>]*data-src="([^"]+)" alt="([^"]+)"[\s\S]*?<div class="product-price">([^<]+)<\/div>/g)]
  .slice(0, 8).map(([, url, image, name, price]) => ({url: absolute(url), image: absolute(image), name, price}));
if (!categories.length || !products.length) throw new Error('CNFansSP catalog could not be parsed');
