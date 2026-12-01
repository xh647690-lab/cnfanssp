import { load } from 'cheerio';

export const origin = 'https://www.cnfanssp.com';
export const catalog = origin + '/AllProducts/';
export const search = origin + '/search.html';
export const signup = 'https://login.superbuy.com/';
export const sample = origin + '/AllProducts/6667.html';

function sourceURL(value) {
  if (!value) return;
  try {
    const url = new URL(value, origin);
    if (url.origin === origin) return url.href;
  } catch {}
}

async function read(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(18000) });
  if (!response.ok) throw new Error(`CNFansSP returned ${response.status} for ${url}`);
  return load(await response.text());
}

function products($) {
  return $('.product-card').toArray().flatMap(card => {
    const node = $(card);
    const name = node.find('h3').first().text().trim();
    const image = sourceURL(node.find('img').first().attr('data-src'));
    const url = sourceURL(node.find('a[href*=".html"]').first().attr('href'));
    const price = node.find('.product-price').first().text().trim();
    return name && image && url ? [{ name, image, url, price }] : [];
  });
}

export async function loadCatalog() {
  const [home, all, detail] = await Promise.all([read(origin), read(catalog), read(sample)]);
  const categories = home('.category-grid a.category-item').toArray().flatMap(item => {
    const url = sourceURL(home(item).attr('href'));
    const name = home(item).find('h3').text().trim();
    return url && name ? [{ url, name }] : [];
  });
  const latest = products(all);
  const purchase = detail('a[href*="superbuy.com/en/page/buy"]').first().attr('href');
  if (!latest.length || !categories.length || !purchase || !purchase.includes('7632511460')) {
    throw new Error('CNFansSP catalog or Superbuy purchase link could not be verified');
  }
  const featured = await Promise.allSettled(categories.map(async category => products(await read(category.url))[0]));
  const mixed = [...new Map([...featured.map(result => result.value).filter(Boolean), ...latest].map(product => [product.url, product])).values()];
  const sorts = all('.sort-options a').toArray().flatMap(item => {
    const url = sourceURL(all(item).attr('onclick')?.match(/href='([^']+)'/)?.[1]);
    const name = all(item).text().trim();
    return url && name ? [{ url, name }] : [];
  });
  return { categories, latest, mixed, purchase, sorts };
}
