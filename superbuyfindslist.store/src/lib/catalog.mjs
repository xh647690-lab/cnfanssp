import { load } from 'cheerio';

export const origin = 'https://www.cnfanssp.com';
export const register = 'https://login.superbuy.com/en/page/login/?type=register';

async function readPage(path) {
  const response = await fetch(new URL(path, origin), { signal: AbortSignal.timeout(20000) });
  if (!response.ok) throw new Error(`CNFansSP returned HTTP ${response.status} for ${path}`);
  return load(await response.text());
}

function sourceLink(value) {
  if (!value) return undefined;
  const url = new URL(value, origin);
  return url.origin === origin ? url.href : undefined;
}

export async function loadCatalog() {
  const [$, detail] = await Promise.all([readPage('/'), readPage('/AllProducts/6667.html')]);
  const categories = $('.category-item').toArray().flatMap(element => {
    const link = sourceLink($(element).attr('href'));
    return link ? [{ link, label: $(element).find('h3').text().trim() }] : [];
  });
  const products = $('.product-card .product-image').toArray().flatMap(element => {
    const item = $(element).find('img');
    const link = sourceLink($(element).attr('href'));
    const image = sourceLink(item.attr('data-src'));
    const name = item.attr('alt');
    return link && image && name ? [{ link, image, name }] : [];
  });
  const purchase = detail('a[href^="https://www.superbuy.com/en/page/buy/"]').first().attr('href');
  const featured = products.find(product => product.link.endsWith('/6667.html'));
  if (!categories.length || products.length < 5 || !featured || !purchase) {
    throw new Error('CNFansSP catalog or Superbuy purchase link was missing');
  }
  return { categories, products: products.filter(item => item !== featured).slice(0, 4), featured, purchase };
}
