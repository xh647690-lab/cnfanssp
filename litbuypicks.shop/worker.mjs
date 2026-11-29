import { pages, brand, favicon } from './page.mjs';
import { languages } from './copy.mjs';

const origin = 'https://www.cnfanssp.com';
const siteOrigin = 'https://litbuypicks.shop';

function sitemap() {
  const entries = Object.keys(pages).map(path => '<url><loc>' + siteOrigin + path + '</loc></url>');
  return '<?xml version="1.0" encoding="UTF-8"?>' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + entries.join('') + '</urlset>';
}

const escape = value => String(value ?? '').replace(/[&<>"']/g, character => ({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
}[character]));

function mainUrl(value) {
  if (!value) return '';
  const url = URL.parse(value, origin);
  return url?.origin === origin || url?.origin === 'https://cnfanssp.com' ? url.href : '';
}

async function catalog() {
  const response = await fetch(origin, {signal: AbortSignal.timeout(7500)});
  if (!response.ok) throw new Error('Catalog returned ' + response.status);
  const categories = [], products = [];
  let category, product;
  await new HTMLRewriter()
    .on('#categories a.category-item', {element(e) {
      category = {url: mainUrl(e.getAttribute('href')), name: ''};
      categories.push(category);
    }})
    .on('#categories a.category-item h3', {text(t) { category.name += t.text; }})
    .on('#featured-products .product-card', {element() {
      product = {name: '', price: ''};
      products.push(product);
    }})
    .on('#featured-products .product-image', {element(e) { product.url = mainUrl(e.getAttribute('href')); }})
    .on('#featured-products .product-image img', {element(e) { product.image = mainUrl(e.getAttribute('data-src')); }})
    .on('#featured-products .product-title h3', {text(t) { product.name += t.text; }})
    .on('#featured-products .product-price', {text(t) { product.price += t.text; }})
    .transform(response).arrayBuffer();
  return {categories, products};
}

function productCard({url, image, name, price}, buyLabel) {
  const litBuyUrl = new URL(url).pathname === "/AllProducts/6667.html"
    ? "https://litbuy.com/products/details?channel=WEIDIAN&id=7632511460"
    : "";
  return '<article><a href="' + escape(url) + '">' +
    (image ? '<img loading="lazy" referrerpolicy="no-referrer" src="' + escape(image) + '" alt="">' : '') +
    '<div class="info"><h3>' + escape(name.trim()) + '</h3><p>' + escape(price.trim()) + '</p></div></a>' +
    (litBuyUrl ? '<div class="info"><a class="buy" href="' + escape(litBuyUrl) + '">' + escape(buyLabel) + '</a></div>' : '') +
    '</article>';
}

export default {
  async fetch(request, env = {}) {
    const url = new URL(request.url);
    const {pathname} = url;
    const isProduction = url.origin === siteOrigin;
    if (pathname === '/brand.png' || pathname === '/favicon.png') {
      const asset = pathname === '/brand.png' ? brand : favicon;
      return new Response(request.method === 'HEAD' ? null : Uint8Array.from(atob(asset), c => c.charCodeAt(0)), {
      headers:{'content-type':'image/png','cache-control':'public, max-age=86400'}
      });
    }
    if (pathname === '/robots.txt') {
      const content = isProduction
        ? 'User-agent: *\nAllow: /\nSitemap: ' + siteOrigin + '/sitemap.xml\n'
        : 'User-agent: *\nAllow: /\n';
      return new Response(content, {headers:{'content-type':'text/plain; charset=utf-8'}});
    }
    if (pathname === '/sitemap.xml') {
      return new Response(request.method === 'HEAD' ? null : sitemap(), {
        headers:{'content-type':'application/xml; charset=utf-8'}
      });
    }
    const path = pathname.endsWith('/') ? pathname : pathname + '/';
    const html = pages[path];
    if (!html) return new Response('Page not found', {status: 404});
    const legacyLanguage = url.searchParams.get('lang');
    if (path === '/' && legacyLanguage !== 'en' && Object.hasOwn(languages, legacyLanguage)) {
      return Response.redirect(new URL('/' + legacyLanguage + '/', url), 302);
    }
    if (pathname !== path) return Response.redirect(new URL(path + url.search, url), 308);
    const headers = {'content-type':'text/html; charset=utf-8'};
    if (!isProduction) headers['x-robots-tag'] = 'noindex, follow';
    if (request.method === 'HEAD') return new Response(null, {headers});
    const analyticsId = isProduction && /^G-[A-Z0-9]+$/.test(env.GA4_MEASUREMENT_ID)
      ? env.GA4_MEASUREMENT_ID : '';
    const analytics = analyticsId
      ? '<script async src="https://www.googletagmanager.com/gtag/js?id=' + analyticsId + '"></script>' +
        '<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}' +
        'gtag("js",new Date());gtag("config","' + analyticsId + '");</script>'
      : '';
    const bingToken = isProduction && /^[a-zA-Z0-9]+$/.test(env.BING_VERIFICATION)
      ? '<meta name="msvalidate.01" content="' + env.BING_VERIFICATION + '">'
      : '';
    const page = new Response(html.replace('</head>', analytics + bingToken + '</head>'), {headers});
    const locale = path.split('/')[1];
    const language = Object.hasOwn(languages, locale) ? locale : 'en';
    const section = language === 'en' ? path : path.slice(language.length + 1);
    if (!['/', '/categories/', '/spreadsheet/'].includes(section)) return page;
    try {
      const {categories, products} = await catalog();
      const links = categories.filter(item => item.url && item.name.trim()).map(
        item => '<a href="' + escape(item.url) + '">' + escape(item.name.trim()) + '</a>'
      ).join('');
      const cards = products.filter(item => item.url && item.name.trim()).slice(0, section === '/' ? 4 : 8).map(item => productCard(item, languages[language][9])).join('');
      return new HTMLRewriter()
        .on('#category-links', {element(e) { if (links) e.setInnerContent(links, {html:true}); }})
        .on('#product-list', {element(e) { if (cards) e.setInnerContent(cards, {html:true}); }})
        .transform(page);
    } catch (error) {
      console.error(String(error));
      return page;
    }
  }
};
