import { load } from 'cheerio';

export const origin = 'https://www.cnfanssp.com';
export const catalogUrl = origin + '/AllProducts/';
export const registration = 'https://www.sugargoo.com/register';

async function readSource(path) {
  const response = await fetch(origin + path, { signal: AbortSignal.timeout(15000) });
  if (!response.ok) throw new Error('CNFansSP returned HTTP ' + response.status + ' for ' + path);
  return load(await response.text());
}

function sourceUrl(value) {
  if (!value) return null;
  const url = new URL(value, origin);
  return url.origin === origin ? url.href : null;
}

async function getCatalog() {
  const [$, detail] = await Promise.all([readSource('/'), readSource('/AllProducts/6667.html')]);
  const categories = $('.category-grid a.category-item').toArray().map(element => ({
    title: $(element).find('h3').text().trim(),
    url: sourceUrl($(element).attr('href'))
  })).filter(category => category.title && category.url);
  const products = $('.products-carousel .product-card').toArray().map(element => {
    const card = $(element);
    return {
      title: card.find('.product-title h3').text().trim(),
      url: sourceUrl(card.find('a.product-title').attr('href')),
      image: sourceUrl(card.find('img').attr('data-src')),
      price: card.find('.product-price').text().trim()
    };
  }).filter(product => product.title && product.url && product.image).slice(0, 8);

  const itemId = detail('.product-id').text().match(/\d+/)?.[0];
  const example = products.find(product => product.url === catalogUrl + '6667.html');
  if (!categories.length || !products.length) throw new Error('CNFansSP catalog markup changed.');
  if (example && itemId === '7632511460') {
    const agentLink = detail('a.platform-option').toArray().map(node => detail(node).attr('href'))
      .find(href => href?.startsWith('https://www.sugargoo.com/') && href.includes(itemId));
    if (agentLink) {
      const [base, query] = agentLink.split('?');
      const params = new URLSearchParams(query);
      example.buy = base + '?productLink=' + encodeURIComponent(params.get('productLink'));
      example.itemId = itemId;
    }
  }
  return { categories, products };
}

let pending;
export function catalog() {
  return pending ??= getCatalog();
}
