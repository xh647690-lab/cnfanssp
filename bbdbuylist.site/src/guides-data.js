export const guides = [
  {
    slug: 'bbdbuy-spreadsheet-guide',
    title: ['How to use a BBDBuy spreadsheet', '怎样使用 BBDBuy 商品清单'],
    summary: ['Follow the catalog record to the seller and verify the exact item before ordering.', '从目录详情找到原始卖家，下单前核对具体商品。'],
    sections: [
      ['Start with the source record','从主站详情开始','Search the product name or open a category on CNFansSP. Open one result and keep the product title, seller URL and selected option together. This is especially useful when a search returns several near-identical titles. Jersey-60 is a practical example: the catalog detail ends in 6667.html, while the seller’s Weidian URL contains item ID 7632511460. Record both if you want to retrace the route later.','在 CNFansSP 搜索商品名称或浏览分类。打开一条结果，把商品标题、卖家链接和准备选择的规格一起保存。这能区分名称很相近的结果。例如 Jersey-60 的目录详情以 6667.html 结尾，微店卖家链接里的商品编号是 7632511460。需要复查时，两个编号都值得记录。'],
      ['Verify the imported item','核对导入后的商品','In BBDBuy, open the matching item or paste the original marketplace URL into the search box. Compare the marketplace and item identifier, then check the actual options and seller photos. A screenshot of the intended option and its visible text can help you identify a substitution later. If the import fails while the original listing still opens, use the full original link when asking support.','在 BBDBuy 打开对应入口，或将原始平台链接粘贴进搜索框。先核对来源平台和商品编号，再核对实际可选规格及卖家图。保存所需选项的截图和可见文字，之后更容易发现替换或误选。若原链接能打开但导入失败，向客服提供完整原链。'],
      ['Save a short order record','保留简短下单记录','Keep the link, selected option, quantity and order number once you have them. At the warehouse stage, the same record lets you compare what was ordered with what arrived. For price comparisons use the selected option at checkout and quote international shipping separately.','拿到订单后，保留链接、规格、数量和订单号。查看入仓验货时，可用这份记录对照所选商品和到仓实物。比价时以结算页所选规格为准，并把国际运费单独估算。'],
    ],
    refs: ['catalog','jersey','starter','catalogResearch'],
  },
  {
    slug: 'bbdbuy-weidian-link',
    title: ['How to open a Weidian link in BBDBuy', '如何在 BBDBuy 打开微店商品链接'],
    summary: ['Use the complete Weidian URL and check the seller item number after import.', '使用完整微店原链，导入后核对卖家商品编号。'],
    sections: [
      ['Copy the original Weidian URL','复制微店原链','Find the marketplace button on the CNFansSP detail page. Copy the address from the Weidian listing itself. For Jersey-60, the original address has itemID=7632511460. When a shared link is shortened, open it and copy the final listing address. Keep the marketplace name with the number because the catalog and the seller each have separate identifiers.','从 CNFansSP 详情打开微店按钮，再复制微店页面地址。Jersey-60 的微店链接带有 itemID=7632511460。如果拿到的是短链接，先打开再复制跳转后的详情地址。把平台名称与编号一起保存，因为目录和卖家平台有各自的编号。'],
      ['Compare the imported listing','核对导入结果','Paste the full URL into BBDBuy’s search. If it asks you to sign in, return to the item after signing in and compare the product title, seller, image and intended option. The exact option matters more than a matching thumbnail when a seller groups several versions under one listing. Confirm the current price after selecting that option.','把完整原链粘贴到 BBDBuy 搜索框。若提示登录，登录后返回商品，核对标题、卖家、图片和所需选项。卖家常把多个版本放在同一详情页，缩略图相似时尤其要核对具体规格。选定规格后再看实际价格。'],
      ['Troubleshoot a failed import','排查导入失败','Check whether Weidian still displays the listing. If it does, retry using the final URL or send that URL to BBDBuy support. If the listing has been removed or replaced, search for an updated link and verify the seller and option again before using it.','先确认微店是否仍显示该商品。若仍在售，可复制最终地址重试，或发送给 BBDBuy 客服。如果原商品已下架或被替换，再找新链接，并重新核对卖家和所需规格。'],
    ],
    refs: ['jersey','starter','catalogResearch'],
  },
  {
    slug: 'bbdbuy-qc-photos',
    title: ['BBDBuy QC photos: what to check', '怎样查看 BBDBuy QC 验货照片'],
    summary: ['Compare the order reference and selected option, then review photos and measurements.', '先核对订单与规格，再看验货图片和实测尺寸。'],
    sections: [
      ['Separate reference photos from order photos','区分参考照片和订单验货照','A QC finder can surface photos from earlier purchases. Check the date, color and size if these are shown. Different variants or later batches can look different. When your own order reaches inspection, use the photos attached to that order for a decision. Keep the seller option screenshot handy so the comparison is based on the same color and version.','QC 查询工具可能提供过去订单的照片。若页面提供日期、颜色和尺码，记得核对。不同规格或不同批次外观可能不同。自己的商品入仓验货后，应以该订单关联的照片作为判断依据，同时对照下单时保存的卖家选项截图。'],
      ['Review the parts that identify the item','检查能辨认款式的关键细节','For clothing, review the size label, front and back, obvious damage, seams and included pieces. In a jersey order, confirm the printed name or number when you selected one. For shoes, compare the pair and both size labels. If fit depends on measurements, ask support which views or measurements are available for that order.','衣物可核对尺码标、正反面、明显破损、缝线和配件。球衣若选了印字，要核对姓名或号码。鞋类可对照左右脚及两侧尺码标。若合不合身取决于尺寸，可询问该订单能提供哪些角度或测量。'],
      ['Report discrepancies with context','说明具体差异','Save the order number, the selected variant, one seller reference and the QC image showing the issue. Describe the discrepancy in a sentence. Ask for the available options while the product is still in the warehouse.','保留订单号、选中的规格、卖家参考图和能显示问题的验货图。用一句话说明差异，并在商品还在仓库时询问可用处理方式。'],
    ],
    refs: ['qc','starter','returns'],
  },
  {
    slug: 'estimate-bbdbuy-shipping',
    title: ['How to estimate BBDBuy shipping', '如何估算 BBDBuy 国际运费'],
    summary: ['Compare shipping routes using the same address, packed weight and outer dimensions.', '用相同的收件地址、打包重量和外箱尺寸比较各条线路。'],
    sections: [
      ['Use parcel measurements','使用包裹尺寸和重量','Start with the destination country and postcode, the packed weight, and the outer dimensions. Record whether each value is measured or estimated. Seller item weight is useful for early planning. At the warehouse, replace it with the packed measurement when available. Padding and outer packaging can affect both weight and dimensions.','准备目的国家和邮编、打包后重量以及外箱尺寸，记下哪些数字是实测、哪些是估算。前期可参考卖家商品重量，入仓打包后尽量用实测数据替换。填充物和外包装可能同时改变重量和尺寸。'],
      ['Keep route inputs equal','用同一组参数比较线路','Run each eligible route with the same measurements. Check whether a route uses actual or dimensional weight, whether it rounds to a new tier and what is included in the quote. Note any constraints that affect your items. For a split-parcel comparison, enter each parcel’s own measurements and add the totals.','用同一组尺寸和重量估算各条可选线路。核对线路是否按实重或体积重计费、是否进位到下一档，以及报价包含哪些项目。还要记录对你的物品有影响的限制。若要比较分开发货，按每箱独立参数估价，再合计。'],
      ['Recheck the final quote','发货前复核最终报价','Before you submit, compare the current parcel quote with your estimate. If they differ, start with outer dimensions, billed weight and selected route. Verify any destination-specific charges or restrictions with BBDBuy and the relevant official source.','提交包裹前，把当前运费和之前的估算进行对照。若有差异，优先核对外箱尺寸、计费重量和已选线路。目的地相关费用和限制应查看 BBDBuy 以及相关官方信息。'],
    ],
    refs: ['shipping','restrictions','tax'],
  },
  {
    slug: 'bbdbuy-size-chart',
    title: ['How to compare a BBDBuy seller size chart', '怎样对比 BBDBuy 商品尺码表'],
    summary: ['Use one well-fitting garment and match the seller’s measurement method.', '用一件合身的衣物作基准，按卖家同样的方法测量。'],
    sections: [
      ['Measure an item that already fits','先测量一件合身衣物','Pick a garment like the one you plan to buy and lay it flat without stretching it. Measure the points named in the seller chart, such as chest width, shoulder seam width or length. Write down where each measurement starts and ends. For shoes, distinguish measured foot length from the internal length or other columns the seller provides.','选一件和目标商品版型相近、穿起来合身的衣物，自然平铺不要拉伸。按卖家尺码表测量胸宽、肩线宽、衣长等，并记下起止点。鞋类需要区分脚长、鞋内长和卖家表中的其他数据。'],
      ['Compare units and definitions','核对单位与测量定义','Convert units before comparing. A flat width is about half the corresponding circumference when both are taken across the same point. Confirm how the chart labels each value before doubling anything. If the seller lists a range or tolerance, allow for that spread and consider how much room you want for layering.','比较前先统一单位。相同位置的平铺宽度通常约为围度的一半，但换算前须确认尺码表的测量定义。卖家若提供误差范围，要把它留在比较中，并考虑是否需要叠穿空间。'],
      ['Resolve the uncertain measurement','优先核实关键尺寸','If two sizes overlap, compare the one measurement that matters most for your fit. Keep a screenshot of the chosen size row. When the item arrives at the warehouse, check the label and compare any order measurement photos that are available.','如果两个尺码数据有重叠，优先比较影响合身度的关键尺寸。下单时保存所选尺码所在行。商品入仓后核对标签，并对照订单中提供的测量照片。'],
    ],
    refs: ['sizes','qc'],
  },
  {
    slug: 'bbdbuy-taobao-1688-links',
    title: ['Using Taobao and 1688 links with BBDBuy', '如何用 BBDBuy 导入淘宝和 1688 商品'],
    summary: ['Check the source platform, listing options and any quantity minimums.', '核对来源平台、商品规格和起订要求。'],
    sections: [
      ['Keep the original listing link','保留原始商品链接','Copy the full product URL from Taobao or 1688. Open shared short links before copying if the app only gives you a short address. Keep the original seller name and the platform with the listing address. This makes it easier to tell whether an imported result points to a related product from a different shop.','复制淘宝或 1688 的完整商品链接。如果应用仅提供分享短链，先打开再复制最终地址。保存链接时带上平台和供应商名称，以便确认导入后是否跳到了别的店铺的相似商品。'],
      ['Check the option and quantity','核对规格与数量','On BBDBuy, compare the imported page against the original seller. Open the exact variant to see its price. On 1688, look for a minimum quantity, price tiers or bundles on the source and verify what the selected quantity represents. On Taobao, confirm the option labels when similar swatches or listings use the same thumbnail.','在 BBDBuy 打开导入结果，与原始卖家页对照。选择具体规格后再看价格。1688 要核对原页是否有起订量、阶梯价或组合，并确认数量表示件数还是套数。淘宝遇到相近色卡或重复缩略图时，要核对规格文字。'],
      ['Keep the confirmation easy to check','保留便于核对的下单信息','Before checkout, note the platform, seller, variant and quantity. If the agent shows a different option or price, pause and ask support to verify the original link and the intended variant.','结算前记下平台、卖家、规格和数量。如果购买页显示不同选项或价格，先询问客服，提供商品原链和所需规格以便核实。'],
    ],
    refs: ['starter','catalogResearch','sizes'],
  },
  {
    slug: 'bbdbuy-cost-breakdown',
    title: ['BBDBuy costs: from listed price to parcel total', 'BBDBuy 费用拆解：从商品价到包裹总价'],
    summary: ['Separate item cost, domestic delivery, agent charges and international shipping.', '分开核算商品价、境内运费、服务费用和国际运费。'],
    sections: [
      ['Build the item subtotal','先算商品小计','Use the amount shown for the exact option and quantity on the agent’s order screen. Record any seller-to-warehouse charge as its own line. Confirm the currency and any displayed exchange or payment fee. Two products with similar catalog prices can have different totals once you select a variant and delivery destination.','以购买页所选规格和数量对应的金额为准。将卖家发往仓库的费用单独记录，确认币种和页面所列的兑换或支付费用。目录价格相近的两件商品，选择规格和收货地后，总价仍可能不同。'],
      ['Estimate the parcel separately','单独估算包裹费用','At parcel stage, compare eligible routes using the same packed weight and dimensions. Record selected extras, like packaging or cover, only when they appear in the quote. For estimating your landed cost, check whether the route quote includes any destination charges and verify applicable information through official sources.','到包裹阶段，用相同的打包重量和尺寸对比线路。报价中实际列出加固包装或保险等选项时，再记入小计。估算到手总价时，核对线路报价是否包含目的地费用，并通过官方渠道验证适用信息。'],
      ['Compare one currency and one quantity','用同一币种和数量对比','When comparing two options, use the same currency, quantity and destination. Keep actual paid amounts separate from estimates for the second stage. This helps you see whether a difference comes from the item, packaging, route or another listed charge.','比较两个方案时，用相同的币种、数量和目的地。把已付款与下一阶段估算分开记录，就能更容易看出差异来自商品、包装、线路还是其他已列费用。'],
    ],
    refs: ['fees','shipping','tax'],
  },
  {
    slug: 'bbdbuy-parcel-consolidation',
    title: ['BBDBuy parcel consolidation checklist', 'BBDBuy 合包前检查清单'],
    summary: ['Compare one box with split shipments before submitting warehouse items.', '提交出库前，对比合成一箱和分箱发出的方案。'],
    sections: [
      ['Confirm which items are ready','确认可发货的商品','Check that each intended item has arrived, the correct variant is present, and any issue raised during QC has been resolved. Note each item’s storage status and any deadlines visible in the order. Leave items with unresolved discrepancies out of the parcel until you have decided what to do with them.','检查计划寄出的商品是否已入仓、规格是否正确、验货争议是否处理完。记下页面显示的仓储状态和期限。尚未解决差异的商品可以先不放入包裹。'],
      ['Compare combined and split quotes','同时估算合包和分箱','Write down the approximate packed weight and outer dimensions for each configuration. A larger carton can use a different dimension or weight tier. See which routes are available for each box and review item restrictions. Split configurations need separate quotes for the boxes before you compare totals.','分别记下各种打包方案的预计重量和外箱尺寸。较大的箱子可能按不同尺寸或重量档位计费。先看每箱有哪些可选线路，再核对物品限制。分箱方案要逐箱报价后再合计。'],
      ['Review the parcel submission','检查提交出库的信息','Confirm the address, included items, packaging selections, eligible route and final quote. When you submit the parcel, retain its parcel reference for future tracking queries.','核对收件地址、箱内物品、包装选择、可用线路和最终报价。提交包裹后保存包裹编号，以便日后查询物流。'],
    ],
    refs: ['storage','shipping','restrictions'],
  },
  {
    slug: 'bbdbuy-tracking-stages',
    title: ['BBDBuy tracking: warehouse to delivery', 'BBDBuy 物流查询：从入仓到派送'],
    summary: ['Identify which leg you are tracking and collect the last confirmed scan.', '先确认要查哪一段物流，再记录最后一次有效扫描。'],
    sections: [
      ['Match the tracking number to its leg','确认运单号对应哪一段','The seller-to-warehouse shipment and the international parcel are separate legs. Look in the order record for the domestic shipment and in the parcel record for the international shipment. Save the carrier, tracking number and last scan date together so you can find the same record again.','卖家发往仓库和国际运输是两段物流。境内发货记录到商品订单中查看，国际物流到包裹记录中查看。把承运商、单号和最后扫描日期一起记下，之后核对更容易。'],
      ['Read the last confirmed movement','读懂最后一条有效物流信息','Check which location and stage the scan describes. If the latest state shows a carrier handoff, check whether a local carrier reference is visible. A gap in scans can occur while a parcel transfers between systems. Check the carrier’s current guidance for that route and the contact instructions on BBDBuy.','优先看最后扫描体现的地点和运输阶段。若状态显示承运商交接，查看是否给出了本地派送单号。转运时不同系统之间可能出现更新间隔，具体请查看该路线承运商的说明及 BBDBuy 联系指引。'],
      ['Contact support with a clear timeline','带着清晰时间线咨询','Share the parcel reference, tracking number and date of the last confirmed scan with the support channel. If the carrier indicates a delivery problem, keep the exact message and check the applicable follow-up or compensation conditions.','通过客服渠道提供包裹编号、运单号和最后一次确认扫描的日期。若承运商提示派送异常，保留准确提示内容并核对适用的跟进或赔偿条件。'],
    ],
    refs: ['contact','cover'],
  },
  {
    slug: 'bbdbuy-returns-and-refunds',
    title: ['BBDBuy returns and refunds before international shipping', '国际发货前如何处理 BBDBuy 退货退款'],
    summary: ['Document the issue and confirm eligible options before the parcel leaves the warehouse.', '在商品出库前记录问题、确认可用售后选项。'],
    sections: [
      ['Collect the evidence first','先保存证据','Write down the order number and selected option, then save the seller image, QC photo and any measurement showing the discrepancy. A specific comparison such as the selected size versus the size label helps support identify the issue faster than a broad description.','先记下订单号和所选规格，再保存卖家图、验货图以及能说明问题的实测数据。写明例如“所选尺码与实物标签不同”，便于客服快速定位。'],
      ['Ask before the warehouse ships','出库前确认处理方式','Open the order’s after-sales options. Ask whether a return, exchange or another remedy is available for that order, and confirm the applicable deadlines and any charges. Keep the product in the warehouse while you wait for instructions if the warehouse stage still allows it.','打开订单的售后选项，询问该订单是否支持退货、换货或其他处理方式，并确认适用期限和费用。在仓库阶段允许的情况下，可先保留商品、等客服明确指引后再出库。'],
      ['Follow the order record','以订单记录跟进','Save the support reference and check how the decision is reflected in the order. Keep payment confirmation and the after-sales record. If the item has already left the warehouse, consult the distinct parcel support process for your shipment.','保留客服记录，核对订单里如何显示处理结果，同时保存付款和售后凭证。如果商品已经出库，则按该包裹对应的物流售后流程联系。'],
    ],
    refs: ['returns','afterSales','contact'],
  },
];
