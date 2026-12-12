const origin = 'https://www.cnfanssp.com';
const featuredDetail = '/AllProducts/6667.html';
const featuredId = '7632511460';

export async function catalog(fetchPage = fetch) {
  const [html, homepage, detail] = await Promise.all([
    readPage('/AllProducts/', fetchPage),
    readPage('/', fetchPage).catch(() => ''),
    readPage(featuredDetail, fetchPage).catch(() => ''),
  ]);

  const products = parseProducts(html);
  if (!products.length) throw new Error('No catalog entries were returned');
  const categories = [...homepage.matchAll(/<a\s+href="([^"]+)"\s+class="category-item[^"]*"[^>]*>[\s\S]*?<h3>([^<]+)<\/h3>/gi)]
    .map(([, href, name]) => ({url: ownUrl(href), name: decode(name)}))
    .filter(item => item.url);
  const product = products.find(item => new URL(item.url).pathname === featuredDetail);
  const seller = detail.match(/https:\/\/weidian\.com\/item\.html\?itemID=(\d+)/i)?.[1];
  const featured = product && seller === featuredId
    ? {...product, id: seller, buy: 'https://vigorbuy.com/product/2/' + seller}
    : null;
  return {categories, products: products.slice(0, 8), featured};
}

async function readPage(path, fetchPage) {
  const response = await fetchPage(origin + path, {
    signal: AbortSignal.timeout(9500),
    headers: {accept:'text/html'},
  });
  if (!response.ok) throw new Error('Upstream HTTP ' + response.status);
  return response.text();
}

function parseProducts(html) {
  for (const script of html.matchAll(/<script\s+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)) {
    let list;
    try { list = JSON.parse(script[1]); } catch { continue; }
    if (list['@type'] !== 'ItemList' || !Array.isArray(list.itemListElement)) continue;
    return list.itemListElement.map(entry => {
      const {name, url, image, offers} = entry.item ?? entry;
      return {
        name: typeof name === 'string' ? decode(name) : '',
        url: ownUrl(url ?? entry.url ?? offers?.url, '/AllProducts/'),
        image: ownUrl(Array.isArray(image) ? image[0] : image, '/uploads/'),
        price: offers?.price != null && Number.isFinite(Number(offers.price)) ? Number(offers.price) : null,
        currency: offers?.priceCurrency,
      };
    }).filter(product => product.name && product.url);
  }
  return [];
}

function ownUrl(value, prefix = '/') {
  if (typeof value !== 'string' || !value) return null;
  try {
    const url = new URL(value, origin);
    return url.origin === origin && url.pathname.startsWith(prefix) ? url.href : null;
  } catch { return null; }
}

function decode(value) {
  return value.replaceAll('&amp;', '&').replaceAll('&quot;', '"').replaceAll('&#039;', "'").trim();
}
