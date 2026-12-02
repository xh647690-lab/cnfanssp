const official = 'https://blog.sugargoo.com/';
const buying = official + 'how-to-buy-from-china-a-step-by-step-guide/';
const qc = official + 'sugargoo-qc-service-quality-check-guide/';
const packing = official + 'sugargoo-pre-shipment-package-simulation-guide/';
const orders = official + 'how-does-ordering-from-sugargoo-work-learn-how-to-buy-from-china-step-by-step/';
const taobao = official + 'how-to-use-taobao-product-link-with-sugargoo/';

export const guides = [
  ['sugargoo-spreadsheet','How to use a Sugargoo spreadsheet','Find an item in CNFansSP and verify the exact listing before ordering.','如何使用 Sugargoo 商品清单','从 CNFansSP 查找商品并核对原始链接。',[
    ['Search by product type','Start with a broad term such as Jersey or open a category on CNFansSP. Narrow your shortlist using the source photos and original seller listing. Save the detail URL and seller URL together so you can reopen both.','按商品类型搜索','先搜索 Jersey 等通用词，或打开主站分类，再用原图和卖家链接缩小范围。把详情页和卖家链接一起保存。'],
    ['Match the identifier','Jersey-60 opens at /AllProducts/6667.html on CNFansSP. The seller listing carries Weidian itemID 7632511460. Use the full seller URL to import the correct listing into Sugargoo.','核对商品标识','Jersey-60 的主站详情页编号是 6667，微店 itemID 是 7632511460。将完整卖家链接粘贴到 Sugargoo。'],
    ['Check the selected variant','Compare the option label, seller, size and current price in Sugargoo. If the import looks different, reopen the seller page before paying. Keep the order reference for the later warehouse photo review.','核对所选规格','付款前对照卖家、尺寸和当前价格。若导入结果不同，重新打开卖家页面核对，并保留订单号方便查看验货图。']
  ],[buying,'https://sugargoolinks.com/']],
  ['weidian-product-links','How to open a Weidian link in Sugargoo','Use the original Weidian URL and check the item ID.','如何在 Sugargoo 打开微店链接','使用微店原始网址并核对 itemID。',[
    ['Recover the seller URL','On the CNFansSP detail page, open the Weidian link and copy the full address. If a mobile share URL redirects, use the resulting product address and keep its itemID.','获取卖家网址','从主站详情页打开微店链接，复制完整网址。若分享链接会跳转，保留跳转后商品网址里的 itemID。'],
    ['Import and compare','Paste the URL into Sugargoo. Compare the title, photo, seller and variant labels with the original listing. A valid product ID identifies the listing while the seller still controls availability.','导入后对照','把链接粘贴到 Sugargoo，对照标题、图片、卖家及规格。商品 ID 只能定位链接，库存由卖家决定。'],
    ['Handle an unavailable listing','Check whether the original seller page still opens and provides the variant. For unclear results, keep the link and ask Sugargoo about the specific listing before paying.','处理不可用商品','先检查卖家页面和所需规格是否可用。仍不明确时，保留链接并向 Sugargoo 查询再付款。']
  ],['https://sugargoolinks.com/guide',qc]],
  ['taobao-product-link','How to import a Taobao product link','Copy the exact product URL from the app or website.','如何导入淘宝商品链接','从淘宝 App 或网页复制具体商品链接。',[
    ['Copy from the product page','On mobile, use the share menu on the listing and copy the link. On desktop, copy the address of the individual listing. A shop homepage or search page does not identify a specific product.','从商品页复制','手机端用商品页分享菜单复制链接，桌面端复制商品页地址。店铺首页和搜索列表无法定位具体商品。'],
    ['Verify the size and color','Paste the link into Sugargoo. Compare the seller’s option list with the imported choices. Select size and color explicitly, especially when preview photos depict several choices.','核对颜色和尺码','粘贴到 Sugargoo，对照卖家与导入页的选项。预览图展示多个款式时尤其要明确选择尺码和颜色。'],
    ['Keep the reference handy','Save the variant text and seller size chart so you can check measurements when QC photos arrive. If the link does not resolve, reopen the original listing before trying again.','保留核对依据','保存规格文字和尺码表，收到验货图时用来核对。链接无法解析时先回原商品页检查。']
  ],[taobao]],
  ['1688-minimum-order','1688 minimum orders and tiered prices','Check quantity, variant and order total before paying.','1688 起订量与阶梯价','付款前确认起订数量、规格和订单金额。',[
    ['Read the quantity tier','Open the seller’s listing and locate the minimum quantity and any tiered prices. A displayed lowest unit price may assume an order larger than yours.','查看数量阶梯','打开卖家商品页，查看起订量及阶梯价。页面最低单价可能对应比你需要更多的购买量。'],
    ['Check how variants count','Confirm whether the seller accepts mixed colors or sizes toward the minimum. Review the imported order and quantities line by line before submission.','确认混批规则','确认不同颜色或尺码能否合并计入起订量。提交前逐项核对导入订单和数量。'],
    ['Compare the total','Use merchandise cost plus domestic seller shipping to compare listings at the same quantity. Keep international parcel charges separate until packing and destination are known.','比较实际金额','按相同数量比较商品总价和卖家国内运费。等确认包装和目的地后再计算国际运费。']
  ],[buying,orders]],
  ['sugargoo-qc-photos','Sugargoo QC photos checklist','Review the actual warehouse item before submitting a parcel.','Sugargoo 验货图检查清单','提交包裹前核对仓库实物。',[
    ['Find the warehouse photos','Open the item in your Sugargoo account after warehouse intake. Compare photos against the exact variant and quantity from your order.','查看仓库照片','入库后在 Sugargoo 账户中打开该商品，将照片与订单中的实际规格和数量对照。'],
    ['Prioritize visible differences','For jerseys, check the name, number, badges and color. For sizing, compare measurements with the seller chart and note how the garment was placed in the photo.','优先排查明显差异','球衣可检查名字、号码、徽章和颜色。核对尺寸时结合尺码表，并注意照片上衣物的摆放方式。'],
    ['Resolve problems before consolidation','If the evidence is unclear, ask for a photo of the relevant area or contact order support with the item reference. Check return eligibility before adding a disputed item to an overseas parcel.','合箱前处理问题','证据不清楚时，说明要补拍的部位或提供订单号联系客服。有争议的商品先查能否退换，再决定是否打包。']
  ],[qc,official+'sugargoo-superbuy-mulebuy-kakobuy-check-qc-photos/']],
  ['shipping-calculator','Using the Sugargoo shipping calculator','Compare eligible routes using the same parcel inputs.','如何使用 Sugargoo 运费计算器','用同一组包裹参数比较可用线路。',[
    ['Start with destination and parcel data','Enter the actual destination and estimate packed weight and dimensions. Use the same values for each route so comparisons are meaningful.','先填目的地和包裹信息','填实际目的地，并估算打包后重量和尺寸。比较不同线路时使用一致的参数。'],
    ['Read route conditions','Compare weight billing, size limits, commodity eligibility and the estimated transit window. Check whether any optional services are included in the displayed amount.','查看线路条件','比较计费重量规则、尺寸限制、商品可寄范围和预计时效，并确认报价是否含所需服务。'],
    ['Recheck after packing','Treat the first result as an estimate. Run it again after updated measurements or use the parcel quote shown in your account before confirming.','打包后重新核对','初次结果仅供估算。拿到更新尺寸后重新测算，提交前以账户显示的包裹报价为准。']
  ],[packing,orders]],
  ['volumetric-weight','Actual vs volumetric weight for Sugargoo parcels','Understand why a bulky parcel can cost more than expected.','Sugargoo 实重与体积重','了解为什么轻而大的包裹可能更贵。',[
    ['Measure the outer carton','Record the packed dimensions and scale weight. Shoe boxes and low-density clothing can increase carton volume without adding much scale weight.','测量外箱','记录打包后外箱尺寸和秤重。鞋盒和蓬松衣物可能明显增加体积，但增加的实重不多。'],
    ['Apply the route’s formula','Where a route uses volumetric weight, multiply length, width and height and divide by that route’s divisor using its specified units. Read its billing and rounding rules before comparing quotes.','使用对应线路公式','线路按体积重计费时，用长宽高相乘再除以该线路指定的系数，注意单位和进位规则。'],
    ['Compare packing options','Ask which packaging can be removed safely and which pieces need protection. Recalculate on updated dimensions rather than assuming lighter packing always lowers the charge.','比较包装方案','确认哪些包装可安全移除、哪些商品需要保护。拿到新尺寸后再计算费用。']
  ],[packing]],
  ['rehearsal-shipping','When to use Sugargoo rehearsal shipping','Request a packing estimate when dimensions could change your route choice.','何时使用 Sugargoo 预打包','当包裹尺寸可能改变线路选择时先确认打包数据。',[
    ['Choose the items first','Once everything you want has passed QC, select the exact items to pack. Record any packaging choices, such as retaining a box needed for protection.','先确定要寄的商品','待相关商品验货完成后，选定要同包寄出的商品。记录包装要求，如是否保留有保护作用的盒子。'],
    ['Review the simulated parcel','Use the returned weight and dimensions to compare routes. Check both package limits and the method used to determine chargeable weight.','查看预打包结果','用返回的重量和尺寸比较线路，同时核对包裹限制和计费重量的计算方法。'],
    ['Check what still needs submission','Review the shipment quote and route in your account. Finish the parcel submission only after confirming the destination and selected items.','确认仍需提交的步骤','在账户核对报价和线路。确认目的地及所选商品后，再提交国际包裹。']
  ],[packing]],
  ['warehouse-consolidation','How Sugargoo warehouse consolidation works','Combine ready items and decide when splitting a parcel makes sense.','Sugargoo 仓库如何合箱','合并已入库商品，判断什么时候需要拆包。',[
    ['Review the item list','In the Packing Center, select the warehouse items you want shipped together. Review QC and quantity for each item first. Leave unresolved orders out while their status is checked.','核对待打包清单','在 Packing Center 选择同批出库商品，逐项确认验货和数量。状态待核实的订单先不打包。'],
    ['Compare one parcel with two','A combined parcel can reduce duplicate packaging. Splitting may work better when weight or dimensions put the combined carton over a route limit, or when not all items share route eligibility.','比较合箱与拆箱','合箱可减少重复包装。如果合箱超重、超尺寸或商品可寄范围不同，可比较拆包方案。'],
    ['Keep parcel records','Save what was placed in each parcel alongside its tracking number. That makes it easier to check delivery or explain a missing item to support later.','保留包裹记录','按包裹保存商品清单和运单号，便于查询物流或向客服说明缺件。']
  ],[buying,orders]],
  ['returns-and-refunds','Sugargoo returns and refunds before shipping','Document the problem and check order eligibility before dispatch.','Sugargoo 发货前退货与退款','发国际包前留存证据并核对订单是否可退。',[
    ['Gather the exact evidence','Keep the original listing, selected variant, order number and warehouse photos. Describe the concrete mismatch, such as a different shirt number or size label.','留存具体证据','保留原链接、已选规格、订单号和仓库图。具体描述差异，如号码或尺码标签不符。'],
    ['Check the order’s current options','Open the order and check whether return or exchange is available. Ask who covers domestic return freight, which deadlines apply and whether the seller accepts the reason.','查看当前订单选项','打开订单，确认是否可退换，问清国内退货运费由谁承担、期限及卖家是否接受该理由。'],
    ['Track the decision before shipping','Wait for the order status or support response before including the item in an international parcel. Keep the refund or exchange record until the issue is resolved.','寄出前跟进处理结果','等订单状态或客服给出答复，再决定是否装进国际包裹。保留退换记录直到问题解决。']
  ],[official+'understanding-how-to-buy-from-taobao-using-a-sugargoo-agent/','https://sugargootop.com/guides']]
];

export const faq = [
  ['Where does the catalog come from?','Products, photos and detail links are read from CNFansSP.','商品目录来自哪里？','商品、图片和详情链接均来自 CNFansSP。'],
  ['Can I browse without a Sugargoo account?','You can browse CNFansSP publicly. Sign in to Sugargoo to manage orders and parcels.','浏览需要 Sugargoo 账户吗？','可公开浏览 CNFansSP。管理订单和包裹时登录 Sugargoo。'],
  ['How do I search the catalog?','Enter a product term in the search box to open the corresponding results on CNFansSP.','如何搜索商品？','输入商品关键词，提交后打开 CNFansSP 对应搜索结果。'],
  ['Where do category buttons go?','They open the matching CNFansSP category pages.','分类按钮跳到哪里？','打开 CNFansSP 对应的分类页面。'],
  ['What does item ID 7632511460 mean?','It identifies the original Weidian listing linked from Jersey-60 on CNFansSP.','7632511460 是什么？','这是 CNFansSP 的 Jersey-60 对应的微店商品 ID。'],
  ['What is the number 6667?','It is the CNFansSP detail-page number for Jersey-60.','6667 是什么？','这是 Jersey-60 在 CNFansSP 的详情页编号。'],
  ['Where do I register?','Open Sugargoo and choose Register in the account menu.','在哪里注册？','打开 Sugargoo 官网，在账户菜单选择注册。'],
  ['How do I open a seller link in Sugargoo?','Copy the complete product URL and paste it into the Sugargoo search box.','如何把卖家链接导入 Sugargoo？','复制完整商品网址并粘贴到 Sugargoo 搜索框。'],
  ['What if a listing does not load?','Open the original listing and check that the product and desired variant are still available.','商品链接打不开怎么办？','回到原商品页，检查商品和所需规格是否仍可用。'],
  ['How can I verify a size?','Compare the selected size label and the seller’s chart. Ask for a measurement if warehouse photos leave it unclear.','怎样核对尺码？','对照所选尺码和卖家尺码表。仓库照片看不清时可请客服补量。'],
  ['Can 1688 listings have a minimum order?','Check the seller’s minimum and whether different variants count together.','1688 有起订量吗？','查看卖家起订量，并确认不同规格可否合并计数。'],
  ['What are QC photos?','They show the item received by the warehouse so you can check the order before shipping.','什么是 QC 照片？','仓库拍摄到货实物，方便你在出库前核对订单。'],
  ['Are seller photos and QC photos the same?','Seller photos describe a listing. QC photos document the item received by the warehouse.','卖家图和 QC 照片一样吗？','卖家图用于介绍商品，QC 图记录仓库实际收到的商品。'],
  ['What should I do if the warehouse receives the wrong item?','Keep the order details and photos and contact Sugargoo about the item before parcel submission.','仓库收到错货怎么办？','保留订单详情和照片，提交国际包裹前联系 Sugargoo。'],
  ['Does the catalog price cover international shipping?','Review the item, seller shipping and international parcel charges separately.','目录价格含国际运费吗？','请分别查看商品价格、卖家国内运费和国际包裹费用。'],
  ['Which parcel inputs matter for a shipping estimate?','Use destination, packed weight and outer dimensions, then check route eligibility.','估算运费需要什么数据？','用目的地、打包重量和外箱尺寸测算，再核对线路适用条件。'],
  ['What is volumetric weight?','It is a route-specific billing measure calculated from package dimensions.','什么是体积重？','根据包裹尺寸和线路规则计算的计费重量。'],
  ['What does rehearsal shipping do?','It provides packing measurements for comparing route quotes before parcel submission.','预打包有什么用？','在提交包裹前提供打包后的测量数据，便于比较线路报价。'],
  ['Can I combine warehouse orders?','Select eligible items together in the Packing Center and check that your intended route accepts them.','能把多个仓库订单合箱吗？','在 Packing Center 选择可同寄的商品，再确认线路接收。'],
  ['When might splitting a parcel help?','Compare split parcels when a combined carton exceeds dimensions or weight limits or mixes items with different route eligibility.','什么情况适合拆包？','合箱超出尺寸或重量限制，或货品可寄范围不同时可比较拆包。'],
  ['Where can I check a return or exchange?','Open the individual order in Sugargoo and check its current return options with support.','在哪里确认退换货？','打开 Sugargoo 对应订单，向客服确认当前可用的退换方式。'],
  ['Where do I track a shipped parcel?','Open the parcel record in your Sugargoo account for its tracking number and shipment updates.','如何追踪已寄出的包裹？','在 Sugargoo 的包裹记录中查看运单号和物流更新。']
];
