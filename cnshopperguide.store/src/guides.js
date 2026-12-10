const cn = 'https://cnshopper.com'
const main = 'https://www.cnfanssp.com'
const guide = (name, path) => ({name, href: cn + path})
const ordering = guide('CNShopper · How to Order', '/shopping-guide/how-to-order')
const faq = guide('CNShopper · Help & FAQ', '/blog/faq-cnshopper-help')
const product = {name: 'CNFansSP · Jersey-60', href: main + '/AllProducts/6667.html'}
const catalog = {name: 'CNFansSP · Catalog', href: main + '/AllProducts/'}
const register = guide('CNShopper · Registration', '/register')
const payment = guide('CNShopper · Payment Process', '/shopping-guide/2-step-payment-process')
const qc = guide('CNShopper · QC & Warehousing', '/shopping-guide/qc-and-warehousing')
const estimator = guide('CNShopper · Shipping Estimator', '/freightEstimation')
const shipping = guide('CNShopper · Shipping Guide', '/shopping-guide/shipping-guide')
const consolidation = guide('CNShopper · Package Consolidation', '/buyer-protection/package-consolidation')
const storage = guide('CNShopper · Warehouse & Storage Policy', '/legal/warehouse-and-storage-policy')
const tracking = guide('CNShopper · Order Tracking', '/buyer-protection/order-tracking')
const afterSales = guide('CNShopper · Return & Refund Policy', '/legal/return-and-refund-policy')
const competitor = {name:'CNShopper with QC · Spreadsheet', href:'https://cnshopperwithqc.com/'}

export const guides = [
{
id:'cnshopper-spreadsheet', sources:[catalog, product, ordering, competitor],
en:['CNShopper spreadsheet guide: from catalog to seller listing',
'Use the spreadsheet to identify a listing and keep its original seller URL attached to your shortlist.',
[
['Start with the main catalog','Search CNFansSP by the item name or use a category such as Jersey. Open a matching listing and check the image, product code and outgoing seller link. For the featured Jersey-60, the marketplace item number is 7632511460 and the catalog page ends in 6667.html. Both identifiers are useful when retracing a link.'],
['Build a shortlist you can compare','Keep a row for each exact seller option with its original URL, size, color and listed price. A similar photo can represent several seller options or different listings. Record the price alongside the option so you can compare it with the quote you see on the agent page.'],
['Check the agent page before ordering','Import the original marketplace link into CNShopper. Confirm the product, option, quantity and current quote. When a listing stops resolving, go back to the original seller link before selecting a substitute. Save the new URL with your shortlist if you switch listings.']
]],
zh:['CNShopper 商品表使用指南：从目录找到原卖家',
'用商品表锁定具体条目，并在备选清单中保留卖家的原链接。',
[
['从主站目录开始','在 CNFansSP 搜索商品名，或从球衣等分类进入。打开对应条目，核对图片、商品编号和卖家链接。示例 Jersey-60 的平台商品号是 7632511460，主站详情地址以 6667.html 结尾。保存两者方便找回链接。'],
['建立可比较的备选清单','为每个具体卖家选项记录原链接、尺码、颜色和标价。相似图片可能对应不同规格或卖家。把价格与选项一起记录，方便与代购页的实时报价核对。'],
['下单前核对代购页','把平台原链接导入 CNShopper，确认商品、选项、数量和当前报价。如果旧条目打不开，先查看卖家原链接。改选其他条目时，把新链接记入清单。']
]]
},
{
id:'cnshopper-weidian-link', sources:[product, ordering, {name:'Weidian · Original listing',href:'https://weidian.com/item.html?itemID=7632511460'}],
en:['How to open a Weidian link in CNShopper',
'Import the complete seller URL and confirm that the resulting item matches the one you chose.',
[
['Find the marketplace URL','Open the CNFansSP detail page and follow the Weidian link. For Jersey-60, look for itemID=7632511460 in the seller URL. Copy the complete link with its query string from the address bar. A catalog URL identifies the catalog page and may not contain the marketplace identifier.'],
['Import it on CNShopper','Paste the complete Weidian link into the CNShopper search field. The verified example opens the CNShopper path /product/weidian/7632511460. Check the description, image, and seller information in the result before making your choice.'],
['Investigate an empty result','Try the original seller URL directly and check whether the seller listing still loads. If the original works but the agent import fails, send the original link to CNShopper support. If the listing has been removed, find a current listing and recheck the options and current quote there.']
]],
zh:['如何把微店链接导入 CNShopper','复制完整的卖家链接，再核对导入结果是否对应同一件商品。',
[
['找到平台原链接','打开 CNFansSP 详情页，进入微店链接。Jersey-60 的卖家地址包含 itemID=7632511460。从地址栏复制包含参数的完整链接。目录页自己的 URL 可能不含卖家平台编号。'],
['在 CNShopper 导入','将完整微店链接粘贴进 CNShopper 搜索框。已实测示例会打开 /product/weidian/7632511460。选择规格前先核对商品说明、图片和卖家信息。'],
['处理空白结果','直接打开卖家原链接确认是否在售。原页可打开但代购导入失败时，把原链接发给 CNShopper 客服。卖家已移除条目时，换用有效条目并重新核对规格和报价。']
]]
},
{
id:'how-to-order', sources:[register, ordering, faq],
en:['How to order on CNShopper for the first time',
'From creating an account to checking the item at the warehouse, work through the order in three stages.',
[
['Prepare the item before checkout','Open the official registration page if you need an account. Import the seller URL and confirm that the selected variant, color, size and quantity match your notes. If the seller uses a graphic instead of text for the options, match the image and wording in the selector before paying.'],
['Review the purchase and warehouse stages','Read the order summary and save the order number. Check the purchase status after submitting. When the item reaches the warehouse, open the inspection record and look at photos for the exact variant you ordered. If photos show a discrepancy, report it while the item is still in the warehouse.'],
['Set up the international parcel','Review your destination address and the route options shown for your parcel. Compare the quote after choosing packaging because the billable size or weight can change. Keep the parcel number separate from the item order number for follow-up.']
]],
zh:['CNShopper 首次下单流程','从注册到仓库验货，可按选品、采购和国际发货三个阶段检查。',
[
['付款前确认商品','需要账户时先打开官方注册页。导入卖家链接，并按记录核对选项、颜色、尺码和数量。若卖家的规格主要靠图片区分，请同时核对选项图片和文字。'],
['查看采购和入库进度','检查订单摘要并保存订单号。提交后查看采购状态。货物到仓后打开验货记录，确认照片对应所购规格。发现差异时，在货物仍在仓库时提出处理。'],
['准备国际包裹','核对收件地址和包裹可用线路。确定包装方案后重新比较报价，因为计费体积或重量可能变化。分别记录包裹号和商品订单号，方便后续查询。']
]]
},
{
id:'qc-photos', sources:[qc, faq, product, afterSales],
en:['CNShopper QC photos: what to check before shipping',
'Use warehouse photos to compare the item you received with the seller option you ordered.',
[
['Open the matching inspection record','Check the exact order and item reference. The listing gallery shows the seller’s product. Warehouse photos are the record you use for the item received. Keep the listing screenshot or variant description handy if the seller later updates the page.'],
['Run a visible-detail check','For a jersey, compare the front and back, the color layout, number or name if selected, the size tag, and visible stitching or marks. For other items, check count and any requested accessories. Ask support whether additional photos or measurements are available if a relevant detail is missing.'],
['Resolve questions before release','If something differs, reference the exact photo and order number, describe the discrepancy in one sentence, and ask which after-sales paths are eligible. Save the reply and wait to understand the available resolution before including that item in an international parcel.']
]],
zh:['CNShopper QC 验货照片：发货前要看什么','用仓库实拍照片检查实际收到的商品是否与下单选项一致。',
[
['打开对应验货记录','核对订单和商品编号。卖家图用于了解商品，仓库照片用于检查实际收货。如果卖家后来改了页面，之前保存的选项截图或说明仍可用来对照。'],
['逐项核对可见细节','以球衣为例，检查正反面、配色、已选的号码或名字、尺码标签、线头或明显污渍。其他商品还可检查数量和附带配件。关键角度缺失时，向客服确认能否补拍或测量。'],
['出库前处理疑问','发现差异时指出具体照片和订单号，简述不一致之处，并询问适用的售后方式。保存回复，了解可用处理结果后再决定是否把该商品并入国际包裹。']
]]
},
{
id:'shipping-calculator', sources:[estimator, shipping, faq],
en:['CNShopper shipping calculator: compare route estimates',
'Use the same parcel dimensions, weight and destination when comparing routes.',
[
['Gather comparable inputs','Choose the destination and record the estimated weight and all three parcel dimensions, including packaging. Match the units in the estimator. For multiple items, estimate their packed footprint together instead of adding each seller’s longest dimension.'],
['Read which figure drives the quote','Some routes distinguish actual and volumetric weight. A light, bulky parcel can therefore cost more than a smaller parcel of the same scale weight. Check the available route, service conditions and estimated charge with the same inputs and date.'],
['Check the actual packed parcel','Repeat the comparison once the warehouse gives you measured numbers. Compare the displayed total, service conditions, and estimated window before paying. Keep the original quote for reference if a later adjustment appears and ask how the new amount was calculated.']
]],
zh:['CNShopper 运费计算器：如何比较线路报价','对比时统一包裹尺寸、重量和目的地。',
[
['准备一致的输入','选择目的地，记录含包装的预估重量和长宽高，并核对计算器单位。多件商品请估算合包后的外箱尺寸，避免简单叠加每件商品最长的一边。'],
['查看报价依据','部分线路区分实重与体积重。同样的称重结果，外箱更大的包裹可能更贵。用同一组输入和同一天的报价检查可用线路、条件和费用。'],
['用实际打包数据复算','仓库提供实测数据后重新比较。支付前核对总额、线路条件和预计时效。保留原报价，如有调整，可用它向客服了解新金额的计算依据。']
]]
},
{
id:'two-step-payment', sources:[payment, ordering, faq],
en:['CNShopper two-step payment: what each charge covers',
'Keep the product order and the international parcel quote separate when planning your budget.',
[
['Read the first payment summary','Review the product option, unit price, quantity and any line items already included, such as domestic delivery if shown. Record the displayed currency. The catalog price is useful for comparison, while the actual item order shows the amount requested for that purchase.'],
['Identify the second payment','The international parcel is created after an item reaches storage and you select a shipping option. Check the packed measurements and any packaging or service line items on the parcel quote. Where a total looks unexpected, compare each visible line with the selected route.'],
['Compare the total on a consistent basis','Add the item and parcel charges in the same currency using the displayed amounts. For a combined box, allocate freight by a method that matches your purpose, such as physical share of weight, and record how you did it. Keep order and parcel receipts together for questions.']
]],
zh:['CNShopper 两段付款：两次费用怎么看','做预算时，分别记录商品采购金额和国际包裹报价。',
[
['核对第一笔付款','检查商品选项、单价、数量及页面列出的附加项，例如有注明的中国境内运费。记录币种。目录标价用于筛选，实际采购金额以订单摘要为准。'],
['确认第二笔付款','商品入仓后，选择线路并创建国际包裹。查看打包后的尺寸和重量，核对报价中列出的包装或服务费用。总额超出预期时，逐项与选定线路核对。'],
['统一口径计算总价','按显示的金额换成同币种，再把采购和国际包裹费用合计。为合包内单件估价时，可按重量份额等合适方法分摊并记录规则。把采购和包裹凭证一起保存。']
]]
},
{
id:'warehouse-storage', sources:[storage, qc, faq],
en:['CNShopper warehouse storage: track the deadline by item',
'Check the warehouse record for each arrival when you are waiting to combine orders.',
[
['Record dates from your own order','The official site advertises 90 days of free storage and publishes a storage policy. Check the intake date, displayed deadline and current terms in your own warehouse record. Two orders placed together may arrive at different times; track each individually.'],
['Plan around the earliest deadline','List the items already stored and those in transit, with the earliest warehouse deadline at the top. Compare potential freight savings against the risk of waiting too long for a delayed item. When an arrival slips, review the other items’ deadlines independently.'],
['Ask about special cases early','If a deadline is close and a planned item has not arrived, contact support with the oldest item number and the date shown. Ask about the available options before the deadline. Save any updated deadline or cost in your own notes so it is visible during parcel planning.']
]],
zh:['CNShopper 仓储指南：逐件跟踪到期日','等待多笔订单合包时，分别查看每件商品的入库记录。',
[
['从自己的订单记录日期','官网标示 90 天免费仓储并公布仓储政策。请以自己的仓库记录和现行条款为准，核对入库日和到期日。同日下单的商品也可能不同日入库。'],
['围绕最早的到期日安排','列出已经入库和仍在运输的商品，按最早仓储到期日排序。等待晚到商品之前，比较可能节省的运费与等待成本。到货推迟时，单独检查其他商品的到期时间。'],
['提前确认特殊情况','如果最早条目快到期、计划一起走的商品还未到，请向客服提供该条目编号和显示日期，询问可用方案。记录任何更新的到期时间或费用，方便安排包裹。']
]]
},
{
id:'package-consolidation', sources:[consolidation, shipping, estimator],
en:['How to consolidate CNShopper packages',
'Compare a combined parcel with separate boxes using eligible items and the same destination.',
[
['Select items you can release','Start with items already available in the warehouse and whose inspection you have reviewed. Write down which items you intend to ship and which you are still waiting for. Check the destination and whether the selected route can carry the full mix of items.'],
['Compare packing options','Estimate shipping for the combined package and for a practical split. The relevant comparison is the final size and billable weight of each packed box. If you are choosing whether to keep retail packaging, note what protection the item requires and review the resulting dimensions.'],
['Verify the parcel record','Before paying, check the contents, recipient, address and chosen route against your plan. After submission, save the parcel number and the item orders it contains. That mapping helps if a tracking or contents question later refers to only one box.']
]],
zh:['CNShopper 合包怎么操作','用同一目的地和同一批可发商品，对比合包与分箱。',
[
['选择可以出库的商品','从已入仓并完成验货核对的商品开始。记清本次要寄的商品和继续等待的商品。核对目的地及所选线路是否接收这组商品。'],
['比较不同包装方案','分别估算合包和合理分箱的费用，依据每个打包箱的最终尺寸和计费重量比较。考虑是否保留原包装时，同时关注保护需求与外箱尺寸。'],
['复核包裹记录','付款前核对包裹内的商品、收件人、地址和线路。提交后保存包裹号，并记下它包含的订单。遇到某个箱子的物流或内件问题时，可以快速对应。']
]]
},
{
id:'order-tracking', sources:[tracking, shipping, faq],
en:['CNShopper order tracking: find the right number',
'Use the identifier for the part of the trip you are checking.',
[
['Check the seller-to-warehouse leg','Open the item order and read its purchase and warehouse status. If domestic tracking is displayed, use it to check the movement from seller to warehouse. A domestic delivery scan and the warehouse processing status can be separate events.'],
['Check the international leg','After submitting the international package, open its parcel record and look for the international tracking number and carrier. Compare the latest event and timestamp on the carrier’s page with the parcel record. Use the parcel number when raising a question with CNShopper.'],
['Explain a stalled update clearly','Write down the latest known scan, its date, the parcel number and the carrier. Say whether the concern is lack of movement, a delivery problem or a discrepancy in the parcel record. Avoid using only an item ID, which may not identify the shipment.']
]],
zh:['CNShopper 物流查询：该用哪个单号','先判断要查的是卖家到仓，还是国际运输。',
[
['查询卖家到仓库','打开商品订单，查看采购和入仓状态。如果页面显示国内运单号，用它追踪卖家到仓库的运输。快递签收和仓库完成入库处理可能是两个事件。'],
['查询国际运输','提交国际包裹后打开包裹记录，查找承运商和国际追踪号。对照承运商页面的最新事件、时间与包裹记录。向 CNShopper 咨询时提供包裹号。'],
['清楚说明停滞情况','记下最后一条物流记录、日期、包裹号和承运商。说明是物流未更新、派送异常，还是包裹记录有差异。仅给商品 ID 可能无法定位这次运输。']
]]
},
{
id:'returns-and-refunds', sources:[afterSales, faq, qc],
en:['CNShopper returns and refunds: what to document',
'Use the item or parcel record and save the evidence that identifies the issue.',
[
['Match the request to its stage','Check whether the item is awaiting purchase, at the warehouse, or already part of an international shipment. The available resolution can differ by stage and by seller or platform terms. Check the current policy and the order’s available actions before canceling or shipping.'],
['Provide a precise comparison','For a warehouse issue, send the order number, selected option, and relevant inspection photo. If you received the parcel, keep the packaging, label, item photos and parcel number when applicable. State the difference you can document, such as the ordered size versus the size on the label.'],
['Confirm terms before proceeding','Ask which actions are available, who pays any return shipping, and where an approved refund is credited. Save the response and reference number. Avoid sending an item back on your own until support gives the correct next step and address.']
]],
zh:['CNShopper 退换与退款：需要保留什么','从商品或包裹记录发起，保留能定位具体问题的证据。',
[
['根据订单阶段处理','先查看商品在待采购、已到仓，还是已进入国际包裹。可用方案会随阶段和卖家或平台条款而变化。取消或发货前核对现行政策和订单上的可用操作。'],
['准确描述差异','仓库问题可提供订单号、所选规格及相关验货照片。已收包裹时，按情况保留外包装、面单、商品照片及包裹号。明确说明可证明的差异，例如所选尺码和标签尺码。'],
['确认条款后再操作','向客服核对可用方案、可能的退货运费承担方，以及获批退款退到哪里。保留回复和受理编号。取得正确操作说明和地址后再自行寄回。']
]]
}
]
