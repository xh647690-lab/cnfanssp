const help = 'https://mgt.joyagoo.com/help-center/';
const shop = help + 'shopping-assistant-guidance/';
const extras = help + 'value-added-services/';
const weight = help + 'estimated-billing-weight-and-actual-billing-weight-when-will-the-overcharged-postage-be-refunded/';
const logistics = help + 'logistics-platform-introduction/';
const rehearsal = 'https://mapi.joyagoo.com/help-center/joyabuy-rehearsal-packing/';
const mainItem = 'https://www.cnfanssp.com/AllProducts/6667.html';
const seller = 'https://weidian.com/item.html?itemID=7632511460';
const research = [
  ['JoyaGoo with QC', 'https://joyagoowithqc.com/about'],
  ['JoyaGoo Spreadsheet', 'https://joyagoospreadsheet.com/'],
  ['W2CFind', 'https://www.w2cfind.com/spreadsheet/joyagoo']
];

// The first entries are the latest publication batch, in homepage display order.
export const articles = [
  ['weidian-product-link', 'JoyaGoo Weidian link: import the exact listing', 'JoyaGoo 微店链接：如何导入同一个商品', 'Use Jersey-60 to trace a listing from CNFansSP to JoyaGoo.', '以 Jersey-60 为例，从 CNFansSP 核对到 JoyaGoo 的每一跳。', [mainItem, seller, shop], [
    ['Compare the two numbers|CNFansSP lists Jersey-60 on /AllProducts/6667.html. The seller URL contains itemID=7632511460. Save the full seller URL with the market and listing number, so you can still find the right item when several catalog rows have the same title.',
     '区分两个编号|Jersey-60 的 CNFansSP 详情路径为 /AllProducts/6667.html，卖家链接含 itemID=7632511460。收藏时保留微店原始链接，同时记录平台和编号，遇到几个同名商品时仍能找回正确的条目。'],
    ['Import and verify the result|Open the JoyaGoo button from the detail page. If the product view fails to load, paste the original Weidian URL into the official JoyaGoo search box. Check the title, seller, photos and option list before choosing a size. The price can change when you switch options.',
     '导入后核对|从主站详情打开 JoyaGoo 购买入口。如果代购页加载失败，把微店原始链接粘贴到 JoyaGoo 官网搜索框。看清标题、卖家、图片和选项再选尺码，切换款式后重新核对价格。'],
    ['Distinguish a dead link from a failed import|Open the seller link separately. If the seller page is still visible but the import fails, ask JoyaGoo about that exact URL. If the seller has taken it down, reopen the category and compare alternative listings from scratch. Keep the working seller URL and a screenshot of the selected option with your order notes.',
     '判断在哪一步失效|单独打开卖家链接。若卖家页可见但无法导入，把完整地址交给 JoyaGoo 查询。若卖家页已经下架，回分类重新比对候选链接。记录实际下单的卖家链接和选项截图，方便之后核对。']
  ]],
  ['qc-photos', 'JoyaGoo QC photos: what to check before dispatch', 'JoyaGoo QC 照片：包裹发出前检查什么', 'Check your warehouse photos against the exact variant you ordered.', '用自己的仓库验货照片核对实际下单款式。', [shop, extras], [
    ['Match the order first|Open the inspection pictures from the order in JoyaGoo. Compare the count, colour identifier, size label and any custom details against the ordered variant. A jersey check can include front and back prints, lettering and the size tag. For shoes, inspect both sides and both size labels.',
     '先对照订单|从 JoyaGoo 订单打开验货照片，把数量、颜色标识、尺码标签和定制要求与所选款式逐一对照。球衣可以看正反面印字和尺码标，鞋子可以核对左右两只和两侧尺码标签。'],
    ['Ask for evidence you can act on|If a seam, mark or measurement is unclear, request a close-up of the relevant area. For fit, ask for a flat measurement with the ruler anchored at named points, then compare with a garment you already own. Photos can reveal visible mismatches. They cannot establish material composition or authenticity.',
     '要求能用于判断的照片|接缝、污点或尺寸看不清时，指定具体位置拍近景。比较尺码时，说明平铺测量的起止点，再与一件合身旧衣对照。照片可以反映可见差异，材质成分和真伪需要另外的证据。'],
    ['Act on a mismatch in the order record|Save the affected image and compare it with the variant screenshot. Contact order support promptly and check the return or exchange action in that order before consolidating. Ask whether a photo request or an exchange would affect your parcel timing.',
     '在订单里处理问题|保存异常照片并与选项截图比对，尽早联系订单客服，在合包前查看本单的退换入口。若补拍或换货会影响你打包，先问清预计处理时间。']
  ]],
  ['shipping-estimate', 'JoyaGoo shipping calculator: compare quotes fairly', 'JoyaGoo 运费估算：怎样公平比较线路报价', 'Compare routes using the same destination, packed dimensions and extras.', '用相同的目的地、打包尺寸和增值服务比较线路。', [shop, weight], [
    ['Build one parcel profile|Use the same country and postcode, parcel contents, packed dimensions and packed weight on each route. Keep domestic seller shipping out of the route comparison and add it back when comparing the full delivered cost.',
     '固定同一组包裹数据|比较线路时统一国家和邮编、物品、外箱尺寸和打包后重量。对比国际线路时单列中国境内卖家运费，计算到手总价时再加回来。'],
    ['Compare the billed weight|A light but bulky box can cost more on a volumetric route. For example, a 40 × 30 × 20 cm box has a volume of 24,000 cm³. Use the divisor and rounding rule shown for the selected route to turn that volume into a billable weight, then check how the line compares that result with the scale weight.',
     '比较计费重量|轻但体积大的箱子可能按体积重计费。比如 40 × 30 × 20 厘米外箱的体积为 24,000 立方厘米。按所选线路显示的除数和进位规则换算，再确认线路怎样和实重比较。'],
    ['Check what the estimate includes|Write down freight, optional packing, insurance and any visible extra charges. Separate expected delivery time from eligibility and tracking coverage. Before paying, open the parcel quote again and check whether the packed measurements or route have changed.',
     '核对估算包含什么|记下运费、选配包装、保险及页面显示的附加费。把预计时效、可寄限制和追踪覆盖范围分开看。付款前重新打开包裹报价，确认实测数据或线路有没有变化。']
  ]],
  ['spreadsheet-catalog', 'How to use a JoyaGoo spreadsheet without losing the seller link', '怎样用 JoyaGoo 商品清单保留卖家来源', 'Build a shortlist that still works when prices or product titles change.', '建立一份在价格或商品名变化后仍能核对的清单。', [mainItem, shop], [
    ['Search at the right level|Use a product type or a distinctive word in the catalog search. Replace a vague query with a more specific one when the result mixes unrelated listings. Browse a CNFansSP category if several sellers use different names for the same style.',
     '用合适的搜索粒度|在目录里输入商品类型或辨识度高的关键词。结果混杂时把模糊词换成更具体的词。若卖家对同一款式有不同写法，去 CNFansSP 分类里横向比较。'],
    ['Capture five fields|For each candidate, save the CNFansSP detail link, original marketplace link, seller name, exact option and current price. Treat a grid image as the starting point. Open the seller listing to compare the actual option gallery and any size chart.',
     '记录五项信息|为每个候选记录 CNFansSP 详情、卖家原链、卖家名称、所选款式和当前价格。从卡片图片初筛，再打开卖家页比较所选款式的相册和尺码表。'],
    ['Recheck just before ordering|Open the listing in JoyaGoo, select the intended variant, and compare the new quote with the saved one. If a different seller or option appears, return to your source link before paying. Save your final order reference for QC and support.',
     '下单前再核对一次|在 JoyaGoo 打开商品并选中目标款式，比较新的报价和记录。若出现不同卖家或款式，付款前回原链确认。保存最终订单号，方便验货和售后。']
  ]],
  ['taobao-1688-links', 'Taobao and 1688 links in JoyaGoo: verify options and quantities', 'JoyaGoo 导入淘宝和 1688：核对规格与起订量', 'Identify the original listing and check quantity-driven prices.', '先找对卖家条目，再核对数量对应的价格。', [shop], [
    ['Start with the original page|Use the full share or listing URL from the marketplace and check where it resolves. Paste that URL into JoyaGoo and match the returned seller, item title and gallery. A product number shared on its own loses the marketplace context.',
     '从原始页面开始|使用平台的完整分享或详情地址，确认它最终打开哪里。粘贴到 JoyaGoo 后核对返回的卖家、标题和相册。单独转发一串编号会丢失平台信息。'],
    ['Read the selling unit|When comparing a Taobao offer with an 1688 offer, check whether the price applies to one piece, a pack or a quantity tier. If the seller shows a minimum order, enter your intended quantity before comparing the total. Make sure the same materials and variant are selected on both pages.',
     '先看计价单位|比较淘宝与 1688 报价时，先看价格按单件、整包还是数量阶梯计算。遇到最低起订量，输入想买的数量再比总价。确保双方选择的材质和款式对应。'],
    ['Capture options that are easy to misread|Keep the original option text and a screenshot when a translated label is ambiguous. For bundles, confirm the included pieces and locally charged freight. Ask support to confirm a missing option before submitting the order.',
     '保留易误读的选项|翻译后的选项不清楚时，保存原文字和截图。买套装要核对包含件数和境内运费。下单页面缺少规格时，先把完整链接和目标选项交给客服确认。']
  ]],
  ['first-order', 'How to order on JoyaGoo from registration to parcel submission', 'JoyaGoo 首单流程：从注册到提交包裹', 'Follow the two payments and the inspection decision between them.', '分清两次付款及中间的验货决定。', [shop], [
    ['Register and import|Use the official registration page, then paste a marketplace listing into JoyaGoo. Check the seller and selected variant, add the correct quantity and review the product payment plus China domestic freight shown for the order.',
     '注册和导入|在官方页面注册，再把市场商品链接粘贴到 JoyaGoo。核对卖家及所选规格，填写数量，确认本次商品付款和页面显示的中国境内运费。'],
    ['Wait for the warehouse inspection|The seller first dispatches to the JoyaGoo warehouse. Open the inspection photos in the order when QC completes. Compare quantity and option, and handle discrepancies through the order while the item is still available for warehouse action.',
     '等待入库验货|卖家先发往 JoyaGoo 仓库。验货完成后从订单打开照片，比较数量与款式。发现差异就趁货物还在仓库，从订单联系处理。'],
    ['Submit the international parcel|Select the stored items, confirm the delivery address and choose an eligible shipping line. Review packing extras and the international freight separately. After dispatch, copy the international tracking number from the parcel record.',
     '提交国际包裹|选择已入库物品，确认收件地址，再选适用的运输线路。单独核对包装增值服务和国际运费。发出后从包裹记录复制国际物流单号。']
  ]],
  ['warehouse-consolidation', 'JoyaGoo warehouse storage and consolidation: when to split a parcel', 'JoyaGoo 仓储和合包：哪些情况值得分开发', 'Compare waiting, packing and route eligibility before combining orders.', '合包前对比等待时间、包装和线路限制。', [shop, extras], [
    ['Plan around the oldest order|Check the storage deadline of each item in your account. Use the earliest deadline when deciding how long to wait for a late seller. Before waiting, compare the cost of extending storage with the cost of sending an available parcel now.',
     '按最早到期的订单安排|在仓库逐件核对到期日，用最早到期的商品决定还能等迟发的卖家多久。等待前比较续仓费用和现在先寄一箱的成本。'],
    ['Compare combined and split options|Build two parcel plans with the same destination. Compare the eligible routes, packed dimensions, protection needs and total charges for each plan. A bulky item or an item with routing restrictions can affect every other item when you combine them.',
     '对比合包与分包|同一目的地做两份打包方案，对照可选线路、外箱尺寸、保护要求和总费用。大件或受线路限制的商品合进一箱后，可能改变整箱可用线路。'],
    ['Submit only items ready to go|Review each item’s inspection photos before selecting it. If a replacement or additional photo is pending, leave that order out until its status is clear. Confirm packaging instructions and selected orders in the parcel summary before paying.',
     '只提交已经准备好的商品|勾选前逐件看验货照片。还在换货或补拍的商品先留仓，状态明确再处理。付款前再看包裹摘要中的订单和包装指示。']
  ]],
  ['rehearsal-packing', 'JoyaGoo rehearsal packing: when a measured parcel helps', 'JoyaGoo 预打包：什么时候值得先实测', 'Decide using measurement uncertainty, route limits and packing cost.', '根据计费不确定性、线路限制和包装成本决定。', [rehearsal, extras, weight], [
    ['Identify what might change the quote|Rehearsal packing is useful when box size is uncertain, when several items are combined or when estimated measurements sit near a shipping tier. For a small straightforward parcel, first compare what the estimate already tells you and what the extra packing service would cost.',
     '先看什么可能改变报价|外箱尺寸不确定、多件合包或估算刚好卡在线路档位边缘时，预打包更有参考价值。小件简单包裹可以先看估算是否已经足够，再对比预打包服务费用。'],
    ['Provide precise packing instructions|Select the intended orders, check the eligible line and say what must stay protected. For example, confirm which shoe box can be removed and which fragile item needs padding. Keep a note of the requested configuration so you can compare the measured result with it.',
     '给出明确的包装指示|选好参与预打包的订单，确认线路，并写清哪些物品必须保留保护。比如哪双鞋可以去鞋盒、哪个易损物品需要填充。记录要求，收到实测结果后逐项对照。'],
    ['Read the result before paying|Compare the measured weight and dimensions with the previous estimate. Recheck the chosen route and any handling fees in the parcel quote. Changes to the contents or packaging can affect the measurements, so review the quote again if you change the plan.',
     '付款前看实测结果|比较实测重量、尺寸和之前的估算，重新核对所选线路和包裹费用。修改包裹内容或外包装可能改变测量结果，调整方案后应重看报价。']
  ]],
  ['returns-exchanges', 'JoyaGoo returns and exchanges: what to do after QC', 'JoyaGoo 退换货：验出问题后怎么做', 'Send the evidence while the order is still in the warehouse.', '趁商品仍在仓库，提交清楚可核查的证据。', [shop], [
    ['Document the mismatch|Open the order and save the selected variant, the seller description and the affected QC photos. Name the exact issue in one sentence, for example “ordered size L; warehouse label shows M.” Ask for a clearer photo first if the evidence is uncertain.',
     '记录具体差异|打开订单，保存所选款式、卖家描述和相关照片。用一句话描述差异，例如“下单 L 码，仓库吊牌显示 M 码”。如果照片不足以判断，先请客服补拍。'],
    ['Use the order’s support action promptly|Open the return or exchange action if available and attach the evidence. Ask what the seller accepts, whether local return freight applies and what the deadline is for this order. Keep that item out of a parcel while the request is unresolved.',
     '尽早从订单发起处理|如果订单提供退换入口，就提交并附证据。确认卖家是否接受、境内退回运费和本单时限。申请还没解决前，暂时别把这件货装进包裹。'],
    ['Track the resolution there|Compare any proposed exchange with your intended option. For refunds, verify the final status and the amount against the order breakdown. If the parcel has already shipped, contact support with the parcel reference and ask which after-sales options are still available.',
     '回到订单跟进结果|换货时核对客服提出的款式是否符合目标。退款时对照订单明细核实状态和金额。包裹已发出的，带上包裹号询问客服可用的售后选项。']
  ]],
  ['parcel-tracking', 'JoyaGoo parcel tracking: read the last scan first', 'JoyaGoo 包裹追踪：先看最后一次扫描', 'Use the international tracking number and carrier handoff to diagnose a delay.', '结合国际单号和承运商交接，判断物流停在哪一段。', [shop, logistics], [
    ['Use the parcel record|Copy the international tracking number from JoyaGoo’s parcel record after dispatch. A seller’s domestic number follows the journey to the warehouse. Keep both references in your notes if you are investigating which leg is delayed.',
     '从包裹记录拿单号|发出后从 JoyaGoo 包裹记录复制国际单号。卖家的国内单号对应到仓这段。排查延迟时可保存两种单号，避免混查。'],
    ['Read the scan with its timestamp|Record the last scan date, location and event. A label-created event, a carrier handoff and a delivery attempt describe different stages. Check for a separate last-mile reference, and compare the scan against the estimated timeframe for the route you selected.',
     '看扫描内容和时间|记下最后一条记录的日期、地点和事件。生成面单、交给承运商和尝试派送分属不同阶段。查看是否有末端单号，并与所选线路的预计时效对照。'],
    ['Give support the evidence in one message|Include the parcel number, carrier tracking number, selected line and last scan. If the local carrier shows a delivery exception, include what it asks you to provide. Save the replies and updated scans in case you need to follow up.',
     '一次把证据发给客服|提供包裹号、承运商单号、线路和最后扫描。若末端承运商提示派送异常，也转述它要求补充的材料。留存回复和后续扫描，方便继续跟进。']
  ]]
];

export const faqs = [
  ['What does JoyaGoo item ID 7632511460 identify?', 'It is the Weidian listing for Jersey-60. CNFansSP uses 6667 in its own detail URL.', 'JoyaGoo 商品 ID 7632511460 对应什么？', '对应微店的 Jersey-60。CNFansSP 自己的详情页编号是 6667。', 'weidian-product-link'],
  ['Where do I see my JoyaGoo QC photos?', 'Open your order after warehouse inspection and review the photos associated with that order.', '在哪里看 JoyaGoo 验货照片？', '仓库完成验货后，进入对应订单查看该单的照片。', 'qc-photos'],
  ['What goes into a JoyaGoo shipping estimate?', 'Use the destination, packed dimensions, packed weight, route and optional services shown for the parcel.', '估算 JoyaGoo 运费要填什么？', '核对目的地、打包尺寸、打包重量、线路及包裹选配服务。', 'shipping-estimate'],
  ['What is this JoyaGoo spreadsheet?', 'It is a product directory powered by CNFansSP. Check the original seller listing and the live JoyaGoo option before ordering.', '这个 JoyaGoo 清单是什么？', '这是使用 CNFansSP 数据的商品目录。下单前请核对卖家原链和 JoyaGoo 当前选项。', 'spreadsheet-catalog'],
  ['Where do the search results open?', 'The search box sends your keywords to CNFansSP. Use a shorter product term if results are too narrow.', '搜索结果在哪里打开？', '搜索框会把关键词传给 CNFansSP。结果太少时，可以换成更短的商品关键词。', 'spreadsheet-catalog'],
  ['Where do category links and product cards go?', 'Categories open the corresponding CNFansSP category; product cards open the source detail page.', '分类和商品卡片跳到哪里？', '分类跳转对应的 CNFansSP 分类，商品卡片跳转对应的主站详情。', 'spreadsheet-catalog'],
  ['Where do I register for JoyaGoo?', 'Use the Register button in the header to open the official JoyaGoo registration page.', '在哪里注册 JoyaGoo？', '点击页首注册按钮，即可打开 JoyaGoo 官网注册页。', 'first-order'],
  ['How do I paste a Weidian link into JoyaGoo?', 'Copy the original seller URL and paste it into the official homepage search. Match the seller, images and options before ordering.', '怎样把微店链接导入 JoyaGoo？', '复制卖家原链并粘贴到官网搜索框。下单前对照卖家、图片和规格。', 'weidian-product-link'],
  ['What if an item goes missing after import?', 'Check whether the original seller page still opens. Contact JoyaGoo with the full source URL if it opens but the import fails.', '导入后看不到商品怎么办？', '先试卖家页。卖家页能开但导入失败时，把完整原链交给 JoyaGoo 查询。', 'weidian-product-link'],
  ['Can I import a Taobao or 1688 link?', 'Paste the full marketplace link into JoyaGoo and confirm the result resolves to the intended seller and option.', '可以导入淘宝或 1688 链接吗？', '把平台完整链接粘贴到 JoyaGoo，核对返回的卖家和商品规格。', 'taobao-1688-links'],
  ['What is a minimum order quantity?', 'It is the fewest units a seller accepts for that offer. Check it alongside the unit and the displayed quantity tier.', '什么是最低起订量？', '指卖家对该报价要求的最少件数，应一起核对销售单位和数量阶梯。', 'taobao-1688-links'],
  ['When do I pay domestic and international shipping?', 'Domestic seller freight can appear with the item order. International freight appears separately when you submit a warehouse parcel.', '境内和国际运费分别何时支付？', '卖家国内运费可能随商品订单支付，国际运费在提交仓库包裹时另计。', 'first-order'],
  ['Can I request extra inspection photos?', 'JoyaGoo lists detailed photos as an extra service. Specify the exact angle or measurement you need and check the current charge.', '可以要求仓库补拍吗？', 'JoyaGoo 提供详细照片服务。填写具体角度或测量要求，并查看当前费用。', 'qc-photos'],
  ['Can QC photos establish authenticity?', 'Photos show visible details of the warehouse item. Authenticity or material claims require separate evidence.', 'QC 照片能鉴定真伪吗？', '仓库照片能显示肉眼可见的细节。真伪或材料需要独立证据。', 'qc-photos'],
  ['How long can I keep an item in the warehouse?', 'The official shopping guide lists a 90-day free period. Check the item’s own deadline and renewal options in your account.', '商品可以在仓库放多久？', '官方购物指南列出 90 天免费仓储。请在账户中查看每件商品的到期日和续仓选项。', 'warehouse-consolidation'],
  ['Can I combine orders into one parcel?', 'Select eligible stored items in the warehouse. Check that the proposed route accepts the full combination and that every item passed your review.', '可以合并多个订单寄一个包裹吗？', '在仓库选中可寄的已入库商品，确认线路接受合并后的全部物品，而且每件都已验货。', 'warehouse-consolidation'],
  ['What is volumetric weight?', 'It estimates the space a packed box occupies. Use the chosen route’s divisor, rounding and billing rules.', '什么是体积重？', '按打包外箱所占空间换算的重量。计算时用所选线路的除数、进位和计费规则。', 'shipping-estimate'],
  ['What is rehearsal packing?', 'The warehouse packs and measures the selected items before dispatch so you can review the updated parcel details.', '什么是预打包？', '仓库会在发出前把所选商品打包并测量，以便你核对更新后的包裹数据。', 'rehearsal-packing'],
  ['Can I ask to remove a shoe box?', 'Check whether the parcel workflow offers packaging removal and specify which item it applies to. Consider whether the item needs extra protection.', '能要求去掉鞋盒吗？', '查看包裹流程是否支持去包装，并说明针对哪件商品，同时考虑是否要额外保护。', 'rehearsal-packing'],
  ['What should I do if the wrong size arrives at the warehouse?', 'Save the size label photo and selected option. Open the order support or exchange action before submitting the item for shipping.', '仓库收到的尺码不对怎么办？', '保存尺码标照片和下单选项，在提交寄出前从订单联系售后或申请换货。', 'returns-exchanges'],
  ['Who decides whether an item can be returned?', 'Review the seller’s conditions and the action shown for the JoyaGoo order. Ask order support to confirm the window and charges.', '谁决定商品能否退货？', '查看卖家条款和 JoyaGoo 订单可用的售后入口，再让订单客服确认时限和费用。', 'returns-exchanges'],
  ['Where is the international tracking number?', 'Open the dispatched parcel in JoyaGoo and look in its tracking details.', '国际物流单号在哪里？', '打开 JoyaGoo 已发出的包裹，在物流详情查看。', 'parcel-tracking'],
  ['What if my tracking has stopped updating?', 'Check the last scan, handoff and estimated timeframe. Share the parcel number, carrier reference and last scan with JoyaGoo support if you need help.', '物流停更怎么办？', '查看最后扫描、承运商交接和预计时效。需要协助时，把包裹号、承运商单号和最后一条扫描发给客服。', 'parcel-tracking'],
  ['Why is the catalog price different from the order page?', 'The price can depend on the current seller listing and selected option. Check the live price plus domestic shipping before you pay.', '为什么目录价格和下单页不同？', '价格会随卖家当前报价和选项变化。付款前核对实时商品价及境内运费。', 'first-order']
];

export const researchLinks = [shop, extras, weight, logistics, ...research.map(([,url]) => url)];
