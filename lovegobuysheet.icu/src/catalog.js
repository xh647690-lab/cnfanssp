
export const origin = 'https://www.cnfanssp.com';
async function getPage(path) {
  const response = await fetch(origin + path, {signal: AbortSignal.timeout(25000)});
  if (!response.ok) throw new Error(`CNFansSP returned ${response.status} for ${path}`);
  return response.text();
}
export const [catalog, sample] = await Promise.all([getPage('/AllProducts/'), getPage('/AllProducts/6667.html')]);
export const products = [...catalog.matchAll(/href="(\/AllProducts\/\d+\.html)" class="product-image">\s*<img[^>]+data-src="([^"]+)"[\s\S]*?<h3 class="product-name">([^<]+)/g)]
  .slice(0, 8).map(([,path,image,name]) => ({path,image,name:name.trim()}));
export const categories = [...catalog.matchAll(/onclick="window.location.href='(\/[a-zA-Z-]+\/)'"[^>]*>\s*<span class="btn-text">([^<]+)/g)].slice(1);
export const featuredImage = sample.match(/src="(\/uploads\/[^"]+)"/)?.[1];
export const purchase = sample.match(/href="(https:\/\/www\.lovegobuy\.com\/product[^"]+)"/)?.[1];
if (!products.length || !categories.length || !featuredImage || !purchase) throw new Error('CNFansSP catalog markup changed');
