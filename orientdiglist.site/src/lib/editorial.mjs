const official = ['OrientDig', 'https://orientdig.com/'];
const help = ['OrientDig Help Center', 'https://mgt.orientdig.com/help-center/about-orientdig/', 'OrientDig 帮助中心'];
const catalog = ['CNFansSP · Jersey-60', 'https://www.cnfanssp.com/AllProducts/6667.html', 'CNFansSP · 球衣-60'];
const worksheet = ['Spreadsheet OrientDig · Worksheet', 'https://spreadsheet-orientdig.com/orientdig-spreadsheet', 'Spreadsheet OrientDig · 选品工作表'];
const comparison = ['Orientdig.net · Spreadsheet FAQ', 'https://orientdig.net/faq.html', 'Orientdig.net · 选品表常见问题'];
const converter = ['OrientDig with QC · Link converter', 'https://orientdigwithqc.com/link-converter', 'OrientDig with QC · 链接转换'];
const qc = ['QC Checker · OrientDig', 'https://qc-checker.com/qc-checker/orientdig', 'QC Checker · OrientDig 验货'];

const entries = [
 ['orientdig-spreadsheet','OrientDig Spreadsheet: Find and Verify a Listing','OrientDig 选品表：怎样找商品并核对链接',
  'Start with a product name or a category. See which details to carry from CNFansSP into OrientDig before placing an order.',
  '从商品名或分类开始，了解从 CNFansSP 跳到 OrientDig 后应该核对哪些信息。',
  [
   ['Find a small shortlist','Search for a product type such as Jersey. Open two or three results and compare the original listing links. A catalog entry is useful when it leads to the exact seller listing and you can identify the variant you want. If a title is too broad, include one identifying term and search again.','缩小候选范围','先用 Jersey 等品类词搜索，打开两三个结果并对照原始卖家链接。能追溯到具体卖家页面、并能定位所需规格的记录才适合保留。标题太宽泛时，加一个有辨识度的词再搜。'],
   ['Keep the two IDs straight','Jersey-60 opens CNFansSP page 6667. Its Weidian listing uses item ID 7632511460. Keep the source marketplace and seller item ID together when transferring the link. Save the exact colour and size from the agent page after matching them to the seller images and chart.','区分两个编号','Jersey-60 在 CNFansSP 的页面编号是 6667，微店商品编号是 7632511460。转链时一起记录来源平台和卖家商品号。用卖家图片和尺码表核对规格后，再记录代购页面上的颜色和尺码。'],
   ['Recheck the listing before you pay','Open the purchase page again if you saved the item earlier. Check variant availability and the currency beside the current price. If the seller link opens a different item or the selected variant is gone, return to the shortlist and choose another candidate.','付款前重新核对','如果收藏已有一段时间，付款前重新打开购买页，检查规格是否有货，并看清金额旁的币种。原链接指向其他商品，或所选规格已消失，就回到候选清单重新选择。'],
  ],[catalog,worksheet,official]],
 ['orientdig-weidian-links','OrientDig Link Converter: Verify a Weidian Product ID','OrientDig 链接转换：核对微店商品编号',
  'Use a real listing to see how the Weidian item ID carries over into an OrientDig purchase URL.',
  '用真实商品看懂微店编号如何对应到 OrientDig 购买链接。',
  [
   ['Start from the original URL','Find the marketplace product link in the CNFansSP detail. A Weidian URL carries the listing ID in itemID. Copy the complete seller URL so OrientDig can detect the marketplace. For Jersey-60 the ID to preserve is 7632511460.','从卖家原链接开始','在 CNFansSP 详情中找原平台商品链接。微店链接的 itemID 是商品号。复制完整卖家链接，便于 OrientDig 识别来源。Jersey-60 要保留的编号是 7632511460。'],
   ['Read the converted address','For the sample listing, the OrientDig route uses shop_type=weidian and id=7632511460. If you are starting with a Taobao or 1688 URL, paste the complete original link into OrientDig instead of reusing the example marketplace parameter.','读懂转换后的地址','示例链接使用 shop_type=weidian 和 id=7632511460。如果原地址来自淘宝或 1688，把完整原链接粘贴到 OrientDig，让系统识别对应平台。'],
   ['Compare the resulting page','Check the seller, the selected option and at least one identifying photo. If the converted link opens without options, try the original URL in OrientDig search. A matching item ID only identifies the listing. Check availability on the current page before ordering.','核对跳转结果','对照卖家、具体规格以及至少一张有辨识度的商品图。如果转换链接打开后缺少选项，尝试在 OrientDig 搜索框粘贴原链接。编号用来识别商品，库存以当前商品页为准。'],
  ],[catalog,converter,official]],
 ['orientdig-qc-photos','OrientDig QC Photos: A Warehouse Inspection Checklist','OrientDig QC 照片：仓库验货核对清单',
  'Compare the photos of the item received at the warehouse with the option you ordered before submitting the parcel.',
  '提交国际包裹前，把仓库收到的实物与下单规格逐项对照。',
  [
   ['Match the order first','Open the warehouse inspection images from the relevant order. Compare the selected colour, size label and quantity with the order record. Historical QC photos can help you decide what to inspect, while the current order images show the item packed for your shipment.','先确认对应订单','打开对应订单的仓库验货照，把颜色、尺码标签和数量与订单记录对照。历史 QC 照可以帮你决定重点检查哪里，本单验货照才对应将要寄给你的实物。'],
   ['Look for evidence you can use','For a jersey, compare the front and back layout, check the size tag and scan seams or panels for obvious damage. If fit matters, look for a flat measurement with both ends of the tape visible. Ask whether another angle or measurement is available if the existing photo cannot resolve your question.','检查可核对的细节','球衣可先对照正反两面的版式、看尺码标签，再检查接缝是否有明显破损。对合身度有要求时，看平铺测量是否拍到尺子的两端。现有照片无法判断时，询问是否能补拍对应角度或测量。'],
   ['Decide before consolidating','If an option looks wrong, save the order reference and the photo that shows the specific difference, then ask OrientDig about that item before submitting it in an international parcel.','合包前决定如何处理','如果规格疑似错发，保存订单编号和能看出差异的照片。在把该商品加入国际包裹前，向 OrientDig 咨询该件商品的处理方式。'],
  ],[official,help,qc]],
 ['orientdig-shipping-calculator','OrientDig Shipping Calculator: Compare Parcel Quotes','OrientDig 运费估算：怎样比较包裹报价',
  'Compare delivery options for the same destination and package assumptions, then review the current parcel total.',
  '用相同目的地和包装条件对比运输方案，再核对实际包裹总价。',
  [
   ['Write down the inputs','To compare routes, use the same destination, estimated weight and package dimensions for each quote. Keep item subtotal, any seller-to-warehouse delivery and international freight in separate lines; use the currency shown by the platform for each charge.','记录估算条件','对比线路时，保持目的地、估算重量和包装尺寸一致。把商品款、可能的卖家到仓运费和国际运费分开记录，并标明每项费用的币种。'],
   ['Compare a packed scenario','For bulky purchases, compare quotes using the package size you actually expect. Recalculate if you change packaging or add items. Look at delivery method and the route terms alongside the price. Write down the inputs with the quote so you can reproduce the comparison later.','用预计打包尺寸比较','对于占体积的商品，用预计打包后的尺寸比价。如果改包装或加入新商品，重新估算。比运费时同时看配送方式和线路条款，并保存估算时的条件，便于复核。'],
   ['Review the parcel before payment','Use the warehouse parcel details once available and check the current amount on OrientDig. If a route disappears or a quote changes, compare the remaining options using the updated measurements.','付款前用实包数据核对','仓库给出包裹数据后，用该数据查看 OrientDig 当前应付金额。如果线路不可选或报价变化，按更新后的尺寸重量重新比较。'],
  ],[official,help,comparison]],
 ['orientdig-order-tracking','OrientDig Order Tracking: Seller, Warehouse and Parcel Status','OrientDig 物流查询：区分卖家、仓库与国际包裹',
  'Find the right record and tracking reference for the stage your shipment is in.',
  '先判断订单处于哪一段，再查对应记录和物流编号。',
  [
   ['Identify which journey you are tracking','Open the product order for updates between the seller and OrientDig warehouse. A warehouse arrival or inspection update concerns the item. For the shipment to your own address, open the submitted international parcel record. One parcel may include more than one item order.','先确认要查的是哪一段','卖家发往 OrientDig 仓库的进度看商品订单。到仓、验货等状态属于单件商品。寄往你收货地址的进度看已提交的国际包裹。一个包裹可能包含多笔商品订单。'],
   ['Compare the latest recorded scan','Use the tracking details shown on the parcel and record the latest update time, location and carrier. If the carrier site shows no matching scan, verify that you copied the international tracking reference and check the portal again after the next update.','对照最新物流记录','用包裹页显示的物流号码，记录最新扫描时间、地点和承运商。如果承运商网站查不到记录，确认抄的是国际运单号，再留意下一次更新。'],
   ['Send support the record they need','For a missing seller dispatch, give support the item order number. For an international tracking problem, include the parcel ID, tracking reference and last scan. State what you checked and what you want confirmed.','向客服提供对应编号','卖家迟迟不发货时，提供商品订单号。国际物流异常时，提供包裹编号、运单号和最后一条扫描记录。写清已查过什么，以及希望客服确认什么。'],
  ],[official,help,comparison]],
 ['orientdig-size-guide','OrientDig Size Guide: Use Measurements to Pick a Variant','OrientDig 尺码指南：用实测尺寸选规格',
  'Compare a seller’s chart with a garment you already own and record the exact option when ordering.',
  '拿已有的合身衣物对照卖家尺码表，再记录下单时的具体选项。',
  [
   ['Measure a comparable garment','Lay a similar garment flat without stretching it. Measure garment length and the width across the chest at a consistent point. Choose a garment made for the fit you want; measurements from a tight top may mislead when you want a loose jersey.','先量同类衣物','把款式相近的衣服铺平，不拉伸面料，在固定位置量衣长和胸宽。用与你想要的版型接近的衣物做参照；想要宽松球衣时，用紧身上衣的尺寸可能选错码。'],
   ['Interpret the chart correctly','Read the units and check whether the chart gives a flat width or a full circumference. Compare like with like. A flat chest measurement of 54 cm corresponds to roughly 108 cm around when doubled. Check both length and width before deciding on the size label.','读清单位与测量口径','确认单位，并区分平铺宽度和一圈的围度。要用同一种口径比较。例如胸宽平量 54 厘米，乘以二约为 108 厘米围度。衣长和宽度都合适后，再确定尺码。'],
   ['Save the selected variant','Keep the chart and the seller’s exact size and colour labels. If the chart omits the measurement you need, ask before paying. If you request an inspection measurement, include the two points between which you want it taken.','保存所选规格','保留卖家尺码表，以及准确的尺码、颜色选项。如果表中缺少关键尺寸，付款前先问清楚。申请验货测量时，写明需要从哪两个点之间量。'],
  ],[worksheet,comparison,qc]],
 ['orientdig-warehouse','OrientDig Warehouse and Parcel Consolidation','OrientDig 仓库与合包：什么时候提交包裹',
  'Check which items have arrived and passed your review, then choose what to ship together.',
  '确认哪些货已到仓并通过核对，再决定哪些一起寄出。',
  [
   ['Review each order separately','Check the warehouse status of every item you intend to ship. Open the respective inspection record and match it to the ordered option. Keep any item with an unresolved issue out of the parcel while you contact the agent.','逐件检查订单','查看计划寄出的每件商品仓库状态。打开各自的验货记录并核对规格。如某件商品仍有问题待处理，联系代购期间先不要把它加入包裹。'],
   ['Compare two packing plans','Make a list of the items to send together. Compare a consolidated parcel with a smaller split where both are supported, using the destination, dimensions and weight available at the time. The preferred option may depend on the shipping methods shown for the items and address.','比较两种打包方案','列出准备一起寄的商品。如果页面支持合包及拆分，用相同目的地和当时可用的尺寸重量比较。合适的方案取决于这些商品和收货地址可选的运输方式。'],
   ['Check dates and address','Look up the current storage details for each item in OrientDig if you plan to wait for another order. When submitting, verify the address, selected items and parcel charges before confirming.','核对仓储时间和地址','如果要等其他订单到仓，在 OrientDig 查看每件商品当前的仓储信息。提交包裹时，再核对收货地址、选中的商品以及包裹费用。'],
  ],[official,help]],
 ['orientdig-returns','OrientDig Returns After QC: What to Send Support','OrientDig 验货后退换：给客服哪些信息',
  'Document a mismatch and check the available after-sales options before submitting the item for overseas shipment.',
  '记录商品差异，并在提交国际包裹前查询可用的售后方式。',
  [
   ['Describe the mismatch precisely','Start with the item order reference and the exact option selected. Then identify what the inspection image shows. For example, write “selected size L, warehouse tag says M” and attach the relevant photo and order line. A concrete comparison makes the request easier to check.','写清具体差异','提供商品订单号和当时下单的规格，再说明验货照片显示了什么。例如写“下单 L，仓库吊牌显示 M”，附上对应验货照片和订单截图。明确的对比更便于核实。'],
   ['Contact the agent at the warehouse stage','OrientDig directs buyers to contact their order agent for return or refund help before international dispatch. Ask which choices are available for this order and whether any deadline or charge applies. The answer can depend on the seller and order status.','在仓库阶段联系代购','OrientDig 引导用户在国际发货前联系订单服务人员处理退换退款。问清这笔订单能选哪些售后方式、是否有时限或费用。具体结果可能取决于卖家和订单状态。'],
   ['Keep the item easy to identify','Leave the affected item out of the international parcel while the request is being evaluated. Retain the supporting photos and the response until the order record confirms the outcome.','让售后商品保持可追踪','售后还在处理中时，先不要将争议商品加入国际包裹。保留验货照与客服答复，直到订单记录显示处理结果。'],
  ],[official,help]],
 ['orientdig-register','OrientDig Sign-Up: Set Up Your Account Before Ordering','OrientDig 注册：第一次下单前要准备什么',
  'Use the official sign-up route and check account access before relying on order and parcel updates.',
  '通过官方入口注册，并在下单前确认能正常访问订单与包裹页面。',
  [
   ['Open the official registration page','Use the Register link on this site and confirm the address belongs to orientdig.com. Complete the details the form currently requests and follow its activation instructions. Use an email inbox you can access when you need to retrieve order communications.','打开官网注册入口','通过本站的注册按钮进入，并确认地址属于 orientdig.com。填写注册表当前要求的信息，按页面提示完成激活。使用日后仍能收到订单通知的邮箱。'],
   ['Check the first order details','Before paying for an item, verify that you can sign in and that the intended marketplace source and variant are visible in your order flow. Keep the seller link, the final variant label and the account order reference once generated.','核对首单记录','首次付款前，确认能正常登录，并能在下单流程看到所选卖家来源和规格。保留卖家链接、最终选项文本，以及生成后的账户订单号。'],
   ['Recover access through the platform','If account activation fails or you need to recover a password, use the instructions in OrientDig’s Help Center and its official account screens. The CNFansSP directory is used to find product links.','通过官网找回访问权限','如账号激活失败或需要找回密码，使用 OrientDig 帮助中心和官方账户页面的流程。CNFansSP 目录用于查找商品链接。'],
  ],[official,help,['OrientDig registration','https://orientdig.com/register/']]],
 ['first-orientdig-order','How to Order on OrientDig: From Seller Link to Delivery','OrientDig 下单流程：从卖家链接到收货',
  'Follow the item order and international parcel as two separate records.',
  '按商品订单和国际包裹两笔记录跟进整个流程。',
  [
   ['Verify the listing and order the variant','Find a product on CNFansSP and use its original listing link in OrientDig. Match the seller and select the correct size, colour and quantity. Compare the current item amount and any domestic charge displayed before submitting the product order.','核对链接后下单','在 CNFansSP 找到商品后，用原卖家链接在 OrientDig 打开。核对卖家，选好尺码、颜色和数量。提交商品订单前，看清页面当前显示的商品金额和可能产生的境内费用。'],
   ['Review what arrives at the warehouse','Follow the item order until it reaches the warehouse. Compare the inspection images to the selected options. If there is an issue, contact the order agent with the relevant image and order reference before selecting that item for your international parcel.','核对仓库收到的实物','通过商品订单跟踪到仓进度，将质检照片与下单规格对照。如果发现问题，准备好对应照片和订单编号，在将商品加入国际包裹前联系订单服务人员。'],
   ['Submit and track the parcel','Select the goods you want shipped, verify the address and review the available delivery methods and freight amount. Save the parcel ID and international tracking reference, which identify the shipment carrying the selected goods.','提交并跟踪包裹','选中要寄出的商品，核对地址后比较可用线路和运费。保存包裹编号与国际运单号，用于后续查询这批货的运输状态。'],
  ],[official,help,worksheet]],
];

export const guides = entries.map(([slug, title, titleZh, description, descriptionZh, sections, sources]) =>
  ({ slug, title, titleZh, description, descriptionZh, sections, sources }),
);

const questions = [
 ['Where do I find the Jersey-60 listing?','Open CNFansSP page 6667. The original Weidian listing ID is 7632511460.','在哪里找 Jersey-60？','打开 CNFansSP 的 6667 号页面。原微店商品号是 7632511460。',2,catalog],
 ['What should I do if a QC photo shows the wrong size?','Save the photo and order reference, then contact the order agent before adding the item to a parcel.','验货照片显示尺码不符怎么办？','保存照片和订单号。在把商品加入包裹之前联系订单服务人员。',3,help],
 ['How do I compare OrientDig shipping quotes?','Compare quotes for the same destination, weight and package dimensions. Recheck the freight on the parcel page.','怎样比较 OrientDig 运费？','用相同目的地、重量和包裹尺寸对照报价。提交前在包裹页面再次核对。',4,help],
 ['How do I search the spreadsheet?','Enter a product name or type. The search sends your keyword to the CNFansSP results page.','怎样搜索选品表？','输入商品名或品类，搜索会将关键词发送到 CNFansSP 的结果页。',1,catalog],
 ['Where do category links go?','They open the matching CNFansSP category. You can then browse the current main-site results.','分类入口会跳到哪里？','进入 CNFansSP 对应的分类页，可在那里浏览主站当前的商品。',1,catalog],
 ['Where do product details come from?','The card links to the CNFansSP record for that specific item. The listing details and photos come from CNFansSP.','商品详情从哪里获取？','商品卡打开 CNFansSP 对应条目。商品信息和图片取自主站。',1,catalog],
 ['Is a catalog listing still available?','Open the seller or OrientDig item page and check the required variant. A visible directory entry can outlast seller stock.','目录里的商品还有货吗？','打开卖家或 OrientDig 商品页，检查所需规格是否有货。目录条目可能在卖家售罄后仍然可见。',1,worksheet],
 ['How do I open a Weidian link in OrientDig?','Copy the full seller product URL into OrientDig’s search and compare the resulting listing with the seller page.','怎样在 OrientDig 打开微店链接？','将完整卖家商品链接粘贴到 OrientDig 搜索框，打开后与卖家原页核对。',2,official],
 ['What if the purchase link cannot load a variant?','Try the full original marketplace link and check whether the seller still lists the selected option.','购买链接无法加载规格怎么办？','尝试完整的原平台链接，并查看卖家是否还提供该选项。',2,converter],
 ['Where do I register?','Open the Register button and complete the form on orientdig.com.','在哪里注册？','点击注册按钮，进入 orientdig.com 完成注册表单。',9,official],
 ['What if I cannot activate my account?','Open the official Help Center and look under Account Assets for registration and activation guidance.','账户无法激活怎么办？','打开官方帮助中心，在账户相关栏目查找注册与激活说明。',9,help],
 ['How do I check clothing size?','Compare the seller’s chart with a similar garment you own. Verify measurement units and whether the chart uses width or circumference.','怎样核对衣服尺码？','用已有的同类合身衣服对比卖家尺码表，确认测量单位以及是平量还是围度。',6,worksheet],
 ['Which colour option should I record?','Keep the seller’s exact variant label and an identifying product image so you can compare them with the order.','应该怎样记录颜色选项？','保留卖家的准确规格名称和有辨识度的商品图，便于与订单核对。',6,worksheet],
 ['What are warehouse QC photos?','They are inspection images of items received at the warehouse. Use the images attached to your own order for your shipment decision.','仓库 QC 照片是什么？','是仓库对收到商品拍摄的验货照片。决定是否寄出时，以自己订单的验货照片为准。',3,official],
 ['Why can historical QC differ from my order?','Earlier photos may show a different option or earlier stock. Confirm your own item and order reference before approving it.','为什么历史 QC 和我的订单不一样？','历史照片可能是不同规格或前一批货。确认放行前要核对自己的实物和订单编号。',3,qc],
 ['When do I pay for international shipping?','Review the freight amount when submitting the package in OrientDig, after selecting the destination and shipping method.','什么时候付国际运费？','在 OrientDig 提交包裹时，选好目的地和运输方式后核对运费金额。',4,official],
 ['What affects an initial shipping estimate?','Destination, package weight and dimensions can affect the options. Save the inputs when comparing estimates.','初步运费估算受哪些因素影响？','目的地、包裹重量和尺寸会影响可选线路。比较时记下用到的各项数据。',4,comparison],
 ['Can I ship several orders together?','Check which items have arrived and been reviewed, then see which are available to select together in OrientDig.','能把几个订单一起寄吗？','先检查哪些商品已到仓并完成验货，再看 OrientDig 是否允许在同一包裹选中这些商品。',7,official],
 ['How long can I leave an item at the warehouse?','Check the current storage policy and the item’s warehouse record before deciding to wait for another delivery.','商品能放在仓库多久？','决定等待其他订单前，查看当前仓储政策以及该商品的仓库记录。',7,help],
 ['Where do I find my international tracking number?','Open the international parcel record and use the carrier reference shown there.','在哪里找国际运单号？','打开国际包裹记录，查看该页面列出的承运商运单号。',5,help],
 ['What if tracking is not updating?','Verify the international reference and last scan. If you contact support, give them the parcel ID, tracking number and last recorded update.','物流没有更新怎么办？','确认国际运单号和最后一条物流记录。联系支持时，提供包裹编号、运单号和最后更新。',5,help],
 ['Can I return an item after QC?','Contact your OrientDig order agent before international dispatch and ask what options and deadlines apply to the specific order.','验货后还能退货吗？','在国际发货前联系 OrientDig 订单服务人员，询问该笔订单可选的售后方式和时限。',8,official],
 ['What if an item has already shipped internationally?','Open the parcel and item records, then ask OrientDig which after-sales steps apply to that delivery status.','已发国际包裹还能怎么处理？','打开包裹及商品订单记录，向 OrientDig 查询当前运输状态适用的售后流程。',8,help],
 ['What is the difference between an item order and a parcel?','An item order tracks a purchase from the seller. An international parcel tracks the shipment of selected warehouse goods to your address.','商品订单和包裹有什么区别？','商品订单对应向卖家采购的货物。国际包裹对应选中的仓库货物寄往收货地址的运输记录。',10,official],
];

export const faq = questions.map(([title, answer, titleZh, answerZh, guide, source], index) =>
  ({ id: 'q-' + (index + 1), title, answer, titleZh, answerZh, guide: guides[guide - 1], source }),
);
