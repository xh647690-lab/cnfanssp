export const origin = 'https://www.cnfanssp.com';
const response = await fetch(origin, {signal: AbortSignal.timeout(20000)});
if (!response.ok) throw new Error('CNFansSP returned ' + response.status);
const html = await response.text();
export const products = Array.from(html.matchAll(/<a href="(\/AllProducts\/\d+\.html)" class="product-image">\s*<img[^>]*data-src="(\/uploads\/[^"]+)" alt="([^"]+)"[\s\S]*?class="product-price">([\d.]+)/g), ([, href, image, name, price]) => ({href, image, name, price})).slice(0, 12);
export const feature = products.find(product => product.href === '/AllProducts/6667.html');
if (!feature) throw new Error('CNFansSP featured product missing');
export const categories = Array.from(html.matchAll(/<a href="https:\/\/www\.cnfanssp\.com(\/[^"/]+\/)" class="category-item glass-card">[\s\S]*?<h3>([^<]+)<\/h3>/g), ([, href, name]) => ({href, name}));
