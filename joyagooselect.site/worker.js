import { guides } from './editorial.js';
import { locales, escape, localeOrder } from './locales.js';
import { editorial, labels, previews, route } from './render-editorial.js';
import { icon } from './branding.js';

const origin = 'https://joyagooselect.site';
const sitemap = localeOrder.flatMap(([lang]) => [
  '', 'categories/', 'faq/', ...[2,3,4,5].map(page => 'faq/?page='+page),
  'guides/', 'guides/?page=2', 'guides/?page=3',
  ...guides.map(([slug]) => 'guides/'+slug+'/'),
].map(path => `<url><loc>${origin + route(lang,path)}</loc></url>`)).join('');
const main = 'https://www.cnfanssp.com';
const catalog = main + '/AllProducts/';
const featured = main + '/AllProducts/6667.html';
const buy = 'https://joyagoo.com/product?id=7632511460&platform=WEIDIAN';
const categories = ['shoes','hoodies-sweaters','t-shirts','jackets','pants-shorts','headwear','accessories','short-sets','electronics','other-stuff','jersey'];
const decode = text => text.trim().replace(/&(amp|quot|apos|lt|gt|nbsp|#39);/g, (_, key) => ({amp:'&',quot:'"',apos:"'",lt:'<',gt:'>',nbsp:' ','#39':"'"})[key]);

async function source(url) {
  try {
    const response = await fetch(url, {signal: AbortSignal.timeout(7000)});
    return response.ok ? await response.text() : '';
  } catch {
    return '';
  }
}

function parseCatalog(html) {
  return html.split('<div class="product-card glass-card"').slice(1, 13).flatMap(card => {
    const path = card.match(/href="(\/AllProducts\/\d+\.html)"/)?.[1];
    const image = card.match(/data-src="(\/uploads\/[^"<>]+)"/)?.[1];
    const name = card.match(/class="product-name">([^<]+)</)?.[1];
    const price = card.match(/class="product-price">\s*([\d.]+)\s*</)?.[1];
    return path && image && name ? [{path,image,name:decode(name),price}] : [];
  });
}

function parseFeatured(html) {
  const image = html.match(/data-src="(\/uploads\/[^"<>]+)"/)?.[1];
  const name = html.match(/class="product-title">([^<]+)</)?.[1];
  const price = html.match(/class="product-price">\s*([\d.]+)\s*</)?.[1];
  return image && name && html.includes('ID:7632511460') ? {image,name:decode(name),price} : null;
}

function page(lang, items, item, section, slug, pageNumber, measurementId) {
  const [,catalogLabel,categoryLabel,register,heading,intro,placeholder,search,browse,feature,details,buyLabel,products,unavailable,footer,names,language] = locales[lang].map(escape);
  const [faqLabel, guidesLabel] = labels[lang];
  const currentPath = section ? section + '/' + (slug ? slug + '/' : '') : '';
  const categoryLinks = names.split('|').map((name,i)=>`<a href="${main}/${categories[i]}/">${name}</a>`).join('');
  const info = section === 'categories'
    ? {title:categoryLabel,body:`<h1>${categoryLabel}</h1><div class="chips">${categoryLinks}</div>`}
    : section ? editorial(lang, section, slug, pageNumber) : null;
  if (section && !info) return null;
  const money = price => price ? '¥' + escape(price) : '';
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="canonical" href="${origin + route(lang,currentPath) + (pageNumber ? '?page='+(pageNumber+1) : '')}">${measurementId ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${measurementId}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${measurementId}');</script>` : ''}<title>${info ? escape(info.title) : catalogLabel} · JoyaGoo</title><link rel="icon" type="image/webp" href="${icon}">
<style>
:root{color-scheme:light;--ink:#23182e;--muted:#5f506c;--accent:#6029b9;--edge:#e8dff0;--light:#f6f0fd}*{box-sizing:border-box}body{margin:0;background:#fcfaff;color:var(--ink);font:16px/1.5 system-ui,sans-serif}a{color:inherit;text-decoration:none}a:hover{text-decoration:underline}a:focus-visible,select:focus-visible,input:focus-visible,button:focus-visible{outline:3px solid #8255d2;outline-offset:3px}.wrap{width:min(1184px,calc(100% - 48px));margin:auto}header{background:#fff;border-bottom:1px solid var(--edge)}header .wrap{display:flex;align-items:center;justify-content:space-between;min-height:74px;gap:20px}nav,.actions,.links{display:flex;align-items:center;gap:16px;flex-wrap:wrap}.brand{font-size:24px;font-weight:850;letter-spacing:-.06em}.brand strong{color:var(--accent)}nav{font-weight:650;font-size:15px}select,input,button{font:inherit}select{border:1px solid var(--edge);padding:8px;border-radius:8px;background:#fff;color:var(--ink)}.button,button{display:inline-flex;justify-content:center;border-radius:9px;border:1px solid transparent;padding:10px 16px;background:var(--accent);color:#fff;font-weight:700;cursor:pointer}.button.alt{background:#fff;color:var(--accent);border-color:var(--edge)}.hero{margin-top:28px;display:grid;grid-template-columns:1.2fr .8fr;gap:36px;padding:42px;border-radius:24px;background:var(--light);border:1px solid var(--edge);align-items:center}h1,h2,h3,p{margin-top:0}h1{font-size:clamp(2.4rem,5vw,4.65rem);line-height:1;letter-spacing:-.06em;margin-bottom:18px;max-width:12ch}h2{font-size:1.6rem;letter-spacing:-.035em;margin-bottom:14px}.hero p{color:var(--muted);max-width:42ch}.hero form{display:flex;width:min(100%,465px);gap:8px;margin:24px 0 16px}.hero input{width:100%;min-width:0;border:1px solid var(--edge);border-radius:9px;padding:10px 12px}.feature,.card{background:#fff;border:1px solid var(--edge);border-radius:14px;overflow:hidden}.feature img,.card img{display:block;width:100%;aspect-ratio:4/3;object-fit:contain;background:#f5f2f6}.feature img{aspect-ratio:1.9}.feature .body,.card .body{padding:16px}.feature h2{margin:2px 0 8px}.kicker{color:var(--accent);font-size:14px;font-weight:720}.price{color:var(--accent);font-weight:750}.section{margin-block:32px}.chips{display:flex;flex-wrap:wrap;gap:8px}.chips a{border:1px solid var(--edge);background:#fff;border-radius:10px;padding:9px 14px;font-weight:650}.chips a:hover{background:var(--light)}.section-head{display:flex;justify-content:space-between;align-items:baseline;gap:10px}.section-head a,.detail{color:var(--accent);font-weight:700}.grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}.card h3{font-size:1rem;margin-bottom:6px;overflow-wrap:anywhere}.card .body{display:grid;gap:5px}.notice,footer{color:var(--muted)}footer{border-top:1px solid var(--edge);padding:22px 0}@media(max-width:880px){.hero{gap:22px;padding:28px}.grid{grid-template-columns:repeat(3,minmax(0,1fr))}}@media(max-width:620px){.wrap{width:calc(100% - 28px)}header .wrap{flex-wrap:wrap;gap:10px;padding:10px 0}header nav{order:3;width:100%}.actions{gap:6px}.hero{grid-template-columns:1fr;padding:20px;margin-top:15px}.grid{grid-template-columns:repeat(2,minmax(0,1fr))}.card .body{padding:10px}.feature img{max-height:210px}}

.brand{display:inline-flex;align-items:center;gap:8px}.brand img{width:34px;height:34px;border-radius:8px}.brand span{white-space:nowrap}
.editorial-preview{display:grid;grid-template-columns:1fr 1fr;gap:14px}.editorial-preview>section{background:#fff;border:1px solid var(--edge);border-radius:14px;padding:16px}
.editorial-preview ul,.guide-list,.source-list{list-style:none;margin:0;padding:0}.editorial-preview li{border-top:1px solid var(--edge);padding:9px 0}.editorial-preview li a,.related a,.source-list a,.breadcrumb a{color:var(--accent)}
.reading{max-width:760px;padding-block:clamp(22px,5vw,52px);min-height:65vh}.reading h1{max-width:none;font-size:clamp(2rem,5vw,3.4rem);line-height:1.1;margin-bottom:20px}.reading h2{font-size:1.2rem;margin-bottom:5px}.reading article p{margin-bottom:14px}.standfirst,.content-language{color:var(--muted)}.faq-list,.guide-list{display:grid;gap:8px}.faq-list details,.guide-list li{padding:10px 13px;border:1px solid var(--edge);border-radius:10px;background:white}.faq-list details p,.guide-list p{margin:5px 0 0}.faq-list summary{cursor:pointer;font-weight:700}.pagination{gap:6px;margin-top:14px}.pagination a{display:grid;place-items:center;min-width:38px;min-height:38px;border:1px solid var(--edge);border-radius:8px}.pagination [aria-current]{background:var(--accent);color:white}.source-list{display:flex;gap:10px;flex-wrap:wrap;font-size:.9rem}.sources-title{margin-top:16px}.breadcrumb{margin-bottom:8px}
@media(max-width:620px){.editorial-preview{grid-template-columns:1fr}.reading{min-height:0}.reading h1{letter-spacing:-.04em}.reading h2{font-size:1.13rem}.reading{line-height:1.43}.reading article p{margin-bottom:10px}nav{gap:12px}}
</style></head><body>
<header><div class="wrap"><a class="brand" href="${route(lang)}"><img src="${icon}" alt="" width="34" height="34"><span>Joya<strong>Goo</strong></span></a><nav><a href="${catalog}">${catalogLabel}</a><a href="${route(lang,'categories/')}">${categoryLabel}</a><a href="${route(lang,'faq/')}">${faqLabel}</a><a href="${route(lang,'guides/')}">${guidesLabel}</a></nav><div class="actions"><select aria-label="${language}" onchange="location.href=this.value+location.hash">${localeOrder.map(([key,name])=>`<option lang="${key}" value="${route(key,currentPath)+(pageNumber ? '?page='+(pageNumber+1) : '')}" ${key===lang?'selected':''}>${escape(name)}</option>`).join('')}</select><a class="button" href="https://joyagoo.com/register">${register}</a></div></div></header>
${info ? `<main class="wrap reading">${info.body}</main>` : `<main class="wrap"><section class="hero"><div><h1>${heading}</h1><p>${intro}</p><form action="${main}/search.html" method="get"><input type="hidden" name="channelid" value="2"><input name="keywords" required aria-label="${placeholder}" placeholder="${placeholder}"><button>${search}</button></form><a class="button alt" href="${catalog}">${browse}</a></div>
<div class="feature">${item ? `<a href="${featured}"><img src="${main + escape(item.image)}" alt="${escape(item.name)}" fetchpriority="high"></a><div class="body"><div class="kicker">${feature}</div><h2>${escape(item.name)} <span class="price">${money(item.price)}</span></h2><div class="links"><a class="button" href="${buy}">${buyLabel}</a><a class="detail" href="${featured}">${details}</a></div></div>` : `<div class="body"><h2>${feature}</h2><div class="links"><a class="button" href="${buy}">${buyLabel}</a><a class="detail" href="${featured}">${details}</a></div></div>`}</div></section>
<section class="section" id="categories"><h2>${categoryLabel}</h2><div class="chips">${categoryLinks}</div></section>
<section class="section"><div class="section-head"><h2>${products}</h2><a href="${catalog}">${browse}</a></div>${items.length ? `<div class="grid">${items.map(product=>`<article class="card"><a href="${main + product.path}"><img loading="lazy" src="${main + escape(product.image)}" alt="${escape(product.name)}"></a><div class="body"><h3>${escape(product.name)}</h3><span class="price">${money(product.price)}</span><a class="detail" href="${main + product.path}">${details}</a></div></article>`).join('')}</div>` : `<p class="notice"><a href="${catalog}">${unavailable}</a></p>`}</section>${previews(lang)}</main>`}
<footer><div class="wrap">${footer}</div></footer></body></html>`;
}

export default {
  async fetch(request, env = {}) {
    const {pathname,searchParams} = new URL(request.url);
    if (pathname === '/robots.txt') return new Response('User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\n', {headers:{'content-type':'text/plain; charset=utf-8'}});
    if (pathname === '/sitemap.xml') return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+sitemap+'</urlset>', {headers:{'content-type':'application/xml; charset=utf-8'}});
    const matched = pathname.match(/^\/(?:([a-z]{2})\/)?(?:(categories|faq|guides)\/(?:([a-z-]+)\/)?)?$/);
    if (!matched) return new Response(null, {status:404});
    const [,lang='en',section='',slug=''] = matched;
    if (!Object.hasOwn(locales, lang) || (slug && section !== 'guides')) return new Response(null,{status:404});
    const pageNumber = Number(searchParams.get('page') ?? 1) - 1;
    if (!Number.isSafeInteger(pageNumber) || pageNumber < 0) return new Response(null,{status:404});
    const [listing, product] = section ? ['', ''] : await Promise.all([source(catalog), source(featured)]);
    const html = page(lang, parseCatalog(listing), parseFeatured(product), section, slug, pageNumber, /^G-[A-Z0-9]+$/.test(env.GA4_MEASUREMENT_ID ?? '') ? env.GA4_MEASUREMENT_ID : '');
    if (!html) return new Response(null,{status:404});
    return new Response(html, {
      headers: {'content-type':'text/html; charset=utf-8','cache-control':'no-store'},
    });
  },
};
