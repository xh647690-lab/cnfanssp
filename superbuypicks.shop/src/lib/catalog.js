export const main = 'https://cnfanssp.com';
export const registration = 'https://www.superbuy.com/en/page/login/?type=register';
export const featuredPath = '/AllProducts/6667.html';

async function getPage(path) {
  const response = await fetch(new URL(path, main), { signal: AbortSignal.timeout(18000) });
  if (!response.ok) throw new Error(`CNFansSP returned ${response.status} for ${path}`);
  return response.text();
}

function parseProducts(html) {
  return Array.from(html.matchAll(/<a href="(\/AllProducts\/\d+\.html)" class="product-image">\s*<img[^>]+data-src="(\/uploads\/[^"]+)"[^>]+alt="([^"]+)"[\s\S]*?class="product-price"[^>]*>([\d.]+)</g), ([, path, image, name, price]) => ({
    path, image: new URL(image, main).href, name, price
  }));
}

async function loadCatalog() {
  const html = await getPage('/');
  const categories = Array.from(html.matchAll(/<a href="https:\/\/(?:www\.)?cnfanssp\.com(\/[^"]+)" class="category-item[^"]*">[\s\S]*?<h3>([^<]+)<\/h3>/g),
    ([, path, name]) => ({ path, name }));
  const products = parseProducts(html);
  if (!categories.length || !products.length) throw new Error('Could not read CNFansSP categories and products');
  const selected = [products.find(product => product.path === featuredPath) ?? products[0]];
  const categoryPages = await Promise.allSettled(categories.filter(({path}) => path.toLowerCase() !== '/jersey/').slice(0, 5).map(({path}) => getPage(path)));
  for (const page of categoryPages) {
    if (page.status !== 'fulfilled') continue;
    const product = parseProducts(page.value).find(item => !selected.some(current => current.path === item.path));
    if (product) selected.push(product);
  }
  return { categories, products: [...selected, ...products.filter(product => !selected.some(item => item.path === product.path))].slice(0, 8) };
}

export const catalog = loadCatalog();
