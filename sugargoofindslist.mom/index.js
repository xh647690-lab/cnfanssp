const official = 'https://blog.sugargoo.com/';
const spreadsheet = 'https://sugargootop.com/guides/how-to-use-sugargoo-spreadsheet';
const weidian = official + 'how-to-use-weidian-link-sugargoo-superbuy-acbuy-mulebuy-oopbuy/';
const taobao = official + 'how-to-use-taobao-product-link-with-sugargoo/';
const search = official + 'how-to-find-products-from-taobao-and-1688-using-sugargoo/';
const orders = official + 'how-does-ordering-from-sugargoo-work-learn-how-to-buy-from-china-step-by-step/';
const account = official + 'how-to-create-a-sugargoo-account/';

const guides = [
 ['spreadsheet','How to use a Sugargoo spreadsheet','Search CNFansSP, verify a listing and carry the right item into Sugargoo.',spreadsheet,
  'Start with a product type if you are comparing options. For a saved item, search for the full name or ID. The catalog cards open CNFansSP details, where you can inspect the pictures and find the seller link.',
  'Keep the seller URL with the marketplace, selected color, size and listed price. For example, Jersey-60 uses CNFansSP page 6667 and Weidian item ID 7632511460. Saving both links lets you retrace the item if the seller changes the listing.',
  'Open the purchase button or paste the seller URL into Sugargoo. Compare the photos and chosen variant before adding it to your cart. If an item has changed, return to the source and check the listing again before committing.'],
 ['weidian-links','How to open a Weidian link in Sugargoo','Find the original item URL and confirm that the imported listing matches.',weidian,
  'Open the source listing from CNFansSP and copy the complete Weidian item URL. For Jersey-60, the original link includes itemID=7632511460. Keep the domain and query string together when pasting.',
  'Paste the URL into Sugargoo search. Check the displayed seller information, photo and variant list against the source. A similar title can appear across several sellers, so compare more than one field.',
  'If a shared link opens a shop or fails to import, open it in the marketplace first and copy the actual product address. If the source itself is unavailable, find an active listing before trying again.'],
 ['taobao-links','How to import a Taobao product into Sugargoo','Copy a Taobao item link and recover from common import errors.',taobao,
  'On Taobao desktop, copy the address of the specific product. In the app, use the product’s Share action to copy its link. Open the copied address to check which product it leads to.',
  'Paste it into the Sugargoo search field. Select your color and size, then check whether the displayed image and price changed with the selection. Save the full source link if multiple variants use similar descriptions.',
  'If the product will not load, check for a shortened link, an unavailable listing or a shop page. Sugargoo’s guide describes using DIY Order when the listing cannot be imported and you can supply the order details.'],
 ['1688-links','How to buy from 1688 with Sugargoo','Check quantity rules, tiers and variant details before ordering.',search,
  'Copy the specific 1688 product URL and paste it into Sugargoo search. Compare the result with the original listing and identify the color, material and size you intend to order.',
  'Check the minimum purchase quantity and any unit-price tiers on the source listing. Compare the actual quantity you need, including whether different options count together. Written listing terms and the cart total can clarify a price shown without context.',
  'For an uncertain variant or quantity rule, save the seller link and the exact option text. Resolve the ambiguity before placing the order so the request refers to the intended item.'],
 ['qc-photos','How to check Sugargoo QC photos','Review warehouse photos against your actual order and size chart.',orders,
  'Open the inspection photos associated with your order and keep the seller listing and selected variants nearby. Compare the color, size label, visible measurements and quantity.',
  'For clothing, compare garment measurements with the seller’s size chart or a garment that fits. Check which points were measured, such as flat chest width versus full circumference.',
  'If a photo leaves an important measurement or detail unclear, check whether additional photos are available in the order interface. If you spot a mismatch, document the affected item and ask about the next step before submitting the parcel.'],
 ['shipping-estimate','How to use the Sugargoo shipping calculator','Compare estimates with the same destination, weight and dimensions.',orders,
  'Enter the destination and a plausible parcel weight and size. Compare shipping estimates using the same inputs across routes. Use actual warehouse measurements when you have them.',
  'Review how each route bills weight and which limits apply. Some routes use parcel dimensions when calculating chargeable weight. A bulky parcel can therefore produce a different estimate even if its scale weight stays the same.',
  'Record the estimated cost, route restrictions and delivery range. Recheck the quote after you finalize the items and packaging, since the final parcel details affect the amount shown.'],
 ['parcel-consolidation','How to consolidate a Sugargoo parcel','Combine warehouse orders and review the parcel before payment.',orders,
  'Wait until the orders you want to ship are available in the warehouse. Check the item list and inspection photos before selecting the orders for the parcel.',
  'Review available packaging choices and compare the resulting size and weight where estimates are available. If the items have different shipping restrictions, compare the eligible routes for the combined selection.',
  'Confirm the parcel contents, delivery details and shipping quote before payment. Keep order numbers with the parcel record so you can identify an item if support needs more detail.'],
 ['manual-order','When to use Sugargoo DIY Order','Prepare exact seller information when a listing cannot be imported.',taobao,
  'First open the seller link and confirm that it leads to an active item. Copy the full URL and try the standard Sugargoo import. A truncated share link can often be resolved at this stage.',
  'If the item still needs manual review, collect the seller URL, item title, desired size and color, quantity and displayed price. Use the seller’s exact option wording where possible.',
  'Review the manual order response before paying. If the seller changes the variant or availability, update the order details with the agreed option and ask for clarification on any charge you do not recognize.'],
 ['account','How to register and sign in to Sugargoo','Use the official registration entry and complete account verification.',account,
  'Open sugargoo.com and select Register in the header. Follow the on-screen registration and verification instructions for the method you select.',
  'If a verification email does not arrive, verify the address and check the junk folder before retrying. Once registered, use the same sign-in method to access your orders.',
  'If you cannot sign in, use the account recovery option described in the official guide. Keep seller links and product selections handy if you need to resume shopping after recovering the account.'],
 ['first-order','Sugargoo first order checklist','Follow the steps from seller link to warehouse inspection and parcel submission.',orders,
  'Before ordering, verify the original seller listing, variant and quantity. Keep the source URL and check the cost shown in Sugargoo before submitting the order.',
  'When the item reaches the warehouse, review the inspection photos and order status. If anything differs from what you selected, contact support with the order and item details before shipping.',
  'For the international parcel, confirm the destination, eligible route, contents and final quote. Save the parcel reference so you can track progress after dispatch.']
];

const faqGroups = [
 ['Catalog and links',[
  ['Where do product photos and prices come from?','This site reads listing photos and displayed prices from CNFansSP.'],
  ['How do I search by product ID?','Enter the ID or item name in the search field to open the corresponding CNFansSP search. For the sample, try Jersey-60 or 7632511460.'],
  ['What is the difference between the two Jersey-60 numbers?','6667 identifies the CNFansSP detail page. 7632511460 identifies the original Weidian listing.'],
  ['Where do category links go?','Each category opens its own page on CNFansSP.'],
  ['Does a catalog price confirm stock?','Check the current seller listing and selected variant in Sugargoo before ordering.'],
  ['How do I open the original seller page?','Open the product details on CNFansSP and follow the marketplace link.']
 ]],
 ['Account and ordering',[
  ['Where do I register?','Open the official Sugargoo site and choose Register in its header.'],
  ['Where do I pay for an order?','Payment and order management are handled on Sugargoo.'],
  ['Can I paste a Weidian link?','Yes. Paste the complete seller product URL into Sugargoo search and review the imported item.'],
  ['Which Taobao link should I copy?','Copy the item page URL or the product share link from the Taobao app.'],
  ['What should I check on 1688 listings?','Verify the selected variant, minimum quantity and unit price at your intended quantity.'],
  ['What if Sugargoo cannot import the link?','Confirm that it opens a live item page. If it still fails, consult the official DIY Order guidance.']
 ]],
 ['Warehouse and QC',[
  ['What does QC mean?','Quality control refers here to the warehouse inspection and photos attached to an order.'],
  ['Where do I find photos for my order?','Open the corresponding order in your Sugargoo account after warehouse processing.'],
  ['What should I compare in the photos?','Check the ordered color, size label, quantity and any measurements visible in the inspection photos.'],
  ['What if my order shows the wrong variant?','Record the mismatch and contact Sugargoo about the order before submitting the parcel.'],
  ['Can I ship multiple orders together?','Check the orders available in your warehouse and select eligible items for a combined parcel.'],
  ['Can a seller image substitute for warehouse QC?','Use the warehouse photos associated with your order to check the actual received item.']
 ]],
 ['Shipping and tracking',[
  ['Where can I estimate shipping?','Use the Sugargoo shipping calculator with your destination and parcel measurements.'],
  ['Why might two routes quote different prices?','Compare their weight calculation, service limits and parcel dimensions using the same destination.'],
  ['When should I recheck the shipping estimate?','Review the final quote after selecting the parcel contents and packaging.'],
  ['Where can I track the parcel?','Open the parcel record in your Sugargoo account and use the tracking information shown there.']
 ]]
];

const origin = 'https://www.cnfanssp.com';
const locales = {
 en: ['Catalog','Categories','Language','Find your next item','Browse the live CNFansSP catalog and open seller listings through Sugargoo.','Search by name or product ID','Search','Browse categories','Featured listing','View details','Buy via Sugargoo','Register on Sugargoo','From the catalog','Catalog temporarily unavailable. Open CNFansSP to browse.'],
 zh: ['商品目录','分类','语言','找你想买的商品','浏览 CNFansSP 实时商品目录，通过 Sugargoo 打开卖家商品。','输入商品名或商品 ID','搜索','浏览分类','精选商品','查看详情','通过 Sugargoo 购买','注册 Sugargoo','目录商品','主站目录暂时无法读取，请打开 CNFansSP 浏览。'],
 de: ['Katalog','Kategorien','Sprache','Finde dein nächstes Produkt','Stöbere im CNFansSP-Katalog und öffne Angebote über Sugargoo.','Produktname oder ID','Suchen','Kategorien entdecken','Ausgewähltes Angebot','Details ansehen','Über Sugargoo kaufen','Bei Sugargoo registrieren','Aus dem Katalog','Katalog vorübergehend nicht verfügbar. Öffne CNFansSP.'],
 es: ['Catálogo','Categorías','Idioma','Encuentra tu próximo producto','Explora el catálogo de CNFansSP y abre los anuncios con Sugargoo.','Nombre o ID del producto','Buscar','Explorar categorías','Producto destacado','Ver detalles','Comprar con Sugargoo','Registrarse en Sugargoo','Del catálogo','Catálogo temporalmente no disponible. Abre CNFansSP.'],
 fr: ['Catalogue','Catégories','Langue','Trouvez votre prochain article','Parcourez le catalogue de CNFansSP et ouvrez les offres via Sugargoo.','Nom ou identifiant du produit','Rechercher','Parcourir les catégories','Article en vedette','Voir les détails','Acheter via Sugargoo','Inscription à Sugargoo','Dans le catalogue','Catalogue temporairement indisponible. Ouvrez CNFansSP.']
};
const names = {en:'English',zh:'简体中文',de:'Deutsch',es:'Español',fr:'Français'};
const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
function source(path) {
 if (!path) return '';
 const url = new URL(path, origin);
 return url.origin === origin ? url.href : '';
}
async function read(path, selectors) {
 try {
  const response = await fetch(origin + path, {signal: AbortSignal.timeout(6500)});
  if (!response.ok) return;
  const parser = new HTMLRewriter();
  for (const [selector, handler] of Object.entries(selectors)) parser.on(selector, handler);
  await parser.transform(response).arrayBuffer();
 } catch {}
}
async function catalog() {
 const cards = [], categories = [];
 let card, category;
 await read('/AllProducts/', {
  '.filter-options .filter-btn': {element(element) {
   const path = element.getAttribute('onclick')?.match(/href='(\/[\w/-]+)'/)?.[1];
   category = path && path !== '/AllProducts/' ? {url:source(path),name:''} : null;
   if (category) categories.push(category);
  }},
  '.filter-options .btn-text': {text(chunk) {if (category) category.name += chunk.text;}},
  '.product-card': {element() {
   card = cards.length < 12 ? {price:''} : null;
   if (card) cards.push(card);
  }},
  '.product-card .product-image': {element(element) {if (card) card.url = source(element.getAttribute('href'));}},
  '.product-card .product-image img': {element(element) {
   if (card) Object.assign(card,{image:source(element.getAttribute('data-src')),name:element.getAttribute('alt')?.trim()});
  }},
  '.product-card .product-price': {text(chunk) {if (card) card.price += chunk.text;}}
 });
 return {cards:cards.filter(item=>item.url && item.image && item.name),categories};
}
async function featured() {
 const item = {url:source('/AllProducts/6667.html'),price:''};
 await read('/AllProducts/6667.html', {
  'meta[property="og:image"]': {element(el) {item.image = source(el.getAttribute('content'));}},
  'title': {text(chunk) {item.name = (item.name || '') + chunk.text;}},
  '.product-price': {text(chunk) {if (!item.price) item.price = chunk.text.trim();}},
  'a[href*="sugargoo.com"][href*="7632511460"]': {element(el) {
   const url = new URL(el.getAttribute('href'));
   if (url.origin === 'https://www.sugargoo.com') item.buy = url.href;
  }}
 });
 if (item.name) item.name = item.name.split('_')[0].trim();
 return item;
}
const labels = {
 en:['FAQ','Guides','Latest FAQs','Latest guides'],zh:['常见问题','购买指南','最新常见问题','最新指南'],
 de:['FAQ','Ratgeber','Neue FAQ','Neue Ratgeber'],es:['Preguntas frecuentes','Guías','Preguntas recientes','Guías recientes'],
 fr:['Questions fréquentes','Guides','Questions récentes','Guides récents']
};
const logo = 'https://www.sugargoo.com/assets/logo-2-black-59f3c1ae.png';
const styles = `
*{box-sizing:border-box}body{margin:0;background:#f6f8fc;color:#141b30;font:16px system-ui,sans-serif}a{color:inherit;text-decoration:none}a:hover{text-decoration:underline}header{background:#fff;border-bottom:1px solid #e1e7f0}header>div,main,footer{width:min(1152px,calc(100% - 36px));margin:auto}header>div{display:flex;align-items:center;justify-content:space-between;gap:18px;min-height:76px;flex-wrap:wrap;padding-block:12px}.brand{font-size:21px;font-weight:850;letter-spacing:-.6px}.brand b{color:#284ce2}nav,.actions,.chips{display:flex;gap:12px;align-items:center;flex-wrap:wrap}nav a{font-size:14px;font-weight:650}summary{cursor:pointer}details{position:relative}details div{position:absolute;right:0;z-index:2;background:white;padding:10px;border:1px solid #dce4f1;border-radius:12px;min-width:135px;box-shadow:0 10px 24px #14224822}details a{display:block;padding:7px}.hero{margin-top:26px;display:grid;grid-template-columns:1.3fr 1fr;overflow:hidden;border-radius:26px;background:#121e43;color:#fff;min-height:405px}.intro{padding:clamp(26px,5vw,62px);align-self:center}h1{margin:0;font-size:clamp(37px,6vw,72px);line-height:1.02;letter-spacing:-.055em}.intro p{color:#d8e2ff;max-width:42ch;line-height:1.55}form{display:flex;gap:6px;background:white;border-radius:13px;padding:6px;margin-block:24px 16px}input{flex:1;min-width:0;border:0;padding:10px;font:inherit;color:#141b30}button,.button{display:inline-block;background:#3156ed;color:white;border:0;border-radius:9px;padding:11px 15px;font:600 14px system-ui;cursor:pointer}.secondary{background:#e9eeff;color:#233685}.hero aside{display:flex;align-items:center;justify-content:center;background:#24376d;padding:24px}.feature{width:min(100%,325px);background:white;color:#141b30;border-radius:18px;overflow:hidden}.feature img{display:block;width:100%;height:210px;object-fit:contain;background:#eef1f7}.body{padding:16px}.body h3{margin:6px 0 10px}.tag{font-size:13px;color:#435378}.chips a{background:#fff;border:1px solid #dfe5f0;padding:10px 13px;border-radius:999px;font-size:14px}section{margin-block:32px}h2{font-size:27px;letter-spacing:-.03em}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:16px}.card{background:white;border:1px solid #e1e7f0;border-radius:16px;overflow:hidden}.card img{display:block;width:100%;aspect-ratio:4/3;object-fit:contain;background:#eef1f7}.price{color:#2849c4;font-weight:750}.brand{display:flex;align-items:center;gap:10px}.brand img{width:128px;max-width:34vw;height:auto}.editorial{max-width:760px;margin:30px auto 42px}.editorial h1{font-size:clamp(34px,6vw,53px);margin:14px 0}.editorial p{line-height:1.65}.editorial h2{margin:24px 0 10px}.editorial details{border-bottom:1px solid #dae2ee;padding:11px 0}.editorial summary{font-weight:650}.editorial details p{margin:10px 0 4px}.editorial li{margin:10px 0;line-height:1.45}.textcards .card{padding:16px}.textcards h3{margin:0 0 7px}.textcards p{margin:0;line-height:1.5}.guide-link{font-weight:700;color:#243fbd}footer{border-top:1px solid #dfe5f0;padding:22px 0;color:#475672}@media(max-width:740px){.hero{grid-template-columns:1fr}.hero aside{padding:18px}.feature{width:100%}.feature img{height:190px}nav{gap:10px}}
`;
const site = 'https://sugargoofindslist.mom';
export default {async fetch(request, env = {}) {
 const url = new URL(request.url);
 if (url.pathname === '/robots.txt') return new Response('User-agent: *\nAllow: /\nSitemap: '+site+'/sitemap.xml\n',{headers:{'content-type':'text/plain;charset=utf-8'}});
 if (url.pathname === '/sitemap.xml') {
  const paths = ['/', ...Object.keys(locales).filter(code=>code !== 'en').map(code=>'/'+code+'/'), '/faq/', '/guides/', ...guides.map(([slug])=>'/guides/'+slug+'/')];
  return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+paths.map(path=>'<url><loc>'+site+path+'</loc></url>').join('')+'</urlset>', {headers:{'content-type':'application/xml;charset=utf-8'}});
 }
 const path = url.pathname.split('/').filter(Boolean);
 const prefix = Object.hasOwn(locales,path[0]) ? path.shift() : '';
 const queryLang = url.searchParams.get('lang');
 const lang = prefix || (Object.hasOwn(locales,queryLang) ? queryLang : 'en');
 const route = path.join('/');
 const article = route.startsWith('guides/') ? guides.find(guide=>guide[0] === path[1] && path.length === 2) : null;
 const faq = route === 'faq';
 const guideIndex = route === 'guides';
 if (route && !faq && !guideIndex && !article) return new Response('Not found',{status:404});
 const local = (page='', code=lang) => '/' + (code === 'en' ? '' : code + '/') + (page ? page + '/' : '');
 const [faqLabel,guidesLabel,latestFaq,latestGuides] = labels[lang];
 const [catalogLabel,categoriesLabel,language,heading,description,placeholder,search,browse,highlight,details,buy,register,collection,unavailable] = locales[lang];
 const [{cards,categories},item] = route ? [{cards:[],categories:[]},{}] : await Promise.all([catalog(),featured()]);
 const registerUrl = 'https://www.sugargoo.com/';
 const feature = item.image && item.name ? `<aside><article class="feature"><a href="${item.url}"><img src="${escape(item.image)}" alt="${escape(item.name)}"></a><div class="body"><span class="tag">${highlight} · ID7632511460</span><h3>${escape(item.name)} ${item.price ? `<span class="price">¥${escape(item.price)}</span>` : ''}</h3><div class="actions"><a class="button secondary" href="${item.url}">${details}</a>${item.buy ? `<a class="button" href="${escape(item.buy)}" rel="sponsored">${buy}</a>` : ''}</div></div></article></aside>` : '';
 const guideCards = entries => entries.map(([slug,title,summary])=>`<a class="card" href="${local('guides/'+slug)}"><h3>${title}</h3><p>${summary}</p></a>`).join('');
 const faqCards = faqGroups.flatMap(([,entries])=>entries).slice(0,3).map(([q,a],i)=>`<a class="card" href="${local('faq')}#question-${i}"><h3>${q}</h3><p>${a}</p></a>`).join('');
 let questionIndex = 0;
 const editorial = faq ? `<h1>Sugargoo FAQ</h1>${faqGroups.map(([group,entries])=>`<h2>${group}</h2>${entries.map(([q,a])=>`<details id="question-${questionIndex++}"><summary>${q}</summary><p>${a}</p></details>`).join('')}`).join('')}<p><a class="guide-link" href="${local('guides')}">Read the buying guides</a></p><script>const openQuestion=()=>{const question=document.getElementById(location.hash.slice(1));if(question?.tagName==='DETAILS')question.open=true};openQuestion();addEventListener('hashchange',openQuestion)</script>`
 : guideIndex ? `<h1>Sugargoo buying guides</h1><p>Seller links, warehouse photos and international shipping.</p><ol>${guides.map(([slug,title])=>`<li><a class="guide-link" href="${local('guides/'+slug)}">${title}</a></li>`).join('')}</ol>`
 : article ? `<article><a class="guide-link" href="${local('guides')}">${guidesLabel}</a><h1>${article[1]}</h1><p class="tag">${article[2]}</p>${article.slice(4).map(paragraph=>`<p>${paragraph}</p>`).join('')}<p><a class="guide-link" href="${article[3]}">Read the reference guide</a></p></article>` : '';
 const home = `<section class="hero"><div class="intro"><h1>${heading}</h1><p>${description}</p><form action="${origin}/search.html" method="get"><input type="hidden" name="channelid" value="2"><input type="hidden" name="method" value="1"><input required name="keywords" aria-label="${placeholder}" placeholder="${placeholder}"><button>${search}</button></form><div class="actions"><a class="button secondary" href="${origin}/AllProducts/">${catalogLabel}</a><a class="button" href="${registerUrl}">${register}</a></div></div>${feature}</section><section id="categories"><h2>${browse}</h2><div class="chips">${categories.map(category=>`<a href="${category.url}">${escape(category.name.trim())}</a>`).join('') || `<a href="${origin}/AllProducts/">${catalogLabel}</a>`}</div></section><section><h2>${collection}</h2>${cards.length ? `<div class="grid">${cards.map(product=>`<a class="card" href="${product.url}"><img src="${escape(product.image)}" alt="" loading="lazy"><div class="body"><h3>${escape(product.name)}</h3>${product.price ? `<span class="price">¥${escape(product.price.trim())}</span>` : ''}</div></a>`).join('')}</div>` : `<p>${unavailable} <a href="${origin}/AllProducts/">CNFansSP</a></p>`}</section><section><h2><a href="${local('faq')}">${latestFaq}</a></h2><div class="grid textcards" lang="en">${faqCards}</div></section><section><h2><a href="${local('guides')}">${latestGuides}</a></h2><div class="grid textcards" lang="en">${guideCards(guides.slice(0,3))}</div></section>`;
 const title = article?.[1] || (faq ? 'Sugargoo FAQ' : guideIndex ? 'Sugargoo buying guides' : 'Sugargoo Spreadsheet');
 const defaults = {"GA4_MEASUREMENT_ID":"G-3ZKMPG7775","GSC_VERIFICATION":"ll3jjlKAgPklDqvkBIOtt2S6c65qV3aPoJiYAoYYxKE","BING_VERIFICATION":"A966D427AFCEEEC4068828D9F541400A"};
 const canonical = site + local(route, route ? 'en' : lang);
 const measurement = /^G-[A-Z0-9]+$/.test((env.GA4_MEASUREMENT_ID || defaults.GA4_MEASUREMENT_ID) || '') ? (env.GA4_MEASUREMENT_ID || defaults.GA4_MEASUREMENT_ID) : '';
 const analytics = measurement && url.origin === site ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${measurement}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${measurement}');</script>` : '';
 const verification = [['google-site-verification',(env.GSC_VERIFICATION || defaults.GSC_VERIFICATION)],['msvalidate.01',(env.BING_VERIFICATION || defaults.BING_VERIFICATION)]].filter(([,value])=>value).map(([name,value])=>`<meta name="${name}" content="${escape(value)}">`).join('');
 const page = `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="canonical" href="${canonical}">${verification}${analytics}<meta name="description" content="${escape(article?.[2] || description)}"><link rel="icon" href="https://www.sugargoo.com/favicon.ico"><title>${escape(title)}</title><style>${styles}</style></head><body><header><div><a class="brand" href="${local()}"><img src="${logo}" alt="Sugargoo">Spreadsheet</a><nav><a href="${origin}/AllProducts/">${catalogLabel}</a><a href="${local()}#categories">${categoriesLabel}</a><a href="${local('faq')}">${faqLabel}</a><a href="${local('guides')}">${guidesLabel}</a><details><summary aria-label="${language}">${names[lang]}</summary><div>${Object.entries(names).map(([code,name])=>`<a href="${local(route,code)}" lang="${code}"${code===lang?' aria-current="page"':''}>${name}</a>`).join('')}</div></details></nav></div></header><main${route?' class="editorial" lang="en"':''}>${route?editorial:home}</main><footer>Independent Sugargoo spreadsheet · <a href="${origin}">CNFansSP</a></footer></body></html>`;
 return new Response(page,{headers:{'content-type':'text/html;charset=utf-8'}});
}};
