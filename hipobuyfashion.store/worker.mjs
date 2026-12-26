const logo = 'data:image/png;base64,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'


const sources={
buy:'https://hipobuy.com/notice/1739829963819945985',
fees:'https://hipobuy.com/notice/1740653781924810754',
returns:'https://hipobuy.com/notice/1740667069341470722',
help:'https://hipobuy.com/help',
catalog:'https://www.cnfanssp.com/AllProducts/'
};
// Each answer is original editorial copy based on the identified sources.
const faqs=[
['What is a HipoBuy spreadsheet?','A product directory that points you to seller listings. Our product data comes from CNFansSP; HipoBuy is the shopping agent, not this directory.','什么是 HipoBuy 商品表？','商品导航目录，帮助你找到卖家链接。本站商品数据来自 CNFansSP，HipoBuy 是代购服务方。','catalog'],
['How do I search for HipoBuy finds?','Enter a product name or category in our search box. It opens the matching CNFansSP results rather than a separate product database.','怎样搜索 HipoBuy 好物？','输入商品名称或分类，搜索框会直接打开主站对应结果，不使用独立商品数据库。','catalog'],
['How do I register for HipoBuy?','Open the official registration page, complete its required fields and review the terms before creating an account.','怎样注册 HipoBuy？','打开官方注册页，填写所需信息并阅读条款，再创建账户。','help'],
['How do I order using a spreadsheet?','Open the original listing, copy its marketplace URL into HipoBuy, check options and fees, then submit an order if suitable.','怎样通过目录下单？','打开商品原始页面，将卖家链接粘贴至 HipoBuy，核对规格及费用后再决定下单。','buy'],
['Does HipoBuy support Weidian?','Its shopping guide supports importing Weidian URLs directly into product search. Check live availability before paying.','HipoBuy 支持微店吗？','官方购物指南支持将微店链接直接粘贴至商品搜索框。付款前核实实时库存。','buy'],
['Does HipoBuy support Taobao and 1688?','The official guide also describes purchasing from Taobao and 1688 using seller links.','支持淘宝和 1688 吗？','官方购物指南亦说明可通过卖家链接采购淘宝和 1688 商品。','buy'],
['Which ID should I use for Jersey-60?','The CNFansSP page is 6667.html; the Weidian item number is 7632511460. Keep the marketplace ID when opening the matching product.','Jersey-60 使用哪个 ID？','主站详情编号为 6667.html，微店商品 ID 是 7632511460。进入代购平台时使用卖家商品 ID。','catalog'],
['What if a product link stops working?','Reopen the source seller page. If unavailable, ask HipoBuy support to confirm rather than ordering a different item by mistake.','商品链接打不开怎么办？','重新打开原始卖家链接，无法访问时咨询 HipoBuy 客服，避免误购其他商品。','buy'],
['Can I order from Yupoo?','The official guide describes a manual ordering option for sources not directly searchable. Supply the seller link and precise item details.','可以从 Yupoo 采购吗？','官方指南为无法直接搜索的平台提供手动代购方式。提交卖家链接、准确商品信息。','buy'],
['Where do I choose size and color?','Choose the exact seller options in HipoBuy and use the buyer note if measurements or style names need clarification.','在哪里选择颜色和尺码？','在 HipoBuy 核对卖家规格，尺寸或款式不清楚时通过备注向采购人员说明。','buy'],
['Are catalog prices final?','No. Confirm the live item option, local shipping, international delivery and any applicable service charges at checkout.','目录价格是最终价格吗？','不是。下单时核实实时规格价格、国内运费、国际运费及适用服务费用。','fees'],
['What is a QC photo?','A quality-check image is a reference for visible details of a received item; it does not guarantee authenticity or future stock quality.','QC 图片是什么？','质检图片用于核对实收商品的可见细节，不能保证真伪或后续批次品质。','buy'],
['When can I inspect my order?','After the warehouse receives and processes the item, check the inspection information in your account before submitting international delivery.','何时检查订单？','仓库收货并处理后，在提交国际运送前查看账户中的质检信息。','buy'],
['Where are items sent first?','The seller sends the item to the HipoBuy warehouse before the international parcel is prepared.','商品首先寄往哪里？','卖家首先将商品寄到 HipoBuy 仓库，再安排国际包裹。','buy'],
['How long can warehouse items be stored?','The current beginner guide describes free storage for up to 90 days. Confirm the current expiry date for your own item.','仓库能存放多久？','当前入门指南说明免费存储最长 90 天，具体以账户内商品到期日为准。','buy'],
['Can I combine multiple items?','Select eligible warehoused items for a single parcel, then check packing options, destination and shipping line.','可以合并多个商品吗？','可选择符合条件的已入库商品组成包裹，再核对包装、目的地及运输线路。','buy'],
['How is international shipping calculated?','The estimate depends on parcel weight, dimensions, destination and selected service. The final amount is confirmed after packing.','国际运费如何计算？','取决于包裹重量、尺寸、目的地与运输服务，最终金额在打包后确认。','fees'],
['What is rehearsal packing?','HipoBuy lists a rehearsal parcel feature in its help center. Review the current options before using the estimate to choose a route.','什么是预打包？','HipoBuy 帮助中心列有预打包功能。使用预估信息选择运输线路前请核对当前规则。','help'],
['Can I use shipping coupons?','Check the coupons displayed in your account, their eligibility and expiry; do not assume every route qualifies.','可以使用运费优惠券吗？','核对账户内优惠券的适用条件和有效期，并非所有线路均可使用。','help'],
['Can I return a warehoused item?','The official return guidance specifies a five-day request window after stock-in; eligibility and fees vary. Check the applicable policy promptly.','入库商品可以退货吗？','官方退货说明规定入库后五天内可申请，具体资格与费用有所不同，请及时核对政策。','returns'],
['Why might a return cost money?','Return costs can include seller shipping and processing charges depending on responsibility and eligibility. Review the calculation before confirming.','退货为什么可能收费？','根据责任认定及退货资格，可能产生卖家运输费用和处理费，请先核实计算方式。','returns'],
['How do I track a parcel?','Use the order view for domestic delivery to warehouse and the parcel view for international shipment updates.','怎样查询物流？','通过订单页面查看国内入仓物流，通过包裹页面查看国际运输进度。','buy'],
['What about customs and taxes?','Check the destination rules and the chosen carrier’s requirements. Duties and declaration costs can vary; use accurate item information.','关税和申报怎么办？','核对目的地法规和承运商要求，税费及申报成本可能变化，使用准确商品信息。','help'],
['Is this the official HipoBuy store?','No. This independent directory links to CNFansSP and HipoBuy. Orders, payments and account support take place on the agent’s official website.','本站是 HipoBuy 官方商城吗？','不是。本站为独立商品导航，链接 CNFansSP 与 HipoBuy。订单、付款和账户支持通过代购平台官网办理。','help']
];
const guides=[
['hipobuy-spreadsheet','HipoBuy Spreadsheet: find and verify reliable product links','HipoBuy 商品表：查找并核实商品链接','The strongest starting point is a seller listing, not a product screenshot. Search CNFansSP by a short item name, then browse a category if the result is too broad. Open the item’s original details and record the marketplace and seller ID before moving to HipoBuy.|Compare the listed image with the seller’s current photos. A similar title can describe several versions, so confirm the exact style, options and measurements. If a listing no longer opens, use the account support channel instead of substituting a different link without checking.|Before paying, record the chosen option and live price. Treat directory prices as references, and keep the original seller URL with your order notes.','搜索商品时以卖家链接为准，而非单一截图。用简短关键词查找 CNFansSP 商品，结果过多时进入对应分类。打开主站详情，记录卖家平台与商品 ID 后再进入 HipoBuy。|对比主站图片与卖家当前展示图，相似名称可能对应多个版本，须核对款式、规格及尺寸。若链接失效，先联系客服确认，不要直接替换成未经核实的商品。|付款前记录所选规格与实时价格，将目录价格视为参考，并在订单备注中保存原始卖家链接。','catalog'],
['how-to-order','How to order with HipoBuy from a product spreadsheet','HipoBuy 下单流程：从商品目录到国际包裹','Begin with your own HipoBuy account and review the registration terms. Open CNFansSP product details, copy the original marketplace URL and paste it into HipoBuy. The agent’s guide explains direct imports from Taobao, Weidian and 1688.|Choose the seller’s exact size, color and quantity. Add a specific buyer note when a measurement or variant is unclear. Read the current charges and order terms, then pay if the option matches your needs.|Track the domestic order until it is received and processed at the warehouse. Inspect your item information before requesting a parcel, choose an eligible shipping route, confirm the address and check the final cost.','先在 HipoBuy 创建账户并阅读注册条款。打开 CNFansSP 商品详情，复制卖家原始链接并粘贴至 HipoBuy。官方指南说明淘宝、微店与 1688 可直接导入。|选择卖家准确的尺码、颜色与数量，规格不明确时填写采购备注。阅读当前费用和订单条款，确认合适再付款。|跟踪国内订单直至仓库收货并处理。提交国际包裹前检查实收商品，选择适用线路，核对地址与最终成本。','buy'],
['weidian-link','HipoBuy Weidian link converter: understand item IDs','HipoBuy 微店链接转换：正确识别商品 ID','A seller’s marketplace item number is different from a CNFansSP page number. For the catalog example, the CNFansSP detail path ends in 6667.html while the Weidian item number is 7632511460. Keep the platform and item ID paired when comparing URLs.|The HipoBuy product route for a Weidian listing uses /product/weidian/ followed by the seller ID. If the direct page fails, copy the full original seller link into the official HipoBuy product search.|Confirm the same seller, item images and option names before ordering. A working URL alone cannot establish authenticity, stock or suitability. Do not reuse an ID from a different marketplace.','卖家平台商品号与主站详情编号并不相同。示例商品 CNFansSP 详情为 6667.html，微店商品号为 7632511460。比较链接时应同时留存平台与商品号。|HipoBuy 的微店详情路径为 /product/weidian/ 加微店商品号。如果直达页面打不开，复制完整卖家链接到官网商品搜索框。|下单前核实卖家、商品图片和规格名称。链接可打开不代表真伪、库存或适用性有保证，不可混用不同平台的商品号。','buy'],
['qc-photos','HipoBuy QC photos: review the warehouse inspection','HipoBuy QC 图片：仓库质检检查清单','Inspection photos can help detect visible differences between what you selected and what arrived. Compare style, color, quantity, visible markings and any available measurements against your saved seller listing.|Do not treat a photo as proof of authenticity, material composition or durability. If a detail is unclear, ask support what additional inspection options are available and whether they carry a charge.|Decide before international shipment. If something is wrong, save relevant photos and the order identifier and review the current returns process promptly.','质检图可帮助发现所选商品与实收商品的可见差异。对照保存的卖家链接，检查款式、颜色、数量、可见标记和尺寸。|图片不能证明真伪、材质或耐用性。如果细节不清楚，向客服询问是否可额外检查及其费用。|在国际运输前作出决定。商品有问题时保存照片和订单编号，及时查看退货流程。','buy'],
['shipping-cost','HipoBuy shipping calculator: estimate your total cost','HipoBuy 运费估算：计算完整购买成本','Split your budget into seller price, domestic delivery, international parcel transport and any applicable optional or declaration charges. The official fees guide identifies these separate components.|An international quote depends on destination, service, weight and dimensions. Do not estimate shipping from the catalog price or assume a small item always means a cheap parcel. Use the official estimation tool with realistic parcel inputs.|Compare routes using the same destination and package assumptions. Check which items are eligible, the carrier’s terms and the final packed quote before submitting payment.','预算应拆分为卖家商品价、国内配送、国际包裹运费及可能适用的增值或申报费用。官方费用指南对此作出区分。|国际报价取决于目的地、运输服务、重量和尺寸。不能仅凭目录价格估算运费，也不能假定小件商品运费一定便宜。使用官方工具输入合理包裹数据。|比较运输线路时保持目的地和包裹条件一致，核实可运输商品、承运条款及最终打包报价后再付款。','fees'],
['warehouse','HipoBuy warehouse and storage: plan a combined parcel','HipoBuy 仓库及存储：规划合并包裹','The seller ships purchases to HipoBuy’s warehouse first. Warehouse processing and seller dispatch are separate events, so use the domestic order status until the product is available in storage.|The current official beginner guide describes a 90-day free storage period. Check your own item’s deadline and avoid waiting for another product if an expiry is approaching.|Once the intended items are available, inspect each one, select eligible products, review packing and route requirements and confirm your destination. Consolidation may change parcel dimensions and costs.','卖家先将商品发至 HipoBuy 仓库。卖家发货与仓库处理是不同阶段，在商品入库前关注国内订单状态。|当前官方入门指南说明免费存储期为 90 天，实际请核对个人商品的到期日期，临近到期时不要无期限等待其他商品。|计划的商品均入库后逐一检查，选择可合并的商品，核实包装、线路要求和目的地。合并后包裹尺寸及费用可能改变。','buy'],
['tracking','HipoBuy order and parcel tracking: read the right status','HipoBuy 订单与物流追踪：辨别运输状态','The domestic order and the international parcel are separate records. When an item is still with the seller or moving to the warehouse, consult the order view rather than waiting for an international tracking number.|Once items have been processed, select the appropriate warehouse records for a parcel. The parcel view is where the official beginner guide directs users to follow packaging, dispatch and carrier updates.|If tracking is unclear, retain the order or parcel reference and contact the appropriate support channel. Delivery estimates are not guarantees, and silence in tracking does not necessarily mean loss.','国内订单与国际包裹是不同记录。商品仍在卖家处或国内运输中时，查看订单页面，无需等待国际运单号。|商品处理后，选取对应仓库记录组成包裹。官方入门指南说明可在包裹页面跟踪打包、发运及承运商更新。|若物流信息不清楚，保留订单或包裹编号并联系对应客服。预计送达时间并非保证，物流暂未更新也不代表一定丢失。','buy'],
['returns-refunds','HipoBuy returns and refunds: what to check before shipping','HipoBuy 退货退款：国际发运前的检查事项','Inspect the warehoused item promptly. According to the current published return guidance, a request generally needs to be made within five days after stock-in; later requests may not qualify.|Keep the original link, selected options and any inspection photos. Explain why the received item differs from the expected item rather than simply describing it as wrong.|Ask which conditions and fees apply before confirming the return. The published policy distinguishes personal preference from issues attributed to the seller. Do not submit international shipping while a return request is unresolved.','商品入库后应及时检查。当前官方公开退货指南规定一般须在入库后五天内提出申请，逾期可能不被接受。|保存原始链接、所选规格和质检照片，清楚说明实收商品与预期的差异。|确认退货前询问适用条件及费用。公开政策区分个人原因与卖家责任，退货申请尚未解决时不要提交国际运输。','returns'],
['coupons','HipoBuy coupons: check eligibility before checkout','HipoBuy 优惠券：结算前确认使用条件','Coupon promotions change. Rather than relying on a banner or a third-party promise, view the available coupons and eligibility conditions in your own HipoBuy account.|Check the expiry date, minimum spend, eligible shipment lines and whether the coupon applies to items or shipping. Compare the full cost of the available choices after discounts, not only the headline discount amount.|If a discount does not apply, consult the official help center and recheck the order or parcel being submitted. This directory does not issue HipoBuy coupons or guarantee a sign-up bonus.','优惠活动会变化。不要仅相信宣传横幅或第三方承诺，应在个人 HipoBuy 账户中查看可用优惠券及适用条件。|核对有效期、最低消费、适用运输线路，以及优惠针对商品还是运费。比较折后完整成本，而不是只看宣传折扣。|如果无法使用优惠券，查看官方帮助中心并重新核对当前订单或包裹。本站不发放 HipoBuy 优惠券，也不保证注册奖励。','help'],
['size-options','HipoBuy size guide: compare seller options before paying','HipoBuy 尺码指南：付款前比较卖家规格','A product directory can help find a style, but the seller’s current variant menu determines what can actually be ordered. Save the item URL and note the exact names of the color and size options.|Measure an item you already own that fits comfortably, then compare those measurements to the seller’s chart using the same units. Letter sizes alone are not consistent between listings. Request clarification if key dimensions are missing.|Before payment, check your selected option and quantity in HipoBuy and provide a precise note if needed. Once received, compare the warehouse inspection information with the expected option before submitting a parcel.','商品目录帮助查找款式，但实际可购买规格以卖家当前选项为准。保存商品链接并记录颜色、尺码的准确名称。|测量一件已经合身的衣物，再用相同单位对照卖家尺码表。不同卖家的字母尺码并不统一；缺少重要尺寸时先咨询确认。|付款前在 HipoBuy 核对规格和数量，必要时填写准确备注。入库后对照预期选项查看质检信息，再提交包裹。','buy']
];

// Localized editorial summaries, aligned with the 24 researched FAQ topics.
// Each line contains a question and a corresponding answer in the target language.
const raw={
es:`¿Qué es una hoja HipoBuy?|Es un directorio independiente de productos de CNFansSP; HipoBuy gestiona la compra.
¿Cómo buscar productos?|Introduce un nombre o categoría para abrir los resultados de CNFansSP.
¿Cómo registrarse?|Abre el registro oficial, revisa las condiciones y completa los campos.
¿Cómo hacer un pedido?|Copia el enlace original en HipoBuy, comprueba las opciones y el precio antes de pagar.
¿Admite Weidian?|Sí, pega el enlace de Weidian y verifica que el artículo siga disponible.
¿Admite Taobao y 1688?|La guía oficial permite importar enlaces de ambas plataformas.
¿Qué ID tiene Jersey-60?|La página CNFansSP es 6667.html; el ID Weidian es 7632511460.
¿Qué hacer si falla un enlace?|Consulta el vendedor original y solicita ayuda si el artículo no aparece.
¿Puedo comprar en Yupoo?|Usa el pedido manual con el enlace del vendedor y los detalles exactos.
¿Cómo elegir talla y color?|Selecciona la variante del vendedor y aclara las medidas en una nota.
¿Los precios son definitivos?|No; confirma el precio actual, el envío nacional, internacional y posibles cargos.
¿Qué es una foto QC?|Una foto de inspección permite revisar detalles visibles, no garantiza autenticidad.
¿Cuándo revisar el pedido?|Después del procesamiento en el almacén y antes del envío internacional.
¿Adónde llega primero el artículo?|El vendedor envía el producto al almacén de HipoBuy.
¿Cuánto dura el almacenamiento?|La guía indica hasta 90 días gratis; confirma el plazo de tu artículo.
¿Puedo combinar artículos?|Selecciona los artículos aptos y comprueba embalaje, destino y ruta.
¿Cómo se calcula el envío?|Depende del peso, dimensiones, destino y transporte; confirma el coste final.
¿Qué es el embalaje de prueba?|Consulta la función oficial de ensayo de paquetes y sus condiciones.
¿Puedo usar cupones?|Comprueba los cupones disponibles, requisitos y fecha de caducidad.
¿Puedo devolver un artículo?|La política indica una solicitud en cinco días desde la entrada al almacén; revisa las condiciones.
¿Por qué cuesta una devolución?|Puede incluir transporte del vendedor y gastos de gestión según el motivo.
¿Cómo seguir el paquete?|Consulta el pedido nacional y después el registro del paquete internacional.
¿Qué pasa con aduanas e impuestos?|Revisa las normas del destino y del transportista; declara datos correctos.
¿Es esta la tienda oficial?|No. El directorio es independiente; las compras y el soporte son de HipoBuy.`,
de:`Was ist eine HipoBuy-Tabelle?|Ein unabhängiges CNFansSP-Produktverzeichnis; HipoBuy übernimmt den Einkauf.
Wie suche ich Produkte?|Gib einen Namen oder eine Kategorie ein, um CNFansSP-Treffer zu öffnen.
Wie registriere ich mich?|Öffne die offizielle Registrierung, prüfe die Bedingungen und fülle die Felder aus.
Wie bestelle ich?|Füge den Händlerlink bei HipoBuy ein und prüfe Variante und Preis vor der Zahlung.
Wird Weidian unterstützt?|Ja, füge den Weidian-Link ein und prüfe die Verfügbarkeit.
Werden Taobao und 1688 unterstützt?|Laut offizieller Anleitung können beide Händlerlinks importiert werden.
Welche ID hat Jersey-60?|CNFansSP nutzt 6667.html; die Weidian-ID lautet 7632511460.
Was tun bei einem defekten Link?|Prüfe die Händlerseite und frage bei Bedarf den Kundendienst.
Kann ich bei Yupoo bestellen?|Nutze die manuelle Bestellung mit Händlerlink und genauen Angaben.
Wie wähle ich Größe und Farbe?|Wähle die Händlervariante und kläre Maße in einer Bestellnotiz.
Sind Katalogpreise endgültig?|Nein, prüfe aktuellen Preis, Inlandsversand, Auslandsversand und mögliche Gebühren.
Was ist ein QC-Foto?|Ein Prüffoto zeigt sichtbare Details, garantiert aber keine Echtheit.
Wann prüfe ich die Bestellung?|Nach der Lagerbearbeitung und vor dem internationalen Versand.
Wohin geht der Artikel zuerst?|Der Händler liefert zunächst ins HipoBuy-Lager.
Wie lange ist die Lagerung möglich?|Die Anleitung nennt bis zu 90 kostenlose Tage; prüfe deine Frist.
Kann ich Artikel zusammenfassen?|Wähle geeignete Lagerartikel und prüfe Verpackung, Ziel und Versandweg.
Wie berechnen sich Versandkosten?|Gewicht, Maße, Ziel und Versanddienst bestimmen den Preis; bestätige den Endbetrag.
Was ist eine Probeverpackung?|Prüfe die offizielle Testpaket-Funktion und ihre Bedingungen.
Kann ich Gutscheine nutzen?|Prüfe verfügbare Gutscheine, Voraussetzungen und Gültigkeit im Konto.
Kann ich Lagerartikel zurückgeben?|Die Richtlinie nennt fünf Tage ab Einlagerung; prüfe Voraussetzungen.
Warum kann eine Rückgabe kosten?|Händlerversand und Bearbeitungsgebühren können je nach Grund anfallen.
Wie verfolge ich das Paket?|Nutze die Bestellung für Inlands- und die Paketansicht für Auslandsversand.
Was gilt für Zoll und Steuern?|Prüfe Ziel- und Transportvorschriften und verwende korrekte Angaben.
Ist dies der offizielle Shop?|Nein, dieses Verzeichnis ist unabhängig; HipoBuy bearbeitet Käufe und Support.`,
fr:`Qu’est-ce qu’un catalogue HipoBuy ?|Un annuaire indépendant de CNFansSP ; HipoBuy assure l’achat.
Comment rechercher un produit ?|Saisissez un nom ou une catégorie pour ouvrir les résultats CNFansSP.
Comment créer un compte ?|Ouvrez l’inscription officielle, consultez les conditions et remplissez les champs.
Comment commander ?|Collez le lien vendeur dans HipoBuy, vérifiez la variante et le prix avant paiement.
Weidian est-il pris en charge ?|Oui, collez son lien et vérifiez la disponibilité réelle.
Taobao et 1688 sont-ils pris en charge ?|Le guide officiel permet d’importer les liens des deux plateformes.
Quel identifiant pour Jersey-60 ?|La page CNFansSP est 6667.html ; l’identifiant Weidian est 7632511460.
Que faire si un lien ne fonctionne plus ?|Vérifiez le vendeur original et contactez l’assistance si nécessaire.
Peut-on acheter sur Yupoo ?|Utilisez la commande manuelle avec le lien vendeur et les détails précis.
Comment choisir taille et couleur ?|Choisissez la variante exacte du vendeur et précisez les mesures dans une note.
Le prix affiché est-il définitif ?|Non, vérifiez le prix actuel, les transports national et international et les frais éventuels.
Qu’est-ce qu’une photo QC ?|Une photo de contrôle montre les détails visibles sans garantir l’authenticité.
Quand vérifier la commande ?|Après traitement à l’entrepôt et avant l’envoi international.
Où arrive d’abord le produit ?|Le vendeur expédie le produit à l’entrepôt HipoBuy.
Combien de temps peut-on le stocker ?|Le guide indique jusqu’à 90 jours gratuits ; vérifiez votre échéance.
Peut-on regrouper des articles ?|Sélectionnez les articles admissibles et vérifiez emballage, destination et transport.
Comment calculer les frais de port ?|Poids, dimensions, destination et service déterminent le coût ; confirmez le montant final.
Qu’est-ce qu’un colis d’essai ?|Consultez la préparation d’essai officielle et ses conditions.
Peut-on utiliser des coupons ?|Vérifiez les coupons disponibles, leurs conditions et leur expiration.
Peut-on retourner un article stocké ?|La politique prévoit cinq jours après l’entrée en stock ; vérifiez les conditions.
Pourquoi un retour peut-il coûter ?|Le transport vendeur et les frais de traitement peuvent dépendre du motif.
Comment suivre un colis ?|Consultez la commande nationale puis le dossier international du colis.
Qu’en est-il des douanes et taxes ?|Vérifiez les règles du pays et du transporteur ; déclarez des données exactes.
Est-ce la boutique officielle ?|Non, cet annuaire est indépendant ; HipoBuy traite achats et assistance.`,
it:`Cos’è un catalogo HipoBuy?|È una directory indipendente di CNFansSP; HipoBuy gestisce gli acquisti.
Come trovare prodotti?|Inserisci un nome o categoria per aprire i risultati CNFansSP.
Come registrarsi?|Apri la registrazione ufficiale, leggi le condizioni e compila i campi.
Come ordinare?|Incolla il link del venditore in HipoBuy, verifica variante e prezzo prima di pagare.
Weidian è supportato?|Sì, incolla il link e verifica la disponibilità attuale.
Taobao e 1688 sono supportati?|La guida ufficiale consente di importare link da entrambi.
Quale ID ha Jersey-60?|La pagina CNFansSP è 6667.html; l’ID Weidian è 7632511460.
Cosa fare se un link non funziona?|Controlla il venditore originale e chiedi assistenza se necessario.
Posso acquistare da Yupoo?|Usa l’ordine manuale con il link e i dettagli esatti.
Come scegliere taglia e colore?|Seleziona la variante del venditore e chiarisci le misure nelle note.
I prezzi sono definitivi?|No, verifica il prezzo, le spedizioni nazionali e internazionali e gli eventuali costi.
Cos’è una foto QC?|Una foto d’ispezione mostra dettagli visibili senza garantire autenticità.
Quando controllare l’ordine?|Dopo l’elaborazione in magazzino e prima della spedizione internazionale.
Dove arriva prima il prodotto?|Il venditore lo invia al magazzino HipoBuy.
Quanto dura lo stoccaggio?|La guida cita fino a 90 giorni gratuiti; controlla la scadenza personale.
Posso unire più prodotti?|Seleziona gli articoli idonei e verifica imballaggio, destinazione e tratta.
Come si calcola la spedizione?|Dipende da peso, dimensioni, destinazione e servizio; conferma l’importo finale.
Cos’è l’imballaggio di prova?|Controlla la funzione ufficiale di prova pacco e le sue condizioni.
Posso usare coupon?|Verifica i coupon nell’account, durata e requisiti.
Posso restituire un prodotto in magazzino?|La politica indica cinque giorni dall’ingresso; verifica l’idoneità.
Perché il reso può costare?|Possono esserci spese di trasporto e gestione a seconda della causa.
Come tracciare il pacco?|Segui l’ordine nazionale e poi il record del pacco internazionale.
Come funzionano dogana e tasse?|Controlla le regole della destinazione e del vettore; dichiara dati corretti.
È il negozio ufficiale?|No, la directory è indipendente; acquisti e assistenza spettano a HipoBuy.`,
pt:`O que é um catálogo HipoBuy?|É um diretório independente de CNFansSP; a HipoBuy trata da compra.
Como procurar produtos?|Introduz o nome ou categoria para abrir os resultados da CNFansSP.
Como registar?|Abre o registo oficial, consulta as condições e preenche os campos.
Como encomendar?|Cola a ligação do vendedor na HipoBuy, confirma a variante e o preço antes de pagar.
Aceita Weidian?|Sim, cola a ligação Weidian e confirma a disponibilidade.
Aceita Taobao e 1688?|O guia oficial permite importar ligações de ambas as plataformas.
Qual é o ID de Jersey-60?|A página CNFansSP é 6667.html; o ID Weidian é 7632511460.
E se uma ligação falhar?|Consulta o vendedor original e pede apoio se necessário.
Posso comprar no Yupoo?|Usa a encomenda manual com a ligação e detalhes precisos.
Como escolher tamanho e cor?|Seleciona a variante do vendedor e esclarece medidas numa nota.
Os preços são finais?|Não, verifica preço atual, envio nacional, internacional e possíveis taxas.
O que é uma foto QC?|Uma foto de inspeção mostra detalhes visíveis, não garante autenticidade.
Quando verificar a encomenda?|Depois do processamento no armazém e antes do envio internacional.
Onde chega primeiro o produto?|O vendedor envia o produto para o armazém HipoBuy.
Quanto tempo pode ficar no armazém?|O guia indica até 90 dias grátis; confirma o prazo do artigo.
Posso juntar artigos?|Seleciona os artigos elegíveis e confirma embalagem, destino e rota.
Como calcular os portes?|Dependem do peso, dimensões, destino e serviço; confirma o valor final.
O que é embalagem de ensaio?|Consulta a função oficial de ensaio da encomenda e as condições.
Posso usar cupões?|Confirma os cupões da conta, requisitos e validade.
Posso devolver um artigo armazenado?|A política indica cinco dias após entrada; consulta as condições.
Porque pode custar uma devolução?|Podem aplicar-se portes do vendedor e taxas de processamento conforme o motivo.
Como seguir a encomenda?|Consulta a encomenda nacional e depois o registo do pacote internacional.
E alfândega e impostos?|Consulta regras do destino e transportadora, declarando informações corretas.
É a loja oficial?|Não. O diretório é independente; compras e apoio pertencem à HipoBuy.`,
pl:`Czym jest katalog HipoBuy?|Niezależny katalog produktów CNFansSP; zakupy obsługuje HipoBuy.
Jak wyszukać produkt?|Wpisz nazwę lub kategorię, aby otworzyć wyniki CNFansSP.
Jak się zarejestrować?|Otwórz oficjalną rejestrację, przeczytaj warunki i uzupełnij pola.
Jak złożyć zamówienie?|Wklej link sprzedawcy w HipoBuy, sprawdź wariant i cenę przed zapłatą.
Czy obsługuje Weidian?|Tak, wklej link Weidian i sprawdź aktualną dostępność.
Czy obsługuje Taobao i 1688?|Oficjalny poradnik pozwala importować linki obu platform.
Jaki identyfikator ma Jersey-60?|Strona CNFansSP to 6667.html, a ID Weidian to 7632511460.
Co zrobić z niedziałającym linkiem?|Sprawdź stronę sprzedawcy i w razie potrzeby skontaktuj się z obsługą.
Czy można kupować z Yupoo?|Użyj zamówienia ręcznego z linkiem i dokładnymi danymi produktu.
Jak wybrać rozmiar i kolor?|Wybierz wariant sprzedawcy i opisz niejasne wymiary w uwagach.
Czy ceny są ostateczne?|Nie, potwierdź cenę, wysyłkę krajową, międzynarodową i inne opłaty.
Czym jest zdjęcie QC?|Zdjęcie kontroli pokazuje widoczne szczegóły, ale nie gwarantuje autentyczności.
Kiedy sprawdzić zamówienie?|Po przyjęciu w magazynie, przed wysyłką międzynarodową.
Dokąd najpierw trafia produkt?|Sprzedawca wysyła produkt do magazynu HipoBuy.
Jak długo można przechowywać produkt?|Poradnik podaje do 90 dni bezpłatnie; sprawdź własny termin.
Czy można połączyć produkty?|Wybierz kwalifikujące się produkty i sprawdź opakowanie, cel oraz trasę.
Jak obliczyć wysyłkę?|Zależy od wagi, wymiarów, miejsca i usługi; potwierdź końcową kwotę.
Co to próbne pakowanie?|Sprawdź oficjalną funkcję próbnego pakowania i jej zasady.
Czy można użyć kuponu?|Sprawdź kupony na koncie, warunki i datę ważności.
Czy można zwrócić produkt z magazynu?|Zasady określają pięć dni od przyjęcia; sprawdź warunki.
Dlaczego zwrot może kosztować?|Zależnie od przyczyny mogą obowiązywać opłaty za transport i obsługę.
Jak śledzić paczkę?|Użyj widoku zamówienia krajowego, a następnie przesyłki międzynarodowej.
Co z cłem i podatkami?|Sprawdź przepisy kraju docelowego i przewoźnika; podaj prawdziwe dane.
Czy to oficjalny sklep?|Nie, katalog jest niezależny; zakupy i pomoc obsługuje HipoBuy.`,
nl:`Wat is een HipoBuy-catalogus?|Een onafhankelijke CNFansSP-productgids; HipoBuy verzorgt de aankoop.
Hoe zoek ik producten?|Voer een naam of categorie in om CNFansSP-resultaten te openen.
Hoe registreer ik mij?|Open de officiële registratie, lees de voorwaarden en vul de velden in.
Hoe bestel ik?|Plak de verkoperslink in HipoBuy en controleer variant en prijs vóór betaling.
Wordt Weidian ondersteund?|Ja, plak de Weidian-link en controleer de beschikbaarheid.
Worden Taobao en 1688 ondersteund?|De officiële gids ondersteunt het importeren van beide links.
Welke ID heeft Jersey-60?|CNFansSP gebruikt 6667.html; de Weidian-ID is 7632511460.
Wat als een link niet werkt?|Controleer de oorspronkelijke verkoper en vraag zo nodig hulp.
Kan ik bij Yupoo kopen?|Gebruik handmatig bestellen met de verkoperslink en exacte gegevens.
Hoe kies ik maat en kleur?|Selecteer de verkopersvariant en verduidelijk maten in een notitie.
Zijn prijzen definitief?|Nee, controleer prijs, binnenlandse en internationale verzending en mogelijke kosten.
Wat is een QC-foto?|Een inspectiefoto toont zichtbare details, maar garandeert geen echtheid.
Wanneer controleer ik de bestelling?|Na magazijnverwerking en vóór internationale verzending.
Waar komt het artikel eerst aan?|De verkoper verzendt naar het HipoBuy-magazijn.
Hoelang kan ik opslaan?|De gids noemt maximaal 90 gratis dagen; controleer je termijn.
Kan ik artikelen combineren?|Kies geschikte artikelen en controleer verpakking, bestemming en route.
Hoe wordt verzending berekend?|Gewicht, afmetingen, bestemming en dienst tellen mee; bevestig het eindbedrag.
Wat is proefverpakking?|Bekijk de officiële proefpakketfunctie en voorwaarden.
Kan ik kortingsbonnen gebruiken?|Controleer beschikbare bonnen, voorwaarden en vervaldatum.
Kan ik een magazijnartikel retourneren?|Het beleid noemt vijf dagen na inslag; controleer de voorwaarden.
Waarom kan retourneren geld kosten?|Afhankelijk van de reden kunnen transport- en verwerkingskosten gelden.
Hoe volg ik mijn pakket?|Gebruik de binnenlandse bestelling en vervolgens het internationale pakketoverzicht.
Hoe zit het met douane en belastingen?|Controleer regels van bestemming en vervoerder; gebruik juiste gegevens.
Is dit de officiële winkel?|Nee, dit is een onafhankelijke gids; HipoBuy regelt aankopen en hulp.`,
sv:`Vad är en HipoBuy-katalog?|En oberoende CNFansSP-produktkatalog; HipoBuy hanterar köpet.
Hur hittar jag produkter?|Skriv ett namn eller en kategori för att öppna CNFansSP-resultat.
Hur registrerar jag mig?|Öppna den officiella registreringen, läs villkoren och fyll i fälten.
Hur beställer jag?|Klistra in säljarens länk i HipoBuy och kontrollera variant och pris före betalning.
Stöds Weidian?|Ja, klistra in länken och kontrollera tillgängligheten.
Stöds Taobao och 1688?|Den officiella guiden stödjer import från båda plattformarna.
Vilket ID har Jersey-60?|CNFansSP-sidan är 6667.html; Weidian-ID är 7632511460.
Vad gör jag om länken inte fungerar?|Kontrollera originalbutiken och kontakta support vid behov.
Kan jag köpa via Yupoo?|Använd manuell beställning med säljarens länk och exakta uppgifter.
Hur väljer jag storlek och färg?|Välj säljarens variant och förtydliga mått i en kommentar.
Är katalogpriserna slutgiltiga?|Nej, kontrollera pris, inrikesfrakt, utrikesfrakt och eventuella avgifter.
Vad är ett QC-foto?|Ett kontrollfoto visar synliga detaljer men garanterar inte äkthet.
När kan jag kontrollera beställningen?|Efter lagerhantering och före internationell frakt.
Vart skickas varan först?|Säljaren skickar den till HipoBuys lager.
Hur länge kan varor lagras?|Guiden anger upp till 90 dagar gratis; kontrollera din tidsfrist.
Kan jag kombinera varor?|Välj lämpliga varor och kontrollera emballage, destination och fraktväg.
Hur beräknas frakten?|Vikt, mått, destination och tjänst påverkar priset; bekräfta slutkostnaden.
Vad är provpackning?|Kontrollera den officiella provpaketfunktionen och villkoren.
Kan jag använda kuponger?|Kontrollera kontots kuponger, krav och giltighetstid.
Kan jag returnera en lagrad vara?|Policyn anger fem dagar från inlagring; kontrollera villkoren.
Varför kan retur kosta?|Frakt och hanteringsavgifter kan tillkomma beroende på orsak.
Hur spårar jag paketet?|Använd ordervyn för inrikesfrakt och paketvyn för internationell frakt.
Vad gäller för tull och skatt?|Kontrollera destinations- och transportregler och ange korrekta uppgifter.
Är detta den officiella butiken?|Nej, katalogen är oberoende; köp och support sker hos HipoBuy.`,
da:`Hvad er et HipoBuy-katalog?|Et uafhængigt CNFansSP-produktkatalog; HipoBuy håndterer købet.
Hvordan søger jeg produkter?|Indtast navn eller kategori for at åbne CNFansSP-resultater.
Hvordan registrerer jeg mig?|Åbn den officielle registrering, læs vilkårene og udfyld felterne.
Hvordan bestiller jeg?|Indsæt sælgerlinket i HipoBuy og kontrollér variant og pris før betaling.
Understøttes Weidian?|Ja, indsæt linket, og kontrollér den aktuelle tilgængelighed.
Understøttes Taobao og 1688?|Den officielle vejledning understøtter begge platformes links.
Hvilket ID har Jersey-60?|CNFansSP-siden er 6667.html; Weidian-ID er 7632511460.
Hvad hvis linket ikke fungerer?|Kontrollér sælgerens side og bed kundeservice om hjælp ved behov.
Kan jeg købe fra Yupoo?|Brug manuel bestilling med sælgerlink og præcise oplysninger.
Hvordan vælger jeg størrelse og farve?|Vælg sælgerens variant, og afklar mål i en note.
Er katalogpriserne endelige?|Nej, kontrollér pris, indenrigsfragt, international fragt og eventuelle gebyrer.
Hvad er et QC-foto?|Et kontrolfoto viser synlige detaljer, men garanterer ikke ægthed.
Hvornår kan jeg kontrollere ordren?|Efter lagerbehandling og før international fragt.
Hvor sendes varen først?|Sælgeren sender varen til HipoBuys lager.
Hvor længe kan varer opbevares?|Vejledningen angiver op til 90 gratis dage; kontrollér din frist.
Kan varer samles?|Vælg egnede varer og kontrollér emballage, destination og fragtrute.
Hvordan beregnes fragt?|Vægt, mål, destination og tjeneste afgør prisen; bekræft slutprisen.
Hvad er prøvepakning?|Se den officielle prøvepakkefunktion og dens betingelser.
Kan jeg bruge kuponer?|Kontrollér kuponer på kontoen, krav og udløbsdato.
Kan en lagervare returneres?|Reglerne angiver fem dage fra lagerindgang; kontrollér vilkårene.
Hvorfor kan returnering koste?|Fragt og behandlingsgebyrer kan afhænge af årsagen.
Hvordan sporer jeg pakken?|Brug ordrevisningen til indenrigsfragt og pakkevisning til international fragt.
Hvad med told og skat?|Kontrollér reglerne for destination og transportør, og angiv korrekte oplysninger.
Er dette den officielle butik?|Nej, kataloget er uafhængigt; køb og support håndteres af HipoBuy.`,
fi:`Mikä on HipoBuy-luettelo?|Riippumaton CNFansSP-tuoteluettelo; HipoBuy hoitaa ostamisen.
Miten etsin tuotteita?|Kirjoita nimi tai kategoria avataksesi CNFansSP-tulokset.
Miten rekisteröidyn?|Avaa virallinen rekisteröinti, lue ehdot ja täytä kentät.
Miten tilaan?|Liitä myyjän linkki HipoBuyhin ja tarkista vaihtoehto ja hinta ennen maksua.
Tukeeko HipoBuy Weidiania?|Kyllä, liitä linkki ja tarkista saatavuus.
Tuetaanko Taobaoa ja 1688:aa?|Virallinen opas tukee molempien linkkien tuontia.
Mikä on Jersey-60:n tunnus?|CNFansSP-sivu on 6667.html; Weidian-tunnus on 7632511460.
Entä jos linkki ei toimi?|Tarkista alkuperäinen myyjä ja pyydä tarvittaessa apua.
Voinko ostaa Yupoosta?|Käytä manuaalista tilausta, myyjän linkkiä ja tarkkoja tuotetietoja.
Miten valitsen koon ja värin?|Valitse myyjän vaihtoehto ja selvennä mitat tilausviestissä.
Ovatko hinnat lopullisia?|Ei, tarkista hinta, kotimaan ja ulkomaan toimitus sekä mahdolliset maksut.
Mikä on QC-kuva?|Tarkastuskuva näyttää näkyviä yksityiskohtia, ei takaa aitoutta.
Milloin tarkistan tilauksen?|Varastokäsittelyn jälkeen ennen kansainvälistä lähetystä.
Minne tavara menee ensin?|Myyjä lähettää tavaran HipoBuyn varastoon.
Kuinka pitkään varastoidaan?|Opas kertoo enintään 90 maksuttomasta päivästä; tarkista oma määräaika.
Voinko yhdistää tuotteita?|Valitse kelvolliset tuotteet ja tarkista pakkaus, kohde ja kuljetusreitti.
Miten toimitusmaksu lasketaan?|Paino, mitat, kohde ja palvelu vaikuttavat; vahvista lopullinen summa.
Mikä on koepakkaus?|Tarkista virallinen koepakkauspalvelu ja sen ehdot.
Voinko käyttää kuponkeja?|Tarkista tilin kupongit, ehdot ja voimassaoloaika.
Voinko palauttaa varastotuotteen?|Ohjeessa on viisi päivää varastoon saapumisesta; tarkista ehdot.
Miksi palautus voi maksaa?|Kuljetus- ja käsittelykuluja voi tulla syyn mukaan.
Miten seuraan pakettia?|Seuraa kotimaan tilausta ja sen jälkeen kansainvälistä pakettia.
Entä tulli ja verot?|Tarkista kohdemaan ja kuljettajan säännöt; ilmoita oikeat tiedot.
Onko tämä virallinen kauppa?|Ei, luettelo on riippumaton; HipoBuy hoitaa ostot ja tuen.`,
ro:`Ce este un catalog HipoBuy?|Un director independent CNFansSP; HipoBuy gestionează cumpărarea.
Cum caut produse?|Introdu numele sau categoria pentru a deschide rezultatele CNFansSP.
Cum mă înregistrez?|Deschide pagina oficială, citește condițiile și completează câmpurile.
Cum comand?|Lipește linkul vânzătorului în HipoBuy și verifică varianta și prețul înainte de plată.
Este acceptat Weidian?|Da, lipește linkul și verifică disponibilitatea.
Sunt acceptate Taobao și 1688?|Ghidul oficial permite importarea ambelor tipuri de link.
Ce ID are Jersey-60?|Pagina CNFansSP este 6667.html; ID-ul Weidian este 7632511460.
Ce fac dacă linkul nu funcționează?|Verifică vânzătorul original și cere ajutor dacă este necesar.
Pot cumpăra prin Yupoo?|Folosește comanda manuală cu linkul vânzătorului și detaliile exacte.
Cum aleg mărimea și culoarea?|Selectează varianta vânzătorului și clarifică dimensiunile într-o notă.
Prețurile sunt finale?|Nu, verifică prețul, transportul intern, internațional și posibilele taxe.
Ce este o fotografie QC?|O fotografie de inspecție arată detalii vizibile, fără a garanta autenticitatea.
Când verific comanda?|După prelucrarea în depozit și înainte de expedierea internațională.
Unde ajunge întâi produsul?|Vânzătorul expediază produsul la depozitul HipoBuy.
Cât timp pot depozita produsul?|Ghidul menționează până la 90 de zile gratuite; verifică termenul tău.
Pot combina mai multe produse?|Alege produsele eligibile și verifică ambalajul, destinația și ruta.
Cum se calculează transportul?|Depinde de greutate, dimensiuni, destinație și serviciu; confirmă suma finală.
Ce este ambalarea de probă?|Consultă funcția oficială de testare a coletului și condițiile.
Pot folosi cupoane?|Verifică în cont cupoanele disponibile, condițiile și expirarea.
Pot returna un produs din depozit?|Politica indică cinci zile de la intrarea în depozit; verifică condițiile.
De ce returul poate costa?|Pot exista taxe de transport și procesare în funcție de motiv.
Cum urmăresc coletul?|Verifică întâi comanda internă și apoi coletul internațional.
Ce se întâmplă cu vama și taxele?|Verifică regulile destinației și transportatorului; declară date corecte.
Este acesta magazinul oficial?|Nu, directorul este independent; cumpărăturile și suportul sunt gestionate de HipoBuy.`,
cs:`Co je katalog HipoBuy?|Nezávislý katalog CNFansSP; nákup zajišťuje HipoBuy.
Jak najdu produkty?|Zadej název nebo kategorii a otevři výsledky CNFansSP.
Jak se zaregistrovat?|Otevři oficiální registraci, přečti podmínky a vyplň údaje.
Jak objednat?|Vlož odkaz prodejce do HipoBuy a před platbou ověř variantu a cenu.
Podporuje Weidian?|Ano, vlož odkaz a ověř dostupnost.
Podporuje Taobao a 1688?|Oficiální návod podporuje odkazy z obou platforem.
Jaké ID má Jersey-60?|Stránka CNFansSP je 6667.html; ID Weidian je 7632511460.
Co dělat s nefunkčním odkazem?|Ověř stránku prodejce a v případě potřeby kontaktuj podporu.
Lze nakupovat z Yupoo?|Použij ruční objednávku, odkaz prodejce a přesné údaje.
Jak vybrat velikost a barvu?|Vyber variantu prodejce a upřesni rozměry v poznámce.
Jsou ceny konečné?|Ne, ověř cenu, vnitrostátní a mezinárodní dopravu i případné poplatky.
Co je fotografie QC?|Kontrolní snímek ukazuje viditelné detaily, ale nezaručuje pravost.
Kdy zkontrolovat objednávku?|Po zpracování ve skladu před mezinárodní přepravou.
Kam zboží putuje nejdříve?|Prodejce odešle zboží do skladu HipoBuy.
Jak dlouho lze zboží skladovat?|Návod uvádí až 90 dní zdarma; ověř vlastní lhůtu.
Lze spojit více položek?|Vyber vhodné položky a ověř balení, cíl i trasu.
Jak se počítá doprava?|Záleží na váze, rozměrech, cíli a službě; potvrď konečnou cenu.
Co je zkušební balení?|Ověř oficiální funkci zkušebního balíku a podmínky.
Lze použít kupóny?|Zkontroluj kupóny v účtu, podmínky a platnost.
Lze vrátit skladované zboží?|Pravidla uvádějí pět dní od naskladnění; ověř podmínky.
Proč může vrácení stát peníze?|Podle důvodu mohou vzniknout náklady na dopravu a zpracování.
Jak sledovat zásilku?|Sleduj vnitrostátní objednávku a následně mezinárodní balík.
Co clo a daně?|Ověř pravidla cílové země a dopravce; uveď správné údaje.
Je toto oficiální obchod?|Ne, katalog je nezávislý; nákupy a podporu zajišťuje HipoBuy.`,
sk:`Čo je katalóg HipoBuy?|Nezávislý katalóg CNFansSP; nákup zabezpečuje HipoBuy.
Ako vyhľadám produkty?|Zadaj názov alebo kategóriu a otvor výsledky CNFansSP.
Ako sa zaregistrovať?|Otvor oficiálnu registráciu, prečítaj podmienky a vyplň polia.
Ako objednať?|Vlož odkaz predajcu do HipoBuy a pred platbou over variant a cenu.
Podporuje Weidian?|Áno, vlož odkaz a over dostupnosť.
Podporuje Taobao a 1688?|Oficiálny návod podporuje odkazy z oboch platforiem.
Aké ID má Jersey-60?|Stránka CNFansSP je 6667.html; ID Weidian je 7632511460.
Čo ak odkaz nefunguje?|Over stránku predajcu a v prípade potreby kontaktuj podporu.
Môžem nakupovať z Yupoo?|Použi ručnú objednávku s odkazom predajcu a presnými údajmi.
Ako zvoliť veľkosť a farbu?|Vyber variant predajcu a upresni rozmery v poznámke.
Sú ceny konečné?|Nie, over cenu, vnútroštátnu a medzinárodnú dopravu a poplatky.
Čo je fotografia QC?|Kontrolná fotografia ukazuje viditeľné detaily, ale nezaručuje pravosť.
Kedy skontrolovať objednávku?|Po spracovaní v sklade a pred medzinárodnou prepravou.
Kam ide tovar najskôr?|Predajca ho pošle do skladu HipoBuy.
Ako dlho možno skladovať tovar?|Návod uvádza až 90 dní zdarma; over vlastný termín.
Môžem spojiť viac položiek?|Vyber vhodné položky a over balenie, cieľ a trasu.
Ako sa počíta doprava?|Podľa váhy, rozmerov, cieľa a služby; potvrď konečnú sumu.
Čo je skúšobné balenie?|Over oficiálnu funkciu skúšobného balíka a podmienky.
Môžem použiť kupóny?|Skontroluj kupóny v účte, podmienky a platnosť.
Môžem vrátiť skladový tovar?|Pravidlá uvádzajú päť dní od naskladnenia; over podmienky.
Prečo môže byť vrátenie spoplatnené?|Podľa dôvodu sa môžu účtovať náklady na dopravu a spracovanie.
Ako sledovať zásielku?|Sleduj domácu objednávku a potom medzinárodný balík.
Čo clo a dane?|Over pravidlá cieľa a dopravcu; uveď správne údaje.
Je toto oficiálny obchod?|Nie, katalóg je nezávislý; nákup a podporu zabezpečuje HipoBuy.`,
hu:`Mi a HipoBuy katalógus?|Független CNFansSP termékkatalógus; a vásárlást a HipoBuy intézi.
Hogyan kereshetek termékeket?|Írj be nevet vagy kategóriát a CNFansSP találataihoz.
Hogyan regisztrálhatok?|Nyisd meg a hivatalos regisztrációt, olvasd el a feltételeket és töltsd ki a mezőket.
Hogyan rendelhetek?|Illeszd be az eladó linkjét a HipoBuy-ba, fizetés előtt ellenőrizd a változatot és árat.
Támogatott a Weidian?|Igen, illeszd be a linket és ellenőrizd az elérhetőséget.
Támogatott a Taobao és 1688?|A hivatalos útmutató mindkét platform linkjeit támogatja.
Mi a Jersey-60 azonosítója?|A CNFansSP oldal 6667.html, a Weidian azonosító 7632511460.
Mit tegyek hibás link esetén?|Ellenőrizd az eladó oldalát, szükség esetén kérj segítséget.
Vásárolhatok a Yupoo-ról?|Használd a kézi rendelést a linkkel és pontos termékadatokkal.
Hogyan válasszak méretet és színt?|Válaszd az eladó változatát, és megjegyzésben pontosítsd a méreteket.
Véglegesek a katalógusárak?|Nem, ellenőrizd az árat, belföldi és nemzetközi szállítást és esetleges díjakat.
Mi a QC-fotó?|Ellenőrző kép a látható részletekről, amely nem garantálja az eredetiséget.
Mikor ellenőrizzem a rendelést?|Raktári feldolgozás után, nemzetközi szállítás előtt.
Hová érkezik először a termék?|Az eladó a HipoBuy raktárába küldi.
Meddig tárolható a termék?|Az útmutató legfeljebb 90 ingyenes napról ír; ellenőrizd a határidőt.
Összevonhatok több terméket?|Válaszd az alkalmas termékeket és ellenőrizd a csomagolást, célt és útvonalat.
Hogyan számítják a szállítást?|Súly, méret, cél és szolgáltatás alapján; erősítsd meg a végösszeget.
Mi a próbacsomagolás?|Nézd meg a hivatalos próbacsomag funkcióját és feltételeit.
Használhatok kuponokat?|Ellenőrizd a fiók kuponjait, feltételeit és lejáratát.
Visszaküldhetek raktári terméket?|A szabályzat öt napot ír a betárolástól; ellenőrizd a feltételeket.
Miért lehet fizetős a visszaküldés?|Az októl függően szállítási és kezelési díjak merülhetnek fel.
Hogyan követhetem a csomagot?|Kövesd a belföldi rendelést, majd a nemzetközi csomagot.
Mi a helyzet a vámmal és adóval?|Ellenőrizd a célország és szállító szabályait, pontos adatokat adj meg.
Ez a hivatalos üzlet?|Nem, a katalógus független; a vásárlás és ügyfélszolgálat a HipoBuynál van.`,
el:`Τι είναι ο κατάλογος HipoBuy;|Ανεξάρτητος κατάλογος προϊόντων CNFansSP· το HipoBuy αναλαμβάνει την αγορά.
Πώς αναζητώ προϊόντα;|Πληκτρολόγησε όνομα ή κατηγορία για τα αποτελέσματα CNFansSP.
Πώς εγγράφομαι;|Άνοιξε την επίσημη εγγραφή, διάβασε τους όρους και συμπλήρωσε τα πεδία.
Πώς παραγγέλνω;|Επικόλλησε τον σύνδεσμο πωλητή στο HipoBuy και έλεγξε επιλογή και τιμή πριν πληρώσεις.
Υποστηρίζεται το Weidian;|Ναι, επικόλλησε τον σύνδεσμο και έλεγξε τη διαθεσιμότητα.
Υποστηρίζονται Taobao και 1688;|Ο επίσημος οδηγός υποστηρίζει συνδέσμους και από τις δύο πλατφόρμες.
Ποιο είναι το ID του Jersey-60;|Η σελίδα CNFansSP είναι 6667.html· το ID Weidian είναι 7632511460.
Τι κάνω αν ο σύνδεσμος δεν λειτουργεί;|Έλεγξε τη σελίδα πωλητή και ζήτησε βοήθεια αν χρειάζεται.
Μπορώ να αγοράσω από Yupoo;|Χρησιμοποίησε χειροκίνητη παραγγελία με σύνδεσμο και ακριβή στοιχεία.
Πώς διαλέγω μέγεθος και χρώμα;|Διάλεξε την επιλογή του πωλητή και διευκρίνισε τις διαστάσεις σε σημείωση.
Είναι τελικές οι τιμές;|Όχι, έλεγξε τιμή, εγχώρια και διεθνή αποστολή και τυχόν χρεώσεις.
Τι είναι φωτογραφία QC;|Φωτογραφία ελέγχου ορατών λεπτομερειών, όχι εγγύηση γνησιότητας.
Πότε ελέγχω την παραγγελία;|Μετά την επεξεργασία στην αποθήκη και πριν τη διεθνή αποστολή.
Πού πηγαίνει πρώτα το προϊόν;|Ο πωλητής το στέλνει στην αποθήκη HipoBuy.
Πόσο διαρκεί η αποθήκευση;|Ο οδηγός αναφέρει έως 90 δωρεάν ημέρες· έλεγξε την προθεσμία σου.
Μπορώ να συνδυάσω προϊόντα;|Επίλεξε κατάλληλα προϊόντα και έλεγξε συσκευασία, προορισμό και διαδρομή.
Πώς υπολογίζονται τα μεταφορικά;|Από βάρος, διαστάσεις, προορισμό και υπηρεσία· επιβεβαίωσε το τελικό ποσό.
Τι είναι δοκιμαστική συσκευασία;|Δες την επίσημη λειτουργία δοκιμαστικού δέματος και τους όρους.
Μπορώ να χρησιμοποιήσω κουπόνια;|Έλεγξε τα κουπόνια λογαριασμού, προϋποθέσεις και λήξη.
Μπορώ να επιστρέψω αποθηκευμένο προϊόν;|Η πολιτική αναφέρει πέντε ημέρες από την παραλαβή στην αποθήκη· έλεγξε τους όρους.
Γιατί μπορεί να χρεώνεται επιστροφή;|Ανάλογα με τον λόγο μπορεί να υπάρχουν μεταφορικά και έξοδα διαχείρισης.
Πώς παρακολουθώ το δέμα;|Δες την εγχώρια παραγγελία και μετά το διεθνές δέμα.
Τι ισχύει για τελωνείο και φόρους;|Έλεγξε τους κανόνες προορισμού και μεταφορέα· δήλωσε ακριβή στοιχεία.
Είναι αυτό το επίσημο κατάστημα;|Όχι, ο κατάλογος είναι ανεξάρτητος· αγορές και υποστήριξη γίνονται μέσω HipoBuy.`,
bg:`Какво е каталогът HipoBuy?|Независим каталог на CNFansSP; HipoBuy организира покупката.
Как да търся продукти?|Въведи име или категория, за да отвориш резултатите на CNFansSP.
Как да се регистрирам?|Отвори официалната регистрация, прочети условията и попълни полетата.
Как да поръчам?|Постави линка на продавача в HipoBuy и провери варианта и цената преди плащане.
Поддържа ли Weidian?|Да, постави линка и провери наличността.
Поддържа ли Taobao и 1688?|Официалното ръководство поддържа линкове от двете платформи.
Какъв е идентификаторът на Jersey-60?|Страницата CNFansSP е 6667.html; ID на Weidian е 7632511460.
Какво да правя при неработещ линк?|Провери страницата на продавача и потърси помощ при нужда.
Мога ли да купувам от Yupoo?|Използвай ръчна поръчка с линк на продавача и точни данни.
Как да избера размер и цвят?|Избери варианта на продавача и уточни размерите в бележка.
Окончателни ли са цените?|Не, провери цената, местната и международната доставка и възможните такси.
Какво е QC снимка?|Снимка за видими детайли, без гаранция за автентичност.
Кога да проверя поръчката?|След обработка в склада и преди международната доставка.
Къде пристига първо стоката?|Продавачът я изпраща до склада на HipoBuy.
Колко време се съхранява?|Ръководството посочва до 90 безплатни дни; провери срока си.
Мога ли да съчетая продукти?|Избери подходящите продукти и провери опаковката, дестинацията и маршрута.
Как се изчислява доставката?|Според тегло, размери, дестинация и услуга; потвърди крайната сума.
Какво е пробно пакетиране?|Виж официалната функция за пробен пакет и условията.
Мога ли да използвам купони?|Провери купоните в акаунта, условията и срока.
Мога ли да върна стока от склада?|Политиката посочва пет дни от приемането; провери условията.
Защо връщането може да струва пари?|В зависимост от причината може да има транспортни и обработващи такси.
Как да проследя колет?|Следи местната поръчка и после международния колет.
Какво става с мита и данъци?|Провери правилата на дестинацията и превозвача; посочи точни данни.
Това официалният магазин ли е?|Не, каталогът е независим; покупки и поддръжка чрез HipoBuy.`,
hr:`Što je HipoBuy katalog?|Neovisni katalog CNFansSP; kupnju obavlja HipoBuy.
Kako pretražiti proizvode?|Unesi naziv ili kategoriju za rezultate CNFansSP.
Kako se registrirati?|Otvori službenu registraciju, pročitaj uvjete i ispuni polja.
Kako naručiti?|Zalijepi poveznicu prodavatelja u HipoBuy i provjeri varijantu i cijenu prije plaćanja.
Podržava li Weidian?|Da, zalijepi poveznicu i provjeri dostupnost.
Podržava li Taobao i 1688?|Službeni vodič podržava poveznice obje platforme.
Koji je ID za Jersey-60?|Stranica CNFansSP je 6667.html; Weidian ID je 7632511460.
Što ako poveznica ne radi?|Provjeri izvornog prodavatelja i zatraži pomoć po potrebi.
Mogu li kupovati preko Yupoo?|Koristi ručnu narudžbu s poveznicom i točnim podacima.
Kako odabrati veličinu i boju?|Odaberi varijantu prodavatelja i pojasni mjere u napomeni.
Jesu li cijene konačne?|Ne, provjeri cijenu, domaću i međunarodnu dostavu te moguće naknade.
Što je QC fotografija?|Fotografija provjere vidljivih detalja koja ne jamči autentičnost.
Kada provjeriti narudžbu?|Nakon obrade u skladištu prije međunarodne dostave.
Gdje proizvod prvo stiže?|Prodavatelj šalje proizvod u skladište HipoBuy.
Koliko dugo traje skladištenje?|Vodič navodi do 90 besplatnih dana; provjeri svoj rok.
Mogu li kombinirati proizvode?|Odaberi prihvatljive proizvode i provjeri pakiranje, odredište i rutu.
Kako se računa dostava?|Prema težini, dimenzijama, odredištu i usluzi; potvrdi konačan iznos.
Što je probno pakiranje?|Provjeri službenu funkciju probnog paketa i uvjete.
Mogu li koristiti kupone?|Provjeri kupone na računu, uvjete i rok valjanosti.
Mogu li vratiti proizvod iz skladišta?|Pravila navode pet dana nakon zaprimanja; provjeri uvjete.
Zašto povrat može koštati?|Ovisno o razlogu mogu se naplatiti prijevoz i obrada.
Kako pratiti paket?|Prati domaću narudžbu i zatim međunarodni paket.
Što je s carinom i porezima?|Provjeri pravila odredišta i prijevoznika te navedi točne podatke.
Je li ovo službena trgovina?|Ne, katalog je neovisan; kupnja i podrška su na HipoBuyu.`,
sl:`Kaj je katalog HipoBuy?|Neodvisen katalog CNFansSP; nakup ureja HipoBuy.
Kako poiščem izdelke?|Vnesi ime ali kategorijo za rezultate CNFansSP.
Kako se registriram?|Odpri uradno registracijo, preberi pogoje in izpolni polja.
Kako naročim?|Prilepi povezavo prodajalca v HipoBuy ter pred plačilom preveri različico in ceno.
Ali podpira Weidian?|Da, prilepi povezavo in preveri razpoložljivost.
Ali podpira Taobao in 1688?|Uradni vodnik podpira povezave obeh platform.
Kateri ID ima Jersey-60?|Stran CNFansSP je 6667.html; ID Weidian je 7632511460.
Kaj če povezava ne deluje?|Preveri izvirnega prodajalca in po potrebi poišči pomoč.
Lahko kupujem prek Yupoo?|Uporabi ročno naročilo s povezavo in natančnimi podatki.
Kako izberem velikost in barvo?|Izberi možnost prodajalca in v opombi pojasni mere.
So cene dokončne?|Ne, preveri ceno, domačo in mednarodno dostavo ter morebitne stroške.
Kaj je fotografija QC?|Kontrolna fotografija pokaže vidne podrobnosti, ne jamči pristnosti.
Kdaj pregledam naročilo?|Po obdelavi v skladišču in pred mednarodno dostavo.
Kam najprej prispe izdelek?|Prodajalec ga pošlje v skladišče HipoBuy.
Kako dolgo je mogoče skladiščiti?|Vodnik navaja do 90 brezplačnih dni; preveri lastni rok.
Lahko združim izdelke?|Izberi primerne izdelke in preveri embalažo, cilj ter pot.
Kako se izračuna poštnina?|Odvisna je od teže, mer, cilja in storitve; potrdi končni znesek.
Kaj je poskusno pakiranje?|Preveri uradno funkcijo poskusnega paketa in pogoje.
Lahko uporabim kupone?|Preveri kupone v računu, pogoje in veljavnost.
Lahko vrnem skladiščen izdelek?|Pravilnik navaja pet dni od prevzema; preveri pogoje.
Zakaj lahko vračilo stane?|Glede na razlog so mogoči stroški prevoza in obdelave.
Kako sledim paketu?|Spremljaj domače naročilo in nato mednarodni paket.
Kaj pa carina in davki?|Preveri pravila cilja in prevoznika; navedi točne podatke.
Je to uradna trgovina?|Ne, katalog je neodvisen; nakup in podporo ureja HipoBuy.`,
lt:`Kas yra HipoBuy katalogas?|Nepriklausomas CNFansSP katalogas; pirkimą organizuoja HipoBuy.
Kaip ieškoti prekių?|Įvesk pavadinimą ar kategoriją ir atverk CNFansSP rezultatus.
Kaip registruotis?|Atverk oficialią registraciją, perskaityk sąlygas ir užpildyk laukus.
Kaip užsakyti?|Įklijuok pardavėjo nuorodą į HipoBuy, prieš mokėdamas patikrink variantą ir kainą.
Ar palaikomas Weidian?|Taip, įklijuok nuorodą ir patikrink prieinamumą.
Ar palaikomi Taobao ir 1688?|Oficialus gidas palaiko abiejų platformų nuorodas.
Koks Jersey-60 ID?|CNFansSP puslapis 6667.html, Weidian ID 7632511460.
Ką daryti, jei nuoroda neveikia?|Patikrink originalų pardavėją ir prireikus kreipkis pagalbos.
Ar galiu pirkti iš Yupoo?|Naudok rankinį užsakymą su pardavėjo nuoroda ir tiksliais duomenimis.
Kaip pasirinkti dydį ir spalvą?|Pasirink pardavėjo variantą ir pastaboje patikslink matmenis.
Ar kainos galutinės?|Ne, patikrink kainą, vietinį ir tarptautinį siuntimą bei galimus mokesčius.
Kas yra QC nuotrauka?|Patikros nuotrauka rodo matomas detales, bet negarantuoja autentiškumo.
Kada tikrinti užsakymą?|Po apdorojimo sandėlyje ir prieš tarptautinį siuntimą.
Kur prekė atkeliauja pirmiausia?|Pardavėjas siunčia prekę į HipoBuy sandėlį.
Kiek laiko galima sandėliuoti?|Gide minima iki 90 nemokamų dienų; patikrink savo terminą.
Ar galima sujungti prekes?|Pasirink tinkamas prekes ir patikrink pakuotę, paskirtį bei maršrutą.
Kaip skaičiuojamas siuntimas?|Pagal svorį, matmenis, paskirtį ir paslaugą; patvirtink galutinę sumą.
Kas yra bandomasis pakavimas?|Patikrink oficialią bandomosios siuntos funkciją ir sąlygas.
Ar galima naudoti kuponus?|Patikrink paskyros kuponus, sąlygas ir galiojimą.
Ar galima grąžinti prekę iš sandėlio?|Politikoje nurodytos penkios dienos nuo priėmimo; patikrink sąlygas.
Kodėl grąžinimas gali kainuoti?|Priklausomai nuo priežasties gali būti siuntimo ir tvarkymo mokesčių.
Kaip sekti siuntą?|Sek vietinį užsakymą, o vėliau tarptautinę siuntą.
Ką žinoti apie muitus ir mokesčius?|Patikrink paskirties ir vežėjo taisykles, pateik tikslius duomenis.
Ar tai oficiali parduotuvė?|Ne, katalogas nepriklausomas; pirkimus ir pagalbą tvarko HipoBuy.`,
lv:`Kas ir HipoBuy katalogs?|Neatkarīgs CNFansSP katalogs; pirkumu organizē HipoBuy.
Kā meklēt preces?|Ievadi nosaukumu vai kategoriju, lai atvērtu CNFansSP rezultātus.
Kā reģistrēties?|Atver oficiālo reģistrāciju, izlasi noteikumus un aizpildi laukus.
Kā pasūtīt?|Ielīmē pārdevēja saiti HipoBuy un pirms maksāšanas pārbaudi variantu un cenu.
Vai Weidian tiek atbalstīts?|Jā, ielīmē saiti un pārbaudi pieejamību.
Vai Taobao un 1688 tiek atbalstīti?|Oficiālā pamācība atbalsta abu platformu saites.
Kāds ir Jersey-60 ID?|CNFansSP lapa ir 6667.html; Weidian ID ir 7632511460.
Ko darīt, ja saite nedarbojas?|Pārbaudi pārdevēja lapu un nepieciešamības gadījumā lūdz palīdzību.
Vai varu pirkt no Yupoo?|Izmanto manuālo pasūtījumu ar pārdevēja saiti un precīziem datiem.
Kā izvēlēties izmēru un krāsu?|Izvēlies pārdevēja variantu un piezīmē precizē izmērus.
Vai cenas ir galīgas?|Nē, pārbaudi cenu, vietējo un starptautisko piegādi un iespējamās maksas.
Kas ir QC fotoattēls?|Pārbaudes foto parāda redzamas detaļas, bet negarantē autentiskumu.
Kad pārbaudīt pasūtījumu?|Pēc apstrādes noliktavā un pirms starptautiskas nosūtīšanas.
Kur prece nonāk vispirms?|Pārdevējs nosūta preci uz HipoBuy noliktavu.
Cik ilgi var glabāt preces?|Pamācībā minētas līdz 90 bezmaksas dienas; pārbaudi savu termiņu.
Vai var apvienot preces?|Izvēlies piemērotas preces un pārbaudi iepakojumu, galamērķi un maršrutu.
Kā aprēķina piegādi?|Atkarīga no svara, izmēriem, galamērķa un pakalpojuma; apstiprini gala summu.
Kas ir izmēģinājuma iepakošana?|Pārbaudi oficiālo izmēģinājuma sūtījuma funkciju un noteikumus.
Vai var izmantot kuponus?|Pārbaudi konta kuponus, noteikumus un derīguma termiņu.
Vai var atgriezt noliktavas preci?|Politikā minētas piecas dienas no saņemšanas; pārbaudi nosacījumus.
Kāpēc atgriešana var maksāt?|Atkarībā no iemesla var būt transporta un apstrādes maksas.
Kā izsekot sūtījumu?|Seko vietējam pasūtījumam un pēc tam starptautiskajam sūtījumam.
Kā ar muitu un nodokļiem?|Pārbaudi galamērķa un pārvadātāja noteikumus; norādi precīzus datus.
Vai šis ir oficiālais veikals?|Nē, katalogs ir neatkarīgs; pirkumi un atbalsts notiek HipoBuy.`,
et:`Mis on HipoBuy kataloog?|Sõltumatu CNFansSP tootekataloog; ostu korraldab HipoBuy.
Kuidas tooteid otsida?|Sisesta nimi või kategooria, et avada CNFansSP tulemused.
Kuidas registreeruda?|Ava ametlik registreerimine, loe tingimused ja täida väljad.
Kuidas tellida?|Kleebi müüja link HipoBuysse ning kontrolli enne maksmist varianti ja hinda.
Kas Weidian on toetatud?|Jah, kleebi link ja kontrolli saadavust.
Kas Taobao ja 1688 on toetatud?|Ametlik juhend toetab mõlema platvormi linke.
Mis on Jersey-60 ID?|CNFansSP leht on 6667.html; Weidiani ID on 7632511460.
Mida teha, kui link ei tööta?|Kontrolli algset müüjat ja küsi vajadusel abi.
Kas saan Yupoo kaudu osta?|Kasuta käsitsi tellimist koos müüja lingi ja täpsete andmetega.
Kuidas valida suurust ja värvi?|Vali müüja variant ja täpsusta mõõte märkuses.
Kas hinnad on lõplikud?|Ei, kontrolli hinda, sise- ja rahvusvahelist vedu ning võimalikke tasusid.
Mis on QC-foto?|Kontrollfoto näitab nähtavaid üksikasju, kuid ei taga ehtsust.
Millal tellimust kontrollida?|Pärast lao töötlemist ja enne rahvusvahelist saatmist.
Kuhu kaup esmalt jõuab?|Müüja saadab kauba HipoBuy lattu.
Kui kaua saab kaupa hoida?|Juhend kirjeldab kuni 90 tasuta päeva; kontrolli oma tähtaega.
Kas saan mitu toodet kokku panna?|Vali sobivad tooted ning kontrolli pakendit, sihti ja marsruuti.
Kuidas arvutatakse saatmiskulu?|Kaalu, mõõtmete, sihi ja teenuse järgi; kinnita lõppsumma.
Mis on proovipakkimine?|Kontrolli ametlikku proovipaki funktsiooni ja selle tingimusi.
Kas saan kuponge kasutada?|Kontrolli konto kuponge, tingimusi ja aegumist.
Kas saan laotoote tagastada?|Tingimustes nimetatakse viit päeva pärast lattu vastuvõttu; kontrolli nõudeid.
Miks võib tagastus maksta?|Olenevalt põhjusest võivad lisanduda veo- ja töötlustasud.
Kuidas pakki jälgida?|Jälgi sisetellimust ja seejärel rahvusvahelist pakki.
Kuidas on tolli ja maksudega?|Kontrolli sihtriigi ja vedaja reegleid; esita õiged andmed.
Kas see on ametlik pood?|Ei, kataloog on sõltumatu; oste ja tuge korraldab HipoBuy.`,
ga:`Cad is catalóg HipoBuy ann?|Eolaire neamhspleách CNFansSP; láimhseálann HipoBuy an ceannach.
Conas táirgí a aimsiú?|Cuir ainm nó catagóir isteach chun torthaí CNFansSP a oscailt.
Conas clárú?|Oscail an clárú oifigiúil, léigh na téarmaí agus líon na réimsí.
Conas ordú a dhéanamh?|Greamaigh nasc an díoltóra i HipoBuy agus seiceáil an rogha agus an praghas roimh íocaíocht.
An dtacaítear le Weidian?|Tacaítear; greamaigh an nasc agus seiceáil infhaighteacht.
An dtacaítear le Taobao agus 1688?|Tacaíonn an treoir oifigiúil le naisc ón dá ardán.
Cén ID atá ag Jersey-60?|Is é 6667.html leathanach CNFansSP; is é 7632511460 ID Weidian.
Cad a dhéanaim mura n-oibríonn nasc?|Seiceáil an díoltóir bunaidh agus iarr cúnamh más gá.
An féidir ceannach ó Yupoo?|Úsáid ordú láimhe le nasc an díoltóra agus sonraí beachta.
Conas méid agus dath a roghnú?|Roghnaigh leagan an díoltóra agus soiléirigh tomhais i nóta.
An praghsanna deiridh iad?|Ní hea, seiceáil an praghas, seachadadh intíre agus idirnáisiúnta agus táillí féideartha.
Cad is grianghraf QC ann?|Taispeánann íomhá iniúchta sonraí infheicthe, ach ní ráthaíonn sí barántúlacht.
Cathain a sheiceálfaidh mé an t-ordú?|Tar éis próiseála sa stóras agus roimh sheoladh idirnáisiúnta.
Cá dtéann an táirge ar dtús?|Seolann an díoltóir é chuig stóras HipoBuy.
Cá fhad is féidir earraí a stóráil?|Luaitear suas le 90 lá saor in aisce; seiceáil do spriocdháta.
An féidir earraí a chur le chéile?|Roghnaigh earraí incháilithe agus seiceáil pacáistiú, ceann scríbe agus bealach.
Conas a ríomhtar costas seachadta?|De réir meáchain, toisí, ceann scríbe agus seirbhíse; deimhnigh an tsuim dheiridh.
Cad is pacáil trialach ann?|Seiceáil an ghné oifigiúil pacáiste trialach agus na coinníollacha.
An féidir cúpóin a úsáid?|Seiceáil cúpóin an chuntais, coinníollacha agus dáta éaga.
An féidir earra stóráilte a thabhairt ar ais?|Luaitear cúig lá ó ghlacadh sa stóras; seiceáil an polasaí.
Cén fáth a bhféadfadh costas a bheith ar aisíoc?|D’fhéadfadh táillí iompair agus láimhseála a bheith i gceist de réir na cúise.
Conas pacáiste a rianú?|Rianaigh an t-ordú intíre agus ansin an pacáiste idirnáisiúnta.
Cad faoi chustaim agus cánacha?|Seiceáil rialacha an chinn scríbe agus an iompróra; tabhair sonraí cruinne.
An é seo an siopa oifigiúil?|Ní hea, tá an t-eolaire neamhspleách; déantar ceannach agus tacaíocht trí HipoBuy.`,
mt:`X’inhu l-katalgu HipoBuy?|Direttorju indipendenti ta’ CNFansSP; HipoBuy jieħu ħsieb ix-xiri.
Kif infittex prodotti?|Daħħal isem jew kategorija biex tiftaħ ir-riżultati CNFansSP.
Kif nirreġistra?|Iftaħ ir-reġistrazzjoni uffiċjali, aqra l-kundizzjonijiet u imla l-oqsma.
Kif nagħmel ordni?|Waħħal il-link tal-bejjiegħ f’HipoBuy u ċċekkja l-varjant u l-prezz qabel tħallas.
Weidian huwa appoġġjat?|Iva, waħħal il-link u ċċekkja d-disponibbiltà.
Taobao u 1688 huma appoġġjati?|Il-gwida uffiċjali tappoġġja links miż-żewġ pjattaformi.
X’inhu l-ID ta’ Jersey-60?|Il-paġna CNFansSP hija 6667.html; l-ID Weidian huwa 7632511460.
X’nagħmel jekk link ma jaħdimx?|Iċċekkja l-bejjiegħ oriġinali u itlob għajnuna jekk meħtieġ.
Nista’ nixtri minn Yupoo?|Uża ordni manwali bil-link tal-bejjiegħ u dettalji preċiżi.
Kif nagħżel id-daqs u l-kulur?|Agħżel il-varjant tal-bejjiegħ u ċċara l-kejl fin-nota.
Il-prezzijiet huma finali?|Le, iċċekkja l-prezz, it-tbaħħir domestiku u internazzjonali u ħlasijiet possibbli.
X’inhu ritratt QC?|Ritratt ta’ spezzjoni juri dettalji viżibbli iżda ma jiggarantix l-awtentiċità.
Meta niċċekkja l-ordni?|Wara l-ipproċessar fil-maħżen u qabel it-tbaħħir internazzjonali.
Fejn tasal l-ewwel il-merkanzija?|Il-bejjiegħ jibgħatha fil-maħżen HipoBuy.
Kemm tista’ tinħażen?|Il-gwida tindika sa 90 jum b’xejn; iċċekkja l-iskadenza tiegħek.
Nista’ ngħaqqad prodotti?|Agħżel prodotti eliġibbli u ċċekkja l-ippakkjar, id-destinazzjoni u r-rotta.
Kif jiġi kkalkulat it-tbaħħir?|Skont il-piż, il-qisien, id-destinazzjoni u s-servizz; ikkonferma l-ammont finali.
X’inhu l-ippakkjar ta’ prova?|Iċċekkja l-funzjoni uffiċjali tal-pakkett ta’ prova u l-kundizzjonijiet.
Nista’ nuża kupuni?|Iċċekkja l-kupuni fil-kont, il-kundizzjonijiet u l-iskadenza.
Nista’ nirritorna prodott fil-maħżen?|Il-politika tindika ħamest ijiem mid-dħul fil-maħżen; iċċekkja l-kundizzjonijiet.
Għaliex ritorn jista’ jiswa?|Jistgħu japplikaw ħlasijiet tat-trasport u l-ipproċessar skont ir-raġuni.
Kif insegwi l-pakkett?|Segwi l-ordni domestika u mbagħad il-pakkett internazzjonali.
Xi ngħidu għad-dwana u t-taxxi?|Iċċekkja r-regoli tad-destinazzjoni u tat-trasportatur; agħti dettalji korretti.
Dan huwa l-ħanut uffiċjali?|Le, id-direttorju huwa indipendenti; HipoBuy jieħu ħsieb ix-xiri u l-appoġġ.`,
ja:`HipoBuyの商品一覧とは？|CNFansSPを参照する独立した商品案内で、購入代行はHipoBuyが行います。
商品を検索するには？|商品名やカテゴリーを入力するとCNFansSPの検索結果が開きます。
登録方法は？|公式登録ページを開き、規約を確認して必要事項を入力してください。
注文方法は？|販売者のリンクをHipoBuyに貼り付け、仕様と価格を確認してから支払います。
Weidianに対応していますか？|対応しています。リンクを貼り付け、在庫状況を確認してください。
Taobaoと1688に対応していますか？|公式ガイドでは両プラットフォームのリンクを取り込めます。
Jersey-60の商品IDは？|CNFansSPのページは6667.html、Weidianの商品IDは7632511460です。
リンクが開かない場合は？|元の販売ページを確認し、必要に応じてサポートへ相談してください。
Yupooから購入できますか？|販売者のリンクと正確な商品情報を使い、手動注文を利用します。
サイズと色の選び方は？|販売者の仕様を選び、寸法が不明な場合は注文メモで確認します。
掲載価格は最終価格ですか？|いいえ。商品価格、国内送料、国際送料、追加料金を確認してください。
QC写真とは？|検品写真で見た目を確認できますが、真正性を保証するものではありません。
注文を確認する時期は？|倉庫での処理後、国際発送前に検品情報を確認します。
商品は最初にどこへ届きますか？|販売者がHipoBuyの倉庫へ発送します。
保管期間はどのくらいですか？|公式ガイドでは最長90日間無料とされます。自分の商品の期限を確認してください。
複数の商品を同梱できますか？|対象商品を選び、梱包、配送先、配送ルートを確認します。
送料の計算方法は？|重量、寸法、配送先、配送方法で変わります。最終金額を確認してください。
試し梱包とは？|公式の試し梱包機能と利用条件を確認してください。
クーポンは使えますか？|アカウントのクーポン、利用条件、有効期限を確認します。
倉庫の商品を返品できますか？|公開規約では入庫後5日以内の申請が示されています。条件を確認してください。
返品に料金がかかる理由は？|理由に応じて販売者への送料や手数料が発生する場合があります。
荷物を追跡するには？|国内配送は注文画面で、国際配送は荷物の画面で確認します。
関税や税金は？|配送先と運送業者の規則を確認し、正確な情報を申告してください。
これは公式ストアですか？|いいえ。独立した商品案内です。注文、決済、サポートはHipoBuy公式サイトで行います。`
};
const localized=Object.fromEntries(Object.entries(raw).map(([locale,content])=>[locale,content.split('\n').map(line=>line.split('|'))]));

const origin='https://www.cnfanssp.com';
const buy='https://hipobuy.com/product/weidian/7632511460';
const cats=[['All','/AllProducts/'],['Shoes','/shoes/'],['Hoodies & sweaters','/hoodies-sweaters/'],['T-shirts','/t-shirts/'],['Jackets','/jackets/'],['Pants & shorts','/pants-shorts/'],['Accessories','/accessories/'],['Headwear','/headwear/'],['Electronics','/electronics/'],['Other','/other-stuff/'],['Jerseys','/Jersey/']];
const languages={
en:['English','Home|Catalog|Categories|Register|Find your next favorite.|Explore the CNFansSP catalog before ordering with HipoBuy.|Search products|Search|Latest products|View all|View details|Buy on HipoBuy|Products unavailable. Open the main catalog.|Independent shopping directory|All|Shoes|Hoodies & sweaters|T-shirts|Jackets|Pants & shorts|Accessories|Headwear|Electronics|Other|Jerseys'],
zh:['简体中文','首页|商品目录|分类|注册|发现你的下一件好物。|在 HipoBuy 下单前浏览 CNFansSP 商品目录。|搜索商品|搜索|最新商品|查看全部|查看详情|前往 HipoBuy 购买|暂时无法加载商品，请打开主站目录。|独立购物导航|全部|鞋履|卫衣与针织|T 恤|外套|裤装|配饰|帽饰|电子产品|其他|球衣'],
es:['Español','Inicio|Catálogo|Categorías|Registrarse|Encuentra tu próximo favorito.|Explora el catálogo de CNFansSP antes de comprar con HipoBuy.|Buscar productos|Buscar|Últimos productos|Ver todo|Ver detalles|Comprar en HipoBuy|Productos no disponibles. Abre el catálogo principal.|Directorio independiente|Todo|Calzado|Sudaderas y jerséis|Camisetas|Chaquetas|Pantalones y shorts|Accesorios|Gorras|Electrónica|Otros|Camisetas deportivas'],
de:['Deutsch','Start|Katalog|Kategorien|Registrieren|Finde dein nächstes Lieblingsstück.|Entdecke den CNFansSP-Katalog vor dem Kauf mit HipoBuy.|Produkte suchen|Suchen|Neueste Produkte|Alle ansehen|Details ansehen|Bei HipoBuy kaufen|Produkte nicht verfügbar. Öffne den Hauptkatalog.|Unabhängiges Einkaufsverzeichnis|Alle|Schuhe|Hoodies und Pullover|T-Shirts|Jacken|Hosen und Shorts|Accessoires|Kopfbedeckungen|Elektronik|Sonstiges|Trikots'],
fr:['Français','Accueil|Catalogue|Catégories|Inscription|Trouvez votre prochain favori.|Parcourez le catalogue CNFansSP avant de commander avec HipoBuy.|Rechercher des produits|Rechercher|Derniers produits|Tout voir|Voir les détails|Acheter sur HipoBuy|Produits indisponibles. Ouvrez le catalogue principal.|Annuaire indépendant|Tout|Chaussures|Sweats et pulls|T-shirts|Vestes|Pantalons et shorts|Accessoires|Chapeaux|Électronique|Autres|Maillots'],
it:['Italiano','Home|Catalogo|Categorie|Registrati|Trova il tuo prossimo preferito.|Esplora il catalogo CNFansSP prima di ordinare con HipoBuy.|Cerca prodotti|Cerca|Ultimi prodotti|Vedi tutto|Dettagli|Acquista su HipoBuy|Prodotti non disponibili. Apri il catalogo principale.|Directory indipendente|Tutto|Scarpe|Felpe e maglioni|Magliette|Giacche|Pantaloni e shorts|Accessori|Cappelli|Elettronica|Altro|Maglie sportive'],
pl:['Polski','Start|Katalog|Kategorie|Rejestracja|Znajdź swój kolejny ulubiony produkt.|Przeglądaj katalog CNFansSP przed zakupem przez HipoBuy.|Szukaj produktów|Szukaj|Najnowsze produkty|Zobacz wszystkie|Szczegóły|Kup w HipoBuy|Produkty niedostępne. Otwórz główny katalog.|Niezależny katalog zakupowy|Wszystkie|Buty|Bluzy i swetry|Koszulki|Kurtki|Spodnie i szorty|Akcesoria|Nakrycia głowy|Elektronika|Inne|Koszulki sportowe'],
pt:['Português','Início|Catálogo|Categorias|Registar|Encontra o teu próximo favorito.|Explora o catálogo CNFansSP antes de comprar com HipoBuy.|Pesquisar produtos|Pesquisar|Produtos recentes|Ver tudo|Ver detalhes|Comprar na HipoBuy|Produtos indisponíveis. Abre o catálogo principal.|Diretório independente|Todos|Calçado|Camisolas e malhas|T-shirts|Casacos|Calças e calções|Acessórios|Chapéus|Eletrónica|Outros|Camisolas desportivas'],
ro:['Română','Acasă|Catalog|Categorii|Înregistrare|Găsește următorul tău produs preferat.|Explorează catalogul CNFansSP înainte de a comanda prin HipoBuy.|Caută produse|Caută|Produse noi|Vezi tot|Detalii|Cumpără pe HipoBuy|Produsele nu sunt disponibile. Deschide catalogul principal.|Director independent|Toate|Încălțăminte|Hanorace și pulovere|Tricouri|Geci|Pantaloni și șorturi|Accesorii|Pălării|Electronice|Altele|Tricouri sportive'],
sv:['Svenska','Hem|Katalog|Kategorier|Registrera|Hitta din nästa favorit.|Utforska CNFansSP-katalogen innan du beställer med HipoBuy.|Sök produkter|Sök|Senaste produkter|Visa alla|Visa detaljer|Köp på HipoBuy|Produkter saknas. Öppna huvudkatalogen.|Oberoende shoppingkatalog|Alla|Skor|Huvtröjor och tröjor|T-shirts|Jackor|Byxor och shorts|Accessoarer|Huvudbonader|Elektronik|Övrigt|Matchtröjor'],
nl:['Nederlands','Home|Catalogus|Categorieën|Registreren|Vind je volgende favoriet.|Bekijk de CNFansSP-catalogus voordat je bestelt via HipoBuy.|Producten zoeken|Zoeken|Nieuwe producten|Alles bekijken|Details bekijken|Kopen via HipoBuy|Producten niet beschikbaar. Open de hoofdcatalogus.|Onafhankelijke winkelgids|Alles|Schoenen|Hoodies en truien|T-shirts|Jassen|Broeken en shorts|Accessoires|Hoofddeksels|Elektronica|Overig|Sportshirts'],
da:['Dansk','Hjem|Katalog|Kategorier|Registrer|Find din næste favorit.|Se CNFansSP-kataloget før du bestiller med HipoBuy.|Søg produkter|Søg|Nyeste produkter|Se alle|Se detaljer|Køb på HipoBuy|Produkter utilgængelige. Åbn hovedkataloget.|Uafhængig indkøbsguide|Alle|Sko|Hættetrøjer og strik|T-shirts|Jakker|Bukser og shorts|Tilbehør|Hovedbeklædning|Elektronik|Andet|Sportstrøjer'],
fi:['Suomi','Etusivu|Luettelo|Kategoriat|Rekisteröidy|Löydä seuraava suosikkisi.|Selaa CNFansSP-luetteloa ennen tilaamista HipoBuyn kautta.|Etsi tuotteita|Hae|Uusimmat tuotteet|Näytä kaikki|Katso tiedot|Osta HipoBuysta|Tuotteita ei saatavilla. Avaa pääluettelo.|Riippumaton ostoshakemisto|Kaikki|Kengät|Hupparit ja neuleet|T-paidat|Takit|Housut ja shortsit|Asusteet|Päähineet|Elektroniikka|Muut|Pelipaidat'],
el:['Ελληνικά','Αρχική|Κατάλογος|Κατηγορίες|Εγγραφή|Βρες το επόμενο αγαπημένο σου.|Δες τον κατάλογο CNFansSP πριν παραγγείλεις μέσω HipoBuy.|Αναζήτηση προϊόντων|Αναζήτηση|Νέα προϊόντα|Προβολή όλων|Λεπτομέρειες|Αγορά στο HipoBuy|Μη διαθέσιμα προϊόντα. Άνοιξε τον κύριο κατάλογο.|Ανεξάρτητος κατάλογος|Όλα|Παπούτσια|Φούτερ και πουλόβερ|Μπλουζάκια|Μπουφάν|Παντελόνια και σορτς|Αξεσουάρ|Καπέλα|Ηλεκτρονικά|Άλλα|Αθλητικές φανέλες'],
cs:['Čeština','Domů|Katalog|Kategorie|Registrace|Najdi si další oblíbený kousek.|Prohlédni katalog CNFansSP před nákupem přes HipoBuy.|Hledat produkty|Hledat|Nejnovější produkty|Zobrazit vše|Detaily|Koupit na HipoBuy|Produkty nejsou dostupné. Otevři hlavní katalog.|Nezávislý nákupní katalog|Vše|Boty|Mikiny a svetry|Trička|Bundy|Kalhoty a šortky|Doplňky|Pokrývky hlavy|Elektronika|Ostatní|Dresy'],
hu:['Magyar','Kezdőlap|Katalógus|Kategóriák|Regisztráció|Találd meg a következő kedvenced.|Böngészd a CNFansSP katalógust HipoBuy rendelés előtt.|Termékek keresése|Keresés|Legújabb termékek|Mind megtekintése|Részletek|Vásárlás a HipoBuy-on|A termékek nem érhetők el. Nyisd meg a fő katalógust.|Független vásárlási katalógus|Összes|Cipők|Pulóverek|Pólók|Kabátok|Nadrágok és rövidnadrágok|Kiegészítők|Sapka|Elektronika|Egyéb|Mezek'],
bg:['Български','Начало|Каталог|Категории|Регистрация|Намери следващия си любим продукт.|Разгледай каталога на CNFansSP преди поръчка чрез HipoBuy.|Търси продукти|Търси|Нови продукти|Виж всички|Детайли|Купи в HipoBuy|Продуктите не са налични. Отвори главния каталог.|Независим каталог|Всички|Обувки|Суитшърти и пуловери|Тениски|Якета|Панталони и шорти|Аксесоари|Шапки|Електроника|Други|Спортни екипи'],
sk:['Slovenčina','Domov|Katalóg|Kategórie|Registrácia|Nájdi svoj ďalší obľúbený kúsok.|Prezri katalóg CNFansSP pred objednávkou cez HipoBuy.|Hľadať produkty|Hľadať|Najnovšie produkty|Zobraziť všetky|Podrobnosti|Kúpiť na HipoBuy|Produkty sú nedostupné. Otvor hlavný katalóg.|Nezávislý nákupný katalóg|Všetky|Obuv|Mikiny a svetre|Tričká|Bundy|Nohavice a šortky|Doplnky|Pokrývky hlavy|Elektronika|Ostatné|Dresy'],
hr:['Hrvatski','Početna|Katalog|Kategorije|Registracija|Pronađi svoj sljedeći favorit.|Pregledaj CNFansSP katalog prije narudžbe putem HipoBuya.|Pretraži proizvode|Pretraži|Najnoviji proizvodi|Prikaži sve|Detalji|Kupi na HipoBuyu|Proizvodi nisu dostupni. Otvori glavni katalog.|Neovisni katalog|Sve|Obuća|Hudice i veste|Majice|Jakne|Hlače i kratke hlače|Dodaci|Pokrivala za glavu|Elektronika|Ostalo|Dresovi'],
sl:['Slovenščina','Domov|Katalog|Kategorije|Registracija|Poišči svoj naslednji najljubši izdelek.|Pobrskaj po katalogu CNFansSP pred naročilom prek HipoBuy.|Poišči izdelke|Išči|Najnovejši izdelki|Prikaži vse|Podrobnosti|Kupi na HipoBuy|Izdelki niso na voljo. Odpri glavni katalog.|Neodvisni katalog|Vse|Čevlji|Puloverji|Majice|Jakne|Hlače in kratke hlače|Dodatki|Pokrivala|Elektronika|Drugo|Dresi'],
lt:['Lietuvių','Pradžia|Katalogas|Kategorijos|Registruotis|Rask kitą mėgstamą prekę.|Naršyk CNFansSP katalogą prieš užsakydamas per HipoBuy.|Ieškoti prekių|Ieškoti|Naujausios prekės|Rodyti visas|Išsamiau|Pirkti per HipoBuy|Prekės nepasiekiamos. Atidaryk pagrindinį katalogą.|Nepriklausomas katalogas|Visos|Avalynė|Džemperiai ir megztiniai|Marškinėliai|Striukės|Kelnės ir šortai|Aksesuarai|Galvos apdangalai|Elektronika|Kita|Sportiniai marškinėliai'],
lv:['Latviešu','Sākums|Katalogs|Kategorijas|Reģistrēties|Atrodi nākamo favorītu.|Pārlūko CNFansSP katalogu pirms pasūtīšanas ar HipoBuy.|Meklēt preces|Meklēt|Jaunākās preces|Skatīt visas|Detaļas|Pirkt HipoBuy|Preces nav pieejamas. Atver galveno katalogu.|Neatkarīgs katalogs|Visas|Apavi|Džemperi|T-krekli|Jakas|Bikses un šorti|Aksesuāri|Galvassegas|Elektronika|Citi|Sporta krekli'],
et:['Eesti','Avaleht|Kataloog|Kategooriad|Registreeru|Leia järgmine lemmik.|Sirvi CNFansSP kataloogi enne HipoBuy kaudu tellimist.|Otsi tooteid|Otsi|Uusimad tooted|Vaata kõiki|Vaata üksikasju|Osta HipoBuyst|Tooted pole saadaval. Ava põhikataloog.|Sõltumatu kataloog|Kõik|Jalatsid|Pusad ja kampsunid|T-särgid|Joped|Püksid ja lühikesed püksid|Aksessuaarid|Peakatted|Elektroonika|Muu|Spordisärgid'],
ga:['Gaeilge','Baile|Catalóg|Catagóirí|Cláraigh|Aimsigh do chéad rogha eile.|Brabhsáil catalóg CNFansSP roimh ordú le HipoBuy.|Cuardaigh táirgí|Cuardaigh|Táirgí is déanaí|Féach ar fad|Sonraí|Ceannaigh ar HipoBuy|Níl táirgí ar fáil. Oscail an phríomhchatalóg.|Eolaire neamhspleách|Gach ceann|Bróga|Húdaí agus geansaithe|T-léinte|Seaicéid|Bríste agus brístí gearra|Gabhálais|Hataí|Leictreonaic|Eile|Geansaithe spóirt'],
mt:['Malti','Paġna ewlenija|Katalgu|Kategoriji|Irreġistra|Sib il-favorit li jmiss tiegħek.|Fittex il-katalgu CNFansSP qabel tordna permezz ta’ HipoBuy.|Fittex prodotti|Fittex|Prodotti ġodda|Ara kollox|Dettalji|Ixtri fuq HipoBuy|Prodotti mhux disponibbli. Iftaħ il-katalgu prinċipali.|Direttorju indipendenti|Kollha|Żraben|Sweaters u hoodies|Flokkijiet|Ġkieket|Qliezet u shorts|Aċċessorji|Kpiepel|Elettronika|Oħrajn|Flokkijiet sportivi'],
ja:['日本語','ホーム|商品一覧|カテゴリー|登録|次のお気に入りを見つけよう。|HipoBuy で注文する前に CNFansSP の商品をチェック。|商品を検索|検索|新着商品|すべて見る|詳細を見る|HipoBuy で購入|商品を取得できません。メインカタログを開いてください。|独立したショッピング案内|すべて|靴|パーカー・ニット|Tシャツ|ジャケット|パンツ・ショーツ|アクセサリー|帽子|電子機器|その他|ユニフォーム']
};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const plain=s=>s.replace(/<[^>]*>/g,'').replaceAll('&amp;','&').trim();
const attr=(html,name)=>html.match(new RegExp('\\b'+name+'\\s*=\\s*["\\\']([^"\\\']+)["\\\']','i'))?.[1];
function imageIn(html){let tag=html.match(/<img\b[^>]*>/i)?.[0];if(!tag)return '';let src=attr(tag,'data-src')||attr(tag,'data-original')||attr(tag,'src');try{let u=new URL(src,origin);return u.protocol==='https:'&&['cnfanssp.com','www.cnfanssp.com'].includes(u.hostname)?u.href:''}catch{return ''}}
function readProducts(html){let result=new Map();for(let c of html.split(/<div\b[^>]*\bclass=["'][^"']*\bproduct-card\b[^"']*["'][^>]*>/gi).slice(1)){let path=c.match(/\/AllProducts\/\d+\.html/i)?.[0],name=c.match(/<h[2-5]\b[^>]*>([\s\S]*?)<\/h[2-5]>/i)?.[1],price=c.match(/<[^>]*class=["'][^"']*\bproduct-price\b[^"']*["'][^>]*>([\s\S]*?)<\//i)?.[1];if(path&&name&&!result.has(path))result.set(path,{path,name:plain(name),photo:imageIn(c),price:price?plain(price):''});}return [...result.values()]}
async function items(){for(let path of ['/','/AllProducts/'])try{let r=await fetch(origin+path,{signal:AbortSignal.timeout(6500),cf:{cacheTtl:120},headers:{'User-Agent':'Mozilla/5.0 (compatible; HipoBuy Fashion Catalog)'}});if(r.ok){let a=readProducts(await r.text());if(a.length)return a.slice(0,16)}}catch{}return []}
const css=`
*{box-sizing:border-box}body{margin:0;color:#202020;background:#f5f4f0;font:16px/1.5 system-ui,sans-serif}a{color:inherit;text-decoration:none}button,select,input{font:inherit}a:focus-visible,button:focus-visible,input:focus-visible,select:focus-visible{outline:3px solid #ed6b24;outline-offset:3px}.wrap{max-width:1350px;margin:auto;padding:0 32px}header{background:#fff;border-bottom:1px solid #d9d8d4}.top{height:82px;display:flex;align-items:center;gap:28px;justify-content:space-between}.brand img{display:block;width:145px;height:auto}.nav{display:flex;gap:26px;align-items:center;font-weight:600}.action{display:flex;gap:12px;align-items:center}.btn{display:inline-flex;align-items:center;justify-content:center;min-height:43px;background:#ed6b24;color:#191919;font-weight:750;padding:10px 17px;border:none;cursor:pointer}.lang{padding:10px;border:1px solid #d9d8d4;background:white;max-width:125px}.hero{margin-top:30px;display:grid;grid-template-columns:1.65fr 1fr;min-height:310px;background:#242424;color:#fff}.hero-main{padding:45px 46px}.hero h1{font-size:clamp(38px,5vw,68px);line-height:1.04;letter-spacing:-.065em;margin:0 0 18px;max-width:690px}.hero p{color:#d9d9d9;max-width:560px;margin:0 0 25px}.hero-side{background:#ed6b24;color:#202020;padding:30px;display:grid;align-content:end;overflow:hidden}.hero-side strong{font-size:clamp(35px,5vw,67px);line-height:1;letter-spacing:-.06em;word-break:break-word}.hero-side a{font-weight:750;border-bottom:2px solid;margin-top:18px;width:fit-content}.search{display:flex;background:#fff;padding:5px;max-width:580px}.search input{min-width:0;flex:1;border:none;padding:10px 13px}.layout{display:grid;grid-template-columns:220px minmax(0,1fr);gap:32px;margin-top:32px}.side{border-top:3px solid #232323;padding-top:10px}.side h2{font-size:19px;margin:5px 0 10px}.categories{display:grid;gap:0}.categories a{padding:10px 6px;border-bottom:1px solid #dddcd8;font-weight:550}.categories a:hover{color:#b4440e}.heading{display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #c7c5c0;padding:0 0 12px;margin-bottom:16px;gap:10px}.heading h2{font-size:28px;letter-spacing:-.04em;margin:0}.heading a{font-weight:700;text-decoration:underline}.grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}.card{border:1px solid #deddd9;background:#fff;min-width:0;display:flex;flex-direction:column}.photo{display:block;background:#ebeae6;overflow:hidden}.photo img{width:100%;aspect-ratio:1;object-fit:contain;display:block;transition:transform .2s}.card:hover img{transform:scale(1.025)}.body{padding:14px;display:grid;gap:8px;flex:1}.body h3{margin:0;font-size:16px;overflow-wrap:anywhere}.price{font-size:18px;font-weight:800;margin:0}.details{font-size:14px;color:#844019;font-weight:750;text-decoration:underline}.buy{background:#ed6b24;padding:8px;font-size:14px;font-weight:700;text-align:center}.empty{padding:30px;border:1px solid #d6d5d2;background:#fff}.empty a{display:block;margin-top:12px;text-decoration:underline;font-weight:650}.footer{border-top:1px solid #c7c5c0;margin-top:44px;padding:26px 0;color:#525252}.footer .wrap{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap}@media(max-width:1020px){.grid{grid-template-columns:repeat(3,minmax(0,1fr))}.layout{grid-template-columns:170px 1fr;gap:22px}.nav{gap:14px}}@media(max-width:700px){.wrap{padding:0 15px}.top{height:auto;min-height:70px;flex-wrap:wrap;gap:10px;padding-block:15px}.brand img{width:112px}.nav{order:3;width:100%;justify-content:space-between;gap:10px;font-size:14px}.action{gap:6px}.lang{max-width:105px;padding:8px}.btn{padding:8px 12px}.hero{grid-template-columns:1fr;margin-top:16px}.hero-main{padding:26px 20px}.hero-side{padding:18px 20px;display:flex;gap:14px;align-items:center;justify-content:space-between}.hero-side strong{font-size:22px}.hero-side a{margin:0;font-size:14px}.layout{display:block;margin-top:20px}.side{margin-bottom:22px}.categories{display:flex;overflow:auto;white-space:nowrap;gap:8px;padding-bottom:6px}.categories a{border:1px solid #dddcd8;background:white;padding:8px 12px}.grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.body{padding:10px}.heading h2{font-size:23px}.footer{margin-top:25px}}
`;
const extra={
en:'FAQ|Guides|Sources|Previous|Next|Language|Editorial available in English and Chinese',
zh:'常见问题|购物指南|参考来源|上一页|下一页|语言|正文提供英文和中文',
es:'Preguntas frecuentes|Guías|Fuentes|Anterior|Siguiente|Idioma|Contenido disponible en inglés y chino',
de:'Häufige Fragen|Ratgeber|Quellen|Zurück|Weiter|Sprache|Inhalte auf Englisch und Chinesisch',
fr:'Questions fréquentes|Guides|Sources|Précédent|Suivant|Langue|Contenu disponible en anglais et chinois',
it:'Domande frequenti|Guide|Fonti|Precedente|Successivo|Lingua|Contenuti in inglese e cinese',
pl:'Częste pytania|Poradniki|Źródła|Poprzednia|Następna|Język|Treść dostępna po angielsku i chińsku',
pt:'Perguntas frequentes|Guias|Fontes|Anterior|Seguinte|Idioma|Conteúdo disponível em inglês e chinês',
ro:'Întrebări frecvente|Ghiduri|Surse|Anterior|Următor|Limbă|Conținut în engleză și chineză',
sv:'Vanliga frågor|Guider|Källor|Föregående|Nästa|Språk|Innehåll på engelska och kinesiska',
nl:'Veelgestelde vragen|Gidsen|Bronnen|Vorige|Volgende|Taal|Inhoud in Engels en Chinees',
da:'Ofte stillede spørgsmål|Vejledninger|Kilder|Forrige|Næste|Sprog|Indhold på engelsk og kinesisk',
fi:'Usein kysyttyä|Oppaat|Lähteet|Edellinen|Seuraava|Kieli|Sisältö englanniksi ja kiinaksi',
el:'Συχνές ερωτήσεις|Οδηγοί|Πηγές|Προηγούμενο|Επόμενο|Γλώσσα|Κείμενο στα αγγλικά και κινεζικά',
cs:'Časté dotazy|Průvodci|Zdroje|Předchozí|Další|Jazyk|Obsah v angličtině a čínštině',
hu:'Gyakori kérdések|Útmutatók|Források|Előző|Következő|Nyelv|Tartalom angolul és kínaiul',
bg:'Често задавани въпроси|Ръководства|Източници|Предишна|Следваща|Език|Съдържание на английски и китайски',
sk:'Časté otázky|Sprievodcovia|Zdroje|Predošlá|Ďalšia|Jazyk|Obsah v angličtine a čínštine',
hr:'Česta pitanja|Vodiči|Izvori|Prethodno|Sljedeće|Jezik|Sadržaj na engleskom i kineskom',
sl:'Pogosta vprašanja|Vodniki|Viri|Prejšnja|Naslednja|Jezik|Vsebina v angleščini in kitajščini',
lt:'Dažni klausimai|Gidai|Šaltiniai|Ankstesnis|Kitas|Kalba|Turinys anglų ir kinų kalbomis',
lv:'Biežākie jautājumi|Ceļveži|Avoti|Iepriekšējā|Nākamā|Valoda|Saturs angļu un ķīniešu valodā',
et:'Korduma kippuvad küsimused|Juhendid|Allikad|Eelmine|Järgmine|Keel|Sisu inglise ja hiina keeles',
ga:'Ceisteanna coitianta|Treoracha|Foinsí|Roimhe seo|Ar aghaidh|Teanga|Ábhar i mBéarla agus i Sínis',
mt:'Mistoqsijiet frekwenti|Gwidi|Sorsi|Preċedenti|Li jmiss|Lingwa|Kontenut bl-Ingliż u biċ-Ċiniż',
ja:'よくある質問|ガイド|参照元|前へ|次へ|言語|本文は英語と中国語で利用できます'
};
for(const [k,v] of Object.entries(languages))v[1]+='|'+extra[k];
const label=(i,tag='span')=>`<${tag} data-i="${i}">${esc(languages.en[1].split('|')[i])}</${tag}>`;
const bi=(en,zh,tag='span')=>`<${tag} data-en="${esc(en)}" data-zh="${esc(zh)}">${esc(en)}</${tag}>`;
const source=key=>`<p class="source">${label(27)}: <a href="${sources[key]}">${key==='catalog'?'CNFansSP':'HipoBuy'}</a></p>`;
const catalogLinks=()=>cats.map((c,i)=>`<a data-i="${14+i}" href="${origin+c[1]}">${esc(c[0])}</a>`).join('');
function search(){return `<form class="search" action="${origin}/search.html" method="get"><input type="hidden" name="channelid" value="2"><input type="search" name="keywords" placeholder="Search products" aria-label="Search products" data-placeholder="6" required><button class="btn" data-i="7">Search</button></form>`}
function grid(rows){return rows.length?`<div class="grid">${rows.map(p=>`<article class="card">${p.photo?`<a class="photo" href="${origin+p.path}"><img loading="lazy" src="${esc(p.photo)}" alt="${esc(p.name)}"></a>`:''}<div class="body"><h3><a data-product="${esc(p.name)}" href="${origin+p.path}">${esc(p.name)}</a></h3>${p.price?`<p class="price">¥ ${esc(p.price.replace(/^[¥￥]/,''))}</p>`:''}<a class="details" data-i="10" href="${origin+p.path}">View details</a>${p.path==='/AllProducts/6667.html'?`<a class="buy" data-i="11" href="${buy}">Buy on HipoBuy</a>`:''}</div></article>`).join('')}</div>`:`<div class="empty">${label(12)} <a href="${origin}/AllProducts/" data-i="1">Catalog</a></div>`}
const head=(i,path)=>`<div class="heading">${label(i,'h2')}${path?`<a href="${path}" data-i="9">View all</a>`:''}</div>`;
function pager(path,page,total){return `<nav class="pagination">${page>1?`<a href="${path}?page=${page-1}" data-i="28">Previous</a>`:''}${Array.from({length:total},(_,i)=>`<a href="${path}?page=${i+1}" ${page===i+1?'aria-current="page"':''}>${i+1}</a>`).join('')}${page<total?`<a href="${path}?page=${page+1}" data-i="29">Next</a>`:''}</nav>`}
const note=()=>'';
const faqCard=(f,i)=>`<a class="editor-card" href="/faq/?page=${Math.floor(i/6)+1}#faq-${i+1}">${bi(f[0],f[2])}</a>`;
const articleCard=g=>`<a class="editor-card" href="/guides/${g[0]}/">${bi(g[1],g[2])}</a>`;
const extraCss=`
.nav{gap:17px}.editorial{margin:34px 0}.editor-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.editor-card{display:flex;align-items:center;background:white;border:1px solid #d9d8d4;padding:18px;font-weight:650;min-height:76px}.editor-card:hover,.categories a:hover{border-color:#ed6b24;color:#91400f}.reading{max-width:820px;margin:30px auto;min-height:50vh}.reading h1{font-size:clamp(32px,5vw,51px);letter-spacing:-.04em;line-height:1.13;margin:0 0 20px}.reading p{line-height:1.65}.reading .search{border:1px solid #d9d8d4;margin-bottom:20px}.faq{border:1px solid #d9d8d4;background:#fff;margin-bottom:9px;padding:15px}.faq summary{font-weight:700;cursor:pointer}.faq p{margin:10px 0 0}.source{font-size:14px;color:#444}.source a{text-decoration:underline}.pagination{display:flex;gap:8px;flex-wrap:wrap;margin:18px 0}.pagination a{border:1px solid #d9d8d4;background:#fff;min-width:40px;text-align:center;padding:8px 12px;font-weight:600}.pagination a[aria-current]{background:#242424;color:white}.category-page{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.category-page a{border:1px solid #d9d8d4;background:#fff;padding:18px;font-weight:700}.language-note{color:#555;font-size:14px}.reading .editor-grid{grid-template-columns:1fr}.reading .editor-card{min-height:unset}.article-body{background:white;padding:26px;border:1px solid #d9d8d4}.article-body p{margin:0 0 16px}.article-body p:last-child{margin-bottom:0}.home-products .card:nth-child(n+9){display:none}
@media(max-width:700px){.nav{justify-content:flex-start;overflow-x:auto;white-space:nowrap;gap:18px;padding-bottom:3px}.editorial{margin:22px 0}.editor-grid{grid-template-columns:1fr;gap:8px}.editor-card{min-height:unset;padding:12px}.home-products .card:nth-child(n+5){display:none}.reading{margin:20px auto}.reading h1{font-size:31px;margin-bottom:15px}.faq{padding:11px}.category-page{grid-template-columns:repeat(2,minmax(0,1fr))}.category-page a{padding:12px}.article-body{padding:16px}.footer{margin-top:18px}.pagination a{padding:8px}.reading .grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
:root{--ink:#192846;--blue:#233b64;--line:#d9e0e9;--copper:#a76a3c;--paper:#f4f7fb}body{background:var(--paper);color:var(--ink)}.wrap{max-width:1370px;padding-inline:34px}header{background:#fff;border-bottom:1px solid var(--line)}.top{height:auto;min-height:85px;gap:24px}.brand{padding:5px 0}.brand img{width:140px}.nav{gap:24px;font-size:15px;font-weight:600}.nav a{padding:22px 0;border-bottom:2px solid transparent}.nav a:hover{border-color:var(--copper);color:var(--blue)}.btn{border-radius:7px;background:var(--blue);color:white}.action .btn{background:var(--copper);color:#fff}.lang{border-color:var(--line);border-radius:7px;color:var(--ink)}.hero{margin:28px 0 0;min-height:278px;background:var(--ink);display:grid;grid-template-columns:1.2fr .8fr;border-radius:18px;overflow:hidden;align-items:center}.hero-main{padding:42px 46px}.hero h1{font-family:Georgia,'Times New Roman',serif;font-size:clamp(38px,5vw,65px);letter-spacing:-.045em;font-weight:500;margin:0 0 14px;line-height:1.08}.hero p{color:#e2e9f8;line-height:1.6;margin:0 0 20px}.hero-link{display:inline-block;padding:9px 17px;border:1px solid #ffffff70;border-radius:6px;font-weight:650}.hero-side{align-content:center;display:grid;gap:15px;background:#fff;color:var(--ink);margin:22px 25px 22px 0;padding:28px;border-radius:12px;min-width:0}.hero-side h2{margin:0;font-size:23px;letter-spacing:-.02em}.hero-side .search{background:#f2f5f9;border:1px solid var(--line);border-radius:8px;width:100%;padding:4px}.hero-side .search input{padding:10px;background:transparent}.hero-side .quick-links{display:flex;gap:7px;flex-wrap:wrap}.hero-side .quick-links a{font-weight:550;width:auto;margin:0;padding:7px 10px;border:1px solid var(--line);border-radius:6px;font-size:14px;background:white;color:var(--blue)}.layout{display:block;margin-top:20px}.side{display:flex;align-items:center;gap:15px;padding:12px 0;border-top:0;border-bottom:1px solid var(--line);margin-bottom:24px}.side h2{white-space:nowrap;margin:0;font-size:17px}.categories{display:flex;gap:8px;white-space:nowrap;overflow:auto;flex:1;padding:0 0 3px}.categories a{border:1px solid var(--line);border-radius:7px;padding:9px 13px;background:white;color:var(--ink);font-size:14px}.categories a:hover{color:var(--blue);border-color:var(--copper)}.heading{border:0;padding:0;margin-bottom:15px}.heading h2{font-family:Georgia,serif;letter-spacing:-.035em;font-weight:500;font-size:34px}.heading a,.details{color:var(--blue);text-decoration:none;border-bottom:1px solid #a76a3c;width:fit-content}.grid{gap:15px;grid-template-columns:repeat(4,minmax(0,1fr))}.card{border:1px solid var(--line);border-radius:12px;overflow:hidden}.photo{background:#e8edf4}.body{padding:15px 17px;gap:10px}.price{color:var(--blue)}.buy{background:var(--blue);color:white;border-radius:6px}.card:hover{box-shadow:0 6px 22px #19284613}.editorial{margin:32px 0}.editor-grid{gap:13px}.editor-card{border:1px solid var(--line);border-left:3px solid var(--copper);border-radius:7px;color:var(--ink);line-height:1.45;background:white;min-height:72px}.editor-card:hover{color:var(--blue);border-color:var(--copper)}.reading{max-width:880px}.reading h1{font-family:Georgia,serif;font-weight:500;color:var(--ink)}.article-body,.faq,.category-page a{border:1px solid var(--line);border-radius:9px}.article-body{border-top:3px solid var(--copper)}.pagination a{border-radius:6px;border-color:var(--line)}.pagination a[aria-current]{background:var(--blue)}.footer{background:var(--ink);color:#e5edf9;padding:25px 0;border-top:0}.footer a{text-decoration:underline;text-underline-offset:4px}.empty{border-color:var(--line);border-radius:8px}@media(max-width:1000px){.grid{grid-template-columns:repeat(3,minmax(0,1fr))}.nav{gap:13px}.hero-main{padding:30px 26px}.hero-side{margin:18px 18px 18px 0;padding:20px}}@media(max-width:700px){.wrap{padding-inline:15px}.top{gap:9px;min-height:auto}.brand img{width:109px}.nav{gap:16px;width:100%;font-size:14px}.nav a{padding:8px 0}.hero{margin-top:15px;grid-template-columns:1fr;min-height:0;border-radius:13px}.hero-main{padding:25px 20px 21px}.hero h1{font-size:39px}.hero p{margin-bottom:12px}.hero-side{margin:0 12px 12px;padding:15px;gap:10px}.hero-side h2{font-size:18px}.hero-side .quick-links{gap:5px}.hero-side .quick-links a{font-size:13px;padding:5px 8px}.side{display:block;padding:0 0 10px;margin:0 0 18px}.side h2{margin-bottom:7px}.categories a{padding:7px 10px}.grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.body{padding:10px;gap:8px}.heading h2{font-size:25px}.editorial{margin:24px 0}.editor-card{padding:12px;min-height:0}.footer{padding:18px 0}.reading .grid{grid-template-columns:repeat(2,minmax(0,1fr))}}

`;
const guideTopics=[
[[0,1],[6,7],[10,23]],
[[2,3],[4,5,9],[12,13,15]],
[[6,4],[7,5],[3,9]],
[[11,12],[9,7],[19,20]],
[[10,16],[17,15],[18,22]],
[[13,14],[12,15],[17,16]],
[[13,21],[12,15],[7,23]],
[[19,11],[20,7],[12,23]],
[[18,10],[16,17],[22,23]],
[[9,7],[3,10],[11,12]]
];
const guideTitleFaq=[0,3,6,11,16,14,21,19,18,9];
const textMap={};
for(const [lang,rows] of Object.entries(localized)){
 const m={};faqs.forEach((f,i)=>{m[f[0]]=rows[i][0];m[f[1]]=rows[i][1]});
 guides.forEach((g,i)=>{m[g[1]]=rows[guideTitleFaq[i]][0];g[3].split('|').forEach((p,j)=>{m[p]=guideTopics[i][j].map(k=>rows[k][1]).join(lang==='ja'?'':' ')})});
 textMap[lang]=m;
}
function shell(content,title,status=200){const data=JSON.stringify(languages).replaceAll('<','\\u003c');const localizedData=JSON.stringify(textMap).replaceAll('<','\\u003c');return new Response(`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${esc(title)} · HipoBuy</title><meta name="description" content="${esc(title)} — HipoBuy independent catalog and shopping guides."><link rel="icon" href="https://hipobuy.com/static/favicon/32x32.png"><style>${css}${extraCss}</style></head><body><header><div class="wrap top"><a href="/" class="brand"><img src="${logo}" alt="HipoBuy"></a><nav class="nav"><a data-i="0" href="/">Home</a><a data-i="1" href="/catalog/">Catalog</a><a data-i="2" href="/categories/">Categories</a><a data-i="25" href="/faq/">FAQ</a><a data-i="26" href="/guides/">Guides</a></nav><div class="action"><select id="lang" aria-label="Language">${Object.entries(languages).map(([k,v])=>`<option value="${k}">${v[0]}</option>`).join('')}</select><a class="btn" data-i="3" href="https://hipobuy.com/register">Register</a></div></div></header><main class="wrap">${content}</main><footer class="footer"><div class="wrap"><span>HipoBuy · ${label(13)}</span><a href="${origin}">cnfanssp.com</a></div></footer><script>const LANG=${data};const CONTENT=${localizedData};const selector=document.querySelector('#lang');function change(k){if(!LANG[k])k='en';const t=LANG[k][1].split('|');document.documentElement.lang=k;document.querySelectorAll('[data-i]').forEach(e=>e.textContent=t[+e.dataset.i]);document.querySelectorAll('[data-placeholder]').forEach(e=>{e.placeholder=t[+e.dataset.placeholder];e.setAttribute('aria-label',e.placeholder)});document.querySelectorAll('[data-en]').forEach(e=>{e.textContent=k==='zh'?e.dataset.zh:k==='en'?e.dataset.en:CONTENT[k][e.dataset.en];e.lang=k});document.querySelectorAll('[data-product]').forEach(e=>{const name=e.dataset.product;const match=name.match(/^(Jersey|Shoes?|Hoodies?|Sweatshirts?|T-shirts?|Jackets?|Shorts?|Pants|Accessories|Headwear|Electronics|Other Stuff)\\s*[-–]\\s*(\\d+)$/i);let index=match?({jersey:24,shoe:15,shoes:15,hoodie:16,hoodies:16,sweatshirt:16,sweatshirts:16,'t-shirt':17,'t-shirts':17,jacket:18,jackets:18,shorts:19,short:19,pants:19,accessories:20,headwear:21,electronics:22,'other stuff':23})[match[1].toLowerCase()]:null;let translated=k!=='en'&&index!==null&&index!==undefined?t[index]+'-'+match[2]:name;e.textContent=translated;const card=e.closest('.card');const img=card?.querySelector('img');if(img)img.alt=translated});const mainTitle=document.querySelector('main h1');if(mainTitle)document.title=mainTitle.textContent+' · HipoBuy';selector.value=k;selector.setAttribute('aria-label',t[30]);try{localStorage.setItem('hipobuyfashion-store-language',k)}catch{}}selector.addEventListener('change',()=>change(selector.value));let pref='en';try{pref=localStorage.getItem('hipobuyfashion-store-language')||'en'}catch{}change(pref);let anchor=document.getElementById(location.hash.slice(1));if(anchor?.tagName==='DETAILS')anchor.open=true</script></body></html>`,{status,headers:{'content-type':'text/html;charset=utf-8','x-robots-tag':'noindex'}})}
const previewWorker = {async fetch(req){const u=new URL(req.url),path=u.pathname.replace(/\/?$/,'/');const n=Number(u.searchParams.get('page'))||1;let page=Math.max(1,Math.floor(n));
if(path==='/'){const rows=await items();return shell(`<section class="hero"><div class="hero-main"><h1 data-i="4">Find your next favorite.</h1><p data-i="5">Explore the CNFansSP catalog before ordering with HipoBuy.</p><a class="hero-link" data-i="1" href="/catalog/">Catalog</a></div><aside class="hero-side"><h2 data-i="6">Search products</h2>${search()}<div class="quick-links"><a data-i="15" href="${origin}/shoes/">Shoes</a><a data-i="16" href="${origin}/hoodies-sweaters/">Hoodies & sweaters</a><a data-i="24" href="${origin}/Jersey/">Jerseys</a></div></aside></section><div class="layout"><aside class="side"><h2 data-i="2">Categories</h2><nav class="categories">${catalogLinks()}</nav></aside><section class="home-products">${head(8,'/catalog/')}${grid(rows)}</section></div><section class="editorial">${head(25,'/faq/')}${note()}<div class="editor-grid">${faqs.slice(0,3).map(faqCard).join('')}</div></section><section class="editorial">${head(26,'/guides/')}<div class="editor-grid">${guides.slice(0,3).map(articleCard).join('')}</div></section>`,'HipoBuy Spreadsheet')}
if(path==='/catalog/'){const rows=await items(),total=Math.max(1,Math.ceil(rows.length/6));page=Math.min(page,total);return shell(`<section class="reading">${label(1,'h1')}${search()}${grid(rows.slice((page-1)*6,page*6))}${pager(path,page,total)}<a class="details" href="${origin}/AllProducts/" data-i="9">View all</a></section>`,'HipoBuy Catalog')}
if(path==='/categories/')return shell(`<section class="reading">${label(2,'h1')}${search()}<nav class="category-page">${catalogLinks()}</nav></section>`,'HipoBuy Categories');
if(path==='/faq/'){let total=Math.ceil(faqs.length/6);page=Math.min(page,total);return shell(`<section class="reading">${label(25,'h1')}${note()}${faqs.slice((page-1)*6,page*6).map((f,i)=>`<details class="faq" id="faq-${(page-1)*6+i+1}"><summary>${bi(f[0],f[2])}</summary>${bi(f[1],f[3],'p')}${source(f[4])}</details>`).join('')}${pager(path,page,total)}</section>`,'HipoBuy FAQ')}
if(path==='/guides/'){let total=Math.ceil(guides.length/5);page=Math.min(page,total);return shell(`<section class="reading">${label(26,'h1')}${note()}<div class="editor-grid">${guides.slice((page-1)*5,page*5).map(articleCard).join('')}</div>${pager(path,page,total)}</section>`,'HipoBuy Shopping Guides')}
const g=guides.find(g=>path==='/guides/'+g[0]+'/');if(g)return shell(`<article class="reading"><a href="/guides/" class="details" data-i="26">Guides</a>${bi(g[1],g[2],'h1')}${note()}<div class="article-body">${g[3].split('|').map((p,i)=>bi(p,g[4].split('|')[i],'p')).join('')}${source(g[5])}</div></article>`,g[1]);
return shell(`<section class="reading"><h1>404</h1><a class="btn" data-i="0" href="/">Home</a></section>`,'404',404)
}};

const SITE='https://hipobuyfashion.store';
const paths=['/','/catalog/','/categories/','/faq/','/faq/?page=2','/faq/?page=3','/faq/?page=4','/guides/','/guides/?page=2',...guides.map(g=>'/guides/'+g[0]+'/')];
export default {async fetch(req,env={}) {
  const u=new URL(req.url);
  if(u.pathname==='/robots.txt')return new Response('User-agent: *\nAllow: /\nSitemap: '+SITE+'/sitemap.xml\n',{headers:{'content-type':'text/plain;charset=utf-8'}});
  if(u.pathname==='/sitemap.xml')return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+paths.map(p=>'<url><loc>'+SITE+p+'</loc></url>').join('')+'</urlset>',{headers:{'content-type':'application/xml;charset=utf-8'}});
  const r=await previewWorker.fetch(req);let h=new Headers(r.headers), html=await r.text();
  if(r.status===200){
    const path=u.pathname.replace(/\/?$/,'/');
    const maxPage=path==='/faq/'?4:path==='/guides/'?2:path==='/catalog/'?3:1;
    const page=Math.min(maxPage,Math.max(1,Math.floor(Number(u.searchParams.get('page'))||1)));
    const canonical=SITE+path+(page>1?'?page='+page:'');
    h.delete('x-robots-tag');
    html=html.replace('<meta name="robots" content="noindex">','<meta name="robots" content="index,follow"><link rel="canonical" href="'+canonical+'">');
    const id=env.GA_MEASUREMENT_ID;
    if(typeof id==='string'&&/^G-[A-Z0-9]+$/.test(id))html=html.replace('</head>','<script async src="https://www.googletagmanager.com/gtag/js?id='+id+'"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","'+id+'");</script></head>');
  }
  return new Response(html,{status:r.status,headers:h});
}};
