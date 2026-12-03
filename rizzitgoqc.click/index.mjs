const origin = 'https://www.cnfanssp.com';
const purchase = 'https://rizzitgo.com/detail-page/?goodsId=7632511460&source=3';
const messages = {
  en: ['English','Find your next pickup','Browse products from CNFansSP and shop through RizzitGO.','Search products or paste a product ID','Search','Categories','Latest products','View catalog','Register','View details','Buy on RizzitGO','The catalog is temporarily unavailable. Open CNFansSP to browse.'],
  zh: ['简体中文','找到你的下一件好物','浏览 CNFansSP 的商品，通过 RizzitGO 代购。','搜索商品或输入商品 ID','搜索','商品分类','最新商品','查看全部','注册','查看详情','前往 RizzitGO','暂时无法获取商品，请前往 CNFansSP 浏览。'],
  es: ['Español','Encuentra tu próxima compra','Explora los productos de CNFansSP y compra con RizzitGO.','Busca productos o introduce un ID','Buscar','Categorías','Últimos productos','Ver catálogo','Registrarse','Ver detalles','Comprar en RizzitGO','El catálogo no está disponible. Visita CNFansSP.'],
  de: ['Deutsch','Finde deinen nächsten Einkauf','Entdecke Produkte von CNFansSP und kaufe über RizzitGO.','Produkte suchen oder Produkt-ID eingeben','Suchen','Kategorien','Neueste Produkte','Katalog öffnen','Registrieren','Details ansehen','Bei RizzitGO kaufen','Der Katalog ist vorübergehend nicht verfügbar. Besuche CNFansSP.']
};
const official = 'https://rizzitgo.com/how-it-work/';
const faq = [
['What is the RizzitGO spreadsheet?','It is a browsable product directory using CNFansSP listings. Search or use categories to open the original catalog.'],
['Who handles payment and shipping?','RizzitGO handles orders placed through its service. The catalog sends you to the relevant listing or marketplace.'],
['Where does the catalog data come from?','Product titles, images, displayed prices and category links are read from CNFansSP.'],
['How do I search for a product?','Enter a short product name and submit the search. The results open on CNFansSP.'],
['How do I use a marketplace item ID?','When available, use the marketplace link on the CNFansSP detail page to confirm the ID and the product.'],
['How do I browse by category?','Open Categories in the navigation and select the category you want to browse on CNFansSP.'],
['What is item 7632511460?','CNFansSP lists the Weidian item as Jersey-60. Check the seller’s options and the current price before ordering.'],
['Where should I register?','Use the Register link to open RizzitGO. Account details belong on the official platform.'],
['Do I need an invite code?','Check the registration form for its current requirements and any eligible offers.'],
['How do I import a Taobao link?','Copy the actual item URL and paste it into the RizzitGO search box. Confirm that the imported listing matches.'],
['Can I use a 1688 link?','RizzitGO documents searching by 1688 links. Check the listing for minimum order quantities before paying.'],
['How do I verify a Weidian link?','Compare the itemID in the seller URL with the listing on CNFansSP and the selected item on RizzitGO.'],
['How do I choose a size?','Read the size chart for the selected variant and compare measurements against a garment that fits.'],
['Why might the listed price change?','Sellers can change variant prices and availability. Check the amount for your selected options at checkout.'],
['When are QC photos available?','RizzitGO documents warehouse inspection after receipt. Check the item in your warehouse account for the photos.'],
['What should I check in QC photos?','Look for the requested size and color, verify the quantity, and inspect visible defects or missing parts.'],
['What if QC shows the wrong variant?','Keep the warehouse item unshipped and contact support with the order number, selected variant and affected photos.'],
['Can I consolidate items?','RizzitGO describes shipping stored purchases together. Check each item’s warehouse deadline and the parcel route limits.'],
['How do I compare parcel routes?','Use the same destination, weight, dimensions and product types for every estimate you compare.'],
['Where do I track a parcel?','Open the package details in RizzitGO and look for View Tracking after the parcel has shipped.'],
['What if a tracking scan stops updating?','Check the latest date and carrier status, then contact support with your package and tracking numbers if needed.'],
['Can I return an item?','Ask support to confirm seller eligibility, deadlines and charges before sending an item internationally.'],
['Can I change the interface language?','Use the menu in the header. Marketplace product names keep the original listing text.'],
['Can I search with a photo?','If you have a seller album photo, trace it to the associated listing or use the image search offered by your shopping agent.']
];

const guides = [
['rizzitgo-spreadsheet','How to use a RizzitGO spreadsheet','Find products, verify their source links, and shortlist matching variants.',[
['Start with the product type','Search CNFansSP with a plain phrase such as jersey or hoodie. If the results are too broad, open a category and add a detail such as sleeve length or material to your next search. Keep several promising listings open before comparing.'],
['Keep the marketplace reference','Open the product detail and save its original seller URL. For Jersey-60, CNFansSP’s detail route is /AllProducts/6667.html and the Weidian item ID is 7632511460. Record the marketplace alongside the ID so you can reopen the correct seller listing.'],
['Compare the exact options','Write down each listing’s selected size, color, unit price and visible shipping charge. Reopen your preferred listing inside RizzitGO and confirm those details at checkout, since the catalog and seller can update on different schedules.']]],
['how-to-buy-on-rizzitgo','How to buy on RizzitGO','Follow an order from the seller link to a warehouse parcel.',[
['Import the listing','Find an item in CNFansSP and open its seller link. Paste the complete URL into RizzitGO, then check that the product name and images match the seller. Pick the required color, size and quantity in the order form.'],
['Review the purchase request','Check the item subtotal and any domestic shipping listed at checkout. Keep the order number after payment. If the store needs clarification, look for order messages and respond with the exact variant or a seller screenshot.'],
['Review and ship','Once the warehouse receives the item, open the QC photos and compare them with what you ordered. When the item is ready, create a parcel, compare available routes for your destination, and check the package details for tracking.']]],
['weidian-item-id','How to open a Weidian link in RizzitGO','Use the seller URL and item ID to identify the exact listing.',[
['Read the link from the detail page','On CNFansSP, open Jersey-60 and select its Weidian link. The itemID parameter in that seller URL is 7632511460. Copy the full URL, including the parameter name and value.'],
['Verify the import','Open the seller page first and compare the photos and selected options with the catalog. In RizzitGO, compare the imported images, seller description and price with the corresponding option on Weidian. Similar product titles can point to different sellers.'],
['Recover a missing listing','Expand shortened seller URLs before importing. If the item does not load, try the full seller URL in RizzitGO search. If you choose a different seller, verify the new listing’s measurements, photos and options independently.']]],
['taobao-links','How to buy from Taobao with RizzitGO','Import a Taobao item and check its size, color and price.',[
['Copy the product link','Open the exact Taobao item you intend to buy. If somebody shared a shortened URL, follow it to the actual listing before copying. Keep a note of the shop name to help distinguish matching photos used by different sellers.'],
['Select the correct variant','Paste the URL into RizzitGO. Compare the variant thumbnail and option label with Taobao, especially if the seller offers bundles or accessories in the same listing. Check the size table and domestic shipping for your selection.'],
['Clarify unclear options','Copy the seller’s original option label if a translated name is ambiguous. Ask the purchasing agent to confirm it before placing the order. Keep measurements and images handy for comparing the item after warehouse receipt.']]],
['1688-minimum-order','Buying from 1688 with RizzitGO','Check quantity tiers, minimum orders and the unit price.',[
['Read the pricing tiers','Open the 1688 seller page and see how the unit price changes by quantity. Check whether the minimum applies to the order as a whole or to a particular color or size. Note any packaging unit shown by the seller.'],
['Compare the checkout quantity','Import the 1688 item URL into RizzitGO and select the intended variant. Compare the entire subtotal at the required minimum, including domestic freight when shown. Two listings at the same unit price can have very different minimum outlays.'],
['Plan your QC','RizzitGO’s guide identifies a different inspection standard for 1688. Check what inspection is available for the order, and ask about additional checks if you need photos of each unit or a count of small components.']]],
['qc-photos','How to check RizzitGO QC photos','Review warehouse photos before creating an international parcel.',[
['Compare the delivered variant','Open the warehouse entry and compare it with the order. Check the color, size label, visible accessories and number of pieces. The seller photo helps identify the variant; the warehouse photo shows the unit received.'],
['Inspect what the photos show','Look at seams, closure hardware and corners under ordinary lighting. If fit depends on a specific measurement, ask whether a measurement photo can be provided. If a photo is ambiguous, identify the exact area that needs another view.'],
['Document an issue before shipping','Save the order ID and label the affected photos. Send support a concise description of the issue and the expected variant. Wait for the available remedies and any response deadline before adding the item to a parcel.']]],
['shipping-estimate','How to compare RizzitGO shipping estimates','Compare parcel routes using the same destination and measurements.',[
['Gather your parcel inputs','Start with the destination, product types, packed weight and dimensions when available. Use identical inputs for each route comparison. A pre-packing estimate can change when the parcel is weighed or measured.'],
['Read the charge basis','Check whether each route describes actual weight, dimensional weight, rounding, or restrictions by item type. Write down each quote and the items it includes. Confirm separately whether any available coupon applies to the selected route.'],
['Compare the final checkout','Review the amount after warehouse packing and any available add-on choices. Check coverage, address fields, and tracking availability before payment. Save the parcel number and the route name so you can find the shipment later.']]],
['warehouse-consolidation','How to consolidate a RizzitGO parcel','Decide which received items to ship together.',[
['Review the warehouse entries','List the items that have arrived and those still in transit to the warehouse. Open the QC photos for each received item and check its remaining storage time. An item with an open support request can be left out of the first shipment.'],
['Estimate one box and split boxes','Use your destination and available route restrictions to compare one parcel with a split shipment. Dimensions, item eligibility and the route’s weight limits may affect which plan is available. Check the warehouse for any available packing choices.'],
['Verify the parcel contents','Select the items to ship and check the final count before submitting the parcel. Keep the package ID beside its order IDs. That record is useful if two packages ship on separate dates or need separate support requests.']]],
['parcel-tracking','How to track a RizzitGO parcel','Find carrier updates and gather the information support needs.',[
['Open the package details','Use View Tracking in the RizzitGO package details. Record the package ID, tracking number, route and latest scan. If several parcels were created, match each tracking number with its own package ID.'],
['Check what the status describes','Compare the platform’s latest timestamp with any carrier link presented in the tracking details. Record whether the scan refers to label creation, transit, or final delivery. Dates and wording can differ across tracking screens.'],
['Escalate with the relevant details','If the status calls for action or a scan remains unchanged beyond the route guidance, share the tracking number, last event and date with support. For delivery discrepancies, retain any carrier proof of delivery and related messages.']]],
['returns-and-exchanges','RizzitGO returns and exchanges after QC','Prepare a clear support request before shipping a disputed item.',[
['Identify the mismatch','Compare the order confirmation, variant selection and QC photos. Describe the issue in specific terms such as the wrong size label or a missing piece. Include a photo and the exact order or warehouse item number.'],
['Ask about the available remedy','Contact support and ask whether the seller accepts a return or replacement, the applicable deadline, and any return freight. Check the response for actions you need to take in your account.'],
['Keep the item available','Leave the item out of your international parcel while the issue is open. Save the support case and review any deadline before deciding. If a replacement arrives, repeat the QC check against the original selected variant.']]]
];

const site = 'https://rizzitgoqc.click';
const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function sourceUrl(path) {
  if (!path) return '';
  const url = new URL(path, origin);
  return ['cnfanssp.com','www.cnfanssp.com'].includes(url.hostname) && url.protocol === 'https:' ? url.href : '';
}

async function catalog() {
  const upstream = await fetch(origin + '/', {signal: AbortSignal.timeout(7000)});
  if (!upstream.ok) throw new Error('CNFansSP HTTP ' + upstream.status);
  const categories = [];
  const products = [];
  const rewriter = new HTMLRewriter()
    .on('.category-item', {element(e) { categories.push({url: sourceUrl(e.getAttribute('href')), name:''}); }})
    .on('.category-item h3', {text(t) { categories.at(-1).name += t.text; }})
    .on('.products-carousel .product-image', {element(e) { products.push({url:sourceUrl(e.getAttribute('href')), price:''}); }})
    .on('.products-carousel .product-image img', {element(e) {
      Object.assign(products.at(-1), {image:sourceUrl(e.getAttribute('data-src')), name:e.getAttribute('alt')});
    }})
    .on('.products-carousel .product-price', {text(t) { products.at(-1).price += t.text; }});
  await rewriter.transform(upstream).text();
  return {categories, products:products.filter(p => p.url && p.image && p.name)};
}

const navigation = {
  en: ['Home','FAQ','Guides','Read more','Catalog'],
  zh: ['首页','常见问题','选购指南','查看全部','商品目录'],
  es: ['Inicio','Preguntas frecuentes','Guías','Ver todo','Catálogo'],
  de: ['Startseite','Häufige Fragen','Ratgeber','Alle ansehen','Katalog']
};

function render(lang, {categories, products}, route, question, env) {
  const [,title,intro,placeholder,search,category,latest,all,register,detail,buy,unavailable] = messages[lang];
  const cards = products.slice(0,12).map(p => `<article><a href="${escape(p.url)}"><img src="${escape(p.image)}" alt="${escape(p.name)}" loading="lazy"></a><div class="info"><strong>${escape(p.name)}</strong><span class="price">${escape(p.price.trim())}</span><a href="${escape(p.url)}">${detail}</a>${new URL(p.url).pathname === '/AllProducts/6667.html' ? `<a href="${escape(purchase)}">${buy}</a>` : ''}</div></article>`).join('');
  const [home, faqLabel, guidesLabel, more, catalogLabel] = navigation[lang];
  const base = '/' + lang + '/';
  const topics = categories.filter(c => c.url && c.name.trim()).map(c => `<a href="${escape(c.url)}">${escape(c.name.trim())}</a>`).join('');
  const guideCard = ([slug, heading, description]) => `<li><a href="${base}guides/${slug}/"><strong>${heading}</strong><span>${description}</span></a></li>`;
  const faqList = faq.map(([q,a], index) => `<details id="q-${index + 1}" name="faq" ${question === 'q-' + (index + 1) ? 'open' : ''}><summary>${q}</summary><p>${a}</p></details>`).join('');
  const editorial = `<section class="editorial"><div><div class="sectionhead"><h2>${faqLabel}</h2><a href="${base}faq/">${more}</a></div><ul class="entries">${faq.slice(-3).reverse().map(([q], index) => `<li><a href="${base}faq/?question=q-${faq.length - index}#q-${faq.length - index}"><strong>${q}</strong></a></li>`).join('')}</ul></div><div><div class="sectionhead"><h2>${guidesLabel}</h2><a href="${base}guides/">${more}</a></div><ul class="entries">${guides.slice(-3).reverse().map(guideCard).join('')}</ul></div></section>`;
  const sources = `<footer class="sources"><a href="${official}">RizzitGO How It Works</a> · <a href="https://docs.rizzitgo.com/guide/en">RizzitGO source documentation</a> · <a href="${origin}/AllProducts/6667.html">CNFansSP Jersey-60</a></footer>`;
  const article = guides.find(([slug]) => route === 'guides/' + slug);
  const pageTitle = article?.[1] ?? ({faq:faqLabel,guides:guidesLabel,categories:category,catalog:catalogLabel}[route] || 'RizzitGO Spreadsheet');
  const page = {
    faq: `<section class="page"><h1>${faqLabel}</h1><div lang="en">${faqList}${sources}</div></section>`,
    guides: `<section class="page"><h1>${guidesLabel}</h1><ul class="entries" lang="en">${guides.map(guideCard).join('')}</ul></section>`,
    categories: `<section class="page"><h1>${category}</h1><div class="chips category-list">${topics || unavailable}</div></section>`,
    catalog: `<section class="page"><div class="sectionhead"><h1>${catalogLabel}</h1><a href="${origin}/AllProducts/">${all}</a></div>${cards ? `<div class="grid">${cards}</div>` : `<p>${unavailable}</p>`}</section>`
  }[route] ?? (article && `<section class="page article" lang="en"><a href="${base}guides/">${guidesLabel}</a><h1>${article[1]}</h1><p class="lede">${article[2]}</p>${article[3].map(([h,p])=>`<h2>${h}</h2><p>${p}</p>`).join('')}${sources}</section>`);
  const searchBox = `<form action="${origin}/search.html" method="get"><input type="hidden" name="channelid" value="2"><input type="search" name="keywords" aria-label="${placeholder}" placeholder="${placeholder}" required><button type="submit">${search}</button></form>`;
  const canonical = site + (route || lang !== 'en' ? base + (route ? route + '/' : '') : '/');
  const id = env.GA_MEASUREMENT_ID;
  const ga = /^G-[A-Z0-9]+$/.test(id ?? '') ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${id}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${id}');</script>` : '';
  return `<!doctype html><html lang="${lang}"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="canonical" href="${canonical}">${ga}${env.GOOGLE_SITE_VERIFICATION ? `<meta name="google-site-verification" content="${escape(env.GOOGLE_SITE_VERIFICATION)}">` : ''}${env.BING_SITE_VERIFICATION ? `<meta name="msvalidate.01" content="${escape(env.BING_SITE_VERIFICATION)}">` : ''}<link rel="icon" href="https://rizzitgo.com/favicon.png"><title>${escape(pageTitle)} | RizzitGO</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#f6f8f6;color:#172c21;font:16px system-ui,sans-serif}a{color:inherit;text-decoration:none}a:hover{text-decoration:underline}header{background:white;border-bottom:1px solid #dce5dd}nav,main,footer{width:min(1180px,calc(100% - 36px));margin:auto}nav{min-height:72px;display:flex;align-items:center;gap:24px;flex-wrap:wrap;padding:10px 0}.brand{font-weight:900;font-size:23px;margin-right:auto}.brand span{color:#287c53}select,button,input{font:inherit}select,.register{padding:10px 13px;border:1px solid #cedbd0;border-radius:8px;background:white}.register,button{background:#c9f477;color:#183021;font-weight:700;border:0}.hero{margin:28px 0 34px;border-radius:24px;background:#153529;color:white;padding:clamp(25px,6vw,76px)}h1{font-size:clamp(2.35rem,6vw,5rem);line-height:1;margin:0;letter-spacing:-.055em;max-width:760px}.hero p{color:#d7e6db;margin:20px 0 25px}form{display:flex;gap:8px;max-width:610px}input{flex:1;min-width:0;padding:13px;border:0;border-radius:8px}button{padding:0 18px;border-radius:8px;cursor:pointer}.chips{display:flex;gap:9px;flex-wrap:wrap}.chips a{background:white;border:1px solid #dce5dd;border-radius:30px;padding:8px 14px}.sectionhead{display:flex;align-items:baseline;justify-content:space-between;gap:16px;margin-top:30px}.sectionhead a,.info a,footer a{color:#246942;text-decoration:underline}.grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}article{background:white;border:1px solid #dde6de;border-radius:15px;overflow:hidden}img{display:block;width:100%;aspect-ratio:1.22;object-fit:contain;background:#eef2ed}.info{padding:15px;display:grid;gap:7px}.price{color:#246942}footer{padding:32px 0}a:focus-visible,button:focus-visible,select:focus-visible,input:focus-visible{outline:3px solid #6bac42;outline-offset:3px}@media(max-width:700px){.grid{grid-template-columns:repeat(2,minmax(0,1fr))}nav{gap:10px}nav .jump{display:none}.hero{margin-top:16px}}

input[type=hidden]{display:none}.brand img{width:124px;height:38px;object-fit:contain;background:transparent}.links{display:flex;align-items:center;gap:16px;flex-wrap:wrap}.page{padding:32px 0 10px}.page h1{font-size:clamp(2rem,5vw,3.8rem);margin-bottom:25px}.page h2{font-size:1.25rem}.article{max-width:720px}.article p{line-height:1.65}.article h1{margin-top:18px}.lede{color:#476155}.entries{list-style:none;margin:0;padding:0}.entries li,details{background:white;border:1px solid #dde6de;border-radius:10px;margin-bottom:8px}.entries a{display:grid;gap:3px;padding:10px 12px}.entries span{font-size:.875rem;color:#476155}.editorial{display:grid;grid-template-columns:1fr 1fr;gap:20px}.category-list a{border-radius:10px;padding:16px}.sources{width:auto;font-size:.875rem;padding:16px 0}.page details p{padding:0 12px;line-height:1.5}summary{cursor:pointer;padding:11px 12px;font-size:.9375rem}.catalog a{text-decoration:underline}
@media(max-width:700px){nav{gap:8px}.links{order:4;width:100%;gap:12px;font-size:.875rem;justify-content:space-between}.brand img{width:104px;height:34px}.editorial{grid-template-columns:1fr;gap:0}.home-grid article:nth-child(n+7){display:none}.page{padding-top:21px}.page .sectionhead{margin-top:0}.page .category-list a{flex:1 1 45%}.article p{line-height:1.5}}
</style>
<header><nav><a class="brand" href="${base}" aria-label="RizzitGO"><img src="https://cdn.rizzitgoo.com/commons/logo.png" alt="RizzitGO"></a><div class="links"><a href="${base}">${home}</a><a href="${base}catalog/">${catalogLabel}</a><a href="${base}categories/">${category}</a><a href="${base}faq/">${faqLabel}</a><a href="${base}guides/">${guidesLabel}</a></div><select aria-label="Language" onchange="location.href=this.value">${Object.entries(messages).map(([code, words])=>`<option value="/${code}/${route ? route+'/' : ''}" ${code===lang?'selected':''}>${words[0]} · ${code.toUpperCase()}</option>`).join('')}</select><a class="register" href="https://rizzitgo.com/register">${register}</a></nav></header>
<main>${page || `<section class="hero"><h1>${title}</h1><p>${intro}</p>${searchBox}</section><section><div class="sectionhead"><h2>${category}</h2><a href="${base}categories/">${more}</a></div><div class="chips">${topics}</div></section><section><div class="sectionhead"><h2>${latest}</h2><a href="${base}catalog/">${all}</a></div>${cards ? `<div class="grid home-grid">${cards}</div>` : `<p>${unavailable}</p>`}</section>${editorial}`}</main><footer><a href="${origin}/">CNFansSP</a></footer></html>`;
}

export default {
  async fetch(request, env = {}) {
    const url = new URL(request.url);
    if (url.pathname === '/robots.txt') return new Response('User-agent: *\nAllow: /\nSitemap: ' + site + '/sitemap.xml\n', {headers:{'Content-Type':'text/plain; charset=utf-8'}});
    if (url.pathname === '/sitemap.xml') {
      const routes = ['', 'catalog/', 'categories/', 'faq/', 'guides/', ...guides.map(([slug]) => 'guides/' + slug + '/')];
      const paths = Object.keys(messages).flatMap(lang => routes.map(route => lang === 'en' && !route ? '/' : '/' + lang + '/' + route));
      return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + paths.map(path => '<url><loc>' + site + path + '</loc></url>').join('') + '</urlset>', {headers:{'Content-Type':'application/xml; charset=utf-8'}});
    }
    const [lang = 'en', ...parts] = url.pathname.split('/').filter(Boolean);
    const route = parts.join('/');
    if (!Object.hasOwn(messages, lang) || (route && !['faq','guides','categories','catalog'].includes(route) && !guides.some(([slug]) => route === 'guides/' + slug))) return new Response('Not found', {status:404});
    let data = {categories:[], products:[]};
    if (['', 'catalog', 'categories'].includes(route)) {
      try { data = await catalog(); } catch { /* The page links to the upstream catalog when it is unavailable. */ }
    }
    return new Response(render(lang,data,route,url.searchParams.get('question'), env), {headers:{'Content-Type':'text/html; charset=utf-8'}});
  }
};
