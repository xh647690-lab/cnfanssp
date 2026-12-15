import {catalog, item, marketplace, register, buy} from './catalog.mjs';

export const sources = {
  catalog: ['CNFansSP catalog', catalog, 'CNFansSP 商品目录'],
  jersey: ['Jersey-60 on CNFansSP', item, 'CNFansSP 的球衣-60 详情'],
  seller: ['Weidian seller listing', marketplace, '微店卖家原始商品'],
  register: ['CSSBuy account registration', register, 'CSSBuy 官方注册'],
  product: ['Jersey-60 on CSSBuy', buy, '在 CSSBuy 打开球衣-60'],
  buying: ['CSSBuy Buy For Me guide', 'https://m.cssbuy.com/buyforme', 'CSSBuy 官方代购流程'],
  forwarding: ['CSSBuy Ship For Me guide', 'https://www.cssbuy.com/shop/shipForMe', 'CSSBuy 官方转运流程'],
  calculator: ['CSSBuy shipping calculator', 'https://m.cssbuy.com/?action=estimates&go=page', 'CSSBuy 官方运费计算器'],
  links: ['Pandaback CSSBuy link converter', 'https://pandaback.cc/en/agents/cssbuy', 'Pandaback 的 CSSBuy 链接转换说明'],
  spreadsheet: ['CSSBuy spreadsheet FAQ by CSSBuy.org', 'https://cssbuy.org/faq', 'CSSBuy.org 的独立目录 FAQ'],
  estimate: ['CSSBuy Home shipping guide', 'https://cssbuyhome.com/guides/cssbuy-shipping-cost/', 'CSSBuy Home 的独立运费指南']
};

const faqRows = [
  ['What is the CSSBuy spreadsheet?', 'CSSBuy 商品目录是什么？', 'This directory displays CNFansSP listings. Open a product to review its source details, then use CSSBuy if you want an agent to buy it.', '这里展示 CNFansSP 商品。先打开详情核对来源，需要代购时再到 CSSBuy 操作。', 'catalog'],
  ['Where does the product search take me?', '搜索商品会跳到哪里？', 'It opens the matching search on CNFansSP. Use a short product type such as Jersey, then check the individual product page.', '搜索会打开 CNFansSP 对应结果。可先输入 Jersey 等品类词，再看单个商品页。', 'catalog'],
  ['Where do category and product links open?', '分类和商品详情在哪里打开？', 'Category links open their matching CNFansSP categories. Product cards link to the individual CNFansSP listing, where you can look for the seller address.', '分类链接跳到 CNFansSP 对应分类，商品卡片打开主站的单件商品页，可在那里查看卖家地址。', 'jersey'],
  ['Which product number should I use for Jersey-60?', '球衣-60 应该使用哪个商品编号？', 'Weidian identifies the sample as 7632511460. CNFansSP uses 6667 in its own page address. Use the Weidian ID when matching the CSSBuy product.', '样例的微店编号是 7632511460，CNFansSP 详情页编号是 6667。匹配 CSSBuy 商品时使用微店编号。', 'seller'],
  ['Where do I register for CSSBuy?', '在哪里注册 CSSBuy？', 'Use the Create Account page on cssbuy.com. After creating an account, sign in to manage orders, warehouse items and parcels.', '请到 cssbuy.com 的创建账户页面注册。登录后可管理采购订单、入库商品和包裹。', 'register'],
  ['How do I open a Weidian item on CSSBuy?', '怎样在 CSSBuy 打开微店商品？', 'Paste the full Weidian seller address into CSSBuy search, or open a CSSBuy product URL with type=micro and the matching item ID. Check the selected listing before ordering.', '把完整微店链接粘贴到 CSSBuy 搜索框，也可以打开带有 type=micro 和对应商品 ID 的 CSSBuy 商品链接。下单前核对导入结果。', 'links'],
  ['What if CSSBuy cannot import the seller link?', 'CSSBuy 导入卖家链接失败怎么办？', 'First open the original marketplace link and check that the listing still exists. Try the full seller URL in CSSBuy search and check the manual or Expert Buy option if the site offers one.', '先打开卖家原链接，确认商品仍可查看。再把完整链接粘贴到 CSSBuy，必要时查看页面是否提供手动下单或 Expert Buy。', 'buying'],
  ['What is Buy For Me?', 'Buy For Me 是什么？', 'CSSBuy places an order with the seller using the item link and option you provide. The item goes to the warehouse before you arrange an international parcel.', 'CSSBuy 按你提供的商品链接和规格向卖家代购。商品送到仓库后，再由你安排国际包裹。', 'buying'],
  ['When should I use Ship For Me?', '什么时候选 Ship For Me？', 'Use it when you bought the item yourself and the seller can send it to your personalized CSSBuy warehouse address. Add the incoming shipment details as instructed.', '如果你已自行下单，且卖家能寄到你的 CSSBuy 专属仓库地址，就可用此服务。按页面要求填写入库物流信息。', 'forwarding'],
  ['What should I check before placing my first order?', '第一次下单前要核对什么？', 'Compare the seller, option name, size, quantity and domestic shipping shown in CSSBuy with the marketplace listing. Save the seller link and the chosen option.', '对照卖家原页核对卖家、规格、尺码、数量和中国境内运费，并留存卖家链接和所选规格。', 'buying'],
  ['How do I select a jersey size?', '怎样选球衣尺码？', 'Measure a jersey you already own and compare the same width and length measurements with the seller chart for the exact cut you want.', '量一件你已有且合身的球衣，再按同样的胸宽和衣长口径，对照所选版型的卖家尺码表。', 'seller'],
  ['Where do CSSBuy QC photos appear?', '在哪里看 CSSBuy 的 QC 验货照片？', 'Open the warehoused item record and use the QC or photo service shown for that item. Compare the images to the variant in your own order.', '打开对应的入库商品记录，查看该商品提供的验货或拍照服务，再用照片核对自己订单的规格。', 'forwarding'],
  ['Can a spreadsheet QC photo confirm my item?', '目录里的 QC 图能确认我收到的商品吗？', 'Use historical pictures for comparison. Your own warehouse photos are the record to check for your item’s visible features and condition.', '历史照片可辅助对照。自己这件商品的可见细节和状态，应以本次订单的仓库照片核对。', 'spreadsheet'],
  ['Can I request a size measurement photo?', '可以请仓库补拍尺码图吗？', 'Check whether photo or inspection options are offered for your item. Identify the measurement points and units when submitting your request.', '查看该商品有没有拍照或验货选项。发起补拍需求时，写明测量的起点、终点和单位。', 'forwarding'],
  ['What should I do if QC shows the wrong variant?', 'QC 图显示规格错误怎么办？', 'Keep the order number, seller option and warehouse photo. Contact CSSBuy about the affected item before adding it to an international parcel.', '保留订单号、卖家规格记录和验货照片，在把商品加入国际包裹前联系 CSSBuy 处理。', 'forwarding'],
  ['Can I return an item from the warehouse?', '已经入库的商品能退吗？', 'Check the affected order promptly and ask whether the seller accepts a return or exchange. Confirm the deadline and any fees for that order.', '尽快通过对应订单确认卖家是否接受退换货，并核实该笔订单适用的时限和费用。', 'forwarding'],
  ['How long can items stay in the warehouse?', '商品可以在仓库放多久？', 'The CSSBuy forwarding page advertises 90 days of free storage for that service. Use the deadline shown on your own item before waiting for consolidation.', 'CSSBuy 转运服务页面写有 90 天免费仓储。准备等待合包时，请以自己商品记录显示的截止日期为准。', 'forwarding'],
  ['Can I combine items from several sellers?', '不同卖家的商品能合包吗？', 'Select eligible stored items in your account and check that the shipping route accepts the combined parcel and all of its contents.', '在账户里选中符合条件的入库商品，并确认线路接受合并后的包裹尺寸和全部内件。', 'forwarding'],
  ['How do I estimate CSSBuy shipping?', '怎样估算 CSSBuy 运费？', 'Use the official calculator with your destination and estimated packed weight. Add packed dimensions if the route or calculator asks for them.', '把目的地和预计打包重量填入官方计算器。线路或计算器要求体积信息时，再填写预计打包尺寸。', 'calculator'],
  ['Why does volumetric weight matter?', '为什么要看体积重？', 'A large, light box can be charged by size on routes using volumetric weight. Compare the billed weight shown for the same package on each eligible route.', '使用体积重的线路可能按大而轻的包裹尺寸收费。对比不同线路时，使用同一个包裹的数据核算计费重量。', 'estimate'],
  ['Is the shipping quote the same as the deposit?', '运费预估等于发货预付款吗？', 'CSSBuy describes a shipping deposit followed by a final calculation after packing. Review the parcel’s actual packed measurements and updated charges.', 'CSSBuy 的流程说明有发货预付款，打包后再核算最终运费。请看包裹实测尺寸和更新后的费用。', 'buying'],
  ['How do I track my parcel?', '怎么查 CSSBuy 国际包裹？', 'After dispatch, open the international order, copy the tracking number and check the carrier recorded for that parcel. Keep the parcel ID for support.', '发出后打开国际订单，复制运单号，并查看包裹记录显示的承运商。需要咨询时保留包裹号。', 'buying'],
  ['Why are there two different tracking records?', '为什么会看到两条不同的物流记录？', 'One record follows the seller’s shipment to the warehouse. The international order follows your consolidated parcel from CSSBuy to your destination.', '一条记录跟踪卖家到仓库的国内运输，国际订单则跟踪 CSSBuy 发往你目的地的包裹。', 'buying'],
  ['Where can I find current catalog details if the list is unavailable?', '预览目录暂时不可用时去哪看最新商品？', 'Open CNFansSP directly. Use the product detail and its original marketplace link before opening the item in CSSBuy.', '直接进入 CNFansSP，核对商品详情和原始卖家链接后，再到 CSSBuy 打开商品。', 'catalog']
];

export const faqs = faqRows.map(([q, zhQ, a, zhA, ref], index) => ({
  id: 'question-' + (index + 1), q, zhQ, a, zhA, ref, page: Math.floor(index / 6) + 1
}));

export const guides = [
  {
    slug: 'cssbuy-spreadsheet', keyword: 'CSSBuy spreadsheet',
    title: 'CSSBuy Spreadsheet: Find and verify a product', zhTitle: 'CSSBuy 商品目录：怎样找货并核对来源',
    summary: 'Move from a CNFansSP category or search result to a confirmed marketplace listing.', zhSummary: '从 CNFansSP 分类或搜索结果定位到可核实的卖家商品。',
    sections: [
      ['Start with one item type','先用一个品类词','Search for Jersey to see matching CNFansSP listings. For browsing, start from the category and open individual product pages. This preserves the product address even if cards change positions later.','搜索 Jersey 可查看 CNFansSP 对应结果。分类浏览时进入单个商品页并保存地址，方便目录排序变化后再回到同一件商品。'],
      ['Keep both identifiers','分别记下两个编号','Jersey-60 is a useful example: 6667 is the CNFansSP page number, while 7632511460 is the Weidian item ID. Save the original seller URL and the exact option label beside your CNFansSP bookmark.','以球衣-60 为例，6667 对应 CNFansSP 页面，7632511460 对应微店商品。保存主站地址时，也把卖家原链接和选中的规格记下来。'],
      ['Compare the seller before ordering','下单前逐项对照卖家','Match the seller, selected variant and quantity after opening the product in CSSBuy. Compare the current price for your SKU with the reference on CNFansSP and check domestic delivery on the purchase screen.','在 CSSBuy 打开后，核对卖家、所选规格与数量。把当前规格的单价与 CNFansSP 参考值对照，并在下单页查看中国境内配送费用。']
    ], refs: ['catalog','jersey','spreadsheet']
  },
  {
    slug: 'cssbuy-weidian-link', keyword: 'CSSBuy Weidian link',
    title: 'Open a Weidian item in CSSBuy', zhTitle: '怎样在 CSSBuy 打开微店商品链接',
    summary: 'Identify a Weidian item, confirm the CSSBuy route, and recover if an import fails.', zhSummary: '识别微店商品、确认 CSSBuy 路径，并处理导入失败。',
    sections: [
      ['Find the seller item ID','找出卖家的商品编号','Open the original Weidian address and read its itemID parameter. Keep the marketplace and ID together. A number from another catalog’s page address will point to a different database.','打开微店原地址，查看 itemID 参数。一起保存平台名称和编号，避免把其他目录自己的页面编号用于代购。'],
      ['Use the current product route','用当前的 CSSBuy 商品入口','The CSSBuy product path is /shop/goodsDetail. For a Weidian listing, the type is micro. The sample below opens with id=7632511460. Check the item title and choice options after the page loads.','CSSBuy 商品页路径为 /shop/goodsDetail，微店商品使用 type=micro。下方示例使用 id=7632511460，打开后请核对标题和可选规格。'],
      ['Recover from an empty result','导入空白时逐步排查','Check whether the original seller page still opens. Then paste its full address into CSSBuy search. If the item is still available from the seller, check whether CSSBuy offers an Expert Buy or manual submission for the link.','先确认卖家页是否仍可访问，再把完整原链接粘贴到 CSSBuy 搜索框。若卖家仍在售，查看 CSSBuy 对该链接有没有 Expert Buy 或手动提交选项。']
    ], refs: ['seller','product','links','buying']
  },
  {
    slug: 'cssbuy-first-order', keyword: 'how to order on CSSBuy',
    title: 'How to order on CSSBuy with Buy For Me', zhTitle: 'CSSBuy 下单指南：怎样使用 Buy For Me',
    summary: 'Set up your account and check each step from seller link to warehouse intake.', zhSummary: '从注册开始，逐项检查卖家链接、所选规格及仓库入库流程。',
    sections: [
      ['Open CSSBuy registration','打开 CSSBuy 官方注册','Use the Create Account route on cssbuy.com. For a first order, choose a clearly documented listing with the options and size chart you need.','在 cssbuy.com 打开创建账户页面。首单可以选规格和尺码表都清楚的商品。'],
      ['Submit the exact variant','提交准确的商品规格','Import the marketplace address. Check the variant’s own name, quantity and domestic delivery. If the seller offers optional customization, use the order note where available and keep a copy of what you requested.','导入卖家地址后，核对规格原名称、数量和境内配送。需要定制且页面提供备注时，把要求填在订单备注里并留存记录。'],
      ['Confirm intake before arranging shipment','确认入库后再安排发货','Follow the purchase order until it arrives at the warehouse. Check the received item and whether any photo or inspection service is available. Submit an international parcel only after you have reviewed the item.','跟踪采购订单直至入库，检查收货信息以及可用的拍照或验货服务。核对商品后，再提交国际包裹。']
    ], refs: ['register','buying','spreadsheet']
  },
  {
    slug: 'cssbuy-buy-for-me-vs-ship-for-me', keyword: 'CSSBuy Buy For Me vs Ship For Me',
    title: 'CSSBuy Buy For Me vs Ship For Me', zhTitle: 'CSSBuy 代购与转运的区别',
    summary: 'Choose a CSSBuy service based on who pays the seller and how the item reaches the warehouse.', zhSummary: '根据谁向卖家下单、商品怎样到仓选择 CSSBuy 服务。',
    sections: [
      ['Choose Buy For Me for agent purchases','需要平台向卖家下单时用代购','Give CSSBuy the seller link and the exact option. The purchase order is the reference to use for seller or variant questions before the item reaches storage.','把卖家链接和准确规格交给 CSSBuy。商品入库前如需问卖家或规格问题，用采购订单号查询。'],
      ['Choose Ship For Me for your own purchase','自行下单后用转运','Ship the seller’s order to your personalized CSSBuy warehouse address. Follow the forwarding page’s instructions for declaring the incoming parcel and linking its domestic tracking information.','让卖家寄到你的 CSSBuy 专属仓库地址，并按照转运页的要求预报入库包裹及关联国内运单。'],
      ['Check the warehouse record in either flow','两种方式都要确认入库记录','Use the received item record to check quantity and visible condition. If more than one seller is involved, verify which packages arrived before comparing routes for a consolidated international parcel.','入库后检查数量和可见状态。涉及多个卖家时，先确认哪些件已到齐，再比较合包后的国际线路。']
    ], refs: ['buying','forwarding']
  },
  {
    slug: 'cssbuy-qc-photos', keyword: 'CSSBuy QC photos',
    title: 'CSSBuy QC photos: What to check before shipping', zhTitle: 'CSSBuy QC 验货照片：发货前核对哪些内容',
    summary: 'Match warehouse photos to the SKU, confirm what they show, and prepare a clear follow-up.', zhSummary: '把仓库实拍与订单规格对照，并在看不清时提出具体补拍需求。',
    sections: [
      ['Open the warehouse record for your item','打开对应商品的仓库记录','Confirm that the photos belong to your order and exact variant. The catalog and seller galleries can help you choose comparison angles. Use your own warehouse images to assess what arrived.','先确认照片属于自己的订单和规格。目录图与卖家图可以辅助对照角度，入库状态请看这件商品自己的仓库实拍。'],
      ['Review the details the seller promised','核对卖家展示的细节','For jerseys, inspect the size tag, color, visible stitching and any requested print. Compare the same sides in each picture. If the warehouse photo lacks a useful view, specify the area and angle when asking about another image.','球衣重点核对尺码标、颜色、可见缝线和定制印字。尽量对照同一面；看不清时，向客服说明想补拍的具体部位和角度。'],
      ['Use evidence tied to the order','把证据关联到采购订单','If you spot a mismatch, keep the option screenshot and point to the corresponding warehouse photo. Share the order reference with CSSBuy and resolve the issue before selecting the item for international shipping.','发现不符时，保存所选规格截图并指明对应的仓库照片。使用采购订单号联系 CSSBuy，在选入国际包裹前处理。']
    ], refs: ['forwarding','spreadsheet']
  },
  {
    slug: 'cssbuy-jersey-sizing', keyword: 'CSSBuy size chart',
    title: 'Read a CSSBuy-linked seller size chart for a jersey', zhTitle: 'CSSBuy 关联卖家尺码表：怎样选球衣',
    summary: 'Compare flat measurements and verify that the chart belongs to the same cut and variant.', zhSummary: '使用平铺测量数据，确认尺码表与所选版型和规格一致。',
    sections: [
      ['Use a jersey that already fits','先量一件合身的球衣','Lay it flat and measure the chest width and body length using the same points shown by the seller. Compare widths to widths. If the listing gives circumference, check how the seller defines that measurement.','将球衣平铺，按卖家图示的起止点测胸宽和衣长。比较时口径要一致；如果卖家写的是围度，先确认其测量定义。'],
      ['Match the seller chart to the version','检查尺码表对应的版本','Open the Weidian source and check which chart belongs to your selected style. Save the chart and exact variant label because listings may group more than one cut under a single product link.','打开微店原页，查看所选款式对应的尺码表。一个商品链接可能包含不同版型，记下选中的规格名称及对应尺码表。'],
      ['Ask for a measurable check','用明确的测量点复核','Compare the received size tag with the order. If you can request a measurement photo, specify the two points, the desired unit and whether the garment should be flat.','对照订单检查实物尺码标。若可申请补拍测量照，应说明起止点、单位，以及是否要求平铺。']
    ], refs: ['jersey','seller','spreadsheet']
  },
  {
    slug: 'cssbuy-shipping-calculator', keyword: 'CSSBuy shipping calculator',
    title: 'Use the CSSBuy shipping calculator before paying', zhTitle: '付款前怎样用 CSSBuy 运费计算器',
    summary: 'Compare routes using packed measurements, billed weight and the final parcel quote.', zhSummary: '用打包尺寸、计费重量和包裹报价比较可用线路。',
    sections: [
      ['Prepare one set of inputs','准备同一组包裹数据','Collect the destination, expected packed weight and dimensions. Use the same numbers on each eligible line. If you are still deciding whether to keep an original box, estimate both packed sizes separately.','准备目的地、预计打包重量和尺寸，对各线路使用同一组数据。如果还没决定是否保留原包装，可以分别估算两种尺寸。'],
      ['Read the billed weight for each line','核对各线路的计费重量','Volume is length × width × height. For example, a 40 × 30 × 25 cm box takes up 30,000 cubic centimeters. Apply the divisor and rounding rules displayed for the chosen route and compare its billed weight with the actual weight.','体积等于长 × 宽 × 高，例如 40 × 30 × 25 厘米的箱子体积为 30,000 立方厘米。按所选线路条款查看体积重除数、进位方式，再和实重比较。'],
      ['Reconcile the packed parcel charge','核对打包后的实际费用','CSSBuy describes an initial shipping deposit and a final calculation after packing. Confirm the current quote, extra services and packed measurements before using the estimate as a budget.','CSSBuy 流程说明有首次发货预付款和打包后的最终核算。用预估做预算前，仍应核对当前应付费用、增值服务和实测包裹数据。']
    ], refs: ['calculator','estimate','buying']
  },
  {
    slug: 'cssbuy-warehouse-consolidation', keyword: 'CSSBuy warehouse storage and parcel consolidation',
    title: 'CSSBuy warehouse: Storage and combining parcels', zhTitle: 'CSSBuy 仓库：仓储期限和合包流程',
    summary: 'Check readiness, deadlines, and shipping restrictions before combining purchases.', zhSummary: '合并多笔采购前，逐项检查商品状态、仓储期限和线路限制。',
    sections: [
      ['Check deadlines one item at a time','逐件查看仓储截止日期','The official forwarding page advertises a 90-day free storage period. Check the date on each warehouse record, especially when items from different sellers arrived on different days.','官方转运页写有 90 天免费仓储。不同卖家分批到仓时，逐件核对自己仓库记录上的日期。'],
      ['Compare the whole package with a split','比较整包与分包','For each possible route, check which contents it accepts. Compare the combined carton’s dimensions and billed weight against a split shipment. You can use the calculator to compare both configurations.','检查每条线路可接收的内件，再把整箱打包的尺寸和计费重量与分包方案对照。两种方案可以分别填入官方计算器。'],
      ['Keep the parcel and purchase references','分别保留包裹号和采购单号','Check the outbound parcel contents, quantities and selected services before submission. Save the parcel number for packing and shipping questions, and keep the affected item’s purchase number for seller or QC questions.','提交前核对出库包裹的商品、数量和所选服务。问打包和国际物流时用包裹号；问卖家或验货时用对应采购单号。']
    ], refs: ['forwarding','calculator','buying']
  },
  {
    slug: 'cssbuy-parcel-tracking', keyword: 'CSSBuy parcel tracking',
    title: 'Track a CSSBuy parcel from dispatch to delivery', zhTitle: 'CSSBuy 包裹查询：从发出到派送',
    summary: 'Find the right tracking record and give support the last useful scan.', zhSummary: '找对运单，并给客服提供最后一条有效物流扫描信息。',
    sections: [
      ['Identify the order stage','先确认是哪个运输阶段','The seller’s tracking number covers shipment to the warehouse. Once the consolidated parcel is dispatched, use the international order and the carrier recorded against it.','卖家运单跟踪商品寄往仓库。合包发出后，请在国际订单中使用该包裹记录对应的承运商和运单号。'],
      ['Collect the carrier and latest scan','记录承运商与最新扫描','Write down the international number and the latest scan’s time and place. If the parcel record shows a handoff or a local tracking number, use the newly listed carrier for its part of the journey.','记下国际运单号，以及最新扫描的时间和地点。如果包裹记录显示线路交接或本地单号，用新列出的承运商查询其负责的运输段。'],
      ['Ask about a specific transition','向客服询问具体环节','Use the CSSBuy parcel reference, route and latest scan. Ask whether it is waiting for pickup, in transit or handed over, using the status you can already see.','向客服提供 CSSBuy 包裹号、线路和最后一条扫描，并结合已有状态询问包裹是待揽收、运输中，还是已完成线路交接。']
    ], refs: ['buying','forwarding']
  },
  {
    slug: 'cssbuy-returns-after-qc', keyword: 'CSSBuy return after QC',
    title: 'CSSBuy returns: What to do after a QC mismatch', zhTitle: 'CSSBuy 退换货：仓库验货发现不符怎么办',
    summary: 'Document discrepancies and confirm the current seller terms before moving the item into a parcel.', zhSummary: '先记录差异、核实卖家的当前退换货条件，再决定是否把商品加入国际包裹。',
    sections: [
      ['Document the order and the mismatch','保存订单和实际差异','Keep the order number, selected seller SKU and matching warehouse photo. Describe what differs precisely, such as the wrong size tag or a missing customization.','保留订单号、所选卖家规格和能看到问题的仓库图，并具体描述差异，例如尺码标错误或未完成定制。'],
      ['Check seller eligibility and deadlines','检查卖家条件和时限','CSSBuy’s forwarding page describes assistance with seller returns. Ask what actions are available for your specific order, including any return shipping cost, deadline or seller restrictions.','CSSBuy 转运服务说明可协助退回卖家。请核实自己订单可选的处理方式，包括退回运费、申请时限和卖家条件。'],
      ['Review the resolution before shipping','处理后再复核发货','Keep the affected item out of your international parcel while the issue is open. If a replacement arrives, compare its new warehouse photos to the original request before checking it into the outbound parcel.','问题未解决前先别把该商品加入国际包裹。换货到仓后，用原规格记录复核新的仓库照片，再决定是否加入出库包裹。']
    ], refs: ['forwarding','buying','spreadsheet']
  }
];
