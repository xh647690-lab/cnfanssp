const officialBlog = 'https://blog.sugargoo.com/';
const firstOrder = 'how-does-ordering-from-sugargoo-work-learn-how-to-buy-from-china-step-by-step/';
const rehearsal = 'sugargoo-pre-shipment-package-simulation-guide/';
const weidian = 'how-to-use-weidian-link-sugargoo-superbuy-acbuy-mulebuy-oopbuy/';
const faqEntries = [
 ['What is the Sugargoo spreadsheet?','A directory for browsing live CNFansSP listings and finding the original seller URLs.'],
 ['Where does the search box go?','It opens the matching keyword results on CNFansSP. Try Jersey or a product name.'],
 ['Where are categories and item details hosted?','Category chips and item cards link directly to the corresponding CNFansSP pages.'],
 ['What does product ID 7632511460 identify?','It identifies the Jersey-60 seller listing on Weidian. The CNFansSP detail page uses 6667 in its URL.'],
 ['Where do I register?','Open the Sugargoo homepage, choose Sign In, and switch to Register.'],
 ['What price is shown in the directory?','The card displays the CNFansSP listing price. Verify the exact variant and current price in checkout.'],
 ['Which seller URL should I copy?','Copy the full URL from the individual listing, including its item identifier.'],
 ['Can I paste a Weidian link into Sugargoo?','Sugargoo documents this flow. Review the imported listing and platform eligibility before ordering.'],
 ['How do I order a Taobao or 1688 item?','Paste its product URL into Sugargoo and compare the imported options with the seller listing.'],
 ['What if a product link does not load?','Open the seller page and copy the full product URL. For an eligible listing that still fails, check Sugargoo DIY Order.'],
 ['Can I buy an item marked restricted?','Check the restriction with Sugargoo support and follow the eligibility decision shown in your account.'],
 ['What happens after I pay for an item?','Sugargoo coordinates purchasing. The seller sends the item to the packing center before international shipment.'],
 ['What are warehouse QC photos?','They show visible features of an item received at the warehouse, such as labels, color and condition.'],
 ['Can I use an older QC photo to check my order?','Use historical images as context. Review photographs linked to your own warehouse order before approving shipment.'],
 ['Which measurements should I request?','Ask for the flat chest width, garment length or other measurement that drives your size choice, using the seller’s measurement points.'],
 ['How do I estimate international postage?','Enter the destination, contents and approximate packed weight. Add dimensions if you know them and compare eligible routes.'],
 ['Why can a lightweight parcel cost more to send?','A large carton may be billed by volumetric weight. Check the divisor and rounding rule for your route.'],
 ['What is rehearsal shipping?','Sugargoo’s packing simulation provides dimensions and packed weight for the selected items and packing options.'],
 ['Should I combine warehouse items into one parcel?','Compare the combined parcel quote against smaller parcels. Contents and dimensions can change which routes qualify.'],
 ['Where should I look when tracking stalls?','Check the domestic order and international parcel separately. Take the relevant tracking number and last scan to support.'],
 ['What if the warehouse receives the wrong size?','Save the order selection and a clear photo of the label, keep the item out of a parcel, and open an after-sales request promptly.'],
 ['How do I check whether a refund arrived?','Review the request status and check the Sugargoo balance or transaction history for the corresponding credit.'],
 ['Can shipping quotes change after packing?','Yes. The packed dimensions, packing options and route billing rules can change the amount shown.'],
 ['How can I check the warehouse storage deadline?','Use the deadline shown for each item in your Sugargoo account, especially when waiting for several deliveries.'],
];
const guides = [
 ['sugargoo-spreadsheet','How to use a Sugargoo spreadsheet','Build a shortlist that keeps the seller, exact option and source link together.',firstOrder,[
  ['Save the exact listing','Search by product type or name, then open the CNFansSP detail page. Save the original seller URL alongside the title and variant. The Jersey-60 detail page is /AllProducts/6667.html and its Weidian link carries itemID=7632511460. Those identifiers are useful for comparing tabs that show similar titles.'],
  ['Check differences between similar listings','Compare the option photos, sizing chart and seller information. Price ranges can cover multiple choices, including accessories or deposits. Keep the intended size and color beside the seller link, and note any uncertain measurements before continuing.'],
  ['Import and reconcile','Paste the seller link into Sugargoo. Confirm the item and variant, then read the current item total and buying eligibility. If a seller listing changes after you save it, update your shortlist from the current listing before ordering.']]],
 ['first-order','How to buy on Sugargoo','Follow a first order from the marketplace listing to the international parcel.',firstOrder,[
  ['Enter the listing and choose options','Copy a complete marketplace product link and import it into Sugargoo. Compare the imported title and option images, then choose the exact variant and quantity. For a first order, save a screenshot of the selected option and seller size chart so you have something concrete to compare when the order arrives.'],
  ['Review the two payment stages','Review the item and any domestic delivery charge before authorizing the purchase. The seller sends the item to the packing center. After inspection, choose which warehouse items to ship and review the international parcel quote. Keep both totals if you need to compare the delivered cost later.'],
  ['Approve the warehouse item','Compare QC images with the selection you saved. If a label or measurement is unclear, resolve it while the item is still at the warehouse. Then confirm the recipient address, eligible route and any optional packing services.']]],
 ['weidian-links','Weidian links on Sugargoo','Read the item ID and check that the imported listing matches the seller page.',weidian,[
  ['Recover a clean item URL','Open the precise Weidian listing and copy its product link. A desktop-style link contains itemID. For Jersey-60 the seller link is https://weidian.com/item.html?itemID=7632511460. Start from the seller page when a shared mobile link opens a storefront or general feed.'],
  ['Compare the import','Paste the full URL into Sugargoo. Compare the product name, image and selected option with the seller page. Some product photos cover multiple colors, so check the option label as well. Keep the seller URL attached to your order notes for later QC and support questions.'],
  ['Handle import errors','Try the full URL again from the original listing. If the seller page still works and the item is eligible, review the DIY Order workflow. If Sugargoo flags a restriction, ask support about the specific item before committing money.']]],
 ['taobao-1688','Taobao and 1688 links on Sugargoo','Compare quantities, options and prices before importing an order.', 'how-to-find-products-from-taobao-and-1688-using-sugargoo/',[
  ['Start on the product page','Copy the address of the individual listing. For a mobile share link, open it to verify that it resolves to the correct seller and product. Save the exact size and color next to the URL, particularly if the seller displays variant names in Chinese.'],
  ['Compare purchase quantities','Check how the listing expresses quantity. A pack, pair or individual piece can produce different totals. On a 1688 listing, check the minimum order and any tiered price attached to your planned quantity. Compare the current option price rather than the lowest number visible in a search result.'],
  ['Check substitutions and measurements','Compare imported option names and photos with the original listing. If the translation leaves a color or size ambiguous, confirm the option before paying. Keep any relevant chart or seller note for warehouse QC.']]],
 ['diy-order','Sugargoo DIY order guide','Prepare a manual order when an eligible seller URL fails to import.','how-to-use-diy-order-on-sugargoo/',[
  ['Check the URL first','Open the individual seller listing and confirm its current options. Copy the complete link from the product page. If the ordinary import recognizes the item, check its options there. If an eligible listing remains unrecognized, find the DIY Order entry point in Sugargoo.'],
  ['Provide details the buyer can act on','Include the seller URL, exact variant, quantity and listed price for that choice. Attach or describe the option image where several products share one listing. Specify whether you accept substitutions. When a variant name is translated poorly, provide the original text and the picture used to identify it.'],
  ['Confirm the reviewed order','If the buying team asks for a clarification or updates the amount, compare it with the current seller page. Save the final buyer instructions so they can also serve as the reference when the warehouse photographs arrive.']]],
 ['qc-photos','Sugargoo QC photos checklist','Review the warehouse item before committing to international shipping.','sugargoo-superbuy-mulebuy-kakobuy-check-qc-photos/',[
  ['Start with the label','Compare the item photos with your order selection. Check the size tag, color and the count of pieces. For a garment, look at seams, closures and visible marks. For a pair of shoes, check both shoes and their labels if that angle is available.'],
  ['Ask for one decisive photo','When a measurement or small feature determines whether you will keep the item, request the picture that answers it. A useful shirt-width request specifies flat pit-to-pit measurement with both tape endpoints visible. Compare with a garment measured the same way or a compatible seller size chart.'],
  ['Keep evidence attached to the order','Save the photo and the original selection if you identify an issue. Open an after-sales request before adding the item to an international parcel. Use earlier reference QC only for context, because it may represent a different option or unit.']]],
 ['shipping-calculator','Sugargoo shipping calculator guide','Compare eligible shipping routes using the parcel inputs shown by Sugargoo.',rehearsal,[
  ['Use realistic inputs','Start with destination and postcode where required, then enter the product type and estimated packed weight in the units requested. Add the outside carton dimensions when known. Include packaging in the estimate, particularly for boxed shoes or bulky coats.'],
  ['Compare eligible services','Record the service, estimated charge and billing weight for each viable quote. Review the route’s limits for your contents, the weight increment and available options. Compare the same parcel configuration across services, since a packing change may alter which results qualify.'],
  ['Replace estimates before paying','Once packing measurements are available, rerun the comparison. Use checkout to verify the final charge and what the service includes. Save the quote and packed measurements if you need to understand a later adjustment.']]],
 ['rehearsal-shipping','Sugargoo rehearsal shipping and volumetric weight','Work from packed measurements and each carrier’s billing rules.',rehearsal,[
  ['Choose a packing configuration','Select the warehouse items, destination and packing requirements in the packing center. Decide which boxes you want retained and what protection is required. A trial using a different selection or packing setup may give dimensions that do not match the parcel you finally submit.'],
  ['Calculate the effect of dimensions','For a route using a 6,000 divisor, a 40 × 30 × 25 cm parcel gives 5 kg volumetric weight. Check the actual weight, the route divisor and its rounding rules before deciding which weight applies. A large but light box is a good candidate for a more accurate measurement.'],
  ['Compare before dispatch','Evaluate the resulting measurements across eligible routes and review the service price shown. If you change items or packing instructions, use the updated dimensions and quote before choosing a route.']]],
 ['warehouse-tracking','Sugargoo warehouse, consolidation and tracking','Follow domestic delivery and international scans with the correct identifiers.',firstOrder,[
  ['Separate the tracking stages','A seller’s domestic tracking number follows one order to the packing center. Your international parcel reference starts after you submit and dispatch the parcel. A scan showing delivery to the warehouse is a cue to check warehouse intake and QC in the item record.'],
  ['Compare parcel combinations','Use the storage deadlines shown on the individual warehouse records. Compare shipping the items already checked against waiting and consolidating. A single carton can change dimensions, contents eligibility or protection needs, so compare viable configurations using the same destination.'],
  ['Make a tracking question specific','Capture the affected order or parcel number, relevant carrier and last scan date. If a domestic package was delivered but warehouse intake has not appeared, use the domestic number. If an international parcel is stalled, give support the parcel reference and carrier scan.']]],
 ['returns-refunds','Sugargoo returns and refunds','Document the issue and follow the request through to the recorded credit.','sugargoo-returns-refunds-guide/',[
  ['Act while the item is in the warehouse','Compare the warehouse QC photos with your order’s selected option as soon as they arrive. If the label, size or item is wrong, save the photos and order details. Avoid including the item in an outgoing parcel while you are asking for a return.'],
  ['Ask about the actual case','Open the after-sales request from the item record. State what was ordered, what arrived and which outcome you want. Check the seller conditions, applicable window and any fees or domestic return postage before approving the next step. Keep packaging and tags available if requested.'],
  ['Track the refund entry','Watch the case status while the seller or warehouse processes the return. Match the completed refund status against the credit recorded in your account. Save the support conversation and transaction reference when the request and balance tell different stories.']]],
];

const origin = 'https://sugargoooqc.asia';
const source = 'https://www.cnfanssp.com';
const samplePath = '/AllProducts/6667.html';
const store = 'https://www.sugargoo.com/';
const copy = {
  en: ['Categories','Catalog','Register','Find your next pick','Browse products from CNFansSP and open the original listing before ordering with Sugargoo.','Search by product name or ID','Search','Popular listings','View all products','View details','Open in Sugargoo','Featured listing','Catalog temporarily unavailable. Browse CNFansSP directly.'],
  zh: ['商品分类','商品目录','注册','找到你的下一件好物','浏览 CNFansSP 的商品，在通过 Sugargoo 下单前查看原始卖家链接。','搜索商品名称或 ID','搜索','热门商品','查看全部商品','查看详情','在 Sugargoo 打开','精选商品','商品暂时无法加载，请直接打开 CNFansSP。'],
  es: ['Categorías','Catálogo','Registro','Encuentra tu próximo producto','Explora CNFansSP y consulta el anuncio original antes de pedir con Sugargoo.','Busca por nombre o ID','Buscar','Productos populares','Ver todos los productos','Ver detalles','Abrir en Sugargoo','Producto destacado','Catálogo no disponible. Visita CNFansSP.'],
};
const categoryNames = {
  zh: ['鞋履','卫衣','T 恤','夹克','裤装','帽饰','配饰','短款套装','电子产品','其他','球衣'],
  es: ['Calzado','Sudaderas','Camisetas','Chaquetas','Pantalones','Gorras','Accesorios','Conjuntos','Electrónica','Otros','Camisetas deportivas'],
};
const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[char]);
const clean = value => String(value ?? '').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").trim();
const match = (html, pattern) => clean(html.match(pattern)?.[1]);
async function upstream(path) {
  const response = await fetch(source + path, {signal: AbortSignal.timeout(8500)});
  if (!response.ok) throw new Error('CNFansSP ' + response.status);
  return response.text();
}
function image(path, label, eager = false) {
  return /^\/uploads\/[\w./%-]+$/i.test(path)
    ? '<img src="' + source + escape(path) + '" alt="' + escape(label) + '" ' + (eager ? '' : 'loading="lazy"') + '>'
    : '';
}
export default {
  async fetch(request, env = {}) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/$/, '') || '/';
    if (path === '/robots.txt') {
      return new Response('User-agent: *\nAllow: /\nSitemap: ' + origin + '/sitemap.xml\n', {headers:{'Content-Type':'text/plain; charset=utf-8'}});
    }
    if (path === '/sitemap.xml') {
      const paths = ['/', '/categories/', '/catalog/', '/faq/', '/articles/', ...guides.map(([slug]) => '/articles/' + slug + '/')];
      const entries = paths.map(page => '<url><loc>' + origin + page + '</loc></url>').join('');
      return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + entries + '</urlset>', {headers:{'Content-Type':'application/xml; charset=utf-8'}});
    }
    const analyticsId = /^G-[A-Z0-9]+$/.test(env.GA4_MEASUREMENT_ID ?? '') ? env.GA4_MEASUREMENT_ID : '';
    const analytics = analyticsId ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${analyticsId}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${analyticsId}');</script>` : '';
    const ownership = [['google-site-verification', env.GOOGLE_SITE_VERIFICATION], ['msvalidate.01', env.BING_SITE_VERIFICATION]]
      .filter(([, value]) => value).map(([name,value]) => `<meta name="${name}" content="${escape(value)}">`).join('');
    if (path === '/search') {
      const keyword = url.searchParams.get('keywords')?.trim() ?? '';
      if (keyword.toUpperCase() === 'ID7632511460' || keyword === '7632511460') {
        return Response.redirect(source + samplePath, 302);
      }
      return Response.redirect(source + '/search.html?' + new URLSearchParams({channelid:'2',keywords:keyword}), 302);
    }
    const guide = guides.find(([slug]) => path === '/articles/' + slug);
    if (!['/','/categories','/catalog','/faq','/articles'].includes(path) && !guide) return new Response('Not found', {status:404});
    const lang = Object.hasOwn(copy, url.searchParams.get('lang')) ? url.searchParams.get('lang') : 'en';
    const [categories,catalog,register,headline,intro,placeholder,search,popular,all,details,buy,featured,error] = copy[lang].map(escape);
    const labels = {
      en: ['Home','FAQ','Buying guides','Latest questions','Latest guides','Official Sugargoo reference','Editorial content is available in English.'],
      zh: ['首页','常见问题','购买指南','最新问题','最新文章','Sugargoo 官方参考','FAQ 和文章正文提供英文版。'],
      es: ['Inicio','Preguntas frecuentes','Guías de compra','Preguntas recientes','Guías recientes','Referencia oficial de Sugargoo','Las preguntas y guías están disponibles en inglés.'],
    };
    const [home, faq, articles, latestFaq, latestArticles, reference, translation] = labels[lang];
    const local = value => value + (lang === 'en' ? '' : '?lang=' + lang);
    const current = {'/':home,'/categories':categories,'/catalog':catalog,'/faq':faq,'/articles':articles}[path];
    const pageTitle = guide?.[1] ?? current;
    const showCatalog = path === '/' || path === '/catalog' || path === '/categories';
    const [listing,item] = await Promise.allSettled([
      showCatalog ? upstream('/AllProducts/') : Promise.resolve(''),
      path === '/' ? upstream(samplePath) : Promise.resolve(''),
    ]);
    const list = listing.status === 'fulfilled' ? listing.value : '';
    const detail = item.status === 'fulfilled' ? item.value : '';
    const title = match(detail, /<h1 class="product-title">([^<]+)/);
    const id = match(detail, /class="product-id">ID:(\d+)/);
    const photo = match(detail, /property="og:image" content="([^"]+)/);
    const seller = match(detail, /href="(https:\/\/weidian\.com\/item\.html\?itemID=7632511460)"/);
    const categoryLinks = [...list.matchAll(/class="filter-btn [^"]*" onclick="window.location.href='(\/[A-Za-z-]+\/)'"[^>]*>\s*<span class="btn-text">([^<]+)/g)];
    const cards = [...list.matchAll(/href="(\/AllProducts\/\d+\.html)" class="product-image">\s*<img[^>]*data-src="([^"]+)"[^>]*>[\s\S]*?<h3 class="product-name">([^<]+)<\/h3>[\s\S]*?<div class="product-price">([\d.]+)<\/div>/g)].slice(0,8);
    const translations = lang === 'en' ? '' : '<p class="note">' + translation + '</p>';
    const faqLink = index => local('/faq/') + '#q-' + (index + 1);
    const guideLink = slug => local('/articles/' + slug + '/');
    const cardGroup = (heading, entries) => `<section><h2>${heading}</h2><div class="editorial-grid">${entries.map(([title,href]) => `<a class="editorial-card" href="${href}">${escape(title)}</a>`).join('')}</div></section>`;
    const recentContent = cardGroup(latestFaq, faqEntries.slice(-3).reverse().map(([title], index) => [title, faqLink(faqEntries.length - index - 1)])) +
      cardGroup(latestArticles, guides.slice(-3).reverse().map(([slug,title]) => [title, guideLink(slug)]));
    const html = `<!doctype html><html lang="${lang}"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="canonical" href="${origin + local(path === '/' ? '/' : path + '/')}">${ownership}${analytics}<title>${escape(path === '/' ? 'Sugargoo Spreadsheet' : pageTitle + ' | Sugargoo Spreadsheet')}</title><meta name="description" content="${escape(guide?.[2] ?? 'Browse the CNFansSP product catalog and Sugargoo buying guides.') }"><link rel="icon" href="${store}favicon.ico"><style>
*{box-sizing:border-box}body{margin:0;background:#f6f8f5;color:#192b24;font:16px/1.5 system-ui,sans-serif}a{color:inherit;text-decoration:none}a:hover{text-decoration:underline}header{background:white;border-bottom:1px solid #dce5df}nav,main,footer{max-width:1200px;margin:auto;padding:0 24px}nav{display:flex;align-items:center;gap:22px;min-height:72px}nav strong{margin-right:auto;letter-spacing:-.045em;font-size:22px}nav form{margin:0}select,input,button{font:inherit}select{padding:8px;border:1px solid #cbd8cf;border-radius:8px;background:white;max-width:130px}.button,button{display:inline-flex;align-items:center;justify-content:center;border:0;border-radius:9px;padding:10px 16px;background:#146345;color:white;font-weight:650;cursor:pointer}.hero{margin-top:28px;display:grid;grid-template-columns:1.55fr 1fr;background:#143d30;color:white;border-radius:20px;overflow:hidden}.intro{padding:clamp(24px,5vw,64px);align-self:center}h1{font-size:clamp(38px,6vw,76px);line-height:1;letter-spacing:-.065em;margin:12px 0 16px}.intro p{color:#d2e8dc;max-width:570px}.search{display:flex;gap:6px;background:white;padding:5px;border-radius:12px;margin-top:26px;max-width:540px}.search input{min-width:0;flex:1;border:0;padding:8px;color:#192b24}.feature{position:relative;display:grid;align-content:end;min-height:340px;padding:20px;isolation:isolate;background:#28644d}.feature img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2}.feature:before{content:'';position:absolute;inset:0;background:linear-gradient(transparent 25%,#102b22 100%);z-index:-1}.feature h2{margin:0;font-size:30px}.feature .button{justify-self:start;margin-top:10px;background:#c4f4d6;color:#153a29}section{margin:30px 0}.chips{display:flex;gap:8px;flex-wrap:wrap}.chips a{padding:8px 12px;border-radius:10px;background:white;border:1px solid #dce5df}.section-head,.card-bottom{display:flex;justify-content:space-between;align-items:center;gap:8px}.section-head a,.card-bottom a{color:#146345;font-weight:650}.grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}.card{background:white;border:1px solid #dce5df;border-radius:14px;overflow:hidden}.card img{display:block;width:100%;aspect-ratio:4/3;object-fit:cover;background:#e4ebe6}.card-body{padding:12px}.card h3{font-size:16px;margin:0 0 8px}.card-bottom{font-size:14px}footer{padding-bottom:28px;color:#486257} @media(max-width:700px){nav,main,footer{padding-inline:14px}nav{gap:10px;flex-wrap:wrap;padding-block:10px}nav strong{width:100%}.hero{grid-template-columns:1fr}.feature{min-height:210px}.grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.card-bottom{align-items:flex-start;flex-direction:column}.section-head h2{font-size:21px}}

.logo{margin-right:auto;display:flex;align-items:center}.logo img{display:block;width:132px;height:auto}.nav-links{display:flex;flex-wrap:wrap;gap:12px}.languages{position:relative}.languages summary{cursor:pointer;white-space:nowrap;padding:8px;border:1px solid #cbd8cf;border-radius:8px;background:white}.languages ul{position:absolute;right:0;z-index:5;min-width:154px;background:white;border:1px solid #cbd8cf;border-radius:8px;list-style:none;padding:6px;margin:5px 0}.languages a{display:block;padding:6px 8px}.languages [aria-current]{font-weight:700}.page-title{font-size:clamp(32px,5vw,57px);line-height:1.08;margin:26px 0 16px;letter-spacing:-.035em}.editorial-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.editorial-card,.faq-item{display:block;background:white;border:1px solid #dce5df;border-radius:10px;padding:12px 14px;font-weight:650}.editorial-card span{display:block;font-weight:400;font-size:15px;margin-top:4px}.faq-list{max-width:850px}.faq-item{margin:0 0 7px}.faq-item summary{cursor:pointer}.faq-item p{font-weight:400;margin:7px 0 0}.reading{max-width:750px}.reading h2{font-size:1.25rem;margin:20px 0 4px}.reading p{margin:0 0 12px}.reading a{color:#146345;text-decoration:underline}.note{color:#486257}.independent{font-size:14px}.skip{position:absolute;left:-100vw}.skip:focus{left:12px;top:12px;background:white;z-index:6;padding:6px}
@media(max-width:700px){nav{gap:8px;min-height:0}nav .logo{flex:1}.logo img{width:112px}.nav-links{order:3;width:100%;gap:8px 14px;padding:2px 0;font-size:14px}.hero{margin-top:14px}.intro{padding:20px}.intro p{margin:8px 0}.search{margin-top:12px}.feature{min-height:165px;padding:12px}.feature h2{font-size:24px}.feature .button{margin-top:5px;padding:6px 10px}.home #catalog .card:nth-child(n+5){display:none}section{margin:18px 0}.chips a{padding:5px 8px;font-size:14px}.editorial-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}.editorial-card{padding:9px;font-size:14px;line-height:1.35}.editorial-card span{font-size:14px}.faq-item{padding:7px 9px;margin-bottom:5px;font-size:15px;line-height:1.4}.page-title{margin-top:18px}.reading{padding-bottom:8px}.section-head h2,h2{font-size:21px}.card h3{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}.card-body{padding:8px}}
</style><a class="skip" href="#main">Skip to content</a><header><nav><a class="logo" href="${local('/')}" aria-label="Sugargoo Spreadsheet · ${home}"><img src="${store}assets/logo-2-black-59f3c1ae.png" width="480" height="148" alt="SUGARGOO"></a><div class="nav-links"><a href="${local('/')}">${home}</a><a href="${local('/categories/')}">${categories}</a><a href="${local('/catalog/')}">${catalog}</a><a href="${local('/faq/')}">${faq}</a><a href="${local('/articles/')}">${articles}</a></div><details class="languages"><summary aria-label="Language">${{en:'English EN',zh:'简体中文 ZH',es:'Español ES'}[lang]}</summary><ul>${Object.entries({en:'English EN',zh:'简体中文 ZH',es:'Español ES'}).map(([key,name]) => `<li><a href="${escape(url.pathname)}${key === 'en' ? '' : '?lang=' + key}" lang="${key}" ${key === lang ? 'aria-current="true"' : ''}>${name}</a></li>`).join('')}</ul></details><a class="button" href="${store}">${register}</a></nav></header><main id="main" class="${path === '/' ? 'home' : ''}">
${path === '/' ? `
<div class="hero"><div class="intro"><strong>Sugargoo Spreadsheet</strong><h1>${headline}</h1><p>${intro}</p><form class="search" action="/search"><input required name="keywords" placeholder="${placeholder}" aria-label="${placeholder}"><button>${search}</button></form></div>
${title ? `<div class="feature">${image(photo,title,true)}<span>${featured} · ID ${escape(id)}</span><h2><a href="${source+samplePath}">${escape(title)}</a></h2>${seller ? `<a class="button" href="${store}#/home/productDetail?productLink=${encodeURIComponent(seller)}">${buy}</a>` : ''}</div>` : ''}</div>` : `<h1 class="page-title">${escape(pageTitle)}</h1>`}
${['/','/categories'].includes(path) ? `<section id="categories">${path === '/' ? `<h2>${categories}</h2>` : ''}<div class="chips">${categoryLinks.map(([,path,label],index)=>`<a href="${source+path}">${escape(path === '/AllProducts/' ? all : (categoryNames[lang]?.[index - 1] ?? label))}</a>`).join('')}</div>${categoryLinks.length ? '' : `<p>${error} <a href="${source}/AllProducts/">${all}</a></p>`}</section>` : ''}
${['/','/catalog'].includes(path) ? `<section id="catalog"><div class="section-head"><h2>${popular}</h2><a href="${source}/AllProducts/">${all}</a></div><div class="grid">${cards.map(([,path,img,label,price])=>`<article class="card"><a href="${source+path}">${image(img,clean(label))}</a><div class="card-body"><h3><a href="${source+path}">${escape(clean(label))}</a></h3><div class="card-bottom"><strong>¥${price}</strong><a href="${source+path}">${details}</a></div></div></article>`).join('')}</div>${cards.length ? '' : `<p>${error}</p>`}</section>` : ''}
${path === '/' ? recentContent : ''}
${path === '/faq' ? `${translations}<div class="faq-list">${faqEntries.map(([question,answer],index) => `<details class="faq-item" id="q-${index + 1}" lang="en"><summary>${escape(question)}</summary><p>${escape(answer)}</p></details>`).join('')}</div><p><a href="${officialBlog + firstOrder}">${reference}</a></p><script>function openQuestion(){const item=document.getElementById(location.hash.slice(1));if(item?.tagName==='DETAILS'){item.open=true;item.scrollIntoView()}}openQuestion();addEventListener('hashchange',openQuestion)</script>` : ''}
${path === '/articles' ? `${translations}<div class="editorial-grid" lang="en">${guides.map(([slug,title,description]) => `<a class="editorial-card" href="${guideLink(slug)}">${escape(title)}<span>${escape(description)}</span></a>`).join('')}</div>` : ''}
${guide ? `<article class="reading" lang="en"><p>${escape(guide[2])}</p>${guide[4].map(([heading,body]) => `<h2>${escape(heading)}</h2><p>${escape(body)}</p>`).join('')}<p><a href="${officialBlog + guide[3]}">${reference}</a></p><p><a href="${local('/articles/')}">${articles}</a></p></article>` : ''}
</main><footer><p>Catalog · <a href="${source}">CNFansSP</a></p><p class="independent">Independent product directory · Shopping and checkout on Sugargoo</p></footer></html>`;
    return new Response(html,{headers:{'Content-Type':'text/html; charset=utf-8'}});
  },
};
