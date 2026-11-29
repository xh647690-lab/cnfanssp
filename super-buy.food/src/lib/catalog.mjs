export const origin = 'https://www.cnfanssp.com';
export const catalog = origin + '/AllProducts/';
export const register = 'https://login.superbuy.com/en/page/login/?type=register';
export const guidance = 'https://www.superbuy.com/en/page/noviceguide/';
const sample = origin + '/AllProducts/6667.html';

async function page(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(15000) });
  if (!response.ok) throw new Error(`CNFansSP returned ${response.status} for ${url}`);
  return response.text();
}

function sourceURL(path) {
  const url = new URL(path, origin);
  if (url.origin !== origin) throw new Error('Unexpected CNFansSP URL');
  return url.href;
}

const [listing, detail] = await Promise.all([page(catalog), page(sample)]);
const blocks = Array.from(listing.matchAll(/<script type="application\/ld\+json">\s*([\s\S]*?)<\/script>/g));
const itemList = blocks.map(([, json]) => JSON.parse(json)).find(item => item['@type'] === 'ItemList');
if (!itemList?.itemListElement?.length) throw new Error('CNFansSP catalogue data missing');

export const products = itemList.itemListElement.slice(0, 6).map(({url, item}) => ({
  name: item.name,
  image: sourceURL(item.image),
  url: sourceURL(url)
}));

const productLink = Array.from(detail.matchAll(/href="([^"]+)"[^>]*>/g))
  .map(([, href]) => href.replaceAll('&amp;', '&'))
  .find(href => href.startsWith('https://www.superbuy.com/en/page/buy/') && href.includes('7632511460'));
if (!productLink || !detail.includes('ID:7632511460')) throw new Error('Sample Superbuy link missing');
export const buy = productLink;
export const featured = products.find(item => item.url === sample) || {
  name: 'Jersey-60',
  url: sample,
  image: sourceURL(detail.match(/(?:src|href)="(\/uploads\/allimg\/[^"]+)"/)?.[1])
};
