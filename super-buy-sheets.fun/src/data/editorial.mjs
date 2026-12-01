const guide = 'https://www.superbuy.com/en/page/shopguidelines/';
const calculator = 'https://login.superbuy.com/en/page/query/freight/';
const catalog = 'https://www.cnfanssp.com/AllProducts/';
const sample = 'https://www.cnfanssp.com/AllProducts/6667.html';
const terms = 'https://www.superbuy.com/download/SuperbuyUserRegistrationAgreement_en.pdf';
const rehearsal = 'https://img1.superbuy.com/p/Buying%20from%20China.pdf';
const row = (slug, title, description, sections, sources) => ({slug,title,description,sections,sources});

export const articles = [
 row('superbuy-spreadsheet','How to use a Superbuy spreadsheet','Find an item on CNFansSP and carry the original seller link into Superbuy.',[
  ['Search by product type','Try a broad term such as “Jersey” in the search box. CNFansSP opens the result set. Use a category for general browsing or make your query more specific when several entries share a similar title.'],
  ['Record the seller listing','Open the CNFansSP detail page and save the original marketplace link alongside the size and color you intend to order. Jersey-60, for example, has CNFansSP page number 6667 and Weidian item ID 7632511460. Keep the two URLs in separate columns if you track purchases in a sheet.'],
  ['Check the imported order','Open the purchase link or paste the seller URL into Superbuy. Match the product, option and displayed domestic delivery charge before paying. If the title or default variant changed, return to the seller listing to verify it.']
 ],[['CNFansSP catalog',catalog],['Jersey-60 listing',sample],['Superbuy shopping guide',guide]]),
 row('weidian-to-superbuy','How to open a Weidian link in Superbuy','Identify the original listing, preserve its item ID and check the order preview.',[
  ['Copy the item URL','From the CNFansSP product page, open the Weidian link and copy the full address. For Jersey-60, the address contains itemID=7632511460. If you start from an app share link, open it and verify the destination before copying.'],
  ['Confirm the seller and option','Paste the full URL into Superbuy’s search box. Compare the imported title and seller with the original page. Select the option using the actual option name and size chart. The first image may depict another color or a configuration with different pricing.'],
  ['Handle an incomplete import','If the page loads without a title or options, recheck the original listing and use Superbuy’s official shopping enquiry or DIY order if the item is eligible. Provide the exact seller link and option text so the purchase request is unambiguous.']
 ],[['Jersey-60 listing',sample],['Superbuy official site','https://www.superbuy.com/en']]),
 row('superbuy-qc-photos','Superbuy QC photos: what to check','Review warehouse images against your selected variant before submitting a parcel.',[
  ['Start with your own order','Open the photos attached to your warehouse item. Compare them against the exact variant in your purchase record and keep a copy of the seller’s size chart for reference.'],
  ['Check visible details','Look for the correct color, quantity, label, model and obvious damage. Compare more than one angle when possible. Lighting can shift colors, and photos alone cannot confirm fit or materials.'],
  ['Ask for a specific photo','If a detail is unclear, ask for a close-up or a measurement with the ruler visible. Describe the item and the area to photograph. If the photos show a mismatch, contact support from the order before shipping.']
 ],[['Superbuy inspection and storage guide',guide]]),
 row('superbuy-shipping-calculator','How to use the Superbuy shipping calculator','Compare routes using the destination, packed weight and parcel dimensions.',[
  ['Use your actual destination','Select the destination and enter the best available packed weight. If a route asks for dimensions or product attributes, use the outer box measurements and describe the contents accurately.'],
  ['Compare route conditions','Check restrictions, transit estimates and how each available route bills weight. A large lightweight box can cost more than its scale weight suggests when the line uses dimensional billing.'],
  ['Recheck at parcel submission','The calculator gives an estimate. Re-run your comparison after packing changes and use the quote shown at parcel submission for the payment decision. Keep the estimated shipping cost separate from the item price in your budget.']
 ],[['Official Superbuy shipping calculator',calculator],['Superbuy shipping workflow',guide]]),
 row('superbuy-warehouse-storage','Superbuy warehouse storage and deadlines','Track arrivals, inspection and storage dates before consolidating orders.',[
  ['Track each arrival','Create a short list of your orders with the seller dispatch date, warehouse arrival date and inspection status. Check each order’s warehouse timer because items in the same haul may arrive on different days.'],
  ['Review the storage deadline','Superbuy’s app guide describes 90 days of free item storage. Check the expiry shown in your own account for each item and ask support about options if your deadline is close.'],
  ['Plan around the earliest deadline','If one seller is delayed, compare waiting with sending an earlier parcel. Finish photo review or any return request before including an item in the parcel.']
 ],[['Superbuy inspection and storage guide',guide]]),
 row('superbuy-rehearsal-packaging','Superbuy rehearsal packaging explained','Use a packing estimate when carton size or parcel weight may change your shipping choice.',[
  ['Choose the contents first','Decide what will ship together and which protective packaging to retain. A fragile item and a soft garment have different packaging needs, so make any removal request item-specific.'],
  ['Ask for packed measurements','If rehearsal packaging is available in your account, request it for the exact group of items you plan to ship. Record the measured weight and outer dimensions once the result is ready.'],
  ['Recalculate before paying','Enter the packed figures into the shipping calculator and compare eligible routes. If you add another item or change packaging, refresh the calculation because both weight and dimensions can change.']
 ],[['Superbuy packaging walkthrough',rehearsal],['Shipping calculator',calculator]]),
 row('superbuy-returns-exchanges','How to request a Superbuy return or exchange','Document a mismatch and check seller eligibility before international dispatch.',[
  ['Start from the order record','Open the item in your Superbuy account and record the selected option, the date it arrived and the relevant warehouse photos. If the item differs from your order, describe the exact mismatch in one sentence.'],
  ['Check eligibility and costs','Ask support whether the seller accepts a return or exchange and what deadline, domestic postage and service charges apply. Eligibility can vary with seller terms, item type and order status.'],
  ['Wait for the outcome','Keep the affected item out of your international parcel while the request is open. For an exchange, verify the replacement option and review its photos on arrival.']
 ],[['Superbuy user agreement',terms],['Superbuy order and inspection guide',guide]]),
 row('superbuy-order-cost','Superbuy fees: how to budget an order','Separate the seller price, domestic delivery and international parcel quote.',[
  ['Build a two-stage budget','Record the selected variant price and domestic delivery to the warehouse. For the later parcel, record an international shipping estimate and any packaging or optional service you choose.'],
  ['Keep estimates separate','The product card gives the price displayed by the catalog. Compare it with the seller and Superbuy order preview, especially if variants have different prices. If converting currencies, record the exchange rate alongside your estimate.'],
  ['Reconcile before payment','Review the item order total first, then revisit the budget at parcel submission. If you split a shipment, compare the combined quotes and check route restrictions for each package.']
 ],[['Superbuy shopping and payment guide',guide],['Official shipping calculator',calculator]]),
 row('superbuy-sizing','How to check clothing sizes before ordering','Compare seller measurements with a garment you already own.',[
  ['Measure a comparable garment','Lay it flat on a table and measure length, shoulders and chest using the same points shown in the seller’s diagram. For trousers, record waist, rise and inseam separately.'],
  ['Match units and measurement types','Check whether the seller gives a flat width or full circumference. For example, a flat 52 cm chest equals roughly 104 cm around the garment when measured symmetrically. Compare like with like and account for your preferred fit.'],
  ['Save the selected option','Capture the size chart and exact option name before ordering. If a measurement is critical, ask for a warehouse photo showing the ruler placement before submitting the parcel.']
 ],[['CNFansSP example listing',sample],['Superbuy inspection guide',guide]]),
 row('superbuy-parcel-consolidation','How to consolidate a Superbuy parcel','Group compatible warehouse items and compare the resulting shipping options.',[
  ['Check what is ready','List the warehouse items whose photos you have already reviewed. Leave pending after-sales items out until resolved. Flag fragile, bulky or restricted items before choosing a shipping route.'],
  ['Compare one box with two','Look at the size and weight of each proposed package and the routes available for those contents. A single larger carton can change billed weight or exceed a route limit.'],
  ['Review the parcel details','Confirm the included items, outer packaging, recipient address and final shipping quote. Follow the carrier and destination requirements for declaring the parcel contents.']
 ],[['Superbuy international delivery guide',guide],['Official shipping calculator',calculator]])
];

export const faqGroups = [
 ['Catalog and product links',[
  ['What is a Superbuy spreadsheet?','A product directory for reviewing seller links before ordering through Superbuy. This site takes its catalog from CNFansSP.'],
  ['Where does product search go?','The form opens the CNFansSP results page for the words you enter. Try Jersey to find the sample listing.'],
  ['Where do product and category links go?','Both open the corresponding original page on CNFansSP.'],
  ['Which ID is 7632511460?','It is the Weidian item ID for Jersey-60. CNFansSP uses 6667 for its catalog page.'],
  ['How do I open a seller listing?','Open the product on CNFansSP and follow the original marketplace link shown on the detail page.'],
  ['How often does the catalog refresh?','The preview imports the latest CNFansSP catalog entries at each build. The linked pages show the source’s current listings.']
 ]],
 ['Account and buying',[
  ['Where do I register?','Use the Register button to open Superbuy’s official registration page.'],
  ['How do I buy a Weidian item?','Paste its original URL into Superbuy, then confirm seller, variant and order total.'],
  ['What if a product link fails to import?','Check the seller URL and ask Superbuy about an eligible DIY or assisted order if the automatic import remains incomplete.'],
  ['Why can order prices differ?','Variant changes, seller changes, domestic postage and currency conversion can affect the amount shown at checkout.'],
  ['How do I check the right size?','Compare the seller’s chart with a similar garment measured flat at the same points.'],
  ['Does this directory accept payment?','Payments and purchase requests are handled in your Superbuy account.']
 ]],
 ['Warehouse and quality checks',[
  ['What are QC photos?','Warehouse inspection photos attached to an order after the item arrives.'],
  ['Are product pictures the same as QC photos?','The preview shows catalog photos from CNFansSP. Your order-specific QC photos appear in Superbuy after warehouse inspection.'],
  ['How do I request another photo?','Use the relevant service or contact support from your order and name the detail or measurement you need.'],
  ['How long is free warehouse storage?','The official app guide describes 90 days. Check the individual storage timer and conditions shown in your account.'],
  ['Can I request an exchange after inspection?','Ask Superbuy from the order page before international dispatch. The seller’s terms, deadlines and fees can affect eligibility.'],
  ['What is rehearsal packaging?','A packing service that can give you measured parcel weight and dimensions before final shipping selection.']
 ]],
 ['International shipping',[
  ['How do I estimate shipping?','Enter the destination, weight and any required dimensions in Superbuy’s official shipping calculator.'],
  ['What is dimensional weight?','A billing weight based on package size. Check the route’s formula and compare it with the parcel’s actual weight.'],
  ['Can I consolidate my orders?','Select eligible items already in your warehouse and check the combined parcel’s weight, contents and available routes.'],
  ['Does the calculator show the final charge?','It provides an estimate. Review the quote for the packed parcel at submission.'],
  ['Can all items use the same route?','Routes can have different restrictions by item type, size and destination. Confirm eligibility using the actual parcel contents.'],
  ['Where can I track the parcel?','Open the submitted parcel in your Superbuy account for the tracking number and available carrier updates.']
 ]]
];

export const faqZh = [
 ['目录与商品链接',[
  ['Superbuy 商品清单是什么？','它是用于查找原始卖家商品的目录。本清单从 CNFansSP 读取商品，可在核对后通过 Superbuy 下单。'],
  ['搜索会跳到哪里？','搜索会跳转到 CNFansSP 对应的结果页。输入 Jersey 可以找到示例球衣。'],
  ['分类和商品详情会打开哪里？','商品分类和详情均跳转到 CNFansSP 对应页面。'],
  ['7632511460 是哪个编号？','这是 Jersey-60 的微店商品 ID，CNFansSP 的详情页编号为 6667。'],
  ['怎样查看卖家原始链接？','打开 CNFansSP 商品详情，点击页面上的原始商城链接。'],
  ['商品数据什么时候更新？','每次构建预览时从 CNFansSP 读取列表。点击主站链接可查看源站当前内容。']
 ]],
 ['注册与购买',[
  ['在哪里注册？','点击顶部注册按钮，前往 Superbuy 官方注册页面。'],
  ['怎样通过 Superbuy 买微店商品？','把原始微店链接粘贴到 Superbuy，核对卖家、款式和订单金额后再付款。'],
  ['商品链接导入失败怎么办？','先核对卖家链接。如果仍无法自动导入，向 Superbuy 咨询是否支持手动代购。'],
  ['为什么下单价格可能不同？','所选规格、卖家调价、国内运费和汇率都可能影响实际金额。'],
  ['怎样选择合适的尺码？','平铺一件合身的同类衣服，按卖家尺码图的测量点实测，再对照尺寸表。'],
  ['可以在这个目录付款吗？','支付和代购订单在你的 Superbuy 账户中处理。']
 ]],
 ['仓库与验货',[
  ['QC 照片是什么？','商品到仓后，代购平台为该笔订单拍摄的验货照片。'],
  ['首页商品图片是验货照吗？','首页展示 CNFansSP 的商品图。实际订单的验货照在到仓后于 Superbuy 账户中查看。'],
  ['如何要求补拍照片？','在订单里联系 Superbuy，写清需要补拍的部位或希望确认的尺寸。'],
  ['仓库可以免费存多久？','Superbuy 官方 App 指南写明有 90 天免费仓储。以账户中该商品的到期时间和条件为准。'],
  ['验货后可以换货吗？','在国际寄出前通过订单询问 Superbuy。卖家条款、时限和可能的费用影响申请。'],
  ['预打包有什么用？','可以提前获得包裹实测重量和外箱尺寸，再比较可用的国际线路。']
 ]],
 ['国际运输',[
  ['怎样估算运费？','在 Superbuy 官方运费计算器填写目的地、重量及所需的尺寸信息。'],
  ['什么是体积重量？','根据包裹外箱尺寸算出的计费重量，计算公式取决于线路。'],
  ['不同订单可以合箱吗？','可选择仓库内符合条件的商品合箱，随后检查组合后的重量、内容和可用线路。'],
  ['计算器显示的是最终价格吗？','计算器给出估算，以提交实装包裹时的报价为准。'],
  ['所有商品都能走同一条线路吗？','商品类别、尺寸和目的地会影响线路资格，请按实际包裹内容核对。'],
  ['在哪里查询包裹物流？','打开 Superbuy 账户中已提交的包裹，查看单号和承运商更新。']
 ]]
];
export const articleZh = [
 ['如何使用 Superbuy 商品清单','在 CNFansSP 查找商品，再把原始卖家链接带到 Superbuy。',[
  ['按商品类型搜索','可先输入 Jersey 等宽泛关键词，在 CNFansSP 搜索结果中筛选。如果有多条名称相似的结果，再加上颜色、款式或其他细节。'],
  ['保存卖家链接和规格','打开主站详情，记录原始商城链接、尺码和颜色。以 Jersey-60 为例，主站页面编号是 6667，微店商品 ID 为 7632511460。用表格记录时，可给两个网址各设一列。'],
  ['核对代购页面','打开购买链接，或把卖家网址粘贴到 Superbuy。付款前核对商品、所选规格和国内运费。若页面标题或默认选项有变动，回到卖家页面确认。']]],
 ['如何在 Superbuy 打开微店链接','辨认原始商品链接，并在下单前核对卖家和规格。',[
  ['复制商品网址','从主站商品页打开微店链接并复制完整地址。Jersey-60 的地址含 itemID=7632511460。从 App 分享短链接开始时，先打开短链接并确认目标商品。'],
  ['核对导入结果','将完整网址粘贴到 Superbuy 搜索框。比较标题和卖家，再依据原选项名称和尺寸表选择规格。首页图片可能展示的是另一个配色或价格不同的配置。'],
  ['处理导入不完整','若标题或可选规格没有加载，先核对卖家页面，再就符合条件的商品咨询官方客服或使用手动订单。提交精确原始链接和规格名称，避免选错。']]],
 ['Superbuy QC 验货照怎么看','在提交国际包裹前，用仓库照片核对所选规格。',[
  ['打开本单照片','从 Superbuy 仓库订单查看实际验货照，取出购买记录中的选项名称和卖家尺码表比对。'],
  ['检查可见问题','检查颜色、数量、标签、款式和明显破损。尽量对照多个角度。光线可能影响颜色，照片也无法单独确认上身效果或材质。'],
  ['要求有针对性的补拍','如需确认尺寸，请指定测量部位并请客服让尺子刻度入镜。若照片显示商品不符，先在订单里沟通，再决定是否发货。']]],
 ['如何使用 Superbuy 运费计算器','按目的地、实装重量和外箱尺寸比较线路。',[
  ['填写实际收货地','选择目的地并输入预估或实测打包重量。如果计算器要求尺寸和商品属性，量外箱并按实际内容填写。'],
  ['对比线路条件','查看每条线路的商品限制、时效估算和计费方法。轻但占空间的包裹按体积计费时，报价可能比单看实际重量更高。'],
  ['提交包裹时再次核对','计算器用于估算。调整包装后重新试算，再以提交时显示的包裹报价作付款决定。预算中将商品费用与国际运费分开。']]],
 ['Superbuy 仓储期限怎么查','追踪到仓、验货和存储到期时间，再决定合箱。',[
  ['记录每件商品到仓时间','为不同订单记录卖家发货、到仓和验货进度。同一批商品可能分几天到货，逐件查看计时。'],
  ['查看存储到期日','官方 App 指南介绍了 90 天免费仓储。核对账户显示的商品到期日；临近到期时及时联系平台。'],
  ['以最早到期的商品安排发货','遇到卖家发货延迟时，比较继续等待和先发一批的成本。将仍在验货或退换的商品暂时留在仓库。']]],
 ['Superbuy 预打包怎么用','通过实测外箱尺寸和重量，判断商品怎么打包更合适。',[
  ['先确认箱内商品','选好计划同箱的商品，并逐项判断哪些原包装需要保留。易碎品和软质衣物的保护需求不同。'],
  ['申请实测尺寸','若账户中提供预打包选项，使用准备寄出的准确商品组合，结果出来后记录打包重量和外箱尺寸。'],
  ['重新试算','把新数据填入运费计算器比较可用线路。增减一件商品或换包装后，记得按实际尺寸和重量重新比较。']]],
 ['怎样申请 Superbuy 退换货','记录与订单不符的细节，并在国际发货前确认处理条件。',[
  ['从订单记录开始','打开 Superbuy 订单，记下所选规格、到仓日和对应验货照。如果商品与订单不同，用一句话说明具体差异。'],
  ['核对卖家条件','向客服确认卖家是否接受退换、申请期限、国内运费和可能的服务收费。商品类型、卖家条款和订单状态均可能影响资格。'],
  ['确认处理结果再发货','申请处理中先将该商品留在仓库。若采取换货，核实替换规格，并在重新到仓时复查照片。']]],
 ['Superbuy 费用怎么估算','分别核对商品价、国内配送与国际包裹报价。',[
  ['分两步做预算','先记录选定规格的卖家价和送往仓库的国内运费，再记录预估国际运费、包装和计划选用的付费服务。'],
  ['区分商品标价与订单金额','目录显示主站标价。代购页可能随卖家规格或运费发生变化，折算货币时也应记录所用汇率。'],
  ['付款前逐笔检查','购买时核实商品订单总额，提交包裹时再检查国际运费。如果拆成两箱，比较总运费并逐箱核对线路条件。']]],
 ['代购衣服前怎么核对尺码','用手头合身的同类衣服对照卖家的测量方式。',[
  ['平铺合身的衣服','参照尺码图的测量点，量衣长、肩宽和胸宽。裤子则按需量腰围、裆深和内侧裤长。'],
  ['区分平铺宽度与围度','例如平铺胸宽 52 厘米，按对称测量约为一圈 104 厘米。先统一测量方法和单位，再考虑自己偏好的松量。'],
  ['保留尺码图与规格','下单前保存尺码表和选中的完整选项名称。关键尺寸有疑问时，可在寄出前要求拍到尺子位置和读数。']]],
 ['Superbuy 多订单怎么合箱','将适合一起发货的商品组合起来，再比较包裹线路。',[
  ['先核对哪些商品可以发','选出已入库且已经验货的商品。有售后问题的商品暂缓寄出，并标记易碎品、大件或有限制的物品。'],
  ['比较一箱和两箱','按两种组合分别检查重量、尺寸和可用运输线路。大箱可能增加体积计费重量，也可能超过线路尺寸上限。'],
  ['提交前逐项确认','核对商品列表、外包装、收件地址和运费报价，按承运商及目的地要求如实申报。']]]
];
