const help = 'https://orientdig.com/help-center';
const official = 'https://orientdig.com/';
const catalog = 'https://www.cnfanssp.com/AllProducts/6667.html';
const packing = 'https://kako-spreadsheets.org/orientdig-spreadsheet';
const tracking = 'https://mgt.orientdig.com/help-center/how-to-check-logistics-information-after-the-package-was-sent-out/';
const status = 'https://mgt.orientdig.com/help-center/status-of-the-shopping-agent-orders/';
const logistics = 'https://mgt.orientdig.com/help-center/logistics-platform-introduction/';

export const guides = [
  {
    id: 'orientdig-spreadsheet-how-to-order', keyword: 'OrientDig spreadsheet · how to order', sources: [official,catalog],
    en: ['How to order from an OrientDig spreadsheet',
      'A spreadsheet is a shortcut to a seller listing. Start with Jersey-60 on CNFansSP, follow its Weidian link, and compare the seller and item ID with the listing presented by OrientDig. Keep that source link in case the spreadsheet entry changes.',
      'Choose the actual color, size and quantity in the agent order. Compare the item subtotal and domestic seller freight before paying. Save a screenshot of your chosen variant if the choices use abbreviations or inconsistent names.',
      'After warehouse receipt, check QC against the variant you selected. When satisfied, submit eligible items in a parcel and compare international delivery charges. This is a separate shipping decision from the original product order.'],
    zh: ['如何从 OrientDig 商品表下单',
      '商品表用于定位原卖家。以 CNFansSP 上的 Jersey-60 为例，先打开详情页里的微店链接，再核对 OrientDig 显示的卖家和商品编号。保存原链接，方便商品表更新后复查。',
      '下单时在代购页面选定颜色、尺码及数量，付款前核对商品小计与国内段运费。如果规格使用缩写或命名前后不一致，把实际选择截图留存。',
      '入库后用质检照片核对所选规格。确认无误后，将符合条件的商品提交为包裹并比较国际运费。国际运送是在商品订单之后单独决定的。']
  },
  {
    id: 'orientdig-weidian-link-converter', keyword: 'OrientDig Weidian link converter · product ID', sources: [official,catalog],
    en: ['How to open a Weidian link in OrientDig',
      'Copy the original public item URL and paste it into OrientDig search. With Jersey-60, the original Weidian link has itemID=7632511460. The CNFansSP detail ends in 6667.html, which identifies a different record in the catalog.',
      'Compare the returned listing image, seller and available options before choosing a variant. If someone sends a short link, open it first to obtain the full marketplace address. Keep the marketplace and item ID together when sharing a product.',
      'If the seller link works but the agent cannot load the item, try importing the full seller URL again. If it still fails, send the original URL and error to support. If the seller page no longer exists, ask for a current listing.'],
    zh: ['如何在 OrientDig 打开微店链接',
      '复制原始商品链接，粘贴到 OrientDig 搜索框。Jersey-60 的微店链接含 itemID=7632511460。CNFansSP 的 6667.html 是该站目录中的独立记录。',
      '先对比导入结果的图片、卖家及可选规格，再选择变体。收到短链接时，先打开获取完整原始网址。分享商品时一起保留平台名称和商品编号。',
      '卖家链接可用但代购页面加载失败时，可以重新导入完整原网址。如果仍失败，把原链接和报错交给客服。原卖家页面已失效时，找卖家确认新链接。']
  },
  {
    id:'orientdig-qc-photos',keyword:'OrientDig QC photos · warehouse inspection',sources:[official,help],
    en:['How to review OrientDig QC photos',
      'Start with identity checks: compare the order variant with the photographed item and label. For a jersey, look for size, front and back graphics, any name or number and obvious stitching issues. Compare against evidence for the exact color and version you ordered.',
      'Use a measurement photo when fit matters. For example, ask for chest width measured flat from underarm to underarm and specify centimeters. Compare it with a garment you own using the same method and tolerance.',
      'Record a mismatch before submitting the parcel. Include the order number and the specific image showing the problem. Warehouse photos show visible condition and selected details. They do not establish authenticity or performance.'],
    zh:['如何查看 OrientDig 质检照片',
      '先核对照片内商品和标签是否对应订单。以球衣为例，重点看尺码、前后图案、姓名或号码，以及明显的走线问题，拿所购颜色和版本的参考图对照。',
      '如果合身很重要，可以要求带标尺的照片。例如让仓库把衣服平铺，用厘米测量两侧腋下的直线距离，再用同样方法测量自己已有的衣服作对比。',
      '提交包裹前记录错发或缺陷，附订单号和最能说明问题的照片。仓库照片可以检查可见状态和细节，无法单独证明真伪或实际性能。']
  },
  {
    id:'orientdig-shipping-cost',keyword:'OrientDig shipping calculator · shipping cost',sources:[help,packing],
    en:['How to estimate OrientDig shipping costs',
      'Separate the landed cost into product price, Chinese domestic freight, agent services, and international shipping. Budget for destination charges where applicable. Keep the currency next to each figure and compare all quotes at the same exchange rate.',
      'Enter destination, estimated packed weight and box dimensions in the available freight estimator. Compare two eligible routes with identical measurements. Check the route’s billing increment and whether it uses actual or dimensional weight.',
      'Run the comparison again after packing. Save a quote before deciding and use the current parcel screen for the amount due. A sample calculation is only as good as the dispatch dimensions and route terms entered.'],
    zh:['如何估算 OrientDig 国际运费',
      '把到手成本拆成商品价、中国国内运费、代购服务和国际运费，适用时预留目的地费用。每个金额标出币种，并用相同汇率比较。',
      '在运费估算页填写目的地、预估打包重量和外箱尺寸。用同一组测量值比较两条可用线路，查看计费进位规则，以及采用实重还是体积重。',
      '打包后用实测数据重算。决定前保存报价，实际应付以包裹页为准。运费估算的准确度取决于输入的发货尺寸和线路规则。']
  },
  {
    id:'orientdig-rehearsal-packing',keyword:'OrientDig rehearsal packing · volumetric weight',sources:[help,packing],
    en:['OrientDig rehearsal packing and volumetric weight',
      'Measure the outer box. Under a hypothetical route using a 5,000 divisor, a 40 × 30 × 25 cm parcel has 6 kg dimensional weight. If that route charges the greater of actual and dimensional weight, a scale weight of 4 kg would still be billed on 6 kg before rounding.',
      'Consider a trial packing service when measurements could change the route you choose. Ask whether removable packaging contributes materially to size, and weigh any savings against the protection the original packaging provides.',
      'Use the actual divisor, rounding rules and size limits from the current route. If the final packed measurements exceed a limit, compare another eligible line or evaluate splitting the parcel with two complete quotes.'],
    zh:['OrientDig 预打包与体积重怎么算',
      '以外箱尺寸计算。假设某线路的除数为 5000，40 × 30 × 25 厘米的包裹体积重是 6 公斤。如果线路按实重和体积重取较大值，即便秤重只有 4 公斤，进位前也会以 6 公斤计费。',
      '如果尺寸变化可能改变选线，可以考虑预打包。先确认可拆的包装是否明显增加体积，再权衡节省金额和原包装带来的保护。',
      '以当前线路的除数、进位规则和尺寸限制为准。打包后超限时，比较其他可用线路，或者分别计算拆成两个包裹的完整报价。']
  },
  {
    id:'orientdig-warehouse-storage',keyword:'OrientDig warehouse storage · storage deadline',sources:[official,help,packing],
    en:['Managing OrientDig warehouse storage',
      'Track each item’s warehouse receipt date, displayed storage deadline and QC status. Items ordered on the same day can arrive separately. Review the earliest deadline before waiting for a late seller shipment.',
      'Keep a short list of items ready for dispatch and those waiting for inspection, an exchange or a seller response. If an expiry is approaching, check the account for extension options or request instructions from support.',
      'Before consolidating, check size and contents restrictions for the intended line. Compare dispatching ready items now with waiting for the remaining order using real parcel estimates and each item’s deadline.'],
    zh:['如何管理 OrientDig 仓储期限',
      '记录每件商品的实际入库日、页面显示的仓储截止日和质检状态。同天下单的商品可能分批到货，等待发货较慢的卖家前，先看最早到期的是哪一件。',
      '分开记录可发货商品，以及待检查、待换货或等待卖家回应的商品。临近到期时，查看账户中的续存选项，或向客服确认处理方式。',
      '合箱前检查计划使用的线路对尺寸和品类的限制。用实际包裹报价和每件商品的到期日，比较先发已到货商品和等待齐货两种方案。']
  },
  {
    id:'orientdig-return-refund',keyword:'OrientDig return refund · exchange before shipping',sources:[official,help],
    en:['How to request an OrientDig return or refund',
      'Contact the order agent while the item is still at the warehouse. Include the order number, what you ordered, what arrived and a clear photo when possible. State whether you want an exchange or return.',
      'Ask the agent to confirm seller eligibility, the deadline and any domestic return charges. Keep the order out of your international parcel until the agent confirms what can be done. If multiple items are affected, identify each variant separately.',
      'Once the request is accepted, follow it in your account. Compare the confirmed refund with the original payment and the agent’s stated deductions. Internationally dispatched items require the separate after-sales procedure applicable to that parcel.'],
    zh:['如何申请 OrientDig 退换货及退款',
      '商品仍在仓库时联系订单专员。提供订单号、原规格、实收情况以及清楚的照片，并说明希望换货还是退货。',
      '请专员确认卖家是否接受、申请截止日和可能产生的国内退件费用。处理方式明确前先别把该商品纳入国际包裹。多件商品有问题时分别标出对应规格。',
      '申请受理后在账户中跟进进度，核对原支付金额、确认退款和明确告知的扣费。已经国际发运的商品按该包裹适用的售后程序处理。']
  },
  {
    id:'orientdig-parcel-tracking',keyword:'OrientDig parcel tracking · tracking not updating',sources:[tracking,status,logistics],
    en:['How to track an OrientDig parcel',
      'Open your account’s Parcel area and select Tracking Details for the dispatched parcel. Use its international tracking number with the carrier. A seller’s domestic number only covers movement to the shopping agent warehouse.',
      'Check the time and location of the last scan and the delivery window shown in the parcel record. Gaps can occur around export, transit, customs and domestic-carrier handoff. A label or packaging status alone does not prove a carrier has collected the parcel.',
      'If the quoted window has passed, send support the parcel number, current carrier, last scan and any reason shown. If the carrier flags an address issue or requests information, use its official contact channel.'],
    zh:['如何追踪 OrientDig 包裹',
      '进入账户的包裹页面，查看已发出包裹的物流详情，并用国际运单号在承运方查询。卖家的国内运单仅覆盖送往代购仓库这段。',
      '核对最后一次扫描的时间和地点，以及包裹记录中的预估送达范围。出口、中转、清关与交接本地承运商时可能出现断更。仅有面单或打包状态，不能证明承运商已揽收。',
      '超过页面显示的预计时效时，把包裹号、承运商、最后扫描记录和页面提示发给客服。若承运商提示地址或资料问题，通过其官方渠道处理。']
  },
  {
    id:'orientdig-combine-parcels',keyword:'OrientDig parcel consolidation · combine warehouse orders',sources:[official,help,packing],
    en:['How to combine warehouse orders in one parcel',
      'Select eligible, QC-approved warehouse items and confirm the earliest storage deadline. Set aside any item with an open return request. Check whether all selected goods qualify for the same destination and line.',
      'If you are comparing a split with a single parcel, quote both cases using packed dimensions. For example, combining clothing with a large shoe box may increase dimensional weight even when the clothing adds little scale weight.',
      'Review protection options, delivery address and the total before payment. Save the contents list of each parcel so you can match the eventual tracking number and quickly identify which order belongs to each shipment.'],
    zh:['如何把 OrientDig 仓库订单合成一个包裹',
      '挑出可出库且已确认质检的商品，确认最早到期日。售后处理中商品先单列。核对已选商品能否走同一目的地和线路。',
      '比较分箱与合箱时，两种方案都用打包尺寸询价。例如衣服和大鞋盒合箱时，衣服本身重量虽轻，但箱子变大可能推高体积重。',
      '付款前检查防护选项、收件地址和总价。保存每个包裹的商品清单，后续能把运单号与具体商品对应起来。']
  },
  {
    id:'orientdig-taobao-weidian-1688',keyword:'OrientDig Taobao Weidian 1688 · marketplace links',sources:[official,help],
    en:['Buying Taobao, Weidian or 1688 listings through OrientDig',
      'Start from the original marketplace URL. Keep the item identifier and seller attached to your shortlist, because listings that use similar photos can offer different batches, sizes and domestic freight.',
      'Compare the actual variant price and quantity conditions in each listing. With a listing offering several price tiers, check the threshold for your chosen quantity before comparing it with a one-piece quote elsewhere.',
      'Decide using seller listing evidence and total order cost. Record the exact variant, selected quantity and any instructions you need the agent to pass on. If an import omits important options, ask support before paying.'],
    zh:['通过 OrientDig 购买淘宝、微店和 1688 商品',
      '从原平台链接开始。收藏时连同商品编号和卖家一起保存，因为使用相似图片的链接可能有不同批次、尺码和国内运费。',
      '比较每条链接的实际规格价和数量条件。有多档价格的链接要先核对自己购买数量对应的门槛，再与其他平台的单件报价比较。',
      '结合卖家原页面证据和订单总额作决定。记下实际规格、数量和需要代购转达的备注。若导入页缺少重要规格，付款前先找客服确认。']
  }
];

export const faq = [
 ['stalled-tracking','Why has my parcel tracking stopped?','Check the last carrier scan against the delivery window in your parcel record. If the window has passed, send the parcel number and most recent scan to support.','物流为什么断更？','对照承运商最后扫描与包裹预计时效，超出预计范围时将包裹号及最后扫描发给客服。'],
 ['dimensional-weight','What is dimensional weight?','It converts outside box dimensions into a billing weight using the route’s divisor. Compare it to scale weight using the route’s published rules.','什么是体积重？','按线路除数将外箱体积换算成计费重量，再按照线路规则与实重比较。'],
 ['qc-size','Can I check jersey size in QC photos?','Check the size tag first. For fit, request a flat measurement at specific points and compare it with an item you already own.','质检照片能核对球衣尺码吗？','先看尺码标签，判断合身度时可申请指定测量点的平铺尺寸，与自己的衣服对照。'],
 ['use-sheet','What is the OrientDig spreadsheet?','It is a catalog that helps you find original marketplace listings through CNFansSP and open them in OrientDig.','OrientDig 商品表是什么？','这是一个目录，可通过 CNFansSP 定位原卖家链接，并从 OrientDig 打开商品。'],
 ['search','Where does the search box lead?','It opens the matching keyword results on CNFansSP.','搜索框会跳到哪？','会打开 CNFansSP 对应该关键词的搜索结果。'],
 ['categories','Where do category links go?','They open the corresponding category page on CNFansSP.','分类链接会跳到哪？','会跳到 CNFansSP 对应分类页面。'],
 ['jersey','What is item 7632511460?','It is the Weidian item behind CNFansSP’s Jersey-60 listing. The catalog record is 6667.html.','7632511460 对应哪件商品？','对应 CNFansSP 的 Jersey-60 微店商品，主站目录记录为 6667.html。'],
 ['registration','How do I register?','Use Sign up to open the OrientDig registration page.','如何注册？','点击注册，进入 OrientDig 官网注册页面。'],
 ['weidian','How do I import a Weidian item?','Paste the full original Weidian item URL into OrientDig search. Compare the result with the seller’s variant and price.','如何导入微店商品？','把完整的微店商品链接粘贴到 OrientDig 搜索框，再核对变体和价格。'],
 ['marketplaces','Can I use Taobao or 1688 links?','OrientDig lists both marketplaces as supported. Import the original listing URL and check the exact variant before paying.','淘宝和 1688 链接能用吗？','OrientDig 官网列出支持这两个平台。导入原始商品链接，付款前核对实际规格。'],
 ['unavailable','What if the listing no longer loads?','Open the original seller page. If it was removed, ask the seller for a live listing. If only the import fails, send support the full URL and error.','商品链接打不开怎么办？','先检查原卖家页面，已下架可请卖家提供新链接。仅导入失败时，向客服提供完整地址和报错。'],
 ['price','Does the displayed price include international shipping?','The catalog price is the product figure. Check order charges and international parcel freight separately.','展示价格含国际运费吗？','目录显示商品价格，订单费用与国际包裹运费要分别核对。'],
 ['received','When do warehouse QC photos appear?','OrientDig describes taking QC photos after warehouse receipt. Check the warehouse record for the specific order.','什么时候能看到质检照片？','OrientDig 说明入库后会拍质检照片，具体查看该订单的仓库记录。'],
 ['wrong-item','What if the QC photos show the wrong color?','Keep the item out of the parcel and contact the order agent with your order number, expected color and photo.','质检照片颜色不对怎么办？','先不要将该商品放入包裹，提供订单号、所选颜色及照片给订单专员。'],
 ['deadline','How do I check my storage deadline?','Review the warehouse details for each item, especially the earliest arrival if you plan to consolidate.','怎样查仓储截止日？','逐项查看仓库记录。准备合箱时尤其要关注最早到期的商品。'],
 ['packing','Should I request rehearsal packing?','Consider it if accurate outside dimensions would change your eligible route or the billed weight. Confirm whether your account offers the service.','什么时候值得申请预打包？','准确外箱尺寸会影响路线可选性或计费重量时值得考虑，先确认账户可用的服务。'],
 ['combine','Can I ship goods from different sellers together?','OrientDig offers parcel consolidation. Use the parcel workflow to see which warehouse items can travel together.','不同卖家的商品能一起发吗？','OrientDig 提供合箱功能，在包裹流程中核对哪些仓库商品可同包发运。'],
 ['line','How do I compare international lines?','Use the same destination, packed dimensions, weight and item list for each quote. Check the route restrictions and total payable.','如何比较国际线路？','采用相同目的地、打包尺寸、重量与品类询价，再核对线路限制和总金额。'],
 ['return','When should I ask for a return?','Contact the order agent before international shipment. Ask for the seller deadline, eligibility and any local return charges.','什么时候申请退货？','在国际发运前联系订单专员，确认卖家退货期限、资格及国内退件费用。'],
 ['tracking-number','Which tracking number should I use?','Use the international number in Parcel Tracking Details after dispatch. The seller number tracks the domestic leg to the warehouse.','应该用哪个运单号？','发运后在包裹物流详情查国际运单号。卖家运单号只跟踪到仓库的国内段。'],
 ['shipping-status','Does Packaging Completed mean the parcel has shipped?','The official status guide distinguishes completed packing from Shipped, when the courier has collected the parcel.','打包完成等于已经发货吗？','官方状态说明区分打包完成和已发运，后者表示包裹已由承运商揽收。'],
 ['address','What should I verify before submitting a parcel?','Check receiver details, the item list, route eligibility, packed weight and freight total. Keep a copy of the quote and order references.','提交包裹前要核对什么？','检查收件信息、物品清单、线路资格、打包重量和运费总额，留存报价及订单编号。']
].map(([id,q,a,zhQ,zhA])=>({id,en:[q,a],zh:[zhQ,zhA]}));

export const faqSources = [official,help,catalog,tracking,status,packing];
