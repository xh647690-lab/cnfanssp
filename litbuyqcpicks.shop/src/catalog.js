export const origin = 'https://www.cnfanssp.com';
export const latest = '/AllProducts/';

async function getPage(path) {
  const response = await fetch(origin + path, {signal: AbortSignal.timeout(20000)});
  if (!response.ok) throw new Error(`CNFansSP returned ${response.status} for ${path}`);
  return response.text();
}

function sourceUrl(path, prefix) {
  const url = new URL(path, origin);
  if (url.origin !== origin || !url.pathname.startsWith(prefix)) {
    throw new Error('Unexpected CNFansSP URL: ' + url.href);
  }
  return url.href;
}

async function loadCatalog() {
  const [catalog, detail] = await Promise.all([getPage(latest), getPage('/AllProducts/6667.html')]);
  const lists = [...catalog.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  const list = lists.map(match => JSON.parse(match[1])).find(data => data['@type'] === 'ItemList');
  if (!list?.itemListElement?.length) throw new Error('CNFansSP catalog is empty');
  const products = list.itemListElement.slice(0, 12).map(({url, item}) => ({
    url: sourceUrl(url, latest),
    image: sourceUrl(item.image, '/uploads/'),
    name: item.name,
    price: new Intl.NumberFormat('en', {style:'currency',currency:item.offers.priceCurrency}).format(Number(item.offers.price)),
  }));
  const featured = products.find(item => new URL(item.url).pathname === '/AllProducts/6667.html');
  const weidianId = detail.match(/https:\/\/weidian\.com\/item\.html\?itemID=(7632511460)\b/)?.[1];
  if (!featured || !weidianId) throw new Error('CNFansSP sample item could not be verified');
  return {featured, products, buy: `https://litbuy.com/products/details?channel=WEIDIAN&id=${weidianId}`};
}

export const catalog = loadCatalog();
