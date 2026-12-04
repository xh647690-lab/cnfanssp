import { zhFaq, zhGuides, guideNotes, guideTitles } from './editorial.mjs';
export const faq = [
['How do I search the spreadsheet?','Enter a product name or category. The search form opens the corresponding results on CNFansSP.'],
['Where do category links go?','Each category opens its matching CNFansSP collection. Use the catalog link to reset to all products.'],
['Where does a product card open?','The card opens the original CNFansSP detail page, where you can check the gallery and seller link.'],
['What is a RizzitGO spreadsheet?','It is a browsing directory for shortlisting items before opening the shopping agent.'],
['Where do the product photos come from?','The catalog displays image URLs from CNFansSP. Check the product detail for the full gallery.'],
['What is the difference between a seller photo and a QC photo?','A seller photo describes the listing. A QC photo shows an item photographed at the warehouse after arrival.'],
['Where do I create a RizzitGO account?','Use the RizzitGO registration entry in the header and follow the prompts on the official site.'],
['How do I reuse a seller link?','Copy the complete marketplace URL from the CNFansSP detail and paste it into the agent search field. Confirm what loads before ordering.'],
['What is the ID for Jersey-60?','The Weidian item ID is 7632511460. The main-site detail path ends in 6667.html.'],
['Can I search with a broad category?','Yes. Start with a term such as jersey, then narrow the results by item name or open the category for browsing.'],
['How do I confirm an imported item?','Compare the title, seller link, selected variant and gallery with the CNFansSP detail and original seller listing.'],
['Why might an item link stop working?','A seller can remove a listing or change its variants. Open the original source and check the item ID before trying again.'],
['Where do I choose size and color?','Choose the current variant on the agent listing and verify the selected size, color and quantity in the order summary.'],
['How should I read a size chart?','Match its units and measuring points against a garment you already own. Check whether the listed values are flat widths or circumferences.'],
['Is the catalog price my checkout total?','Check the current item amount and domestic delivery at checkout. International shipping is calculated separately for the parcel.'],
['How can I check if a shipping route is available?','Enter the destination in the official RizzitGO shipping flow and review the options shown for that parcel.'],
['Where do I check warehouse photos?','Open the order in the RizzitGO warehouse after it arrives and review the photos available for that item.'],
['What should I look for in QC photos?','Check quantity, labels, color and measurements against your selected option. Ask for clarification before dispatch when a photo is inconclusive.'],
['Can I group items in one parcel?','Review the items available in the warehouse and compare eligible combinations in the parcel creation flow.'],
['Where do I check shipping progress?','Open the parcel record in your RizzitGO account and use its tracking information when available.'],
['What should I do if an item arrives in the wrong size?','Compare its label and order record, then contact RizzitGO through the order while the item is still in the warehouse.'],
['Where do I check a coupon?','Open the coupon in your RizzitGO account and review its eligibility, expiry and discount in the relevant checkout.']
];
export const guides = [
['spreadsheet','RizzitGO spreadsheet: finding and verifying listings','A spreadsheet is most useful when it keeps the path back to the seller visible. Start with a category if you are comparing styles, or enter a product name when you already know what you want. The search opens CNFansSP results so you can review its current catalog.','Open two or three promising detail pages and record the marketplace URL, item ID and intended variant. A title can appear on multiple listings. Carry the complete seller URL into the agent search and compare the imported listing against your shortlist.','Before ordering, verify that the catalog photo and your selected seller option are the same product. Keep the original link for comparison when warehouse photos arrive.'],
['weidian-links','RizzitGO Weidian links: verify the item ID','Jersey-60 shows how a catalog URL and a seller ID work together. CNFansSP uses /AllProducts/6667.html for the detail. Its Weidian link has itemID=7632511460. Save both URLs when you shortlist the item.','Copy the full Weidian link into RizzitGO and review the result. Compare the seller, product photo and available options. If the import opens a different item or fails, return to the original seller page and check the ID and availability.','Compare the final size and color at checkout with your notes. Retain the source URL so you can verify the order again after it reaches the warehouse.'],
['first-order','How to buy on RizzitGO: first order walkthrough','Start on CNFansSP and open the detail for the exact item. Copy the marketplace link and sign into RizzitGO. Paste the full link into the search bar. On the result, select the color, size and quantity you intend to order.','Review the item amount and domestic shipping charge before paying. Keep the seller link and option in your order notes. After the seller sends the item and the warehouse receives it, compare the available QC photos with those notes.','Select eligible warehouse items to create a parcel. Enter the destination and review the available routes and final shipping charges before confirming dispatch.'],
['qc-photos','RizzitGO QC photos: a warehouse inspection checklist','Start with the order record. Write down the quantity, selected color and size so you can compare each field to the warehouse photos. Check the label first, then the full item and any close-up views.','For garments, compare a tape measurement with the seller’s chart using the same points and units. For shoes, compare the outsole, heel and size label. Lighting can shift color, so compare multiple photos before concluding a color is wrong.','If packaging obscures a label or the photo does not answer a sizing question, contact the platform from the warehouse order before authorizing dispatch.'],
['shipping-cost','RizzitGO shipping cost: compare routes and parcel size','Separate your budget into the seller item price, delivery to the warehouse and international shipping. Keep an allowance for optional services you select and any destination charges that apply.','Enter your destination in the official shipping flow. Compare routes for the same parcel with the same weight and dimensions. A lightweight but bulky parcel may be priced differently between routes, so review each quote’s chargeable weight and restrictions.','Recheck the final parcel quote after packing before authorizing shipment. Use its total and the dispatch conditions when comparing routes.'],
['size-chart','RizzitGO sizing: use seller measurements','Find the chart for the exact color or variant where possible. Put a similar garment you own on a flat surface and measure at the same points. For a top, check chest width, shoulder and length. For trousers, check waist and inseam.','Check the chart units and confirm whether the chest or waist value is measured flat or around the garment. Compare a pair of shoes using the seller’s stated sizing method and the corresponding measurement for a pair that fits.','Record your chosen size and the two most important measurements. If the warehouse photo includes a tape measure, compare it using the same endpoints before shipping.'],
['catalog-search','RizzitGO finds: search by name, category or item ID','Use the CNFansSP search box for product names or broad terms such as jersey or jacket. Open a category when you want to scan related listings. A broad term usually gives more choices when titles vary by seller.','If you already have an item ID, use the original marketplace link to verify the match on the details page. CNFansSP product paths can have different numbers from those used by the seller.','Keep your shortlist small and save the source link next to each intended option. This makes it easier to revisit a result after a price or stock change.'],
['product-links','Taobao, 1688 and Weidian links: what to check before importing','Start at the CNFansSP detail and copy the seller link. Check which marketplace hosts it and keep the full URL including the product identifier. If a share link opens an intermediate page, copy the final product URL when available.','Paste the URL into RizzitGO and compare the loaded listing with the seller page. On 1688, check whether a minimum quantity applies. For any listing, check which options can still be selected and whether a different variant changes the price.','When the import is unclear, keep the seller URL and contact the platform before checkout.'],
['parcel-tracking','RizzitGO parcel tracking: follow an order after checkout','The seller order and international parcel are separate records. Use the product order to check delivery to the warehouse. After creating and paying for international shipping, use the parcel record to follow that shipment.','When tracking becomes available, record the carrier and number. Compare the timestamp in the platform with the carrier’s latest update. If a handoff changes the local carrier, use the tracking information provided for that leg.','For a support request, include the parcel number, route and last visible scan. Keep the original order reference for questions about a specific item.'],
['coupons','RizzitGO coupons: check what the discount applies to','Open the current offer in your own RizzitGO account. Identify whether it applies to an item payment or international shipping, then read the stated minimum amount, expiry and eligibility.','Compare totals at the relevant checkout using the same options. For shipping coupons, keep destination and route fixed while comparing. Changing the route can change the underlying price as well as eligibility.','Confirm the discount in the final order or parcel total before paying. Save the receipt if you need to ask support how the discount was applied.']
];
const origin = 'https://www.cnfanssp.com';
const canonical = 'https://rizzitgocatalogs.asia';
const catalog = origin + '/AllProducts/';
const logo = 'https://cdn.rizzitgoo.com/commons/logo.png';
const favicon = 'https://rizzitgo.com/favicon.png';
const languageNames = {en:'English EN',zh:'简体中文 ZH',es:'Español ES',de:'Deutsch DE',fr:'Français FR',it:'Italiano IT',pt:'Português PT',nl:'Nederlands NL',pl:'Polski PL'};
const languages = {
  en:['Catalog','Categories','Sign up','Find your next pick.','Browse the CNFansSP catalog for your RizzitGO shopping list.','Try jerseys, sneakers or jackets','Search','From the catalog','View all products','Catalog temporarily unavailable.','Sample product'],
  zh:['商品目录','分类','注册','找到你的下一件好物。','浏览 CNFansSP 商品目录，整理你的 RizzitGO 购物清单。','试试球衣、运动鞋或夹克','搜索','主站商品','查看全部商品','商品暂时无法加载。','样例商品'],
  es:['Catálogo','Categorías','Registrarse','Encuentra tu próximo artículo.','Explora el catálogo de CNFansSP para tu lista RizzitGO.','Busca camisetas, zapatillas o chaquetas','Buscar','Del catálogo','Ver todos los productos','Catálogo temporalmente no disponible.','Producto de ejemplo'],
  de:['Katalog','Kategorien','Registrieren','Finde deinen nächsten Artikel.','Entdecke den CNFansSP-Katalog für deine RizzitGO-Einkaufsliste.','Suche Trikots, Sneaker oder Jacken','Suchen','Aus dem Katalog','Alle Produkte ansehen','Katalog vorübergehend nicht verfügbar.','Beispielprodukt'],
  fr:['Catalogue','Catégories','Inscription','Trouvez votre prochain article.','Parcourez CNFansSP pour votre liste RizzitGO.','Essayez maillots, baskets ou vestes','Rechercher','Dans le catalogue','Voir tous les produits','Catalogue temporairement indisponible.','Produit exemple'],
  it:['Catalogo','Categorie','Registrati','Trova il tuo prossimo acquisto.','Sfoglia il catalogo CNFansSP per la tua lista RizzitGO.','Prova maglie, scarpe o giacche','Cerca','Dal catalogo','Tutti i prodotti','Catalogo temporaneamente non disponibile.','Prodotto di esempio'],
  pt:['Catálogo','Categorias','Criar conta','Encontre o seu próximo artigo.','Explore o catálogo CNFansSP para a sua lista RizzitGO.','Experimente camisolas, ténis ou casacos','Pesquisar','Do catálogo','Ver todos os produtos','Catálogo temporariamente indisponível.','Produto de exemplo'],
  nl:['Catalogus','Categorieën','Registreren','Vind je volgende aankoop.','Bekijk de CNFansSP-catalogus voor je RizzitGO-lijst.','Probeer shirts, sneakers of jassen','Zoeken','Uit de catalogus','Alle producten bekijken','Catalogus tijdelijk niet beschikbaar.','Voorbeeldproduct'],
  pl:['Katalog','Kategorie','Zarejestruj się','Znajdź kolejną rzecz.','Przeglądaj katalog CNFansSP i stwórz listę RizzitGO.','Spróbuj: koszulki, buty lub kurtki','Szukaj','Z katalogu','Wszystkie produkty','Katalog jest chwilowo niedostępny.','Przykładowy produkt']
};
const categoryPaths = ['/shoes/','/hoodies-sweaters/','/t-shirts/','/jackets/','/pants-shorts/','/headwear/','/accessories/','/short-sets/','/electronics/','/other-stuff/','/jersey/'];
const categoryLabels = Object.fromEntries(Object.entries({
  zh:'鞋类|卫衣|T 恤|夹克|裤装|帽饰|配饰|短装套装|电子产品|其他|球衣',
  es:'Calzado|Sudaderas|Camisetas|Chaquetas|Pantalones|Gorras|Accesorios|Conjuntos cortos|Electrónica|Otros|Camisetas deportivas',
  de:'Schuhe|Sweatshirts|T-Shirts|Jacken|Hosen|Kopfbedeckungen|Zubehör|Kurze Sets|Elektronik|Sonstiges|Trikots',
  fr:'Chaussures|Sweats|T-shirts|Vestes|Pantalons|Casquettes|Accessoires|Ensembles courts|Électronique|Autres|Maillots',
  it:'Scarpe|Felpe|Magliette|Giacche|Pantaloni|Cappelli|Accessori|Completi corti|Elettronica|Altro|Maglie sportive',
  pt:'Calçado|Sweatshirts|T-shirts|Casacos|Calças|Bonés|Acessórios|Conjuntos curtos|Eletrónica|Outros|Camisolas desportivas',
  nl:'Schoenen|Sweaters|T-shirts|Jassen|Broeken|Hoofddeksels|Accessoires|Korte sets|Elektronica|Overig|Sportshirts',
  pl:'Buty|Bluzy|Koszulki|Kurtki|Spodnie|Nakrycia głowy|Akcesoria|Krótkie zestawy|Elektronika|Inne|Koszulki sportowe'
}).map(([locale, labels]) => [locale, Object.fromEntries(labels.split('|').map((label, i) => [categoryPaths[i], label]))]));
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
    const guideIndex = guides.findIndex(([slug]) => route === '/guides/' + slug);
    const guide = guides[guideIndex];
    const isHome = route === '/';
    const isCatalog = isHome || ['/catalog','/categories'].includes(route);
    if (!isCatalog && !guide && !['/faq','/guides'].includes(route)) return new Response(null,{status:404});
    const requested = prefix ?? url.searchParams.get('lang');
    const lang = Object.hasOwn(languages, requested) ? requested : 'en';
    const [nav, categories, register, headline, intro, placeholder, search, picks, all, unavailable, sample] = languages[lang];
    const local = (path, locale = lang) => (locale === 'en' ? '' : '/' + locale) + path;
    const localizedFaq = lang === 'zh' ? zhFaq : faq;
    const titles = guideTitles[lang]?.split('|');
    const localizedGuides = guides.map(([slug, title, ...body], i) =>
      lang === 'zh' ? [slug, ...zhGuides[i]] : [slug, titles?.[i] ?? title, ...body]);
    const editorialLang = lang === 'zh' ? 'zh' : 'en';
    const faqLabel = ({en:'FAQ',zh:'常见问题',es:'Preguntas frecuentes',de:'Häufige Fragen',fr:'Questions fréquentes',it:'Domande frequenti',pt:'Perguntas frequentes',nl:'Veelgestelde vragen',pl:'Najczęstsze pytania'})[lang];
    const siteTitle = lang === 'zh' ? 'RizzitGO 商品目录' : 'RizzitGO ' + nav;
    const guidesLabel = ({en:'Guides',zh:'购买指南',es:'Guías',de:'Ratgeber',fr:'Guides',it:'Guide',pt:'Guias',nl:'Gidsen',pl:'Poradniki'})[lang];
    const heading = localizedGuides[guideIndex]?.[1] ?? ({'/faq':'RizzitGO · ' + faqLabel,'/guides':guidesLabel,'/catalog':nav,'/categories':categories})[route] ?? siteTitle;
    const renderGuide = ([slug,title]) => `<a class="tile" href="${local('/guides/'+slug)}">${escape(title)}</a>`;
    const renderFaq = ([question,answer],index) => `<details id="faq-${index+1}"><summary>${escape(question)}</summary><p>${escape(answer)}</p></details>`;
    const sources = `<p class="sources"><a href="https://rizzitgo.com/how-it-work/">RizzitGO · ${lang === 'zh' ? '官方购买流程' : 'How it works'}</a> · <a href="https://www.cnfanssp.com/AllProducts/6667.html">CNFansSP · Jersey-60</a></p>`;
    let cards = '', chips = '';
    if (isCatalog) try {
      const response = await fetch(catalog,{signal:AbortSignal.timeout(8000)});
      if (!response.ok) throw new Error('Catalog unavailable');
      const html = await response.text();
      const lists = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap(([,data]) => {
        try { return (JSON.parse(data).itemListElement ?? []).filter(entry => entry.item?.image && entry.url); } catch { return []; }
      });
      cards = lists.slice(0,6).map(({url,item}) => `<a class="card" href="${sourceUrl(url)}"><img loading="lazy" src="${sourceUrl(item.image)}" alt=""><div><h3>${escape(item.name.trim())}</h3><span>${escape(item.offers.price)}</span></div></a>`).join('');
      chips = [...html.matchAll(/class="filter-btn[^"]*" onclick="window\.location\.href='([^']+)'">\s*<span class="btn-text">([^<]+)<\/span>/g)].slice(1).map(([,path,label]) => `<a href="${sourceUrl(path)}">${escape(categoryLabels[lang]?.[path] ?? label)}</a>`).join('');
    } catch (error) { console.error(error.message); }
    const homeCards = `<section><div class="head"><h2>${faqLabel}</h2><a href="${local('/faq')}">${faqLabel}</a></div><div class="tiles">${localizedFaq.slice(0,3).map(([question],i)=>`<a class="tile" href="${local('/faq')}#faq-${i+1}">${escape(question)}</a>`).join('')}</div></section><section><div class="head"><h2>${guidesLabel}</h2><a href="${local('/guides')}">${guidesLabel}</a></div><div class="tiles">${localizedGuides.slice(0,3).map(renderGuide).join('')}</div></section>`;
    const freightSource = `<p class="sources"><a href="https://rizzitgo.com/freight-calculator/">RizzitGO · ${lang === 'zh' ? '官方运费计算器' : 'Freight calculator'}</a></p>`;
    const articleSources = ['shipping-cost','parcel-tracking','coupons'].includes(guide?.[0]) ? sources + freightSource : sources;
    const note = guideNotes[guide?.[0]];
    const nextGuide = localizedGuides[(guideIndex + 1) % localizedGuides.length];
    const related = guide ? `<p class="sources"><a href="${local('/guides/' + nextGuide[0])}">${escape(nextGuide[1])}</a></p>` : '';
    const article = guide ? `<article><h1>${escape(heading)}</h1><div lang="${editorialLang}">${localizedGuides[guideIndex].slice(2).map(p=>`<p>${escape(p)}</p>`).join('')}${lang !== 'zh' && note ? `<h2>${escape(note[0])}</h2><p>${escape(note[1])}</p>` : ''}${articleSources}</div>${related}</article>` : '';
    const editorial = route === '/faq' ? `<section class="faq-list"><h1>${heading}</h1><div lang="${editorialLang}">${localizedFaq.map(renderFaq).join('')}${sources}</div></section>` : route === '/guides' ? `<section><h1>${heading}</h1><div class="tiles">${localizedGuides.map(renderGuide).join('')}</div></section>` : article;
    return new Response(`<!doctype html><html lang="${lang}"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="canonical" href="${canonical}${local(route)}"><title>${escape(heading)}</title><link rel="icon" href="${favicon}">${codes.map(code=>`<link rel="alternate" hreflang="${code}" href="${escape(new URL(local(route,code),canonical).href)}">`).join('')}
${/^G-[A-Z0-9]+$/.test(env.GA_MEASUREMENT_ID ?? '') ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${env.GA_MEASUREMENT_ID}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${env.GA_MEASUREMENT_ID}');</script>` : ''}
<style>
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:#f5f7fa;color:#161c2b;font:16px/1.55 system-ui,sans-serif}a{color:inherit;text-decoration:none}a:focus-visible,button:focus-visible,input:focus-visible,select:focus-visible{outline:3px solid #6ca345;outline-offset:3px}.wrap{width:min(1170px,calc(100% - 36px));margin:auto}header{background:white;border-bottom:1px solid #e2e7de}.bar{display:flex;align-items:center;justify-content:space-between;gap:15px;padding:16px 0;flex-wrap:wrap}.brand{font-size:24px;font-weight:900;letter-spacing:-1px}.brand b{color:#397040}nav,.actions{display:flex;align-items:center;gap:18px;flex-wrap:wrap}.button,button{background:#d3f591;color:#182a16;font:inherit;font-weight:750;padding:10px 17px;border:0;border-radius:9px;cursor:pointer;display:inline-block}select{font:inherit;padding:8px;border:1px solid #d4ddd0;border-radius:8px;background:white}.hero{background:#173426;border-radius:24px;margin-top:28px;padding:clamp(24px,6vw,76px);color:white}.hero h1{font-size:clamp(36px,6vw,72px);line-height:1.02;letter-spacing:-.055em;margin:0;max-width:780px}.hero p{color:#d9e8d8;margin:17px 0 25px}.search{display:flex;gap:8px;max-width:650px;padding:7px;background:white;border-radius:12px}.search input{min-width:0;flex:1;border:0;border-radius:7px;padding:9px;font:inherit}.chipset{display:flex;flex-wrap:wrap;gap:9px}.chipset a{padding:8px 13px;background:white;border:1px solid #dce4d8;border-radius:24px}.head{display:flex;justify-content:space-between;gap:12px;align-items:center}.head a,footer a{ text-decoration:underline;text-underline-offset:4px}.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}.card{display:block;background:white;border:1px solid #e1e6dd;border-radius:15px;overflow:hidden}.card:hover,.chipset a:hover{border-color:#648954}.card img{display:block;width:100%;aspect-ratio:1.25;object-fit:contain;background:#eff2ed}.card div{padding:13px}.card h3{margin:0 0 6px;font-size:16px}.card span{color:#346440;font-weight:750}section{margin:27px 0}footer{padding:20px 0 30px;color:#526257}@media(max-width:720px){.grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.bar nav{order:3;width:100%}.hero{margin-top:16px}.head h2{font-size:20px}.actions{gap:6px}}
.brand img{width:115px;height:38px;object-fit:contain;display:block}.tiles{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.tile,details{background:white;border:1px solid #dce4d8;border-radius:10px;padding:12px 15px}.tile:hover{border-color:#648954}details{margin:6px 0}summary{cursor:pointer;font-weight:650}details:target{border-color:#397040}details p{margin:8px 0}.sources a{text-decoration:underline}article{max-width:70ch;margin:30px auto}article h1{line-height:1.14;font-size:clamp(27px,6vw,46px)}@media(max-width:720px){.tiles{grid-template-columns:1fr}.tile,details{padding:9px 12px}.card img{aspect-ratio:1.55}.card div{padding:8px}.bar nav{gap:12px}.hero h1{font-size:36px}} 
@media(max-width:720px){
.bar{gap:8px;padding:9px 0}
.bar nav{order:3;width:100%;display:flex;justify-content:space-between;gap:5px}
.brand img{width:128px;height:40px}
.actions select{max-width:140px}
.faq-list details{padding:7px 10px;margin:5px 0}
.faq-list summary{line-height:1.35}
article{margin:18px auto}
article p{margin:12px 0}
}
</style>
<header><div class="wrap bar"><a class="brand" href="${local('/')}"><img src="${logo}" width="156" height="48" alt="RizzitGO"></a><nav><a href="${local('/catalog')}">${nav}</a><a href="${local('/categories')}">${categories}</a><a href="${local('/faq')}">${faqLabel}</a><a href="${local('/guides')}">${guidesLabel}</a></nav><div class="actions"><select aria-label="Language / 语言" onchange="location.href=this.value">${Object.entries(languageNames).map(([code,name])=>`<option value="${local(route,code)}" ${code===lang?'selected':''}>${name}</option>`).join('')}</select><a class="button" href="https://rizzitgo.com/">${register}</a></div></div></header>
<main class="wrap">${isHome ? `<section class="hero"><h1>${headline}</h1><p>${intro}</p><form class="search" action="${origin}/search.html"><input type="hidden" name="channelid" value="2"><input aria-label="${search}" name="keywords" required placeholder="${placeholder}"><button>${search}</button></form></section>` : ''}
${isHome || route === '/categories' ? `<section id="categories"><h2>${categories}</h2><div class="chipset">${chips || `<a href="${catalog}">${all}</a>`}</div></section>` : ''}
${isHome || route === '/catalog' ? `<section id="catalog"><div class="head"><h2>${picks}</h2><a href="${catalog}">${all}</a></div><div class="grid">${cards || `<p>${unavailable}</p>`}</div></section>` : ''}${isHome ? homeCards : editorial}</main>
<script>
function expandLinkedQuestion() {
  const question = document.getElementById(location.hash.slice(1));
  if (question instanceof HTMLDetailsElement) question.open = true;
}
addEventListener('hashchange', expandLinkedQuestion);
expandLinkedQuestion();
</script>
<footer class="wrap"><a href="${origin}/AllProducts/6667.html">${sample} · ID7632511460</a> · <a href="https://rizzitgo.com/product/weidian/7632511460">RizzitGO · ID7632511460</a> · <a href="${origin}">CNFansSP</a></footer></html>`,{headers:{'content-type':'text/html; charset=utf-8'}});
  }
};
