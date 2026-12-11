const cnfans = 'https://www.cnfanssp.com';
const vigor = 'https://vigorbuy.com';
const sources = {
  catalog: ['CNFansSP', cnfans + '/AllProducts/'],
  sample: ['CNFansSP · Jersey-60', cnfans + '/AllProducts/6667.html'],
  seller: ['Weidian · 7632511460', 'https://weidian.com/item.html?itemID=7632511460'],
  agent: ['VigorBuy', vigor + '/'],
  signup: ['VigorBuy', vigor + '/signUp', 'signup'],
  tutorial: ['VigorBuy Findsheets', 'https://vigorbuyfindsheet.com/guides/how-to-buy/', 'guides'],
  qc: ['VigorBuy with QC', 'https://vigorbuywithqc.com/qc'],
  faq: ['VigorBuy Findsheets', 'https://vigorbuyfindsheet.com/faq/', 'faq'],
  sheet: ['SSFinds', 'https://www.ssfinds.com/vigorbuy-spreadsheet', 'browse'],
};

export const guides = [
  {
    slug: 'vigorbuy-spreadsheet', sources: [sources.catalog, sources.sample, sources.sheet],
    en: ['How to use the VigorBuy spreadsheet',
      'Start at CNFansSP with a product type such as “Jersey,” then narrow by seller details and the option you want. Category pages are useful when the item name is generic.',
      'Open the CNFansSP detail page from the product card. Save the seller URL beside the product title. For Jersey-60, the CNFansSP page ends in 6667.html and the seller link contains itemID=7632511460.',
      'Before ordering, open the seller listing through VigorBuy and check the item, selected option and current quote. Save the seller link and option text together so you can repeat the check later.'],
    zh: ['怎样使用 VigorBuy 商品目录',
      '先在 CNFansSP 搜索 Jersey 等品类词，再根据卖家资料和想买的规格缩小范围。标题过于宽泛时，从分类页浏览更直接。',
      '从商品卡片打开主站详情，将卖家原链接与商品名一起保存。以 Jersey-60 为例，主站详情地址以 6667.html 结尾，卖家链接中的商品 ID 是 7632511460。',
      '下单前，在 VigorBuy 打开卖家链接，再核对商品、所选规格和当前报价。把原链接与规格文字一起保存，日后便于复核。'],
  },
  {
    slug: 'vigorbuy-weidian-link', sources: [sources.sample, sources.seller, sources.tutorial],
    en: ['How to open a Weidian link in VigorBuy',
      'Find the Weidian Link on the CNFansSP product detail page. The itemID parameter on the Weidian page identifies the original listing. For Jersey-60 the value is 7632511460.',
      'Paste the complete seller URL into VigorBuy or open /product/2/7632511460 on vigorbuy.com. Confirm that the title and product photos match the seller listing. The /2/ example applies to Weidian.',
      'If the direct link stalls, retry from the original seller URL. If the original listing also fails, return to CNFansSP search and choose a current listing by comparing the seller, options and photos.'],
    zh: ['怎样在 VigorBuy 打开微店商品链接',
      '在 CNFansSP 详情页找到 Weidian Link。微店链接中的 itemID 是卖家商品编号，比如 Jersey-60 的编号为 7632511460。',
      '把完整原链接粘贴到 VigorBuy 搜索框，也可打开官网的 /product/2/7632511460。核对标题和商品图。示例中的 /2/ 对应微店。',
      '直链加载失败时，可改用卖家原链接。如果原链接也失效，回主站重新搜索，比较卖家、规格和图片后再选择在售商品。'],
  },
  {
    slug: 'how-to-buy-on-vigorbuy', sources: [sources.agent, sources.signup, sources.tutorial],
    en: ['How to buy on VigorBuy',
      'Register on VigorBuy. Open the original product listing through the agent, select the intended size, color and quantity, then review the order total before paying.',
      'Save the seller item ID and the exact option name. Once the order arrives at the warehouse, compare your order record and inspection photos with that information while it is still possible to request support.',
      'When your items are ready, create the parcel and review its separate international shipping quote. Keep the product order number and parcel tracking number for their respective support and tracking steps.'],
    zh: ['VigorBuy 下单流程',
      '在 VigorBuy 注册账号，通过平台打开商品，选好尺码、颜色和数量后检查订单总额。',
      '保存卖家商品 ID 及所选规格的完整名称。到仓后把订单记录、规格和验货照对照查看，有问题时及时联系平台。',
      '商品齐备后创建包裹，单独核对国际运费报价。商品订单号便于处理购买问题，包裹运单号用来追踪国际物流。'],
  },
  {
    slug: 'vigorbuy-qc-photos', sources: [sources.agent, sources.qc, sources.tutorial],
    en: ['VigorBuy QC photos: what to check',
      'Begin with the order number and selected variant. Ask for a clear picture of the sizing label and compare the measurements to a garment that fits, using the same measurement points.',
      'Review the front, back and close-ups for visible marks, uneven seams or a color mismatch. Compare the seller photo and QC photo side by side while allowing for different lighting.',
      'Use older QC photos to see what a prior order looked like. Use your own warehouse photos and order details for acceptance. Ask support for a specific close-up if the relevant area is obscured.'],
    zh: ['VigorBuy QC 验货照检查方法',
      '先核对订单号和所选规格。需要确认尺码时，查看清晰的尺码标签，并用相同量法与合身的衣物对比。',
      '看正面、背面和细节照片，检查是否有污渍、走线问题和色差。对比卖家图与实拍图时，考虑光线差异。',
      '历史 QC 图可参考以前订单的实物情况。确认收货以自己的验货照和订单为准。关键部位被遮挡时，请客服补拍对应位置。'],
  },
  {
    slug: 'vigorbuy-shipping-estimate', sources: [sources.agent, sources.faq],
    en: ['How to estimate VigorBuy shipping',
      'For a useful comparison, start each quote with the same destination, packed weight, parcel dimensions and item types. Check whether a quoted line uses actual or volumetric weight.',
      'Separate the seller item price, domestic delivery and international shipping in your estimate. If the package adds a bulky shoebox or padding, the outer dimensions may change the billed weight.',
      'After packing, recheck the final dimensions and declared contents before selecting a route. Record the quote and what it includes so you can compare delivery options on the same basis.'],
    zh: ['如何估算 VigorBuy 国际运费',
      '比较线路时使用相同的目的地、打包重量、外箱尺寸和物品类型，查看线路按实重还是体积重计费。',
      '分别记录商品价、境内运费和国际运费。鞋盒或保护材料可能使外箱变大，进而改变计费重量。',
      '打包完成后再核对实际尺寸及申报内容。保存最终报价和包含的服务，以便按同一口径比较线路。'],
  },
  {
    slug: 'vigorbuy-size-color', sources: [sources.sample, sources.seller, sources.tutorial],
    en: ['How to check sizes and colors before ordering',
      'Read the seller’s measurement table and find the exact size row. Compare chest width or inseam with a similar garment measured flat, using the same measuring points and units.',
      'Write down both the color name and the option image. Similar thumbnails may represent different versions or sets, so check how many pieces the selection includes.',
      'Check the order confirmation once more after changing size or color. In the warehouse photos, compare the tags, the variant and any measurements you requested with that saved order.'],
    zh: ['下单前怎样核对尺码与颜色',
      '找到卖家尺码表里的对应行。用相同测量点和单位，平铺测量一件合身的衣服来比较胸宽或内侧裤长。',
      '同时记下颜色名称和规格图。相似的缩略图可能对应不同版本或套装，要核对选项所含数量。',
      '切换尺寸或颜色后再看一次订单确认。到仓后按保存的订单核对标签、规格和补拍的测量图。'],
  },
  {
    slug: 'vigorbuy-parcel-tracking', sources: [sources.agent, sources.faq, sources.tutorial],
    en: ['How to track a VigorBuy parcel',
      'Open the parcel record and copy its tracking number and carrier name. Use the product order record for seller dispatch and the parcel record for the international shipment.',
      'If there is no new scan, check the most recent event and the selected line’s delivery window. After a handoff, the local carrier may publish events that the previous carrier has not yet mirrored.',
      'When contacting support, send the parcel number, carrier, destination country and date of the last scan. Keep the product order number handy if the issue concerns a missing item in the parcel.'],
    zh: ['怎样追踪 VigorBuy 包裹',
      '打开包裹记录，复制运单号并记下承运商。卖家境内发货进度看商品订单，国际运输看包裹记录。',
      '没有新扫描时，先看最新物流事件及所选线路的运送时限。交接后，末端承运商可能更早更新当地物流状态。',
      '联系客服时提供包裹号、承运商、目的地国家及最新扫描日期。包裹缺件时，也准备好相关商品订单号。'],
  },
  {
    slug: 'vigorbuy-returns-exchanges', sources: [sources.agent, sources.faq, sources.tutorial],
    en: ['VigorBuy returns and exchanges after QC',
      'If the item in QC differs from your order, save the inspection photos and record what you selected and what arrived. For a measurement issue, include the ruler position and both values.',
      'Contact support on the item order before submitting international shipping. Ask which outcomes are available for that seller and order, the current deadline, and who pays domestic return postage.',
      'Wait for the item status to reflect the agreed outcome before including other items in your parcel. If international shipping has already begun, contact support with both the parcel and item order numbers.'],
    zh: ['VigorBuy 验货发现问题后如何退换',
      '验货商品与订单不符时，保存照片并记录原选规格和实收情况。尺寸有问题时，附上尺子摆放位置及表格和实测数值。',
      '提交国际运送前，在对应商品订单里联系客服，确认卖家和订单可选的处理方式、时限和境内退运费。',
      '等商品状态反映协商结果后，再把其他商品放进包裹。如果已进入国际运输，联系客服时同时提供包裹号和商品订单号。'],
  },
  {
    slug: 'vigorbuy-coupon-invite-code', sources: [sources.signup, sources.sheet],
    en: ['VigorBuy coupons and invite codes',
      'The VigorBuy registration form marks the invite code as optional. Before relying on a promotion, inspect its current terms and check whether it applies to your account.',
      'Check if the discount applies to the item or to international shipping, along with the minimum spend, expiry date and eligible routes. A voucher’s face value may differ from its effect on your quote.',
      'If you plan to use a voucher, compare the same quote with and without it in your account. Use the amount actually deducted at checkout when comparing options.'],
    zh: ['VigorBuy 优惠券与邀请码怎么用',
      'VigorBuy 注册表单将邀请码标为选填。在使用优惠前查看活动现行条款及账号的适用资格。',
      '确认优惠用于商品还是国际运费，并检查最低消费、到期时间和适用线路。券面金额与订单实际抵扣可能不同。',
      '比较同一报价使用和不使用优惠券时的价格。计算成本时，以结算页显示的实际抵扣为准。'],
  },
  {
    slug: 'vigorbuy-cost-breakdown', sources: [sources.catalog, sources.agent, sources.faq],
    en: ['VigorBuy costs: from listing price to parcel total',
      'Use the CNFansSP listing to identify the item, then check the current price for the exact option in VigorBuy. A related item or a different size may have a different price.',
      'Keep separate rows for goods, any domestic shipping, requested services and international freight. Record the currency next to each amount and note the conversion rate displayed in your account.',
      'Reconcile your total at two points, when paying for the item and when selecting a packed parcel route. This makes it easier to see which part changed when a seller price or shipping quote moves.'],
    zh: ['VigorBuy 费用：从商品标价到包裹总额',
      '在 CNFansSP 找到商品后，到 VigorBuy 核对所选规格的现价。相近的商品或其他尺码价格可能不同。',
      '分别记录商品货款、境内运费、所选服务和国际运费。每笔金额标明币种，并记下账号显示的兑换汇率。',
      '在支付商品款和选择包裹线路时各复核一次总额。卖家调价或运费报价变化时，便于看出变动来自哪一项。'],
  },
];

const questions = [
  ['What is the VigorBuy spreadsheet?', 'It is a catalog for browsing CNFansSP listings and following seller links to shop through VigorBuy.', 'VigorBuy 商品目录是什么？', '这里提供 CNFansSP 商品资料和卖家链接，代购由 VigorBuy 处理。'],
  ['Where does the catalog data come from?', 'The listings, images and displayed prices are drawn from CNFansSP.', '商品资料来自哪里？', '商品资料、图片和页面显示的价格来自 CNFansSP。'],
  ['Where does the search box go?', 'It sends your keywords to the CNFansSP search results.', '搜索框跳到哪里？', '搜索词会提交给 CNFansSP，并打开对应搜索结果。'],
  ['Where do categories open?', 'The category links open their matching pages on CNFansSP.', '分类链接跳到哪里？', '每个分类链接都打开 CNFansSP 上对应的分类。'],
  ['Where do product cards open?', 'Each card opens the corresponding product detail on CNFansSP.', '商品卡片跳到哪里？', '每个卡片会打开 CNFansSP 上对应的详情页。'],
  ['What is the item ID for Jersey-60?', 'The Weidian item ID is 7632511460. Its CNFansSP detail URL ends in 6667.html.', 'Jersey-60 的商品 ID 是什么？', '微店商品 ID 是 7632511460，CNFansSP 详情页地址以 6667.html 结尾。'],
  ['Where do I find the seller link?', 'Open the catalog detail page and look for the marketplace link beside the item information.', '在哪里找卖家原链接？', '在主站商品详情里，找到商品信息旁的卖家平台链接。'],
  ['How do I open a Weidian listing in VigorBuy?', 'Paste the complete Weidian URL into VigorBuy and compare the photos and option names.', '怎么在 VigorBuy 打开微店商品？', '将完整微店链接粘贴到 VigorBuy，再核对图片和规格名称。'],
  ['What if the product link stops loading?', 'Open the seller URL directly. If the listing is unavailable there, find another listing on CNFansSP.', '商品链接打不开怎么办？', '直接查看卖家原链接。如果商品也已失效，回 CNFansSP 搜索其他在售链接。'],
  ['Where do I register?', 'Use the Sign up link to open the VigorBuy registration form.', '在哪里注册？', '点页面的「注册」即可打开 VigorBuy 官网注册表单。'],
  ['Is an invite code required?', 'The registration form labels the invite code as optional.', '必须填邀请码吗？', '官网注册表单将邀请码标为选填。'],
  ['Which price should I use for ordering?', 'Use VigorBuy’s current quote for the selected variant and quantity when confirming the order.', '下单以哪个价格为准？', '以 VigorBuy 下单时所选规格和数量的实时报价为准。'],
  ['How do I choose the right size?', 'Compare the seller’s measurements with a garment you own, using the same units and measuring points.', '怎样选尺码？', '用相同的单位和测量点，把卖家尺码表与自己合身的衣物实测值对照。'],
  ['What are QC photos?', 'They are warehouse inspection images used to check the item’s visible details and selected variant.', 'QC 照片是什么？', '是仓库验货图，用来核对商品的可见细节和所选规格。'],
  ['Which QC photos should I use to approve an order?', 'Review the warehouse photos attached to your own order and check them against the chosen option.', '确认订单要看哪组验货照？', '查看自己订单里的仓库验货照，并结合所选规格核对。'],
  ['What should I do if a QC photo shows a mismatch?', 'Save the photo and ask order support about an exchange or return before sending the parcel.', '验货照和订单不一致怎么办？', '保存照片，在提交包裹前联系对应订单的客服了解退换货。'],
  ['How do I estimate international shipping?', 'Compare routes using the same destination and packed size and weight. Check the final quote after packing.', '怎样估国际运费？', '用相同目的地、打包尺寸和重量比较线路，打包后再核对最终报价。'],
  ['What is volumetric weight?', 'It is a carrier’s size-based billing measure. Check the selected route’s formula and billing rule.', '什么是体积重？', '是承运商根据包裹尺寸换算的计费用重量。以所选线路的公式和计费规则为准。'],
  ['Can I combine items in one parcel?', 'Check the available parcel options and route restrictions once your items are ready in the warehouse.', '可以合并包裹吗？', '商品齐备后，在仓库界面确认可选合包方式及线路限制。'],
  ['How do I track a shipped parcel?', 'Copy the tracking number from your parcel record and check the listed carrier.', '已经发出的包裹怎么查？', '在包裹记录复制运单号，在对应承运商处查看物流。'],
  ['Which number should I give support?', 'Use the item order number for buying and QC questions. Use the parcel number for international shipping questions.', '联系客服应提供什么编号？', '购买和验货问题提供商品订单号，国际运输问题提供包裹号。'],
  ['How do I check a coupon before using it?', 'Verify what it applies to, its expiry date, and the discount shown on the current quote.', '优惠券使用前看什么？', '检查适用范围、使用期限及当前报价里实际减免的金额。'],
  ['What should I check before submitting a parcel?', 'Verify the address, contents, route, packed dimensions and total charge in your parcel record.', '提交包裹前应检查什么？', '核对包裹记录中的地址、物品、线路、打包尺寸和总价。'],
  ['Can I use an old listing as a reference?', 'Save its ID and seller information, then verify the current listing and price before placing a new order.', '可以参考旧商品链接吗？', '保存原 ID 和卖家信息，新下单前重新核对当前商品链接及价格。'],
];

export const faq = questions.map(([en, enAnswer, zh, zhAnswer], index) => ({
  id: 'q' + (index + 1), en: [en, enAnswer], zh: [zh, zhAnswer],
}));

export const faqPageSize = 6;
export function faqLink(entry) {
  const page = Math.ceil((faq.indexOf(entry) + 1) / faqPageSize);
  return '/faq/' + (page > 1 ? page + '/' : '') + '#' + entry.id;
}

export const examples = {
  'vigorbuy-spreadsheet': [
    'Try searching “Jersey” and opening Jersey-60. If a second card looks identical, use the actual seller URL to tell whether it is the same listing. Comparing the listing ID also helps when the catalog title and seller title differ.',
    '试着搜索 Jersey 并打开 Jersey-60。如果另一张卡片看起来完全一样，可对照卖家原链接判断是不是同一商品。目录标题与卖家标题不一致时，商品 ID 也是核对依据。'],
  'vigorbuy-weidian-link': [
    'For this example, the complete original address is weidian.com/item.html?itemID=7632511460. Copy from the seller’s product page. A bare catalog number such as 6667 is insufficient to identify the item to the agent.',
    '此例的完整原链接是 weidian.com/item.html?itemID=7632511460。建议直接从卖家商品页复制。只复制主站详情编号 6667，代购平台无法据此识别微店商品。'],
  'how-to-buy-on-vigorbuy': [
    'For a first order, keep the seller option and the agent order record in one place. For instance, if a jersey is listed as a custom order, confirm whether the selected option includes any printing before paying and check that detail again at QC.',
    '首次下单时，把卖家规格和代购订单记录保存在一起。比如球衣支持定制时，付款前确认所选规格是否含印字，到仓后再用验货图复核。'],
  'vigorbuy-qc-photos': [
    'If you need to verify a 52 cm chest width, ask for a photo showing both ends of the ruler on the laid-flat garment. A close-up of the number alone leaves out where the measurement began.',
    '例如要核对 52 厘米胸宽，可要求照片同时拍到衣服平铺时尺子的两端。只拍尺子刻度，看不出测量起点是否正确。'],
  'vigorbuy-shipping-estimate': [
    'When deciding whether to include a shoebox, compare two packed estimates with the same destination and declared contents. The useful number is the difference in the final route quote, since billing rules can vary by line.',
    '决定是否保留鞋盒时，用相同目的地和申报内容比较两份打包报价。各线路计费规则可能不同，所以看最终报价差额更有意义。'],
  'vigorbuy-size-color': [
    'Check whether the seller lists flat width or full circumference. For example, a 52 cm flat chest width and a 104 cm chest circumference can describe the same garment, though the measuring points must still match.',
    '先辨认卖家写的是平铺宽度还是整圈围度。比如平铺胸宽 52 厘米与胸围 104 厘米可能描述同一件衣服，但测量位置仍需一致。'],
  'vigorbuy-parcel-tracking': [
    'If the latest scan only says the label was created, save that event and check for a later carrier acceptance scan. When comparing updates from different carriers, read the timestamps as well as the status text.',
    '如果最新事件只是创建运单，可保存该记录并查看是否已有承运商揽收扫描。不同承运商显示不同进度时，同时比较状态文字和时间。'],
  'vigorbuy-returns-exchanges': [
    'A useful support request identifies the mismatch without guessing its cause: “The order says size L, but the label in the QC photo says M.” Attach the picture and mention whether you prefer the ordered size or a return.',
    '联系客服可以直接描述差异，例如「订单选了 L，验货照里标签写的是 M」。附上照片，并说明希望换成原尺码还是退货。'],
  'vigorbuy-coupon-invite-code': [
    'For instance, if a parcel quote is 40 before a voucher and 37 after it, the saving on that quote is 3 in its currency. Compare final payable amounts when two routes accept different coupons.',
    '例如同一包裹用券前报价 40、用券后 37，这次实际省的是对应币种的 3。不同线路适用不同券时，比较最后应付金额。'],
  'vigorbuy-cost-breakdown': [
    'In a hypothetical order, goods costing 100, domestic delivery costing 8 and international freight costing 60 add to 168 in the same currency before any extras or discounts. Use your account’s actual amounts to make that comparison.',
    '以虚拟订单举例，商品 100、境内运费 8、国际运费 60，如果币种相同，则额外服务和优惠前合计 168。实际计算时换成账号里的报价即可。'],
};
