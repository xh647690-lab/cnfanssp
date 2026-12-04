import {faq, guides} from './content.mjs';
import {categoryNames, checkpoints, guideTitle, labels, localeIndex, localizedFaq, localizedGuides} from './translations.mjs';
import {examples, extraFaq} from './research.mjs';
const origin = 'https://www.cnfanssp.com';
const canonical = 'https://rizzitgocatalog.asia';
const catalog = origin + '/AllProducts/';
const platform = 'https://rizzitgo.com';
const resources = {
  workflow: [platform + '/how-it-work/', 'RizzitGO · How It Works'],
  freight: [platform + '/freight-calculator/', 'RizzitGO · Freight Calculator'],
  tracking: ['https://track.rizzitgo.com/', 'RizzitGO Track'],
  sample: [catalog + '6667.html', 'CNFansSP · Jersey-60'],
  catalog: [catalog, 'CNFansSP · Product Catalog'],
  links: ['https://www.cnbuypilot.com/rizzitgo/source/weidian', 'CNBuyPilot · Weidian Guide'],
};
const guideSources = {
  spreadsheet: ['catalog', 'workflow'],
  'weidian-links': ['sample', 'links'],
  'first-order': ['workflow', 'sample'],
  'qc-photos': ['workflow'],
  'shipping-cost': ['freight', 'workflow'],
  'size-chart': ['sample', 'workflow'],
  'catalog-search': ['catalog', 'sample'],
  'product-links': ['sample', 'links', 'workflow'],
  'parcel-tracking': ['tracking', 'workflow'],
  coupons: ['freight', 'workflow'],
};
const guideSections = {
  spreadsheet: ['Find a listing', 'Compare product options', 'Save the seller reference'],
  'weidian-links': ['Match the two IDs', 'Import the original link', 'Recover a broken import'],
  'first-order': ['Choose the item', 'Review the order total', 'Inspect and ship'],
  'qc-photos': ['Start with the order record', 'Check the photos', 'Resolve discrepancies'],
  'shipping-cost': ['Break down your budget', 'Compare eligible routes', 'Confirm the packed quote'],
  'size-chart': ['Measure a garment you own', 'Compare units and fit', 'Verify the selected size'],
  'catalog-search': ['Search the main catalog', 'Use the item ID', 'Check the original listing'],
  'product-links': ['Identify the marketplace', 'Compare the imported result', 'Handle a failed import'],
  'parcel-tracking': ['Find the parcel record', 'Read tracking updates', 'Prepare a support request'],
  coupons: ['Check eligibility', 'Compare totals', 'Verify at checkout'],
};
const localeNames = {en:'English',zh:'简体中文',es:'Español',de:'Deutsch',fr:'Français'};
const languages = {
  en:['Catalog','Categories','Sign up','Find your next pick.','Browse the CNFansSP catalog for your RizzitGO shopping list.','Try jerseys, sneakers or jackets','Search','From the catalog','View all products','Catalog temporarily unavailable.','Sample product'],
  zh:['商品目录','分类','注册','找到你的下一件好物。','浏览 CNFansSP 商品目录，整理你的 RizzitGO 购物清单。','试试球衣、运动鞋或夹克','搜索','主站商品','查看全部商品','商品暂时无法加载。','样例商品'],
  es:['Catálogo','Categorías','Registrarse','Encuentra tu próximo artículo.','Explora el catálogo de CNFansSP para tu lista RizzitGO.','Busca camisetas, zapatillas o chaquetas','Buscar','Del catálogo','Ver todos los productos','Catálogo temporalmente no disponible.','Producto de ejemplo'],
  de:['Katalog','Kategorien','Registrieren','Finde deinen nächsten Artikel.','Entdecke den CNFansSP-Katalog für deine RizzitGO-Einkaufsliste.','Suche Trikots, Sneaker oder Jacken','Suchen','Aus dem Katalog','Alle Produkte ansehen','Katalog vorübergehend nicht verfügbar.','Beispielprodukt'],
  fr:['Catalogue','Catégories','Inscription','Trouvez votre prochain article.','Parcourez CNFansSP pour votre liste RizzitGO.','Essayez maillots, baskets ou vestes','Rechercher','Dans le catalogue','Voir tous les produits','Catalogue temporairement indisponible.','Produit exemple']
};
const escape = (value) => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
function sourceUrl(path) {
  const url = new URL(path, origin);
  if (url.origin !== origin) throw new Error('Invalid source URL');
  return escape(url.href);
}
export default {
  async fetch(request, env = {}) {
    const url = new URL(request.url);
    const codes = Object.keys(languages);
    if (url.pathname === '/robots.txt') {
      return new Response('User-agent: *\nAllow: /\nSitemap: ' + canonical + '/sitemap.xml\n', {headers:{'content-type':'text/plain; charset=utf-8'}});
    }
    if (url.pathname === '/sitemap.xml') {
      const routes = ['/', '/catalog', '/categories', '/faq', '/guides', ...guides.map(([slug])=>'/guides/'+slug)];
      const locations = codes.flatMap(code=>routes.map(path=>'<url><loc>'+canonical+(code==='en'?'':'/'+code)+path+'</loc></url>'));
      return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+locations.join('')+'</urlset>', {headers:{'content-type':'application/xml; charset=utf-8'}});
    }
    const segments = url.pathname.split('/').filter(Boolean);
    const prefix = codes.includes(segments[0]) ? segments.shift() : null;
    const route = '/' + segments.join('/');
    const guide = guides.find(([slug]) => route === '/guides/' + slug);
    const isHome = route === '/';
    const isCatalog = isHome || ['/catalog','/categories'].includes(route);
    if (!isCatalog && !guide && !['/faq','/guides'].includes(route)) return new Response(null,{status:404});
    const requested = prefix ?? url.searchParams.get('lang');
    const lang = Object.hasOwn(languages, requested) ? requested : 'en';
    const [nav, categories, register, headline, intro, placeholder, search, picks, all, unavailable, sample] = languages[lang];
    const local = (path, locale = lang) => (locale === 'en' ? '' : '/' + locale) + path;
    const guidesLabel = ({en:'Guides',zh:'购买指南',es:'Guías',de:'Ratgeber',fr:'Guides'})[lang];
    const [faqLabel, siteTitle, languageLabel, sourcesLabel, buyLabel, originalLabel] = labels[lang];
    const questions = [...(localizedFaq[lang] ?? faq), ...extraFaq[lang]];
    const articleIndex = guides.indexOf(guide);
    const articleTitle = (entry, index) => guideTitle(index, lang) ?? entry[1];
    const paragraphs = localizedGuides[lang]?.[articleIndex] ?? guide?.slice(2);
    const heading = guide ? articleTitle(guide, articleIndex) : ({'/faq':faqLabel,'/guides':guidesLabel,'/catalog':nav,'/categories':categories})[route] ?? siteTitle;
    const renderGuide = (entry,index) => `<a class="tile" href="${local('/guides/'+entry[0])}">${escape(articleTitle(entry,index))}</a>`;
    const renderFaq = ([question,answer],index) => `<details id="faq-${index+1}"><summary>${escape(question)}</summary><p>${escape(answer)}</p></details>`;
    const sourceNames = {
      zh:['官方购买流程','官方运费计算器','RizzitGO 物流追踪','CNFansSP 球衣示例','CNFansSP 商品目录','CNBuyPilot 微店指南'],
      es:['Proceso oficial de compra','Calculadora oficial de envío','Seguimiento de RizzitGO','Ejemplo de CNFansSP','Catálogo CNFansSP','Guía de Weidian de CNBuyPilot'],
      de:['Offizieller Bestellablauf','Offizieller Versandkostenrechner','RizzitGO-Sendungsverfolgung','Produktbeispiel auf CNFansSP','CNFansSP-Produktkatalog','CNBuyPilot-Anleitung für Weidian'],
      fr:['Processus officiel de commande','Calculateur officiel du port','Suivi RizzitGO','Exemple CNFansSP','Catalogue CNFansSP','Guide Weidian de CNBuyPilot'],
    };
    const sources = (keys) => `<section class="sources"><h2>${sourcesLabel}</h2><ul>${keys.map(key => {
      const [url, label] = resources[key];
      const name = sourceNames[lang]?.[Object.keys(resources).indexOf(key)] ?? label;
      return `<li><a href="${url}">${escape(name)}</a></li>`;
    }).join('')}</ul></section>`;
    const description = paragraphs?.[0] ?? (route === '/faq' ? questions[0][1] : intro);
    let cards = '', chips = '';
    if (isCatalog) try {
      const response = await fetch(catalog,{signal:AbortSignal.timeout(10000)});
      if (!response.ok) throw new Error('Catalog unavailable');
      const html = await response.text();
      const lists = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap(([,data]) => {
        try { return (JSON.parse(data).itemListElement ?? []).filter(entry => entry.item?.image && entry.url); } catch { return []; }
      });
      cards = lists.slice(0,isHome ? 6 : 10).map(({url,item}) => `<a class="card" href="${sourceUrl(url)}"><img loading="lazy" src="${sourceUrl(item.image)}" alt=""><div><h3 title="${originalLabel}">${escape(item.name.trim())}</h3><span>${escape(item.offers?.price ?? "")}</span></div></a>`).join('');
      chips = [...html.matchAll(/class="filter-btn[^"]*" onclick="window\.location\.href='([^']+)'">\s*<span class="btn-text">([^<]+)<\/span>/g)].slice(1).map(([,path,label]) => `<a href="${sourceUrl(path)}">${escape(categoryNames[path.split('/').filter(Boolean).at(-1)?.toLowerCase()]?.[localeIndex[lang]] ?? label)}</a>`).join('');
    } catch (error) { console.error(error.message); }
    const homeCards = `<section><div class="head"><h2>${faqLabel}</h2><a href="${local('/faq')}">${faqLabel}</a></div><div class="tiles">${questions.slice(0,3).map(([question],i)=>`<a class="tile" href="${local('/faq')}#faq-${i+1}">${escape(question)}</a>`).join('')}</div></section><section><div class="head"><h2>${guidesLabel}</h2><a href="${local('/guides')}">${guidesLabel}</a></div><div class="tiles">${guides.slice(0,3).map(renderGuide).join('')}</div></section>`;
    const article = guide ? `<article><h1>${escape(heading)}</h1><ol class="steps">${paragraphs.map((paragraph,index)=>`<li>${lang === 'en' ? `<h2>${guideSections[guide[0]][index]}</h2>` : ''}<p>${escape(paragraph)}</p></li>`).join('')}</ol><section class="example"><h2>${examples[lang][0]}</h2><p>${escape(examples[lang][articleIndex+1])}</p></section><aside class="checkpoint"><h2>${checkpoints[lang][0]}</h2><p>${escape(checkpoints[lang][articleIndex+1])}</p></aside>${sources(guideSources[guide[0]])}</article>` : '';
    const editorial = route === '/faq' ? `<section><h1>${heading}</h1>${questions.map(renderFaq).join('')}${sources(['workflow', 'freight', 'tracking', 'catalog'])}</section>` : route === '/guides' ? `<section><h1>${heading}</h1><div class="tiles">${guides.map(renderGuide).join('')}</div></section>` : article;
    return new Response(`<!doctype html><html lang="${lang}"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="canonical" href="${canonical}${local(route)}"><title>${escape(heading)}${guide || isHome ? "" : " | " + siteTitle}</title><meta name="description" content="${escape(description)}"><link rel="icon" href="https://rizzitgo.com/favicon.png">${codes.map(code=>`<link rel="alternate" hreflang="${code}" href="${escape(new URL(local(route,code),canonical).href)}">`).join('')}
${/^G-[A-Z0-9]+$/.test(env.GA_MEASUREMENT_ID ?? '') ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${env.GA_MEASUREMENT_ID}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${env.GA_MEASUREMENT_ID}');</script>` : ''}
<style>
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:#f6f7f3;color:#17231c;font:16px/1.55 system-ui,sans-serif}a{color:inherit;text-decoration:none}a:focus-visible,button:focus-visible,input:focus-visible,select:focus-visible{outline:3px solid #6ca345;outline-offset:3px}.wrap{width:min(1170px,calc(100% - 36px));margin:auto}header{background:white;border-bottom:1px solid #e2e7de}.bar{display:flex;align-items:center;justify-content:space-between;gap:15px;padding:16px 0;flex-wrap:wrap}.brand{font-size:24px;font-weight:900;letter-spacing:-1px}.brand b{color:#397040}nav,.actions{display:flex;align-items:center;gap:18px;flex-wrap:wrap}.button,button{background:#d3f591;color:#182a16;font:inherit;font-weight:750;padding:10px 17px;border:0;border-radius:9px;cursor:pointer;display:inline-block}select{font:inherit;padding:8px;border:1px solid #d4ddd0;border-radius:8px;background:white}.hero{background:#173426;border-radius:24px;margin-top:28px;padding:clamp(24px,6vw,76px);color:white}.hero h1{font-size:clamp(36px,6vw,72px);line-height:1.02;letter-spacing:-.055em;margin:0;max-width:780px}.sample-links a{text-decoration:underline;text-underline-offset:4px}.hero p{color:#d9e8d8;margin:17px 0 25px}.search{display:flex;gap:8px;max-width:650px;padding:7px;background:white;border-radius:12px}.search input{min-width:0;flex:1;border:0;border-radius:7px;padding:9px;font:inherit}.chipset{display:flex;flex-wrap:wrap;gap:9px}.chipset a{padding:8px 13px;background:white;border:1px solid #dce4d8;border-radius:24px}.head{display:flex;justify-content:space-between;gap:12px;align-items:center}.head a,footer a{ text-decoration:underline;text-underline-offset:4px}.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}.card{display:block;background:white;border:1px solid #e1e6dd;border-radius:15px;overflow:hidden}.card:hover,.chipset a:hover{border-color:#648954}.card img{display:block;width:100%;aspect-ratio:1.25;object-fit:contain;background:#eff2ed}.card div{padding:13px}.card h3{margin:0 0 6px;font-size:16px}.card span{color:#346440;font-weight:750}section{margin:27px 0}footer{padding:20px 0 30px;color:#526257}@media(max-width:720px){.grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.bar nav{order:3;width:100%}.hero{margin-top:16px}.head h2{font-size:20px}.actions{gap:6px}}
.brand img{width:115px;height:38px;object-fit:contain;display:block}.tiles{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.tile,details{background:white;border:1px solid #dce4d8;border-radius:10px;padding:12px 15px}.tile:hover{border-color:#648954}details{margin:6px 0}summary{cursor:pointer;font-weight:650}details:target{border-color:#397040}details p{margin:8px 0}.sources a{text-decoration:underline}article{max-width:70ch;margin:30px auto}article h1{line-height:1.14;font-size:clamp(27px,6vw,46px)}@media(max-width:720px){.tiles{grid-template-columns:1fr}.tile,details{padding:9px 12px}.card img{aspect-ratio:1.55}.card div{padding:8px}.bar nav{gap:12px}.hero h1{font-size:36px}} 

.card h3{overflow-wrap:anywhere}.sample-links{margin-bottom:0!important}.brand img{width:120px;height:auto;max-height:44px}.actions select{max-width:128px}
@media(max-width:720px){
 .bar{padding:9px 0;gap:7px}.brand img{width:100px}.actions a,.actions select{font-size:14px;padding:6px 8px}.bar nav{padding:5px 0;gap:8px 14px;font-size:14px}
 section{margin:19px 0}.hero{padding:23px}.hero p{margin:12px 0 16px}.hero h1{font-size:34px}
 .tiles{gap:6px}details{margin:4px 0;padding:6px 10px}summary{font-size:15px}.chipset{gap:6px}.chipset a{padding:5px 10px}
 article{margin:20px auto}article p{margin:8px 0 14px}article h2{font-size:19px;margin:14px 0 0}
}
.example h2{font-size:1.15rem}.checkpoint{padding:12px 16px;border:1px solid #dce4d8;border-radius:10px;background:white}.checkpoint h2,.checkpoint p{margin:4px 0}.steps{padding-inline-start:1.35rem}.steps li{padding-inline-start:.35rem;margin-block:1rem}.steps h2,.sources h2{font-size:1.15rem}.sources ul{padding-inline-start:1.2rem}</style>
<header><div class="wrap bar"><a class="brand" href="${local('/')}"><img src="https://cdn.rizzitgoo.com/commons/logo.png" alt="RizzitGO"></a><nav><a href="${local('/catalog')}">${nav}</a><a href="${local('/categories')}">${categories}</a><a href="${local('/faq')}">${faqLabel}</a><a href="${local('/guides')}">${guidesLabel}</a></nav><div class="actions"><select aria-label="${languageLabel}" onchange="location.href=this.value">${Object.entries(localeNames).map(([code,name])=>`<option value="${local(route,code)}" ${code===lang?'selected':''}>${name} · ${code.toUpperCase()}</option>`).join('')}</select><a class="button" href="https://rizzitgo.com/">${register}</a></div></div></header>
<main class="wrap">${isHome ? `<section class="hero"><h1>${headline}</h1><p>${intro}</p><form class="search" action="${origin}/search.html"><input type="hidden" name="channelid" value="2"><input aria-label="${search}" name="keywords" required placeholder="${placeholder}"><button>${search}</button></form><p class="sample-links"><a href="${origin}/AllProducts/6667.html">Jersey-60 · ID7632511460</a> · <a href="https://rizzitgo.com/detail-page/?goodsId=7632511460&amp;source=3">${buyLabel}</a></p></section>` : ''}
${isHome || route === '/categories' ? `<section id="categories"><h2>${categories}</h2><div class="chipset">${chips || `<a href="${catalog}">${all}</a>`}</div></section>` : ''}
${isHome || route === '/catalog' ? `<section id="catalog"><div class="head"><h2>${picks}</h2><a href="${catalog}">${all}</a></div><div class="grid">${cards || `<p>${unavailable}</p>`}</div></section>` : ''}${isHome ? homeCards : editorial}</main>
<footer class="wrap"><a href="${origin}/AllProducts/6667.html">${sample} · ID7632511460</a> · <a href="${origin}">CNFansSP</a></footer><script>
const openLinkedQuestion = () => {
  if (!/^#faq-[0-9]+$/.test(location.hash)) return;
  const question = document.getElementById(location.hash.slice(1));
  if (question instanceof HTMLDetailsElement) question.open = true;
};
openLinkedQuestion();
window.addEventListener('hashchange', openLinkedQuestion);
</script></html>`,{headers:{'content-type':'text/html; charset=utf-8'}});
  }
};
