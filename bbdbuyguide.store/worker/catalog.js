const origins = ['https://www.cnfanssp.com', 'https://cnfanssp.com'];

function sourceLink(value, base) {
  const url = value && URL.parse(value, base);
  return url && origins.includes(url.origin) ? url.href : null;
}

export async function parseCatalog(response, base) {
  const products = [];
  const categories = [];
  let category;
  let product;
  const parser = new HTMLRewriter()
    .on('.filter-btn[onclick]', { element(tag) {
      const path = tag.getAttribute('onclick')?.match(/href\s*=\s*['"]([^'"]+)['"]/)?.[1];
      const url = sourceLink(path, base);
      if (!url || new URL(url).pathname === '/AllProducts/') return;
      category = { url, title: '' };
      categories.push(category);
      tag.onEndTag(() => { category = undefined; });
    } })
    .on('.filter-btn .btn-text', { text(chunk) {
      if (category) category.title += chunk.text;
    } })
    .on('.product-card', { element(tag) {
      product = { title: '', imageAlt: '', price: '' };
      products.push(product);
      tag.onEndTag(() => { product = undefined; });
    } })
    .on('.product-card a.product-image', { element(tag) {
      if (product) product.url = sourceLink(tag.getAttribute('href'), base);
    } })
    .on('.product-card .product-image img', { element(tag) {
      if (!product) return;
      product.image = sourceLink(tag.getAttribute('data-src') || tag.getAttribute('src'), base);
      product.imageAlt = tag.getAttribute('alt') || '';
    } })
    .on('.product-card .product-name', { text(chunk) {
      if (product) product.title += chunk.text;
    } })
    .on('.product-card .product-price', { text(chunk) {
      if (product) product.price += chunk.text;
    } });

  await parser.transform(response).arrayBuffer();
  const entries = products.map(({ url, title, image, imageAlt, price }) => ({
    url, image, title: title.trim() || imageAlt.trim(), price: price.replace(/\s+/g, ' ').trim()
  }));
  const uniqueCategories = new Map(categories.map(({ url, title }) => [url, { url, title: title.trim() }]));
  return {
    products: entries.filter(item => item.url && item.title).slice(0, 16),
    categories: [...uniqueCategories.values()].filter(item => item.title)
  };
}

export async function loadCatalog() {
  const requests = origins.map(async origin => {
    const response = await fetch(origin + '/AllProducts/', {
      headers: { accept: 'text/html' },
      signal: AbortSignal.timeout(7000)
    });
    if (!response.ok || (response.redirected && !sourceLink(response.url, origin))) {
      throw new Error('CNFansSP catalog unavailable');
    }
    const catalog = await parseCatalog(response, response.url || origin);
    if (!catalog.products.length && !catalog.categories.length) {
      throw new Error('No CNFansSP catalog data found');
    }
    return catalog;
  });
  return Promise.any(requests);
}

