// Original, editorial guidance. Product data remains live from cnfanssp.com.
// Keyword evidence: rawqc.com/superbuy-spreadsheet/, qcradar.com/superbuy-spreadsheet,
// koipick.com/superbuy/spreadsheet, superbuyguide.org; researched 2026-12-28.
// Editorial claims are based on official Superbuy guidance, not competitors' price claims.
const references=[
'https://www.superbuy.com/en/page/noviceguide/',
'https://www.superbuy.com/en/page/newguide/shoppingagent/',
'https://www.superbuy.com/en/page/guide/feecomposition/',
'https://login.superbuy.com/en/page/query/freight/',
'https://www.superbuy.com/en/page/buy/selfservice/',
'https://www.superbuy.com/en/page/shopguidelines/',
'https://www.superbuy.com/en/page/about/contactus/',
'https://www.cnfanssp.com/AllProducts/'
];
const faqData={
en:`What is a Superbuy spreadsheet?|An independent, browsable directory of marketplace product links. This site reads listings from cnfanssp.com and sends visitors to the source; it does not take orders, hold stock, or promise authenticity.
How do I search for a product?|Enter a product name or category in the search field. The corresponding keyword search opens on cnfanssp.com. Open the result for the original listing; the example ID 7632511460 opens its verified detail page.
How do I use a Superbuy purchase link?|Open the item on the source and select Superbuy from its buying options. Check the marketplace URL, selected options, quantity and current total on Superbuy before confirming an order.
What is the difference between Taobao, Weidian and 1688?|They are separate Chinese marketplaces with different sellers, listings and purchase conditions. Inspect the actual seller page, minimum quantity and options instead of assuming that similar photos mean identical goods.
What is a Superbuy QC photo?|A quality-control image is a visual record taken during warehouse inspection. It helps assess visible details of a specific received item; it cannot establish authenticity, material quality or future condition by itself.
How can I check size and color before buying?|Read the live size table and color choices, compare measurements with an item you already own, and specify the exact variant before submitting the order. Ask the agent to clarify ambiguous seller options.
Why can product prices change?|Seller pricing, stock, option surcharges and exchange rates can change. The directory displays the source's recorded price in CNY. Check the live seller price and total in the agent before paying.
How does Superbuy shipping work?|The seller sends purchased goods to the agent warehouse. After inspection and storage, choose the items to ship and submit a parcel with an eligible international delivery route. Delivery dates are estimates.
How do I calculate shipping costs?|Use Superbuy's official calculator with destination, warehouse, parcel weight, dimensions and item type. Compare the eligible routes and their charging rules; the final packed parcel can differ from the estimate.
What is volumetric weight?|Some shipping routes price bulky parcels using their dimensions instead of physical weight alone. Check the selected route's formula and compare the packed box dimensions rather than the unboxed item.
What are the two payments for?|The first stage covers the product and applicable domestic fees; the second covers international parcel shipping and selected services. Customs, payment conversion or optional charges may also apply, so budget for the complete order.
How long is warehouse storage?|Superbuy's guide currently describes 90 days of free storage for shopping-agent goods. Check the current storage policy and item deadline in your account; overdue goods may incur charges or be disposed of.
Can I combine several items in one parcel?|Items received at the warehouse can be selected together for shipping, subject to route restrictions and packing limits. Compare the estimate for one consolidated parcel with separate parcels before submitting.
How do I track my Superbuy parcel?|After dispatch, open Parcels in My Superbuy and use the tracking information provided. A tracking status can be delayed; ask support about an unresolved issue rather than assuming a parcel is lost.
Can I return an item after QC?|Contact the agent as soon as a product problem is identified. Return eligibility depends on the seller, timing, order type and condition. Check the current return policy before approving international shipping.
How do I register safely?|Use the registration link that opens the official superbuy.com domain. Create a unique password, review terms and never share your password or one-time security codes with a third-party directory.
What if a product link stops working?|Return to the source catalog and search for the product again. Sellers can remove or change listings. Do not pay for an unavailable item or assume a similar listing is the same product.
Does every listing have QC photos?|No. Historical inspection records may be absent, may show a different variant, or may be outdated. View QC references only where the source makes them available, and check your own warehouse images.
What should I know about customs and restricted goods?|Check the destination's import requirements and the agent's current prohibited-items and route restrictions before ordering. Do not misdeclare contents or value; taxes, delays or rejection may apply.
Can Superbuy guarantee product authenticity?|No shopping directory or QC image is proof of authenticity. Buy from lawful, trustworthy sellers and verify claims independently. Superbuy also publishes a counterfeit-item policy.
What if the automatic product importer fails?|Use the official DIY shopping-agent form if supported. Supply the original product URL and actual product details; do not invent a price, variant or seller description.
How can I compare listings in the spreadsheet?|Start with a category, shortlist comparable items, then check original links, size charts, available variants and costs side by side. Compare actual evidence rather than relying solely on thumbnails.
Do I pay on this website?|No. This is an independent navigation site. Registration and purchases are handled on official external pages; product data and details come from cnfanssp.com. Some outbound links may be affiliate links.
How can I contact Superbuy support?|For order, warehouse or parcel issues, open the official support page or use the enquiry function within your Superbuy account. Include relevant order information without exposing private payment or login information.`,
zh:`什么是 Superbuy Spreadsheet 商品清单？|这是独立的商品链接导航目录，实时读取 cnfanssp.com 的商品信息并跳转原始详情。本网站不接单、不存货，也不承诺商品真伪。
如何搜索商品？|在搜索框输入商品名称或分类关键词，即可打开 cnfanssp.com 对应搜索结果。点击结果查看原始详情；示例 ID 7632511460 可直接跳转已核实的详情页。
如何使用 Superbuy 购买链接？|在主站打开商品并选择 Superbuy 购买入口，在 Superbuy 核对原始商品链接、款式、数量和实时总价后再确认下单。
淘宝、微店和 1688 有什么区别？|它们是不同的中国电商平台，商家、商品信息及采购条件可能不同。请检查实际卖家页面、起订数量和规格，不能仅凭相似图片判断商品相同。
什么是 Superbuy QC 质检照片？|QC 是商品入仓时拍摄的质检记录，可用于核对收到的具体商品外观，但单凭照片无法确认真伪、材质品质或未来状态。
购买前怎样核对尺寸和颜色？|查看实时尺码表与颜色选项，将尺寸与已有合身商品比较，下单前明确规格。遇到不清楚的选项应向代购确认。
为什么商品价格会变化？|商家价格、库存、规格加价及汇率可能变化。本目录展示主站记录的人民币价格，付款前请在代购平台核实实时总价。
Superbuy 国际运输流程是什么？|商家先将采购商品送到代购仓库，质检入库后选择要寄送的商品，提交包裹并选择可用国际线路。运输日期仅供估算。
如何计算 Superbuy 运费？|使用官方运费计算器，填写目的地、仓库、包裹重量、尺寸和商品类别，比较可用线路及计费规则。最终打包结果可能与预估不同。
什么是体积重量？|部分运输线路对体积较大的包裹按尺寸计费，而非仅按实重。应确认所选线路公式并使用包装后的箱体尺寸。
为什么需要两次付款？|第一阶段支付商品和适用的国内费用，第二阶段支付国际运费及所选服务。还可能有税费、支付换汇或可选费用，应计算完整订单预算。
仓库可以存放多久？|Superbuy 指南当前说明代购商品享有 90 天免费仓储。请核实账户中的商品期限和最新政策；超期可能产生费用或按规则处理。
可以合并多个商品寄送吗？|已入库商品可在遵守线路限制和包装要求的前提下合并寄送。提交前比较合包及分包的预估费用。
怎样查询包裹物流？|发货后在 My Superbuy 的包裹页面查看物流单号和轨迹。轨迹更新可能有延迟，遇到长期异常应联系官方客服。
QC 不满意可以退货吗？|发现问题后尽快联系代购。能否退换与卖家规则、订单类型、时间和商品状态有关，国际发货前核实当前退换货条件。
如何安全注册？|使用跳转到官方 superbuy.com 域名的注册入口，设置独立密码并阅读条款。不要向第三方商品导航站分享密码或一次性验证码。
商品链接失效怎么办？|返回主站用商品名称重新搜索。卖家可能下架或变更商品，不要为不可购买的商品付款，也不能认为相似链接一定是同一件商品。
每个商品都有 QC 照片吗？|并非如此。历史质检可能缺失、过时或属于不同规格；只在主站提供记录时查看，并核对自己订单的实际入仓照片。
如何了解海关及禁运限制？|购买前核实目的地进口要求、代购当前禁运清单及线路限制。不得虚报物品或价值，运输可能产生税费、延迟或被拒收。
Superbuy 能保证商品真伪吗？|商品导航目录和质检照片不能证明真伪。选择合法可靠的卖家并独立核实商品声明；Superbuy 也发布了反假冒商品政策。
自动识别商品链接失败怎么办？|符合条件时可使用官方 DIY 代购订单表单，填写原始商品链接及真实信息，不要随意填写价格、规格或卖家描述。
怎样比较清单中的商品？|先按分类筛选相似商品，再逐项核对原始链接、尺码、可选规格和费用。比较真实资料，不要只看缩略图。
需要在这个网站付款吗？|不需要。本网站是独立导航，注册和购买在外部官方页面完成，商品数据来自 cnfanssp.com。部分外链可能是推广链接。
如何联系 Superbuy 客服？|订单、仓储及包裹问题应通过官方客服页面或 Superbuy 账户内的咨询功能解决。提供相关订单资料，但不要泄露登录或付款凭证。`
};
const faqSources=[7,7,1,1,0,5,2,0,3,3,2,2,0,0,0,6,7,0,3,1,4,7,7,6];
const guideSpecs=[
['superbuy-spreadsheet-guide','Superbuy Spreadsheet: how to find and compare products','Superbuy 商品清单：查找与比较商品指南',[0,1,21,6,22],[7,1]],
['superbuy-first-order','How to use Superbuy: a first-order walkthrough','Superbuy 新手下单全流程',[2,15,10,7,14],[0,1,2]],
['superbuy-weidian-taobao-1688-links','Superbuy links for Weidian, Taobao and 1688','Superbuy 微店、淘宝与 1688 商品链接指南',[3,2,16,20],[1,4]],
['superbuy-qc-photos','Superbuy QC photos: what to check before shipping','Superbuy QC 照片：发货前的质检检查',[4,17,5,14,19],[0]],
['superbuy-shipping-calculator','Superbuy shipping calculator: estimate the parcel cost','Superbuy 运费计算器：估算包裹成本',[8,9,10,12],[3,2]],
['superbuy-fees-and-total-cost','Superbuy fees: plan the complete cost of an order','Superbuy 费用：完整订单预算',[10,6,8,11],[2,3]],
['superbuy-warehouse-storage','Superbuy warehouse storage and parcel consolidation','Superbuy 仓储与合包寄送指南',[11,12,7,13],[0,2]],
['superbuy-sizing-and-variants','Superbuy finds: check sizing, color and variants','Superbuy 好物选品：尺寸、颜色及规格核对',[5,21,4,6],[5,0]],
['superbuy-tracking-returns','Superbuy tracking, returns and order support','Superbuy 物流追踪、退换货与订单支持',[13,14,23,16],[0,6]],
['superbuy-customs-restrictions','Superbuy international delivery: restrictions and customs','Superbuy 国际配送：禁运限制与海关注意事项',[18,19,9,7],[3,1]]
];
// Independent article introductions give each guide its own search intent and context.
const guideIntros={
en:[
'Think of a spreadsheet as a research starting point rather than a checkout page. Its real value is a tidy path from a product idea to the original seller. Start by naming the item you need and decide the key features, your size, the price range and which information will make the listing worth opening. A low listed price alone is not a complete comparison.',
'Plan your first order before adding items to the cart. Keep your contact and delivery information accurate and pick a modest, lawful purchase that you understand. The domestic shopping stage and international parcel stage are separate; knowing this before ordering avoids the common surprise of a second payment. Keep a note of the selected seller, item and options to compare with your warehouse record.',
'A source product link is an address, not a guarantee. Marketplace platforms structure their URLs differently, and tracking parameters can make two URLs look different even when they identify the same listing. Compare the item identity and seller when opening an agent link. If the selected product is unavailable, return to the source rather than using an unrelated substitute.',
'Inspection photos are most useful when you compare them with the correct reference. Make a short checklist of visible features such as color, dimensions, labels, construction and whether the selected quantity arrived. Review your own inspection record before shipping rather than relying on someone else’s image. Ask the agent about differences important to your order.',
'International freight depends on the packed parcel, the destination and the route. Collect realistic weight and box dimensions before using the calculator, then compare eligible options with the same inputs. A price shown without these details is not a meaningful quote. Leave room for the final packed measurement and possible additional fees.',
'An inexpensive product can lead to a costly parcel. Build a budget that includes the seller price, domestic delivery, international shipment, optional warehouse services, exchange conversion and any applicable import charges. Write each as a separate line so you can compare alternatives without mistaking a listing price for the delivered total.',
'When ordering several items over different dates, track the first item’s storage deadline as well as the last item’s arrival. Decide whether a combined parcel is suitable only after checking weight, size, restrictions and your delivery preferences. Keeping a simple inventory prevents forgotten goods and makes warehouse decisions easier.',
'Online sizes are not always consistent across sellers. Start with measurements you know from a similar item that fits you. Compare them with the actual seller chart and identify the desired color, size and option explicitly. Keep the chosen variant attached to your order so it can be checked when it arrives.',
'Order support works best with a clear timeline. Keep the listing address, order reference, warehouse inspection record and parcel tracking details together. Distinguish a problem before dispatch from a problem after international shipment, because different steps and policies may apply. Use the official enquiry channel and avoid sharing credentials.',
'International delivery is governed by the destination, the item and the selected logistics provider. Do not assume that a route used by another shopper is available for your parcel. Review the official restrictions and import requirements before paying for goods, and use accurate parcel information when submitting shipping.'
],
zh:[
'商品清单是研究入口而非结账页面。它的价值在于帮助你从选品思路找到原始商家。先明确商品类型、功能需求、尺寸和价位，再判断哪些详情值得进一步核对。单看标价低并不足以证明商品更值得购买。',
'第一次下单前先做计划，准确填写联系方式与收货资料，选择自己了解的合法商品。国内采购和国际运输是两个独立阶段，了解这一点可以避免第二次付款时感到意外。保存卖家、商品和所选规格，以便与入仓记录对照。',
'商品链接只是一个地址，并不是保证。不同平台的网址结构不一样，推广参数还可能使同一商品出现不同形式的链接。打开代购链接时应核对商品编号与卖家身份；商品已下架时回到原始目录重新筛选。',
'质检照片的价值取决于是否对照正确参考资料。建议列出颜色、尺寸、标签、外观和数量等检查事项。发货前看自己的实际质检记录，而不是仅依赖其他买家的历史照片。存在重要偏差时尽快联系代购。',
'国际运费取决于最终包装尺寸、重量、目的地和线路。先准备合理的包裹尺寸和重量，再用相同条件比较可用线路。没有这些条件的价格不能视为有效报价，还要为实际包装结果及额外费用预留空间。',
'便宜的商品也可能产生昂贵的国际运输费用。预算应分列商家价格、国内运费、国际寄送、可选仓库服务、汇率转换和适用的进口税费。分别记录才能比较方案，而非将商品标价误认为到手总价。',
'分批下单时，既要关注最晚一件商品的预计到仓时间，也要关注最早一件商品的仓储截止日。决定是否合包前，应比较重量、体积、限制和收货需求。简单记录每件商品的到仓状态可避免遗忘。',
'网上购物时，不同卖家的尺码标准可能不同。先拿一件已有合身商品做测量，再对照实际尺码表，明确选择颜色、尺码和款式。保留订单规格，商品入仓时可以逐项核对。',
'处理订单问题需要清楚的时间线。保存商品地址、订单编号、入仓质检记录和包裹物流信息。区分国际发货前后的问题，因为适用的操作和政策可能不同。通过官方咨询功能沟通，不要分享登录凭证。',
'国际配送受目的地、物品类别和物流商规则约束。其他买家的成功线路未必适用于你的包裹。购买前确认官方线路限制和进口要求，提交寄送时如实填写包裹资料。'
]};
Object.assign(faqData,{
es:`¿Qué es una hoja de Superbuy?|Directorio independiente con datos de cnfanssp.com; no vende ni garantiza autenticidad.
¿Cómo busco productos?|Escribe el nombre o categoría; se abre la búsqueda de cnfanssp.com.
¿Cómo uso un enlace de compra?|Abre el artículo original, elige Superbuy y verifica variante, cantidad y precio.
¿Qué diferencia hay entre Taobao, Weidian y 1688?|Son mercados distintos; comprueba vendedor, opciones y cantidad mínima.
¿Qué son las fotos QC?|Imágenes del artículo recibido en el almacén; no demuestran autenticidad.
¿Cómo compruebo talla y color?|Consulta las medidas y opciones del vendedor y confirma la variante exacta.
¿Por qué cambia el precio?|Precio, existencias y tipo de cambio pueden variar; confirma el total vigente.
¿Cómo funciona el envío?|El vendedor entrega al almacén; tras la inspección eliges artículos y ruta internacional.
¿Cómo calculo el envío?|Usa la calculadora oficial con destino, peso, dimensiones y categoría.
¿Qué es el peso volumétrico?|Algunas rutas cobran según el tamaño del paquete; comprueba la fórmula.
¿Por qué hay dos pagos?|Primero producto y gastos nacionales; luego envío internacional y servicios.
¿Cuánto dura el almacenamiento?|La guía indica 90 días gratis; consulta el plazo y política vigentes.
¿Puedo combinar artículos?|Sí, si cumplen las restricciones y límites; compara paquetes separados y consolidados.
¿Cómo rastreo mi paquete?|Consulta los datos de seguimiento en Mis paquetes tras el despacho.
¿Puedo devolver tras QC?|Consulta pronto al agente; depende del vendedor, plazo y estado.
¿Cómo me registro con seguridad?|Usa el dominio oficial, contraseña única y no compartas códigos.
¿Qué hago si el enlace falla?|Busca otra vez en la fuente y confirma que sea el artículo correcto.
¿Todos tienen fotos QC?|No; las fotos previas pueden faltar o pertenecer a otra variante.
¿Qué debo saber de aduanas?|Consulta restricciones e importación; declara contenido y valor reales.
¿Garantiza Superbuy la autenticidad?|No; verifica al vendedor y las afirmaciones de autenticidad.
¿Qué pasa si falla la importación del enlace?|Usa el formulario manual oficial con la URL y datos reales.
¿Cómo comparo los productos?|Compara enlaces, medidas, opciones y costes, no solo imágenes.
¿Pago en esta web?|No; la compra se realiza fuera. Algunos enlaces pueden ser afiliados.
¿Cómo contacto con soporte?|Usa el canal oficial y facilita la referencia sin compartir credenciales.`,
fr:`Qu’est-ce qu’un catalogue Superbuy ?|Annuaire indépendant alimenté par cnfanssp.com, sans vente ni garantie d’authenticité.
Comment rechercher un produit ?|Saisissez son nom ou sa catégorie pour ouvrir la recherche sur cnfanssp.com.
Comment utiliser un lien d’achat ?|Ouvrez la fiche originale, choisissez Superbuy et vérifiez variante, quantité et prix.
Taobao, Weidian et 1688 : quelles différences ?|Ce sont des plateformes distinctes; vérifiez vendeur, variantes et quantité minimale.
Que sont les photos QC ?|Des images du produit reçu en entrepôt, pas une preuve d’authenticité.
Comment vérifier taille et couleur ?|Consultez les mesures et options du vendeur et confirmez la variante.
Pourquoi le prix change-t-il ?|Prix, stock et taux de change varient; vérifiez le total actuel.
Comment fonctionne la livraison ?|Le vendeur livre à l’entrepôt; après inspection choisissez vos articles et la route.
Comment calculer les frais de port ?|Utilisez le calculateur officiel avec destination, poids, dimensions et catégorie.
Qu’est-ce que le poids volumétrique ?|Certaines routes facturent selon les dimensions; vérifiez la formule applicable.
Pourquoi deux paiements ?|D’abord article et frais nationaux, puis livraison internationale et services.
Quelle est la durée du stockage ?|Le guide indique 90 jours gratuits; vérifiez l’échéance et les règles actuelles.
Peut-on regrouper les articles ?|Oui, sous réserve des limites; comparez colis séparés et regroupés.
Comment suivre mon colis ?|Consultez le suivi dans Mes colis après expédition.
Peut-on retourner après le QC ?|Contactez vite l’agent; les conditions dépendent du vendeur, délai et état.
Comment s’inscrire en sécurité ?|Utilisez le domaine officiel, un mot de passe unique et gardez vos codes secrets.
Que faire si un lien expire ?|Recherchez de nouveau à la source; confirmez le produit exact.
Tous les articles ont-ils des photos QC ?|Non; les photos peuvent manquer ou montrer une autre variante.
Quelles règles douanières suivre ?|Vérifiez restrictions et importation; déclarez le contenu et la valeur réels.
Superbuy garantit-il l’authenticité ?|Non; vérifiez indépendamment le vendeur et ses affirmations.
Que faire si l’importation échoue ?|Utilisez le formulaire manuel officiel avec URL et données réelles.
Comment comparer les produits ?|Comparez liens, mesures, choix et coûts, pas seulement les photos.
Dois-je payer ici ?|Non; les achats se font ailleurs. Certains liens peuvent être affiliés.
Comment joindre l’assistance ?|Utilisez le canal officiel et la référence, sans partager vos identifiants.`,
de:`Was ist eine Superbuy-Produktliste?|Ein unabhängiges Verzeichnis mit Daten von cnfanssp.com; kein Verkauf oder Echtheitsversprechen.
Wie suche ich nach Produkten?|Gib Produktname oder Kategorie ein, um die Suche bei cnfanssp.com zu öffnen.
Wie nutze ich einen Kauflink?|Öffne das Originalangebot, wähle Superbuy und prüfe Variante, Menge und Preis.
Was unterscheidet Taobao, Weidian und 1688?|Verschiedene Marktplätze; prüfe Verkäufer, Optionen und Mindestmenge.
Was sind QC-Fotos?|Bilder der eingelagerten Ware; kein Echtheitsnachweis.
Wie prüfe ich Größe und Farbe?|Vergleiche Maße und Verkäuferoptionen und bestätige die richtige Variante.
Warum ändert sich der Preis?|Preis, Lagerbestand und Wechselkurs können variieren; prüfe die aktuelle Summe.
Wie funktioniert der Versand?|Der Verkäufer liefert ins Lager; nach Prüfung wählst du Artikel und Versandweg.
Wie berechne ich Versandkosten?|Nutze den offiziellen Rechner mit Ziel, Gewicht, Maßen und Warenart.
Was ist Volumengewicht?|Manche Wege berechnen nach Paketgröße; prüfe die jeweilige Formel.
Warum muss ich zweimal zahlen?|Zuerst Ware und Inlandskosten, danach Auslandsversand und gewählte Dienste.
Wie lange ist Lagerung möglich?|Der Ratgeber nennt 90 kostenlose Tage; prüfe Frist und aktuelle Regeln.
Kann ich Artikel zusammen versenden?|Ja, innerhalb der Beschränkungen; vergleiche Sammel- und Einzelpakete.
Wie verfolge ich mein Paket?|Sieh nach dem Versand unter Meine Pakete die Sendungsverfolgung.
Kann ich nach QC zurückgeben?|Kontaktiere den Agenten schnell; Verkäufer, Frist und Zustand bestimmen die Möglichkeit.
Wie registriere ich mich sicher?|Nutze die offizielle Domain, ein eigenes Passwort und teile keine Codes.
Was tun bei einem abgelaufenen Link?|Suche erneut an der Quelle und prüfe, ob es derselbe Artikel ist.
Haben alle Artikel QC-Fotos?|Nein; Bilder können fehlen oder eine andere Variante zeigen.
Was ist beim Zoll zu beachten?|Prüfe Importregeln und Beschränkungen; deklariere Inhalt und Wert korrekt.
Garantiert Superbuy die Echtheit?|Nein; prüfe Verkäufer und Echtheitsangaben unabhängig.
Was tun bei fehlgeschlagenem Linkimport?|Nutze das offizielle manuelle Formular mit echter URL und Produktdaten.
Wie vergleiche ich Angebote?|Vergleiche Links, Maße, Varianten und Kosten statt nur Bilder.
Bezahle ich auf dieser Seite?|Nein; Käufe finden extern statt. Manche Links sind möglicherweise Partnerlinks.
Wie erreiche ich den Support?|Nutze den offiziellen Kanal mit Bestellreferenz, ohne Zugangsdaten zu teilen.`,
it:`Cos’è un catalogo Superbuy?|Elenco indipendente alimentato da cnfanssp.com; non vende né garantisce autenticità.
Come cerco i prodotti?|Inserisci nome o categoria per aprire la ricerca su cnfanssp.com.
Come uso un link di acquisto?|Apri l’inserzione originale, scegli Superbuy e verifica variante, quantità e prezzo.
Che differenza c’è tra Taobao, Weidian e 1688?|Sono mercati diversi; verifica venditore, opzioni e quantità minima.
Cosa sono le foto QC?|Immagini del prodotto ricevuto in magazzino; non provano autenticità.
Come controllo taglia e colore?|Confronta misure e opzioni del venditore, conferma la variante esatta.
Perché cambia il prezzo?|Prezzo, disponibilità e cambio possono variare; verifica il totale attuale.
Come funziona la spedizione?|Il venditore consegna al magazzino; dopo controllo scegli articoli e percorso.
Come calcolo la spedizione?|Usa il calcolatore ufficiale con destinazione, peso, dimensioni e categoria.
Cos’è il peso volumetrico?|Alcune rotte addebitano secondo le dimensioni; verifica la formula.
Perché due pagamenti?|Prima prodotto e costi nazionali, poi spedizione internazionale e servizi.
Quanto dura il deposito?|La guida indica 90 giorni gratuiti; verifica scadenza e regole vigenti.
Posso unire più prodotti?|Sì, rispettando i limiti; confronta pacchi separati e consolidati.
Come traccio il pacco?|Consulta il tracciamento in I miei pacchi dopo la spedizione.
Posso restituire dopo il QC?|Contatta presto l’agente; dipende da venditore, tempi e condizioni.
Come mi registro in sicurezza?|Usa il dominio ufficiale, password unica e non condividere codici.
Cosa faccio se il link scade?|Cerca di nuovo alla fonte e verifica il prodotto esatto.
Tutti i prodotti hanno foto QC?|No; le foto possono mancare o mostrare una variante diversa.
Cosa devo sapere sulla dogana?|Verifica restrizioni e importazione; dichiara correttamente contenuto e valore.
Superbuy garantisce l’autenticità?|No; verifica indipendentemente venditore e affermazioni.
E se l’importazione del link fallisce?|Usa il modulo manuale ufficiale con URL e dati reali.
Come confronto i prodotti?|Confronta link, misure, opzioni e costi, non soltanto immagini.
Pago su questo sito?|No; gli acquisti avvengono altrove. Alcuni link possono essere affiliati.
Come contatto l’assistenza?|Usa il canale ufficiale e il riferimento ordine senza condividere credenziali.`,
pt:`O que é um catálogo Superbuy?|Diretório independente com dados de cnfanssp.com; não vende nem garante autenticidade.
Como procuro produtos?|Introduz nome ou categoria para abrir a pesquisa de cnfanssp.com.
Como uso um link de compra?|Abre o anúncio original, escolhe Superbuy e confirma variante, quantidade e preço.
Qual é a diferença entre Taobao, Weidian e 1688?|São mercados diferentes; verifica vendedor, opções e quantidade mínima.
O que são fotos QC?|Imagens do artigo recebido no armazém; não provam autenticidade.
Como confirmo tamanho e cor?|Compara medidas e opções do vendedor e confirma a variante.
Por que muda o preço?|Preço, stock e câmbio podem variar; confirma o total atual.
Como funciona o envio?|O vendedor entrega no armazém; após inspeção escolhe artigos e rota.
Como calculo os portes?|Usa a calculadora oficial com destino, peso, dimensões e categoria.
O que é peso volumétrico?|Algumas rotas cobram pelas dimensões; verifica a fórmula.
Por que existem dois pagamentos?|Primeiro artigo e custos nacionais; depois envio internacional e serviços.
Quanto dura o armazenamento?|O guia indica 90 dias gratuitos; verifica prazo e regras atuais.
Posso juntar vários artigos?|Sim, dentro dos limites; compara volumes separados e consolidados.
Como acompanho a encomenda?|Consulta o rastreio em Minhas Encomendas depois do envio.
Posso devolver após QC?|Contacta rapidamente o agente; depende do vendedor, prazo e estado.
Como me registo com segurança?|Usa o domínio oficial, senha exclusiva e não partilhes códigos.
O que fazer se um link expirar?|Pesquisa novamente na fonte e confirma o artigo certo.
Todos os artigos têm fotos QC?|Não; podem faltar ou mostrar uma variante diferente.
O que devo saber sobre alfândega?|Verifica restrições e regras de importação; declara conteúdo e valor reais.
A Superbuy garante autenticidade?|Não; verifica vendedor e alegações de forma independente.
E se falhar a importação do link?|Usa o formulário manual oficial com URL e dados reais.
Como comparo os artigos?|Compara links, medidas, opções e custos, não só fotos.
Pago neste site?|Não; a compra é externa. Alguns links podem ser afiliados.
Como contacto o suporte?|Usa o canal oficial e a referência do pedido sem partilhar credenciais.`,
pl:`Czym jest katalog Superbuy?|Niezależny katalog z danymi cnfanssp.com; nie sprzedaje i nie gwarantuje autentyczności.
Jak szukać produktów?|Wpisz nazwę lub kategorię, aby otworzyć wyszukiwanie cnfanssp.com.
Jak użyć linku zakupu?|Otwórz oryginalną ofertę, wybierz Superbuy i sprawdź wariant, ilość oraz cenę.
Czym różnią się Taobao, Weidian i 1688?|To różne platformy; sprawdź sprzedawcę, opcje i minimalną ilość.
Co to są zdjęcia QC?|Zdjęcia towaru przyjętego do magazynu; nie dowodzą autentyczności.
Jak sprawdzić rozmiar i kolor?|Porównaj wymiary i opcje sprzedawcy; potwierdź wariant.
Dlaczego cena się zmienia?|Cena, dostępność i kurs mogą się zmieniać; potwierdź aktualną sumę.
Jak działa wysyłka?|Sprzedawca dostarcza do magazynu; po kontroli wybierz towary i trasę.
Jak obliczyć koszty wysyłki?|Użyj oficjalnego kalkulatora z celem, wagą, wymiarami i kategorią.
Co to waga gabarytowa?|Niektóre trasy rozliczają wymiary paczki; sprawdź wzór.
Dlaczego są dwie płatności?|Najpierw produkt i koszty krajowe, potem transport międzynarodowy i usługi.
Jak długo można magazynować?|Poradnik podaje 90 bezpłatnych dni; sprawdź termin i aktualne zasady.
Czy można połączyć produkty?|Tak, w granicach ograniczeń; porównaj oddzielne paczki z jedną zbiorczą.
Jak śledzić paczkę?|Po wysyłce sprawdź śledzenie w Moich paczkach.
Czy mogę zwrócić po QC?|Szybko skontaktuj się z agentem; decyduje sprzedawca, termin i stan.
Jak bezpiecznie się zarejestrować?|Użyj oficjalnej domeny, osobnego hasła i nie udostępniaj kodów.
Co gdy link wygaśnie?|Wyszukaj ponownie u źródła i potwierdź właściwy produkt.
Czy każdy produkt ma zdjęcia QC?|Nie; zdjęcia mogą nie istnieć albo dotyczyć innego wariantu.
Jakie zasady celne obowiązują?|Sprawdź ograniczenia i import; deklaruj prawdziwą treść i wartość.
Czy Superbuy gwarantuje autentyczność?|Nie; niezależnie sprawdź sprzedawcę i jego deklaracje.
Co gdy import linku nie działa?|Użyj oficjalnego formularza ręcznego z prawdziwym URL i danymi.
Jak porównać produkty?|Porównaj linki, miary, opcje i koszty, nie tylko zdjęcia.
Czy płacę na tej stronie?|Nie; zakupy odbywają się poza nią. Niektóre linki mogą być afiliacyjne.
Jak skontaktować się z pomocą?|Użyj oficjalnego kanału i numeru zamówienia bez ujawniania danych logowania.`,
nl:`Wat is een Superbuy-productlijst?|Onafhankelijke catalogus met gegevens van cnfanssp.com; geen verkoop of echtheidsgarantie.
Hoe zoek ik producten?|Voer naam of categorie in; de zoekpagina van cnfanssp.com opent.
Hoe gebruik ik een kooplink?|Open de originele aanbieding, kies Superbuy en controleer variant, aantal en prijs.
Wat verschilt tussen Taobao, Weidian en 1688?|Verschillende marktplaatsen; controleer verkoper, opties en minimumaantal.
Wat zijn QC-foto’s?|Inspectiefoto’s van ontvangen goederen; geen bewijs van echtheid.
Hoe controleer ik maat en kleur?|Vergelijk afmetingen en verkopersopties en bevestig de juiste variant.
Waarom verandert de prijs?|Prijs, voorraad en wisselkoers variëren; controleer het actuele totaal.
Hoe werkt verzending?|De verkoper levert bij het magazijn; na controle kies je artikelen en route.
Hoe bereken ik verzendkosten?|Gebruik de officiële calculator met bestemming, gewicht, afmetingen en categorie.
Wat is volumegewicht?|Sommige routes rekenen op pakketafmetingen; controleer de formule.
Waarom twee betalingen?|Eerst product en binnenlandse kosten, daarna internationaal vervoer en diensten.
Hoe lang wordt voorraad opgeslagen?|De gids noemt 90 gratis dagen; controleer termijn en actuele regels.
Kan ik artikelen combineren?|Ja, binnen de beperkingen; vergelijk losse en gecombineerde pakketten.
Hoe volg ik mijn pakket?|Bekijk na verzending de tracking bij Mijn pakketten.
Kan ik na QC retourneren?|Neem snel contact op; verkoper, termijn en conditie zijn bepalend.
Hoe registreer ik veilig?|Gebruik het officiële domein, een uniek wachtwoord en deel geen codes.
Wat als een link vervalt?|Zoek opnieuw bij de bron en controleer het juiste artikel.
Heeft elk artikel QC-foto’s?|Nee; foto’s kunnen ontbreken of een andere variant tonen.
Wat moet ik weten over douane?|Controleer importregels en beperkingen; verklaar werkelijke inhoud en waarde.
Garandeert Superbuy echtheid?|Nee; controleer verkoper en claims onafhankelijk.
Wat als de automatische linkimport mislukt?|Gebruik het officiële handmatige formulier met echte URL en gegevens.
Hoe vergelijk ik producten?|Vergelijk links, maten, opties en kosten, niet alleen foto’s.
Betaal ik op deze site?|Nee; aankopen gaan extern. Sommige links kunnen partnerlinks zijn.
Hoe bereik ik ondersteuning?|Gebruik het officiële kanaal met orderreferentie; deel geen inloggegevens.`,
ja:`Superbuy 商品リストとは？|cnfanssp.com の情報を使う独立した商品案内です。販売や真贋保証は行いません。
商品を検索するには？|商品名やカテゴリーを入力すると cnfanssp.com の検索結果が開きます。
購入リンクの使い方は？|元の商品ページから Superbuy を選び、仕様・数量・価格を確認します。
淘宝・微店・1688 の違いは？|異なる市場です。販売店、選択肢、最低購入数を確認しましょう。
QC 写真とは？|倉庫に届いた商品の検品写真です。真贋の証明ではありません。
サイズと色の確認方法は？|販売店の寸法表と選択肢を比較し、希望の仕様を確定します。
価格が変わるのはなぜ？|価格・在庫・為替は変動します。支払い前に最新の合計額を確認してください。
配送の流れは？|販売店から倉庫へ届き、検品後に商品と配送ルートを選びます。
送料を計算するには？|公式計算機に配送先、重量、寸法、商品分類を入力します。
容積重量とは？|荷物の寸法で料金が決まるルートがあります。計算式を確認してください。
なぜ支払いが2回ある？|最初は商品と国内費用、次は国際送料と選択したサービスです。
倉庫保管期間は？|ガイドでは90日間無料とされています。最新規約と期限を確認してください。
複数商品をまとめて送れる？|制限内で可能です。まとめた場合と個別配送の費用を比較してください。
荷物を追跡するには？|発送後に My Superbuy の荷物ページで追跡情報を確認します。
QC 後に返品できる？|速やかに代理店へ相談してください。販売店、期限、状態によって異なります。
安全な登録方法は？|公式ドメインを使い、別個のパスワードを設定し、認証コードを共有しないでください。
リンク切れの場合は？|掲載元で再検索し、同じ商品かどうかを確認します。
すべての商品に QC 写真はある？|いいえ。写真がない場合や別の仕様の写真もあります。
税関についての注意点は？|輸入条件と制限を確認し、内容物と金額を正確に申告してください。
Superbuy は真贋を保証する？|いいえ。販売店と主張を独立して確認しましょう。
リンクの自動読み込みに失敗したら？|公式手動注文フォームに実際の URL と商品情報を入力します。
商品を比較するには？|写真だけでなくリンク、寸法、仕様、費用を比べます。
このサイトで支払う？|いいえ。購入は外部公式ページです。一部リンクは広告リンクの場合があります。
サポートに連絡するには？|公式窓口で注文番号を伝え、認証情報は共有しないでください。`
});
Object.assign(faqData,{
ro:`Ce este catalogul Superbuy?|Catalog independent cu date de la cnfanssp.com; nu vinde și nu garantează autenticitatea.
Cum caut produse?|Introdu numele sau categoria pentru a deschide căutarea cnfanssp.com.
Cum folosesc un link de cumpărare?|Deschide oferta originală, alege Superbuy și verifică varianta, cantitatea și prețul.
Cum diferă Taobao, Weidian și 1688?|Sunt piețe diferite; verifică vânzătorul, opțiunile și cantitatea minimă.
Ce sunt fotografiile QC?|Imagini ale produsului primit la depozit, nu dovadă de autenticitate.
Cum verific mărimea și culoarea?|Compară dimensiunile și opțiunile vânzătorului; confirmă varianta.
De ce se schimbă prețul?|Prețul, stocul și cursul pot varia; verifică totalul curent.
Cum funcționează livrarea?|Vânzătorul livrează la depozit; după verificare alegi articolele și ruta.
Cum calculez transportul?|Folosește calculatorul oficial cu destinația, greutatea, dimensiunile și categoria.
Ce este greutatea volumetrică?|Unele rute taxează după dimensiunile coletului; verifică formula.
De ce sunt două plăți?|Mai întâi produsul și costurile interne, apoi transportul internațional și serviciile.
Cât durează depozitarea?|Ghidul indică 90 de zile gratuite; verifică termenul și regulile actuale.
Pot combina articole?|Da, în limitele admise; compară coletele separate și consolidate.
Cum urmăresc coletul?|Verifică urmărirea în Coletele mele după expediere.
Pot returna după QC?|Contactează agentul repede; depinde de vânzător, termen și stare.
Cum mă înregistrez în siguranță?|Folosește domeniul oficial, parolă unică și nu distribui coduri.
Ce fac dacă linkul expiră?|Caută din nou la sursă și verifică articolul exact.
Toate articolele au fotografii QC?|Nu; pot lipsi sau pot arăta altă variantă.
Ce trebuie să știu despre vamă?|Verifică restricțiile și importul; declară conținutul și valoarea reale.
Superbuy garantează autenticitatea?|Nu; verifică independent vânzătorul și afirmațiile.
Ce fac dacă importul linkului eșuează?|Folosește formularul manual oficial cu URL și date reale.
Cum compar produsele?|Compară linkuri, măsuri, opțiuni și costuri, nu doar imagini.
Plătesc pe acest site?|Nu; cumpărăturile se fac extern. Unele linkuri pot fi afiliate.
Cum contactez asistența?|Folosește canalul oficial și referința comenzii, fără date de acces.`,
sv:`Vad är en Superbuy-produktlista?|Oberoende katalog med data från cnfanssp.com; säljer inte och lovar inte äkthet.
Hur söker jag produkter?|Ange namn eller kategori för att öppna sökningen på cnfanssp.com.
Hur använder jag en köplänk?|Öppna originalannonsen, välj Superbuy och kontrollera variant, antal och pris.
Vad skiljer Taobao, Weidian och 1688?|Olika marknadsplatser; kontrollera säljare, alternativ och minsta antal.
Vad är QC-foton?|Bilder av mottagna varor på lagret, inte äkthetsbevis.
Hur kontrollerar jag storlek och färg?|Jämför säljarens mått och alternativ; bekräfta rätt variant.
Varför ändras priset?|Pris, lager och växelkurs kan variera; kontrollera aktuell totalsumma.
Hur fungerar frakten?|Säljaren levererar till lagret; efter kontroll väljer du varor och fraktväg.
Hur beräknar jag fraktkostnad?|Använd officiella kalkylatorn med destination, vikt, mått och kategori.
Vad är volymvikt?|Vissa fraktvägar debiterar paketstorlek; kontrollera formeln.
Varför två betalningar?|Först vara och inrikeskostnader, sedan internationell frakt och tjänster.
Hur länge kan varor lagras?|Guiden anger 90 dagar gratis; kontrollera tidsfrist och aktuella regler.
Kan jag slå ihop varor?|Ja, inom begränsningar; jämför separata och samlade paket.
Hur spårar jag paketet?|Kontrollera spårning under Mina paket efter avsändning.
Kan jag returnera efter QC?|Kontakta agenten snabbt; säljare, tidsfrist och skick avgör.
Hur registrerar jag mig säkert?|Använd officiell domän, unikt lösenord och dela inga koder.
Vad gör jag om länken upphör?|Sök igen hos källan och kontrollera rätt vara.
Har alla varor QC-foton?|Nej; foton kan saknas eller visa en annan variant.
Vad gäller för tull?|Kontrollera importkrav och begränsningar; deklarera faktiskt innehåll och värde.
Garanterar Superbuy äkthet?|Nej; kontrollera säljaren och påståenden självständigt.
Vad gör jag om länkimporten misslyckas?|Använd officiellt manuellt formulär med riktig URL och data.
Hur jämför jag produkter?|Jämför länkar, mått, alternativ och kostnader, inte bara foton.
Betalar jag på denna sida?|Nej; köp sker externt. Vissa länkar kan vara affiliatelänkar.
Hur kontaktar jag support?|Använd officiell kanal och orderreferens utan att dela inloggning.`,
da:`Hvad er et Superbuy-produktkatalog?|Uafhængigt katalog med data fra cnfanssp.com; ingen salg eller garanti for ægthed.
Hvordan søger jeg produkter?|Indtast navn eller kategori for at åbne søgning på cnfanssp.com.
Hvordan bruger jeg et købslink?|Åbn originalt opslag, vælg Superbuy og kontrollér variant, antal og pris.
Hvad er forskellen på Taobao, Weidian og 1688?|Forskellige markedspladser; kontrollér sælger, valgmuligheder og minimumsantal.
Hvad er QC-fotos?|Billeder af modtagne varer på lageret, ikke bevis for ægthed.
Hvordan tjekker jeg størrelse og farve?|Sammenlign sælgers mål og valg; bekræft den rigtige variant.
Hvorfor ændrer prisen sig?|Pris, lager og valutakurs kan variere; kontrollér aktuelt beløb.
Hvordan fungerer forsendelse?|Sælger leverer til lager; efter kontrol vælges varer og rute.
Hvordan beregner jeg fragt?|Brug officiel beregner med destination, vægt, mål og kategori.
Hvad er volumenvægt?|Nogle ruter beregner efter pakkens mål; kontrollér formlen.
Hvorfor to betalinger?|Først vare og indenlandske gebyrer, derefter international fragt og tjenester.
Hvor længe kan varer opbevares?|Guiden angiver 90 gratis dage; tjek frist og aktuelle regler.
Kan jeg samle flere varer?|Ja inden for begrænsninger; sammenlign separate og samlede pakker.
Hvordan sporer jeg pakken?|Se sporingen under Mine pakker efter afsendelse.
Kan jeg returnere efter QC?|Kontakt agenten hurtigt; sælger, frist og stand afgør det.
Hvordan registrerer jeg mig sikkert?|Brug officielt domæne, unik adgangskode og del ikke koder.
Hvad hvis et link udløber?|Søg igen hos kilden og kontrollér den rigtige vare.
Har alle varer QC-fotos?|Nej; fotos kan mangle eller vise en anden variant.
Hvad gælder for told?|Tjek importkrav og begrænsninger; angiv korrekt indhold og værdi.
Garanterer Superbuy ægthed?|Nej; kontrollér sælger og påstande uafhængigt.
Hvad hvis linkimport fejler?|Brug den officielle manuelle formular med rigtig URL og produktdata.
Hvordan sammenligner jeg varer?|Sammenlign links, mål, valg og omkostninger, ikke blot billeder.
Betaler jeg på dette websted?|Nej; køb foregår eksternt. Nogle links kan være affiliate-links.
Hvordan kontakter jeg support?|Brug officiel kanal og ordrereference uden at dele loginoplysninger.`,
fi:`Mikä on Superbuy-tuoteluettelo?|Itsenäinen hakemisto, jonka tiedot tulevat cnfanssp.comista; ei myyntiä tai aitoustakuuta.
Miten haen tuotteita?|Syötä nimi tai kategoria, niin cnfanssp.comin haku avautuu.
Miten käytän ostolinkkiä?|Avaa alkuperäinen ilmoitus, valitse Superbuy ja tarkista vaihtoehto, määrä ja hinta.
Miten Taobao, Weidian ja 1688 eroavat?|Ne ovat eri markkinapaikkoja; tarkista myyjä, vaihtoehdot ja vähimmäismäärä.
Mitä QC-kuvat ovat?|Kuvia varastoon saapuneesta tavarasta, eivät aitoustodisteita.
Miten tarkistan koon ja värin?|Vertaa myyjän mittoja ja vaihtoehtoja; vahvista oikea vaihtoehto.
Miksi hinta muuttuu?|Hinta, saatavuus ja valuuttakurssi vaihtelevat; tarkista nykyinen kokonaishinta.
Miten toimitus toimii?|Myyjä toimittaa varastoon; tarkastuksen jälkeen valitset tuotteet ja reitin.
Miten arvioin toimituskulut?|Käytä virallista laskuria: kohde, paino, mitat ja tuoteryhmä.
Mitä tilavuuspaino tarkoittaa?|Jotkin reitit veloittavat paketin mittojen mukaan; tarkista kaava.
Miksi maksuja on kaksi?|Ensin tuote ja kotimaan kulut, sitten kansainvälinen toimitus ja palvelut.
Kuinka kauan tavaraa säilytetään?|Ohjeessa mainitaan 90 ilmaista päivää; tarkista määräaika ja nykyiset ehdot.
Voinko yhdistää tuotteita?|Kyllä rajoitusten puitteissa; vertaa erillisiä ja yhdistettyjä paketteja.
Miten seuraan pakettia?|Katso seuranta Omat paketit -osiosta lähetyksen jälkeen.
Voinko palauttaa QC:n jälkeen?|Ota nopeasti yhteyttä agenttiin; myyjä, määräaika ja kunto ratkaisevat.
Miten rekisteröidyn turvallisesti?|Käytä virallista verkkotunnusta ja omaa salasanaa; älä jaa koodeja.
Entä jos linkki vanhenee?|Hae uudelleen lähteestä ja varmista oikea tuote.
Onko kaikilla tuotteilla QC-kuvia?|Ei; kuvia voi puuttua tai ne voivat esittää eri vaihtoehtoa.
Mitä tullista on tiedettävä?|Tarkista tuontivaatimukset ja rajoitukset; ilmoita oikea sisältö ja arvo.
Takaako Superbuy aitouden?|Ei; tarkista myyjä ja aitousväitteet riippumattomasti.
Entä jos linkin tuonti epäonnistuu?|Käytä virallista käsin täytettävää lomaketta oikeilla tiedoilla.
Miten vertailen tuotteita?|Vertaa linkkejä, mittoja, vaihtoehtoja ja kuluja, ei vain kuvia.
Maksetaanko tällä sivustolla?|Ei; ostot tehdään muualla. Osa linkeistä voi olla kumppanuuslinkkejä.
Miten otan yhteyttä tukeen?|Käytä virallista kanavaa ja tilausviitettä; älä jaa kirjautumistietoja.`,
el:`Τι είναι ο κατάλογος Superbuy;|Ανεξάρτητος κατάλογος από cnfanssp.com, χωρίς πωλήσεις ή εγγύηση γνησιότητας.
Πώς αναζητώ προϊόντα;|Πληκτρολόγησε όνομα ή κατηγορία για αναζήτηση στο cnfanssp.com.
Πώς χρησιμοποιώ σύνδεσμο αγοράς;|Άνοιξε την αρχική καταχώριση, επίλεξε Superbuy και έλεγξε επιλογή, ποσότητα, τιμή.
Τι διαφορά έχουν Taobao, Weidian και 1688;|Διαφορετικές αγορές· έλεγξε πωλητή, επιλογές και ελάχιστη ποσότητα.
Τι είναι οι φωτογραφίες QC;|Εικόνες του προϊόντος στην αποθήκη, όχι απόδειξη γνησιότητας.
Πώς ελέγχω μέγεθος και χρώμα;|Σύγκρινε τις διαστάσεις και επιλογές του πωλητή· επιβεβαίωσε την παραλλαγή.
Γιατί αλλάζει η τιμή;|Τιμή, απόθεμα και ισοτιμία αλλάζουν· έλεγξε το τρέχον σύνολο.
Πώς λειτουργεί η αποστολή;|Ο πωλητής στέλνει στην αποθήκη· μετά τον έλεγχο επιλέγεις προϊόντα και διαδρομή.
Πώς υπολογίζω μεταφορικά;|Χρησιμοποίησε τον επίσημο υπολογιστή με προορισμό, βάρος, διαστάσεις και κατηγορία.
Τι είναι το ογκομετρικό βάρος;|Ορισμένες διαδρομές χρεώνουν βάσει διαστάσεων· έλεγξε τον τύπο.
Γιατί δύο πληρωμές;|Πρώτα προϊόν και εγχώρια έξοδα, μετά διεθνής αποστολή και υπηρεσίες.
Πόσο διαρκεί η αποθήκευση;|Ο οδηγός αναφέρει 90 δωρεάν ημέρες· έλεγξε προθεσμία και ισχύοντες κανόνες.
Μπορώ να συνδυάσω προϊόντα;|Ναι, εντός περιορισμών· σύγκρινε ξεχωριστά και ενοποιημένα δέματα.
Πώς παρακολουθώ το δέμα;|Δες την παρακολούθηση στα δέματά σου μετά την αποστολή.
Μπορώ να επιστρέψω μετά το QC;|Επικοινώνησε γρήγορα με τον πράκτορα· εξαρτάται από πωλητή, προθεσμία, κατάσταση.
Πώς εγγράφομαι με ασφάλεια;|Χρησιμοποίησε επίσημο τομέα και μοναδικό κωδικό· μην κοινοποιείς κωδικούς ασφαλείας.
Τι κάνω αν λήξει ο σύνδεσμος;|Αναζήτησε ξανά στην πηγή και επιβεβαίωσε το σωστό προϊόν.
Έχουν όλα φωτογραφίες QC;|Όχι· μπορεί να λείπουν ή να δείχνουν άλλη παραλλαγή.
Τι ισχύει για το τελωνείο;|Έλεγξε εισαγωγές και περιορισμούς· δήλωσε πραγματικό περιεχόμενο και αξία.
Εγγυάται το Superbuy γνησιότητα;|Όχι· επαλήθευσε ανεξάρτητα πωλητή και ισχυρισμούς.
Αν αποτύχει η εισαγωγή συνδέσμου;|Χρησιμοποίησε την επίσημη χειροκίνητη φόρμα με πραγματικά δεδομένα.
Πώς συγκρίνω προϊόντα;|Σύγκρινε συνδέσμους, διαστάσεις, επιλογές και κόστος, όχι μόνο φωτογραφίες.
Πληρώνω εδώ;|Όχι· οι αγορές γίνονται αλλού. Μερικοί σύνδεσμοι μπορεί να είναι συνεργατών.
Πώς επικοινωνώ με την υποστήριξη;|Χρησιμοποίησε επίσημο κανάλι με αναφορά παραγγελίας, χωρίς στοιχεία σύνδεσης.`,
cs:`Co je katalog Superbuy?|Nezávislý katalog s daty cnfanssp.com; neprodává ani nezaručuje pravost.
Jak hledat produkty?|Zadej název nebo kategorii a otevře se vyhledávání cnfanssp.com.
Jak použít nákupní odkaz?|Otevři původní nabídku, vyber Superbuy a ověř variantu, množství a cenu.
Jaký je rozdíl mezi Taobao, Weidian a 1688?|Jsou to různé trhy; ověř prodejce, možnosti a minimální množství.
Co jsou QC fotografie?|Snímky zboží přijatého do skladu; nejsou důkazem pravosti.
Jak ověřit velikost a barvu?|Porovnej rozměry a možnosti prodejce a potvrď variantu.
Proč se mění cena?|Cena, sklad a kurz se mohou měnit; ověř aktuální součet.
Jak funguje doprava?|Prodejce doručí do skladu; po kontrole vybereš zboží a trasu.
Jak vypočítat dopravu?|Použij oficiální kalkulátor s cílem, hmotností, rozměry a kategorií.
Co je objemová hmotnost?|Některé trasy účtují podle rozměrů balíku; ověř vzorec.
Proč jsou dvě platby?|Nejdříve produkt a domácí náklady, poté mezinárodní doprava a služby.
Jak dlouho lze skladovat?|Průvodce uvádí 90 dní zdarma; ověř termín a aktuální pravidla.
Lze zboží spojit do balíku?|Ano v rámci omezení; porovnej samostatné a spojené balíky.
Jak sledovat zásilku?|Po odeslání najdi sledování v přehledu balíků.
Lze vrátit zboží po QC?|Rychle kontaktuj agenta; záleží na prodejci, termínu a stavu.
Jak se bezpečně registrovat?|Použij oficiální doménu, jedinečné heslo a nesdílej kódy.
Co když odkaz nefunguje?|Vyhledej znovu u zdroje a potvrď správný produkt.
Mají všechny produkty QC fotografie?|Ne; mohou chybět nebo ukazovat jinou variantu.
Co je třeba vědět o clu?|Ověř dovoz a omezení; deklaruj skutečný obsah a hodnotu.
Zaručuje Superbuy pravost?|Ne; nezávisle ověř prodejce a tvrzení.
Co když import odkazu selže?|Použij oficiální ruční formulář se skutečnou URL a údaji.
Jak porovnávat produkty?|Porovnej odkazy, rozměry, varianty a náklady, nejen fotky.
Platím na tomto webu?|Ne; nákup probíhá externě. Některé odkazy mohou být partnerské.
Jak kontaktovat podporu?|Použij oficiální kanál s referencí objednávky, nesdílej přihlašovací údaje.`,
hu:`Mi a Superbuy termékkatalógus?|Független katalógus a cnfanssp.com adataival; nem értékesít és nem garantál eredetiséget.
Hogyan kereshetek terméket?|Írd be a nevet vagy kategóriát, és megnyílik a cnfanssp.com keresője.
Hogyan használom a vásárlási linket?|Nyisd meg az eredeti ajánlatot, válaszd a Superbuyt, ellenőrizd a változatot, mennyiséget és árat.
Mi a Taobao, Weidian és 1688 közötti különbség?|Eltérő piacterek; ellenőrizd eladót, opciókat és minimális mennyiséget.
Mik a QC-fotók?|Raktárba érkezett termékek képei, nem eredetiségi bizonyítékok.
Hogyan ellenőrzöm a méretet és színt?|Hasonlítsd össze a méreteket és opciókat; erősítsd meg a változatot.
Miért változik az ár?|Ár, készlet és árfolyam változhat; ellenőrizd a teljes összeget.
Hogyan működik a szállítás?|Az eladó raktárba szállít; ellenőrzés után válassz terméket és útvonalat.
Hogyan számolom a szállítási díjat?|Használd a hivatalos kalkulátort célállomással, súllyal, méretekkel és kategóriával.
Mi a térfogatsúly?|Egyes útvonalak méret szerint számláznak; ellenőrizd a képletet.
Miért két fizetés van?|Először áru és belföldi költség, majd nemzetközi szállítás és szolgáltatások.
Meddig tárolható az áru?|Az útmutató 90 ingyenes napot említ; ellenőrizd a határidőt és szabályokat.
Összevonhatok több terméket?|Igen, a korlátozásokon belül; hasonlítsd össze a külön és egyesített csomagokat.
Hogyan követem a csomagot?|Feladás után nézd meg a követést a csomagjaid között.
Visszaküldhetem QC után?|Gyorsan keresd az ügynököt; az eladó, határidő és állapot dönt.
Hogyan regisztrálok biztonságosan?|Hivatalos domain, egyedi jelszó; ne oszd meg a kódokat.
Mi van, ha lejár a link?|Keress újra a forrásnál és ellenőrizd a megfelelő terméket.
Minden termékhez van QC-fotó?|Nem; hiányozhat vagy más változatot mutathat.
Mit kell tudni a vámról?|Ellenőrizd az importszabályokat; valós tartalmat és értéket jelents be.
Garantálja a Superbuy az eredetiséget?|Nem; önállóan ellenőrizd az eladót és állításait.
Mi van, ha nem működik a linkimport?|Használd a hivatalos kézi űrlapot valós URL-lel és adatokkal.
Hogyan hasonlítsam össze a termékeket?|Linkeket, méreteket, opciókat és költségeket hasonlíts össze, ne csak képeket.
Ezen a webhelyen fizetek?|Nem; a vásárlás külső oldalon történik. Néhány link partnerlink lehet.
Hogyan érem el az ügyfélszolgálatot?|Hivatalos csatornán add meg a rendelési hivatkozást, belépési adatokat ne adj meg.`,
bg:`Какво е каталогът Superbuy?|Независим каталог с данни от cnfanssp.com; не продава и не гарантира автентичност.
Как да търся продукти?|Въведи име или категория за търсене в cnfanssp.com.
Как се използва линк за покупка?|Отвори оригиналната обява, избери Superbuy и провери вариант, количество и цена.
Каква е разликата между Taobao, Weidian и 1688?|Различни пазари; провери продавача, опциите и минималното количество.
Какво са снимките QC?|Снимки на получената в склада стока; не доказват автентичност.
Как да проверя размер и цвят?|Сравни размерите и опциите на продавача и потвърди варианта.
Защо цената се променя?|Цена, наличност и курс могат да се променят; провери текущата сума.
Как работи доставката?|Продавачът доставя в склада; след проверка избираш стоки и маршрут.
Как да изчисля доставката?|Използвай официалния калкулатор с дестинация, тегло, размери и категория.
Какво е обемно тегло?|Някои маршрути таксуват по размер на пратката; провери формулата.
Защо има две плащания?|Първо продуктът и местните разходи, после международната доставка и услугите.
Колко време се съхраняват стоките?|Ръководството посочва 90 безплатни дни; провери срока и актуалните правила.
Мога ли да обединя стоки?|Да, в рамките на ограниченията; сравни отделни и обединени пратки.
Как да проследя пратката?|След изпращане виж проследяването в моите пратки.
Мога ли да върна след QC?|Свържи се бързо с агента; зависи от продавача, срока и състоянието.
Как да се регистрирам безопасно?|Използвай официалния домейн и уникална парола; не споделяй кодове.
Какво ако линкът изтече?|Потърси отново в източника и потвърди правилния продукт.
Всички продукти ли имат QC снимки?|Не; може да липсват или да показват друг вариант.
Какво трябва да знам за митницата?|Провери вноса и ограниченията; декларирай действително съдържание и стойност.
Superbuy гарантира ли автентичност?|Не; провери независимо продавача и твърденията.
Какво ако автоматичният импорт не работи?|Използвай официалната ръчна форма с реален URL и данни.
Как да сравня продуктите?|Сравнявай линкове, размери, опции и разходи, не само снимки.
Плащам ли на този сайт?|Не; покупките са външни. Някои линкове може да са партньорски.
Как да се свържа с поддръжката?|Използвай официалния канал с номер на поръчка без данни за вход.`
});
Object.assign(faqData,{
sk:`Čo je katalóg Superbuy?|Nezávislý katalóg s dátami cnfanssp.com; nepredáva ani nezaručuje pravosť.
Ako hľadať produkty?|Zadaj názov alebo kategóriu a otvorí sa vyhľadávanie cnfanssp.com.
Ako použiť nákupný odkaz?|Otvor pôvodnú ponuku, vyber Superbuy a over variant, množstvo a cenu.
Aký je rozdiel medzi Taobao, Weidian a 1688?|Rôzne trhy; over predajcu, možnosti a minimálne množstvo.
Čo sú fotografie QC?|Snímky tovaru prijatého do skladu; nie sú dôkazom pravosti.
Ako overiť veľkosť a farbu?|Porovnaj rozmery a možnosti predajcu a potvrď variant.
Prečo sa mení cena?|Cena, zásoby a kurz sa môžu meniť; over aktuálnu sumu.
Ako funguje doprava?|Predajca doručí do skladu; po kontrole vyberieš tovar a trasu.
Ako vypočítať dopravu?|Použi oficiálnu kalkulačku s cieľom, hmotnosťou, rozmermi a kategóriou.
Čo je objemová hmotnosť?|Niektoré trasy účtujú podľa rozmerov balíka; over vzorec.
Prečo sú dve platby?|Najskôr produkt a domáce náklady, potom medzinárodná doprava a služby.
Ako dlho sa skladuje tovar?|Sprievodca uvádza 90 dní zadarmo; over termín a aktuálne pravidlá.
Dá sa tovar spájať?|Áno v rámci obmedzení; porovnaj samostatné a spoločné balíky.
Ako sledovať zásielku?|Po odoslaní nájdi sledovanie v prehľade balíkov.
Dá sa vrátiť po QC?|Rýchlo kontaktuj agenta; závisí od predajcu, termínu a stavu.
Ako sa bezpečne registrovať?|Použi oficiálnu doménu, jedinečné heslo a nezdieľaj kódy.
Čo ak odkaz prestane fungovať?|Vyhľadaj znova pri zdroji a potvrď správny produkt.
Majú všetky produkty QC fotografie?|Nie; môžu chýbať alebo zobrazovať iný variant.
Čo treba vedieť o cle?|Over dovozné pravidlá a obmedzenia; deklaruj skutočný obsah a hodnotu.
Zaručuje Superbuy pravosť?|Nie; nezávisle over predajcu a tvrdenia.
Čo ak zlyhá import odkazu?|Použi oficiálny ručný formulár so skutočnou URL a údajmi.
Ako porovnať produkty?|Porovnaj odkazy, rozmery, možnosti a náklady, nielen fotografie.
Platím na tomto webe?|Nie; nákup je externý. Niektoré odkazy môžu byť partnerské.
Ako kontaktovať podporu?|Použi oficiálny kanál s referenciou objednávky, nezdieľaj prihlasovacie údaje.`,
hr:`Što je katalog Superbuy?|Neovisni katalog s podacima cnfanssp.com; ne prodaje i ne jamči autentičnost.
Kako tražim proizvode?|Unesi naziv ili kategoriju za pretraživanje na cnfanssp.com.
Kako koristim poveznicu za kupnju?|Otvori izvorni oglas, odaberi Superbuy i provjeri varijantu, količinu i cijenu.
Po čemu se razlikuju Taobao, Weidian i 1688?|Različita tržišta; provjeri prodavača, opcije i minimalnu količinu.
Što su QC fotografije?|Slike robe zaprimljene u skladište, ne dokaz autentičnosti.
Kako provjeriti veličinu i boju?|Usporedi mjere i opcije prodavača te potvrdi varijantu.
Zašto se mijenja cijena?|Cijena, zalihe i tečaj mogu se mijenjati; provjeri ukupni iznos.
Kako funkcionira dostava?|Prodavač dostavlja u skladište; nakon pregleda odaberi robu i rutu.
Kako izračunati dostavu?|Koristi službeni kalkulator s odredištem, težinom, dimenzijama i kategorijom.
Što je volumetrijska težina?|Neke rute naplaćuju prema dimenzijama paketa; provjeri formulu.
Zašto dva plaćanja?|Najprije roba i domaći troškovi, zatim međunarodna dostava i usluge.
Koliko dugo traje skladištenje?|Vodič navodi 90 besplatnih dana; provjeri rok i aktualna pravila.
Mogu li spojiti artikle?|Da, unutar ograničenja; usporedi odvojene i objedinjene pakete.
Kako pratiti paket?|Nakon otpreme provjeri praćenje u Mojim paketima.
Mogu li vratiti nakon QC?|Brzo kontaktiraj agenta; ovisi o prodavaču, roku i stanju.
Kako se sigurno registrirati?|Koristi službenu domenu, jedinstvenu lozinku i ne dijeli kodove.
Što ako poveznica istekne?|Pretraži ponovno na izvoru i potvrdi pravi proizvod.
Imaju li svi proizvodi QC fotografije?|Ne; mogu nedostajati ili prikazivati drugu varijantu.
Što treba znati o carini?|Provjeri uvozna pravila i ograničenja; prijavi stvarni sadržaj i vrijednost.
Jamči li Superbuy autentičnost?|Ne; neovisno provjeri prodavača i njegove tvrdnje.
Što ako uvoz poveznice ne uspije?|Koristi službeni ručni obrazac sa stvarnim URL-om i podacima.
Kako usporediti proizvode?|Usporedi poveznice, mjere, opcije i troškove, ne samo fotografije.
Plaćam li na ovoj stranici?|Ne; kupnja je vanjska. Neke poveznice mogu biti partnerske.
Kako kontaktirati podršku?|Koristi službeni kanal uz referencu narudžbe, bez dijeljenja podataka za prijavu.`,
sl:`Kaj je katalog Superbuy?|Neodvisni katalog s podatki cnfanssp.com; ne prodaja in ne jamči pristnosti.
Kako iščem izdelke?|Vnesi ime ali kategorijo za iskanje na cnfanssp.com.
Kako uporabim povezavo za nakup?|Odpri izvirni oglas, izberi Superbuy ter preveri različico, količino in ceno.
Kako se razlikujejo Taobao, Weidian in 1688?|Različne tržnice; preveri prodajalca, možnosti in najmanjšo količino.
Kaj so fotografije QC?|Slike blaga, prejetega v skladišče, ne dokaz pristnosti.
Kako preverim velikost in barvo?|Primerjaj mere in možnosti prodajalca ter potrdi različico.
Zakaj se cena spreminja?|Cena, zaloga in tečaj se lahko spreminjajo; preveri trenutno vsoto.
Kako deluje dostava?|Prodajalec dostavi v skladišče; po pregledu izbereš blago in pot.
Kako izračunam poštnino?|Uporabi uradni kalkulator s ciljem, težo, merami in kategorijo.
Kaj je prostorninska teža?|Nekatere poti zaračunajo po merah paketa; preveri formulo.
Zakaj dve plačili?|Najprej izdelek in domači stroški, nato mednarodna dostava in storitve.
Kako dolgo se blago hrani?|Vodnik navaja 90 brezplačnih dni; preveri rok in veljavna pravila.
Ali lahko združim izdelke?|Da, znotraj omejitev; primerjaj ločene in združene pakete.
Kako sledim paketu?|Po odpremi preveri sledenje v Mojih paketih.
Ali lahko vrnem izdelek po QC?|Hitro se obrni na agenta; odvisno od prodajalca, roka in stanja.
Kako se varno registriram?|Uporabi uradno domeno, enkratno geslo in ne deli kod.
Kaj če povezava poteče?|Ponovno išči pri viru in potrdi pravi izdelek.
Ali imajo vsi izdelki fotografije QC?|Ne; lahko manjkajo ali prikazujejo drugo različico.
Kaj moram vedeti o carini?|Preveri uvozne zahteve in omejitve; navedi dejansko vsebino in vrednost.
Ali Superbuy zagotavlja pristnost?|Ne; neodvisno preveri prodajalca in trditve.
Kaj če uvoz povezave ne uspe?|Uporabi uradni ročni obrazec s pravim URL-jem in podatki.
Kako primerjam izdelke?|Primerjaj povezave, mere, možnosti in stroške, ne le slik.
Ali plačujem na tej strani?|Ne; nakup je zunanji. Nekatere povezave so lahko partnerske.
Kako se obrnem na podporo?|Uporabi uradni kanal z referenco naročila brez prijavnih podatkov.`,
lt:`Kas yra Superbuy prekių katalogas?|Nepriklausomas katalogas su cnfanssp.com duomenimis; neparduoda ir negarantuoja autentiškumo.
Kaip ieškoti prekių?|Įvesk pavadinimą ar kategoriją, kad atvertum cnfanssp.com paiešką.
Kaip naudoti pirkimo nuorodą?|Atverk originalų skelbimą, pasirink Superbuy ir patikrink variantą, kiekį bei kainą.
Kuo skiriasi Taobao, Weidian ir 1688?|Skirtingos prekyvietės; patikrink pardavėją, variantus ir mažiausią kiekį.
Kas yra QC nuotraukos?|Į sandėlį gautų prekių nuotraukos, ne autentiškumo įrodymas.
Kaip patikrinti dydį ir spalvą?|Palygink pardavėjo matmenis ir pasirinkimus; patvirtink variantą.
Kodėl keičiasi kaina?|Kaina, atsargos ir valiutos kursas gali kisti; patikrink dabartinę sumą.
Kaip vyksta siuntimas?|Pardavėjas pristato į sandėlį; po patikros pasirink prekes ir maršrutą.
Kaip apskaičiuoti siuntimo kainą?|Naudok oficialią skaičiuoklę su paskirties vieta, svoriu, matmenimis ir kategorija.
Kas yra tūrinis svoris?|Kai kurie maršrutai apmokestina pagal siuntos matmenis; patikrink formulę.
Kodėl du mokėjimai?|Pirmiausia prekė ir vietinės išlaidos, vėliau tarptautinis siuntimas ir paslaugos.
Kiek laiko prekės saugomos?|Gide nurodomos 90 nemokamų dienų; patikrink terminą ir galiojančias taisykles.
Ar galiu sujungti prekes?|Taip, laikantis apribojimų; palygink atskiras ir bendras siuntas.
Kaip sekti siuntą?|Išsiuntus žiūrėk sekimą savo siuntų skyriuje.
Ar galiu grąžinti po QC?|Greitai kreipkis į tarpininką; priklauso nuo pardavėjo, termino ir būklės.
Kaip saugiai registruotis?|Naudok oficialų domeną, unikalų slaptažodį ir nesidalink kodais.
Ką daryti, jei nuoroda nebeveikia?|Ieškok šaltinyje iš naujo ir patvirtink tinkamą prekę.
Ar visos prekės turi QC nuotraukas?|Ne; jų gali nebūti arba jos gali rodyti kitą variantą.
Ką žinoti apie muitinę?|Patikrink importo reikalavimus ir apribojimus; deklaruok tikrą turinį ir vertę.
Ar Superbuy garantuoja autentiškumą?|Ne; nepriklausomai patikrink pardavėją ir jo teiginius.
Ką daryti, jei nuorodos importas nepavyksta?|Naudok oficialią rankinę formą su tikra URL ir duomenimis.
Kaip palyginti prekes?|Palygink nuorodas, matmenis, pasirinkimus ir išlaidas, ne tik nuotraukas.
Ar moku šioje svetainėje?|Ne; perkama kitur. Kai kurios nuorodos gali būti partnerių.
Kaip susisiekti su pagalba?|Naudok oficialų kanalą ir užsakymo nuorodą, nesidalink prisijungimo duomenimis.`,
lv:`Kas ir Superbuy preču katalogs?|Neatkarīgs katalogs ar cnfanssp.com datiem; nepārdod un negarantē autentiskumu.
Kā meklēt preces?|Ievadi nosaukumu vai kategoriju, lai atvērtu cnfanssp.com meklēšanu.
Kā izmantot pirkuma saiti?|Atver oriģinālo sludinājumu, izvēlies Superbuy un pārbaudi variantu, daudzumu un cenu.
Kā atšķiras Taobao, Weidian un 1688?|Dažādi tirgi; pārbaudi pārdevēju, iespējas un minimālo daudzumu.
Kas ir QC fotogrāfijas?|Noliktavā saņemto preču attēli, ne autentiskuma pierādījums.
Kā pārbaudīt izmēru un krāsu?|Salīdzini pārdevēja izmērus un izvēles; apstiprini variantu.
Kāpēc cena mainās?|Cena, krājumi un maiņas kurss var mainīties; pārbaudi pašreizējo kopsummu.
Kā notiek piegāde?|Pārdevējs nogādā noliktavā; pēc pārbaudes izvēlies preces un maršrutu.
Kā aprēķināt piegādi?|Izmanto oficiālo kalkulatoru ar galamērķi, svaru, izmēriem un kategoriju.
Kas ir tilpuma svars?|Dažos maršrutos maksu nosaka pēc pakas izmēriem; pārbaudi formulu.
Kāpēc ir divi maksājumi?|Vispirms prece un vietējās izmaksas, pēc tam starptautiskā piegāde un pakalpojumi.
Cik ilgi glabā preces?|Ceļvedī minētas 90 bezmaksas dienas; pārbaudi termiņu un aktuālos noteikumus.
Vai varu apvienot preces?|Jā, ievērojot ierobežojumus; salīdzini atsevišķas un apvienotas pakas.
Kā izsekot pakai?|Pēc nosūtīšanas skaties izsekošanu savu paku sadaļā.
Vai var atgriezt pēc QC?|Ātri sazinies ar aģentu; atkarīgs no pārdevēja, termiņa un stāvokļa.
Kā droši reģistrēties?|Izmanto oficiālo domēnu, unikālu paroli un nedalies ar kodiem.
Ko darīt, ja saite nedarbojas?|Meklē atkārtoti avotā un apstiprini pareizo preci.
Vai visām precēm ir QC foto?|Nē; foto var nebūt vai rādīt citu variantu.
Kas jāzina par muitu?|Pārbaudi importu un ierobežojumus; deklarē faktisko saturu un vērtību.
Vai Superbuy garantē autentiskumu?|Nē; neatkarīgi pārbaudi pārdevēju un apgalvojumus.
Ko darīt, ja saites imports neizdodas?|Izmanto oficiālu manuālu veidlapu ar patiesu URL un datiem.
Kā salīdzināt preces?|Salīdzini saites, izmērus, iespējas un izmaksas, ne tikai foto.
Vai maksāju šajā vietnē?|Nē; pirkumi notiek ārpus tās. Dažas saites var būt partneru saites.
Kā sazināties ar atbalstu?|Izmanto oficiālo kanālu ar pasūtījuma atsauci, neatklāj pieslēgšanās datus.`,
et:`Mis on Superbuy tootekataloog?|Sõltumatu kataloog cnfanssp.com andmetega; ei müü ega taga ehtsust.
Kuidas otsida tooteid?|Sisesta nimi või kategooria, et avada cnfanssp.com otsing.
Kuidas kasutada ostulinki?|Ava algne kuulutus, vali Superbuy ja kontrolli varianti, kogust ning hinda.
Kuidas erinevad Taobao, Weidian ja 1688?|Erinevad turuplatsid; kontrolli müüjat, valikuid ja minimaalset kogust.
Mis on QC-fotod?|Lattu saabunud kauba pildid, mitte ehtsuse tõend.
Kuidas kontrollin suurust ja värvi?|Võrdle müüja mõõte ja valikuid ning kinnita variant.
Miks hind muutub?|Hind, laoseis ja kurss võivad muutuda; kontrolli praegust kogusummat.
Kuidas saatmine toimub?|Müüja viib kauba lattu; pärast kontrolli vali tooted ja marsruut.
Kuidas arvutada saatmiskulu?|Kasuta ametlikku kalkulaatorit sihtkoha, kaalu, mõõtude ja kategooriaga.
Mis on mahukaal?|Mõnel marsruudil arvestatakse paki mõõte; kontrolli valemit.
Miks on kaks makset?|Esmalt kaup ja kohalikud kulud, siis rahvusvaheline vedu ja teenused.
Kui kaua kaupa hoiustatakse?|Juhendis on 90 tasuta päeva; kontrolli tähtaega ja kehtivaid reegleid.
Kas saan tooteid koondada?|Jah, piirangute raames; võrdle eraldi ja koondpakke.
Kuidas pakki jälgida?|Pärast saatmist vaata jälgimist oma pakkide lehel.
Kas pärast QC-d saab tagastada?|Võta kiiresti ühendust agendiga; sõltub müüjast, tähtajast ja seisukorrast.
Kuidas turvaliselt registreeruda?|Kasuta ametlikku domeeni, unikaalset parooli ja ära jaga koode.
Mida teha, kui link aegub?|Otsi allikast uuesti ja kinnita õige toode.
Kas kõigil toodetel on QC-fotod?|Ei; fotod võivad puududa või näidata teist varianti.
Mida tolli kohta teada?|Kontrolli impordinõudeid ja piiranguid; deklareeri tegelik sisu ja väärtus.
Kas Superbuy tagab ehtsuse?|Ei; kontrolli müüjat ja väiteid iseseisvalt.
Mis siis, kui lingi import ebaõnnestub?|Kasuta ametlikku käsitsi vormi tegeliku URL-i ja andmetega.
Kuidas tooteid võrrelda?|Võrdle linke, mõõte, valikuid ja kulusid, mitte ainult pilte.
Kas maksan sellel veebilehel?|Ei; ostud tehakse mujal. Mõned lingid võivad olla partnerlingid.
Kuidas ühendust võtta toega?|Kasuta ametlikku kanalit tellimuse viitega, ära jaga sisselogimisandmeid.`,
ga:`Cad is catalóg Superbuy ann?|Eolaire neamhspleách le sonraí ó cnfanssp.com; ní dhíolann sé ná ní ráthaíonn sé barántúlacht.
Conas táirgí a chuardach?|Cuir isteach ainm nó catagóir chun cuardach cnfanssp.com a oscailt.
Conas nasc ceannaigh a úsáid?|Oscail an bunliosta, roghnaigh Superbuy agus seiceáil leagan, cainníocht agus praghas.
Cad iad na difríochtaí idir Taobao, Weidian agus 1688?|Margaí éagsúla iad; seiceáil díoltóir, roghanna agus íoschainníocht.
Cad iad grianghraif QC?|Íomhánna den táirge a fuarthas sa stóras; ní cruthúnas barántúlachta iad.
Conas méid agus dath a sheiceáil?|Déan comparáid idir tomhais agus roghanna an díoltóra; deimhnigh an leagan.
Cén fáth a n-athraíonn praghas?|Féadfaidh praghas, stoc agus ráta malairte athrú; seiceáil an t-iomlán reatha.
Conas a oibríonn seachadadh?|Seolann an díoltóir chuig an stóras; tar éis iniúchta roghnaigh earraí agus bealach.
Conas costas seolta a ríomh?|Úsáid an t-áireamhán oifigiúil le ceann scríbe, meáchan, toisí agus catagóir.
Cad is meáchan toirtmhéadrach ann?|Gearrann roinnt bealaí de réir toisí an bheartáin; seiceáil an fhoirmle.
Cén fáth a bhfuil dhá íocaíocht ann?|Ar dtús earra agus costais áitiúla, ansin seoladh idirnáisiúnta agus seirbhísí.
Cá fhad a stóráiltear earraí?|Luaitear 90 lá saor sa treoir; seiceáil an spriocdháta agus rialacha reatha.
An féidir earraí a chur le chéile?|Is féidir faoi réir srianta; cuir beartáin ar leith agus chomhcheangailte i gcomparáid.
Conas beartán a rianú?|Tar éis seolta, féach ar rianú i do chuid beartán.
An féidir earra a thabhairt ar ais tar éis QC?|Déan teagmháil leis an ngníomhaire go luath; braitheann sé ar an díoltóir, am agus riocht.
Conas clárú go sábháilte?|Úsáid an fearann oifigiúil agus pasfhocal uathúil; ná roinn cóid.
Cad a dhéanfaidh mé má théann nasc as feidhm?|Cuardaigh arís ag an bhfoinse agus deimhnigh an táirge ceart.
An bhfuil grianghraif QC ag gach earra?|Níl; d’fhéadfadh siad a bheith ar iarraidh nó leagan eile a léiriú.
Cad ba cheart dom a fháil amach faoin gcustam?|Seiceáil rialacha allmhairithe agus srianta; dearbhaigh fíorábhar agus luach.
An ráthaíonn Superbuy barántúlacht?|Ní ráthaíonn; seiceáil an díoltóir agus éilimh go neamhspleách.
Cad a tharlaíonn má theipeann ar iompórtáil naisc?|Úsáid an fhoirm láimhe oifigiúil le fíor-URL agus sonraí.
Conas táirgí a chur i gcomparáid?|Déan comparáid idir naisc, tomhais, roghanna agus costais, ní grianghraif amháin.
An íocaim ar an suíomh seo?|Ní íocann; déantar ceannacháin in áit eile. D’fhéadfadh naisc chleamhnaithe a bheith ann.
Conas teagmháil a dhéanamh le tacaíocht?|Úsáid an cainéal oifigiúil le tagairt an ordaithe; ná roinn sonraí logála isteach.`,
mt:`X’inhu l-katalgu Superbuy?|Direttorju indipendenti b’dejta minn cnfanssp.com; ma jbigħx u ma jiggarantixxix l-awtentiċità.
Kif infittex prodotti?|Daħħal isem jew kategorija biex tiftaħ it-tfittxija ta’ cnfanssp.com.
Kif nuża link tax-xiri?|Iftaħ il-lista oriġinali, agħżel Superbuy u ċċekkja varjant, kwantità u prezz.
X’inhi d-differenza bejn Taobao, Weidian u 1688?|Swieq differenti; iċċekkja l-bejjiegħ, l-għażliet u l-kwantità minima.
X’inhuma r-ritratti QC?|Ritratti tal-prodott riċevut fil-maħżen, mhux prova ta’ awtentiċità.
Kif niċċekkja d-daqs u l-kulur?|Qabbel il-kejl u l-għażliet tal-bejjiegħ; ikkonferma l-varjant.
Għaliex jinbidel il-prezz?|Il-prezz, l-istokk u r-rata tal-kambju jistgħu jinbidlu; iċċekkja t-total kurrenti.
Kif taħdem il-kunsinna?|Il-bejjiegħ jibgħat lill-maħżen; wara l-ispezzjoni agħżel il-prodotti u r-rotta.
Kif nikkalkula l-ispiża tal-kunsinna?|Uża l-kalkolatur uffiċjali bid-destinazzjoni, piż, dimensjonijiet u kategorija.
X’inhu l-piż volumetriku?|Xi rotot jiċċarġjaw skont id-dimensjonijiet tal-pakkett; iċċekkja l-formula.
Għaliex hemm żewġ ħlasijiet?|L-ewwel prodott u spejjeż domestiċi, imbagħad kunsinna internazzjonali u servizzi.
Kemm idum il-ħażna?|Il-gwida tgħid 90 jum b’xejn; iċċekkja l-iskadenza u r-regoli attwali.
Nista’ ngħaqqad prodotti?|Iva fil-limiti; qabbel pakketti separati u magħquda.
Kif insegwi l-pakkett?|Wara li jintbagħat, ara t-traċċar fis-sezzjoni tal-pakketti tiegħek.
Nista’ nirritorna wara QC?|Ikkuntattja lill-aġent malajr; jiddependi mill-bejjiegħ, żmien u kundizzjoni.
Kif nirreġistra b’mod sigur?|Uża d-dominju uffiċjali, password unika u taqsamx kodiċijiet.
X’nagħmel jekk link jiskadi?|Erġa’ fittex fis-sors u kkonferma l-prodott it-tajjeb.
Il-prodotti kollha għandhom ritratti QC?|Le; jistgħu jkunu neqsin jew juru varjant ieħor.
X’għandi nkun naf dwar id-dwana?|Iċċekkja r-regoli tal-importazzjoni u r-restrizzjonijiet; iddikjara kontenut u valur veri.
Superbuy jiggarantixxi l-awtentiċità?|Le; iċċekkja l-bejjiegħ u l-pretensjonijiet b’mod indipendenti.
X’jiġri jekk l-importazzjoni tal-link tfalli?|Uża l-formola manwali uffiċjali b’URL u dejta reali.
Kif inqabbel il-prodotti?|Qabbel links, kejl, għażliet u spejjeż, mhux biss ritratti.
Inħallas fuq dan is-sit?|Le; ix-xiri jsir barra. Xi links jistgħu jkunu affiljati.
Kif nikkuntattja l-appoġġ?|Uża l-kanal uffiċjali b’referenza tal-ordni mingħajr ma taqsam il-kredenzjali.`
});
const guideTitles={
es:'Guía de la hoja de Superbuy|Primera compra con Superbuy|Enlaces de Weidian, Taobao y 1688|Fotos QC de Superbuy|Calculadora de envío Superbuy|Costes y tarifas de Superbuy|Almacén y consolidación de paquetes|Tallas, colores y variantes|Seguimiento, devoluciones y ayuda|Aduanas y restricciones de envío',
fr:'Guide du catalogue Superbuy|Première commande Superbuy|Liens Weidian, Taobao et 1688|Photos QC Superbuy|Calculateur de livraison Superbuy|Frais et coût total Superbuy|Stockage et regroupement des colis|Tailles, couleurs et variantes|Suivi, retours et assistance|Douane et restrictions de livraison',
de:'Superbuy-Produktlisten-Ratgeber|Erste Bestellung bei Superbuy|Links für Weidian, Taobao und 1688|Superbuy QC-Fotos prüfen|Superbuy Versandkostenrechner|Superbuy Gebühren und Gesamtkosten|Lagerung und Paketbündelung|Größen, Farben und Varianten|Sendungsverfolgung, Rückgabe und Hilfe|Zoll und Versandbeschränkungen',
it:'Guida al catalogo Superbuy|Primo ordine Superbuy|Link Weidian, Taobao e 1688|Foto QC Superbuy|Calcolatore spedizioni Superbuy|Costi e tariffe Superbuy|Magazzino e consolidamento pacchi|Taglie, colori e varianti|Tracciamento, resi e assistenza|Dogana e restrizioni di spedizione',
pt:'Guia do catálogo Superbuy|Primeira encomenda Superbuy|Links Weidian, Taobao e 1688|Fotos QC Superbuy|Calculadora de envio Superbuy|Taxas e custo total Superbuy|Armazém e consolidação de volumes|Tamanhos, cores e variantes|Rastreio, devoluções e apoio|Alfândega e restrições de envio',
pl:'Poradnik katalogu Superbuy|Pierwsze zamówienie Superbuy|Linki Weidian, Taobao i 1688|Zdjęcia QC Superbuy|Kalkulator wysyłki Superbuy|Opłaty i pełne koszty Superbuy|Magazyn i łączenie paczek|Rozmiary, kolory i warianty|Śledzenie, zwroty i pomoc|Cło i ograniczenia wysyłki',
nl:'Gids voor de Superbuy-productlijst|Eerste Superbuy-bestelling|Links voor Weidian, Taobao en 1688|Superbuy QC-foto’s|Superbuy verzendcalculator|Superbuy kosten en toeslagen|Magazijn en pakketbundeling|Maten, kleuren en varianten|Tracking, retouren en hulp|Douane en verzendbeperkingen',
ro:'Ghidul catalogului Superbuy|Prima comandă Superbuy|Linkuri Weidian, Taobao și 1688|Fotografii QC Superbuy|Calculator de transport Superbuy|Taxe și cost total Superbuy|Depozitare și consolidare colete|Mărimi, culori și variante|Urmărire, retururi și ajutor|Vamă și restricții de transport',
sv:'Guide till Superbuy-produktlistan|Första beställningen med Superbuy|Länkar till Weidian, Taobao och 1688|Superbuy QC-foton|Superbuy fraktkalkylator|Superbuy avgifter och totalkostnad|Lagring och paketsamling|Storlekar, färger och varianter|Spårning, returer och support|Tull och fraktbegränsningar',
da:'Guide til Superbuy-kataloget|Første Superbuy-bestilling|Links til Weidian, Taobao og 1688|Superbuy QC-fotos|Superbuy fragtberegner|Superbuy gebyrer og totalpris|Lager og samling af pakker|Størrelser, farver og varianter|Sporing, retur og support|Told og fragtbegrænsninger',
fi:'Superbuy-tuoteluettelon opas|Ensimmäinen Superbuy-tilaus|Weidian-, Taobao- ja 1688-linkit|Superbuy QC-kuvat|Superbuy-toimituslaskuri|Superbuyn maksut ja kokonaiskulut|Varastointi ja pakettien yhdistäminen|Koot, värit ja vaihtoehdot|Seuranta, palautukset ja tuki|Tulli ja lähetysrajoitukset',
el:'Οδηγός καταλόγου Superbuy|Πρώτη παραγγελία Superbuy|Σύνδεσμοι Weidian, Taobao και 1688|Φωτογραφίες QC Superbuy|Υπολογιστής μεταφορικών Superbuy|Χρεώσεις και συνολικό κόστος Superbuy|Αποθήκευση και ενοποίηση δεμάτων|Μεγέθη, χρώματα και επιλογές|Παρακολούθηση, επιστροφές και βοήθεια|Τελωνείο και περιορισμοί αποστολής',
cs:'Průvodce katalogem Superbuy|První objednávka Superbuy|Odkazy Weidian, Taobao a 1688|QC fotografie Superbuy|Kalkulátor dopravy Superbuy|Poplatky a celkové náklady Superbuy|Skladování a spojování balíků|Velikosti, barvy a varianty|Sledování, vrácení a podpora|Clo a omezení dopravy',
hu:'Superbuy katalógus útmutató|Első Superbuy rendelés|Weidian, Taobao és 1688 linkek|Superbuy QC-fotók|Superbuy szállítási kalkulátor|Superbuy díjak és teljes költség|Raktározás és csomagösszevonás|Méretek, színek és változatok|Követés, visszaküldés és segítség|Vám és szállítási korlátozások',
bg:'Ръководство за каталога Superbuy|Първа поръчка чрез Superbuy|Линкове Weidian, Taobao и 1688|QC снимки Superbuy|Калкулатор за доставка Superbuy|Такси и общи разходи Superbuy|Склад и обединяване на пратки|Размери, цветове и варианти|Проследяване, връщане и помощ|Митница и ограничения за доставка',
sk:'Sprievodca katalógom Superbuy|Prvá objednávka Superbuy|Odkazy Weidian, Taobao a 1688|QC fotografie Superbuy|Kalkulačka dopravy Superbuy|Poplatky a celkové náklady Superbuy|Skladovanie a spájanie balíkov|Veľkosti, farby a varianty|Sledovanie, vrátenie a pomoc|Clo a obmedzenia dopravy',
hr:'Vodič kroz katalog Superbuy|Prva narudžba Superbuy|Poveznice Weidian, Taobao i 1688|QC fotografije Superbuy|Kalkulator dostave Superbuy|Naknade i ukupni trošak Superbuy|Skladištenje i objedinjavanje paketa|Veličine, boje i varijante|Praćenje, povrati i pomoć|Carina i ograničenja dostave',
sl:'Vodnik po katalogu Superbuy|Prvo naročilo Superbuy|Povezave Weidian, Taobao in 1688|Fotografije QC Superbuy|Kalkulator dostave Superbuy|Pristojbine in skupni stroški Superbuy|Skladiščenje in združevanje paketov|Velikosti, barve in različice|Sledenje, vračila in pomoč|Carina in omejitve dostave',
lt:'Superbuy katalogo gidas|Pirmas Superbuy užsakymas|Weidian, Taobao ir 1688 nuorodos|Superbuy QC nuotraukos|Superbuy siuntimo skaičiuoklė|Superbuy mokesčiai ir visos išlaidos|Sandėliavimas ir siuntų sujungimas|Dydžiai, spalvos ir variantai|Sekimas, grąžinimai ir pagalba|Muitinė ir siuntimo apribojimai',
lv:'Superbuy kataloga ceļvedis|Pirmais Superbuy pasūtījums|Weidian, Taobao un 1688 saites|Superbuy QC foto|Superbuy piegādes kalkulators|Superbuy maksas un kopējās izmaksas|Glabāšana un paku apvienošana|Izmēri, krāsas un varianti|Izsekošana, atgriešana un atbalsts|Muita un piegādes ierobežojumi',
et:'Superbuy kataloogi juhend|Esimene Superbuy tellimus|Weidian, Taobao ja 1688 lingid|Superbuy QC-fotod|Superbuy saatmiskalkulaator|Superbuy tasud ja kogukulu|Hoiustamine ja pakkide koondamine|Suurused, värvid ja variandid|Jälgimine, tagastused ja tugi|Toll ja saatmispiirangud',
ga:'Treoir do chatalóg Superbuy|An chéad ordú Superbuy|Naisc Weidian, Taobao agus 1688|Grianghraif QC Superbuy|Áireamhán seolta Superbuy|Táillí agus costas iomlán Superbuy|Stóráil agus beartáin a chomhcheangal|Méideanna, dathanna agus leaganacha|Rianú, aischur agus tacaíocht|Custam agus srianta seolta',
mt:'Gwida għall-katalgu Superbuy|L-ewwel ordni Superbuy|Links Weidian, Taobao u 1688|Ritratti QC Superbuy|Kalkolatur tal-kunsinna Superbuy|Tariffi u spiża totali Superbuy|Ħażna u għaqda ta’ pakketti|Daqsijiet, kuluri u varjanti|Traċċar, ritorni u appoġġ|Dwana u restrizzjonijiet tal-kunsinna',
ja:'Superbuy 商品リストの使い方|Superbuy 初回注文ガイド|微店・淘宝・1688 のリンク|Superbuy QC 写真の確認|Superbuy 送料計算機|Superbuy 手数料と総費用|倉庫保管とまとめ配送|サイズ・色・仕様の確認|追跡・返品・サポート|税関と配送制限'
};
const moreLabels={
en:'View all|Previous|Next|Official references|Read article|Language|Latest FAQ|Latest guides|Page|Back to guides|Independent directory; not the official Superbuy service. Some outbound links may be affiliate links.',
zh:'查看全部|上一页|下一页|官方参考来源|阅读全文|语言|最新问答|最新指南|第|返回指南|本站是独立导航，并非 Superbuy 官方服务。部分外链可能为推广链接。',
es:'Ver todo|Anterior|Siguiente|Fuentes oficiales|Leer artículo|Idioma|Preguntas recientes|Guías recientes|Página|Volver a guías|Directorio independiente, no servicio oficial de Superbuy. Algunos enlaces pueden ser afiliados.',
fr:'Tout voir|Précédent|Suivant|Sources officielles|Lire l’article|Langue|Questions récentes|Guides récents|Page|Retour aux guides|Annuaire indépendant, non officiel. Certains liens peuvent être affiliés.',
de:'Alle anzeigen|Zurück|Weiter|Offizielle Quellen|Artikel lesen|Sprache|Neue Fragen|Neue Ratgeber|Seite|Zurück zu Ratgebern|Unabhängiges Verzeichnis, kein offizieller Superbuy-Dienst. Einige Links können Partnerlinks sein.',
it:'Vedi tutto|Precedente|Successivo|Fonti ufficiali|Leggi articolo|Lingua|Domande recenti|Guide recenti|Pagina|Torna alle guide|Directory indipendente, non servizio ufficiale. Alcuni link possono essere affiliati.',
pt:'Ver tudo|Anterior|Seguinte|Fontes oficiais|Ler artigo|Idioma|Perguntas recentes|Guias recentes|Página|Voltar aos guias|Diretório independente, não serviço oficial. Alguns links podem ser afiliados.',
pl:'Zobacz wszystko|Poprzednia|Następna|Źródła oficjalne|Czytaj artykuł|Język|Nowe pytania|Nowe poradniki|Strona|Wróć do poradników|Niezależny katalog, nie oficjalny serwis. Niektóre linki mogą być afiliacyjne.',
nl:'Alles bekijken|Vorige|Volgende|Officiële bronnen|Lees artikel|Taal|Recente vragen|Recente gidsen|Pagina|Terug naar gidsen|Onafhankelijke gids, geen officiële dienst. Sommige links kunnen partnerlinks zijn.',
ro:'Vezi tot|Anterior|Următor|Surse oficiale|Citește articolul|Limbă|Întrebări recente|Ghiduri recente|Pagina|Înapoi la ghiduri|Catalog independent, nu serviciu oficial. Unele linkuri pot fi afiliate.',
sv:'Visa alla|Föregående|Nästa|Officiella källor|Läs artikel|Språk|Senaste frågor|Senaste guider|Sida|Tillbaka till guider|Oberoende katalog, inte officiell tjänst. Vissa länkar kan vara affiliatelänkar.',
da:'Se alle|Forrige|Næste|Officielle kilder|Læs artikel|Sprog|Seneste spørgsmål|Seneste guider|Side|Tilbage til guider|Uafhængigt katalog, ikke officiel tjeneste. Nogle links kan være affiliate-links.',
fi:'Näytä kaikki|Edellinen|Seuraava|Viralliset lähteet|Lue artikkeli|Kieli|Uusimmat kysymykset|Uusimmat oppaat|Sivu|Takaisin oppaisiin|Itsenäinen hakemisto, ei virallinen palvelu. Osa linkeistä voi olla kumppanuuslinkkejä.',
el:'Προβολή όλων|Προηγούμενο|Επόμενο|Επίσημες πηγές|Διάβασε το άρθρο|Γλώσσα|Πρόσφατες ερωτήσεις|Πρόσφατοι οδηγοί|Σελίδα|Επιστροφή στους οδηγούς|Ανεξάρτητος κατάλογος, όχι επίσημη υπηρεσία. Μερικοί σύνδεσμοι μπορεί να είναι συνεργατών.',
cs:'Zobrazit vše|Předchozí|Další|Oficiální zdroje|Číst článek|Jazyk|Nové otázky|Nové průvodce|Strana|Zpět na průvodce|Nezávislý katalog, nikoli oficiální služba. Některé odkazy mohou být partnerské.',
hu:'Összes megtekintése|Előző|Következő|Hivatalos források|Cikk olvasása|Nyelv|Új kérdések|Új útmutatók|Oldal|Vissza az útmutatókhoz|Független katalógus, nem hivatalos szolgáltatás. Egyes linkek partnerlinkek lehetnek.',
bg:'Виж всички|Предишна|Следваща|Официални източници|Прочети статията|Език|Последни въпроси|Последни ръководства|Страница|Обратно към ръководствата|Независим каталог, не официална услуга. Някои линкове може да са партньорски.',
sk:'Zobraziť všetko|Predchádzajúca|Ďalšia|Oficiálne zdroje|Čítať článok|Jazyk|Nové otázky|Noví sprievodcovia|Strana|Späť k sprievodcom|Nezávislý katalóg, nie oficiálna služba. Niektoré odkazy môžu byť partnerské.',
hr:'Vidi sve|Prethodna|Sljedeća|Službeni izvori|Pročitaj članak|Jezik|Najnovija pitanja|Najnoviji vodiči|Stranica|Povratak vodičima|Neovisni katalog, ne službena usluga. Neke poveznice mogu biti partnerske.',
sl:'Poglej vse|Prejšnja|Naslednja|Uradni viri|Preberi članek|Jezik|Najnovejša vprašanja|Najnovejši vodniki|Stran|Nazaj na vodnike|Neodvisni katalog, ne uradna storitev. Nekatere povezave so lahko partnerske.',
lt:'Peržiūrėti viską|Ankstesnis|Kitas|Oficialūs šaltiniai|Skaityti straipsnį|Kalba|Naujausi klausimai|Naujausi gidai|Puslapis|Grįžti prie gidų|Nepriklausomas katalogas, ne oficiali paslauga. Kai kurios nuorodos gali būti partnerių.',
lv:'Skatīt visu|Iepriekšējā|Nākamā|Oficiālie avoti|Lasīt rakstu|Valoda|Jaunākie jautājumi|Jaunākie ceļveži|Lapa|Atpakaļ pie ceļvežiem|Neatkarīgs katalogs, ne oficiāls pakalpojums. Dažas saites var būt partneru saites.',
et:'Vaata kõiki|Eelmine|Järgmine|Ametlikud allikad|Loe artiklit|Keel|Uued küsimused|Uued juhendid|Lehekülg|Tagasi juhendite juurde|Sõltumatu kataloog, mitte ametlik teenus. Mõned lingid võivad olla partnerlingid.',
ga:'Féach ar gach ceann|Roimhe|Ar aghaidh|Foinsí oifigiúla|Léigh an t-alt|Teanga|Ceisteanna is déanaí|Treoracha is déanaí|Leathanach|Ar ais chuig treoracha|Eolaire neamhspleách, ní seirbhís oifigiúil. D’fhéadfadh naisc chleamhnaithe a bheith ann.',
mt:'Ara kollox|Preċedenti|Li jmiss|Sorsi uffiċjali|Aqra l-artiklu|Lingwa|Mistoqsijiet riċenti|Gwidi riċenti|Paġna|Lura għall-gwidi|Direttorju indipendenti, mhux servizz uffiċjali. Xi links jistgħu jkunu affiljati.',
ja:'すべて見る|前へ|次へ|公式参照資料|記事を読む|言語|最新の質問|最新ガイド|ページ|ガイド一覧へ|独立した商品案内であり、Superbuy 公式サービスではありません。一部のリンクは広告リンクの場合があります。'
};
// Localized, visible introductions and source names. Each guide keeps the same sections in every locale.
const localizedLeads={
es:'Usa el catálogo como punto de partida para comparar antes de comprar.|Prepara tu primer pedido comprobando artículo, variante y costes.|Verifica la identidad del producto antes de abrir un enlace de agente.|Contrasta las fotos de inspección con la variante que elegiste.|Compara rutas de envío con el peso y las medidas del paquete.|Calcula el coste completo, no solo el precio del producto.|Organiza los artículos del almacén antes de consolidar el envío.|Comprueba las medidas reales y las opciones del vendedor.|Guarda el número de pedido y revisa el estado antes de contactar.|Consulta las restricciones del destino antes de solicitar el envío.',
fr:'Utilisez le catalogue pour comparer les articles avant de commander.|Préparez votre première commande en vérifiant le produit et les frais.|Vérifiez l’identité du produit avant d’ouvrir un lien d’agent.|Comparez les photos d’inspection avec la variante choisie.|Comparez les modes de livraison selon le poids et les dimensions.|Calculez le coût total, pas seulement le prix affiché.|Organisez les articles en entrepôt avant de regrouper le colis.|Vérifiez les mesures et les variantes proposées par le vendeur.|Gardez le numéro de commande et contrôlez son statut.|Consultez les restrictions de destination avant l’expédition.',
de:'Nutze den Katalog zum Vergleich vor der Bestellung.|Prüfe Artikel, Variante und Kosten vor der ersten Bestellung.|Kontrolliere die Produktidentität, bevor du einen Agentenlink öffnest.|Vergleiche Prüffotos mit der gewählten Variante.|Vergleiche Versandwege anhand von Paketgewicht und Maßen.|Berechne die Gesamtkosten statt nur des Artikelpreises.|Organisiere Lagerartikel vor dem Zusammenfassen der Sendung.|Prüfe Maße und Verkäuferoptionen vor dem Kauf.|Bewahre die Bestellnummer auf und prüfe den Status.|Prüfe die Einfuhrbeschränkungen am Zielort vor dem Versand.',
it:'Usa il catalogo per confrontare gli articoli prima di ordinare.|Prepara il primo ordine controllando articolo, variante e costi.|Verifica l’identità del prodotto prima di aprire un link di acquisto.|Confronta le foto di controllo con la variante scelta.|Confronta le opzioni di spedizione usando peso e dimensioni.|Calcola il costo totale e non soltanto il prezzo dell’articolo.|Organizza gli articoli in magazzino prima di unire le spedizioni.|Verifica misure e varianti del venditore prima dell’acquisto.|Conserva il numero d’ordine e controlla lo stato.|Verifica le restrizioni della destinazione prima della spedizione.',
pt:'Usa o catálogo para comparar artigos antes de encomendar.|Prepara a primeira encomenda verificando produto, variante e custos.|Confirma a identidade do produto antes de abrir um link do agente.|Compara as fotos de inspeção com a variante escolhida.|Compara rotas de envio com peso e dimensões da encomenda.|Calcula o custo total e não só o preço do artigo.|Organiza os artigos no armazém antes de consolidar o envio.|Verifica medidas e opções do vendedor antes da compra.|Guarda o número da encomenda e verifica o estado.|Consulta as restrições do destino antes de expedir.',
pl:'Użyj katalogu do porównania produktów przed zamówieniem.|Przed pierwszym zamówieniem sprawdź produkt, wariant i koszty.|Zweryfikuj produkt przed otwarciem linku agenta.|Porównaj zdjęcia kontroli z wybranym wariantem.|Porównaj metody wysyłki według wagi i wymiarów paczki.|Oblicz całkowity koszt, nie tylko cenę produktu.|Uporządkuj towary w magazynie przed połączeniem paczki.|Sprawdź wymiary i dostępne warianty przed zakupem.|Zachowaj numer zamówienia i sprawdź jego status.|Sprawdź ograniczenia w kraju docelowym przed wysyłką.',
nl:'Gebruik de catalogus om artikelen te vergelijken vóór je bestelt.|Controleer artikel, variant en kosten voor je eerste bestelling.|Controleer het product voordat je een agentlink opent.|Vergelijk inspectiefoto’s met de gekozen variant.|Vergelijk verzendmethoden op basis van gewicht en afmetingen.|Bereken de totale kosten, niet alleen de artikelprijs.|Organiseer magazijnartikelen voordat je de zending samenvoegt.|Controleer afmetingen en verkopersopties vóór aankoop.|Bewaar het bestelnummer en controleer de status.|Controleer de beperkingen van het bestemmingsland vóór verzending.',
ro:'Folosește catalogul pentru a compara articolele înainte de comandă.|Pregătește prima comandă verificând produsul, varianta și costurile.|Verifică identitatea produsului înainte de a deschide linkul agentului.|Compară fotografiile de inspecție cu varianta aleasă.|Compară metodele de livrare după greutate și dimensiuni.|Calculează costul total, nu doar prețul produsului.|Organizează articolele din depozit înainte de consolidare.|Verifică măsurile și variantele vânzătorului înainte de cumpărare.|Păstrează numărul comenzii și verifică starea.|Consultă restricțiile destinației înainte de expediere.',
sv:'Använd katalogen för att jämföra varor före beställning.|Kontrollera vara, variant och kostnader inför första beställningen.|Verifiera produkten innan du öppnar en agentlänk.|Jämför kontrollbilder med den variant du valt.|Jämför fraktalternativ med paketets vikt och mått.|Beräkna totalkostnaden, inte bara varans pris.|Ordna lagervarorna innan du slår samman försändelser.|Kontrollera mått och säljarens alternativ före köp.|Spara ordernumret och kontrollera status.|Kontrollera destinationens begränsningar före leverans.',
da:'Brug kataloget til at sammenligne varer før bestilling.|Kontrollér vare, variant og omkostninger før første ordre.|Bekræft produktet, før du åbner et agentlink.|Sammenlign kontrolbilleder med den valgte variant.|Sammenlign fragtmuligheder efter pakkens vægt og mål.|Beregn den samlede pris, ikke kun varens pris.|Organisér lagervarer før du samler forsendelsen.|Kontrollér mål og sælgerens valgmuligheder før køb.|Gem ordrenummeret og kontrollér status.|Kontrollér destinationens begrænsninger før forsendelse.',
fi:'Vertaile tuotteita luettelossa ennen tilausta.|Tarkista tuote, vaihtoehto ja kulut ennen ensimmäistä tilausta.|Varmista tuotteen tunniste ennen välittäjän linkin avaamista.|Vertaa tarkastuskuvia valitsemaasi vaihtoehtoon.|Vertaa toimitustapoja paketin painon ja mittojen avulla.|Laske kokonaiskulut, älä pelkkää tuotteen hintaa.|Järjestä varastotuotteet ennen lähetysten yhdistämistä.|Tarkista mitat ja myyjän vaihtoehdot ennen ostoa.|Säilytä tilausnumero ja tarkista tilauksen tila.|Tarkista kohdemaan rajoitukset ennen lähetystä.',
el:'Χρησιμοποίησε τον κατάλογο για σύγκριση πριν την παραγγελία.|Έλεγξε προϊόν, παραλλαγή και κόστος πριν την πρώτη παραγγελία.|Επιβεβαίωσε το προϊόν πριν ανοίξεις σύνδεσμο αντιπροσώπου.|Σύγκρινε τις φωτογραφίες ελέγχου με την επιλεγμένη παραλλαγή.|Σύγκρινε τρόπους αποστολής με βάση βάρος και διαστάσεις.|Υπολόγισε το συνολικό κόστος, όχι μόνο την τιμή του προϊόντος.|Οργάνωσε τα είδη της αποθήκης πριν την ενοποίηση αποστολής.|Έλεγξε διαστάσεις και επιλογές του πωλητή πριν την αγορά.|Κράτησε τον αριθμό παραγγελίας και έλεγξε την κατάσταση.|Έλεγξε περιορισμούς προορισμού πριν την αποστολή.',
cs:'Použij katalog k porovnání položek před objednávkou.|Před první objednávkou zkontroluj zboží, variantu a náklady.|Ověř produkt před otevřením odkazu zprostředkovatele.|Porovnej kontrolní fotografie s vybranou variantou.|Porovnej dopravu podle hmotnosti a rozměrů zásilky.|Spočítej celkové náklady, nejen cenu zboží.|Uspořádej zboží ve skladu před sloučením zásilky.|Před nákupem ověř rozměry a varianty prodejce.|Uschovej číslo objednávky a ověř stav.|Před odesláním ověř omezení cílové země.',
hu:'Használd a katalógust az áruk összehasonlítására rendelés előtt.|Első rendelés előtt ellenőrizd a terméket, változatot és költséget.|Ellenőrizd a terméket az ügynöki link megnyitása előtt.|Vesd össze az ellenőrző fotókat a választott változattal.|Hasonlítsd össze a szállítást a csomag súlya és mérete alapján.|A teljes költséget számold ki, ne csak a termék árát.|Rendezd a raktári árukat a küldemények összevonása előtt.|Vásárlás előtt ellenőrizd a méreteket és az eladó opcióit.|Őrizd meg a rendelésszámot és ellenőrizd az állapotot.|Feladás előtt ellenőrizd a célország korlátozásait.',
bg:'Използвай каталога за сравнение преди поръчка.|Провери продукта, варианта и разходите преди първата поръчка.|Потвърди продукта, преди да отвориш връзка на агент.|Сравни снимките от проверка с избрания вариант.|Сравни доставките според теглото и размера на пратката.|Изчисли общата цена, не само цената на продукта.|Подреди стоките в склада преди обединяване на пратката.|Провери размерите и вариантите на продавача преди покупка.|Запази номера на поръчката и провери състоянието.|Провери ограниченията на дестинацията преди изпращане.',
sk:'Použi katalóg na porovnanie položiek pred objednaním.|Pred prvou objednávkou skontroluj tovar, variant a náklady.|Over produkt pred otvorením odkazu sprostredkovateľa.|Porovnaj kontrolné fotografie s vybraným variantom.|Porovnaj dopravu podľa hmotnosti a rozmerov zásielky.|Vypočítaj celkové náklady, nielen cenu tovaru.|Usporiadaj skladové položky pred zlúčením zásielky.|Pred kúpou over rozmery a varianty predajcu.|Uschovaj číslo objednávky a over stav.|Pred odoslaním over obmedzenia cieľovej krajiny.',
hr:'Koristi katalog za usporedbu proizvoda prije narudžbe.|Prije prve narudžbe provjeri proizvod, varijantu i troškove.|Potvrdi proizvod prije otvaranja poveznice posrednika.|Usporedi kontrolne fotografije s odabranom varijantom.|Usporedi dostavu prema težini i dimenzijama paketa.|Izračunaj ukupni trošak, a ne samo cijenu proizvoda.|Organiziraj robu u skladištu prije spajanja pošiljke.|Provjeri mjere i opcije prodavača prije kupnje.|Sačuvaj broj narudžbe i provjeri status.|Provjeri ograničenja odredišta prije slanja.',
sl:'Uporabi katalog za primerjavo izdelkov pred naročilom.|Pred prvim naročilom preveri izdelek, različico in stroške.|Preveri izdelek pred odpiranjem povezave posrednika.|Primerjaj kontrolne fotografije z izbrano različico.|Primerjaj dostavo glede na težo in mere paketa.|Izračunaj celoten strošek, ne samo cene izdelka.|Uredi blago v skladišču pred združitvijo pošiljk.|Pred nakupom preveri mere in možnosti prodajalca.|Shrani številko naročila in preveri stanje.|Pred pošiljanjem preveri omejitve ciljne države.',
lt:'Naudok katalogą prekėms palyginti prieš užsakymą.|Prieš pirmą užsakymą patikrink prekę, variantą ir išlaidas.|Patikrink prekę prieš atverdamas tarpininko nuorodą.|Palygink patikros nuotraukas su pasirinktu variantu.|Palygink siuntimo būdus pagal svorį ir matmenis.|Apskaičiuok bendrą kainą, ne tik prekės kainą.|Sutvarkyk sandėlio prekes prieš sujungdamas siuntas.|Prieš pirkdamas patikrink matmenis ir pardavėjo variantus.|Išsaugok užsakymo numerį ir patikrink būseną.|Prieš siųsdamas patikrink paskirties šalies apribojimus.',
lv:'Izmanto katalogu preču salīdzināšanai pirms pasūtījuma.|Pirms pirmā pasūtījuma pārbaudi preci, variantu un izmaksas.|Pārbaudi preci pirms starpnieka saites atvēršanas.|Salīdzini pārbaudes foto ar izvēlēto variantu.|Salīdzini piegādes veidus pēc pakas svara un izmēriem.|Aprēķini kopējās izmaksas, ne tikai preces cenu.|Sakārto noliktavas preces pirms sūtījumu apvienošanas.|Pirms pirkuma pārbaudi izmērus un pārdevēja variantus.|Saglabā pasūtījuma numuru un pārbaudi statusu.|Pirms sūtīšanas pārbaudi galamērķa ierobežojumus.',
et:'Võrdle tooteid kataloogis enne tellimist.|Enne esimest tellimust kontrolli toodet, varianti ja kulusid.|Kontrolli toodet enne agendi lingi avamist.|Võrdle kontrollfotosid valitud variandiga.|Võrdle tarneviise pakendi kaalu ja mõõtude põhjal.|Arvuta kogukulu, mitte ainult toote hind.|Korrasta laokaubad enne saadetiste ühendamist.|Enne ostmist kontrolli mõõte ja müüja valikuid.|Säilita tellimuse number ja kontrolli olekut.|Enne saatmist kontrolli sihtriigi piiranguid.',
ga:'Úsáid an chatalóg le táirgí a chur i gcomparáid roimh ordú.|Seiceáil an táirge, an leagan agus na costais roimh an gcéad ordú.|Deimhnigh an táirge sula n-osclaíonn tú nasc an ghníomhaire.|Cuir grianghraif iniúchta i gcomparáid leis an leagan roghnaithe.|Cuir modhanna seachadta i gcomparáid de réir meáchain agus toisí.|Ríomh an costas iomlán, ní praghas an táirge amháin.|Eagraigh earraí sa stóras sula gcomhcheanglaítear an seoladh.|Seiceáil tomhais agus roghanna an díoltóra roimh cheannach.|Coinnigh uimhir an ordaithe agus seiceáil a stádas.|Seiceáil srianta an chinn scríbe roimh sheoladh.',
mt:'Uża l-katalgu biex tqabbel il-prodotti qabel tordna.|Iċċekkja l-prodott, il-varjant u l-ispejjeż qabel l-ewwel ordni.|Ivverifika l-prodott qabel tiftaħ link tal-aġent.|Qabbel ir-ritratti tal-ispezzjoni mal-varjant magħżul.|Qabbel il-metodi tal-kunsinna skont il-piż u d-dimensjonijiet.|Ikkalkula l-ispiża totali, mhux biss il-prezz tal-prodott.|Organizza l-oġġetti fil-maħżen qabel tgħaqqad il-kunsinni.|Iċċekkja l-kejl u l-għażliet tal-bejjiegħ qabel tixtri.|Żomm in-numru tal-ordni u ċċekkja l-istatus.|Iċċekkja r-restrizzjonijiet tad-destinazzjoni qabel it-tbaħħir.',
ja:'注文前にカタログで商品を比較しましょう。|初めての注文では商品、種類、費用を確認しましょう。|購入代行リンクを開く前に商品が一致しているか確認します。|検品写真を選んだ種類と照らし合わせましょう。|荷物の重量と寸法を使って配送方法を比較します。|商品代だけでなく総費用を計算しましょう。|荷物をまとめる前に倉庫の商品を整理します。|購入前に寸法と販売者の選択肢を確認しましょう。|注文番号を保存して配送状況を確認しましょう。|発送前に配送先の制限を確認しましょう。'
};
const localizedSourceLabels={
en:'New user guide|Shopping agent guide|Fee breakdown|Shipping calculator|Self-service purchase|Shopping guidelines|Contact support|Main catalog',
zh:'新手指南|代购指南|费用组成|运费计算器|自助购买|购物指南|联系客服|主站商品目录',
es:'Guía de inicio|Guía del agente|Desglose de costes|Calculadora de envío|Compra por cuenta propia|Guía de compra|Contactar con soporte|Catálogo principal',
fr:'Guide de démarrage|Guide d’achat assisté|Détail des frais|Calculateur de livraison|Achat autonome|Conseils d’achat|Contacter le support|Catalogue principal',
de:'Einsteigerleitfaden|Agentenleitfaden|Kostenübersicht|Versandrechner|Selbstständiger Einkauf|Einkaufsrichtlinien|Support kontaktieren|Hauptkatalog',
it:'Guida introduttiva|Guida all’agente|Dettaglio dei costi|Calcolatore spedizione|Acquisto autonomo|Linee guida acquisti|Contatta assistenza|Catalogo principale',
pt:'Guia inicial|Guia do agente|Composição de custos|Calculadora de portes|Compra autónoma|Orientações de compra|Contactar apoio|Catálogo principal',
pl:'Poradnik dla nowych|Poradnik agenta|Zestawienie kosztów|Kalkulator wysyłki|Zakupy samodzielne|Wskazówki zakupowe|Kontakt z pomocą|Katalog główny',
nl:'Beginnersgids|Agentgids|Kostenoverzicht|Verzendcalculator|Zelfstandig kopen|Winkelrichtlijnen|Contact met ondersteuning|Hoofdcatalogus',
ro:'Ghid pentru începători|Ghidul agentului|Detalii costuri|Calculator de livrare|Cumpărare autonomă|Instrucțiuni de cumpărare|Contactează asistența|Catalog principal',
sv:'Nybörjarguide|Agentguide|Kostnadsöversikt|Fraktkalkylator|Självbetjäning|Köpriktlinjer|Kontakta support|Huvudkatalog',
da:'Begynderguide|Agentguide|Omkostningsoversigt|Fragtberegner|Selvbetjening|Købsvejledning|Kontakt support|Hovedkatalog',
fi:'Aloitusopas|Välittäjän opas|Kuluerittely|Toimituslaskuri|Itsepalveluosto|Ostosohjeet|Ota yhteyttä tukeen|Pääluettelo',
el:'Οδηγός αρχαρίων|Οδηγός αντιπροσώπου|Ανάλυση κόστους|Υπολογιστής αποστολής|Αγορά αυτοεξυπηρέτησης|Οδηγίες αγοράς|Επικοινωνία υποστήριξης|Κύριος κατάλογος',
cs:'Úvodní příručka|Příručka zprostředkovatele|Přehled poplatků|Kalkulačka dopravy|Samoobslužný nákup|Nákupní pokyny|Kontaktovat podporu|Hlavní katalog',
hu:'Kezdő útmutató|Ügynöki útmutató|Költségbontás|Szállítási kalkulátor|Önkiszolgáló vásárlás|Vásárlási útmutató|Ügyfélszolgálat|Főkatalógus',
bg:'Ръководство за начинаещи|Ръководство за агент|Разбивка на разходите|Калкулатор за доставка|Самостоятелна покупка|Указания за покупка|Връзка с поддръжката|Основен каталог',
sk:'Úvodná príručka|Príručka sprostredkovateľa|Prehľad poplatkov|Kalkulačka dopravy|Samoobslužný nákup|Pokyny k nákupu|Kontaktovať podporu|Hlavný katalóg',
hr:'Vodič za početnike|Vodič posrednika|Pregled naknada|Kalkulator dostave|Samostalna kupnja|Upute za kupnju|Kontaktiraj podršku|Glavni katalog',
sl:'Uvodni vodnik|Vodnik posrednika|Pregled stroškov|Kalkulator dostave|Samostojni nakup|Navodila za nakup|Obrni se na podporo|Glavni katalog',
lt:'Pradžios vadovas|Tarpininko vadovas|Išlaidų apžvalga|Siuntimo skaičiuoklė|Savarankiškas pirkimas|Pirkimo gairės|Susisiekti su pagalba|Pagrindinis katalogas',
lv:'Iesācēja ceļvedis|Starpnieka ceļvedis|Izmaksu pārskats|Piegādes kalkulators|Patstāvīgs pirkums|Pirkšanas norādes|Sazināties ar atbalstu|Galvenais katalogs',
et:'Algaja juhend|Vahendaja juhend|Kulude ülevaade|Tarnekalkulaator|Iseseisev ost|Ostujuhised|Võta ühendust toega|Põhikataloog',
ga:'Treoir tosaithe|Treoir ghníomhaire|Miondealú costais|Áireamhán seachadta|Ceannach féinseirbhíse|Treoirlínte siopadóireachta|Déan teagmháil le tacaíocht|Príomhchatalóg',
mt:'Gwida għall-bidu|Gwida tal-aġent|Tqassim tal-ispejjeż|Kalkulatur tal-kunsinna|Xiri awtonomu|Linji gwida tax-xiri|Ikkuntattja l-appoġġ|Katalgu prinċipali',
ja:'初心者ガイド|代行購入ガイド|料金内訳|送料計算|セルフサービス購入|ショッピングガイド|サポートに連絡|メインカタログ'
};

// Build a complete per-language editorial map. Localized brief guides keep all visible copy in the selected language.
function editorialFor(code){
 const pairs=faqData[code].split('\n').map(line=>line.split('|'));
 const titles=code==='en'?guideSpecs.map(x=>x[1]):code==='zh'?guideSpecs.map(x=>x[2]):guideTitles[code].split('|');
 const extra=moreLabels[code].split('|');
 const m={};pairs.forEach(([q,a],i)=>{m['q'+i]=q;m['a'+i]=a});
 guideSpecs.forEach((spec,i)=>{m['g'+i]=titles[i];m['i'+i]=guideIntros[code]?.[i]??localizedLeads[code].split('|')[i]});
 extra.forEach((v,i)=>{m['e'+i]=v});localizedSourceLabels[code].split('|').forEach((v,i)=>{m['s'+i]=v+' · '+new URL(references[i]).hostname.replace('www.','')});
 return m;
}
const editorialMaps=Object.fromEntries(Object.keys(faqData).map(code=>[code,editorialFor(code)]));
const officialLogo='PHN2ZyBwcmVzZXJ2ZUFzcGVjdFJhdGlvPSJub25lIiBvdmVyZmxvdz0idmlzaWJsZSIgc3R5bGU9ImRpc3BsYXk6IGJsb2NrOyIgd2lkdGg9IjE2MCIgaGVpZ2h0PSIzMS4yOCIgdmlld0JveD0iMCAwIDE2MCAzMS4yOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgaWQ9IkxvZ28gQXJ0d29yayI+CjxwYXRoIGlkPSJWZWN0b3IiIGQ9Ik0xMzUuNzU4IDE2Ljc0MTZDMTM1Ljc1OCAxOS4wMDYgMTMzLjg4NCAyMC43NzcxIDEzMS41NTUgMjAuNzc3MUMxMjkuMjI1IDIwLjc3NzEgMTI3LjM4MyAxOS4wMDY5IDEyNy4zODMgMTYuNzQxNlY3LjA0OTE1SDEyMi45NzVWMTYuNzQxNkMxMjIuOTc1IDIxLjMwMzkgMTI2Ljg5NiAyNC45NDQxIDEzMS41NTQgMjQuOTQ0MUMxMzYuMjEyIDI0Ljk0NDEgMTQwLjE2NSAyMS4zMDM5IDE0MC4xNjUgMTYuNzQxNlY3LjA0OTE1SDEzNS43NTdWMTYuNzQxNkgxMzUuNzU4Wk0xNTUuNTkyIDcuMDQ5MTVWMTYuNzQxNkMxNTUuNTkyIDE5LjAwNiAxNTMuODgxIDIwLjc3NzEgMTUxLjU1MSAyMC43NzcxQzE0OS4yMjIgMjAuNzc3MSAxNDcuMjE4IDE5LjAwNjkgMTQ3LjIxOCAxNi43NDE2VjcuMDQ5MTVIMTQyLjgxMVYxNi43NDE2QzE0Mi44MTEgMjEuMzAzOSAxNDYuODkyIDI0Ljk0NDEgMTUxLjU1MSAyNC45NDQxQzE1Mi45NjUgMjQuOTQ0MSAxNTQuMjk4IDI0LjYwMDQgMTU1LjQ3IDIzLjk5NzFDMTU0Ljc4IDI1LjgxNTUgMTUzLjAwMSAyNy4xMTM5IDE1MC45MiAyNy4xMTM5QzE0OS4zMzkgMjcuMTEzOSAxNDcuODUyIDI2LjM1MDggMTQ2Ljk0MiAyNS4wNzNMMTQzLjQ4NiAyNy40NjhDMTQ1LjE4NiAyOS44NTUyIDE0Ny45NjUgMzEuMjggMTUwLjkyIDMxLjI4QzE1NS45MjcgMzEuMjggMTYwIDI3LjI2MjYgMTYwIDIyLjMyMzlWNy4wMzJMMTU1LjU5MiA3LjA0OTE1Wk0xMTEuMDQ4IDcuMDMyQzEwOS4yNjMgNy4wMzIgMTA3LjYzMiA3LjQ5IDEwNi4yMjcgOC4zNzA4NVYwSDEwMS44MTlWMTUuODZDMTAxLjgxOSAyMC43OTg2IDEwNi4wNDEgMjQuOTQzMiAxMTEuMDQ4IDI0Ljk0MzJDMTE2LjA1NSAyNC45NDMyIDEyMC4xMjggMjAuOTI1OCAxMjAuMTI4IDE1Ljk4NzJDMTIwLjEyOCAxMS4wNDg2IDExNi4wNTUgNy4wMzExNSAxMTEuMDQ4IDcuMDMxMTVWNy4wMzJaTTExMS4wNDggMjAuNzc3MUMxMDguMzcgMjAuNzc3MSAxMDYuMTkyIDE4LjYyODggMTA2LjE5MiAxNS45ODgxQzEwNi4xOTIgMTMuMzQ3MyAxMDguMzcgMTEuMTk4OSAxMTEuMDQ4IDExLjE5ODlDMTEzLjcyNSAxMS4xOTg5IDExNS45MDQgMTMuMzQ3MyAxMTUuOTA0IDE1Ljk4ODFDMTE1LjkwNCAxOC41ODc3IDExMy43MDggMjAuNzc3MSAxMTEuMDQ4IDIwLjc3NzFaIiBmaWxsPSJibGFjayIvPgo8cGF0aCBpZD0iVmVjdG9yXzIiIGQ9Ik01Mi40MDIgNy4wMzExNUM1Ny40MDkgNy4wMzExNSA2MS40ODI1IDExLjA0ODYgNjEuNDgyNSAxNS45ODcyQzYxLjQ4MjUgMjAuOTI1OCA1Ny40MDkgMjQuOTQzMiA1Mi40MDIgMjQuOTQzMkM1MC42MTY1IDI0Ljk0MzIgNDguOTUyMSAyNC40MzAyIDQ3LjU0NjMgMjMuNTQ5NEw0Ny42MDQ4IDMxLjI4SDQzLjE5NjVWMTUuODZDNDMuMTk2NSAxMC45MjEzIDQ3LjM5NTYgNy4wMzExNSA1Mi40MDIgNy4wMzExNVpNOTMuOTM4NSA3LjAzMTE1Qzk1Ljc0NjUgNy4wMzExNSA5Ny40OTI1IDcuNTU0NDUgOTguOTg5NSA4LjU0MzU1TDk2LjYzNzUgMTIuMDA1Qzk1LjgzOTUgMTEuNDc2NSA5NC45MDYgMTEuMTk4IDkzLjkzOTUgMTEuMTk4QzkxLjI2MiAxMS4xOTggODkuMDM3IDEzLjIxOTIgODkuMDM3IDE1Ljg2VjI1LjExMTdIODUuMDdWMTUuODZIODUuMDY5Qzg1LjA2OSAxMC45MjEzIDg4LjkzMTUgNy4wMzExNSA5My45Mzg1IDcuMDMxMTVaTTEwLjkwOTUgMEMxNS41OTk1IDAgMTkuNzE2NSAyLjk1NyAyMS4xNTQxIDcuMzU3N0wxNy4xMzI1IDguNjM0NjVDMTYuMjYwMyA1Ljk2MjE1IDEzLjc1ODkgNC4xNjY5NiAxMC45MDk1IDQuMTY2OTZDOC4zMDY4IDQuMTY2OTcgNi4wMDMgNS42ODM3IDQuOTYxNTcgNy45MzQzTDE5LjM0MzUgMTUuMDA1OEMyMC4yNjk4IDE1LjQ2MjEgMjAuNzI1MyAxNi41MTM5IDIwLjQxNzYgMTcuNDg5M0MxOS4wMTEgMjEuOTUgMTQuODgxMiAyNC45NDc1IDEwLjE0MTQgMjQuOTQ3NUM2LjE2MDMgMjQuOTQ3NSAyLjUyMTE2IDIyLjc5NCAwLjY0NDQ3IDE5LjMyODNDMC4zOTQ0MjIgMTguODY2OCAwLjE3Nzg3IDE4LjM4MyAwIDE3Ljg5MDZMMy45Nzk0MiAxNi40OTQyQzQuMDg3NjkgMTYuNzkyNCA0LjIxOTE1IDE3LjA4NTQgNC4zNzAzOSAxNy4zNjU1QzUuNTEwNjUgMTkuNDcxOCA3LjcyMTYgMjAuNzgwNiAxMC4xNDA1IDIwLjc4MDZDMTIuNDEzMyAyMC43ODA2IDE0LjQ1NDIgMTkuNjQ3MSAxNS42MzQgMTcuODM4MkwxLjQ3MTExIDEwLjg3NDFDMC42MjQ3MiAxMC40NTczIDAuMTYxNTg1IDkuNTM2OTUgMC4zMzg1OTggOC42MjAwNUMxLjMwMjc0IDMuNjI0NjkgNS43NDc4IDEuMTM1NThlLTA1IDEwLjkwOTUgMFpNNzMuNTcgNy4wMzExNUM3Ni44MDM1IDcuMDMyIDc5LjgxOCA4Ljc1MDY1IDgxLjQzNyAxMS41MTc3QzgyLjAyIDEyLjUxNDYgODEuNjc0IDEzLjc4OSA4MC42NjI1IDE0LjM2MzlMNzAuODQyNSAxOS45NDc4QzcxLjYyMDUgMjAuNDcwMyA3Mi41NTk1IDIwLjc3NjIgNzMuNTcgMjAuNzc2M0M3NS4yOTggMjAuNzc2MyA3Ni45MSAxOS44NTkzIDc3Ljc3NyAxOC4zODEzSDc3Ljc3NkM3Ny45MyAxOC4xMTkyIDc4LjA1OSAxNy44NDE3IDc4LjE1OTUgMTcuNTU1NUw4Mi4xNTEgMTguOTIwOUM4MS45NjIgMTkuNDU3MiA4MS43MjA1IDE5Ljk3OCA4MS40MzI1IDIwLjQ2ODdDNzkuODEzNSAyMy4yMjg5IDc2LjgwMSAyNC45NDMyIDczLjU3IDI0Ljk0MzJDNjguMjg5NSAyNC45NDMyIDY0LjA0OCAyMC40NzQ3IDY0LjUyNyAxNS4xNzA4QzY0LjY5MzUgMTMuMzI4NCA2NS40NDQ1IDExLjU2OTMgNjYuNjY3IDEwLjE2NjlDNjguNDIzNSA4LjE1MTY1IDcwLjkwODUgNy4wMzExNSA3My41NjggNy4wMzExNUg3My41N1pNMjcuNzY4OSAxNi43NDE3QzI3Ljc2ODkgMTkuMDA2OSAyOS44OTkxIDIwLjc3NzEgMzIuMjI4NiAyMC43NzcxQzM0LjU1ODEgMjAuNzc3MSAzNi41ODQzIDE5LjAwNiAzNi41ODQzIDE2Ljc0MTdIMzYuNTgzNVY3LjA0OTJINDAuNTUwOFYxNi43NDE3QzQwLjU1MDggMjEuMzAzOSAzNi44MzUzIDI0LjY3MTYgMzIuMTc2MiAyNC42NzE2QzI3LjUxNzEgMjQuNjcxNiAyMy44MDE1IDIxLjMwMzkgMjMuODAxNSAxNi43NDE3VjcuMDQ5MkgyNy43Njg5VjE2Ljc0MTdaTTUyLjQwMTUgMTEuMTk4MUM0OS43MjM4IDExLjE5ODEgNDcuNTQ1NSAxMy4zNDY0IDQ3LjU0NTUgMTUuOTg3MkM0Ny41NDU1IDE1Ljk4NzIgNDcuNTg1IDE4LjM2ODQgNDkuMjg3MiAxOS42NTgzQzUwLjEzMSAyMC4zNTUyIDUxLjIxNyAyMC43NzY0IDUyLjQwMTUgMjAuNzc2NEM1NS4wNzkgMjAuNzc2NCA1Ny4yNTcgMTguNjI4IDU3LjI1NyAxNS45ODcyQzU3LjI1NyAxMy4zNDY0IDU1LjA3OSAxMS4xOTgxIDUyLjQwMTUgMTEuMTk4MVpNNzMuNTY5IDExLjE5ODFDNzIuMDQ5IDExLjE5ODEgNzAuNjM1NSAxMS44ODI5IDY5LjY5MDUgMTMuMTA0OUM2OS4wNDI1IDEzLjk0MTkgNjguNzA0NSAxNC45ODE4IDY4LjcxNSAxNi4wMzQ1QzY4LjcxNiAxNi4xMzc2IDY4LjcyIDE2LjIzOTggNjguNzI4IDE2LjM0MTJMNzYuMzAzNSAxMi4wMzMzQzc1LjUwODUgMTEuNDk4OCA3NC41NTggMTEuMTk4MSA3My41NyAxMS4xOTgxSDczLjU2OVoiIGZpbGw9IiMwMDgzRUYiLz4KPC9nPgo8L3N2Zz4K';
const officialFavicon='iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAB4UlEQVR42sVXsVLCQBB9GzNWsXEsxBpGO0dzdDrir8gI8hWEr4DI8BP6AYaBzouOnQ70UNmY/izCOSEkJJeY8Cq4udy+vN19myMEMDmrNkigC6CBYuAIwvj6c27JBSopcBSR3vXn3NEBoOTgANAg4ROhyVnVWhEoHYJwq5HADXYEEuhqJUu/kQo9y1MGY6i0O/5vk8FzOTzOAQALu690lp4lsGGy9XWTra2pkKDpaVWk2Vhpd3Dcfkh1qOdyzO6bqfZqWYN7LsfSHmDWamJpDzYUqQ1H/6fAxdvH2v9Zq/mX821E4/YpKSCLTWJpD2IPXdh9eC6PfTZ3EabBwu6j0u74ZBLePlUKasPRRtVLJVRbLgp7d0eH1rYN389PIBAMxiJbkkBrsiu7oUobAohtxayKpCZQFBFlAmmISGtOQ0TPU+1BBIlIa/5xXxM7QVcZPFGtFSQSVuPArCcSUG7Dbe4WdsL3y/P8syAsde1xtOFwBvO9Pxg8PB9yFWHcJPRcHmlSKtMw0YjkgVFmtH9ykiu4UhfIVGz7JshiRpl8wGAMB2YdAPDjvvpvznmxVlwUNADODuM7miD0dhVdEMYEANPT6ssO7gfO1df8Vlsx6ZWcCkcqT6HrubW6qjWKvhXLlV8S3u1z4T6tuwAAAABJRU5ErkJggg==';
const officialMark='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';
const ROOT='https://www.cnfanssp.com';
const LOGO='/assets/superbuy-logo.svg';
const REGISTER='https://m.superbuy.com/en/partner/register/?code=ES7pVI';
const BUY='https://www.superbuy.com/en/page/buy/?nTag=Home-search&from=search-input&url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7632511460&partnercode=ES7pVI';
const categories=['shoes','hoodies-sweaters','t-shirts','jackets','pants-shorts','accessories','headwear','Jersey','electronics','other-stuff'];
// Text only is localized; names and prices from the source remain unchanged.
const locales={
en:['English','Home|Catalog|Categories|FAQ|Guides|Sign up|Discover your next find.|Browse original marketplace listings, check prices and open the source before ordering.|Search products or paste an item ID|Search|Latest arrivals|View all products|View details|Buy on Superbuy|Shop by category|Catalog temporarily unavailable. Open the source instead.|Independent product directory · Data from cnfanssp.com|Shoes|Hoodies & sweaters|T-shirts|Jackets|Pants & shorts|Accessories|Headwear|Jerseys|Electronics|Other|Official help|Featured listing'],
zh:['简体中文','首页|商品目录|商品分类|常见问题|购物指南|注册|发现你的下一件好物。|浏览原始商品、核对价格，下单前查看主站详情。|搜索商品或输入商品 ID|搜索|最新商品|查看全部商品|查看详情|前往 Superbuy 购买|按分类浏览|主站暂时无法加载，请直接打开主站。|独立商品导航 · 数据来自 cnfanssp.com|鞋履|卫衣与针织|T恤|外套|裤装|配饰|帽饰|球衣|电子产品|其他|官方帮助|精选商品'],
es:['Español','Inicio|Catálogo|Categorías|Preguntas|Guías|Registrarse|Descubre tu próximo hallazgo.|Explora los anuncios originales, comprueba los precios y consulta la fuente antes de comprar.|Busca productos o introduce un ID|Buscar|Novedades|Ver todos los productos|Ver detalles|Comprar en Superbuy|Explorar por categoría|Catálogo no disponible. Abre la fuente.|Directorio independiente · Datos de cnfanssp.com|Calzado|Sudaderas y jerséis|Camisetas|Chaquetas|Pantalones|Accesorios|Gorras|Camisetas deportivas|Electrónica|Otros|Ayuda oficial|Producto destacado'],
fr:['Français','Accueil|Catalogue|Catégories|FAQ|Guides|Inscription|Découvrez votre prochaine trouvaille.|Explorez les annonces originales, vérifiez les prix et consultez la source avant achat.|Rechercher un produit ou saisir un ID|Rechercher|Nouveautés|Voir tous les produits|Voir les détails|Acheter sur Superbuy|Parcourir par catégorie|Catalogue indisponible. Ouvrez la source.|Annuaire indépendant · Données de cnfanssp.com|Chaussures|Sweats et pulls|T-shirts|Vestes|Pantalons|Accessoires|Chapeaux|Maillots|Électronique|Autres|Aide officielle|Produit vedette'],
de:['Deutsch','Startseite|Katalog|Kategorien|Fragen|Ratgeber|Registrieren|Entdecke deinen nächsten Fund.|Durchsuche Originalangebote, prüfe Preise und öffne die Quelle vor dem Kauf.|Produkte oder Artikel-ID suchen|Suchen|Neuheiten|Alle Produkte ansehen|Details ansehen|Bei Superbuy kaufen|Nach Kategorie stöbern|Katalog nicht verfügbar. Öffne die Quelle.|Unabhängiges Verzeichnis · Daten von cnfanssp.com|Schuhe|Hoodies und Pullover|T-Shirts|Jacken|Hosen|Accessoires|Kopfbedeckungen|Trikots|Elektronik|Sonstiges|Offizielle Hilfe|Empfohlenes Angebot'],
it:['Italiano','Home|Catalogo|Categorie|Domande|Guide|Registrati|Scopri il tuo prossimo acquisto.|Sfoglia le inserzioni originali, controlla i prezzi e apri la fonte prima di ordinare.|Cerca prodotti o inserisci un ID|Cerca|Novità|Vedi tutti i prodotti|Vedi dettagli|Acquista su Superbuy|Sfoglia per categoria|Catalogo non disponibile. Apri la fonte.|Directory indipendente · Dati da cnfanssp.com|Scarpe|Felpe e maglioni|Magliette|Giacche|Pantaloni|Accessori|Cappelli|Maglie sportive|Elettronica|Altro|Aiuto ufficiale|Prodotto in evidenza'],
pt:['Português','Início|Catálogo|Categorias|Perguntas|Guias|Registar|Descobre a tua próxima descoberta.|Explora os anúncios originais, verifica os preços e abre a fonte antes de comprar.|Pesquisar produtos ou inserir ID|Pesquisar|Novidades|Ver todos os produtos|Ver detalhes|Comprar na Superbuy|Explorar por categoria|Catálogo indisponível. Abre a fonte.|Diretório independente · Dados de cnfanssp.com|Calçado|Camisolas|T-shirts|Casacos|Calças|Acessórios|Chapéus|Camisolas desportivas|Eletrónica|Outros|Ajuda oficial|Produto em destaque'],
pl:['Polski','Start|Katalog|Kategorie|Pytania|Poradniki|Rejestracja|Odkryj swoje następne znalezisko.|Przeglądaj oryginalne oferty, sprawdź ceny i źródło przed zakupem.|Szukaj produktu lub wpisz ID|Szukaj|Nowości|Wszystkie produkty|Zobacz szczegóły|Kup w Superbuy|Przeglądaj kategorie|Katalog niedostępny. Otwórz źródło.|Niezależny katalog · Dane z cnfanssp.com|Buty|Bluzy i swetry|Koszulki|Kurtki|Spodnie|Akcesoria|Nakrycia głowy|Koszulki sportowe|Elektronika|Inne|Oficjalna pomoc|Polecany produkt'],
nl:['Nederlands','Home|Catalogus|Categorieën|Vragen|Gidsen|Registreren|Ontdek je volgende vondst.|Bekijk originele aanbiedingen, controleer prijzen en open de bron vóór aankoop.|Zoek producten of voer een ID in|Zoeken|Nieuw binnen|Alle producten bekijken|Details bekijken|Kopen via Superbuy|Bladeren per categorie|Catalogus niet beschikbaar. Open de bron.|Onafhankelijke gids · Gegevens van cnfanssp.com|Schoenen|Hoodies en truien|T-shirts|Jassen|Broeken|Accessoires|Hoofddeksels|Sportshirts|Elektronica|Overig|Officiële hulp|Uitgelicht product'],
ro:['Română','Acasă|Catalog|Categorii|Întrebări|Ghiduri|Înregistrare|Descoperă următoarea ta alegere.|Explorează ofertele originale, verifică prețurile și sursa înainte de comandă.|Caută produse sau introdu ID|Caută|Noutăți|Vezi toate produsele|Vezi detalii|Cumpără prin Superbuy|Explorează categorii|Catalog indisponibil. Deschide sursa.|Catalog independent · Date din cnfanssp.com|Pantofi|Hanorace și pulovere|Tricouri|Jachete|Pantaloni|Accesorii|Șepci|Tricouri sportive|Electronice|Altele|Ajutor oficial|Produs recomandat'],
sv:['Svenska','Hem|Katalog|Kategorier|Frågor|Guider|Registrera|Upptäck ditt nästa fynd.|Bläddra bland originalannonser, kontrollera priser och öppna källan före köp.|Sök produkter eller ange ID|Sök|Nyheter|Visa alla produkter|Visa detaljer|Köp via Superbuy|Bläddra efter kategori|Katalogen är otillgänglig. Öppna källan.|Oberoende katalog · Data från cnfanssp.com|Skor|Huvtröjor och tröjor|T-shirts|Jackor|Byxor|Accessoarer|Huvudbonader|Matchtröjor|Elektronik|Övrigt|Officiell hjälp|Utvald produkt'],
da:['Dansk','Forside|Katalog|Kategorier|Spørgsmål|Guider|Tilmeld|Find dit næste fund.|Gennemse originale opslag, tjek priser og åbn kilden før køb.|Søg produkter eller indtast ID|Søg|Nyheder|Se alle produkter|Se detaljer|Køb via Superbuy|Gennemse kategorier|Katalog utilgængeligt. Åbn kilden.|Uafhængigt katalog · Data fra cnfanssp.com|Sko|Hættetrøjer og trøjer|T-shirts|Jakker|Bukser|Tilbehør|Hovedbeklædning|Sportstrøjer|Elektronik|Andet|Officiel hjælp|Udvalgt produkt'],
fi:['Suomi','Etusivu|Luettelo|Kategoriat|Kysymykset|Oppaat|Rekisteröidy|Löydä seuraava löytösi.|Selaa alkuperäisiä ilmoituksia, tarkista hinnat ja avaa lähde ennen tilausta.|Hae tuotteita tai syötä tunnus|Hae|Uutuudet|Katso kaikki tuotteet|Katso tiedot|Osta Superbuyssa|Selaa kategorioita|Luettelo ei ole saatavilla. Avaa lähde.|Itsenäinen hakemisto · Tiedot cnfanssp.comista|Kengät|Hupparit ja neuleet|T-paidat|Takit|Housut|Asusteet|Päähineet|Pelipaidat|Elektroniikka|Muut|Virallinen ohje|Suositeltu tuote'],
el:['Ελληνικά','Αρχική|Κατάλογος|Κατηγορίες|Ερωτήσεις|Οδηγοί|Εγγραφή|Ανακάλυψε την επόμενη επιλογή σου.|Δες τις αρχικές καταχωρίσεις, έλεγξε τις τιμές και την πηγή πριν αγοράσεις.|Αναζήτηση προϊόντων ή ID|Αναζήτηση|Νέες αφίξεις|Όλα τα προϊόντα|Προβολή λεπτομερειών|Αγορά στο Superbuy|Ανά κατηγορία|Ο κατάλογος δεν είναι διαθέσιμος. Άνοιξε την πηγή.|Ανεξάρτητος κατάλογος · Δεδομένα από cnfanssp.com|Παπούτσια|Φούτερ και πουλόβερ|Μπλουζάκια|Μπουφάν|Παντελόνια|Αξεσουάρ|Καπέλα|Αθλητικές φανέλες|Ηλεκτρονικά|Άλλα|Επίσημη βοήθεια|Προτεινόμενο προϊόν'],
cs:['Čeština','Domů|Katalog|Kategorie|Otázky|Průvodci|Registrace|Objev svůj další úlovek.|Prohlédni původní nabídky, ověř ceny a zdroj před nákupem.|Hledej produkty nebo zadej ID|Hledat|Novinky|Všechny produkty|Zobrazit detail|Koupit přes Superbuy|Procházet podle kategorie|Katalog není dostupný. Otevři zdroj.|Nezávislý katalog · Data z cnfanssp.com|Boty|Mikiny a svetry|Trička|Bundy|Kalhoty|Doplňky|Pokrývky hlavy|Dresy|Elektronika|Ostatní|Oficiální pomoc|Doporučený produkt'],
hu:['Magyar','Kezdőlap|Katalógus|Kategóriák|Kérdések|Útmutatók|Regisztráció|Fedezd fel a következő kedvenced.|Böngészd az eredeti ajánlatokat, ellenőrizd az árakat és a forrást rendelés előtt.|Termék vagy azonosító keresése|Keresés|Újdonságok|Összes termék|Részletek|Vásárlás a Superbuyn|Böngészés kategóriánként|A katalógus nem elérhető. Nyisd meg a forrást.|Független katalógus · Adatok: cnfanssp.com|Cipők|Pulóverek|Pólók|Kabátok|Nadrágok|Kiegészítők|Fejfedők|Mezek|Elektronika|Egyéb|Hivatalos segítség|Kiemelt termék'],
bg:['Български','Начало|Каталог|Категории|Въпроси|Ръководства|Регистрация|Открий следващата си находка.|Разгледай оригиналните обяви, провери цените и източника преди поръчка.|Търси продукт или въведи ID|Търси|Нови продукти|Всички продукти|Виж детайли|Купи чрез Superbuy|Разгледай категории|Каталогът не е достъпен. Отвори източника.|Независим каталог · Данни от cnfanssp.com|Обувки|Суитшърти и пуловери|Тениски|Якета|Панталони|Аксесоари|Шапки|Спортни фланелки|Електроника|Други|Официална помощ|Избран продукт'],
sk:['Slovenčina','Domov|Katalóg|Kategórie|Otázky|Sprievodcovia|Registrácia|Objav svoj ďalší úlovok.|Prezri pôvodné ponuky, over ceny a zdroj pred nákupom.|Hľadaj produkty alebo zadaj ID|Hľadať|Novinky|Všetky produkty|Zobraziť detail|Kúpiť cez Superbuy|Prehľad kategórií|Katalóg nie je dostupný. Otvor zdroj.|Nezávislý katalóg · Dáta z cnfanssp.com|Obuv|Mikiny a svetre|Tričká|Bundy|Nohavice|Doplnky|Pokrývky hlavy|Dresy|Elektronika|Ostatné|Oficiálna pomoc|Odporúčaný produkt'],
hr:['Hrvatski','Početna|Katalog|Kategorije|Pitanja|Vodiči|Registracija|Otkrij svoju sljedeću kupnju.|Pregledaj izvorne oglase, provjeri cijene i izvor prije kupnje.|Traži proizvode ili unesi ID|Traži|Noviteti|Svi proizvodi|Vidi detalje|Kupi putem Superbuya|Pregled po kategoriji|Katalog nije dostupan. Otvori izvor.|Neovisni katalog · Podaci s cnfanssp.com|Obuća|Majice s kapuljačom i veste|Majice|Jakne|Hlače|Dodaci|Pokrivala za glavu|Dresovi|Elektronika|Ostalo|Službena pomoć|Istaknuti proizvod'],
sl:['Slovenščina','Domov|Katalog|Kategorije|Vprašanja|Vodniki|Registracija|Odkrij svojo naslednjo najdbo.|Preglej izvirne oglase, preveri cene in vir pred nakupom.|Išči izdelke ali vnesi ID|Išči|Novosti|Vsi izdelki|Podrobnosti|Kupi prek Superbuya|Brskaj po kategorijah|Katalog ni na voljo. Odpri vir.|Neodvisni katalog · Podatki s cnfanssp.com|Obutev|Puloverji|Majice|Jakne|Hlače|Dodatki|Pokrivala|Dresi|Elektronika|Drugo|Uradna pomoč|Izpostavljen izdelek'],
lt:['Lietuvių','Pradžia|Katalogas|Kategorijos|Klausimai|Gidai|Registracija|Atrask kitą savo pirkinį.|Naršyk originalius skelbimus, patikrink kainas ir šaltinį prieš pirkdamas.|Ieškok prekių arba įvesk ID|Ieškoti|Naujienos|Visos prekės|Peržiūrėti informaciją|Pirkti per Superbuy|Naršyti pagal kategoriją|Katalogas nepasiekiamas. Atidaryk šaltinį.|Nepriklausomas katalogas · Duomenys iš cnfanssp.com|Batai|Džemperiai ir megztiniai|Marškinėliai|Striukės|Kelnės|Priedai|Kepurės|Sporto marškinėliai|Elektronika|Kita|Oficiali pagalba|Išskirta prekė'],
lv:['Latviešu','Sākums|Katalogs|Kategorijas|Jautājumi|Ceļveži|Reģistrēties|Atklāj savu nākamo atradumu.|Pārlūko oriģinālos sludinājumus, pārbaudi cenas un avotu pirms pirkuma.|Meklē preces vai ievadi ID|Meklēt|Jaunumi|Visas preces|Skatīt detaļas|Pirkt ar Superbuy|Pārlūkot kategorijas|Katalogs nav pieejams. Atver avotu.|Neatkarīgs katalogs · Dati no cnfanssp.com|Apavi|Džemperi|T-krekli|Jakas|Bikses|Aksesuāri|Galvassegas|Sporta krekli|Elektronika|Citi|Oficiālā palīdzība|Izceltā prece'],
et:['Eesti','Avaleht|Kataloog|Kategooriad|Küsimused|Juhendid|Registreeru|Avasta oma järgmine leid.|Sirvi originaalkuulutusi, kontrolli hindu ja allikat enne ostu.|Otsi tooteid või sisesta ID|Otsi|Uued tooted|Kõik tooted|Vaata üksikasju|Osta Superbuy kaudu|Sirvi kategooriaid|Kataloog pole saadaval. Ava allikas.|Sõltumatu kataloog · Andmed cnfanssp.com-ist|Jalanõud|Pusad ja kampsunid|T-särgid|Jakid|Püksid|Aksessuaarid|Peakatted|Spordisärgid|Elektroonika|Muu|Ametlik abi|Esiletõstetud toode'],
ga:['Gaeilge','Baile|Catalóg|Catagóirí|Ceisteanna|Treoracha|Cláraigh|Aimsigh do chéad rogha eile.|Brabhsáil na liostaí bunaidh, seiceáil praghsanna agus an fhoinse roimh cheannach.|Cuardaigh táirgí nó cuir ID isteach|Cuardaigh|Táirgí nua|Féach ar gach táirge|Féach sonraí|Ceannaigh le Superbuy|Brabhsáil de réir catagóire|Níl an chatalóg ar fáil. Oscail an fhoinse.|Eolaire neamhspleách · Sonraí ó cnfanssp.com|Bróga|Cochaill agus geansaithe|Léinte T|Seaicéid|Brístí|Oiriúintí|Ceannbhearta|Geansaithe spóirt|Leictreonaic|Eile|Cabhair oifigiúil|Táirge faoi thrácht'],
mt:['Malti','Bidu|Katalgu|Kategoriji|Mistoqsijiet|Gwidi|Irreġistra|Skopri s-sejba li jmiss.|Fittex il-listi oriġinali, iċċekkja l-prezzijiet u s-sors qabel tixtri.|Fittex prodotti jew daħħal ID|Fittex|Prodotti ġodda|Ara l-prodotti kollha|Ara d-dettalji|Ixtri b’Superbuy|Fittex skont il-kategorija|Il-katalgu mhux disponibbli. Iftaħ is-sors.|Direttorju indipendenti · Data minn cnfanssp.com|Żraben|Hoodies u ġerżijiet|Flokkijiet|Ġkieket|Qliezet|Aċċessorji|Kpiepel|Flokkijiet sportivi|Elettronika|Oħrajn|Għajnuna uffiċjali|Prodott magħżul'],
ja:['日本語','ホーム|カタログ|カテゴリー|よくある質問|ガイド|登録|次のお気に入りを見つけよう。|元の商品情報と価格を確認し、注文前に掲載元を開きましょう。|商品名または商品IDを入力|検索|新着商品|すべての商品|詳細を見る|Superbuyで購入|カテゴリーから探す|カタログを取得できません。掲載元を開いてください。|独立した商品案内 · データ提供 cnfanssp.com|靴|パーカー・ニット|Tシャツ|ジャケット|パンツ|アクセサリー|帽子|ユニフォーム|電子機器|その他|公式ヘルプ|注目商品']
};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const plain=s=>s.replace(/<[^>]+>/g,'').replaceAll('&amp;','&').trim();
async function load(path){const r=await fetch(ROOT+path,{signal:AbortSignal.timeout(7000),headers:{'Accept':'text/html','User-Agent':'Mozilla/5.0'},cf:{cacheTtl:60}});if(!r.ok)throw Error('source');return r.text()}
function parse(html){const seen=new Map();for(const card of html.split(/<div\b[^>]*class=["'][^"']*\bproduct-card\b[^"']*["'][^>]*>/gi).slice(1)){const path=card.match(/\/AllProducts\/\d+\.html/i)?.[0],name=card.match(/<h[2-5]\b[^>]*>([\s\S]*?)<\/h[2-5]>/i)?.[1],price=card.match(/class=["'][^"']*\bproduct-price\b[^"']*["'][^>]*>([\s\S]*?)<\//i)?.[1],src=card.match(/\bdata-src=["']([^"']+)["']/i)?.[1];if(!path||!name||seen.has(path))continue;let photo='';try{const u=new URL(src,ROOT);if(['www.cnfanssp.com','cnfanssp.com'].includes(u.hostname)&&u.protocol==='https:')photo=u.href}catch{}seen.set(path,{path,name:plain(name),price:price?plain(price):'',photo})}return [...seen.values()]}
const route='/catalog/';
const ui=Object.fromEntries(Object.entries(locales).map(([k,v])=>[k,v[1].split('|')]));
const u=(i,tag='span')=>`<${tag} data-t="${i}">${esc(ui.en[i])}</${tag}>`;
const ed=(k,tag='span',attrs='')=>`<${tag} data-ed="${k}" ${attrs}>${esc(editorialMaps.en[k])}</${tag}>`;
const officialLink=(i)=>`<a class="source-link" href="${references[i]}" target="_blank" rel="noopener noreferrer" data-ed="s${i}">${esc(editorialMaps.en['s'+i])}</a>`;
const searchForm=()=>`<form class="search" action="/search/" method="get"><input type="search" name="q" data-ph="8" aria-label="${esc(ui.en[8])}" placeholder="${esc(ui.en[8])}" required><button class="btn" data-t="9">${esc(ui.en[9])}</button></form>`;
const pager=(path,page,total)=>total>1?`<nav class="pager" aria-label="${esc(editorialMaps.en.e8)}" data-aria-ed="e8">${page>1?`<a href="${path}?page=${page-1}" data-ed="e1">${esc(editorialMaps.en.e1)}</a>`:''}${Array.from({length:total},(_,i)=>`<a href="${path}?page=${i+1}" ${page===i+1?'aria-current="page"':''}>${i+1}</a>`).join('')}${page<total?`<a href="${path}?page=${page+1}" data-ed="e2">${esc(editorialMaps.en.e2)}</a>`:''}</nav>`:'';
const productGrid=(items)=>`<div class="grid">${items.map(p=>`<article class="card">${p.photo?`<a class="photo" href="${ROOT+p.path}"><img src="${esc(p.photo)}" alt="${esc(p.name)}" loading="lazy"></a>`:''}<div class="info"><h3><a href="${ROOT+p.path}">${esc(p.name)}</a></h3>${p.price?`<span class="price">¥${esc(p.price)}</span>`:''}<a class="details" href="${ROOT+p.path}" data-t="12">${esc(ui.en[12])}</a></div></article>`).join('')}</div>`;
const faqCard=(i)=>`<details class="faq-card" name="faq" id="faq-${i+1}"><summary>${ed('q'+i)}</summary>${ed('a'+i,'p')}<div class="source-line">${ed('e3')}: ${officialLink(faqSources[i])}</div></details>`;
const guidePath=(i)=>'/guides/'+guideSpecs[i][0]+'/';
const guideCard=(i)=>`<a class="editorial-card" href="${guidePath(i)}">${ed('g'+i,'h3')}${ed('i'+i,'p','class="excerpt"')}${ed('e4','span','class="details"')}</a>`;
const latest=()=>`<section class="editorial-home"><div class="section-head"><h2 data-ed="e6">${esc(editorialMaps.en.e6)}</h2><a href="/faq/" data-ed="e0">${esc(editorialMaps.en.e0)}</a></div><div class="editorial-grid">${[0,1,2].map(i=>`<a href="/faq/#faq-${i+1}" class="editorial-card">${ed('q'+i,'h3')}${ed('a'+i,'p','class="excerpt"')}</a>`).join('')}</div><div class="section-head"><h2 data-ed="e7">${esc(editorialMaps.en.e7)}</h2><a href="/guides/" data-ed="e0">${esc(editorialMaps.en.e0)}</a></div><div class="editorial-grid">${[0,1,2].map(guideCard).join('')}</div></section>`;
const categoriesSection=(standalone=false)=>`<section class="${standalone?'standalone-categories':'category-panel'}"><div class="section-head"><h2 data-t="14">${esc(ui.en[14])}</h2></div><div class="categories">${categories.map((x,i)=>`<a href="${ROOT}/${x}/" class="category"><span class="symbol" aria-hidden="true">${['◈','▣','◇','▥','▤','✧','◉','◫','▦','＋'][i]}</span>${u(17+i)}</a>`).join('')}</div></section>`;
const hero=(items)=>`<section class="hero"><div class="hero-copy">${u(6,'h1')}${u(7,'p')}${searchForm()}</div>${items[0]?`<article class="hero-card">${items[0].photo?`<a href="${ROOT+items[0].path}"><img src="${esc(items[0].photo)}" alt="${esc(items[0].name)}"></a>`:''}${u(28,'small')}<div class="rowline"><h3>${esc(items[0].name)}</h3><b>¥${esc(items[0].price)}</b></div><a href="${items[0].path==='/AllProducts/6667.html'?BUY:ROOT+items[0].path}" class="btn" data-t="${items[0].path==='/AllProducts/6667.html'?13:12}">${esc(ui.en[items[0].path==='/AllProducts/6667.html'?13:12])}</a></article>`:''}</section>`;
function render(items,path,page,guideIndex=-1){
 const home=path==='/';
 const isCatalog=path===route;
 const isCategories=path==='/categories/';
 const isFaq=path==='/faq/';
 const isGuides=path==='/guides/';
 let body='';
 let titleKey=home?'t6':isCatalog?'t1':isCategories?'t2':isFaq?'t3':isGuides?'t4':'g'+guideIndex;
 let title=titleKey.startsWith('t')?ui.en[Number(titleKey.slice(1))]:editorialMaps.en[titleKey];
 if(home)body=hero(items)+'<div class="discovery">'+categoriesSection();
 if(isCategories)body=`<div class="page-intro">${u(2,'h1')}${searchForm()}</div>`+categoriesSection(true);
 if(home||isCatalog){
   const n=12,total=Math.max(1,Math.ceil(items.length/n));page=Math.min(page,total);
   if(isCatalog)body+=`<div class="page-intro">${u(1,'h1')}${searchForm()}</div>`;
   body+=`<section class="${home?'home-products':'catalog-products'}"><div class="section-head">${u(10,'h2')}<a href="${home?route:ROOT+'/AllProducts/'}" data-t="11">${esc(ui.en[11])}</a></div>${items.length?productGrid(items.slice(home?0:(page-1)*n,home?n:page*n)):`<div class="empty">${u(15,'p')}<a class="btn" href="${ROOT}/AllProducts/" data-t="11">${esc(ui.en[11])}</a></div>`}${isCatalog?pager(route,page,total):''}</section>`;
 }
 if(home)body+='</div>'+latest();
 if(isFaq){
  page=Math.min(3,page);
  body=`<section class="reading"><div class="page-heading">${u(3,'h1')}<span class="count">24</span></div><div class="faq-list">${Array.from({length:8},(_,i)=>faqCard((page-1)*8+i)).join('')}</div>${pager('/faq/',page,3)}</section>`;
 }
 if(isGuides){
  page=Math.min(2,page);
  body=`<section class="reading"><div class="page-heading">${u(4,'h1')}<span class="count">10</span></div><div class="guide-list">${Array.from({length:5},(_,i)=>guideCard((page-1)*5+i)).join('')}</div>${pager('/guides/',page,2)}</section>`;
 }
 if(guideIndex>=0){
  const [, , , sections, sources]=guideSpecs[guideIndex];
  body=`<section class="reading article-content"><a href="/guides/" class="back" data-ed="e9">${esc(editorialMaps.en.e9)}</a>${ed('g'+guideIndex,'h1')}${ed('i'+guideIndex,'p','class="article-lead" data-intro')}${sections.map(i=>`<section>${ed('q'+i,'h2')}${ed('a'+i,'p')}</section>`).join('')}<section class="article-sources">${ed('e3','h2')}<div class="source-line">${sources.map(officialLink).join(' · ')}</div></section><a class="btn" href="/catalog/" data-t="11">${esc(ui.en[11])}</a></section>`;
 }
 return `<!doctype html><html lang="en"><head><script async src="https://www.googletagmanager.com/gtag/js?id=G-0TSNH45HE6"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)};gtag("js",new Date());gtag("config","G-0TSNH45HE6");</script><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="index,follow"><link rel="canonical" href="https://superbuyqcpicks.store${path}${page>1?'?page='+page:''}"><meta name="description" content="${esc(guideIndex>=0?editorialMaps.en['i'+guideIndex]:ui.en[7])}"><title>${esc(title)} · Superbuy</title><link rel="icon" type="image/png" href="/favicon.png"><link rel="apple-touch-icon" href="/favicon.png"><style>
:root{--paper:#faf8fc;--ink:#281e31;--sub:#645767;--accent:#7e275e;--accent-dark:#601b46;--line:#e5dce8;--wash:#eee5f2;--warm:#f7dfd1;--white:#fff;--shadow:0 12px 36px #3c1c4810}
*{box-sizing:border-box}body{margin:0;background:var(--paper);color:var(--ink);font:16px/1.55 system-ui,-apple-system,"Segoe UI",sans-serif}a{color:inherit;text-decoration:none}button,input,select{font:inherit}button,select{cursor:pointer}a:focus-visible,button:focus-visible,select:focus-visible,input:focus-visible{outline:3px solid #bf5a9a;outline-offset:3px}img{display:block;max-width:100%}h1,h2,h3,p{margin:0}h1,h2,h3{overflow-wrap:anywhere}h1{line-height:1.04;letter-spacing:-.045em}h2{line-height:1.15;letter-spacing:-.025em}h3{line-height:1.3}.wrap{width:min(1280px,calc(100% - 64px));margin:auto}header{background:white;border-bottom:1px solid var(--line)}.top{display:grid;grid-template-columns:1fr auto;gap:10px 20px;align-items:center;padding-top:17px}.brand{display:inline-flex;width:max-content;align-items:center;gap:8px}.brand img.logo-mark{width:36px;height:36px;object-fit:contain}.brand img.logo-word{width:153px;max-height:34px;object-fit:contain}.tools{display:flex;align-items:center;gap:12px;grid-column:2;grid-row:1;justify-self:end}.lang-wrap{position:relative}.lang-wrap:after{content:"";position:absolute;right:13px;top:43%;width:7px;height:7px;border-right:1.5px solid var(--ink);border-bottom:1.5px solid var(--ink);transform:rotate(45deg);pointer-events:none}.tools select{appearance:none;background:var(--paper);border:1px solid var(--line);border-radius:4px;max-width:190px;width:158px;padding:10px 30px 10px 12px;color:var(--ink);font-size:14px}.btn{display:inline-flex;align-items:center;justify-content:center;border:0;border-radius:4px;background:var(--accent);color:white;font-size:14px;font-weight:750;line-height:1.2;padding:13px 19px;min-height:43px;text-align:center;transition:background .16s}.btn:hover{background:var(--accent-dark)}.nav{grid-column:1/-1;display:flex;gap:34px;align-items:center;overflow-x:auto;scrollbar-width:none}.nav::-webkit-scrollbar{display:none}.nav a{font-size:15px;padding:12px 0 14px;white-space:nowrap;border-bottom:3px solid transparent;color:var(--sub);font-weight:600}.nav a[aria-current="page"]{color:var(--accent);border-color:var(--accent);font-weight:800}
.hero{display:grid;grid-template-columns:1.2fr .8fr;margin:24px 0 28px;border:1px solid var(--line);min-height:360px;overflow:hidden;box-shadow:var(--shadow);background:var(--white)}.hero-copy{padding:clamp(25px,4.5vw,58px);display:flex;flex-direction:column;justify-content:center;gap:18px}.hero h1{font-family:Georgia,"Times New Roman",serif;font-size:clamp(40px,5.2vw,76px);line-height:1;letter-spacing:-.04em;font-weight:500;color:#4b2344}.hero-copy p{max-width:560px;color:var(--sub);font-size:17px;line-height:1.55}.search{display:flex;align-items:stretch;border:1px solid #dbcbdc;background:white;max-width:610px;border-radius:5px;padding:5px;min-width:0}.search input{flex:1;min-width:0;border:0;background:transparent;color:var(--ink);padding:10px 11px;font-size:16px;outline:none}.search:focus-within{outline:2px solid #bf5a9a;outline-offset:1px}.search .btn{flex-shrink:0}.hero-card{background:var(--wash);padding:24px 26px;display:grid;grid-template-columns:1fr;align-content:center;gap:9px;min-width:0;border-left:1px solid var(--line)}.hero-card small{color:var(--accent-dark);font-weight:750;font-size:14px}.hero-card>a:first-child{height:225px;overflow:hidden;background:white;border:1px solid #dfd3e2}.hero-card img{width:100%;height:100%;object-fit:contain}.rowline{display:flex;align-items:center;justify-content:space-between;gap:10px}.hero-card h3{font-size:18px}.hero-card b{white-space:nowrap;color:var(--accent);font-size:18px}.hero-card .btn{justify-self:stretch}.discovery{display:grid;grid-template-columns:230px minmax(0,1fr);gap:24px;align-items:start}.category-panel{padding:20px;background:white;border:1px solid var(--line);position:sticky;top:16px}.section-head{display:flex;align-items:baseline;justify-content:space-between;gap:15px;margin:0 0 15px}.section-head h2{font-size:25px}.section-head>a,.details,.back{color:var(--accent);font-size:14px;font-weight:800;overflow-wrap:anywhere}.section-head>a:hover,.details:hover,.back:hover{text-decoration:underline;text-underline-offset:4px}.categories{display:flex;flex-direction:column;gap:0}.category{display:flex;align-items:center;gap:10px;padding:12px 0;border-bottom:1px solid var(--line);font-size:15px;color:var(--ink);font-weight:600}.category:last-child{border-bottom:0}.category:hover{color:var(--accent);background:var(--paper)}.category .symbol{display:none}.category-panel .section-head h2{font-size:20px}.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:15px}.card{min-width:0;background:white;border:1px solid var(--line);display:flex;flex-direction:column;transition:box-shadow .2s,border-color .2s}.card:hover{box-shadow:var(--shadow);border-color:#b997b3}.photo{display:block;width:100%;aspect-ratio:1.19;background:#f5f0f6;overflow:hidden}.photo img{width:100%;height:100%;object-fit:contain;transition:transform .2s}.card:hover img{transform:scale(1.035)}.info{padding:13px 14px;display:flex;align-items:baseline;flex-wrap:wrap;gap:8px 10px;flex:1}.info h3{font-size:16px;flex:1 0 100%;min-width:0}.price{font-weight:800;color:var(--accent);font-size:19px;margin-right:auto}.info .details{font-size:14px}.empty{padding:30px;background:white;border:1px solid var(--line)}.empty p{margin-bottom:15px}
.editorial-home{margin:38px 0 32px}.editorial-home .section-head{padding-top:20px;border-top:2px solid var(--ink);margin:0 0 16px}.editorial-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin-bottom:28px}.editorial-card{display:flex!important;flex-direction:column;gap:10px;min-width:0;padding:19px;background:white;border:1px solid var(--line);border-top:4px solid #a96590;transition:border-color .2s}.editorial-card:hover{border-color:var(--accent)}.editorial-card h3{font-size:18px;letter-spacing:-.01em}.excerpt{color:var(--sub);font-size:15px;line-height:1.55;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}.editorial-card .details{margin-top:auto}.page-intro{padding:26px 0 20px}.page-intro h1,.page-heading h1{font-family:Georgia,"Times New Roman",serif;font-size:clamp(36px,5vw,56px);letter-spacing:-.035em;font-weight:500;color:#4b2344}.page-intro .search{margin-top:18px}.standalone-categories{background:white;border:1px solid var(--line);padding:24px}.standalone-categories .categories{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.standalone-categories .category{padding:17px;border:1px solid var(--line);background:var(--paper);min-height:58px}.catalog-products{margin-bottom:32px}.catalog-products .grid{grid-template-columns:repeat(4,minmax(0,1fr))}.reading{padding:36px clamp(18px,4vw,46px);max-width:890px;margin:28px auto;background:white;border-top:5px solid var(--accent);box-shadow:var(--shadow)}.page-heading{display:flex;align-items:center;gap:14px;border-bottom:1px solid var(--line);padding-bottom:15px}.count{color:var(--accent);font-size:16px;font-weight:800}.faq-list,.guide-list{display:grid;gap:10px;margin-top:16px}.faq-card{border-bottom:1px solid var(--line);padding:0;overflow:hidden}.faq-card summary{display:flex;justify-content:space-between;gap:10px;padding:15px 0;list-style:none;cursor:pointer;font-weight:750;font-size:17px}.faq-card summary::-webkit-details-marker{display:none}.faq-card summary:after{content:'+';color:var(--accent);font-size:21px;line-height:1.2}.faq-card[open] summary:after{content:'−'}.faq-card p{margin:0 0 12px;color:var(--sub);line-height:1.65}.source-line{display:flex;align-items:baseline;flex-wrap:wrap;gap:6px;color:var(--sub);font-size:14px;padding:0 0 12px}.source-link{color:var(--accent);text-decoration:underline;text-underline-offset:3px}.guide-list .editorial-card{border-top:1px solid var(--line);border-left:4px solid #a96590}.pager{display:flex;flex-wrap:wrap;gap:7px;margin-top:22px}.pager a{padding:8px 13px;min-height:42px;min-width:42px;display:grid;place-items:center;border:1px solid var(--line);font-weight:750;color:var(--accent);font-size:14px}.pager a[aria-current="page"]{background:var(--accent);color:white;border-color:var(--accent)}.article-content h1{font-family:Georgia,"Times New Roman",serif;font-size:clamp(34px,4.5vw,51px);letter-spacing:-.035em;font-weight:500;color:#4b2344;margin:18px 0}.article-content .article-lead{background:var(--wash);border-left:4px solid var(--accent);padding:17px;line-height:1.6;margin-bottom:22px}.article-content h2{font-size:23px;margin:20px 0 7px}.article-content p{margin:0 0 12px;line-height:1.67}.article-sources{border-top:1px solid var(--line);margin-top:24px;padding-top:4px}.article-content .btn{margin-top:10px}footer{background:#f0e8f1;margin-top:34px;padding:22px 0;border-top:1px solid var(--line)}.footer-inner{display:flex;align-items:flex-start;justify-content:space-between;gap:20px}.footer-note{font-size:14px;color:var(--sub);max-width:815px}.footer-note div+div{margin-top:4px}.footer-inner>a{font-size:14px;font-weight:800;color:var(--accent)}html[lang=zh] .hero h1,html[lang=ja] .hero h1,html[lang=zh] .article-content h1,html[lang=ja] .article-content h1{font-family:system-ui,sans-serif;letter-spacing:-.025em;font-weight:750}
@media(max-width:900px){.wrap{width:calc(100% - 40px)}.discovery{grid-template-columns:175px minmax(0,1fr);gap:16px}.category-panel{padding:15px}.grid{grid-template-columns:repeat(2,minmax(0,1fr))}.hero-copy{padding:28px}.hero-card{padding:18px}.catalog-products .grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media(max-width:620px){.wrap{width:calc(100% - 24px)}.top{padding-top:10px;grid-template-columns:1fr auto;gap:7px}.brand{gap:4px}.brand img.logo-mark{width:25px;height:29px}.brand img.logo-word{width:105px}.tools{gap:5px}.tools select{width:91px;max-width:91px;padding:8px 21px 8px 7px;font-size:13px}.lang-wrap:after{right:8px;width:6px;height:6px}.tools .btn{padding:9px 10px;font-size:13px;min-height:38px;max-width:105px;word-break:break-word}.nav{gap:23px}.nav a{font-size:14px;padding:10px 0}.hero{display:flex;flex-direction:column;margin:12px 0 18px;min-height:0}.hero-copy{padding:21px;gap:11px}.hero h1{font-size:clamp(33px,8vw,44px);line-height:1.1}.hero-copy p{font-size:15px}.search{padding:4px}.search input{font-size:15px;padding:8px}.search .btn{padding:9px 11px;min-height:39px;max-width:125px;overflow-wrap:anywhere}.hero-card{padding:10px;display:grid;grid-template-columns:102px minmax(0,1fr);gap:5px 12px;border-left:0;border-top:1px solid var(--line);align-items:center;align-content:center}.hero-card>a:first-child{grid-column:1;grid-row:1/4;height:108px}.hero-card small{grid-column:2;font-size:13px}.hero-card .rowline{grid-column:2;flex-wrap:wrap}.hero-card h3,.hero-card b{font-size:15px}.hero-card .btn{grid-column:2;padding:8px;min-height:34px;font-size:13px}.discovery{display:block}.category-panel{position:static;padding:13px;margin-bottom:18px}.category-panel .section-head{margin-bottom:6px}.categories{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 12px}.category{padding:9px 1px;font-size:14px;min-height:43px}.category:nth-last-child(2){border-bottom:0}.grid,.catalog-products .grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.home-products .card:nth-child(n+5){display:none}.photo{aspect-ratio:1.15}.info{padding:9px 10px;gap:4px 7px}.info h3{font-size:15px}.price{font-size:16px}.info .details{font-size:13px}.section-head{gap:7px;margin:0 0 10px}.section-head h2{font-size:21px}.section-head>a{font-size:13px;text-align:right}.editorial-home{margin:22px 0}.editorial-home .section-head{padding-top:13px;margin-bottom:10px}.editorial-grid{grid-template-columns:1fr;gap:7px;margin-bottom:20px}.editorial-card{padding:11px 12px;gap:6px;border-top-width:2px}.editorial-card h3{font-size:16px}.excerpt{font-size:14px;-webkit-line-clamp:2}.editorial-home .excerpt{-webkit-line-clamp:1}.editorial-home .details{display:none}.page-intro{padding:18px 0 15px}.page-intro h1,.page-heading h1{font-size:33px}.standalone-categories{padding:13px}.standalone-categories .categories{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.standalone-categories .category{padding:12px;min-height:51px}.reading{margin:15px 0;padding:17px 16px}.page-heading{padding-bottom:12px}.faq-list,.guide-list{margin-top:8px}.faq-card summary{font-size:16px;padding:12px 0}.faq-card p{font-size:16px;line-height:1.5}.article-content h1{font-size:32px;line-height:1.13}.article-content h2{font-size:19px;margin:16px 0 6px}.article-content p{font-size:16px;line-height:1.5}.article-content .article-lead{padding:11px;margin-bottom:16px}.pager{margin-top:15px}.pager a{padding:7px 10px;min-height:36px;min-width:36px}.footer-inner{flex-direction:column;gap:7px}.footer-note{font-size:13px}footer{padding:16px 0;margin-top:22px}}
</style></head><body><header><div class="wrap top"><a href="/" class="brand"><img class="logo-mark" src="/assets/superbuy-mark.png" alt="" width="36" height="36"><img class="logo-word" src="${LOGO}" alt="Superbuy" width="160" height="32"></a><nav class="nav">${[['/',0],['/catalog/',1],['/categories/',2],['/faq/',3],['/guides/',4]].map(([href,i])=>`<a href="${href}" data-t="${i}" ${(href==='/'?home:path.startsWith(href))?'aria-current="page"':''}>${esc(ui.en[i])}</a>`).join('')}</nav><div class="tools"><div class="lang-wrap"><select id="lang" aria-label="Language">${Object.entries(locales).map(([code,[label]])=>`<option value="${code}">${esc(label)} · ${code.toUpperCase()}</option>`).join('')}</select></div><a href="${REGISTER}" class="btn" target="_blank" rel="noopener" data-t="5">${esc(ui.en[5])}</a></div></div></header><main class="wrap">${body}</main><footer><div class="wrap footer-inner"><div class="footer-note">${u(16,'div')}${ed('e10','div')}</div><a href="${ROOT}">cnfanssp.com</a></div></footer><script>
const translations=${JSON.stringify(ui).replaceAll('<','\\u003c')};const editorial=${JSON.stringify(editorialMaps).replaceAll('<','\\u003c')};const lang=document.getElementById('lang');const pageTitle=${JSON.stringify(titleKey)};function translate(code){if(!translations[code])code='en';const t=translations[code],d=editorial[code];document.documentElement.lang=code;lang.value=code;lang.setAttribute('aria-label',d.e5);document.querySelectorAll('[data-t]').forEach(e=>e.textContent=t[Number(e.dataset.t)]);document.querySelectorAll('[data-ed]').forEach(e=>e.textContent=d[e.dataset.ed]);document.querySelectorAll('[data-ph]').forEach(e=>{e.placeholder=t[Number(e.dataset.ph)];e.setAttribute('aria-label',e.placeholder)});document.querySelectorAll('[data-aria-ed]').forEach(e=>e.setAttribute('aria-label',d[e.dataset.ariaEd]));document.title=(pageTitle.startsWith('t')?t[Number(pageTitle.slice(1))]:d[pageTitle])+' · Superbuy';document.querySelector('meta[name=description]').content=pageTitle.startsWith('g')?d['i'+pageTitle.slice(1)]:t[7];try{localStorage.setItem('superbuyqcpicks-store-lang',code)}catch{}}
let active='en';try{active=localStorage.getItem('superbuyqcpicks-store-lang')||'en'}catch{}translate(active);lang.addEventListener('change',()=>translate(lang.value));
const faqHash=location.hash.slice(1);if(/^faq-[0-9]+$/.test(faqHash)){const el=document.getElementById(faqHash);if(el instanceof HTMLDetailsElement){el.open=true;el.scrollIntoView({block:'start'})}}
</script></body></html>`;
}
function binaryResponse(encoded,type){return new Response(Uint8Array.from(atob(encoded),v=>v.charCodeAt(0)),{headers:{'Content-Type':type,'Cache-Control':'public,max-age=86400'}})}
export default {async fetch(request){
 const url=new URL(request.url),raw=url.pathname,path=raw!=='/'&&!raw.endsWith('/')&&!raw.includes('.')?raw+'/':raw;
 if(raw==='/assets/superbuy-logo.svg')return binaryResponse(officialLogo,'image/svg+xml');
 if(raw==='/assets/superbuy-mark.png')return binaryResponse(officialMark,'image/png');
 if(raw==='/favicon.png'||raw==='/favicon.ico')return binaryResponse(officialFavicon,'image/png');
 if(path==='/robots.txt')return new Response('User-agent: *\nAllow: /\nSitemap: https://superbuyqcpicks.store/sitemap.xml\n',{headers:{'Content-Type':'text/plain; charset=utf-8'}});
 if(path==='/sitemap.xml'){const pages=['/','/catalog/','/categories/','/faq/','/guides/',...guideSpecs.map((_,i)=>guidePath(i)),'/faq/?page=2','/faq/?page=3','/guides/?page=2'];return new Response('<?xml version="1.0" encoding="UTF-8"?>'+ '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+pages.map(p=>'<url><loc>https://superbuyqcpicks.store'+p+'</loc></url>').join('')+'</urlset>',{headers:{'Content-Type':'application/xml; charset=utf-8'}});}

 if(path==='/search/'){
  const q=(url.searchParams.get('q')||'').trim().slice(0,200);
  if(!q)return Response.redirect(new URL('/',url),302);
  if(q==='7632511460'||/^https?:\/\/(?:www\.)?weidian\.com\/item\.html\?itemID=7632511460(?:&.*)?$/.test(q))return Response.redirect(ROOT+'/AllProducts/6667.html',302);
  return Response.redirect(ROOT+'/search.html?'+new URLSearchParams({channelid:'2',keywords:q}),302);
 }
 const guideIndex=guideSpecs.findIndex((_,i)=>guidePath(i)===path);
 if(!['/','/catalog/','/categories/','/faq/','/guides/'].includes(path)&&guideIndex<0)return new Response('404',{status:404});
 let items=[];if(path==='/'||path===route){try{items=parse(await load(path===route?'/AllProducts/':'/'))}catch{}}
 const page=Math.max(1,Math.min(99,Math.trunc(Number(url.searchParams.get('page')))||1));
 return new Response(render(items,path,page,guideIndex),{headers:{'Content-Type':'text/html; charset=utf-8','X-Robots-Tag':'index, follow'}});
}};
