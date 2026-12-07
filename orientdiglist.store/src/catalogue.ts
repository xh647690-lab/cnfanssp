import { execFileSync } from 'node:child_process';
const source = 'https://www.cnfanssp.com';
const catalogue = source + '/AllProducts/';
const read = (url: string) => execFileSync('curl', ['-fsSL', '--max-time', '25', url], {encoding:'utf8', maxBuffer: 4_000_000});
const [list, detail] = [read(catalogue), read(catalogue + '6667.html')];
const sampleId = detail.match(/class="product-id">ID:(\d+)/)?.[1];
const buyLink = detail.match(/href="(https:\/\/orientdig\.com\/product\/\?[^"]+)"/)?.[1];
const cards = [...list.matchAll(/<a href="([^"]+)" class="product-image">\s*<img[^>]+data-src="([^"]+)"[^>]*>\s*<\/a>[\s\S]*?<h3 class="product-name">([^<]+)<\/h3>\s*<div class="product-meta">\s*<div class="product-price">([^<]+)/g)].map(([,path,image,title,price]) => ({path, image:new URL(image,source).href,title,price}));
const featured = cards.find(card => card.path === '/AllProducts/6667.html');
if (!featured || sampleId !== '7632511460' || !buyLink) throw new Error('CNFansSP sample listing missing');
const products = [featured, ...cards.filter(card => card !== featured).slice(0, 11)];
const categories = [['/shoes/','Shoes','shoes'],['/hoodies-sweaters/','Sweatshirts','sweats'],['/t-shirts/','T-Shirts','shirts'],['/jackets/','Jackets','jackets'],['/pants-shorts/','Pants & shorts','pants'],['/accessories/','Accessories','accessories'],['/electronics/','Electronics','electronics'],['/jersey/','Jerseys','jerseys']];

export {source,catalogue,sampleId,buyLink,featured,products,categories};
