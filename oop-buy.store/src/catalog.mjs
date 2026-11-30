export const origin = 'https://www.cnfanssp.com';
export const catalogUrl = origin + '/AllProducts/';
export const detailUrl = origin + '/AllProducts/6667.html';

async function readPage(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(25000) });
  if (!response.ok) throw new Error(`CNFansSP returned ${response.status} for ${url}`);
  return response.text();
}

function sourceUrl(path) {
  const url = new URL(path, origin);
  if (url.origin !== origin) throw new Error('Unexpected catalog host');
  return url.href;
}

export async function loadCatalog() {
  const [catalog, detail] = await Promise.all([readPage(catalogUrl), readPage(detailUrl)]);
  const scripts = [...catalog.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];
  const list = scripts.map(([, data]) => JSON.parse(data)).find(data => data['@type'] === 'ItemList');
  const products = list.itemListElement.slice(0, 5).map(({ url, item }) => ({
    url: sourceUrl(url), image: sourceUrl(item.image), name: item.name,
  }));
  const featured = products.find(item => item.url === detailUrl);
  const purchase = detail.match(/href="(https:\/\/oopbuy\.com\/product\/weidian\/7632511460[^"]*)"/)?.[1]?.replaceAll('&amp;', '&');
  const categories = [...catalog.matchAll(/onclick="window\.location\.href='(\/[^']+)'"[^>]*>\s*<span class="btn-text">([^<]+)<\/span>/g)]
    .map(([, path, label]) => ({ url: sourceUrl(path), label }));
  if (!featured || !purchase || !categories.length) throw new Error('CNFansSP catalog structure changed');
  return { products, featured, purchase, categories };
}
