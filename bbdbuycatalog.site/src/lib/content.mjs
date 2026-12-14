export const sources = {
  catalog: ['CNFansSP catalog', 'https://www.cnfanssp.com/AllProducts/', 'CNFansSP 商品目录'],
  search: ['CNFansSP search example', 'https://www.cnfanssp.com/search.html?channelid=2&keywords=Jersey', 'CNFansSP 搜索示例'],
  jersey: ['CNFansSP Jersey-60', 'https://www.cnfanssp.com/AllProducts/6667.html', 'CNFansSP Jersey-60 商品详情'],
  weidian: ['Weidian seller page', 'https://weidian.com/item.html?itemID=7632511460', '微店卖家页面'],
  help: ['BBDBuy Help Center', 'https://www.bbdbuyeu.com/help', 'BBDBuy 帮助中心'],
  register: ['BBDBuy registration', 'https://www.bbdbuyeu.com/register', 'BBDBuy 注册'],
  terms: ['BBDBuy Terms of Service', 'https://www.bbdbuyeu.com/help?cat=other&article=terms', 'BBDBuy 服务条款'],
  conversion: ['Pandaback · BBDBuy link guide', 'https://pandaback.cc/en/agents/bbdbuy', 'Pandaback 的 BBDBuy 链接指南'],
  researchQC: ['Repsheet · BBDBuy spreadsheet & QC', 'https://repsheet.net/spreadsheet/bbdbuy', 'Repsheet 的 BBDBuy 目录与验货参考'],
  researchShipping: ['BBDBuy.net · shipping and tools guide', 'https://bbdbuy.net/tools/', 'BBDBuy.net 的运费及工具指南'],
  researchOrder: ['BBDBuy.net · ordering walkthrough', 'https://bbdbuy.net/guide/', 'BBDBuy.net 的下单指南'],
  researchComparison: ['KakoBuy Picklist · product and category browsing', 'https://kakobuypicklist.com/', 'KakoBuy Picklist 的商品及分类浏览']
};

const faqRows = [
  ['What is the BBDBuy spreadsheet?', 'BBDBuy 商品目录是什么？', 'It is a browsing directory with CNFansSP listings. Review the source listing here, then use BBDBuy to manage any order.', '这是使用 CNFansSP 商品数据的浏览目录。先核对原始商品信息，再到 BBDBuy 管理订单。', 'catalog'],
  ['Where do search results open?', '搜索结果在哪里打开？', 'The search box opens matching results on CNFansSP. Try Jersey for the sample product.', '搜索框会打开 CNFansSP 对应的结果页。可输入 Jersey 查找示例商品。', 'search'],
  ['Where do category links go?', '分类链接跳到哪里？', 'They open the matching category on CNFansSP. Use the main catalog when you want to browse across categories.', '分类链接打开 CNFansSP 的对应分类。跨分类浏览时可以进入主站的全部商品。', 'catalog'],
  ['Where do product details open?', '商品详情在哪里打开？', 'The product name and detail button open the CNFansSP page. Find the original marketplace link beside the product ID.', '点击商品名或详情按钮会打开 CNFansSP。商品 ID 附近可以查看原始平台链接。', 'jersey'],
  ['Which ID identifies Jersey-60?', 'Jersey-60 的商品 ID 是什么？', 'The Weidian item ID is 7632511460. CNFansSP uses 6667 in its own detail URL.', '微店商品 ID 是 7632511460。CNFansSP 详情页地址使用编号 6667。', 'jersey'],
  ['Where can I register for BBDBuy?', '在哪里注册 BBDBuy？', 'Use the registration link on the official BBDBuy domain. The link on this preview carries no invite code.', '请在 BBDBuy 官网的注册页创建账号。此预览的注册链接没有邀请码。', 'register'],
  ['Why does the purchase link open a login page?', '购买链接为什么会打开登录页？', 'BBDBuy can send signed-out visitors to login. After signing in, reopen the same product link and compare the imported listing with the seller page.', '未登录时 BBDBuy 可能先打开登录页。登录后重新打开商品链接，再核对导入信息与卖家页面是否一致。', 'conversion'],
  ['How do I open a Weidian item in BBDBuy?', '怎样在 BBDBuy 打开微店商品？', 'Copy the full seller URL. The documented BBDBuy link format carries that complete URL, including itemID. Check the seller and variant when it opens.', '复制完整卖家链接。已查到的 BBDBuy 链接格式会携带包含 itemID 的完整链接，打开后请核对卖家和规格。', 'conversion'],
  ['What if a seller link fails to import?', '卖家链接导入失败怎么办？', 'Open the seller page first to check the item and availability. If BBDBuy offers a manual order, enter only verified listing and option information.', '先打开卖家页面检查商品和可售状态。如果 BBDBuy 提供手动代购表单，只填写已核对的商品和规格信息。', 'researchShipping'],
  ['Is the directory price my total?', '目录价格是最终总价吗？', 'Use the displayed price to shortlist. Confirm the selected SKU price, domestic delivery and any order charges on the checkout screen.', '目录价格可用于初筛。以结算页所选规格、国内运费及订单费用为准。', 'researchOrder'],
  ['How can I compare clothing sizes?', '怎样比较服装尺码？', 'Measure a garment that fits and compare the same points and units in the seller chart. Keep the exact SKU label used at checkout.', '量一件自己穿着合适的衣服，按商家尺码表相同的部位和单位比较，并保留结算时所选的规格名称。', 'jersey'],
  ['What are warehouse QC photos?', '仓库 QC 照片是什么？', 'They are inspection photos associated with a warehoused item. Check the photos in your own BBDBuy order record.', '它们是仓库验货环节关联到商品的照片，应在你自己的 BBDBuy 订单中查看。', 'researchQC'],
  ['Can older QC photos confirm my item?', '历史 QC 照片能证明我收到的商品一样吗？', 'Older photos are useful for visual comparison. Use your order’s own photos to verify observable color, tags and condition.', '历史照片可作为外观对照。实际颜色、标签和可见状态请核对自己订单的照片。', 'researchQC'],
  ['What should I photograph or note for a mismatch?', '发现货不对板时需要留什么记录？', 'Keep the order ID, selected SKU, the seller image and the warehouse image showing the difference. Describe exactly what differs.', '保留订单号、所选规格、卖家图和能看出差异的仓库图，并具体说明差异。', 'help'],
  ['Can I request a measurement photo?', '可以申请测量照片吗？', 'Check which services appear in the current order. Specify the point to measure, units and angle if you can request another photo.', '先查看当前订单有哪些验货服务。若可申请补拍，请注明测量部位、单位和角度。', 'researchShipping'],
  ['When should I ask about returning an item?', '什么时候应该询问退货？', 'Check the order’s after-sales options promptly after finding a mismatch. Keep the order record and check its current eligibility and deadline.', '发现不符后应尽快查看订单售后选项，保留订单记录，并以当前订单显示的条件和期限为准。', 'help'],
  ['How do I check my warehouse storage deadline?', '如何确认仓储期限？', 'Use the warehoused item record in your account and check its own deadline before leaving it for consolidation.', '进入账户里的入库商品记录，合包等待前先检查该商品单独显示的日期。', 'researchShipping'],
  ['What is parcel consolidation?', '合包是什么意思？', 'Consolidation means selecting multiple eligible warehoused items for one parcel. Review each item and route restriction before submitting.', '合包是把符合条件的多件入库商品放进同一包裹。提交前要逐件确认状态和线路限制。', 'researchOrder'],
  ['What do I need for a shipping estimate?', '估算国际运费需要什么？', 'Prepare the destination, postcode, package weight, dimensions and any special item characteristics. Compare eligible routes using the same inputs.', '准备目的地、邮编、包裹重量、尺寸和商品特殊属性。比较可用线路时使用同一组输入。', 'researchShipping'],
  ['Why can the final shipping amount change?', '国际运费为什么可能变化？', 'The final charge can depend on packed weight, dimensions and selected options. Review the parcel’s updated breakdown.', '最终金额可能取决于打包后的重量、尺寸和所选服务，需核对包裹更新后的费用明细。', 'researchOrder'],
  ['Where can I verify the seller’s current option?', '在哪里核实卖家当前规格？', 'Open the seller link from the CNFansSP detail page and match the size, color and option label against the order before submitting.', '从 CNFansSP 详情打开卖家链接，提交前将尺码、颜色和规格名称与待提交订单逐项比对。', 'weidian'],
  ['How do I track a dispatched parcel?', '包裹发出后怎么查物流？', 'Open the BBDBuy parcel record, copy the international tracking number and check the carrier shown there. Keep the parcel ID for support.', '打开 BBDBuy 包裹记录，复制国际运单号，并查看记录所示的承运商。需要客服时保留包裹编号。', 'researchShipping'],
  ['What if the catalog cannot refresh?', '商品目录暂时无法更新怎么办？', 'Open CNFansSP directly to check the latest details. The preview labels older verified listings when a live refresh fails.', '直接打开 CNFansSP 查看最新详情。实时更新失败时，预览会标注当前展示的是最近核实的商品。', 'catalog'],
  ['What does a dispatch status mean?', '发货状态应该怎么看？', 'Check whether the status belongs to the purchase order or the international parcel. Seller-to-warehouse transit and international dispatch use separate records.', '先分清状态属于采购订单还是国际包裹。卖家到仓与国际发货分属不同记录。', 'researchOrder']
];
export const faqs = faqRows.map(([q, zhQ, a, zhA, ref], index) => ({
  id: 'question-' + (index + 1), q, zhQ, a, zhA, ref, page: Math.floor(index / 6) + 1
}));

export const guides = [
  {
    slug:'bbdbuy-spreadsheet', keyword:'BBDBuy spreadsheet',
    title:'How to use the BBDBuy spreadsheet', zhTitle:'怎样用 BBDBuy 商品目录找货',
    summary:'Turn a product search into a verified shortlist using CNFansSP and the original seller listing.', zhSummary:'用 CNFansSP 搜索和卖家原页建立可核实的商品清单。',
    sections:[
      ['Start with a short search','从短关键词开始','Enter an item type such as Jersey in the search box. CNFansSP opens a matching results page. If the query is broad, open the category first and compare a few listings. Save the individual product URLs so you can return to the same items after comparing images and prices.','在搜索框输入 Jersey 这样的商品类型，CNFansSP 会打开对应结果页。如果范围太宽，先进入对应分类，再选几件对比。保存各自的商品详情地址，方便看完图片和标价后回到同一件商品。'],
      ['Match the original seller listing','核对卖家原页','Use Jersey-60 as a worked example. The catalog detail page ends in 6667.html, while the original Weidian listing uses item ID 7632511460. Keep both URLs in your shortlist. This avoids sending a catalog page to a purchasing agent that expects a marketplace link.','以 Jersey-60 为例，目录详情页以 6667.html 结尾，微店商品 ID 则是 7632511460。把两条地址都保留在清单中，避免把目录页链接误填到需要原始卖家地址的代购平台。'],
      ['Compare before ordering','提交订单前做最后一次比对','Compare the seller name, current SKU, stock and shipping within China. A different color may have a different price. If a card shows an older price, replace it in your shortlist with the amount for the exact SKU and note when you checked it.','核对卖家、当前规格、库存和中国境内运费。不同颜色可能有不同价格。如果目录卡片显示较早的价格，就在清单中写下目标规格的现价和核对时间。']
    ], refs:['catalog','search','jersey','researchComparison']
  },
  {
    slug:'bbdbuy-weidian-link', keyword:'BBDBuy Weidian link',
    title:'Open a Weidian link in BBDBuy', zhTitle:'怎样在 BBDBuy 打开微店链接',
    summary:'Read the original item ID, understand the BBDBuy link format, and check the imported item.', zhSummary:'识别原始商品 ID，查看 BBDBuy 链接格式，并核对导入结果。',
    sections:[
      ['Copy the full marketplace address','复制完整平台地址','From the product’s CNFansSP details, follow the Weidian link and capture the complete address. For Jersey-60 the query contains itemID=7632511460. Keep the marketplace domain alongside that number so it remains clear what system assigned it.','从 CNFansSP 商品详情进入微店，复制完整地址。Jersey-60 的链接查询参数包含 itemID=7632511460。把平台域名和这个数字一起记录，之后可以区分微店编号和目录编号。'],
      ['Open the BBDBuy route','打开 BBDBuy 商品入口','The documented BBDBuy format uses /item/details with the complete, URL-encoded Weidian address in its url parameter. The direct sample link redirected an unauthenticated visitor to login during review. If login opens, sign in and reopen the original BBDBuy product link.','查到的 BBDBuy 链接格式为 /item/details，url 参数填写完整且经过 URL 编码的微店地址。实测示例在未登录时打开了登录页。遇到这种情况，可以登录后再打开原购买链接。'],
      ['Check what BBDBuy imported','核对平台导入的信息','Match the imported title and primary photo to the seller page. Then check the selected variant, unit price and availability. If import fails, confirm that the seller page still opens and use the purchasing options shown in your BBDBuy account.','先比对导入的标题、主图，再看所选规格、单价及库存。如果导入失败，先确认卖家原页仍可打开，再查看 BBDBuy 账户内提供的代购选项。']
    ], refs:['jersey','weidian','conversion','help']
  },
  {
    slug:'bbdbuy-registration', keyword:'BBDBuy registration',
    title:'BBDBuy registration and your first order', zhTitle:'BBDBuy 注册与首单核对',
    summary:'Open the official account form and build a verifiable first order from a source link.', zhSummary:'使用官网注册入口，从已核对的卖家链接准备首单。',
    sections:[
      ['Use the platform’s form','从平台官网入口注册','Start at the official BBDBuy registration page. Some community links include an invite code. This preview uses the direct registration route, so consult your account for any current promotion and read the terms before relying on it.','从 BBDBuy 官网注册页开始。部分社区链接附有邀请码，本预览使用直接注册入口。想使用优惠时，请在账户中查看当前活动及对应条款。'],
      ['Prepare one easy-to-verify item','先选一件容易核对的商品','Choose a seller listing with clear variants and a readable size chart. Save the original link, the selected variant name and the quantity. After import, compare the order screen with those details and check the domestic delivery amount before submitting.','选择规格明确、尺码表清晰的商品，保存卖家原链接、所选规格名称和数量。导入后逐项对照订单页面，并在提交前检查中国境内运费。'],
      ['Keep separate records','把采购订单和国际包裹分开记录','Save the BBDBuy order reference when it appears. Later, if you submit a parcel, save that identifier separately. Use the order reference to discuss the item or its options and the parcel reference to discuss packing or international movement.','采购订单生成后保存订单号。以后提交国际包裹时，再单独保存包裹号。咨询商品或规格时用订单号，咨询打包和国际物流时用包裹号。']
    ], refs:['register','terms','researchOrder']
  },
  {
    slug:'bbdbuy-qc-photos', keyword:'BBDBuy QC photos',
    title:'How to review BBDBuy QC photos', zhTitle:'怎样核对 BBDBuy 仓库 QC 照片',
    summary:'Compare your order’s images against the seller’s option photos and record visible discrepancies.', zhSummary:'把自己订单的仓库图与卖家规格图对照，并记录可见差异。',
    sections:[
      ['Use the photos tied to your order','使用自己订单对应的照片','Find the item in your account and confirm the order ID and SKU before judging the images. Older QC photos from another purchase can help you identify useful angles, but your own photos are the evidence for the received item.','先在账户里确认订单号和规格，再查看对应的仓库图片。其他人或历史订单的照片可以帮助你选择对照角度，实际入库商品以自己的订单照片为准。'],
      ['Compare five visible details','按五项可见细节核对','Check the overall color, size tag, selected style, quantity and visible damage against your order. For Jersey-60, use the seller’s option image rather than a different size or color. Lighting may shift color, so compare multiple angles before describing a mismatch.','对照订单核对整体颜色、尺码标签、款式、数量和可见破损。以 Jersey-60 为例，应使用卖家同一规格的图片。光线会影响颜色判断，确认差异前建议查看多个角度。'],
      ['Ask about what the photos cannot show','照片看不清就说明需要补拍什么','If a seam, marking or measurement matters, specify the exact area and the angle when asking what inspection options are available. Save the seller image and the relevant warehouse image if you need to open an order inquiry. Warehouse photos document visible details and condition.','如果需要核对接缝、标志或尺寸，询问验货服务时请说清部位、角度和单位。需要发起订单咨询时，保留对应的卖家图和仓库图，便于说明问题。']
    ], refs:['researchQC','jersey','help']
  },
  {
    slug:'bbdbuy-jersey-size-guide', keyword:'BBDBuy jersey size guide',
    title:'Choose a jersey size from a seller chart', zhTitle:'怎样按卖家尺码表选球衣',
    summary:'Compare flat garment measurements and check that your selected SKU matches the size chart.', zhSummary:'用平铺实测数据比较，并核对所选规格是否使用同一张尺码表。',
    sections:[
      ['Measure a jersey you already wear','先量一件穿着合适的球衣','Lay the shirt flat and measure chest width, body length and any other points the seller shows. Write down whether you measured across the garment or all the way around. Compare flat widths with flat widths and circumference with circumference.','把穿着合适的球衣平铺，测量胸宽、衣长以及卖家尺码表里列出的其他部位。记下测量的是平铺宽度还是一圈围度，比较时保证口径一致。'],
      ['Match the chart to the exact variant','确认尺码表适用于所选款式','Open the seller link from Jersey-60 and inspect the variant labels and current chart. A listing can combine several cuts. Use the chart for the cut you actually selected. If a measurement is missing, ask for that value rather than guessing from the letter size.','从 Jersey-60 打开卖家原链接，对照规格名称和当前尺码表。一个链接可能包含多种版型，应使用所选版型的尺码表。缺少数据时，询问具体尺寸，避免只凭字母尺码判断。'],
      ['Recheck after stock arrives','入库后复核标签和尺寸','Save the chart and the selected SKU before submitting. At the warehouse, compare the photographed size tag with the order. If exact fit matters, check whether a measurement photo is available and specify the two points you want measured.','提交前保存尺码表和所选规格。入库后对照仓库照片中的尺码标签。有较严格的合身要求时，可以查看是否能申请测量图，并指明测量起点和终点。']
    ], refs:['jersey','weidian','researchQC']
  },
  {
    slug:'bbdbuy-shipping-estimate', keyword:'BBDBuy shipping estimate',
    title:'Estimate BBDBuy shipping before submitting', zhTitle:'提交包裹前怎样估算 BBDBuy 运费',
    summary:'Compare eligible routes with consistent parcel measurements and a clear fee breakdown.', zhSummary:'用相同包裹数据比较可用线路，并逐项核对费用。',
    sections:[
      ['Prepare one set of parcel inputs','先准备一组统一的包裹数据','Gather the destination and postcode, expected packed dimensions and actual weight. Include any item characteristics that affect route eligibility. If the parcel has not been packed, record your assumptions about boxes and protective materials alongside the estimate.','准备目的地、邮编、预计打包尺寸和实际重量，同时记录可能影响线路选择的商品属性。如果包裹还没打包，把保留鞋盒和额外保护材料等假设一起记下来。'],
      ['Compare like for like','用同一输入比较线路','Enter the same values for each eligible route. Record the billed weight shown, estimated transit time and add-ons such as insurance or packing services. If two routes calculate weight differently, compare their totals using the same package rather than comparing price per kilogram alone.','对可用线路输入相同数据。记录各线路显示的计费重量、预计时效及保险或打包等增值服务。不同线路的计重规则可能不同，直接对照同一包裹的总额更实用。'],
      ['Recheck the packed parcel','打包完成后重查报价','Use the actual packed dimensions when they become available. Check whether the quote is an estimate or a payable balance and review each line in the current order screen. Keep the quote date with your notes when comparing another parcel.','拿到打包后的实测尺寸后再查一次。看清页面展示的是预估费用还是应付金额，逐项核对当前包裹页面的费用。保存报价时间，便于与之后的包裹预算区分。']
    ], refs:['researchShipping','researchOrder','help']
  },
  {
    slug:'bbdbuy-parcel-consolidation', keyword:'BBDBuy parcel consolidation',
    title:'Consolidate warehouse items into one parcel', zhTitle:'怎样把入库商品合并成一个包裹',
    summary:'Decide which items can ship together based on inspection results, deadlines and route eligibility.', zhSummary:'根据验货情况、仓储期限和线路条件判断哪些商品可以合包。',
    sections:[
      ['Shortlist items that are ready','先选可以发出的商品','Open your warehouse list. Check that each intended item is marked as warehoused, its selected SKU matches the photos, and no return or inspection inquiry is still open. Record the storage deadline for every item you plan to hold.','打开仓库商品列表，确认各件商品已入库、规格与仓库图一致，并且没有仍在处理的退货或验货咨询。记录计划继续等待的每件商品对应的仓储截止日期。'],
      ['Compare combined and separate parcels','比较合包和分包方案','Check whether the proposed route accepts all the items together and compare the packed dimensions with an alternative split. Consider whether keeping product boxes changes the size and whether any fragile item requires protection.','确认预选线路是否接受这些商品一起寄出，再比较合包与分包后的预计尺寸。考虑保留商品盒是否增大体积，以及易碎商品是否需要额外保护。'],
      ['Review the final submission','提交前核对最终清单','Read the item quantities, destination, selected route and optional services on the parcel preview. Keep a copy of the parcel reference once submitted so the original purchase orders remain easy to distinguish from the shipment.','提交前查看包裹预览中的商品数量、收件信息、线路和增值服务。提交后保存包裹编号，方便查询时把采购订单和国际运输记录区分开。']
    ], refs:['researchOrder','researchShipping','help']
  },
  {
    slug:'bbdbuy-parcel-tracking', keyword:'BBDBuy parcel tracking',
    title:'Track a BBDBuy parcel after dispatch', zhTitle:'BBDBuy 国际包裹发出后怎么查',
    summary:'Separate seller delivery from international tracking and prepare the details support needs.', zhSummary:'区分卖家发往仓库与国际物流，并准备客服查询需要的信息。',
    sections:[
      ['Identify the stage','先确定当前物流阶段','Compare the record type before reading a tracking number. Seller-to-warehouse delivery is part of the purchase order. International movement starts from the separately submitted parcel. An item sitting in warehouse storage can have a domestic delivery record without an international tracking number.','先看记录类型，再看运单号。卖家寄往仓库属于采购订单，国际运输属于另外提交的包裹。商品即使有国内运单并已入库，也可能还没有国际运单号。'],
      ['Read the parcel history','查看包裹轨迹','After dispatch, open the parcel record and note the selected carrier, tracking number and most recent scan. If a second carrier appears after handover, use its tracking reference for local scans. Record both the scan location and time when reporting an apparent delay.','国际发货后打开包裹记录，记下承运商、运单号和最近一条物流扫描。若交接后出现第二家承运商，可使用其运单号查询本地派送。反馈延迟时记录扫描地点和时间。'],
      ['Send a specific support inquiry','向客服描述具体的查询点','Provide the parcel ID, route, latest scan and the event you expected next. Ask whether the parcel is awaiting pickup, in linehaul or handed over to another carrier. Keep personal address information inside the official account support flow.','提供包裹编号、线路、最后一条物流扫描，以及你要确认的下一环节。可以询问是否待揽收、干线运输中，或已交接给下一家承运商。收件地址等信息在官方客服流程中提供。']
    ], refs:['researchShipping','researchOrder','help']
  },
  {
    slug:'bbdbuy-fees-and-total', keyword:'BBDBuy fees',
    title:'Budget item costs and BBDBuy shipping', zhTitle:'BBDBuy 购物费用怎样分项预算',
    summary:'Build a cost sheet that keeps the seller price, domestic delivery and international parcel separate.', zhSummary:'把卖家标价、国内配送和国际包裹费用拆开记录。',
    sections:[
      ['Record the item and domestic charges','记下商品和国内费用','Create a row for each exact SKU. Write the seller unit price, quantity and delivery within China if shown. Add a date and keep the original currency so changing exchange rates or later item edits do not hide the actual starting amounts.','对每个所选规格单独建一行，记录卖家单价、数量和页面显示的中国境内运费。保存核对日期和原币种，便于区分汇率变化和商品本身改价。'],
      ['Keep parcel costs on a separate line','把国际包裹费用单独记录','Use your eligible route quote to enter international shipping. Keep optional services and any displayed payment or handling charges in separate columns. If the warehouse updates the quote after measuring the packed parcel, replace the provisional amount with the new figure.','按可用线路的报价估算国际运费。把增值服务和页面显示的支付或操作费用分列。仓库打包实测后更新报价时，用新金额替换临时估值。'],
      ['Check the amount actually payable','核对真正应付的金额','Before paying, open the current breakdown and compare it line by line against your estimate. If you add a coupon, confirm it changes the payable total for the correct parcel. Keep any route or destination-specific charges visible when comparing two quotes.','支付前打开当前费用明细，与自己的预算逐项比对。使用优惠券时，确认它确实降低了目标包裹的应付金额。比较报价时，同时保留线路或目的地相关费用。']
    ], refs:['researchOrder','researchShipping','terms']
  },
  {
    slug:'bbdbuy-returns-after-qc', keyword:'BBDBuy returns after QC',
    title:'Request help after a BBDBuy QC mismatch', zhTitle:'BBDBuy 仓库验货不符后怎样处理',
    summary:'Document the mismatch and check the item’s current after-sales options before submitting a parcel.', zhSummary:'记录货不对板的证据，发包裹前查看当前订单的售后选项。',
    sections:[
      ['Document the difference','记录订单与实物的差异','Keep the order number, selected SKU and the seller listing image. Match the warehouse photo to the same view when possible. Use a specific description such as “ordered the blue option, photo shows black” and include the image number if it is visible.','保留订单号、所选规格和卖家原图。尽量使用相同角度的仓库图说明差异。描述应具体，例如「订单选蓝色，仓库图显示黑色」，能看到图片编号也可附上。'],
      ['Check the current order’s options','查看当前订单可选售后','Open the affected order and check what after-sales actions it currently offers. Check the displayed deadline, eligibility and any stated costs. If the options are unclear, send an inquiry tied to that order while the item is still in the warehouse.','打开有问题的订单，查看当前出现的售后选项，以及显示的期限、条件和费用。看不清条件时，在商品仍在仓库期间从对应订单发起咨询。'],
      ['Resolve the request before parcel submission','处理确认后再发包裹','Keep the affected item out of your international parcel while you wait for clarification. Record the outcome and any replacement SKU. If the seller sends a replacement, compare its new QC images against the original notes before adding it to a parcel.','等待确认期间先别把有疑问的商品加入国际包裹。保存处理结果和换货规格；若卖家补发，收到新的验货照片后，用最初记录复核，再决定是否加入包裹。']
    ], refs:['researchQC','researchShipping','help','terms']
  }
];
