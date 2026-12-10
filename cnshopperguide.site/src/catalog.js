import { load } from 'cheerio';

export const origin = 'https://www.cnfanssp.com';
export const catalogUrl = origin + '/AllProducts/';
const samplePath = '/AllProducts/6667.html';

async function page(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(15000) });
  if (!response.ok) throw new Error('CNFansSP returned ' + response.status);
  return load(await response.text());
}

export async function getCatalog() {
  const [$, detail] = await Promise.all([page(catalogUrl), page(origin + samplePath)]);
  const categories = $('.filter-options button').toArray().flatMap(button => {
    const path = $(button).attr('onclick')?.match(/href='(\/[a-zA-Z-]+\/)'/)?.[1];
    return path && path !== '/AllProducts/' ? [{ path, name: $(button).text().trim() }] : [];
  });
  const items = $('.product-grid .product-card').toArray().flatMap(card => {
    const link = $(card).find('a.product-image');
    const path = link.attr('href');
    const image = link.find('img').attr('data-src');
    const name = $(card).find('.product-name').text().trim();
    const price = $(card).find('.product-price').text().trim();
    return /^\/AllProducts\/\d+\.html$/.test(path) && image?.startsWith('/uploads/') && name
      ? [{ path, image: origin + image, name, price }]
      : [];
  });
  const featured = items.find(item => item.path === samplePath);
  const seller = detail('a[href*="weidian.com/item.html"]').toArray()
    .map(anchor => detail(anchor).attr('href'))
    .find(url => /^https:\/\/weidian\.com\/item\.html\?itemID=7632511460(?:&|$)/.test(url));
  if (!featured || !seller || !categories.length || items.length < 9) {
    throw new Error('CNFansSP catalog structure or featured item changed');
  }
  return { categories, featured, seller, items: items.filter(item => item !== featured).slice(0, 8) };
}
