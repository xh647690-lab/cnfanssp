import { load } from 'cheerio';
const origin = 'https://www.cnfanssp.com';
const directory = new URL('/AllProducts/', origin).href;
const detail = new URL('/AllProducts/6667.html', origin).href;
async function read(path) {
  const response = await fetch(new URL(path, origin), {signal: AbortSignal.timeout(18000)});
  if (!response.ok) throw new Error(`CNFansSP returned ${response.status} for ${path}`);
  return load(await response.text());
}
function mainLink(value) {
  if (!value) return null;
  const url = new URL(value, origin);
  return url.protocol === 'https:' && ['www.cnfanssp.com', 'cnfanssp.com'].includes(url.hostname) ? url.href : null;
}
const [catalog, sample] = await Promise.all([read(directory), read(detail)]);
const search = mainLink(catalog('#searchForm').attr('action'));
const channel = catalog('#searchForm input[name=channelid]').val();
const categories = catalog('button.filter-btn').toArray().flatMap((button) => {
  const path = catalog(button).attr('onclick')?.match(/href='([^']+)'/)?.[1];
  const href = mainLink(path);
  return href ? [{href, label: catalog(button).text().trim(), key: new URL(href).pathname.split('/')[1].toLowerCase()}] : [];
});
const products = catalog('.product-card').toArray().flatMap((node) => {
  const card = catalog(node);
  const title = card.find('.product-name').text().trim();
  const href = mainLink(card.find('a.product-image').attr('href'));
  const image = mainLink(card.find('a.product-image img').attr('data-src'));
  const price = card.find('.product-price').text().trim();
  return href && image && title ? [{title, href, image, price}] : [];
}).slice(0, 12);
const title = sample('h1').first().text().trim();
const image = mainLink(sample('meta[property="og:image"]').attr('content'));
const id = sample('.product-id').first().text().match(/\d+/)?.[0];
const sourcePurchase = sample('a.platform-option[href*="www.sugargoo.com"]').attr('href');
if (!search || !channel || !products.length || !categories.length || !title || !image || id !== '7632511460' || !sourcePurchase) {
  throw new Error('CNFansSP catalog or sample listing was incomplete');
}
const purchase = new URL(sourcePurchase).href;

export { directory, detail, search, channel, categories, products, title, image, id, purchase };
