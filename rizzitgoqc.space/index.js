const origin = "https://rizzitgoqc.space";
const source = 'https://www.cnfanssp.com';
const detail = source + '/AllProducts/6667.html';
const buy = 'https://rizzitgo.com/detail-page/?goodsId=7632511460&source=3';
const languages = {
  en: ['English','Find your next item','Browse the CNFansSP catalog and open listings directly from the source.','Search products','Search','Categories','Latest products','View all','Sign up','Buy on RizzitGO','The catalog is temporarily unavailable. Open CNFansSP to continue.','Catalog source','Shopping agent'],
  zh: ['简体中文','找到想买的商品','浏览 CNFansSP 商品目录，直接打开主站商品详情。','搜索商品','搜索','商品分类','最新商品','查看全部','注册','在 RizzitGO 购买','目录暂时无法加载，可打开 CNFansSP 继续浏览。','目录来源','代购平台'],
  de: ['Deutsch','Finde dein nächstes Produkt','Durchsuche den CNFansSP-Katalog und öffne die Originalangebote.','Produkte suchen','Suchen','Kategorien','Neue Produkte','Alle ansehen','Registrieren','Bei RizzitGO kaufen','Der Katalog ist vorübergehend nicht verfügbar. Öffne CNFansSP.','Katalogquelle','Einkaufsagent'],
  es: ['Español','Encuentra tu próximo producto','Explora el catálogo de CNFansSP y abre las fichas originales.','Buscar productos','Buscar','Categorías','Últimos productos','Ver todos','Registrarse','Comprar en RizzitGO','El catálogo no está disponible temporalmente. Abre CNFansSP.','Fuente del catálogo','Agente de compras'],
  fr: ['Français','Trouvez votre prochain article','Explorez le catalogue CNFansSP et ouvrez les fiches d’origine.','Rechercher un article','Rechercher','Catégories','Derniers articles','Tout voir','S’inscrire','Acheter sur RizzitGO','Le catalogue est temporairement indisponible. Ouvrez CNFansSP.','Source du catalogue','Agent d’achat'],
};
const escape = value => value.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const catalogUrl = path => {
  const url = new URL(path.replaceAll('&amp;', '&'), source);
  return url.protocol === 'https:' && ['cnfanssp.com','www.cnfanssp.com'].includes(url.hostname) ? escape(url.href) : '';
};
export function readCatalog(html) {
  const categories = [...html.matchAll(/<a href="([^"]+)" class="category-item[^"]*">[\s\S]*?<h3>([^<]+)<\/h3>/g)]
    .map(([,path,name]) => ({url:catalogUrl(path), name})).filter(item => item.url);
  const products = [...html.matchAll(/<a href="([^"]+)" class="product-image">\s*<img[^>]+data-src="([^"]+)" alt="([^"]+)"[^>]*>[\s\S]*?class="product-price">([^<]+)/g)]
    .map(([,path,image,name,price]) => ({url:catalogUrl(path), image:catalogUrl(image), name, price:price.trim()}))
    .filter(item => item.url && item.image);
  return {categories, products};
}
const route = lang => lang === 'en' ? '/' : '/' + lang + '/';
const css = `
*{box-sizing:border-box}body{margin:0;background:#f6f7fb;color:#15152a;font:16px/1.45 system-ui,sans-serif}a{color:inherit;text-decoration:none}a:focus-visible,button:focus-visible,input:focus-visible,select:focus-visible{outline:3px solid #f48853;outline-offset:3px}.wrap{width:min(1160px,calc(100% - 48px));margin:auto}header{background:#fff;border-bottom:1px solid #e7e7ee}nav{min-height:72px;display:flex;align-items:center;gap:24px}.brand{font-size:25px;font-weight:900;letter-spacing:-.06em;margin-right:auto}.brand span{color:#6037db}select{font:inherit;background:white;border:1px solid #dcdce8;border-radius:9px;padding:8px}.button,button{display:inline-block;border:0;border-radius:9px;background:#5935d2;color:white;font:inherit;font-weight:700;padding:10px 16px;cursor:pointer}.hero{margin:28px 0 30px;padding:40px 44px;border-radius:22px;background:#1c1640;color:white}.hero h1{margin:0;font-size:clamp(34px,5vw,66px);letter-spacing:-.06em;line-height:1.05}.hero p{color:#e0d9ff;margin:14px 0 24px}.search{display:flex;gap:8px;background:white;border-radius:12px;padding:6px;max-width:620px}.search input{width:100%;min-width:0;font:inherit;padding:8px;border:0;border-radius:6px}.heading{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin:26px 0 14px}.heading h2{margin:0;font-size:25px;letter-spacing:-.035em}.heading a,.purchase{color:#4e2ba9;font-weight:700}.categories{display:flex;flex-wrap:wrap;gap:8px}.categories a{background:white;border:1px solid #e0dfea;padding:8px 13px;border-radius:24px;font-weight:600}.categories a:hover,.card:hover{border-color:#7853e4}.grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}.card{background:white;border:1px solid #e4e3ee;border-radius:14px;overflow:hidden;min-width:0}.card img{width:100%;aspect-ratio:1.3;object-fit:contain;display:block;background:#f1f0f6}.card strong,.card small,.purchase{display:block;padding:0 13px}.card strong{margin-top:10px;overflow-wrap:anywhere}.card small{padding-bottom:12px;color:#55546a;font-size:14px}.purchase{border-top:1px solid #e8e7ef;padding-top:9px;padding-bottom:10px}.unavailable{padding:16px;background:#fff;border-radius:10px}footer{margin-top:36px;padding:24px 0;border-top:1px solid #e4e3ee;color:#55546a}footer .wrap{display:flex;gap:12px 28px;flex-wrap:wrap}footer a{text-decoration:underline}@media(max-width:760px){nav{gap:10px}.nav-category{display:none}.grid{grid-template-columns:repeat(2,minmax(0,1fr))}.hero{padding:27px 20px}.wrap{width:calc(100% - 28px)}.brand{font-size:21px}nav .button,select{font-size:14px;padding:8px}.hero p{margin-bottom:16px}} `;
const {articles, faq, faqSources} = (() => {
const official = 'https://rizzitgo.com/how-it-work/';
const freight = 'https://www.rizzitgo.com/freight-calculator';
const api = 'https://docs.rizzitgo.com/guide/en';
const tracking = 'https://track.rizzitgo.com/';
const catalog = 'https://www.cnfanssp.com/';
const detail = catalog + 'AllProducts/6667.html';
const competitor = 'https://ssfinds.com/rizzitgo-spreadsheet';
const findSheet = 'https://rizzitgofindsheet.com/how-to-buy/';

const articles = [
  ['spreadsheet','How to use a RizzitGO spreadsheet','RizzitGO spreadsheet, RizzitGO finds',
   'Build a shortlist from CNFansSP and confirm seller listings before ordering.',
   [
    ['Start with searchable words','Search for the type of item you need, such as Jersey. Use a short keyword first, then narrow your results by opening the category related to that item. Keep the original listing open while comparing similar names.'],
    ['Record the exact listing','Save the CNFansSP detail URL, the marketplace listed on the detail page, and the seller’s item ID. For Jersey-60 the detail path ends in 6667.html and the Weidian item ID is 7632511460. Record the chosen color and size separately.'],
    ['Confirm the listing on RizzitGO','Open the seller link through RizzitGO and confirm that the product, option and current price match your shortlist. Compare the actual amount at checkout and check the shipping estimate for the destination before paying.'],
   ],[['CNFansSP Jersey-60',detail],['RizzitGO shopping workflow',official],['SSFinds spreadsheet topic',competitor]]],
  ['first-order','How to buy on RizzitGO for the first time','how to buy on RizzitGO',
   'Follow an order from the seller listing to the warehouse and international parcel.',
   [
    ['Check the item before checkout','Paste the original marketplace link into RizzitGO, choose the exact variant and set the quantity. Check the seller’s size information before paying and confirm the order summary includes the intended color and size.'],
    ['Review warehouse intake','When the order arrives, match the warehouse entry and its available inspection photos to the order. Compare the option and condition with the seller photos. Ask support about visible discrepancies while the item is still stored.'],
    ['Submit the parcel','Review available routes using warehouse measurements and your destination. Confirm the delivery address, international shipping charge and any selected services in the parcel summary. Save the parcel number for future reference.'],
   ],[['RizzitGO shopping workflow',official],['FindSheet buying guide',findSheet],['Freight Calculator',freight]]],
  ['weidian-links','How to open a Weidian link on RizzitGO','RizzitGO Weidian links, RizzitGO product links',
   'Use the original marketplace ID and check that the converted link opens the same item.',
   [
    ['Read the seller URL','In a Weidian listing, the itemID query value identifies the seller listing. The Jersey-60 source URL uses itemID=7632511460. A CNFansSP page number identifies its own catalog page.'],
    ['Build the agent link','In RizzitGO’s share-link format, use the marketplace ID as goodsId. The official source mapping assigns 3 to Weidian, 1 to Taobao and 2 to 1688. For this example the website route uses goodsId=7632511460 and source=3.'],
    ['Recover an incorrect import','Return to the seller URL and paste the full link into the agent search when the direct URL fails. Confirm the seller, photos and variant after import. If the original seller page is unavailable, look for a current listing before ordering.'],
   ],[['RizzitGO source and URL parsing',api],['CNFansSP Jersey-60',detail],['RizzitGO sample purchase page','https://rizzitgo.com/detail-page/?goodsId=7632511460&source=3']]],
  ['qc-photos','How to review RizzitGO QC photos','RizzitGO QC photos, RizzitGO QC check',
   'Compare seller photos and warehouse evidence while the item is still stored.',
   [
    ['Use matching views','Compare front and back photos, close-ups and any packaging photos with the exact seller variant. Inspect seams, fasteners, printed details and areas likely to show damage. Consider the effect of lighting before reporting a color mismatch.'],
    ['Read measurements consistently','When a tape appears in a photo, check its start point and units. Compare garment width to garment width, and measure an owned item laid flat when possible. Record the image and measurement that needs clarification.'],
    ['Make a decision before parcel submission','If the option looks wrong or a defect is visible, keep the order number and the relevant images together. Ask support about the current remedy and any deadline before including the item in an international parcel.'],
   ],[['RizzitGO warehouse workflow',official],['SSFinds QC topic',competitor]]],
  ['size-chart','How to read a seller size chart','RizzitGO size chart, Weidian sizing',
   'Compare seller dimensions with a garment you already own.',
   [
    ['Identify the units and measurement type','Check whether the chart uses centimeters or inches. An across-chest width is measured on a flat garment. A chest circumference measures the full distance around and should only be approximated by doubling width when the chart describes equivalent points.'],
    ['Measure a garment with your preferred fit','Lay a comparable item flat and record chest width, body length and sleeve length. Use the same starting points as the seller diagram. If two sizes are close, prioritize the measurement that determines how you want the item to fit.'],
    ['Confirm the selected option','Save the size label, chart and product URL together before checkout. Review available warehouse measurements against that record and ask for clarification if the chart is ambiguous. Repeat for each seller because sizing varies by listing.'],
   ],[['RizzitGO product selection',official],['FindSheet order checklist',findSheet]]],
  ['seller-options','How to verify seller options and listing changes','RizzitGO product options, RizzitGO Weidian finds',
   'Compare listings by marketplace, exact variant and current availability.',
   [
    ['Keep an option checklist','Record the marketplace, item ID, seller, chosen option and current listing price. A product title can describe a series with multiple colors or packages. The selected option is the strongest reference when comparing cart entries.'],
    ['Reopen the same listing before checkout','Compare the listing to the original seller link and read any option labels again. Treat a changed color or size label as a reason to review the option photos and confirm with support if needed.'],
    ['Use the running total','Record the displayed item price and domestic delivery charge from checkout. If comparing two sellers, check them at the same step so each price represents a comparable set of charges. Keep any international freight estimate separate until shipment is measured.'],
   ],[['RizzitGO product selection',official],['RizzitGO freight estimator',freight],['QQFinds competitor topic','https://www.qqfinds.com/agents/rizzitgo']]],
  ['warehouse-parcel','How to prepare a RizzitGO warehouse parcel','RizzitGO warehouse, RizzitGO parcel',
   'Review stored items, package measurements and route eligibility in that order.',
   [
    ['Reconcile stored items','Match each warehouse entry to your order notes and review its inspection status. Resolve any pending quality or quantity issue before selecting items for the same parcel.'],
    ['Compare packing choices','Choose packing based on what the item needs to arrive intact. For bulky items, compare the estimated package dimensions for packing options. For fragile items, ask which protective services are available and confirm any additional cost.'],
    ['Check the parcel before submission','Confirm the warehouse item list, delivery address and shipping route. Compare the route’s stated restrictions with the actual parcel contents and measurements. Save the parcel confirmation and follow updates from the agent.'],
   ],[['RizzitGO warehouse workflow',official],['RizzitGO freight route requirements',freight]]],
  ['shipping-calculator','How to use the RizzitGO shipping calculator','RizzitGO shipping calculator, RizzitGO freight estimator',
   'Compare eligible routes using destination, category, package weight and dimensions.',
   [
    ['Enter the full parcel details','Select the destination and item category. Enter estimated weight in grams and length, width and height in centimeters if available. Record the assumptions when comparing early estimates.'],
    ['Compare the same package across routes','Keep the inputs identical and review each route’s price and any published limitations. If there is no result, verify category, region and measurement units. Ask support about constraints where the correct package details yield no route.'],
    ['Recheck after warehouse measurement','Use actual packed dimensions and weight when available. Compare the checkout fee with your saved estimate and check whether a coupon applies to that route before submitting the parcel.'],
   ],[['Official RizzitGO Freight Calculator',freight]]],
  ['shipping-coupons','How to check RizzitGO shipping coupons','RizzitGO coupons, RizzitGO shipping coupon',
   'Check account eligibility, route rules and the final amount before paying.',
   [
    ['Open your account’s coupon details','Use your RizzitGO account to check active coupons. Record the expiration date, minimum spend and whether the offer applies to the item order or international parcel. These conditions determine whether a coupon is usable for your purchase.'],
    ['Test the selected route','Compare available routes in the freight calculator and check offer eligibility at parcel checkout. Compare the total with the coupon applied and include any differences in route fees or services you need.'],
    ['Confirm the deduction','Check the final summary before payment and retain it with the order or parcel reference. If the discount is missing, verify the route, account and expiration shown in your coupon details.'],
   ],[['Official Freight Calculator and eligibility',freight],['Competitor coupon search topic','https://zentbuyspreadsheet.com/rizzitgo-spreadsheet']]],
  ['parcel-tracking','How to track a RizzitGO parcel','RizzitGO tracking, RizzitGO package tracking',
   'Find the parcel tracking number and use the official tracking service.',
   [
    ['Find the parcel’s tracking number','Open the parcel record and copy the shipment tracking number once available. Keep the parcel reference and carrier details with it so you can match updates to the right shipment.'],
    ['Check the official tracking page','Enter the number in RizzitGO Track. Read the date and location of the most recent update. If the carrier or last-mile number changes, save both identifiers with the parcel record.'],
    ['Gather details for support','When you need help, send the parcel reference, tracking number and the most recent scan with its date. Note whether a domestic leg or the international parcel is affected, as the relevant references may differ.'],
   ],[['RizzitGO Track',tracking],['Official logistics identifiers',api]]],
];

const faq = [
  ['What is the RizzitGO spreadsheet?','It is an independent guide to products listed on CNFansSP and the steps for opening a seller item on RizzitGO.'],
  ['Where do product photos and prices come from?','Catalog cards display images and listed prices from CNFansSP. Open the original listing for current details.'],
  ['How do I search CNFansSP?','Enter a product name or a short keyword in the search box. The results open on CNFansSP.'],
  ['Where does a category button go?','It opens the matching category on CNFansSP.'],
  ['Where does a product card go?','Its image and title open the matching CNFansSP detail page.'],
  ['How can I tell which marketplace a product uses?','Open the catalog detail and check the seller link domain, for example weidian.com for Weidian.'],
  ['What is the ID for Jersey-60?','Its Weidian item ID is 7632511460. The separate CNFansSP detail page uses 6667.html.'],
  ['How do I open a Weidian product on RizzitGO?','Paste the original Weidian URL into RizzitGO search or use the matching purchase link where available.'],
  ['What does source=3 mean?','RizzitGO uses source 3 for Weidian, source 1 for Taobao and source 2 for 1688.'],
  ['Where do I register?','Select Sign up to open RizzitGO, then follow the official account registration prompts.'],
  ['How do I verify size and color?','Compare the seller’s chart and option photos to the selected cart entry before paying.'],
  ['What if a listing no longer loads?','Open the original seller link to verify availability, then try importing that URL again.'],
  ['When can I review warehouse photos?','Check the warehouse order entry after intake and inspection for the photos available for that item.'],
  ['What areas should I check on QC photos?','Compare color, size labels, seams, hardware and any visible damage with the ordered option.'],
  ['What if warehouse photos show the wrong item?','Collect the order reference and relevant photos and contact RizzitGO support before shipping.'],
  ['How can I estimate international freight?','Use the official Freight Calculator with the destination, item category, weight and available package dimensions.'],
  ['Why are there no shipping routes?','Check destination, parcel size, weight and item category. The official calculator also lists route restrictions.'],
  ['When is international freight finalized?','Confirm the final quote at parcel checkout using the warehouse measurements.'],
  ['How do I check a shipping coupon?','Check its expiration and eligibility in your RizzitGO account, then confirm it applies at checkout.'],
  ['Can I combine items into one parcel?','Review eligible stored items and their packing requirements when preparing a warehouse parcel.'],
  ['How do I track an international parcel?','Copy the shipment tracking number from the parcel record and enter it in RizzitGO Track.'],
  ['What do I send support for a tracking delay?','Provide the parcel reference, tracking number, the last scan date and the carrier if listed.'],
  ['Why might the checkout price differ from a catalog card?','Options, seller price updates and delivery charges can affect the amount. Use the checkout breakdown for the current total.'],
  ['Does switching languages change product names?','Language switching translates the site interface. Product titles and categories are displayed as provided by CNFansSP.'],
];
const faqSources = [['CNFansSP catalog',catalog],['RizzitGO shopping workflow',official],['RizzitGO product sources',api],['Freight Calculator',freight],['RizzitGO Track',tracking]];

return {articles, faq, faqSources};
})();
const navigation = {
  en:['Home','Spreadsheet','FAQ','Guides','Language','Sources'],
  zh:['首页','商品目录','常见问题','购买指南','语言','来源'],
  de:['Startseite','Produktliste','FAQ','Ratgeber','Sprache','Quellen'],
  es:['Inicio','Catálogo','Preguntas','Guías','Idioma','Fuentes'],
  fr:['Accueil','Catalogue','FAQ','Guides','Langue','Sources'],
};
const logo = 'https://cdn.rizzitgoo.com/commons/logo.png';
const favicon = 'https://rizzitgo.com/favicon.png';
const address = (lang, section = '') => route(lang) + section;
const categoriesBlock = items => `<div class="categories">${items.map(item=>`<a href="${item.url}">${escape(item.name)}</a>`).join('')}</div>`;
const sourceList = links => `<ul class="sources">${links.map(([title,url])=>`<li><a href="${escape(url)}">${escape(title)}</a></li>`).join('')}</ul>`;
function productBlock(products, lang) {
  const purchase = languages[lang][9];
  return products.length ? `<div class="grid">${products.map(item=>`<article class="card"><a href="${item.url}"><img src="${item.image}" alt="${escape(item.name)}" loading="lazy" width="300" height="230"><strong>${escape(item.name)}</strong><small>¥${escape(item.price)}</small></a>${item.url===detail?`<a class="purchase" href="${buy}">${purchase}</a>`:''}</article>`).join('')}</div>`
    : `<p class="unavailable">${languages[lang][10]} <a href="${source}/">CNFansSP</a></p>`;
}
const faqPageSize = 6;
const faqPage = index => Math.floor(index / faqPageSize) + 1;
const faqPath = page => page === 1 ? 'faq/' : `faq/${page}/`;
const articlePath = slug => `guides/${slug}/`;
const guideList = items => `<ul class="editorial-list" lang="en">${items.map(([url,title,description])=>`<li><a href="${url}"><strong>${escape(title)}</strong>${description?`<span>${escape(description)}</span>`:''}</a></li>`).join('')}</ul>`;
function pager(paths, active, label) {
  return `<nav class="pager" aria-label="${label}">${paths.map((path,index)=>`<a href="${path}"${active===index+1?' aria-current="page"':''}>${index+1}</a>`).join('')}</nav>`;
}
const extraCss = `
.brand{position:relative;display:block;width:128px;height:36px;flex:0 0 128px;overflow:hidden}.brand img{position:absolute;width:176px;height:96px;max-width:none;top:-30px;left:-23px}nav.site{justify-content:space-between}.main-links{display:flex;align-items:center;gap:15px;flex-wrap:wrap}.main-links a{font-weight:650;padding:6px 0}.main-links [aria-current]{text-decoration:underline;text-underline-offset:5px}details.language{position:relative}details.language summary{cursor:pointer;padding:8px 10px;border:1px solid #dcdce8;border-radius:9px;white-space:nowrap}details.language ul{list-style:none;position:absolute;right:0;z-index:3;background:#fff;border:1px solid #e4e3ee;border-radius:12px;box-shadow:0 12px 32px #15152a24;padding:7px;margin:6px 0;width:172px}details.language a{display:flex;justify-content:space-between;padding:7px 9px;border-radius:6px}details.language [aria-current],details.language a:hover{background:#eee9ff}.editorial-row{display:grid;grid-template-columns:1fr 1fr;gap:20px}.editorial-list{list-style:none;margin:0;padding:0;display:grid;gap:8px}.editorial-list a,.faq-item{display:block;background:#fff;border:1px solid #e4e3ee;border-radius:11px;padding:11px 14px}.editorial-list a:hover{border-color:#7853e4}.editorial-list span{display:block;color:#55546a;font-size:14px;margin-top:3px}.article{max-width:740px}.article h1,.inside h1{font-size:clamp(28px,6vw,46px);line-height:1.1;letter-spacing:-.045em;margin:22px 0 12px}.inside h2{font-size:21px;line-height:1.2;margin:20px 0 7px}.article p{margin:0 0 12px}.inside{padding-top:10px}.faq-item{margin:8px 0}.faq-item summary{font-weight:650;cursor:pointer}.faq-item p{margin:7px 0 0}.sources{margin:7px 0 0;padding-left:20px}.sources a,.back{text-decoration:underline;text-underline-offset:3px}.pager{display:flex;gap:8px;min-height:0;margin:16px 0}.pager a{border:1px solid #dad6e8;background:white;border-radius:8px;padding:5px 12px}.pager a[aria-current]{background:#eee9ff}.inside .search{border:1px solid #ded9ea;margin:12px 0 16px}
@media(max-width:760px){nav.site{display:grid;grid-template-columns:1fr auto auto;gap:4px 10px;padding:8px 0;min-height:0}.main-links{grid-row:2;grid-column:1/-1;gap:4px 14px;border-top:1px solid #e7e7ee;padding-top:3px;font-size:14px}.brand{width:108px;height:31px}.brand img{width:146px;height:80px;top:-25px;left:-19px}details.language summary{padding:6px;font-size:14px}.editorial-row{grid-template-columns:1fr;gap:4px}.hero{margin:16px 0 22px}.card img{aspect-ratio:1.55}.inside .grid{gap:9px}footer{padding:14px 0;margin-top:20px;font-size:14px}.inside h1{margin-top:12px}.editorial-list a,.faq-item{padding:8px 10px}}
`;
function page(lang, section, data, query, env) {
  const [language,title,description,placeholder,search,category,latest,all,sign,,error,sourceLabel,agent] = languages[lang];
  const [home,spreadsheet,faqLabel,guides,languageLabel,sources] = navigation[lang];
  const local = path => address(lang,path);
  const navigationPaths = [['',home],['products/',spreadsheet],['categories/',category],['faq/',faqLabel],['guides/',guides]];
  const searchForm = `<form class="search" action="${source}/search.html"><input type="hidden" name="channelid" value="2"><input type="search" name="keywords" aria-label="${placeholder}" placeholder="${placeholder}" required><button>${search}</button></form>`;
  const {categories,products} = data;
  let body, pageTitle;
  if (!section) {
    pageTitle = title;
    const latestFaq = faq.slice(-3).reverse().map(([question],offset)=>{
      const index=faq.length-1-offset;
      return [local(faqPath(faqPage(index)))+`#faq-${index+1}`,question];
    });
    const latestGuides = articles.slice(-3).reverse().map(([slug,heading])=>[local(articlePath(slug)),heading]);
    body = `<section class="hero"><h1>${title}</h1><p>${description}</p>${searchForm}</section>
      <section><div class="heading"><h2>${category}</h2><a href="${local('categories/')}">${all}</a></div>${categoriesBlock(categories)}</section>
      <section><div class="heading"><h2>${latest}</h2><a href="${local('products/')}">${all}</a></div>${productBlock(products.slice(0,8),lang)}</section>
      <div class="editorial-row"><section><div class="heading"><h2>${faqLabel}</h2><a href="${local('faq/')}">${all}</a></div>${guideList(latestFaq)}</section><section><div class="heading"><h2>${guides}</h2><a href="${local('guides/')}">${all}</a></div>${guideList(latestGuides)}</section></div>`;
  } else if (section === 'categories/') {
    pageTitle = category;
    body = `<section class="inside"><h1>${category}</h1>${searchForm}${categories.length?categoriesBlock(categories):`<p>${error}</p>`}<p><a class="back" href="${source}/AllProducts/">CNFansSP · ${all}</a></p></section>`;
  } else if (section === 'products/') {
    pageTitle = spreadsheet;
    const count = Math.max(1,Math.ceil(products.length/8));
    const current = Math.max(1,Math.min(count,Number.parseInt(query.get('page'),10)||1));
    body = `<section class="inside"><h1>${spreadsheet}</h1>${searchForm}${productBlock(products.slice((current-1)*8,current*8),lang)}${count>1?pager(Array.from({length:count},(_,i)=>local(section)+(i?'?page='+(i+1):'')),current,spreadsheet):''}<p><a class="back" href="${source}/AllProducts/">CNFansSP · ${all}</a></p></section>`;
  } else if (/^faq\/(?:[2-4]\/)?$/.test(section)) {
    pageTitle = faqLabel;
    const current = Number(section.split('/')[1])||1;
    const offset = (current-1)*faqPageSize;
    body = `<section class="inside article"><h1>${faqLabel}</h1><div lang="en">${faq.slice(offset,offset+faqPageSize).map(([question,answer],index)=>`<details class="faq-item" id="faq-${offset+index+1}"><summary>${escape(question)}</summary><p>${escape(answer)}</p></details>`).join('')}</div>${pager(Array.from({length:Math.ceil(faq.length/faqPageSize)},(_,index)=>local(faqPath(index+1))),current,faqLabel)}<h2>${sources}</h2>${sourceList(faqSources)}</section>`;
  } else if (section === 'guides/') {
    pageTitle = guides;
    body = `<section class="inside article"><h1>${guides}</h1>${guideList(articles.map(([slug,heading,,summary])=>[local(articlePath(slug)),heading,summary]))}</section>`;
  } else {
    const article = articles.find(([slug])=>articlePath(slug)===section);
    if (!article) return null;
    const [,heading,,summary,parts,links] = article;
    pageTitle = heading;
    body = `<section class="inside article"><a class="back" href="${local('guides/')}">${guides}</a><article lang="en"><h1>${escape(heading)}</h1><p>${escape(summary)}</p>${parts.map(([h,p])=>`<section><h2>${escape(h)}</h2><p>${escape(p)}</p></section>`).join('')}</article><h2>${sources}</h2>${sourceList(links)}</section>`;
  }
  const localized = ['', 'products/', 'categories/'].includes(section);
  const canonical = origin + address(localized ? lang : 'en', section) + (section === 'products/' && /^[2-9][0-9]*$/.test(query.get('page') || '') ? '?page=' + query.get('page') : '');
  const alternates = localized ? Object.keys(languages).map(key=>`<link rel="alternate" hreflang="${key}" href="${origin + address(key,section)}">`).join('') + `<link rel="alternate" hreflang="x-default" href="${origin + address('en',section)}">` : '';
  const measurement = env.GA4_MEASUREMENT_ID || '';
  const analytics = /^G-[A-Z0-9]+$/.test(measurement) ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${measurement}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${measurement}');</script>` : '';
  const active = section.split('/')[0];
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><link rel="canonical" href="${canonical}">${alternates}${analytics}<link rel="icon" href="${favicon}" type="image/png"><title>${escape(pageTitle)} | RizzitGO Catalog</title><style>${css}${extraCss}</style></head><body>
<header><nav class="wrap site"><a class="brand" href="${local('')}" aria-label="RizzitGO · ${home}"><img src="${logo}" alt="RizzitGO"></a><div class="main-links">${navigationPaths.map(([path,label])=>`<a href="${local(path)}"${path.split('/')[0]===active?' aria-current="page"':''}>${label}</a>`).join('')}</div><details class="language"><summary aria-label="${languageLabel}">${language}</summary><ul>${Object.entries(languages).map(([key,labels])=>`<li><a href="${address(key,section)}${section==='products/'&&query.has('page')?'?'+new URLSearchParams({page:query.get('page')}):''}" hreflang="${key}" lang="${key}"${key===lang?' aria-current="true"':''}>${labels[0]} <span>${key.toUpperCase()}</span></a></li>`).join('')}</ul></details><a class="button" href="https://rizzitgo.com/">${sign}</a></nav></header>
<main class="wrap">${body}</main><footer><div class="wrap"><span>${sourceLabel} · <a href="${source}/">CNFansSP</a></span><span>${agent} · <a href="https://rizzitgo.com/">RizzitGO</a></span></div></footer>
<script>if(/^#faq-[0-9]+$/.test(location.hash)){const item=document.getElementById(location.hash.slice(1));if(item){item.open=true;item.scrollIntoView()}}document.addEventListener('keydown',event=>{if(event.key==='Escape'){const menu=document.querySelector('.language[open]');if(menu){menu.open=false;menu.querySelector('summary').focus()}}})</script></body></html>`;
}

export default {
  async fetch(request, env = {}) {
    const url = new URL(request.url);
    if (url.pathname === '/robots.txt') {
      return new Response(`User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`,{headers:{'Content-Type':'text/plain; charset=utf-8'}});
    }
    if (url.pathname === '/sitemap.xml') {
      const urls = Object.keys(languages).flatMap(key=>['','products/','categories/'].map(section=>address(key,section)));
      urls.push(...Array.from({length:Math.ceil(faq.length/faqPageSize)},(_,i)=>'/' + faqPath(i+1)), '/guides/', ...articles.map(([slug])=>'/' + articlePath(slug)));
      const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map(path=>`<url><loc>${origin + path}</loc></url>`).join('')}</urlset>`;
      return new Response(xml,{headers:{'Content-Type':'application/xml; charset=utf-8'}});
    }
    if (env.BING_VERIFICATION && url.pathname === '/BingSiteAuth.xml' && /^[a-fA-F0-9]+$/.test(env.BING_VERIFICATION)) {
      return new Response(`<?xml version="1.0"?><users><user>${env.BING_VERIFICATION}</user></users>`,{headers:{'Content-Type':'application/xml; charset=utf-8'}});
    }
    const lang = Object.keys(languages).filter(key=>key!=='en').find(key=>url.pathname.startsWith(route(key))) || 'en';
    const section = url.pathname.slice(route(lang).length);
    let catalog = {categories:[],products:[]};
    if (['','categories/','products/'].includes(section)) {
      try {
        const response = await fetch(source + '/', {signal:AbortSignal.timeout(10000),cf:{cacheEverything:true,cacheTtlByStatus:{'200-299':120,'400-599':0}}});
        if (response.ok) catalog = readCatalog(await response.text());
      } catch (error) {
        console.warn('CNFansSP catalog unavailable', error.message);
      }
    }
    const html = page(lang,section,catalog,url.searchParams,env);
    if (!html) return new Response('Not found',{status:404});
    return new Response(html,{headers:{'Content-Type':'text/html; charset=utf-8'}});
  }
};
