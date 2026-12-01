import { execFileSync } from 'node:child_process';
import { load } from 'cheerio';

export const origin = 'https://www.cnfanssp.com';
export const sample = origin + '/AllProducts/6667.html';
export const register = 'https://www.lovegobuy.com/join?invite_code=161CPG';
export const buy = 'https://www.lovegobuy.com/product?id=7632511460&invite_code=161CPG&shop_type=weidian';

function sourceUrl(path) {
  if (!path) return null;
  const url = new URL(path, origin);
  return url.origin === origin ? url.href : null;
}

export function readCatalog() {
  const html = execFileSync('curl', ['--fail', '--silent', '--show-error', '--location', '--max-time', '25', origin + '/'], { encoding: 'utf8' });
  const $ = load(html);
  const categories = $('.category-grid .category-item').map((_, row) => ({
    name: $(row).find('h3').text().trim(),
    url: sourceUrl($(row).attr('href')),
  })).get().filter(({ name, url }) => name && url);
  const products = $('.product-card').map((_, row) => ({
    name: $(row).find('h3').text().trim(),
    url: sourceUrl($(row).find('.product-title').attr('href')),
    image: sourceUrl($(row).find('img').attr('data-src')),
    price: $(row).find('.product-price').text().trim(),
  })).get().filter(({ name, url, image }) => name && url && image).slice(0, 8);
  if (!categories.length || !products.length) throw new Error('CNFansSP catalog markup could not be read');
  return { categories, products };
}
