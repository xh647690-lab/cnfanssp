const main = 'https://www.cnfanssp.com';
async function readCatalog(url: string) {
  const response = await fetch(url, {signal: AbortSignal.timeout(20000)});
  if (!response.ok) throw new Error(`CNFansSP returned ${response.status} for ${url}`);
  return response.text();
}
const [html, detail] = await Promise.all([readCatalog(main), readCatalog(main + '/AllProducts/6667.html')]);
const products = [...html.matchAll(/<a href="([^"]+)" class="product-image">\s*<img[^>]+data-src="([^"]+)" alt="([^"]+)"[\s\S]*?class="product-price">([^<]+)/g)].slice(0, 12).map(([, path, image, name, price]) => ({path, image:new URL(image,main).href, name, price:price.trim()}));
const categories = [...html.matchAll(/<a href="([^"]+)" class="category-item glass-card">[\s\S]*?<h3>([^<]+)<\/h3>/g)].map(([,url,label])=>({url,label}));
const featured = products.find(product => product.path === '/AllProducts/6667.html');
const buy = detail.match(/href="(https:\/\/orientdig\.com\/product\/\?[^"]+)"/)?.[1];
if (!featured || !buy || !categories.length) throw Error('CNFansSP catalog markup unavailable');
const currency = (price: string) => new Intl.NumberFormat('en',{style:'currency',currency:'CNY',maximumFractionDigits:0}).format(Number(price));
export {main, products, categories, featured, buy, currency};
