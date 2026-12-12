import { load } from 'cheerio';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const curl = promisify(execFile);
export const source = 'https://www.cnfanssp.com';
export const register = 'https://vigorbuy.com/signUp';
export const featuredId = '7632511460';
export const featuredPath = '/AllProducts/6667.html';

function sourceUrl(value) {
  if (!value) return null;
  const url = new URL(value, source);
  return url.origin === source ? url.href : null;
}

async function sourcePage(path) {
  // curl uses the build environment's configured HTTPS proxy, if present.
  const { stdout } = await curl('curl', ['-fsSL', '--max-time', '24', '--retry', '1', sourceUrl(path)], { maxBuffer: 6 * 1024 * 1024 });
  return load(stdout);
}

function productsFrom($) {
  return $('.product-card').toArray().flatMap((node) => {
    const card = $(node);
    const link = sourceUrl(card.find('a[href*="/AllProducts/"]').first().attr('href'));
    const image = sourceUrl(card.find('img[data-src]').first().attr('data-src'));
    const name = card.find('h3').first().text().trim();
    const price = card.find('.product-price').first().text().trim();
    return link && image && name ? [{ link, image, name, price }] : [];
  });
}

export const catalog = (async () => {
  const [home, detail] = await Promise.all([sourcePage('/'), sourcePage(featuredPath)]);
  const latest = productsFrom(home);
  const categories = home('#categories a.category-item').toArray().flatMap((node) => {
    const href = sourceUrl(home(node).attr('href'));
    const name = home(node).find('h3').text().trim();
    return href && name ? [{ href, name }] : [];
  });
  if (!latest.length || !categories.length) throw new Error('CNFansSP returned no latest products or categories.');

  const featured = latest.find(({ link }) => new URL(link).pathname === featuredPath);
  const seller = detail('a.weidian-btn').attr('href');
  const productId = detail('.product-id').text().match(/\d+/)?.[0];
  if (!featured || productId !== featuredId || !seller) {
    throw new Error('The CNFansSP reference listing could not be verified.');
  }

  const categoryItems = await Promise.allSettled(categories.slice(0, 5).map(async ({ href }) => {
    const page = await sourcePage(href);
    return productsFrom(page).slice(0, 4);
  }));
  const additional = categoryItems.flatMap((result) => result.status === 'fulfilled' ? result.value : []);
  const products = [...new Map([...latest.slice(0, 12), ...additional].map((item) => [item.link, item])).values()];
  return {
    latest: latest.slice(0, 8),
    categories,
    products,
    featured: { ...featured, seller, buy: 'https://vigorbuy.com/product/2/' + productId }
  };
})();
