export const sources = {
 catalog: ['CNFansSP', 'https://cnfanssp.com/'],
 item: ['CNFansSP · Jersey-60', 'https://cnfanssp.com/AllProducts/6667.html'],
 order: ['CNShopper · How to order', 'https://cnshopper.com/shopping-guide/how-to-order'],
 faq: ['CNShopper · Help and FAQ', 'https://cnshopper.com/blog/faq-cnshopper-help'],
 converter: ['CNShopper with QC · Link converter', 'https://cnshopperwithqc.com/link-converter'],
 competitor: ['CNShopper with QC · Spreadsheet', 'https://cnshopperwithqc.com/'],
 payment: ['CNShopper · Top-up and payment', 'https://cnshopper.com/support/top-up-and-payment'],
 delivery: ['CNShopper · Delivery and customs', 'https://cnshopper.com/support/delivery-and-customs']
};

const guide = (slug, en, zh, refs) => ({slug, en, zh, refs});
export const guides = [
guide('cnshopper-spreadsheet', [
 'CNShopper spreadsheet: find and verify product links',
 'Use the catalog to shortlist items and carry the right seller link into CNShopper.',
 'Search the source catalog|Start with an item type such as “jersey”, then narrow by name or category. The search opens CNFansSP. Open the detail page before saving a result, because a short title may describe several separate listings.',
 'Record the seller identity|For Jersey-60, the CNFansSP detail ends in 6667.html and the Weidian listing uses item ID 7632511460. Save both the catalog page and the original seller link. They let you return to the same listing even if a seller title is reused.',
 'Compare like for like|Open the item in CNShopper and check the selected option, size and current price. Compare the same variant across sellers. When a link fails to load, check the original marketplace listing and try importing its full URL again.'
], [
 'CNShopper 商品清单：查找并核验商品链接',
 '用目录筛选商品，再把正确的卖家链接带到 CNShopper。',
 '搜索主站目录|先用 jersey 等品类词搜索，再按名称或分类缩小范围。搜索会打开 CNFansSP。保存前先查看详情，因为简短标题可能对应不同商品。',
 '记录卖家商品标识|Jersey-60 的主站页面以 6667.html 结尾，微店商品 ID 是 7632511460。把目录页和卖家原始链接一起保存，遇到重名商品也能找到原记录。',
 '按相同规格比较|在 CNShopper 核对已选款式、尺码和当前价格。对比不同卖家时用同款规格。链接加载失败时，检查卖家原页，再用完整链接重新导入。'
], ['item','competitor','order']),
guide('weidian-link-converter', [
 'CNShopper link converter: open Weidian item links',
 'Convert a full Weidian listing URL into a CNShopper purchase entry.',
 'Identify the marketplace|Open the seller URL and look for weidian.com and its itemID parameter. Jersey-60 uses 7632511460. A bare number can be ambiguous because different marketplaces use their own identifiers.',
 'Import or convert|Paste the complete Weidian link into CNShopper’s search field. The direct-link format uses /goods/detail with keyword set to the item ID and platform set to weidian. Keep those two values together when sharing a link.',
 'Validate before ordering|Compare the loaded seller listing, option labels and product photos with the source page. If a share link hides the item ID, follow it first and copy the full address. If import still fails, check seller availability before paying.'
], [
 'CNShopper 链接转换：打开微店商品',
 '把完整微店链接转换为 CNShopper 购买入口。',
 '识别来源平台|打开卖家链接，确认域名是 weidian.com，并读取 itemID。Jersey-60 使用 7632511460。各平台有自己的编号，只复制数字容易混淆。',
 '导入或转换|把完整微店原链接粘贴到 CNShopper 搜索框。直达路径为 /goods/detail，keyword 填商品 ID，platform 填 weidian。分享时保留这两个参数。',
 '下单前核验|把导入结果的卖家商品、规格和图片与原页对照。遇到看不到 ID 的分享短链，先打开再复制完整网址。仍导入失败时，付款前检查商品是否可售。'
], ['item','converter','order']),
guide('cnshopper-qc-photos', [
 'CNShopper QC photos: what to check before shipping',
 'Use warehouse photos to compare the delivered item with the option you ordered.',
 'Start with identity|Open the images attached to your warehouse order. Match the color, size label and visible features with your order notes. For sets, check that the photos show every component you expected.',
 'Review details that affect use|Look at seams, closures, visible damage and printed markings. If the photos include a ruler, compare the measurement points with the seller chart. A photo taken from an angle can hide a flaw or make a dimension look different.',
 'Act while the item is at the warehouse|Save the order number and the photo that shows the issue. Ask support what evidence is needed and check seller terms before submitting an international parcel. For a missing angle, describe the exact area you need shown.'
], [
 'CNShopper 验货照片：发货前检查什么',
 '用仓库实拍确认收到的商品是否符合已选规格。',
 '先确认商品和规格|打开仓库订单对应的照片，对照颜色、尺码标签和下单备注。套装商品要检查照片里是否包含应有的各个部件。',
 '检查影响使用的细节|留意缝线、闭合部件、可见损坏和印刷标记。有尺子时，把测量起止点与卖家尺码表对照。拍摄角度可能遮住瑕疵，也可能影响尺寸判断。',
 '趁商品还在仓库处理|保存订单号和能说明问题的照片。提交国际包裹前，向客服确认需要哪些证据并核对卖家条款。需要补拍时，明确指出要看的位置。'
], ['faq','order','competitor']),
guide('how-to-order', ['How to order through CNShopper','Follow the item from seller link to international parcel.','Prepare the purchase|Open the full seller URL in CNShopper. Select the intended color, size and quantity. Compare your selections with the seller page, and use an order note for details the selection menu does not capture.','Check the warehouse order|After purchase and domestic delivery, open the warehouse order and review the QC images when available. Resolve any option or condition issue before creating an international parcel.','Submit the parcel|Select the warehouse items to ship, confirm the address and review the available routes. Pay the international shipping charge shown for the parcel and keep its tracking details.'], ['如何通过 CNShopper 下单','从卖家链接到国际包裹，逐步核对。','准备购买|在 CNShopper 打开完整卖家链接，选择颜色、尺码和数量，并与卖家页核对。选项菜单无法表达的要求可写进订单备注。','查看入库订单|采购和国内运输完成后，打开仓库订单并查看可用的验货图。规格或外观有问题时，先处理再提交国际包裹。','提交国际包裹|选择要寄出的仓库商品，确认地址并查看可选线路。支付包裹页面显示的国际运费，保存物流追踪信息。'], ['order','faq']),
guide('shipping-estimate', ['CNShopper shipping estimate: compare parcel routes','Compare the same parcel assumptions before budgeting for shipping.','Collect your inputs|Start with the destination, estimated packed weight and dimensions. Product weight on its own omits packaging. Keep the inputs identical when comparing quotes.','Look at how the route charges|Check the route’s billing basis and limits. A light but bulky parcel can be charged by volume on some routes. Compare service coverage, tracking and displayed restrictions alongside price.','Recheck at submission|Once warehouse dimensions are available, rerun the comparison using actual parcel measurements. Review the amount displayed at parcel submission as your current quote, and check relevant customs requirements for the destination.'], ['CNShopper 运费估算：比较包裹线路','用相同的包裹条件估算和比较运费。','准备估算参数|记录目的地、预计打包重量和尺寸。单品重量不含包装。对比报价时保持这些参数一致。','查看计费方式|确认线路的计费规则和限制。轻而大的包裹可能按体积计费。价格之外也要对比服务范围、追踪和页面显示的限制。','提交时再核对|仓库提供实际尺寸后，按实测数据再比较。以提交包裹时显示的费用作为当前报价，并检查目的地适用的海关要求。'], ['delivery','order']),
guide('two-step-payment', ['CNShopper two-step payment explained','Budget separately for the seller order and international shipping.','Read the first charge|Check the order summary before paying for an item. Record the selected variant, quantity and any domestic charge displayed in the order. Save the receipt with the order number.','Read the parcel charge|The international shipping payment follows warehouse processing and parcel submission. Use the packed measurements and the selected route to understand the displayed amount.','Reconcile your total|Keep the order and parcel receipts side by side. A consolidated parcel can contain more than one purchase, so match the included orders before allocating shipping costs across items.'], ['CNShopper 两阶段付款说明','分别核算商品订单和国际运输费用。','查看第一笔费用|支付商品前检查订单摘要，记录规格、数量和页面显示的国内费用。把账单和订单号保存在一起。','查看包裹费用|完成仓库处理并提交包裹后才支付国际运费。结合打包尺寸和所选线路核对页面金额。','核算总支出|并排查看订单账单和包裹账单。一个合包可能对应多个订单，先核对包含哪些订单，再分摊运费。'], ['payment','order']),
guide('warehouse-consolidation', ['CNShopper warehouse and parcel consolidation','Group the right warehouse items into one shipment when the route allows it.','Check what has arrived|Compare the warehouse list with your seller orders. Multiple sellers can deliver on different dates. Record which items have arrived and which still need QC review.','Choose a parcel group|Check restrictions and size limits for the route you are considering before selecting items. Decide whether the benefit of waiting for another item outweighs the extra time. Check the storage deadline shown for each item.','Verify the submitted list|Review the included order lines and packed quote before paying for the shipment. Keep the parcel number and the list of included items so an issue can be traced after dispatch.'], ['CNShopper 仓库与合包指南','在线路允许时，把合适的仓库商品合在一个包裹。','确认已入库商品|将仓库清单与卖家订单对照。不同卖家到货时间可能不同，记录哪些已入库、哪些还需验货。','决定怎么合包|勾选商品前检查拟用线路的限制和尺寸要求。根据多等一件商品所需时间决定是否等待，并查看每件商品的仓储期限。','核对提交清单|付国际运费前检查包裹内的订单明细及打包报价。保存包裹号和内件清单，方便发出后追溯。'], ['faq','delivery']),
guide('taobao-and-1688-links', ['Taobao and 1688 links on CNShopper','Import the original seller link and confirm the unit you are buying.','Resolve the full URL|Open short sharing links in a browser before copying. Use the final marketplace URL in CNShopper search so the platform and item stay associated.','Check the order unit|Look for pack size, minimum quantity and variant-specific prices in the listing. If the seller lists a bundle, confirm what the displayed price includes and whether your selected quantity meets the minimum.','Confirm the variant|Use seller images and the variant wording together. Preserve exact option labels if the translated name is unclear, and compare the agent’s order preview against the seller listing before payment.'], ['在 CNShopper 使用淘宝和 1688 链接','导入卖家原链接，确认购买单位和规格。','找到完整网址|先在浏览器打开分享短链，再复制跳转后的平台地址，粘贴进 CNShopper 搜索，让平台和商品保持正确对应。','检查购买单位|查看包装数量、起订量和规格对应价格。套装先确认显示价格包含什么，再看所选数量是否满足起订要求。','确认规格|同时参考卖家图片和规格文字。翻译含糊时保留卖家原文，付款前用卖家页对照代购订单预览。'], ['converter','order']),
guide('tracking-and-customs', ['CNShopper parcel tracking and customs','Read tracking at the right stage and keep shipment records available.','Separate item delivery from parcel tracking|Seller-to-warehouse delivery belongs to the purchase order. International tracking belongs to the parcel created after warehouse processing. Keep both identifiers when asking for help.','Check the latest official scan|Use the carrier and parcel tracking information shown in your account. Read the timestamp, status and location together. Customs processing and carrier handoffs can create gaps between scans.','Prepare for follow-up|If the carrier requests recipient details or documents, check the request against the official tracking page. Keep the shipping confirmation, parcel contents and receipts accessible, and follow the destination’s requirements.'], ['CNShopper 包裹追踪与海关','区分物流阶段，准备可查的运输记录。','区分国内与国际物流|卖家发到仓库的物流属于采购订单。仓库处理后创建的包裹才有国际追踪信息。联系支持时保留两个编号。','检查最新官方扫描|使用账号显示的承运商和追踪信息，把时间、状态和地点一起看。海关处理或承运商交接可能造成扫描间隔。','准备补充材料|承运商要求收件信息或材料时，从官方追踪渠道核实。准备好寄送确认、内件清单和账单，并按目的地要求处理。'], ['delivery','order']),
guide('returns-after-sales', ['CNShopper returns: report a warehouse issue','Document the issue and verify the seller’s terms before international dispatch.','Compare the received item|Identify the mismatch using your order selection and the warehouse photos. Save clear evidence with the order ID, especially for a wrong size label, color or missing component.','Confirm the available remedy|Use the official support options while the item is still in the warehouse. Ask about the seller’s return or exchange conditions, applicable dates and any domestic return cost.','Keep a record of the outcome|Save the service request and any refund or exchange confirmation. For replacements, compare the new warehouse photos with the order before adding the item to an international parcel.'], ['CNShopper 退换货：如何报告入库问题','国际发货前记录问题，并核对卖家退换条件。','比对实际收货|用订单规格和仓库照片定位差异。保存清晰照片和订单号，尤其是尺码标签错误、颜色错误或部件缺失时。','确认可用处理方式|商品还在仓库时通过官方客服处理。询问卖家退换条件、适用期限及可能的国内退运费。','保存处理结果|留存服务单以及退款或换货确认。换货商品再次入库后，核对新的验货图再加入国际包裹。'], ['faq','order'])
];
export const faq = [
['find-product','How do I find a product?','Search by name or category. Open the matching CNFansSP result to confirm its seller link.','怎么找商品？','按名称或分类搜索，打开 CNFansSP 的对应结果核对卖家链接。','catalog'],
['sample-id','Which ID identifies Jersey-60?','The Weidian item ID is 7632511460. CNFansSP uses 6667 in its own detail URL.','Jersey-60 的商品 ID 是多少？','微店商品 ID 为 7632511460，CNFansSP 详情页使用编号 6667。','item'],
['buy-link','How do I open a Weidian link in CNShopper?','Paste the full seller URL into CNShopper search. Check the variant after it imports.','如何在 CNShopper 打开微店链接？','将卖家完整网址粘贴进 CNShopper 搜索框，导入后核对规格。','order'],
['categories','Where do category links go?','They open the corresponding category on CNFansSP.','分类链接去哪里？','打开 CNFansSP 的对应分类。','catalog'],
['source-photo','Where do catalog photos come from?','Product cards use the image address listed by CNFansSP.','目录图片来自哪里？','商品卡片使用 CNFansSP 提供的图片地址。','catalog'],
['price','Which price should I check before paying?','Check the current amount for the selected variant in the order preview.','付款前应该看哪个价格？','查看订单预览中所选规格对应的当前金额。','order'],
['marketplaces','Which marketplace links can I paste?','CNShopper documents support for marketplaces including Taobao, 1688 and Weidian.','可以粘贴哪些平台链接？','CNShopper 文档列出的平台包括淘宝、1688 和微店。','faq'],
['share-link','Why does a share link fail to import?','Open it first and copy the complete seller listing URL after the redirect.','为什么分享链接导入失败？','先打开分享链接，再复制跳转后显示的完整卖家商品地址。','converter'],
['size','How should I confirm a size?','Compare the seller’s measurement chart with a similar garment you own. Match the unit and the measurement points.','怎样确认尺码？','用相似衣物对比卖家的尺码表，核对测量位置和单位。','order'],
['multiple','Can I buy from several sellers?','Yes. Track the orders individually because sellers may deliver to the warehouse on different dates.','可以从多个卖家购买吗？','可以。不同卖家可能在不同日期入库，请分别追踪订单。','faq'],
['notes','Where can I specify a detail missing from the options?','Add a clear order note and retain the exact seller wording where it helps identify the variant.','选项中没有的细节在哪里说明？','填写明确的订单备注，必要时保留卖家的规格原文。','order'],
['payment','Why are there two payments?','CNShopper describes one payment for buying the item and a later payment for international shipping.','为什么要付两次款？','CNShopper 说明第一笔用于采购商品，后续一笔用于国际运输。','payment'],
['shipping-cost','When is the shipping amount available?','Review the charge shown after the package has been measured and you select an available route.','何时能看到运费？','包裹测量后选择适用线路，查看该线路显示的费用。','order'],
['bulky','Can parcel size affect shipping cost?','Yes. Check whether the selected route uses dimensional weight and review its limits.','包裹尺寸会影响运费吗？','会。查看所选线路是否按体积重量计费，并确认尺寸限制。','delivery'],
['qc','When can I see QC photos?','Check the warehouse order after arrival and processing for any available inspection photos.','什么时候能看到 QC 照片？','商品入库并处理后，在仓库订单查看可用验货图。','faq'],
['qc-issue','What if the QC photos show an issue?','Save the photos and your order number, then contact support before submitting the international parcel.','验货图发现问题怎么办？','保存照片和订单号，在提交国际包裹前联系支持。','faq'],
['consolidate','Can several items go into one parcel?','CNShopper supports consolidation. Check eligibility and route limits for the items you select.','多件商品可以合包吗？','CNShopper 提供合包服务。勾选内件前检查适用条件和线路限制。','faq'],
['storage','How should I check warehouse storage time?','Review the deadline shown for each item when planning which orders to consolidate.','怎样检查仓储时间？','安排合包时查看每件仓库商品显示的存放期限。','faq'],
['restricted','How can I check if an item can ship?','Review destination and route restrictions, and confirm uncertain items with CNShopper before ordering.','怎样确认商品能否寄送？','查看目的地和线路限制，有疑问时在下单前向 CNShopper 确认。','faq'],
['tracking','Where do I find international tracking?','Open the international parcel record and use the tracking number displayed there.','在哪里查国际物流？','打开国际包裹记录，使用其中显示的物流单号。','delivery'],
['delivery-time','Is a delivery date guaranteed?','Delivery timing is an estimate and can be affected by carrier operations and customs.','送达日期是确定的吗？','页面显示的是预计时效，承运和海关处理都可能影响送达时间。','delivery'],
['returns','How do I check return options?','Contact official support with the item, order number and evidence. Ask which seller terms and dates apply.','怎样确认退换货选项？','带上商品信息、订单号和证据联系官方客服，询问适用的卖家条款和期限。','faq'],
['registration','Where do I create an account?','Use the CNShopper registration button at the top of the catalog.','在哪里注册？','点击目录顶部的 CNShopper 注册按钮。','order'],
['customs','What should I keep for customs follow-up?','Keep the parcel and carrier details, item list and receipts, and check destination requirements.','海关跟进时应保留什么？','保留包裹及承运信息、内件清单和账单，并查看目的地要求。','delivery']
];
