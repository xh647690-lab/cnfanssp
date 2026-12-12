import { createHash } from 'node:crypto';

const official = 'https://www.bbdbuy.com';
const help = official + '/help?article=beginner-guide&cat=daigou-guide';
const source = {
  spreadsheet: [['Repsheet · BBDBuy Spreadsheet', 'https://repsheet.net/spreadsheet/bbdbuy'], ['CNFansSP', 'https://cnfanssp.com/AllProducts/']],
  order: [['BBDBUY · Beginner guide', help], ['BBDbuy Spreadsheet · Ordering guide', 'https://bbdbuy.net/guide/']],
  links: [['BBDBUY · Beginner guide', help], ['Weidian · 7632511460','https://weidian.com/item.html?itemID=7632511460'], ['Repsheet · BBDBuy Spreadsheet','https://repsheet.net/spreadsheet/bbdbuy']],
  fees: [['BBDbuy Spreadsheet · Fees', 'https://bbdbuy.net/fees/'], ['BBDBUY · Beginner guide', help]],
  shipping: [['BBDBUY · Estimation', official + '/estimation'], ['BBDBUY · Shipping restrictions', official + '/help?article=restrictions&cat=delivery'], ['BBDbuy Spreadsheet · Shipping', 'https://bbdbuy.net/shipping/']],
  qc: [['BBDbuy Spreadsheet · QC', 'https://bbdbuy.net/qc/'], ['BBDBUY · Beginner guide', help]],
  size: [['BBDbuy Spreadsheet · QC', 'https://bbdbuy.net/qc/'], ['Repsheet · BBDBuy Spreadsheet','https://repsheet.net/spreadsheet/bbdbuy']],
  warehouse: [['BBDBUY · Storage policy', official + '/help?article=storage-period&cat=after-sale'], ['BBDbuy Spreadsheet · Shipping', 'https://bbdbuy.net/shipping/']],
  returns: [['BBDBUY · Returns and refunds', official + '/help?article=return-refund&cat=daigou-guide'], ['BBDbuy Spreadsheet · Returns & support','https://bbdbuy.net/help/']],
  fulfillment: [['BBDBUY · Help Center', official + '/help'], ['BBDbuy Spreadsheet · Official tools','https://bbdbuy.net/tools/']],
};
const published = '2026-12-12';
const article = (slug, keyword, en, zh) => ({ slug, keyword, published, sources:source[slug], en, zh });
export const articles = [
article('spreadsheet','BBDBuy spreadsheet',[
'How to use a BBDBUY spreadsheet',
'Find a relevant listing, check its source and carry the correct seller link into BBDBUY.',
['Start with a useful query','Search the CNFansSP catalog with the product type first. For a jersey, start with “jersey” and add a size or cut only if the results are too broad. If a keyword is inconclusive, open the category page and compare several results. A short search usually gives you more options than a long title copied from a listing.'],
['Open the source listing','Use the catalog card to reach the CNFansSP detail page. Follow the original marketplace link, then confirm the seller, product photo and option you intend to order. A catalog row may reflect an earlier price or a different variation. Record the seller ID and the exact option together before moving on.'],
['Carry the link into BBDBUY','Sign in to BBDBUY and paste the complete marketplace URL into its product search. Compare the imported image, seller and variation with the source listing. Take a screenshot or write down the selection before checkout so you can compare it with your order record and, later, the warehouse photos.'],
['When a listing stops opening','Try the original seller URL. If the item is gone, find a current listing and repeat the checks. If the seller page works but the import fails, keep the link and ask BBDBUY support whether a manual order is possible.']
],[
'如何使用 BBDBUY 商品表','从主站搜索、核对卖家，再把正确链接交给 BBDBUY。',
['从简短的关键词开始','在 CNFansSP 先搜商品类型，例如 jersey。结果太多时再加尺码或版型，也可以打开球衣分类对照几条商品。'],
['打开主站详情','先打开商品卡片，再找原卖家链接。核对卖家、商品图片及选项，把卖家商品编号和你选的规格记在一起。目录价格可能对应旧记录或其他规格。'],
['在 BBDBUY 核对导入结果','登录 BBDBUY，粘贴完整原链接，核对图片、卖家和规格。付款前保存所选规格，之后可和订单详情及仓库照片对照。'],
['链接打不开时','先试原卖家地址。商品下架时找新链接重新核对，卖家页面能打开但平台导入失败时，带上原链接向 BBDBUY 咨询人工下单。']
]),
article('order','how to order on BBDBuy',[
'How to place your first BBDBUY order',
'Follow the order from the original seller link to warehouse inspection and international dispatch.',
['Check the cart before paying','Sign in on the official BBDBUY domain. Paste the seller URL and choose a size, color and quantity. Compare the selected variation with the original seller page, particularly when thumbnails are shared by several options. Record the item amount and any Chinese domestic freight shown in the order.'],
['Follow the order into the warehouse','Domestic shipping moves the goods from the seller to the warehouse. Watch the order status and keep the order number. Once it is marked Warehoused, open the inspection photos and verify the item against the options you paid for. Raise any discrepancy from the order while the product is still at the warehouse.'],
['Submit international shipping','Select the inspected items, enter your delivery address and compare the eligible routes. Review package services and the shipment estimate before paying. The platform can reconcile the shipping deposit after the parcel has been packed, weighed and measured.'],
['Keep both references','Save the product order number and the parcel number. They identify different things. Use the product order for buying or QC questions and the parcel record for dispatch or tracking.']
],[
'第一次在 BBDBUY 下单的流程','按商品订单、仓库验货、国际包裹三步走。',
['付款前核对购物车','登录 BBDBUY 官网，粘贴卖家链接后选尺码、颜色和数量。多个规格共用同一张图片时，对照原卖家页面，并记下商品金额和中国境内运费。'],
['关注商品入库','商品先由卖家寄往仓库。记录订单号，待状态变为 Warehoused 后打开验货照片，按已付款的规格核对，有差异尽早从商品订单发起咨询。'],
['提交国际包裹','勾选已验货商品，填写地址，比较可用线路及包装服务。国际运费预付款可能在打包称重、量尺寸后重新结算。'],
['保留两个编号','商品订单号用于下单和验货咨询，包裹号用于发货和物流跟踪。']
]),
article('links','BBDBuy Weidian link converter',[
'Open Weidian, Taobao and 1688 links in BBDBUY',
'Keep the marketplace and item identifier together when importing a product.',
['Copy the complete marketplace URL','Open the seller’s detail page and copy its address. A product ID is meaningful with its marketplace. Weidian item 7632511460, for example, appears in a URL with the itemID parameter. The CNFansSP details for this example use their own page number, 6667. Keep both references if you use the catalog to find it again.'],
['Check the BBDBUY handoff','The example direct link uses the path /goods/WEIDIAN/7632511460. It redirected to login during our public check. Once signed in, paste the full Weidian URL into BBDBUY’s search if the login flow does not return you to the product. Other marketplaces may use different structures, so import their full URLs rather than substituting an ID into the Weidian path.'],
['Verify the listing after import','Confirm the seller and variation from the original page. Use the mapped option in BBDBUY only after confirming the color, size and price. If the imported card appears blank, open the seller link again. A working link plus a failed import is an appropriate case for asking about a manual order.'],
['Keep evidence for support','Save the seller URL, the variation description and an example of what went wrong. Those three details help support identify a problem even if the shopping link has changed.']
],[
'在 BBDBUY 打开微店、淘宝和 1688 链接','导入商品时，保留来源平台和完整地址。',
['复制完整卖家链接','微店地址用 itemID 标识商品。本例的微店编号是 7632511460，CNFansSP 的详情编号是 6667。记录两个编号可以方便重新定位。'],
['核对跳转结果','示例路径为 /goods/WEIDIAN/7632511460，未登录时实测会跳到登录页。如果登录后未返回商品，直接把完整原地址粘贴到 BBDBUY。淘宝和 1688 建议同样用完整地址导入。'],
['确认导入的规格','在原卖家页核对颜色、尺码、价格和卖家。卖家链接能打开但平台导入失败时，可咨询人工下单。'],
['把问题说明白','提交咨询时附卖家地址、准确规格和错误信息，方便支持人员定位。']
]),
article('fees','BBDBuy fees and costs',[
'BBDBUY fees and costs to check before paying','Build a budget around the item order and the packed parcel.',
['Separate the two quotes','At the product stage, record the selected variation price and any seller-to-warehouse freight. The eventual international parcel has its own estimate. If buying from two sellers, domestic freight can appear on both orders even when you later ship one consolidated parcel. Keep a separate subtotal for each stage.'],
['Read charge names before choosing a method','Compare the product and domestic shipping amounts with the amounts in your checkout. For international shipping, open each available route estimate and note which handling services and packing extras are included. Select optional extras only after you understand what changes the total.'],
['Plan for reconciliation','A deposit can change when the packed box is weighed and measured. The same set of products can have different chargeable weight after packaging changes. Save the route, estimated total and final parcel details so you can see which input changed if the amounts differ.'],
['Use a repeatable budget','Write down the item total, domestic shipping, parcel estimate and any separately quoted services. For currency conversion use the rate and fees shown by your payment method at that moment.']
],[
'BBDBUY 付款前要核对哪些费用','分别记录商品订单和打包后包裹的费用。',
['把两笔报价分开','商品阶段记录所选规格价格和境内运费。同一国际包裹合寄多家卖家的商品时，各卖家的境内邮费仍可能分别收取。'],
['查看项目名称','逐条比较可用线路的运费估算、处理项目及可选包装服务，确认每个加项怎样改变总额。'],
['考虑打包后的差额','最终尺寸、重量或包装方式变化可能影响结算。保留原线路、预估金额和最终包裹规格，便于核对差额。'],
['做一份可复用预算','按商品、国内运费、国际包裹及额外服务记录，换汇以支付时显示的汇率和费用为准。']
]),
article('shipping','BBDBuy shipping calculator',[
'Using the BBDBUY shipping calculator','Compare actual weight, box dimensions and compatible shipping lines before choosing a route.',
['Enter parcel data','Choose your destination and enter the closest estimated packed weight and dimensions you have. An item’s own weight excludes the shipping box and protective material. For an early estimate, try a smaller and a larger box with the same contents to see how sensitive the figures are to packaging.'],
['Check how the line charges','Some lines consider volumetric weight, converting packed dimensions to a weight using the carrier’s divisor. As an illustration, 40 × 30 × 25 cm gives 5 kg at a divisor of 6,000. If the same box weighs 3 kg, a line using the greater of the two could charge on 5 kg before any rounding. Use the actual divisor and rounding shown for your line.'],
['Compare routes for the same parcel','Use the same dimensions and weight when comparing price, time and restrictions. Check the route accepts your item types and destination postal code before paying. Recheck after any material change such as adding reinforcement, removing a bulky retail box or splitting the order.'],
['Reconcile the final bill','Compare against the actual packing record once available. Check whether the new total reflects dimensions, route weight bands or selected extras, and use the parcel reference when asking about the difference.']
],[
'如何用 BBDBUY 运费计算器比较线路','先准备目的地、实重和箱子尺寸，再比较同一包裹的报价。',
['填入打包数据','商品本身的重量不含纸箱或保护材料。预估阶段可分别试较小和较大箱子，了解尺寸变化对报价的影响。'],
['了解体积重','假设某线路体积除数为 6,000，40 × 30 × 25 厘米会算出 5 千克。若实重 3 千克，按两者取高计费的线路可能以 5 千克计算，再应用本线路的进位规则。实际以线路说明为准。'],
['用同一组参数比较','对照价格、时效、物品限制和目的地邮编。加固、去掉零售盒或拆单后要重新估算。'],
['核对最终结算','打包后对照实际重量、尺寸、重量档位及附加服务。需要咨询时带上包裹编号。']
]),
article('qc','BBDBuy QC photos',[
'How to check BBDBUY QC photos before shipping','Use the warehouse photos to compare the item you ordered with the item that arrived.',
['Start with the order record','Open your own item photos from the warehouse order. Put the selected label, color and quantity beside the photos. For clothing, inspect the front, back and size tag. For shoes, match both size tags and look at each sole. Confirm which accessories were meant to be included.'],
['Check condition and scale','Zoom in on seams, zips, fasteners and exposed edges. Compare the photo ruler or any requested measurements with the size table, using the same units and measurement points. Lighting can shift color, so ask for a different angle or neutral lighting when a photo is ambiguous.'],
['Raise one specific discrepancy at a time','Send the affected image with the order reference and the expected option. If you need another photo, ask for the named detail, such as the inside size tag or zipper end. Ask about possible fees and the relevant after-sales deadline if you may request an exchange or return.'],
['Decide before packing','Review the evidence while the order is still at the warehouse. Existing public pictures can help you plan what to inspect. Your own order photos provide the direct evidence about the unit that would ship.']
],[
'发货前怎样看 BBDBUY QC 照片','用自己的入库照片逐项核对下单记录。',
['先核对已选规格','拿尺码、颜色、数量逐项对照。衣服要看正反面和尺码标，鞋子核对两只的标和外底，套装确认配件是否齐全。'],
['查看细节和尺寸','放大接缝、拉链、扣件及容易受损的边沿。若有量尺，按卖家尺码表相同的单位和测量点核对。颜色不清楚时可询问能否补拍。'],
['具体说明差异','用订单号、对应照片和预期规格指出问题。需要补拍时指出位置，例如内侧尺码标，同时核对售后时限及可能产生的费用。'],
['打包前决定','公开参考照片用于了解要检查什么，是否确认本单商品以你自己的入库照片为依据。']
]),
article('size','BBDBuy size chart',[
'Read a seller size chart before ordering through BBDBUY','Compare measurements from the seller of the exact item with a garment that fits.',
['Measure a piece you already wear','Lay a similar garment flat, align the seams and use a tape measure in centimeters. For a jersey, compare chest width across the front and length from the same shoulder point the seller uses. Record both values. A garment you actually wear provides a better baseline than a size label from another seller.'],
['Check whether the chart is flat or around the body','If a chart lists a flat width of 54 cm, doubling it gives approximately 108 cm around an unstretched garment. Apply that arithmetic only when the chart uses flat width. A 108 cm entry could already represent circumference. Ask the seller or BBDBUY support if the diagram or units are unclear.'],
['Use the exact listing and variant','A seller may use different size rows for another cut or model. Copy the chosen size and style label into your order notes when appropriate and keep a copy of the chart. If two sizes are close, compare both length and chest width to your reference garment.'],
['Verify at the warehouse','Check the size tag in your QC photos. If the number on the tag is ambiguous, request the specific flat measurement and compare it with your baseline before packing.']
],[
'用 BBDBUY 下单前怎样看卖家尺码表','拿合身衣物与当前卖家的测量方式逐项对照。',
['量一件合身同类衣物','将衣服平铺，量胸宽和衣长。球衣衣长应从与卖家示意图相同的位置量起，建议都用厘米记录。'],
['区分平铺宽和围度','平铺 54 厘米大约对应 108 厘米围度。尺码表如果已经是围度就直接比较，图示不清楚时先向卖家或平台确认。'],
['按具体商品和规格看表','不同款式可能用不同尺码表。保留你下单所用的尺码表和款号，两码接近时同时比较衣长与胸宽。'],
['入库后复查','先看尺码标。如标签有歧义，可以在打包前询问能否补量同一平铺位置。']
]),
article('warehouse','BBDBuy warehouse storage and consolidation',[
'BBDBUY warehouse storage and parcel consolidation','Plan a consolidation date around the earliest storage deadline and the actual parcel quote.',
['Track each item’s own deadline','Published guidance describes a free storage window starting when an item is marked Warehoused. Look up each date in your account and record the earliest deadline in the group. Waiting for one late seller can put a much earlier order close to its deadline. Review any extension terms before making that trade-off.'],
['Compare one parcel with two','List the inspected items and note which are bulky, fragile or subject to carrier restrictions. Compare one consolidated parcel with two compatible parcels. A larger box can alter the chargeable weight or route eligibility, so check measured dimensions and available routes for both cases.'],
['Confirm packing decisions','Choose packaging based on what needs protection. If a large retail box is optional, compare the shipping estimate with and without it before you request removal. Do a final count and confirm each warehouse item appears in the parcel list before submission.'],
['Keep the warehouse record','Save each order number together with the new parcel number. If an item is missing from the proposed parcel, check whether it is still being processed or held for after-sales before submitting the rest.']
],[
'BBDBUY 仓库存放与合箱指南','按最早到期的入库商品来安排合箱。',
['逐件记录到期日','平台说明免费存期从状态变为 Warehoused 起算。用账户逐件核对，记下这一批里最早到期的商品。等待迟到商品前先查延期条件。'],
['比较一箱和两箱','列出已验货商品，标记大件、易碎件和可能受限的物品。分别比较打成一箱或分两箱的计费重量及可选线路。'],
['确认包装操作','包装要能保护商品。零售盒可选时，先估算保留和去掉时的差价，提交前核对包裹里的商品数量。'],
['保留入库记录','把商品订单号和包裹号记在一起。如果某件未进入包裹，先看是否还在处理中或有售后请求。']
]),
article('returns','BBDBuy returns and refunds',[
'BBDBUY returns, exchanges and refunds before packing','Check seller eligibility and send the evidence from the affected order.',
['Start with the warehouse timestamp','Open the item order and check its Warehoused time. Published guides describe a five-day application window for eligible items. Check the current official rule and your specific seller’s policy before assuming the option is available. Modified, opened or customized products can have different eligibility.'],
['Document the discrepancy','Save the original description and the option you chose. Compare them to the QC photos and label the mismatch, such as ordered black versus a visibly blue item. Include the order number, affected quantity and the result you want. Clear evidence makes it easier to address a seller error or identify a simple preference change.'],
['Ask for a quote and timing','Return freight, any initial domestic shipping, service fees and replacement freight can affect the net amount. Ask support which costs apply and when the seller must approve the return. Keep the item out of the outgoing international parcel while the matter is unresolved.'],
['Confirm the outcome','Save the approval, refund amount or replacement reference in the same order record. For an exchange, review the replacement’s warehouse photos using the original checklist before submitting it for shipping.']
],[
'BBDBUY 打包前的退换货与退款','先核实卖家是否支持，再从商品订单提交证据。',
['从入库时间开始核对','查看商品变为 Warehoused 的时间。公开指南描述了符合条件的商品可在五天内申请，具体规则以官方页面和卖家政策为准。定制、拆封等商品可能受限。'],
['写清差异','保存卖家原描述和所选规格。注明发生差异的数量、对应验货图片及希望的结果，例如下单黑色，收到明显蓝色。'],
['核对费用及处理时间','咨询哪些境内运费、退回费用、服务费和换货运费适用，以及何时需要卖家确认。问题未结束前先别把这件商品打入国际包裹。'],
['核对处理结果','保留批准记录、退款金额或换货单号。换货到仓后重新检查验货照片。']
]),
article('fulfillment','BBDBuy custom order and forwarding',[
'BBDBUY custom order or forwarding: which flow fits?','Choose the correct workflow based on who will pay the seller and send the item to the warehouse.',
['Try ordinary product import first','If BBDBUY can import the original Taobao, Weidian or 1688 link, use that route and verify the displayed seller and options. If the seller page still works but BBDBUY cannot import the listing, ask whether a custom order is supported. Provide the full link, exact variation and quantity so the buying team can identify the item.'],
['Use forwarding for an order you placed','If you pay the seller directly, look up the warehouse receiving address and account instructions inside your own BBDBUY account before giving any forwarding address to the seller. Keep the domestic carrier and tracking number for the forwarding record. An address copied from another shopper could identify a different account.'],
['Keep responsibility clear','Write down who pays the seller, who checks the received item and what service fees were quoted. When the parcel reaches the warehouse, confirm the received item matches your original order and note any follow-up deadlines. Ask support about the correct flow before placing a second order.'],
['Continue from the warehouse','Once you have verified the item and all receiving details, use the parcel workflow to review eligible shipping lines and estimated freight. Keep the purchase or forwarding reference alongside the new parcel number.']
],[
'BBDBUY 人工下单与转运怎么选','先确认由谁付款、由谁把货寄到仓库。',
['先尝试普通导入','如果能正常导入淘宝、微店或 1688 的商品，先核对卖家和规格。卖家链接正常但导入失败时，带完整地址、准确规格和数量询问人工下单。'],
['已向卖家付款则看转运','在自己的 BBDBUY 账户查看仓库地址和收货指引，再把对应信息交给卖家。保留境内快递公司和单号，便于填入转运记录。'],
['讲清每方负责的环节','记录谁向卖家付款、谁检查到货、报价里有哪些服务费。到仓后确认商品与订单一致，记下后续处理期限。'],
['从仓库继续发货','确认收货记录后，在包裹流程查看可用国际线路和估算运费，并把购买或转运编号与新包裹号一起保存。']
]),
];

const faq = (id, en, zh) => ({id,en,zh,published});
export const faqGroups = [
[
faq('search',['How do I search the catalog?','Enter a product type or name in the search box. The corresponding result opens on CNFansSP.'],['怎样搜索商品？','输入商品类型或名称，提交后会打开 CNFansSP 对应的搜索结果。']),
faq('details',['Where do product cards open?','They open the matching CNFansSP detail page. Follow the source seller link there to confirm the listing and option.'],['商品卡片会打开哪里？','会打开 CNFansSP 对应详情页，可以从那里找到原卖家链接并核对规格。']),
faq('sample',['How do I open the example item?','Use the purchase link for Weidian item 7632511460. If you reach the BBDBUY login screen, sign in and paste the complete Weidian link into BBDBUY if needed.'],['怎样打开示例商品？','通过购买入口打开微店商品 7632511460。如果跳到登录页，登录后可粘贴完整微店链接重新打开。']),
faq('data-source',['Where do product images and prices come from?','They are read from CNFansSP when available. Confirm the current option and amount at the seller or BBDBUY checkout.'],['商品图片和价格来自哪里？','可用时直接读取 CNFansSP 的商品和图片，实际规格和金额以卖家页面或 BBDBUY 结算页为准。']),
faq('two-ids',['Why does the example item have two IDs?','6667 identifies its CNFansSP detail page. 7632511460 identifies the same listing at the Weidian seller URL.'],['为什么示例商品有两个编号？','6667 是 CNFansSP 的详情页编号，7632511460 是原卖家微店商品编号。']),
faq('broken-catalog',['What should I do if the catalog will not load?','Retry the CNFansSP request, or try the matching source page directly. The catalog will show products when CNFansSP returns valid records.'],['商品目录加载失败怎么办？','可以重试 CNFansSP 请求，也可以直接打开主站对应页面。主站返回有效数据后目录就会显示商品。']),
],
[
faq('register',['Where do I register?','Use the Register button to open the BBDBUY registration page.'],['在哪里注册？','点击顶部注册按钮进入 BBDBUY 官方注册页。']),
faq('seller-links',['What kind of seller links can I paste?','Use the full product URL from Weidian, Taobao or 1688. Confirm the listing identity and options after import.'],['可以粘贴哪些卖家链接？','可使用微店、淘宝或 1688 的完整商品地址，导入后再核对商品和规格。']),
faq('short-links',['What if I only have a short link?','Open the short link first, then copy the actual seller product page if the import does not recognize it.'],['只有短链接怎么办？','先打开短链接，若无法识别，再复制它跳转到的原卖家商品地址。']),
faq('variants',['How do I check color and size?','Select the exact variation in BBDBUY and compare it with the seller’s chart and your own measurements.'],['怎样核对颜色和尺码？','在 BBDBUY 选择准确的规格，对照原卖家尺码表和自己的实测尺寸。']),
faq('custom-order',['When should I ask about a custom order?','Ask about it if the seller page works but BBDBUY cannot import it. Include the full URL, option and quantity.'],['何时使用人工下单？','卖家页面能打开但 BBDBUY 无法导入时，可以附完整链接、规格和数量咨询人工下单。']),
faq('forwarding',['When is forwarding appropriate?','Use it if you bought the item yourself and want the seller to send it to the warehouse address shown in your BBDBUY account.'],['什么时候用转运？','自己向卖家买好了商品，需要卖家把货寄到 BBDBUY 账户提供的仓库地址时使用。']),
],
[
faq('photo-location',['Where are my QC photos?','Look in the relevant BBDBUY item or warehouse record after it is received and inspected.'],['在哪里看我的 QC 照片？','入库验货完成后，在相应的 BBDBUY 商品订单或仓库记录中查看。']),
faq('photo-check',['What should I inspect in QC photos?','Check the ordered size, color, visible condition and included accessories against the listing and your order.'],['QC 照片应该看什么？','对照订单和卖家页面核对尺码、颜色、外观、可见瑕疵及随附配件。']),
faq('extra-photos',['Can I request extra photos or measurements?','Ask support for a specific angle or measurement and check whether its current service has a charge.'],['可以补拍或要求量尺寸吗？','可以向客服说明需要的角度或测量点，并核对这项服务是否收费。']),
faq('qc-issue',['What if I see a QC problem?','Contact support from the affected order while the item is still at the warehouse. Include the specific image and expected variant.'],['发现 QC 有问题怎么办？','趁商品还在仓库时，从对应订单联系支持，提供具体照片和原本应收到的规格。']),
faq('storage',['When does warehouse storage start?','Published guidance counts from the Warehoused status. Check the exact deadline shown for each item in your account.'],['仓库存放期从什么时候开始？','公开指南从变为 Warehoused 开始计时，每件商品的具体截止日期请看账户记录。']),
faq('return',['Can I return every warehoused item?','Eligibility depends on the seller, item category and timing. Check the official after-sales rules and the specific order promptly.'],['所有入库商品都能退吗？','要看卖家、商品类别和申请时间。尽早查看官方售后规则和该笔订单是否支持。']),
],
[
faq('two-payments',['Why are the item and international shipping paid separately?','The item order covers the purchase stage. International shipping is quoted later for the packed parcel, destination and route.'],['为什么商品和国际运费分开支付？','商品订单先结算采购，国际运费在包裹按目的地、线路和包装信息估算时另行结算。']),
faq('volumetric',['What is volumetric weight?','It is a weight calculated from box dimensions using the shipping line’s divisor. Compare it with actual weight under that line’s billing rules.'],['什么是体积重？','用箱子尺寸按线路的体积除数折算出的重量，如何与实重比较要看这条线路的计费规则。']),
faq('consolidate',['Can I combine items from different sellers?','Eligible warehouse items can often be combined. Review the consolidated quote and restrictions before selecting that option.'],['不同卖家的商品可以合箱吗？','符合条件的入库商品通常可以一起打包，提交前要核对合箱报价和物品限制。']),
faq('route',['What should I compare between shipping lines?','Compare route eligibility, restrictions, estimated cost and transit time for the same packed parcel and destination.'],['比较国际线路要看什么？','用同一包裹的实际信息，比较可达范围、物品限制、预估价格和时效。']),
faq('deposit',['Why can a shipping deposit change?','Final packed weight, dimensions and selected extras may change the freight total. Compare the final parcel breakdown with the estimate.'],['运费预付款为什么会变动？','最终箱重、箱子尺寸和选择的附加服务可能改变总额，可对照打包结算明细和原估算。']),
faq('tracking',['Where can I find tracking?','Look in the parcel, rather than the item, record after dispatch. Save the parcel and carrier tracking numbers.'],['在哪里查物流？','发货后从国际包裹记录里查看，并保留包裹编号和承运商运单号。']),
],
];
export const latestFaqs = faqGroups.flat().toSorted((first, second) => second.published.localeCompare(first.published)).slice(0,3);
export const latestArticles = articles.toSorted((first, second) => second.published.localeCompare(first.published)).slice(0,3);

export const faqSources = [
  ['BBDBUY Help Center', 'https://www.bbdbuy.com/help'],
  ['BBDbuy Spreadsheet FAQ', 'https://bbdbuy.net/faq/'],
];
export const defaultDescription = 'Search CNFansSP products, browse categories and read BBDBUY buying guides.';
export const sourceLabelsZh = {
  'Repsheet · BBDBuy Spreadsheet': 'Repsheet · BBDBUY 商品表',
  'BBDBUY · Beginner guide': 'BBDBUY · 新手指南',
  'BBDbuy Spreadsheet · Ordering guide': 'BBDBUY 商品表 · 下单指南',
  'Weidian · 7632511460': '微店 · 7632511460',
  'BBDbuy Spreadsheet · Fees': 'BBDBUY 商品表 · 费用',
  'BBDBUY · Estimation': 'BBDBUY · 运费估算',
  'BBDBUY · Shipping restrictions': 'BBDBUY · 运输限制',
  'BBDbuy Spreadsheet · Shipping': 'BBDBUY 商品表 · 国际物流',
  'BBDbuy Spreadsheet · QC': 'BBDBUY 商品表 · 质检',
  'BBDBUY · Storage policy': 'BBDBUY · 仓储政策',
  'BBDBUY · Returns and refunds': 'BBDBUY · 退货与退款',
  'BBDbuy Spreadsheet · Returns & support': 'BBDBUY 商品表 · 退货与客服',
  'BBDBUY · Help Center': 'BBDBUY · 帮助中心',
  'BBDbuy Spreadsheet · Official tools': 'BBDBUY 商品表 · 官方工具',
  'BBDBUY Help Center': 'BBDBUY 帮助中心',
  'BBDbuy Spreadsheet FAQ': 'BBDBUY 商品表常见问题',
};
export const editorialStrings = [...new Set([
  ...articles.flatMap(article => [...article.en.flat(), ...article.sources.map(([label]) => label)]),
  ...faqGroups.flatMap(group => group.flatMap(faq => faq.en)),
  ...faqSources.map(([label]) => label),
  defaultDescription,
])];
export const editorialIds = new Map(editorialStrings.map((text, index) => [text, index]));

export const editorialVersion = createHash('sha256').update(JSON.stringify(editorialStrings)).digest('hex').slice(0, 12);
export const translatedEditorialLocales = 'de es fr it pt pl nl ro sv da fi cs sk hu el bg hr sl ja ko'.split(' ');
