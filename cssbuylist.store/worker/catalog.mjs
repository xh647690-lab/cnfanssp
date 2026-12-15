const main = 'https://www.cnfanssp.com';
function clean(value) {
  return value.replace(/<[^>]+>/g, '').replace(/&amp;/g,'&').replace(/&nbsp;/g,' ').trim();
}

export function parseCatalog(html) {
  const products = new Map();
  const links = [...html.matchAll(/<a\b[^>]*\bhref\s*=\s*(["'])([^"']*\/AllProducts\/\d+\.html)\1[^>]*>([\s\S]*?)<\/a>/gi)];
  for (let index = 0; index < links.length && products.size < 12; index++) {
    const link = links[index];
    const source = new URL(link[2], main);
    if (!['www.cnfanssp.com', 'cnfanssp.com'].includes(source.hostname)) continue;
    if (!/^\/AllProducts\/\d+\.html$/i.test(source.pathname)) continue;
    const url = new URL(source.pathname, main);
    if (products.has(url.href)) continue;
    const before = html.slice(Math.max(0, link.index - 2800), link.index);
    const after = html.slice(link.index + link[0].length, links[index+1]?.index ?? link.index + 2800);
    const within = link[3];
    const heading = within.match(/<h[2-5]\b[^>]*>([\s\S]*?)<\/h[2-5]>/i)
      ?? after.match(/<h[2-5]\b[^>]*>([\s\S]*?)<\/h[2-5]>/i)
      ?? [...before.matchAll(/<h[2-5]\b[^>]*>([\s\S]*?)<\/h[2-5]>/gi)].at(-1);
    const label = clean(within);
    const name = clean(heading?.[1] ?? '') || label;
    if (!name || name.length > 150 || /^(view details|check the details)$/i.test(name)) continue;
    const imageMarkup = within;
    const imagePaths = [...imageMarkup.matchAll(/<img\b[^>]*?\b(?:data-src|src)\s*=\s*["']([^"']+)["']/gi)];
    let image;
    for (const imagePath of imagePaths.reverse()) {
      const resolved = new URL(imagePath[1], main);
      if (resolved.protocol === 'https:' && ['www.cnfanssp.com', 'cnfanssp.com'].includes(resolved.hostname) && resolved.pathname.startsWith('/uploads/')) {
        image = resolved.href;
        break;
      }
    }
    const price = (within + after.slice(0,800)).match(/class=["'][^"']*\bprice\b[^"']*["'][^>]*>\s*(?:<[^>]+>\s*)*[¥￥]?\s*(\d+(?:\.\d{1,2})?)/i)?.[1];
    products.set(url.href,{url:url.href,name,price,image});
  }
  return [...products.values()];
}

export async function getCatalog() {
  const pages = [main + '/', main + '/AllProducts/', 'https://cnfanssp.com/'];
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
  return { products: [...products.values()].slice(0, 24) };
}
