const help = 'https://mgt.orientdig.com/help-center/'
const shopping = help + 'shopping-assistant-guidance/'
const qc = help + 'the-inspection-scope-of-the-shopping-agent-service/'
const returns = help + 'terms-of-promised-returns-with-no-reasons/'
const tracking = help + 'how-to-check-logistics-information-after-the-package-was-sent-out/'
const packing = help + 'value-added-services/'
const estimate = 'https://orientdig.com/estimation'
const main = 'https://www.cnfanssp.com'
const baseArticles = [
 ['tracking','OrientDig tracking: read the shipment timeline',tracking,[
  ['Start with the parcel record','In OrientDig, open User Center, choose Parcel and open Tracking Details for the parcel you sent. Match the tracking number and carrier to that specific parcel. The domestic seller shipment to the warehouse has a different timeline from your outbound parcel.'],
  ['Compare scans rather than labels','Record the last scan, its date and the service shown on the parcel record. Check that number on the carrier’s site. An electronic shipment notice can appear before a physical acceptance scan. International handoffs may leave gaps between updates.'],
  ['Escalate with the right evidence','If the carrier shows an exception or the parcel remains past its estimated window, use the order support channel. Provide the parcel ID, last scan and date, and the carrier message. Keep your address and tracking screenshots out of public posts.']]],
 ['returns','OrientDig returns: what to do after a QC mismatch',returns,[
  ['Open the order when you spot the issue','A wrong color, size label or missing piece is easiest to document while the goods are in the warehouse. Save the selected SKU, listing description and one photo that shows the discrepancy. Avoid submitting the affected item for international dispatch until you have an answer.'],
  ['Check the policy and timing','OrientDig’s help page describes an eligibility window for certain no-reason returns and exchanges after warehouse arrival. Check the stored timestamp, seller eligibility, item condition and charges in your order before relying on it. A seller decision can affect the outcome.'],
  ['Ask for a decision you can act on','State whether you want a return, exchange or clearer evidence. Ask who pays the domestic legs and whether the warehouse can hold the other goods while the issue is resolved. Save the reply alongside the order reference.']]],
 ['rehearsal','OrientDig rehearsal packing: when it answers a shipping question',packing,[
  ['Define what you need measured','Rehearsal packing is an optional service used to obtain packed measurements before submitting delivery. If the box dimensions are driving a quote, ask for length, width and height as well as scale weight. Confirm the fee displayed in your account.'],
  ['Give a concrete packing brief','List the exact items and say which retail boxes must stay. A shoe box can add volume, but removing it changes protection. If you plan to split a shipment, identify both groups so the measurements correspond to the parcels you may actually send.'],
  ['Recheck eligible lines','Enter the new dimensions and weight in the estimator for your destination. Compare the full quotes and the product restrictions on each line. If you add items afterward or change the packing request, expect the measurement to change.']]],
 ['shipping-cost','OrientDig shipping estimate: compare weight and parcel shape',estimate,[
  ['Separate purchase from delivery','Write down the seller item cost, domestic transport and planned international parcel cost on separate lines. Use the same currency when comparing quotes and leave any destination charges as a separate line until you know what applies.'],
  ['Test two packing cases','Run the estimator with the intended destination and realistic outer dimensions. Compare your compact packing case with one that retains all retail boxes. A light but bulky parcel may cost more if a line bills using dimensional weight. Use the line’s displayed calculation.'],
  ['Requote with warehouse data','A catalog weight or a single item weight excludes some packaging. Once the final parcel is measured, repeat the estimate, check the route limitations, and compare the amount shown at submission with your original budget.']]],
 ['qc-photos','OrientDig QC photos: inspect the exact variant',qc,[
  ['Keep your original selection visible','Before placing an order, save the seller link, variant wording, quantity and a screenshot of the relevant size chart. A catalog cover or an older QC photograph may show a different production run or a different color.'],
  ['Inspect what the photos can show','Look for the size tag, model marking, color, quantity, visible damage and the angles that identify the item. For a jersey, check the front and back separately. For electronics, the official inspection scope describes an appearance check and excludes power-on testing.'],
  ['Request the missing evidence','If you need a measurement, ask for a tape photo that shows the starting point and endpoint. If the label is unreadable, request a focused close-up. Review new photos and resolve visible mismatches before submitting the parcel.']]],
 ['jersey-size','OrientDig jersey sizing: check the chart before buying',main+'/AllProducts/6667.html',[
  ['Use a garment that already fits','Measure a similar jersey laid flat, from armpit seam to armpit seam and from the shoulder near the neck to the hem. Note whether you want room for a base layer. Compare garment dimensions to garment dimensions.'],
  ['Read the chart attached to the exact option','Check whether the seller gives width or circumference, and whether the numbers are in centimeters. If the flat width is 54 cm, its approximate circumference is 108 cm. Treat the example as a conversion, then use the seller’s actual chart and tolerance.'],
  ['Confirm customization and the received item','Jersey-60 on CNFansSP points to Weidian item 7632511460. Save the chosen size, version and any agreed personalization before ordering. Ask for a label or measurement photo at the warehouse if a small sizing difference matters.']]],
 ['weidian-link','OrientDig Weidian links: match the seller item ID',shopping,[
  ['Find the ID on the original listing','On the CNFansSP Jersey-60 page, the catalog path ends in 6667.html. Its original Weidian URL contains itemID=7632511460. Use the marketplace ID alongside the marketplace name when comparing purchase links.'],
  ['Compare both parts of the purchase URL','The OrientDig example uses shop_type=weidian and id=7632511460. If a shared link is shortened, open it and confirm the full seller address first. A catalog record number or a similarly named jersey does not identify the same seller item.'],
  ['Verify the item before choosing a variant','Open the OrientDig link from the CNFansSP detail and compare the seller images, sizes and selected option with the original page. If the direct link does not import, paste the full original seller URL into the OrientDig search field.']]],
 ['marketplace-links','OrientDig link conversion for Taobao, Weidian and 1688',shopping,[
  ['Start with the seller address','Use the original marketplace URL from CNFansSP. Preserve the marketplace and ID together because the same digits could identify unrelated records on different platforms. Remove irrelevant tracking only after locating the full seller address.'],
  ['Use the official import field','OrientDig documents pasting supported source URLs into its search field. That route also gives you a way to verify a listing when a third-party converter produces an unexpected result. On 1688, check the quantity and variant terms shown by the seller.'],
  ['Diagnose a failed import','Confirm the original link still opens. If the source is accessible but the import is incomplete, compare the displayed seller details and ask OrientDig about manual ordering. Keep the full URL, exact option and quantity available for support.']]],
 ['spreadsheet','OrientDig spreadsheet: from catalog search to checkout',shopping,[
  ['Search by type, then narrow by detail','Start with a product type such as jersey. Add a model, garment style or visible feature only if the result list is broad. The catalog search runs on CNFansSP, where each result has its own record and seller link.'],
  ['Compare two records before selecting one','Keep the original links, marketplace, variant descriptions and listed prices together. Open the seller page for your preferred item to check the current size chart and options. Use the matching OrientDig button from CNFansSP for the purchase.'],
  ['Keep the order and parcel stages distinct','After ordering through OrientDig, review the warehouse photos and confirm items before selecting a delivery line. Keep the purchase receipt and parcel record separately so you can locate the right information if a shipment or item has an issue.']]],
 ['parcel-lines','OrientDig parcel lines: check restrictions before dispatch', 'https://orientdig.com/help-center',[
  ['Describe the contents precisely','Before comparing routes, make a list of anything that may affect line eligibility, including batteries, liquids and bulky packaging. Check the line’s current product conditions and destination coverage. Be accurate about what the package contains.'],
  ['Compare eligible routes on equal terms','Use identical contents and package dimensions for each quote. Compare billed weight, tracking coverage and the conditions that apply if a parcel is delayed or returned. If no displayed option accepts the contents, ask support what options apply before submitting.'],
  ['Review the final parcel order','Use the carrier’s address format and verify the recipient details. Check the parcel record against your packing list and keep the confirmation. Track through the selected line once OrientDig marks the parcel as shipped.']]]
]
const baseFaq = [
 ['How do I find my OrientDig tracking number?','Open User Center, then Parcel and Tracking Details for the outbound parcel.',tracking],
 ['How do I request a return after QC?','Open the warehouse order, attach the mismatch evidence and check seller eligibility, fees and the deadline.',returns],
 ['What is OrientDig rehearsal packing?','It is an optional service for measuring a packed parcel before delivery submission.',packing],
 ['What is the OrientDig spreadsheet?','It is an independent catalog that links CNFansSP records to their sellers and purchase options.'],
 ['How do I search for a product?','Enter a product name or type. Results open directly on CNFansSP.'],
 ['Where do category links go?','Each category card opens its matching CNFansSP category.'],
 ['Where do I open an item’s details?','Select the item image or card to open the original CNFansSP record.'],
 ['What does product ID 7632511460 identify?','It identifies the Weidian listing for Jersey-60. CNFansSP uses 6667 for its own detail page.'],
 ['Where can I register for OrientDig?','The registration button opens OrientDig’s official sign-up page.','https://orientdig.com/register'],
 ['How do I open a Weidian listing on OrientDig?','Use the linked OrientDig purchase page, or paste the complete original Weidian URL into OrientDig.',shopping],
 ['Can I import Taobao or 1688 links?','OrientDig documents import for supported marketplace URLs, including Taobao and 1688.',shopping],
 ['What if a product link fails to load?','Open the original seller link, confirm it is active and then try the full link in the official import field.',shopping],
 ['Do I pay on this directory?','Orders, payment and order support take place in OrientDig.'],
 ['Does the product price include international shipping?','Check purchase charges and outbound delivery separately in OrientDig.',estimate],
 ['Where do the product images come from?','Product images are loaded from CNFansSP. For your own parcel, review the warehouse photos in OrientDig.',shopping],
 ['When are warehouse QC photos available?','OrientDig describes taking photos during inspection after warehouse arrival.',shopping],
 ['Can QC photos show whether electronics work?','The standard check covers visible appearance. OrientDig’s published scope excludes power-on testing.',qc],
 ['Can I ask for a specific measurement photo?','The detailed-photo service lets you request particular measurements or views, subject to the displayed terms.',packing],
 ['How should I pick a jersey size?','Measure a similar garment flat and compare with the exact seller chart in the same units.'],
 ['What is dimensional weight?','It is a billing weight derived from outer package dimensions under the shipping line’s rules.',estimate],
 ['Can I combine items in one parcel?','Choose eligible warehouse items together when submitting delivery, then check the quote and line restrictions.',shopping],
 ['Why is parcel tracking unchanged?','A transit handoff can delay updates. Compare the latest official carrier scan with the OrientDig parcel record.',tracking]
]


const extra = {
 pl:'Polski|Lista produktów|Katalog produktów|Szukaj produktów…|Szukaj|Kategorie|Produkty z katalogu|Wszystkie produkty|Szczegóły|Zarejestruj się|Kup w OrientDig|Niezależny katalog · Dane z CNFansSP|Buty|Koszulki sportowe|Akcesoria|Pytania i odpowiedzi|Poradniki|Źródło|Treść po angielsku',
 ro:'Română|Listă de produse|Catalog de produse|Caută produse…|Caută|Categorii|Din catalog|Toate produsele|Detalii|Înregistrare|Cumpără pe OrientDig|Catalog independent · Date de la CNFansSP|Pantofi|Tricouri sportive|Accesorii|Întrebări frecvente|Ghiduri|Sursă|Conținut în engleză',
 sv:'Svenska|Produktlista|Produktkatalog|Sök produkter…|Sök|Kategorier|Från katalogen|Alla produkter|Visa detaljer|Registrera dig|Köp på OrientDig|Oberoende katalog · Data från CNFansSP|Skor|Matchtröjor|Tillbehör|Vanliga frågor|Guider|Källa|Innehåll på engelska',
 nl:'Nederlands|Productlijst|Productcatalogus|Zoek producten…|Zoeken|Categorieën|Uit de catalogus|Alle producten|Details bekijken|Registreren|Koop op OrientDig|Onafhankelijke catalogus · Gegevens van CNFansSP|Schoenen|Sportshirts|Accessoires|Veelgestelde vragen|Handleidingen|Bron|Inhoud in het Engels',
 da:'Dansk|Produktliste|Produktkatalog|Søg efter produkter…|Søg|Kategorier|Fra kataloget|Alle produkter|Se detaljer|Tilmeld dig|Køb på OrientDig|Uafhængigt katalog · Data fra CNFansSP|Sko|Sportstrøjer|Tilbehør|Ofte stillede spørgsmål|Vejledninger|Kilde|Indhold på engelsk',
 fi:'Suomi|Tuotelista|Tuoteluettelo|Etsi tuotteita…|Hae|Luokat|Luettelosta|Kaikki tuotteet|Katso tiedot|Rekisteröidy|Osta OrientDigissä|Riippumaton luettelo · Tiedot CNFansSP:ltä|Kengät|Pelipaidat|Asusteet|Usein kysytyt kysymykset|Oppaat|Lähde|Sisältö englanniksi',
 el:'Ελληνικά|Λίστα προϊόντων|Κατάλογος προϊόντων|Αναζήτηση προϊόντων…|Αναζήτηση|Κατηγορίες|Από τον κατάλογο|Όλα τα προϊόντα|Λεπτομέρειες|Εγγραφή|Αγορά στο OrientDig|Ανεξάρτητος κατάλογος · Δεδομένα από CNFansSP|Παπούτσια|Φανέλες|Αξεσουάρ|Συχνές ερωτήσεις|Οδηγοί|Πηγή|Περιεχόμενο στα αγγλικά',
 cs:'Čeština|Seznam produktů|Katalog produktů|Hledejte produkty…|Hledat|Kategorie|Z katalogu|Všechny produkty|Zobrazit podrobnosti|Registrace|Koupit na OrientDig|Nezávislý katalog · Data z CNFansSP|Boty|Dresy|Doplňky|Časté dotazy|Průvodci|Zdroj|Obsah v angličtině',
 hu:'Magyar|Terméklista|Termékkatalógus|Termékek keresése…|Keresés|Kategóriák|A katalógusból|Összes termék|Részletek|Regisztráció|Vásárlás az OrientDigen|Független katalógus · Adatok a CNFansSP-től|Cipők|Mezek|Kiegészítők|Gyakori kérdések|Útmutatók|Forrás|Angol nyelvű tartalom',
 bg:'Български|Списък с продукти|Продуктов каталог|Търсене на продукти…|Търсене|Категории|От каталога|Всички продукти|Подробности|Регистрация|Купете в OrientDig|Независим каталог · Данни от CNFansSP|Обувки|Спортни фланелки|Аксесоари|Често задавани въпроси|Ръководства|Източник|Съдържание на английски',
 sk:'Slovenčina|Zoznam produktov|Katalóg produktov|Hľadať produkty…|Hľadať|Kategórie|Z katalógu|Všetky produkty|Podrobnosti|Registrácia|Kúpiť na OrientDig|Nezávislý katalóg · Údaje z CNFansSP|Obuv|Dresy|Doplnky|Časté otázky|Sprievodcovia|Zdroj|Obsah v angličtine',
 hr:'Hrvatski|Popis proizvoda|Katalog proizvoda|Potražite proizvode…|Traži|Kategorije|Iz kataloga|Svi proizvodi|Pojedinosti|Registracija|Kupite na OrientDigu|Neovisni katalog · Podaci s CNFansSP-a|Cipele|Dresovi|Dodaci|Česta pitanja|Vodiči|Izvor|Sadržaj na engleskom',
 sl:'Slovenščina|Seznam izdelkov|Katalog izdelkov|Poiščite izdelke…|Išči|Kategorije|Iz kataloga|Vsi izdelki|Podrobnosti|Registracija|Kupite na OrientDigu|Neodvisni katalog · Podatki s CNFansSP|Čevlji|Dresi|Dodatki|Pogosta vprašanja|Vodniki|Vir|Vsebina v angleščini',
 lt:'Lietuvių|Produktų sąrašas|Produktų katalogas|Ieškokite produktų…|Ieškoti|Kategorijos|Iš katalogo|Visi produktai|Išsamiau|Registruotis|Pirkti per OrientDig|Nepriklausomas katalogas · CNFansSP duomenys|Batai|Sportiniai marškinėliai|Priedai|Dažniausi klausimai|Vadovai|Šaltinis|Turinys anglų kalba',
 lv:'Latviešu|Preču saraksts|Preču katalogs|Meklēt preces…|Meklēt|Kategorijas|No kataloga|Visas preces|Sīkāka informācija|Reģistrēties|Pirkt OrientDig|Neatkarīgs katalogs · Dati no CNFansSP|Apavi|Sporta krekli|Piederumi|Biežākie jautājumi|Ceļveži|Avots|Saturs angļu valodā',
 et:'Eesti|Toodete nimekiri|Tootekataloog|Otsi tooteid…|Otsi|Kategooriad|Kataloogist|Kõik tooted|Vaata üksikasju|Registreeru|Osta OrientDigist|Sõltumatu kataloog · Andmed CNFansSP-st|Jalatsid|Spordisärgid|Tarvikud|Korduma kippuvad küsimused|Juhendid|Allikas|Ingliskeelne sisu',
 ga:'Gaeilge|Liosta táirgí|Catalóg táirgí|Cuardaigh táirgí…|Cuardaigh|Catagóirí|Ón gcatalóg|Gach táirge|Sonraí|Cláraigh|Ceannaigh ar OrientDig|Catalóg neamhspleách · Sonraí ó CNFansSP|Bróga|Geansaithe spóirt|Gabhálais|Ceisteanna coitianta|Treoracha|Foinse|Ábhar i mBéarla',
 mt:'Malti|Lista tal-prodotti|Katalgu tal-prodotti|Fittex prodotti…|Fittex|Kategoriji|Mill-katalgu|Il-prodotti kollha|Dettalji|Irreġistra|Ixtri fuq OrientDig|Katalgu indipendenti · Dejta minn CNFansSP|Żraben|Flokkijiet sportivi|Aċċessorji|Mistoqsijiet frekwenti|Gwidi|Sors|Kontenut bl-Ingliż'
}
const labels = {
 en:['FAQ','Guides','Source','Content in English'],
 zh:['常见问题','购物指南','来源','正文为英文'],
 de:['Häufige Fragen','Ratgeber','Quelle','Inhalt auf Englisch'],
 es:['Preguntas frecuentes','Guías','Fuente','Contenido en inglés'],
 fr:['Questions fréquentes','Guides','Source','Contenu en anglais'],
 it:['Domande frequenti','Guide','Fonte','Contenuti in inglese'],
 pt:['Perguntas frequentes','Guias','Fonte','Conteúdo em inglês']
}


const questions = [
 ['在哪里查看 OrientDig 物流单号？','在用户中心打开包裹列表，找到已发出的包裹，进入物流详情查看单号。'],
 ['验货发现不符，怎样申请退货？','打开仓库订单，提交对应照片，并核对卖家是否接受退换、所需费用和申请期限。'],
 ['什么是 OrientDig 预打包？','这是可选服务，可在正式提交国际寄送前测量已打包的包裹。'],
 ['OrientDig 商品清单是什么？','这是一个独立目录，整理来自 CNFansSP 的商品记录、原卖家链接和购买入口。'],
 ['怎样搜索商品？','输入商品名称或品类，搜索结果会直接在 CNFansSP 打开。'],
 ['点击分类会打开哪里？','每张分类卡都通往 CNFansSP 上对应的商品分类。'],
 ['在哪里查看商品详情？','点击商品图片或卡片，即可在 CNFansSP 查看原商品记录。'],
 ['商品编号 7632511460 对应什么？','这是球衣 Jersey-60 的微店商品编号。其 CNFansSP 详情页编号是 6667。'],
 ['在哪里注册 OrientDig？','点击注册按钮，进入 OrientDig 官方注册页面。'],
 ['怎样用 OrientDig 打开微店商品？','使用对应的 OrientDig 购买链接，或把完整的微店商品网址粘贴到 OrientDig。'],
 ['可以导入淘宝或 1688 链接吗？','OrientDig 指南列出了支持导入的商品链接，其中包括淘宝和 1688。'],
 ['商品链接打不开怎么办？','先确认原卖家链接仍有效，再将完整网址粘贴到 OrientDig 的官方导入框中。'],
 ['可以在本目录付款吗？','下单、付款和订单售后均在 OrientDig 处理。'],
 ['商品价格含国际运费吗？','请在 OrientDig 分别核对购买费用和国际包裹寄送费用。'],
 ['商品图片来自哪里？','商品图片来自 CNFansSP。自己订单的仓库实拍可在 OrientDig 查看。'],
 ['何时可以看到仓库验货图？','OrientDig 指南说明，商品到仓并接受检查时会拍照供买家查看。'],
 ['验货照片能判断电子产品是否能开机吗？','标准检查只查看外观。OrientDig 公布的检查范围不包含通电测试。'],
 ['可以申请指定部位的测量照片吗？','可以通过详细照片服务申请指定角度或测量图，按账户显示的条款和收费办理。'],
 ['球衣尺码怎么选？','平铺测量一件合身的同类衣物，将尺寸单位统一后，对照卖家对应款式的尺码表。'],
 ['什么是体积重量？','承运线路根据包裹外部尺寸及其计费规则计算出的重量。'],
 ['可以把多个商品合并成一个包裹吗？','提交寄送时选择符合条件的仓库商品一起打包，再查看报价和线路限制。'],
 ['物流为什么一直没有更新？','中转交接可能造成延迟。将承运方最近一次扫描与 OrientDig 的包裹记录对照。']
]
const guidesZh = [
 ['OrientDig 物流追踪：读懂每条运输记录',[
  ['从出库包裹记录查起','在 OrientDig 用户中心打开「包裹」，点进出库包裹的物流详情。核对单号和承运方，卖家寄往仓库的国内段和国际段使用各自的记录。'],
  ['核对实际扫描','记录最近一次扫描的时间和节点，再用同一单号查承运方官网。电子面单生成时间可能早于实际揽收，跨境交接期间也可能有更新空窗。'],
  ['提交有效的查询资料','承运方显示异常，或包裹超过预计时效时，向订单客服提供包裹编号、最近扫描和承运方提示。请避免在公开渠道分享收件信息和含隐私的截图。']]],
 ['OrientDig 退货指南：验货不符怎么处理',[
  ['发现问题就打开仓库订单','颜色不符、尺码标签错误或缺件，都适合在商品仍在仓库时取证。保存已选款式、原商品描述和能看清问题的照片。获得处理答复前，先暂停寄出该件商品。'],
  ['核对资格和时间','官方帮助中心说明了部分无理由退换货的申请窗口。以仓库入库时间、卖家的退换资格、商品状态和订单收费为准，最终能否退换可能取决于卖家。'],
  ['把处理诉求说清楚','说明需要退货、换货还是补拍照片。确认国内来回运费由谁承担，以及等处理时能否保留包裹中的其他商品。将客服回复和订单编号一起保存。']]],
 ['OrientDig 预打包：什么时候值得测量包裹',[
  ['先确定要测哪些数据','预打包可在提交寄送前获得打包后的测量数据。若报价主要受外箱尺寸影响，除了实际重量，还应查看长、宽、高，并核对账户显示的服务费。'],
  ['给出清楚的打包要求','列出要寄的商品和必须保留的零售包装。鞋盒会占体积，拆盒可能影响保护。计划拆成两箱时，注明每箱的商品，确保测量结果可用。'],
  ['重新评估可选线路','将新尺寸和重量输入运费估算器，比较同一目的地的完整报价及线路限制。增加商品或更改打包要求后，应重新测量。']]],
 ['OrientDig 运费估算：比较重量与外箱尺寸',[
  ['把购货和寄送费用分开','分别记录商品价格、国内运费和预估国际运费。比较时使用同一币种，目的地产生的费用可先单列，确认是否适用后再计入。'],
  ['分别估算两种打包方案','以同一目的地比较紧凑包装和保留原盒的外箱尺寸。体积较大但重量较轻的包裹，在按体积重量计费的线路上可能更贵。以线路所示计费公式为准。'],
  ['用仓库数据复算','目录或单件商品的重量可能不含外包装。量出最终包裹尺寸后重新估算，核查线路条件，并将提交页面的实时报价与预算对照。']]],
 ['OrientDig 验货图：核对实际收到的款式',[
  ['保存下单时的选项','下单前保存卖家链接、选项名称、数量和对应尺码表。目录封面和历史验货图可能来自其他批次或颜色。'],
  ['检查照片能呈现的信息','查看尺码标签、型号、颜色、数量、明显瑕疵和能辨别款式的角度。球衣可分开检查正背面。电子产品的官方检查范围只有外观，不包含开机。'],
  ['按缺失信息申请补拍','需要确认尺寸时，要求照片里标清皮尺的起点和终点。标签看不清时申请近照。提交包裹前先核对补拍图并处理明显不符。']]],
 ['OrientDig 球衣尺码：下单前比对尺码表',[
  ['测量已经合身的球衣','把相近版型的球衣平铺，量两条腋下缝之间的距离，再量领口旁肩点到下摆的长度。需要在里面搭一层时，记下希望多留的空间。'],
  ['查看所选款式的尺码表','确认卖家列的是平铺宽度还是围度，以及单位是否为厘米。平铺宽度 54 厘米约对应 108 厘米围度，实际选择还要结合卖家表格和测量误差。'],
  ['确认定制要求和到仓商品','CNFansSP 的 Jersey-60 指向微店商品 7632511460。下单前保留所选尺码、版本和定制约定。如果尺寸差异很重要，到仓后可要求拍标签或皮尺照片。']]],
 ['OrientDig 微店购买链接：核对原商品编号',[
  ['在原商品页找编号','CNFansSP 的 Jersey-60 详情路径以 6667.html 结尾，微店原始链接则包含 itemID=7632511460。比对时应同时保留平台和该平台的商品编号。'],
  ['核对购买网址的两个参数','该商品的 OrientDig 入口使用 shop_type=weidian 和 id=7632511460。分享链接经过缩短时，先展开并核对完整卖家地址，再确认是哪一条商品记录。'],
  ['选规格前再确认商品','从主站打开 OrientDig，比较卖家图片、尺码和选项。无法通过直达链接导入时，将完整微店网址粘贴到 OrientDig 搜索栏。']]],
 ['OrientDig 链接转换：淘宝、微店和 1688',[
  ['保留原卖家网址','打开 CNFansSP 的原商品链接，同时保存平台和商品 ID。不同平台上的相同数字可能指向不同商品，核对完整地址后再考虑删除无关的跟踪参数。'],
  ['使用官方导入入口','OrientDig 指南支持把原始商品链接粘贴到搜索框。第三方转换工具返回意外的商品时，用官方入口对照。导入 1688 商品后，核对卖家的采购数量条件和规格。'],
  ['排查导入失败','先确认原链接能打开。若官方导入信息不全，比较页面展示的卖家信息，并咨询是否可以手动下单。向客服提供完整网址、确切规格与数量。']]],
 ['OrientDig 商品清单：从搜索到下单',[
  ['先搜品类，再缩小范围','先输入球衣等品类。结果过多时，再加款式、型号或肉眼可辨的特征。搜索在 CNFansSP 完成，每个结果都能进入对应详情并查看卖家链接。'],
  ['对照两条记录再选','记下原链接、平台、规格及标价。满意后打开卖家页面，检查实时可选规格和尺码表，再从主站点开对应的 OrientDig 购买入口。'],
  ['分别保存订单和包裹记录','通过 OrientDig 下单后，先看仓库验货照片，核对所选商品，再选择寄送线路。购买回执和包裹信息分别保留，出现问题时更容易找到正确的记录。']]],
 ['OrientDig 寄送线路：出库前核对限制',[
  ['准确列出包裹内容','比较线路前，列出可能影响可寄性的物品，例如电池、液体及大件包装。查看线路当前限制和目的地覆盖范围，并如实填写内容。'],
  ['在同一条件下比较可用线路','用相同商品和包裹尺寸获取报价，比较计费重量、物流跟踪覆盖和延误或退件条款。若界面没有合适的线路，提交前先联系平台客服。'],
  ['核对最终寄送单','按承运方要求填写并核查收件地址，将包裹记录和打包清单比对后保存确认信息。平台标记已发出后，通过所选线路追踪。']]]
]


const cache = new Map()

const boundary = ' ⟦◆⟧ '

async function translateGoogle(lines, locale) {
 const url = new URL('https://translate.googleapis.com/translate_a/single')
 url.search = new URLSearchParams({
   client:'gtx', sl:'en', tl:locale === 'zh' ? 'zh-CN' : locale, dt:'t', q:lines.length === 1 ? lines[0] : lines.join(boundary)
 }).toString()
 const response = await fetch(url, {signal:AbortSignal.timeout(4000)})
 if (!response.ok) throw new Error('Google HTTP ' + response.status)
 const result = await response.json()
 return result[0].map(segment => segment[0] || '').join('').split(/\s*⟦\s*◆\s*⟧\s*/).map(text => text.trim())
}

async function translateLingva(lines, locale) {
 const target = locale === 'zh' ? 'zh' : locale
 const url = 'https://lingva.ml/api/v1/en/' + target + '/' + encodeURIComponent(lines.join(boundary))
 const response = await fetch(url, {signal:AbortSignal.timeout(4000)})
 if (!response.ok) throw new Error('Lingva HTTP ' + response.status)
 const result = await response.json()
 return result.translation.split(/\s*⟦\s*◆\s*⟧\s*/).map(text => text.trim())
}

async function translate(lines, locale) {
 const errors = []
 let malformed = false
 for (const provider of [translateGoogle, translateLingva]) {
   try {
     const result = await provider(lines, locale)
     if (result.length !== lines.length || result.some(line => !line)) {
       malformed = true
       if (provider === translateGoogle && lines.length > 1) break
       throw new Error('Incomplete response: ' + result.length + '/' + lines.length)
     }
     return result
   } catch (error) {
     errors.push(error.message)
   }
 }
 if (malformed && lines.length > 1) {
   const middle = Math.ceil(lines.length / 2)
   const halves = await Promise.all([translate(lines.slice(0,middle), locale), translate(lines.slice(middle), locale)])
   return halves.flat()
 }
 throw new Error(errors.join(' | '))
}

async function translateEditorial(lines, locale) {
 const groups = []
 let group = []
 let length = 0
 for (const line of lines) {
   const size = encodeURIComponent(line).length + 3
   if (group.length && length + size > 3500) {
     groups.push(group)
     group = []
     length = 0
   }
   group.push(line)
   length += size
 }
 if (group.length) groups.push(group)
 const result = await Promise.all(groups.map(async group => {
   const key = JSON.stringify([locale,group])
   if (cache.has(key)) return cache.get(key)
   const translated = await translate(group, locale)
   if (cache.size >= 256) cache.delete(cache.keys().next().value)
   cache.set(key, translated)
   return translated
 }))
 return result.flat()
}


const origin = 'https://www.cnfanssp.com'
const catalog = origin + '/AllProducts/'
const sample = origin + '/AllProducts/6667.html'
const sampleImage = origin + '/uploads/allimg/20260430/1-26043021142K50.jpg'
const buy = 'https://orientdig.com/product/?id=7632511460&shop_type=weidian'
const illustration = {title:'Jersey-60', path:sample, image:sampleImage}
const languages = {
 en:['English','Spreadsheet','Product directory','Search for shoes, jerseys, accessories…','Search','Browse categories','From the catalog','All products','View details','Register','Buy on OrientDig','Independent directory · Product data from CNFansSP','Shoes','Jerseys','Accessories'],
 zh:['简体中文','商品清单','选购目录','搜索鞋子、球衣、配饰…','搜索','浏览分类','主站商品','全部商品','查看详情','注册','前往 OrientDig 购买','独立商品目录 · 商品数据来自 CNFansSP','鞋子','球衣','配饰'],
 de:['Deutsch','Produktliste','Produktkatalog','Schuhe, Trikots, Zubehör suchen…','Suchen','Kategorien','Aus dem Katalog','Alle Produkte','Details ansehen','Registrieren','Bei OrientDig kaufen','Unabhängiger Katalog · Produktdaten von CNFansSP','Schuhe','Trikots','Zubehör'],
 es:['Español','Lista de productos','Catálogo de productos','Busca zapatos, camisetas, accesorios…','Buscar','Categorías','Del catálogo','Todos los productos','Ver detalles','Registrarse','Comprar en OrientDig','Catálogo independiente · Datos de CNFansSP','Zapatos','Camisetas','Accesorios'],
 fr:['Français','Liste de produits','Catalogue de produits','Rechercher chaussures, maillots, accessoires…','Rechercher','Catégories','Dans le catalogue','Tous les produits','Voir les détails','S’inscrire','Acheter sur OrientDig','Catalogue indépendant · Données de CNFansSP','Chaussures','Maillots','Accessoires'],
 it:['Italiano','Lista prodotti','Catalogo prodotti','Cerca scarpe, maglie, accessori…','Cerca','Categorie','Dal catalogo','Tutti i prodotti','Vedi dettagli','Registrati','Acquista su OrientDig','Catalogo indipendente · Dati di CNFansSP','Scarpe','Maglie','Accessori'],
 pt:['Português','Lista de produtos','Catálogo de produtos','Procure sapatos, camisolas, acessórios…','Pesquisar','Categorias','Do catálogo','Todos os produtos','Ver detalhes','Registar','Comprar na OrientDig','Catálogo independente · Dados da CNFansSP','Sapatos','Camisolas','Acessórios']
}
for (const [locale, entries] of Object.entries(extra)) {
 const words = entries.split('|')
 languages[locale] = words.slice(0,15)
 labels[locale] = words.slice(15)
}
const logo = 'https://mgt.orientdig.com/wp-content/themes/orientdig/assets/img/header-logo.png'
const favicon = 'https://orientdig.com/site.ico'
const h = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))

async function readCatalog() {
 const response = await fetch(catalog, {signal: AbortSignal.timeout(4500)})
 if (!response.ok) throw new Error('Catalog unavailable')
 const products = []
 let card
 const transformed = new HTMLRewriter()
 .on('.product-card', {element(element) {
   card = {title:''}
   element.onEndTag(() => {
     if (card.path && card.image && card.title.trim() && products.length < 8) products.push({...card,title:card.title.trim()})
     card = undefined
   })
 }})
 .on('.product-card img', {element(element) {
   const src = element.getAttribute('data-src') || element.getAttribute('src')
   if (!src) return
   const url = new URL(src, origin)
   if (url.origin === origin && url.pathname.startsWith('/uploads/')) card.image = url.href
 }})
 .on('.product-card h3', {text(chunk) {card.title += chunk.text}})
 .on('.product-card a[href]', {element(element) {
   const url = new URL(element.getAttribute('href'), origin)
   if (url.origin === origin && /^\/AllProducts\/\d+\.html$/.test(url.pathname)) card.path = url.href
 }})
 .transform(response)
 await transformed.arrayBuffer()
 return products
}

export default {async fetch(request, env = {}) {
 const url = new URL(request.url)
 const siteOrigin = 'https://orientdigselect.store'
 const isPublic = url.hostname === 'orientdigselect.store'
 if (url.pathname === '/robots.txt') return new Response(isPublic ? 'User-agent: *\nAllow: /\nSitemap: ' + siteOrigin + '/sitemap.xml\n' : 'User-agent: *\nDisallow: /\n', {headers:{'Content-Type':'text/plain; charset=utf-8'}})
 if (url.pathname === '/sitemap.xml') {
  const urls = ['/', '/categories/', '/faq/', '/guides/', ...baseArticles.map(([slug]) => '/guides/' + slug + '/')]
  const body = '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + urls.map(path => '<url><loc>' + siteOrigin + path + '</loc></url>').join('') + '</urlset>'
  return new Response(body, {headers:{'Content-Type':'application/xml; charset=utf-8'}})
 }
 const analyticsId = /^G-[A-Z0-9]+$/.test(env.GA_MEASUREMENT_ID || '') ? env.GA_MEASUREMENT_ID : ''

 const route = url.pathname.replace(/\/$/, '') || '/'
 let entry = baseArticles.find(([slug]) => route === '/guides/' + slug)
 if (!['/','/categories','/faq','/guides'].includes(route) && !entry) return new Response(null,{status:404})
 const locale = Object.hasOwn(languages,url.searchParams.get('lang')) ? url.searchParams.get('lang') : 'en'
 const [,sheet,subtitle,placeholder,search,categories,items,all,details,register,purchase,foot,shoes,jersey,accessories] = languages[locale]
 const [faqLabel, guides, source, english] = labels[locale]
 let faq = baseFaq
 let articles = baseArticles
 let editorialLocale = 'en'
 let translationStatus = 'ok'
 if (locale === 'zh') {
  faq = baseFaq.map(([, , href], index) => [...questions[index], href])
  articles = baseArticles.map(([slug, , href], index) => [slug, guidesZh[index][0], href, guidesZh[index][1]])
  if (entry) entry = articles.find(([slug]) => slug === entry[0])
  editorialLocale = 'zh'
 } else if (locale !== 'en' && route !== '/categories') {
  const faqEntries = route === '/' ? baseFaq.slice(0,3) : route === '/faq' ? baseFaq : []
  const guideEntries = route === '/' ? baseArticles.slice(0,3) : route === '/guides' ? baseArticles : []
  const lines = [
   ...faqEntries.flatMap(([q,a]) => route === '/' ? [q] : [q,a]),
   ...guideEntries.map(([,title]) => title),
   ...(entry ? [entry[1], ...entry[3].flat()] : [])
  ]
  try {
   const translated = await translateEditorial(lines, locale)
   let cursor = 0
   faq = faqEntries.map(([,a,href]) => [translated[cursor++], route === '/' ? a : translated[cursor++], href])
   articles = guideEntries.map(([slug,,href,sections]) => [slug,translated[cursor++],href,sections])
   if (entry) entry = [entry[0], translated[cursor++], entry[2], entry[3].map(() => [translated[cursor++], translated[cursor++]])]
   editorialLocale = locale
  } catch (error) {
   translationStatus = error.message
  }
 }
 const local = path => path + '?lang=' + locale
 const faqRows = (entries, linked = false) => entries.map(([q,a,href], index) => linked
  ? `<a class="tile" href="${local('/faq/')}#q${index+1}">${h(q)}</a>`
  : `<details id="q${index+1}"><summary>${h(q)}</summary><p>${h(a)} ${href ? `<a href="${h(href)}">${source}</a>` : ''}</p></details>`).join('')
 const guideCards = entries => entries.map(([slug,title]) => `<a class="tile" href="${local('/guides/'+slug+'/')}">${h(title)}</a>`).join('')
 const editorialPage = (title,content) => `<section class="reading"><h1>${h(title)}</h1>${locale === editorialLocale ? '' : `<p class="language-note">${english}</p>`}${content}</section>`
 let products = []
 if (route === '/') { try { products = await readCatalog() } catch (error) { console.warn(error.message) } }
 let cards = products.filter(product => product.path !== sample).slice(0,7)
 cards.unshift(illustration)
 if (route === '/' && locale !== 'en') {
  if (locale === 'zh') cards[0] = {...illustration, title:'球衣-60'}
  try {
   const offset = locale === 'zh' ? 1 : 0
   const titles = await translateEditorial(cards.slice(offset).map(card => card.title), locale)
   cards = cards.map((card,index) => ({...card,title:titles[index-offset] || card.title}))
  } catch (error) {
   translationStatus = error.message
  }
 }
 const sampleTitle = cards[0].title
 const categoryLinks = [[shoes,'shoes'],[jersey,'jersey'],[accessories,'accessories']]
 const categoryGrid = `<div class="categories">${categoryLinks.map(([name,slug])=>`<a href="${origin}/${slug}/">${name}</a>`).join('')}</div>`
 const previews = `<section class="section"><div class="heading"><h2><a href="${local('/faq/')}">${faqLabel}</a></h2></div><div class="tiles" lang="${editorialLocale}">${faqRows(faq.slice(0,3),true)}</div></section><section class="section"><div class="heading"><h2><a href="${local('/guides/')}">${guides}</a></h2></div><div class="tiles" lang="${editorialLocale}">${guideCards(articles.slice(0,3))}</div></section>`
 const other = {
  '/categories': () => `<section class="reading"><h1>${categories}</h1>${categoryGrid}<p><a class="button" href="${catalog}">${all}</a></p></section>`,
  '/faq': () => editorialPage(faqLabel,`<div class="faq-list" lang="${editorialLocale}">${faqRows(faq)}</div>`),
  '/guides': () => editorialPage(guides,`<div class="guide-list" lang="${editorialLocale}">${guideCards(articles)}</div>`)
 }
 const articlePage = entry && editorialPage(entry[1],`<article lang="${editorialLocale}">${entry[3].map(([heading, paragraph])=>`<section><h2>${h(heading)}</h2><p>${h(paragraph)}</p></section>`).join('')}</article><p><a href="${h(entry[2])}">${source}</a> · <a href="${local('/guides/')}">${guides}</a></p>`)
 return new Response(`<!doctype html><html lang="${locale}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">${isPublic ? '' : '<meta name="robots" content="noindex,nofollow">'}${analyticsId && isPublic ? '<script async src="https://www.googletagmanager.com/gtag/js?id=' + analyticsId + '"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","' + analyticsId + '");</script>' : ''}<link rel="icon" href="${favicon}"><title>OrientDig · ${entry ? h(entry[1]) : ({"/faq":faqLabel,"/guides":guides,"/categories":categories}[route] || sheet)}</title><style>
 :root{font-family:Inter,system-ui,sans-serif;color:#1b2430;background:#f6f7fa;--accent:#ffd061;--navy:#192634;--line:#dce2e9}*{box-sizing:border-box}body{margin:0}a{color:inherit;text-decoration:none}a:hover{text-decoration:underline}a:focus-visible,button:focus-visible,input:focus-visible,select:focus-visible{outline:3px solid #3285dc;outline-offset:3px}.wrap{width:min(1120px,calc(100% - 40px));margin:auto}header{background:white;border-bottom:1px solid var(--line)}header .wrap{min-height:72px;display:flex;align-items:center;gap:24px;flex-wrap:wrap;padding-block:12px}.brand{font-weight:900;letter-spacing:-.06em;font-size:1.55rem}.brand span{color:#995d00}nav{display:flex;align-items:center;gap:20px;margin-inline:auto;font-weight:650}select{font:inherit;border:1px solid var(--line);border-radius:7px;background:white;padding:8px;color:inherit}.button,button{display:inline-block;border:0;border-radius:8px;background:var(--accent);color:#222a32;padding:11px 16px;font:inherit;font-weight:750;cursor:pointer;text-align:center}.hero{background:var(--navy);color:white;border-radius:20px;padding:clamp(28px,6vw,70px);margin-top:30px;display:grid;grid-template-columns:minmax(0,1fr) minmax(150px,260px);gap:34px;align-items:center}.hero p{color:var(--accent);font-weight:750;margin:0}h1{font-size:clamp(2.55rem,6.7vw,5.35rem);line-height:.98;letter-spacing:-.07em;margin:12px 0 26px}.search{display:flex;background:white;padding:6px;border-radius:10px;gap:5px}.search input{min-width:0;flex:1;font:inherit;padding:9px;border:0}.feature{margin:0;display:grid;gap:8px}.feature img{width:100%;aspect-ratio:1;display:block;object-fit:contain;background:#fff;border-radius:12px}.feature figcaption{display:flex;justify-content:space-between;gap:8px;font-size:.9rem}.feature small{color:#c4ccd5}.hero .button{margin-top:4px}.section{margin-top:34px}.heading{display:flex;align-items:baseline;justify-content:space-between;gap:16px;margin-bottom:14px}h2{margin:0;letter-spacing:-.04em;font-size:1.6rem}.heading a{font-weight:750;color:#43556c}.categories,.grid{display:grid;gap:12px}.categories{grid-template-columns:repeat(3,1fr)}.categories a,.card{background:white;border:1px solid var(--line);border-radius:12px}.categories a{padding:16px;font-weight:750}.grid{grid-template-columns:repeat(4,minmax(0,1fr))}.card{overflow:hidden}.card img{display:block;width:100%;aspect-ratio:1.15;object-fit:contain;background:#fff}.card div{border-top:1px solid var(--line);padding:12px;display:grid;gap:4px}.card small{color:#43556c}footer{padding:34px 0;color:#43556c}@media(max-width:720px){nav{order:2;margin:0;width:100%}.brand{margin-right:auto}.hero{grid-template-columns:1fr;margin-top:18px;gap:22px}.feature{max-width:280px}.grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:360px){.categories{grid-template-columns:1fr}.wrap{width:calc(100% - 24px)}}
 .brand{background:var(--navy);border-radius:8px;padding:7px 11px;display:flex;align-items:center}.brand img{width:142px;height:34px;object-fit:contain}nav{gap:15px;flex-wrap:wrap}.reading{max-width:740px;margin:32px auto 10px;background:#fff;border:1px solid var(--line);border-radius:18px;padding:clamp(16px,4vw,34px)}.reading h1{font-size:clamp(1.8rem,5vw,3rem);letter-spacing:-.045em;line-height:1.12;margin:0 0 18px}.reading h2{font-size:1.18rem}.reading p{line-height:1.52}.reading p a{text-decoration:underline}.language-note{color:#43556c}.tiles{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.tile{display:block;background:#fff;border:1px solid var(--line);border-radius:10px;padding:12px;font-weight:675}.guide-list{display:grid;gap:8px}.faq-list details{border-bottom:1px solid var(--line)}.faq-list summary{cursor:pointer;padding:9px 0;font-weight:650}.faq-list p{margin:0 0 12px}.reading article section+section{border-top:1px solid var(--line);padding-top:12px}.reading article section{margin-top:14px}@media(max-width:720px){.tiles{grid-template-columns:1fr}.reading{margin-top:16px}.categories{grid-template-columns:1fr 1fr}.brand img{width:112px;height:27px}header .wrap{gap:10px}nav{gap:10px}nav a{font-size:.9rem}.faq-list summary{padding-block:10px}.grid .card:nth-child(n+5){display:none}}
 .language-menu{position:relative}.language-menu summary{cursor:pointer;padding:8px 12px;border:1px solid var(--line);border-radius:8px}.language-menu ul{position:absolute;z-index:5;right:0;top:100%;margin:6px 0 0;padding:6px;list-style:none;min-width:160px;max-height:55vh;overflow:auto;background:#fff;border:1px solid var(--line);border-radius:8px;box-shadow:0 8px 18px #19263422}.language-menu li a{display:block;padding:8px 12px;border-radius:5px}.language-menu li a:hover,.language-menu li a[aria-current]{background:#e9edf3}
 </style></head><body><header><div class="wrap"><a class="brand" href="${local('/')}" aria-label="OrientDig"><img src="${logo}" alt="OrientDig"></a><nav><a href="${catalog}">${sheet}</a><a href="${local('/categories/')}">${categories}</a><a href="${local('/faq/')}">${faqLabel}</a><a href="${local('/guides/')}">${guides}</a></nav><details class="language-menu"><summary>${h(languages[locale][0])}</summary><ul>${Object.entries(languages).map(([key,[name]])=>{
 const target = new URL(request.url)
 target.searchParams.set('lang',key)
 return `<li><a href="${h(target.pathname+target.search)}" lang="${key}" ${key===locale?'aria-current="true"':''}>${h(name)}</a></li>`
 }).join('')}</ul></details><a class="button" href="https://orientdig.com/register">${register}</a></div></header>
 <main class="wrap">${route === '/' ? `<section class="hero"><div><p>${subtitle}</p><h1>OrientDig<br>${sheet}</h1><form class="search" action="${origin}/search.html"><input type="hidden" name="channelid" value="2"><input name="keywords" aria-label="${search}" placeholder="${placeholder}" required><button>${search}</button></form></div><figure class="feature" translate="no"><a href="${sample}"><img src="${sampleImage}" alt="${h(sampleTitle)}"></a><figcaption><a href="${sample}">${h(sampleTitle)}</a><small>ID 7632511460</small></figcaption><a class="button" href="${h(buy)}">${purchase}</a></figure></section>
 <section class="section" id="categories"><div class="heading"><h2>${categories}</h2></div>${categoryGrid}</section>
 <section class="section"><div class="heading"><h2>${items}</h2><a href="${catalog}">${all}</a></div><div class="grid">${cards.map(({title,path,image})=>`<a class="card" href="${h(path)}"><img loading="lazy" src="${h(image)}" alt=""><div><strong translate="no">${h(title)}</strong><small>${details}</small></div></a>`).join('')}</div></section>${previews}` : articlePage || other[route]()}</main>
 <footer class="wrap">${foot}</footer><script>function openQuestion(){const id=location.hash.slice(1);if(/^q[0-9]+$/.test(id)){const question=document.getElementById(id);if(question)question.open=true}}addEventListener('hashchange',openQuestion);openQuestion();</script></body></html>`,{headers:{'Content-Type':'text/html; charset=utf-8',...(isPublic ? {} : {'X-Robots-Tag':'noindex, nofollow'}),'Cache-Control':'no-store','X-Translation-Status':translationStatus.replace(/[^\x20-\x7e]/g,'').slice(0,180)}})
}}
