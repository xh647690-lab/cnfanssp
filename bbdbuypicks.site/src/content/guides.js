const official = 'https://www.bbdbuy.com';
export const sources = {
  home: ['BBDBuy', official + '/'],
  register: ['Register · BBDBuy', official + '/register'],
  help: ['Help Center · BBDBuy', official + '/help'],
  estimate: ['Estimation Shipping · BBDBuy', official + '/estimation'],
  custom: ['Custom Order · BBDBuy', official + '/diy'],
  forwarding: ['Forwarding · BBDBuy', official + '/forwarding'],
  spreadsheet: ['Product catalog · CNFansSP', 'https://cnfanssp.com/AllProducts/'],
  order: ['How to use BBDbuy · bbdbuy.net', 'https://bbdbuy.net/guide/'],
  faq: ['BBDbuy FAQ · bbdbuy.net', 'https://bbdbuy.net/faq/'],
  tools: ['BBDbuy tools · bbdbuy.net', 'https://bbdbuy.net/tools/'],
  link: ['BBDBuy link formats · bbdbuye.com', 'https://bbdbuye.com/liens-bbdbuy'],
  qc: ['BBDBuy spreadsheet and QC · Repsheet', 'https://repsheet.net/spreadsheet/bbdbuy'],
  tracking: ['Order journey · spreadsheet.tv', 'https://bbdbuy.spreadsheet.tv/journey'],
  sample: ['Jersey-60 · CNFansSP', 'https://cnfanssp.com/AllProducts/6667.html'],
};

export const guides = [
  {
    slug: 'bbdbuy-spreadsheet', topic: 'BBDBuy spreadsheet', refs: ['spreadsheet','home','qc'],
    en: ['How to use the BBDBuy spreadsheet', 'Find a listing, check its origin and carry the correct seller link into BBDBuy.', [
      ['Start with a product term', 'Try a short query such as Jersey, then refine it with a detail you care about. The search goes to CNFansSP. If you want to compare similar listings, open the matching CNFansSP category and shortlist the options before ordering.'],
      ['Keep the catalog link and seller link together', 'Open the CNFansSP detail page to review what the directory shows. Save the detail URL for reference and copy the original seller URL separately. The seller URL is the one to paste into BBDBuy. Compare the seller and item ID after import.'],
      ['Record the exact option', 'Write down the color, size or model beside the seller link before opening a second item. Check the selected option’s price and stock in BBDBuy. A saved shortlist is easier to review if each entry preserves the source, intended option and current quote.']
    ]],
    zh: ['BBDBuy 商品表怎么用', '从搜索到下单，保留对应的卖家链接和商品规格。', [
      ['从短关键词开始', '先搜 Jersey 等简短词，再加上需要的细节。搜索会跳转 CNFansSP。比较相似商品时可打开主站对应分类，先筛出候选。'],
      ['同时保存目录链接和卖家链接', '打开 CNFansSP 详情核对目录信息，保存该页面以备复查，再单独复制原卖家链接。将卖家链接粘贴到 BBDBuy 后，检查卖家和商品 ID。'],
      ['记下购买的具体规格', '打开下一件商品之前，先把颜色、尺码或型号与卖家链接写在一起。到 BBDBuy 核对该规格的现价与库存，方便之后逐一比较。']
    ]]
  },
  {
    slug: 'how-to-order-on-bbdbuy', topic: 'how to order on BBDBuy', refs: ['home','register','order'],
    en: ['How to place your first BBDBuy order', 'Follow the item from the seller page to the warehouse and then to the international parcel.', [
      ['Import the seller page', 'Open BBDBuy’s registration or sign-in page. Paste a complete seller link into the official search. When the item loads, compare the image and available options with the original, then choose the size, color and quantity.'],
      ['Review the purchase total', 'Check the selected item’s price and any shown domestic delivery or service lines before confirming. Save the seller link and order reference so you can compare them with the warehouse record when the item arrives.'],
      ['Check the item before shipping', 'Open your warehouse order and inspect available QC photos. If anything differs, follow up on that order before submitting the parcel. When ready, choose the items to send and compare international shipping options using the packed parcel information.']
    ]],
    zh: ['BBDBuy 第一次怎么下单', '按卖家链接、仓库验货和国际包裹三个步骤处理。', [
      ['导入卖家页面', '在 BBDBuy 官网注册或登录，把完整卖家链接粘贴进搜索框。加载后核对图片和可选规格，再选择颜色、尺码与数量。'],
      ['核对购买金额', '下单前检查所选规格的价格、显示的境内运费与服务费。保存卖家链接和订单号，商品到仓时可以与仓库记录对照。'],
      ['寄出前检查实物', '查看自己仓库订单的 QC 照片，发现差异先在该订单反馈。确认商品后再提交包裹，并按打包后的数据比较国际线路。']
    ]]
  },
  {
    slug: 'weidian-taobao-1688-links', topic: 'BBDBuy Weidian link converter', refs: ['home','link','sample'],
    en: ['Open Weidian, Taobao and 1688 links in BBDBuy', 'Identify the source URL and item ID before importing or sharing a purchase link.', [
      ['Find the source identifier', 'A Weidian URL commonly includes an itemID query field. A Taobao item page normally uses id, and many 1688 product URLs contain an identifier after /offer/. For Jersey-60, the example Weidian ID is 7632511460. The CNFansSP page number is 6667.'],
      ['Import with the original address', 'Use the full seller URL. If a short share link opens a redirect, copy the final seller page after it loads. Paste that address into BBDBuy’s search and compare the imported item with the original before you choose an option.'],
      ['When a direct link opens sign-in', 'A BBDBuy goods link can first open the login screen. Sign in on the official domain, then reopen the goods link or paste the seller URL again. If the seller page itself no longer loads, check for a current link before reusing the item ID.']
    ]],
    zh: ['如何在 BBDBuy 打开微店、淘宝和 1688 链接', '先看来源和商品 ID，再导入或分享购买链接。', [
      ['找到来源商品编号', '微店常用 itemID 参数，淘宝商品页面一般用 id，1688 的编号通常在 /offer/ 后。Jersey-60 的示例微店商品 ID 是 7632511460，CNFansSP 页面编号是 6667。'],
      ['使用完整地址导入', '如果拿到的是分享短链接，先打开并复制跳转后的卖家地址。粘贴进 BBDBuy，确认识别到的商品与原链接一致，再选择规格。'],
      ['购买直链先跳登录时', '在 BBDBuy 官网登录后重开商品链接，或者再次粘贴卖家链接。如果原卖家页也打不开，先找当前有效链接再使用该编号。']
    ]]
  },
  {
    slug: 'bbdbuy-qc-photos', topic: 'BBDBuy QC photos', refs: ['help','order','qc'],
    en: ['BBDBuy QC photos: what to check before shipping', 'Review your warehouse photos against the order and identify what needs a closer look.', [
      ['Match the order first', 'Open photos from your own order. Compare the visible color and option label with the order line. For sizes and versions that look similar, use the size tag, packaging label or another identifying detail rather than relying on the first photo.'],
      ['Check what the photos actually show', 'Review the front and back if present. Look for visible damage, missing accessories, label differences or a measurement that conflicts with the listing. If a detail is unclear, ask support what close-up or measurement is available.'],
      ['Record the issue while it is at the warehouse', 'Save the order reference, expected option and the matching photo. Contact BBDBuy through the order and check current exchange or return terms before sending the item internationally.']
    ]],
    zh: ['BBDBuy QC 照片怎么检查', '发货前将仓库照片和自己的订单逐项对照。', [
      ['先匹配订单', '在自己的仓库订单里打开照片，核对颜色和规格标签。外观相似的尺码或版本，可用尺码标、包装标签等能区分的细节判断。'],
      ['按照片能看清的内容检查', '如有正反面照片，就分别查看可见破损、配件、标签和尺寸是否相符。看不清时，通过订单询问是否能补拍或测量。'],
      ['在商品出仓前记录问题', '准备订单号、应收到的规格及对应照片。通过订单联系 BBDBuy，并在寄出前确认当前退换条件。']
    ]]
  },
  {
    slug: 'bbdbuy-shipping-calculator', topic: 'BBDBuy shipping calculator', refs: ['estimate','help','tools'],
    en: ['How to use the BBDBuy shipping calculator', 'Compare shipping lines using a consistent set of parcel measurements.', [
      ['Collect inputs before comparing', 'Use the same destination, weight unit, box dimensions and item type for each estimate. Note whether your information comes from a packed parcel or is an early estimate. Review each line’s dimensional, weight and item restrictions.'],
      ['Check how chargeable weight is calculated', 'A parcel can weigh little and still occupy a large box. Review whether a line prices by physical weight, volume or whichever applies under its rules. Use the line’s published formula or let the official estimator calculate it.'],
      ['Compare the packed quote', 'Round only as the tool instructs. Keep the compared routes and their charges together. Once the parcel is packed, review the actual measurements and the charges shown for the selected line before confirming.']
    ]],
    zh: ['BBDBuy 运费计算器怎么用', '用同一组包裹参数比较线路，打包后再核对实际报价。', [
      ['准备一致的输入', '每次比较都使用相同的目的地、重量单位、箱体尺寸和货物类型。记清是估算数据还是实测数据，同时查看线路尺寸、重量和货物限制。'],
      ['核对计费重量规则', '重量轻的包裹也可能占用较大体积。确认线路按实重、体积重还是按其特定规则计费，让官方工具按线路公式计算。'],
      ['检查打包后的报价', '按工具要求取整，记下每条线路和报价。出库前按实测参数核对所选线路实际显示的费用。']
    ]]
  },
  {
    slug: 'bbdbuy-custom-order', topic: 'BBDBuy Custom Order', refs: ['custom','tools','order'],
    en: ['When to use BBDBuy Custom Order', 'Prepare a manual request when a valid seller listing will not import automatically.', [
      ['Confirm the seller link first', 'Open the full marketplace URL yourself. If the seller removed the item, look for an updated listing before using a manual form. A valid seller page with an import problem is a better candidate for Custom Order.'],
      ['Write a request the buyer can act on', 'Provide the original URL, name, item price, size, color and quantity. If there are several near-identical options, copy the original option wording and say which selection you want. Include relevant information about domestic delivery when the form requests it.'],
      ['Check the reply before approving a change', 'Save the submitted details. If BBDBuy reports a different price or available option, compare that change with the seller page and your request before you approve it.']
    ]],
    zh: ['什么时候用 BBDBuy 自助代购', '原卖家页面有效但无法自动导入时，整理人工采购需要的信息。', [
      ['先打开卖家链接', '自行打开完整的商品地址。如果商品已经下架，先找新的在售链接。商品仍可浏览但导入失败时，再考虑 Custom Order。'],
      ['把规格写清楚', '提供原链接、商品名、价格、尺码、颜色和数量。若相似选项很多，复制卖家的原始选项文字并写明要买哪一个。按表单要求补充境内配送信息。'],
      ['确认对方反馈再修改', '保留提交资料。若 BBDBuy 反馈价格或规格有变，先比对卖家页面和原始需求，再确认是否接受变更。']
    ]]
  },
  {
    slug: 'bbdbuy-parcel-forwarding', topic: 'BBDBuy parcel forwarding', refs: ['forwarding','tools','help'],
    en: ['BBDBuy parcel forwarding for self-purchased orders', 'Use forwarding when you buy directly and need the seller to send the parcel to your warehouse account.', [
      ['Get the address from your account', 'Open BBDBuy’s forwarding page while signed in. Copy the current warehouse address and any account-specific recipient reference exactly as shown. Keep the source seller’s order reference with the address used.'],
      ['Track the domestic parcel', 'When the seller sends the parcel, keep the domestic tracking number. Follow the forwarding workflow in your account for any tracking or item details it asks you to submit. If an order has multiple parcels, match each number separately.'],
      ['Verify arrival before selecting the next route', 'Check the warehouse record against the parcel you sent. Once it is correctly associated with your account, follow the official options for onward shipping. Use Custom Order instead when you need BBDBuy to purchase the item for you.']
    ]],
    zh: ['BBDBuy 转运怎么操作', '适用于自行向卖家购买，再把包裹寄到自己的仓库账户。', [
      ['从账号获取仓库地址', '登录后打开 BBDBuy 转运页面，原样复制当前仓库地址和账户专属收件信息。记录卖家订单号及下单使用的地址。'],
      ['跟踪境内包裹', '卖家发货后保存境内运单。按账号里的转运流程提交要求的运单或商品信息，一个订单分多个包裹时，要逐一匹配。'],
      ['确认入库后再安排下一段', '核对仓库记录是否对应寄出的包裹，确认已归入自己账号后再选择国际寄送。如果需要 BBDBuy 代为向卖家购买，可查看 Custom Order。']
    ]]
  },
  {
    slug: 'bbdbuy-fees-and-total-cost', topic: 'BBDBuy fees and shipping costs', refs: ['estimate','help','faq'],
    en: ['Compare BBDBuy order costs before paying', 'Build a cost comparison that follows the item and the parcel separately.', [
      ['Capture the item price you will actually pay', 'Record the price for the exact color and size. Keep the seller’s domestic freight line and any agent service costs next to it. When you compare two listings, make sure the item option and quantity match.'],
      ['Quote international shipping on the same basis', 'The warehouse parcel is a separate shipment. Compare prices with the same destination, packed weight and dimensions. Read the route’s current fee breakdown and verify which optional services you selected.'],
      ['Verify the final amounts in your account', 'Save your item and parcel figures before you confirm. Use the live BBDBuy quotes and the selected route’s available information for a budget, especially if the shipment details or final packaging change.']
    ]],
    zh: ['BBDBuy 订单费用怎么比较', '分别记录商品采购与国际包裹费用，再看合计。', [
      ['记下所选规格的金额', '记录具体颜色、尺码的价格，同时保留境内运费与服务费用。对比不同卖家时，确保购买规格与数量一致。'],
      ['用同一套包裹参数询价', '仓库寄出是另一段运输。比较线路时统一目的地、实测重量和尺寸，查看当前费用明细及是否选择了额外服务。'],
      ['付款前核对账户实际金额', '确认前保存采购和包裹两段金额。路线或包装有变化时，以 BBDBuy 账户报价及当前可查看的线路说明重新计算。']
    ]]
  },
  {
    slug: 'bbdbuy-parcel-tracking', topic: 'BBDBuy parcel tracking', refs: ['help','tracking','order'],
    en: ['Track a BBDBuy order from seller to delivery', 'Use the tracking reference for the leg that is currently in progress.', [
      ['Follow the seller-to-warehouse leg', 'Start with the purchase order status and any domestic tracking shown there. An item dispatched by the seller is still on its way to the warehouse. Compare the arrival scan with the item’s warehouse record before making a parcel.'],
      ['Switch to the international parcel record', 'After parcel dispatch, open the package details and use the tracking number shown for that parcel. Record the number, courier and latest scan. If several orders were packed together, keep one record of which orders the parcel contains.'],
      ['Ask about the specific scan or status', 'When updates stop, compare BBDBuy and the carrier’s latest information. Include the relevant order or package reference and the last scan when asking support to identify where to check next.']
    ]],
    zh: ['BBDBuy 订单和包裹怎么查物流', '按当前所在的运输阶段选择对应运单号。', [
      ['先看卖家到仓阶段', '从采购订单状态和境内运单开始。卖家发出后，商品仍在运输途中，看到签收信息也要与 BBDBuy 仓库的入库记录核对。'],
      ['国际寄出后切换到包裹记录', '打开 BBDBuy 包裹详情，使用该包裹对应的国际运单号。记下运单、承运商和最近扫描。多个订单合包时，保留包裹内订单清单。'],
      ['针对停留的状态咨询', '物流长时间未更新时，比较 BBDBuy 和承运商信息，向客服提供对应订单或包裹编号以及最后一条状态。']
    ]]
  },
  {
    slug: 'bbdbuy-returns-and-exchanges', topic: 'BBDBuy returns and exchanges', refs: ['help','faq','order'],
    en: ['BBDBuy returns and exchanges before parcel dispatch', 'Document warehouse issues early and check the terms for your specific order.', [
      ['Identify the mismatch while the item is at the warehouse', 'Use the original seller listing, the order’s selected variant and your own QC photos. Note exactly what is wrong, such as a different size tag, visible damage or a missing accessory.'],
      ['Check current eligibility and charges', 'Open your order and review available return or exchange options. Terms can depend on the seller, item and its status. Ask about any return delivery, service charge or deadline before you agree to the action.'],
      ['Track the outcome in the order', 'Save the reference and check for the updated warehouse or order status. If an exchange is accepted, verify the replacement with the same photos-and-option checklist before it goes into an international parcel.']
    ]],
    zh: ['国际发货前如何处理 BBDBuy 退换货', '在仓库阶段尽早记录问题，并按具体订单核对退换条件。', [
      ['在仓库阶段确认差异', '对照卖家页面、原订单规格和自己订单的 QC 照片，写清是尺码标签不一致、可见破损还是配件缺失。'],
      ['查看当前资格和费用', '打开订单核对可用的退换入口。规则会因卖家、商品和状态而异。确认前了解是否有退回运费、服务费和处理期限。'],
      ['在订单中跟进结果', '保留处理记录并查看订单或仓库状态。换货到仓后再按相同标准核对照片与规格，然后安排国际寄出。']
    ]]
  }
];
