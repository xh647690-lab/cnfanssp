import { guides } from './content.mjs';
import { locales, categoryLabels, editorLabels } from './locale.mjs';
import { favicon, wordmark } from './brand.mjs';
import { editorialPage, groups, homeEditorial } from './editorial.mjs';

const origin = 'https://joyagooqcpicks.store';
const main = 'https://www.cnfanssp.com';
const catalog = main + '/AllProducts/';
const sample = catalog + '6667.html';
const register = 'https://joyagoo.com/register';
const categoryPaths = ['shoes', 'hoodies-sweaters', 't-shirts', 'jackets', 'pants-shorts', 'headwear', 'accessories', 'short-sets', 'electronics', 'other-stuff', 'jersey'];
const escape = (value = '') => value.replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
const decode = (value = '') => value.trim().replace(/&(amp|quot|apos|lt|gt|#39);/g, (_, entity) => ({amp:'&', quot:'"', apos:"'", lt:'<', gt:'>', '#39':"'"}[entity]));
const field = (html, pattern) => decode(html.match(pattern)?.[1]);
const imagePath = /data-src="(\/uploads\/[^"]+)"/;
const itemPrice = /class="product-price">(\d+(?:\.\d+)?)<\//;

async function upstream(url) {
  try {
    const response = await fetch(url, {signal: AbortSignal.timeout(6500)});
    return response.ok ? await response.text() : '';
  } catch {
    return '';
  }
}

function readCatalogue(html) {
  return html.split('<div class="product-card glass-card"').slice(1, 13).map(item => ({
    title: field(item, /class="product-name">([^<]+)</),
    image: field(item, imagePath),
    url: field(item, /href="(\/AllProducts\/\d+\.html)"/),
    price: field(item, itemPrice),
  })).filter(item => item.title && item.image && item.url);
}

const styles = `
.brand-mark{width:132px;height:auto;display:block}.home{display:inline-flex;align-items:center;gap:7px}

:root{color-scheme:light;--ink:#241c26;--muted:#645965;--paper:#fbf8f5;--accent:#8d2549;--line:#e5dbdf;--rose:#f7e8ec}
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;font:16px/1.55 "DM Sans",system-ui,sans-serif;color:var(--ink);background:var(--paper)}a{color:inherit;text-decoration:none}a:focus-visible,select:focus-visible,input:focus-visible,button:focus-visible{outline:3px solid #ad4268;outline-offset:3px}a:hover{text-decoration:underline}
.wrap{max-width:1240px;margin:auto;padding-inline:32px}.bar{border-bottom:1px solid var(--line);background:#fff}.bar .wrap{min-height:74px;display:flex;align-items:center;justify-content:space-between;gap:20px}.home{font-weight:800;color:var(--accent);font-size:1.35rem}.nav,.tools,.actions{display:flex;align-items:center;gap:20px;flex-wrap:wrap}.nav{font-weight:650}.tools{gap:10px}
.btn,button,select{min-height:44px;border:1px solid var(--line);border-radius:9px;padding:9px 14px;background:white;font:inherit;font-weight:650;color:var(--ink);cursor:pointer}.btn{display:inline-flex;align-items:center}.solid{background:var(--accent);color:white;border-color:var(--accent)}.solid:hover{background:#6d1837}
.hero{margin-top:32px;display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);gap:26px}.intro{padding:clamp(24px,5vw,64px);border-radius:21px;background:var(--rose);display:flex;flex-direction:column;justify-content:center}.identity{color:var(--accent);font-weight:800;margin:0 0 8px}h1{font:600 clamp(2.45rem,4.8vw,4.65rem)/1.02 Georgia,serif;letter-spacing:-.042em;margin:0;max-width:14ch}p{margin:14px 0}.intro p:not(.identity){color:var(--muted)}.search{display:flex;gap:8px;margin-top:15px}.search input{min-width:0;flex:1;border:1px solid var(--line);border-radius:9px;padding:12px;font:inherit;background:#fff;color:var(--ink)}.search button{padding-inline:16px}
.spot,.card{border:1px solid var(--line);background:white;border-radius:16px;overflow:hidden}.spot{display:flex;flex-direction:column}.spot img,.card img{display:block;width:100%;object-fit:contain;background:#f3eef0}.spot img{height:245px}.spot .pad{padding:16px 20px}.spot .actions{gap:8px;margin-top:12px}.spot .identity{font-size:.9rem}.spot h2,.pad h3{margin:0}.code,.muted{color:var(--muted);font-size:.875rem}
section{scroll-margin-top:15px;margin-top:36px}.section-head{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:14px}h2{font-size:1.48rem;margin:0;line-height:1.24}.chips{display:flex;gap:8px;flex-wrap:wrap}.chips a{padding:8px 13px;border:1px solid var(--line);border-radius:100px;background:#fff;font-weight:600}.chips a:hover{color:var(--accent);border-color:var(--accent)}.grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}.card img{aspect-ratio:4/3}.pad{padding:14px}.pad h3{font-size:1rem;overflow-wrap:anywhere}.card .btn{margin-top:10px;color:var(--accent);padding-inline:10px}.price{display:block;margin-top:4px;font-weight:700}.footer{padding-block:30px;margin-top:34px;border-top:1px solid var(--line);color:var(--muted)}.sr{position:absolute;width:1px;height:1px;clip-path:inset(50%);overflow:hidden}
@media(max-width:850px){.wrap{padding-inline:20px}.grid{grid-template-columns:repeat(3,minmax(0,1fr))}.bar .wrap{flex-wrap:wrap;padding-block:12px}.nav{order:3;width:100%;gap:16px}.hero{gap:12px}.spot img{height:195px}}
@media(max-width:620px){.wrap{padding-inline:14px}.hero{margin-top:18px;grid-template-columns:1fr}.intro{padding:26px 18px}.spot img{height:175px}.grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.section-head{align-items:flex-start}.section-head a{text-align:right}.pad{padding:10px}.tools{gap:6px}.tools .btn,select{padding-inline:8px}}
.editor-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}.editor-card{background:white;border:1px solid var(--line);border-radius:12px;padding:15px}.editor-card h3{font-size:1.05rem;line-height:1.28;margin:4px 0}.editor-card p{margin:7px 0 0;color:var(--muted);font-size:.92rem}.editor-card time,.reading time{font-size:.85rem;color:var(--muted)}.reading{max-width:830px;padding-block:20px 24px}.reading h1{max-width:none;font-size:clamp(2rem,6vw,3.3rem);line-height:1.07;margin:8px 0 12px}.reading section{margin-top:23px}.reading section p{margin-top:7px}.reading h2{font-size:1.24rem}.standfirst{color:var(--muted);font-size:1.07rem}.topic-nav{margin-block:12px 16px}.topic-nav a[aria-current=page]{background:var(--rose);border-color:var(--accent);color:var(--accent)}.faq-list details{border:1px solid var(--line);border-radius:10px;background:white;margin-bottom:8px;padding:0 12px}.faq-list summary{cursor:pointer;font-weight:650;padding:10px 0}.faq-list details p{margin:0 0 10px}.faq-list details a,.references a,.trail a{text-decoration:underline}.references ul{padding-left:20px}.guide-index{grid-template-columns:repeat(2,minmax(0,1fr))}.trail{margin:0 0 10px;font-size:.9rem}.language-menu{position:relative}.language-menu summary{cursor:pointer;padding:9px 11px;border:1px solid var(--line);border-radius:9px;background:white;font-weight:650}.language-menu ul{position:absolute;right:0;z-index:2;list-style:none;margin:6px 0 0;background:white;padding:5px;border-radius:9px;border:1px solid var(--line);min-width:155px;max-height:min(65vh,28rem);overflow-y:auto}.language-menu a{display:flex;justify-content:space-between;padding:7px 9px;gap:10px}.language-menu a[aria-current=true]{color:var(--accent);background:var(--rose)}.section-head>a{color:var(--accent);font-weight:650}
@media(max-width:620px){.editor-grid,.guide-index{grid-template-columns:1fr;gap:6px}.editor-card{padding:9px 12px}.reading{padding-top:14px}.reading section{margin-top:18px}.nav{gap:10px 15px;font-size:.9rem}.bar .wrap{gap:8px}.home{font-size:1.15rem}.brand-mark{width:108px;height:auto}.language-menu summary{padding:7px}.reading+.footer{margin-top:15px;padding-block:16px}}

`;

function renderHome(lang, products, spotlight) {
  const [, , categories, , title, headline, intro, placeholder, search, listed, details, all, buy, , unavailable, , highlight] = locales[lang];
  const categoriesMarkup = categoryPaths.map((path, i) => `<a href="${main}/${path}/">${categoryLabels[lang][i]}</a>`).join('');
  const currency = new Intl.NumberFormat(lang, {style: 'currency', currency: 'USD', maximumFractionDigits: 2, minimumFractionDigits: 0});
  const cards = products.map(item => {
    const href = main + item.url;
    return `<article class="card"><a href="${href}" aria-label="${escape(item.title)}"><img loading="lazy" src="${main + escape(item.image)}" alt=""></a><div class="pad"><h3 translate="no"><a href="${href}">${escape(item.title)}</a></h3>${item.price ? `<span class="price">${currency.format(Number(item.price))}</span>` : ''}<a class="btn" href="${href}">${details}</a></div></article>`;
  }).join('');
  const spot = spotlight.title && spotlight.image ? `<article class="spot"><a href="${sample}"><img src="${main + escape(spotlight.image)}" alt="${escape(spotlight.title)}"></a><div class="pad"><p class="identity">${highlight}</p><h2>${escape(spotlight.title)}</h2>${spotlight.id ? `<span class="code">ID ${spotlight.id}</span>` : ''}<div class="actions"><a class="btn" href="${sample}">${details}</a>${spotlight.buy ? `<a class="btn solid" href="${escape(spotlight.buy)}">${buy}</a>` : ''}</div></div></article>` : '';
  return `  <main class="wrap"><div class="hero"><div class="intro"><p class="identity">${title}</p><h1>${headline}</h1><p>${intro}</p><form class="search" action="${main}/search.html" method="get"><input type="hidden" name="channelid" value="2"><label class="sr" for="keywords">${search}</label><input id="keywords" type="search" name="keywords" placeholder="${placeholder}" required><button class="solid">${search}</button></form></div>${spot}</div>
  <section id="categories"><div class="section-head"><h2>${categories}</h2></div><div class="chips">${categoriesMarkup}</div></section>
  <section id="catalogue"><div class="section-head"><h2>${listed}</h2><a href="${catalog}">${all}</a></div>${cards ? `<div class="grid">${cards}</div>` : `<p>${unavailable}</p>`}</section>${homeEditorial(lang)}</main>
`;
}


function canonical(page, lang) {
  const result = new URL(page.pathname, origin);
  const topic = page.searchParams.get('topic');
  if (page.pathname === '/faq/' && groups.slice(1).includes(topic)) result.searchParams.set('topic', topic);
  if (page.pathname === '/guides/' && page.searchParams.get('page') === '2') result.searchParams.set('page', '2');
  if (lang !== 'en') result.searchParams.set('lang', lang);
  return result;
}

function sitemap() {
  const pages = ['/', '/categories/', '/faq/', ...groups.slice(1).map(topic => '/faq/?topic=' + topic),
    '/guides/', '/guides/?page=2', ...guides.map(guide => '/guides/' + guide.slug + '/')];
  const urls = pages.flatMap(page => Object.keys(locales).map(lang => {
    const url = canonical(new URL(page, origin), lang);
    return `<url><loc>${escape(url.href)}</loc></url>`;
  }));
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`, {
    headers: {'content-type': 'application/xml; charset=utf-8', 'cache-control': 'public, max-age=3600'},
  });
}

function analytics(id) {
  if (!/^G-[A-Z0-9]+$/.test(id ?? '')) return '';
  return `<script async src="https://www.googletagmanager.com/gtag/js?id=${id}"></script>
    <script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${id}');</script>`;
}

function frame(lang, url, title, body, description, measurementId) {
  const [language, catalogueLabel, categories, signup] = locales[lang];
  const labels = editorLabels[lang];
  const langLabel = locales[lang][15];
  const footer = locales[lang][13];
  const location = path => path + (lang === 'en' ? '' : '?lang=' + lang);
  const languages = Object.entries(locales).map(([key, data]) => {
    const target = new URL(url);
    if (key === 'en') target.searchParams.delete('lang');
    else target.searchParams.set('lang', key);
    return `<li><a id="lang-${key}" aria-current="${key === lang}" hreflang="${key === 'zh' ? 'zh-Hans' : key}" lang="${key}" href="${escape(target.pathname + target.search)}">${data[0]} <span>${key.toUpperCase()}</span></a></li>`;
  }).join('');
  return `<!doctype html><html lang="${lang === 'zh' ? 'zh-Hans' : lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="canonical" href="${escape(canonical(url, lang).href)}">${analytics(measurementId)}<meta name="description" content="${escape(description)}"><link rel="icon" type="image/png" href="/site.ico"><title>${escape(title)}</title><style>${styles}</style></head><body>
    <header class="bar"><div class="wrap"><a class="home" href="${location('/')}"><img class="brand-mark" src="/joyagoo-logo.svg" alt="JoyaGoo" width="132" height="38"></a><nav class="nav"><a href="${catalog}">${catalogueLabel}</a><a href="${location('/categories/')}">${categories}</a><a href="${location('/faq/')}">${labels[0]}</a><a href="${location('/guides/')}">${labels[1]}</a></nav><div class="tools"><details class="language-menu"><summary aria-label="${escape(langLabel)}">${language} ${lang.toUpperCase()}</summary><ul>${languages}</ul></details><a class="btn solid" href="${register}">${signup}</a></div></div></header>
    ${body}<footer class="footer"><div class="wrap">${footer}</div></footer>
    <script>if(location.hash){for(const link of document.querySelectorAll('.language-menu a'))link.hash=location.hash;}</script></body></html>`;
}

function categoryPage(lang) {
  const title = locales[lang][2];
  const labels = editorLabels[lang];
  const links = categoryPaths.map((path, i) => `<a href="${main}/${path}/">${categoryLabels[lang][i]}</a>`).join('');
  return {title, body: `<main class="wrap reading"><p class="trail"><a href="/?lang=${lang}">${labels[7]}</a></p><h1>${title}</h1><nav class="chips topic-nav" aria-label="${title}">${links}</nav></main>`};
}

export default {
  async fetch(request, env = {}) {
    const url = new URL(request.url);
    if (url.origin !== origin) return Response.redirect(origin + url.pathname + url.search, 308);
    if (url.pathname === '/robots.txt') return new Response(`User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`, {
      headers: {'content-type': 'text/plain; charset=utf-8'},
    });
    if (url.pathname === '/sitemap.xml') return sitemap();
    if (url.pathname === '/joyagoo-logo.svg') return new Response(wordmark, {headers: {'content-type':'image/svg+xml', 'cache-control':'public, max-age=86400'}});
    if (url.pathname === '/site.ico') return new Response(Uint8Array.from(atob(favicon), ch => ch.charCodeAt(0)), {headers: {'content-type':'image/png', 'cache-control':'public, max-age=86400'}});
    if (url.pathname !== '/' && !url.pathname.endsWith('/')) return Response.redirect(url.origin + url.pathname + '/' + url.search, 308);
    const selected = url.searchParams.get('lang') ?? '';
    const lang = Object.hasOwn(locales, selected) ? selected : 'en';
    const respond = ({title, description = locales[lang][6], body}) => new Response(frame(lang, url, title, body, description, env.GA4_MEASUREMENT_ID), {
      headers: {'content-type':'text/html; charset=utf-8'},
    });
    if (url.pathname !== '/') {
      const page = url.pathname === '/categories/' ? categoryPage(lang) : editorialPage(url.pathname, lang, url.searchParams);
      return page ? respond(page) : new Response('Not found', {status: 404});
    }
    const [html, example] = await Promise.all([upstream(catalog), upstream(sample)]);
    const spotlight = {
      title: field(example, /class="product-title">([^<]+)</),
      image: field(example, imagePath),
      id: field(example, /class="product-id">ID:(\d+)</),
      buy: field(example, /href="(https:\/\/joyagoo\.com\/product\?[^"]+)"/),
    };
    return respond({title: locales[lang][4], body: renderHome(lang, readCatalogue(html), spotlight)});
  },
};
