import { execFileSync } from 'node:child_process';
export const origin = 'https://www.cnfanssp.com';
const homepage = execFileSync('curl', ['--fail', '--silent', '--show-error', '--location', '--max-time', '30', origin], {encoding:'utf8'});
const matches = [...homepage.matchAll(/<a href="(\/AllProducts\/\d+\.html)" class="product-image">\s*<img[^>]+data-src="(\/uploads\/[^"]+)" alt="([^"]+)"[\s\S]*?<div class="product-price">([\d.]+)<\/div>/g)];
export const products = matches.slice(0, 8).map(([,path,image,name,price]) => ({path,image,name,price}));
export const featured = matches.map(([,path,image,name,price]) => ({path,image,name,price})).find(item => item.path === '/AllProducts/6667.html');
export const categories = [...homepage.matchAll(/<a href="https:\/\/www\.cnfanssp\.com(\/[^"]+\/)" class="category-item glass-card">([\s\S]*?)<\/a>/g)].map(([,path,body]) => ({path,label:body.replace(/<[^>]+>/g,'').trim()}));
if (!products.length || !categories.length) throw new Error('The CNFansSP catalog markup did not match.');
