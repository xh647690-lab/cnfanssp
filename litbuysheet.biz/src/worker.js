import pages from './pages.mjs';
import { words } from './locale.js';

const site = 'https://litbuysheet.biz';
const origin = 'https://www.cnfanssp.com';
const target = '/AllProducts/6667.html';

const escape = value => String(value).replace(/[&<>"']/g, char =>
  ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[char]);

function upstreamUrl(path) {
  const url = new URL(path, origin);
  return url.origin === origin ? url : null;
}

async function upstream(path) {
  const response = await fetch(origin + path, {signal: AbortSignal.timeout(7500)});
  if (!response.ok) throw new Error('CNFansSP HTTP ' + response.status);
  return response.text();
}

async function purchaseUrl() {
  const html = await upstream(target);
  const link = html.match(/href=["'](https?:\/\/(?:[^/"']+\.)?weidian\.com\/item\.html\?[^"']+)["']/i);
  const id = link && new URL(link[1].replaceAll('&amp;', '&')).searchParams.get('itemID');
  return /^\d+$/.test(id ?? '') ? 'https://litbuy.com/product/2/' + id : null;
}

function catalog(html) {
  const scripts = html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g);
  for (const [, json] of scripts) {
    let list;
    try { list = JSON.parse(json); } catch { continue; }
    if (list['@type'] === 'ItemList') return list.itemListElement ?? [];
  }
  return [];
}

function categoryLinks(html) {
  return [...html.matchAll(/<a href="([^"]+)" class="category-item glass-card">[\s\S]*?<h3>([^<]+)<\/h3>/g)]
    .map(([, path, name]) => ({url: upstreamUrl(path), name}))
    .filter(item => item.url);
}

function cards(entries, purchase, labels) {
  const [, , , , , , , , details, buy] = labels;
  return entries.slice(0, 8).map(({item}) => {
    if (!item?.url || !item.image || !item.name) return '';
    const url = upstreamUrl(item.url);
    const image = upstreamUrl(item.image);
    if (!url || !image) return '';
    const name = escape(item.name);
    const offer = item.offers;
    const price = offer?.price && offer.priceCurrency ? '<p>' + escape(offer.priceCurrency + ' ' + offer.price) + '</p>' : '';
    const action = purchase && url.pathname === target ? '<a class="buy" href="' + escape(purchase) + '">' + escape(buy) + '</a>' : '';
    return '<article class="card"><a class="picture" href="' + escape(url) + '" aria-label="' + escape(details) + ' · ' + name +
      '"><img loading="lazy" src="' + escape(image) + '" alt="' + name + '"></a><div class="card-body"><h3><a href="' +
      escape(url) + '">' + name + '</a></h3>' + price + action + '</div></article>';
  }).join('');
}

export default {
  async fetch(request, env = {}) {
    const url = new URL(request.url);
    const {pathname} = url;
    if (pathname === '/litbuy.css' || pathname.startsWith('/brand/')) {
      return env.ASSETS.fetch(request);
    }
    const live = url.origin === site;
    if (pathname === '/robots.txt') {
      const content = live ? 'User-agent: *\nAllow: /\nSitemap: ' + site + '/sitemap.xml\n' : 'User-agent: *\nDisallow: /\n';
      return new Response(content, {headers: {'content-type': 'text/plain; charset=utf-8'}});
    }
    if (pathname === '/sitemap.xml' && live) {
      const locations = Object.keys(pages).map(route => '<url><loc>' + site + route + '</loc></url>').join('');
      return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + locations + '</urlset>',
        {headers: {'content-type': 'application/xml; charset=utf-8'}});
    }
    const route = pathname.endsWith('/') ? pathname : pathname + '/';
    if (!Object.hasOwn(pages, route)) return new Response('Not found', {status: 404});
    const lang = Object.hasOwn(words, route.split('/')[1]) ? route.split('/')[1] : 'en';
    let html = pages[route];
    const hasProducts = html.includes('id="live-products"');
    const hasCategories = html.includes('id="live-categories"');
    const [home, purchase] = await Promise.allSettled([
      hasProducts || hasCategories ? upstream('/') : null,
      hasProducts ? purchaseUrl() : null
    ]);
    if (home.status === 'fulfilled' && home.value) {
      const categories = categoryLinks(home.value).map(({url, name}) =>
        '<a href="' + escape(url) + '">' + escape(name.replaceAll('&amp;', '&')) + '</a>').join('');
      const products = cards(catalog(home.value), purchase.status === 'fulfilled' ? purchase.value : null, words[lang]);
      if (categories) html = html.replace(/(<div class="categories" id="live-categories">).*?(<\/div>)/s, (_, open, close) => open + categories + close);
      if (products) html = html.replace(/(<div class="products" id="live-products">).*?(<\/div>)/s, (_, open, close) => open + products + close);
    }
    if (live) {
      const verification = [
        ['google-site-verification', env.GOOGLE_SITE_VERIFICATION],
        ['msvalidate.01', env.BING_SITE_VERIFICATION]
      ].filter(([, token]) => /^[\w-]{8,}$/.test(token ?? '')).map(([name, token]) =>
        '<meta name="' + name + '" content="' + token + '">').join('');
      const id = env.GA4_MEASUREMENT_ID;
      const analytics = /^G-[A-Z0-9]+$/.test(id ?? '')
        ? '<script async src="https://www.googletagmanager.com/gtag/js?id=' + id + '"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","' + id + '");</script>'
        : '';
      html = html.replace('</head>', () => verification + analytics + '</head>');
    }
    return new Response(html, {headers: {
      'content-type': 'text/html; charset=utf-8',
      ...(live ? {} : {'x-robots-tag': 'noindex, follow'})
    }});
  }
};
