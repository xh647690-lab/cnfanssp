import { agent, examplePage, origin, seller } from './catalog.mjs';

const help = (cat, article) => agent + 'help?' + new URLSearchParams({ cat, article });
export const sources = {
  catalog: ['CNFansSP', origin + '/AllProducts/'],
  example: ['CNFansSP · Jersey-60', origin + examplePage],
  seller: ['Weidian · 7632511460', seller],
  start: ['BBDBuy Beginner’s Guide', help('daigou-guide', 'beginner-guide')],
  fees: ['BBDBuy Service Fees', help('daigou-guide', 'service-fee')],
  returns: ['BBDBuy Returns & Refunds', help('daigou-guide', 'return-refund')],
  storage: ['BBDBuy Storage Period', help('after-sale', 'storage-period')],
  restriction: ['BBDBuy Shipping Restrictions', help('delivery', 'restrictions')],
  customs: ['BBDBuy Customs & Taxes', help('delivery', 'customs-taxes')],
  estimate: ['BBDBuy Shipping Estimator', agent + 'estimation'],
  forwarding: ['BBDBuy Forwarding', agent + 'forwarding'],
  custom: ['BBDBuy Custom Order', agent + 'diy'],
  app: ['BBDBuy App', agent + 'app'],
  support: ['BBDBuy Contact', help('other', 'contact')],
  afterSale: ['BBDBuy After-Sales Policy', help('after-sale', 'after-sale-policy')],
  spreadsheetGuide: ['BBDBuy guide · bbdbuy.net', 'https://bbdbuy.net/guide/'],
  toolsGuide: ['BBDBuy tools · bbdbuy.net', 'https://bbdbuy.net/tools/'],
  orderGuide: ['BBDBuy ordering guide · bbdbuye.com', 'https://bbdbuye.com/en/how-to-order-bbdbuy'],
};

const faqRows = [
  ['weidian', 'Which link do I paste into BBDBuy?', 'Open the CNFansSP detail, copy the original marketplace URL, and paste it into BBDBuy’s search after signing in. The CNFansSP page URL is useful for browsing, while the Weidian link identifies the seller listing.', '在 BBDBuy 里应该粘贴哪个链接？', '打开 CNFansSP 商品详情，复制微店等原始卖家链接，登录 BBDBuy 后粘贴到搜索框。CNFansSP 页面用于浏览，微店链接用于定位卖家商品。', 'start'],
  ['qc', 'What should I check in QC photos?', 'Start with the option you ordered, then check size labels, visible defects, and included parts. If a feature can’t be seen, ask for a photo that shows the exact area before shipping.', 'QC 验货照片要检查什么？', '先核对下单规格，再检查尺码标签、可见瑕疵和随附配件。发货前如果照片看不清细节，可以要求补拍具体部位。', 'start'],
  ['shipping', 'How do I estimate international shipping?', 'Use BBDBuy’s estimator with your destination and estimated parcel weight and dimensions. Compare the available lines and check the final quote on the actual parcel record.', '怎样预估国际运费？', '在 BBDBuy 运费估算器中填写目的地、预计包裹重量和尺寸，比较可用线路。实际费用以包裹页面报价为准。', 'estimate'],
  ['catalog', 'Where do the catalog photos and prices come from?', 'The product cards link to CNFansSP records and use its image URLs and displayed prices. Confirm your chosen option and final quote in BBDBuy.', '目录图片和标价来自哪里？', '商品卡使用 CNFansSP 的详情链接、图片地址和标价。下单规格与最终报价请在 BBDBuy 核对。', 'catalog'],
  ['search', 'Where does the spreadsheet search go?', 'Keyword searches open the corresponding search URL on CNFansSP. Searching the sample marketplace ID 7632511460 opens the verified Jersey-60 detail directly.', '目录搜索会跳到哪里？', '关键词搜索打开 CNFansSP 对应的搜索地址。输入样例商品 ID 7632511460 会直达已核对的 Jersey-60 详情。', 'example'],
  ['id', 'Why are 6667 and 7632511460 different?', '6667 identifies the CNFansSP detail page. 7632511460 is the itemID on the linked Weidian seller page.', '为什么 6667 和 7632511460 不一样？', '6667 是 CNFansSP 详情页编号，7632511460 是其关联微店商品的 itemID。', 'example'],
  ['register', 'Where can I register for BBDBuy?', 'Use the Sign up button to open BBDBuy’s registration form on its official domain.', '在哪里注册 BBDBuy？', '点击顶部注册按钮即可打开 BBDBuy 官网注册表单。', 'start'],
  ['marketplaces', 'Which marketplace links can I bring?', 'BBDBuy’s home search lists Taobao, 1688, and Weidian. Use the full seller URL and compare the returned listing to the source.', '可以导入哪些平台的商品链接？', 'BBDBuy 官网搜索框标有淘宝、1688 和微店。请粘贴完整卖家链接，并核对识别后的商品。', 'start'],
  ['missing', 'What if the pasted seller link fails?', 'Open the seller URL first and confirm the listing still loads. Then sign in and try the complete URL again. Use the documented custom-order flow if BBDBuy directs you there.', '粘贴链接失败怎么办？', '先打开卖家网址确认商品仍可访问，再登录 BBDBuy 重试完整链接。如果平台引导到自助填单页，可以按该页面流程操作。', 'custom'],
  ['custom', 'When is a custom order useful?', 'Use it when BBDBuy asks for manual product details. Prepare the seller URL, exact variant, price shown, and quantity before submitting the request.', '何时需要自助填单？', 'BBDBuy 要求手动填写商品信息时可用。提交前准备卖家链接、准确规格、页面标价和数量。', 'custom'],
  ['options', 'How do I choose the right size or variant?', 'Use the seller’s chart for the exact variant, compare it with a garment you already own, and check the selected option in the order summary.', '怎样选择尺码或规格？', '查看所选规格对应的卖家尺码表，用自己的合身衣物做对照，提交前再核对订单摘要中的选项。', 'example'],
  ['payment', 'When are item and parcel charges shown?', 'Check the item and domestic delivery quote during ordering. Review international delivery and optional services when you assemble the parcel.', '商品费和包裹费分别什么时候看？', '下单时核对商品与国内运费，在组合包裹时查看国际运费和可选服务。', 'fees'],
  ['price', 'Is the spreadsheet price the full order cost?', 'The displayed amount is the CNFansSP catalog price. For a complete cost, use the BBDBuy quote for the exact variant, then add the parcel costs shown at dispatch.', '目录价格是订单总价吗？', '目录展示的是 CNFansSP 标价。估算总成本时，按实际规格查看 BBDBuy 的商品报价，再加上发货环节显示的包裹费用。', 'fees'],
  ['warehouse', 'What does Warehoused mean?', 'Check the order record for warehouse intake, inspection photos, and available parcel actions once the item is recorded as received.', '订单显示已入库是什么意思？', '商品录入仓库后，可以在订单记录查看入库状态、验货照片和可用的包裹操作。', 'storage'],
  ['storage', 'How do I check the storage deadline?', 'Use the deadline shown in the warehouse record and the current storage policy. Review extensions before leaving an item beyond its displayed date.', '仓库存放期限在哪里查看？', '以仓库记录中的到期时间及平台现行规则为准。需要延长时，在到期前确认续存选项。', 'storage'],
  ['consolidate', 'Can I combine several items in one parcel?', 'Check which items are eligible together in the warehouse interface. Compare the quote for a combined parcel with separate shipments when the mix changes available lines.', '几件商品能一起合包吗？', '在仓库页面查看哪些商品可以合包。如果混装会改变可选线路，可以分别比较合包与分包报价。', 'estimate'],
  ['forwarding', 'How is forwarding used?', 'Forwarding is for a purchase you arrange yourself. Follow BBDBuy’s current instructions for obtaining the warehouse address and registering the incoming parcel.', '转运适用于什么情况？', '转运适用于已经自行购买的商品。按 BBDBuy 当前指引获取仓库地址，并登记入库包裹。', 'forwarding'],
  ['route', 'Why did a shipping line disappear?', 'Destination, parcel dimensions, and product restrictions can change route eligibility. Check the current estimate using the actual packed parcel details.', '为什么某条线路不再可选？', '目的地、包裹尺寸和商品限制可能改变可选线路。请用实际打包后的数据重新估算。', 'restriction'],
  ['tracking', 'Where do I find international tracking?', 'Open the dispatched parcel record in BBDBuy and use the tracking number associated with that shipment. Keep the seller-to-warehouse tracking separate.', '在哪里查看国际物流单号？', '打开 BBDBuy 已发货的包裹记录，使用该包裹对应的物流单号，并与卖家寄到仓库的国内单号区分。', 'start'],
  ['return', 'Can I return an item after QC?', 'Check the seller’s eligibility and the warehouse deadline. Use the order’s after-sales option and include the requested outcome, relevant QC photos, and item details.', 'QC 后可以申请退货吗？', '先确认卖家是否支持退货以及仓库处理期限，再通过订单售后入口提交所需处理结果、相关 QC 照片和商品信息。', 'returns'],
  ['damage', 'What should I send support about damage?', 'Keep the order or parcel ID and photos of the affected item. For delivery damage, retain outer packaging and the label, then follow BBDBuy’s after-sales instructions.', '商品或包裹破损时应提供什么？', '保留订单或包裹编号以及受损商品照片。如果是运输损坏，也保留外包装和面单，按 BBDBuy 售后指引提交。', 'afterSale'],
  ['customs', 'Where should I check customs requirements?', 'Review BBDBuy’s shipping guidance and check the destination customs authority for current rules that apply to the goods and delivery route.', '在哪里核对清关要求？', '先查看 BBDBuy 运输指引，再到目的地海关机构核对适用于商品和运输线路的最新规则。', 'customs'],
  ['app', 'Where are the official app links?', 'Use the App page on BBDBuy’s official site to find the current download options for your device.', '在哪里查看官方下载入口？', '打开 BBDBuy 官网的 App 页面，查看适用于你设备的当前下载方式。', 'app'],
  ['support', 'Who handles a BBDBuy order issue?', 'Use BBDBuy’s own support with the relevant order or parcel record. Use CNFansSP to recheck the original directory listing and seller link.', 'BBDBuy 订单问题找谁处理？', '带上订单或包裹记录联系 BBDBuy 客服。需要复查目录商品和卖家链接时，可回到 CNFansSP。', 'support'],
];

export const faq = faqRows.map(([id, q, a, qZh, aZh, source]) => ({ id, q, a, qZh, aZh, source }));
export const faqGroups = [
  { title: 'Catalog and links', zh: '目录和链接', ids: ['weidian','catalog','search','id','register','marketplaces'] },
  { title: 'Orders and prices', zh: '订单和价格', ids: ['missing','custom','options','payment','price','forwarding'] },
  { title: 'QC and warehouse', zh: '验货和仓库', ids: ['qc','warehouse','storage','consolidate','return','damage'] },
  { title: 'Shipping and support', zh: '运输和客服', ids: ['shipping','route','tracking','customs','app','support'] },
];
export const recentFaq = faq.slice(0, 3);

const guideRows = [
  ['weidian-links', 'Open a Weidian link in BBDBuy', '如何在 BBDBuy 打开微店链接',
    'Use the seller URL and item ID to check that BBDBuy imported the same listing.',
    '用卖家原链接和商品 ID 核对 BBDBuy 导入的是同一件商品。',
    [
      ['Find the seller link', 'Open a product in CNFansSP and look for the original marketplace link. Jersey-60 links to a Weidian URL with itemID=7632511460. The number in the CNFansSP address, 6667, identifies the catalog page. Keep both links if you are comparing several similar listings.', '找到卖家链接', '在 CNFansSP 商品页找到原始平台入口。Jersey-60 的微店链接含 itemID=7632511460，主站 URL 里的 6667 是目录页编号。对比相似商品时可以同时保留两个地址。'],
      ['Check the imported listing', 'Sign in to BBDBuy and paste the entire Weidian URL into product search. Before choosing a size, compare the imported listing with the original seller page: item ID, gallery, seller and the names of the available variants. A matching title alone can still point to a different listing.', '核对导入结果', '登录 BBDBuy，在商品搜索框粘贴完整微店链接。选码前核对商品 ID、图片、卖家及可选规格。仅标题相同仍可能是不同商品。'],
      ['If the import fails', 'Open the seller link on its own. If the seller page loads but the agent import fails, retain the seller link and check the custom-order route. If the source has disappeared, find the seller’s replacement listing and compare its variant table before proceeding.', '导入失败时', '单独打开卖家链接。如果卖家页正常、代购平台识别失败，保留原链接并查看自助填单入口。如果原商品已失效，找到卖家更新的商品并重新核对规格。'],
    ], ['example','seller','start','custom']],
  ['qc-photos', 'BBDBuy QC photos: what to check before shipping', 'BBDBuy QC 验货照片怎么检查',
    'Compare your selected variant with the warehouse photo set before submitting the parcel.',
    '提交包裹之前，用仓库照片逐项核对已选规格。',
    [
      ['Start with the order record', 'Write down the exact size, colour and quantity on the paid order. QC can be easier to check against the order record than against a seller’s gallery, which may show more than one option. Use the correct order number if several items look similar.', '从订单记录开始', '记下已付款订单的尺码、颜色及数量。卖家图集可能混有多个规格，验货时以实际订单为对照。如果多件商品很像，先确认订单号。'],
      ['Read the photographs in order', 'Look at the photo of the whole item first. Then inspect the label, visible seams or fasteners, and included accessories. For fit, request a clear measurement of the part you care about and compare it with an item you already own. Uneven lighting can change how a colour appears.', '按顺序查看照片', '先看商品全貌，再检查标签、能看到的缝线或扣件和随附配件。对合身程度有疑问时，可以请求补拍指定部位的实测尺寸，与自己的衣物比较。光线不均可能影响颜色判断。'],
      ['Record the concern before dispatch', 'Save the relevant photo and describe exactly what needs checking. Name the part, the ordered option and what you can see. If an image shows a possible mismatch, check the order’s after-sales options and warehouse deadline before submitting the parcel.', '发货前记录疑问', '保留相关照片，并说明具体部位、订单规格及照片中观察到的问题。如果可能发错商品，提交包裹前先查看售后入口和仓库处理期限。'],
    ], ['start','returns','afterSale']],
  ['shipping-estimate', 'Use the BBDBuy shipping calculator', '如何使用 BBDBuy 运费估算器',
    'Compare lines using destination, weight, dimensions and restrictions for the same parcel.',
    '针对同一包裹，按目的地、重量、尺寸和限制条件比较线路。',
    [
      ['Estimate the parcel you will ship', 'Enter the destination and the expected package weight and dimensions in the official estimator. If you are still shopping, treat the result as an estimate. When the warehouse provides measurements, repeat the comparison with the packed dimensions rather than the seller’s item-only figures.', '估算实际要寄出的包裹', '在官方估算器输入目的地、预计包裹重量和尺寸。还在选购时只把结果作为预估。仓库给出打包后的数据后，用包裹尺寸重算，商品本身的尺寸仅供初步参考。'],
      ['Compare the same inputs across lines', 'Use the same destination and size for each quote. Check the line’s item restrictions, how the quote handles volume, and the tracking information it offers. Put optional services in a separate column when comparing totals so packaging choices do not distort the comparison.', '用一致的参数比较线路', '对每条线路使用相同目的地和尺寸。查看商品限制、报价是否受体积影响，以及提供的追踪信息。比较总价时把可选服务单列，便于看清包装选项造成的差额。'],
      ['Confirm the actual parcel quote', 'Review the parcel summary at submission and check which charges are still estimates. If the line or amount changes, compare the warehouse’s final inputs with your earlier estimate and ask support about any difference you cannot explain.', '确认包裹实时报价', '提交包裹时复查费用摘要，确认哪些项目仍为预估。如果线路或金额有变化，把仓库最终参数与先前估算对照，必要时请客服解释差额。'],
    ], ['estimate','restriction','fees']],
  ['first-order', 'How to place your first BBDBuy order', 'BBDBuy 首单购买流程',
    'Follow a listing from CNFansSP through variant selection, warehouse intake and parcel submission.',
    '从 CNFansSP 找到商品，完成规格核对、入库验货和包裹提交。',
    [
      ['Save the exact listing', 'Start in the CNFansSP directory and keep the original seller URL. Open it through BBDBuy and verify the seller option. For customisation or several variants, record the chosen size, colour and quantity before starting checkout.', '保留准确商品链接', '先在 CNFansSP 找商品并保存原卖家链接。通过 BBDBuy 打开后核对规格。涉及定制或多个选项时，结算前记下最终尺码、颜色和数量。'],
      ['Review the item order', 'Inspect the item quote and domestic delivery charge shown for your option before paying. Keep the confirmed order record so you can compare the purchased variant with the warehouse photos when it arrives. If the order needs clarification, use the message or support options attached to that order.', '核对商品订单', '付款前检查所选规格的商品报价和国内运费。保存订单记录，入库后可与验货照片逐项对照。如需进一步确认，使用对应订单的留言或客服入口。'],
      ['Prepare a parcel', 'Review QC and the warehouse deadline. Select eligible items, provide the delivery details and compare lines using the packed parcel dimensions. Retain both the item order and the parcel record so any later question goes to the right place.', '准备国际包裹', '查看 QC 和仓库期限。挑选可寄出的商品，填写收货信息，用打包尺寸比较线路。保留商品订单及包裹记录，后续有问题时能定位到对应环节。'],
    ], ['catalog','start','estimate','spreadsheetGuide']],
  ['fees-and-total', 'BBDBuy fees: estimate the full order cost', 'BBDBuy 费用与订单总成本',
    'Track the item quote, domestic delivery, international shipping and optional services separately.',
    '分别核对商品报价、国内运费、国际运费和可选服务费用。',
    [
      ['Separate the item quote', 'Start with the price of the exact variant in the agent order. Record any seller-to-warehouse delivery and purchasing fee separately. A CNFansSP card is a useful reference for comparison, while the quoted amount for the selected variant is the figure to use in your budget.', '单列商品报价', '先记下代购订单中对应规格的价格，再单独记录卖家寄仓运费和可能出现的采购费用。CNFansSP 卡片适合做对比，预算以实际选定规格的报价为准。'],
      ['Add parcel services', 'At submission, write down the international shipping quote and any packing or insurance options you select. When weighing options such as consolidation, compare full parcel totals for the same destination. Check what part of a displayed amount is a deposit or an estimate.', '补上包裹服务费用', '提交包裹时，记录国际运费及自行选择的包装或保险选项。比较合包等方案时，按同一目的地对比包裹总价。注意区分预付款、估算与最终报价。'],
      ['Keep a record of changes', 'Use one currency for your comparison and keep the date of the quote. If the cost changes after packing, check the final weight, dimensions and selected services against the earlier inputs. For tariffs and taxes, check the rules for your destination and cargo directly.', '记录费用变化', '对比时统一币种，并记录报价日期。打包后费用有变动时，核对最终重量、尺寸和服务选项。关税和税费请查询目的地对相关货品的规定。'],
    ], ['fees','estimate','customs']],
  ['returns-after-qc', 'BBDBuy returns after QC: prepare a request', 'BBDBuy QC 后如何申请退换',
    'Check the warehouse deadline and seller eligibility, then document the exact problem.',
    '先核对仓库期限和卖家退换条件，再记录商品问题。',
    [
      ['Check eligibility promptly', 'Open the item order and look for the available after-sales action. Compare the warehouse arrival time with the deadline listed for the order. Check the seller’s policy for the specific item, especially for personalised orders, where normal eligibility can differ.', '尽快核对退换资格', '打开商品订单，查看可用售后操作。对照入库时间和该订单的申请期限，检查卖家对该商品的退换条件。定制商品可能有单独规则。'],
      ['Show what changed', 'Send the order number, the variant from your order and the QC photo showing the concern. For the wrong size, photograph the label or request a measurement. For a missing accessory, identify the part using the product description and a photo of the included contents.', '提供清楚的证据', '提交订单号、下单规格和能显示问题的 QC 照片。尺码不符时可提供标签照片或申请实测。缺少配件时用商品描述指出具体配件，并附收到物品的照片。'],
      ['Choose an outcome', 'Say whether you are asking for an exchange, return or further inspection. Confirm any return delivery charge and expected next steps before submitting, then keep the item in the warehouse until the request status is clear.', '明确所需处理方式', '说明希望换货、退货还是进一步验货。提交前确认退回运费及后续流程，并在售后进度明确前保留商品于仓库。'],
    ], ['returns','afterSale','support']],
  ['warehouse-consolidation', 'BBDBuy warehouse storage and parcel consolidation', 'BBDBuy 仓库存放与合包',
    'Use the actual warehouse dates and compare combined and separate parcel quotes.',
    '按仓库实际日期规划，并比较合包和分包报价。',
    [
      ['List your incoming items', 'Make a short list of orders that have arrived or are still in domestic transit. Add the displayed warehouse deadline next to each received item. If the first deadline comes before the last item is expected, check the extension options and a split shipment.', '列出所有待入库和已入库商品', '整理国内运输中和已经签收的订单，并给每件已入库商品标注页面显示的到期时间。如果最早到期早于最后一件预计到货时间，可查看续存及分批寄送选项。'],
      ['Check what can ship together', 'Compare the line options for the planned mix of items. Size and contents can affect eligibility, so a larger parcel can have fewer options than two smaller parcels. Check whether protective packing changes the volume of the combined parcel.', '确认哪些商品可以合包', '用计划寄出的商品组合比较线路。尺寸和内容会影响可选范围，大包裹可能比两个小包裹少一些选项。留意加固包装对合包体积的影响。'],
      ['Compare the complete alternatives', 'Use the estimator to compare one combined parcel with the totals for separate parcels. Before submitting, check that your parcel includes each intended item and that all QC decisions are complete.', '对照完整方案', '用估算器比较单个合包价和多个分包的合计费用。提交前逐项确认包裹收录了要寄出的商品，并且验货决定都已完成。'],
    ], ['storage','estimate','restriction']],
  ['parcel-tracking', 'Find the right BBDBuy parcel tracking number', '如何查找 BBDBuy 包裹物流单号',
    'Identify which shipment is being tracked and keep the order and parcel records ready.',
    '区分不同运输阶段，保留商品订单和包裹记录。',
    [
      ['Identify the delivery leg', 'Seller-to-warehouse shipment belongs to the purchase order. International shipment belongs to the dispatched parcel and may include multiple orders. Choose the record for the leg you want to check, especially after consolidation.', '先确认运输阶段', '卖家寄仓属于商品订单，国际运输属于已交运包裹，一个包裹可能合并多个订单。合包后尤其要选对查询记录。'],
      ['Match the parcel and carrier', 'Open the dispatched parcel record and save its tracking code, carrier or line name, and latest update. Use the tracking link shown there when available. Keep the dispatch date alongside the code so you can distinguish labels created at different times.', '核对包裹与承运信息', '在已发货包裹记录保存运单号、承运商或线路名称及最新状态。有平台提供的追踪入口时优先使用，并记录发货日期以区分多个面单。'],
      ['Send a useful support request', 'If you need help with a gap in tracking, supply the parcel ID, tracking code and most recent status with its date. Mention whether the issue concerns warehouse intake, international handoff or final delivery so support can find the right record.', '提供客服需要的查询信息', '追踪长期没有进度时，提供包裹 ID、物流单号和带日期的最新状态。说明问题发生在仓库签收、国际交运还是末端派送，便于客服查找相关记录。'],
    ], ['start','app','support']],
  ['custom-order-vs-forwarding', 'BBDBuy custom order and forwarding: which to use?', 'BBDBuy 自助填单和转运怎么选',
    'Choose based on who places the seller order and how the item reaches the warehouse.',
    '按谁向卖家下单以及商品如何到仓来选择。',
    [
      ['Use a custom order for an agent purchase', 'If BBDBuy requests manual purchase details, provide the full seller URL, selected option, displayed price and quantity. Include measurement or personalisation notes only where they are necessary to identify the option. Verify the accepted quote and availability before checkout.', '需要平台代购时使用自助填单', 'BBDBuy 要求手填时，提供完整卖家链接、所选规格、标价及数量。只有关系到规格识别时才附尺寸或定制说明。结算前核对受理报价和可购状态。'],
      ['Use forwarding for a self-purchase', 'If you purchase from the seller yourself, follow the forwarding instructions to obtain the warehouse address and required account identifiers. Keep the seller’s domestic tracking number for the incoming parcel record. Verify details in your account before the seller sends the order.', '自行购买时使用转运', '如果自行向卖家付款，按官方转运说明获取仓库地址和所需账户识别信息。保留国内物流单号用于入库登记，并在卖家发货前复核账户页面显示的资料。'],
      ['Keep the records distinct', 'The custom-order record describes what the agent needs to buy. The forwarding record describes an incoming parcel already bought elsewhere. Put any later support request under the record that matches the route you selected.', '区分两种记录', '自助填单记录的是需要平台购买的商品，转运记录的是在别处买好并寄往仓库的包裹。后续咨询时选择与实际流程对应的记录。'],
    ], ['custom','forwarding','toolsGuide']],
  ['jersey-size-check', 'Jersey sizing and print QC on BBDBuy', 'BBDBuy 球衣尺码与印字验货',
    'Use the seller’s measurements for the exact version and verify custom details before dispatch.',
    '用所选版本的尺码表，发货前核对定制内容。',
    [
      ['Confirm the listing and version', 'Open the seller page from CNFansSP and check the variant description. The Jersey-60 sample links to Weidian item 7632511460. Check the version selected in the agent order before relying on a size chart, since related versions can use different cuts.', '确认链接和球衣版本', '由 CNFansSP 打开卖家页，查看规格说明。Jersey-60 示例微店商品号为 7632511460。相近版本可能版型不同，先核对代购订单的版本再看尺码表。'],
      ['Compare with a jersey you own', 'Measure a similar garment flat and use the same measurement convention as the seller. Compare chest width and length separately, and ask about any missing unit or measurement direction. Record the ordered size, colour and any custom print in the order summary.', '用自己的球衣做对照', '把一件版型相似的衣服平铺测量，按卖家尺码表的测量方法分别比较胸宽和衣长。对单位或测量方向有疑问时先询问，并保留下单的尺码、颜色和定制内容。'],
      ['Inspect the actual print', 'Ask for views that show front and back, and check the spelling, number and placement against the order. If something is unclear, request a close-up before international dispatch. Review return eligibility early when your item includes customisation.', '检查实际印字', '查看能显示正反面的验货照片，把印字拼写、号码与位置和订单对照。图像不清时，在国际发货前请求补拍特写。定制商品应尽早核对退换条件。'],
    ], ['example','seller','start','returns']],
];

export const guides = guideRows.map(([slug, title, titleZh, summary, summaryZh, sections, links], index) => ({
  slug, title, titleZh, summary, summaryZh, sections, links,
  published: '2026-12-14', order: index,
}));
export const recentGuides = guides.slice(0, 3);

export const sourceLabelsZh = {
  catalog: 'CNFansSP 商品目录',
  example: 'CNFansSP · 60 号球衣目录页',
  seller: '微店 · 商品 7632511460',
  start: 'BBDBuy 新手指南',
  fees: 'BBDBuy 服务费用',
  returns: 'BBDBuy 退货与退款',
  storage: 'BBDBuy 仓库存放期限',
  restriction: 'BBDBuy 运输限制',
  customs: 'BBDBuy 清关与税费',
  estimate: 'BBDBuy 运费估算',
  forwarding: 'BBDBuy 转运',
  custom: 'BBDBuy 自助填单',
  app: 'BBDBuy 应用',
  support: 'BBDBuy 客服',
  afterSale: 'BBDBuy 售后政策',
  spreadsheetGuide: 'BBDBuy 操作指南 · bbdbuy.net',
  toolsGuide: 'BBDBuy 工具指南 · bbdbuy.net',
  orderGuide: 'BBDBuy 下单指南 · bbdbuye.com',
};
