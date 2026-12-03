const siteOrigin = 'https://sugargooofinds.mom'
const origin = 'https://www.cnfanssp.com'
const catalog = origin + '/AllProducts/'
const sugar = 'https://www.sugargoo.com/'
const itemPath = '/AllProducts/6667.html'
const categoryNames = ['Shoes','Hoodies/Sweaters','T-Shirts','Jackets','Pants/Shorts','Headwear','Accessories','Jersey','Electronics','Other Stuff']
const languages = {
  en: ['English','Spreadsheet','Categories','Register','Find products from China','Browse the CNFansSP catalog and open seller listings in Sugargoo.','Search products','Search','View full catalog','Shop by category','Recently added','View details','Open in Sugargoo','Catalog temporarily unavailable. Open CNFansSP to continue.','Product data from CNFansSP','Featured listing'],
  zh: ['简体中文','商品清单','分类','注册','查找中国商品','浏览 CNFansSP 商品目录，通过 Sugargoo 打开卖家商品。','搜索商品','搜索','查看全部商品','按分类浏览','最新商品','查看详情','在 Sugargoo 打开','暂时无法加载商品。请前往 CNFansSP 继续浏览。','商品数据来自 CNFansSP','精选商品'],
  de: ['Deutsch','Produktliste','Kategorien','Registrieren','Produkte aus China finden','Durchsuche den CNFansSP-Katalog und öffne Angebote in Sugargoo.','Produkte suchen','Suchen','Gesamter Katalog','Nach Kategorie stöbern','Neu hinzugefügt','Details ansehen','In Sugargoo öffnen','Katalog vorübergehend nicht verfügbar. Weiter auf CNFansSP.','Produktdaten von CNFansSP','Vorgestelltes Produkt'],
  es: ['Español','Catálogo','Categorías','Registrarse','Encuentra productos de China','Explora el catálogo de CNFansSP y abre los productos en Sugargoo.','Buscar productos','Buscar','Ver catálogo completo','Explorar por categoría','Novedades','Ver detalles','Abrir en Sugargoo','Catálogo temporalmente no disponible. Continúa en CNFansSP.','Datos de productos de CNFansSP','Producto destacado'],
  fr: ['Français','Catalogue','Catégories','S’inscrire','Trouvez des produits de Chine','Parcourez le catalogue CNFansSP et ouvrez les annonces dans Sugargoo.','Rechercher des produits','Rechercher','Voir tout le catalogue','Explorer par catégorie','Derniers ajouts','Voir les détails','Ouvrir dans Sugargoo','Catalogue temporairement indisponible. Continuez sur CNFansSP.','Données produits de CNFansSP','Produit à découvrir'],
}
const translations = {
  zh: ['鞋子','卫衣与毛衣','T 恤','外套','裤装与短裤','帽饰','配饰','球衣','电子产品','其他商品'],
  de: ['Schuhe','Hoodies und Pullover','T-Shirts','Jacken','Hosen und Shorts','Kopfbedeckungen','Accessoires','Trikots','Elektronik','Sonstiges'],
  es: ['Calzado','Sudaderas y jerséis','Camisetas','Chaquetas','Pantalones y shorts','Gorras y sombreros','Accesorios','Camisetas deportivas','Electrónica','Otros'],
  fr: ['Chaussures','Sweats et pulls','T-shirts','Vestes','Pantalons et shorts','Couvre-chefs','Accessoires','Maillots','Électronique','Autres'],
}
const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))
function sourceUrl(value) {
  if (!value) return null
  const url = new URL(value, origin)
  return url.protocol === 'https:' && ['cnfanssp.com','www.cnfanssp.com'].includes(url.hostname) ? url : null
}
function imageUrl(element) {
  for (const attr of ['data-original','data-src','data-lazy-src','src']) {
    const url = sourceUrl(element.getAttribute(attr))
    if (url?.pathname.startsWith('/uploads/')) return url.href
  }
  return ''
}
async function readSource(path) {
  const response = await fetch(origin + path, {signal: AbortSignal.timeout(5500)})
  if (!response.ok) throw new Error('CNFansSP HTTP ' + response.status)
  return response
}
async function readDetail(path) {
  let image = '', title = '', seller = ''
  const rewriter = new HTMLRewriter()
    .on('img', {element(el) { image ||= imageUrl(el) }})
    .on('h1', {text(chunk) { title += chunk.text }})
    .on('a[href]', {element(el) {
      const url = new URL(el.getAttribute('href'), origin)
      if (url.hostname === 'weidian.com' && url.searchParams.has('itemID')) seller ||= url.href
    }})
  await rewriter.transform(await readSource(path)).text()
  return {image, title: title.trim(), seller}
}
async function readHome() {
  const categories = new Map(), products = new Map()
  let link
  const rewriter = new HTMLRewriter().on('a[href]', {
    element(el) {
      const url = sourceUrl(el.getAttribute('href'))
      link = {url, name:'', image:''}
      const current = link
      el.onEndTag(() => {
        if (!current.url) return
        const name = current.name.trim()
        const path = current.url.pathname
        if (categoryNames.includes(name)) categories.set(name, current.url.href)
        if (!/^\/AllProducts\/\d+\.html$/i.test(path)) return
        const prior = products.get(path) || {}
        const title = name && !/^check the details$/i.test(name) ? name : prior.title
        products.set(path, {path, title, image: current.image || prior.image})
      })
    },
    text(chunk) { if (link) link.name += chunk.text }
  }).on('a[href] img', {element(el) { if (link) link.image ||= imageUrl(el) }})
  await rewriter.transform(await readSource('/')).text()
  const latest = [...products.values()].slice(0, 8)
  await Promise.all(latest.map(async (item) => {
    if (item.path !== itemPath && item.image && item.title) return
    try {
      const detail = await readDetail(item.path)
      Object.assign(item, {image: detail.image || item.image, title: detail.title || item.title, seller: detail.seller})
    } catch {}
  }))
  return {categories, latest: latest.filter(item => item.title)}
}
const css = `
*{box-sizing:border-box}body{margin:0;background:#f5f8f3;color:#152b25;font:16px/1.5 system-ui,sans-serif}a{color:inherit;text-decoration:none}a:hover{text-decoration:underline}button,select,input{font:inherit}button,a,select{touch-action:manipulation}button{cursor:pointer}.wrap{width:min(1200px,calc(100% - 48px));margin:auto}header{background:#fff;border-bottom:1px solid #dce5de}.bar{display:flex;align-items:center;gap:24px;min-height:76px}.brand{display:inline-flex;align-items:center;gap:10px;font-size:19px;font-weight:800;white-space:nowrap}.mark{display:grid;place-items:center;width:38px;height:38px;border-radius:12px;background:#173f32;color:#d9f2a9;font-weight:900}.bar nav{display:flex;gap:22px;margin-left:auto}.bar nav a{font-weight:650}select{border:1px solid #cbd9d1;border-radius:8px;background:#fff;padding:8px;color:#173f32}.button,button{display:inline-block;background:#cef28d;color:#193725;border:0;border-radius:10px;padding:12px 17px;font-weight:750;text-align:center}.register{background:#173f32;color:white;white-space:nowrap}.hero{display:grid;grid-template-columns:1.5fr 1fr;min-height:376px;background:#163e31;color:#fff;border-radius:24px;overflow:hidden;margin-top:28px}.intro{padding:38px 42px}.intro>span{font-size:15px;color:#cff09a;font-weight:700}h1{font-size:clamp(2.4rem,5vw,4rem);line-height:1.05;letter-spacing:-.055em;margin:10px 0 14px;max-width:600px}p{margin:0 0 18px}.intro p{color:#d9e8de}.search{display:flex;gap:8px;max-width:560px;margin:22px 0 16px}.search input{border:0;border-radius:10px;min-width:0;flex:1;padding:12px;color:#162e25;background:#fff}.catalog-link{display:inline-block;color:#e1f6bf;font-weight:700}.feature{background:#e5efd9;color:#183629;padding:18px;display:flex;flex-direction:column;gap:9px;justify-content:center}.feature img{display:block;width:100%;height:235px;object-fit:contain;background:#f7faf2;border-radius:12px}.feature small{font-size:13px}.feature h2{margin:0;font-size:23px}.feature .button{align-self:flex-start}.section{margin:34px 0}.section h2{font-size:clamp(1.5rem,3vw,2rem);letter-spacing:-.035em;margin:0 0 14px}.categories{display:grid;grid-template-columns:repeat(5,1fr);gap:9px}.categories a{background:#fff;border:1px solid #dae6dd;border-radius:10px;padding:12px 14px;font-weight:650}.grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:15px}.card{display:flex;flex-direction:column;gap:8px;overflow:hidden;background:#fff;border:1px solid #dae6dd;border-radius:14px;padding:11px}.card img{width:100%;aspect-ratio:1.25;object-fit:contain;background:#f1f5eb;border-radius:8px}.card strong{font-size:17px}.card span{font-size:14px;color:#3e6b57}.notice{margin-top:24px;padding:16px;background:#fff;border:1px solid #dae6dd;border-radius:10px}footer{border-top:1px solid #dce5de;padding:24px 0;color:#3b6152}a:focus-visible,button:focus-visible,input:focus-visible,select:focus-visible{outline:3px solid #70a75a;outline-offset:3px}
@media(max-width:800px){.bar{flex-wrap:wrap;gap:10px 15px;padding:12px 0}.bar nav{order:2;width:100%;margin:0}.bar select{margin-left:auto}.hero{grid-template-columns:1fr 0.8fr}.intro{padding:27px}.categories{grid-template-columns:repeat(3,1fr)}.grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media(max-width:580px){.wrap{width:calc(100% - 24px)}.brand{font-size:15px;gap:6px}.mark{width:30px;height:30px}.register{padding:8px;font-size:14px}.bar{gap:8px}.hero{grid-template-columns:1fr;margin-top:13px}.intro{padding:22px 17px}.feature{padding:14px 17px}.feature img{height:175px}.categories,.grid{grid-template-columns:repeat(2,minmax(0,1fr))}.categories a{padding:9px}.section{margin:24px 0}}
`
function render(lang, data) {
  const [, sheet, , , title, description, placeholder, search, all, browse, recent, details, buy, unavailable, , featured] = languages[lang]
  const hero = data.latest.find(item => item.path === itemPath)
  const purchase = hero?.seller ? sugar + '#/home/productDetail?productLink=' + encodeURIComponent(hero.seller) : ''
  const image = (item, eager = false) => item.image ? '<img ' + (eager ? '' : 'loading="lazy" ') + 'src="' + esc(item.image) + '" alt="" onerror="this.hidden=true">' : ''
  const categoryLinks = categoryCards(lang,data)
  const cards = data.latest.map(item => '<a class="card" href="'+origin+item.path+'">'+image(item)+'<strong>'+esc(item.title)+'</strong><span>'+details+'</span></a>').join('')
  return shell(lang, sheet, `<main class="wrap"><section class="hero"><div class="intro"><span>Sugargoo ${sheet}</span><h1>${title}</h1><p>${description}</p><form class="search" action="${origin}/search.html" method="get"><input type="hidden" name="channelid" value="2"><input type="search" name="keywords" aria-label="${placeholder}" placeholder="${placeholder}" required><button>${search}</button></form><a class="catalog-link" href="${catalog}">${all}</a></div>
${hero ? `<div class="feature"><a href="${origin+hero.path}" aria-label="${details} · ${esc(hero.title)}">${image(hero,true)}</a><small>${featured}</small><h2><a href="${origin+hero.path}">${esc(hero.title)}</a></h2>${purchase ? `<a class="button" href="${esc(purchase)}">${buy}</a>`:''}</div>` : ''}</section>
${categoryLinks ? `<section class="section" id="categories"><h2>${browse}</h2><div class="categories">${categoryLinks}</div></section>` : ''}
${cards ? `<section class="section"><h2>${recent}</h2><div class="grid">${cards}</div></section>` : `<p class="notice"><a href="${catalog}">${unavailable}</a></p>`}
${homeEditorial(lang)}</main>`, description)
}
export default {
  async fetch(request, env = {}) {
    const url = new URL(request.url)
    const raw = url.searchParams.get('lang')
    const lang = Object.hasOwn(languages, raw) ? raw : 'en'
    const path = url.pathname.endsWith('/') ? url.pathname : url.pathname+'/'
    if (url.pathname === '/robots.txt') {
      return new Response('User-agent: *\nAllow: /\nSitemap: '+siteOrigin+'/sitemap.xml\n', {
        headers: {'Content-Type':'text/plain; charset=utf-8'}
      })
    }
    if (url.pathname === '/sitemap.xml') {
      const paths = ['/', '/categories/', '/faq/', '/guides/', ...guides.map(guide => '/guides/'+guide.slug+'/')]
      const entries = paths.map(page => '<url><loc>'+siteOrigin+page+'</loc></url>').join('\n')
      return new Response('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+entries+'\n</urlset>\n', {
        headers: {'Content-Type':'application/xml; charset=utf-8'}
      })
    }
    if (url.pathname !== path) return Response.redirect(siteOrigin+path+url.search,301)
    let html
    if (path === '/' || path === '/categories/') {
      let data
      try { data = await readHome() } catch { data = {categories: new Map(), latest: []} }
      if (path === '/') {
        html = render(lang,data)
      } else {
        const links = categoryCards(lang,data)
        const title = languages[lang][2]
        html = shell(lang,title,`<main class="wrap editorial"><h1>${title}</h1><p><a href="${catalog}">${languages[lang][8]}</a></p>${links ? '<div class="categories">'+links+'</div>' : ''}</main>`)
      }
    } else {
      html = editorialPage(path,lang)
    }
    if (!html) return new Response('Not found', {status:404})
    const canonical = '<link rel="canonical" href="'+esc(siteOrigin+path)+'">'
    const verification = env.GOOGLE_SITE_VERIFICATION
      ? '<meta name="google-site-verification" content="'+esc(env.GOOGLE_SITE_VERIFICATION)+'">'
      : ''
    const bing = env.BING_SITE_VERIFICATION
      ? '<meta name="msvalidate.01" content="'+esc(env.BING_SITE_VERIFICATION)+'">'
      : ''
    const measurement = String(env.GA4_MEASUREMENT_ID ?? '')
    const analytics = /^G-[A-Z0-9]+$/.test(measurement) && url.origin === siteOrigin
      ? '<script async src="https://www.googletagmanager.com/gtag/js?id='+measurement+'"></script>'
        + '<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config",'+JSON.stringify(measurement)+');</script>'
      : ''
    html = html.replace('</head>',canonical+verification+bing+analytics+'</head>')
    return new Response(html, {headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}})
  }
}

const help = 'https://blog.sugargoo.com/'
const references = {
  account: ['Sugargoo account setup', help+'how-to-create-a-sugargoo-account/'],
  order: ['Sugargoo ordering walkthrough', help+'how-does-ordering-from-sugargoo-work-learn-how-to-buy-from-china-step-by-step/'],
  products: ['Sugargoo product search guide', help+'how-to-find-products-from-taobao-and-1688-using-sugargoo/'],
  diy: ['Sugargoo DIY order guide', help+'how-to-use-diy-order-on-sugargoo/'],
  qc: ['Sugargoo QC service guide', help+'sugargoo-qc-service-quality-check-guide/'],
  refund: ['Sugargoo returns and refunds', help+'sugargoo-returns-refunds-guide/'],
  packing: ['Sugargoo parcel consolidation guide', help+'how-to-combine-multiple-orders-on-sugargoo/'],
  estimate: ['Sugargoo pre-shipment simulation guide', help+'sugargoo-pre-shipment-package-simulation-guide/'],
  tracking: ['Sugargoo tracking guide', help+'sugargoo-tracking-guide/'],
  buyer: ['Sugargoo Spreadsheet ordering guide', 'https://sugargoolinks.com/guide'],
  fees: ['Sugargoo Spreadsheet fee reference', 'https://sugargoolinks.com/help/fees'],
  sample: ['CNFansSP Jersey-60', origin+itemPath],
}
const guides = [
  {
    slug:'sugargoo-spreadsheet-buying-guide',
    title:'How to use a Sugargoo spreadsheet',
    summary:'Find a listing in CNFansSP, then verify the seller and options in Sugargoo.',
    sections:[
      ['Find an item', 'Start with the category that matches what you want or search by an item type such as jersey. Open the CNFansSP detail page and check its photos, seller link and product identifier. Save the detail page and original marketplace URL together so you can find the same listing again.'],
      ['Import the seller listing', 'Use the Sugargoo purchase button when it is available, or paste the complete seller URL into Sugargoo. Compare the title and item photos with the source. For Jersey-60, the CNFansSP page ends in 6667.html and the Weidian item ID is 7632511460. Match the marketplace ID when checking the imported result.'],
      ['Review the order before paying', 'Select the exact color, size and quantity and review the price and domestic delivery fee shown at checkout. When the item reaches the warehouse, inspect the available QC photos before submitting your international parcel. Keep the order number with the listing in case you need help.'],
    ], sources:['sample','order','buyer'],
  },
  {
    slug:'sugargoo-weidian-product-links',
    title:'How to open a Weidian link in Sugargoo',
    summary:'Keep the complete marketplace link and verify the imported product ID.',
    sections:[
      ['Copy the original seller URL', 'Open the Weidian Link on the CNFansSP detail page and copy the entire destination address, including the itemID. For example, Jersey-60 uses itemID=7632511460. A shortened share link may need to be opened first so you can copy the product page URL.'],
      ['Check the imported product', 'In Sugargoo, paste the URL into the homepage search field and open the item. Match the title and photos to the seller page. Check the option name after choosing a color or size, especially when several variants share a cover photo. Review the current price and domestic shipping before placing the order.'],
      ['If the product fails to load', 'Open the original URL to check whether the seller listing is still available. Check that the address leads to an individual item and keeps the same itemID. If Sugargoo shows a restriction or fails to import a working listing, ask its support team whether the product can be processed.'],
    ], sources:['sample','buyer','diy'],
  },
  {
    slug:'sugargoo-register-account',
    title:'Sugargoo registration and email verification',
    summary:'Use the official registration form and verify your email before ordering.',
    sections:[
      ['Open the registration form', 'Visit the official Sugargoo website and select Register from the sign-in screen. Enter the requested nickname, email and password. Review the terms shown on the form before submitting, and keep access to that email address for verification and account recovery.'],
      ['Verify the account', 'Follow the verification instructions on screen and in the email sent by Sugargoo. If the message is missing, check the address you entered and your spam folder. Use the resend option if the form offers it. After activation, sign in and check that you can reach the account dashboard.'],
      ['Get ready for your first order', 'Save a complete seller product URL and check the imported listing before ordering. Add or review your delivery address in the account when you prepare a parcel. Order details, warehouse photos and parcel tracking are accessed from the Sugargoo dashboard.'],
    ], sources:['account','order'],
  },
  {
    slug:'sugargoo-qc-photos',
    title:'How to check Sugargoo QC photos',
    summary:'Match warehouse photos to the option you ordered before shipping.',
    sections:[
      ['Find the photos for your order', 'Open your order in Sugargoo once the item has been received at the warehouse. Look for its inspection photos and keep the seller listing handy. The listing shows the advertised item. Warehouse photos show the unit that arrived and are the reference for deciding what to do next.'],
      ['Compare the details that matter', 'Check the visible color, size label, quantity and accessories against your selected option. On a jersey, check the front graphic, lettering and size tag. If fit depends on a garment measurement, ask whether a photo with a tape measure is available. A label size alone cannot establish fit.'],
      ['Resolve issues before parcel submission', 'Save the photos showing the problem and message Sugargoo with the order number and a concise description. For unclear photos, ask about a retake or an extra angle. Check the applicable after-sales window before waiting for another item to arrive.'],
    ], sources:['qc','refund'],
  },
  {
    slug:'sugargoo-shipping-calculator',
    title:'How to use the Sugargoo shipping calculator',
    summary:'Compare eligible routes using one destination, weight and box size.',
    sections:[
      ['Enter a realistic parcel estimate', 'Choose the destination and enter the expected packed weight and dimensions. Include the box and packing material in your estimate when available. A bulky parcel can appear cheap until you enter its dimensions, so check both weight and size before comparing routes.'],
      ['Compare routes on equal terms', 'Use the same inputs for each route and check the billing basis, size limits, eligible items and estimated transit time. For routes that consider volumetric weight, compare what happens if the packed box is larger than expected. An estimated delivery time can change after dispatch.'],
      ['Recheck before paying', 'Once the warehouse confirms the parcel measurements, compare the estimate with the quote shown for your parcel. Review the packing and optional services selected. If two routes are close in cost, use their restrictions and delivery options to decide which fits your parcel.'],
    ], sources:['estimate','buyer','packing'],
  },
  {
    slug:'sugargoo-fees-and-payments',
    title:'Sugargoo fees and the two payments',
    summary:'Budget for the seller order and the international parcel separately.',
    sections:[
      ['Budget for the seller order', 'The first checkout covers the selected goods and the seller’s delivery to the warehouse as shown for the order. Make sure the unit price corresponds to the option and quantity you selected. Save the total paid so you can compare the whole shipment cost later.'],
      ['Budget for the parcel', 'International freight is quoted when you choose what to ship and select a route. Leave room in your budget for packaging and any extra warehouse services you select. If you combine multiple orders, compare the packed parcel estimate with the cost of shipping them separately.'],
      ['Compare the total you will pay', 'Use the amount shown for your payment method at checkout. Exchange rates and payment charges can change the amount you pay in your own currency. For a repeat purchase, write down the product total, parcel total and payment charges separately so you know which part changed.'],
    ], sources:['order','fees'],
  },
  {
    slug:'sugargoo-warehouse-and-consolidation',
    title:'Sugargoo warehouse storage and parcel consolidation',
    summary:'Group orders after QC and compare the packed size before shipping.',
    sections:[
      ['Wait for the items you want to combine', 'Check each order’s warehouse status and photos. If something may need a return, resolve it before adding it to a parcel. When waiting for another seller, check the storage deadline shown for each item and whether an extension is available.'],
      ['Choose what belongs in the same parcel', 'Select the warehouse items you want to ship together. Check whether your preferred line accepts every item and whether the combined parcel fits the line’s weight and size limits. A smaller second parcel can be useful when one item changes the routes available for the rest.'],
      ['Confirm packing and delivery', 'Review any packaging requests, verify the address and check the quote before payment. If you want to remove bulky retail packaging, decide which boxes you still need for protection or as part of the item. Keep the parcel number after submitting.'],
    ], sources:['packing','order'],
  },
  {
    slug:'sugargoo-rehearsal-shipping',
    title:'Sugargoo rehearsal shipping and parcel measurements',
    summary:'Use pre-shipment simulation when the packed size could change your route.',
    sections:[
      ['Know when measurements matter', 'Consider rehearsal shipping for bulky items, a parcel close to a line’s size limit or a shipment whose quote changes sharply with box dimensions. Check the service description and price in your dashboard for the items you have selected.'],
      ['Tell the warehouse how to pack', 'Choose the items and any packing services you want included in the estimate. Specify which retail boxes should stay when they matter to you. Use the packed weight and dimensions from the simulation to compare eligible routes with the same inputs.'],
      ['Review the final parcel configuration', 'Check that the final parcel includes the same items and packing choices. Adding goods or changing protection after the simulation can change the size and the route options. Review the checkout quote before paying.'],
    ], sources:['estimate','packing'],
  },
  {
    slug:'sugargoo-returns-and-refunds',
    title:'Sugargoo returns and refunds after QC',
    summary:'Document the issue, check the order status and request help before dispatch.',
    sections:[
      ['Check where the item is', 'Open the relevant order and check whether it is awaiting purchase, in domestic transit, in the warehouse or already in an international parcel. The options depend on the status, the seller’s terms and Sugargoo’s after-sales policy. Warehouse QC is the practical point to catch a wrong size or color.'],
      ['Make the issue easy to verify', 'Keep the order number, the selected variant and the QC photo showing the mismatch. Describe the difference in one sentence, such as a size tag that differs from your selected size. Submit the after-sales request through your account and ask whether return freight or other costs apply.'],
      ['Follow the request to resolution', 'Wait for the seller or Sugargoo to confirm the next step before submitting that item for international shipping. Check the status in your account and keep the support conversation and any refund confirmation.'],
    ], sources:['refund','qc'],
  },
  {
    slug:'sugargoo-parcel-tracking',
    title:'How to track a Sugargoo parcel',
    summary:'Find the tracking number in My Parcel and read the carrier timeline.',
    sections:[
      ['Open the correct parcel', 'Sign in to Sugargoo and open My Parcel. Select the shipment and choose Check Logistics. Save the tracking number, selected route and parcel number. Use the parcel number when speaking to Sugargoo and the tracking number when checking a carrier’s updates.'],
      ['Read the last recorded event', 'Look at the event date and location as well as its label. Some routes have a gap between export and the destination carrier’s first scan. Check whether the dashboard identifies a local carrier before assuming a new tracking number refers to a different shipment.'],
      ['Ask for help with the relevant details', 'When an update requests action, follow the instructions in the official carrier or Sugargoo dashboard. If tracking appears stalled beyond the route’s estimate, provide the tracking number and last scan date to support so it can locate the parcel.'],
    ], sources:['tracking','order'],
  },
]

const questions = [
  ['catalog','Where does product search go?','The search submits your keyword to CNFansSP’s product results. Try Jersey to see listings that match it.','sample'],
  ['catalog','What is a Sugargoo spreadsheet?','It is a way to browse seller listings and find links to use with Sugargoo. This catalog gets its product records and photos from CNFansSP.','buyer'],
  ['catalog','Where do category links open?','Each category opens the corresponding CNFansSP collection, such as Shoes or Jersey.','sample'],
  ['catalog','Where does a product card open?','The card opens the item’s detail page on CNFansSP, where you can review its listing and seller link.','sample'],
  ['catalog','Which ID identifies Jersey-60?','The CNFansSP detail page is 6667.html. The original Weidian listing uses itemID=7632511460.','sample'],
  ['ordering','How do I register for Sugargoo?','On the official site, open Sign In, choose Register and follow the email verification instructions.','account'],
  ['ordering','Can I paste a Weidian link into Sugargoo?','Yes. Paste the complete seller product URL, including the itemID, then compare the imported product to the seller listing.','buyer'],
  ['ordering','Can I order from Taobao or 1688?','Copy the full listing URL into Sugargoo’s search. Review the imported options and check whether the item is eligible before submitting.','products'],
  ['ordering','What if the product link will not import?','Check the original listing and confirm the URL opens a specific item. Ask Sugargoo about eligibility or its DIY order process if the link still fails.','diy'],
  ['ordering','How do I confirm the right size?','Read the seller’s measurements for the selected option and compare them with an item you already own. Ask about a warehouse measurement if needed.','qc'],
  ['ordering','What does the first payment cover?','The first payment is for the goods and any seller delivery fee to the warehouse shown on the order.','order'],
  ['warehouse','Where do I find my QC photos?','After receipt at the warehouse, open the relevant Sugargoo order and examine the available inspection photos.','qc'],
  ['warehouse','What should I review in QC photos?','Check the visible color, size tag, quantity and details against the options you ordered. Report discrepancies before parcel submission.','qc'],
  ['warehouse','What if a QC photo is unclear?','Contact Sugargoo with the order number and ask about a retake or an extra view of the specific detail.','qc'],
  ['warehouse','Can I return an item from the warehouse?','Check the after-sales options for the order. Eligibility, deadlines and possible return freight depend on its status and the seller’s terms.','refund'],
  ['warehouse','Can I store one item while waiting for others?','Check the storage deadline for each order in your dashboard and review any extension options before it expires.','packing'],
  ['shipping','Can I combine different sellers’ orders?','Eligible warehouse items can be selected together for one parcel. Check the combined size and the selected route’s restrictions.','packing'],
  ['shipping','What is rehearsal shipping?','It is a pre-shipment simulation that helps you estimate the packed weight, dimensions and shipping cost before submitting the final parcel.','estimate'],
  ['shipping','How do I estimate international shipping?','Use the Sugargoo estimator with your destination and expected packed measurements, then compare eligible routes.','estimate'],
  ['shipping','Why do parcel dimensions affect the quote?','Some routes use a billing weight that takes box volume into account. Compare the billing method and limits shown for each route.','estimate'],
  ['shipping','What does the second payment cover?','The later checkout covers your international parcel and any packaging or optional services shown in the quote.','fees'],
  ['shipping','Where can I find the tracking number?','In My Parcel, select the shipment and choose Check Logistics to view the tracking number and scans.','tracking'],
  ['shipping','Why has tracking stopped updating?','Some routes have time between carrier scans. Check the latest event, and contact Sugargoo with the parcel number if it exceeds the route estimate.','tracking'],
]

const interfaceText = {
  en: ['Guides','Latest FAQs','Latest guides','Read guide','Back to guides','Sources','Catalog','Ordering','Warehouse & QC','Shipping','Independent catalog','Guide content is in English.'],
  zh: ['购物指南','最新常见问题','最新购物指南','阅读指南','返回指南列表','资料来源','商品目录','注册与下单','仓储与质检','国际运输','独立商品目录','指南和常见问题正文使用英语。'],
  de: ['Ratgeber','Neueste Fragen','Neueste Ratgeber','Ratgeber lesen','Zurück zur Übersicht','Quellen','Katalog','Bestellung','Lager und QC','Versand','Unabhängiger Katalog','Die Inhalte sind auf Englisch.'],
  es: ['Guías','Preguntas recientes','Guías recientes','Leer guía','Volver a las guías','Fuentes','Catálogo','Pedidos','Almacén y QC','Envío','Catálogo independiente','El contenido está en inglés.'],
  fr: ['Guides','Dernières questions','Derniers guides','Lire le guide','Retour aux guides','Sources','Catalogue','Commandes','Entrepôt et QC','Expédition','Catalogue indépendant','Le contenu est en anglais.'],
}
const groups = ['catalog','ordering','warehouse','shipping']
const linkTo = (path, lang) => path + (lang === 'en' ? '' : '?lang='+lang)
const refLink = (key) => {
  const [label, url] = references[key]
  return '<a href="'+esc(url)+'">'+esc(label)+'</a>'
}
const editorialCss = `
.brand img{display:block;width:124px;height:auto;max-height:36px;object-fit:contain}.bar nav{gap:16px;flex-wrap:wrap}.editorial{margin:27px auto 32px;max-width:850px}.editorial h1{font-size:clamp(2rem,6vw,3.35rem);max-width:none}.editorial h2{font-size:1.3rem;line-height:1.2;margin:20px 0 7px}.editorial p{margin:0 0 12px}.editorial a,.more{color:#205c45;text-decoration:underline;text-underline-offset:3px}.guide-card,.faq-row{display:block;background:#fff;border:1px solid #dae6dd;border-radius:10px;padding:10px 13px}.faq-row+ .faq-row,.guide-card+ .guide-card{margin-top:5px}.faq-row summary{cursor:pointer;font-weight:650;min-height:24px}.faq-row p{margin:7px 0 4px}.guide-card strong{display:block;line-height:1.25}.guide-card small{display:block;margin-top:4px;font-size:14px;color:#365b4d}.guide-list{margin-top:16px}.home-editorial{display:grid;grid-template-columns:1fr 1fr;gap:16px}.home-editorial .more{display:inline-block;margin-top:9px;font-weight:650}.source-list{margin:0;padding-left:19px}.source-list li+li{margin-top:3px}.language-note{color:#486259;font-size:14px}.editorial .lede{color:#35584a}.back{font-weight:700}.group-nav{display:flex;flex-wrap:wrap;gap:5px 15px;padding:4px 0}.group-nav a{font-size:14px}
@media(max-width:580px){.brand img{width:103px}.bar nav{gap:8px 14px;font-size:14px}.editorial{margin:18px auto 24px}.editorial h1{letter-spacing:-.035em}.editorial h2{margin-top:14px}.home-editorial{grid-template-columns:1fr;gap:15px}.guide-card,.faq-row{padding:8px 10px}.editorial .guide-card small{font-size:13px}}
`
function shell(lang, title, body, description = '') {
  const [language,sheet,categories,register,,,,,,,,,,,source] = languages[lang]
  const [guide,,,,,,,,,,independent] = interfaceText[lang]
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="${esc(description)}"><link rel="icon" href="${sugar}favicon.ico"><title>${esc(title)} · Sugargoo</title><style>${css}${editorialCss}</style></head><body>
<header><div class="wrap bar"><a class="brand" href="${linkTo('/',lang)}" aria-label="Sugargoo ${sheet}"><img src="${sugar}assets/logo-2-black-59f3c1ae.png" alt="Sugargoo"></a><nav aria-label="${sheet}"><a href="${linkTo('/',lang)}">${sheet}</a><a href="${linkTo('/categories/',lang)}">${categories}</a><a href="${linkTo('/faq/',lang)}">FAQ</a><a href="${linkTo('/guides/',lang)}">${guide}</a></nav><select aria-label="Language / ${language}" onchange="const next=new URL(location.href);if(this.value==='en'){next.searchParams.delete('lang')}else{next.searchParams.set('lang',this.value)}location.assign(next)"><option value="en" ${lang==='en'?'selected':''}>English</option>${Object.entries(languages).filter(([code])=>code!=='en').map(([code, values])=>`<option value="${code}" ${code === lang ? 'selected' : ''}>${values[0]}</option>`).join('')}</select><a class="button register" href="${sugar}">${register}</a></div></header>
${body}<footer><div class="wrap">${independent} · <a href="${origin}/">${source}</a></div></footer></body></html>`
}
function categoryCards(lang, data) {
  return categoryNames.map((name,index) => {
    const href = data.categories.get(name)
    return href ? '<a href="'+esc(href)+'">'+esc(translations[lang]?.[index] || name)+'</a>' : ''
  }).join('')
}
function faqCard(question) {
  const [,title,answer,reference] = question
  return `<details class="faq-row" lang="en"><summary>${esc(title)}</summary><p>${esc(answer)} ${refLink(reference)}</p></details>`
}
function guideCard(guide, lang, showSummary) {
  return `<a class="guide-card" href="${linkTo('/guides/'+guide.slug+'/',lang)}" lang="en"><strong>${esc(guide.title)}</strong>${showSummary ? '<small>'+esc(guide.summary)+'</small>' : ''}</a>`
}
function homeEditorial(lang) {
  const [guidesLabel,faqTitle,guidesTitle] = interfaceText[lang]
  return `<section class="section home-editorial"><div><h2>${faqTitle}</h2>${questions.slice(0,3).map(faqCard).join('')}<a class="more" href="${linkTo('/faq/',lang)}">FAQ</a></div>
<div><h2>${guidesTitle}</h2>${guides.slice(0,3).map(guide => guideCard(guide,lang,true)).join('')}<a class="more" href="${linkTo('/guides/',lang)}">${guidesLabel}</a></div></section>`
}
function editorialPage(path, lang) {
  const [guidesLabel,,, ,back,sources,...other] = interfaceText[lang]
  const note = lang === 'en' ? '' : '<p class="language-note">'+other[5]+'</p>'
  if (path === '/faq/') {
    const nav = groups.map((group,i) => '<a href="#'+group+'">'+other[i]+'</a>').join('')
    const body = groups.map((group,i) => `<section id="${group}"><h2>${other[i]}</h2>${questions.filter(q=>q[0]===group).map(faqCard).join('')}</section>`).join('')
    return shell(lang, 'FAQ', `<main class="wrap editorial"><h1>FAQ</h1>${note}<nav class="group-nav" aria-label="FAQ">${nav}</nav>${body}</main>`)
  }
  if (path === '/guides/') {
    const body = guides.map(guide=>guideCard(guide,lang,true)).join('')
    return shell(lang,guidesLabel,`<main class="wrap editorial"><h1>${guidesLabel}</h1>${note}<div class="guide-list">${body}</div></main>`)
  }
  const guide = guides.find(item => path === '/guides/'+item.slug+'/')
  if (!guide) return null
  const sections = guide.sections.map(([title,copy])=>`<section><h2>${esc(title)}</h2><p>${esc(copy)}</p></section>`).join('')
  return shell(lang,guide.title,`<main class="wrap editorial"><a class="back" href="${linkTo('/guides/',lang)}">${back}</a>${note}<article lang="en"><h1>${esc(guide.title)}</h1><p class="lede">${esc(guide.summary)}</p>${sections}</article><h2>${sources}</h2><ul class="source-list">${guide.sources.map(key=>'<li>'+refLink(key)+'</li>').join('')}</ul></main>`,guide.summary)
}
