import { parse } from 'parse5';
import snapshot from './catalog-snapshot.json' with { type: 'json' };

export const source = 'https://www.cnfanssp.com';
export const catalogUrl = source + '/AllProducts/';
export const registration = 'https://www.bbdbuy.com/register';
export const buyUrl = 'https://link.bbdbuy.com/goods/WEIDIAN/7632511460';

export const categoryLabels = {
  shoes: 'shoes',
  'hoodies-sweaters': 'sweaters',
  't-shirts': 'shirts',
  jackets: 'jackets',
  'pants-shorts': 'pants',
  jersey: 'jersey',
  accessories: 'accessories',
  headwear: 'headwear',
  'short-sets': 'shortSets',
  electronics: 'electronics',
  'other-stuff': 'other',
};

function* elements(node, name) {
  if (node.tagName === name) yield node;
  for (const child of node.childNodes ?? []) yield* elements(child, name);
}

function attr(node, key) {
  return node?.attrs?.find(attribute => attribute.name === key)?.value ?? '';
}

function content(node) {
  return node?.value ?? (node?.childNodes ?? []).map(content).join(' ');
}

function sourceUrl(href) {
  if (!href) return '';
  try {
    const url = new URL(href, source);
    if (url.protocol !== 'https:' || !['www.cnfanssp.com', 'cnfanssp.com'].includes(url.hostname)) return '';
    return source + url.pathname + url.search;
  } catch {
    return '';
  }
}

export function parseCatalog(html) {
  const document = parse(html);
  const products = new Map();
  for (const link of elements(document, 'a')) {
    const url = sourceUrl(attr(link, 'href'));
    if (!/^\/AllProducts\/\d+\.html$/i.test(new URL(url || source).pathname)) continue;
    const record = products.get(url) ?? { url, image: '', name: '', price: '' };
    const image = elements(link, 'img').next().value;
    record.image ||= sourceUrl(attr(image, 'data-src') || attr(image, 'src'));
    const label = (attr(link, 'title') || attr(image, 'alt') || content(link)).replace(/\s+/g, ' ').trim();
    if (/\p{L}/u.test(label) && !/^(view|details|buy|qc|more|read more)$/i.test(label)) record.name ||= label;
    const card = link.parentNode;
    const price = content(card).match(/[¥￥]\s*(\d+(?:\.\d{1,2})?)/);
    record.price ||= price?.[1] ?? '';
    products.set(url, record);
  }
  return [...products.values()].filter(product => product.image && product.name).slice(0, 12);
}

export async function loadCatalog() {
  let products = [];
  try {
    const response = await fetch(catalogUrl, { signal: AbortSignal.timeout(7000) });
    if (response.ok) products = parseCatalog(await response.text());
    else console.warn('CNFansSP catalog returned HTTP ' + response.status);
  } catch {
    console.warn('CNFansSP catalog could not be reached.');
  }
  const usingSnapshot = products.length === 0;
  if (usingSnapshot) products = snapshot.products;
  const featureMatch = products.find(product => product.url === snapshot.feature.url);
  return {
    products,
    categories: snapshot.categories,
    feature: { ...snapshot.feature, ...featureMatch },
    usingSnapshot,
  };
}
