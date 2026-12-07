import { load } from 'cheerio';

export const origin = 'https://www.cnfanssp.com';
export const catalogUrl = new URL('/AllProducts/', origin).href;

function sourceUrl(value) {
  if (!value) return null;
  const url = new URL(value, origin);
  return url.origin === origin ? url.href : null;
}

async function readPage(path) {
  const response = await fetch(new URL(path, origin), {
    signal: AbortSignal.timeout(20000),
  });
  if (!response.ok) throw new Error(`CNFansSP ${path}: ${response.status}`);
  return load(await response.text());
}

export async function readCatalog() {
  const [home, listings, detail] = await Promise.all([
    readPage('/'), readPage('/AllProducts/'), readPage('/AllProducts/6667.html'),
  ]);

  const categories = home('.category-grid .category-item').toArray().map((node) => ({
    name: home(node).find('h3').text().trim(),
    href: sourceUrl(home(node).attr('href')),
  })).filter(({ name, href }) => name && href);

  const products = listings('.product-grid .product-card').toArray().map((node) => {
    const card = listings(node);
    return {
      name: card.find('.product-name').text().trim(),
      price: card.find('.product-price').text().trim(),
      image: sourceUrl(card.find('img').attr('data-src')),
      href: sourceUrl(card.find('.product-image').attr('href')),
    };
  }).filter(({ name, image, href }) => name && image && href);

  const hero = products.find(({ href }) => href.endsWith('/6667.html'));
  const buyHref = detail('a.platform-option[href^="https://orientdig.com/product/"]').attr('href');
  const searchForm = listings('#searchForm');
  const searchAction = sourceUrl(searchForm.attr('action'));
  const channelId = searchForm.find('[name="channelid"]').val();

  if (!hero || !buyHref || !searchAction || !channelId || !categories.length || !products.length) {
    throw new Error('CNFansSP catalog markup changed or a required link is missing.');
  }

  const purchase = new URL(buyHref);
  purchase.searchParams.delete('ref');
  const itemId = purchase.searchParams.get('id');
  if (itemId !== '7632511460') throw new Error('Unexpected OrientDig product ID.');

  return {
    categories, products: products.filter(({ href }) => href !== hero.href).slice(0, 12),
    hero, purchase: purchase.href, itemId, searchAction, channelId,
  };
}
