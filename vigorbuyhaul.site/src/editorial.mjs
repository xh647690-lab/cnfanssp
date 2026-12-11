const official = ['VigorBuy', 'https://vigorbuy.com/'];
const beginner = ['VigorBuy Beginner’s Guide', 'https://vigorbuy.com/beginner-guide'];
const estimator = ['VigorBuy Estimation', 'https://vigorbuy.com/estimation'];
const help = ['VigorBuy Help Center', 'https://vigorbuy.com/help-center'];
const detail = ['CNFansSP · Jersey-60', 'https://www.cnfanssp.com/AllProducts/6667.html'];
const seller = ['Weidian · 7632511460', 'https://weidian.com/item.html?itemID=7632511460'];
const signup = ['VigorBuy Sign Up', 'https://vigorbuy.com/signUp'];
const sheet = ['CNFansSP · All Products', 'https://www.cnfanssp.com/AllProducts/'];
const linkFormat = ['VigorBuy with QC · Marketplace link formats', 'https://vigorbuywithqc.com/about'];
const findings = ['VigorBuy Findsheets · Buying walkthrough', 'https://vigorbuyfindsheet.com/guides/how-to-buy/'];

export const guides = [
  {
    id:'track-vigorbuy-parcel', topic:'VigorBuy tracking',
    en:['How to track a VigorBuy parcel','Find the shipment number that matches the part of the journey you are checking.',
      ['Seller to warehouse','A seller’s domestic tracking number ends at the buying agent’s warehouse. Keep the corresponding order open to see whether the item has been received and entered into stock. An arrival scan and warehouse intake can be separate events.'],
      ['Warehouse to destination','Once the international parcel is dispatched, open the parcel record and use the tracking number attached to that parcel. If one purchase was split into two parcels, check them separately. Save the dispatch date and latest scan before contacting support.'],
      ['When scans stop','First compare VigorBuy’s parcel status with the carrier’s latest event. Record the date, location and wording of that event, and attach the parcel ID when contacting support. If a local delivery carrier is listed, check the local tracking page for a delivery attempt or collection notice.']],
    zh:['如何追踪 VigorBuy 包裹','先确定你查的是商家发仓，还是仓库发往目的地。两段物流可能使用不同单号。',
      ['商家到仓库','商家提供的国内物流单号用于追踪从卖家到代购仓库的运输。签收扫描和商品入库可能发生在不同时间。请打开对应订单查看库存状态。'],
      ['仓库到收件地','国际包裹发出后，从包裹记录取对应运单号。拆成两件发货时分别查看。联系支持前记下发出日期和最新扫描。'],
      ['物流停止更新时','先比对 VigorBuy 包裹状态和承运商最近一条记录。提交包裹编号、扫描时间、地点和提示内容。如有本地派送商，再检查是否安排投递或自提。']],
    sources:[official,findings,help]
  },
  {
    id:'vigorbuy-returns-refunds', topic:'VigorBuy returns and refunds',
    en:['VigorBuy returns and refunds before shipping','Handle a mismatched or damaged item while you can still point to the warehouse record.',
      ['Identify the order and variant','Open the warehouse item and compare the order’s selected size, color and quantity with the inspection photos. Keep a clear image of the discrepancy and the original seller listing or size chart. Ask for an extra photo if the available view cannot settle the issue.'],
      ['Ask for the actual options','Send the order number and your preferred resolution to support. Request the applicable deadline, the seller’s return position, possible domestic return freight and how any refund would be credited. These details depend on the order and the current policy.'],
      ['Check the status before dispatch','If you intend to return or exchange the item, wait for the decision before including it in an international shipment. Record the support response and check the order again after a return or exchange is confirmed.']],
    zh:['VigorBuy 国际寄出前如何处理退换货','发现错款或瑕疵时，先保留仓库订单记录和能看清问题的照片。',
      ['核对订单和款式','在仓库找到对应商品，对照入库照片核对颜色、尺码和数量。保留原卖家链接或尺码表，并标明问题在照片上的位置。现有角度看不清时，可询问能否补拍。'],
      ['确认具体退换条件','把订单号和希望的处理方式发给客服。询问该订单的申请期限、卖家是否接受退换、可能产生的国内运费和退款去向。以该订单和当前规则为准。'],
      ['出库前复核进度','如准备退换货，等处理结果确认后再决定是否将该商品加入国际包裹。保留客服回复，并在退换确认后重新检查订单状态。']],
    sources:[official,beginner,help]
  },
  {
    id:'vigorbuy-consolidation-packaging', topic:'VigorBuy parcel consolidation',
    en:['VigorBuy parcel consolidation and packaging','Build a parcel around route limits, protection and the final packaged weight.',
      ['Select items already in stock','Start from the warehouse view and list the orders that should travel together. For each item, mark whether its retail box or protective insert matters to you. Check the allowed items and dimensions for routes serving your destination before choosing the grouping.'],
      ['Compare two parcel plans','Price the same set as one parcel and as two parcels if the first plan approaches a route limit. Compare both total quotes using comparable delivery and protection options. Keep footwear boxes or fragile inserts when needed and confirm the actual packed dimensions.'],
      ['Review before paying','Check the final contents, recipient details, packaging selections and chargeable weight against your plan. Save the submitted parcel ID so you can locate it in your account when it is dispatched.']],
    zh:['VigorBuy 如何合箱与选择包装','合箱前同时考虑线路限制、商品防护和实际打包后的重量。',
      ['选出已入库商品','在仓库页面确认要一起发的订单。逐件记下哪些商品需要保留零售盒或防护内衬，再看目的地线路接受的货品和尺寸。'],
      ['比较合箱与拆包','合箱接近线路上限时，用同一批商品分别比较一箱方案和两箱方案。尽量使用接近的配送和防护配置计算总价。有需要时保留鞋盒或防护内衬，并确认打包后尺寸。'],
      ['付款前复核','检查最终包裹内容、收件信息、包装选择和计费重量。保存已提交的包裹编号，以便发出后在账户里找到它。']],
    sources:[official,beginner,estimator]
  },
  {
    id:'vigorbuy-shipping-estimator', topic:'VigorBuy shipping calculator',
    en:['How to use the VigorBuy shipping calculator','Compare routes using the same destination, weight and dimensions.',
      ['Collect consistent inputs','Choose the actual destination country or region. Enter estimated packed weight in the units shown, and use packed dimensions when available. Allow for the carton and padding when your first estimate starts from item weight only.'],
      ['Compare assumptions before prices','Read each line’s estimated timing, restrictions and charging basis. A bulky but light parcel can be charged by volume on some routes. Use the formula or billing rule shown for that route because divisors, minimums and rounding can differ.'],
      ['Replace estimates at checkout','Compare the amount shown when the warehouse has finalized packaging. Review any optional charges with the selected route. Save your inputs so you can explain a difference between the early estimate and the parcel quote.']],
    zh:['如何使用 VigorBuy 运费计算器','使用同一个目的地、重量和尺寸比较可选线路。',
      ['统一输入条件','选实际收件国家或地区，按计算器单位输入预计打包重量。有外箱尺寸时一起填写。手上只有商品净重时，把外箱和缓冲材料考虑进去。'],
      ['看清各线路的计费依据','同时看预计时效、货品限制和计费方式。体积大但较轻的包裹可能按体积计费。不同线路的除数、最低计费标准和取整规则可能不同，按当前线路页面核对。'],
      ['以打包报价复核','仓库完成打包后，用实际尺寸和重量复算，再检查附加选项费用。保存早期估算的输入，方便定位差额原因。']],
    sources:[estimator,official,findings]
  },
  {
    id:'vigorbuy-qc-photos', topic:'VigorBuy QC photos',
    en:['How to review VigorBuy QC photos','Check the warehouse photos of the exact item before deciding whether to ship it.',
      ['Match the photo to the order','Open the warehouse item from the correct order. Compare the color, label and variant against what you selected. For clothing, inspect any ruler photos against a garment you own, using the same reference points.'],
      ['Ask for a useful angle','List uncertain details individually. If the issue is sleeve length, request an image from shoulder seam to cuff with both ends in frame. Ask about availability and fees for extra images in the order before relying on them.'],
      ['Decide what needs action','Record visible discrepancies with a screenshot and the order ID. Contact support before adding that item to a parcel if it needs review. Product images on CNFansSP show the listing; your warehouse QC is in the VigorBuy order.']],
    zh:['怎么看 VigorBuy 仓库 QC 照片','出库前先看对应订单的实物质检照片。',
      ['对应订单核对','从正确的订单打开仓库商品。把颜色、标签和规格跟下单选项逐一核对。服装有尺量图时，找一件自己穿着合适的衣服，按相同起止点比较。'],
      ['补拍时把需求说具体','列出看不清的部位。例如要确认袖长，可要求肩缝到袖口的尺量照片，并让起止点都入镜。提前确认订单是否支持补拍及费用。'],
      ['发现问题先处理','保留照片、订单号和差异截图，联系支持后再决定是否寄出。CNFansSP 商品图来自商品列表，实物入库照片需在 VigorBuy 订单里查看。']],
    sources:[beginner,help,findings]
  },
  {
    id:'vigorbuy-warehouse-status', topic:'VigorBuy warehouse status',
    en:['VigorBuy warehouse status explained','Follow each item from purchase through stocking to the international parcel.',
      ['Read the item timeline','After payment, watch the order for purchasing progress and seller dispatch. An order containing several products can arrive at different times. Record the item variant and order number for anything that needs follow-up.'],
      ['Check intake and inspection','Look for the item in the warehouse after arrival. Confirm the item is available to select before planning consolidation. Review its photos and any message about quantity, color or damage as part of the same check.'],
      ['Move from item to parcel','Once the items are ready, select them together in the warehouse and review the parcel options. Keep the item order numbers and the new parcel number. They refer to different records and help support locate the right stage.']],
    zh:['VigorBuy 仓库状态怎么看','按商品购买、到仓入库和国际包裹三个阶段查看进度。',
      ['先查单件商品时间线','付款后，在订单里看采购和商家发货。多件商品可能分批到仓。需要催查时记下具体款式和订单号。'],
      ['核对入库及质检','商品到仓后在仓库页面找到它。计划合箱以前先确认该商品已经可以选入包裹，并查看照片和数量、颜色或瑕疵相关提示。'],
      ['从订单切换到包裹记录','要发货的商品准备好以后，在仓库选中它们并检查包裹选项。保存订单编号和新建包裹编号，方便客服定位是在商品环节还是包裹环节。']],
    sources:[official,beginner,findings]
  },
  {
    id:'vigorbuy-order-cost', topic:'VigorBuy fees',
    en:['VigorBuy order cost and the two payments','Estimate the item purchase and international parcel separately.',
      ['Record the item-stage total','Use the selected variant and quantity at checkout. Note any displayed domestic seller delivery, service or payment fees before confirming. A catalog price is useful for discovery, then the checkout total gives the amount for the selected order.'],
      ['Budget for the parcel','Use the estimator with your destination, expected packed weight and dimensions. Add packaging options you plan to select when the site shows their costs. Keep the first-stage amount separate so you can see which part changed when the final parcel quote arrives.'],
      ['Keep currency comparable','Compare totals in the currency you expect to pay and check how any coupon is applied. Review the final quote and any destination-related charges that are listed before paying for shipping.']],
    zh:['VigorBuy 两次付款分别付什么','把商品采购费用和国际包裹费用分开估算。',
      ['记录商品阶段总额','选择实际款式、尺码和数量。确认付款前查看结算页上显示的国内运费、服务费或支付费用。目录价格便于比较，所选商品的应付金额以结算显示为准。'],
      ['给国际包裹单独做预算','用同一个目的地、打包重量和尺寸估算各条线路。所选包装服务如果单独收费，记入包裹预算。保留第一阶段金额，收到最终报价后容易看出哪里变了。'],
      ['用同一币种比较','按实际支付币种计算，查看优惠具体抵扣哪部分。付款前再核对最终报价及页面列出的目的地相关费用。']],
    sources:[official,estimator,beginner]
  },
  {
    id:'weidian-link-vigorbuy', topic:'Weidian to VigorBuy',
    en:['How to open a Weidian link in VigorBuy','Use the seller URL and item ID to make sure both sites point to the same listing.',
      ['Start at the original listing','The CNFansSP detail page for Jersey-60 is numbered 6667. Its Weidian seller link contains itemID=7632511460. Keep the Weidian address intact and use that item ID when matching the buying-agent link.'],
      ['Open or paste the link','The example VigorBuy route is /product/2/7632511460. If the direct page does not load, paste the full Weidian link into the search field on VigorBuy. Retain the source marketplace when working with a link from another catalog.'],
      ['Verify what loaded','Compare the product title and available variants with the seller page. Check images and size options before selecting the item. If the source link itself is no longer usable, ask for the replacement listing and check the new ID.']],
    zh:['微店链接怎么在 VigorBuy 打开','用卖家原始链接和商品 ID，核对两个页面指向同一件商品。',
      ['从卖家原链接入手','Jersey-60 的 CNFansSP 详情编号是 6667，而微店链接参数是 itemID=7632511460。保留完整微店地址，匹配代购链接时使用微店商品 ID。'],
      ['打开直达页或粘贴原链','对应的 VigorBuy 示例路径是 /product/2/7632511460。直达页无法加载时，可以到 VigorBuy 首页把完整微店商品链接贴入搜索框。处理其他来源链接时，保留原平台。'],
      ['看清打开的是哪一件','把代购页面的标题、图片、尺码选项与卖家页对照。原始卖家地址已经失效时，先找到替换链接再确认新的商品 ID。']],
    sources:[detail,seller,official,linkFormat]
  },
  {
    id:'vigorbuy-sign-up', topic:'VigorBuy sign up',
    en:['VigorBuy sign up and first order checklist','Set up your account and keep your first seller link and order details easy to find.',
      ['Open the official registration page','Select Sign up on the VigorBuy domain. Use an email address you can access for the verification steps displayed on the form. Review the terms and privacy links presented by the service before creating the account.'],
      ['Save the seller link and selection','Find the listing in CNFansSP, open the seller source and record the item ID. On VigorBuy, check the selected size, color and quantity. Keep that information with the seller link so it can be compared with the warehouse item later.'],
      ['Plan the second stage','Confirm the product-stage amount before paying. Estimate international shipping separately while you wait for the item to enter the warehouse, then check the parcel quote using the actual packed dimensions.']],
    zh:['VigorBuy 注册与首单检查清单','注册后保留卖家链接和订单选项，方便之后核对入库商品。',
      ['打开官网注册页','在 VigorBuy 域名上选择注册。使用能正常收信的邮箱，并按表单显示的步骤验证。创建账号前阅读页面提供的服务条款和隐私政策。'],
      ['保存商品原链和选项','在 CNFansSP 找到商品后打开卖家链接，记下商品 ID。在 VigorBuy 核对已选颜色、尺码和数量，把这些信息与卖家原链一起保存。'],
      ['提前规划国际运输','付商品款前核对该阶段金额。等商品入库期间，可单独估算国际运费。最后根据实际打包尺寸和重量检查包裹报价。']],
    sources:[signup,official,beginner]
  },
  {
    id:'vigorbuy-spreadsheet-search', topic:'VigorBuy spreadsheet search',
    en:['How to use a VigorBuy spreadsheet to find products','Go from a catalog search to the correct seller listing with fewer mismatches.',
      ['Pick the strongest search input','Start with a model name or distinctive word if the exact item ID is unknown. Try the number when you already have a marketplace link. Categories are useful when the product type is clear but seller titles vary.'],
      ['Open the CNFansSP detail','Compare the product name and image on the detail page and note the listed marketplace. Jersey-60 at /AllProducts/6667.html links to Weidian item 7632511460. Use the detail path for the catalog and the seller ID for the source listing.'],
      ['Check the variant at purchase','Open the listing in VigorBuy using a direct link or the original marketplace URL. Check the chosen variant and current quote in VigorBuy. Keep the source link in case the product card title is generic.']],
    zh:['如何用 VigorBuy Spreadsheet 找商品','从目录搜索开始，最后核对实际打开的卖家商品。',
      ['选择有效的搜索条件','不知道商品 ID 时，可先搜型号或有辨识度的关键词。已经拿到卖家链接时，可尝试用数字 ID。知道品类但遇到不同卖家命名时，分类浏览更容易筛选。'],
      ['打开 CNFansSP 商品详情','核对主站详情显示的名称、图片和卖家平台。Jersey-60 的详情路径为 /AllProducts/6667.html，微店商品 ID 是 7632511460。查看目录用前者，匹配卖家商品用后者。'],
      ['购买前确认规格','使用直达链接或原始卖家地址在 VigorBuy 打开商品，检查所选规格和当前报价。商品名称太通用时，可以用保存的卖家链接再次核对。']],
    sources:[sheet,detail,official,linkFormat]
  }
];

export const questions = [
 ['tracking','Which tracking number should I use?','Use the domestic number before warehouse intake and the international parcel number after dispatch. Find each number on its own order or parcel record.','该查哪个运单号？','到仓前查商家国内运单，国际发出后查包裹记录中的国际运单。'],
 ['returns','What if the size in the QC photo is wrong?','Compare the selected variant with the visible label or measurements. Give support the order ID and marked photo before dispatch.','QC 照片上的尺码不对怎么办？','对照订单所选规格和照片中的尺码标签或尺寸，发货前把订单号及标注照片发给客服。'],
 ['consolidation','Can I combine several orders in one parcel?','Select the available warehouse items, then check the package limits and destination routes for the combined parcel.','多个订单可以合箱吗？','选择已入库的商品，然后检查合并后的包裹是否符合目的地线路的尺寸及重量限制。'],
 ['source','Where does the product data come from?','This site reads the public CNFansSP catalog. Product cards open the corresponding CNFansSP detail pages.','商品数据来自哪里？','本站读取 CNFansSP 的公开目录，商品卡片打开主站对应详情。'],
 ['search','Where does the search box go?','The search opens results on CNFansSP with your entered keyword.','搜索框会跳到哪里？','搜索会带着你输入的关键词打开 CNFansSP 对应结果。'],
 ['product-id','What is item 7632511460?','It is the original Weidian ID for Jersey-60. The CNFansSP detail uses page number 6667.','商品 ID 7632511460 对应什么？','它是 Jersey-60 的微店原始商品 ID。CNFansSP 对应详情页编号为 6667。'],
 ['category','Where do product categories open?','Choose a category to open the matching catalog category on CNFansSP.','点分类会打开哪里？','分类按钮打开 CNFansSP 主站对应目录。'],
 ['register','Where do I sign up?','Use the Sign up button to open registration on vigorbuy.com.','在哪里注册？','点顶部注册按钮，进入 vigorbuy.com 的注册入口。'],
 ['paste','How do I paste a seller URL?','Copy the full listing URL and paste it in the VigorBuy home search field. Compare the returned item with the source.','怎样粘贴卖家链接？','复制商品完整网址并粘贴到 VigorBuy 首页搜索框，然后核对结果和卖家原页面。'],
 ['broken-link','What if a VigorBuy product link fails to open?','Open the source listing, copy its whole address and try the official VigorBuy search. Check that the seller still publishes the item.','VigorBuy 商品直达链接打不开怎么办？','先打开卖家原链并确认商品仍在展示，再复制完整链接到 VigorBuy 官网搜索。'],
 ['marketplace','Can I use links from different marketplaces?','The official search lists Taobao, 1688, Weidian and Xianyu. Keep the original platform and complete URL together.','可以使用不同平台的链接吗？','官网搜索显示淘宝、1688、微店和闲鱼入口。处理商品时保留原平台和完整链接。'],
 ['price','Where do I see the actual product charge?','Choose the required variant and quantity in VigorBuy and review the amount quoted at checkout.','在哪里看商品实际应付金额？','在 VigorBuy 选好规格和数量，查看该商品的结算金额。'],
 ['payments','Why are there two payments?','The first covers the item purchase. The later parcel charge covers international shipping according to the selected shipment.','为什么分两次付款？','先付商品采购费用，商品入库后，再按所选国际包裹方案支付运费。'],
 ['warehouse','When can I put an item in a parcel?','Check that it has reached the warehouse and is available for selection in your account.','什么时候可以把商品加入包裹？','商品到仓后，在账户仓库页面确认已经可以选择发货。'],
 ['qc','Where do I see my warehouse QC?','Open the inspection photos attached to your warehouse item in VigorBuy.','在哪里看我的仓库 QC？','进入 VigorBuy 仓库的对应商品，打开该商品的入库质检照片。'],
 ['extra-photo','Can I ask for another photo?','Ask support about the order and specify the angle or measurement you need. Check whether extra photos are available and priced.','可以要求补拍照片吗？','联系对应订单的客服，写清所需角度或尺量范围，并问清是否支持补拍和涉及的费用。'],
 ['estimator','What inputs does the shipping estimator need?','Start with the destination and approximate packed weight. Add dimensions or product information when the tool asks for them.','运费估算需要填什么？','先填实际收件目的地和预计包裹重量，再按工具提示补充外箱尺寸或商品相关信息。'],
 ['billable-weight','Why might the chargeable weight differ?','Some lines price by parcel dimensions, apply minimums or round weight. Read the selected line’s charging rules.','为什么计费重量会不一样？','有些线路考虑外箱体积、最低计费重量或取整规则。查看实际所选线路的计费说明。'],
 ['packaging','Should I retain the retail box?','Decide whether you need its protection or presentation. Check the actual shipping quote with the packaging you intend to use.','要不要保留零售盒？','先考虑防护和展示是否重要，再核对使用这套包装后的实际运费。'],
 ['dispatch','What should I check before shipping?','Review the contents, recipient details, route restrictions, packing options and final quote.','国际发货前应检查什么？','查看包裹内容、收件资料、线路限制、包装选项及最终报价。'],
 ['tracking-gap','What if tracking stops updating?','Save the last scan and parcel ID. Check the carrier tracking and send both records to support if you need help.','物流长时间不更新怎么办？','保存最近一次扫描和包裹编号，查看承运商记录，需要协助时把这些信息发给客服。'],
 ['refund','How do I check a refund request?','Follow the original order and support conversation. Ask for the amount, destination and status of the credit.','怎么查看退款申请？','从原订单和客服记录跟进，确认退款金额、退回去向与当前状态。']
];
