import { load } from 'cheerio';

export const origin = 'https://www.cnfanssp.com';
export const catalog = origin + '/AllProducts/';
export const register = 'https://www.kakobuy.com/register';

function upstream(value) {
  if (!value) return null;
  const url = new URL(value, origin);
  return url.origin === origin ? url.href : null;
}

export async function getCatalog() {
  try {
    const response = await fetch(origin + '/', { signal: AbortSignal.timeout(15000) });
    if (!response.ok) throw new Error('CNFansSP HTTP ' + response.status);
    const $ = load(await response.text());
    const categories = $('.category-grid .category-item').toArray().map(element => ({
      href: upstream($(element).attr('href')),
      title: $(element).find('h3').text().trim(),
    })).filter(category => category.href && category.title);
    const products = $('.carousel-track .product-card').toArray().map(element => {
      const card = $(element);
      return {
        href: upstream(card.find('.product-image').attr('href')),
        image: upstream(card.find('.product-image img').attr('data-src')),
        title: card.find('.product-title').text().trim(),
        price: card.find('.product-price').text().trim(),
      };
    }).filter(product => product.href && product.title).slice(0, 4);
    return { categories, products };
  } catch (error) {
    console.warn(error);
    return { categories: [], products: [] };
  }
}
