import {chromeText, faqTranslations, articleText, categoryLabel} from './locales.mjs';
import {faq, guides, guideNotes, recentFaq, recentGuides} from './content.mjs';
const origin = 'https://www.cnfanssp.com';
const catalog = origin + '/AllProducts/';
const languages = {
  en:['Catalog','Categories','Sign up','RizzitGO Spreadsheet','Browse the CNFansSP catalog for your RizzitGO shopping list.','Try jerseys, sneakers or jackets','Search','From the catalog','View all products','Catalog temporarily unavailable.','Sample product'],
  zh:['商品目录','分类','注册','RizzitGO 商品清单','浏览 CNFansSP 商品目录，整理你的 RizzitGO 购物清单。','试试球衣、运动鞋或夹克','搜索','主站商品','查看全部商品','商品暂时无法加载。','样例商品'],
  es:['Catálogo','Categorías','Registrarse','Lista de RizzitGO','Explora el catálogo de CNFansSP para tu lista RizzitGO.','Busca camisetas, zapatillas o chaquetas','Buscar','Del catálogo','Ver todos los productos','Catálogo temporalmente no disponible.','Producto de ejemplo'],
  de:['Katalog','Kategorien','Registrieren','RizzitGO-Produktliste','Entdecke den CNFansSP-Katalog für deine RizzitGO-Einkaufsliste.','Suche Trikots, Sneaker oder Jacken','Suchen','Aus dem Katalog','Alle Produkte ansehen','Katalog vorübergehend nicht verfügbar.','Beispielprodukt'],
  fr:['Catalogue','Catégories','Inscription','Catalogue RizzitGO','Parcourez CNFansSP pour votre liste RizzitGO.','Essayez maillots, baskets ou vestes','Rechercher','Dans le catalogue','Voir tous les produits','Catalogue temporairement indisponible.','Produit exemple']
};
const localeNames = {en:'English',zh:'简体中文',es:'Español',de:'Deutsch',fr:'Français'};
const retiredLocales = new Set(['it','pt','nl','pl']);
const faqLabels = {
  en:['Catalog and product links','Account and checkout','Warehouse and QC photos','Shipping and tracking'],
  zh:['目录和商品链接','账户和结账','仓库和质检图','运费和物流'],
  es:['Catálogo y enlaces','Cuenta y pago','Almacén y fotos de control','Envío y seguimiento'],
  de:['Katalog und Links','Konto und Bezahlung','Lager und Prüffotos','Versand und Sendungsverfolgung'],
  fr:['Catalogue et liens','Compte et paiement','Entrepôt et photos de contrôle','Livraison et suivi']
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
    const codes = Object.keys(localeNames);
    const site = 'https://rizzitgoqc.lol';
    const pages = ['/', '/catalog', '/categories', '/faq', '/guides', ...guides.map(([slug]) => '/guides/' + slug)];
    if (url.pathname === '/robots.txt') {
      return new Response('User-agent: *\nAllow: /\nSitemap: ' + site + '/sitemap.xml\n', {headers:{'content-type':'text/plain; charset=utf-8'}});
    }
    if (url.pathname === '/sitemap.xml') {
      const entries = codes.flatMap(code => pages.map(path => '<url><loc>' + site + (code === 'en' ? '' : '/' + code) + path + '</loc></url>'));
      return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + entries.join('') + '</urlset>', {headers:{'content-type':'application/xml; charset=utf-8'}});
    }

    const segments = url.pathname.split('/').filter(Boolean);
    if (retiredLocales.has(segments[0])) {
      const path = '/' + segments.slice(1).join('/');
      if (pages.includes(path)) return Response.redirect(site + path, 301);
    }
    const prefix = codes.includes(segments[0]) ? segments.shift() : null;
    const route = '/' + segments.join('/');
    const guide = guides.find(([slug]) => route === '/guides/' + slug);
    const isHome = route === '/';
    const isCatalog = isHome || ['/catalog','/categories'].includes(route);
    if (!isCatalog && !guide && !['/faq','/guides'].includes(route)) return new Response(null,{status:404});
    const requested = prefix ?? url.searchParams.get('lang');
    const lang = Object.hasOwn(languages, requested) ? requested : 'en';
    const [,faqLabel,languageLabel,,,,sourcesLabel] = chromeText[lang];
    const questions = faqTranslations[lang] ?? faq;
    const guideTitle = ([slug,title]) => lang === 'en' ? title : articleText[slug][lang][0];
    const [nav, categories, register, headline, intro, placeholder, search, picks, all, unavailable, sample] = languages[lang];
    const local = (path, locale = lang) => (locale === 'en' ? '' : '/' + locale) + path;
    const guidesLabel = ({en:'Guides',zh:'购买指南',es:'Guías',de:'Ratgeber',fr:'Guides',it:'Guide',pt:'Guias',nl:'Gidsen',pl:'Poradniki'})[lang];
    const heading = (guide && guideTitle(guide)) ?? ({'/faq':faqLabel,'/guides':guidesLabel,'/catalog':nav,'/categories':categories})[route] ?? 'RizzitGO Spreadsheet';
    const renderGuide = entry => `<a class="tile" href="${local('/guides/'+entry[0])}">${escape(guideTitle(entry))}</a>`;
    const renderFaq = ([question,answer],index) => `<details id="faq-${index+1}"><summary>${escape(question)}</summary><p>${escape(answer)}</p></details>`;
    const officialGuide = 'https://www.rizzitgo.com/how-it-work';
    const sources = (links) => `<p class="sources">${sourcesLabel} · ${links.map(([href,label]) => `<a href="${escape(href)}">${escape(lang === 'en' ? label : new URL(href).hostname)}</a>`).join(' · ')}</p>`;
    const faqSources = sources([[officialGuide,'RizzitGO · How it works'],[catalog+'6667.html','CNFansSP · Jersey-60']]);
    const groups = [
      ['Catalog and product links', [0,1,2,3,4,7,8,9,10,11]],
      ['Account and checkout', [6,12,13,14,21]],
      ['Warehouse and QC photos', [5,16,17,20]],
      ['Shipping and tracking', [15,18,19]]
    ];
    const faqGroups = groups.map(([,indices], groupIndex) => `<details class="faq-group"><summary>${faqLabels[lang][groupIndex]}</summary>${indices.map(index=>renderFaq(questions[index],index)).join('')}</details>`).join('');
    let cards = '', chips = '', feature = '';
    if (isCatalog) try {
      const response = await fetch(catalog,{signal:AbortSignal.timeout(10000)});
      if (!response.ok) throw new Error('Catalog unavailable');
      const html = await response.text();
      const lists = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap(([,data]) => {
        try { return (JSON.parse(data).itemListElement ?? []).filter(entry => entry.item?.image && entry.url); } catch { return []; }
      });
      cards = lists.slice(0,isHome ? 6 : 8).map(({url,item}) => `<a class="card" href="${sourceUrl(url)}"><img loading="lazy" src="${sourceUrl(item.image)}" alt=""><div><h3>${escape(item.name?.trim())}</h3><span>${escape(item.offers?.price)}</span></div></a>`).join('');
      chips = [...html.matchAll(/class="filter-btn[^"]*" onclick="window\.location\.href='([^']+)'">\s*<span class="btn-text">([^<]+)<\/span>/g)].slice(1).map(([,path,label]) => `<a href="${sourceUrl(path)}">${escape(categoryLabel(label.trim(),lang))}</a>`).join('');
    } catch (error) { console.error(error.message); }
    if (isHome) try {
      const href = catalog + '6667.html';
      const response = await fetch(href, {signal:AbortSignal.timeout(5000)});
      if (!response.ok) throw new Error('Product unavailable');
      const html = await response.text();
      const photo = html.match(/\/uploads\/allimg\/[^"'<>\s]+\.(?:jpg|jpeg|png|webp)/i)?.[0];
      const title = html.match(/<h1[^>]*>([^<]+)<\/h1>/i)?.[1]?.trim();
      if (photo && title && html.includes('7632511460')) {
        feature = `<figure class="feature"><a href="${href}"><img src="${sourceUrl(photo)}" alt="${escape(title)}"></a><figcaption><a href="${href}"><strong>${escape(title)}</strong><small>ID7632511460</small></a><a class="buy" href="https://www.rizzitgo.com/detailPage?goodsId=7632511460&amp;source=3">RizzitGO</a></figcaption></figure>`;
      }
    } catch (error) { console.error(error.message); }
    const homeCards = `<section><div class="head"><h2>${faqLabel}</h2><a href="${local('/faq')}">${faqLabel}</a></div><div class="tiles">${recentFaq.map(i=>[questions[i][0],i]).map(([question,i])=>`<a class="tile" href="${local('/faq')}#faq-${i+1}">${escape(question)}</a>`).join('')}</div></section><section><div class="head"><h2>${guidesLabel}</h2><a href="${local('/guides')}">${guidesLabel}</a></div><div class="tiles">${recentGuides.map(slug=>guides.find(entry=>entry[0]===slug)).map(renderGuide).join('')}</div></section>`;
    const note = guide && guideNotes[guide[0]];
    const translatedArticle = guide && lang !== 'en' ? articleText[guide[0]][lang].slice(1) : null;
    const article = translatedArticle ? `<article><h1>${escape(heading)}</h1>${translatedArticle.map((copy,index) => index % 2 ? `<h2>${escape(copy)}</h2>` : `<p>${escape(copy)}</p>`).join('')}${sources(note[2])}</article>` : guide ? `<article lang="en"><h1>${escape(heading)}</h1>${guide.slice(2).map(p=>`<p>${escape(p)}</p>`).join('')}<h2>${escape(note[0])}</h2><p>${escape(note[1])}</p>${sources(note[2])}</article>` : '';
    const editorial = route === '/faq' ? `<section><h1>${heading}</h1>${faqGroups}${faqSources}</section>` : route === '/guides' ? `<section><h1>${heading}</h1><div class="tiles guide-list">${guides.map(renderGuide).join('')}</div></section>` : article;
    const languageMenu = `<details class="locale"><summary aria-label="${languageLabel}">${localeNames[lang]} <small>${lang.toUpperCase()}</small></summary><ul>${Object.entries(localeNames).map(([code,name])=>`<li><a lang="${code}" hreflang="${code}" href="${local(route,code)}"${code===lang?' aria-current="page"':''}>${name} <small>${code.toUpperCase()}</small></a></li>`).join('')}</ul></details>`;
    return new Response(`<!doctype html><html lang="${lang}"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="canonical" href="${site + local(route)}">${/^(?:G-)[A-Z0-9]+$/.test(env.GA_MEASUREMENT_ID || "") ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${env.GA_MEASUREMENT_ID}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","${env.GA_MEASUREMENT_ID}");</script>` : ""}<title>${escape(heading)}</title><link rel="icon" href="https://rizzitgo.com/favicon.png">${codes.map(code=>`<link rel="alternate" hreflang="${code}" href="${escape(new URL(local(route,code),site).href)}">`).join('')}
<style>
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:#f6f7f3;color:#17231c;font:16px/1.55 system-ui,sans-serif}a{color:inherit;text-decoration:none}a:focus-visible,button:focus-visible,input:focus-visible,select:focus-visible{outline:3px solid #6ca345;outline-offset:3px}.wrap{width:min(1170px,calc(100% - 36px));margin:auto}header{background:white;border-bottom:1px solid #e2e7de}.bar{display:flex;align-items:center;justify-content:space-between;gap:15px;padding:16px 0;flex-wrap:wrap}.brand{font-size:24px;font-weight:900;letter-spacing:-1px}.brand b{color:#397040}nav,.actions{display:flex;align-items:center;gap:18px;flex-wrap:wrap}.button,button{background:#d3f591;color:#182a16;font:inherit;font-weight:750;padding:10px 17px;border:0;border-radius:9px;cursor:pointer;display:inline-block}select{font:inherit;padding:8px;border:1px solid #d4ddd0;border-radius:8px;background:white}.hero{background:#173426;border-radius:24px;margin-top:28px;padding:clamp(24px,6vw,76px);color:white}.hero h1{font-size:clamp(36px,6vw,72px);line-height:1.02;letter-spacing:-.055em;margin:0;max-width:780px}.hero p{color:#d9e8d8;margin:17px 0 25px}.search{display:flex;gap:8px;max-width:650px;padding:7px;background:white;border-radius:12px}.search input{min-width:0;flex:1;border:0;border-radius:7px;padding:9px;font:inherit}.chipset{display:flex;flex-wrap:wrap;gap:9px}.chipset a{padding:8px 13px;background:white;border:1px solid #dce4d8;border-radius:24px}.head{display:flex;justify-content:space-between;gap:12px;align-items:center}.head a,footer a{ text-decoration:underline;text-underline-offset:4px}.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}.card{display:block;background:white;border:1px solid #e1e6dd;border-radius:15px;overflow:hidden}.card:hover,.chipset a:hover{border-color:#648954}.card img{display:block;width:100%;aspect-ratio:1.25;object-fit:contain;background:#eff2ed}.card div{padding:13px}.card h3{margin:0 0 6px;font-size:16px}.card span{color:#346440;font-weight:750}section{margin:27px 0}footer{padding:20px 0 30px;color:#526257}@media(max-width:720px){.grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.bar nav{order:3;width:100%}.hero{margin-top:16px}.head h2{font-size:20px}.actions{gap:6px}}
.brand img{width:115px;height:38px;object-fit:contain;display:block}.tiles{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.tile,details{background:white;border:1px solid #dce4d8;border-radius:10px;padding:12px 15px}.tile:hover{border-color:#648954}details{margin:6px 0}summary{cursor:pointer;font-weight:650}details:target{border-color:#397040}details p{margin:8px 0}.sources a{text-decoration:underline}article{max-width:70ch;margin:30px auto}article h1{line-height:1.14;font-size:clamp(27px,6vw,46px)}@media(max-width:720px){.tiles{grid-template-columns:1fr}.tile,details{padding:9px 12px}.card img{aspect-ratio:1.55}.card div{padding:8px}.bar nav{gap:12px}.hero h1{font-size:36px}} 

body{background:#f2f5fb;color:#17233d}header{background:#fff;border-bottom:1px solid #dae3f1}.hero{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,.85fr);gap:28px;align-items:center;background:#17254b!important;color:#fff;border-radius:26px;border:0;padding:clamp(24px,4.5vw,60px);margin:28px 0 32px}.hero h1{font-size:clamp(2.25rem,5vw,4.55rem);line-height:1;letter-spacing:-.055em;margin:0 0 18px}.hero p{color:#d5def5;margin-bottom:24px}.hero .search{display:flex;background:#fff;border-radius:12px;padding:5px;max-width:560px}.hero .search input{min-width:0;flex:1;border:0;background:white;padding:10px;color:#142343}.hero .search button,.buy{background:#aef0cc;color:#17254b;border-radius:8px;border:0;font-weight:700;padding:10px 15px}.feature{background:#fff;color:#182540;border-radius:16px;overflow:hidden;margin:0}.feature img{display:block;width:100%;height:220px;object-fit:contain;background:#f4f6fa}.feature figcaption{padding:12px 14px;display:flex;align-items:center;justify-content:space-between;gap:8px}.feature small{display:block;color:#58637a}.chipset a,.card,.tile,details{border-color:#d9e1ef}.chipset a:hover,.card:hover{border-color:#4260a0}.card img{object-fit:contain;background:#f7f9fd}
@media(max-width:680px){.hero{grid-template-columns:1fr;gap:18px;margin-top:17px}.feature img{height:165px}.hero .search{width:100%}}

.locale{position:relative;margin:0;padding:0;border:0;background:transparent}
.locale summary{padding:9px 10px;border:1px solid #d9e1ef;border-radius:9px}
.locale small{color:#546180;margin-left:6px}
.locale ul{position:absolute;right:0;top:100%;z-index:2;background:white;margin:6px 0 0;padding:5px;list-style:none;min-width:165px;border:1px solid #d9e1ef;border-radius:10px;box-shadow:0 8px 22px #17254b20;max-height:55vh;overflow:auto}
.locale li a{display:flex;justify-content:space-between;padding:8px 9px;border-radius:5px}
.locale li a:hover,.locale li a[aria-current]{background:#ecf0fb}
.faq-group>details{margin-inline:0}.faq-group>summary{padding:6px 0}
article h2{font-size:1.2rem;margin-top:1.25rem}
@media(max-width:720px){.wrap{width:calc(100% - 28px)}.bar{gap:8px;padding:10px 0}.bar nav{justify-content:space-between;gap:8px;font-size:.9rem}.bar .button{padding:8px}.brand img{width:102px;height:32px}.locale summary{padding:7px}.guide-list .tile{padding:10px 12px}.grid .card:nth-child(n+7){display:none}article{margin:20px auto}article p{line-height:1.48}.feature img{height:145px}}
</style>
<header><div class="wrap bar"><a class="brand" href="${local('/')}"><img src="https://cdn.rizzitgoo.com/commons/logo.png" alt="RizzitGO"></a><nav><a href="${local('/catalog')}">${nav}</a><a href="${local('/categories')}">${categories}</a><a href="${local('/faq')}">${faqLabel}</a><a href="${local('/guides')}">${guidesLabel}</a></nav><div class="actions">${languageMenu}<a class="button" href="https://rizzitgo.com/">${register}</a></div></div></header>
<main class="wrap">${isHome ? `<section class="hero"><div><h1>${headline}</h1><p>${intro}</p><form class="search" action="${origin}/search.html"><input type="hidden" name="channelid" value="2"><input aria-label="${search}" name="keywords" required placeholder="${placeholder}"><button>${search}</button></form></div>${feature}</section>` : ''}
${isHome || route === '/categories' ? `<section id="categories"><h2>${categories}</h2><div class="chipset">${chips || `<a href="${catalog}">${all}</a>`}</div></section>` : ''}
${isHome || route === '/catalog' ? `<section id="catalog"><div class="head"><h2>${picks}</h2><a href="${catalog}">${all}</a></div><div class="grid">${cards || `<p>${unavailable}</p>`}</div></section>` : ''}${isHome ? homeCards : editorial}</main>
<footer class="wrap"><a href="${origin}/AllProducts/6667.html">${sample} · ID7632511460</a> · <a href="${origin}">CNFansSP</a></footer><script>
function revealQuestion() {
  const id = location.hash.slice(1);
  if (!/^faq-[0-9]+$/.test(id)) return;
  const question = document.getElementById(id);
  if (!question) return;
  question.closest('.faq-group').open = true;
  question.open = true;
  question.scrollIntoView({block:'nearest'});
}
addEventListener('hashchange', revealQuestion);
revealQuestion();
</script></html>`,{headers:{'content-type':'text/html; charset=utf-8'}});
  }
};
