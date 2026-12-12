import { renderLanguage } from './language-client.mjs';
import { buyUrl } from './lib/settings.mjs';

const products = document.querySelector('#products');

function productCard(product) {
  const link = document.createElement('a');
  link.className = 'product';
  link.href = product.url;
  const image = document.createElement('img');
  image.alt = '';
  image.loading = 'lazy';
  image.referrerPolicy = 'no-referrer';
  image.src = product.image;
  const meta = document.createElement('div');
  meta.className = 'product-meta';
  const title = document.createElement('h3');
  title.dataset.name = product.name;
  const price = document.createElement('strong');
  price.textContent = '¥' + product.price;
  meta.append(title, price);
  link.append(image, meta);
  return link;
}

async function loadCatalog() {
  const notice = document.querySelector('#availability');
  try {
    const response = await fetch('/api/catalog', { signal: AbortSignal.timeout(9000) });
    if (!response.ok) throw new Error('Catalog unavailable');
    const catalog = await response.json();
    if (catalog.products && products) {
      products.replaceChildren(...catalog.products.map(productCard));
    }
    if (catalog.categories) {
      for (const link of document.querySelectorAll('[data-category]')) {
        const url = catalog.categories[link.dataset.category];
        if (url) link.href = url;
      }
    }
    if (catalog.feature && document.querySelector('#feature-image')) {
      const { feature } = catalog;
      document.querySelector('#feature-image-link').href = feature.url;
      document.querySelector('#feature-image').src = feature.image;
      document.querySelector('#feature-name').dataset.name = feature.name;
      document.querySelector('#feature-detail').href = feature.url;
      document.querySelector('#feature-buy').href = buyUrl(feature.id);
      if (feature.price) document.querySelector('#feature-price').textContent = '¥' + feature.price;
    }
    if (notice) notice.hidden = !catalog.usingSnapshot;
    renderLanguage();
  } catch {
    if (notice) notice.hidden = false;
  }
}

loadCatalog();
