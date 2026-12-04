import {faq, guides, guideSources} from './content.mjs';
import {chromeText, faqTranslations, articleText, articleActions, localeOrder, categoryLabel} from './locales.mjs';
const site = 'https://rizzitgosheet.icu';
const origin = 'https://www.cnfanssp.com';
const catalog = origin + '/AllProducts/';
const jersey = catalog + '6667.html';
const purchase = 'https://rizzitgo.com/detail-page/?goodsId=7632511460&amp;source=3';
const seller = 'https://weidian.com/item.html?itemID=7632511460';
const itemLabels = {
  en:['View source','Open in RizzitGO','Seller listing'],
  zh:['查看主站详情','打开 RizzitGO 购买页','微店原链接'],
  es:['Ver ficha original','Abrir en RizzitGO','Ficha del vendedor'],
  de:['Original ansehen','In RizzitGO öffnen','Verkäuferangebot'],
  fr:['Voir la fiche source','Ouvrir dans RizzitGO','Fiche du vendeur']
};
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
    const brand = brandAssets[url.pathname];
    if (brand) return new Response(Uint8Array.from(atob(brand), char => char.charCodeAt(0)), {
      headers: {'content-type':'image/png','cache-control':'public, max-age=86400'}
    });
    const codes = Object.keys(languages);
    const sitemap = site + '/sitemap.xml';
    if (url.pathname === '/robots.txt') return new Response(`User-agent: *\nAllow: /\nSitemap: ${sitemap}\n`, {headers:{'content-type':'text/plain; charset=utf-8'}});
    if (url.pathname === '/sitemap.xml') {
      const core = codes.flatMap(code => {
        const prefix = code === 'en' ? '' : '/' + code;
        return ['/', '/catalog', '/categories'].map(path => prefix + path);
      });
      const editorial = ['/faq','/faq?page=2','/faq?page=3','/guides','/guides?page=2', ...guides.map(([slug]) => '/guides/' + slug)];
      const body = [...core, ...editorial].map(path => `<url><loc>${escape(site + path)}</loc></url>`).join('');
      return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${body}</urlset>`, {headers:{'content-type':'application/xml; charset=utf-8'}});
    }
    const segments = url.pathname.split('/').filter(Boolean);
    const prefix = codes.includes(segments[0]) ? segments.shift() : null;
    const route = '/' + segments.join('/');
    const pageSize = route === '/faq' ? 8 : 5;
    const entries = route === '/faq' ? faq : guides;
    const pageCount = Math.ceil(entries.length / pageSize);
    const requestedPage = ['/faq','/guides'].includes(route) ? Number(url.searchParams.get('page')) : 1;
    const page = Number.isInteger(requestedPage) && requestedPage > 0 && requestedPage <= pageCount ? requestedPage : 1;
    const start = (page - 1) * pageSize;
    const guide = guides.find(([slug]) => route === '/guides/' + slug);
    const isHome = route === '/';
    const isCatalog = isHome || ['/catalog','/categories'].includes(route);
    if (!isCatalog && !guide && !['/faq','/guides'].includes(route)) return new Response(null,{status:404});
    const requested = prefix ?? url.searchParams.get('lang');
    const lang = Object.hasOwn(languages, requested) ? requested : 'en';
    const [nav, categories, register, headline, intro, placeholder, search, picks, all, unavailable, sample] = languages[lang];
    const [siteLabel, faqLabel, languageLabel, pagesLabel, pageLabel, flowLabel, sourcesLabel, relatedLabel] = chromeText[lang];
    const questions = faqTranslations[lang] ?? faq;
    const articleTitle = (entry) => lang === 'en' ? entry[1] : articleText[entry[0]][lang][0];
    const local = (path, locale = lang) => (locale === 'en' ? '' : '/' + locale) + path;
    const guidesLabel = ({en:'Articles',zh:'购买指南',es:'Guías',de:'Ratgeber',fr:'Guides'})[lang];
    const pagePath = (locale, number = page) => local(route, locale) + (number > 1 ? '?page=' + number : '');
    const pager = route === '/faq' || route === '/guides'
      ? `<nav class="pagination" aria-label="${pagesLabel}">${Array.from({length:pageCount}, (_,index) => {
          const number = index + 1;
          return `<a href="${pagePath(lang,number)}"${number === page ? ' aria-current="page"' : ''} aria-label="${pageLabel.includes('%') ? pageLabel.replace('%', number) : pageLabel + ' ' + number}">${number}</a>`;
        }).join('')}</nav>` : '';
    const heading = (guide && articleTitle(guide)) ?? ({'/faq':faqLabel,'/guides':guidesLabel,'/catalog':nav,'/categories':categories})[route] ?? siteLabel;
    const renderGuide = (entry) => `<a class="tile" href="${local('/guides/'+entry[0])}">${escape(articleTitle(entry))}</a>`;
    const renderFaq = ([question,answer],index) => `<details id="faq-${index+1}"><summary>${escape(question)}</summary><p>${escape(answer)}</p></details>`;
    const sources = `<p class="sources"><a href="https://rizzitgo.com/how-it-work/">RizzitGO · ${flowLabel}</a> · <a href="https://www.cnfanssp.com/AllProducts/6667.html">CNFansSP · Jersey-60</a></p>`;
    let cards = '', chips = '';
    if (isCatalog) try {
      const response = await fetch(catalog,{signal:AbortSignal.timeout(10000)});
      if (!response.ok) throw new Error('Catalog unavailable');
      const html = await response.text();
      const lists = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap(([,data]) => {
        try { return (JSON.parse(data).itemListElement ?? []).filter(entry => entry.item?.image && entry.url); } catch { return []; }
      });
      cards = lists.slice(0,isHome ? 6 : 10).map(({url,item}) => `<a class="card" href="${sourceUrl(url)}"><img loading="lazy" src="${sourceUrl(item.image)}" alt=""><div><h3>${escape(item.name.trim())}</h3><span>${escape([item.offers?.priceCurrency,item.offers?.price].filter(Boolean).join(" "))}</span></div></a>`).join('');
      chips = [...html.matchAll(/class="filter-btn[^"]*" onclick="window\.location\.href='([^']+)'">\s*<span class="btn-text">([^<]+)<\/span>/g)].slice(1).map(([,path,label]) => `<a href="${sourceUrl(path)}">${escape(categoryLabel(label.trim(), lang))}</a>`).join('');
    } catch (error) { console.error(error.message); }
    const [viewSource, buy, sellerLabel] = itemLabels[lang];
    const featured = `<aside class="featured"><a href="${jersey}"><img src="${origin}/uploads/allimg/20260430/1-26043021142K50.jpg" alt="Jersey-60"></a><div><small>${sample} · 7632511460</small><h2>Jersey-60</h2><div class="item-links"><a href="${jersey}">${viewSource}</a><a class="button" href="${purchase}">${buy}</a><a href="${seller}">${sellerLabel}</a></div></div></aside>`;
    const renderSearch = () => `<form class="search" action="${origin}/search.html"><input type="hidden" name="channelid" value="2"><input type="search" aria-label="${search}" name="keywords" required placeholder="${placeholder}"><button>${search}</button></form>`;
    const homeCards = `<section><div class="head"><h2>${faqLabel}</h2><a href="${local('/faq')}">${faqLabel}</a></div><div class="tiles">${questions.slice(0,3).map(([question],i)=>`<a class="tile" href="${local('/faq')}#faq-${i+1}">${escape(question)}</a>`).join('')}</div></section><section><div class="head"><h2>${guidesLabel}</h2><a href="${local('/guides')}">${guidesLabel}</a></div><div class="tiles">${guides.slice(0,3).map(renderGuide).join('')}</div></section>`;
    const articleCopy = guide && articleText[guide[0]][lang];
    const articleIndex = guides.indexOf(guide);
    const action = guide && articleActions[guide[0]][localeOrder.indexOf(lang)];
    const articleFaq = {
      spreadsheet: [0, 4], 'weidian-links': [8, 11], 'first-order': [12, 14],
      'qc-photos': [16, 17], 'shipping-cost': [15, 18], 'size-chart': [13, 20],
      'catalog-search': [1, 9], 'product-links': [7, 10], 'parcel-tracking': [19, 18],
      coupons: [21, 14]
    };
    const article = guide ? `<article><h1>${escape(heading)}</h1>
      ${lang === 'en' ? '' : `<p>${escape(articleCopy[1])}</p>`}
      <h2>${escape(articleCopy[2])}</h2><p>${escape(articleCopy[3])}</p>
      ${lang === 'en' ? `<h2>${escape(articleCopy[0])}</h2>${guide.slice(2).map(p=>`<p>${escape(p)}</p>`).join('')}` : ''}
      ${action ? `<h2>${escape(action[0])}</h2><p>${escape(action[1])}</p>` : ''}
      <h2>${faqLabel}</h2>
      ${articleFaq[guide[0]].map(index => renderFaq(questions[index],index)).join('')}
      <h2>${sourcesLabel}</h2><ul class="sources">${guideSources[guide[0]].map(link=>`<li><a href="${escape(link)}">${escape(new URL(link).hostname + new URL(link).pathname.replace(/\/$/, ''))}</a></li>`).join('')}</ul>
      <h2>${relatedLabel}</h2><div class="tiles">${[1, 2].map(offset => renderGuide(guides[(articleIndex + offset) % guides.length])).join('')}</div>
    </article>` : '';
    const editorial = route === '/faq'
      ? `<section><h1>${faqLabel}</h1>${questions.slice(start,start+pageSize).map((entry,index)=>renderFaq(entry,start+index)).join('')}${pager}${sources}</section>`
      : route === '/guides'
        ? `<section><h1>${guidesLabel}</h1><div class="tiles">${guides.slice(start,start+pageSize).map(renderGuide).join('')}</div>${pager}</section>`
        : article;
    const canonical = site + pagePath(lang);
    const measurementId = env.GA4_MEASUREMENT_ID;
    const analytics = /^G-[A-Z0-9]+$/.test(measurementId ?? '') && url.hostname === 'rizzitgosheet.icu'
      ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${measurementId}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${measurementId}');</script>`
      : '';
    return new Response(`<!doctype html><html lang="${lang}"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="canonical" href="${escape(canonical)}">${analytics}<title>${escape(heading)}</title>${articleCopy ? `<meta name="description" content="${escape(lang === 'en' ? guide[2] : articleCopy[1])}">` : ''}<link rel="icon" href="/favicon.png">${codes.map(code=>`<link rel="alternate" hreflang="${code}" href="${escape(new URL(pagePath(code),site).href)}">`).join('')}
<style>
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:#f6f7f3;color:#17231c;font:16px/1.55 system-ui,sans-serif}a{color:inherit;text-decoration:none}a:focus-visible,button:focus-visible,input:focus-visible,select:focus-visible{outline:3px solid #6ca345;outline-offset:3px}.wrap{width:min(1170px,calc(100% - 36px));margin:auto}header{background:white;border-bottom:1px solid #e2e7de}.bar{display:flex;align-items:center;justify-content:space-between;gap:15px;padding:16px 0;flex-wrap:wrap}.brand{font-size:24px;font-weight:900;letter-spacing:-1px}.brand b{color:#397040}nav,.actions{display:flex;align-items:center;gap:18px;flex-wrap:wrap}.button,button{background:#d3f591;color:#182a16;font:inherit;font-weight:750;padding:10px 17px;border:0;border-radius:9px;cursor:pointer;display:inline-block}select{font:inherit;padding:8px;border:1px solid #d4ddd0;border-radius:8px;background:white}.hero{background:#173426;border-radius:24px;margin-top:28px;padding:clamp(24px,6vw,76px);color:white}.hero h1{font-size:clamp(36px,6vw,72px);line-height:1.02;letter-spacing:-.055em;margin:0;max-width:780px}.hero p{color:#d9e8d8;margin:17px 0 25px}.search{display:flex;gap:8px;max-width:650px;padding:7px;background:white;border-radius:12px}.search input{min-width:0;flex:1;border:0;border-radius:7px;padding:9px;font:inherit}.chipset{display:flex;flex-wrap:wrap;gap:9px}.chipset a{padding:8px 13px;background:white;border:1px solid #dce4d8;border-radius:24px}.head{display:flex;justify-content:space-between;gap:12px;align-items:center}.head a,footer a{ text-decoration:underline;text-underline-offset:4px}.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}.card{display:block;background:white;border:1px solid #e1e6dd;border-radius:15px;overflow:hidden}.card:hover,.chipset a:hover{border-color:#648954}.card img{display:block;width:100%;aspect-ratio:1.25;object-fit:contain;background:#eff2ed}.card div{padding:13px}.card h3{margin:0 0 6px;font-size:16px}.card span{color:#346440;font-weight:750}section{margin:27px 0}footer{padding:20px 0 30px;color:#526257}@media(max-width:720px){.grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.bar nav{order:3;width:100%}.hero{margin-top:16px}.head h2{font-size:20px}.actions{gap:6px}}
.brand img{width:115px;height:38px;object-fit:contain;display:block}.tiles{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.tile,details{background:white;border:1px solid #dce4d8;border-radius:10px;padding:12px 15px}.tile:hover{border-color:#648954}details{margin:6px 0}summary{cursor:pointer;font-weight:650}details:target{border-color:#397040}details p{margin:8px 0}.sources a{text-decoration:underline}article{max-width:70ch;margin:30px auto}article h1{line-height:1.14;font-size:clamp(27px,6vw,46px)}@media(max-width:720px){.tiles{grid-template-columns:1fr}.tile,details{padding:9px 12px}.card img{aspect-ratio:1.55}.card div{padding:8px}.bar nav{gap:12px}.hero h1{font-size:36px}} 

.hero{display:grid;grid-template-columns:minmax(0,1fr) minmax(230px,320px);align-items:center;gap:40px;background:#132d23;padding:clamp(22px,4vw,58px)}.hero h1{font-size:clamp(36px,5.25vw,68px)}.eyebrow{font-size:14px;font-weight:750;margin-bottom:12px;color:#d3f591}.featured{overflow:hidden;border-radius:16px;background:#f5f7f0;color:#17231c}.featured img{display:block;width:100%;height:150px;object-fit:contain;background:#e9eee7}.featured>div{padding:14px 17px}.featured h2{margin:3px 0 10px}.featured small,.item-links{font-size:14px}.item-links{display:flex;align-items:center;flex-wrap:wrap;gap:10px}.item-links a:not(.button){text-decoration:underline;text-underline-offset:3px}.item-links .button{padding:8px 12px}
@media(max-width:720px){.hero{grid-template-columns:1fr;gap:20px}.featured{display:grid;grid-template-columns:90px 1fr}.featured>a{height:100%}.featured img{height:100%;max-height:170px}.search button{padding-inline:10px}}
article h2{font-size:1.2rem;margin-top:1.4em}article li+li{margin-top:8px}.pagination{margin:18px 0;gap:8px}.pagination a{display:grid;place-items:center;min-width:44px;min-height:44px;border:1px solid #ccd8ca;border-radius:8px;background:white}.pagination [aria-current]{background:#173426;color:white}
@media(max-width:720px){.card img{aspect-ratio:1.65}.bar{gap:9px}.bar nav{gap:15px}.bar nav a{font-size:.94rem}.brand img{width:104px;height:34px}.chipset{gap:6px}.chipset a{font-size:.875rem;padding:6px 10px}.search input{color:#17231c}}
</style>
<header><div class="wrap bar"><a class="brand" href="${local('/')}"><img src="/logo.png" alt="RizzitGO"></a><nav><a href="${local('/catalog')}">${nav}</a><a href="${local('/categories')}">${categories}</a><a href="${local('/faq')}">${faqLabel}</a><a href="${local('/guides')}">${guidesLabel}</a></nav><div class="actions"><select aria-label="${languageLabel}" onchange="location.href=this.value">${Object.entries({en:'English',zh:'简体中文',es:'Español',de:'Deutsch',fr:'Français'}).map(([code,name])=>`<option value="${pagePath(code)}" ${code===lang?'selected':''}>${name}</option>`).join('')}</select><a class="button" href="https://rizzitgo.com/">${register}</a></div></div></header>
<main class="wrap">${isHome ? `<section class="hero"><div><div class="eyebrow">${siteLabel}</div><h1>${headline}</h1><p>${intro}</p>${renderSearch()}</div>${featured}</section>` : ''}
${route === '/catalog' ? `<section><h1>${nav}</h1>${renderSearch()}</section>` : ''}
${isHome || route === '/categories' ? `<section id="categories"><h2>${categories}</h2><div class="chipset">${chips || `<a href="${catalog}">${all}</a>`}</div></section>` : ''}
${isHome || route === '/catalog' ? `<section id="catalog"><div class="head"><h2>${picks}</h2><a href="${catalog}">${all}</a></div><div class="grid">${cards || `<p>${unavailable}</p>`}</div></section>` : ''}${isHome ? homeCards : editorial}</main>
<footer class="wrap"><a href="${origin}/AllProducts/6667.html">${sample} · ID7632511460</a> · <a href="${origin}">CNFansSP</a></footer></html>`,{headers:{'content-type':'text/html; charset=utf-8'}});
  }
};
