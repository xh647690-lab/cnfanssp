import { load } from 'cheerio';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const request = promisify(execFile);
export const origin = 'https://www.cnfanssp.com';
export const catalogUrl = origin + '/AllProducts/';
export const detail = origin + '/AllProducts/6667.html';
const absolute = path => path ? new URL(path, origin).href : '';

async function page(url) {
  const { stdout } = await request('curl', ['-fsSL', '--retry', '2', '--max-time', '20', url]);
  return load(stdout);
}

export const catalog = Promise.all([page(catalogUrl), page(detail)]).then(([$, item]) => {
  const categories = $('.filter-btn').toArray().map(button => ({
    label: $(button).text().trim(),
    url: absolute($(button).attr('onclick')?.match(/'(\/[^']+)'/)?.[1]),
  })).filter(category => category.url && category.url !== catalogUrl);
  const products = $('.product-card').slice(0, 8).toArray().map(card => ({
    name: $(card).find('.product-name').text().trim(),
    image: absolute($(card).find('img').attr('data-src')),
    url: absolute($(card).find('a.product-image').attr('href')),
    price: $(card).find('.product-price').text().trim(),
  })).filter(product => product.name && product.image && product.url);
  const partner = item('a.platform-option[href^="https://www.lovegobuy.com/product"]').first();
  const buy = new URL(partner.attr('href'));
  const signup = new URL('/', buy.origin);
  signup.searchParams.set('invite_code', buy.searchParams.get('invite_code'));
  const featured = {
    name: item('.product-title').text().trim(),
    image: absolute(item('.main-image img').attr('data-src')),
    id: item('.product-id').text().trim().replace(/^ID:\s*/, ''),
    buy: buy.href,
  };
  if (!categories.length || !products.length || featured.id !== '7632511460' || !featured.image) {
    throw new Error('CNFansSP catalog markup changed or the source response is incomplete.');
  }
  return { categories, products, featured, signup: signup.href, logo: absolute(partner.find('img').attr('data-src')) };
});
