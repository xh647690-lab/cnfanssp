import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

export const source = 'https://www.cnfanssp.com';
const html = process.env.CNFANSSP_CATALOG_HTML
  ? readFileSync(process.env.CNFANSSP_CATALOG_HTML, 'utf8')
  : execFileSync('curl', ['--fail', '--silent', '--show-error', '--location', '--retry', '2', '--max-time', '25', source + '/AllProducts/'], { encoding: 'utf8' });

export const products = Array.from(html.matchAll(
  /href="(\/AllProducts\/\d+\.html)" class="product-image">\s*<img[^>]+data-src="(\/uploads\/[^"]+)"[^>]*>\s*<\/a>\s*<div class="product-info">\s*<h3 class="product-name">([^<]+)<\/h3>\s*<div class="product-meta">\s*<div class="product-price">([^<]+)<\/div>/g
), ([, path, image, name, price]) => ({ path, image, name, price })).slice(0, 8);
export const categories = Array.from(html.matchAll(
  /onclick="window.location.href='(\/[a-z-]+\/)'"\s*>\s*<span class="btn-text">([^<]+)<\/span>/g
), ([, path, name]) => ({ path, name }));

if (!products.length || !categories.length) throw new Error('CNFansSP catalog markup did not match the expected format.');
