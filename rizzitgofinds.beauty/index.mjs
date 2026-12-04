import {faq as englishFaq, guides as englishGuides} from './content.mjs';
const origin = 'https://www.cnfanssp.com';
const canonical = 'https://rizzitgofinds.beauty';
const catalog = origin + '/AllProducts/';
import {faq as localizedFaq, guides as localizedGuides, chromeText, categories as categoryLabels} from './locales.mjs';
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
      const routes = ['/', '/catalog', '/categories', '/faq', '/guides', ...englishGuides.map(([slug])=>'/guides/'+slug)];
      const locations = codes.flatMap(code=>routes.map(path=>'<url><loc>'+canonical+(code==='en'?'':'/'+code)+path+'</loc></url>'));
      return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+locations.join('')+'</urlset>', {headers:{'content-type':'application/xml; charset=utf-8'}});
    }
    const segments = url.pathname.split('/').filter(Boolean);
    const prefix = codes.includes(segments[0]) ? segments.shift() : null;
    const route = '/' + segments.join('/');
    const lang = prefix ?? (Object.hasOwn(languages, url.searchParams.get('lang')) ? url.searchParams.get('lang') : 'en');
    const faq = localizedFaq[lang] ?? englishFaq;
    const guides = localizedGuides[lang] ?? englishGuides;
    const recentGuides = ['parcel-tracking', 'qc-photos', 'shipping-cost'].map(slug => guides.find(guide => guide[0] === slug));
    const [siteTitle, faqLabel, languageLabel,,, howItWorks] = chromeText[lang];
    const guide = guides.find(([slug]) => route === '/guides/' + slug);
    const isHome = route === '/';
    const isCatalog = isHome || ['/catalog','/categories'].includes(route);
    if (!isCatalog && !guide && !['/faq','/guides'].includes(route)) return new Response(null,{status:404});
    const homeLabel = ({en:'Home',zh:'首页',es:'Inicio',de:'Start',fr:'Accueil'})[lang];
    const [nav, categories, register, headline, intro, placeholder, search, picks, all, unavailable, sample] = languages[lang];
    const local = (path, locale = lang) => (locale === 'en' ? '' : '/' + locale) + path;
    const guidesLabel = ({en:'Articles',zh:'SEO 文章',es:'Artículos',de:'Artikel',fr:'Articles'})[lang];
    const heading = guide?.[1] ?? ({'/faq':faqLabel,'/guides':guidesLabel,'/catalog':nav,'/categories':categories})[route] ?? siteTitle;
    const renderGuide = ([slug,title]) => `<a class="tile" href="${local('/guides/'+slug)}">${escape(title)}</a>`;
    const renderFaq = ([question,answer],index) => `<details name="faq" id="faq-${index+1}"><summary>${escape(question)}</summary><p>${escape(answer)}</p></details>`;
    const sources = `<p class="sources"><a href="https://rizzitgo.com/how-it-work/">RizzitGO · ${escape(howItWorks)}</a> · <a href="https://www.cnfanssp.com/AllProducts/6667.html">CNFansSP · Jersey-60</a></p>`;
    let cards = '', chips = '';
    if (isCatalog) try {
      const response = await fetch(catalog,{signal:AbortSignal.timeout(10000)});
      if (!response.ok) throw new Error('Catalog unavailable');
      const html = await response.text();
      const lists = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap(([,data]) => {
        try { return (JSON.parse(data).itemListElement ?? []).filter(entry => entry.item?.image && entry.url); } catch { return []; }
      });
      cards = lists.slice(0,isHome ? 6 : 10).map(({url,item}) => `<a class="card" href="${sourceUrl(url)}"><img loading="lazy" src="${sourceUrl(item.image)}" alt=""><div><h3>${escape(item.name.trim())}</h3><span>${escape(item.offers.price)} ${escape(item.offers.priceCurrency ?? '')}</span></div></a>`).join('');
      chips = [...html.matchAll(/class="filter-btn[^"]*" onclick="window\.location\.href='([^']+)'">\s*<span class="btn-text">([^<]+)<\/span>/g)].slice(1).map(([,path,label]) => `<a href="${sourceUrl(path)}">${escape(categoryLabels[lang]?.[label.trim()] ?? label)}</a>`).join('');
    } catch (error) { console.error(error.message); }
    const homeCards = `<section><div class="head"><h2>${faqLabel}</h2><a href="${local('/faq')}">${faqLabel}</a></div><div class="tiles">${faq.slice(0,3).map(([question],i)=>`<a class="tile" href="${local('/faq')}#faq-${i+1}">${escape(question)}</a>`).join('')}</div></section><section><div class="head"><h2>${guidesLabel}</h2><a href="${local('/guides')}">${guidesLabel}</a></div><div class="tiles">${recentGuides.map(renderGuide).join('')}</div></section>`;
    const article = guide ? `<article><h1>${escape(heading)}</h1>${guide.slice(2).map(p=>`<p>${escape(p)}</p>`).join('')}${sources}</article>` : '';
    const editorial = route === '/faq' ? `<section><h1>${heading}</h1>${faq.map(renderFaq).join('')}${sources}</section>` : route === '/guides' ? `<section><h1>${heading}</h1><div class="tiles">${[...recentGuides, ...guides.filter(guide => !recentGuides.includes(guide))].map(renderGuide).join('')}</div></section>` : article;
    return new Response(`<!doctype html><html lang="${lang}"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="canonical" href="${canonical}${local(route)}"><title>${escape(heading)}</title>${/^[A-Fa-f0-9]{32}$/.test(env.BING_VERIFICATION ?? "") ? `<meta name="msvalidate.01" content="${env.BING_VERIFICATION}">` : ""}${/^[A-Za-z0-9_-]+$/.test(env.GOOGLE_SITE_VERIFICATION ?? "") ? `<meta name="google-site-verification" content="${env.GOOGLE_SITE_VERIFICATION}">` : ""}<link rel="icon" href="https://rizzitgo.com/favicon.png">${codes.map(code=>`<link rel="alternate" hreflang="${code}" href="${escape(new URL(local(route,code),canonical).href)}">`).join('')}
${/^G-[A-Z0-9]+$/.test(env.GA_MEASUREMENT_ID ?? '') ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${env.GA_MEASUREMENT_ID}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${env.GA_MEASUREMENT_ID}');</script>` : ''}
<style>
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:#f6f7f3;color:#17231c;font:16px/1.55 system-ui,sans-serif}a{color:inherit;text-decoration:none}a:focus-visible,button:focus-visible,input:focus-visible,select:focus-visible{outline:3px solid #6ca345;outline-offset:3px}.wrap{width:min(1170px,calc(100% - 36px));margin:auto}header{background:white;border-bottom:1px solid #e2e7de}.bar{display:flex;align-items:center;justify-content:space-between;gap:15px;padding:16px 0;flex-wrap:wrap}.brand{font-size:24px;font-weight:900;letter-spacing:-1px}.brand b{color:#397040}nav,.actions{display:flex;align-items:center;gap:18px;flex-wrap:wrap}.button,button{background:#d3f591;color:#182a16;font:inherit;font-weight:750;padding:10px 17px;border:0;border-radius:9px;cursor:pointer;display:inline-block}select{font:inherit;padding:8px;border:1px solid #d4ddd0;border-radius:8px;background:white}.hero{background:#173426;border-radius:24px;margin-top:28px;padding:clamp(24px,6vw,76px);color:white}.hero h1{font-size:clamp(36px,6vw,72px);line-height:1.02;letter-spacing:-.055em;margin:0;max-width:780px}.hero p{color:#d9e8d8;margin:17px 0 25px}.search{display:flex;gap:8px;max-width:650px;padding:7px;background:white;border-radius:12px}.search input{min-width:0;flex:1;border:0;border-radius:7px;padding:9px;font:inherit}.chipset{display:flex;flex-wrap:wrap;gap:9px}.chipset a{padding:8px 13px;background:white;border:1px solid #dce4d8;border-radius:24px}.head{display:flex;justify-content:space-between;gap:12px;align-items:center}.head a,footer a{ text-decoration:underline;text-underline-offset:4px}.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}.card{display:block;background:white;border:1px solid #e1e6dd;border-radius:15px;overflow:hidden}.card:hover,.chipset a:hover{border-color:#648954}.card img{display:block;width:100%;aspect-ratio:1.25;object-fit:contain;background:#eff2ed}.card div{padding:13px}.card h3{margin:0 0 6px;font-size:16px}.card span{color:#346440;font-weight:750}section{margin:27px 0}footer{padding:20px 0 30px;color:#526257}@media(max-width:720px){.grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.bar nav{order:3;width:100%}.hero{margin-top:16px}.head h2{font-size:20px}.actions{gap:6px}}
.brand img{width:115px;height:38px;object-fit:contain;display:block}.tiles{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.tile,details{background:white;border:1px solid #dce4d8;border-radius:10px;padding:12px 15px}.tile:hover{border-color:#648954}details{margin:6px 0}summary{cursor:pointer;font-weight:650}details:target{border-color:#397040}details p{margin:8px 0}.sources a{text-decoration:underline}article{max-width:70ch;margin:30px auto}article h1{line-height:1.14;font-size:clamp(27px,6vw,46px)}@media(max-width:720px){.tiles{grid-template-columns:1fr}.tile,details{padding:9px 12px}.card img{aspect-ratio:1.55}.card div{padding:8px}.bar nav{gap:12px}.hero h1{font-size:36px}.bar nav{flex-wrap:wrap}.bar nav a{padding-block:6px}.grid .card h3{line-height:1.3}.tiles .tile{line-height:1.4}details summary{line-height:1.4}} 
body{background:#f3f5fa;color:#14213c}
.hero{background:#14213c!important;color:#fff!important;padding:clamp(30px,6vw,72px)!important;border-radius:22px!important}
.hero p{color:#d5e1ff!important}
.hero h1{max-width:18ch;letter-spacing:-.05em}
.search button,.register{background:#2949cc!important;color:white!important}
.chipset a,.tile,details{border-color:#dbe1ef}
.card:hover,.tile:hover,.chipset a:hover{border-color:#2949cc}
@media(max-width:520px){.wrap{width:calc(100% - 24px)}.hero{padding:24px!important}}
</style>
<header><div class="wrap bar"><a class="brand" href="${local('/')}"><img src="https://cdn.rizzitgoo.com/commons/logo.png" alt="RizzitGO"></a><nav aria-label="Main"><a href="${local('/')}">${homeLabel}</a><a href="${local('/catalog')}">${nav}</a><a href="${local('/categories')}">${categories}</a><a href="${local('/faq')}">${faqLabel}</a><a href="${local('/guides')}">${guidesLabel}</a></nav><div class="actions"><select aria-label="${languageLabel}" onchange="location.href=this.value">${Object.entries({en:'English',zh:'简体中文',es:'Español',de:'Deutsch',fr:'Français'}).map(([code,name])=>`<option value="${local(route,code)}" ${code===lang?'selected':''}>${name} ${code.toUpperCase()}</option>`).join('')}</select><a class="button" href="https://rizzitgo.com/">${register}</a></div></div></header>
<main class="wrap">${isHome ? `<section class="hero"><h1>${headline}</h1><p>${intro}</p><form class="search" action="${origin}/search.html"><input type="hidden" name="channelid" value="2"><input aria-label="${search}" name="keywords" required placeholder="${placeholder}"><button>${search}</button></form></section>` : ''}
${isHome || route === '/categories' ? `<section id="categories"><h2>${categories}</h2><div class="chipset">${chips || `<a href="${catalog}">${all}</a>`}</div></section>` : ''}
${isHome || route === '/catalog' ? `<section id="catalog"><div class="head"><h2>${picks}</h2><a href="${catalog}">${all}</a></div><div class="grid">${cards || `<p>${unavailable}</p>`}</div></section>` : ''}${isHome ? homeCards : editorial}</main>
<script>
function revealQuestion() {
  const id = location.hash.slice(1);
  if (!/^faq-[0-9]+$/.test(id)) return;
  const question = document.getElementById(id);
  if (question instanceof HTMLDetailsElement) {
    question.open = true;
    question.scrollIntoView({block: 'nearest'});
  }
}
addEventListener('hashchange', revealQuestion);
revealQuestion();
</script>
<footer class="wrap"><a href="${origin}/AllProducts/6667.html">${sample} · ID7632511460</a> · <a href="${origin}">CNFansSP</a> · <a href="https://rizzitgo.com/how-it-work/">RizzitGO</a></footer></html>`,{headers:{'content-type':'text/html; charset=utf-8'}});
  }
};
