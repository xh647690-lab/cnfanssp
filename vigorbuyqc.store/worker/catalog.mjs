const origin = 'https://www.cnfanssp.com';
const absolute = path => new URL(path, origin).href;

export function parseCatalog(html) {
  const products = [];
  for (const [, detail, image, name, price] of html.matchAll(
    /href="(\/AllProducts\/\d+\.html)" class="product-image">\s*<img[^>]+data-src="(\/uploads\/[^"]+)"[^>]*>[\s\S]*?<h3 class="product-name">([^<]+)<\/h3>[\s\S]*?<div class="product-price">\s*([\d.,]+)\s*<\/div>/g
  )) {
    products.push({detail: absolute(detail), image: absolute(image), name, price, featured: detail.endsWith('/6667.html')});
  }
  const categories = Array.from(html.matchAll(
    /class="filter-btn[^"]*"\s+onclick="window.location.href='(\/[\w/-]+)'"/g
  ), ([, path]) => absolute(path));
  return {products, categories};
}

export async function catalog() {
  const upstream = await fetch(absolute('/AllProducts/'), {signal: AbortSignal.timeout(12000)});
  if (!upstream.ok) throw new Error('Catalog unavailable');
  const result = parseCatalog(await upstream.text());
  if (!result.products.length) throw new Error('Catalog format unavailable');
  return result;
}
