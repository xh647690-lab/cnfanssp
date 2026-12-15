import { buy, catalog, item, marketplace, register, searchURL } from './catalog.mjs';

export const sources = {
  catalog: ['CNFansSP catalog', catalog, 'CNFansSP 商品目录'],
  search: ['CSSBuy search example', searchURL('jersey'), 'CSSBuy 搜索示例'],
  jersey: ['CNFansSP Jersey-60', item, 'CNFansSP Jersey-60 商品详情'],
  weidian: ['Weidian seller page', marketplace, '微店卖家页面'],
  help: ['CSSBuy Help Center', 'https://www.cssbuy.com/shop/helpCenter?id=77', 'CSSBuy 帮助中心'],
  register: ['CSSBuy registration', register, 'CSSBuy 注册'],
  conversion: ['CSSBuy product 7632511460', buy, 'CSSBuy 商品 7632511460'],
  expert: ['CSSBuy Expert Buy', 'https://m.cssbuy.com/expertbuy', 'CSSBuy 手动代购'],
  researchQC: ['CSSBuy warehouse services', 'https://www.cssbuy.com/shop/shipForMe', 'CSSBuy 仓库服务'],
  researchShipping: ['CSSBuy Cost Calculator', 'https://m.cssbuy.com/estimates', 'CSSBuy 运费计算器'],
  researchOrder: ['CSSBuy Buy For Me', 'https://m.cssbuy.com/buyforme', 'CSSBuy 官方代购流程'],
  fees: ['CSSBuy Cost and Fees', 'https://www.cssbuy.com/shop/helpCenter?id=12', 'CSSBuy 费用说明'],
  policy: ['CSSBuy Delivery Policy', 'https://www.cssbuy.com/shop/helpCenter?id=143', 'CSSBuy 运输规则'],
  returns: ['CSSBuy official Q&A', 'https://m.cssbuy.com/', 'CSSBuy 官方常见问题'],
  competitor: ['Superbuy Shipping Calculator', 'https://login.superbuy.com/en/page/query/freight/', 'Superbuy 运费计算器'],
  researchComparison: ['CSSBuy Home shopping guides', 'https://cssbuyhome.com/', 'CSSBuy Home 独立指南']
};

const faqRows = [
  ['What is the CSSBuy spreadsheet?', 'CSSBuy 商品目录是什么？', 'It is a browsing directory with CNFansSP listings. Review the source listing here, then use CSSBuy to manage any order.', '这是使用 CNFansSP 商品数据的浏览目录。先核对原始商品信息，再到 CSSBuy 管理订单。', 'catalog'],
  ["Where do CSSBuy search results open?", "CSSBuy 搜索结果在哪里打开？", "The search box opens CSSBuy’s keyword results with your query filled in. CSSBuy may require sign-in and acceptance of its search conditions to display listings.", "输入关键词后会跳到 CSSBuy 对应结果页。展示具体商品前，CSSBuy 可能要求登录并同意搜索服务条款。", "search"],
  ["Where do category links go?", "分类链接跳到哪里？", "Categories such as Jerseys and Shoes open the corresponding keyword results on CSSBuy. The Other tile opens the platform’s home page for browsing.", "球衣、鞋类等分类会打开 CSSBuy 对应关键词的搜索结果。「其他」进入官网首页，可继续浏览。", "search"],
  ['Where do product details open?', '商品详情在哪里打开？', 'The product name and detail button open the CNFansSP page. Find the original marketplace link beside the product ID.', '点击商品名或详情按钮会打开 CNFansSP。商品 ID 附近可以查看原始平台链接。', 'jersey'],
  ['Which ID identifies Jersey-60?', 'Jersey-60 的商品 ID 是什么？', 'The Weidian item ID is 7632511460. CNFansSP uses 6667 in its own detail URL.', '微店商品 ID 是 7632511460。CNFansSP 详情页地址使用编号 6667。', 'jersey'],
  ['Where can I register for CSSBuy?', '在哪里注册 CSSBuy？', 'Use the registration link on the official CSSBuy domain. The link on this preview carries no invite code.', '请在 CSSBuy 官网的注册页创建账号。此预览的注册链接没有邀请码。', 'register'],
  ["Why does CSSBuy ask me to log in?", "CSSBuy 为什么要求登录？", "You may be able to inspect a product before signing in. The official site can require an account to show search results or manage purchases and parcel records.", "部分商品详情可以直接浏览。查看完整搜索结果、管理采购或查询包裹记录时，官网可能要求登录。", "researchOrder"],
  ["How do I open a Weidian item in CSSBuy?", "怎样在 CSSBuy 打开微店商品？", "Paste the seller’s Weidian URL into CSSBuy’s search field. For item 7632511460, the direct CSSBuy page uses type=micro and the same item ID.", "把微店卖家链接粘贴到 CSSBuy 的搜索框。示例 7632511460 的官网详情地址使用 type=micro，并保留相同的商品 ID。", "conversion"],
  ["What if a seller link fails to import?", "卖家链接导入失败怎么办？", "Verify the original listing and the exact option. If CSSBuy still cannot import it, open Expert Buy and provide the seller URL, item title, variant note, quantity and quoted domestic freight.", "先核对卖家原页和所选规格。如果 CSSBuy 仍无法导入，可打开 Expert Buy，填写卖家链接、商品名称、规格备注、数量和已知国内运费。", "expert"],
  ['Is the directory price my total?', '目录价格是最终总价吗？', 'Use the displayed price to shortlist. Confirm the selected SKU price, domestic delivery and any order charges on the checkout screen.', '目录价格可用于初筛。以结算页所选规格、国内运费及订单费用为准。', 'researchOrder'],
  ['How can I compare clothing sizes?', '怎样比较服装尺码？', 'Measure a garment that fits and compare the same points and units in the seller chart. Keep the exact SKU label used at checkout.', '量一件自己穿着合适的衣服，按商家尺码表相同的部位和单位比较，并保留结算时所选的规格名称。', 'jersey'],
  ['What are warehouse QC photos?', '仓库 QC 照片是什么？', 'They are inspection photos associated with a warehoused item. Check the photos in your own CSSBuy order record.', '它们是仓库验货环节关联到商品的照片，应在你自己的 CSSBuy 订单中查看。', 'researchQC'],
  ['Can older QC photos confirm my item?', '历史 QC 照片能证明我收到的商品一样吗？', 'Older photos are useful for visual comparison. Use your order’s own photos to verify observable color, tags and condition.', '历史照片可作为外观对照。实际颜色、标签和可见状态请核对自己订单的照片。', 'researchQC'],
  ['What should I photograph or note for a mismatch?', '发现货不对板时需要留什么记录？', 'Keep the order ID, selected SKU, the seller image and the warehouse image showing the difference. Describe exactly what differs.', '保留订单号、所选规格、卖家图和能看出差异的仓库图，并具体说明差异。', 'help'],
  ['Can I request a measurement photo?', '可以申请测量照片吗？', 'Check which services appear in the current order. Specify the point to measure, units and angle if you can request another photo.', '先查看当前订单有哪些验货服务。若可申请补拍，请注明测量部位、单位和角度。', 'researchShipping'],
  ['When should I ask about returning an item?', '什么时候应该询问退货？', 'Check the order’s after-sales options promptly after finding a mismatch. Keep the order record and check its current eligibility and deadline.', '发现不符后应尽快查看订单售后选项，保留订单记录，并以当前订单显示的条件和期限为准。', 'help'],
  ['How do I check my warehouse storage deadline?', '如何确认仓储期限？', 'Use the warehoused item record in your account and check its own deadline before leaving it for consolidation.', '进入账户里的入库商品记录，合包等待前先检查该商品单独显示的日期。', 'researchShipping'],
  ['What is parcel consolidation?', '合包是什么意思？', 'Consolidation means selecting multiple eligible warehoused items for one parcel. Review each item and route restriction before submitting.', '合包是把符合条件的多件入库商品放进同一包裹。提交前要逐件确认状态和线路限制。', 'researchOrder'],
  ["What do I need for a shipping estimate?", "估算国际运费需要什么？", "CSSBuy’s calculator asks for destination country, parcel weight in grams, packed dimensions in centimetres and relevant item attributes. Compare eligible routes with the same inputs.", "CSSBuy 运费计算器需要目的国家、包裹克重、打包后的厘米尺寸和商品属性。用同一组数据比较可用线路。", "researchShipping"],
  ['Why can the final shipping amount change?', '国际运费为什么可能变化？', 'The final charge can depend on packed weight, dimensions and selected options. Review the parcel’s updated breakdown.', '最终金额可能取决于打包后的重量、尺寸和所选服务，需核对包裹更新后的费用明细。', 'researchOrder'],
  ['Where can I verify the seller’s current option?', '在哪里核实卖家当前规格？', 'Open the seller link from the CNFansSP detail page and match the size, color and option label against the order before submitting.', '从 CNFansSP 详情打开卖家链接，提交前将尺码、颜色和规格名称与待提交订单逐项比对。', 'weidian'],
  ['How do I track a dispatched parcel?', '包裹发出后怎么查物流？', 'Open the CSSBuy parcel record, copy the international tracking number and check the carrier shown there. Keep the parcel ID for support.', '打开 CSSBuy 包裹记录，复制国际运单号，并查看记录所示的承运商。需要客服时保留包裹编号。', 'researchShipping'],
  ["What if the catalog cannot refresh?", "商品目录暂时无法更新怎么办？", "Open CNFansSP to check the latest source listing or search for the item by name on CSSBuy. If you saved a seller URL, paste it into CSSBuy directly.", "可以打开 CNFansSP 查看最新原始商品信息，也可以在 CSSBuy 中用商品名搜索。已保存卖家链接时，可直接粘贴到 CSSBuy。", "catalog"],
  ["What if CSSBuy tracking has not updated?", "CSSBuy 物流一直不更新怎么办？", "Check whether the last entry is a label or a carrier scan. Note the timestamp and carrier shown in the parcel record, then contact CSSBuy with the parcel ID and last event if the route’s expected progress has passed.", "先区分最后一条记录是生成面单还是承运商扫描。记下包裹记录里的时间和承运商；超过该线路预期进度后，带上包裹号和最后一次物流事件咨询 CSSBuy。", "help"],
];
export const faqs = faqRows.map(([q, zhQ, a, zhA, ref], index) => ({
  id: 'question-' + (index + 1), q, zhQ, a, zhA, ref, page: Math.floor(index / 6) + 1
}));

export const guides = [
  {
    slug:'cssbuy-spreadsheet', keyword:'CSSBuy spreadsheet',
    title:'How to use the CSSBuy spreadsheet', zhTitle:'怎样用 CSSBuy 商品目录找货',
    summary:'Turn a product search into a verified shortlist using CNFansSP and the original seller listing.', zhSummary:'用 CNFansSP 搜索和卖家原页建立可核实的商品清单。',
    sections:[
      ["Search by product type", "用商品类型搜索", "Search for jersey on CSSBuy and see that the result heading matches your keyword. Sign in if CSSBuy asks, then compare the marketplace tabs. If you already have a CNFansSP entry, use it to recover the seller URL and paste that URL into CSSBuy, which is useful when several listings use the same photos.", "在 CSSBuy 搜索 jersey，先核对结果页标题中的关键词。按官网提示登录后，可以在不同平台标签之间比较。手上已有 CNFansSP 条目时，可从中提取卖家链接，再粘贴到 CSSBuy，避免把使用同一张图片的其他商品当成目标。"],
      ['Match the original seller listing','核对卖家原页','Use Jersey-60 as a worked example. The catalog detail page ends in 6667.html, while the original Weidian listing uses item ID 7632511460. Keep both URLs in your shortlist. This avoids sending a catalog page to a purchasing agent that expects a marketplace link.','以 Jersey-60 为例，目录详情页以 6667.html 结尾，微店商品 ID 则是 7632511460。把两条地址都保留在清单中，避免把目录页链接误填到需要原始卖家地址的代购平台。'],
      ['Compare before ordering','提交订单前做最后一次比对','Compare the seller name, current SKU, stock and shipping within China. A different color may have a different price. If a card shows an older price, replace it in your shortlist with the amount for the exact SKU and note when you checked it.','核对卖家、当前规格、库存和中国境内运费。不同颜色可能有不同价格。如果目录卡片显示较早的价格，就在清单中写下目标规格的现价和核对时间。']
    ], refs:['catalog','search','jersey','researchComparison']
  },
  {
    slug:'cssbuy-weidian-link', keyword:'CSSBuy Weidian link',
    title:'Open a Weidian link in CSSBuy', zhTitle:'怎样在 CSSBuy 打开微店链接',
    summary:'Read the original item ID, understand the CSSBuy link format, and check the imported item.', zhSummary:'识别原始商品 ID，查看 CSSBuy 链接格式，并核对导入结果。',
    sections:[
      ['Copy the full marketplace address','复制完整平台地址','From the product’s CNFansSP details, follow the Weidian link and capture the complete address. For Jersey-60 the query contains itemID=7632511460. Keep the marketplace domain alongside that number so it remains clear what system assigned it.','从 CNFansSP 商品详情进入微店，复制完整地址。Jersey-60 的链接查询参数包含 itemID=7632511460。把平台域名和这个数字一起记录，之后可以区分微店编号和目录编号。'],
      ["Use the verified product route", "使用已核对的商品入口", "For Weidian item 7632511460, the CSSBuy address resolves to /shop/goodsDetail?type=micro&id=7632511460. The public page displayed a jersey listing with size options. For another product, start with its seller URL so CSSBuy can identify the marketplace and item ID.", "微店商品 7632511460 的 CSSBuy 地址最终打开 /shop/goodsDetail?type=micro&id=7632511460，公开页面展示了球衣和可选尺码。其他商品应从卖家原链接开始，让 CSSBuy 识别对应平台和商品 ID。"],
      ["Check the import or use Expert Buy", "核对导入结果或使用手动代购", "Compare the imported title, first image and exact SKU against the seller page. If the link still fails after confirming the seller page is live, use CSSBuy Expert Buy. Supply the seller URL, item title, image if needed, quantity, option notes and the seller’s domestic shipping charge.", "对照卖家原页核对导入的标题、主图和具体规格。如果确认卖家页面仍有效，但 CSSBuy 导入失败，可以使用 Expert Buy，填写卖家网址、商品名、必要的图片、数量、规格和卖家给出的国内运费。"]
    ], refs:['jersey','weidian','conversion','expert']
  },
  {
    slug:'cssbuy-registration', keyword:'CSSBuy registration',
    title:'CSSBuy registration and your first order', zhTitle:'CSSBuy 注册与首单核对',
    summary:'Open the official account form and build a verifiable first order from a source link.', zhSummary:'使用官网注册入口，从已核对的卖家链接准备首单。',
    sections:[
      ["Open the official signup form", "打开官网注册表单", "Start with the official CSSBuy signup form on cssbuy.com. This directory links to the standard registration page. Check the selected destination and keep your account confirmation within the official site or its official app.", "从 cssbuy.com 的官方注册表单开始。本站按钮直达标准注册入口。确认你所选择的目的地，并在官网或官方应用内完成账号确认。"],
      ['Prepare one easy-to-verify item','先选一件容易核对的商品','Choose a seller listing with clear variants and a readable size chart. Save the original link, the selected variant name and the quantity. After import, compare the order screen with those details and check the domestic delivery amount before submitting.','选择规格明确、尺码表清晰的商品，保存卖家原链接、所选规格名称和数量。导入后逐项对照订单页面，并在提交前检查中国境内运费。'],
      ['Keep separate records','把采购订单和国际包裹分开记录','Save the CSSBuy order reference when it appears. Later, if you submit a parcel, save that identifier separately. Use the order reference to discuss the item or its options and the parcel reference to discuss packing or international movement.','采购订单生成后保存订单号。以后提交国际包裹时，再单独保存包裹号。咨询商品或规格时用订单号，咨询打包和国际物流时用包裹号。']
    ], refs:['register','researchOrder','help']
  },
  {
    slug:'cssbuy-qc-photos', keyword:'CSSBuy QC photos',
    title:'How to review CSSBuy QC photos', zhTitle:'怎样核对 CSSBuy 仓库 QC 照片',
    summary:'Compare your order’s images against the seller’s option photos and record visible discrepancies.', zhSummary:'把自己订单的仓库图与卖家规格图对照，并记录可见差异。',
    sections:[
      ['Use the photos tied to your order','使用自己订单对应的照片','Find the item in your account and confirm the order ID and SKU before judging the images. Older QC photos from another purchase can help you identify useful angles, but your own photos are the evidence for the received item.','先在账户里确认订单号和规格，再查看对应的仓库图片。其他人或历史订单的照片可以帮助你选择对照角度，实际入库商品以自己的订单照片为准。'],
      ['Compare five visible details','按五项可见细节核对','Check the overall color, size tag, selected style, quantity and visible damage against your order. For Jersey-60, use the seller’s option image rather than a different size or color. Lighting may shift color, so compare multiple angles before describing a mismatch.','对照订单核对整体颜色、尺码标签、款式、数量和可见破损。以 Jersey-60 为例，应使用卖家同一规格的图片。光线会影响颜色判断，确认差异前建议查看多个角度。'],
      ["Request a photo with a clear instruction", "提出具体的补拍要求", "CSSBuy lists inspection photos under its warehouse services. When the order offers another photo, ask for one specific view, such as the chest measured flat from seam to seam in centimetres. Keep the warehouse photo and matching seller image with the order inquiry.", "CSSBuy 仓库服务包含验货照片。如果订单提供补拍入口，写清要看的具体角度，例如球衣平铺后从一侧接缝到另一侧测量胸宽，并用厘米显示。咨询订单时附上仓库图和对应卖家图片。"]
    ], refs:['researchQC','jersey','help']
  },
  {
    slug:'cssbuy-jersey-size-guide', keyword:'CSSBuy jersey size guide',
    title:'Choose a jersey size from a seller chart', zhTitle:'怎样按卖家尺码表选球衣',
    summary:'Compare flat garment measurements and check that your selected SKU matches the size chart.', zhSummary:'用平铺实测数据比较，并核对所选规格是否使用同一张尺码表。',
    sections:[
      ['Measure a jersey you already wear','先量一件穿着合适的球衣','Lay the shirt flat and measure chest width, body length and any other points the seller shows. Write down whether you measured across the garment or all the way around. Compare flat widths with flat widths and circumference with circumference.','把穿着合适的球衣平铺，测量胸宽、衣长以及卖家尺码表里列出的其他部位。记下测量的是平铺宽度还是一圈围度，比较时保证口径一致。'],
      ["Match the seller’s chart to the CSSBuy option", "确认尺码表对应 CSSBuy 所选规格", "The CSSBuy example displays M through XXXL. Check the same seller variant and cut before relying on those letters. Record the seller’s chest width and body length for your intended size. For example, compare your 54 cm flat chest measurement with the seller’s flat width, and use the chart’s stated unit.", "CSSBuy 示例显示 M 到 XXXL。先确认卖家页面和 CSSBuy 所选的是同一款式和版型，再记录目标尺码的胸宽和衣长。例如实测平铺胸宽为 54 厘米，就应与尺码表中以厘米标注的平铺胸宽对照。"],
      ['Recheck after stock arrives','入库后复核标签和尺寸','Save the chart and the selected SKU before submitting. At the warehouse, compare the photographed size tag with the order. If exact fit matters, check whether a measurement photo is available and specify the two points you want measured.','提交前保存尺码表和所选规格。入库后对照仓库照片中的尺码标签。有较严格的合身要求时，可以查看是否能申请测量图，并指明测量起点和终点。']
    ], refs:['jersey','weidian','researchQC']
  },
  {
    slug:'cssbuy-shipping-estimate', keyword:'CSSBuy shipping calculator',
    title:'CSSBuy Shipping Calculator and Volumetric Weight', zhTitle:'CSSBuy 运费计算器与体积重量',
    summary:'Compare eligible routes with consistent parcel measurements and a clear fee breakdown.', zhSummary:'用相同包裹数据比较可用线路，并逐项核对费用。',
    sections:[
      ["Use the calculator’s actual inputs", "按运费计算器要求填写", "Open CSSBuy’s Cost Calculator and enter the destination country, parcel weight in grams, packed dimensions in centimetres, and the item attributes. For example, a box measuring 40 × 30 × 20 cm has a volume of 24,000 cm³. A route with a divisor of 6,000 would calculate 4 kg of volumetric weight. Check each route’s rule before using that figure.", "打开 CSSBuy Cost Calculator，填写目的国家、重量（克）、打包尺寸（厘米）和商品属性。例如 40 × 30 × 20 厘米的箱子体积为 24,000 立方厘米。若线路使用 6,000 的除数，体积重为 4 公斤。实际计费时核对对应线路规则。"],
      ["Compare the same parcel across routes", "用同一包裹数据比较线路", "Record the first-weight charge, additional increment, restrictions and transit range for each eligible result. For a CSSBuy versus Superbuy estimate, enter the same destination, weight, dimensions and item attributes in both calculators and compare the displayed totals and services.", "记录各条可用线路的首重、续重计费单位、限制和时效范围。对比 CSSBuy 和 Superbuy 时，在两边填写同一目的地、重量、尺寸和商品属性，再比较总价及所含服务。"],
      ['Recheck the packed parcel','打包完成后重查报价','Use the actual packed dimensions when they become available. Check whether the quote is an estimate or a payable balance and review each line in the current order screen. Keep the quote date with your notes when comparing another parcel.','拿到打包后的实测尺寸后再查一次。看清页面展示的是预估费用还是应付金额，逐项核对当前包裹页面的费用。保存报价时间，便于与之后的包裹预算区分。']
    ], refs:['researchShipping','policy','competitor']
  },
  {
    slug:'cssbuy-parcel-consolidation', keyword:'CSSBuy parcel consolidation',
    title:'Consolidate warehouse items into one parcel', zhTitle:'怎样把入库商品合并成一个包裹',
    summary:'Decide which items can ship together based on inspection results, deadlines and route eligibility.', zhSummary:'根据验货情况、仓储期限和线路条件判断哪些商品可以合包。',
    sections:[
      ['Shortlist items that are ready','先选可以发出的商品','Open your warehouse list. Check that each intended item is marked as warehoused, its selected SKU matches the photos, and no return or inspection inquiry is still open. Record the storage deadline for every item you plan to hold.','打开仓库商品列表，确认各件商品已入库、规格与仓库图一致，并且没有仍在处理的退货或验货咨询。记录计划继续等待的每件商品对应的仓储截止日期。'],
      ["Check whether one carton suits the route", "核对合包后是否仍符合线路条件", "CSSBuy offers parcel consolidation. Compare the combined box against an alternative split using the calculator. Check the longest side, total dimensions and commodity restrictions for each result. Saving one first-weight charge can be outweighed by a larger carton’s billed weight.", "CSSBuy 支持仓库合包。可在运费计算器中比较合包和分包，检查最长边、总尺寸和商品限制。合包省下的首重费用，有时会被更大箱子的计费重量抵消。"],
      ['Review the final submission','提交前核对最终清单','Read the item quantities, destination, selected route and optional services on the parcel preview. Keep a copy of the parcel reference once submitted so the original purchase orders remain easy to distinguish from the shipment.','提交前查看包裹预览中的商品数量、收件信息、线路和增值服务。提交后保存包裹编号，方便查询时把采购订单和国际运输记录区分开。']
    ], refs:['researchOrder','researchShipping','help']
  },
  {
    slug:'cssbuy-parcel-tracking', keyword:'CSSBuy parcel tracking',
    title:'Track a CSSBuy parcel after dispatch', zhTitle:'CSSBuy 国际包裹发出后怎么查',
    summary:'Separate seller delivery from international tracking and prepare the details support needs.', zhSummary:'区分卖家发往仓库与国际物流，并准备客服查询需要的信息。',
    sections:[
      ['Identify the stage','先确定当前物流阶段','Compare the record type before reading a tracking number. Seller-to-warehouse delivery is part of the purchase order. International movement starts from the separately submitted parcel. An item sitting in warehouse storage can have a domestic delivery record without an international tracking number.','先看记录类型，再看运单号。卖家寄往仓库属于采购订单，国际运输属于另外提交的包裹。商品即使有国内运单并已入库，也可能还没有国际运单号。'],
      ["Distinguish label creation from collection", "区分生成面单与承运商揽收", "Open CSSBuy’s parcel record and note the carrier and reference it displays. A label can appear before the first physical scan. If another carrier is listed after handover, check the new reference for local delivery and retain both numbers for support.", "打开 CSSBuy 包裹记录，记下所示承运商和运单号。系统可能先生成面单，之后才有实际揽收扫描。若交接后出现新的承运商，可用新的编号查询末端派送，并保留两组编号供客服查验。"],
      ['Send a specific support inquiry','向客服描述具体的查询点','Provide the parcel ID, route, latest scan and the event you expected next. Ask whether the parcel is awaiting pickup, in linehaul or handed over to another carrier. Keep personal address information inside the official account support flow.','提供包裹编号、线路、最后一条物流扫描，以及你要确认的下一环节。可以询问是否待揽收、干线运输中，或已交接给下一家承运商。收件地址等信息在官方客服流程中提供。']
    ], refs:['researchShipping','policy','help']
  },
  {
    slug:'cssbuy-fees-and-total', keyword:'CSSBuy fees',
    title:'Budget item costs and CSSBuy shipping', zhTitle:'CSSBuy 购物费用怎样分项预算',
    summary:'Build a cost sheet that keeps the seller price, domestic delivery and international parcel separate.', zhSummary:'把卖家标价、国内配送和国际包裹费用拆开记录。',
    sections:[
      ["Write down the costs in both stages", "分两阶段记录费用", "On the CSSBuy item page, write down the chosen SKU, unit price, quantity and the domestic segment. CSSBuy’s fee guide describes product price, China freight, international freight and service charges. For example, a ¥99 item plus ¥10 domestic delivery starts at ¥109 before any applicable fees or international shipping.", "在 CSSBuy 商品页记录所选规格、单价、数量和国内段运费。官网费用说明列出了商品价、国内运费、国际运费和服务费。例如单件 99 元加 10 元国内运费，计入其他适用费用和国际运费前为 109 元。"],
      ['Keep parcel costs on a separate line','把国际包裹费用单独记录','Use your eligible route quote to enter international shipping. Keep optional services and any displayed payment or handling charges in separate columns. If the warehouse updates the quote after measuring the packed parcel, replace the provisional amount with the new figure.','按可用线路的报价估算国际运费。把增值服务和页面显示的支付或操作费用分列。仓库打包实测后更新报价时，用新金额替换临时估值。'],
      ['Check the amount actually payable','核对真正应付的金额','Before paying, open the current breakdown and compare it line by line against your estimate. If you add a coupon, confirm it changes the payable total for the correct parcel. Keep any route or destination-specific charges visible when comparing two quotes.','支付前打开当前费用明细，与自己的预算逐项比对。使用优惠券时，确认它确实降低了目标包裹的应付金额。比较报价时，同时保留线路或目的地相关费用。']
    ], refs:['fees','researchShipping','conversion']
  },
  {
    slug:'cssbuy-returns-after-qc', keyword:'CSSBuy returns after QC',
    title:'Request help after a CSSBuy QC mismatch', zhTitle:'CSSBuy 仓库验货不符后怎样处理',
    summary:'Document the mismatch and check the item’s current after-sales options before submitting a parcel.', zhSummary:'记录货不对板的证据，发包裹前查看当前订单的售后选项。',
    sections:[
      ['Document the difference','记录订单与实物的差异','Keep the order number, selected SKU and the seller listing image. Match the warehouse photo to the same view when possible. Use a specific description such as “ordered the blue option, photo shows black” and include the image number if it is visible.','保留订单号、所选规格和卖家原图。尽量使用相同角度的仓库图说明差异。描述应具体，例如「订单选蓝色，仓库图显示黑色」，能看到图片编号也可附上。'],
      ["Check the seller and warehouse conditions", "核对卖家和仓库的退货条件", "CSSBuy’s public FAQ describes returns as conditional on seller acceptance, how long the item has been warehoused and return shipping. Open the affected order promptly and check the actual deadline, eligibility and quoted charges. Attach the SKU and comparison photos when asking CSSBuy to review the case.", "CSSBuy 官方问答列出了卖家接受退货、商品入库时长和退回运费等条件。尽快打开出问题的订单，核对该订单的实际截止日期、资格和费用。向 CSSBuy 申请核查时附上具体规格和对照照片。"],
      ['Resolve the request before parcel submission','处理确认后再发包裹','Keep the affected item out of your international parcel while you wait for clarification. Record the outcome and any replacement SKU. If the seller sends a replacement, compare its new QC images against the original notes before adding it to a parcel.','等待确认期间先别把有疑问的商品加入国际包裹。保存处理结果和换货规格；若卖家补发，收到新的验货照片后，用最初记录复核，再决定是否加入包裹。']
    ], refs:['returns','researchQC','help']
  }
];
