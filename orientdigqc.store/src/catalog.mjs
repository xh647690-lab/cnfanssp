import { execFileSync } from 'node:child_process';

import { origin } from './links.mjs';
const html = execFileSync('curl', ['-fsSL', '--max-time', '35', origin + '/AllProducts/'], { encoding: 'utf8' });
const decode = value => value.replace(/&(amp|quot|lt|gt|#39);/g, (_, key) => ({amp:'&',quot:'"',lt:'<',gt:'>','#39':"'"})[key]);
const cards = [...html.matchAll(/<a href="(\/AllProducts\/\d+\.html)" class="product-image">\s*<img[^>]*data-src="(\/uploads\/[^"]+)"[^>]*alt="([^"]+)"[\s\S]*?<div class="product-price">([\d.]+)<\/div>/g)]
  .map(([, path, photo, name, price]) => ({path, photo: origin + photo, name: decode(name.trim()), price: Number(price)}));
export const featured = cards.find(card => card.path === '/AllProducts/6667.html');
if (!featured || cards.length < 9) throw new Error('Could not read the product catalog from CNFansSP');
export const products = [featured, ...cards.filter(card => card !== featured)].slice(0, 12);
