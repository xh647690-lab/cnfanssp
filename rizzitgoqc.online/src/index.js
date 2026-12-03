import {faqs, guides, sources} from './guides.js';
const site = 'https://rizzitgoqc.online';
const origin = 'https://cnfanssp.com';
const escape = (value) => value.replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const sourceUrl = (path) => {
  const url = new URL(path, origin);
  return ['https://cnfanssp.com','https://www.cnfanssp.com'].includes(url.origin) ? origin + url.pathname + url.search : '';
};
const labels = {
  en: ['Browse products','Categories','Sign up','Find your next pick','Browse listings from CNFansSP and open your picks in RizzitGO.','Search CNFansSP products','Search','Recently added','View all products','View details','Buy on RizzitGO','The catalog is temporarily unavailable. Open CNFansSP to keep browsing.'],
  zh: ['浏览商品','商品分类','注册','发现你的下一件好物','浏览 CNFansSP 商品目录，通过 RizzitGO 选购。','搜索 CNFansSP 商品','搜索','最新商品','查看全部商品','查看详情','前往 RizzitGO 购买','目录暂时无法加载，你可以前往 CNFansSP 继续浏览。'],
  de: ['Produkte','Kategorien','Registrieren','Entdecke neue Produkte','Stöbere im CNFansSP-Katalog und kaufe über RizzitGO ein.','CNFansSP durchsuchen','Suchen','Neu im Katalog','Alle Produkte','Details ansehen','Bei RizzitGO kaufen','Der Katalog ist vorübergehend nicht verfügbar.'],
  es: ['Productos','Categorías','Registrarse','Encuentra tu próximo favorito','Explora el catálogo de CNFansSP y compra a través de RizzitGO.','Buscar en CNFansSP','Buscar','Últimas novedades','Todos los productos','Ver detalles','Comprar en RizzitGO','El catálogo no está disponible temporalmente.']
};
const languageNames = {en:'English',zh:'简体中文',de:'Deutsch',es:'Español'};
function catalogHTML(html, t) {
  const categories = [...html.matchAll(/<a href="([^"]+)" class="category-item[^"]*">\s*[\s\S]*?<h3>([^<]+)<\/h3>/g)]
    .map(([,href,name]) => '<a href="'+escape(sourceUrl(href))+'">'+escape(name)+'</a>').join('');
  const products = [...html.matchAll(/<a href="(\/AllProducts\/\d+\.html)" class="product-image">\s*<img[^>]+data-src="([^"]+)"[^>]*>[\s\S]*?<h3>([^<]+)<\/h3>/g)].slice(0,12)
    .map(([,href,image,name]) => {
      const url = escape(sourceUrl(href));
      const imageUrl = sourceUrl(image);
      const buy = href === '/AllProducts/6667.html' ? '<a class="buy" href="https://rizzitgo.com/detail-page/?goodsId=7632511460&amp;source=3">'+t[10]+'</a>' : '';
      return '<article><a class="photo" href="'+url+'">'+(imageUrl ? '<img loading="lazy" alt="" src="'+escape(imageUrl)+'">' : '')+'</a><div class="info"><h3><a href="'+url+'">'+escape(name)+'</a></h3><a class="detail" href="'+url+'">'+t[9]+'</a>'+buy+'</div></article>';
    }).join('');
  return {categories, products};
}
const ui = {
  en:['Guides','Frequently asked questions','Latest','Educational content is in English.','Page'],
  zh:['购买指南','常见问题','最新','指南和 FAQ 正文为英文。','第'],
  de:['Kaufanleitungen','Häufige Fragen','Aktuell','Die Inhalte sind auf Englisch.','Seite'],
  es:['Guías de compra','Preguntas frecuentes','Últimas publicaciones','El contenido está en inglés.','Página']
};
export default {async fetch(request, env = {}) {
  const url = new URL(request.url);
  if (url.pathname === '/robots.txt') {
    return new Response(`User-agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\n`, {headers:{'Content-Type':'text/plain; charset=utf-8'}});
  }
  if (url.pathname === '/sitemap.xml') {
    const paths = ['/', '/products/', '/categories/', '/faq/', '/faq/?page=2', '/faq/?page=3', '/guides/',
      ...guides.map(([slug]) => '/guides/'+slug+'/'),
      ...Object.keys(labels).filter(code => code !== 'en').flatMap(code => ['', 'products/', 'categories/'].map(path => '/'+code+'/'+path))];
    const entries = paths.map(path => '<url><loc>'+escape(site+path)+'</loc></url>').join('');
    return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+entries+'</urlset>',
      {headers:{'Content-Type':'application/xml; charset=utf-8'}});
  }
  const parts = url.pathname.split('/').filter(Boolean);
  const lang = Object.hasOwn(labels, parts[0]) ? parts.shift() : 'en';
  const section = parts[0] ?? '';
  const guide = section === 'guides' && parts.length === 2 ? guides.find(item => item[0] === parts[1]) : undefined;
  if (!['','products','categories','faq','guides'].includes(section) || (parts.length > 1 && !guide)) {
    return new Response('Not found',{status:404});
  }
  const suffix = parts.length ? parts.join('/')+'/' : '';
  const link = (path = '') => (lang==='en'?'/':'/'+lang+'/')+path;
  const t = labels[lang];
  const words = ui[lang];
  let html = '';
  if (['','products','categories'].includes(section)) try {
    const upstream = await fetch(origin+'/', {signal:AbortSignal.timeout(7000)});
    if (upstream.ok) html = await upstream.text();
  } catch (error) {
    console.warn('CNFansSP catalog fetch failed',error.message);
  }
  const {categories,products} = catalogHTML(html,t);
  const catalog = origin+'/AllProducts/';
  const languageLinks = Object.entries(languageNames).map(([code,name]) =>
    '<a lang="'+code+'" '+(code===lang?'aria-current="page" ':'')+'href="'+(code==='en'?'/':'/'+code+'/')+suffix+'">'+name+'</a>').join('');
  const guideCard = ([slug,title,description]) => `<a class="entry" lang="en" href="${link('guides/'+slug+'/')}"><strong>${title}</strong><span>${description}</span></a>`;
  const faqCard = ([question,,slug], index) => `<a class="entry" lang="en" href="${link('faq/?page='+ (Math.floor(index/8)+1) +'#q'+(index+1))}"><strong>${question}</strong></a>`;
  const headings = {products:t[0],categories:t[1],faq:words[1],guides:words[0]};
  const fallback = `<p>${t[11]} <a href="${catalog}">CNFansSP</a></p>`;
  const productGrid = products ? `<div class="grid">${products}</div>` : fallback;
  const categoryGrid = categories ? `<div class="category">${categories}</div>` : fallback;
  const requestedPage = Number(url.searchParams.get('page'));
  const faqPage = [1,2,3].includes(requestedPage) ? requestedPage : 1;
  const faqStart = (faqPage-1)*8;
  const pagination = [1,2,3].map(number => `<a ${number===faqPage?'aria-current="page"':''} href="${link('faq/?page='+number)}">${words[4]} ${number}</a>`).join('');
  const search = `<form action="${origin}/search.html" method="get"><input type="hidden" name="channelid" value="2"><input type="search" name="keywords" required aria-label="${t[5]}" placeholder="${t[5]}"><button>${t[6]}</button></form>`;
  const listHeading = (title,url,label) => `<div class="section-title"><h2>${title}</h2><a href="${url}">${label}</a></div>`;
  const home = `<div class="hero"><small>RizzitGO Spreadsheet</small><h1>${t[3]}</h1><p>${t[4]}</p>${search}</div>
    <section>${listHeading(t[1],link('categories/'),t[1])}${categoryGrid}</section>
    <section class="home-products">${listHeading(t[7],link('products/'),t[8])}${productGrid}</section>
    <section>${listHeading(words[1],link('faq/'),'FAQ')}<div class="entries">${faqs.slice(0,3).map(faqCard).join('')}</div></section>
    <section>${listHeading(words[0],link('guides/'),words[0])}<div class="entries">${guides.slice(0,3).map(guideCard).join('')}</div></section>`;
  const pages = {
    products:`<div class="hero"><h1>${t[0]}</h1>${search}</div>${productGrid}<p><a class="button" href="${catalog}">${t[8]}</a></p>`,
    categories:`<div class="hero"><h1>${t[1]}</h1></div>${categoryGrid}`,
    faq:`<h1>${words[1]}</h1>${lang==='en'?'':`<p>${words[3]}</p>`}<div class="questions" lang="en">${faqs.slice(faqStart,faqStart+8).map(([question,answer,slug],index) => `<article id="q${faqStart+index+1}"><h2>${question}</h2><p>${answer} <a href="${link('guides/'+slug+'/')}">Read the guide</a></p></article>`).join('')}</div><div class="pagination">${pagination}</div>`,
    guides:`<h1>${words[0]}</h1>${lang==='en'?'':`<p>${words[3]}</p>`}<div class="entries guide-index">${guides.map(guideCard).join('')}</div>`
  };
  const article = guide ? `<div class="reading" lang="en"><a href="${link('guides/')}">${words[0]}</a><h1>${guide[1]}</h1><p class="intro">${guide[2]}</p>${guide[4].map(([title,body])=>`<section><h2>${title}</h2><p>${body}</p></section>`).join('')}<section><h2>Sources</h2><ul>${guide[3].split(' ').map(key=>`<li><a href="${sources[key][1]}">${sources[key][0]}</a></li>`).join('')}</ul></section></div>` : '';
  const canonical = site + (lang !== 'en' && ['guides','faq'].includes(section) ? '/'+suffix : link(suffix))
    + (section === 'faq' && faqPage > 1 ? '?page='+faqPage : '');
  const verification = [ ['google-site-verification', env.GSC_VERIFICATION], ['msvalidate.01', env.BING_VERIFICATION] ]
    .filter(([,value]) => typeof value === 'string' && /^[A-Za-z0-9_-]+$/.test(value))
    .map(([name,value]) => `<meta name="${name}" content="${value}">`).join('');
  const measurementId = env.GA_MEASUREMENT_ID;
  const analytics = /^G-[A-Z0-9]+$/.test(measurementId ?? '') && url.origin === site
    ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${measurementId}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${measurementId}');</script>` : '';
  return new Response(`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="canonical" href="${canonical}">${verification}${analytics}<link rel="icon" href="https://rizzitgo.com/favicon.png"><title>${guide?.[1] || headings[section] || "RizzitGO Spreadsheet"}</title><meta name="description" content="${escape(guide?.[2] || t[4])}"><style>
  :root{color-scheme:light;font-family:system-ui,sans-serif;color:#1c2330;background:#f6f7f2;--accent:#d6fe69;--ink:#171e1a}
  *{box-sizing:border-box}body{margin:0}a{color:inherit;text-decoration:none}a:hover{text-decoration:underline}header,footer{background:white}nav,.wrap{width:min(1120px,calc(100% - 40px));margin:auto}nav{display:flex;align-items:center;gap:22px;min-height:72px;flex-wrap:wrap;padding:10px 0}.brand{font-size:1.35rem;font-weight:900;letter-spacing:-.06em;margin-right:auto}.brand span{color:#466621}.button,button{display:inline-block;background:var(--accent);color:var(--ink);border:0;border-radius:10px;padding:.7rem 1rem;font:inherit;font-weight:750;cursor:pointer}
  details{position:relative}summary{cursor:pointer}.languages{position:absolute;right:0;top:130%;background:white;min-width:140px;box-shadow:0 8px 30px #0002;z-index:2;border-radius:10px;padding:8px}.languages a{display:block;padding:8px}.languages [aria-current]{font-weight:bold}
  .hero{margin:30px 0 32px;background:#202b23;color:white;border-radius:26px;padding:clamp(26px,6vw,72px)}.hero small{color:var(--accent);font-size:.95rem;font-weight:720}.hero h1{font-size:clamp(2rem,6vw,4.5rem);line-height:1;letter-spacing:-.055em;margin:.6rem 0 1rem}.hero p{color:#d6ded5;line-height:1.5}.hero form{display:flex;gap:8px;max-width:620px;margin-top:25px}.hero input{width:100%;min-width:0;border:1px solid #d8e0d4;border-radius:10px;font:inherit;padding:12px}.category{display:flex;gap:8px;flex-wrap:wrap}.category a{background:white;border:1px solid #e1e5dd;border-radius:999px;padding:.55rem .85rem}
  section{margin:30px 0}.section-title{display:flex;justify-content:space-between;gap:12px;align-items:baseline}.section-title a,.detail,.buy{color:#34581e;font-weight:700}.grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}article{background:white;border:1px solid #e1e5dd;border-radius:16px;overflow:hidden}.photo{display:block;aspect-ratio:1;background:#ecefe7}.photo img{display:block;width:100%;height:100%;object-fit:contain}.info{padding:14px}.info h3{margin:0 0 8px;font-size:1rem;overflow-wrap:anywhere}.buy{display:block;margin-top:6px}footer{padding:24px 0;color:#455346}footer a{text-decoration:underline}
  .brand img{width:110px;height:56px;display:block;object-fit:contain}.toplinks{display:flex;gap:16px;flex-wrap:wrap}.entry{display:flex;flex-direction:column;gap:.35rem;padding:14px;border:1px solid #e1e5dd;border-radius:12px;background:#fff}.entry span{color:#4e584d;font-size:.9rem}.entries{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.questions article{padding:12px 15px;margin:8px 0}.questions h2{font-size:1rem;margin:0 0 .3rem}.questions p{margin:0;line-height:1.45}.questions a,.reading a{text-decoration:underline;color:#34581e}.pagination{display:flex;gap:16px;margin:20px 0}.pagination [aria-current]{font-weight:bold;text-decoration:underline}.reading{max-width:700px;margin:25px auto}.reading p{line-height:1.6}.reading h2{font-size:1.25rem}.reading ul{padding-left:1.2rem}.intro{color:#4e584d}.wrap{padding-bottom:12px}
  @media(max-width:750px){.grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.home-products article:nth-child(n+5){display:none}nav{gap:10px}.toplinks{order:5;width:100%;justify-content:space-between;font-size:.88rem;padding-bottom:5px}.brand img{width:95px;height:42px}.wrap,nav{width:calc(100% - 28px)}.hero{margin:14px 0 20px;padding:22px}.hero h1{margin:.45rem 0;font-size:2rem}.category{gap:5px}.category a{padding:.35rem .65rem;font-size:.88rem}.entries{grid-template-columns:1fr;gap:6px}.entry{padding:10px 12px}section{margin:16px 0}.photo{aspect-ratio:1.15}}
  </style></head><body><header><nav aria-label="RizzitGO"><a class="brand" href="${link()}"><img src="https://cdn.rizzitgoo.com/commons/logo.png" alt="RizzitGO"></a><div class="toplinks"><a href="${link('products/')}">${t[0]}</a><a href="${link('categories/')}">${t[1]}</a><a href="${link('faq/')}">FAQ</a><a href="${link('guides/')}">${words[0]}</a></div><details><summary>${languageNames[lang]}</summary><div class="languages">${languageLinks}</div></details><a class="button" href="https://rizzitgo.com/">${t[2]}</a></nav></header><main class="wrap">${article || (section ? pages[section] : home)}</main><footer><div class="wrap">RizzitGO Spreadsheet · <a href="${origin}">CNFansSP</a></div></footer></body></html>`,{headers:{'Content-Type':'text/html; charset=utf-8'}});
}};
