const date = '2026-12-11';
const store = 'https://www.cnfanssp.com';
const agent = 'https://vigorbuy.com';
export const references = {
  catalog: ['CNFansSP', store + '/AllProducts/'],
  jersey: ['CNFansSP Jersey-60', store + '/AllProducts/6667.html'],
  item: ['VigorBuy · 7632511460', agent + '/product/2/7632511460'],
  official: ['VigorBuy', agent + '/'],
  signup: ['VigorBuy Sign up', agent + '/signUp'],
  help: ['VigorBuy Help Center', agent + '/help-center'],
  estimator: ['VigorBuy Estimation', agent + '/estimation'],
};
function article(slug, keyword, en, zh, sources) {
  const parse = value => {
    const [title, intro, ...lines] = value.trim().split('\n');
    return { title, intro, sections: lines.map(line => line.split('|')) };
  };
  return {slug, keyword, date, en:parse(en), zh:parse(zh), sources};
}
export const guides = [
article('weidian-link','VigorBuy Weidian link',`
How to open a Weidian link in VigorBuy
Check the seller listing, match the item ID and choose your variant on the order page.
Start with the original link|Open CNFansSP’s Jersey-60 detail and select Weidian Link. Its seller URL includes itemID=7632511460. The 6667 number in the catalog address identifies the CNFansSP page. Copy the entire Weidian URL when importing a listing so the agent can identify the marketplace and item together.
Confirm the match on VigorBuy|The tested VigorBuy page uses /product/2/7632511460 and links back to the same seller URL. Compare that seller link first, then compare the current photos and options. A marketplace listing can change without the directory title changing. A title that looks slightly different on the agent page can still refer to the same seller item.
If the import shows an error|Open the original Weidian link independently. If it opens, try pasting the full URL into the official VigorBuy search box. If it has been removed, ask the seller for a current link and compare the new listing before ordering. Keep the old URL when contacting support so they can identify the failed import.`,`
如何在 VigorBuy 打开微店商品链接
核对卖家链接和商品 ID，再到下单页选择规格。
先复制微店原链接|打开 CNFansSP 的 Jersey-60 详情并点击 Weidian Link。卖家网址中包含 itemID=7632511460。CNFansSP 详情网址中的 6667 是目录页编号。导入时复制完整微店网址，让代购平台同时识别商城和商品。
在代购页核对商品|已验证的 VigorBuy 页面路径是 /product/2/7632511460，页面上的原商品链接也指向同一微店地址。先对照卖家链接，再比对当前照片和选项。卖家可以修改商品内容，目录标题可能没有同步更新。标题写法不同也可能对应同一商品。
导入失败时怎么办|先单独打开微店链接。若链接可访问，到 VigorBuy 官网搜索栏粘贴完整网址。若卖家下架商品，向卖家索取新链接，核对后再下单。联系支持时保留旧链接，方便定位导入失败的商品。`,['jersey','item','official']),
article('qc-photos','VigorBuy QC photos',`
VigorBuy QC photos: a check before shipping
Use photos from your own warehouse order to decide whether to approve the item or ask for another inspection.
Review your exact variant|Open the order once it reaches the warehouse. Lay out the seller reference photo, the option you selected and the warehouse photos side by side. Check the color, size label and quantity first. On a set, check that the warehouse photo includes each component you paid for. Prioritize details that affect fit or whether the item is usable.
Ask for the angle you need|For a jersey, request a close-up of the neckline or print if the wide shot leaves the detail unclear. For sizing, specify one meaningful measurement such as flat chest width from seam to seam and ask for the tape to be visible. Use a garment you already own as the comparison.
Document a mismatch|Save the order number, selected variant and relevant image. Send one concise description through official support, specifying the difference and the action you want considered. Hold the item at the warehouse while you wait for the response. Check any applicable after-sales timing in the order.`,`
VigorBuy 验货图：发货前检查清单
用自己订单的仓库照片决定是否发货，或是否需要补拍。
核对已选规格|商品到仓后打开订单，把卖家参考图、已选规格和仓库照片并排查看。先确认颜色、尺码标签与件数。套装要核对每件配件是否都出现在仓库照片里，优先检查影响合身或使用的细节。
说清楚需要哪个角度|如果球衣全景看不清领口或印花，请求针对位置补拍。需要验尺码时，指定如腋下接缝之间的平铺胸宽，并要求照片能读到软尺。用自己已有的合身衣服作对照。
记录不符之处|保存订单号、已选规格和相关照片。通过官方支持简短描述差异和希望处理的事项。等待回复期间先把商品留在仓库，留意订单标明的售后时限。`,['official','help']),
article('shipping-calculator','VigorBuy shipping calculator',`
How to use the VigorBuy shipping calculator
Compare routes with the same parcel inputs and save the estimate for a later comparison.
Set up one realistic parcel|Start with the destination and packed weight. Use your warehouse measurements when available. For an early estimate, leave room for packaging and measure the longest sides of the box. Choose the product category or restrictions the estimator asks about; these can affect which routes appear.
Compare like for like|Record route, estimated price and any displayed delivery window. Compare weight rules and allowed package dimensions before choosing by price. If two quotes differ, change one input at a time to find the cause. Switching from 1,500 g to 1,800 g can move the parcel into a different price step.
Recheck at parcel submission|The quote can change after packing. Compare the final billed weight and route with your notes, then review optional services and any displayed destination charges. A saved estimate helps you spot a changed assumption and explain the difference to support if needed.`,`
如何使用 VigorBuy 运费估算器
用同一组包裹参数比较线路，并保存预估结果供提交时核对。
先准备真实的包裹参数|输入目的地和打包后重量。有仓库实测值时优先使用。提前估价时为包装留出余量，量取箱子各边最突出的位置。按估算器要求选择品类或限制条件，这些选项会影响展示的线路。
统一条件再比较|记录线路、报价和页面显示的时效。比较重量计费规则和尺寸限制。两次报价不同时，每次只改一个输入以找出原因。重量从 1500 克增加到 1800 克，可能进入不同的计费档位。
提交包裹时再核算|打包后报价可能变化。用预计记录核对最终计费重量和线路，再查看增值服务和显示的目的地费用。如需咨询客服，原估算便于定位哪些条件发生了变化。`,['official','estimator','help']),
article('first-order','how to buy on VigorBuy',`
How to buy on VigorBuy: your first order
Follow one item from the CNFansSP catalog to an international parcel.
Before placing the item order|Find an item by name or category, then open its CNFansSP details and check the seller link. Register on VigorBuy if you need an account. On the purchase page, verify the marketplace ID, exact size and color, quantity and item-stage total. Save the selected option alongside the order number for later inspection.
Once the warehouse receives it|Open the warehouse item and check that the recorded option matches. Inspect your own QC photos. If a measurement or label is missing, ask for it before committing the item to a parcel. Review each item's individual status when you have multiple items, because sellers can dispatch on different days.
Before international payment|Select the approved items, confirm the destination and shipping route, and review the final parcel quote. Keep both the purchase record and the parcel record. Once the shipment is dispatched, use the tracking number associated with that parcel.`,`
VigorBuy 首单流程
从 CNFansSP 找到商品，直到提交国际包裹。
提交商品单之前|按名称或分类找到商品，打开 CNFansSP 详情核对卖家链接。需要时在 VigorBuy 注册。购买页核对商城 ID、尺码、颜色、数量和商品阶段费用。保存已选规格和订单号，方便到仓后验货。
商品到仓以后|打开仓库商品，核对规格并查看自己订单的验货图。缺少尺寸或标签照片时，在提交包裹前申请补拍。多件商品要分别确认到仓状态，因为不同卖家的发货时间可能不同。
支付国际运费之前|勾选已经验收的商品，确认目的地与线路，查看最终包裹报价。保存商品单和包裹单记录。发货后使用对应包裹的物流单号查询。`,['catalog','signup','official']),
article('spreadsheet-search','VigorBuy spreadsheet search',`
How to search the VigorBuy spreadsheet
Start with a product name, then confirm the original seller listing before you save a result.
Choose a short search term|Use a product type such as Jersey in the catalog search. The form opens CNFansSP’s own results. If a specific title returns too few matches, remove an optional word or browse the relevant category. Open the product page itself to review pictures and the source link.
Save a usable shortlist|Keep the CNFansSP detail link, original seller URL and chosen variant together. A product title can be reused by different sellers. The source URL provides the marketplace and listing ID you need to compare entries. For Jersey-60, the directory number and marketplace item number serve different purposes.
Go from browsing to buying|For the featured Jersey-60, the VigorBuy link goes directly to the matching item page. For other entries, open the detail, copy the seller URL and paste it in VigorBuy. Recheck current price and availability before selecting options.`,`
如何搜索 VigorBuy 商品目录
先用商品名称缩小范围，再核对卖家原链接。
使用简短搜索词|在目录搜索框输入 Jersey 之类的商品类别，搜索结果由 CNFansSP 提供。若完整名称匹配过少，删掉一个非必要词，或进入相关分类。点开商品详情查看图片和原始链接。
把关键信息一起收藏|同时记录 CNFansSP 详情、卖家链接和所需规格。不同卖家可能使用类似标题。通过卖家链接中的商城和商品 ID 可以准确区分。Jersey-60 的目录编号和微店商品编号用途不同。
从浏览进入代购|首页 Jersey-60 可直达匹配的 VigorBuy 购买页。其他商品先打开详情，再复制卖家 URL 到 VigorBuy。选规格前核对当前价格和库存。`,['catalog','jersey','item']),
article('order-cost','VigorBuy shipping fees and item cost',`
How to compare VigorBuy item and shipping costs
Track the product order and the parcel separately so you can compare the total with your budget.
Write down the item-stage amount|Record the selected variant, item price, domestic delivery and any other order charges shown. If you compare currencies, record the amount and currency shown at checkout. Two variants with the same thumbnail can have different order totals.
Estimate the parcel stage|Use the same destination and package inputs when comparing routes. Include optional packaging or insurance only if selected, and keep a line for any destination charges shown. If several orders share one parcel, record the parcel cost once. Divide it among items only if you need a per-item allocation.
Compare the actual records|Use the authorized item payment and the final parcel payment instead of the price on the catalog card when reconciling the total. Keep payment receipts and screenshots for any quote you want to compare. If the difference comes from a changed weight or route, note that alongside the amount.`,`
如何比较 VigorBuy 商品费和运费
分别记录商品单和包裹单，再核对合计是否符合预算。
记录商品阶段费用|写下规格、商品价格、中国境内配送费和订单显示的其他费用。比较不同货币时，同时记录结算页显示的金额和币种。两种规格即便共用缩略图，报价也可能不同。
估算包裹阶段费用|比较线路时使用相同的目的地和打包参数。只把已选包装或保险列入预算，另行记录页面显示的目的地费用。多件合包时包裹费只记一次，只有需要单件成本时再分摊。
以实际账单核销|核对总额时使用商品阶段实际支付和最终包裹支付金额。保留付款凭证与报价截图。若差价来自重量或线路变化，在金额旁标注具体原因。`,['official','estimator','help']),
article('volumetric-weight','VigorBuy volumetric weight',`
Actual vs. volumetric weight on VigorBuy
Use the route’s own billing rule to compare a bulky parcel against a compact one.
Measure the outside of the package|Actual weight is what the packed parcel weighs on a scale. Volumetric weight uses external length, width and height with a route-specific divisor and units. A light box can still take up substantial space. Confirm the units before entering measurements.
Compare a worked example|A 40 × 30 × 20 cm box has a volume of 24,000 cm³. With a hypothetical divisor of 6,000, its volumetric weight would be 4 kg. A route that charges the larger of 2.5 kg actual and 4 kg volumetric would use 4 kg before any rounding. Check the actual rule in the estimator.
Review your packing options|Compare keeping retail packaging with compact repacking only where safe for the item. Record both sets of measurements and compare the same route. After packing, use the warehouse’s actual parcel data and review the quote before paying.`,`
VigorBuy 实重与体积重
用所选线路的规则比较体积较大的包裹与紧凑包裹。
测量外包装|实重是整箱上秤的重量。体积重用箱子外部长宽高与线路规定的除数计算。轻货也可能占用较大空间。输入数据时先确认使用厘米还是其他单位。
看一个算例|40 × 30 × 20 厘米的包裹体积是 24000 立方厘米。假设除数是 6000，则体积重为 4 公斤。若线路规定按 2.5 公斤实重与 4 公斤体积重取较大值，进位前以 4 公斤计。实际规则以线路页面为准。
比较包装方案|在保证商品安全的前提下，比较保留零售包装和紧凑打包。分别记录尺寸，使用同一线路比较。打包完成后以仓库实测数据复核报价。`,['estimator','help']),
article('warehouse-storage','VigorBuy warehouse storage and consolidation',`
VigorBuy warehouse storage and consolidation
Check each item’s deadline before you wait to combine several orders.
Track items individually|Use one row per order with the stocked date, storage deadline, QC status and next action. Orders purchased together can arrive days apart. Check the storage notice for each item and bring forward the dispatch date if the earliest deadline leaves less time than expected.
Compare one parcel against two|Consolidation can combine approved items, but a bulkier parcel may hit a different size or price band. Estimate one combined parcel and two smaller parcels using the same destination and current route rules. Consider fragile items and any category restrictions alongside the total.
Submit only eligible items|Resolve missing QC information or a suspected mismatch before packing the affected item. Review the final list at submission and keep the parcel ID. Check the warehouse account for any remaining orders after the parcel is created.`,`
VigorBuy 仓库存放与合包
等待合包前，先检查每件商品的仓储期限。
逐单记录|每件商品一行，记录入库日、仓储截止日、验货状态和下一步。一起下单的商品可能隔几天才陆续到仓。若最早一件的截止日临近，应把发货计划提前。
比较一箱和两箱|合包可集中发货，但更大的箱子可能进入不同尺寸或价格档位。用相同目的地和当前线路规则分别估算一箱、两箱。价格之外还要考虑易碎品保护和品类限制。
只提交已确认商品|缺少关键验货资料或存在疑似规格差异时，先处理再将该件打包。提交前核对清单并保存包裹号。建包后再查看仓库是否仍有订单未发。`,['official','estimator','help']),
article('returns-exchanges','VigorBuy returns and exchanges',`
VigorBuy returns or exchanges after warehouse QC
Use the order’s current after-sales rules and supply evidence that identifies the exact mismatch.
Check the order before requesting action|Look for the applicable seller terms, order status and any visible deadline. Keep the item at the warehouse while you ask about options. Check whether the issue concerns the selected variant, item condition or an incomplete set. The next step can depend on that distinction.
Send a specific request|Include the order number, the option ordered, a screenshot of the offer if you have it and the matching QC photo. Say what differs and whether you are asking to exchange or return. For example, show the selected color next to the color visible in the warehouse image.
Confirm the handling and cost|Wait for the platform to confirm eligibility and any applicable charges before you make a new purchase based on the expected refund. Save support messages and check the eventual order or refund status inside VigorBuy.`,`
VigorBuy 到仓验货后的退换货
以订单显示的售后规则为准，提交能说明具体差异的证据。
先检查订单条件|查看卖家条款、当前订单状态和可见的处理截止日。咨询期间先把商品留在仓库。明确问题是规格、状态还是配件不齐，后续处理可能依情况而异。
提交具体请求|提供订单号、所选规格、现有卖家页面截图和对应的验货图。写明差异以及你希望换货还是退货。例如把下单颜色和仓库照片中的颜色并排展示。
确认处理方式和费用|等待平台确认是否可办和费用情况，再考虑补购。保留客服对话，处理后回 VigorBuy 查看订单或退款状态。`,['official','help']),
article('parcel-tracking','VigorBuy parcel tracking',`
How to track a VigorBuy parcel
Start from the parcel record once the warehouse dispatches your items.
Find the international parcel record|Item-order tracking can describe movement from the Chinese seller to the warehouse. For international delivery, open the parcel record and use the tracking number assigned to that parcel. If you split several orders across packages, keep their parcel IDs and contents separately.
Read updates in order|Record the date and wording of the most recent scan. Some routes can show different carrier references at handover. Use any carrier link displayed in the official parcel record. Check whether the latest update describes a label, a physical scan or a delivery event.
Follow up with the right data|If the parcel passes its displayed delivery window or shows an exception, save the last scan and check with the named carrier or VigorBuy support. Include parcel ID, tracking number and the date of the last update. Keep your warehouse inspection photos with the order if the delivered contents are in dispute.`,`
如何查询 VigorBuy 国际包裹
仓库发货后，从对应的包裹记录开始查。
找到国际包裹记录|商品订单物流可能显示的是卖家到中国仓库的运输。国际派送应打开包裹单，使用该包裹分配的追踪号。若多单拆成几个包裹，分别记录包裹单号和内含商品。
按时间查看扫描状态|记下最新扫描的时间和描述。部分线路交接时可能有不同承运编号，优先使用包裹记录显示的承运商入口。区分面单生成、实际扫描和派送状态。
用准确资料跟进|超过显示的配送窗口或出现异常时，保留最近扫描记录并联系承运商或 VigorBuy。提供包裹号、追踪号和最后更新时间。若收到货件内容有争议，保留仓库验货照片和订单信息。`,['official','help']),
];
import faqText from './faq.txt?raw';
export const faq = faqText.trim().split('\n').map((line, index) => {
  const [en, answer, zh, zhAnswer, source] = line.split('|');
  return {id:'q'+(index+1), date, en:{title:en,answer}, zh:{title:zh,answer:zhAnswer}, source};
});

import editorialTranslations from './editorial-translations.json';

export function editorialCopy(entries) {
  const chinese = {};
  const add = (key, value) => { chinese[key] = value; };
  for (const entry of entries) {
    const prefix = entry.slug ?? entry.id;
    add(prefix + '.title', entry.zh.title);
    if (entry.slug) {
      add(prefix + '.intro', entry.zh.intro);
      entry.zh.sections.forEach(([title, body], index) => {
        add(prefix + '.section.' + index + '.title', title);
        add(prefix + '.section.' + index + '.body', body);
      });
    } else {
      add(prefix + '.answer', entry.zh.answer);
    }
  }
  const keys = Object.keys(chinese);
  return {
    zh: chinese,
    ...Object.fromEntries(Object.entries(editorialTranslations).map(([language, copy]) => [
      language,
      Object.fromEntries(keys.map(key => [key, copy[key]])),
    ])),
  };
}
