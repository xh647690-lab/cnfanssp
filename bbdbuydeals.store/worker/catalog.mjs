const main = 'https://www.cnfanssp.com';
const cover = main + '/uploads/allimg/20260430/1-26043021142K50.jpg';

// Public CNFansSP records used if the upstream catalog is temporarily unavailable.
const lastCatalog = [
  [6667, 'Jersey-60', '99', cover], [6673, 'shoes-1', '345'],
  [6675, 'Sweatshirts-1', '238'], [6676, 'Electronics-1', '288'],
  [6674, 'Other Stuff-1', '79'], [6672, 'Shorts-1', '159'],
  [6669, 'Pants/Shorts-1', '189'], [6666, 'Jersey-59', '99'],
  [6665, 'Jersey-58', '99'], [6664, 'Jersey-57', '99'],
].map(([id,name,price,image]) => ({url:main+'/AllProducts/'+id+'.html',name,price,image}));

function clean(value) {
  return value.replace(/<[^>]+>/g, '').replace(/&amp;/g,'&').replace(/&nbsp;/g,' ').trim();
}

export function parseCatalog(html) {
  const products = new Map();
  const links = [...html.matchAll(/<a\b[^>]*\bhref\s*=\s*(["'])([^"']*\/AllProducts\/\d+\.html)\1[^>]*>([\s\S]*?)<\/a>/gi)];
  for (let index = 0; index < links.length && products.size < 12; index++) {
    const link = links[index];
    const url = new URL(link[2], main);
    if (url.origin !== main || products.has(url.href)) continue;
    const before = html.slice(Math.max(0, link.index - 2800), link.index);
    const after = html.slice(link.index + link[0].length, links[index+1]?.index ?? link.index + 2800);
    const within = link[3];
    const heading = within.match(/<h[2-5]\b[^>]*>([\s\S]*?)<\/h[2-5]>/i)
      ?? after.match(/<h[2-5]\b[^>]*>([\s\S]*?)<\/h[2-5]>/i)
      ?? [...before.matchAll(/<h[2-5]\b[^>]*>([\s\S]*?)<\/h[2-5]>/gi)].at(-1);
    const label = clean(within);
    const name = clean(heading?.[1] ?? '') || label;
    if (!name || name.length > 150 || /^(view details|check the details)$/i.test(name)) continue;
    const imageMarkup = within + (within.includes('<img') ? '' : before.slice(-1400));
    const imagePaths = [...imageMarkup.matchAll(/<img\b[^>]*?\b(?:data-src|src)\s*=\s*["']([^"']+)["']/gi)];
    let image;
    for (const imagePath of imagePaths.reverse()) {
      const resolved = new URL(imagePath[1], main);
      if (resolved.origin === main && resolved.pathname.startsWith('/uploads/')) {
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
  try {
    const response = await fetch(main+'/', {signal:AbortSignal.timeout(4000)});
    if (response.ok) {
      const products = parseCatalog(await response.text());
      if (products.length >= 3) return {source:'live',products};
    }
  } catch {
    // A temporary upstream failure should leave the preview browsable.
  }
  return {source:'snapshot',products:lastCatalog};
}
