import { load } from 'cheerio';

export const origin = 'https://www.cnfanssp.com';
const absolute = (path) => new URL(path, origin).href;

async function source(path) {
  const response = await fetch(absolute(path), { signal: AbortSignal.timeout(18000) });
  if (!response.ok) throw new Error(`CNFansSP returned ${response.status} for ${path}`);
  return load(await response.text());
}

function products($, limit) {
  return $('.product-grid .product-card').slice(0, limit).toArray().map(card => {
    const imageLink = $(card).find('.product-image');
    return {
      url: absolute(imageLink.attr('href')),
      image: absolute(imageLink.find('img').attr('data-src')),
      name: $(card).find('.product-name').text().trim(),
      price: $(card).find('.product-price').text().trim()
    };
  });
}

export const catalog = Promise.all(['/AllProducts/', '/shoes/', '/hoodies-sweaters/', '/t-shirts/', '/AllProducts/6667.html'].map(source))
  .then(([all, shoes, hoodies, shirts, detail]) => {
    const links = (selector) => all(selector).toArray().flatMap(el => {
      const path = all(el).attr('onclick')?.match(/href='([^']+)'/)?.[1];
      return path ? [{ name: all(el).find('.btn-text').text().trim(), url: absolute(path) }] : [];
    });
    const sample = products(all, 1)[0];
    const purchase = detail('.platform-option[href^="https://oopbuy.com/"]').first().attr('href');
    const logo = detail('.platform-option[href^="https://oopbuy.com/"] img').first().attr('data-src');
    const id = detail('.product-id').first().text().match(/\d+/)?.[0];
    if (!sample || !purchase || !logo || id !== '7632511460' || !sample.url.endsWith('/6667.html')) {
      throw new Error('Could not verify the Jersey-60 sample against CNFansSP');
    }
    return {
      sample, purchase, logo: absolute(logo), id,
      categories: links('.filter-options button'),
      sorts: links('.sort-options a'),
      cards: [products(all, 4), products(shoes, 4), products(hoodies, 4), products(shirts, 4)].flat()
    };
  });
