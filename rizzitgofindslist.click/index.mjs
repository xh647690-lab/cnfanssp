const guides = [
 ['spreadsheet','RizzitGO spreadsheet: find and verify a listing','Start with a product type in the catalog search. Open two or three matching CNFansSP cards and compare the seller link, images and listed options. A catalog title is useful for discovery, but seller URLs are the better way to identify duplicates.','For example, Jersey-60 is detail page 6667 in CNFansSP and item 7632511460 on Weidian. Save the seller URL before importing it into RizzitGO. If the imported listing has different options or images, return to the source and compare before ordering.'],
 ['sign-up','RizzitGO registration and first order','Open RizzitGO on its official domain and use its Sign Up entry. Complete the account prompts and check that you can sign back in before placing an order. If you arrived through a promotional link, read the terms displayed in your account before budgeting around a discount.','For your first order, confirm the destination country and check whether a delivery line is available. Keep the original seller URL and a copy of the selected variant so you can identify the item later.'],
 ['how-to-buy','How to buy through RizzitGO','Copy the complete seller URL from the CNFansSP detail page and paste it into the RizzitGO search box. On the returned listing, compare the images, choose the exact variant and confirm the quantity. Check the order summary before payment.','Track the purchase in your account. When the item enters the warehouse, review the available inspection photos. Then review the parcel settings and freight estimate before submitting it for international delivery.'],
 ['weidian','How to import a Weidian link into RizzitGO','Open the Weidian link from the catalog detail and identify the itemID in the URL. Preserve that value when copying the link. A number at the end of the CNFansSP detail path identifies the catalog entry.','Paste the full Weidian URL into RizzitGO and verify the seller images and variant options. If import fails, try opening the original listing separately to see whether it is still available, then ask platform support about the exact URL.'],
 ['taobao-1688','Taobao and 1688 links on RizzitGO','Use a direct seller item link when importing from Taobao or 1688. If you copied a mobile share message, open it first and copy the resulting item URL. Check that RizzitGO opens the same listing and only then choose the variant.','On 1688, confirm the minimum quantity and whether the price changes at higher quantities. For either marketplace, check size, color and unit count in the order summary rather than relying on the listing photo alone.'],
 ['qc-photos','How to review RizzitGO QC photos','Compare the warehouse photos with your selected variant and the seller’s gallery. Start with the label, color and quantity. If fit matters, look for measurements or request a photo that clearly shows the measurement you need.','If you see a mismatch, identify it precisely and contact support before the parcel is shipped. Save the relevant image, variant selection and order reference so the warehouse can locate the item. Lighting can affect how colors appear in pictures.'],
 ['shipping-calculator','How to use the RizzitGO shipping calculator','Set your destination and enter the weight and dimensions requested by the official freight calculator. Before warehouse arrival, treat the inputs as estimates and compare multiple plausible package sizes where the final dimensions are unknown.','Check both delivery estimates and shipment restrictions for each available line. Once your package has been measured, compare the updated quote with the initial estimate before submitting the parcel.'],
 ['total-cost','RizzitGO order costs: product, domestic delivery and freight','Write down the seller’s item price and any local delivery charge shown at checkout. Once there is a parcel estimate, add international freight and any optional services you selected. Compare totals in the same currency.','For example, a low-priced bulky item may move above a compact item in your total-cost ranking after freight is included. Check currency conversion, any displayed fees and destination charges separately before deciding what to buy.'],
 ['warehouse','RizzitGO warehouse: review and consolidate a parcel','Check which items have arrived and review each item before requesting shipment. If you want to send items together, wait for the items you need and confirm they are eligible for the same line.','Compare the consolidated package with separate shipments using measured weight and dimensions where available. Check storage conditions and the status of any pending return before submitting the parcel.'],
 ['returns','RizzitGO returns: what to check before shipping','Open the current returns policy and identify the order status, seller conditions and any deadline shown for your item. A warehouse mismatch is easier to document when you have the original listing, selected variant and photos together.','Send support the order reference and a clear description of the issue. Ask what action is available and whether fees apply before agreeing to a return. Keep the item out of your freight submission while the issue is open.']
];
const faq = [
 ['What is this RizzitGO spreadsheet?','An independent catalog that links to CNFansSP listings and RizzitGO resources.'],
 ['Where do the products and pictures come from?','The preview reads the public CNFansSP catalog and loads product images from CNFansSP.'],
 ['Where does the product search open?','It opens CNFansSP search with the keyword entered in the form.'],
 ['Where do category buttons go?','Each category links to the matching CNFansSP category.'],
 ['Where does a product card open?','It opens the corresponding CNFansSP product detail page.'],
 ['What is item 7632511460?','It is the Weidian ID for Jersey-60, listed at /AllProducts/6667.html on CNFansSP.'],
 ['Where do I register?','Open rizzitgo.com and select Sign Up.'],
 ['Do I need an account to browse the catalog?','The preview is publicly accessible. Use your RizzitGO account to place an order there.'],
 ['How do I order after finding a product?','Open its CNFansSP detail, copy the seller link and paste it into RizzitGO.'],
 ['Which link should I copy for a Weidian item?','Copy the seller link containing itemID from the detail page.'],
 ['Can I import Taobao listings?','RizzitGO’s buying guide describes importing Taobao product links through search.'],
 ['Can I import a 1688 listing?','Yes. After import, confirm the quantity conditions and available variants.'],
 ['What if a link fails to import?','Open the original listing to check availability, then try the complete seller URL or contact support.'],
 ['Where can I confirm the current price?','Check the seller listing and the amount shown by RizzitGO at checkout.'],
 ['How should I pick a size?','Compare the seller chart against measurements from a garment that fits you.'],
 ['What are QC photos?','They are inspection images of the item after warehouse arrival.'],
 ['What should I look for in QC photos?','Check size labels, color, quantity and visible damage before submitting a parcel.'],
 ['When is international freight calculated?','Use the freight calculator for an estimate and check the parcel quote before shipment.'],
 ['What details affect the freight estimate?','Destination, shipping line, weight and package dimensions can all affect the estimate.'],
 ['Can I send multiple items together?','Review available parcel options and shipping restrictions in the RizzitGO warehouse.'],
 ['What if the warehouse receives the wrong variant?','Document the mismatch and contact support before shipping the parcel.'],
 ['Where do I check return conditions?','Review the current official policy and ask about the specific order in your account.'],
 ['Are the product names translated?','Interface labels change with your selected language. Product names follow the source catalog.'],
 ['Where can I read the buying guide?','The Guides page links to ordering, sizing checks, QC and shipping topics.']
];
const origin = 'https://www.cnfanssp.com';
const labels = {
  en:['Browse products','Search shoes, jerseys, accessories…','Search','Categories','Product catalog','Register on RizzitGO','Source catalog','The catalog is temporarily unavailable.','Featured listing'],
  zh:['浏览商品','搜索鞋子、球衣、配件…','搜索','商品分类','商品目录','注册 RizzitGO','主站商品目录','暂时无法加载商品目录。','精选商品'],
  de:['Produkte ansehen','Schuhe, Trikots, Zubehör suchen…','Suchen','Kategorien','Produktkatalog','Bei RizzitGO registrieren','Quellkatalog','Der Katalog ist vorübergehend nicht verfügbar.','Empfohlenes Produkt'],
  es:['Explorar productos','Buscar calzado, camisetas, accesorios…','Buscar','Categorías','Catálogo','Registrarse en RizzitGO','Catálogo original','El catálogo no está disponible temporalmente.','Producto destacado'],
  fr:['Voir les produits','Rechercher chaussures, maillots, accessoires…','Rechercher','Catégories','Catalogue','S’inscrire sur RizzitGO','Catalogue source','Le catalogue est temporairement indisponible.','Produit vedette']
};
const languages = {en:'English',zh:'简体中文',de:'Deutsch',es:'Español',fr:'Français'};
const escape = value => value.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function decode(value) {
  return value.replace(/&(amp|lt|gt|quot|apos|#39);/g, (_,name) => ({amp:'&',lt:'<',gt:'>',quot:'"',apos:"'",'#39':"'" }[name])).trim();
}
function card(product, featured = false) {
  const {path,image,name,price} = product;
  return `<a class="card ${featured?'featured':''}" href="${origin}${path}"><img ${featured?'':'loading="lazy"'} src="${origin}${escape(image)}" alt="${escape(name)}"><div><strong>${escape(name)}</strong><span>¥${escape(price)}</span></div></a>`;
}
async function upstream(path) {
  const response = await fetch(origin + path, {signal:AbortSignal.timeout(8500)});
  if (!response.ok) throw new Error('Catalog response ' + response.status);
  return response.text();
}
function catalog(html) {
  return [...html.matchAll(/href="(\/AllProducts\/\d+\.html)" class="product-image">\s*<img[^>]+data-src="(\/uploads\/[^"]+)"[\s\S]*?<h3 class="product-name">([^<]+)<\/h3>[\s\S]*?<div class="product-price">([\d.]+)<\/div>/g)]
    .slice(0,12).map(([,path,image,name,price]) => ({path,image,name:decode(name),price}));
}
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const site = 'https://rizzitgofindslist.click';
    const routes = ['/', '/faq/', '/guides/', ...guides.map(([slug]) => '/guides/' + slug + '/')];
    if (url.pathname === '/robots.txt') return new Response('User-agent: *\nAllow: /\nSitemap: ' + site + '/sitemap.xml\n', {headers:{'content-type':'text/plain; charset=utf-8'}});
    if (url.pathname === '/sitemap.xml') {
      const pages = routes.flatMap(route => [site + route, ...Object.keys(labels).filter(language => language !== 'en').map(language => site + route + '?lang=' + language)]);
      return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + pages.map(page => '<url><loc>' + escape(page) + '</loc></url>').join('') + '</urlset>', {headers:{'content-type':'application/xml; charset=utf-8'}});
    }
    const path = url.pathname.replace(/\/$/, '') || '/';
    const article = guides.find(([slug]) => path === '/guides/' + slug);
    const valid = ['/', '/faq', '/guides'].includes(path) || article;
    if (!valid) return new Response('Not found',{status:404});
    const selected = url.searchParams.get('lang');
    const lang = Object.hasOwn(labels,selected) ? selected : 'en';
    const [browse,placeholder,search,categories,heading,register,source,unavailable,featured] = labels[lang];
    const [listing, sample] = path === '/' ? await Promise.allSettled([upstream('/AllProducts/'),upstream('/AllProducts/6667.html')]) : [];
    const locale = '?lang=' + lang;
    const faqTitle = {zh:'常见问题',de:'Häufige Fragen',es:'Preguntas frecuentes',fr:'Questions fréquentes'}[lang] || 'FAQ';
    const guidesTitle = {zh:'购买指南',de:'Ratgeber',es:'Guías',fr:'Guides'}[lang] || 'Guides';
    const page = Math.max(1, Math.min(3, Number(url.searchParams.get('page')) || 1));
    const pagination = [1,2,3].map(n => `<a href="/faq/${locale}&page=${n}" ${n === page ? 'aria-current="page"' : ''}>${n}</a>`).join('');
    const guideLink = ([slug,title]) => `<a class="resource" href="/guides/${slug}/${locale}">${title}</a>`;
    const question = ([title,answer]) => `<details class="resource"><summary>${title}</summary><p>${answer}</p></details>`;
    const references = '<p class="references"><a href="https://rizzitgo.com/how-it-work/">Official buying guide</a> · <a href="https://rizzitgo.com/freight-calculator/">Freight calculator</a> · <a href="https://www.cnfanssp.com/AllProducts/">CNFansSP</a></p>';
    let pageBody = '';
    if (article) pageBody = `<article class="reading" lang="en"><a href="/guides/${locale}">${guidesTitle}</a><h1>${article[1]}</h1><p>${article[2]}</p><p>${article[3]}</p>${references}</article>`;
    else if (path === '/guides') pageBody = `<section class="reading"><h1>${guidesTitle}</h1><div class="resources" lang="en">${guides.map(guideLink).join('')}</div></section>`;
    else if (path === '/faq') pageBody = `<section class="reading"><h1>${faqTitle}</h1><div class="resources" lang="en">${faq.slice((page-1)*8,page*8).map(question).join('')}</div><nav class="pagination" aria-label="FAQ pages">${pagination}</nav>${references}</section>`;
    const html = listing?.status === 'fulfilled' ? listing.value : '';
    const products = catalog(html);
    const categoryLinks = [...html.matchAll(/class="filter-btn[^"]*" onclick="window.location.href='(\/[a-z-]+\/)'">\s*<span class="btn-text">([^<]+)<\/span>/g)];
    const detail = sample?.status === 'fulfilled' ? sample.value : '';
    const sampleImage = detail.match(/(?:data-src|src)="(\/uploads\/[^"]+)"[^>]*alt="Jersey-60/i)?.[1];
    const heroCard = /ID:\s*7632511460/.test(detail) && sampleImage
      ? {path:'/AllProducts/6667.html',image:sampleImage,name:'Jersey-60',price:'99'} : products[0];
    return new Response(`<!doctype html><html lang="${lang}"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="canonical" href="${site}${path === '/' ? path : path + '/'}${lang === 'en' ? '' : locale}"><link rel="icon" href="https://rizzitgo.com/favicon.png"><title>${article ? article[1] : path === '/faq' ? faqTitle : path === '/guides' ? guidesTitle : 'RizzitGO Spreadsheet'}</title>${/^G-[A-Z0-9]+$/.test(env?.GA4_MEASUREMENT_ID || '') ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${env.GA4_MEASUREMENT_ID}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${env.GA4_MEASUREMENT_ID}');</script>` : ''}<style>
    *{box-sizing:border-box}body{margin:0;background:#f6f7f3;color:#16241f;font:16px system-ui,sans-serif}a{color:inherit;text-decoration:none}a:focus-visible,button:focus-visible,input:focus-visible{outline:3px solid #799f25;outline-offset:3px}header{background:white;border-bottom:1px solid #dde4da}.wrap{max-width:1200px;margin:auto;padding-inline:24px}.bar{display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:72px}.brand{font-weight:900;font-size:22px;letter-spacing:-.05em}.brand b{color:#547719}nav,.tools,.chips{display:flex;align-items:center;gap:16px;flex-wrap:wrap}.tools{gap:10px}details{position:relative}summary{cursor:pointer}.langs{position:absolute;right:0;z-index:2;background:white;border:1px solid #dde4da;min-width:135px;border-radius:12px;padding:8px}.langs a{display:block;padding:7px}.langs a:hover{background:#edf4e6}.cta,button{background:#c7f267;color:#192b16;border:0;border-radius:10px;font-weight:750;cursor:pointer;padding:12px 16px}.hero{margin-top:28px;border-radius:24px;background:#182e25;color:white;padding:clamp(22px,5vw,64px);display:grid;grid-template-columns:1.5fr 1fr;align-items:center;gap:32px}h1{font-size:clamp(42px,7vw,86px);line-height:.96;letter-spacing:-.075em;margin:0 0 24px}h1 span{display:block;color:#c7f267}form{display:flex;gap:8px;background:white;padding:6px;border-radius:12px;max-width:520px}input{min-width:0;width:100%;padding:10px;border:0;font:inherit;border-radius:8px}.source{display:inline-block;margin-top:16px;text-decoration:underline;text-underline-offset:4px}.hero figure{margin:0}.hero figcaption{margin-bottom:8px;color:#d7e9d8}.card{display:block;background:#fff;color:#182e25;border:1px solid #dde4da;border-radius:14px;overflow:hidden}.card:hover{border-color:#799f25}.card img{width:100%;aspect-ratio:1.1;object-fit:contain;background:white;display:block}.card div{padding:12px;display:grid;gap:5px}.card span{color:#45651b;font-weight:700}.featured img{aspect-ratio:1.4}section{margin-block:30px}.chips{gap:8px}.chips a{background:white;border:1px solid #dde4da;padding:8px 13px;border-radius:30px}.grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:12px}footer{padding:24px 0;border-top:1px solid #dde4da}@media(max-width:850px){.grid{grid-template-columns:repeat(3,minmax(0,1fr))}nav{display:none}}@media(max-width:560px){.wrap{padding-inline:14px}.bar{flex-wrap:wrap;padding-block:12px}.tools{font-size:14px}.hero{grid-template-columns:1fr;gap:18px}.featured img{aspect-ratio:2}.grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
    .brand img{width:100px;height:36px;object-fit:contain}.primary{display:flex;gap:14px;flex-wrap:wrap}.reading{max-width:740px;margin:42px auto;min-height:calc(100svh - 180px);line-height:1.65}.reading h1{font-size:clamp(34px,5vw,58px);margin:14px 0 24px}.resources{display:grid;gap:8px}.resource{display:block;background:white;border:1px solid #dde4da;border-radius:10px;padding:11px 14px}.resource p{margin-bottom:0}.references a,.reading>a{text-decoration:underline}.pagination{display:flex;margin-top:16px}.pagination a{padding:5px 12px;border:1px solid #dde4da}.pagination [aria-current]{background:#c7f267}.home-resources{display:grid;grid-template-columns:1fr 1fr;gap:16px}@media(max-width:560px){.home-resources{grid-template-columns:1fr}.primary{order:3;width:100%;padding-bottom:6px}.reading{margin-block:26px}.tools{margin-left:auto}}
    </style><header><div class="wrap bar"><a class="brand" href="/${locale}"><img src="https://cdn.rizzitgoo.com/commons/logo.png" alt="RizzitGO"></a><nav class="primary"><a href="${origin}/AllProducts/">${browse}</a><a href="/${locale}#categories">${categories}</a><a href="/faq/${locale}">${faqTitle}</a><a href="/guides/${locale}">${guidesTitle}</a></nav><div class="tools"><details><summary>${languages[lang]}</summary><div class="langs">${Object.entries(languages).map(([code,name])=>`<a lang="${code}" href="${path === '/' ? '/' : path + '/'}?lang=${code}">${name} · ${code.toUpperCase()}</a>`).join('')}</div></details><a class="cta" href="https://rizzitgo.com/">${register}</a></div></div></header>
    <main class="wrap">${pageBody || `<div class="hero"><div><h1>RizzitGO <span>Spreadsheet</span></h1><form action="${origin}/search.html"><input type="hidden" name="channelid" value="2"><input name="keywords" type="search" aria-label="${search}" placeholder="${placeholder}" required><button>${search}</button></form><a class="source" href="${origin}/AllProducts/">${source}</a></div>${heroCard?`<figure><figcaption>${featured}</figcaption>${card(heroCard,true)}</figure>`:''}</div>
    <section id="categories"><h2>${categories}</h2><div class="chips">${categoryLinks.map(([,path,name])=>`<a href="${origin}${path}">${escape(decode(name))}</a>`).join('') || `<a href="${origin}/AllProducts/">${source}</a>`}</div></section>
    <section id="products"><h2>${heading}</h2><div class="grid">${products.map(item=>card(item)).join('') || `<p>${unavailable}</p>`}</div></section><div class="home-resources"><section><h2><a href="/faq/${locale}">${faqTitle}</a></h2><div class="resources" lang="en">${faq.slice(0,3).map(question).join('')}</div></section><section><h2><a href="/guides/${locale}">${guidesTitle}</a></h2><div class="resources" lang="en">${guides.slice(0,3).map(guideLink).join('')}</div></section></div>`}</main><footer><div class="wrap"><a href="${origin}/AllProducts/">CNFansSP</a> · <a href="https://rizzitgo.com/how-it-work/">RizzitGO</a></div></footer>
    </html>`,{headers:{'content-type':'text/html; charset=utf-8','cache-control':products.length?'public, max-age=60':'no-store'}});
  }
};
