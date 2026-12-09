const source = 'https://cnfanssp.com';
const listing = source + '/AllProducts/';
const samplePath = '/AllProducts/6667.html';

function sourceUrl(value) {
  if (!value) return null;
  const url = new URL(value, source);
  return url.origin === source ? url.href : null;
}

async function catalog() {
  const upstream = await fetch(listing, {signal: AbortSignal.timeout(9000)});
  if (!upstream.ok) throw new Error('Catalog unavailable');
  const items = [];
  const categories = [];
  let item;
  let category;
  const rewritten = new HTMLRewriter()
    .on('.filter-options button', {element(el) {
      const path = el.getAttribute('onclick')?.match(/'([^']+)'/)?.[1];
      category = path && path !== '/AllProducts/' ? {url:sourceUrl(path), name:''} : null;
      if (category) categories.push(category);
    }})
    .on('.filter-options .btn-text', {text(chunk) {
      if (category) category.name += chunk.text;
    }})
    .on('.product-card', {element() {
      item = {};
      items.push(item);
    }})
    .on('.product-card .product-image', {element(el) {item.url = sourceUrl(el.getAttribute('href'));}})
    .on('.product-card .product-image img', {element(el) {
      item.image = sourceUrl(el.getAttribute('data-src'));
      item.name = el.getAttribute('alt')?.trim();
    }});
  await rewritten.transform(upstream).arrayBuffer();
  const valid = items.filter(row => row.url && row.image && row.name);
  if (!valid.length) throw new Error('No source products found');
  const sample = valid.find(row => new URL(row.url).pathname === samplePath) ?? null;
  return {sample, categories:categories.filter(row => row.url && row.name.trim()), items:valid.slice(0,12)};
}

function response(body, type, status = 200) {
  return new Response(body, {status, headers:{'content-type': type}});
}

export default {async fetch(request) {
  const path = new URL(request.url).pathname;
  const origin = 'https://cnshoppersheet.site';
  if (path === '/robots.txt') {
    return response('User-agent: *\nAllow: /\nSitemap: ' + origin + '/sitemap.xml\n', 'text/plain; charset=utf-8');
  }
  if (path === '/sitemap.xml') {
    const urls = Object.keys(files).filter(route => route.endsWith('/'))
      .map(route => '<url><loc>' + origin + route + '</loc></url>').join('');
    return response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + urls + '</urlset>', 'application/xml; charset=utf-8');
  }
  if (path === '/catalog.json') {
    try {return response(JSON.stringify(await catalog()), 'application/json; charset=utf-8');}
    catch {return response('{}', 'application/json; charset=utf-8', 502);}
  }
  const canonicalPath = path.endsWith('/') || path.includes('.') ? path : path + '/';
  if (Object.hasOwn(files, canonicalPath)) {
    const type = path.endsWith('.css') ? 'text/css' :
      path.endsWith('.js') ? 'text/javascript' : 'text/html';
    return response(files[canonicalPath], type + '; charset=utf-8');
  }
  return response('404', 'text/plain', 404);
}};
