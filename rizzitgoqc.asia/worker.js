import { guides, faqs } from './guides.js';
const origin = 'https://www.cnfanssp.com';
const domain = 'https://rizzitgoqc.asia';
const agent = 'https://rizzitgo.com/';
const copy = {
  en: ['English','Find your next pick.','Browse the CNFansSP catalog and open your finds in RizzitGO.','Search products','Search','Categories','Latest products','All products','Sign up','Buy on RizzitGO','Catalog temporarily unavailable. Open CNFansSP to browse.'],
  zh: ['简体中文','发现你的下一件好物。','浏览 CNFansSP 商品目录，通过 RizzitGO 打开购买链接。','搜索商品','搜索','商品分类','最新商品','全部商品','注册','在 RizzitGO 购买','目录暂时无法加载，可前往 CNFansSP 浏览。'],
  de: ['Deutsch','Finde dein nächstes Lieblingsstück.','Durchsuche den CNFansSP-Katalog und öffne deine Funde in RizzitGO.','Produkte suchen','Suchen','Kategorien','Neueste Produkte','Alle Produkte','Registrieren','Bei RizzitGO kaufen','Der Katalog ist vorübergehend nicht verfügbar.'],
  es: ['Español','Encuentra tu próximo favorito.','Explora el catálogo de CNFansSP y abre tus hallazgos en RizzitGO.','Buscar productos','Buscar','Categorías','Últimos productos','Todos los productos','Registrarse','Comprar en RizzitGO','El catálogo no está disponible temporalmente.'],
  fr: ['Français','Trouvez votre prochain coup de cœur.','Parcourez le catalogue CNFansSP et ouvrez vos trouvailles dans RizzitGO.','Rechercher des produits','Rechercher','Catégories','Derniers produits','Tous les produits','Inscription','Acheter sur RizzitGO','Le catalogue est temporairement indisponible.']
};

const escape = value => value.replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
function sourceUrl(path) {
  const url = new URL(path, origin);
  return url.origin === origin ? escape(url.href) : null;
}

export default {
  async fetch(request, env = {}) {
    const url = new URL(request.url);
    const isProduction = url.origin === domain;
    if (url.pathname === '/robots.txt') {
      return new Response(isProduction ? 'User-agent: *\nAllow: /\nSitemap: '+domain+'/sitemap.xml\n' : 'User-agent: *\nDisallow: /\n', {headers:{'content-type':'text/plain; charset=utf-8'}});
    }
    if (url.pathname === '/sitemap.xml') {
      const pages = ['', 'categories/', 'faq/', 'guides/', ...guides.map(item => 'guides/'+item[0]+'/')];
      const languages = ['', 'zh/'];
      const locations = languages.flatMap(language => pages.map(path => '<url><loc>'+domain+'/'+language+path+'</loc></url>'));
      return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+locations.join('')+'</urlset>', {headers:{'content-type':'application/xml; charset=utf-8'}});
    }
    const parts = url.pathname.split('/').filter(Boolean);
    const lang = Object.hasOwn(copy, parts[0]) ? parts.shift() : 'en';
    const [section, slug, extra] = parts;
    const base = lang === 'en' ? '/' : '/' + lang + '/';
    const chinese = lang === 'zh';
    const labels = {
      en:['Home','FAQ','Guides','Source','Previous','Next'],
      zh:['首页','常见问题','购物指南','资料来源','上一页','下一页'],
      de:['Startseite','FAQ','Kaufratgeber','Quelle','Zurück','Weiter'],
      es:['Inicio','Preguntas frecuentes','Guías','Fuente','Anterior','Siguiente'],
      fr:['Accueil','Questions fréquentes','Guides','Source','Précédent','Suivant']
    }[lang];
    const [homeLabel, faqLabel, guidesLabel, sourceLabel, previous, next] = labels;
    const guide = section === 'guides' && slug && guides.find(item => item[0] === slug);
    if (extra || (section && !['categories','faq','guides'].includes(section)) || (slug && !guide)) {
      return new Response('Not found', {status:404});
    }
    const guideName = item => item[chinese ? 2 : 1];
    const faqName = item => item[chinese ? 1 : 0];
    const linkCard = (href, label) => '<a class="editorial-card" href="'+href+'">'+escape(label)+'</a>';
    const sourceLink = href => '<a class="source" href="'+escape(href)+'">'+sourceLabel+'</a>';
    function paginate(items, size) {
      const last = Math.ceil(items.length / size);
      const page = Math.min(last, Math.max(1, Number.parseInt(url.searchParams.get('page'), 10) || 1));
      const pager = '<nav class="pager" aria-label="Pagination">'+
        (page > 1 ? '<a href="?page='+(page-1)+'">'+previous+'</a>' : '')+
        '<span>'+page+' / '+last+'</span>'+
        (page < last ? '<a href="?page='+(page+1)+'">'+next+'</a>' : '')+'</nav>';
      return [items.slice((page-1)*size,page*size), pager];
    }
    const recentGuides = guides.slice(0,3).map(item => linkCard(base+'guides/'+item[0]+'/',guideName(item))).join('');
    const recentFaqs = faqs.slice(0,3).map((item,index) => linkCard(base+'faq/?page=1#faq-'+index,faqName(item))).join('');
    const homeExtras = '<section><div class="section-head"><h2>'+faqLabel+'</h2><a href="'+base+'faq/">'+faqLabel+'</a></div><div class="editorial">'+recentFaqs+'</div></section>'+
      '<section><div class="section-head"><h2>'+guidesLabel+'</h2><a href="'+base+'guides/">'+guidesLabel+'</a></div><div class="editorial">'+recentGuides+'</div></section>';
    let inner = '';
    let pageTitle = 'RizzitGO Spreadsheet';
    if (section === 'faq') {
      const [items, pager] = paginate(faqs, 6);
      pageTitle = faqLabel;
      inner = '<div class="editorial">'+items.map(item => '<div class="editorial-card" id="faq-'+faqs.indexOf(item)+'"><h2>'+escape(faqName(item))+'</h2><p>'+escape(item[chinese ? 3 : 2])+'</p>'+sourceLink(item[4])+'</div>').join('')+'</div>'+pager;
    } else if (section === 'guides') {
      pageTitle = guide ? guideName(guide) : guidesLabel;
      if (guide) {
        inner = '<div class="guide"><ol>'+guide[chinese ? 5 : 4].split('|').map(paragraph => '<li>'+escape(paragraph)+'</li>').join('')+'</ol>'+sourceLink(guide[3])+'</div>';
      } else {
        const [items, pager] = paginate(guides, 5);
        inner = '<div class="editorial">'+items.map(item => linkCard(base+'guides/'+item[0]+'/', guideName(item))).join('')+'</div>'+pager;
      }
    }
    const [language, title, intro, placeholder, search, categories, latest, all, signup, buy, unavailable] = copy[lang];
    let categoryLinks = '';
    let cards = '';
    if (!section || section === 'categories') try {
      const response = await fetch(origin, {signal: AbortSignal.timeout(5500)});
      if (!response.ok) throw new Error('CNFansSP unavailable');
      const source = await response.text();
      categoryLinks = Array.from(source.matchAll(/<a href="([^"]+)" class="category-item[^"]*">[\s\S]*?<h3>([^<]+)<\/h3>/g), ([, path, name]) => {
        const href = sourceUrl(path);
        return href ? '<a href="'+href+'">'+escape(name)+'</a>' : '';
      }).join('');
      cards = Array.from(source.matchAll(/<a href="([^"]+)" class="product-image">\s*<img[^>]+data-src="([^"]+)" alt="([^"]+)"/g)).slice(0,12).map(([, path,image,name], index) => {
        const href = sourceUrl(path);
        const photo = sourceUrl(image);
        if (!href || !photo) return '';
        const purchase = path === '/AllProducts/6667.html' ? '<a class="buy" href="'+agent+'detail-page/?goodsId=7632511460&amp;source=3">'+buy+'</a>' : '';
        return '<article><a href="'+href+'"><img loading="'+(index < 4 ? 'eager' : 'lazy')+'" src="'+photo+'" alt=""><h3>'+escape(name)+'</h3></a>'+purchase+'</article>';
      }).join('');
    } catch (error) {
      console.error('CNFansSP catalog fetch failed', error.message);
    }
    const suffix = parts.length ? parts.join('/') + '/' : '';
    const query = escape(url.search);
    const options = Object.entries(copy).map(([code, words]) => '<option value="/'+(code==='en'?'':code+'/')+suffix+query+'" '+(code===lang?'selected':'')+'>'+words[0]+' · '+code.toUpperCase()+'</option>').join('');
    const categoryBlock = '<div class="categories">'+(categoryLinks || '<a href="'+origin+'/AllProducts/">'+all+'</a>')+'</div>';
    if (section === 'categories') {
      pageTitle = categories;
      inner = categoryBlock;
    }
    const content = section ? '<section class="inner"><h1>'+escape(pageTitle)+'</h1>'+inner+'</section>' : `<section class="hero"><h1>${title}</h1><p>${intro}</p><form class="search" action="${origin}/search.html" method="get"><input type="hidden" name="channelid" value="2"><input type="search" aria-label="${placeholder}" name="keywords" placeholder="${placeholder}" required><button>${search}</button></form></section>
    <section><div class="section-head"><h2>${categories}</h2><a href="${base}categories/">${categories}</a></div>${categoryBlock}</section>
    <section><div class="section-head"><h2>${latest}</h2><a href="${origin}/AllProducts/">${all}</a></div>${cards ? '<div class="grid">'+cards+'</div>' : '<p>'+unavailable+'</p>'}</section>${homeExtras}`;
    const description = escape(guide ? guide[chinese ? 5 : 4].split('|')[0] : intro);
    const canonical = domain + base + suffix + (url.searchParams.has('page') && (section === 'faq' || (section === 'guides' && !guide)) ? '?page='+Math.max(1, Number.parseInt(url.searchParams.get('page'),10)||1) : '');
    const measurement = /^G-[A-Z0-9]+$/.test(env.GA4_MEASUREMENT_ID ?? '') ? env.GA4_MEASUREMENT_ID : '';
    const analytics = isProduction && measurement ? '<script async src="https://www.googletagmanager.com/gtag/js?id='+measurement+'"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","'+measurement+'");</script>' : '';
    const verification = isProduction && /^[A-Fa-f0-9]+$/.test(env.BING_VERIFICATION ?? '') ? '<meta name="msvalidate.01" content="'+env.BING_VERIFICATION+'">' : '';
    return new Response(`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><link rel="canonical" href="${canonical}">${analytics}${verification}<title>${escape(pageTitle)} | RizzitGO</title><meta name="description" content="${description}"><link rel="icon" href="https://rizzitgo.com/favicon.png"><style>
    *{box-sizing:border-box} body{margin:0;background:#f7f7fa;color:#222039;font:16px system-ui,sans-serif} a{color:inherit;text-decoration:none} a:hover{text-decoration:underline} :focus-visible{outline:3px solid #8c56ff;outline-offset:3px} header{background:#fff;border-bottom:1px solid #e8e4ee} nav,main,footer{max-width:1160px;margin:auto;padding:0 24px} nav{min-height:72px;display:flex;gap:22px;align-items:center;flex-wrap:wrap;padding-block:12px}.brand{font-weight:900;letter-spacing:-.055em;font-size:26px;margin-right:auto}.brand span{color:#7542df} nav select{font:inherit;border:1px solid #ddd5e9;border-radius:8px;background:#fff;padding:8px;max-width:135px}.button,button{display:inline-flex;align-items:center;justify-content:center;font:700 15px system-ui;padding:12px 18px;border:0;border-radius:9px;background:#6635cb;color:#fff;cursor:pointer}.hero{margin-top:27px;padding:clamp(26px,6vw,72px);border-radius:23px;background:radial-gradient(ellipse at 90% 10%,#5236a0,transparent 62%),#221740;color:white}.hero h1{font-size:clamp(36px,7vw,75px);line-height:1.02;letter-spacing:-.055em;max-width:800px;margin:0}.hero p{color:#e6ddf9;margin:18px 0 24px}.search{max-width:650px;display:flex;background:white;padding:6px;gap:6px;border-radius:12px}.search input{min-width:0;flex:1;font:inherit;padding:10px;border:0;border-radius:8px}.section-head{display:flex;align-items:center;justify-content:space-between;gap:12px}section:not(.hero){margin-top:30px}h2{letter-spacing:-.04em;font-size:26px} .categories{display:flex;gap:9px;flex-wrap:wrap}.categories a{background:white;border:1px solid #e5dfed;border-radius:9px;padding:9px 13px}.grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}article{border:1px solid #e5dfed;border-radius:13px;background:white;overflow:hidden}article img{display:block;width:100%;aspect-ratio:4/3;object-fit:contain;background:#f0edf4}article h3{font-size:16px;margin:13px}.buy{display:inline-block;color:#6134be;font-weight:700;margin:0 13px 13px}footer{padding-block:30px;color:#565069}@media(max-width:680px){nav{gap:12px}nav .nav-link{display:none}.grid{grid-template-columns:repeat(2,minmax(0,1fr))}nav,main,footer{padding-inline:16px}}
        .brand img{display:block;width:200px;height:58px;object-fit:contain;object-position:left center}@media(max-width:680px){.brand img{width:150px;height:44px}}.editorial{display:grid;gap:10px;grid-template-columns:repeat(3,minmax(0,1fr))}.editorial-card,.guide{display:block;padding:15px 17px;background:#fff;border:1px solid #e5dfed;border-radius:10px}.editorial-card h2{font-size:17px;margin:0}.editorial-card p{margin:6px 0}.source{color:#6134be;font-weight:600}.inner h1{font-size:clamp(28px,5vw,48px);line-height:1.08;letter-spacing:-.045em}.guide{max-width:74ch;line-height:1.65}.guide ol{padding-left:24px;margin:0 0 15px}.guide li+li{margin-top:13px}.pager{padding:12px 0;justify-content:center;min-height:0}.pager a{padding:8px 12px;background:#fff;border-radius:7px}.menu{display:flex;align-items:center;gap:16px;flex-wrap:wrap}.menu a{font-size:14px;font-weight:650}@media(max-width:680px){.menu{order:3;width:100%;gap:9px 15px;padding-bottom:2px}.editorial{grid-template-columns:1fr}.editorial-card{padding:10px 12px}.inner h1{margin:0 0 16px}.guide{padding:12px 14px}.section-head h2{font-size:22px}}
    </style></head><body><header><nav><a class="brand" href="${base}"><img src="https://cdn.rizzitgoo.com/commons/logo.png" alt="RizzitGO" width="200" height="58"></a><div class="menu"><a href="${base}">${homeLabel}</a><a href="${origin}/AllProducts/">${all}</a><a href="${base}categories/">${categories}</a><a href="${base}faq/">${faqLabel}</a><a href="${base}guides/">${guidesLabel}</a></div><select aria-label="${language}" onchange="location.href=this.value">${options}</select><a class="button" href="${agent}">${signup}</a></nav></header><main>${content}
    </main><footer><a href="${origin}/">CNFansSP</a> · RizzitGO Spreadsheet</footer></body></html>`, {headers:{'content-type':'text/html; charset=utf-8',...(!isProduction ? {'x-robots-tag':'noindex'} : {})}});
  }
};
