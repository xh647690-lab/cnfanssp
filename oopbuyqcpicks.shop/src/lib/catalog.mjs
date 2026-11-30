import { load } from 'cheerio';

export const source = 'https://www.cnfanssp.com';
export const catalog = source + '/AllProducts/';

async function readPage(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(20000) });
  if (!response.ok) throw new Error(`CNFansSP returned ${response.status} for ${url}`);
  return load(await response.text());
}

function sourceUrl(path) {
  if (!path) return;
  const url = new URL(path, source);
  if (url.origin === source) return url.href;
}

export const listing = Promise.all([
  readPage(catalog),
  readPage(catalog + '6667.html'),
]).then(([$, detail]) => {
  const categories = $('.filter-options .filter-btn').toArray().flatMap(button => {
    const href = sourceUrl($(button).attr('onclick')?.match(/'([^']+)'/)?.[1]);
    const title = $(button).find('.btn-text').text().trim();
    return href && href !== catalog && title ? [{ title, href }] : [];
  });
  const products = $('.product-card').slice(0, 6).toArray().flatMap(card => {
    const item = $(card);
    const href = sourceUrl(item.find('.product-image').attr('href'));
    const image = sourceUrl(item.find('.product-image img').attr('data-src'));
    const title = item.find('.product-name').text().trim();
    const price = item.find('.product-price').text().trim();
    return href && title && image ? [{ href, image, title, price }] : [];
  });
  const sorts = $('.sort-options .sort-btn').toArray().flatMap(button => {
    const href = sourceUrl($(button).attr('onclick')?.match(/'([^']+)'/)?.[1]);
    return href ? [{ href, title: $(button).find('.btn-text').text().trim() }] : [];
  });
  const purchase = detail('.platform-option[href^="https://oopbuy.com/product/"]').first();
  const featured = products.find(item => item.href === catalog + '6667.html');
  const search = sourceUrl($('#searchForm').attr('action'));
  const channel = $('#searchForm [name="channelid"]').val();
  if (!featured || !purchase.attr('href') || !search || !channel || !categories.length) {
    throw new Error('CNFansSP did not supply the preview catalog fields');
  }
  return { products, categories, sorts, featured, search, channel,
    register: 'https://oopbuy.com/register',
    buy: purchase.attr('href'),
    icon: sourceUrl(purchase.find('img').attr('data-src')),
    itemId: new URL(purchase.attr('href')).pathname.split('/').at(-1),
  };
});
