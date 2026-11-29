import { articles, faqs, sources } from './editorial.js';

const origin = 'https://www.cnfanssp.com'
const catalog = origin + '/AllProducts/'
const categories = [
  ['All', '全部', 'Todo', '/AllProducts/'],
  ['Shoes', '鞋履', 'Calzado', '/shoes/'],
  ['Hoodies & sweaters', '卫衣与针织', 'Sudaderas', '/hoodies-sweaters/'],
  ['T-shirts', 'T 恤', 'Camisetas', '/t-shirts/'],
  ['Jackets', '外套', 'Chaquetas', '/jackets/'],
  ['Pants & shorts', '裤装', 'Pantalones', '/pants-shorts/'],
  ['Accessories', '配饰', 'Accesorios', '/accessories/'],
  ['Headwear', '帽饰', 'Gorras', '/headwear/'],
  ['Electronics', '电子产品', 'Electrónica', '/electronics/'],
  ['Other', '其他', 'Otros', '/other-stuff/'],
  ['Jerseys', '球衣', 'Equipaciones', '/Jersey/'],
]

const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
})[char])
const plain = value => value.replace(/<[^>]*>/g, '').replaceAll('&amp;', '&').trim()
const itemPath = /\/AllProducts\/\d+\.html/i
const attrs = (html, name) => html.match(new RegExp('\\b' + name + '\\s*=\\s*["\']([^"\']+)["\']', 'i'))?.[1]
function imageIn(html) {
  const tag = html.match(/<img\b[^>]*>/i)?.[0]
  if (!tag) return ''
  const src = attrs(tag, 'data-src') || attrs(tag, 'data-original') || attrs(tag, 'src')
  if (!src) return ''
  try {
    const url = new URL(src, origin)
    return url.protocol === 'https:' && ['cnfanssp.com', 'www.cnfanssp.com'].includes(url.hostname) ? url.href : ''
  } catch { return '' }
}

async function loadPage(path) {
  const response = await fetch(origin + path, {signal: AbortSignal.timeout(6500), cf:{cacheTtl:120}})
  if (!response.ok) throw new Error('Catalog unavailable')
  return response.text()
}

function readProducts(html) {
  const result = new Map()
  const cards = html.split(/<div\b[^>]*\bclass=["'][^"']*\bproduct-card\b[^"']*["'][^>]*>/gi).slice(1)
  for (const card of cards) {
    const path = card.match(itemPath)?.[0]
    const heading = card.match(/<h[2-5]\b[^>]*>([\s\S]*?)<\/h[2-5]>/i)?.[1]
    const price = card.match(/<[^>]*class=["'][^"']*\bproduct-price\b[^"']*["'][^>]*>([\s\S]*?)<\//i)?.[1]
    if (path && heading && !result.has(path)) {
      result.set(path, {path, name: plain(heading), photo: imageIn(card), price: price ? plain(price) : ''})
    }
  }
  return [...result.values()]
}

const locales = {
  en: ['English','Superbuy Spreadsheet','Browse the cnfanssp catalog and check product details at the source.','Search products','Search','Create account','Latest products','Open catalog','View product','Catalog unavailable. Open cnfanssp to browse.','Independent Superbuy shopping guide','Categories'],
  es: ['Español','Catálogo Superbuy','Explora el catálogo de cnfanssp y consulta los productos en su página original.','Buscar productos','Buscar','Crear cuenta','Últimos productos','Abrir catálogo','Ver producto','No se pudo cargar el catálogo. Visita cnfanssp.','Guía independiente de Superbuy','Categorías'],
  zh: ['简体中文','Superbuy 商品目录','浏览 cnfanssp 的商品，前往主站查看详情。','搜索商品','搜索','注册账号','最新商品','打开主站目录','查看商品','暂时无法加载商品，请前往 cnfanssp 浏览。','独立 Superbuy 选购导航','商品分类'],
  fr: ['Français','Catalogue Superbuy','Parcourez le catalogue cnfanssp et consultez les fiches à la source.','Rechercher des produits','Rechercher','Créer un compte','Derniers produits','Ouvrir le catalogue','Voir le produit','Catalogue indisponible. Rendez-vous sur cnfanssp.','Guide indépendant Superbuy','Catégories']
};
const languagePath = lang => lang === 'en' ? '/' : '/' + lang + '/';
const css = `
*{box-sizing:border-box}body{margin:0;background:#f5f7fb;color:#161b31;font:16px system-ui,sans-serif}a{color:inherit;text-decoration:none}a:hover{text-decoration:underline}a:focus-visible,input:focus-visible,button:focus-visible,select:focus-visible{outline:3px solid #8c80ff;outline-offset:3px}.wrap{width:min(1180px,calc(100% - 36px));margin:auto}header{background:#fff;border-bottom:1px solid #e0e5ee}.nav{min-height:70px;display:flex;align-items:center;justify-content:space-between;gap:14px}.brand{font-weight:850;font-size:23px;letter-spacing:-.06em}.brand span{color:#5240d3}.actions{display:flex;gap:10px}select,input,button{font:inherit}select,.cta,button{border:1px solid #dce0ee;border-radius:9px;padding:9px 12px;background:white;color:#161b31}.cta,button{background:#5441d6;color:white;border-color:#5441d6;font-weight:700;cursor:pointer}.hero{margin:26px 0 20px;padding:56px 48px;border-radius:24px;background:radial-gradient(ellipse at 100% 0%,#503ab7,transparent 64%),#20184b;color:#fff}.hero h1{font-size:clamp(40px,7vw,76px);letter-spacing:-.065em;line-height:1;margin:0 0 16px}.hero p{color:#e0dafa;margin:0 0 25px}.search{display:flex;gap:8px;max-width:560px}.search input{flex:1;min-width:0;border-radius:9px;border:0;padding:12px}.categories{display:flex;flex-wrap:wrap;gap:8px}.categories a{background:white;border:1px solid #dfe3ee;padding:7px 12px;border-radius:999px;font-size:14px}.section{display:flex;justify-content:space-between;align-items:center;gap:12px;margin:26px 0 13px}.section h2{margin:0;letter-spacing:-.035em}.section a{color:#4934c3;font-weight:700}.grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}.card,.status{background:white;border:1px solid #e0e5ef;border-radius:14px;overflow:hidden}.card img{display:block;width:100%;aspect-ratio:4/3;object-fit:contain;background:#eef0f6}.card div,.status{padding:15px}.card h3{margin:0 0 4px}.card small,.buy{color:#5742ce;font-size:14px}.card>a:first-child{display:block}.buy{display:block;margin:0 15px 13px;font-weight:700}footer{border-top:1px solid #e0e5ef;margin-top:30px;padding:20px 0;color:#4d5874}@media(max-width:650px){.hero{padding:32px 19px;margin-top:14px}.grid{grid-template-columns:repeat(2,minmax(0,1fr))}.nav{min-height:62px}.section h2{font-size:20px}.cta,select{font-size:14px}}
`;
const navigation = {
  en: ['Home','Spreadsheet','Categories','FAQ','Guides','Page','Articles and answers are in English.','Sources','Read all','Previous','Next'],
  es: ['Inicio','Catálogo','Categorías','Preguntas','Guías','Página','Los artículos y las respuestas están en inglés.','Fuentes','Ver todo','Anterior','Siguiente'],
  zh: ['首页','商品目录','商品分类','常见问题','选购指南','第','文章与问答正文提供英文版。','参考资料','查看全部','上一页','下一页'],
  fr: ['Accueil','Catalogue','Catégories','FAQ','Guides','Page','Les articles et les réponses sont en anglais.','Sources','Tout voir','Précédent','Suivant']
};
const french = ['Tout','Chaussures','Sweats et pulls','T-shirts','Vestes','Pantalons et shorts','Accessoires','Chapeaux','Électronique','Autres','Maillots'];
const paths = ['', 'spreadsheet/', 'categories/', 'faq/', 'guides/'];
const officialLogo = 'https://cdn.superbuy.com/starit-superbuy/dist/img/homepage-v2/brand/logo-artwork.svg';
const buyLabel = {en:'Buy on Superbuy',zh:'前往 Superbuy 购买',es:'Comprar en Superbuy',fr:'Acheter sur Superbuy'};
const officialFavicon = 'https://cdn.superbuy.com/starit-superbuy/dist/img/favicon/favicon-32x32.png';
const readingCss = `
.brand{display:flex;align-items:center;gap:8px;white-space:nowrap}.brand img{width:105px;height:32px;object-fit:contain}.brand .brand-mark{width:28px;height:28px}.top-links{display:flex;flex-wrap:wrap;gap:14px;font-size:14px;font-weight:650}.top-links [aria-current]{color:#4934c3;text-decoration:underline;text-underline-offset:5px}.reading{max-width:750px;margin:30px auto}.reading h1{font-size:clamp(30px,5vw,48px);line-height:1.08;letter-spacing:-.045em;margin:0 0 12px}.reading p{line-height:1.55}.reading h2{font-size:21px;margin:20px 0 6px}.reading h2+p{margin:0 0 12px}.list{display:grid;gap:8px}.tile,details{display:block;padding:12px 14px;background:white;border:1px solid #e0e5ef;border-radius:12px}.tile small{display:block;color:#4d5874;margin-top:5px;font-size:14px}.tile strong{line-height:1.3}summary{cursor:pointer;font-weight:700}.teasers{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.pager,.sources{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:18px 0}.pager a,.pager span,.sources a{padding:7px 11px;border:1px solid #e0e5ef;background:white;border-radius:8px;font-size:14px}.pager [aria-current]{background:#20184b;color:white}.sources a{color:#4934c3}.notice{color:#4d5874;font-size:14px}.localized-nav{max-width:145px}
@media(max-width:780px){.nav{flex-wrap:wrap;padding:10px 0;gap:9px}.top-links{order:3;flex-basis:100%;gap:8px 15px}.reading{margin:22px auto}.reading h2{font-size:19px}}@media(max-width:650px){.teasers{grid-template-columns:1fr}.grid.home .card:nth-child(n+5){display:none}.brand{font-size:18px}.brand img{width:78px;height:26px}.localized-nav{max-width:95px}.actions{gap:5px}.cta,select{padding:7px 8px}.reading p{margin:8px 0 12px}.hero h1{font-size:36px}footer{margin-top:22px;padding:16px 0}}
`;
const heading = (title, body) => `<section class="reading"><h1>${title}</h1>${body}</section>`;
const linkTo = (lang, path = '') => languagePath(lang) + path;
const sourceLink = key => `<a href="${sources[key][1]}">${sources[key][0]}</a>`;

function pager(lang, path, current, count, label) {
  return `<nav class="pager" aria-label="${label}">${Array.from({length:count}, (_, i) => {
    const page = i + 1;
    return page === current ? `<span aria-current="page">${page}</span>`
      : `<a href="${linkTo(lang,path)}${page === 1 ? '' : '?page=' + page}">${page}</a>`;
  }).join('')}</nav>`;
}

function tiles(items, href, showDescription = true) {
  return items.map((item,i) => `<a class="tile" href="${href(item,i)}"><strong>${item[1]}</strong>${showDescription ? `<small>${item[2]}</small>` : ''}</a>`).join('');
}

function sections(lang, labels) {
  const faqItems = faqs.slice(0,3).map((item,i) => [i + 1,item[0]]);
  return [[labels[3], 'faq/', tiles(faqItems,item => linkTo(lang,'faq/') + '#faq-' + item[0],false)],
    [labels[4], 'guides/', tiles(articles.slice(0,3),item => linkTo(lang,'guides/' + item[0] + '/'))]]
    .map(([title,path,body]) => `<section><div class="section"><h2>${title}</h2><a href="${linkTo(lang,path)}">${labels[8]}</a></div><div class="teasers">${body}</div></section>`).join('');
}

function renderEditorial(lang, path, page) {
  const labels = navigation[lang];
  const notice = lang === 'en' ? '' : `<p class="notice">${labels[6]}</p>`;
  if (path === 'faq/') {
    const start = (page - 1) * 6;
    const items = faqs.slice(start,start + 6).map(([question,answer,source],i) =>
      `<details id="faq-${start + i + 1}"${i === 0 ? ' open' : ''}><summary lang="en">${question}</summary><p lang="en">${answer}</p>${sourceLink(source)}</details>`).join('');
    return heading(labels[3], notice + `<div class="list">${items}</div>` + pager(lang,path,page,4,labels[5]));
  }
  if (path === 'guides/') {
    const items = tiles(articles.slice((page - 1) * 5,page * 5),item => linkTo(lang,'guides/' + item[0] + '/'));
    return heading(labels[4],notice + `<div class="list" lang="en">${items}</div>` + pager(lang,path,page,2,labels[5]));
  }
  const index = articles.findIndex(item => path === 'guides/' + item[0] + '/');
  if (index < 0) return '';
  const [,title,intro,primary,secondary,parts] = articles[index];
  const neighbors = [[articles[index - 1],labels[9]],[articles[index + 1],labels[10]]].filter(([item]) => item)
    .map(([item,label]) => `<a href="${linkTo(lang,'guides/' + item[0] + '/')}">${label}</a>`).join('');
  return `<section class="reading"><a href="${linkTo(lang,'guides/')}">${labels[4]}</a><article lang="en"><h1>${title}</h1><p>${intro}</p>${parts.map(([subtitle,body]) => `<h2>${subtitle}</h2><p>${body}</p>`).join('')}</article><div class="sources" aria-label="${labels[7]}">${sourceLink(primary)}${sourceLink(secondary)}</div><nav class="pager">${neighbors}</nav></section>`;
}

export default {async fetch(request) {
  const url = new URL(request.url);
  const site = 'https://superbuy.my.id';
  if (url.pathname === '/robots.txt') {
    return new Response('User-agent: *\nAllow: /\nSitemap: ' + site + '/sitemap.xml\n', {
      headers: {'content-type':'text/plain;charset=utf-8'}
    });
  }
  if (url.pathname === '/sitemap.xml') {
    const allPaths = [...paths, ...articles.map(([slug]) => 'guides/' + slug + '/'), 'faq/?page=2', 'faq/?page=3', 'faq/?page=4', 'guides/?page=2'];
    const entries = Object.keys(locales).flatMap(lang => allPaths.map(path => '<url><loc>' + site + linkTo(lang,path) + '</loc></url>'));
    return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + entries.join('') + '</urlset>', {
      headers: {'content-type':'application/xml;charset=utf-8'}
    });
  }

  const [,segment] = url.pathname.split('/');
  const lang = segment && segment !== 'en' && Object.hasOwn(locales,segment) ? segment : 'en';
  const path = url.pathname.slice(languagePath(lang).length);
  const [language,title,description,placeholder,search,register,latest,browse,view,failed,footer,categoryLabel] = locales[lang];
  const labels = navigation[lang];
  const count = path === 'faq/' ? 4 : path === 'guides/' ? 2 : 1;
  const page = Math.min(count,Math.max(1,parseInt(url.searchParams.get('page'),10) || 1));
  const filters = categories.map(([en,zh,es,category],i) => `<a href="${origin + category}">${({zh,es,fr:french[i]})[lang] || en}</a>`).join('');
  const categoryNav = `<nav class="categories" aria-label="${categoryLabel}">${filters}</nav>`;
  const searchForm = `<form class="search" action="${origin}/search.html" method="get"><input type="hidden" name="channelid" value="2"><input type="search" name="keywords" aria-label="${placeholder}" placeholder="${placeholder}" maxlength="200" required><button>${search}</button></form>`;
  let content = '';
  if (path === '' || path === 'spreadsheet/') {
    let products = [];
    try { products = readProducts(await loadPage('/AllProducts/')).slice(0,8); } catch {}
    const cards = products.map(({path,name,photo,price}) => `<article class="card"><a href="${origin + path}">${photo ? `<img src="${escape(photo)}" alt="" loading="lazy">` : ''}<div><h3>${escape(name)}</h3>${price ? `<p>¥${escape(price)}</p>` : ''}<small>${view}</small></div></a>${path.toLowerCase() === "/allproducts/6667.html" ? `<a class="buy" href="https://www.superbuy.com/en/page/buy/?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7632511460">${buyLabel[lang]}</a>` : ""}</article>`).join('');
    const productGrid = `<div class="section"><h2>${latest}</h2><a href="${catalog}">${browse}</a></div>${cards ? `<div class="grid ${path ? '' : 'home'}">${cards}</div>` : `<div class="status"><a href="${catalog}">${failed}</a></div>`}`;
    content = `<section class="hero"><h1>${path ? labels[1] : title}</h1><p>${description}</p>${searchForm}</section>${categoryNav}${productGrid}${path ? '' : sections(lang,labels)}`;
  } else if (path === 'categories/') {
    content = heading(labels[2],categoryNav);
  } else {
    content = renderEditorial(lang,path,page);
  }
  if (!content) return new Response('Not found',{status:404});
  const pageTitle = articles.find(item => path === 'guides/' + item[0] + '/')?.[1] || (path ? labels[paths.indexOf(path)] + ' | Superbuy Spreadsheet' : title);
  const langURL = key => linkTo(key,path) + (page > 1 ? '?page=' + page : '');
  const menu = paths.map((item,i) => `<a href="${linkTo(lang,item)}"${path === item || (item === 'guides/' && path.startsWith(item)) ? ' aria-current="page"' : ''}>${labels[i]}</a>`).join('');
  return new Response(`<!doctype html><html lang="${lang === 'zh' ? 'zh-CN' : lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="${escape(description)}"><title>${escape(pageTitle)}</title><link rel="canonical" href="${site + langURL(lang)}"><link rel="icon" href="${officialFavicon}"><style>${css}${readingCss}</style>${Object.keys(locales).map(key=>`<link rel="alternate" hreflang="${key === 'zh' ? 'zh-CN' : key}" href="${langURL(key)}">`).join('')}</head><body><header><div class="wrap nav"><a class="brand" href="${languagePath(lang)}"><img class="brand-mark" src="https://cdn.superbuy.com/starit-superbuy/dist/img/homepage-v2/brand/dino-mark.png" alt=""><img src="${officialLogo}" alt="Superbuy"></a><nav class="top-links">${menu}</nav><div class="actions"><select class="localized-nav" aria-label="${language}" onchange="location.href=this.value">${Object.entries(locales).map(([key, labels]) => `<option value="${langURL(key)}" ${key===lang?'selected':''}>${labels[0]}</option>`).join('')}</select><a class="cta" href="https://login.superbuy.com/en/page/login/?type=register">${register}</a></div></div></header><main class="wrap">${content}</main><footer><div class="wrap">${footer} · <a href="${origin}">cnfanssp</a></div></footer><script>function openQuestion(){const entry=document.getElementById(location.hash.slice(1));if(entry instanceof HTMLDetailsElement)entry.open=true}addEventListener('hashchange',openQuestion);openQuestion()</script></body></html>`,{headers:{'content-type':'text/html;charset=utf-8'}});
}};
