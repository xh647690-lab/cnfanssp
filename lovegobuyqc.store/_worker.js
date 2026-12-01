const guides = [
 ['lovegobuy-spreadsheet','How to use a LoveGoBuy spreadsheet','2026-12-01','https://lovegobuysheet.org/guide.html',
  ['Start with the category, then narrow the results','Use the CNFansSP category links for broad browsing. Search by a distinctive product name or model if you already have a shortlist. Keep a note of the exact listing URL so you can compare versions later.'],
  ['Verify the listing before ordering','Open the CNFansSP detail page and locate the original seller or LoveGoBuy link. Compare the listing photos, selected version and price with the catalog card. Two cards with similar photos can lead to different sellers or batches.'],
  ['Keep a short record','Save the seller URL, size and color next to your shipping estimate. This gives you a reference when the warehouse photos arrive.']],
 ['how-to-buy-on-lovegobuy','How to buy on LoveGoBuy from a seller link','2026-12-01','https://lovegobuyfindsheet.com/guide/how-to-buy/',
  ['Open the item','Follow the LoveGoBuy link on a CNFansSP detail page or paste the original seller link into LoveGoBuy. Check the title, seller and gallery against the source page before choosing an option.'],
  ['Confirm the selection','Choose the exact size, color and quantity. Review item price and any domestic delivery shown at checkout. Keep a copy of the listing and your selection for the warehouse check.'],
  ['Review the parcel separately','When the item reaches the warehouse, inspect the available QC photos. Review the parcel estimate and final shipping options when you have the combined package details.']],
 ['lovegobuy-qc-photos','LoveGoBuy QC photos: what to check at the warehouse','2026-12-01','https://lovegobuyfindsheet.com/qc/',
  ['Match the ordered option','Compare the label, color, visible size markings and number of pieces to the order record. For clothing, check whether the photos show the garment laid flat and whether any measurement is readable.'],
  ['Check visible condition','Look at seams, closures and areas where marks or damage would matter to you. Warehouse lighting can change how a color appears, so compare several angles if available.'],
  ['Decide before building the parcel','When a detail is unclear, check the order interface for available photo or support options. If there is a discrepancy, review the item’s return terms before combining it with other parcels.']],
 ['lovegobuy-link-converter','LoveGoBuy link conversion for Weidian, Taobao and 1688','2026-11-30','https://www.lovegobuyfinder.com/link-converter/',
  ['Identify the marketplace','A Weidian item URL usually contains itemID. Taobao listings usually use an id query parameter, while 1688 offer links put the identifier in the path. Resolve a shortened link to the seller page first.'],
  ['Open the equivalent LoveGoBuy listing','Paste the original URL into LoveGoBuy, or use the existing LoveGoBuy link on the CNFansSP detail page when available. A converted URL carries both the marketplace and item ID.'],
  ['Check the resulting page','Compare seller, version and photos. If you have only a number such as 7632511460, locate the original listing or establish its marketplace before constructing a purchase link.']],
 ['lovegobuy-shipping-estimate','LoveGoBuy shipping estimates: comparing parcel options','2026-11-30','https://www.lovegobuy.com/',
  ['Start with your destination and parcel','Use your country or region and the best available weight and dimensions. Treat a pre-purchase estimate as provisional until packaging details are available.'],
  ['Compare the route terms','Compare what each displayed route includes, any restrictions, the delivery estimate and the applicable billing weight. Recheck the quote if you change packaging or split the parcel.'],
  ['Calculate the overall cost','Record the item total, domestic delivery where shown, international quote and optional services separately. Use the final parcel checkout for the amount payable.']],
 ['lovegobuy-size-guide','LoveGoBuy size guide: read the seller’s chart','2026-11-30','https://lovegobuy.cc/guide/faq/',
  ['Measure something that fits','Lay a similar garment flat. For a top, record chest width, shoulder and length. For trousers, record waist, rise and inseam. Use the same unit as the seller chart.'],
  ['Match the chart to the exact option','Check whether chest and waist figures are flat widths or circumferences. Compare the measurements for the seller and style you are ordering because sizing can vary by listing.'],
  ['Use QC for a second check','If measurement photos are available, compare them to your order and the chart. Ask about a visible mismatch before confirming shipment.']],
 ['lovegobuy-weidian-item-id','How to find a Weidian item ID for LoveGoBuy','2026-11-29','https://www.lovegobuyfinder.com/link-converter/',
  ['Find the source URL','From the catalog, open the source listing and look for itemID in the address. Keep the entire URL so you preserve the marketplace and can identify the original seller.'],
  ['Distinguish the two IDs','The CNFansSP detail page can have its own page identifier. Copy the seller listing ID from the source link when comparing across agents.'],
  ['Verify the match','Use the seller page and agent page together. Compare their title, pictures and available options before you commit to the item.']],
 ['lovegobuy-item-price','LoveGoBuy prices: from listing price to parcel total','2026-11-29','https://lovegobuyfindsheet.com/faq/',
  ['Read the selected price','The price on a catalog card is a reference. Change the variant on the seller or agent page and confirm the amount displayed for your exact selection.'],
  ['Track each cost separately','Write down the selected item price, domestic delivery if applicable and any service choices. Add the international parcel estimate separately and note each currency.'],
  ['Recheck at checkout','Review the amount and currency displayed on the order and parcel summaries. Keep the agent’s actual amounts when comparing estimates later.']],
 ['lovegobuy-parcel-consolidation','LoveGoBuy parcel consolidation after warehouse QC','2026-11-29','https://www.lovegobuy.com/',
  ['Inventory what has arrived','Check that each expected item shows a warehouse status and review its available QC photos. Resolve size, color or quantity mismatches before proceeding.'],
  ['Compare combined and split parcels','If the interface offers both options, check the weight, dimensions and eligible routes for each configuration. Large retail boxes can change the package dimensions.'],
  ['Review shipment details','Confirm recipient address, service choices and the final charge in the parcel screen. Save the parcel reference for tracking.']],
 ['lovegobuy-product-link-not-working','LoveGoBuy product link not working? Trace the original listing','2026-11-28','https://lovegobuy.cc/guide/faq/',
  ['Test the seller page','Open the original listing from CNFansSP and check whether its product and variants still appear. Resolve any shortened URL before retrying in LoveGoBuy.'],
  ['Check that the right ID is being used','Compare the marketplace and listing ID in the source and agent links. If the source loads, paste that full URL into LoveGoBuy and compare the result.'],
  ['Verify a replacement before ordering','If the original listing has disappeared, use the model name to search for a replacement. Compare seller, photos, measurements and options on the new listing.']],
];
const faqs = [
 ['What is this LoveGoBuy spreadsheet?','An independent catalog entry point that displays live product cards from CNFansSP and links to their original details.'],
 ['Where do the product photos come from?','The preview uses the original image URLs listed on CNFansSP product cards.'],
 ['How do I search the catalog?','Enter a product name or keyword. The form opens the corresponding search results on CNFansSP.'],
 ['How do categories work?','Each category opens its matching directory on CNFansSP.'],
 ['Where is the full product description?','Open a product card to view its CNFansSP detail page.'],
 ['Where do I place an order?','Use the LoveGoBuy purchasing link shown on the CNFansSP detail page when available. Complete the order on LoveGoBuy.'],
 ['How can I sign up?','Open LoveGoBuy and use the account controls provided on the official website.'],
 ['Can I use a Weidian link?','Copy the complete seller URL into LoveGoBuy and verify the product page that opens.'],
 ['Can I use Taobao or 1688 links?','LoveGoBuy accepts marketplace links including Taobao and 1688. Compare the resulting item with the source.'],
 ['Why does a CNFansSP link contain a different ID?','Its detail page can have an internal page ID. The seller link carries the marketplace listing ID.'],
 ['What is 7632511460?','It is a product ID supplied for this project. Verify its source marketplace before using it in a purchase URL.'],
 ['Why might an item fail to open?','The seller listing may have changed or the marketplace or ID may be incorrect. Open the original seller URL to check.'],
 ['Is the catalog price the checkout total?','Use the selected variant price and order summary on LoveGoBuy. International parcel shipping is reviewed separately.'],
 ['How should I choose a size?','Compare the seller’s measurements with a similar garment you own and confirm whether the chart uses flat or circumference figures.'],
 ['What are warehouse QC photos?','They are photos associated with the item’s warehouse inspection. Check the order interface for the available images.'],
 ['What should I look for in QC photos?','Check the ordered color, size marking, quantity and visible condition. Review any discrepancy before shipment.'],
 ['What if QC photos are unclear?','Check the available photo or support options in the order interface and ask about the specific detail you need to see.'],
 ['How do I estimate international shipping?','Use the official estimate or parcel interface with your destination and available weight and dimensions.'],
 ['Can several items ship together?','Review consolidation options once the items have arrived at the warehouse and their QC has been checked.'],
 ['How can I track a parcel?','Open the parcel record on LoveGoBuy and use the tracking number and carrier listed there.'],
 ['Where can I check return options?','Consult the item’s current order controls and return policy before requesting a return or shipping it onward.'],
 ['Does switching languages translate seller titles?','The selector changes the site navigation and home interface. Seller product titles retain the original CNFansSP wording.'],
];
const faqDate = '2026-12-01';
const production = 'https://lovegobuyqc.store';
const main = 'https://www.cnfanssp.com';
const official = 'https://www.lovegobuy.com/';
const icon = main + '/template/moban/pc/static/images/lovegobuy.webp';
const categories = new Map([
  ['shoes','Shoes'], ['hoodies-sweaters','Sweatshirts'], ['t-shirts','T-shirts'],
  ['jackets','Jackets'], ['pants-shorts','Pants & shorts'], ['headwear','Headwear'],
  ['accessories','Accessories'], ['short-sets','Short sets'], ['electronics','Electronics'],
  ['other-stuff','Other finds'], ['jersey','Jerseys'],
]);
const languages = {
  en: ['English','Find your next pickup.','Browse real finds from the CNFansSP catalog and open the source listing for details.','Search the catalog','Search','Browse categories','From the catalog','View details','Shop on LoveGoBuy','Browse all products','Catalog temporarily unavailable. Open CNFansSP to keep browsing.','Categories','Home','Independent spreadsheet. Product data and images from CNFansSP.','Product name or keywords','How to buy'],
  zh: ['简体中文','发现下一件好物。','浏览 CNFansSP 主站的真实商品，打开原详情查看规格和来源。','搜索商品目录','搜索','浏览分类','主站商品','查看详情','前往 LoveGoBuy','浏览全部商品','暂时无法读取商品，可前往 CNFansSP 继续浏览。','分类','首页','独立商品目录。商品资料和图片来自 CNFansSP。','商品名或关键词','购买指南'],
  es: ['Español','Encuentra tu próxima compra.','Explora el catálogo de CNFansSP y abre la ficha original para ver los detalles.','Buscar en el catálogo','Buscar','Explorar categorías','Del catálogo','Ver detalles','Comprar en LoveGoBuy','Ver todos los productos','Catálogo no disponible. Visita CNFansSP para seguir explorando.','Categorías','Inicio','Catálogo independiente. Datos e imágenes de CNFansSP.','Nombre o palabras clave','Cómo comprar'],
  fr: ['Français','Trouvez votre prochain achat.','Parcourez le catalogue CNFansSP et ouvrez la fiche originale pour voir les détails.','Rechercher dans le catalogue','Rechercher','Parcourir les catégories','Dans le catalogue','Voir les détails','Acheter sur LoveGoBuy','Voir tous les produits','Catalogue indisponible. Consultez CNFansSP pour continuer.','Catégories','Accueil','Catalogue indépendant. Données et images de CNFansSP.','Nom du produit ou mots-clés','Comment acheter'],
};
const localizedCategories = {
  zh: ['鞋类','卫衣','T 恤','外套','裤装','帽饰','配饰','短装套装','电子产品','其他好物','球衣'],
  es: ['Calzado','Sudaderas','Camisetas','Chaquetas','Pantalones','Gorras','Accesorios','Conjuntos','Electrónica','Otros','Camisetas deportivas'],
  fr: ['Chaussures','Sweats','T-shirts','Vestes','Pantalons','Casquettes','Accessoires','Ensembles','Électronique','Autres','Maillots'],
};
const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[char]);
function safeURL(value, host = new URL(main).hostname) {
  if (!value) return '';
  const url = new URL(value, main);
  return url.protocol === 'https:' && url.hostname === host ? url.href : '';
}
async function catalog() {
  const response = await fetch(main + '/AllProducts/', {signal: AbortSignal.timeout(5000)});
  if (!response.ok) return [];
  const rows = [];
  const current = () => rows.at(-1);
  const parser = new HTMLRewriter()
    .on('.product-grid .product-card', {element() { rows.push({name:'',price:''}); }})
    .on('.product-card a.product-image', {element(el) { current().link = safeURL(el.getAttribute('href')); }})
    .on('.product-card a.product-image img', {element(el) {
      current().image = safeURL(el.getAttribute('data-src') || el.getAttribute('src'));
    }})
    .on('.product-card .product-name', {text(chunk) { current().name += chunk.text; }})
    .on('.product-card .product-price', {text(chunk) { current().price += chunk.text; }});
  await parser.transform(response).arrayBuffer();
  return rows.filter(row => row.link && row.name.trim()).slice(0, 8);
}
const css = `
*{box-sizing:border-box}body{margin:0;background:#fbfaf7;color:#152923;font:16px/1.55 system-ui,sans-serif}a{color:inherit;text-decoration:none}header{border-bottom:1px solid #dedfd6;background:#fbfaf7}.bar,main,footer{max-width:1200px;margin:auto;padding-inline:clamp(18px,5vw,64px)}.bar{min-height:72px;display:flex;align-items:center;justify-content:space-between;gap:18px}.brand{display:flex;align-items:center;gap:10px;font-weight:800;white-space:nowrap}.brand img{width:32px;height:32px;object-fit:contain;border-radius:8px}nav{display:flex;gap:22px;font-size:14px}select,button,input{font:inherit}select{border:1px solid #d7dcd3;border-radius:10px;padding:8px;background:white;color:#152923}.hero{margin-top:30px;background:#12372c;color:#f8fbf2;border-radius:28px;padding:clamp(27px,6vw,72px);background-image:radial-gradient(ellipse at 100% 0%,#286450,transparent 60%)}h1{font-size:clamp(40px,7vw,86px);line-height:.99;letter-spacing:-.065em;max-width:800px;margin:10px 0 20px}h2{font-size:clamp(23px,3vw,34px);letter-spacing:-.035em;margin:0}.hero p{max-width:560px;color:#d5e9dc;margin:0 0 22px}.hero small{color:#dafa9b;font-weight:700}form.search{display:flex;max-width:590px;gap:7px;background:white;padding:6px;border-radius:13px}input{flex:1;min-width:0;border:0;padding:10px;color:#142923;border-radius:8px}button,.buy{border:0;background:#dafa9b;color:#152923;border-radius:9px;padding:10px 15px;font-weight:750;cursor:pointer}.buy{display:inline-block;margin-top:16px;background:transparent;border:1px solid #a0c9b2;color:white}section{margin:30px 0}.section-head{display:flex;justify-content:space-between;gap:10px;align-items:baseline;margin-bottom:12px}.section-head a{font-size:14px;text-decoration:underline}.chips{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}.chips a{border:1px solid #dde2d9;border-radius:999px;padding:6px 13px;background:white;font-size:14px}.chips a:hover,.card:hover{border-color:#537d6a}.grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}.card{border:1px solid #e2e2d8;border-radius:16px;overflow:hidden;background:white;display:block}.card img{width:100%;aspect-ratio:4/3;object-fit:contain;background:#f4f5ef;display:block}.info{padding:11px 12px;display:grid;gap:4px}.name{font-weight:680;overflow-wrap:anywhere}.meta{display:flex;justify-content:space-between;gap:8px;color:#37604e;font-size:13px}footer{margin-top:30px;padding-block:24px;border-top:1px solid #e2e2d8;color:#486257;font-size:14px}a:focus-visible,input:focus-visible,select:focus-visible,button:focus-visible{outline:3px solid #659c48;outline-offset:2px}@media(max-width:680px){.grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.bar{min-height:60px}.bar nav{display:none}.hero{margin-top:16px;border-radius:19px}.info{padding:8px}.meta{flex-wrap:wrap}section{margin:23px 0}}
`;
const editorialCSS = `
.editions{display:grid;grid-template-columns:1fr 1fr;gap:20px}.resource-list{list-style:none;margin:0;padding:0;display:grid;gap:8px}.resource-list li{border:1px solid #dde2d9;border-radius:12px;background:white;display:grid;gap:2px;padding:9px 13px}.resource-list a{font-weight:650}.resource-list a:hover{text-decoration:underline}time{color:#486257;font-size:13px}.reading{max-width:880px;padding-top:30px}.reading h1{font-size:clamp(34px,6vw,62px);line-height:1.08}.reading h2{font-size:clamp(21px,3vw,29px)}.reading article p{margin:7px 0 0}.reading article section{margin:18px 0}.reading article a{color:#315e4c;text-decoration:underline}.questions{display:grid;gap:5px}.questions details{background:white;border:1px solid #dde2d9;border-radius:9px;padding:6px 10px}.questions summary{cursor:pointer;font-weight:620}.questions p{margin:5px 0 7px}
@media(max-width:680px){.bar{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px;padding-block:10px}.bar .brand{font-size:13px;white-space:normal}.bar select{grid-column:2;grid-row:1;max-width:135px;font-size:13px}.bar nav{display:flex;grid-column:1/-1;gap:14px;flex-wrap:wrap}.editions{grid-template-columns:1fr;gap:0}.editions section{margin:12px 0}.grid .card:nth-child(n+5){display:none}.reading{padding-top:14px}.reading .resource-list li{padding-block:7px}.questions summary{font-size:14px}}
`;
export default {async fetch(request, env = {}) {
  const url = new URL(request.url);
  if (url.pathname === '/robots.txt') return new Response('User-agent: *\nAllow: /\nSitemap: '+production+'/sitemap.xml\n', {headers:{'Content-Type':'text/plain; charset=utf-8'}});
  if (url.pathname === '/sitemap.xml') {
    const paths = ['/', '/categories/', '/faq/', '/guides/', ...guides.map(([slug]) => '/guides/'+slug+'/')];
    return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+paths.map(path => '<url><loc>'+production+path+'</loc></url>').join('')+'</urlset>', {headers:{'Content-Type':'application/xml; charset=utf-8'}});
  }
  const route = url.pathname.replace(/\/$/, '') || '/';
  const article = guides.find(([slug]) => route === '/guides/' + slug);
  if (!['/', '/faq','/guides','/categories'].includes(route) && !article) {
    return new Response('Not found',{status:404});
  }
  const code = Object.hasOwn(languages,url.searchParams.get('lang')) ? url.searchParams.get('lang') : 'en';
  const [,title,description,searchLabel,searchButton,browse,featured,details,buy,all,unavailable,categoryLabel,home,footer,placeholder] = languages[code];
  const products = route === '/' ? await catalog().catch(() => []) : [];
  const labels = {en:['FAQ','Guides','Read all','Sources'],zh:['常见问题','购买指南','查看全部','参考资料'],es:['Preguntas frecuentes','Guías','Ver todo','Fuentes'],fr:['FAQ','Guides','Tout voir','Sources']};
  const [faqLabel,guideLabel,readAll,sources] = labels[code];
  const lang = '?lang=' + code;
  const link = (path,label) => '<a href="'+path+lang+'">'+escape(label)+'</a>';
  const guideList = items => items.map(([slug,title,date]) => '<li>'+link('/guides/'+slug+'/',title)+' <time datetime="'+date+'">'+date+'</time></li>').join('');
  const faqList = (items,offset=0) => items.map(([question,answer],index) => '<details id="q'+(index+offset+1)+'"><summary>'+escape(question)+'</summary><p>'+escape(answer)+'</p></details>').join('');
  const previews = '<div class="editions"><section><div class="section-head"><h2>'+faqLabel+'</h2>'+link('/faq/',readAll)+'</div><ul class="resource-list">'+faqs.slice(0,3).map(([question],index) => '<li><a href="/faq/'+lang+'#q'+(index+1)+'">'+escape(question)+'</a><time datetime="'+faqDate+'">'+faqDate+'</time></li>').join('')+'</ul></section><section><div class="section-head"><h2>'+guideLabel+'</h2>'+link('/guides/',readAll)+'</div><ul class="resource-list">'+guideList(guides.slice(0,3))+'</ul></section></div>';
  const titleLabel = article?.[1] ?? ({'/faq':faqLabel,'/guides':guideLabel,'/categories':categoryLabel}[route] ?? 'LoveGoBuy Spreadsheet');
  const options = Object.entries(languages).map(([key,[name]]) => '<option value="'+url.pathname+'?lang='+key+'"'+(key===code?' selected':'')+'>'+name+' '+key.toUpperCase()+'</option>').join('');
  const chips = [...categories].map(([slug,label], index) => '<a href="'+main+'/'+slug+'/">'+escape(localizedCategories[code]?.[index] ?? label)+'</a>').join('');
  const cards = products.map(({image,link,name,price}) => '<a class="card" href="'+escape(link)+'">'+(image?'<img loading="lazy" src="'+escape(image)+'" alt="'+escape(name.trim())+'">':'')+'<div class="info"><span class="name">'+escape(name.trim())+'</span><span class="meta"><span>'+(price.trim()?'¥'+escape(price.trim()):'')+'</span><span>'+details+'</span></span></div></a>').join('');
  const catalogBody = '<div class="hero"><small>LoveGoBuy Spreadsheet</small><h1>'+title+'</h1><p>'+description+'</p><form class="search" action="'+main+'/search.html" method="get"><input type="hidden" name="channelid" value="2"><input name="keywords" aria-label="'+searchLabel+'" placeholder="'+placeholder+'" required><button>'+searchButton+'</button></form><a class="buy" href="'+official+'">'+buy+'</a></div><section id="categories"><h2>'+browse+'</h2><div class="chips">'+chips+'</div></section><section><div class="section-head"><h2>'+featured+'</h2><a href="'+main+'/AllProducts/">'+all+'</a></div>'+(cards?'<div class="grid">'+cards+'</div>':'<p>'+unavailable+'</p>')+'</section>' + previews;
  const articleBody = article ? '<article lang="en"><time datetime="'+article[2]+'">'+article[2]+'</time><h1>'+escape(article[1])+'</h1>'+article.slice(4).map(([heading,body]) => '<section><h2>'+escape(heading)+'</h2><p>'+escape(body)+'</p></section>').join('')+'<p>'+sources+' · <a href="'+escape(article[3])+'">'+escape(new URL(article[3]).hostname)+'</a></p>'+link('/guides/',guideLabel)+'</article>' : '';
  const faqBody = '<h1>'+faqLabel+'</h1><div class="questions" lang="en">'+faqList(faqs)+'</div>';
  const guideBody = '<h1>'+guideLabel+'</h1><ul class="resource-list" lang="en">'+guideList(guides)+'</ul>';
  const internal = articleBody || ({'/faq':faqBody,'/guides':guideBody,'/categories':'<h1>'+browse+'</h1><div class="chips">'+chips+'</div>'}[route] ?? '');
  const canonical = production+(route === '/' ? '/' : route+'/');
  const measurementId = env.GA4_MEASUREMENT_ID ?? 'G-312F6FRBYR';
  const analytics = url.hostname === 'lovegobuyqc.store' && /^G-[A-Z0-9]+$/.test(measurementId ?? '') ? '<script async src="https://www.googletagmanager.com/gtag/js?id='+measurementId+'"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","'+measurementId+'");</script>' : '';
  const markup = '<!doctype html><html lang="'+code+'"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><link rel="canonical" href="'+canonical+'">'+analytics+'<title>'+escape(titleLabel)+'</title><link rel="icon" href="'+icon+'"><style>'+css+editorialCSS+'</style><header><div class="bar"><a class="brand" href="/'+lang+'"><img src="'+icon+'" alt="">LoveGoBuy Spreadsheet</a><nav>'+link('/',home)+link('/categories/',categoryLabel)+link('/faq/',faqLabel)+link('/guides/',guideLabel)+'</nav><select aria-label="Language / 语言" onchange="location.assign(this.value)">'+options+'</select></div></header><main'+(internal?' class="reading"':'')+'>'+(internal||catalogBody)+'</main><footer>'+footer+'</footer><script>function reveal(){const item=document.getElementById(location.hash.slice(1));if(item?.tagName==="DETAILS"){item.open=true;item.scrollIntoView()}}addEventListener("hashchange",reveal);reveal()</script></html>';
  return new Response(markup,{headers:{'Content-Type':'text/html; charset=utf-8'}});
}};
