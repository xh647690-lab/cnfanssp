const blog = 'https://blog.sugargoo.com/';
const order = [blog + 'how-does-ordering-from-sugargoo-work-learn-how-to-buy-from-china-step-by-step/', 'Sugargoo ordering guide'];
const signup = [blog + 'how-to-create-a-sugargoo-account/', 'Sugargoo account guide'];
const diy = [blog + 'how-to-use-diy-order-on-sugargoo/', 'Sugargoo DIY Order guide'];
const qc = [blog + 'sugargoo-superbuy-mulebuy-kakobuy-check-qc-photos/', 'Sugargoo QC photo guide'];
const calculator = [blog + 'sugargoo-oopbuy-acbuy-cnfans-shipping-calculator/', 'Sugargoo shipping calculator guide'];
const tracking = [blog + 'how-to-track-your-package-shipping-status-transit-nodes-and-delivery-time-estimates/', 'Sugargoo tracking guide'];
const catalogSource = ['https://www.cnfanssp.com/AllProducts/6667.html', 'CNFansSP Jersey-60 listing'];
const competitor = ['https://www.sugargoo.work/how-to-use/', 'Sugargoo spreadsheet walkthrough'];
const format = ['https://spreadsheet-kakobuy.com/agents/sugargoo-spreadsheet', 'Sugargoo product-link format'];

const guides = [
  ['sugargoo-spreadsheet', 'How to use a Sugargoo spreadsheet', 'Find the seller URL, confirm the listing, and move it into Sugargoo.', [
    ['Start with the CNFansSP catalog', 'Search for a product type such as jersey or hoodie. Open the matching card on CNFansSP and compare the photo and title. Catalog entries can remain visible after a seller changes the listing, so check the original seller page before choosing a variant.'],
    ['Keep both links', 'Save the CNFansSP detail URL so you can find the catalog entry again. Open the seller link, copy its full URL and paste it into Sugargoo. Check that the seller, pictures and options in the imported result match what you intended to open.'],
    ['Confirm the order in two stages', 'Review the item, variant and any domestic delivery charge before paying for the order. After warehouse arrival, inspect the QC photos and review a separate international shipping quote before submitting the parcel.'],
  ], [catalogSource, order, competitor]],
  ['sugargoo-weidian-link', 'How to buy from Weidian with Sugargoo', 'Use Jersey-60 to see where the seller ID belongs in the buying link.', [
    ['Read the ID from the source', 'Jersey-60 appears at CNFansSP detail page 6667. Its Weidian URL shows itemID=7632511460. When importing a Weidian listing, keep the full seller URL and the marketplace domain together.'],
    ['Open the seller link in the agent', 'Paste the Weidian URL into Sugargoo. A direct Sugargoo product URL puts the encoded seller URL after productLink=. If the direct link fails, paste the unencoded original seller URL into Sugargoo’s search field.'],
    ['Verify the selection before payment', 'Compare the seller, listing photos and selected variant. Confirm any custom options with the seller or with support before ordering. Use the availability and purchase notices shown in the agent interface.'],
  ], [catalogSource, format, order]],
  ['sugargoo-sign-up', 'How to sign up for Sugargoo', 'Create an account on the official site and verify it by email.', [
    ['Open the registration form', 'Visit sugargoo.com, open Sign In and select Register. The official guide shows fields for nickname, email, password and a verification code. Review the terms shown by the site before submitting.'],
    ['Verify your email address', 'Use the activation message sent to the address you entered. Check Spam or Junk if it is missing and confirm that the address in the form was spelled correctly before requesting another message.'],
    ['Check that the dashboard opens', 'Sign in with your activated account and open the order dashboard. Keep the seller URL and variant details together so you can verify the imported product before placing your first order.'],
  ], [signup, order]],
  ['sugargoo-qc-photos', 'How to check Sugargoo QC photos', 'Use warehouse photos to check the item before international shipping.', [
    ['Find the photos on the order', 'Open the relevant warehouse order after the item arrives. Check the variant and quantity attached to the order first, especially when several items from the same seller arrived together.'],
    ['Compare the visible details', 'For clothing, compare the front and back, labels, stitching and visible color with your saved seller listing. If size matters, ask for measurements at specific points, such as chest width laid flat.'],
    ['Resolve discrepancies at the warehouse', 'If the photos show a different color, visible damage or the wrong label, contact order support with the affected photo and the variant you expected. Review the seller’s return or exchange conditions before submitting the parcel.'],
  ], [qc, order]],
  ['sugargoo-shipping-calculator', 'How to use the Sugargoo shipping calculator', 'Compare quotes using the same destination, weight, dimensions and item type.', [
    ['Enter a comparable shipment', 'Set the destination and use the same item type, weight and dimensions across the routes you compare. Treat any values entered before packing as estimates.'],
    ['Check how the route bills weight', 'Actual weight is what the packed box weighs. Volumetric weight reflects its size and depends on the route’s calculation. An item that weighs little can still cost more to ship in a large box.'],
    ['Compare the complete quote', 'Look at restrictions, tracking and delivery estimates alongside the price. Recheck the quote after packing and review any service charges or adjustments shown by Sugargoo before paying.'],
  ], [calculator, order]],
  ['sugargoo-rehearsal-shipping', 'What is Sugargoo rehearsal shipping?', 'Use a packed parcel’s measurements to compare eligible routes.', [
    ['When a rehearsal helps', 'Rehearsal is most useful when you have several warehouse items or bulky packaging. Packing can change which routes are available and whether the charge uses actual or volumetric weight.'],
    ['Choose what goes into the parcel', 'Select the warehouse items and review the available packing options. Consider whether the seller’s box is needed for protection before requesting removal. Check the current fee and terms before submitting.'],
    ['Use the measured result', 'Once measurements are available, compare eligible routes using the measured weight and dimensions. Review the final service, address and price on the parcel submission screen.'],
  ], [order, calculator]],
  ['sugargoo-diy-order', 'How to submit a Sugargoo DIY order', 'Prepare a manual order when normal product import cannot read the listing.', [
    ['Try the original listing first', 'Open the source on the seller platform and verify the listing is still active. Paste the original item link into Sugargoo rather than pasting a link from another agent’s product page.'],
    ['Supply the missing fields', 'Use the DIY Order entry when offered and include the seller URL, product name, selection, quantity and the seller’s listed price. Preserve exact seller option text where it helps distinguish similar variants.'],
    ['Wait for confirmation', 'Review the agent’s price and any domestic delivery charge. If availability or eligibility is unclear, ask support to confirm the item before paying.'],
  ], [diy, order]],
  ['sugargoo-parcel-tracking', 'How to track a Sugargoo parcel', 'Separate warehouse status, international transport, and final-mile delivery.', [
    ['Find the parcel tracking number', 'Open the submitted parcel in your Sugargoo account and find the logistics information. The seller’s domestic shipment to the warehouse and your international parcel have different tracking numbers and timelines.'],
    ['Read the most recent scan', 'A label can be issued before carrier scans appear. Check the latest date and location, then distinguish carrier pickup, export transit, customs and local delivery. Use the carrier shown in the parcel details.'],
    ['Send support the parcel reference', 'If the route’s expected update window has passed, share the parcel number, tracking number and last visible scan with support so they can check the shipment.'],
  ], [tracking, order]],
  ['sugargoo-warehouse-consolidation', 'How Sugargoo warehouse consolidation works', 'Decide which warehouse items to ship together and compare the resulting parcels.', [
    ['Wait for the items you want to ship', 'Check the actual warehouse status for each order and review inspection photos. Keep track of the storage deadline shown in your account when orders arrive on different dates.'],
    ['Group by destination and route rules', 'Select items headed to the same address and check the eligible routes. Size, weight, and item restrictions can affect whether a mixed parcel is accepted.'],
    ['Compare one parcel with split parcels', 'Use comparable quotes and include any packing charges. A larger box can change the route or its volumetric weight, so review the measured dimensions before choosing.'],
  ], [order, calculator]],
  ['sugargoo-first-order-costs', 'Sugargoo first-order costs explained', 'Budget separately for the product, domestic delivery and international shipping.', [
    ['Start with the seller’s item and variant', 'Check the listed price for the exact size, color and quantity. Include any domestic delivery fee shown at checkout before comparing items from different sellers.'],
    ['Budget for the warehouse-to-you shipment', 'Estimate international delivery using your destination and expected package measurements. Add any optional services you select and verify each line before submitting the parcel.'],
    ['Keep an estimate and a final total', 'Record the order payment and parcel payment separately. A seller price in the spreadsheet is a starting point. The confirmation screens show the charges you are being asked to pay for each stage.'],
  ], [order, calculator, competitor]],
];

const faqs = [
  ['what-is-sugargoo','What is Sugargoo?','Sugargoo is a shopping agent that can order from supported marketplaces, receive items at its warehouse and arrange international shipping.',order],
  ['what-is-spreadsheet','What is a Sugargoo spreadsheet?','It is a directory of seller listings. This preview reads CNFansSP to show listings and sends you to the original catalog detail before ordering.',catalogSource],
  ['register','Where do I register for Sugargoo?','Open the official site, choose Sign In, then Register. Complete the email verification shown in your account.',signup],
  ['search','Where does the search box go?','It opens the CNFansSP results for the keyword you enter. Try Jersey to find the sample listing.',catalogSource],
  ['categories','Where do product categories open?','Each category links to the matching CNFansSP category page, where you can continue browsing the full catalog.',catalogSource],
  ['details','Where do product cards open?','The cards open CNFansSP product details. The sample is Jersey-60, a listing with original seller and agent links.',catalogSource],
  ['item-id','What does item ID 7632511460 mean?','It is the original Weidian item ID for Jersey-60. CNFansSP uses 6667 as the identifier in its own catalog URL.',catalogSource],
  ['seller-url','What should I paste into Sugargoo?','Paste the complete original seller URL, including the seller platform and its item identifier, then compare the result with the seller listing.',order],
  ['marketplaces','Can I use Taobao, 1688 or Weidian links?','Sugargoo supports ordering from multiple Chinese marketplaces. Start with the original URL and check purchase availability for the specific item.',order],
  ['variants','How do I check that I selected the right variant?','Compare the seller’s option text, picture, size and quantity with the order confirmation before paying.',order],
  ['diy','What is a DIY Order?','It is a manual ordering option for a listing the normal import cannot read. Supply the seller URL, product name and selection details when eligible.',diy],
  ['link-fails','Why does a product link fail to load?','The seller may have changed the listing or the agent may not recognize the URL. Open the original listing and check whether the agent offers a manual order.',diy],
  ['warehouse','Where does my order go after purchase?','The seller first ships the item to Sugargoo’s warehouse. Check the order status in your account for arrival and inspection.',order],
  ['qc','Where are the Sugargoo QC photos?','Open the relevant warehouse order after it is received and inspected. Compare the available photos with the selected variant.',qc],
  ['extra-photos','What if a QC photo does not show the detail I need?','Request the exact angle or measurement through the available photo or support option. Check current charges before confirming.',qc],
  ['qc-issue','What should I do if QC shows an issue?','Contact support from the order, include the relevant photo and expected variant, and review eligible return or exchange options before dispatch.',qc],
  ['domestic-shipping','Is local delivery included in the item price?','Check the order confirmation for any shipping charge from the seller to the warehouse. International delivery appears at the parcel stage.',order],
  ['volumetric-weight','What is volumetric weight?','It is a weight equivalent calculated from the packed parcel’s dimensions. Check the selected shipping route for its billing rules.',calculator],
  ['calculator','How can I estimate international shipping?','Use the shipping calculator with your destination, estimated package dimensions, weight and item category. Confirm the parcel-stage quote.',calculator],
  ['rehearsal','When is rehearsal shipping useful?','It can help when bulky packaging or several items make packed dimensions hard to estimate. Use the measured parcel to run a fresh comparison.',order],
  ['consolidate','Can several warehouse orders go in one parcel?','Select the eligible warehouse items when creating a parcel and check the resulting route restrictions and packed dimensions.',order],
  ['storage','Where do I find my warehouse storage deadline?','Check the warehouse order’s storage information directly in your account, especially if you are waiting for other items to arrive.',order],
  ['tracking','How do I track my international parcel?','Open the submitted parcel and use the carrier and tracking number shown there. If you contact support, include the latest visible scan.',tracking],
  ['tracking-delay','Why is the tracking page still blank?','A number may be assigned before the carrier performs its first scan. Check the route’s update guidance and the parcel’s latest status.',tracking],
];

const origin = 'https://www.cnfanssp.com';
const sample = { title: 'Jersey-60', href: origin + '/AllProducts/6667.html', image: origin + '/uploads/allimg/20260430/1-26043021142K50.jpg' };
const buy = 'https://www.sugargoo.com/#/home/productDetail?productLink=' + encodeURIComponent('https://weidian.com/item.html?itemID=7632511460');
const categories = [
  ['shoes','Shoes','鞋类','Zapatos','Chaussures','Schuhe'],
  ['hoodies-sweaters','Hoodies & sweaters','卫衣与毛衣','Sudaderas','Sweats et pulls','Hoodies & Pullover'],
  ['t-shirts','T-shirts','T 恤','Camisetas','T-shirts','T-Shirts'],
  ['jackets','Jackets','夹克','Chaquetas','Vestes','Jacken'],
  ['pants-shorts','Pants & shorts','裤装','Pantalones','Pantalons','Hosen & Shorts'],
  ['headwear','Headwear','帽子','Gorras','Casquettes','Kopfbedeckungen'],
  ['accessories','Accessories','配饰','Accesorios','Accessoires','Accessoires'],
  ['Jersey','Jerseys','球衣','Camisetas deportivas','Maillots','Trikots'],
  ['electronics','Electronics','电子产品','Electrónica','Électronique','Elektronik'],
  ['other-stuff','Other finds','其他商品','Otros productos','Autres articles','Weitere Produkte'],
];
const copy = {
  en: ['English','Catalog','Categories','Register','Find it in the spreadsheet.','Browse the CNFansSP catalog and open seller listings through Sugargoo.','Search shoes, jerseys, or other products','Search','Featured listing','Buy with Sugargoo','Browse by category','Latest products','View all products','Product names and details follow the source catalog.','The live catalog is temporarily unavailable.','Independent directory'],
  zh: ['简体中文','商品目录','分类','注册','在商品清单里找到心仪好物','浏览 CNFansSP 商品目录，通过 Sugargoo 打开卖家商品。','搜索鞋、球衣或其他商品','搜索','精选商品','通过 Sugargoo 购买','按分类浏览','最新商品','查看全部商品','商品名称与详情沿用主站原文。','实时目录暂时无法加载。','独立商品目录'],
  es: ['Español','Catálogo','Categorías','Registrarse','Encuéntralo en el catálogo.','Explora el catálogo de CNFansSP y abre los anuncios con Sugargoo.','Busca zapatos, camisetas u otros productos','Buscar','Producto destacado','Comprar con Sugargoo','Explorar por categoría','Últimos productos','Ver todos los productos','Los nombres y los detalles se muestran en el idioma de origen.','El catálogo no está disponible temporalmente.','Directorio independiente'],
  fr: ['Français','Catalogue','Catégories','Inscription','Trouvez votre article dans le catalogue.','Parcourez le catalogue CNFansSP et ouvrez les annonces avec Sugargoo.','Rechercher des chaussures, maillots ou autres articles','Rechercher','Article en vedette','Acheter avec Sugargoo','Parcourir par catégorie','Derniers articles','Voir tous les articles','Les noms et détails reprennent le catalogue source.','Le catalogue est temporairement indisponible.','Annuaire indépendant'],
  de: ['Deutsch','Katalog','Kategorien','Registrieren','Finde deinen Artikel im Katalog.','Durchsuche den CNFansSP-Katalog und öffne Angebote mit Sugargoo.','Schuhe, Trikots oder weitere Artikel suchen','Suchen','Ausgewählter Artikel','Mit Sugargoo kaufen','Nach Kategorie stöbern','Neueste Produkte','Alle Produkte ansehen','Produktnamen und Details stammen aus dem Originalkatalog.','Der Live-Katalog ist vorübergehend nicht verfügbar.','Unabhängiger Katalog'],
};
const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[char]);
function sourceUrl(value) {
  if (!value) return '';
  try {
    const url = new URL(value, origin);
    return url.protocol === 'https:' && ['cnfanssp.com','www.cnfanssp.com'].includes(url.hostname) ? url.href : '';
  } catch { return ''; }
}

async function getLatest() {
  try {
    const response = await fetch(origin + '/', { signal: AbortSignal.timeout(5000) });
    if (!response.ok) return [];
    const entries = new Map();
    let active;
    const rewriter = new HTMLRewriter().on('a[href]', {
      element(element) {
        const href = sourceUrl(element.getAttribute('href'));
        if (!/\/AllProducts\/\d+\.html$/i.test(href)) return;
        const entry = entries.get(href) ?? { href, title: '', image: '' };
        entries.set(href, entry);
        active = entry;
        let label = '';
        element.onEndTag(() => {
          if (!entry.title && label.trim() && !/^(check the details|view details)$/i.test(label.trim())) entry.title = label.trim();
          active = undefined;
        });
        entry.append = text => { label += text; };
      },
      text(chunk) { active?.append(chunk.text); }
    }).on('a img', {
      element(element) {
        if (!active) return;
        const image = sourceUrl(element.getAttribute('data-src')) || sourceUrl(element.getAttribute('src'));
        if (image && !active.image) active.image = image;
        if (!active.title) active.title = element.getAttribute('alt')?.trim() || '';
      }
    });
    await rewriter.transform(response).arrayBuffer();
    const cards = [...entries.values()].filter(card => card.title && card.href !== sample.href).slice(0, 8);
    await Promise.all(cards.filter(card => !card.image).map(async card => {
      try {
        const detail = await fetch(card.href, { signal: AbortSignal.timeout(3000) });
        if (!detail.ok) return;
        const rewriter = new HTMLRewriter().on('img', {
          element(element) {
            const image = sourceUrl(element.getAttribute('data-src')) || sourceUrl(element.getAttribute('src'));
            if (!card.image && image.includes('/uploads/') && !/logo|icon/i.test(image)) card.image = image;
          }
        });
        await rewriter.transform(detail).arrayBuffer();
      } catch {}
    }));
    return cards;
  } catch { return []; }
}

const css = `
:root{font-family:Inter,system-ui,sans-serif;color:#201b2b;background:#faf9fc;line-height:1.5;--purple:#5825b4;--border:#e9e3f1}
*{box-sizing:border-box}body{margin:0}a{color:inherit;text-decoration:none}a:hover{text-decoration:underline}button,select,input{font:inherit}
header{background:white;border-bottom:1px solid var(--border)}.inner{width:min(1120px,calc(100% - 40px));margin:auto}.bar,.actions,nav{display:flex;align-items:center;gap:24px}.bar{min-height:72px;justify-content:space-between}.brand{font-weight:850;letter-spacing:-.04em;font-size:1.3rem;white-space:nowrap}.brand strong{color:var(--purple)}nav,.actions{font-size:.9rem;font-weight:650}.actions{gap:12px}select,.pill{border:1px solid var(--border);border-radius:10px;padding:9px 12px;background:#fff;color:inherit}.pill{background:var(--purple);color:white;border-color:var(--purple);white-space:nowrap}
.hero{display:grid;grid-template-columns:1.55fr 1fr;gap:38px;align-items:center;margin:32px 0 39px;background:#251344;color:white;padding:clamp(24px,5vw,60px);border-radius:24px}.tag{color:#d7baff;font-size:.86rem;font-weight:750;margin:0 0 12px}.hero h1{font-size:clamp(2rem,5vw,3.8rem);line-height:1.04;letter-spacing:-.055em;margin:0 0 14px}.hero p:not(.tag){color:#ebdffb;margin:0 0 24px}.search{display:flex;gap:6px;background:white;padding:6px;border-radius:12px}.search input{width:100%;min-width:0;border:0;padding:8px;color:#211634;background:white}.search button{border:0;cursor:pointer}.feature{background:#fff;color:#241738;border-radius:16px;overflow:hidden}.feature img{display:block;width:100%;height:205px;object-fit:contain;background:#f3edf9}.feature-info{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:14px}.feature-info small{display:block;color:#6a597c}.feature-info .pill{font-size:.82rem}
section{margin:0 0 38px}.heading{display:flex;justify-content:space-between;gap:12px;align-items:baseline;margin-bottom:14px}.heading h2{font-size:1.45rem;letter-spacing:-.03em;margin:0}.heading a{color:var(--purple);font-weight:700;font-size:.9rem}.categories{display:grid;grid-template-columns:repeat(5,1fr);gap:10px}.category,.card{border:1px solid var(--border);border-radius:12px;background:white}.category{padding:14px;font-weight:650;font-size:.92rem}.category:hover,.card:hover{border-color:#b692ea}.products{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}.card{overflow:hidden;display:block}.card img{display:block;width:100%;aspect-ratio:1.35;object-fit:contain;background:#f3edf9}.card span{display:block;padding:12px;font-weight:650}.note,footer{color:#685c76;font-size:.9rem}footer{background:white;border-top:1px solid var(--border);padding:18px 0}
@media(max-width:750px){.hero{grid-template-columns:1fr;gap:20px;margin-top:18px}.bar{flex-wrap:wrap;gap:8px;padding:12px 0}nav{order:3;width:100%;gap:18px}.inner{width:calc(100% - 28px)}.categories,.products{grid-template-columns:repeat(2,1fr)}.feature img{height:145px}.feature-info{flex-wrap:wrap}.products .card:nth-child(n+5){display:none}}
`;

const navCopy = {
  en: ['Home','FAQ','Guides','Latest answers','Latest guides','View all','Sources','Editorial content is available in English.','Search by product name or category'],
  zh: ['首页','常见问题','购买指南','最新问答','最新指南','查看全部','参考来源','FAQ 和购买指南正文为英文。','按商品名称或类别搜索'],
  es: ['Inicio','Preguntas frecuentes','Guías','Últimas respuestas','Últimas guías','Ver todo','Fuentes','El contenido editorial está disponible en inglés.','Busca por nombre o categoría'],
  fr: ['Accueil','FAQ','Guides','Dernières réponses','Derniers guides','Tout voir','Sources','Le contenu éditorial est disponible en anglais.','Rechercher par nom ou catégorie'],
  de: ['Start','FAQ','Ratgeber','Neueste Antworten','Neueste Ratgeber','Alle ansehen','Quellen','Die redaktionellen Inhalte sind auf Englisch verfügbar.','Nach Name oder Kategorie suchen'],
};
const catalog = origin + '/AllProducts/';
const registerUrl = 'https://www.sugargoo.com/register';
const officialLogo = 'https://www.sugargoo.com/assets/logo-2-black-59f3c1ae.png';
const officialIcon = 'https://www.sugargoo.com/favicon.ico';
const previewCss = `
.bar{gap:16px}.brand{display:grid;gap:1px;line-height:1.05}.brand img{width:116px;height:30px;object-fit:contain;object-position:left center}.brand span{font-size:.65rem;letter-spacing:.085em;text-transform:uppercase;color:#655775}.bar nav{gap:16px;flex-wrap:wrap}.bar nav a{padding:8px 0}.bar nav [aria-current="page"]{color:var(--purple);text-decoration:underline;text-underline-offset:5px}
.page{padding-top:28px;padding-bottom:18px;min-height:65vh}.page h1{font-size:clamp(1.9rem,5vw,3.1rem);line-height:1.12;letter-spacing:-.04em;margin:4px 0 12px}.page section,.article section{margin-bottom:20px}.page .search{border:1px solid var(--border);max-width:560px;margin:0 0 20px}.overview{display:grid;grid-template-columns:1fr 1fr;gap:20px}.resource-list{display:grid;gap:6px}.resource-list a,.guide-preview{display:block;background:white;border:1px solid var(--border);border-radius:9px;padding:9px 12px;font-weight:650}.guide-preview p{font-size:.87rem;color:#685c76;margin:3px 0 0;font-weight:400}.resource-list a:hover,.guide-preview:hover{border-color:#b692ea}.faq-list{display:grid;gap:4px;max-width:880px;margin:12px 0 20px}.faq-list details{background:white;border:1px solid var(--border);border-radius:8px;padding:0 11px;scroll-margin-top:12px}.faq-list summary{cursor:pointer;padding:7px 0;font-weight:640;line-height:1.22;font-size:.9rem}.faq-list p{margin:2px 0 8px;font-size:.94rem}.faq-list a,.article a{color:var(--purple);text-decoration:underline}.guide-index{display:grid;grid-template-columns:1fr 1fr;gap:8px}.article{max-width:760px}.article h2{font-size:1.23rem;margin:0 0 3px}.article p{margin:0 0 10px}.article ul{padding-left:20px}.back{display:inline-block;margin-bottom:6px;color:var(--purple);font-weight:650}.article-desc{color:#685c76}.sources{font-size:.89rem}
@media(max-width:750px){.bar{gap:2px 10px}.bar nav{gap:8px 14px;font-size:.83rem}.brand img{width:98px;height:25px}.actions{gap:5px}.actions select,.actions .pill{padding:6px 8px;font-size:.77rem}.hero{margin-bottom:26px;padding:19px}.overview,.guide-index{grid-template-columns:1fr;gap:8px}.overview section{margin-bottom:16px}.page{padding-top:17px}.category{padding:9px 10px;font-size:.85rem}.card span{padding:7px 9px;font-size:.85rem}.heading{margin-bottom:8px}.heading h2{font-size:1.17rem}.heading a{font-size:.78rem}.article section{margin-bottom:15px}}
`;

function local(path, lang) {
  return lang === 'en' ? path : path + '?lang=' + lang;
}

function searchBox(t) {
  return `<form class="search" action="${origin}/search.html" method="get"><input type="hidden" name="channelid" value="2"><input required type="search" name="keywords" placeholder="${t[6]}" aria-label="${t[7]}"><button class="pill">${t[7]}</button></form>`;
}

function products(lang, cards) {
  const t = copy[lang];
  return `<p class="note">${cards.length ? t[13] : t[14]}</p><div class="products">${cards.map(card =>
    `<a class="card" href="${escape(card.href)}">${card.image ? `<img loading="lazy" referrerpolicy="no-referrer" src="${escape(card.image)}" alt="">` : ''}<span>${escape(card.title)}</span></a>`
  ).join('')}</div>`;
}

function categoryLinks(lang) {
  const index = Object.keys(copy).indexOf(lang) + 1;
  return `<div class="categories">${categories.map(row => `<a class="category" href="${origin}/${row[0]}/">${escape(row[index])}</a>`).join('')}</div>`;
}

function layout(lang, path, title, description, content, workerUrl, env) {
  const t = copy[lang];
  const labels = navCopy[lang];
  const mainLinks = [['/', labels[0]], ['/catalog/', t[1]], ['/categories/', t[2]], ['/faq/', labels[1]], ['/guides/', labels[2]]];
  const alt = Object.keys(copy).map(code => `<link rel="alternate" hreflang="${code === 'zh' ? 'zh-Hans' : code}" href="${escape(new URL(local(path, code), workerUrl))}">`).join('');
  const production = workerUrl.hostname === 'sugargoos.garden';
  const canonical = new URL(path, 'https://sugargoos.garden');
  const measurement = /^G-[A-Z0-9]+$/.test(env.GA4_MEASUREMENT_ID ?? '') ? env.GA4_MEASUREMENT_ID : '';
  const tag = production && measurement ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${measurement}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${measurement}');</script>` : '';
  return `<!doctype html><html lang="${lang === 'zh' ? 'zh-Hans' : lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">${production ? `<link rel="canonical" href="${canonical}">` : '<meta name="robots" content="noindex,nofollow">'}${production && env.GOOGLE_SITE_VERIFICATION ? `<meta name="google-site-verification" content="${escape(env.GOOGLE_SITE_VERIFICATION)}">` : ''}${production && env.BING_SITE_VERIFICATION ? `<meta name="msvalidate.01" content="${escape(env.BING_SITE_VERIFICATION)}">` : ''}${tag}<meta name="description" content="${escape(description)}"><title>${escape(title)} · Sugargoo Spreadsheet</title><link rel="icon" href="${escape(officialIcon)}">${alt}<style>${css}${previewCss}</style></head><body>
  <header><div class="inner bar"><a class="brand" href="${local('/', lang)}"><img src="${escape(officialLogo)}" alt="Sugargoo" width="116" height="30"><span>Spreadsheet</span></a>
  <nav>${mainLinks.map(([href, label]) => `<a href="${local(href, lang)}"${path === href || (href === '/guides/' && path.startsWith(href)) ? ' aria-current="page"' : ''}>${label}</a>`).join('')}</nav>
  <div class="actions"><select aria-label="Language / 语言" id="lang">${Object.entries(copy).map(([code, labels]) => `<option value="${code}" ${lang === code ? 'selected' : ''}>${labels[0]}</option>`).join('')}</select><a class="pill" href="${registerUrl}">${t[3]}</a></div></div></header>
  ${content}
  <footer><div class="inner">${t[15]} · <a href="${origin}">CNFansSP</a></div></footer>
  <script>document.querySelector('#lang').addEventListener('change',event=>{const url=new URL(location.href);if(event.target.value==='en')url.searchParams.delete('lang');else url.searchParams.set('lang',event.target.value);location.assign(url)});function openQuestion(){const item=document.getElementById(location.hash.slice(1));if(item instanceof HTMLDetailsElement){item.open=true;item.scrollIntoView({block:'nearest'})}}addEventListener('hashchange',openQuestion);openQuestion();</script></body></html>`;
}

function home(lang, cards) {
  const t = copy[lang];
  const labels = navCopy[lang];
  return `<main class="inner"><div class="hero"><div><p class="tag">CNFansSP × Sugargoo</p><h1>${t[4]}</h1><p>${t[5]}</p>${searchBox(t)}</div>
  <div class="feature"><a href="${sample.href}"><img src="${sample.image}" alt="${sample.title}" referrerpolicy="no-referrer"></a><div class="feature-info"><a href="${sample.href}"><small>${t[8]}</small><strong>${sample.title}</strong></a><a class="pill" href="${escape(buy)}">${t[9]}</a></div></div></div>
  <section><div class="heading"><h2>${t[10]}</h2><a href="${local('/categories/', lang)}">${labels[5]}</a></div>${categoryLinks(lang)}</section>
  <section><div class="heading"><h2>${t[11]}</h2><a href="${local('/catalog/', lang)}">${t[12]}</a></div>${products(lang, cards)}</section>
  <div class="overview"><section><div class="heading"><h2>${labels[3]}</h2><a href="${local('/faq/', lang)}">${labels[5]}</a></div><div class="resource-list" lang="en">${faqs.slice(-3).reverse().map(([slug, question]) => `<a href="${local('/faq/', lang)}#${slug}">${escape(question)}</a>`).join('')}</div></section>
  <section><div class="heading"><h2>${labels[4]}</h2><a href="${local('/guides/', lang)}">${labels[5]}</a></div><div class="resource-list" lang="en">${guides.slice(-3).reverse().map(([slug, title]) => `<a href="${local('/guides/' + slug + '/', lang)}">${escape(title)}</a>`).join('')}</div></section></div></main>`;
}

function pageBody(lang, title, content) {
  return `<main class="inner page"><h1>${title}</h1>${content}</main>`;
}

function faqPage(lang) {
  return pageBody(lang, navCopy[lang][1], `${lang === 'en' ? '' : `<p class="note">${navCopy[lang][7]}</p>`}<div class="faq-list" lang="en">${faqs.map(([slug, question, answer, source]) =>
    `<details id="${slug}"><summary>${escape(question)}</summary><p>${escape(answer)} <a href="${escape(source[0])}">${escape(source[1])}</a></p></details>`).join('')}</div>`);
}

function guideIndex(lang) {
  return pageBody(lang, navCopy[lang][2], `${lang === 'en' ? '' : `<p class="note">${navCopy[lang][7]}</p>`}<div class="guide-index" lang="en">${guides.map(([slug, title, description]) =>
    `<a class="guide-preview" href="${local('/guides/' + slug + '/', lang)}">${escape(title)}<p>${escape(description)}</p></a>`).join('')}</div>`);
}

function articlePage(lang, [, title, description, sections, sources]) {
  const labels = navCopy[lang];
  return `<main class="inner page"><a class="back" href="${local('/guides/', lang)}">${labels[2]}</a>
  <article class="article" lang="en"><h1>${escape(title)}</h1><p class="article-desc">${escape(description)}</p>
  ${sections.map(([heading, body]) => `<section><h2>${escape(heading)}</h2><p>${escape(body)}</p></section>`).join('')}
  <section class="sources"><h2>Sources</h2><ul>${sources.map(([url, label]) => `<li><a href="${escape(url)}">${escape(label)}</a></li>`).join('')}</ul></section></article></main>`;
}

export default {
  async fetch(request, env = {}) {
    const url = new URL(request.url);
    const production = url.hostname === 'sugargoos.garden';
    if (url.pathname === '/robots.txt') {
      return new Response(production ? 'User-agent: *\nAllow: /\nSitemap: https://sugargoos.garden/sitemap.xml\n' : 'User-agent: *\nDisallow: /\n');
    }
    if (url.pathname === '/sitemap.xml' && production) {
      const paths = ['/', '/catalog/', '/categories/', '/faq/', '/guides/', ...guides.map(([slug]) => '/guides/' + slug + '/')];
      const xml = '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
        paths.map(path => '<url><loc>https://sugargoos.garden' + path + '</loc></url>').join('') + '</urlset>';
      return new Response(xml, { headers: { 'content-type': 'application/xml; charset=utf-8' } });
    }
    if (url.pathname === '/favicon.ico') return Response.redirect(officialIcon, 302);
    const path = url.pathname.endsWith('/') ? url.pathname : url.pathname + '/';
    const selected = url.searchParams.get('lang');
    const lang = Object.hasOwn(copy, selected) ? selected : 'en';
    const t = copy[lang];
    const labels = navCopy[lang];
    let title;
    let description = t[5];
    let content;
    switch (path) {
      case '/':
        title = labels[0];
        content = home(lang, await getLatest());
        break;
      case '/catalog/':
        title = t[1];
        content = pageBody(lang, title, `${searchBox(t)}<div class="heading"><h2>${t[11]}</h2><a href="${catalog}">${t[12]}</a></div>${products(lang, await getLatest())}`);
        break;
      case '/categories/':
        title = t[2];
        content = pageBody(lang, title, `${categoryLinks(lang)}<p class="note"><a href="${catalog}">${t[12]}</a></p>`);
        break;
      case '/faq/':
        title = labels[1];
        content = faqPage(lang);
        break;
      case '/guides/':
        title = labels[2];
        content = guideIndex(lang);
        break;
      default: {
        const article = guides.find(([slug]) => path === '/guides/' + slug + '/');
        if (!article) return new Response('Not found', { status: 404 });
        [, title, description] = article;
        content = articlePage(lang, article);
      }
    }
    return new Response(layout(lang, path, title, description, content, url, env), {
      headers: { 'content-type':'text/html; charset=utf-8', ...(production ? {} : { 'x-robots-tag':'noindex, nofollow' }) }
    });
  }
};
