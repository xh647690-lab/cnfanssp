const sb = 'https://www.superbuy.com'
const guide = [sb + '/en/page/guide/shoppingagent/', 'Superbuy User Guidance']
const help = [sb + '/en/page/newguide/userguide/', 'Superbuy Help Center']
const app = [sb + '/en/page/shopguidelines/', 'Superbuy App Guide']
const calc = [sb + '/en/page/query/freight/', 'Superbuy Shipping Calculator']
const home = [sb + '/', 'Superbuy homepage']
const jersey = ['https://www.cnfanssp.com/AllProducts/6667.html', 'CNFansSP · Jersey-60']
const competitors = [
  ['https://w2cfind.com/spreadsheet/superbuy', 'W2CFind · Superbuy Spreadsheet'],
  ['https://chinaside.net/how-to-shop', 'China Side · How to shop'],
  ['https://rep.tools/guides/superbuy-spreadsheet', 'Rep.tools · Superbuy Spreadsheet'],
  ['https://weidianrep.com/workflow', 'Weidian Spreadsheet · Shopping workflow']
]

export const faqs = [
  ['How do I match a CNFansSP listing to Superbuy?', 'Open the CNFansSP detail page and compare its full seller URL with the URL imported into Superbuy. Check the selected style and size after import.', '怎样核对 CNFansSP 和 Superbuy 的商品？', '打开主站详情，核对卖家完整链接是否与 Superbuy 导入的一致，再检查款式和尺码。', jersey],
  ['What can I check in Superbuy QC photos?', 'Compare the warehouse photos with your order. Check color, size tags, visible damage and any measurements shown. Ask for a closer photo if a detail matters.', 'Superbuy QC 照片能检查什么？', '对照订单检查颜色、尺码标签、可见瑕疵和已有测量图。关键位置拍不清楚时，可以询问是否能补拍。', home],
  ['How do I estimate the cost of a Superbuy parcel?', 'Enter your destination, packed weight and dimensions in the official calculator. Compare available lines using the same inputs.', '如何估算 Superbuy 包裹运费？', '在官方计算器输入目的地、打包后的重量和尺寸，用同一组数据比较可用线路。', calc],
  ['What is a Superbuy spreadsheet?', 'It is a directory for finding seller listings. This directory uses the CNFansSP catalog and sends buyers to the shopping agent to order.', 'Superbuy Spreadsheet 是什么？', '它是一个商品链接目录。此站从 CNFansSP 读取目录，通过代购平台下单。', competitors[0]],
  ['How do I search the catalog?', 'Enter a name or item type in the search box. The results open on CNFansSP. Try Jersey.', '怎样搜索商品？', '输入商品名称或类型，结果会在 CNFansSP 打开。可以试搜 Jersey。', jersey],
  ['Where do category buttons go?', 'Each one opens the matching category on CNFansSP.', '分类按钮跳转到哪里？', '每个按钮直接打开 CNFansSP 的相应分类。', jersey],
  ['Where do I create an account?', 'Open the Superbuy website and select Sign Up from its account interface.', '在哪里注册账户？', '打开 Superbuy 官网并在账户入口选择注册。', home],
  ['What does item ID 7632511460 refer to?', 'It identifies the Weidian seller listing linked by CNFansSP’s Jersey-60 page. The directory page itself uses number 6667.', '商品 ID 7632511460 是什么？', '它是 Jersey-60 页面链接的微店卖家商品编号。主站详情页编号为 6667。', jersey],
  ['Can I paste a seller link into Superbuy?', 'Yes. Use the complete listing URL in the Superbuy search box and verify the product details after it loads.', '可以在 Superbuy 粘贴卖家链接吗？', '可以。在搜索框粘贴完整商品地址，并在加载后核对商品。', home],
  ['What if the agent imports the wrong option?', 'Compare the seller’s option labels and pictures with the agent page. Ask Superbuy to clarify before paying if the options disagree.', '代购页导入的选项不对怎么办？', '核对原店铺的选项文字和对应图片。若与代购页面不一致，付款前先向 Superbuy 确认。', guide],
  ['What if the original listing will not open?', 'Retry the original seller URL. If it is still missing, ask support whether it can be sourced or find a different live listing.', '卖家原链接打不开怎么办？', '重新打开卖家链接。若持续失效，可询问客服能否采购，或另找有效商品页。', guide],
  ['Where do I choose a color or size?', 'Select the option in Superbuy before adding the item to the cart. Check the selected option against the seller’s size chart.', '在哪里选择颜色和尺码？', '在 Superbuy 加入购物车前选择规格，并对照卖家尺码表检查。', app],
  ['Does the price shown include international shipping?', 'The catalog displays the source item price. Check domestic delivery and international parcel charges separately.', '目录价格包含国际运费吗？', '目录显示主站商品价格。境内配送费和国际包裹运费需要分别检查。', help],
  ['What is domestic shipping?', 'It is the seller-to-warehouse delivery charge in China. Check the amount on the order screen.', '什么是境内运费？', '指卖家寄到中国仓库的配送费用，以下单界面显示为准。', app],
  ['When will I get order-specific QC photos?', 'Look in your Superbuy order or warehouse account after the parcel is received and processed.', '什么时候可以看到自己订单的 QC 照片？', '仓库签收并处理商品后，在自己的 Superbuy 订单或仓库页面查看。', home],
  ['Are listing pictures warehouse QC?', 'Listing pictures describe a seller’s product. Order-specific QC photos are taken after the warehouse receives your order.', '商品图是仓库实拍吗？', '商品图用于展示卖家商品。订单专属 QC 则在仓库收到你的商品后拍摄。', competitors[1]],
  ['What if I spot a problem in the QC photos?', 'Contact Superbuy from the order before shipping internationally. Include the photo, the order option and the remedy you want to request.', 'QC 照片发现问题怎么办？', '在国际发货前通过订单联系 Superbuy，附上问题照片、所选规格和希望的处理方式。', guide],
  ['How long can items stay in the warehouse?', 'Superbuy advertises up to 90 days of free storage for purchased items. Check the deadline in your account for each item.', '商品可以在仓库存多久？', 'Superbuy 官网说明代购商品可免费存放最多 90 天。每件商品的截止日期请在账户内核对。', help],
  ['Can I ship several purchases together?', 'Superbuy allows consolidation for eligible in-stock items. Compare one packed parcel against separate parcels in the estimator.', '可以合并多个订单一起发货吗？', 'Superbuy 支持合并符合条件的已入库商品。可用计算器比较合包与分包的估价。', help],
  ['What is volumetric weight?', 'It is a dimension-based weight used by some shipping lines. Use the packed size and check which billing rule each route applies.', '什么是体积重？', '部分物流线路会按包裹尺寸计算体积重。请用包装后的尺寸，并核对线路的计费规则。', calc],
  ['How can I track a shipped parcel?', 'Use My Parcel in Superbuy and check the carrier’s tracking events for the selected shipment.', '发货后怎么查物流？', '打开 Superbuy 的 My Parcel，选择对应包裹并查看承运商轨迹。', app],
  ['How do I compare different shopping agents?', 'Use the same seller link, destination and parcel dimensions. Compare the full quote, route restrictions and after-sales terms.', '不同代购平台怎么比较？', '用同一卖家链接、目的地和包裹尺寸，比较完整报价、线路限制和售后条款。', competitors[3]]
]

function article(slug, title, zh, sections, references) {
  return {slug, title, zh, sections, references}
}
export const articles = [
  article('superbuy-spreadsheet', 'How to use a Superbuy spreadsheet', '如何使用 Superbuy 商品目录', [
    ['Start with the original listing', 'Search for a product type on CNFansSP. Open a promising result and save its seller URL alongside the catalog title. Similar catalog names can refer to the same marketplace listing, so use the URL and selected option to distinguish products.', '先找到卖家原链接', '在 CNFansSP 搜索商品类型，打开值得看的结果，将原链接和目录标题一起记录。相近的目录名称可能对应同一卖家链接，核对时还要看规格。'],
    ['Confirm what the agent imports', 'Follow the Superbuy button where available. Compare the seller, product photos and option names on both pages. Return to the original listing if option imagery appears under a different label on the imported page.', '核对代购页导入信息', '用购买按钮打开 Superbuy，比较两边的店铺、商品图和规格名称。导入页的规格图片与标签对不上时，回原商品页确认。'],
    ['Keep a short order record', 'Record the chosen color, size and current price before paying. This record gives you something specific to compare with the warehouse photos and makes it easier to explain a mismatch to support.', '保存下单记录', '付款前记录颜色、尺码和当时价格。仓库照片到手后可逐条核对，联系售后时也更容易说明差异。']
  ], [jersey, home, competitors[0], competitors[2]]),
  article('weidian-superbuy-links', 'How to open a Weidian link in Superbuy', '微店商品链接如何导入 Superbuy', [
    ['Find the marketplace ID', 'On CNFansSP, Jersey-60 opens at /AllProducts/6667.html. Its original Weidian URL contains itemID=7632511460. Use the full seller link to import it, because the directory page number is only meaningful on CNFansSP.', '辨认微店商品 ID', 'Jersey-60 在 CNFansSP 的详情是 /AllProducts/6667.html，微店原链包含 itemID=7632511460。导入代购时应使用完整卖家地址。'],
    ['Check the imported product', 'Copy the marketplace link to Superbuy or use the catalog’s explicit purchase button. Compare the loaded title and pictures with the seller page, then check the exact color and size you want. Two sizes may share the same item ID.', '检查导入后的商品', '复制卖家链接到 Superbuy，或使用目录的代购按钮。对照原页面核对标题和图片，再检查想买的颜色和尺码；不同尺码可能共用商品 ID。'],
    ['Handle a failed import', 'Open the original URL directly first. If it still works, ask Superbuy whether the item can be sourced from the link and include the product option. If the seller page has been removed, find a current listing before ordering.', '导入失败时的处理', '先直接打开卖家地址。原链接有效时，可带着规格信息向 Superbuy 询问能否采购；原链接下架时，先找仍在售的商品页。']
  ], [jersey, home, competitors[3]]),
  article('superbuy-qc-photos', 'Superbuy QC photos: what to check before shipping', 'Superbuy QC 照片验货指南', [
    ['Start with your own order', 'Use the photos attached to your received warehouse order. Match the order number and selected option first. Older public photos can give context, while your own shipment needs its own inspection.', '从自己的订单开始', '打开入库订单对应的照片，先核对订单号和规格。其他买家的历史照片只能作参考。'],
    ['Request one useful close-up', 'Check overall color, tags and obvious damage. If you need to confirm jersey width, ask for a flat chest measurement with the tape and both endpoints visible. A photo of the tag alone cannot establish fit.', '补拍关键位置', '先看大体颜色、标签和明显瑕疵。要核对球衣胸宽时，可询问是否能补拍衣服平铺、尺带两端清楚可见的实测图。'],
    ['Record the issue before dispatch', 'If photos show a mismatch, send support the order option, the photo and the requested remedy. Ask for return or exchange terms while the item is still in the warehouse.', '发货前记录异议', '发现问题时，向客服发订单规格、问题照片以及想申请的处理方式。趁商品还在仓库时询问退换条件。']
  ], [home, app, competitors[1]]),
  article('superbuy-shipping-calculator', 'How to use the Superbuy shipping calculator', '如何使用 Superbuy 运费计算器', [
    ['Record the destination and packed size', 'Use the destination, the measured package weight and all three exterior dimensions. When only item weight is available, treat the first quote as provisional and recheck after packing.', '记录目的地和包裹尺寸', '准备目的地、打包后重量以及外箱长宽高。只有商品重量时先做初步估算，打包后再核算。'],
    ['Compare matching parcels', 'Keep the same dimensions and weight when changing the shipping line. Review the quoted charge, the delivery range and restrictions for the products inside. Check what the quote includes before comparing totals.', '用相同参数比较线路', '切换线路时保持重量与尺寸一致。逐条查看费用、时效范围和商品限制，确认报价包含哪些项目。'],
    ['Refresh before payment', 'Recalculate using the packed measurements before paying for dispatch. If the estimate changes, compare the previous inputs with the final weight and dimensions before choosing another line.', '支付之前再算一次', '发货付款前用实测包裹参数重算。若估价变化，先对照前后重量和尺寸，再决定是否更换路线。']
  ], [calc, help, competitors[2]]),
  article('superbuy-volumetric-weight', 'Actual vs. volumetric weight on Superbuy', 'Superbuy 实重与体积重怎么区分', [
    ['Find both inputs', 'Actual weight comes from the scale. Volumetric weight uses the outside dimensions of the packed parcel under a line’s formula. A large light box can have a higher dimensional charge than a compact heavy one.', '准备两套数据', '实重来自称重，体积重根据外箱尺寸和线路规则计算。轻而大的箱子也可能产生较高计费重量。'],
    ['Use the line’s published rule', 'Check the divisor and rounding rule on the line you plan to use. Divisors and billing increments can vary, so do not treat one online formula as the quote for every carrier.', '查看线路公布的规则', '确认所选线路的除数和进位方式。不同承运商可能不同，不能用一个网上公式当成所有线路的报价。'],
    ['Compare packing choices', 'Measure the parcel with and without bulky optional packaging, if removing it is suitable for the item. Keep enough protection for breakable goods and compare the estimator again with revised dimensions.', '对比包装选择', '如果商品允许去除多余外包装，可分别估算保留和去除时的尺寸。易碎品应保留足够防护，再用调整后的参数比较。']
  ], [calc, help]),
  article('superbuy-warehouse-storage', 'Superbuy warehouse storage and parcel deadlines', 'Superbuy 仓储和包裹期限', [
    ['Check each item separately', 'Superbuy advertises up to 90 days of free storage for purchased products. Note the actual date shown for each warehouse item, since the orders in a planned parcel may have arrived on different days.', '逐件核对截止日期', 'Superbuy 说明代购商品可免费存放最多 90 天。计划同箱寄出的订单入库日期可能不同，需要分别查看实际截止日期。'],
    ['Plan around the earliest deadline', 'Record the oldest item’s storage deadline and the latest expected seller delivery date. Leave time to inspect photos and resolve mismatches before committing to the final parcel.', '按最早到期商品安排', '记录最早入库商品的仓储期限和最晚预计到仓时间。合箱前留出检查质检照片及处理差异的时间。'],
    ['Choose an action before expiry', 'If the waiting item is delayed, compare shipping the ready items now against any available extension. Ask support for the current terms for the items in your account.', '到期前确定处理方式', '另一个订单延迟时，可比较先发已到商品与申请延长仓储的成本。具体条件请查账户或询问客服。']
  ], [help, home]),
  article('superbuy-parcel-consolidation', 'When to consolidate a Superbuy parcel', 'Superbuy 什么时候适合合包', [
    ['Group by eligibility', 'Start with items marked ready in the warehouse and check whether any item limits your shipping line choices. Separate a problematic order until its inspection or after-sales question is resolved.', '先按可发货条件分组', '查看已经入库且可提交的商品，并确认有没有某件商品限制可用线路。有质检或售后问题的商品先另行处理。'],
    ['Price both configurations', 'Estimate one parcel and two smaller parcels using realistic packed sizes. Include the packaging material in each estimate. One parcel can reduce duplicated charges, but a larger box may change the available routes.', '同时算合包和分包', '用合理的包装后尺寸估算一个大包裹及两个小包裹，记得计入包装重量。大箱可能影响可选线路。'],
    ['Confirm the final list', 'Before submitting the parcel, review the order numbers, packing instructions and destination address together. Keep the selected shipping line and parcel reference for tracking.', '提交前核对最终清单', '一起检查订单号、包装要求和收件地址。保留选定线路与包裹编号，方便后续查件。']
  ], [help, calc]),
  article('superbuy-return-exchange', 'How to request a Superbuy return or exchange before dispatch', 'Superbuy 发货前如何申请退换', [
    ['Gather the evidence', 'Keep the seller option, order reference and the warehouse photo that shows the problem. Describe a concrete difference, such as the tag showing a different size from the selected order size.', '整理可用证据', '保留卖家规格、订单编号和能看出问题的仓库照片。明确指出差异，例如衣标尺码与下单尺码不同。'],
    ['Ask about the current terms', 'Open the order’s support or after-sales flow. Ask whether the seller accepts an exchange or return, the deadline, and which domestic charges may apply before approving the next step.', '询问当前退换条件', '通过订单客服联系售后，确认卖家是否接受退换、最晚申请日和可能产生的境内费用，再决定下一步。'],
    ['Check the outcome before shipping', 'Keep the affected item out of the shipment while the request is open. If you receive a replacement, review its order information and warehouse photos before including it in a parcel.', '发货前复核处理结果', '申请未结束前先不要将有问题的商品合包。换货入仓后，重新核对订单信息和照片。']
  ], [guide, app]),
  article('superbuy-vs-other-agents', 'Superbuy vs. CSSBuy and Sugargoo: a quote comparison', 'Superbuy、CSSBuy 与 Sugargoo 怎么比较', [
    ['Start with an identical basket', 'Use one seller URL and the same option and quantity across agents. Record the imported price and domestic delivery. If an agent cannot import the product, ask how it handles that link before comparing figures.', '先固定商品和规格', '在各平台使用同一卖家链接、规格和数量，记录商品价和境内运费。某平台不能导入时，先弄清它如何处理该链接。'],
    ['Compare routes on like terms', 'Use the same destination and packed dimensions in each estimator. Compare similar services and check item eligibility. Keep the actual quotes and the date you checked them.', '按相同条件比较线路', '在各计算器输入相同目的地及包装尺寸，比较同类服务并核对货物限制，记录报价和查询日期。'],
    ['Include warehouse and support terms', 'Review photo options, storage deadlines, parcel packing and the process for reporting a seller mismatch. Choose based on the needs of your own order and recorded quotes.', '把仓库与售后也算进去', '查质检照片选项、仓储期限、包装方式和货不对版的申请流程，再按这单的实际需求和已记录报价选择。']
  ], [calc, home, competitors[1], competitors[3]]),
  article('superbuy-parcel-tracking', 'How to track a Superbuy parcel after dispatch', 'Superbuy 发货后如何查件', [
    ['Save the parcel record', 'Open My Parcel and record the carrier, tracking number and destination. Keep the parcel reference separate from the shopping order number, especially when one parcel contains several items.', '先保存包裹资料', '打开 My Parcel，记录物流商、单号和目的地。合包有多个订单时，包裹编号和购物订单编号应分别记录。'],
    ['Read the latest carrier event', 'Check the event date and the carrier’s status. If the parcel is handed to a last-mile carrier, look for a linked tracking number or ask support which carrier handles delivery in your country.', '读最近一次承运商扫描', '查看事件日期与状态。若已交当地派送，可找关联单号，或向客服确认目的地的末端派送商。'],
    ['Escalate with details', 'For a route running beyond its stated window, send support the tracking number, last scan and date, and any carrier notice. Ask what the next milestone should be and when to follow up.', '带着具体信息联系售后', '超过线路标注的时效时，将单号、最后一次扫描日期及承运商通知发给客服，询问预计下一步和何时再查。']
  ], [app, guide])
]

export const editorialLabels = {
  en: ['FAQ','SEO articles','All questions','All articles','Sources','English content'],
  zh: ['常见问题','SEO 文章','查看全部问题','查看全部文章','参考来源','英文内容'],
  de: ['FAQ','SEO-Artikel','Alle Fragen','Alle Artikel','Quellen','Inhalt auf Englisch'],
  es: ['Preguntas frecuentes','Artículos SEO','Todas las preguntas','Todos los artículos','Fuentes','Contenido en inglés'],
  fr: ['Questions fréquentes','Articles SEO','Toutes les questions','Tous les articles','Sources','Contenu en anglais']
}
