const page = "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<meta name=\"robots\" content=\"noindex,nofollow\">\n<link rel=\"icon\" href=\"https://assets.cssbuy.com/icon/css_192.png\">\n<title>CSSBuy Spreadsheet</title>\n<style>\n:root{font-family:Inter,system-ui,sans-serif;color:#142431;background:#f5f7f8;--navy:#122a39;--green:#bdf485;--line:#dbe4e8}*{box-sizing:border-box}body{margin:0}a{color:inherit;text-decoration:none}a:hover{text-decoration:underline}a:focus-visible,button:focus-visible,select:focus-visible,input:focus-visible{outline:3px solid #1b82ad;outline-offset:3px}header{background:#fff;border-bottom:1px solid var(--line)}.wrap{width:min(1140px,calc(100% - 40px));margin:auto}.bar{min-height:72px;display:flex;align-items:center;justify-content:space-between;gap:18px;flex-wrap:wrap;padding-block:12px}.brand{font-weight:900;letter-spacing:-.04em;font-size:24px}.brand b{color:#397b35}nav,.actions{display:flex;align-items:center;gap:20px;flex-wrap:wrap}nav a{font-size:15px;font-weight:650}.button,button,select{display:inline-flex;align-items:center;justify-content:center;font:inherit;font-weight:700;border-radius:8px;border:1px solid var(--line);background:#fff;padding:10px 15px;color:#132632;cursor:pointer}.accent{background:var(--green);border-color:transparent}.hero{background:var(--navy);color:white;padding:76px 0 70px}.hero .wrap{display:grid;grid-template-columns:1.6fr .85fr;gap:64px;align-items:center}h1{font-size:clamp(44px,7vw,83px);letter-spacing:-.072em;line-height:.97;margin:0;max-width:720px}h1 span{color:var(--green);display:block}.hero p{font-size:18px;line-height:1.6;color:#c9d9e2;margin:22px 0;max-width:530px}form{display:flex;gap:8px;padding:7px;border-radius:12px;background:white;max-width:570px}input{font:inherit;border:0;padding:8px;min-width:0;flex:1}.sample{background:#1b3949;border:1px solid #41616e;border-radius:18px;padding:26px}.sample h2{margin:0;font-size:28px}.sample .actions{gap:10px}.sample p{font-size:15px;margin:12px 0 22px}.content{padding:42px 0 50px}section+section{margin-top:38px}h2{margin:0 0 16px;letter-spacing:-.036em;font-size:30px}.categories,.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(135px,1fr));gap:12px}.category,.card,.state{background:#fff;border:1px solid var(--line);border-radius:12px;padding:16px;font-weight:700}.category:hover,.card:hover{border-color:#509b56;background:#f5fbef}.cards{grid-template-columns:repeat(auto-fit,minmax(190px,1fr))}.card img{width:100%;aspect-ratio:1.2;object-fit:contain;margin-bottom:9px}.section-head{display:flex;justify-content:space-between;gap:10px;align-items:baseline;flex-wrap:wrap}.state{font-weight:400;color:#435763}.state a{text-decoration:underline}.state[hidden]{display:none}details{background:white;padding:15px 18px;border:1px solid var(--line);border-radius:8px;margin-bottom:8px}summary{cursor:pointer;font-weight:700}details p{margin-bottom:0;line-height:1.6}footer{padding:24px 0;border-top:1px solid var(--line)}@media(max-width:720px){.hero{padding:43px 0}.hero .wrap{grid-template-columns:1fr;gap:26px}.bar nav{order:3;width:100%;gap:16px}.wrap{width:calc(100% - 28px)}}\n[hidden]{display:none!important}.brand img{display:block;width:124px;height:38px;object-fit:contain;object-position:left}.editorial-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.editorial-card{border:1px solid var(--line);background:#fff;border-radius:10px;font-weight:700;display:flex;align-items:center;min-height:66px;padding:12px 14px}.content>h1,.editorial-page h1{font-size:clamp(34px,6vw,62px);line-height:1.07;margin:0 0 23px}.editorial-page{max-width:850px}.editorial-page>h1:not(:first-child){margin-top:18px}.editorial-page h1 span{display:inline;color:inherit}.editorial-page details{padding:10px 12px;margin-bottom:5px}.editorial-page details a,.references a{color:#1a643d;text-decoration:underline}.editorial-page details a{display:block;margin-top:9px}.editorial-page details{scroll-margin-top:14px}.guide-steps section{margin:0 0 13px;padding:16px;background:#fff;border:1px solid var(--line);border-radius:10px}.guide-steps h2,.references h2{font-size:21px;margin-bottom:6px}.guide-steps p{margin:0;line-height:1.55}.references{margin-top:20px}.references ul{margin:0;padding-left:22px}.references li{margin-bottom:6px}.content>.sample{background:#e0eaef;margin-block:16px;color:#152a38}.content>.sample p{color:#253f4b}.content>form{border:1px solid var(--line)}.locale-note{font-size:14px;color:#435763;margin-top:14px}@media(max-width:720px){.editorial-grid{grid-template-columns:1fr;gap:6px}.editorial-card{min-height:47px;padding:9px 12px}.editorial-page details{font-size:15px}.content{padding-block:24px}.hero .sample{padding:17px}.actions{gap:8px}.brand img{width:91px}.hero input{width:0}.card img{aspect-ratio:1.6}.cards{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}}\n</style>\n</head>\n<body>\n<header><div class=\"wrap bar\">\n<a class=\"brand\" href=\"/\" aria-label=\"CSSBuy Spreadsheet\"><img src=\"https://assets.cssbuy.com/static/icon/logo.svg\" alt=\"CSSBUY\" width=\"124\" height=\"38\"></a>\n<nav aria-label=\"Main\"><a href=\"/spreadsheet/\" data-t=\"catalog\">Spreadsheet</a><a href=\"/categories/\" data-t=\"categories\">Categories</a><a href=\"/faq/\" data-t=\"faq\">FAQ</a><a href=\"/guides/\" data-t=\"guides\">Guides</a></nav>\n<div class=\"actions\"><select id=\"language\" aria-label=\"Language\"><option value=\"en\">English</option><option value=\"zh\">简体中文</option><option value=\"es\">Español</option><option value=\"de\">Deutsch</option></select><a class=\"button accent\" href=\"https://www.cssbuy.com/login/register?pageType=create\" data-t=\"register\">Register</a></div>\n</div></header>\n<main>\n<div class=\"hero\"><div class=\"wrap\">\n<div><h1>CSSBuy <span data-t=\"catalog\">Spreadsheet</span></h1><p data-t=\"intro\">Browse the CNFansSP catalog and open seller listings before ordering with CSSBuy.</p>\n<form id=\"search\" action=\"https://www.cnfanssp.com/search.html\" method=\"get\" role=\"search\"><input type=\"search\" id=\"keyword\" name=\"keywords\" required placeholder=\"Search for a product\" aria-label=\"Search for a product\"><input type=\"hidden\" name=\"channelid\" value=\"2\"><button class=\"accent\" data-t=\"search\">Search</button></form>\n</div>\n<aside class=\"sample\"><h2 data-t=\"sample\">Example listing</h2><p><span data-t=\"item\">Weidian item ID</span> · 7632511460</p><div class=\"actions\"><a class=\"button\" href=\"https://www.cnfanssp.com/AllProducts/6667.html\" data-t=\"details\">Product &amp; QC</a><a class=\"button accent\" href=\"https://www.cssbuy.com/shop/goodsDetail?type=micro&amp;id=7632511460\" data-t=\"buy\">Open in CSSBuy</a></div></aside>\n</div></div>\n<div class=\"wrap content\">\n<section id=\"categories\"><h2 data-t=\"categories\">Categories</h2><div class=\"categories\">\n<a class=\"category\" href=\"https://www.cnfanssp.com/shoes/\" data-t=\"shoes\">Shoes</a><a class=\"category\" href=\"https://www.cnfanssp.com/jackets/\" data-t=\"jackets\">Jackets</a><a class=\"category\" href=\"https://www.cnfanssp.com/jersey/\" data-t=\"jersey\">Jerseys</a><a class=\"category\" href=\"https://www.cnfanssp.com/accessories/\" data-t=\"accessories\">Accessories</a><a class=\"category\" href=\"https://www.cnfanssp.com/other-stuff/\" data-t=\"other\">Other finds</a>\n</div></section>\n<section id=\"catalog\"><div class=\"section-head\"><h2 data-t=\"latest\">Latest listings</h2><a href=\"https://www.cnfanssp.com/AllProducts/\" data-t=\"all\">View all on CNFansSP</a></div><div id=\"cards\" class=\"cards\"></div><div class=\"state\" id=\"status\" role=\"status\"><span id=\"status-text\" data-t=\"loading\">Loading CNFansSP listings…</span> <a href=\"https://www.cnfanssp.com/AllProducts/\" data-t=\"all\">View all on CNFansSP</a></div></section>\n<section id=\"faq\"><h2 data-t=\"faq\">FAQ</h2><details><summary data-t=\"q1\">Where do the listings and photos come from?</summary><p data-t=\"a1\">The catalog loads current listings and product photos from CNFansSP. Open a listing there for its details and any available QC photos.</p></details><details><summary data-t=\"q2\">Where do I order?</summary><p data-t=\"a2\">Use the CSSBuy link and sign in to check the seller and available options before ordering.</p></details></section>\n</div>\n</main>\n<footer><div class=\"wrap\"><a href=\"https://cnfanssp.com\" data-t=\"source\">Catalog source · CNFansSP</a></div></footer>\n<script src=\"/app.js\" defer></script>\n</body>\n</html>\n";
const script = "const english = Object.fromEntries([...document.querySelectorAll('[data-t]')].map(node => [node.dataset.t, node.textContent.trim()]));\nconst keys = 'catalog categories faq register intro search sample item details buy shoes jackets jersey accessories other latest all loading q1 a1 q2 a2 source unavailable placeholder language'.split(' ');\nconst translations = {\n  en: {...english, unavailable:'The live catalog is temporarily unavailable.', placeholder:'Search for a product', language:'Language'},\n  zh: '商品目录|分类|常见问题|注册|浏览 CNFansSP 商品目录，查看卖家商品后可前往 CSSBuy 下单。|搜索|示例商品|微店商品编号|商品详情与质检|在 CSSBuy 打开|鞋类|夹克|球衣|配饰|其他商品|最新商品|前往 CNFansSP 查看全部|正在读取 CNFansSP 商品…|商品和图片来自哪里？|目录直接读取 CNFansSP 的商品和图片。打开主站详情即可查看商品信息和已有的质检图。|在哪里下单？|打开 CSSBuy 并登录，核对卖家和可选规格后下单。|目录来源 · CNFansSP|主站商品暂时无法读取。|输入商品关键词|语言',\n  es: 'Catálogo|Categorías|Preguntas frecuentes|Registrarse|Explora el catálogo de CNFansSP y revisa los anuncios antes de comprar en CSSBuy.|Buscar|Producto de ejemplo|ID de Weidian|Producto y control de calidad|Abrir en CSSBuy|Calzado|Chaquetas|Camisetas deportivas|Accesorios|Otros productos|Últimos productos|Ver todo en CNFansSP|Cargando el catálogo de CNFansSP…|¿De dónde vienen los productos y las fotos?|Los productos y las fotos se cargan desde CNFansSP. Abre la ficha para consultar sus detalles y las fotos de control disponibles.|¿Dónde hago el pedido?|Abre CSSBuy e inicia sesión para comprobar el vendedor y las opciones antes de comprar.|Fuente del catálogo · CNFansSP|El catálogo no está disponible temporalmente.|Buscar un producto|Idioma',\n  de: 'Produktkatalog|Kategorien|Häufige Fragen|Registrieren|Durchsuche den CNFansSP-Katalog und prüfe die Angebote vor der Bestellung bei CSSBuy.|Suchen|Beispielartikel|Weidian-Artikelnummer|Produktdetails und Qualitätsprüfung|Bei CSSBuy öffnen|Schuhe|Jacken|Trikots|Accessoires|Weitere Artikel|Neueste Produkte|Alle bei CNFansSP ansehen|CNFansSP-Katalog wird geladen…|Woher stammen die Artikel und Fotos?|Artikel und Fotos werden von CNFansSP geladen. Öffne das Angebot für Details und verfügbare Prüffotos.|Wo bestelle ich?|Öffne CSSBuy und melde dich an, um Verkäufer und Varianten vor der Bestellung zu prüfen.|Katalogquelle · CNFansSP|Der Katalog ist vorübergehend nicht verfügbar.|Produkt suchen|Sprache'\n};\nfor (const language of ['zh','es','de']) {\n  const values = translations[language].split('|');\n  translations[language] = Object.fromEntries(keys.map((key, index) => [key, values[index]]));\n}\nconst extras = {\n  en: ['Guides','Latest FAQ','All questions','Latest guides','All guides','Read guide','Sources'],\n  zh: ['指南','最新常见问题','全部问题','最新指南','全部指南','阅读指南','资料来源'],\n  es: ['Guías','Preguntas recientes','Todas las preguntas','Guías recientes','Todas las guías','Leer guía','Fuentes'],\n  de: ['Anleitungen','Neueste Fragen','Alle Fragen','Neueste Anleitungen','Alle Anleitungen','Anleitung lesen','Quellen']\n};\nconst extraKeys = ['guides','recentFaq','allFaq','recentGuides','allGuides','readGuide','sources'];\nfor (const [language, values] of Object.entries(extras)) {\n  values.forEach((value, index) => { translations[language][extraKeys[index]] = value; });\n}\nconst navigation = {en:'Main navigation', zh:'主导航', es:'Navegación principal', de:'Hauptnavigation'};\nconst catalogLabels = {\n  'jersey':['球衣','Camiseta deportiva','Trikot'],\n  'shoes':['鞋类','Calzado','Schuhe'],\n  'sweatshirts':['卫衣','Sudadera','Sweatshirt'],\n  'other stuff':['其他商品','Otros artículos','Weitere Artikel'],\n  'electronics':['电子产品','Electrónica','Elektronik'],\n  'shorts':['短裤','Pantalón corto','Kurze Hose'],\n  'pants/shorts':['裤装与短裤','Pantalones y pantalones cortos','Hosen und Shorts'],\n  't-shirts':['T 恤','Camiseta','T-Shirt'],\n  'jackets':['夹克','Chaqueta','Jacke'],\n  'headwear':['帽饰','Gorras y sombreros','Kopfbedeckung'],\n  'accessories':['配饰','Accesorios','Zubehör'],\n  'short sets':['短款套装','Conjuntos cortos','Kurze Sets']\n};\nfunction catalogTitle(title, language) {\n  const label = title.match(/^(.+?)([- ]+\\d+)$/);\n  const translated = label && catalogLabels[label[1].toLowerCase()]?.[['zh','es','de'].indexOf(language)];\n  return translated ? translated + label[2] : title;\n}\nconst menu = document.querySelector('#language');\nconst input = document.querySelector('#keyword');\nconst status = document.querySelector('#status');\nconst message = document.querySelector('#status-text');\nfunction renderLanguage(language) {\n  const copy = translations[language];\n  document.documentElement.lang = language === 'zh' ? 'zh-CN' : language;\n\n  document.querySelectorAll('[data-t]').forEach(node => { node.textContent = copy[node.dataset.t]; });\n  document.querySelectorAll('[data-editorial]').forEach(node => { node.hidden = node.dataset.editorial !== language; });\n  if (input) {\n    input.placeholder = copy.placeholder;\n    input.setAttribute('aria-label', copy.placeholder);\n  }\n  menu.setAttribute('aria-label', copy.language);\n  document.querySelector('header nav').setAttribute('aria-label', navigation[language]);\n  document.querySelectorAll('[data-catalog-title]').forEach(node => {\n    node.textContent = catalogTitle(node.dataset.catalogTitle, language);\n  });\n  const heading = document.querySelector('main h1');\n  const pageName = heading?.querySelector('[data-editorial]:not([hidden])')?.textContent\n    ?? copy[heading?.dataset.t]\n    ?? copy.catalog;\n  document.title = pageName + ' · CSSBuy';\n  document.querySelector('header .brand').setAttribute('aria-label', 'CSSBuy · ' + copy.catalog);\n}\nlet preferred;\ntry { preferred = localStorage.getItem('language'); } catch {}\nmenu.value = Object.hasOwn(translations, preferred) ? preferred : 'en';\nrenderLanguage(menu.value);\nmenu.addEventListener('change', () => {\n  renderLanguage(menu.value);\n  try { localStorage.setItem('language', menu.value); } catch {}\n});\nasync function loadListings() {\n  try {\n    const response = await fetch('/catalog.json');\n    if (!response.ok) throw new Error('Catalog unavailable');\n    const {items} = await response.json();\n    if (!items.length) throw new Error('Empty catalog');\n    document.querySelector('#cards').replaceChildren(...items.map(item => {\n      const link = document.createElement('a');\n      link.className = 'card';\n      link.href = item.href;\n      if (item.image) {\n        const image = document.createElement('img');\n        image.alt = '';\n        image.loading = 'lazy';\n        image.src = item.image;\n        image.addEventListener('error', () => image.remove());\n        link.append(image);\n      }\n      const title = document.createElement('span');\n      title.dataset.catalogTitle = item.title;\n      title.textContent = catalogTitle(item.title, menu.value);\n      link.append(title);\n      return link;\n    }));\n    status.hidden = true;\n  } catch {\n    message.dataset.t = 'unavailable';\n    renderLanguage(menu.value);\n  }\n}\nif (status) loadListings();\nfunction openQuestion() {\n  const hash = location.hash;\n  if (!/^#question-\\d+$/.test(hash)) return;\n  const question = document.getElementById(hash.slice(1));\n  if (question) question.open = true;\n}\nopenQuestion();\nwindow.addEventListener('hashchange', openQuestion);\n";
// The first three entries follow the display order for the homepage.
export const cssGuides = {
  tracking: {
    en: ['CSSBuy tracking: warehouse dispatch and carrier scans','Open the outbound parcel in CSSBuy. Copy its tracking number and carrier name. A seller’s Chinese tracking number only covers the shipment to the warehouse.','Compare the latest carrier scan with the parcel’s dispatch status. An electronic label can appear before the carrier receives the package. After a handoff, look for a local tracking number in the carrier record.','If movement stalls, report the CSSBuy parcel reference, last scan and tracking number in one inquiry. Ask whether the parcel awaits pickup, handoff or a response to an exception.'],
    zh: ['CSSBuy 物流查询：出库、承运商与末端单号','在 CSSBuy 打开出库包裹，复制运单号及承运商。卖家国内单号只覆盖到仓库的运输。','把最近一次扫描和包裹出库状态对照。电子面单可能早于实物交接。若已转交，查看承运商记录中是否有末端单号。','物流停滞时，在同一工单中注明 CSSBuy 包裹编号、最后扫描及运单号，询问是否在等揽收、交接或异常处理。'],
    es: ['Seguimiento de CSSBuy: salida y escaneos del transportista','Abre el paquete saliente en CSSBuy y copia el número de seguimiento y el nombre del transportista. El número del vendedor solo cubre el trayecto al almacén.','Compara el último escaneo con el estado de salida. La etiqueta puede aparecer antes de que el transportista reciba el paquete. Tras un traspaso, busca el número del transportista local.','Si se detiene, adjunta la referencia de CSSBuy, el último escaneo y el número de seguimiento a una consulta. Pregunta si falta la recogida, el traspaso o la gestión de una incidencia.'],
    de: ['CSSBuy-Sendungsverfolgung: Lagerausgang und Scans','Öffne das ausgehende Paket in CSSBuy und kopiere Sendungsnummer und Frachtführer. Die Nummer des Verkäufers gilt nur bis zum Lager.','Vergleiche den letzten Scan mit dem Versandstatus. Ein Etikett kann schon vor der Übergabe erscheinen. Suche nach der Übergabe in der Verfolgung nach einer örtlichen Sendungsnummer.','Bei Stillstand nenne CSSBuy-Paketreferenz, letzten Scan und Sendungsnummer in einer Anfrage. Frage nach Abholung, Übergabe oder einer offenen Störung.']
  },
  coupons: {
    en: ['CSSBuy coupons: check the savings at parcel checkout','Open the offer in your CSSBuy account and identify which purchase or parcel charges it covers. Record any route restriction, minimum spend and expiry.','Apply it to the actual parcel and compare the amount due with and without the offer. Keep the destination, packaging and insurance selections identical for this comparison.','If the discount requires another shipping line, compare both complete quotes separately. Include the line restrictions and any added services before deciding.'],
    zh: ['CSSBuy 优惠券：如何核对结算时的实际优惠','打开账户里的优惠，确认能抵扣商品费用还是包裹费用，并查看适用线路、门槛和有效期。','在实际包裹结算页试用，对比使用前后的应付金额。比较时保持目的地、包装和保险选项一致。','如果优惠要求改选线路，分别比较两个完整报价，同时核对线路限制和附加服务后再决定。'],
    es: ['Cupones de CSSBuy: comprueba el ahorro al pagar el envío','Abre la oferta en tu cuenta de CSSBuy e identifica los cargos de compra o envío que cubre. Anota las rutas admitidas, el mínimo y la caducidad.','Aplica la oferta al envío real y compara el total con cupón y sin él. Mantén iguales el destino, el embalaje y el seguro.','Si exige otra ruta, compara los dos presupuestos completos. Considera las restricciones de la ruta y cualquier servicio adicional.'],
    de: ['CSSBuy-Gutscheine: Ersparnis beim Paketversand prüfen','Öffne das Angebot im CSSBuy-Konto und prüfe, welche Kauf- oder Paketkosten es abdeckt. Notiere Versandlinien, Mindestbetrag und Ablaufdatum.','Wende den Gutschein auf das tatsächliche Paket an und vergleiche den Zahlbetrag mit und ohne Rabatt. Lass Ziel, Verpackung und Versicherung gleich.','Benötigt der Rabatt eine andere Versandlinie, vergleiche beide vollständigen Angebote. Berücksichtige die Linienbeschränkungen und Zusatzleistungen.']
  },
  returns: {
    en: ['CSSBuy after-sales: request a return or exchange from the warehouse','Use the CSSBuy order record while the item is still in the warehouse. Check its selected variant against the photo of the size label, colour or part that differs.','Provide the order reference, the photo and the requested solution. Ask whether the seller will accept the return or exchange, what it costs and which deadline applies to your order.','Check the warehouse status before submitting your parcel. If the seller sends a replacement, compare its own inspection photos before adding it to an outbound shipment.'],
    zh: ['CSSBuy 售后：仓库商品怎么退换','趁商品仍在仓库时打开 CSSBuy 订单记录，把已选规格与尺码标、颜色或存在差异的部位照片对照。','提供订单号、照片和希望的处理方式，确认卖家是否接受退换、需要支付什么费用以及订单适用的期限。','提交包裹前查看库内状态。如果卖家换发新商品，核对新商品的质检图后再合箱。'],
    es: ['Posventa de CSSBuy: devuelve o cambia un artículo del almacén','Abre el pedido mientras el artículo siga almacenado. Compara la variante elegida con la foto de la talla, el color o la pieza que difiere.','Envía el número de pedido, la foto y la solución que solicitas. Pregunta si el vendedor acepta el trámite, cuánto cuesta y qué plazo corresponde a tu pedido.','Comprueba el estado en el almacén antes de enviar el paquete. Si llega un reemplazo, compara sus propias fotos de inspección antes de incluirlo.'],
    de: ['CSSBuy-Kundendienst: Rückgabe oder Umtausch aus dem Lager','Öffne die Bestellung, solange der Artikel im Lager liegt. Vergleiche die bestellte Variante mit dem Foto des Größenetiketts, der Farbe oder des abweichenden Teils.','Nenne Bestellnummer, Foto und gewünschte Lösung. Kläre, ob der Verkäufer Rückgabe oder Umtausch akzeptiert und welche Kosten und Fristen gelten.','Prüfe den Lagerstatus vor dem Paketversand. Bei einem Ersatzartikel prüfst du dessen eigene Kontrollfotos, bevor du ihn zum Versand hinzufügst.']
  },
  shipping: {
    en: ['CSSBuy shipping calculator: compare weight, volume and routes','Open the official calculator. Enter the destination, gross weight and outside dimensions of the packed parcel. Treat the result as an estimate until the warehouse measures it.','Compare the same parcel across compatible lines. Some routes use dimensional weight, so check the formula or billable weight shown for each option before comparing prices.','Recalculate after rehearsal or packing. If removing a retail box or compressing suitable clothing changes the parcel size, compare the new quote and the protection the item needs.'],
    zh: ['CSSBuy 运费计算器：对比重量、体积和线路','打开官方运费计算器，填写目的地、包装后的毛重和外箱尺寸。仓库实测前，把结果当作预估。','用同一个包裹对比可用线路。部分线路按体积重计价，比较价格前先看各方案的计算方式或计费重量。','试打包或正式打包后重新计算。若移除零售盒或压缩合适的衣物会改变外箱尺寸，将新报价与所需保护一起比较。'],
    es: ['Calculadora de envío de CSSBuy: peso, volumen y rutas','Abre la calculadora oficial e introduce destino, peso bruto y medidas exteriores del paquete. Considera provisional el cálculo hasta que el almacén mida el paquete.','Compara el mismo paquete en rutas compatibles. Algunas cobran por peso volumétrico: verifica cómo se calcula o qué peso facturable indica cada ruta.','Repite el cálculo después del preembalaje o embalaje. Si quitar una caja comercial o comprimir prendas adecuadas cambia las medidas, compara la nueva tarifa y la protección necesaria.'],
    de: ['CSSBuy-Versandkostenrechner: Gewicht, Volumen und Versandlinien','Öffne den offiziellen Rechner und gib Ziel, Bruttogewicht und Außenmaße des verpackten Pakets ein. Bis zur Lagermessung ist das Ergebnis eine Schätzung.','Vergleiche dasselbe Paket auf geeigneten Versandlinien. Manche rechnen nach Volumengewicht ab. Prüfe die Berechnung oder das angezeigte Abrechnungsgewicht vor dem Preisvergleich.','Rechne nach dem Probe- oder Endverpacken erneut. Ändert das Entfernen eines Verkaufskartons oder Komprimieren geeigneter Kleidung die Maße, vergleiche den neuen Preis und den nötigen Schutz.']
  },
  qc: {
    en: ['CSSBuy QC photos: check an item before international shipping','Use reference photos from the exact seller listing to decide what to inspect. Match the color and size first because shared product images can cover several variants.','For your own CSSBuy order or forwarded item, open its warehouse record and check which inspection images or photo options are available. Compare the label, accessories and visible condition with your selected item.','If a photo is missing, request the view you need using the warehouse reference. For a garment measurement, identify the start and end points, and check the seller’s size chart against the photo.'],
    zh: ['CSSBuy 质检图：国际发货前怎么看','先用同一卖家商品的参考图列出检查项。优先核对颜色和尺码，因为同一张封面可能对应多个规格。','自己的代购或转运商品入库后，打开 CSSBuy 库内记录，查看质检图和可选拍照服务。核对标签、配件及外观是否符合所选商品。','缺少照片时，带上仓库商品编号说明需要的角度。测量衣物时写明测量起止点，再把照片和卖家尺码表对照。'],
    es: ['Fotos de control de CSSBuy: revisa tu artículo antes del envío internacional','Usa fotos de referencia del anuncio exacto para decidir qué revisar. Comprueba primero talla y color: una foto comercial puede servir para varias variantes.','Abre la ficha de almacén de tu pedido de CSSBuy o del artículo reexpedido. Revisa las fotos u opciones de inspección disponibles y compara etiqueta, accesorios y estado con lo que elegiste.','Si falta una imagen, indica la referencia de almacén y el ángulo concreto. Para una prenda, especifica dónde empezar y terminar la medición y compárala con la tabla del vendedor.'],
    de: ['CSSBuy-Prüffotos: Artikel vor dem internationalen Versand kontrollieren','Nutze Referenzbilder des genauen Verkäuferangebots für deine Prüfpunkte. Gleiche zuerst Farbe und Größe ab, weil Verkäuferbilder mehrere Varianten zeigen können.','Öffne den Lagereintrag deiner CSSBuy-Bestellung oder deines weitergeleiteten Artikels. Prüfe verfügbare Bilder und Fotooptionen und vergleiche Etikett, Zubehör und sichtbaren Zustand.','Fehlt ein Bild, nenne die Lagerreferenz und den gewünschten Blickwinkel. Benenne bei Kleidung die Messpunkte und vergleiche das Foto mit der Größentabelle des Verkäufers.']
  },
  weidian: {
    en: ['CSSBuy Weidian links: convert and verify the item ID','Copy the original Weidian URL and keep its itemID parameter. In CSSBuy desktop links, the Weidian platform is marked as type=micro, and id is the number from the seller URL.','For the sample, the seller ID is 7632511460. The CNFansSP catalog identifies the same listing with detail page 6667. Paste the original seller link into CSSBuy if the direct link fails.','Check the seller image, price and options after import. If no variant appears, verify that the seller has stock and ask about a manually submitted order before purchasing.'],
    zh: ['CSSBuy 微店购买链接：转换并核对商品编号','复制微店原链接并保留 itemID 参数。CSSBuy 桌面端用 type=micro 标识微店，id 填卖家链接里的商品编号。','示例的卖家编号是 7632511460，对应 CNFansSP 详情页 6667。如果直达链接未打开商品，在 CSSBuy 粘贴微店原链接再查。','导入后比对卖家图片、价格和规格。若没有可选规格，先确认卖家是否有货，再咨询能否手动提交。'],
    es: ['Enlaces de Weidian en CSSBuy: convierte y verifica el identificador','Copia el enlace original de Weidian con el parámetro itemID. En CSSBuy para ordenador, type=micro indica Weidian y el campo id contiene el número del enlace del vendedor.','En el ejemplo, el identificador es 7632511460 y corresponde a la ficha 6667 de CNFansSP. Si falla el enlace directo, pega en CSSBuy el enlace original del vendedor.','Tras importarlo, compara la foto, el precio y las variantes. Si no se muestran opciones, confirma que el vendedor tenga existencias y consulta el pedido manual antes de pagar.'],
    de: ['Weidian-Links in CSSBuy: Artikelnummer umwandeln und prüfen','Kopiere die Weidian-Adresse mit dem Parameter itemID. Bei CSSBuy am Computer kennzeichnet type=micro den Marktplatz Weidian. Das Feld id enthält die Nummer aus dem Verkäuferlink.','Im Beispiel lautet die Verkäufernummer 7632511460. Bei CNFansSP gehört dazu die Detailseite 6667. Falls der Direktlink scheitert, füge den Verkäuferlink in CSSBuy ein.','Vergleiche nach dem Import Verkäuferbild, Preis und Varianten. Fehlt die Auswahl, prüfe den Bestand beim Verkäufer und erkundige dich vor der Zahlung nach einer manuellen Bestellung.']
  },
  order: {
    en: ['How to order on CSSBuy: from seller link to parcel','Register at CSSBuy and paste the original seller URL. Compare the product, variant and quantity with the source listing. Record the product cost and domestic shipping shown in the order.','After the warehouse records receipt, inspect the images for your own item and resolve discrepancies with the order before shipping. Record the warehouse reference when contacting support.','Submit an outbound parcel only after reviewing the packing options, international quote and delivery address. Keep separate references for the item order and the parcel.'],
    zh: ['CSSBuy 下单教程：从卖家链接到国际包裹','在 CSSBuy 注册并粘贴卖家原链接。对照来源商品的标题、规格和数量，记录下单页商品费和境内运费。','仓库登记收货后，查看自己商品的照片，有差异先在订单中处理。联系支持时带上仓库商品编号。','确认包装选项、国际运费报价和收货地址后，再提交出库包裹，分别保存商品订单号和包裹号。'],
    es: ['Cómo comprar en CSSBuy: del enlace del vendedor al paquete','Regístrate en CSSBuy y pega la dirección del vendedor. Compara el artículo, la variante y la cantidad con el anuncio original y anota el coste del producto y del envío nacional.', 'Después de la entrada en almacén, verifica las fotos de tu unidad y resuelve las diferencias en el pedido antes de enviarlo. Usa la referencia de almacén al contactar con soporte.', 'Confirma el paquete solo después de revisar embalaje, presupuesto internacional y dirección. Guarda por separado las referencias del pedido y del paquete.'],
    de: ['Bei CSSBuy bestellen: vom Verkäuferlink zum Paket','Registriere dich bei CSSBuy und füge den Verkäuferlink ein. Vergleiche Artikel, Variante und Menge mit dem Originalangebot und notiere Produkt- und Inlandsversandkosten.', 'Prüfe nach dem Lagereingang die Bilder deines Artikels und kläre Abweichungen vor dem Versand in der Bestellung. Gib dem Kundendienst die Lagerreferenz.', 'Reiche das Paket erst nach Prüfung von Verpackung, internationalem Preisangebot und Lieferadresse ein. Bewahre Bestell- und Paketnummer getrennt auf.']
  },
  spreadsheet: {
    en: ['CSSBuy spreadsheet: find products and verify seller links','Search CNFansSP with a model or product type, then open the catalog detail and record the marketplace. Use a category when many similarly named items appear.','Copy the original marketplace listing into CSSBuy. Compare the selected SKU and seller price there before deciding. A recorded spreadsheet price is a reference and can differ from a live option.','Save the seller link, variant and date checked. For the example jersey, keep Weidian item 7632511460 alongside CNFansSP page 6667 so the seller and catalog records stay distinct.'],
    zh: ['CSSBuy 商品目录：查找商品并核对卖家链接','在 CNFansSP 搜索型号或商品类型，进入详情后记录来源平台。遇到同名商品较多时先按分类缩小范围。','将卖家原链接粘贴到 CSSBuy，核对选定 SKU 和卖家当前价格后再决定。目录记录价格可能和当前规格报价不同。','保存卖家链接、规格和核对日期。示例球衣分别记录微店商品 7632511460 和 CNFansSP 详情页 6667，便于追溯。'],
    es: ['Catálogo de CSSBuy: encuentra artículos y verifica los enlaces','Busca en CNFansSP por modelo o tipo de producto, abre los detalles y anota la plataforma de origen. Usa una categoría si hay muchos artículos con nombres similares.','Pega el anuncio original en CSSBuy y verifica la variante y el precio del vendedor. El precio anotado en un catálogo puede diferir de la opción activa.','Guarda el enlace, la variante y la fecha de revisión. Para la camiseta del ejemplo, conserva tanto el identificador 7632511460 de Weidian como la ficha 6667 de CNFansSP.'],
    de: ['CSSBuy-Produktkatalog: Artikel finden und Verkäuferlinks prüfen','Suche in CNFansSP nach Modell oder Produkttyp, öffne die Details und notiere den Marktplatz. Nutze bei vielen ähnlich benannten Treffern eine Kategorie.','Füge das Originalangebot in CSSBuy ein und prüfe Variante und Verkäuferpreis. Ein notierter Katalogpreis kann vom aktuellen Preis der gewählten Variante abweichen.','Speichere Link, Variante und Prüfdatum. Beim Beispieltrikot behältst du sowohl die Weidian-Artikelnummer 7632511460 als auch die CNFansSP-Seite 6667.']
  },
  storage: {
    en: ['CSSBuy rehearsal packing and parcel consolidation','Check which warehouse items are ready and which closing dates apply before grouping them. Confirm that every item can use the same shipping line.','If rehearsal packing is available for your parcel, request measurements for the actual packing choices. Note what should stay protected and whether optional compression suits your items.','Compare the measured carton’s gross weight and dimensions with the quote for one parcel or separate parcels. Review any service fee before committing to the final package.'],
    zh: ['CSSBuy 试打包与合箱：如何比较实测包裹','合箱前确认各仓库商品是否齐备、存放期限何时截止，并核对所选线路是否支持全部商品。','若包裹可选试打包，按实际包装要求提交测量。注明哪些物品需要保护，以及是否适合选择可选压缩。','用实测外箱毛重和尺寸对比合箱与分箱报价，确定最终包装前核对可能产生的服务费用。'],
    es: ['Preembalaje y agrupación de paquetes en CSSBuy','Comprueba qué artículos están listos, cuándo vence su almacenamiento y si todos admiten la misma ruta antes de agruparlos.','Si hay preembalaje para tu paquete, solicita medidas con las opciones reales. Indica qué debe protegerse y si la compresión opcional es adecuada.','Usa el peso bruto y las dimensiones medidos para comparar un paquete con varios. Revisa cualquier cargo del servicio antes de confirmar el embalaje final.'],
    de: ['CSSBuy-Probeverpackung und Sammelversand','Prüfe vor der Zusammenlegung, welche Lagerartikel bereit sind, wann Fristen ablaufen und ob dieselbe Versandlinie für alle geeignet ist.','Falls Probeverpackung verfügbar ist, lass mit den tatsächlichen Verpackungsoptionen messen. Gib an, was geschützt bleiben muss und ob Komprimierung geeignet ist.','Vergleiche mit gemessenem Bruttogewicht und Außenmaßen ein Sammelpaket mit getrennten Paketen. Prüfe mögliche Servicekosten vor der endgültigen Verpackung.']
  },
  forwarding: {
    en: ['CSSBuy Ship For Me: send your own purchase to the warehouse','Choose Ship For Me when you buy directly from a seller. Sign in to CSSBuy and use your personalized warehouse address and account marker.','Provide the full address to the seller. After dispatch, add the domestic tracking number to your forwarding record so the warehouse can match the parcel to your account.','Check intake before requesting inspection or consolidation. For a delivered parcel that has not been matched, send CSSBuy the domestic tracking number, delivery evidence and warehouse reference.'],
    zh: ['CSSBuy Ship For Me 转运：自行购买后寄到仓库','自行向卖家下单可使用 Ship For Me。登录 CSSBuy 获取个人仓库地址和账户识别信息。','把完整地址给卖家，卖家发货后将国内物流单号补进转运记录，方便仓库将包裹匹配到你的账户。','确认入库后，再按需申请质检或合箱。若已签收却未匹配，向 CSSBuy 提供国内单号、签收凭证和仓库参考编号。'],
    es: ['CSSBuy Ship For Me: manda al almacén tus propias compras','Usa Ship For Me si compras directamente al vendedor. Inicia sesión en CSSBuy y usa la dirección personalizada y tu identificador de cuenta.','Facilita al vendedor la dirección completa. Cuando salga el pedido, añade el número de seguimiento nacional al registro para que el almacén pueda asignarlo a tu cuenta.','Comprueba la entrada antes de solicitar inspección o agrupación. Si el transportista confirma la entrega y el paquete no aparece, envía a CSSBuy el número nacional, un justificante y la referencia de almacén.'],
    de: ['CSSBuy Ship For Me: eigene Einkäufe ans Lager schicken','Wähle Ship For Me, wenn du direkt beim Verkäufer kaufst. Melde dich an und rufe deine persönliche Lageradresse und Kontokennung ab.','Gib dem Verkäufer die vollständige Adresse. Trage nach dem Versand die Inlandssendungsnummer in der Weiterleitung ein, damit das Lager das Paket deinem Konto zuordnen kann.','Prüfe den Eingang vor Fotoanfrage oder Sammelversand. Ist ein zugestelltes Paket nicht zugeordnet, sende CSSBuy Inlandssendungsnummer, Zustellnachweis und Lagerreferenz.']
  }
};

export const cssFaq = {
  0: {
    en:['Where do I find the CSSBuy international tracking number?','Open the outbound parcel in CSSBuy and copy its carrier and tracking number. Look for the local handoff number in the carrier’s tracking record.'],
    zh:['CSSBuy 国际物流单号在哪看？','在 CSSBuy 打开出库包裹，复制承运商和运单号。末端交接单号可在承运商的物流记录里查询。'],
    es:['¿Dónde está el número de seguimiento internacional de CSSBuy?','Abre el paquete saliente y copia el transportista y su número. Busca el número de entrega local en el seguimiento del transportista.'],
    de:['Wo finde ich die internationale CSSBuy-Sendungsnummer?','Öffne das ausgehende Paket und kopiere Frachtführer und Nummer. Suche die Nummer für die örtliche Zustellung im Frachteintrag.']
  },
  8: {
    en:['What does type=micro mean on a CSSBuy link?','It identifies Weidian in the desktop product link. Set id to the seller’s Weidian itemID, or paste the original listing address into CSSBuy.'],
    zh:['CSSBuy 链接里的 type=micro 是什么意思？','它表示微店来源。id 填原链接中的 itemID，也可直接把微店原链接粘贴到 CSSBuy。'],
    es:['¿Qué significa type=micro en un enlace de CSSBuy?','Identifica Weidian. Usa como id el itemID del vendedor o pega en CSSBuy el enlace original.'],
    de:['Was bedeutet type=micro in einem CSSBuy-Link?','Es kennzeichnet Weidian. Nutze als id die itemID des Verkäufers oder füge den Originaleintrag in CSSBuy ein.']
  },
  12: {
    en:['Where do I request extra CSSBuy QC photos?','Open your warehouse item and review the available photo options. Use its reference when asking for a label, angle or specific measurement.'],
    zh:['到哪里申请 CSSBuy 补拍质检图？','打开仓库商品检查可选拍照项目。要求补拍标签、角度或尺寸时，请附上仓库商品编号。'],
    es:['¿Dónde pido fotos adicionales a CSSBuy?','Abre el artículo almacenado y consulta las opciones de fotos. Indica su referencia y la etiqueta, el ángulo o la medida que necesitas.'],
    de:['Wo beantrage ich zusätzliche CSSBuy-Prüffotos?','Öffne den Lagerartikel und prüfe die Fotooptionen. Gib seine Referenz und das gewünschte Etikett, den Winkel oder das Maß an.']
  },
  18: {
    en:['What is CSSBuy rehearsal packing?','It is a way to obtain weight and dimensions for your packing choices before relying on the international quote. Confirm availability and any fee on your parcel.'],
    zh:['CSSBuy 试打包是什么？','试打包可测量采用指定包装选项后的重量和尺寸，以便重新核对国际报价。当前包裹是否支持及费用以提交页面为准。'],
    es:['¿Qué es el preembalaje de CSSBuy?','Sirve para medir peso y dimensiones con tus opciones de embalaje antes de cerrar el presupuesto internacional. Comprueba disponibilidad y coste en tu paquete.'],
    de:['Was ist die CSSBuy-Probeverpackung?','Sie liefert Gewicht und Maße mit deinen gewählten Verpackungsoptionen für das internationale Angebot. Prüfe die Verfügbarkeit und Kosten beim Paket.']
  },
  19: {
    en:['What is CSSBuy Ship For Me?','It forwards items you bought directly. Use the personalized warehouse address in your account, then record the seller’s domestic shipping number under Ship For Me.'],
    zh:['CSSBuy Ship For Me 是什么？','这是自行购买后的转运服务。使用账户内的个人仓库地址，再在 Ship For Me 记录卖家的国内物流单号。'],
    es:['¿Qué es CSSBuy Ship For Me?','Reexpide artículos que compras por tu cuenta. Usa la dirección de almacén de tu cuenta y registra el número nacional del vendedor en Ship For Me.'],
    de:['Was ist CSSBuy Ship For Me?','Es leitet selbst gekaufte Artikel weiter. Nutze die Lageradresse aus deinem Konto und hinterlege die Inlandssendungsnummer in Ship For Me.']
  }
};


const help = 'https://www.cssbuy.com/shop/helpCenter?id=123';
const process = 'https://cssbuy.org/how-it-works';
const competitorFaq = 'https://cssbuybuy.com/cssbuy-spreadsheet-faq-answers-to-the-20-most-asked/';
const converter = 'https://pandaback.cc/en/agents/cssbuy';
const calculator = 'https://m.cssbuy.com/?action=estimates&go=page';
const forwarding = 'https://www.cssbuy.com/shop/shipForMe';
const catalogReference = 'https://www.cnfanssp.com/AllProducts/';
const research = {
  spreadsheet: ['CSSBuy spreadsheet', [catalogReference, process]],
  order: ['how to order on CSSBuy', ['https://www.cssbuy.com/login/register?pageType=create', help, process]],
  weidian: ['CSSBuy Weidian link', ['https://www.cssbuy.com/shop/goodsDetail?type=micro&id=7632511460', converter, 'https://www.cnfanssp.com/AllProducts/6667.html']],
  qc: ['CSSBuy QC finder', [help, 'https://www.cssbuy.com/agreement', competitorFaq]],
  shipping: ['CSSBuy shipping calculator', [calculator, converter]],
  coupons: ['CSSBuy shipping coupon', ['https://www.cssbuy.com/shop/helpCenter?id=77', competitorFaq]],
  tracking: ['CSSBuy tracking', [help, process]],
  returns: ['CSSBuy return and exchange', [forwarding, help]],
  storage: ['CSSBuy rehearsal packing', [calculator, forwarding, process]],
  forwarding: ['CSSBuy Ship For Me', [forwarding, help]]
};

const faqBase = [
['tracking','What should I do when tracking stops updating?','Record the last carrier event, date and parcel number. If the carrier still shows only label creation, check whether CSSBuy lists the parcel as handed over before opening an inquiry.','物流很久没更新怎么办？','记录承运商最后一次扫描的时间和包裹号。如果只有电子面单，先查看 CSSBuy 是否显示已交接，再提交查询。'],
['coupons','Where can I verify a CSSBuy coupon?','Check your signed-in account and the relevant checkout screen. Record the eligible route, expiry and actual discount before relying on it.','在哪里确认 CSSBuy 优惠券？','在登录后的账户及对应结算页查看，记录适用线路、有效期和实际抵扣金额。'],
['returns','What should I submit if QC shows the wrong size?','Save the SKU from your order and the photo of the size label. Send both in an inquiry attached to the warehouse item and ask about the current exchange deadline.','质检发现尺码不符需要提供什么？','保存订单 SKU 和尺码标签照片，通过仓库商品关联的工单提交，并确认换货期限。'],
['spreadsheet','Where do the products and photos come from?','Product cards load from CNFansSP. Open the source detail for seller information and any available reference photos.','商品和图片从哪里来？','商品卡片读取 CNFansSP。打开来源详情可查看卖家信息及已有参考照片。'],
['spreadsheet','How do I search for a specific product?','Enter a short model name. Open the corresponding CNFansSP result and compare the seller and options with the item you wanted.','怎么找指定商品？','输入简短型号，在 CNFansSP 结果里打开对应详情，核对卖家和规格。'],
['spreadsheet','Which number identifies the example jersey?','7632511460 identifies the Weidian listing. CNFansSP uses 6667 in its detail URL for the same listing.','示例球衣的编号是什么？','7632511460 是微店商品编号，对应 CNFansSP 详情页编号 6667。'],
['order','Where do I register?','Use Register in the header to open CSSBuy. Confirm the account you intend to use before ordering.','在哪里注册？','点击页头注册按钮打开 CSSBuy，并在下单前确认使用的账户。'],
['order','When do I pay for international shipping?','Review the domestic costs with your item order. Review the international quote when preparing the warehouse parcel.','国际运费什么时候付？','下商品订单时核对中国境内费用，仓库提交包裹时再核对国际运费报价。'],
['weidian','How do I open a Weidian item in CSSBuy?','Copy the full seller URL including itemID and paste it into CSSBuy after signing in. Compare the listing before choosing variants.','怎么在 CSSBuy 打开微店商品？','登录后粘贴包含 itemID 的完整卖家链接，核对商品后再选择规格。'],
['weidian','What if an imported listing does not load?','Open the seller URL directly first. If the item is still listed, try the full seller URL in CSSBuy or ask about its custom-order option.','导入商品加载失败怎么办？','先打开卖家原链接。商品仍在售时，把完整链接粘贴到 CSSBuy，或咨询手动下单。'],
['weidian','Can one item number identify every marketplace?','Record the marketplace along with the identifier. Different marketplaces use different URL formats and number ranges can overlap.','一个商品编号能跨平台通用吗？','需要同时保存来源平台和编号。不同平台的链接格式不同，编号范围可能重叠。'],
['qc','Are older QC photos useful?','Use them to shortlist a listing and inspect visible construction. Check your own warehouse photos for the actual variant and condition.','历史质检照片有什么用？','可以用来初筛并观察可见做工。实际规格和状况以自己订单的仓库照片为准。'],
['qc','What if I need a measurement photo?','Describe the exact points to measure and the desired unit. Include the warehouse item reference so staff can match the request.','需要测量照片怎么办？','注明测量起止位置、单位和仓库商品编号，方便工作人员定位。'],
['qc','What should I check before shipping clothes?','Compare the size label, colour, front and back graphics, and any requested measurements with your order.','衣物发货前检查哪些地方？','对照订单查看尺码标、颜色、正反面图案与要求测量的尺寸。'],
['shipping','Why does the calculator need parcel dimensions?','A route may charge by volumetric weight. Include the outer box and review the chargeable weight that the route displays.','运费估算为什么需要体积？','线路可能按体积重计价。尺寸包含外箱，再核对线路显示的计费重量。'],
['shipping','Can I compare quotes from two shipping routes?','Use the same destination, measurements and packing options. Compare final cost, route limits and included services together.','如何比较两条线路的报价？','使用相同的目的地、尺寸和包装选项，同时比较总费用、线路限制和包含服务。'],
['shipping','Why can the final freight differ from the estimate?','The warehouse may weigh and measure the packed parcel again. Check the dimensions and services used in the final quote.','为什么实际运费与预估不同？','仓库可能对打包后的包裹重新称重测量。核对最终报价采用的尺寸和服务。'],
['storage','Where do I check the storage deadline?','Open the individual warehouse item and check its displayed deadline. Items received on different dates can have different deadlines.','在哪里看仓储期限？','打开单个仓库商品检查显示期限。到货日期不同的商品可能有不同期限。'],
['storage','Can I combine several warehouse items?','Check that each item is available and compatible with the chosen shipping route. Compare packed quotes before submitting the combined parcel.','多件仓库商品能合箱吗？','确认各商品可发货且符合所选线路要求，再比较打包报价后提交合箱。'],
['forwarding','When should I use parcel forwarding?','Use it for a purchase you placed yourself. Get the current warehouse address and account identifier from CSSBuy before sending it.','什么情况下使用转运？','自行向卖家下单时可使用转运。寄出前登录 CSSBuy 获取当前仓库地址和账户识别信息。'],
['forwarding','What if the seller package arrives but my account shows nothing?','Save the domestic tracking number and delivery evidence. Compare the warehouse address and account identifier, then contact support with those details.','卖家包裹已签收但账户没显示怎么办？','保存国内运单和签收凭证，核对仓库地址及账户识别信息后，带上这些信息联系支持。'],
['returns','Can every item be exchanged?','Check the seller status, warehouse record and current order terms. Ask for the cost and deadline before approving an exchange.','每件商品都可以换货吗？','查看卖家状态、仓库记录与当前订单条款，确认成本和时限后再申请换货。'],
['tracking','Which tracking number should I use?','The seller tracking number covers delivery to the warehouse. Use the outbound parcel number for international tracking and the local carrier number after handover when available.','应该使用哪个物流编号？','卖家运单用于中国境内入库段。国际段使用出库单号，转交末端承运商后可使用其单号。'],
['coupons','Can I use an invitation code with every promotion?','Compare the final total with and without the code. Account eligibility, eligible charges and stacking rules depend on the active offer.','邀请码能和所有促销叠加吗？','分别查看使用和不使用后的总价。账户资格、适用费用和叠加规则以活动页面为准。']
];


export const faq = faqBase.map((entry, index) => {
  const override = cssFaq[index];
  return override ? [entry[0], ...override.en, ...override.zh] : entry;
});

export const articles = Object.entries(cssGuides).map(([topic, texts]) =>
  [topic, texts.en[0], texts.zh[0], texts.en.slice(1), texts.zh.slice(1)]
);

export function sources(topic) {
  const [keyword, urls] = research[topic];
  return {keyword, urls};
}


const baseFaq = {
  es: [
    ['¿Qué hago si el seguimiento deja de actualizarse?', 'Anota el último evento, la fecha y el número de paquete. Si el transportista solo muestra que se creó la etiqueta, consulta en CSSBuy si ya le entregaron el paquete antes de abrir una consulta.'],
    ['¿Dónde puedo verificar un cupón de CSSBuy?', 'Consulta tu cuenta y la pantalla de pago correspondiente. Comprueba la ruta válida, la fecha de caducidad y el descuento efectivo.'],
    ['¿Qué envío si las fotos de control muestran una talla incorrecta?', 'Guarda la referencia de la variante del pedido y la foto de la etiqueta. Adjunta ambas a una consulta del artículo almacenado y pregunta por el plazo de cambio.'],
    ['¿De dónde proceden los productos y las fotos?', 'Las fichas se cargan desde CNFansSP. Abre la ficha de origen para consultar el vendedor y las fotos de referencia disponibles.'],
    ['¿Cómo busco un producto concreto?', 'Escribe un nombre de modelo breve. Abre el resultado correspondiente en CNFansSP y compara el vendedor y las opciones con lo que buscas.'],
    ['¿Qué número identifica la camiseta del ejemplo?', '7632511460 identifica el anuncio de Weidian. CNFansSP utiliza 6667 en la dirección de la ficha del mismo artículo.'],
    ['¿Dónde me registro?', 'Pulsa Registrarse en la cabecera para abrir CSSBuy. Antes de hacer el pedido, comprueba qué cuenta estás usando.'],
    ['¿Cuándo pago el envío internacional?', 'Revisa los gastos nacionales al hacer el pedido. Comprueba el presupuesto internacional cuando prepares el paquete en el almacén.'],
    ['¿Cómo abro un artículo de Weidian en CSSBuy?', 'Copia el enlace completo del vendedor, incluido el parámetro itemID, y pégalo en CSSBuy tras iniciar sesión. Comprueba la ficha antes de elegir la variante.'],
    ['¿Qué hago si no se carga un artículo importado?', 'Abre primero el enlace del vendedor. Si sigue activo, prueba el enlace completo en CSSBuy o consulta la opción de pedido manual.'],
    ['¿Sirve un número de artículo para todos los mercados?', 'Guarda tanto la plataforma como el identificador. Las plataformas usan formatos de enlace distintos y algunos números pueden coincidir.'],
    ['¿Sirven las fotos de control de pedidos anteriores?', 'Úsalas para hacer una primera selección y examinar detalles visibles. Comprueba la variante y el estado de tu unidad en tus propias fotos del almacén.'],
    ['¿Cómo pido una foto con medidas?', 'Indica los puntos exactos que deben medir, la unidad y la referencia del artículo almacenado.'],
    ['¿Qué reviso en la ropa antes del envío?', 'Compara la etiqueta de talla, el color, los estampados de delante y de detrás y las medidas solicitadas con el pedido.'],
    ['¿Por qué pide las dimensiones la calculadora de envío?', 'Algunas rutas cobran por peso volumétrico. Introduce las medidas de la caja exterior y comprueba el peso facturable que indica la ruta.'],
    ['¿Puedo comparar dos rutas de envío?', 'Usa el mismo destino, medidas y embalaje. Compara el importe final, los límites de cada ruta y los servicios incluidos.'],
    ['¿Por qué difiere el coste final de la estimación?', 'El almacén puede volver a pesar y medir el paquete ya embalado. Revisa las medidas y los servicios que figuran en el presupuesto final.'],
    ['¿Dónde consulto el plazo de almacenamiento?', 'Abre cada artículo en el almacén y comprueba la fecha indicada. Los artículos recibidos en días distintos pueden vencer en fechas diferentes.'],
    ['¿Puedo agrupar varios artículos del almacén?', 'Comprueba que todos estén disponibles y sean compatibles con la ruta. Compara los presupuestos del paquete embalado antes de confirmar la agrupación.'],
    ['¿Cuándo uso la reexpedición de paquetes?', 'Úsala si compraste directamente al vendedor. Antes de enviar el paquete, obtén en CSSBuy la dirección actual del almacén y tu identificador de cuenta.'],
    ['¿Qué hago si el vendedor confirma la entrega pero no aparece en mi cuenta?', 'Guarda el número de seguimiento nacional y el comprobante de entrega. Verifica la dirección del almacén y tu identificador antes de escribir a soporte.'],
    ['¿Puedo cambiar cualquier artículo?', 'Consulta el estado del vendedor, el registro del almacén y las condiciones del pedido. Confirma el coste y el plazo antes de solicitar el cambio.'],
    ['¿Qué número de seguimiento debo usar?', 'El del vendedor cubre el trayecto al almacén. Usa el número del paquete saliente para el envío internacional y, si consta tras la entrega, el del transportista local.'],
    ['¿Se puede combinar un código de invitación con cualquier promoción?', 'Compara el importe final con el código y sin él. La elegibilidad, los cargos cubiertos y la posibilidad de acumular descuentos dependen de la oferta activa.']
  ],
  de: [
    ['Was tun, wenn sich die Sendungsverfolgung nicht mehr aktualisiert?', 'Notiere den letzten Scan, das Datum und die Paketnummer. Zeigt der Frachtführer nur die Etiketterstellung, prüfe vor einer Anfrage, ob CSSBuy die Übergabe vermerkt hat.'],
    ['Wo prüfe ich einen CSSBuy-Gutschein?', 'Prüfe den Gutschein in deinem Konto und im passenden Bestellschritt. Achte auf die gültige Versandlinie, das Ablaufdatum und den tatsächlich abgezogenen Betrag.'],
    ['Was reiche ich ein, wenn die Prüffotos eine falsche Größe zeigen?', 'Sichere die Artikelvariante aus der Bestellung und das Foto des Größenetiketts. Hänge beides an die Anfrage zum Lagerartikel an und kläre die Umtauschfrist.'],
    ['Woher stammen Produkte und Fotos?', 'Die Karten werden aus CNFansSP geladen. Öffne dort die Artikeldetails für Verkäuferinformationen und verfügbare Referenzfotos.'],
    ['Wie suche ich nach einem bestimmten Produkt?', 'Gib eine kurze Modellbezeichnung ein. Öffne den passenden Treffer auf CNFansSP und vergleiche Verkäufer und Varianten mit dem gewünschten Artikel.'],
    ['Welche Nummer gehört zum Beispieltrikot?', '7632511460 ist die Artikelnummer auf Weidian. Die zugehörige Detailseite bei CNFansSP trägt die Nummer 6667.'],
    ['Wo registriere ich mich?', 'Über Registrieren in der Kopfzeile gelangst du zu CSSBuy. Prüfe vor der Bestellung, welches Konto du verwendest.'],
    ['Wann bezahle ich den internationalen Versand?', 'Prüfe die Inlandskosten in der Artikelbestellung. Das Angebot für den internationalen Versand prüfst du bei der Vorbereitung des Lagerpakets.'],
    ['Wie öffne ich einen Weidian-Artikel in CSSBuy?', 'Kopiere den vollständigen Verkäuferlink mit itemID und füge ihn nach der Anmeldung in CSSBuy ein. Prüfe das Angebot vor der Auswahl der Variante.'],
    ['Was tun, wenn ein importiertes Angebot nicht lädt?', 'Öffne zuerst den Verkäuferlink. Ist das Angebot noch aktiv, füge die vollständige Adresse bei CSSBuy ein oder erkundige dich nach einer manuellen Bestellung.'],
    ['Gilt eine Artikelnummer für alle Marktplätze?', 'Speichere Marktplatz und Artikelnummer zusammen. Die Adressformate unterscheiden sich und Nummern können sich überschneiden.'],
    ['Sind ältere Prüffotos hilfreich?', 'Nutze sie für die Vorauswahl und zur Prüfung sichtbarer Details. Variante und Zustand deines Artikels prüfst du anhand deiner eigenen Lagerfotos.'],
    ['Wie fordere ich ein Foto mit Maßen an?', 'Gib die genauen Messpunkte, die Maßeinheit und die Referenz des Lagerartikels an.'],
    ['Was prüfe ich bei Kleidung vor dem Versand?', 'Vergleiche Größenetikett, Farbe, Vorder- und Rückseitendruck sowie die angeforderten Maße mit deiner Bestellung.'],
    ['Warum braucht der Versandkostenrechner Paketmaße?', 'Eine Versandlinie kann nach Volumengewicht abrechnen. Gib die Außenmaße ein und prüfe das angezeigte Abrechnungsgewicht.'],
    ['Wie vergleiche ich zwei Versandlinien?', 'Vergleiche dieselben Ziel-, Maß- und Verpackungsdaten. Berücksichtige den Endbetrag, die Grenzen der Versandlinie und die enthaltenen Leistungen.'],
    ['Warum kann der Endpreis von der Schätzung abweichen?', 'Das Lager kann das fertig verpackte Paket erneut wiegen und messen. Prüfe die Maße und Leistungen im endgültigen Angebot.'],
    ['Wo sehe ich die Lagerfrist?', 'Öffne den jeweiligen Lagerartikel und prüfe das angezeigte Datum. Für Artikel mit unterschiedlichen Eingangszeiten können verschiedene Fristen gelten.'],
    ['Kann ich mehrere Lagerartikel zusammen versenden?', 'Prüfe die Verfügbarkeit und die Eignung für dieselbe Versandlinie. Vergleiche die Angebote für das verpackte Paket vor der Einreichung.'],
    ['Wann nutze ich die Paketweiterleitung?', 'Nutze sie für einen Kauf, den du selbst beim Verkäufer getätigt hast. Rufe vor dem Versand die Lageradresse und deine Kontokennung bei CSSBuy ab.'],
    ['Was tun, wenn der Verkäufer zugestellt hat, der Eingang aber nicht im Konto steht?', 'Sichere die Inlandssendungsnummer und den Zustellnachweis. Prüfe Lageradresse und Kontokennung und gib diese Daten dem Kundendienst.'],
    ['Kann ich jeden Artikel umtauschen?', 'Prüfe Verkäuferstatus, Lagereintrag und geltende Bestellbedingungen. Kläre Kosten und Frist vor der Beantragung.'],
    ['Welche Sendungsnummer nutze ich?', 'Die Nummer des Verkäufers gilt bis zum Lager. Für den internationalen Versand gilt die Nummer des ausgehenden Pakets und nach Übergabe gegebenenfalls die des örtlichen Zustellers.'],
    ['Lässt sich ein Einladungscode mit jeder Aktion kombinieren?', 'Vergleiche die Endsumme mit und ohne Code. Anspruch, berücksichtigte Kosten und Kombinationsregeln hängen vom aktuellen Angebot ab.']
  ]
};


export const localizedFaq = Object.fromEntries(['es', 'de'].map(language =>
  [language, baseFaq[language].map((entry, index) => cssFaq[index]?.[language] ?? entry)]
));
export const localizedArticles = Object.fromEntries(['es', 'de'].map(language =>
  [language, Object.fromEntries(Object.entries(cssGuides).map(([topic, texts]) => [topic, texts[language]]))]
));


const h = (value) => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function translatedText(tag, texts) {
  return Object.entries(texts).map(([language,text]) =>
    `<${tag} lang="${language === 'zh' ? 'zh-CN' : language}" data-editorial="${language}"${language === 'en' ? '' : ' hidden'}>${h(text)}</${tag}>`
  ).join('');
}

function articleTitle([topic, en, zh]) {
  return translatedText('span', {en, zh, es:localizedArticles.es[topic][0], de:localizedArticles.de[topic][0]});
}

function questionTitle(index) {
  return translatedText('span', {en:faq[index][1], zh:faq[index][3], es:localizedFaq.es[index][0], de:localizedFaq.de[index][0]});
}

function articleCards(items) {
  return `<div class="editorial-grid">${items.map(item => `<a class="editorial-card" href="/guides/${item[0]}/">${articleTitle(item)}</a>`).join('')}</div>`;
}

function faqCards(items) {
  return `<div class="editorial-grid">${items.map((_, index) => `<a class="editorial-card" href="/faq/#question-${index+1}">${questionTitle(index)}</a>`).join('')}</div>`;
}

export function mainContent(path, index) {
  const existing = index.match(/<main>([\s\S]*?)<\/main>/)[1];
  const search = existing.match(/<form id="search"[\s\S]*?<\/form>/)[0];
  const sample = existing.match(/<aside class="sample"[\s\S]*?<\/aside>/)[0];
  const categories = existing.match(/<section id="categories"[\s\S]*?<\/section>/)[0];
  const listings = existing.match(/<section id="catalog"[\s\S]*?<\/section>/)[0];
  if (path === '/') return existing.replace(/<section id="faq"[\s\S]*?<\/section>/, `
    <section><div class="section-head"><h2 data-t="recentFaq">Latest FAQ</h2><a href="/faq/" data-t="allFaq">All questions</a></div>${faqCards(faq.slice(0,3))}</section>
    <section><div class="section-head"><h2 data-t="recentGuides">Latest guides</h2><a href="/guides/" data-t="allGuides">All guides</a></div>${articleCards(articles.slice(0,3))}</section>`);
  if (path === '/spreadsheet/') return `<div class="wrap content"><h1 data-t="catalog">Spreadsheet</h1>${search}${sample}${listings}</div>`;
  if (path === '/categories/') return `<div class="wrap content"><h1 data-t="categories">Categories</h1>${categories.replace(/<h2.*?<\/h2>/,'')}</div>`;
  if (path === '/faq/') return `<div class="wrap content editorial-page"><h1 data-t="faq">FAQ</h1><div class="faq-list">${faq.map(([topic, , answer, , zhAnswer], index) =>
    `<details id="question-${index+1}" name="faq"><summary>${questionTitle(index)}</summary>${translatedText('p', {en:answer, zh:zhAnswer, es:localizedFaq.es[index][1], de:localizedFaq.de[index][1]})}<a href="/guides/${topic}/" data-t="readGuide">Read guide</a></details>`).join('')}</div></div>`;
  if (path === '/guides/') return `<div class="wrap content editorial-page"><h1 data-t="guides">Guides</h1>${articleCards(articles)}</div>`;
  const topic = path.match(/^\/guides\/([a-z]+)\/$/)?.[1];
  const entry = articles.find(item => item[0] === topic);
  if (!entry) return null;
  const reference = sources(topic);
  const labels = ['Check the details','Compare your options','Finish the check'];
  const zhLabels = ['核对信息','比较选项','完成检查'];
  const esLabels = ['Comprueba los detalles','Compara las opciones','Completa la revisión'];
  const deLabels = ['Details prüfen','Optionen vergleichen','Prüfung abschließen'];
  return `<article class="wrap content editorial-page"><a href="/guides/" data-t="allGuides">All guides</a><h1>${articleTitle(entry)}</h1>
    <div class="guide-steps">${entry[3].map((paragraph,i) => `<section><h2>${translatedText('span', {en:labels[i], zh:zhLabels[i], es:esLabels[i], de:deLabels[i]})}</h2>${translatedText('p', {en:paragraph, zh:entry[4][i], es:localizedArticles.es[topic][i+1], de:localizedArticles.de[topic][i+1]})}</section>`).join('')}</div>
    <section class="references"><h2 data-t="sources">Sources</h2><ul>${reference.urls.map(url => `<li><a href="${h(url)}">${h(new URL(url).hostname)}</a></li>`).join('')}</ul></section>
  </article>`;
}

export function pageTitle(path) {
  const topic = path.split('/')[2];
  const article = topic && articles.find(entry => entry[0] === topic);
  if (article) return article[1];
  return ({'/':'Spreadsheet','/spreadsheet/':'Spreadsheet','/categories/':'Categories','/faq/':'FAQ','/guides/':'Guides'})[path] ?? 'CSSBuy';
}


const source = 'https://www.cnfanssp.com';
const publicOrigin = 'https://cssbuyqc.site';
const headers = {};
const pagePaths = ['/', '/spreadsheet/', '/categories/', '/faq/', '/guides/', ...articles.map(([topic]) => '/guides/' + topic + '/')];
const sitemap = '<?xml version="1.0" encoding="UTF-8"?>'
  + '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
  + pagePaths.map(path => '<url><loc>' + publicOrigin + path + '</loc></url>').join('')
  + '</urlset>';

function sourceUrl(value, base) {
  try {
    const url = new URL(value, base);
    return url.protocol === 'https:' && ['www.cnfanssp.com', 'cnfanssp.com'].includes(url.hostname) ? url : null;
  } catch {
    return null;
  }
}
async function catalog() {
  const catalogUrl = source + '/AllProducts/';
  const response = await fetch(catalogUrl, {signal: AbortSignal.timeout(7000)});
  if (!response.ok || !sourceUrl(response.url, catalogUrl)) throw new Error('Upstream unavailable');
  const items = new Map();
  let productUrl;
  await new HTMLRewriter()
    .on('.product-card a.product-image[href]', {element(el) {
      const url = sourceUrl(el.getAttribute('href'), catalogUrl);
      productUrl = url && /^\/[^/]+\/\d+\.html$/i.test(url.pathname) ? url.href : null;
      el.onEndTag(() => { productUrl = null; });
    }})
    .on('.product-card a.product-image[href] img[alt]', {element(el) {
      if (!productUrl || items.has(productUrl)) return;
      const title = el.getAttribute('alt').trim();
      const src = el.getAttribute('data-src') || el.getAttribute('src');
      const image = src && sourceUrl(src, catalogUrl)?.href;
      if (title) items.set(productUrl, {href:productUrl,title,image:image || ''});
    }})
    .transform(response).text();
  return {items:[...items.values()].filter(item => item.title).slice(0,12)};
}
export default {async fetch(request, env = {}) {
  const {pathname} = new URL(request.url);
  if (pathname === '/sitemap.xml') return new Response(sitemap, {headers:{'Content-Type':'application/xml; charset=utf-8'}});
  if (pathname === '/robots.txt') return new Response('User-agent: *\nAllow: /\nSitemap: ' + publicOrigin + '/sitemap.xml\n', {headers:{'Content-Type':'text/plain; charset=utf-8'}});
  if (pathname === '/app.js') return new Response(script,{headers:{...headers,'Content-Type':'text/javascript; charset=utf-8'}});
  if (pathname === '/catalog.json') {
    try { return Response.json(await catalog(),{headers:{...headers,'Cache-Control':'no-store'}}); }
    catch { return Response.json({items:[]},{status:502,headers}); }
  }
  const path = pathname.endsWith('/') ? pathname : pathname + '/';
  const content = mainContent(path, page);
  if (content === null) return new Response('Not found',{status:404,headers});
  if (path !== pathname) return Response.redirect(new URL(path, request.url), 308);
  const html = page.replace(/<main>[\s\S]*?<\/main>/, () => `<main>${content}</main>`)
    .replace('<title>CSSBuy Spreadsheet</title>', `<title>${pageTitle(path)} · CSSBuy</title>`);
  const measurementId = env.GA_MEASUREMENT_ID;
  const analytics = /^G-[A-Z0-9]+$/.test(measurementId ?? '')
    ? '<script async src="https://www.googletagmanager.com/gtag/js?id=' + measurementId + '"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","' + measurementId + '");</script>'
    : '';
  const canonical = '<link rel="canonical" href="' + publicOrigin + path + '">';
  const productionHtml = html.replace(/<meta name="robots"[^>]*>/, canonical + analytics);
  return new Response(productionHtml,{headers:{...headers,'Content-Type':'text/html; charset=utf-8'}});

}};
