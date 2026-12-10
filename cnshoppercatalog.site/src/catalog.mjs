import { execFileSync } from 'node:child_process';
import { load } from 'cheerio';

export const origin = 'https://www.cnfanssp.com';
const sourceHtml = execFileSync('curl', ['--fail', '--silent', '--show-error', '--location', '--max-time', '25', origin], { encoding: 'utf8' });
const $ = load(sourceHtml);
const absolute = value => {
  const url = new URL(value, origin);
  if (url.origin !== origin) throw new Error('Unexpected catalog origin');
  return url.href;
};

export const categories = $('.category-grid .category-item').map((_, node) => ({
  title: $(node).find('h3').text().trim(),
  href: absolute($(node).attr('href'))
})).get();

export const products = $('.featured-products .product-card').slice(0, 12).map((_, node) => {
  const card = $(node);
  return {
    title: card.find('h3').text().trim(),
    image: absolute(card.find('img').attr('data-src')),
    href: absolute(card.find('.product-image').attr('href'))
  };
}).get();

if (categories.length === 0 || products.length === 0) throw new Error('CNFansSP catalog could not be read');
