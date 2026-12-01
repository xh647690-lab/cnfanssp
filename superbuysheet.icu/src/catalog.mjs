import { load } from 'cheerio';
export const origin = 'https://www.cnfanssp.com';
export const register = 'https://login.superbuy.com/?type=register&ref=https%3A%2F%2Fwww.superbuy.com%2Fen%2F';
const page = async path => {
  const response = await fetch(new URL(path, origin), { signal: AbortSignal.timeout(25000) });
  if (!response.ok) throw new Error(`CNFansSP returned ${response.status}`);
  return load(await response.text());
};
const absolute = path => new URL(path, origin).href;
export async function catalog() {
  const [$, detail] = await Promise.all([page('/AllProducts/'), page('/AllProducts/6667.html')]);
  const categories = $('.filter-options .filter-btn').toArray().flatMap(button => {
    const path = $(button).attr('onclick')?.match(/'([^']+)'/)?.[1];
    return path?.startsWith('/') ? [{ title: $(button).text().trim(), href: absolute(path) }] : [];
  });
  const products = $('.product-grid .product-card').toArray().flatMap(card => {
    const link = $(card).find('a.product-image');
    const href = link.attr('href');
    const image = link.find('img').attr('data-src');
    return href && image ? [{
      title: $(card).find('.product-name').text().trim(),
      price: $(card).find('.product-price').text().trim(),
      href: absolute(href),
      image: absolute(image),
    }] : [];
  });
  if (!categories.length || !products.length) throw new Error('CNFansSP catalog markup was empty');
  const seller = detail('a[href*="itemID=7632511460"]').first().attr('href');
  const buy = new URL('https://www.superbuy.com/en/page/buy/');
  if (seller) buy.searchParams.set('url', seller);
  return { categories, products, buy: seller ? buy.href : null };
}
