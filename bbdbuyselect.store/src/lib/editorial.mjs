import chineseGuides from './guides-zh.mjs';

const references = {
  help: ['BBDBuy Help Center', 'https://www.bbdbuy.com/help'],
  register: ['BBDBuy registration', 'https://www.bbdbuy.com/register'],
  spreadsheet: ['KakoBuy Picklist', 'https://kakobuypicklist.com/'],
  tools: ['BBDbuy.net · ordering tools', 'https://bbdbuy.net/tools/'],
  workflow: ['BBDbuy.net · buying guide', 'https://bbdbuy.net/guide/'],
  listings: ['Repsheet · BBDBuy spreadsheet', 'https://repsheet.net/spreadsheet/bbdbuy'],
  shipping: ['BBDBuy Sheet · shipping and tracking', 'https://bbdbuy-sheet.com/shipping'],
  fees: ['BBDbuy Spreadsheet · cost breakdown', 'https://bbdbuy.spreadsheet.tv/fees'],
  returns: ['BBDbuy.net · returns and support', 'https://bbdbuy.net/help/'],
  seller: ['CNFansSP · Jersey-60', 'https://www.cnfanssp.com/AllProducts/6667.html'],
};
export const help = references.help;
const records = [
  ['weidian-link', 'Open a Weidian product link in BBDBuy', '如何在 BBDBuy 打开微店商品链接', ['seller','tools','help'],
    [
      ['Keep both product IDs', 'Start from the CNFansSP detail page. For Jersey-60, 6667 is the CNFansSP page number and 7632511460 is the Weidian item number. Preserve the full seller URL, including itemID. A catalog page number pasted into the agent can resolve to the wrong listing or return no match.'],
      ['Check the imported product', 'Open the BBDBuy product link. If it opens sign-in, sign in and reopen the original product URL if needed. Check the seller name, lead photo, listed options and selected price against the seller page. Keep a screenshot of the exact color or size when the seller uses numbered option labels.'],
      ['When automatic import fails', 'Check whether the seller URL still loads. If it does, use BBDBuy’s own link search or ask support whether a manual order is available. Provide the seller URL and exact item option. A similar listing from another seller is a new purchase decision.'],
    ]],
  ['qc-photos', 'Read BBDBuy QC photos before you ship', '发货前如何检查 BBDBuy QC 照片', ['listings','workflow','help'],
    [
      ['Match the order', 'Open the warehouse record for the correct order and compare the visible color, size label and quantity with your selection. Seller photos show an advertised item. Check the warehouse photographs associated with your own order before deciding whether to ship.'],
      ['Ask for the missing angle', 'For a jersey, start with the front and back, neck label, printed number and seams. A ruler photo helps when measurements matter. State the exact point to measure, such as armpit to armpit with the garment laid flat. Ask whether additional inspection is available and whether it carries a charge.'],
      ['Act before parcel submission', 'Save the order number, selected option and the images showing the issue. If something differs, contact support from the order record and check the applicable return deadline before including that item in an international parcel.'],
    ]],
  ['shipping-estimate', 'Estimate BBDBuy shipping before submitting a parcel', 'BBDBuy 国际运费怎么估算', ['shipping','fees','help'],
    [
      ['Collect like-for-like inputs', 'Start with the destination, parcel weight, packed dimensions and the category of every item. An estimate based only on garment weight ignores packaging. Enter the same values when comparing routes so that price differences reflect the route rather than different input assumptions.'],
      ['Read the price breakdown', 'Check the first weight increment, subsequent increments, route restrictions, surcharge and optional coverage as shown in your account. Compare the total due for the parcel and any separate amounts already paid for the items or their domestic delivery.'],
      ['Recheck after packing', 'Compare the warehouse’s final weight and box dimensions with the estimate before confirming. If two routes appear similar, compare delivery coverage, tracking and the provider’s stated restrictions. Use the latest quote shown for your exact parcel.'],
    ]],
  ['spreadsheet-search', 'Search a BBDBuy spreadsheet by product and category', '用关键词和分类搜索 BBDBuy 商品目录', ['spreadsheet','listings','seller'],
    [
      ['Use one descriptive phrase', 'Try a product type and one significant attribute, such as black jersey or zip hoodie. A short search makes it easier to isolate whether an uncommon model name is causing zero results. Open a category when the seller’s title is vague or abbreviated.'],
      ['Compare detail pages', 'Open candidates in separate tabs and compare product photos, seller links and listed prices. If two results lead to the same seller item ID, compare the selected options before treating them as different products. Save the CNFansSP detail URL when you want to return to a catalog entry.'],
      ['Keep the listing and variant together', 'Before opening BBDBuy, make a note of the product ID and option you selected. Verify the same option and current price after arriving at the buying agent, especially when the seller offers multiple items through one listing.'],
    ]],
  ['taobao-1688-links', 'Import Taobao and 1688 links into BBDBuy', '如何用 BBDBuy 导入淘宝和 1688 链接', ['tools','workflow','help'],
    [
      ['Start with the seller page', 'Copy the complete listing URL and keep the marketplace domain intact. If the original is a short link from an app, open it in a browser and copy the resolved seller page when possible. Save the title and the exact option separately in case the imported names differ.'],
      ['Read quantity and price together', 'For a 1688 listing, verify the minimum purchase quantity, unit of sale and any price tiers before entering a quantity. A listing photo can show an entire set while the selected option names a single part. For Taobao, confirm the selected option before comparing prices.'],
      ['Use manual ordering when offered', 'If the seller page opens and automatic parsing fails, open the platform’s custom order workflow if available. Provide the complete URL, color, size, quantity and any important measurements. Review the agent’s confirmed quote and conditions before paying.'],
    ]],
  ['item-price-vs-total', 'Compare BBDBuy item prices and total order cost', '区分 BBDBuy 商品价和订单总成本', ['fees','shipping','help'],
    [
      ['Use the selected option price', 'Start with the price for the exact size, color and quantity. A catalog price can reflect another option or an older value. Record the original currency so that you can tell whether a change comes from option selection or currency conversion.'],
      ['Track each charge once', 'List seller price, domestic shipping, any current agent or optional fees and international shipping separately. Use the current amounts shown at the appropriate step in your account. Compare the full payable total with the same services and destination for each candidate.'],
      ['Leave room for changes', 'A later packing step supplies the parcel’s actual dimensions and weight. Update your comparison if the route or chargeable weight changes. If your route lists possible destination charges, check the carrier’s current terms and the relevant customs authority for your destination.'],
    ]],
  ['volumetric-weight', 'Understand volumetric weight on BBDBuy shipping routes', '了解 BBDBuy 国际线路的体积重', ['shipping','fees','help'],
    [
      ['Use outer-box measurements', 'Some routes calculate a volume-based weight from length × width × height divided by the route’s stated divisor. Use the units the route specifies. For an illustrative divisor of 5,000, a 40 × 30 × 25 cm parcel yields 6 kg of volumetric weight.'],
      ['Check which value is charged', 'A route may compare the volume result with the scale reading or use another rule. Read its published policy, including rounding increments and oversize conditions. Compare routes with the same packed parcel so the displayed weight can be explained by each route’s rule.'],
      ['Compare the trade-off before repacking', 'Confirm the expected change in outer dimensions with the warehouse before requesting smaller packaging. A smaller box may change cost, but it also changes protection for a fragile or crushable item. Rerun the quote using the final measurements.'],
    ]],
  ['parcel-tracking', 'Track a BBDBuy parcel from seller to delivery', '从卖家发货到签收，如何查 BBDBuy 物流', ['shipping','workflow','help'],
    [
      ['Identify the shipment stage', 'Use the domestic tracking number while the seller’s package is headed to the warehouse. After the warehouse receives it and an international parcel is submitted, look in the parcel record for the international number and route or carrier. These can be separate records.'],
      ['Compare the latest scan', 'Record the last scan date, event text and tracking number. Compare the BBDBuy parcel record with the named carrier or last-mile carrier when available. A gap between scans shows an absence of new tracking information. The carrier or agent can check what happened operationally.'],
      ['Send support one complete report', 'If the status remains unchanged beyond the relevant guidance, provide the parcel number, route, last scan and the date you first noticed the gap. If tracking says delivered, include any delivery notice or proof shown and confirm the address privately with support.'],
    ]],
  ['warehouse-consolidation', 'Consolidate BBDBuy warehouse items into one parcel', '如何把 BBDBuy 仓库商品合并打包', ['shipping','workflow','help'],
    [
      ['List arrived and approved items', 'Identify items received and reviewed in the warehouse before selecting what should ship together. Check storage deadlines in the individual records. A pending item may be worth waiting for only if the already arrived items can remain in storage and the intended route can accept them.'],
      ['Check compatibility together', 'Recalculate packed dimensions and weight for the whole parcel. Some routes limit certain item categories or box sizes. Compare an estimated combined parcel with two smaller ones using the same destination, including any packing or optional service choices shown.'],
      ['Verify before submitting', 'Confirm the final item count, destination and packing instructions. Keep the submitted parcel number alongside the item order numbers so that support can locate the relevant record if a scan or package detail needs investigation.'],
    ]],
  ['returns-exchanges', 'Request a BBDBuy return or exchange after QC', '收到 QC 照片后怎样申请 BBDBuy 退换货', ['returns','workflow','help'],
    [
      ['Document the issue in the order record', 'Collect the order number, selected option, warehouse photo and a short description of the difference. For example, quote the selected size and show the size label in the photo. Save the item’s warehouse receipt date so you can discuss the applicable time window.'],
      ['Confirm the outcome and costs', 'Ask whether the order is eligible for a return or exchange, what the seller agrees to, and which fees or domestic shipping charges apply. For an exchange, specify the replacement option and ask how the replacement will appear in your warehouse records.'],
      ['Keep the item out of the outbound parcel', 'Wait until the request is resolved before including the item in an international parcel. Check support’s response for the next action and the account record for the refund or replacement status. Eligibility and cost depend on the specific order and current terms.'],
    ]],
];
export const guides = records.map(([slug,title,zh,sourceKeys,sections]) => ({ slug,title,zh,sections,zhSections:chineseGuides[slug],sources:sourceKeys.map(key => references[key]) }));

export const faq = [
  ['What is this BBDBuy spreadsheet?', '这是什么目录？', 'It organizes CNFansSP product listings and provides outbound links to BBDBuy when available.', '本目录整理 CNFansSP 商品，并在有对应链接时提供 BBDBuy 入口。', 'spreadsheet-search'],
  ['Where does the search box go?', '搜索框会跳到哪里？', 'It sends your keywords to the corresponding CNFansSP search page.', '搜索词会传给 CNFansSP 搜索页面。', 'spreadsheet-search'],
  ['Where do category links open?', '分类链接打开哪里？', 'Each category tile opens its matching CNFansSP category.', '每个分类卡片打开对应的 CNFansSP 分类页。', 'spreadsheet-search'],
  ['Where do product cards open?', '商品卡片打开哪里？', 'They open the corresponding CNFansSP item detail page.', '商品卡片打开对应的 CNFansSP 商品详情页。', 'spreadsheet-search'],
  ['Which ID belongs to Jersey-60?', 'Jersey-60 的商品编号是什么？', '7632511460 is the Weidian item ID. 6667 is the CNFansSP detail page number.', '7632511460 是微店商品编号，6667 是 CNFansSP 详情页编号。', 'weidian-link'],
  ['How do I register for BBDBuy?', '如何注册 BBDBuy？', 'Open the BBDBuy registration page from the header. Its invitation field can be left blank.', '点顶部注册按钮打开 BBDBuy 注册页，邀请码可以留空。', 'weidian-link'],
  ['Why does my BBDBuy item link open login?', '为什么商品链接打开登录页？', 'Sign in and reopen the full item URL if the login flow does not return to it.', '登录后如果没有自动返回商品页，请重新打开完整商品链接。', 'weidian-link'],
  ['What if an item does not import?', '商品导入失败怎么办？', 'Check the original seller page, then try BBDBuy link search or ask about a manual order.', '先检查卖家原页面，再尝试在 BBDBuy 搜索链接或咨询代下单。', 'weidian-link'],
  ['What does the 1688 minimum mean?', '1688 起订量是什么意思？', 'It is the seller’s minimum order quantity. Confirm whether an order unit is a single item or a pack.', '它是卖家的最低购买数量，同时确认销售单位是单件还是整包。', 'taobao-1688-links'],
  ['How do I identify a numbered variant?', '如何核对编号款式？', 'Save the option label and image from the original listing, then match them after import.', '保存卖家选项名称及对应图片，在 BBDBuy 导入后复核。', 'taobao-1688-links'],
  ['What does QC mean?', 'QC 是什么意思？', 'It refers to quality inspection, such as warehouse photos of the item received for your order.', 'QC 指质检，例如仓库收到订单商品后拍摄的照片。', 'qc-photos'],
  ['What should I check in jersey QC photos?', '球衣 QC 图要检查什么？', 'Check the color, front and back, size label, number printing and measurements you requested.', '核对颜色、正背面、尺码标、号码印花和你要求的实测尺寸。', 'qc-photos'],
  ['Can I request another QC angle?', '可以要求补拍 QC 照片吗？', 'Ask through the order record about availability and any fee. Specify the angle or measurement.', '通过订单咨询能否补拍及是否收费，并说明希望的角度或测量位置。', 'qc-photos'],
  ['Does the catalog price include shipping?', '目录价包含国际运费吗？', 'Check the item amount and international shipping quote separately in your order and parcel records.', '请分别在订单及包裹记录中核对商品金额和国际运费报价。', 'item-price-vs-total'],
  ['What inputs does a shipping quote need?', '估算运费需要什么信息？', 'Use the destination, packed weight, outer dimensions and item categories for the parcel.', '使用目的地、打包重量、箱体外部尺寸和包裹内商品类别。', 'shipping-estimate'],
  ['What is volumetric weight?', '体积重是什么？', 'It is a value calculated from packed dimensions using the divisor stated by the shipping route.', '体积重由打包后的外箱尺寸按物流线路说明的除数算出。', 'volumetric-weight'],
  ['Why did a parcel quote change?', '为什么包裹报价变了？', 'Compare the final warehouse measurements, route, rounding increments and selected options with your estimate.', '对比最终称重测量、所选线路、计费进位和附加选项是否发生变化。', 'shipping-estimate'],
  ['Can I ship several orders together?', '可以合并多笔订单吗？', 'Check which items have arrived and whether the intended route can carry them in one parcel.', '查看哪些商品已入库，再确认路线能否承运合并后的包裹。', 'warehouse-consolidation'],
  ['Where is the storage deadline?', '在哪里查仓储截止日期？', 'Check the individual item’s warehouse record and confirm the current conditions with BBDBuy.', '查看每件商品的仓库记录，并以 BBDBuy 当前显示的条件为准。', 'warehouse-consolidation'],
  ['Which tracking number should I use?', '应该用哪个物流单号？', 'Use the seller number for domestic delivery and the parcel record number for international tracking.', '国内段用卖家物流单号，国际段用包裹记录中的单号。', 'parcel-tracking'],
  ['What if tracking stops updating?', '物流长时间不更新怎么办？', 'Record the last scan date and carrier, then share the parcel number and route with support.', '记录末次扫描日期和承运商，将包裹号及路线发给客服核查。', 'parcel-tracking'],
  ['How do I report the wrong item?', '仓库收到错误商品怎么办？', 'Keep the order number, chosen option and QC proof, then open an order-level support request.', '保留订单号、所选款式和 QC 凭证，再在对应订单发起客服请求。', 'returns-exchanges'],
  ['Can I return an item after international dispatch?', '寄出国际包裹后还能退货吗？', 'Ask BBDBuy support about the specific order and current terms. Keep the parcel and order references.', '联系 BBDBuy 核实该订单的售后条款，准备订单编号和包裹编号。', 'returns-exchanges'],
  ['What if the main catalog is unavailable?', '主站目录暂时打不开怎么办？', 'Use the previously sourced catalog shown in the preview and retry the original CNFansSP page later.', '可以先浏览预览中此前取得的目录，稍后再打开 CNFansSP 原页。', 'spreadsheet-search'],
].map(([title,zh,answer,zhAnswer,guide], index) => ({id:'q'+(index+1),title,zh,answer,zhAnswer,guide}));
