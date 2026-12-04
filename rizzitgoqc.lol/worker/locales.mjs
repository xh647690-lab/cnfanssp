export const chromeText = {
  en: ['RizzitGO Spreadsheet','Frequently asked questions','Language','Pages','Page','How it works','Sources','Related guides'],
  zh: ['RizzitGO 好物清单','常见问题','语言','分页','第 % 页','购买流程','参考资料','相关指南'],
  es: ['Lista de productos RizzitGO','Preguntas frecuentes','Idioma','Páginas','Página','Cómo funciona','Fuentes','Guías relacionadas'],
  de: ['RizzitGO-Produktliste','Häufige Fragen','Sprache','Seiten','Seite','So funktioniert es','Quellen','Weitere Ratgeber'],
  fr: ['Liste de produits RizzitGO','Questions fréquentes','Langue','Pages','Page','Fonctionnement','Sources','Guides associés']
};

const categoryNames = {
  'Shoes':['鞋类','Calzado','Schuhe','Chaussures'],
  'Sweatshirts':['卫衣','Sudaderas','Sweatshirts','Sweats'],
  'Hoodies/Sweaters':['连帽衫和毛衣','Sudaderas y jerséis','Hoodies und Pullover','Sweats à capuche et pulls'],
  'T-Shirts':['T 恤','Camisetas','T-Shirts','T-shirts'],
  'Jackets':['夹克','Chaquetas','Jacken','Vestes'],
  'Pants/Shorts':['长裤和短裤','Pantalones y shorts','Hosen und Shorts','Pantalons et shorts'],
  'Headwear':['帽饰','Gorras y sombreros','Kopfbedeckungen','Casquettes et chapeaux'],
  'Accessories':['配饰','Accesorios','Accessoires','Accessoires'],
  'Short Sets':['短裤套装','Conjuntos de shorts','Shorts-Sets','Ensembles avec short'],
  'Electronics':['电子产品','Electrónica','Elektronik','Électronique'],
  'Other Stuff':['其他商品','Otros productos','Weitere Artikel','Autres articles'],
  'Jersey':['球衣','Camisetas deportivas','Trikots','Maillots']
};
export const localeOrder = ['zh','es','de','fr'];
export const categoryLabel = (name, locale) => categoryNames[name]?.[localeOrder.indexOf(locale)] ?? name;

export const faqTranslations = {
  zh: [
    ["RizzitGO 好物清单在哪里搜索？",'输入商品名称或品类，搜索结果将在 CNFansSP 打开。'],
    ["在哪里找 RizzitGO 球衣、运动鞋和夹克？",'链接打开 CNFansSP 上对应的分类。要看全部商品，请打开商品目录。'],
    ["商品详情里的卖家原链接在哪里？",'卡片链接到 CNFansSP 原始详情页，可查看图集及卖家链接。'],
    ["这份清单是 RizzitGO 官方代购平台吗？","这是使用 CNFansSP 数据的独立目录。账户、支付和仓库包裹由 RizzitGO 官方站处理。"],
    ["目录商品图和 RizzitGO 到仓照片一样吗？",'目录使用 CNFansSP 的图片。完整图集请查看主站详情。'],
    ["能用公开 QC 图确认收到的尺码吗？","公开 QC 只提供参考。看图中是否标明规格和测量位置，发货前以自己订单的仓库照片核对。"],
    ["在哪里注册 RizzitGO？",'点页首的注册链接，按 RizzitGO 官方页面提示操作。'],
    ["怎样用淘宝、1688 或微店链接下单？",'从 CNFansSP 详情复制完整商品网址，粘贴到代购平台搜索框，确认导入商品后再下单。'],
    ["Jersey-60 的微店商品编号是多少？",'微店商品编号为 7632511460。主站详情路径以 6667.html 结尾。'],
    ["能用微店 itemID 核对商品吗？","打开微店原链接检查网址里的 itemID。本站名称和分类搜索会打开 CNFansSP，已有编号时用卖家原链接核对。"],
    ["导入 RizzitGO 后怎么确认是同一商品？",'对照主站详情和卖家页面，核对商品名、卖家链接、选项和图集。'],
    ["清单链接失效或打开别的商品怎么办？",'卖家可能下架或调整款式。请先打开源链接并核对商品编号。'],
    ["RizzitGO 付款前在哪里核对尺码、颜色和数量？",'在代购商品页选择当前可用的规格，再从订单摘要核对尺码、颜色和数量。'],
    ["球衣和卫衣的卖家尺码表怎么看？",'拿一件合身的衣服按相同位置测量，检查单位，以及表格写的是平铺宽度还是围度。'],
    ["好物清单价格包含 RizzitGO 国际运费吗？",'结账时查商品金额和国内运费。国际运费按包裹另行计算。'],
    ["下单前如何估算 RizzitGO 运费？","在官方运费计算器输入目的地、预计打包实重和尺寸，比较同一个包裹可用的线路。打包后再核最终报价。"],
    ["在哪里看订单的 RizzitGO QC 照片？",'商品到仓后，打开 RizzitGO 的仓库订单查看该商品可用照片。'],
    ["RizzitGO 质检照片要检查什么？",'按下单选项检查数量、标签、颜色和尺寸。照片有疑问时先询问，再确认发货。'],
    ["已到仓的商品可以合箱吗？",'查看已到仓商品，在创建包裹时比较系统允许的组合。'],
    ["在哪里查 RizzitGO 包裹追踪号？","卖家到仓查商品订单，国际段查包裹记录。转交本地承运商后，若页面提供了新号码就用它追踪。"],
    ["到仓照片显示发错款或尺码怎么办？",'核对实物标签和订单记录，趁商品还在仓库时通过订单联系 RizzitGO。'],
    ["怎么验证 RizzitGO 优惠券是否可用？",'打开账户内的优惠券，查看相应结账环节的使用资格、有效期和优惠额。']
  ],
  es: [
    ["¿Dónde busco en la lista de RizzitGO?",'Escribe el nombre o la categoría. Los resultados se abren en CNFansSP.'],
    ["¿Dónde encuentro camisetas deportivas, zapatillas y chaquetas?",'Abren la colección correspondiente de CNFansSP. Entra en el catálogo para ver todos los productos.'],
    ["¿Dónde está el enlace original del vendedor?",'Abre la ficha original en CNFansSP, con su galería y el enlace del vendedor.'],
    ["¿Es esta lista el agente oficial RizzitGO?","Es un catálogo independiente que utiliza CNFansSP. La cuenta, el pago y el almacén se gestionan en RizzitGO."],
    ["¿Son iguales las fotos del catálogo y del almacén RizzitGO?",'El catálogo usa imágenes de CNFansSP. La ficha original contiene la galería completa.'],
    ["¿Las fotos públicas de QC confirman la talla que recibiré?","Las fotos públicas son una referencia. Mira la variante y los puntos de medida, y comprueba las fotos de tu propio pedido antes de enviarlo."],
    ["¿Dónde creo mi cuenta de RizzitGO?",'Usa el enlace de registro de la cabecera y sigue las instrucciones del sitio oficial.'],
    ["¿Cómo uso enlaces de Taobao, 1688 o Weidian?",'Copia la URL completa de la ficha de CNFansSP, pégala en el buscador del agente y comprueba el resultado antes de pedir.'],
    ["¿Cuál es el identificador de Weidian de Jersey-60?",'En Weidian es 7632511460. La ficha de CNFansSP termina en 6667.html.'],
    ["¿Puedo verificar el producto con el itemID de Weidian?","Comprueba itemID en la URL original de Weidian. Esta lista envía las búsquedas por nombre y categoría a CNFansSP. Para una coincidencia exacta, verifica el enlace vendedor."],
    ["¿Cómo compruebo la ficha importada en RizzitGO?",'Contrasta nombre, vendedor, variante y galería con la ficha de CNFansSP y la oferta original.'],
    ["¿Qué hago si el enlace está caído o abre otro producto?",'El vendedor puede retirar la oferta o cambiar variantes. Comprueba la URL original y el identificador.'],
    ["¿Dónde confirmo talla, color y cantidad antes de pagar?",'Selecciona la variante en el agente y revisa talla, color y cantidad en el resumen.'],
    ["¿Cómo leo la tabla de tallas de una camiseta o sudadera?",'Mide una prenda que te quede bien en los mismos puntos. Comprueba unidades y si se indica ancho en plano o contorno.'],
    ["¿El precio de la lista incluye el envío internacional de RizzitGO?",'Revisa el precio y el transporte dentro de China al pagar. El envío internacional se calcula aparte por paquete.'],
    ["¿Cómo estimo el envío de RizzitGO antes de comprar?","Introduce destino, peso y dimensiones estimados en la calculadora oficial. Compara rutas del mismo paquete y consulta el precio final tras el embalaje."],
    ["¿Dónde veo las fotos de control de mi pedido RizzitGO?",'Tras la llegada, abre el pedido en el almacén de RizzitGO y consulta sus fotos disponibles.'],
    ["¿Qué debo comprobar en las fotos de QC de RizzitGO?",'Compara cantidad, etiqueta, color y medidas con tu selección. Consulta las dudas antes de autorizar el envío.'],
    ["¿Puedo consolidar varios artículos del almacén?",'Al crear el paquete, compara las combinaciones permitidas de artículos que ya están en el almacén.'],
    ["¿Dónde está mi número de seguimiento RizzitGO?","Consulta el pedido para la entrega al almacén y el registro del paquete para el envío internacional. Usa el nuevo número local si aparece."],
    ["¿Qué hago si el almacén muestra una variante o talla incorrecta?",'Compara etiqueta y pedido. Contacta con RizzitGO desde el pedido mientras el artículo esté en el almacén.'],
    ["¿Cómo verifico si funciona un cupón RizzitGO?",'Abre el cupón en tu cuenta y comprueba sus condiciones, caducidad y descuento en el pago correspondiente.']
  ],
  de: [
    ["Wo suche ich in der RizzitGO-Produktliste?",'Gib den Produktnamen oder die Kategorie ein. Die Ergebnisse öffnen sich bei CNFansSP.'],
    ["Wo finde ich Trikots, Sneaker und Jacken?",'Sie öffnen die passende Sammlung bei CNFansSP. Im Katalog findest du alle Produkte.'],
    ["Wo steht der ursprüngliche Verkäuferlink?",'Sie öffnet die Originalseite bei CNFansSP mit Galerie und Verkäuferlink.'],
    ["Ist diese Liste der offizielle Einkaufsagent RizzitGO?","Dies ist ein unabhängiger Katalog auf Basis von CNFansSP. Konto, Zahlung und Lager laufen über RizzitGO."],
    ["Sind Katalogfotos und RizzitGO-Lagerfotos gleich?",'Aus dem CNFansSP-Katalog. Die vollständige Galerie findest du auf der Produktseite.'],
    ["Bestätigen öffentliche QC-Fotos die Größe meiner Ware?","Öffentliche Fotos dienen als Orientierung. Prüfe die abgebildete Variante und Messpunkte. Vergleiche vor dem Versand die Fotos deiner Bestellung."],
    ["Wo registriere ich mich bei RizzitGO?",'Nutze den Registrierungslink oben und folge den Hinweisen auf der offiziellen Seite.'],
    ["Wie nutze ich Links von Taobao, 1688 und Weidian?",'Kopiere die vollständige URL aus der CNFansSP-Produktseite in die Suche des Agenten und kontrolliere das Ergebnis.'],
    ["Welche Weidian-Artikelnummer hat Jersey-60?",'Die Weidian-Artikelnummer lautet 7632511460. Die CNFansSP-Adresse endet auf 6667.html.'],
    ["Wie prüfe ich ein Produkt über die Weidian-itemID?","Prüfe itemID im ursprünglichen Weidian-Link. Namens- und Kategoriesuchen führen zu CNFansSP. Für einen exakten Treffer prüfe den Verkäuferlink."],
    ["Wie prüfe ich das importierte Angebot in RizzitGO?",'Vergleiche Titel, Verkäuferlink, Variante und Fotos mit CNFansSP und dem Originalangebot.'],
    ["Was tun bei defektem Link oder falschem Artikel?",'Der Verkäufer kann das Angebot entfernen oder Varianten ändern. Prüfe den Originallink und die Artikelnummer.'],
    ["Wo prüfe ich Größe, Farbe und Menge vor dem Bezahlen?",'Wähle die Variante beim Agenten und kontrolliere Größe, Farbe und Menge in der Bestellübersicht.'],
    ["Wie lese ich die Größentabelle für Trikots und Hoodies?",'Miss ein passendes Kleidungsstück an denselben Stellen. Prüfe Einheit und ob die Tabelle flache Breite oder Umfang angibt.'],
    ["Enthält der Listenpreis internationalen RizzitGO-Versand?",'Prüfe beim Bezahlen Artikelpreis und Inlandsversand. Internationaler Versand wird je Paket separat berechnet.'],
    ["Wie schätze ich RizzitGO-Versandkosten vor dem Kauf?","Gib Ziel, geschätztes Packgewicht und Maße im offiziellen Rechner ein. Vergleiche Routen für dasselbe Paket und prüfe nach dem Packen den Endpreis."],
    ["Wo sehe ich QC-Fotos zu meiner RizzitGO-Bestellung?",'Öffne nach dem Wareneingang die Bestellung im RizzitGO-Lager und prüfe die verfügbaren Fotos.'],
    ["Was prüfe ich auf RizzitGO-QC-Fotos?",'Vergleiche Menge, Etiketten, Farbe und Maße mit deiner Bestellung. Kläre offene Fragen vor dem Versand.'],
    ["Kann ich Lagerartikel zu einem Paket zusammenlegen?",'Vergleiche beim Erstellen des Pakets die zulässigen Kombinationen verfügbarer Lagerartikel.'],
    ["Wo finde ich meine RizzitGO-Sendungsnummer?","Nutze die Artikelbestellung für den Weg zum Lager und den Paketeintrag für den internationalen Abschnitt. Verwende eine neue lokale Nummer, falls sie angezeigt wird."],
    ["Was tun, wenn das Lagerfoto die falsche Variante zeigt?",'Vergleiche Etikett und Bestellung. Kontaktiere RizzitGO über die Bestellung, solange die Ware im Lager ist.'],
    ["Wie prüfe ich einen RizzitGO-Gutschein?",'Öffne ihn im Konto und prüfe Voraussetzungen, Ablaufdatum und Abzug im entsprechenden Bezahlvorgang.']
  ],
  fr: [
    ["Où chercher dans la liste RizzitGO ?",'Saisissez son nom ou sa catégorie. Les résultats s’ouvrent sur CNFansSP.'],
    ["Où trouver des maillots, baskets et vestes ?",'Elles ouvrent la collection correspondante sur CNFansSP. Le catalogue regroupe tous les produits.'],
    ["Où trouver le lien vendeur d’origine ?",'Elle ouvre la fiche d’origine sur CNFansSP, avec la galerie et le lien du vendeur.'],
    ["Cette liste est-elle l’agent officiel RizzitGO ?","Ce catalogue indépendant utilise CNFansSP. Le compte, les paiements et les articles à l’entrepôt sont gérés sur RizzitGO."],
    ["Les photos du catalogue sont-elles celles de l’entrepôt RizzitGO ?",'Le catalogue utilise les images de CNFansSP. La galerie complète figure sur la fiche.'],
    ["Les photos QC publiques confirment-elles la taille reçue ?","Les photos publiques donnent un repère. Vérifiez la variante et les points de mesure, puis consultez les photos de votre propre commande avant expédition."],
    ["Où créer un compte RizzitGO ?",'Utilisez le lien d’inscription dans l’en-tête et suivez les indications du site officiel.'],
    ["Comment utiliser un lien Taobao, 1688 ou Weidian ?",'Copiez l’URL complète depuis CNFansSP, collez-la dans la recherche de l’agent et vérifiez le résultat avant de commander.'],
    ["Quel est l’identifiant Weidian de Jersey-60 ?",'Sur Weidian, il s’agit de 7632511460. La fiche CNFansSP se termine par 6667.html.'],
    ["Comment vérifier un produit par son itemID Weidian ?","Vérifiez itemID dans l’URL Weidian d’origine. Les recherches par nom et catégorie ouvrent CNFansSP. Pour une correspondance exacte, vérifiez le lien vendeur."],
    ["Comment vérifier la fiche importée dans RizzitGO ?",'Comparez le titre, le lien vendeur, la variante et les photos avec CNFansSP et l’annonce d’origine.'],
    ["Que faire si un lien ne répond plus ou ouvre le mauvais produit ?",'Le vendeur peut retirer l’annonce ou modifier ses variantes. Vérifiez la source et l’identifiant de l’article.'],
    ["Où vérifier taille, couleur et quantité avant paiement ?",'Choisissez la variante auprès de l’agent, puis vérifiez taille, couleur et quantité dans le récapitulatif.'],
    ["Comment lire le tableau des tailles d’un maillot ou d’un sweat ?",'Mesurez un vêtement qui vous va aux mêmes endroits. Vérifiez les unités et la différence entre largeur à plat et tour.'],
    ["Le prix de la liste inclut-il le port international RizzitGO ?",'Vérifiez le prix et la livraison intérieure au paiement. L’expédition internationale est calculée séparément pour le colis.'],
    ["Comment estimer les frais RizzitGO avant de commander ?","Saisissez destination, poids estimé et dimensions dans le calculateur officiel. Comparez les itinéraires pour le même colis puis vérifiez le devis final après emballage."],
    ["Où voir les photos de ma commande RizzitGO ?",'Après réception, ouvrez la commande dans l’entrepôt RizzitGO et consultez les photos disponibles.'],
    ["Que contrôler sur les photos QC de RizzitGO ?",'Comparez quantité, étiquettes, couleur et mesures à votre choix. Éclaircissez tout doute avant expédition.'],
    ["Puis-je consolider plusieurs articles de l’entrepôt ?",'Lors de la création du colis, comparez les combinaisons autorisées parmi les articles déjà à l’entrepôt.'],
    ["Où trouver mon numéro de suivi RizzitGO ?","Consultez la commande pour la livraison à l’entrepôt et la fiche colis pour le trajet international. Utilisez le nouveau numéro local si le transporteur en fournit un."],
    ["Que faire si la photo montre une variante ou une taille incorrecte ?",'Comparez l’étiquette à la commande et contactez RizzitGO depuis celle-ci tant que le produit est à l’entrepôt.'],
    ["Comment vérifier un coupon RizzitGO ?",'Ouvrez-le dans votre compte et vérifiez les conditions, la date d’expiration et la remise au paiement concerné.']
  ]
};

export const articleText = {
  spreadsheet: {
    en:['Build a shortlist you can verify','Start with a category on CNFansSP and open each promising product in a separate tab. For each candidate, keep the detail link, full seller URL, intended size and color, and the date you checked availability. These fields distinguish products that share a catalog title.','Make one shortlist entry for Jersey-60','Save the CNFansSP detail ending in 6667.html alongside the Weidian link containing itemID=7632511460. If a variant disappears later, revisit the seller page and compare alternatives using their own item IDs.'],
    zh:['RizzitGO 好物清单怎么用？从分类找到卖家原链接','从 CNFansSP 分类打开候选商品，把详情链接、卖家完整网址、目标颜色和尺码以及核对日期放在同一条记录里。这样即使两张商品卡标题相似，也能回到各自的卖家页面核对。','以 Jersey-60 为例','把结尾为 6667.html 的主站详情与含有 itemID=7632511460 的微店链接一起保存。规格下架时，回源核对，给替代商品单独记录卖家编号。'],
    es:['Cómo usar la lista RizzitGO para encontrar el enlace del vendedor','Abre los candidatos desde una categoría de CNFansSP. Guarda juntos la ficha, la URL completa del vendedor, la talla, el color y la fecha de consulta. Así podrás distinguir anuncios con nombres parecidos.','Ejemplo con Jersey-60','Guarda la ficha que termina en 6667.html junto al enlace de Weidian con itemID=7632511460. Si desaparece la variante, verifica la página original y registra cada alternativa con su propio identificador.'],
    de:['RizzitGO-Produktliste nutzen und den Verkäuferlink finden','Öffne passende Artikel in einer CNFansSP-Kategorie. Speichere Produktseite, vollständige Verkäufer-URL, Größe, Farbe und Datum gemeinsam. So kannst du ähnlich benannte Angebote unterscheiden.','Beispiel Jersey-60','Speichere die Seite mit der Endung 6667.html zusammen mit dem Weidian-Link mit itemID=7632511460. Ist die Variante später weg, prüfe die Originalseite und notiere die eigene Nummer jedes Ersatzangebots.'],
    fr:['Utiliser la liste RizzitGO pour retrouver le lien vendeur','Ouvrez les produits depuis une catégorie CNFansSP. Notez ensemble la fiche, l’URL complète du vendeur, la taille, la couleur et la date de vérification. Vous pourrez distinguer deux annonces au nom similaire.','Exemple avec Jersey-60','Gardez la fiche qui se termine par 6667.html et le lien Weidian contenant itemID=7632511460. Si l’option disparaît, vérifiez l’annonce et notez séparément l’identifiant de chaque alternative.']
  },
  'weidian-links': {
    en:['Identify the listing before you pick a variant','For a Weidian link, open the original product page and read the itemID query parameter. Copy the full URL into RizzitGO. Use the seller shown on the source page and the selected option to check that the import leads to the listing you intended.','Two numbers identify two different pages','For Jersey-60, 6667 is part of the CNFansSP path and 7632511460 is the Weidian item ID. If a shared link redirects, follow it and copy the URL of the resulting product page. A matching title is insufficient when the seller or variant differs.'],
    zh:['RizzitGO 微店链接怎么核对？看 itemID 和商品规格','打开微店原始商品页面，读取网址里的 itemID 参数。把完整网址粘贴到 RizzitGO，对照源页面的卖家和颜色尺码，确认导入的是同一款。','Jersey-60 的两个编号','6667 是 CNFansSP 详情路径的一部分，7632511460 才是微店商品编号。分享链接发生跳转时，打开最终商品页再复制。即使标题一致，卖家或规格对不上也要先核实。'],
    es:['Cómo verificar un enlace de Weidian en RizzitGO','Abre el producto original y lee el parámetro itemID. Importa la URL completa en RizzitGO y compara el vendedor, el color y la talla con el anuncio de origen.','Los dos números de Jersey-60','6667 pertenece a la ficha de CNFansSP y 7632511460 identifica el artículo de Weidian. Si el enlace compartido redirige, copia la URL de la ficha final. Si cambia el vendedor o la variante, verifica la oferta antes de pagar.'],
    de:['Weidian-Link in RizzitGO prüfen','Öffne die Originalseite bei Weidian und lies den Parameter itemID ab. Füge die vollständige URL in RizzitGO ein und vergleiche Verkäufer, Farbe und Größe mit dem Originalangebot.','Zwei Nummern bei Jersey-60','6667 gehört zum Pfad bei CNFansSP und 7632511460 ist die Weidian-Artikelnummer. Folge bei einem Kurzlink der Weiterleitung und kopiere die endgültige Produkt-URL. Prüfe Abweichungen beim Verkäufer oder bei der Variante vor dem Bezahlen.'],
    fr:['Vérifier un lien Weidian dans RizzitGO','Ouvrez le produit sur Weidian et relevez le paramètre itemID. Collez l’URL complète dans RizzitGO, puis comparez le vendeur, la couleur et la taille à l’annonce d’origine.','Deux numéros pour Jersey-60','6667 fait partie du chemin CNFansSP, tandis que 7632511460 identifie le produit sur Weidian. Si un lien partagé redirige, copiez l’URL de la fiche finale. En cas d’écart de vendeur ou de variante, vérifiez avant de payer.']
  },
  'first-order': {
    en:['What to check at each payment','Paste the seller URL into RizzitGO and identify the exact variant. The item order covers your selected merchandise and any domestic delivery displayed at checkout. Keep the order record so you can reconcile it with what the warehouse receives.','Walk through a one-item order','For one jersey, record seller, color, size and quantity before paying. At receipt, compare the label and photos with that record. When you create the international parcel, verify destination, route and final price. An item order number and a parcel number are useful at different stages.'],
    zh:['RizzitGO 第一次下单：商品付款、入仓和国际包裹','在 RizzitGO 粘贴完整卖家网址并选择规格。商品订单里核对数量、商品金额和页面显示的中国境内运费，保留订单记录，收货后据此检查仓库照片。','用一件球衣走一遍','付款前记下卖家、颜色、尺码和数量。到仓后对照标签和照片。创建国际包裹时再确认地址、线路和最终报价，分别保留商品订单号与包裹号。'],
    es:['Primera compra en RizzitGO: pedido, almacén y envío','Pega la URL del vendedor, elige la variante y comprueba cantidad, precio y cualquier entrega nacional que aparezca en el pago. Guarda el pedido para comprobar lo que reciba el almacén.','Ejemplo con una camiseta','Antes de pagar, apunta vendedor, color, talla y cantidad. Al llegar, revisa la etiqueta y las fotos. Al crear el paquete internacional, verifica destino, ruta y precio final. Conserva los números de pedido y de paquete.'],
    de:['Erste RizzitGO-Bestellung: Einkauf, Lager und Versand','Füge die Verkäufer-URL ein und wähle die Variante. Prüfe Menge, Artikelpreis und angezeigte Inlandslieferung beim Bezahlen. Hebe den Bestellnachweis für den Wareneingang auf.','Beispiel mit einem Trikot','Notiere vor dem Bezahlen Verkäufer, Farbe, Größe und Menge. Prüfe im Lager Etikett und Fotos. Kontrolliere beim internationalen Paket Ziel, Versandweg und Endpreis. Speichere Bestellnummer und Paketnummer getrennt.'],
    fr:['Première commande RizzitGO : achat, entrepôt et colis','Collez l’adresse du vendeur, choisissez la variante et vérifiez quantité, prix et livraison intérieure affichée au paiement. Gardez la commande pour contrôler ce que reçoit l’entrepôt.','Exemple avec un maillot','Avant de payer, notez vendeur, couleur, taille et quantité. Comparez ensuite les photos et l’étiquette. À la création du colis international, confirmez destination, itinéraire et prix final. Conservez les deux références.']
  },
  'qc-photos': {
    en:['Turn warehouse photos into a decision','Open the order and write down its variant and quantity. Inspect the label and overview first. For detail checks, read the measurement from the same endpoints as the size chart and look for consistent evidence across multiple angles.','Ask for an image that resolves the discrepancy','If the photo shows the shirt but hides its size label, ask for a close-up of that label on the identified item. If width is the issue, request a flat armpit-to-armpit photo with both tape endpoints visible. Resolve the difference while the item is in the warehouse.'],
    zh:['RizzitGO QC 照片怎么检查？按标签、数量和尺寸核对','先打开原订单记录规格和数量，再看商品全景与标签。核尺寸时，检查卷尺起点和终点与卖家尺码表是否相同。颜色有疑问时，可结合多个角度看。','补拍要求写清楚','如果衣服全景遮住尺码标，按订单指出哪件商品并请拍标签特写。要核胸宽，就请平铺拍两侧腋下和卷尺读数。趁商品还在仓库时确认差异。'],
    es:['Cómo revisar fotos de control en RizzitGO','Consulta variante y cantidad en el pedido. Revisa primero etiqueta y vista general. Para una medida, comprueba que la cinta parte y termina en los mismos puntos que indica la tabla del vendedor.','Pide una foto que aclare la duda','Si falta la talla, identifica el artículo y pide un primer plano de la etiqueta. Si dudas del ancho, pide una foto en plano de axila a axila que muestre ambos extremos de la cinta. Resuelve la diferencia antes del envío.'],
    de:['QC-Fotos bei RizzitGO prüfen','Notiere Variante und Menge aus der Bestellung. Prüfe Etikett und Gesamtansicht. Bei Maßfotos müssen Anfangs- und Endpunkt des Maßbands zur Größentabelle passen. Nutze bei unklarer Farbe mehrere Ansichten.','Gezielt ein weiteres Foto anfragen','Ist die Größe verdeckt, nenne den Artikel und bitte um ein Detailfoto des Etiketts. Für die Brustbreite bitte um ein flaches Foto von Achsel zu Achsel mit beiden Maßbandenden. Kläre den Unterschied vor dem Versand.'],
    fr:['Contrôler les photos d’entrepôt sur RizzitGO','Reprenez la variante et la quantité de la commande. Examinez d’abord l’étiquette et la vue d’ensemble. Pour une mesure, alignez les deux extrémités du ruban avec les points du tableau vendeur.','Demander la photo qui lève le doute','Si la taille est masquée, identifiez l’article et demandez un gros plan de l’étiquette. Pour la largeur de poitrine, demandez une photo à plat d’aisselle à aisselle montrant les deux extrémités du ruban. Vérifiez avant l’expédition.']
  },
  'shipping-cost': {
    en:['Compare the price of the same packed parcel','Use the official RizzitGO freight calculator with the destination, packed dimensions and scale weight. Compare offers that accept the same parcel. Check each route for its billing basis, size restrictions and final warehouse quote.','Compare a box and a smaller packing option','As an illustration, compare a 2 kg parcel measuring 35 × 25 × 20 cm with one measuring 35 × 25 × 12 cm. The smaller height can affect a dimension-based quote. If you change packing, compare the new measurements and any packing fees before choosing.'],
    zh:['RizzitGO 国际运费怎么算？用同一个包裹比较线路','用官方运费计算器输入目的地、打包后长宽高和实重。只比较能承运该包裹的线路，分别看计费重量依据、尺寸限制，并对照仓库打包后的最终报价。','用两种包装尺寸试算','假设包裹实重 2 公斤，比较 35 × 25 × 20 厘米和 35 × 25 × 12 厘米。按体积计费的线路可能给出不同报价。换包装后还要把新报价和包装服务费一起比较。'],
    es:['Coste de envío de RizzitGO: compara rutas con el mismo paquete','Introduce destino, dimensiones exteriores y peso real en la calculadora oficial. Compara las rutas que admiten ese paquete y verifica su criterio de cobro, límites y presupuesto final del almacén.','Ejemplo con dos embalajes','Para un paquete de 2 kg, compara 35 × 25 × 20 cm con 35 × 25 × 12 cm. Una ruta que cobre según dimensiones puede dar otro importe. Si cambias el embalaje, compara también el coste del servicio.'],
    de:['RizzitGO-Versandkosten für dasselbe Paket vergleichen','Gib Ziel, Außenmaße und Waagengewicht im offiziellen Rechner ein. Vergleiche nur geeignete Routen und prüfe Abrechnungsgewicht, Größenlimits und den endgültigen Lagerpreis.','Beispiel mit zwei Packmaßen','Vergleiche bei 2 kg die Maße 35 × 25 × 20 cm und 35 × 25 × 12 cm. Bei einer Abrechnung nach Abmessungen kann sich der Preis ändern. Berücksichtige auch etwaige Kosten der neuen Verpackung.'],
    fr:['Frais de port RizzitGO : comparer le même colis','Utilisez le calculateur officiel avec la destination, les dimensions extérieures et le poids réel. Comparez les itinéraires compatibles et vérifiez le mode de facturation, les limites et le devis final de l’entrepôt.','Exemple avec deux emballages','Pour 2 kg, comparez 35 × 25 × 20 cm à 35 × 25 × 12 cm. Un service qui facture selon les dimensions peut afficher un autre tarif. Si vous changez d’emballage, ajoutez les éventuels frais de préparation.']
  },
  'size-chart': {
    en:['Match the chart’s measuring method','Check that the seller chart belongs to your variant. Lay a garment you own flat without pulling it, then measure the same points. Distinguish garment measurements from body recommendations and confirm whether the chart reports width or circumference.','Work through a chest-width example','A well-fitting top measures 54 cm flat at the chest. Compare it first with a column labeled flat width. Only compare 108 cm with a circumference field if the seller confirms that it represents twice the same garment width. For uncertain sizing, ask for that exact measurement at the warehouse.'],
    zh:['RizzitGO 尺码怎么选？按卖家尺码表量一件合身衣服','先确认尺码表对应所选款式。把一件合身衣服自然平铺，用相同测量点量。分清人体推荐尺寸与成衣实测尺寸，再看表格写的是平铺宽度还是围度。','用 54 厘米胸宽做对照','如果合身衣服平铺胸宽为 54 厘米，优先比较尺码表的平铺胸宽一栏。只有确认卖家围度指同一处成衣宽度的两倍，才用 108 厘米对应比较。到仓后可请按相同位置补拍。'],
    es:['Tallas en RizzitGO: mide una prenda que te quede bien','Usa la tabla de la variante elegida. Extiende una prenda sin estirarla y mide en los mismos puntos. Distingue medidas de la prenda, recomendaciones corporales, anchura plana y contorno.','Ejemplo con 54 cm de pecho en plano','Compara 54 cm con la columna de anchura plana. Usa 108 cm en la columna de contorno solo si el vendedor confirma que corresponde al doble de esa misma anchura. Solicita esa medida exacta en el almacén si hay dudas.'],
    de:['RizzitGO-Größen anhand eines passenden Kleidungsstücks wählen','Nimm die Tabelle der gewählten Variante und miss ein passendes Stück flach und ohne Zug an denselben Punkten. Unterscheide Körperempfehlungen, Kleidungsmaße, flache Breite und Umfang.','Beispiel mit 54 cm Brustbreite','Vergleiche 54 cm zuerst mit der Spalte für flache Breite. Nutze 108 cm beim Umfang nur, wenn der Verkäufer das Doppelte derselben Kleidungsbreite meint. Bitte bei Bedarf im Lager um genau dieses Maß.'],
    fr:['Choisir sa taille RizzitGO avec un vêtement de référence','Vérifiez que le tableau correspond à la variante. Posez à plat un vêtement qui vous va et mesurez-le sans tirer, selon les mêmes repères. Distinguez mesures du vêtement, repères corporels, largeur et tour.','Exemple avec une poitrine à 54 cm à plat','Comparez d’abord 54 cm à la colonne de largeur. Utilisez 108 cm pour le tour uniquement si le vendeur confirme qu’il s’agit du double de la même mesure. En cas de doute, demandez cette mesure à l’entrepôt.']
  },
  'catalog-search': {
    en:['Choose a search based on what you already know','Use a category link when you only know the type. For candidates with similar names, open their detail cards and compare the seller links. When you already have a marketplace ID, verify it in the source link on the product detail.','Try a name search and an exact match','Search for jersey to discover options, then open Jersey-60 and compare the itemID in its link. If your target is 7632511460, another jersey with the same color can still have a different seller ID. Keep one verified source link per candidate.'],
    zh:['RizzitGO 商品怎么找？按分类发现，按卖家编号核对','只知道品类时先打开 CNFansSP 对应分类。名称相似的候选商品可逐个打开详情比较卖家链接。已有平台编号时，直接核对详情页源链接里的编号。','从 jersey 搜到指定微店商品','先用 jersey 找到候选，再打开 Jersey-60，检查链接里的 itemID。目标若是 7632511460，同色的另一条结果也可能有不同编号。每个候选保留各自核实过的卖家链接。'],
    es:['RizzitGO: buscar por categoría o verificar el identificador exacto','Abre una categoría de CNFansSP si solo conoces el tipo. Compara los enlaces de los vendedores cuando dos fichas tienen nombres parecidos. Si ya conoces el identificador, compruébalo en el enlace de origen.','Ensayo con jersey y Jersey-60','Busca jersey para descubrir opciones. Abre Jersey-60 y revisa itemID. Si buscas 7632511460, otra camiseta del mismo color todavía puede tener otro identificador. Guarda un enlace verificado por candidato.'],
    de:['Bei RizzitGO nach Kategorie suchen und Artikelnummer prüfen','Nutze eine CNFansSP-Kategorie, wenn du nur den Typ kennst. Vergleiche bei ähnlichen Namen die Verkäuferlinks der Produktseiten. Ist die Artikelnummer schon bekannt, kontrolliere sie direkt im Originallink.','Beispiel mit jersey und Jersey-60','Suche nach jersey, öffne Jersey-60 und prüfe itemID. Ist 7632511460 dein Ziel, kann ein gleichfarbiges Trikot trotzdem eine andere Nummer haben. Speichere je Treffer einen geprüften Verkäuferlink.'],
    fr:['Rechercher un produit RizzitGO par catégorie ou identifiant','Partez d’une catégorie CNFansSP si vous connaissez seulement le type. Ouvrez les fiches aux noms similaires pour comparer les liens vendeurs. Si vous avez déjà un identifiant, vérifiez-le dans le lien d’origine.','Essai avec jersey et Jersey-60','Recherchez jersey, ouvrez Jersey-60 et vérifiez itemID. Si vous cherchez 7632511460, un maillot de la même couleur peut porter un autre identifiant. Gardez un lien vérifié par produit.']
  },
  'product-links': {
    en:['Keep the product identifier through the import','Open the original seller page from CNFansSP. For a share URL, follow it to the product and preserve the full URL, including parameters that identify the listing. Then compare the imported gallery and options with the seller page.','Check a quantity restriction before paying','If a 1688 style displays a minimum of two and you plan to order one, check the selected variant and the final quantity shown by the agent. Also check the unit price for that quantity. Resolve any discrepancy before payment.'],
    zh:['RizzitGO 怎么导入淘宝、1688 和微店链接？','从 CNFansSP 详情打开卖家页面。短分享链接先跳到商品页，再复制包含商品标识的完整网址。导入后对照原页面图集、卖家和可选规格。','以 1688 起订量为例','如果卖家显示两件起订，而你想买一件，先核对该规格在代购页面的最终数量和对应单价。数量或价格对不上时，先确认卖家规则，再付款。'],
    es:['Importar enlaces de Taobao, 1688 y Weidian en RizzitGO','Abre el enlace original desde CNFansSP. Si es un enlace compartido, sigue la redirección y copia la URL completa con el identificador. Contrasta galería, vendedor y opciones tras la importación.','Ejemplo de cantidad mínima en 1688','Si el vendedor indica un mínimo de dos y quieres uno, comprueba la cantidad final y el precio unitario de esa variante en el agente. Aclara cualquier diferencia antes del pago.'],
    de:['Taobao-, 1688- und Weidian-Links in RizzitGO importieren','Öffne den Verkäuferlink aus CNFansSP. Folge bei einem Kurzlink zur Produktseite und kopiere die vollständige URL samt Artikelkennung. Vergleiche nach dem Import Galerie, Verkäufer und Optionen mit dem Angebot.','Mindestmenge bei 1688 prüfen','Zeigt der Verkäufer eine Mindestmenge von zwei, obwohl du eins möchtest, kontrolliere beim Agenten die endgültige Menge und den Stückpreis der gewählten Variante. Kläre Abweichungen vor dem Bezahlen.'],
    fr:['Importer les liens Taobao, 1688 et Weidian dans RizzitGO','Ouvrez le lien vendeur depuis CNFansSP. Pour un lien de partage, suivez la redirection et copiez l’URL complète avec l’identifiant. Après import, comparez galerie, vendeur et options à l’annonce.','Exemple de quantité minimale sur 1688','Si le vendeur affiche un minimum de deux et que vous en voulez un, regardez la quantité finale et le prix unitaire de la variante chez l’agent. Clarifiez tout écart avant paiement.']
  },
  'parcel-tracking': {
    en:['Find the record for the leg you are tracking','Use the item order for the seller-to-warehouse leg. Once international shipping is arranged, open the parcel record for that leg. If it shows a carrier or a replacement local tracking number, record both with the date and location of the latest scan.','What to write when asking about a stalled parcel','Provide the parcel reference, the route, the carrier number and the last dated scan visible to you. If the question concerns a particular item before packing, include its order reference and say which warehouse milestone is missing.'],
    zh:['RizzitGO 包裹怎么查？区分国内段和国际段','卖家到仓库查看商品订单。办理国际寄送后打开包裹记录。若页面给出承运商或新的末端追踪号，连同最新扫描日期和地点一起记下。','物流停更时怎么问客服','提供包裹号、路线、承运商追踪号和最近一次可见扫描。若问的是打包前的某件商品，另附商品订单号，并说明缺的是哪个入仓节点。'],
    es:['Seguimiento RizzitGO: elige el registro según el tramo','Consulta el pedido para el trayecto del vendedor al almacén. A partir del envío internacional, abre el registro del paquete. Si hay un transportista local o un número nuevo, anótalos junto a la fecha y el lugar del último escaneo.','Qué indicar si el seguimiento se detiene','Envía a soporte la referencia del paquete, ruta, número del transportista y último escaneo fechado. Si es un artículo sin empaquetar, incluye su pedido y explica qué paso del almacén falta.'],
    de:['RizzitGO-Sendungsverfolgung für Inland und Ausland','Nutze die Artikelbestellung für den Weg vom Verkäufer zum Lager. Öffne für den internationalen Versand den Paketeintrag. Notiere bei einer Übergabe die neue lokale Sendungsnummer sowie Datum und Ort des letzten Scans.','Diese Angaben helfen dem Kundendienst','Nenne Paketreferenz, Versandweg, Sendungsnummer und letzten datierten Scan. Geht es um einen noch nicht gepackten Artikel, ergänze die Artikelbestellung und den fehlenden Lagerschritt.'],
    fr:['Suivi RizzitGO : distinguer livraison intérieure et internationale','Pour le trajet vendeur-entrepôt, consultez la commande. Pour le trajet international, ouvrez la fiche du colis. En cas de transfert à un transporteur local, notez le nouveau numéro ainsi que la date et le lieu du dernier scan.','Que transmettre si le suivi est bloqué','Donnez la référence du colis, l’itinéraire, le numéro de suivi et le dernier scan daté. Pour un article encore en entrepôt, joignez la référence de commande et précisez l’étape manquante.']
  },
  coupons: {
    en:['Compare the total at the checkout where the coupon applies','In your account, check whether the offer covers an item order or a shipping payment. Read the expiry, qualifying amount and route restrictions. Compare totals using the same basket or packed parcel, destination and route.','Use a fixed-route comparison','Suppose a shipping quote is 120 in the checkout currency. If applying a coupon displays 105 for the same route and parcel, the observed difference is 15. If the eligible route changes, compare its final amount separately with the original route.'],
    zh:['RizzitGO 优惠券怎么用？先核对它抵扣哪笔费用','在账户内打开优惠券，检查适用商品结账还是国际运费，以及到期日、门槛和路线限制。对比时保持商品篮或包裹、目的地和线路一致。','用同一线路算动了多少钱','假设某线路结账显示 120，用券后同一线路、同一包裹显示 105，两者差额是 15。如果优惠要求更换线路，就分别比较两条线路的最终金额。这里的数字只用于演示。'],
    es:['Cupones RizzitGO: comprueba qué pago admite el descuento','Abre la oferta en tu cuenta. Comprueba si se aplica a la compra o al envío, junto con el importe mínimo, la caducidad y los límites de ruta. Conserva la misma cesta, destino y ruta al comparar.','Ejemplo con la misma ruta','Si una ruta cuesta 120 y el mismo paquete muestra 105 después del cupón, la diferencia es 15 en la moneda del pago. Si cambia la ruta elegible, compara por separado ambos totales finales.'],
    de:['RizzitGO-Gutscheine beim passenden Bezahlvorgang prüfen','Öffne das Angebot im Konto und prüfe, ob es für Waren oder Versand gilt. Lies Mindestbetrag, Ablaufdatum und Routenbedingungen. Vergleiche mit gleichem Warenkorb oder Paket, Ziel und Versandweg.','Beispiel mit derselben Route','Beträgt der Preis 120 und nach dem Gutschein für dasselbe Paket auf derselben Route 105, beträgt die Differenz 15. Wird eine andere Route verlangt, vergleiche deren Endpreis separat mit dem ursprünglichen Angebot.'],
    fr:['Coupons RizzitGO : vérifier à quel paiement ils s’appliquent','Ouvrez l’offre dans votre compte. Vérifiez si elle concerne l’achat ou l’expédition, puis lisez le seuil, la date d’expiration et les restrictions. Comparez le même panier ou colis avec la même destination et le même itinéraire.','Exemple à itinéraire identique','Si l’envoi coûte 120 et passe à 105 pour le même colis sur le même itinéraire, l’écart affiché est de 15. Si le coupon exige un autre itinéraire, comparez séparément les montants finaux.']
  }
};

export const articleActions = {
  spreadsheet: [
    ['建一条可复查的候选记录','把详情、卖家链接、目标规格、当前报价和核对日期记在一起。换商品时另建一行，避免把旧商品的尺码或价格带到新链接。'],
    ['Crea una ficha que puedas volver a comprobar','Anota la ficha, el enlace vendedor, la variante, el precio mostrado y la fecha. Abre una fila nueva para cada sustituto para no mezclar precios ni tallas.'],
    ['Eine nachprüfbare Merkliste führen','Speichere Produktseite, Verkäuferlink, Variante, angezeigten Preis und Datum. Lege für jedes Ersatzangebot eine eigene Zeile an, damit Maße und Preise zugeordnet bleiben.'],
    ['Créer une présélection vérifiable','Notez la fiche, le lien vendeur, la variante, le prix affiché et la date. Créez une ligne par article de remplacement pour éviter de mélanger tailles et prix.']
  ],
  'weidian-links': [
    ['区分失效和导入错误','先在微店打开源商品。能打开但 RizzitGO 导入失败时，保留完整链接和报错。卖家已下架时，按新商品编号重新核对。'],
    ['Distingue enlace caído y fallo de importación','Abre primero el producto en Weidian. Si funciona pero falla la importación, guarda la URL y el mensaje. Si la oferta ya no existe, comprueba un sustituto por su propio identificador.'],
    ['Defekten Link und Importfehler unterscheiden','Öffne zuerst das Original bei Weidian. Geht nur der Import schief, speichere URL und Fehlermeldung. Ist das Angebot entfernt, prüfe einen Ersatz über dessen eigene Artikelnummer.'],
    ['Distinguer annonce retirée et échec d’import','Ouvrez la fiche Weidian. Si seul l’import échoue, gardez le lien et le message. Si l’annonce a disparu, vérifiez l’identifiant propre au produit de remplacement.']
  ],
  'first-order': [
    ['把两次付款分开核对','下单时检查商品金额和境内配送，创建包裹时检查国际运费及所选包装选项。大件商品下单前可以先按预计尺寸查可用线路。'],
    ['Comprueba los dos pagos por separado','Revisa artículo y entrega nacional al comprar, y envío internacional y embalaje al preparar el paquete. Para objetos voluminosos, prueba las rutas con dimensiones estimadas antes de pedir.'],
    ['Beide Zahlungen einzeln prüfen','Prüfe Artikel und Inlandslieferung beim Kauf sowie internationalen Versand und Verpackung beim Paket. Bei sperriger Ware kannst du verfügbare Routen vor dem Kauf mit geschätzten Maßen prüfen.'],
    ['Vérifier les deux paiements séparément','Contrôlez l’article et la livraison intérieure à l’achat, puis le port international et l’emballage à la création du colis. Pour un article volumineux, estimez les dimensions avant l’achat et vérifiez les itinéraires.']
  ],
  'qc-photos': [
    ['区分参考图和这笔订单的实物图','公开 QC 可以了解款式。决定是否发货时，用自己订单里的全景、标签和尺码测量。球衣可核号码和印花位置，鞋子可核双脚及两侧标签。'],
    ['Distingue las fotos públicas de las de tu pedido','Usa las fotos públicas como referencia. Para decidir el envío, consulta las fotos de tu unidad. En una camiseta revisa dorsal y estampado. En el calzado, revisa ambos zapatos y sus etiquetas.'],
    ['Öffentliche Fotos und eigene Lagerbilder zuordnen','Öffentliche Bilder helfen beim Vergleich. Für den Versand zählen die Bilder deiner Bestellung. Prüfe bei Trikots Nummer und Druckposition, bei Schuhen beide Schuhe und ihre Etiketten.'],
    ['Utiliser les photos de sa propre commande','Les photos publiques servent de repère. Pour décider de l’expédition, consultez celles de votre article. Vérifiez le numéro et l’impression d’un maillot, ou les deux chaussures et leurs étiquettes.']
  ],
  'shipping-cost': [
    ['记录估价和打包后报价','示例包装体积分别是 17,500 和 10,500 立方厘米。最终以实际打包尺寸、路线规则和可用线路重新询价，选包装时一并考虑服务费。'],
    ['Separa estimación y presupuesto final','Los dos embalajes ocupan 17.500 y 10.500 cm³. Tras preparar el paquete, vuelve a comparar con las medidas reales y las reglas de cada ruta. Incluye el coste de embalaje.'],
    ['Schätzung und Endpreis getrennt erfassen','Die beiden Verpackungen haben 17.500 und 10.500 cm³ Volumen. Vergleiche nach dem Packen mit den tatsächlichen Maßen und Routenregeln erneut. Rechne Verpackungskosten mit ein.'],
    ['Séparer estimation et devis final','Les deux emballages occupent 17 500 et 10 500 cm³. Comparez de nouveau après emballage avec les mesures réelles, les règles des itinéraires et les frais de préparation.']
  ],
  'size-chart': [
    ['胸宽合适之后再看衣长','如果参考衣胸宽 54 厘米、衣长 68 厘米，两个数据都和卖家表比较。不同尺码胸宽相近时，衣长差可能决定穿着效果。'],
    ['Compara también el largo','Si tu prenda mide 54 cm de ancho y 68 cm de largo, compara ambas medidas. Dos tallas con anchos parecidos pueden sentar de forma distinta si cambia el largo.'],
    ['Auch die Länge vergleichen','Miss beim Referenzstück zum Beispiel 54 cm Brustbreite und 68 cm Länge und vergleiche beide Werte. Zwei Größen mit ähnlicher Breite können sich durch die Länge anders tragen.'],
    ['Comparer aussi la longueur','Si votre vêtement fait 54 cm de large et 68 cm de long, comparez les deux valeurs. Deux tailles de largeur proche peuvent donner un résultat différent selon la longueur.']
  ],
  'catalog-search': [
    ['按目标品类缩小范围','球衣从 Jersey 进入，运动鞋从鞋类进入，夹克从夹克分类进入。找到候选后，用详情页和卖家链接核对有货尺码及颜色。'],
    ['Empieza por la categoría adecuada','Abre camisetas deportivas, calzado o chaquetas según el producto. Una vez elegido un candidato, verifica talla y color disponibles en la ficha y el enlace vendedor.'],
    ['Die passende Produktkategorie wählen','Öffne für Sportoberteile Trikots, für Sneaker Schuhe und für Oberbekleidung Jacken. Prüfe bei Kandidaten verfügbare Größen und Farben auf der Verkäuferseite.'],
    ['Commencer par la bonne catégorie','Ouvrez Maillots, Chaussures ou Vestes selon le produit. Pour chaque candidat, vérifiez tailles et couleurs disponibles sur la fiche du vendeur.']
  ],
  'product-links': [
    ['判断打开的是店铺还是商品','官方购买指南列出了淘宝、天猫和 1688 商品链接。打开店铺首页时，先进入具体商品再复制。微店链接用 itemID 核对导入结果。'],
    ['Comprueba si se abre la tienda o el producto','La guía oficial menciona enlaces de Taobao, Tmall y 1688. Si se abre la tienda, entra en la ficha concreta. Para Weidian, valida el artículo con itemID.'],
    ['Shopseite und Produktseite unterscheiden','Der offizielle Kaufleitfaden nennt Taobao, Tmall und 1688. Öffnet sich der Shop, kopiere erst von der einzelnen Produktseite. Prüfe bei Weidian die itemID.'],
    ['Distinguer boutique et fiche produit','Le guide officiel cite Taobao, Tmall et 1688. Si le lien ouvre la boutique, ouvrez la fiche précise avant de copier. Pour Weidian, vérifiez le paramètre itemID.']
  ],
  'parcel-tracking': [
    ['按最新扫描记录判断所在环节','商品订单的入仓记录只对应境内段。已发国际包裹时，查看承运商最近扫描及转交后是否分配了新的本地追踪号。'],
    ['Identifica el tramo con el último escaneo','La recepción del pedido corresponde al trayecto nacional. Una vez enviado el paquete internacional, comprueba el último escaneo del transportista y si el reparto local tiene otro número.'],
    ['Den letzten Scan dem Versandabschnitt zuordnen','Der Lagereingang zum Artikel gehört zum Inlandsversand. Prüfe nach internationalem Versand den letzten Scan des Frachtführers und eine mögliche neue Nummer für die lokale Zustellung.'],
    ['Identifier le trajet avec le dernier scan','La réception à l’entrepôt correspond au trajet intérieur. Après expédition internationale, vérifiez le dernier scan du transporteur et l’éventuel nouveau numéro de livraison locale.']
  ],
  coupons: [
    ['换线路时直接比较实付','原路线 120，另一条线路用券后仍要 130 时，按 120 和 130 比较。优惠额再大也需要看包裹的最终报价。'],
    ['Compara los importes finales si cambia la ruta','Si la ruta inicial cuesta 120 y la alternativa con cupón cuesta 130, compara 120 con 130 en la misma moneda y para el mismo paquete.'],
    ['Bei einer anderen Route Endpreise vergleichen','Kostet die ursprüngliche Route 120 und die Alternative mit Gutschein 130, vergleiche für dasselbe Paket 120 und 130 in derselben Währung.'],
    ['Comparer le montant final si l’itinéraire change','Si l’itinéraire initial coûte 120 et l’autre coûte 130 après remise, comparez 120 et 130 dans la même devise et pour le même colis.']
  ]
};
