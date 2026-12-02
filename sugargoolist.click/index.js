const blog = 'https://blog.sugargoo.com/';
const order = blog+'how-does-ordering-from-sugargoo-work-learn-how-to-buy-from-china-step-by-step/';
const qc = blog+'sugargoo-superbuy-mulebuy-kakobuy-check-qc-photos/';
const freight = blog+'sugargoo-freight-calculator/';
const simulation = blog+'sugargoo-pre-shipment-package-simulation-guide/';
const articles = [
 ['spreadsheet','How to use a Sugargoo spreadsheet','Build a shortlist from CNFansSP and verify each listing before importing it.', 'https://sugargoo-spreadsheets.com/guides/how-to-use-sugargoo-spreadsheet/',[
 ['Start with the catalog','Search CNFansSP for a product type, then open the listings that fit your budget. Keep the product title, marketplace and seller URL together when you save an item. This makes it easier to identify the original listing if you find a similar product later.'],
 ['Compare the same variant','Check whether two listings include the same size, color and quantity. A low starting price may belong to a different option than the one pictured. Use the listing page to confirm the exact variant and its price before you shortlist it.'],
 ['Move the source link to Sugargoo','Copy the seller link from the CNFansSP product page into Sugargoo. Compare the imported listing with the seller page, then select the variant again and review the order breakdown. Reopen the original listing if the imported result differs.']]],
 ['buying','How to buy with Sugargoo','Follow a first order from seller link through warehouse and parcel submission.',order,[
 ['Import the seller listing','Sign in to Sugargoo and paste the marketplace URL into the search bar. Compare the listing title, selected variant and quantity with your notes. Review the domestic shipping and any service options before placing the order.'],
 ['Review warehouse intake','When the seller ships to the warehouse, check which items have arrived. Open the inspection photos for each item and compare them with the order. Raise discrepancies before you submit the item for international shipment.'],
 ['Submit an international parcel','Select the stored items to ship together, enter the destination and check eligible lines. Compare the displayed cost, estimated timing and restrictions. Keep the order and parcel references so you can track both stages.']]],
 ['weidian','Sugargoo Weidian links and item IDs','Use Jersey-60 to distinguish the catalog URL from the original Weidian listing.', 'https://www.cnfanssp.com/AllProducts/6667.html',[
 ['Read the seller URL','Open Jersey-60 in CNFansSP. Its catalog page is /AllProducts/6667.html, and its seller link uses the Weidian itemID parameter with value 7632511460. Save the complete seller URL so the platform and ID travel together.'],
 ['Check the imported match','Paste the Weidian URL into Sugargoo. Compare the imported seller listing with the original and verify the jersey variant and measurements. If the item fails to import, reopen the seller URL to check whether the listing is still visible.'],
 ['Record the variant separately','A Weidian item ID can identify a listing with several options. Record the selected size and color in addition to the item ID. Compare those details again when the warehouse photos arrive.']]],
 ['taobao','How to import a Taobao link into Sugargoo','Find the full product URL and check the options that come through.',blog+'how-to-use-taobao-product-link-with-sugargoo/',[
 ['Copy the product page','From the seller listing, copy its share link or the complete product URL. Open short links to confirm they resolve to the intended listing. A storefront, search page or image link will give you less information to verify.'],
 ['Match the seller and options','Paste the link into Sugargoo and compare the imported item with Taobao. Check the seller, variant names and quantity. If a translated variant is ambiguous, compare its associated photo and the seller size chart.'],
 ['Recover from a failed import','Try the expanded seller URL. If the listing still cannot be loaded, check whether the seller removed it or the platform restricts the item. Ask Sugargoo support about the link if the seller page opens and you still cannot confirm the listing.']]],
 ['1688','Buying from 1688 through Sugargoo','Check order minimums, unit prices and inspection rules before ordering.',order,[
 ['Read the quantity tier','Check the minimum order quantity and whether the displayed unit price changes with volume. Multiply the applicable price by the intended units and verify whether you can mix variants within that minimum.'],
 ['Confirm the imported order','Compare the options available in Sugargoo with the supplier page. Keep a record of the colors, sizes and quantities you want, especially when a listing groups multiple styles under one title. Check domestic postage before paying.'],
 ['Plan the warehouse check','Review Sugargoo’s current inspection terms for 1688 before purchasing, particularly when you need individual pieces checked. On arrival, reconcile the received quantity with the order and request clarification about missing or unclear pieces.']]],
 ['qc-photos','How to review Sugargoo QC photos','Check color, labels, measurements and visible defects before shipping.',qc,[
 ['Match the item to your order','Open the warehouse photos next to the listing and order record. Confirm the overall style, color label and quantity first. If two variants look similar, use tag photos or distinguishing seams to tell them apart.'],
 ['Ask for the missing angle','Use close-ups to inspect relevant areas such as a zipper or a damaged corner. If fit matters, request a specific flat measurement and compare it with your own garment. Lighting and camera angle can change how color and proportions appear.'],
 ['Resolve discrepancies at the warehouse','Save the order reference, the expected option and the relevant photos. Send a concise description through Sugargoo support and check your available return or exchange options before committing the item to a parcel.']]],
 ['warehouse','Sugargoo warehouse and parcel consolidation','Track incoming orders and prepare items for shipment together.',order,[
 ['Track each domestic order','Watch the order status after purchase. An order can be split across domestic packages, so reconcile received pieces before assuming the full order has arrived. Keep warehouse items separate in your notes until they pass review.'],
 ['Group by readiness and eligibility','Select items that have arrived and passed your own checks. Compare grouping options when one item has a route restriction or when a large box affects dimensions. Check the storage terms shown in your account while waiting for other items.'],
 ['Check the parcel contents','Before submitting a parcel, review quantities, recipient information and packaging choices. Keep a record of which items went in each parcel so you can connect shipping updates with the original orders.']]],
 ['shipping-calculator','How to use the Sugargoo shipping calculator','Compare freight estimates using destination, weight and package dimensions.',freight,[
 ['Enter one realistic parcel profile','Choose your actual destination and use the best available estimate of packed weight and dimensions. Enter the same parcel profile when comparing lines so the quotes are comparable. Check whether the line accepts every item type in the parcel.'],
 ['Compare cost with service terms','Record the quoted price, estimated delivery range, tracking and any restrictions. Check whether a line bills by actual weight or volumetric weight and how it rounds the result. Compare services for the same parcel before deciding.'],
 ['Update the estimate after packing','Warehouse packing can change both weight and dimensions. Recheck the quote when better measurements become available and review the amount shown at parcel checkout. Keep the estimate separate from what you are ultimately charged.']]],
 ['volumetric-weight','Actual vs volumetric weight on Sugargoo','Understand how box size can change a shipping quote.',freight,[
 ['Separate scale weight from box volume','Actual weight is the parcel reading on a scale. Volumetric weight converts the package dimensions into a billing weight using a divisor set by the carrier or line. Check the current divisor and units in the line rules.'],
 ['Calculate a comparison','With a hypothetical divisor of 6000, a 40 × 30 × 25 cm carton has a volumetric weight of 5 kg. If it weighs 3 kg on a scale and the line charges the larger of the two figures, the comparison starts at 5 kg before any rounding.'],
 ['Check the packed dimensions','For bulky lightweight goods, compare quotes after reviewing outer packaging options. Keep enough protection for the item and use the dimensions of the final packed box when comparing services.']]],
 ['rehearsal-shipping','Sugargoo rehearsal shipping and package simulation','Decide when measured dimensions are worth getting before parcel submission.',simulation,[
 ['Identify what changes the decision','Simulation is most useful if uncertain dimensions could move the parcel into a different weight band or affect route eligibility. First compare estimates using plausible package sizes. If both scenarios produce the same choice, a more precise measurement may add little.'],
 ['Submit the intended parcel setup','Select the items you expect to send and set the packaging choices you want measured. Review the current service terms shown by Sugargoo. If you change contents or packaging afterward, recheck whether the measurements still apply.'],
 ['Compare again using the results','Use the reported packed weight and dimensions to compare the eligible lines. Review any updated price and confirm the route and address at dispatch. Keep the simulation figures together with your parcel record.']]]
];
const faqGroups = [
 ['catalog','Catalog and links',[
 ['Where does the product data come from?','Catalog cards, prices and images are read from CNFansSP. Open the main listing to see the source details.'],
 ['Where does search send me?','Search submits your keyword to CNFansSP. Try a product type such as Jersey or a name from a listing.'],
 ['Where do category buttons go?','Each category opens its matching CNFansSP category.'],
 ['What does product ID 7632511460 identify?','It identifies the original Weidian listing for Jersey-60. Its CNFansSP detail page number is 6667.'],
 ['Can I open seller photos from a product card?','Open the card to view the CNFansSP listing and follow its seller link for the original listing gallery.'],
 ['Do catalog prices include international delivery?','The card shows the amount displayed in the catalog. Review the item and the separate parcel freight quote in Sugargoo.'],
 ['Why does my product title stay in its original language?','The language selector translates site navigation. Product titles come from CNFansSP.'],
 ['What if the catalog is temporarily unavailable?','Use the CNFansSP catalog link or the search box to browse the main site directly.']]],
 ['ordering','Account and ordering',[
 ['Where can I register?','Open the official Sugargoo site, select the user icon and choose Register.'],
 ['Can I place an order on this directory?','Use the directory to locate the listing, then use your Sugargoo account to place the order.'],
 ['Which URL should I paste into Sugargoo?','Use the original seller URL from the CNFansSP details page.'],
 ['How do I verify a Weidian link?','Open the seller URL, check the itemID parameter and compare the imported listing with the seller page.'],
 ['Why is the selected variant a different price?','Product pages can show a starting price. Select the exact option and review the order breakdown.'],
 ['Can 1688 listings have a minimum quantity?','Check the supplier minimum and tier pricing for your selected variant before ordering.'],
 ['What should I do if a link fails to import?','Reopen the original seller URL to check availability. Ask Sugargoo support if the page opens and the import still fails.'],
 ['Can I change a size after placing an order?','Check the order status and contact Sugargoo promptly. The available options depend on processing and seller terms.']]],
 ['shipping','QC and shipping',[
 ['When can I see warehouse QC photos?','Check the item in your Sugargoo account after warehouse intake and inspection.'],
 ['How can I check sizing in QC photos?','Compare a relevant flat measurement against a similar garment you own. Request a specific measurement if it is missing.'],
 ['What if the inspection shows the wrong color?','Save the order details and photos, then contact Sugargoo before parcel submission.'],
 ['Can I ship multiple orders together?','Select eligible items that are ready in the warehouse and verify the combined parcel options.'],
 ['How do I estimate international shipping?','Use the official freight calculator with your destination, estimated packed weight and dimensions.'],
 ['Why can the final shipping price change?','Packing can change the measured weight and dimensions. Check the final parcel charge against the earlier estimate.'],
 ['What is volumetric weight?','It is a billing measure based on package dimensions and a divisor defined by the selected shipping line.'],
 ['When is rehearsal shipping useful?','Consider it if better measurements could change the eligible route, weight band or quoted price.']]]
];

const origin = 'https://www.cnfanssp.com';
const catalog = origin + '/AllProducts/';
const locales = {
 en:['English','Sugargoo Spreadsheet','Search the CNFansSP catalog or browse by category.','Search products','Search','Categories','Browse products','Full catalog','Register on Sugargoo','View details','Catalog is temporarily unavailable. Open CNFansSP to keep browsing.','Independent catalog · Product data from CNFansSP'],
 zh:['简体中文','Sugargoo 商品清单','搜索 CNFansSP 商品，或按分类浏览。','搜索商品','搜索','商品分类','浏览商品','全部商品','注册 Sugargoo','查看详情','商品暂时无法加载，可以前往 CNFansSP 继续浏览。','独立商品目录 · 商品数据来自 CNFansSP'],
 de:['Deutsch','Sugargoo-Produktliste','Durchsuche den CNFansSP-Katalog oder wähle eine Kategorie.','Produkte suchen','Suchen','Kategorien','Produkte entdecken','Gesamter Katalog','Bei Sugargoo registrieren','Details ansehen','Katalog vorübergehend nicht verfügbar. Öffne CNFansSP.','Unabhängiger Katalog · Produktdaten von CNFansSP'],
 es:['Español','Catálogo Sugargoo','Busca en CNFansSP o explora por categoría.','Buscar productos','Buscar','Categorías','Explorar productos','Catálogo completo','Registrarse en Sugargoo','Ver detalles','El catálogo no está disponible. Abre CNFansSP.','Catálogo independiente · Datos de CNFansSP'],
 fr:['Français','Catalogue Sugargoo','Recherchez sur CNFansSP ou parcourez les catégories.','Rechercher des produits','Rechercher','Catégories','Voir les produits','Catalogue complet','S’inscrire sur Sugargoo','Voir les détails','Catalogue temporairement indisponible. Ouvrez CNFansSP.','Catalogue indépendant · Données de CNFansSP']
};
const labels = {
 en:['Home','FAQ','Guides','Reference','English editorial content','Latest FAQs','Latest guides','Back to guides'],
 zh:['首页','常见问题','购物指南','参考来源','FAQ 和指南正文为英文','最新常见问题','最新指南','返回指南'],
 de:['Startseite','FAQ','Ratgeber','Quelle','Redaktionelle Inhalte auf Englisch','Neueste Fragen','Neueste Ratgeber','Zurück zu Ratgebern'],
 es:['Inicio','Preguntas frecuentes','Guías','Fuente','Contenido editorial en inglés','Últimas preguntas','Últimas guías','Volver a las guías'],
 fr:['Accueil','FAQ','Guides','Source','Contenu éditorial en anglais','Questions récentes','Guides récents','Retour aux guides']
};
const escape = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const clean = value => escape(value.replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").trim());
const sourceUrl = path => {
 const url = new URL(path, origin);
 if (url.origin !== origin) throw new Error('Unexpected catalog origin');
 return escape(url.href);
};
const site = 'https://sugargoolist.click';
const sitemapPaths = ['/', '/zh/', '/de/', '/es/', '/fr/', '/faq/', '/faq/ordering/', '/faq/shipping/', '/guides/', ...articles.map(([slug]) => '/guides/'+slug+'/')];
export default {async fetch(request, env = {}) {
 const url = new URL(request.url);
 if (url.pathname === '/robots.txt') return new Response('User-agent: *\nAllow: /\nSitemap: '+site+'/sitemap.xml\n',{headers:{'content-type':'text/plain; charset=utf-8'}});
 if (url.pathname === '/sitemap.xml') return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+sitemapPaths.map(path=>'<url><loc>'+site+path+'</loc></url>').join('')+'</urlset>',{headers:{'content-type':'application/xml; charset=utf-8'}});
 if (url.pathname.startsWith('/en/')) return Response.redirect(site+url.pathname.slice(3)+url.search,301);
 const match = url.pathname.match(/^\/(?:(en|zh|de|es|fr)\/)?(?:(faq|guides)\/(?:([a-z0-9-]+)\/)?)?$/);
 if (!match) return new Response('Not found',{status:404});
 const [,lang='en',page,slug] = match;
 const root = lang === 'en' ? '/' : '/'+lang+'/';
 const [language,title,description,placeholder,search,categories,browse,all,register,details,unavailable,footer] = locales[lang];
 const [home,faq,guides,reference,english,latestFaq,latestGuides,back] = labels[lang];
 const article = page === 'guides' && slug ? articles.find(item=>item[0]===slug) : null;
 const group = page === 'faq' ? faqGroups.find(item=>item[0]===(slug || 'catalog')) : null;
 if (slug && !article && !group) return new Response('Not found',{status:404});
 const canonical = site+(page ? '/'+page+'/'+(slug && !(page==='faq' && slug==='catalog') ? slug+'/' : '') : root);
 const measurement = /^G-[A-Z0-9]+$/.test(env.GA4_MEASUREMENT_ID || '') ? env.GA4_MEASUREMENT_ID : '';
 const analytics = measurement && url.hostname === 'sugargoolist.click' ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${measurement}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${measurement}');</script>` : '';
 const verification = [['google-site-verification',env.GSC_VERIFICATION],['msvalidate.01',env.BING_VERIFICATION]].filter(([,value])=>value).map(([name,value])=>`<meta name="${name}" content="${escape(value)}">`).join('');
 const pageTitle = article ? article[1] : page === 'faq' ? faq : page === 'guides' ? guides : title;
 const guideCards = items => items.map(([id,name,intro])=>`<a class="editorial" href="${root}guides/${id}/"><strong>${name}</strong><span>${intro}</span></a>`).join('');
 const recentFaq = faqGroups.flatMap(([id,,items])=>items.map(([question],i)=>`<a class="editorial" href="${root}faq/${id}/#q${i+1}">${question}</a>`)).slice(-3).reverse().join('');
 let editorial = '';
 if (group) {
  editorial = `<section class="reading"><h1>${faq}</h1><div class="chips">${faqGroups.map(([id,name])=>`<a href="${root}faq/${id}/"${id===group[0]?' aria-current="page"':''}>${name}</a>`).join('')}</div><h2 lang="en">${group[1]}</h2><div lang="en">${group[2].map(([q,a],i)=>`<details id="q${i+1}"><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></section>`;
 } else if (article) {
  editorial = `<article class="reading" lang="en"><a href="${root}guides/" lang="${lang}">${back}</a><h1>${article[1]}</h1><p class="intro">${article[2]}</p>${article[4].map(([heading,body])=>`<h2>${heading}</h2><p>${body}</p>`).join('')}<p><a class="source" href="${article[3]}" lang="${lang}">${reference}</a></p></article>`;
 } else if (page === 'guides') {
  editorial = `<section><h1>${guides}</h1><div class="editorial-grid" lang="en">${guideCards(articles.slice().reverse())}</div></section>`;
 }
 if (editorial && lang !== 'en') editorial = `<p class="language-note">${english}</p>`+editorial;
 let cards = '', chips = '';
 if (!page) try {
  const upstream = await fetch(catalog,{signal:AbortSignal.timeout(6500)});
  if (!upstream.ok) throw new Error('Catalog unavailable');
  const html = await upstream.text();
  chips = Array.from(html.matchAll(/class="filter-btn[^"]*"\s+onclick="window\.location\.href='(\/[^']*)'"[^>]*>\s*<span class="btn-text">([^<]+)/g), ([,path,label])=>'<a href="'+sourceUrl(path)+'">'+clean(label)+'</a>').join('');
  for (const [,card] of Array.from(html.matchAll(/class="product-card[^"]*"([\s\S]*?)(?=class="product-card|$)/g)).slice(0,12)) {
   const path = card.match(/href="(\/AllProducts\/\d+\.html)"/)?.[1];
   const image = card.match(/data-src="(\/uploads\/[^"]+)"/)?.[1];
   const name = card.match(/class="product-name">([^<]+)/)?.[1];
   const price = card.match(/class="product-price">([\d.]+)/)?.[1];
   if (!path || !image || !name) continue;
   cards += `<a class="card" href="${sourceUrl(path)}"><img loading="lazy" src="${sourceUrl(image)}" alt=""><div><h3>${clean(name)}</h3>${price ? '<strong>¥'+price+'</strong>' : ''}<span>${details}</span></div></a>`;
  }
 } catch {}
 const options = Object.entries(locales).map(([code,values])=>`<option value="${code==='en'?'/':'/'+code+'/'}${page?page+'/':''}${slug?slug+'/':''}"${code===lang?' selected':''}>${values[0]}</option>`).join('');
 return new Response(`<!doctype html><html lang="${lang}"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="canonical" href="${canonical}">${verification}${analytics}<title>${pageTitle}</title><link rel="icon" href="https://www.sugargoo.com/favicon.ico"><style>
 *{box-sizing:border-box}body{margin:0;background:#f5f7f2;color:#19261d;font:16px system-ui,sans-serif}a{color:inherit;text-decoration:none}a:hover{text-decoration:underline}header{background:#fff;border-bottom:1px solid #dee6db}nav,main,footer{max-width:1180px;margin:auto;padding:18px 24px}nav,.section-title{display:flex;align-items:center;justify-content:space-between;gap:16px}nav strong{font-size:20px}nav div{display:flex;gap:14px;align-items:center;flex-wrap:wrap}select,input,button{font:inherit;border-radius:8px;border:1px solid #d0dcd0;padding:12px}button,.button{background:#1d6745;color:#fff;border:0;padding:12px 16px;border-radius:8px;cursor:pointer}.hero{background:#dcecdf;border-radius:22px;padding:clamp(24px,5vw,64px);margin:12px 0 28px}h1{font-size:clamp(34px,6vw,70px);line-height:1.03;letter-spacing:-.045em;margin:0}p{line-height:1.5}form{display:flex;gap:8px;max-width:650px;margin-top:24px}input{flex:1;min-width:0}.chips{display:flex;flex-wrap:wrap;gap:8px}.chips a{background:white;border:1px solid #d9e3d7;border-radius:100px;padding:8px 13px}section+section{margin-top:24px}.grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}.card{background:white;border:1px solid #dce5d9;border-radius:14px;overflow:hidden}.card img{display:block;width:100%;aspect-ratio:4/3;object-fit:cover;background:#e9efe6}.card div{padding:12px}.card h3{font-size:16px;margin:0 0 8px}.card span{display:block;margin-top:5px;font-size:14px;color:#37654c}footer{color:#4b6253}@media(max-width:700px){nav,main,footer{padding:14px}nav{align-items:flex-start;flex-wrap:wrap}.grid{grid-template-columns:repeat(2,minmax(0,1fr))}}

 .brand img{display:block;width:132px;height:auto}.nav-links{display:flex;gap:14px;flex-wrap:wrap}.editorial-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:16px}.editorial,details{display:block;background:white;border:1px solid #dce5d9;border-radius:10px;padding:12px}.editorial span{display:block;font-size:14px;margin-top:4px;color:#4b6253}.reading{max-width:720px;margin:auto}.reading h1,h1{overflow-wrap:anywhere}.reading h1{margin:20px 0;font-size:clamp(30px,6vw,55px)}.reading h2{margin:22px 0 8px}.reading p{margin:0 0 14px}.reading details{margin:7px 0}.reading details p{margin:10px 0 0}summary{cursor:pointer}details:target,.chips [aria-current]{border-color:#1d6745}.source{text-decoration:underline}.language-note{font-size:14px;color:#4b6253}.intro{font-weight:600}
 @media(max-width:700px){.nav-links{order:3;width:100%;justify-content:space-between;gap:8px;font-size:14px}.grid .card:nth-child(n+7){display:none}.editorial-grid{grid-template-columns:1fr}.editorial{padding:10px 12px}.hero{padding:22px}.section-title{gap:8px}.section-title h2{margin:12px 0}.brand img{width:96px}nav select,nav .button{padding:8px;font-size:14px}nav div{gap:6px}}
 </style><body><header><nav><a class="brand" href="${root}"><img src="https://www.sugargoo.com/assets/logo-2-black-59f3c1ae.png" alt="Sugargoo Spreadsheet"></a><div class="nav-links"><a href="${root}">${home}</a><a href="${catalog}">${all}</a><a href="${root}faq/">${faq}</a><a href="${root}guides/">${guides}</a></div><div><select aria-label="${language}" onchange="location.href=this.value">${options}</select><a class="button" href="https://www.sugargoo.com/">${register}</a></div></nav></header><main>${editorial || `<section class="hero"><h1>${title}</h1><p>${description}</p><form action="${origin}/search.html"><input type="hidden" name="channelid" value="2"><input type="search" name="keywords" required aria-label="${placeholder}" placeholder="${placeholder}"><button>${search}</button></form></section><section><h2>${categories}</h2><div class="chips">${chips || `<a href="${catalog}">${all}</a>`}</div></section><section><div class="section-title"><h2>${browse}</h2><a href="${catalog}">${all}</a></div>${cards ? '<div class="grid">'+cards+'</div>' : `<p><a href="${catalog}">${unavailable}</a></p>`}<p><a href="${origin}/AllProducts/6667.html">${details} · 7632511460</a></p></section><section><div class="section-title"><h2>${latestFaq}</h2><a href="${root}faq/">${faq}</a></div><div class="editorial-grid" lang="en">${recentFaq}</div></section><section><div class="section-title"><h2>${latestGuides}</h2><a href="${root}guides/">${guides}</a></div><div class="editorial-grid" lang="en">${guideCards(articles.slice(-3).reverse())}</div></section>`}</main><footer>${footer}</footer><script>const q=document.getElementById(location.hash.slice(1));if(q?.tagName==='DETAILS')q.open=true;</script></body></html>`,{headers:{'content-type':'text/html; charset=utf-8'}});
}};
