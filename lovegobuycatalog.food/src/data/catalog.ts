import sample from './preview.json';

export const origin = 'https://www.cnfanssp.com';
export const catalogUrl = origin + '/AllProducts/';
export const featureUrl = catalogUrl + '6667.html';
export const categorySlugs = ['shoes','hoodies-sweaters','t-shirts','jackets','pants-shorts','headwear','accessories','jersey','electronics','other-stuff'];
export const register = 'https://www.lovegobuy.com/?invite_code=161CPG';
export const featurePurchase = 'https://www.lovegobuy.com/product?id=7632511460&invite_code=161CPG&shop_type=weidian';

function sourceImage(path: string) {
  const url = new URL(path.replaceAll('&amp;', '&'), origin);
  return url.origin === origin ? url.href : undefined;
}

function decode(value: string) {
  return value.replaceAll('&amp;', '&').replaceAll('&quot;', '"').replaceAll('&#39;', "'").replaceAll('&lt;', '<').replaceAll('&gt;', '>');
}

async function readSource(url: string) {
  const response = await fetch(url, {signal: AbortSignal.timeout(6500)});
  if (!response.ok) throw new Error('CNFansSP HTTP ' + response.status);
  return response.text();
}

async function loadCatalog() {
  try {
    const [listing, detail] = await Promise.all([readSource(catalogUrl), readSource(featureUrl)]);
    const featurePath = detail.match(/data-src="([^"]+)" alt="Jersey-60"/)?.[1];
    const feature = featurePath && sourceImage(featurePath);
    const cards = [...listing.matchAll(/<a href="(\/AllProducts\/\d+\.html)" class="product-image">\s*<img[^>]*data-src="([^"]+)" alt="([^"]+)"/g)]
      .slice(0, 6)
      .flatMap(([, path, photo, title]) => {
        const image = sourceImage(photo);
        return image ? [{url: origin + path, image, title: decode(title)}] : [];
      });
    if (!feature || cards.length !== 6) throw new Error('CNFansSP catalog markup did not match');
    return {feature, cards};
  } catch (error) {
    console.warn('Using the previously retrieved CNFansSP sample for this preview.', error instanceof Error ? error.message : error);
    return sample;
  }
}

let catalog: ReturnType<typeof loadCatalog> | undefined;
export function getCatalog() {
  return catalog ??= loadCatalog();
}
