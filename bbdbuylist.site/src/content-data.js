export const main = 'https://www.cnfanssp.com';
export const agent = 'https://www.bbdbuyeu.com';
export const officialLogo = agent + '/_next/image?url=%2Fimages%2Fhome%2Flogo.png&w=384&q=75';
export const officialIcon = agent + '/favicon.ico';
export const example = main + '/AllProducts/6667.html';
export const exampleImage = main + '/uploads/allimg/20260430/1-26043021142K50.jpg';

const help = (category, article) => agent + '/help?cat=' + category + '&article=' + article;
export const sources = {
  catalog: [main + '/AllProducts/', 'CNFansSP catalog', 'CNFansSP 商品目录'],
  jersey: [example, 'CNFansSP · Jersey-60', 'CNFansSP · Jersey-60'],
  starter: [help('daigou-guide', 'beginner-guide'), 'BBDBuy beginner’s guide', 'BBDBuy 新手指南'],
  catalogResearch: ['https://www.cnbuysheet.com/bbdbuy-spreadsheet/', 'CNBuySheet · BBDBuy spreadsheet', 'CNBuySheet · BBDBuy 商品清单'],
  qc: ['https://www.imgqc.com/agents/bbdbuy', 'ImgQC · BBDBuy QC Finder', 'ImgQC · BBDBuy QC 查询'],
  sizes: ['https://bbdbuy.org.uk/bbdbuy-spreadsheet', 'BBD Sheet · link and sizing guide', 'BBD Sheet · 商品链接与尺码指南'],
  fees: [help('daigou-guide','service-fee'), 'BBDBuy service fees', 'BBDBuy 服务费用'],
  shipping: [agent + '/estimation', 'BBDBuy shipping estimator', 'BBDBuy 运费估算'],
  restrictions: [help('delivery','restrictions'), 'BBDBuy shipping restrictions', 'BBDBuy 运输限制'],
  tax: [help('delivery','customs-taxes'), 'BBDBuy customs and taxes', 'BBDBuy 海关与税费'],
  storage: [help('after-sale','storage-period'), 'BBDBuy storage policy', 'BBDBuy 仓储期限'],
  returns: [help('daigou-guide','return-refund'), 'BBDBuy returns and refunds', 'BBDBuy 退货与退款'],
  afterSales: [help('after-sale','after-sale-policy'), 'BBDBuy after-sales policy', 'BBDBuy 售后政策'],
  cover: [help('after-sale','insurance-compensation'), 'BBDBuy insurance and compensation', 'BBDBuy 保险与赔偿'],
  contact: [help('other','contact'), 'BBDBuy contact page', 'BBDBuy 联系页'],
};

export const topics = [
  ['browse', 'Finding products', '查找商品'],
  ['order', 'Registration and orders', '注册与下单'],
  ['qc', 'Sizing and QC', '尺码与验货'],
  ['shipping', 'Shipping and after-sales', '发货与售后'],
];

export const faq = [
  ['what-is-the-spreadsheet','browse','What is the BBDBuy spreadsheet?','BBDBuy 商品清单是什么？','It is a directory for finding listings on CNFansSP. Open the matching record to see the available source photos and seller link.','这是用于查找 CNFansSP 商品的目录。打开对应详情即可查看主站提供的图片和卖家链接。','catalog'],
  ['search-for-a-product','browse','How do I search for an item?','怎么搜索商品？','Enter a product name in the search bar. The search opens the corresponding CNFansSP results page. For the featured jersey, you can also open its CNFansSP detail directly.','在搜索框输入商品名称，页面会打开 CNFansSP 对应的搜索结果。首页精选球衣也可以直接打开主站详情。','catalog'],
  ['product-id','browse','What does item ID 7632511460 refer to?','商品编号 7632511460 对应什么？','It identifies the Weidian seller listing referenced by Jersey-60. CNFansSP uses record 6667 for the detail page.','这是 Jersey-60 在微店的商品编号。CNFansSP 商品详情的站内记录编号为 6667。','jersey'],
  ['original-link','browse','Where can I find the original seller link?','在哪找原始卖家链接？','Open the CNFansSP detail and look for the marketplace button. Keep the platform name with the URL so you can check it later.','打开 CNFansSP 详情，找到原始购物平台的按钮。保存链接时同时记下平台名称，便于以后核对。','jersey'],
  ['product-images','browse','Where do the product images come from?','商品图片来自哪里？','Catalog images are loaded from CNFansSP. A catalog photo can help you pick a listing. The seller page and order QC can show different views.','目录图片直接从 CNFansSP 加载，可用于初步筛选。卖家详情和订单验货照片可能提供不同角度。','catalog'],
  ['dead-link','browse','What if a listing no longer opens?','商品链接失效怎么办？','Open the original marketplace URL first. If it still works, retry importing that link or contact BBDBuy with the exact URL. If it is gone, verify any replacement against the original seller and variant.','先打开原始平台链接。能打开的话，重新导入原链，或将完整链接发给 BBDBuy 客服。若原商品已下架，先核对替代链接的卖家和规格。','catalogResearch'],
  ['how-to-register','order','Where do I register for BBDBuy?','去哪里注册 BBDBuy？','Use the registration button in this site’s header to open the BBDBuy registration form.','点击本站顶部的注册按钮，即可打开 BBDBuy 注册表单。','starter'],
  ['paste-weidian','order','How do I import a Weidian item?','怎样导入微店商品？','Copy the full Weidian item URL into BBDBuy search. Compare the seller, item number and variant before making a selection.','将完整的微店商品地址粘贴到 BBDBuy 搜索框。选择规格前核对卖家、商品编号和款式。','starter'],
  ['taobao-and-1688','order','Can I paste Taobao and 1688 links?','可以粘贴淘宝和 1688 链接吗？','Start with the full original product URL shown by the marketplace. Check the imported page for the correct item and, on 1688, any minimum-quantity requirement.','使用平台显示的完整商品原链。导入后核对商品，查看 1688 页面是否有起订数量要求。','catalogResearch'],
  ['agent-or-catalog','order','Where are orders and payments managed?','在哪里下单和管理付款？','The BBDBuy account handles the order, payment and parcel. CNFansSP is where you open the catalog record and its source links.','订单、付款和包裹在 BBDBuy 账户内管理。CNFansSP 用来打开目录详情和商品原链。','starter'],
  ['final-price','order','Is the catalog price the amount I pay?','目录价格就是最终付款金额吗？','Use the BBDBuy order review for the selected variant. Check seller price, local delivery and any displayed fee. Estimate the international parcel separately.','以 BBDBuy 针对所选规格展示的订单费用为准。逐项核对卖家价格、中国境内运费和所列费用，再单独估算国际运费。','fees'],
  ['colour-and-variant','order','How do I make sure I picked the right option?','怎样避免选错颜色或规格？','Write down the displayed option text, quantity and a reference photo before ordering. Recheck those fields at checkout, especially when several swatches look alike.','下单前保留页面的规格原文、数量和参考照片。结算时再核对一遍，尤其是相近颜色的选项。','sizes'],
  ['qc-meaning','qc','What are QC photos?','QC 验货照片是什么？','QC photos are inspection photos. A historical photo can help you compare a listing. Use photos attached to your order when judging the item that arrived.','QC 照片是验货照片。历史照片可辅助筛选商品，判断自己收到的商品应查看订单里对应的验货照片。','qc'],
  ['when-qc','qc','When should I look for order QC?','什么时候查看订单 QC？','Check the warehouse or order details after the item arrives and enters inspection. If the order state is unclear, ask support using the order number.','商品入仓并进入验货流程后，到仓库或订单详情查看。状态不明确时，带上订单编号向客服核实。','starter'],
  ['how-to-check-qc','qc','What should I check first in QC photos?','验货照片应该先看什么？','Check the order reference, size label, color, visible damage and included pieces. Use the same angles as the seller images where possible.','先核对订单、尺码标签、颜色、可见损伤和配件数量。有条件的话，用和卖家图相同的角度对照。','qc'],
  ['sizing','qc','How should I compare a seller size chart?','怎么对比卖家尺码表？','Measure a garment you own that fits well. Keep the same unit and measurement method. Compare flat garment width with flat width, or circumference with circumference.','找一件合身的衣物实测，保持单位和测量方法一致。平铺宽度和宽度比，围度和围度比。','sizes'],
  ['mismatch','qc','What if the inspected item differs from the listing?','验货发现与商品描述不符怎么办？','Collect the order number, selected variant and photos showing the difference. Ask BBDBuy to confirm the available resolution while the item is still in the warehouse.','备好订单编号、所选规格和能说明差异的照片。商品还在仓库时，联系 BBDBuy 确认可用处理方式。','returns'],
  ['get-shipping-quote','shipping','How do I estimate BBDBuy shipping?','如何估算 BBDBuy 运费？','Use your destination, packed parcel weight and outer dimensions in the estimator. Confirm the latest quote after packing and before submitting the parcel.','在估算工具中填写目的地、打包重量和外箱尺寸。包裹打包后、正式提交前，再确认最新报价。','shipping'],
  ['chargeable-weight','shipping','Why can billed weight exceed scale weight?','为什么计费重量可能高于称重？','Some routes use parcel dimensions to calculate dimensional weight. Check how each route picks the billed weight and rounds it.','部分线路会根据包裹尺寸计算体积重量。请核对线路如何取计费重量、按哪个档位进位。','shipping'],
  ['combine-parcels','shipping','What should I check before combining orders?','合包前要核对哪些内容？','Check the destination, item restrictions, combined outer dimensions and any storage deadlines. Compare the combined quote with the cost of sending parcels separately.','核对目的地、物品限制、合包外箱尺寸和仓储期限。对比合包与分开发出的报价。','restrictions'],
  ['track-parcel','shipping','Which tracking number should I use?','应该用哪个物流单号？','A seller shipment to the warehouse and an international parcel may have different references. Open the warehouse or parcel record for the leg you are tracking.','卖家发往仓库和国际包裹可能使用不同单号。追踪哪一段，就打开对应的入库或国际包裹记录。','contact'],
  ['customs-and-returns','shipping','Where can I check taxes, restrictions and returns?','在哪里核对税费、限制和退货规则？','Use BBDBuy’s help section and the destination authority’s official information for shipment requirements. Check the order’s after-sales options for any return deadline and applicable costs.','运输要求可查 BBDBuy 帮助中心和目的地主管部门官网。退货期限和可能产生的费用要以该订单的售后选项为准。','tax'],
];
