const official = 'https://rizzitgo.com/how-it-work/';
const catalog = 'https://www.cnfanssp.com/';
const detail = catalog + 'AllProducts/6667.html';
const api = 'https://docs.rizzitgo.com/guide/en';
const freight = 'https://rizzitgo.com/freight-calculator/';
const competitor = 'https://ssfinds.com/rizzitgo-spreadsheet';

export const guides = [
 ['rizzitgo-spreadsheet','RizzitGO Spreadsheet: find the exact product','RizzitGO 商品清单：如何找到同一件商品',catalog,
 'Search CNFansSP by the product name or a short category term. Try Jersey, then use the Jersey category to see listings that might not share identical titles.|Open the product card and record the marketplace link, seller item number and a recognizable photo. A catalog page number is useful for returning to CNFansSP.|For Jersey-60, compare the CNFansSP detail ending in 6667.html with Weidian item 7632511460. Save both references so you can identify the correct listing before paying.',
 '在 CNFansSP 用商品名或简短分类词搜索，例如 Jersey。也可以直接打开球衣分类，查看名称不同但属于同类的商品。|打开商品卡片，记录卖家链接、平台商品号及可用于对照的图片。主站详情页编号可用于返回目录。|以 Jersey-60 为例，主站详情页是 6667.html，微店商品号是 7632511460。下单前用这两个入口核对同一件商品。'],
 ['weidian-link','RizzitGO Weidian links: check the item ID','RizzitGO 微店链接：核对商品号',api,
 'Open the original seller link and locate itemID in the address. Keep the complete link for pasting into the RizzitGO search field.|RizzitGO identifies Weidian with source=3. The example uses goodsId=7632511460. Confirm seller photos and the variant before using the order controls.|If the direct link fails, paste the original seller URL. A listing that still fails to load may need to be checked with RizzitGO support.',
 '从原始卖家网址找出 itemID，保留完整链接以便粘贴到 RizzitGO 搜索框。|RizzitGO 以 source=3 标记微店，示例 goodsId 是 7632511460。进入下单流程前核对卖家图片和规格。|直购链接打不开时，改用原始卖家网址搜索。仍无法载入时，可请 RizzitGO 客服确认。'],
 ['taobao-1688','How to import Taobao, Tmall and 1688 links','如何导入淘宝、天猫和 1688 链接',official,
 'Start with the marketplace item page. If a share link redirects, open it and copy the final product page address so the platform can identify the item.|Paste the complete link into RizzitGO search. The official source codes distinguish Taobao/Tmall from 1688. Check selected options after import.|Compare the order quantity and per-unit price. On wholesale listings, confirm any minimum quantity shown before submitting the order.',
 '先打开原平台商品页。分享短链发生跳转时，可复制最终详情页的网址供平台识别。|把完整链接粘贴到 RizzitGO 搜索框。官方来源编号区分淘宝／天猫和 1688，导入后要核对所选规格。|比较下单件数与单价。对于批发商品，提交订单前查看商品标明的最低起订量。'],
 ['first-order','How to buy on RizzitGO: first order walkthrough','RizzitGO 首单教程',official,
 'Create an account at the official site and open the seller listing through search. Choose the variant and quantity and record the options you intended to order.|Review item costs and any local delivery charges before checkout. Save the resulting order number for warehouse and support conversations.|After warehouse arrival, review the photos and select the stored items for shipment. Compare routes for the actual destination before paying for the parcel.',
 '进入官网注册，搜索卖家商品，选择规格和件数，留下所选规格的记录。|结账前查看商品金额和页面显示的中国境内运费，保留订单号供仓库或客服核查。|商品入库后先看照片，再勾选需要发货的商品。按实际目的地比较线路后再支付包裹运费。'],
 ['qc-photos','RizzitGO QC photos: what to check','RizzitGO QC 照片核对指南',competitor,
 'Use seller photos to record the expected color and details. If you have reference QC pictures, compare the same variant and view angle.|For your warehouse order, check labels, item count, visible marks and seams. Compare a measured length only when the photo clearly shows the start and end of the tape.|Keep the order number and the relevant photo when querying a mismatch. Check available support options before submitting the parcel.',
 '先用卖家照片记录预期颜色和细节。查看参考 QC 时，尽量对照同规格、同角度的照片。|查看自己的入库照片时，检查标签、数量、明显痕迹和缝线。尺子起点和终点都清晰时再对照长度。|发现不符时，保存订单号和相关照片，在提交包裹前查看客服处理选项。'],
 ['shipping-calculator','RizzitGO shipping calculator: estimate freight','RizzitGO 运费计算器使用指南',freight,
 'Select your destination and choose the estimate flow for items already stored or items you plan to buy.|Compare candidate routes using the same destination and parcel inputs. Allow room for weight and size differences after packaging.|Recheck rates and restrictions when submitting the actual parcel. Keep the calculator estimate separate from the amount you ultimately pay.',
 '输入实际目的地，并按商品是否已入库选择相应的估算入口。|比较线路时，保持目的地和包裹参数一致，并给打包后的重量和尺寸变化留余量。|提交实际包裹时重新核对线路价格和限制，记录预估价和最终实付金额。'],
 ['parcel-packing','RizzitGO parcel packing and consolidation','RizzitGO 合包与包装选择',official,
 'List the items you want to send together after each has arrived and been reviewed. Keep any item with an unresolved QC question out of that parcel.|When reviewing packaging options, decide whether protective packaging or reducing parcel volume matters more for the items you selected.|Review the final parcel inputs and eligible routes before submitting. Keep a record of the selected items for checking the delivery.',
 '在商品全部入库并检查后，列出需要一起寄送的商品。仍有 QC 疑问的商品可暂缓加入。|比较包装选项时，按商品特性权衡保护程度与包裹体积。|提交前核对最终包裹参数和可用线路，并记录包裹内的商品，方便到货时确认。'],
 ['parcel-tracking','RizzitGO tracking: order status and parcel status','RizzitGO 物流追踪：商品订单与包裹',official,
 'Keep your seller order number and outbound parcel identifier accessible. The order history helps locate the item before it is dispatched internationally.|After shipment, use the tracking number and carrier listed for that parcel. Record the last scan and its date if movement appears delayed.|When asking support for an update, include the parcel identifier and last scan so they can locate the correct shipment.',
 '保存商品订单号和出库包裹号。国际包裹发出前，可以先用商品订单查询进度。|出库后使用包裹显示的承运商和运单号查询。长时间没有新记录时，记下最近一条物流状态和日期。|联系支持时提供包裹号及最近一条扫描记录，便于查询对应货件。'],
 ['coupons','RizzitGO coupons: check the terms before checkout','RizzitGO 优惠券：结账前核对条件',competitor,
 'If you registered through a promotion, check your account for any available coupons and their terms. Record the expiry date and qualifying minimum if shown.|Check whether the particular offer applies to items or international freight. Compare the final amount after applying a coupon rather than relying on its headline value.|If checkout does not apply an offer, check the eligibility shown by the platform or ask support about that specific coupon.',
 '通过活动注册后，在账户内查看实际可用的优惠券和使用条件，并记录有效期和页面标明的使用门槛。|核对优惠对象是商品金额还是国际运费，以结账时折扣后的金额为准。|结账未能使用优惠时，核对平台展示的资格条件，也可向客服询问该券的具体规则。'],
 ['qc-issue','RizzitGO returns and QC issues: what to send support','RizzitGO 退换货与 QC 问题：如何提供证据',official,
 'Before shipping, compare the received item against the selected size, color and quantity. Save the selected variant and the original seller link.|Send support the order number, a short description and a photo that makes the problem clear. Ask which options apply to this seller and order before confirming the parcel.|If the issue is discovered after delivery, keep the parcel label and photos of the packaging and item so support can identify the shipment.',
 '发货前，把入库实物与所选尺码、颜色和数量对照，保留所选规格和原卖家链接。|向客服提供订单号、简短问题描述和能看清问题的照片。在确认包裹前，询问该卖家和订单可用的处理方式。|签收后才发现问题时，保留包裹面单、外包装和商品照片，便于客服定位货件。']
];

export const faqs = [
 ['Where does the catalog come from?','商品目录来自哪里？','CNFansSP supplies the listings, categories and images.','商品、分类和图片来自 CNFansSP。',catalog],
 ['Where does search open?','搜索会打开哪里？','The search form sends your keyword to CNFansSP.','搜索框会把关键词发送给 CNFansSP。',catalog+'search.html?channelid=2&keywords=Jersey'],
 ['Can I browse by category?','可以按分类浏览吗？','Open a category to view the matching CNFansSP page.','点分类会进入 CNFansSP 对应页面。',catalog+'Jersey/'],
 ['Where is the product detail?','商品详情在哪里？','Select a product image or title to open its CNFansSP detail.','点商品图片或标题进入 CNFansSP 详情。',detail],
 ['What is the Jersey-60 item ID?','Jersey-60 的商品号是什么？','The Weidian item ID is 7632511460. CNFansSP lists it under page 6667.','微店商品号为 7632511460，主站详情页编号为 6667。',detail],
 ['What does source=3 mean?','source=3 是什么意思？','RizzitGO uses source 3 for Weidian.','RizzitGO 用来源编号 3 表示微店。',api],
 ['Where can I sign up?','在哪里注册？','Open the RizzitGO website to create your account.','进入 RizzitGO 官网注册。','https://rizzitgo.com/'],
 ['What if a buy link does not load?','购买链接打不开怎么办？','Paste the original marketplace product link into RizzitGO search.','把原平台商品链接粘贴到 RizzitGO 搜索框。',official],
 ['Can I use a Taobao link?','能用淘宝链接吗？','RizzitGO accepts original Taobao product links in search.','可以在 RizzitGO 搜索框粘贴淘宝商品原链接。',official],
 ['Can I use a 1688 link?','能用 1688 链接吗？','Paste the 1688 detail URL and verify the unit price and quantity.','粘贴 1688 详情网址后核对单价和件数。',official],
 ['How do I check the variant?','如何确认商品规格？','Compare the selected color, size and quantity with the seller page.','把所选颜色、尺码和数量与原卖家页面对照。',official],
 ['When can I check warehouse QC?','什么时候看仓库 QC？','Check the warehouse order after the item is received and inspected.','商品入库并质检后，在仓库订单里查看。',official],
 ['Do reference photos show my order?','参考 QC 是我的商品照片吗？','Use your own warehouse QC photos to verify your order.','请用自己仓库订单里的 QC 照片核实实物。',competitor],
 ['Does the catalog price include shipping?','目录标价包含运费吗？','Check product and freight charges at the corresponding RizzitGO checkout steps.','分别以 RizzitGO 商品付款和包裹运费页面的金额为准。',official],
 ['How can I estimate freight?','怎么估算运费？','Open the freight calculator and enter your destination and parcel details.','打开运费计算器，填写目的地和包裹参数。',freight],
 ['Is an estimate the final freight charge?','预估运费就是最终实付吗？','Check the final freight amount after the parcel details are confirmed.','包裹参数确定后，查看最终应付运费。',freight],
 ['Can I send multiple items together?','能把多件商品一起寄吗？','Select the stored items you want to include when creating a parcel.','创建包裹时选择想要一起寄送的已入库商品。',official],
 ['Where do I look for packaging options?','在哪里看包装选项？','Check available services in the RizzitGO warehouse when preparing shipment.','准备发货时，在 RizzitGO 仓库查看可用服务。',official],
 ['How do I track my parcel?','怎样查询包裹物流？','Use the carrier and tracking number shown for the outbound parcel.','用出库包裹显示的承运商和运单号查询。',official],
 ['What if QC shows a mismatch?','QC 发现商品不符怎么办？','Save the order details and photos, then contact RizzitGO before sending the parcel.','保存订单详情和图片，在寄出包裹前联系 RizzitGO。',official],
 ['Where can I check coupon eligibility?','在哪看优惠券使用条件？','Check offers and terms in your RizzitGO account and at checkout.','在 RizzitGO 账户和结账页面查看可用优惠和条件。',competitor],
 ['Does switching language translate product titles?','切换语言会翻译商品名吗？','The interface changes language. Catalog names come directly from CNFansSP.','切换语言会更新界面，商品名沿用 CNFansSP 原文。',catalog]
];
