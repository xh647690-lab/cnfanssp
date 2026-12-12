export const sources = {
  official: ['BBDBuy Help', 'https://www.bbdbuy.com/help', 'BBDBuy 帮助中心'],
  catalog: ['CNFansSP', 'https://www.cnfanssp.com/', 'CNFansSP'],
  guide: ['BBDbuy Spreadsheet buying guide', 'https://bbdbuy.net/guide/', 'BBDbuy 商品清单购买指南'],
  tools: ['BBDbuy Spreadsheet tools', 'https://bbdbuy.net/tools/', 'BBDbuy 商品清单工具'],
  journey: ['BBDbuy Spreadsheet order journey', 'https://bbd-buy.org/bbdbuy-spreadsheet', 'BBDbuy 下单和运输指南'],
  converter: ['BBDBuy link format reference', 'https://bbdbuye.com/liens-bbdbuy', 'BBDBuy 商品链接格式参考'],
  returns: ['BBDbuy return and exchange reference', 'https://bbdbuy.net/help/', 'BBDbuy 退换货说明'],
};

export const faq = [
  ['What is the BBDBuy spreadsheet?', 'This preview helps you find CNFansSP listings and open the documented BBDBuy purchase entry. The original listing remains the reference for the item.', 'BBDBuy 商品清单是什么？', '这里帮助你查找 CNFansSP 商品，并打开已核对的 BBDBuy 购买入口。实际商品以原始页面为准。', 'catalog'],
  ['How do I search the spreadsheet?', 'Enter a product name or type in the search box. The form sends the keyword to the CNFansSP results page.', '如何搜索商品？', '在搜索框填写商品名称或类型，提交后会打开 CNFansSP 的对应搜索结果。', 'catalog'],
  ['Where do category links open?', 'A category link opens its matching CNFansSP category, such as Jerseys or Shoes.', '分类链接跳到哪里？', '分类链接会打开 CNFansSP 的相应目录，例如球衣或鞋履。', 'catalog'],
  ['What is product ID 7632511460?', 'It identifies the Weidian listing associated with Jersey-60. CNFansSP uses 6667 in its own detail URL.', '商品 ID 7632511460 是什么？', '它是 Jersey-60 对应的微店商品 ID。CNFansSP 的详情页使用站内编号 6667。', 'catalog'],
  ['Can I force a missing photo to load?', 'Open the original detail page to see whether the image is available there. If the origin is down, try again after it recovers.', '为什么有时看不到图片？', '先打开原始详情页确认图片是否可用。主站故障时可等恢复后再查看。', 'catalog'],
  ['How do I register with BBDBuy?', 'Use the registration link on the Account page. Follow the prompts in the official form.', '如何注册 BBDBuy？', '打开本站的账户页面，再按 BBDBuy 官方注册表单的提示操作。', 'official'],
  ['Does the registration link need an invite code?', 'The link provided here opens the standard registration form. The form labels the invite code as optional.', '注册需要邀请码吗？', '本站链接打开普通注册页面。官方表单把邀请码标为选填。', 'official'],
  ['Why does a buy link open the login page?', 'BBDBuy can require sign-in for product links. After signing in, reopen the link and compare the listing ID.', '为何购买入口跳到登录页？', 'BBDBuy 可能要求登录。登录后可重新打开链接，并核对商品 ID。', 'official'],
  ['How do I import a Weidian listing?', 'Copy the seller URL containing itemID and paste it into BBDBuy. Compare the listing, options and price before proceeding.', '如何导入微店商品？', '复制含 itemID 的卖家链接，粘贴到 BBDBuy，再核对商品、规格和价格。', 'converter'],
  ['Can I use Taobao or 1688 links?', 'Try the original seller product URL in BBDBuy, then check that the returned listing belongs to the same seller and product.', '可以使用淘宝或 1688 链接吗？', '把卖家原始商品链接粘贴到 BBDBuy，再核对返回的卖家和商品是否一致。', 'guide'],
  ['What is a custom order?', 'Use the manual order form when a listing does not import. Supply the source URL, exact option and quantity, then review the available quote.', '什么是自助下单？', '商品无法自动导入时，可以通过手工表单提交原始链接、准确规格和数量，再查看报价。', 'tools'],
  ['What belongs in the order remark?', 'Use it for details the selectors cannot capture, such as the seller’s option label or a measurable requirement. Verify the selected size separately.', '订单备注应该写什么？', '填写规格选项无法表达的要求，例如卖家规格原名或可测量的尺寸，并单独核对所选尺码。', 'guide'],
  ['Is the listed price the full amount?', 'Check the order and parcel screens for item cost, delivery, optional services and any other charges shown before payment.', '商品标价是最终总价吗？', '付款前查看订单和包裹页面，核对商品金额、运费、选购服务以及页面列出的其他费用。', 'journey'],
  ['What are BBDBuy QC photos?', 'They are images associated with warehouse inspection. Check that the order, colour and size match your purchase.', '什么是 BBDBuy QC 照片？', '它们是仓库验货相关照片，可以用来确认货号、颜色和尺码是否与订单一致。', 'journey'],
  ['What if a QC photo misses a detail?', 'If the account offers more photos or a support request, specify the exact view or measurement that would resolve the question.', 'QC 照片看不清细节怎么办？', '如果账户提供补拍或客服入口，可明确指出需要的角度或尺寸，以便核对。', 'official'],
  ['How can I estimate international shipping?', 'Use BBDBuy’s shipping estimation tool with the destination, weight, dimensions and applicable item category.', '如何估算国际运费？', '在 BBDBuy 运费估算工具中填写目的地、重量、尺寸和适用的商品类别。', 'tools'],
  ['Why can the parcel quote change?', 'Warehouse measurements and the selected packaging or route can change the final freight calculation.', '包裹运费为何会变化？', '仓库复称、包装方案或线路选择会影响最终运费计算。', 'journey'],
  ['Can I combine items in one parcel?', 'Check the account for eligible warehouse items, and verify that the proposed route accepts everything in the parcel.', '可以合并打包吗？', '在账户中查看可合箱的仓库商品，并确认线路可以承运包裹中的全部商品。', 'journey'],
  ['Where do I find storage information?', 'Check the warehouse record for your item’s arrival date, current terms and any extension choices shown in your account.', '在哪里看仓库存放信息？', '在仓库记录中查看到货日期、当前存放条款及账户可选的延期方式。', 'tools'],
  ['What is parcel forwarding?', 'Forwarding starts with a purchase you made yourself. Use the warehouse details issued to your own account and keep the domestic tracking number.', '什么是包裹转运？', '转运从你自行购买的包裹开始。使用账户提供的仓库信息，并保留国内物流单号。', 'tools'],
  ['Where do I track a BBDBuy parcel?', 'Open the parcel record for dispatch status, tracking number and carrier details. Use those details for the corresponding leg.', '在哪里追踪 BBDBuy 包裹？', '打开包裹记录，查看发货状态、追踪编号和承运商，再查询对应的物流阶段。', 'tools'],
  ['Where can I check a return deadline?', 'Open the order’s after-sales entry as soon as you spot a problem. Confirm whether the seller accepts returns, the request deadline and who pays domestic freight before submitting.', '在哪里查看退换期限？', '发现问题后即可打开该订单的售后入口。提交前确认卖家是否接受退换、申请截止时间以及国内运费由谁承担。', 'returns'],
  ['Why does shipping quote use a different weight?', 'Compare the packed scale weight and measured dimensions. Different lines can calculate chargeable weight differently, so compare the calculation shown for each eligible route.', '为何运费报价里的重量不同？', '对照包裹实重与打包尺寸。不同线路的计费重量规则可能不同，以各线路显示的计算方式为准。', 'tools'],
  ['What can I check after a carrier handoff?', 'Find the parcel ID in BBDBuy and look for a last-mile tracking link or a new tracking number. Record the time and location of the last scan before contacting support.', '包裹交给末端承运商后怎么查？', '在 BBDBuy 查到包裹编号后，找末端派送链接或新单号。联系支持前记录最后一次扫描的时间和地点。', 'journey'],
  ['What should I send to support about a parcel?', 'Provide the parcel ID, latest tracking entry and when you last checked. Add photos of the box and label for a damage claim.', '向客服反馈包裹问题时应提供什么？', '准备包裹 ID、最新物流记录和查询时间。反馈破损时再提供外箱和面单照片。', 'official'],
];

export const guides = [
  ['bbdbuy-spreadsheet', 'BBDBuy spreadsheet: find and verify a listing', 'BBDBuy 商品清单：查找并核对商品', 'catalog', [
    ['Start with a useful keyword', 'Use the product type and one distinguishing feature. A broad search can surface multiple sellers with similar titles. Open the CNFansSP category if your keyword is too narrow.', '从好搜的词开始', '用商品类型加一个明显特征搜索。宽泛的词可能找到多家标题相似的卖家。关键词太窄时，改用 CNFansSP 分类。'],
    ['Match the original listing', 'Open the CNFansSP detail, note the seller link and keep the marketplace and ID together. For Jersey-60, the detail route includes 6667, while the Weidian listing uses 7632511460. Preserve both in your notes.', '核对原始商品', '打开 CNFansSP 详情并记录卖家链接，同时保留平台和商品 ID。Jersey-60 的站内编号是 6667，微店商品编号是 7632511460。'],
    ['Check before ordering', 'Compare the current item photo, variant and price after opening BBDBuy. If an entry requires login, reopen the saved link once signed in. If the listing has disappeared, retrieve a replacement link from the seller.', '下单前复核', '打开 BBDBuy 后核对当前图片、规格和价格。如需登录，登录后重新打开保存的链接。商品失效时，向卖家确认新的链接。'],
  ]],
  ['weidian-link', 'BBDBuy Weidian link converter: keep the item ID', 'BBDBuy 微店链接转换：保留商品 ID', 'converter', [
    ['Find the seller ID', 'Open the full Weidian product page and look for itemID in its address. Expand any shortened share link first. Save the full seller URL so it is available if another agent link fails.', '找到微店商品 ID', '打开完整微店商品页，在地址中查找 itemID。若是短分享链接，先打开它取得完整地址。保留卖家链接供导入失败时检查。'],
    ['Choose the platform route', 'A BBDBuy product link can use /goods/WEIDIAN/ followed by the item ID. The route names the seller marketplace, so check the platform before substituting any numeric ID. For Jersey-60 use 7632511460.', '使用正确的平台路径', 'BBDBuy 微店商品链接可使用 /goods/WEIDIAN/ 加商品 ID。路径包含卖家平台，换编号前先确认平台。Jersey-60 使用 7632511460。'],
    ['Recover from a login redirect', 'Complete sign-in on BBDBuy and try the saved link again. If the agent cannot display the listing, paste the original seller URL in its search field and compare the returned listing. Manual ordering is another entry when offered.', '处理登录跳转', '在 BBDBuy 登录后重新打开保存的链接。仍无法显示时，将原始卖家链接粘贴到搜索框，并核对返回商品。页面提供手工下单时也可使用该入口。'],
  ]],
  ['taobao-and-1688', 'How to import Taobao and 1688 links in BBDBuy', '如何在 BBDBuy 导入淘宝和 1688 链接', 'guide', [
    ['Start at the seller page', 'Copy the item URL after opening the shared link. A shop homepage or search results page can point to multiple items. Confirm the product title and seller before leaving the marketplace.', '从卖家商品页开始', '打开分享链接后复制商品详情地址。店铺首页和搜索页可能包含多件商品。离开平台前先确认商品标题和卖家。'],
    ['Compare variants and quantity', 'After importing, match the colour and size labels to the original seller page. For a wholesale listing, inspect the quantity rules and price shown for the selected option before checking out.', '比较规格和数量', '导入后将颜色和尺码标签与原页面核对。批发商品要查看所选规格对应的数量规则和价格，再决定是否下单。'],
    ['Use manual entry when available', 'If the import drops a variant or opens a custom-order form, include the exact variant text, product URL and quantity. Compare the resulting order summary against the original listing before paying.', '必要时手工填写', '导入后缺少规格或进入手工订单时，填写准确的规格原文、商品链接和数量。付款前将订单摘要与原商品核对。'],
  ]],
  ['registration', 'BBDBuy sign-up and invite code: what to enter', 'BBDBuy 注册和邀请码填写说明', 'official', [
    ['Open the official account form', 'Go through the Account page to the BBDBuy registration form. The form offers a Google option and an email registration path. Use an account you can access for any verification prompts.', '打开官方账户表单', '从账户页打开 BBDBuy 官方注册表单。可以使用 Google 选项或电子邮箱注册，并确保可以接收验证提示。'],
    ['Check the invite field', 'The official form marks the invite code as optional. If you already have a code, check the campaign terms before registering. Coupon eligibility, expiry and application can vary by offer.', '确认邀请码字段', '官方注册表单将邀请码标为选填。已有邀请码时，注册前查看对应活动条款。优惠券资格、有效期和使用方式可能随活动变化。'],
    ['Return to your item', 'Keep the original seller link or product ID handy. After registration, reopen the product and check that the seller and exact option still match your notes before starting an order.', '回到要买的商品', '保留原始卖家链接或商品编号。完成注册后重新打开商品，先确认卖家和所选规格与记录一致。'],
  ]],
  ['how-to-order', 'How to order on BBDBuy from product to parcel', '如何在 BBDBuy 下单：从商品到包裹', 'journey', [
    ['Before ordering', 'Import the seller URL and confirm price, size, colour and quantity. Record the listing address so you can resolve any mismatch after the merchant ships to the warehouse.', '下单前', '导入卖家链接，并核对价格、尺码、颜色和数量。保留原商品地址，方便国内发货后核对差异。'],
    ['At the warehouse', 'Follow the domestic delivery status and check the warehouse inspection record when it appears. If a photo suggests a different variant, raise the issue before requesting international shipment.', '到达仓库后', '关注国内物流，并在验货记录显示后检查照片。如果怀疑规格不符，先反馈再提交国际运输。'],
    ['When creating a parcel', 'Choose eligible warehouse items, verify the delivery address and review the compatible routes and charges shown. Save the parcel number and the tracking number for later follow-up.', '创建包裹时', '选择可发运的仓库商品，核对收件地址，查看可用线路和费用。保存包裹编号和物流单号，便于后续查询。'],
  ]],
  ['custom-order', 'BBDBuy custom order when a seller link does not import', '卖家链接导入失败时如何使用 BBDBuy 手工下单', 'tools', [
    ['Check the seller URL first', 'Verify the original listing still opens and that you copied the item page. Check whether the listing has moved or the option you want is unavailable.', '先确认原链接可用', '检查原商品页是否仍能打开，以及复制的是商品详情地址。查看商品是否迁移，所需规格是否仍可选。'],
    ['Give the purchaser a clear request', 'Include the exact seller URL, size, colour, quantity and the displayed option name. Put extra requirements in the remarks rather than relying on a translated product title.', '提供清晰采购信息', '填写准确的商品链接、尺码、颜色、数量和卖家规格名称。额外要求写入备注。'],
    ['Review the returned order', 'Check the quoted item and charges against your request. If the seller option or amount changes, resolve that with the agent before proceeding with payment.', '查看返回订单', '将报价、商品和费用与采购要求核对。如规格或金额变动，付款前先与代购确认。'],
  ]],
  ['qc-photos', 'BBDBuy QC photos: what to inspect at the warehouse', 'BBDBuy QC 照片：仓库验货时看什么', 'journey', [
    ['Start with the order identity', 'Compare the item and variant shown in the order with the photos. Check readable labels, colour and quantity, including separate parts or accessories that came with the listing.', '先确认订单商品', '将订单上的商品和规格与照片对照。检查可读标签、颜色和数量，并注意是否包含页面列出的配件。'],
    ['Request a specific view', 'If a photo is inconclusive, describe the angle or measurement you need. For a jersey, a flat chest-width measurement with the tape visible gives more information than a general request for another photo.', '明确需要补拍的角度', '照片无法确认时，说明需要的角度或尺寸。比如球衣可请仓库平铺测量胸宽，并让尺带刻度出现在照片中。'],
    ['Decide before sending the parcel', 'If the photos show an issue, keep the images and order details while you ask about the options available in your account. Check the current deadline for that item before choosing how to proceed.', '提交国际包裹前处理问题', '照片发现问题时，保留图片和订单信息，查询账户可用的处理选项。决定下一步前确认该商品适用的期限。'],
  ]],
  ['shipping-estimate', 'BBDBuy shipping calculator: compare parcel quotes', 'BBDBuy 运费估算：如何比较线路报价', 'tools', [
    ['Collect the inputs', 'Use the destination, approximate packed dimensions and weight, and the correct shipment category. Compare routes with the same inputs so differences in the quote are meaningful.', '准备估算所需数据', '填写目的地、估计打包尺寸和重量，以及正确的货物类别。比较线路时使用相同输入，方便看清费用差异。'],
    ['Compare compatible routes', 'Check restrictions and the charges listed for each eligible line. Bulky parcels may be priced using dimensions. Note which services or packing options the displayed quote includes.', '比较可用路线', '查看每条可用线路的限制和列明费用。体积较大的包裹可能按尺寸参与计费。记录报价是否包含打包和选购服务。'],
    ['Check the parcel total again', 'Warehouse packing can change the measured weight and size. Recheck the final parcel summary before paying. Keep the route name and quote so you can compare later changes against the same configuration.', '再次核对包裹总价', '仓库实际打包可能改变测量重量和尺寸。付款前再次核对包裹摘要，并保存线路名称和报价，方便按相同配置比较。'],
  ]],
  ['parcel-forwarding', 'BBDBuy forwarding: send a purchase to the warehouse', 'BBDBuy 转运：如何把自行购买的商品寄到仓库', 'tools', [
    ['Find your current warehouse details', 'Open Forwarding on BBDBuy and use the details issued to your account. Check the exact address and identification fields before sending them to the seller.', '查看当前仓库信息', '在 BBDBuy 打开转运功能，使用分配给账户的仓库信息。告知卖家前确认完整地址和识别字段。'],
    ['Keep the domestic tracking number', 'When the seller dispatches the purchase, save the courier and tracking number. Use the forwarding form to provide the details it asks for and check them against the seller’s dispatch record.', '保留国内运输单号', '卖家发货后保存快递公司和物流单号。按转运表单要求填写信息，并与卖家的发货记录核对。'],
    ['After the warehouse receives it', 'Match the warehouse item to the original shipment. Before combining it with other items, check the route eligibility for every item and compare the packed parcel quote with separate shipments.', '仓库收货后', '将仓库商品与原始发货记录对应起来。需要合箱时，确认每件商品的线路适用性，再与分开发货的报价比较。'],
  ]],
  ['parcel-tracking', 'BBDBuy parcel tracking: read domestic and international updates', 'BBDBuy 包裹追踪：区分国内和国际物流', 'journey', [
    ['Identify the shipping leg', 'The seller-to-warehouse leg and the outbound parcel can have different carrier records. Check whether the number you are looking at belongs to the domestic order or the international shipment.', '先分清物流阶段', '卖家到仓库与国际包裹可能使用不同承运记录。先确认手上的编号属于国内订单还是国际包裹。'],
    ['Read the latest scan in context', 'Keep the date, location and message from the latest event. If the route hands the parcel to a last-mile carrier, check the parcel record for a new tracking link or number.', '结合上下文看最新扫描', '记录最新物流事件的日期、地点和说明。若包裹转交末端承运商，在包裹记录中查找新的追踪链接或单号。'],
    ['Prepare a clear support request', 'If tracking appears stuck, provide the parcel number, tracking number, carrier and the last visible event. For damage, keep the original packaging and record what was visible on delivery.', '准备清楚的客服信息', '物流长时间无更新时，向客服提供包裹编号、追踪单号、承运商和最后一条记录。收到破损包裹时，保留包装并记录到货情况。'],
  ]],
];

const practicalChecks = {
  'bbdbuy-spreadsheet': ['Keep a shortlist you can reopen', 'Save the seller URL beside its marketplace, option and last-checked date. When comparing two similarly named listings, reopen both and compare the seller and selected variant before relying on a saved price.', '保留可重新核对的清单', '为每条卖家链接记下平台、选中规格和核对日期。比较两条名称相似的商品时，重新打开两页核对卖家和规格，再参考已保存的价格。'],
  'weidian-link': ['Use the ID to diagnose a mismatch', 'If a result has a different item ID, keep the full original URL and retry through the official search. In this preview the direct route led to sign-in, and the unsigned-in import failed, so the example does not establish live stock.', '用商品编号排查不匹配', '如果导入结果显示另一个商品编号，保留完整原链接，再试官网搜索。预览测试中直达链接跳转登录，未登录时导入请求失败，因此示例无法确认实时库存。'],
  'taobao-and-1688': ['Compare the same purchasing unit', 'One seller may price an individual item while another quotes a set or limits the minimum quantity. Record the unit and variant together, then compare the subtotal for the actual quantity you plan to buy.', '比较相同的购买单位', '卖家可能按件或按套标价，也可能限制起订量。把销售单位和规格一起记下来，再按计划购买的实际数量比较小计。'],
  'registration': ['Verify the offer in your own account', 'If you are signing up for an offer, record its terms and check what appears after registration. Compare the payable amount at checkout and confirm whether the offer applies to goods, parcel shipping or another charge.', '在自己账户内核对优惠', '为使用活动优惠而注册时，先记下活动条款，再查看注册后实际到账的内容。结算时核对实付金额，并确认优惠抵扣的是商品、包裹运费还是其他费用。'],
  'how-to-order': ['Keep the two payments traceable', 'Keep the item order reference alongside the final parcel reference. If a charge differs from your initial estimate, compare the item checkout and the parcel statement separately to see which amount changed.', '保留两次付款的核对依据', '同时记录商品订单号和最终包裹编号。实付与估算有差异时，分别核对商品结算和包裹账单，查明变动发生在哪一步。'],
  'custom-order': ['Put the option in one line', 'Use one line per variant with the seller’s option text and the quantity. If a listing photo contains several colours, name the chosen colour explicitly so the buyer can verify it before payment.', '每行写清一个规格', '每个规格单独写一行，带上卖家规格原文和数量。商品图有多种颜色时，明确写下所选颜色，方便采购人员在付款前核对。'],
  'qc-photos': ['Record an actionable discrepancy', 'For a different size, keep the order line and the tag photo together. For visible damage, ask for a close-up that shows both location and scale. Check the current after-sales options before adding the item to a parcel.', '把差异记录到可以处理的程度', '尺码不符时，把订单规格和吊牌照片一起保存。有明显破损时，要求补拍能看清位置和大小的照片。把商品加入包裹前，查看当前售后选项。'],
  'shipping-estimate': ['Compare consolidation against two parcels', 'Enter the same destination for both plans. Compare the eligible routes and total charges, and recheck the packed measurements when the warehouse confirms them. Splitting can affect both route eligibility and the price.', '比较合箱和分箱方案', '两种方案使用同一个目的地，比较可用线路与总费用。仓库给出实际打包尺寸后，再核对一次。分箱可能同时影响可用线路和运费。'],
  'parcel-forwarding': ['Match multiple boxes individually', 'If a seller splits one order into multiple boxes, keep a separate carrier number for each box. After receipt, reconcile the warehouse entries against the dispatch list before requesting an outbound parcel.', '逐箱核对拆分发货', '卖家把同一笔订单拆成多个包裹时，分别保存每箱的单号。仓库收货后按发货清单核对仓库记录，再提交国际包裹。'],
  'parcel-tracking': ['Distinguish a label from a carrier scan', 'A tracking number can appear in the parcel record before the carrier posts its first scan. If an event is missing, first compare the dispatch status with the carrier’s timestamp. Save both when asking support to investigate.', '区分生成面单与承运商扫描', '包裹记录可能先显示单号，承运商稍后才发布首条扫描。缺少更新时，先对照平台发货状态和承运商扫描时间，联系客服时一并提供。'],
};

for (const [slug, , , , sections] of guides) {
  sections.push(practicalChecks[slug]);
}
