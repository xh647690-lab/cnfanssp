import { load } from 'cheerio';
import lastSuccessfulCatalog from './catalog-last-success.json' with { type: 'json' };

export const source = 'https://www.cnfanssp.com';
export const catalog = source + '/AllProducts/';
export const registration = 'https://vigorbuy.com/signUp';

function sourceUrl(path, pattern) {
  if (!path) return;
  const url = new URL(path, source);
  if (url.origin === source && pattern.test(url.pathname)) return url.href;
}

async function readPage(url) {
  for (const attempt of [1, 2]) {
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(12000) });
      if (response.ok) return load(await response.text());
      throw new Error(`CNFansSP returned ${response.status} for ${url}`);
    } catch (error) {
      if (attempt === 2) throw error;
      await new Promise(resolve => setTimeout(resolve, 800));
    }
  }
}

let catalogRequest;

export function loadCatalog() {
  return catalogRequest ??= fetchCatalog().catch(error => {
    console.warn(`CNFansSP fetch failed, using the last verified CNFansSP build data: ${error.message}`);
    return lastSuccessfulCatalog;
  });
}

async function fetchCatalog() {
  const detail = source + '/AllProducts/6667.html';
  const [$catalog, $detail] = await Promise.all([readPage(catalog), readPage(detail)]);
  const products = $catalog('.product-card').toArray().flatMap((node) => {
    const item = $catalog(node);
    const url = sourceUrl(item.find('.product-image').attr('href'), /^\/AllProducts\/\d+\.html$/i);
    const image = sourceUrl(item.find('.product-image img').attr('data-src'), /^\/uploads\//);
    const name = item.find('.product-name').text().trim();
    const price = item.find('.product-price').text().trim();
    return url && image && name && price ? [{ url, image, name, price }] : [];
  });

  const categories = Object.fromEntries($catalog('.filter-options .filter-btn').toArray().flatMap((node) => {
    const path = $catalog(node).attr('onclick')?.match(/'([^']+)'/)?.[1];
    return path && /^\/[a-z-]+\/$/i.test(path) ? [[path.slice(1, -1), source + path]] : [];
  }));
  const image = sourceUrl($detail('.main-image img').attr('data-src'), /^\/uploads\//);
  const weidian = new URL($detail('.weidian-btn').attr('href'));
  const id = weidian.searchParams.get('itemID');
  const name = $detail('.product-title').text().trim();
  if (!products.length || !image || !name || weidian.hostname !== 'weidian.com' ||
      id !== '7632511460' || !$detail('.product-id').text().includes(id)) {
    throw new Error('CNFansSP catalog or sample product could not be verified');
  }
  return { products, categories, feature: {
    id, image, name, url: detail, weidian: weidian.href, buy: 'https://vigorbuy.com/product/2/' + id
  } };
}
