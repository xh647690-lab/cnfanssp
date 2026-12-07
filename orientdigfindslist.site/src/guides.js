const rows = [
{
  slug: 'orientdig-spreadsheet', keyword: 'OrientDig spreadsheet', refs: ['spreadsheet','competitor','example'],
  en: ['How to use an OrientDig spreadsheet','A repeatable way to shortlist items and keep the right seller link attached to each choice.',[
    ['Start in the catalog','Search CNFansSP by the catalog name or browse a matching category. Open each detail page and save the original marketplace URL alongside the seller name, item ID and currency. This lets you revisit the listing even when a spreadsheet card moves.'],
    ['Read the two IDs correctly','For Jersey-60, 6667 is the CNFansSP detail-page number and 7632511460 is the Weidian listing ID. Match the latter with the marketplace in OrientDig. If the item number, source or gallery differs, go back to the seller link before selecting a size.'],
    ['Keep the exact option with the quote','Record the option label and the price you see after selecting it. Compare the same size, colour and quantity across candidates. Before paying, reopen the seller and agent listings to check that the variant still loads and the price has not changed.'],
  ]],
  zh: ['OrientDig Spreadsheet 使用指南','从主站目录筛选商品，并把正确的卖家链接与所选规格一起保存。',[
    ['从商品目录开始','用目录商品名搜索 CNFansSP，或进入对应分类。打开详情页后，把卖家名称、原始平台链接、商品 ID 和价格币种记在一起。即使目录更新，也能回到原链接确认。'],
    ['区分两个编号','Jersey-60 的 6667 是 CNFansSP 详情页编号，7632511460 是微店商品编号。到 OrientDig 后核对来源平台与后一组数字。发现商品编号、来源或主图不同，先回原链接确认，再选尺码。'],
    ['按同一规格比较','选好规格后，保存选项原文和该选项价格。比较时使用相同尺寸、颜色和数量。付款前重新打开卖家和代购链接，核对该规格能否继续选择，以及价格是否变化。'],
  ]],
},
{
  slug: 'weidian-link-converter', keyword: 'OrientDig Weidian link converter', refs: ['converter','example','order'],
  en: ['How to open a Weidian link in OrientDig','Identify the marketplace and the item ID before comparing variants.',[
    ['Copy the seller URL','Open the CNFansSP detail and follow its Weidian link. Copy the full URL. In the Jersey-60 example, the seller URL contains itemID=7632511460. A search-result link or a seller storefront may not resolve to a single item.'],
    ['Verify the OrientDig result','Paste the original URL into OrientDig search. Its product link for this listing contains shop_type=weidian and id=7632511460. Compare the seller gallery and listing title. Match both the source and ID because different marketplaces use their own identifiers.'],
    ['Recover a failed import','If a paste fails, open the source link directly. If it has moved, return to the catalog and find a current listing. If it still opens, send the exact source URL and any displayed error to OrientDig support. Check colour, size and quantity again before ordering a replacement listing.'],
  ]],
  zh: ['怎样把微店商品链接转换为 OrientDig 链接','先确认平台和商品 ID，再比较颜色、尺码和库存。',[
    ['复制卖家商品地址','打开 CNFansSP 详情并点击微店链接，复制完整地址。Jersey-60 的微店地址含有 itemID=7632511460。搜索结果页或店铺主页可能无法对应到具体商品。'],
    ['验证导入结果','把原链接粘贴到 OrientDig 搜索框。这件商品的代购页链接包含 shop_type=weidian 和 id=7632511460。核对商品标题和卖家图片，同时核对平台名和 ID，因为各个商城使用各自的编号。'],
    ['处理导入失败','先单独打开卖家链接。如果已迁移，到目录查找现售链接。如果卖家链接仍然有效，带上原地址和错误提示联系 OrientDig 客服。改用替代链接时要重新核对颜色、尺码和购买数量。'],
  ]],
},
{
  slug: 'qc-photos', keyword: 'OrientDig QC photos', refs: ['home','order','packing','kako'],
  en: ['OrientDig QC photos: what to check before shipping','Use your own warehouse photos to check the order you received.',[
    ['Match the item to your order','Open the warehouse images for the exact order. Compare the count, colour and size label against the order record. Seller images show the listing, and older buyers’ photos can help you decide where to look. Your own warehouse photos are the evidence for the item waiting to ship.'],
    ['Ask for a specific angle','For a shirt, check front and back, placement of prints, size tag and visible seams. If the width matters, request a flat measurement between two named points and ask for the full tape to be visible. Check the detailed-photo option for fees.'],
    ['Raise a mismatch while the item is stored','Keep the QC image, the original option and the order ID together. Describe the difference and ask whether the order qualifies for an exchange or return. Resolve the discrepancy before submitting it in an international parcel.'],
  ]],
  zh: ['OrientDig QC 照片检查指南','用本人订单的仓库照片检查收到的商品。',[
    ['对照订单规格','打开该订单对应的质检图，核对数量、颜色和尺码标。商家照片展示的是商品链接里的款式，历史买家的照片能提示检查位置。验收时重点看自己包裹里的商品实拍。'],
    ['明确补拍角度','检查衣服正面、背面、印花位置、尺码标和可见走线。若需要测量胸宽，说明衣服平铺、两腋下为端点、尺子读数要完整入镜，并查看补拍服务是否收费。'],
    ['入库后尽早反馈差异','保存质检图、订单编号和原始规格，把实际差异描述清楚，并向客服确认能否退换。问题处理完再把该件商品提交国际寄送。'],
  ]],
},
{
  slug: 'shipping-calculator', keyword: 'OrientDig shipping calculator', refs: ['estimate','logistic','weight'],
  en: ['How to use the OrientDig shipping calculator','Compare eligible routes on the same parcel assumptions and check the packed quote.',[
    ['Enter the destination and parcel assumptions','Use the official estimator and enter the actual destination. Start with a plausible packed weight and dimensions. Record any weight bracket, size cap or material restriction shown for the route. A route may disappear when the parcel composition changes.'],
    ['Compare like for like','Compare quotes using the same packing and delivery choices. Write down optional packaging, insurance and other services separately. If two quotes assume different package sizes, adjust the inputs before comparing prices.'],
    ['Recheck before confirming the parcel','Replace assumed measurements with the packed measurements when available. Check the final quote and the currently eligible routes in OrientDig. Your estimate helps plan a budget, while the warehouse and carrier measurements determine billing under the selected rules.'],
  ]],
  zh: ['如何用 OrientDig 运费计算器比价','用同一套包裹参数比较可用路线，并在打包后复核报价。',[
    ['填写目的地和包裹参数','在官方运费估算工具中选择实际目的地，输入预估的打包重量与外箱尺寸。记下线路的计费档位、尺寸限制和商品限制。更改商品组合后，可选路线也可能变化。'],
    ['用相同条件比较','保持包装和派送选项一致，再比较报价。把选购的包装、保险和其他服务单列。若两条报价用了不同的包裹尺寸，应先统一输入参数。'],
    ['下单前复核打包报价','仓库提供实测数据后，用实测值替换估算参数，重新核对可用线路和最终报价。估算用来做预算，实际计费以仓库或承运商测量及所选线路规则为准。'],
  ]],
},
{
  slug: 'volumetric-weight', keyword: 'OrientDig volumetric weight', refs: ['weight','estimate','packing'],
  en: ['OrientDig volumetric weight with a worked example','A compact example for judging whether the outer box can change the bill.',[
    ['Use the outer measurements','Measure length, width and height of the packed carton. Suppose the box is 40 × 30 × 25 cm and the route divides by 6,000. The volumetric weight is 5 kg. The divisor varies by logistics provider and route.'],
    ['Compare it with the parcel weight','If that parcel weighs 3.4 kg and the route bills the greater of scale and volumetric weight, 5 kg is the starting billing weight. Check how the route rounds charges and whether it uses the same method for all parcels.'],
    ['Estimate the impact of packaging','If optional packaging is removed and the same box can safely be packed at 40 × 30 × 20 cm, the calculation falls to 4 kg for this example. Check item protection, service cost and route availability before approving a packaging change.'],
  ]],
  zh: ['OrientDig 体积重怎么算？含尺寸算例','用一个具体例子判断外箱尺寸会怎样影响计费。',[
    ['按外箱尺寸计算','使用打包后外箱的长、宽和高。假设外箱为 40 × 30 × 25 厘米，线路除数为 6,000，则体积重是 5 公斤。不同承运商和线路的除数可能不同。'],
    ['与包裹实重比较','如果实际称重是 3.4 公斤，且线路对实重和体积重取较大值，该例按 5 公斤作为计费起点。还需核对线路如何进位、是否分段收费。'],
    ['对比包装前后','若安全调整包装后外箱可缩至 40 × 30 × 20 厘米，按同一除数算出 4 公斤。是否更换包装还应结合防护、服务费和可选线路判断。'],
  ]],
},
{
  slug: 'order-status', keyword: 'OrientDig order status', refs: ['status','order'],
  en: ['OrientDig order status from purchase to warehouse','Identify the last completed step so you know who has the item.',[
    ['Before seller dispatch','A submitted order can still be awaiting payment, review or purchasing. Purchased indicates that OrientDig has placed the order with the seller. If the seller has not dispatched, check the item order and any messages about stock, options or a price difference.'],
    ['On arrival','A local shipment is travelling to the warehouse. Received indicates arrival, followed by inspection and storage. Look for warehouse photos and check your order record for any issue before selecting it for international delivery.'],
    ['When an item and parcel disagree','The item record tracks purchase and warehouse handling; the parcel record tracks packing and international delivery. A stored item still needs to be selected into a parcel. Send support the specific record ID and last status when asking for help.'],
  ]],
  zh: ['OrientDig 订单状态：从代购到入库','查明最后完成的一步，判断该看商品订单还是包裹单。',[
    ['卖家发货前','订单提交后可能仍在待付款、待审核或代购处理中。Purchased 表示代购已向卖家下单。如果卖家还没发货，在商品订单查看有没有库存、规格或补差价消息。'],
    ['仓库收货后','本地发货表示商品正在发往仓库。Received 表示已到仓，后续还有质检和入库。能够选入国际包裹前，先检查 QC 和订单异常通知。'],
    ['区分商品状态和包裹状态','商品记录反映采购和入库，包裹记录反映打包和国际运输。已入库商品仍需选入包裹才能提交寄送。联系客服时，提供对应记录的编号和最后一次状态。'],
  ]],
},
{
  slug: 'parcel-consolidation', keyword: 'OrientDig parcel consolidation', refs: ['order','packing','logistic'],
  en: ['How to consolidate an OrientDig parcel','Compare one combined parcel with two smaller packages before committing to a route.',[
    ['Check each item first','Review QC and the storage deadline for each item. Resolve discrepancies before adding the item to the parcel. As sellers can dispatch on different days, use the first item’s warehouse deadline when deciding how long to wait.'],
    ['Build two packing scenarios','Estimate the weight and exterior size of one combined carton and of two smaller packages. Compare eligible routes under both scenarios. A larger carton may reduce fixed charges but also change the weight bracket or exceed a dimension cap.'],
    ['Review the final submission','Check the list of selected items, delivery address and packaging instructions in the warehouse submission. Use rehearsal packing if the confirmed dimensions could change the selected route. Keep the parcel number for tracking and support.'],
  ]],
  zh: ['OrientDig 合包发货怎么操作？','用合成一个包裹和拆成两个包裹的方案实算运费。',[
    ['先核对各件商品','查看每件商品的质检图和仓储期限，发现规格或数量不符时先处理。不同卖家的到仓时间可能不同，可以用最早入库商品的截止时间决定还要等多久。'],
    ['建立两套打包方案','分别估算单个合包箱与两个小箱的重量和外尺寸，同时比较可用线路。合包可能减少重复费用，也可能提高计费档位或超出线路的尺寸上限。'],
    ['复核最终提交信息','在仓库提交页面核对所选商品、收货地址和包装备注。若外箱尺寸会影响线路选择，可以先查看预打包服务。提交后保留包裹编号，以便查物流和联系支持。'],
  ]],
},
{
  slug: 'parcel-tracking', keyword: 'OrientDig parcel tracking', refs: ['status','logistic'],
  en: ['How to track an OrientDig parcel','Follow the correct shipment leg and gather the details support needs.',[
    ['Identify the shipment leg','Before warehouse receipt, track domestic movement from the item order. After international dispatch, use the parcel record and its carrier reference. A warehouse packing update and a carrier scan are two different milestones.'],
    ['Read the last scan','Record the last event, its time and the carrier. International parcels can pass through security, transit, customs and last-mile handoff. Check the estimate for your actual route and check for a local tracking reference when available.'],
    ['Escalate with the relevant record','If the estimated delivery period has passed or the parcel shows a return, share the parcel ID, route, last scan and any carrier notice with support. Keep the same parcel reference across replies so the case is easier to trace.'],
  ]],
  zh: ['OrientDig 国际包裹物流怎么查？','先区分运输区段，再整理客服能直接使用的物流记录。',[
    ['分清物流区段','没有到仓时，通过商品订单跟进中国境内运输。国际发货后，使用包裹单及承运商运单号。仓库完成打包和承运商完成揽收是不同的节点。'],
    ['看最后一次扫描','记录最后一条物流事件、时间和承运商。国际段可能经过安检、中转、清关和尾程交接。对照当前线路的预计送达时间，并在有尾程运单时进一步查询。'],
    ['带上正确编号联系支持','如果超过预计送达时间，或出现包裹退回状态，提交包裹编号、线路、最后一条更新和承运商通知。后续沟通持续使用同一个包裹编号。'],
  ]],
},
{
  slug: 'returns-and-refunds', keyword: 'OrientDig returns and refunds', refs: ['home','help','order'],
  en: ['OrientDig returns and refunds before international dispatch','Keep the seller option and warehouse evidence together when reporting a problem.',[
    ['Check the item’s current stage','Open the order and confirm whether it is awaiting purchase, travelling domestically or already in storage. OrientDig directs buyers to the order agent for return assistance before the item leaves the warehouse internationally. Check eligibility for the individual order.'],
    ['Give support usable evidence','Send the order ID, original listing and exact option, alongside clear warehouse photos. For a wrong size, include the tag and relevant body measurement. State whether you want a replacement, an exchange or a refund.'],
    ['Confirm the terms and outcome','Ask about the seller’s approval, timing, domestic return costs and the amount that would be refunded. Follow the individual order status. If your parcel already shipped internationally, give support its parcel number and ask about the applicable after-sales process.'],
  ]],
  zh: ['OrientDig 退换货：国际发货前怎样提交？','反馈商品问题前，把卖家规格和仓库证据放在一起。',[
    ['确认订单阶段','打开订单查看是否待代购、境内运输或已入库。OrientDig 官网建议商品离仓发往国外前联系对应订单人员协助退换。是否符合条件以实际订单为准。'],
    ['提供能定位问题的证据','提交订单编号、卖家商品链接、所选规格和清晰的质检照片。尺码不符时可附尺码标签和对应部位的实测照片。说明希望补发、换货还是退款。'],
    ['确认条件和进展','询问卖家是否同意、处理时限、国内退回运费及预计退款金额，并跟进订单状态。已发国际段的，提供包裹编号询问适用的售后流程。'],
  ]],
},
{
  slug: 'first-order', keyword: 'how to use OrientDig', refs: ['home','order','help'],
  en: ['How to place your first OrientDig order','A first-order walkthrough from the original seller listing to parcel submission.',[
    ['Register and check the listing','Create an account on orientdig.com. Start with the CNFansSP product detail or the original marketplace URL. Match the seller listing in OrientDig, select the exact option and review price, domestic charges and any order notes before paying.'],
    ['Follow the domestic order and inspect it','Watch the item order for review, seller dispatch and warehouse arrival. When inspection pictures appear, check the visible condition, quantity and your selected option. Contact the order agent while the item is stored if anything is unclear.'],
    ['Submit the international parcel','Select stored items in your warehouse, enter the address and review eligible routes and packing choices. Confirm the payable amount and follow the parcel record after dispatch. Keep the order and parcel IDs for questions about either stage.'],
  ]],
  zh: ['OrientDig 新手下单指南','从卖家原始链接到提交国际包裹，按步骤完成首次代购。',[
    ['注册并核对商品','到 orientdig.com 注册。从 CNFansSP 商品详情或卖家原始链接进入代购页，核对商品、选择明确规格，付款前确认价格、境内费用和备注。'],
    ['跟进境内物流并验货','在商品订单查看审核、卖家发货和仓库收货。质检图出来后，对照外观、数量和购买规格。若有疑问，趁商品仍在仓库联系对应订单客服。'],
    ['提交国际包裹','在仓库选择已入库商品，填写地址并确认可用路线和打包选项。核对实际应付款，发货后使用包裹记录跟踪。保留商品订单号和包裹编号，便于分别查询。'],
  ]],
},
];

export const guides = rows.map(({en, zh, ...entry}) => ({
  ...entry,
  en: {title: en[0], summary: en[1], sections: en[2]},
  zh: {title: zh[0], summary: zh[1], sections: zh[2]},
}));
