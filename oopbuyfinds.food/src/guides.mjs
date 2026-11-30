const official = 'https://oopbuy.com';
const source = 'https://www.cnfanssp.com';
const sample = source + '/AllProducts/6667.html';
const tutorial = official + '/notice/1740653409764216834';
const buying = official + '/pages/article-details/index?id=1739829963819945985';
const estimate = official + '/estimation';
const catalog = source + '/AllProducts/';
const competitor = 'https://kakobuypicklist.com/';
const qcReference = 'https://qcradar.com/';
const article = (slug, keyword, title, summary, sections, sources) => ({ slug, keyword, title, summary, sections, sources });
export const articles = [
  article('oopbuy-spreadsheet', 'oopbuy spreadsheet', 'How to use an Oopbuy spreadsheet', 'Find an item, trace the original seller and keep the exact option through checkout.', [
    ['Start with a product type', 'Try a short term like Jersey. The search leads to CNFansSP, where you can compare names and images before choosing a listing. For broader discovery, open a category and narrow the selection using the catalog filters.'],
    ['Check the original listing', 'Open the product card on CNFansSP and compare the source marketplace, item image and available choices. Record the seller URL along with the color, size and listing ID so you can find the same offer later.'],
    ['Review the order on Oopbuy', 'Use the separate Oopbuy purchase entry or paste the full seller link into Oopbuy. Check the imported variant, quantity and local delivery charge before placing the order.'],
  ], [['CNFansSP catalog', catalog], ['Oopbuy purchase guide', buying], ['Kakobuy spreadsheet reference', competitor], ['Rep.Tools spreadsheet comparison', 'https://rep.tools/guides/oopbuy-spreadsheet']]),
  article('weidian-product-link', 'oopbuy weidian link', 'How to open a Weidian product in Oopbuy', 'Use the marketplace and seller item ID together. Jersey-60 shows how the two URLs relate.', [
    ['Find the seller item ID', 'On CNFansSP, Jersey-60 is catalog page 6667. Its original Weidian URL contains itemID=7632511460. Keep the entire Weidian URL when you copy the source because the marketplace identifies how the link should be interpreted.'],
    ['Check the import', 'Open the Oopbuy link from the source listing, or paste the original merchant link into the Oopbuy search box. Confirm that the resulting product title, image and variant belong to the same item.'],
    ['Handle a failed import', 'Open the original seller page to check that it still loads. Try the full seller URL again. If variants are missing or the import is unavailable, ask Oopbuy about that listing before ordering.'],
  ], [['Jersey-60 on CNFansSP', sample], ['Weidian original listing', 'https://weidian.com/item.html?itemID=7632511460'], ['Oopbuy purchase guide', buying]]),
  article('qc-photos', 'oopbuy qc photos', 'How to review Oopbuy QC photos', 'Use the warehouse photos for your own order to judge the received variant and visible condition.', [
    ['Separate seller and warehouse images', 'Seller photos describe the offer. Warehouse QC photos show an item received by the agent. Third-party historical photos can help you identify details to inspect, but they may show another order or variant.'],
    ['Compare against your order', 'Check the color, size tag, quantity and any details you saved from the seller listing. If a concern is outside the photographed area, describe the precise angle or detail you need and ask support about additional photos.'],
    ['Act before parcel submission', 'Keep the order number and the photos that show the issue. Ask support about available options while the item is still in the warehouse, then decide whether to include it in the parcel.'],
  ], [['Oopbuy ordering tutorial', tutorial], ['QCRadar QC reference', qcReference]]),
  article('shipping-calculator', 'oopbuy shipping calculator', 'How to use the Oopbuy shipping calculator', 'Compare shipping options using the same destination, parcel measurements and service assumptions.', [
    ['Enter an estimated parcel', 'Open the official shipping estimator and enter your destination and the package information requested. Early dimensions are estimates. Replace them with warehouse measurements when they are available.'],
    ['Compare like for like', 'Use the same inputs when comparing routes. Check any restrictions shown for the item type, the services included and whether a route charges by actual or volumetric weight. Dimensional rules can vary by line.'],
    ['Check the final parcel quote', 'Review the available line and charges again when submitting the parcel. If you change the contents or packaging, rerun the comparison with the updated weight and dimensions.'],
  ], [['Oopbuy shipping estimator', estimate], ['Oopbuy ordering tutorial', tutorial]]),
  article('order-tutorial', 'how to buy on oopbuy', 'How to place your first Oopbuy order', 'Follow the order from link import through warehouse inspection and parcel submission.', [
    ['Import and choose an option', 'Paste the original seller URL into Oopbuy. Pick the color, size and quantity from the imported options. Compare the order summary with the seller listing and read any restrictions shown for the item.'],
    ['Place and track the order', 'Review the displayed amounts and pay through the official order screen. Follow the order status in your Oopbuy account. The seller sends the item to the agent warehouse after procurement.'],
    ['Create the parcel', 'Once eligible items are in the warehouse, review their photos and select the items to ship. Check the delivery address and available lines before creating a waybill and reviewing the international shipping charge.'],
  ], [['Oopbuy purchase guide', buying], ['Oopbuy ordering tutorial', tutorial]]),
  article('taobao-1688-links', 'oopbuy taobao 1688', 'Opening Taobao and 1688 links in Oopbuy', 'Preserve the full marketplace URL and check price and order quantity after import.', [
    ['Keep the marketplace URL', 'Copy the link from the original listing and paste it into Oopbuy. If a shared short link fails, open it first and use the destination product page. Save the seller URL alongside any translated product name.'],
    ['Read the selected offer', 'Confirm the option and quantity in the Oopbuy order form. In a listing with multiple purchase quantities or offers, check what the displayed unit price applies to and whether the requested quantity can be ordered.'],
    ['Check discrepancies', 'If the title, picture or available size changes after import, compare with the seller page before paying. Send the full link and the desired option to support if the import is incomplete.'],
  ], [['Oopbuy purchase guide', buying], ['OopBuy Spreadsheet Taobao reference', 'https://oopbuy-spreadsheet.com/articles/how-to-buy-from-taobao']]),
  article('size-chart', 'oopbuy size chart', 'How to check sizes before buying through Oopbuy', 'Compare the seller chart with a similar garment you already own.', [
    ['Find the chart for the chosen variant', 'Open the original listing and look for its measurement chart. Confirm the units and whether the chart describes the garment laid flat or a body measurement. Different listings can measure the same point differently.'],
    ['Measure a comparable garment', 'Lay a similar garment flat and measure the points named in the seller chart. For example, compare flat chest width to flat chest width, and measure length from the same starting point shown in the diagram.'],
    ['Save the order choice', 'Keep the chart and the selected size together in your notes. When warehouse photos are available, compare the visible size label to the chosen option and ask support about any mismatch before shipping.'],
  ], [['Oopbuy purchase guide', buying], ['Kakobuy sizing and product reference', competitor]]),
  article('fees-and-price', 'oopbuy shipping fees', 'How to compare Oopbuy item and shipping costs', 'Track the seller price, shipping within China and international parcel quote separately.', [
    ['Read the current order total', 'Use the spreadsheet price for shortlisting. On Oopbuy, confirm the selected variant price, quantity and shipping within China. Record the currency used throughout your comparison.'],
    ['Estimate the parcel cost', 'Use the official estimator for your destination and estimated package. Update the estimate once you know the warehouse measurements, then read the final charges on the parcel screen.'],
    ['Compare the same basket', 'When comparing two scenarios, keep the items, quantities and destination fixed. List the charges shown at each stage so a cheaper item price cannot hide a more expensive total.'],
  ], [['Oopbuy purchase guide', buying], ['Oopbuy shipping estimator', estimate]]),
  article('warehouse-and-parcels', 'oopbuy warehouse parcel', 'From Oopbuy warehouse to international parcel', 'Organize received items, address details and parcel options before you submit shipping.', [
    ['Review what has arrived', 'Check the warehouse status for each order line and review its images and selected variant. Keep a list of the specific items that should travel together.'],
    ['Create the waybill', 'Select the eligible items in the warehouse and review your delivery information. Check the address spelling, postal code and phone number, then read the shipping line details shown for the parcel.'],
    ['Keep purchase and parcel records', 'Save the order and parcel references so you can distinguish a seller shipment to the warehouse from the international parcel. Use the relevant reference when contacting support.'],
  ], [['Oopbuy ordering tutorial', tutorial], ['Oopbuy shipping estimator', estimate]]),
  article('returns-and-refunds', 'oopbuy returns and refunds', 'What to prepare for an Oopbuy return request', 'Gather order details and photos early, then confirm eligibility with Oopbuy support.', [
    ['Identify the issue', 'Write down the order reference and selected option. Compare the seller description, item received and any photos that show the mismatch. Point to the exact size tag, color or damage instead of sending an unexplained image.'],
    ['Ask about the specific item', 'Contact Oopbuy through the official account interface and ask what options apply at the current order stage. Confirm the timing, expected charges and any seller conditions before requesting a return.'],
    ['Keep the item available', 'If the item is still in the warehouse, check the resolution before adding it to an international parcel. Keep the message history and review the status in your account.'],
  ], [['Oopbuy official site and after-sales navigation', official], ['Oopbuy ordering tutorial', tutorial]]),
];
export const faqs = [
  ['Where are the Oopbuy QC photos?', 'Check the warehouse entry for your received order. The listing gallery shows the seller’s images.', 'qc-photos'],
  ['How can I estimate Oopbuy shipping?', 'Enter your destination and estimated parcel measurements in the official shipping estimator.', 'shipping-calculator'],
  ['How do I open a Weidian item in Oopbuy?', 'Copy the full Weidian seller link from the product detail page and open it through Oopbuy.', 'weidian-product-link'],
  ['What is this Oopbuy spreadsheet?', 'It is an independent directory for browsing CNFansSP listings and finding seller links.', 'oopbuy-spreadsheet'],
  ['Where do I search the catalog?', 'Use the search box on the home page. It sends your query to CNFansSP results.', 'oopbuy-spreadsheet'],
  ['Where do category links go?', 'Each link opens the matching CNFansSP category.', 'oopbuy-spreadsheet'],
  ['Where are product details?', 'Select a product card to open its listing on CNFansSP.', 'oopbuy-spreadsheet'],
  ['Where can I register?', 'Use the register button in the header to open the Oopbuy account form.', 'order-tutorial'],
  ['Which ID identifies Jersey-60?', '7632511460 identifies the original Weidian item. 6667 identifies the CNFansSP detail page.', 'weidian-product-link'],
  ['Can I copy only the product ID?', 'Copy the complete seller URL so you preserve both the marketplace and its product identifier.', 'weidian-product-link'],
  ['What if a product link stops working?', 'Open the original seller page and check availability. Try importing the complete seller URL again.', 'weidian-product-link'],
  ['Can I import Taobao or 1688 links?', 'Oopbuy’s purchase guide describes pasting original marketplace URLs into its search bar.', 'taobao-1688-links'],
  ['How do I avoid selecting the wrong variant?', 'Compare the imported picture, variant name, color, size and quantity against the original seller listing.', 'taobao-1688-links'],
  ['Where do I check the seller size chart?', 'Open the original listing and compare its measurement points with a garment you own.', 'size-chart'],
  ['Does the catalog price include international shipping?', 'Check item and domestic costs in the order summary and international shipping in the parcel quote.', 'fees-and-price'],
  ['When should I update the shipping estimate?', 'Update it when the parcel contents, final weight or package dimensions change.', 'shipping-calculator'],
  ['Which items can I add to a parcel?', 'Review the eligible items shown in your Oopbuy warehouse when creating the waybill.', 'warehouse-and-parcels'],
  ['What if a QC photo misses an important detail?', 'Ask official support about photographing the specific part or measurement you need.', 'qc-photos'],
  ['How do I report the wrong size or color?', 'Keep the order reference, requested variant and photos, then contact support with the exact mismatch.', 'returns-and-refunds'],
  ['When should I ask about a return?', 'Contact support when you identify an issue and confirm eligibility before sending the item internationally.', 'returns-and-refunds'],
  ['Where do I track an order or parcel?', 'Use the order and parcel references in your official Oopbuy account.', 'warehouse-and-parcels'],
  ['Where do I enter payment details?', 'Use the official Oopbuy order or parcel payment screen for the corresponding charge.', 'order-tutorial'],
].map(([question, answer, related]) => ({ question, answer, related }));
