const main = ['CNFansSP · Jersey-60','https://www.cnfanssp.com/AllProducts/6667.html'];
const catalog = ['CNFansSP · All Products','https://www.cnfanssp.com/AllProducts/'];
const order = ['VigorBuy Findsheets · How to Buy','https://vigorbuyfindsheet.com/guides/how-to-buy/'];
const questions = ['VigorBuy Findsheets · Ordering, QC, shipping and returns','https://vigorbuyfindsheet.com/faq/'];
const shipping = ['VigorBuy · Shipping estimator','https://vigorbuy.com/estimation'];
const support = ['VigorBuy · Help Center','https://vigorbuy.com/help-center'];

export const guides = [
{
  slug:'vigorbuy-spreadsheet',
  keyword:'VigorBuy spreadsheet',
  title:['VigorBuy Spreadsheet: Build a Shortlist You Can Verify','VigorBuy 商品清单：如何筛出可核对的商品'],
  summary:['Move from broad catalog searches to a saved seller link and exact variant.','从目录搜索开始，保存可核对的卖家链接和具体规格。'],
  sections:[
    ['Start with a category','先选择分类','Use search when you already have a useful name, such as “Jersey.” Use a category when you are comparing several styles. Open two or three plausible listings in separate tabs and keep a note of the catalog title, seller URL and seller item ID. Use the detail page’s outbound seller link if search results have repeated titles.','已经知道名称时，可搜索“Jersey”等短词。想比较多个款式时，从分类开始，打开两三个可能的详情页，记下目录名称、卖家网址和商品 ID。遇到重名商品，优先看详情页里的卖家链接。'],
    ['Check the source listing','核对卖家页面','For Jersey-60, CNFansSP uses page 6667, while the Weidian listing is 7632511460. Save the seller ID alongside the color and size you saw. For a listing with several prices, record the price of the specific option after selecting it. Also record when you checked so you can tell whether a change happened later.','Jersey-60 在 CNFansSP 的页面编号是 6667，微店商品 ID 是 7632511460。把卖家 ID 和看到的颜色、尺码一起保存。多个规格价格不同时，选择规格后再记下报价，并标注核对时间。'],
    ['Recheck before ordering','下单前复查','Open the saved seller URL or paste it into VigorBuy. Compare the variant photo, option name and stock status with your shortlist. If a listing has been replaced, verify all three again before using the new link. Include item price, domestic delivery and the separate international estimate in your comparison.','打开保存的卖家网址，或粘贴到 VigorBuy，逐项核对规格图片、选项名称和库存。链接发生换款时，用新链接重新核对三项。比较预算时记录货款、国内配送及单独的国际运费预估。'],
  ],
  sources:[catalog,main,['SSFinds · VigorBuy Spreadsheet','https://ssfinds.com/vigorbuy-spreadsheet']],
},
{
  slug:'vigorbuy-weidian-link',
  keyword:'VigorBuy Weidian link',
  title:['VigorBuy Weidian Links: Match the Item Before You Buy','VigorBuy 微店链接：下单前核对商品编号'],
  summary:['Use the seller’s item ID to confirm that the catalog and agent open the same listing.','用卖家商品 ID 核对目录、原商品与代购页。'],
  sections:[
    ['Copy the complete seller link','复制完整卖家链接','Open the original Weidian listing from the CNFansSP detail. Look for the number after itemID in the expanded address. Jersey-60 has itemID=7632511460. A shortened share address may need to open first so you can copy the full listing URL from the address bar.','从 CNFansSP 详情打开微店原商品，查看展开后的网址中 itemID 后面的数字。Jersey-60 是 7632511460。遇到短分享网址，先打开，再从地址栏复制完整链接。'],
    ['Preserve the marketplace identifier','保留平台标识','The VigorBuy direct path for this Weidian example is /product/2/7632511460. If you are unsure about the platform, use VigorBuy’s search box and paste the original link. A bare number or the internal catalog page number does not carry enough information to choose the source marketplace.','这个微店示例的 VigorBuy 直达路径是 /product/2/7632511460。无法判断来源平台时，把原始商品网址完整粘贴到 VigorBuy 搜索框。只用数字或目录编号无法确认来源平台。'],
    ['Compare the imported options','核对导入后的规格','Compare seller name, cover photo and the options offered on the imported page. If the default image changes when you pick a variant, use the selected variant for your comparison. If the seller URL works but importing fails, keep the full URL and ask VigorBuy to check the listing.','比较卖家、封面和导入页提供的规格。选规格时默认图发生变化，应以选中规格为准。原网址能打开但导入失败时，保留完整网址并联系 VigorBuy 核查。'],
  ],
  sources:[main,order,['VigorBuy with QC · Marketplace paths','https://vigorbuywithqc.com/about']],
},
{
  slug:'vigorbuy-qc-photos',
  keyword:'VigorBuy QC photos',
  title:['VigorBuy QC Photos: A Warehouse Inspection Checklist','VigorBuy 验货照片：仓库检查清单'],
  summary:['Review identity, condition and measurements before releasing a parcel.','包裹出库前核对商品、状态与尺寸。'],
  sections:[
    ['Match the item to the order','先把商品和订单对上','Check the seller ID and order line, then compare the received color, size tag and quantity. For a jersey, compare the front and back, the size tag, any ordered lettering, and the number placement. Use the seller gallery as a reference and the photos attached to your order as evidence of what arrived.','先核对卖家商品 ID 和订单行，再比较收到的颜色、尺码标签和数量。球衣可查正背面、尺码标、订购的文字及号码位置。卖家图用于参照，订单验货图用于确认实际到仓情况。'],
    ['Ask for the missing view','补拍可判断的角度','If a seam, accessory or measurement cannot be checked, describe the exact view you need. Write “a flat ruler photo across the chest, edge to edge” instead of “check the size.” If a shade looks different, ask for a view in neutral lighting before basing a support case on color alone.','无法检查接缝、配件或尺寸时，说明要哪个角度。可写“平铺，尺子从胸部一边量到另一边”。如果色调有差异，可请对方在中性光线下拍摄，再判断是否需要售后。'],
    ['Record the decision before dispatch','出库前记录处理结果','Keep a copy of any photos you use in a case. Include the order label, expected option and the one visible discrepancy in your message. Hold the affected item out of the parcel while support checks the order’s current return or exchange window.','保存用于售后的照片。留言中列出订单标识、预期选项和可见差异。客服核对退换期限时，先让有问题的商品留在仓库。'],
  ],
  sources:[questions,['VigorBuy with QC · QC photos and ordering','https://vigorbuywithqc.com/']],
},
{
  slug:'how-to-buy-on-vigorbuy',
  keyword:'how to buy on VigorBuy',
  title:['How to Buy on VigorBuy: From Seller Link to First Parcel','如何使用 VigorBuy：从卖家链接到第一票包裹'],
  summary:['Follow the order through variant selection, warehouse intake and parcel submission.','按顺序完成选规格、入仓检查和包裹提交。'],
  sections:[
    ['Save the listing and exact option','保存商品与具体规格','Start on CNFansSP and open the seller link. Copy the full listing URL and record the color, size and quantity you want. On VigorBuy, sign in or open the official signup page. Check the imported listing and option again before placing the order, especially if the seller reused similar photos across sizes.','从 CNFansSP 打开卖家链接。复制完整链接，记录颜色、尺码和数量。登录 VigorBuy，或通过官方注册页建立账户。提交订单前再核对导入商品和规格，尤其是多个尺码共用照片的时候。'],
    ['Separate the two shipping legs','分开两段运输','The first leg is from the seller to the warehouse in China. Save the order number so you can match it to the received item. Review the available inspection images and ask for more detail if a defect, measurement or missing part could change your decision. The parcel to your address is a separate decision.','第一段是卖家发往国内仓库。保留订单号以便在到仓后核对。查看可用的验货图片，涉及缺陷、尺寸或配件缺失时尽早补充证据。到你地址的国际包裹需要单独提交。'],
    ['Submit a parcel with confirmed details','按确认后的信息提交包裹','Select the warehouse items, confirm destination and compare eligible lines using packed measurements. Save the final quote and keep the parcel number for tracking. If you are waiting for support to resolve one item, leave it in the warehouse while you decide what to do with the rest.','选择要出库的商品，确认目的地，并用打包测量数据比较可用线路。保存最终报价和包裹号。某件商品仍在处理售后时，可先把它留仓，再决定如何寄出其他商品。'],
  ],
  sources:[order,['VigorBuy · Registration','https://vigorbuy.com/signUp'],shipping],
},
{
  slug:'vigorbuy-shipping-calculator',
  keyword:'VigorBuy shipping calculator',
  title:['VigorBuy Shipping Calculator: Compare Quotes on the Same Inputs','VigorBuy 运费计算器：用一致条件比较报价'],
  summary:['Compare eligible lines using the same destination, weight and box size.','以相同目的地、实重和箱规比较可用线路。'],
  sections:[
    ['Make a first estimate','先做粗算','Set the destination and enter the best available packed weight and box size. Treat the first quote as a budget estimate. An item weight taken from a seller listing may exclude the shipping carton, padding or other purchases going into the same parcel.','设置目的地并输入当前能拿到的打包重量和外箱尺寸。第一次报价用于估算预算。卖家标注的单件重量可能未包含外箱、填充材料或同包其他货品。'],
    ['Compare like for like','固定条件再比价','Write down the route, actual or dimensional weight basis, charge, which fees are included and any restrictions. For example, compare two quotes using the same 2 kg carton dimensions. Compare the combined bill for two parcels with the single-parcel price using the same items and service assumptions.','记下线路、实重或体积重计费规则、报价、包含的费用与限制。例如两条线路都用同一个 2 公斤外箱和相同尺寸询价。比较分包和合包时，要使用同一批货品与相近的服务条件。'],
    ['Use the actual warehouse measurements','换成仓库实际测量数据','Rerun the estimator after packing. If the final quote changes, compare the new dimensions, billed weight, selected services and discounts against the estimate before choosing a route. Save the quote for that parcel so the final bill can be checked against a specific set of inputs.','打包完成后重新估算。若正式报价变化，将新箱规、计费重量、附加服务及优惠逐项与上一版比较。保存该包裹报价，方便用具体条件核对最终账单。'],
  ],
  sources:[shipping,['VigorBuy Shipping Guide · Comparing estimates','https://vigorspreadsheet.com/vigorbuy-shipping-guide/']],
},
{
  slug:'vigorbuy-volumetric-weight',
  keyword:'VigorBuy volumetric weight',
  title:['VigorBuy Volumetric Weight: Read the Route’s Billing Rule','VigorBuy 体积重：如何读懂线路计费规则'],
  summary:['Work through a sample calculation and check rounding before comparing lines.','用示例计算体积重，并核对线路进位规则。'],
  sections:[
    ['Separate scale weight from box size','区分实重与外箱体积','Actual weight is what the packed box weighs. Volumetric weight represents how much space it occupies. A route may use the higher value or another billing rule. Read that line’s units and divisor before calculating anything, then check any minimum and rounding increment.','实重是打包后称出的重量，体积重反映占用空间。线路可能取二者中较高者，也可能采用其他规则。计算前查看该线路使用的单位、体积系数、起算重量与进位。'],
    ['Work a single example','算一个示例','If a line states a divisor of 6,000 in centimeters, a 40 × 30 × 25 cm carton gives 5 kg of dimensional weight. If the scale says 3 kg and the line takes the higher value, the base is 5 kg before rounding. With a divisor of 5,000 the same box gives 6 kg. These divisors are illustrative.','如果线路以厘米计并注明系数为 6,000，40 × 30 × 25 厘米的纸箱体积重为 5 公斤。实重为 3 公斤且线路取较大值时，进位前计费基础为 5 公斤。系数为 5,000 时则是 6 公斤。这两个系数仅用于演示。'],
    ['Compare packing options with the same items','用相同货品比较包装方案','Ask whether a smaller carton can protect the contents. Quote both with the actual weights and dimensions. A lower volume can help on a dimension-based route, while packaging removal may be a bad trade for a fragile item. Compare the final amount rather than the size reduction alone.','询问较小外箱能否提供足够保护，再用两套实际尺寸及重量报价。体积减小可能降低体积计费线路的费用，但易损物品去除包装可能得不偿失。用最终报价衡量。'],
  ],
  sources:[shipping,['Vigorbuy Shipping Research · Weight basis','https://spreadsheet-vigorbuy.com/vigorbuy-shipping']],
},
{
  slug:'vigorbuy-parcel-tracking',
  keyword:'VigorBuy parcel tracking',
  title:['VigorBuy Parcel Tracking: Identify the Right Shipping Leg','VigorBuy 包裹追踪：先确认是哪段运输'],
  summary:['Distinguish domestic seller tracking from the international parcel record.','区分卖家国内运单和国际包裹记录。'],
  sections:[
    ['Use the right identifier','先找对单号','When an item is on its way from the seller, use the domestic tracking number associated with that order. After the warehouse creates an international parcel, track that parcel using the number and route listed in the account. Save the agent’s parcel identifier as well in case support needs to find the booking.','卖家到仓库这一段用该订单对应的国内运单。仓库生成国际包裹后，再用账户上显示的国际单号和线路查询。同时保存代购的包裹编号，方便客服查找。'],
    ['Keep the most recent scan','保留最近一次扫描','Capture the last dated event, location and carrier name shown by the parcel record. A handoff can produce a second tracking number. Use the carrier named in that scan or in the parcel record to confirm the next stage. Save the last visible event before assuming a missing scan is a delivery problem.','记录最新事件的日期、地点和承运商。转交给下一家快递时可能生成第二个单号。用扫描或包裹记录中注明的承运商确认下一段状态，判断异常前先保存最后可见记录。'],
    ['Send a support request with enough detail','联系客服时一次给齐信息','For a delayed parcel, include destination, line, international number, booking identifier, last scan and date. If the carrier marks a failed delivery, include the exact status and check your address from the original parcel record. Ask for the next action and who owns it.','延误时提供目的地、线路、国际运单、包裹编号、最后扫描和日期。若承运商显示投递失败，附上确切状态并回查提交时的地址，问清下一步由谁处理。'],
  ],
  sources:[support,['VigorBuy World · Tracking and handoffs','https://vigorbuy.world/article/vigorbuy-shipping-guide']],
},
{
  slug:'vigorbuy-returns',
  keyword:'VigorBuy returns and refunds',
  title:['VigorBuy Returns and Refunds: Document a Warehouse Issue','VigorBuy 退货与退款：如何记录仓库异常'],
  summary:['Collect evidence, confirm the order’s return terms and follow the refund.','收集证据、确认订单适用条款，并核对退款流程。'],
  sections:[
    ['Document the discrepancy','记录可见差异','Keep the order number, the option you selected and the matching inspection photo. Be specific: “The order shows black XL, but the photographed label says L” gives support something concrete to verify. Save the seller option screenshot and a full item photo alongside the label detail.','保留订单号、所选规格及对应验货图。“订单是黑色 XL，验货标签是 L”比泛泛写错款更方便客服复核。保存卖家选项截图和商品整图，与标签近照一起提交。'],
    ['Check timing before adding the item to a parcel','合包前确认退换时间','Ask which return rules apply to the exact order, when the window starts, and whether domestic return postage or another charge applies. Leave the item out of the parcel until there is a decision. If an exchange is available, ask how the replacement will be matched to the same order.','核对该订单适用规则、退货起算时间，以及是否有国内退回运费或其他费用。确认处理方案前将商品留在仓库。如可换货，问清替换商品怎样与原订单对应。'],
    ['Follow the case record','按售后记录跟进','Save the support case number and check the refund destination, any deductions and the date it was recorded. For a partial refund, compare the item subtotal and any separately charged delivery fee. Ask for an itemized explanation if the amount shown differs from the case outcome.','保存售后编号，核对退款去向、扣除项目及退款记录日期。部分退款时，把货品小计和单独收取的配送费分开核对。记录金额有差异时请客服提供明细。'],
  ],
  sources:[support,questions],
},
{
  slug:'vigorbuy-size-chart',
  keyword:'VigorBuy size chart and sizing',
  title:['VigorBuy Sizing: Use Seller Charts and Warehouse Measurements','VigorBuy 尺码：结合卖家尺码表与到仓测量'],
  summary:['Use a garment you already own to compare seller sizing and inspection photos.','用自己的合身衣物对照尺码表和仓库测量图。'],
  sections:[
    ['Start from a garment that fits','用一件合身衣物当参照','Measure a similar garment on a flat surface. For a jersey, record chest width across the garment and body length from the measurement point used in the seller’s chart. For a different item type, match the reference garment to that item because fit allowances change with cut and material.','把一件类似且合身的衣物平放。球衣可记录平铺胸宽和衣长，并按卖家表格的测量起点量。其他类别则选同类别衣物作参照，因为版型和材质会改变适宜的余量。'],
    ['Confirm the chart’s units and method','核对尺码表单位及量法','A chart can use flat width, garment circumference or body circumference. An actual 54 cm flat chest width corresponds to roughly 108 cm around the garment when both sides are equal. Check whether the chart is for the exact model and note any tolerance stated by the seller before comparing sizes.','表格可能列平铺宽度、衣物围度或身体围度。两侧宽度相同时，54 厘米平铺胸宽约相当于 108 厘米衣物胸围。下单前核对表格对应的具体型号，以及卖家注明的误差。'],
    ['Read a warehouse measurement photo','看懂仓库测量图','If fit matters, request a photo with a ruler at the same reference points. Check both ends of the ruler, the displayed unit and whether the garment is stretched. If the measurement or label differs from the order, document both before confirming shipment.','对合身度有要求时，可按同一测量点请仓库拍尺子图。检查尺子两端、单位，以及衣物是否拉伸。实测或标签与订单不一致时，发货前分别记录。'],
  ],
  sources:[main,questions],
},
{
  slug:'vigorbuy-coupons',
  keyword:'VigorBuy coupon and signup',
  title:['VigorBuy Coupons: Compare the Final Amount You Pay','VigorBuy 优惠券：比较最终实付'],
  summary:['Check eligible charges, minimums and expiry before choosing an offer.','先核对适用费用、使用门槛与有效期。'],
  sections:[
    ['Find the offer in the official account','进入官方账户查看可用优惠','Open the official signup page when creating an account. After signing in, check the offers attached to your own account. Save the terms you see, including expiry, eligible routes and whether the discount applies to goods, freight or another charge.','通过官方注册页创建账户后，登录查看自己实际可用的优惠。记录有效期、适用线路和优惠作用于商品、运费或其他费用中的哪一项。'],
    ['Compare two totals for the same parcel','用同一包裹比较两个总价','Suppose one eligible shipping line costs 50 in your account currency and an offer reduces the displayed amount to 42. If another eligible route totals 39 without an offer, the smaller total is 39. Compare route restrictions, service and packing assumptions as well, since the two routes may suit different items.','假设某条线路原价 50，优惠后显示 42，另一条满足寄送条件的线路无券价是 39，那么较低的总价是 39。仍要一起对照线路限制、服务和包装条件，因为两条线路适用货品可能不同。'],
    ['Check the final charge at submission','提交时再看最终扣费','Confirm the offer is applied to the expected charge and that the change survives any packing or route edits. If the quote changes, rerun the comparison on the new packed dimensions. Keep the displayed total and order record if you need support to explain the charge.','确认优惠实际减在哪项费用，并在更换线路或包装后重新核对。如果打包报价变化，用新箱规重新比较。需要客服解释扣费时，保留页面总额和订单记录。'],
  ],
  sources:[['VigorBuy · Registration','https://vigorbuy.com/signUp'],['SSFinds · VigorBuy coupon topic','https://ssfinds.com/vigorbuy-spreadsheet'],shipping],
},
];
