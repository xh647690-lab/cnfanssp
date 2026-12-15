import { featuredProducts } from '../src/content.mjs';

const main = 'https://www.cnfanssp.com';
function clean(value) {
  return value.replace(/<[^>]+>/g, '').replace(/&amp;/g,'&').replace(/&nbsp;/g,' ').trim();
}

function attribute(tag, name) {
  return tag.match(new RegExp('\\s' + name + '\\s*=\\s*(?:"([^"]*)"|\'([^\']*)\'|([^\\s>]+))', 'i'))?.slice(1).find(value => value !== undefined);
}

function sourceUrl(href, kind) {
  if (!href) return;
  try {
    const url = new URL(clean(href), main);
    if (url.protocol !== 'https:' || !['cnfanssp.com','www.cnfanssp.com'].includes(url.hostname) || url.username || url.password) return;
    if (kind === 'image' && url.pathname.startsWith('/uploads/')) {
      url.hostname = 'cnfanssp.com';
      return url.href;
    }
    if (kind === 'product' && /^\/AllProducts\/\d+\.html$/i.test(url.pathname)) {
      return new URL(url.pathname, main).href;
    }
  } catch {
    // An invalid upstream attribute cannot invalidate the other cards.
  }
}

function cardImage(markup) {
  for (const [tag] of markup.matchAll(/<img\b[^>]*>/gi)) {
    for (const name of ['data-src','data-original','src']) {
      const image = sourceUrl(attribute(tag, name), 'image');
      if (image) return image;
    }
  }
}

function cardPrice(markup) {
  return markup.match(/class=["'][^"']*\bprice\b[^"']*["'][^>]*>\s*(?:<[^>]+>\s*)*[¥￥]?\s*(\d+(?:\.\d{1,2})?)/i)?.[1];
}

export function parseCatalog(html) {
  const products = new Map();
  const cards = [...html.matchAll(/<(?:div|article|li)\b[^>]*class=["'][^"']*\bproduct-card\b[^"']*["'][^>]*>/gi)];
  for (let index = 0; index < cards.length && products.size < 24; index++) {
    const card = cards[index];
    const block = html.slice(card.index, Math.min(cards[index+1]?.index ?? Infinity, card.index + 7000));
    const url = [...block.matchAll(/<a\b[^>]*>/gi)].map(([tag]) => sourceUrl(attribute(tag,'href'), 'product')).find(Boolean);
    const heading = block.match(/<h[2-5]\b[^>]*>([\s\S]*?)<\/h[2-5]>/i)?.[1];
    const name = heading && clean(heading);
    if (url && name && !products.has(url)) products.set(url,{url, name, image:cardImage(block), price:cardPrice(block)});
  }
  if (products.size) return [...products.values()];

  const links = [...html.matchAll(/<a\b[^>]*\bhref\s*=\s*(["'])([^"']*\/AllProducts\/\d+\.html)\1[^>]*>([\s\S]*?)<\/a>/gi)];
  for (let index = 0; index < links.length && products.size < 12; index++) {
    const link = links[index];
    const url = sourceUrl(link[2], 'product');
    if (!url || products.has(url)) continue;
    const before = html.slice(Math.max(0, link.index - 2800), link.index);
    const after = html.slice(link.index + link[0].length, links[index+1]?.index ?? link.index + 2800);
    const within = link[3];
    const heading = within.match(/<h[2-5]\b[^>]*>([\s\S]*?)<\/h[2-5]>/i)
      ?? after.match(/<h[2-5]\b[^>]*>([\s\S]*?)<\/h[2-5]>/i)
      ?? [...before.matchAll(/<h[2-5]\b[^>]*>([\s\S]*?)<\/h[2-5]>/gi)].at(-1);
    const label = clean(within);
    const name = clean(heading?.[1] ?? '') || label;
    if (!name || name.length > 150 || /^(view details|check the details)$/i.test(name)) continue;
    products.set(url,{url, name, image:cardImage(within), price:cardPrice(within + after.slice(0,800))});
  }
  return [...products.values()];
}

export async function getCatalog() {
  const pages = ['/', '/AllProducts/'].flatMap(path => [main + path, 'https://cnfanssp.com' + path]);
  const results = await Promise.allSettled(pages.map(async page => {
    const response = await fetch(page, { signal: AbortSignal.timeout(4500) });
    if (!response.ok) return [];
    return parseCatalog(await response.text());
  }));
  const products = new Map();
  for (const result of results) {
    if (result.status !== 'fulfilled') continue;
    for (const product of result.value) {
      const previous = products.get(product.url);
      if (!previous || (!previous.image && product.image)) products.set(product.url, product);
    }
  }
  const live = products.size > 0;
  for (const product of featuredProducts) {
    const current = products.get(product.url);
    if (!current) products.set(product.url, product);
    else if (!current.image) products.set(product.url, { ...current, image:product.image });
  }
  const listings = [...products.values()];
  const visible = [...listings.filter(product => product.image), ...listings.filter(product => !product.image)];
  return { products:visible.slice(0,24), live };
}
