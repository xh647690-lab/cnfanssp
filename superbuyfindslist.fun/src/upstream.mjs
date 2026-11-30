import { load } from 'cheerio';

export const origin = 'https://www.cnfanssp.com';
export const catalog = origin + '/AllProducts/';
export const signup = 'https://login.superbuy.com/en/page/login/?type=register';

async function read(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(20000) });
  if (!response.ok) throw new Error(`CNFansSP returned ${response.status} for ${url}`);
  return load(await response.text());
}

function sourceUrl(path) {
  if (!path) return;
  const url = new URL(path, origin);
  if (url.origin === origin) return url.href;
}

export async function loadCatalog() {
  const featuredUrl = origin + '/AllProducts/6667.html';
  const [list, detail] = await Promise.all([read(catalog), read(featuredUrl)]);
  const categories = list('.filter-options button[onclick]').toArray().flatMap(node => {
    const path = list(node).attr('onclick')?.match(/href='(\/[^']+)'/)?.[1];
    const url = sourceUrl(path);
    return url && url !== catalog ? [{ url, name: list(node).text().trim() }] : [];
  });
  const products = list('.product-grid .product-card').toArray().slice(0, 5).flatMap(node => {
    const card = list(node);
    const name = card.find('.product-name').text().trim();
    const url = sourceUrl(card.find('a.product-image').attr('href'));
    const image = sourceUrl(card.find('.product-image img').attr('data-src'));
    return name && url && image ? [{ url, image, name, price: card.find('.product-price').text().trim() }] : [];
  });
  const featured = {
    url: featuredUrl,
    name: detail('.product-title').first().text().trim(),
    price: detail('.product-info .product-price').first().text().trim(),
    image: sourceUrl(detail('.main-image img').attr('data-src'))
  };
  const buy = detail('a.platform-option').filter((_, node) => detail(node).text().trim() === 'Superbuy Link').attr('href');
  if (!featured.name || !featured.image || !buy || !categories.length || !detail('.product-id').text().includes('7632511460')) {
    throw new Error('CNFansSP catalog layout or sample listing changed');
  }
  return { categories, products: products.filter(item => item.url !== featuredUrl).slice(0, 4), featured: { ...featured, buy } };
}
