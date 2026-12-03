const official = 'https://blog.sugargoo.com/';
const competitor = 'https://sugargoopicklist.com/spreadsheet/';
const linkGuide = 'how-to-use-weidian-link-sugargoo-superbuy-acbuy-mulebuy-oopbuy/';
const orderGuide = 'how-does-ordering-from-sugargoo-work-learn-how-to-buy-from-china-step-by-step/';

const guides = [
  {
    slug:'sugargoo-spreadsheet', title:'How to use a Sugargoo spreadsheet', summary:'Find a product on CNFansSP and take the original seller link to Sugargoo.', sources:[competitor,official+orderGuide],
    sections:[
      ['Start with the main catalog','Search a product name or browse a category. On this site both actions lead to CNFansSP. Open a product card to see the source listing, then use the seller marketplace link in its detail page. Save the seller URL alongside the catalog page if you are comparing listings.'],
      ['Read the two numbers correctly','Jersey-60 is a concrete example. CNFansSP uses 6667 in its detail-page path, while the linked Weidian listing uses itemID=7632511460. For a Sugargoo import, copy the full Weidian URL from the detail page. Save the storefront name and the exact size or color you want so you can check the import against the original.'],
      ['Confirm the order in Sugargoo','Check the loaded image, selected variant, price and seller-to-warehouse delivery before paying. Record an approximate international shipping budget separately. If the product is available and you proceed, review photos of your own item when it reaches the warehouse before arranging the international parcel.']
    ]
  },
  {
    slug:'weidian-links', title:'How to open Weidian links in Sugargoo', summary:'Use the full seller URL and verify the imported listing before checkout.', sources:[official+linkGuide],
    sections:[
      ['Copy the product page','Open the seller link from the CNFansSP product detail and copy the Weidian address, or use the product page’s share button. A full URL with itemID is easier to check than a shortened link. Record the correct option on the seller page before switching tabs.'],
      ['Import and compare','Paste the entire link into the Sugargoo homepage search field. Compare the item photo, vendor and options with the source page. Select the variant and quantity in Sugargoo and inspect the current price and domestic delivery charge. Reopen the seller page if the images or options look different.'],
      ['Troubleshoot at the source','If the import fails, first open the original marketplace link directly. If it resolves, copy the complete item URL again and try once more. An unavailable listing or a purchase restriction needs a different eligible listing or clarification from Sugargoo. For a live eligible listing that only fails to parse, see the DIY Order guide.']
    ]
  },
  {
    slug:'qc-photos', title:'How to check Sugargoo QC photos', summary:'Review the photos of your own warehouse item before shipping it.', sources:[official+'sugargoo-qc-service-quality-check-guide/','https://sugargootop.com/'],
    sections:[
      ['Find the right photos','Open the order in your Sugargoo account after the warehouse has signed in the item. Match the item number and chosen variant first. A seller gallery shows the product as advertised, while warehouse QC photos show the item that actually arrived. If you bought two options, open each order record separately.'],
      ['Use the pictures to make a decision','Compare visible color, the size label, pieces included and any damage. Lighting can change the apparent color, so use labels and clear close-ups for confirmation. For clothing, a photo showing a tape measure is more useful for fit than the size letter alone. Ask for a clearer image if a decision depends on an unreadable label or missing angle.'],
      ['Act before parcel submission','If a photo shows the wrong variant or damage, open the order and contact Sugargoo with the photo and expected option. Check the after-sales deadline and available choices while the item is still at the warehouse. If everything matches, then select the item for your international parcel.']
    ]
  },
  {
    slug:'shipping-calculator', title:'How to use the Sugargoo shipping calculator', summary:'Compare routes with the same destination, weight and box dimensions.', sources:[official+'sugargoo-superbuy-mulebuy-kakobuy-shipping-calculator/',official+'sugargoo-pre-shipment-package-simulation-guide/'],
    sections:[
      ['Set up a fair comparison','Use the same destination and item type each time. Enter an estimated packed weight and, if available, the outer carton dimensions. First compare eligible routes using the same inputs, then compare their delivery estimates, relevant restrictions and billing rules inside Sugargoo.'],
      ['Understand chargeable weight','Actual weight comes from the scale. Volumetric weight is based on the space the parcel occupies. For example, a large but light shoe-box shipment can take up more billable space than the scale suggests. Check the weight rule and dimensional divisor for the route that appears in your quote.'],
      ['Recalculate before paying','Use the warehouse’s packed dimensions when available. If the international quote changes, compare packaging size, selected optional services and line eligibility before assuming the rates themselves changed. Keep the product payment and domestic delivery separate in your estimate, and check the checkout total for the final available amount.']
    ]
  },
  {
    slug:'rehearsal-shipping', title:'Sugargoo rehearsal shipping and consolidation', summary:'Plan a combined parcel using actual packed measurements.', sources:[official+'sugargoo-pre-shipment-package-simulation-guide/',official+'how-does-package-consolidation-work-at-sugargoo/'],
    sections:[
      ['Wait until your chosen items are ready','Start in Packing Center after checking the QC for each order you want to keep. Choose the relevant items, destination and packing preferences. If one order may be returned, leave it out while contacting support. Group goods by route eligibility before you decide whether a single parcel makes sense.'],
      ['Request the packing simulation','Use Rehearsal Shipping when you want estimated packed dimensions and weight before choosing a delivery line. Review the available packaging instructions. Keeping a retail box may matter to you, but removing excess packaging can change the parcel size. Compare dimensions and protective needs for your items.'],
      ['Decide using the new measurements','Once the simulation is complete, compare eligible routes using the measured parcel information. Review restrictions, estimated delivery and optional protection. If the result is too large for the route you want, compare another packing configuration or eligible route. Confirm the destination and packing choices again before submitting the parcel.']
    ]
  },
  {
    slug:'taobao-vs-1688', title:'Taobao vs 1688 when ordering through Sugargoo', summary:'Compare seller listings, quantity requirements and order costs.', sources:[official+'how-to-find-products-from-taobao-and-1688-using-sugargoo/',official+'understanding-how-to-buy-from-1688-via-sugargoo/'],
    sections:[
      ['Read the seller terms','A marketplace search can show several similar items. Open each product page and compare seller, listing photos, option labels and the content of a single purchase. On 1688, check minimum quantities and tiered unit prices before using the displayed figure in a budget.'],
      ['Compare like for like','Write down the unit price for the same size, color or bundle, the required quantity and the domestic shipping charge. A lower advertised unit price may depend on ordering a larger quantity. If the option says a set is included, compare the actual parts listed by each seller.'],
      ['Import the exact page','Copy the complete product URL and paste it into Sugargoo. Recheck that the imported selection matches the listing you compared. If the quantity or seller option remains unclear, ask about the exact variant before payment. At the warehouse, compare received units and option labels with the recorded order.']
    ]
  },
  {
    slug:'diy-order', title:'How to use Sugargoo DIY Order', summary:'Submit the right information when an eligible listing won’t import automatically.', sources:[official+'how-to-use-diy-order-on-sugargoo/'],
    sections:[
      ['Check why automatic import failed','Try the original marketplace product URL first. Make sure the link opens a product page and still shows the required option. If the seller page is gone or Sugargoo displays a purchase restriction, seek clarification or choose another eligible listing. A manual form is useful when importing a live eligible listing fails.'],
      ['Fill in the manual order clearly','Use the seller URL, item name, current unit price, exact variant, quantity and domestic shipping details if known. Copy the original option label alongside a short description. For example, include the color code and the size label rather than a general note saying you want the version in a photo.'],
      ['Review any price or option update','Check the order afterward for questions from the buying team. If the seller changes the price or reports a missing size, confirm any alternative before proceeding. Keep the seller URL and the selected variant so you can compare what arrives in the warehouse.']
    ]
  },
  {
    slug:'payments-and-costs', title:'Sugargoo payment and total order cost', summary:'Budget for the item, domestic delivery and international parcel separately.', sources:[official+'sugargoo-payment-methods/',official+orderGuide],
    sections:[
      ['Split the budget into stages','Start with the item price, available item-level services and domestic shipping to the warehouse. Build a separate estimate for the international parcel and packaging. If a line quotes only one part of the journey, record what it covers so you can compare totals consistently.'],
      ['Choose from the checkout options','Look at the payment methods available in the current checkout. The amount you authorize can depend on currency, the provider and any fees shown at payment. If a coupon appears, verify which charge it applies to and check the adjusted total before confirming.'],
      ['Keep an item and parcel record','After paying, retain the order receipt and the eventual parcel receipt. For several products shipped together, record the combined parcel charge separately from the product costs. If the final amount differs from the early budget, compare selected service fees and the packed dimensions shown for the shipping line.']
    ]
  },
  {
    slug:'parcel-tracking', title:'How to track a Sugargoo parcel', summary:'Find your international tracking number and interpret carrier handoffs.', sources:[official+'sugargoo-tracking-guide/',official+'how-to-track-your-package-shipping-status-transit-nodes-and-delivery-time-estimates/'],
    sections:[
      ['Open the parcel record','Locate the submitted parcel in your Sugargoo account. Record the international tracking number, shipping line and most recent scan. The domestic parcel from the seller to the warehouse has its own movement. Use the number shown for the international parcel to check international delivery.'],
      ['Read the newest event in context','A label creation event, departure scan and carrier handoff describe different stages. Check the selected line’s guidance for when events usually appear, since scans can pause between networks. Compare the carrier’s latest public event with your account record if the two views update at different times.'],
      ['Provide details when you need help','If the status calls for your action, or there is no movement beyond the route’s guidance, contact Sugargoo from the relevant parcel. Include the order or parcel reference, tracking number, last scan date and screenshots showing the problem. Use the current support route before assuming a parcel is lost.']
    ]
  },
  {
    slug:'returns-and-refunds', title:'Sugargoo returns, cancellations and refunds', summary:'Choose the correct after-sales request for your current order stage.', sources:[official+'how-to-cancel-order-on-sugargoo/',official+'sugargoo-refund-policy-2025-how-cross-border-shopping-refunds-work/'],
    sections:[
      ['Identify the order stage','Open the order and check whether it is awaiting purchase, already sent by the seller or held in the warehouse. Use the cancellation request shown in your account if the order still allows it. If the seller has shipped, look at the current after-sales options and eligibility instead.'],
      ['Document the issue promptly','Use QC photos and the exact variant requested to describe the mismatch. For example, note the size printed on the received tag as well as the size you selected. Leave the affected item out of international shipping until you receive an answer if you intend to request a return.'],
      ['Confirm cost, timing and destination','Check the seller’s decision, return deadline, possible domestic return fee and how the refund will be credited. These details can depend on order status and seller terms. Save the after-sales reference and follow the status in your account so you can identify when a refund has been issued.']
    ]
  }
];

const faqs = [
 ['What is this Sugargoo spreadsheet?','It is an independent product directory that takes you to CNFansSP for listings and Sugargoo for purchases.','sugargoo-spreadsheet'],
 ['How do I create a Sugargoo account?','Open the official registration page and follow Sugargoo’s email verification steps.','sugargoo-spreadsheet'],
 ['Where does the search box take me?','It submits your keyword to CNFansSP search. Try a product type or the exact listing name.','sugargoo-spreadsheet'],
 ['Which ID should I use for Jersey-60?','The CNFansSP detail page is 6667. The Weidian item ID is 7632511460. Copy the full seller URL when importing.','sugargoo-spreadsheet'],
 ['How do I open a Weidian link?','Paste the complete Weidian product URL in Sugargoo search, then check the loaded item and options.','weidian-links'],
 ['What if a product import fails?','Open the seller’s full product page and check availability. Retry with its complete URL, or check DIY Order for an eligible live listing.','diy-order'],
 ['Why does an imported product look different?','Compare the seller, title, image and selected option with the marketplace page before paying.','weidian-links'],
 ['Where do I see current item prices?','Check the selected option in Sugargoo for the current order price and domestic delivery charge.','payments-and-costs'],
 ['Can I use a 1688 link?','Paste the product link in Sugargoo and check the minimum quantity and price for your chosen variant.','taobao-vs-1688'],
 ['What is DIY Order?','It is Sugargoo’s manual form for supplying product and variant details when an eligible link does not import automatically.','diy-order'],
 ['What details should I enter in a DIY Order?','Include the full item URL, variant, quantity, current price and any domestic delivery information shown.','diy-order'],
 ['Where can I check QC photos?','Open the relevant warehouse order in your Sugargoo account after the item is signed in.','qc-photos'],
 ['Are seller images the same as warehouse photos?','Seller pictures show the listing. Your order’s QC photos show the received item.','qc-photos'],
 ['How can I check the size remotely?','Compare the label and any warehouse measurements with the seller chart and a garment that fits you.','qc-photos'],
 ['What if QC shows an issue?','Contact Sugargoo from the order with a photo and the expected variant before adding the item to your parcel.','returns-and-refunds'],
 ['What is parcel consolidation?','It combines selected warehouse items into one international shipment when the route and packing allow it.','rehearsal-shipping'],
 ['What does the shipping calculator need?','Enter the destination and estimated parcel weight. Add dimensions and the item type when requested.','shipping-calculator'],
 ['What is volumetric weight?','It is a billing weight based on parcel dimensions. Check whether your selected route uses it.','shipping-calculator'],
 ['When should I use rehearsal shipping?','Use it when you want the packed dimensions and weight before confirming an international shipping line.','rehearsal-shipping'],
 ['Why is there a second payment?','The item order and the international shipment are separate stages. Review the charges shown at each checkout.','payments-and-costs'],
 ['Where do I track the international parcel?','Open the parcel record in Sugargoo and use the international tracking number listed there.','parcel-tracking'],
 ['How do I request a return?','Open the relevant order, check available after-sales options and provide evidence of the issue before international shipment.','returns-and-refunds'],
 ['What if there is no new tracking scan?','Check the latest event and the selected route’s guidance. Contact Sugargoo with the tracking number if the delay exceeds that guidance.','parcel-tracking'],
 ['Where can I see available payment methods?','Review the options displayed in your active Sugargoo checkout for the order or parcel.','payments-and-costs']
];
const origin = 'https://www.cnfanssp.com';
const catalog = origin + '/AllProducts/';
const sample = catalog + '6667.html';
const production = 'https://sugargooqcpicks.beauty';
const register = 'https://www.sugargoo.com/register';
const logo = 'https://www.sugargoo.com/assets/logo-2-black-59f3c1ae.png';
const favicon = 'https://www.sugargoo.com/favicon.ico';
const labels = {
  en:['Home','FAQ','Guides','Latest questions','Latest guides','All questions','All guides','Read answer','Read guide','English content','Sources'],
  zh:['首页','常见问题','购买指南','最新常见问题','最新文章','全部问题','全部文章','查看答案','阅读文章','正文为英文','资料来源'],
  de:['Startseite','FAQ','Ratgeber','Neue Fragen','Neue Ratgeber','Alle Fragen','Alle Ratgeber','Antwort lesen','Artikel lesen','Inhalt auf Englisch','Quellen'],
  es:['Inicio','Preguntas','Guías','Últimas preguntas','Últimas guías','Todas las preguntas','Todas las guías','Ver respuesta','Leer guía','Contenido en inglés','Fuentes'],
  fr:['Accueil','FAQ','Guides','Dernières questions','Derniers guides','Toutes les questions','Tous les guides','Lire la réponse','Lire le guide','Contenu en anglais','Sources']
};
const local = (path,lang) => path + (lang === 'en' ? '' : '?lang='+lang);
const languages = {
  en: ['English','Spreadsheet','Categories','Sign up','Find your next item.','Browse products from CNFansSP. Open the original listing for details, then use Sugargoo to buy.','Try shoes, hoodies or jerseys','Search','Browse all','Shop by category','From the catalog','Open in Sugargoo','The catalog is temporarily unavailable.','Featured listing','Independent product catalog','Language','View source item','Language options'],
  zh: ['简体中文','商品清单','分类','注册','找到你想买的商品。','浏览 CNFansSP 商品，打开原详情查看信息，再用 Sugargoo 代购。','试试鞋、卫衣或球衣','搜索','浏览全部','按分类浏览','主站商品','在 Sugargoo 打开','暂时无法读取主站商品。','示例商品','独立商品目录','语言','查看主站商品','语言选项'],
  de: ['Deutsch','Produktliste','Kategorien','Registrieren','Finde dein nächstes Produkt.','Stöbere bei CNFansSP, prüfe das Originalangebot und kaufe über Sugargoo.','Schuhe, Hoodies oder Trikots','Suchen','Alle ansehen','Nach Kategorie stöbern','Aus dem Katalog','In Sugargoo öffnen','Der Katalog ist vorübergehend nicht verfügbar.','Ausgewähltes Produkt','Unabhängiger Produktkatalog','Sprache','Original ansehen','Sprachoptionen'],
  es: ['Español','Catálogo','Categorías','Registrarse','Encuentra tu próximo producto.','Explora CNFansSP, revisa la ficha original y compra mediante Sugargoo.','Zapatos, sudaderas o camisetas','Buscar','Ver todo','Explorar categorías','Del catálogo','Abrir en Sugargoo','El catálogo no está disponible temporalmente.','Producto destacado','Catálogo independiente','Idioma','Ver ficha original','Opciones de idioma'],
  fr: ['Français','Catalogue','Catégories','Inscription','Trouvez votre prochain article.','Parcourez CNFansSP, consultez la fiche d’origine et achetez via Sugargoo.','Chaussures, sweats ou maillots','Rechercher','Tout afficher','Parcourir par catégorie','Du catalogue','Ouvrir dans Sugargoo','Le catalogue est temporairement indisponible.','Article à découvrir','Catalogue indépendant','Langue','Voir la fiche originale','Options de langue']
};
const categoryLabels = {
  zh:['全部','鞋','卫衣','T 恤','夹克','裤子 / 短裤','帽饰','配饰','短套装','电子产品','其他','球衣'],
  de:['Alle','Schuhe','Sweatshirts','T-Shirts','Jacken','Hosen / Shorts','Kopfbedeckung','Accessoires','Kurze Sets','Elektronik','Sonstiges','Trikots'],
  es:['Todo','Calzado','Sudaderas','Camisetas','Chaquetas','Pantalones / shorts','Gorras','Accesorios','Conjuntos cortos','Electrónica','Otros','Camisetas deportivas'],
  fr:['Tout','Chaussures','Sweats','T-shirts','Vestes','Pantalons / shorts','Couvre-chefs','Accessoires','Ensembles courts','Électronique','Autres','Maillots']
};
const safe = (value = '') => value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
const decode = (value = '') => value.replace(/&(amp|quot|lt|gt|nbsp|#39);/g, (_, key) => ({amp:'&',quot:'"',lt:'<',gt:'>',nbsp:' ','#39':"'"})[key]).trim();
const sourceLink = path => new URL(path, origin).href;
async function readSource(url) {
  try {
    const response = await fetch(url,{signal:AbortSignal.timeout(5500)});
    if (response.ok) return await response.text();
  } catch {}
  return '';
}
function readCatalog(html) {
  const categories = [...html.matchAll(/<button class="filter-btn[^"]*" onclick="window\.location\.href='(\/[\w/-]+)'">\s*<span class="btn-text">([^<]+)/g)];
  const items = [];
  for (const [, card] of html.matchAll(/<div class="product-card glass-card"([^]*?)(?=<div class="product-card glass-card"|<\/body>)/g)) {
    const [, path, image] = card.match(/href="(\/AllProducts\/\d+\.html)" class="product-image">\s*<img[^>]*data-src="(\/uploads\/[\w/.-]+)"/) ?? [];
    const name = decode(card.match(/class="product-name">([^<]+)/)?.[1]);
    const price = decode(card.match(/class="product-price">([^<]+)/)?.[1]);
    if (path && image && name) items.push({path,image,name,price});
    if (items.length === 8) break;
  }
  return {categories,items};
}
function readSample(html) {
  const name = decode(html.match(/class="product-title">([^<]+)/)?.[1]);
  const image = html.match(/data-src="(\/uploads\/[\w/.-]+)"/)?.[1];
  const source = html.match(/href="(https:\/\/weidian\.com\/item\.html\?itemID=7632511460)"/)?.[1];
  return name && image && source ? {name,image,buy:'https://www.sugargoo.com/products?productLink='+encodeURIComponent(source)} : null;
}
const css = `
*{box-sizing:border-box} :root{font-family:Inter,Arial,sans-serif;color:#182b25;background:#f5f7f2;line-height:1.5} body{margin:0} a{color:inherit;text-decoration:none} button,input,select{font:inherit} a:focus-visible,button:focus-visible,input:focus-visible,select:focus-visible{outline:3px solid #846000;outline-offset:3px} .wrap{width:min(1200px,calc(100% - 44px));margin:auto} header{background:#fff;border-bottom:1px solid #e2e9e0} .nav{min-height:75px;display:flex;align-items:center;justify-content:space-between;gap:24px} .brand{font-size:23px;font-weight:850;letter-spacing:-1px;display:inline-flex;align-items:center;gap:9px}.mark{display:grid;place-items:center;width:35px;height:35px;border-radius:9px;background:#d9f46f;color:#263a24;font-weight:900}.links,.tools,.actions{display:flex;gap:12px;align-items:center}.links{gap:25px}.tools form{margin:0} select{border:1px solid #dce5dc;border-radius:9px;background:#fff;padding:8px;max-width:130px;color:inherit}.btn,button{display:inline-flex;align-items:center;justify-content:center;border:0;border-radius:9px;background:#d9f46f;color:#192c22;padding:10px 16px;font-weight:750;cursor:pointer}.btn.dark{background:#244332;color:#fff}.btn.outline{background:transparent;border:1px solid #668474;color:#eef8e8}.hero{background:#173629;color:#f5fff3;border-radius:24px;margin-top:32px;display:grid;grid-template-columns:1.45fr 1fr;overflow:hidden;min-height:360px}.intro{padding:46px 42px}.eyebrow{font-size:14px;font-weight:700;color:#d9f46f}.hero h1{font-size:clamp(37px,5vw,70px);line-height:1.02;letter-spacing:-.065em;margin:13px 0 16px;max-width:650px}.intro p{color:#d0ded4;margin:0 0 22px;max-width:445px}.search{display:flex;gap:8px;background:white;border-radius:10px;padding:6px;margin:0 0 15px;max-width:470px}.search input{border:0;width:100%;min-width:0;padding:8px;color:#182b25}.spot{margin:24px;background:#234634;border:1px solid #4c6958;border-radius:17px;display:grid;grid-template-columns:1fr;grid-template-rows:minmax(0,1fr) auto;overflow:hidden}.spot>a{display:block;min-height:190px;background:#e7ebe2}.spot img{width:100%;height:100%;max-height:270px;object-fit:contain;display:block}.spot figcaption{padding:15px 18px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px}.spot small{display:block;color:#d3e5d5}.spot strong{font-size:19px}.section{margin:31px 0 0}.section h2{font-size:28px;letter-spacing:-.035em;margin:0 0 12px}.chips{display:flex;flex-wrap:wrap;gap:8px}.chip{display:inline-flex;padding:8px 13px;background:white;border:1px solid #dce7db;border-radius:8px}.chip:hover,.item:hover{border-color:#60866a}.section-title{display:flex;align-items:center;justify-content:space-between;gap:12px}.grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}.item{background:#fff;border:1px solid #e0e8dd;border-radius:14px;overflow:hidden}.item img{display:block;width:100%;aspect-ratio:1.42;object-fit:contain;background:#eef2eb}.item-text{padding:13px;display:grid;gap:4px}.price{font-size:14px;color:#335e46;font-weight:750}footer{margin-top:45px;padding:23px 0;border-top:1px solid #dce6dc;color:#4e6558}.notice{padding:16px;background:white;border-radius:10px}.visually-hidden{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
@media(max-width:820px){.links{display:none}.hero{grid-template-columns:1fr 0.85fr}.intro{padding:30px 24px}.spot{margin:15px}.grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media(max-width:600px){.wrap{width:calc(100% - 26px)}.nav{gap:6px;min-height:63px}.brand{font-size:18px}.mark{width:27px;height:27px}.tools{gap:5px}.tools .btn{padding:8px;font-size:14px}select{max-width:92px;font-size:14px}.hero{margin-top:15px;grid-template-columns:1fr}.intro{padding:25px 17px 12px}.spot>a{min-height:0}.spot img{height:158px}.spot{margin:11px 16px 16px}.grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.item-text{padding:9px}.section h2{font-size:23px}}
`;
const layoutCss = `
.brand img{width:128px;height:auto;display:block}.links{gap:18px}.topnav a[aria-current="page"]{color:#1f6344;text-decoration:underline;text-underline-offset:5px}.language-picker{position:relative}.language-picker summary{list-style:none;cursor:pointer;border:1px solid #dce5dc;border-radius:9px;padding:8px 10px;white-space:nowrap}.language-picker summary::-webkit-details-marker{display:none}.language-picker[open] summary{background:#eef3e8}.language-menu{position:absolute;z-index:4;right:0;top:calc(100% + 8px);display:grid;gap:2px;min-width:152px;background:white;border:1px solid #dce5dc;border-radius:11px;padding:6px;box-shadow:0 13px 28px #17362925}.language-menu a{padding:6px 9px;border-radius:6px}.language-menu a:hover,.language-menu a[aria-current]{background:#e9f2df}.mobile-nav{display:none}.page-intro{margin:29px 0 17px}.page-intro h1{font-size:clamp(30px,5vw,48px);line-height:1.12;letter-spacing:-.045em;margin:8px 0}.page-intro p{margin:7px 0;color:#4e6558}.editorial-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.entry,.faq-item{display:block;border:1px solid #dce7db;background:#fff;border-radius:11px;padding:12px 14px}.entry:hover,.faq-item:focus-within{border-color:#60866a}.entry strong{font-size:16px}.entry p,.faq-item p{color:#4e6558;margin:5px 0 0}.content{max-width:720px}.faq-list,.guide-list{display:grid;gap:8px}.faq-item summary{font-weight:700;cursor:pointer}.faq-item a,.article-body a{color:#225e40;text-decoration:underline;text-underline-offset:3px}.page-picker{display:flex;flex-wrap:wrap;gap:5px;margin-top:15px}.page-picker a{min-width:42px;min-height:42px;justify-content:center}.page-picker a[aria-current]{background:#244332;color:white}.article-body{background:white;border-radius:14px;border:1px solid #dce7db;padding:15px 22px}.article-body h2{font-size:20px;line-height:1.25;margin:16px 0 5px}.article-body p{margin:0 0 12px}.article-body ul{margin:6px 0 10px;padding-left:20px}.back{display:inline-block;color:#225e40;font-weight:750}.category-page .chips{display:grid;grid-template-columns:repeat(3,minmax(0,1fr))}.category-page .chip{min-height:44px}
@media(max-width:940px){.links{display:none}.mobile-nav{display:flex;gap:17px;overflow:auto;white-space:nowrap;padding:0 0 9px;font-size:14px}.mobile-nav a{padding:3px 0}}
@media(max-width:600px){.brand img{width:96px}.language-picker summary{font-size:14px;padding:7px 5px}.editorial-grid{grid-template-columns:1fr}.editorial-grid .entry{padding:8px 11px}.editorial-grid .entry p{font-size:14px}.page-intro{margin:15px 0 12px}.section{margin-top:20px}.article-body{padding:9px 12px}.article-body p{margin-bottom:8px}.article-body h2{font-size:18px;margin-top:13px}.category-page .chips{grid-template-columns:repeat(2,minmax(0,1fr))}.spot img{height:125px}.item img{aspect-ratio:1.55}.item-text strong{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}footer{margin-top:24px;padding:12px 0}}
`;

function addProductionMetadata(html, url, path, language, env) {
  const editorialPage = path.startsWith('/faq/') || path.startsWith('/guides/');
  const canonical = new URL(path, production);
  const page = Number(url.searchParams.get('page'));
  if (Number.isInteger(page) && page > 1 && ['/faq/','/guides/'].includes(path)) canonical.searchParams.set('page',page);
  if (!editorialPage && language !== 'en') canonical.searchParams.set('lang',language);
  const verification = [['google-site-verification',env.GSC_VERIFICATION],['msvalidate.01',env.BING_VERIFICATION]]
    .filter(([,value])=>value).map(([name,value])=>`<meta name="${name}" content="${safe(value)}">`).join('');
  const measurement = env.GA_MEASUREMENT_ID;
  const analytics = /^G-[A-Z0-9]+$/.test(measurement ?? '') && url.origin === production
    ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${measurement}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${measurement}');</script>` : '';
  const robots = url.origin === production ? '' : '<meta name="robots" content="noindex">';
  return html.replace('</head>', `<link rel="canonical" href="${safe(canonical.href)}">${robots}${verification}${analytics}</head>`);
}
function pageShell(language, path, title, main, description = '') {
  const [,sheet,categories,signUp,,,,,,,,,,,footer,lang] = languages[language];
  const [home,faq,guidesLabel] = labels[language];
  const nav = [['/',home],['/spreadsheet/',sheet],['/categories/',categories],['/faq/',faq],['/guides/',guidesLabel]]
    .map(([href,label])=>`<a href="${local(href,language)}" ${path === href || href !== '/' && path.startsWith(href) ? 'aria-current="page"' : ''}>${label}</a>`).join('');
  const options = Object.entries(languages).map(([key, values])=>`<a lang="${key}" hreflang="${key}" href="${local(path,key)}" ${key === language ? 'aria-current="true"' : ''}>${values[0]}</a>`).join('');
  return `<!doctype html><html lang="${language}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="${safe(description)}"><link rel="icon" type="image/png" href="${favicon}"><title>${safe(title)} | Sugargoo Spreadsheet</title><style>${css}${layoutCss}</style></head><body>
<header><div class="wrap nav"><a class="brand" href="${local('/',language)}" aria-label="Sugargoo · ${home}"><img src="${logo}" alt="Sugargoo" width="128" height="39"></a><nav class="links topnav" aria-label="${sheet}">${nav}</nav><div class="tools"><details class="language-picker"><summary aria-label="${lang}">${languages[language][0]} · ${language.toUpperCase()}</summary><div class="language-menu">${options}</div></details><a class="btn dark" href="${register}">${signUp}</a></div></div><nav class="wrap mobile-nav topnav" aria-label="${sheet}">${nav}</nav></header>
${main}<footer><div class="wrap">${footer} · <a href="${origin}">CNFansSP</a></div></footer></body></html>`;
}

function render(language, data, featured, path) {
  const [,sheet,categories,,,,placeholder,search,all,categoryTitle,listing,buy,error,featuredLabel,,,sourceItem] = languages[language];
  const title = languages[language][4];
  const summary = languages[language][5];
  const chips = data.categories.map(([,path,label], index)=>`<a class="chip" href="${sourceLink(path)}">${safe(categoryLabels[language]?.[index] ?? decode(label))}</a>`).join('');
  const items = data.items.map(({path,image,name,price})=>`<a class="item" href="${sourceLink(path)}"><img src="${sourceLink(image)}" alt="" loading="lazy"><span class="item-text"><strong>${safe(name)}</strong>${price ? `<span class="price">¥ ${safe(price)}</span>` : ''}</span></a>`).join('');
  const spot = featured ? `<figure class="spot"><a href="${sample}" aria-label="${sourceItem}"><img src="${sourceLink(featured.image)}" alt="${safe(featured.name)}"></a><figcaption><div><small>${featuredLabel} · ID 7632511460</small><strong>${safe(featured.name)}</strong></div><a class="btn" href="${featured.buy}">${buy}</a></figcaption></figure>` : '';
  const productGrid = items ? `<div class="grid">${items}</div>` : `<p class="notice">${error}</p>`;
  const categoryGrid = chips || `<a class="chip" href="${catalog}">${all}</a>`;
  const searchForm = `<form class="search" action="${origin}/search.html" method="get"><input type="hidden" name="channelid" value="2"><label class="visually-hidden" for="keywords">${search}</label><input id="keywords" name="keywords" type="search" required placeholder="${placeholder}"><button>${search}</button></form>`;
  if (path === '/spreadsheet/' || path === '/categories/') {
    const isCategory = path === '/categories/';
    const heading = isCategory ? categories : sheet;
    return pageShell(language,path,heading,`<main class="wrap category-page"><div class="page-intro"><h1>${heading}</h1></div>${isCategory ? `<div class="chips">${categoryGrid}</div>` : searchForm + productGrid}<p><a class="btn dark" href="${catalog}">${all}</a></p></main>`,summary);
  }
  return pageShell(language,path,sheet,`<main class="wrap"><section class="hero"><div class="intro"><div class="eyebrow">Sugargoo · ${sheet}</div><h1>${title}</h1><p>${summary}</p>${searchForm}<a class="btn outline" href="${catalog}">${all}</a></div>${spot}</section>
<section class="section" id="categories"><h2>${categoryTitle}</h2><div class="chips">${categoryGrid}</div></section>
<section class="section" id="products"><div class="section-title"><h2>${listing}</h2><a class="chip" href="${catalog}">${all}</a></div>${productGrid}</section>
${latest(language)}</main>`,summary);
}

function guideCard(guide,language,summary = true) {
  return `<a class="entry" lang="en" href="${local('/guides/'+guide.slug+'/',language)}"><strong>${safe(guide.title)}</strong>${summary ? `<p>${safe(guide.summary)}</p>` : ''}</a>`;
}
function latest(language) {
  const [,,,faqTitle,guideTitle,allQuestions,allGuides] = labels[language];
  const questions = faqs.slice(0,3).map(([question],index)=>`<a lang="en" class="entry" href="${local('/faq/',language)}#question-${index+1}"><strong>${safe(question)}</strong></a>`).join('');
  return `<section class="section"><div class="section-title"><h2>${faqTitle}</h2><a class="chip" href="${local('/faq/',language)}">${allQuestions}</a></div><div class="editorial-grid">${questions}</div></section>
<section class="section"><div class="section-title"><h2>${guideTitle}</h2><a class="chip" href="${local('/guides/',language)}">${allGuides}</a></div><div class="editorial-grid">${guides.slice(0,3).map(guide=>guideCard(guide,language,false)).join('')}</div></section>`;
}
function pagination(path, language, page, total) {
  const pageLinks = Array.from({length:total},(_,index)=>{
    const number = index + 1;
    const params = new URLSearchParams();
    if (language !== 'en') params.set('lang',language);
    if (number !== 1) params.set('page',number);
    const url = path + (params.size ? '?'+params : '');
    return `<a class="chip" href="${url}" ${page === number ? 'aria-current="page"' : ''}>${number}</a>`;
  }).join('');
  return `<nav class="page-picker">${pageLinks}</nav>`;
}
function editorial(url, language, path) {
  const [,faq,guideLabel,,,,,,readGuide,english,sourcesLabel] = labels[language];
  const languageNote = language === 'en' ? '' : `<p>${english}</p>`;
  const guide = path.startsWith('/guides/') ? guides.find(entry=>path === '/guides/'+entry.slug+'/') : null;
  if (guide) {
    const sections = guide.sections.map(([heading,body])=>`<section><h2>${safe(heading)}</h2><p>${safe(body)}</p></section>`).join('');
    const sources = guide.sources.map((source,index)=>`<li><a href="${source}">${new URL(source).hostname} · ${index+1}</a></li>`).join('');
    return pageShell(language,path,guide.title,`<main class="wrap"><div class="content"><div class="page-intro"><a class="back" href="${local('/guides/',language)}">${guideLabel}</a><h1 lang="en">${safe(guide.title)}</h1>${languageNote}<p lang="en">${safe(guide.summary)}</p></div><article class="article-body" lang="en">${sections}<section><h2>${sourcesLabel}</h2><ul>${sources}</ul></section></article></div></main>`,guide.summary);
  }
  if (path !== '/faq/' && path !== '/guides/') return null;
  const isFaq = path === '/faq/';
  const heading = isFaq ? faq : guideLabel;
  const count = isFaq ? 6 : 5;
  const entries = isFaq ? faqs : guides;
  const page = Number(url.searchParams.get('page') ?? '1');
  const total = Math.ceil(entries.length/count);
  if (!Number.isInteger(page) || page < 1 || page > total) return null;
  const start = (page-1)*count;
  const cards = isFaq ? faqs.slice(start,start+count).map(([question,answer,slug],index)=>`
    <details id="question-${start+index+1}" class="faq-item"><summary lang="en">${safe(question)}</summary><p lang="en">${safe(answer)}</p><a href="${local('/guides/'+slug+'/',language)}">${readGuide}</a></details>`).join('') : guides.slice(start,start+count).map(guide=>guideCard(guide,language)).join('');
  const reveal = isFaq ? `<script>function revealQuestion(){const id=location.hash.slice(1);if(!/^question-\\d+$/.test(id))return;const item=document.getElementById(id);if(item){item.open=true;item.scrollIntoView({block:'nearest'});}}addEventListener('hashchange',revealQuestion);revealQuestion();</script>` : '';
  return pageShell(language,path,heading,`<main class="wrap"><div class="content"><div class="page-intro"><h1>${heading}</h1>${languageNote}</div><div class="${isFaq ? 'faq-list' : 'guide-list'}">${cards}</div>${pagination(path,language,page,total)}</div></main>${reveal}`);
}

export default {
  async fetch(request, env = {}) {
    const url = new URL(request.url);
    if (url.hostname === 'www.sugargooqcpicks.beauty') return Response.redirect(production+url.pathname+url.search,301);
    if (url.pathname === '/robots.txt') {
      const rules = url.origin === production ? `User-agent: *\nAllow: /\nSitemap: ${production}/sitemap.xml\n` : 'User-agent: *\nDisallow: /\n';
      return new Response(rules,{headers:{'Content-Type':'text/plain; charset=utf-8'}});
    }
    if (url.pathname === '/sitemap.xml') {
      const localized = ['/','/spreadsheet/','/categories/'].flatMap(path => Object.keys(languages).map(lang=>local(path,lang)));
      const paths = [...localized,'/faq/','/faq/?page=2','/faq/?page=3','/faq/?page=4','/guides/','/guides/?page=2',...guides.map(guide=>`/guides/${guide.slug}/`)];
      return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths.map(path=>`<url><loc>${safe(production+path)}</loc></url>`).join('')}</urlset>`,{headers:{'Content-Type':'application/xml; charset=utf-8','Cache-Control':'public, max-age=300'}});
    }
    const path = url.pathname.endsWith('/') ? url.pathname : url.pathname+'/';
    const language = Object.hasOwn(languages,url.searchParams.get('lang')) ? url.searchParams.get('lang') : 'en';
    let page = editorial(url,language,path);
    if (['/','/spreadsheet/','/categories/'].includes(path)) {
      const [catalogHtml,sampleHtml] = await Promise.all([readSource(catalog),path === '/' ? readSource(sample) : '']);
      page = render(language,readCatalog(catalogHtml),readSample(sampleHtml),path);
    }
    if (!page) return new Response('Not found', {status:404});
    return new Response(addProductionMetadata(page,url,path,language,env), {
      headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}
    });
  }
};
