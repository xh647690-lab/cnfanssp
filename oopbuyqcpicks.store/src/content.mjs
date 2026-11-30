export const sources = {
  guide: ['Oopbuy purchasing guide', 'https://oopbuy.com/pages/article-details/index?id=1739829963819945985'],
  estimate: ['Oopbuy shipping estimator', 'https://oopbuy.com/estimation'],
  catalog: ['CNFansSP catalog', 'https://www.cnfanssp.com/AllProducts/'],
  sample: ['CNFansSP Jersey-60', 'https://www.cnfanssp.com/AllProducts/6667.html'],
  seller: ['Weidian Jersey-60 listing', 'https://weidian.com/item.html?itemID=7632511460'],
  qc: ['Oopbuy product information', 'https://oopbuy.com/pages/goods/details?channel=TAOBAO&id=00005VrhNjoI-cAYkkIbyNFpIpr-UaeDNZUkw6Z3vvwnUDo'],
};
export const faqs = [
  ['What is an Oopbuy spreadsheet?', 'A product directory where you can discover seller listings. This directory reads product data from CNFansSP.'],
  ['How do I search this spreadsheet?', 'Enter a product name such as Jersey in the search box. The results open on CNFansSP.'],
  ['Where do product cards take me?', 'Each image or product card opens its CNFansSP detail page.'],
  ['Where do I create an account?', 'Use Register on Oopbuy to open the official account registration page.'],
  ['How do I buy a product?', 'Open its CNFansSP details and select Oopbuy from the available purchase platforms. Review the imported listing before placing an order.'],
  ['Can I use a seller URL directly?', 'Paste the complete seller URL into Oopbuy and check whether the listing imports.'],
  ['What is the Jersey-60 item ID?', 'The Weidian seller listing uses item ID 7632511460. CNFansSP shows it on detail page 6667.'],
  ['What if a product link stops working?', 'Open the seller link from CNFansSP. If the seller has removed the listing, use the catalog to find another listing.'],
  ['Where are product photos hosted?', 'This preview loads product images directly from CNFansSP.'],
  ['Are the catalog photos QC photos?', 'The catalog displays source-listing images. For photos of your purchased item, check the inspection section of your Oopbuy order.'],
  ['What should I look for in QC photos?', 'Compare the chosen size label, color, visible condition and any measurements you can verify against the seller listing.'],
  ['Where do I check the size chart?', 'Use the chart attached to the seller listing and compare it with measurements from a garment that fits you.'],
  ['Where do I select color and size?', 'Select the variant on the imported Oopbuy listing before adding it to your cart.'],
  ['Does the catalog price include international shipping?', 'Use the catalog price for comparison. Check actual item charges at checkout and estimate international shipping separately.'],
  ['How do I estimate international shipping?', 'Enter the destination, product type, weight and available parcel dimensions in the Oopbuy shipping estimator.'],
  ['Why does the estimate ask for parcel dimensions?', 'Dimensions help compare routes for packages that take up more space, even when their scale weight is low.'],
  ['What happens after I place an order?', 'The agent purchases the item from the seller. Use the Oopbuy order page to follow the purchase and warehouse stages.'],
  ['Can I combine items for shipping?', 'Check which items have arrived at the warehouse and whether Oopbuy lets you select them together when creating a parcel.'],
  ['How do I handle an incorrect or damaged item?', 'Open the order and contact Oopbuy support with the chosen variant and relevant photos before submitting the parcel.'],
  ['Where do I check payment methods?', 'Review available methods and the amount shown on the official Oopbuy checkout page.'],
  ['Does the language switch translate seller listings?', 'The language switch changes the directory navigation and interface. Seller names and product titles come from CNFansSP.'],
  ['Does the purchase link include a referral code?', 'The Jersey-60 purchase button preserves the inviteCode parameter provided by CNFansSP.'],
];

const make = (slug, title, summary, sections, refs) => ({ slug, title, summary, sections, refs });
export const articles = [
  make('oopbuy-spreadsheet-guide','How to use an Oopbuy spreadsheet','Find listings by category and trace each result back to its seller.',[
    ['Start with a category or product name','Search for a garment type, then open a CNFansSP result to see its photos and seller link. Searching “Jersey” is a useful starting point if the original name varies across sellers.'],
    ['Check the listing before changing sites','Record the marketplace, item ID and the variant you want. If two results use the same photo, compare their seller links and variant menus before deciding which one to open.'],
    ['Review the imported item','Choose Oopbuy from the purchase links. Compare the imported title, price and selected option with the original seller page before adding the item to your cart.'],
  ],['catalog','guide']),
  make('oopbuy-weidian-link','How to open a Weidian link in Oopbuy','Use Jersey-60 to check which identifier belongs in a product link.',[
    ['Find the seller’s item ID','On the CNFansSP Jersey-60 page, the catalog route ends in 6667.html. The visible product ID is 7632511460, which also appears as itemID in the Weidian URL.'],
    ['Open the source purchase link','Choose Oopbuy in the platform selector. For this item the Oopbuy URL includes the marketplace and the seller item ID. A separate inviteCode parameter accompanies the main link.'],
    ['Compare the two listings','Verify the option names and images in both pages. If the agent loads a different product or the link fails, open the complete Weidian URL from CNFansSP and retry it in Oopbuy search.'],
  ],['sample','seller','guide']),
  make('oopbuy-qc-photos','How to check Oopbuy QC photos','Compare warehouse photos with the item and variant you ordered.',[
    ['Keep the order details handy','Before opening the photos, write down the ordered size, color and any seller instructions. The catalog photo is your listing reference while warehouse photos show the item received for your order.'],
    ['Review the visible details','Look for the size label, color, stitching and any damage in the available images. If the batch or color is ambiguous in a close-up, compare it with a full item photo.'],
    ['Document any discrepancy','Keep the photo that shows the issue and the order option you chose. Send both through Oopbuy support while the parcel is still in the warehouse.'],
  ],['qc']),
  make('oopbuy-shipping-estimator','How to use the Oopbuy shipping calculator','Compare routes using the same destination, weight and dimensions.',[
    ['Enter a consistent package profile','Select the destination and product type, then enter weight in grams and dimensions in centimetres. If you are estimating before arrival, keep a note of the assumptions.'],
    ['Compare route conditions','Use the same package profile across routes. Compare the resulting quote and any displayed route restrictions before choosing which options to revisit.'],
    ['Recheck before submitting','Replace your estimate with the warehouse measurements when available. Compare those inputs against the parcel you are about to submit.'],
  ],['estimate']),
  make('oopbuy-first-order','Oopbuy first order checklist','Follow an item from the original listing through agent checkout.',[
    ['Verify the seller first','Open the original listing, read the variant chart and record the seller item ID. Register or sign in on Oopbuy when you are ready to create the order.'],
    ['Review the order before payment','Check color, size, quantity, displayed item amount and China shipping. Keep any customization notes with the exact variant they refer to.'],
    ['Follow warehouse and parcel steps','After checkout, follow the procurement status in your account. Review the inspection and confirm destination and shipping inputs before creating the international parcel.'],
  ],['guide','estimate']),
  make('oopbuy-size-chart','How to read a seller size chart for Oopbuy','Use measurements from a garment that already fits.',[
    ['Check how the seller measures','Confirm units and whether chest or waist is a flat measurement or circumference. A 55 cm flat chest width corresponds to roughly 110 cm around the garment.'],
    ['Measure a comparable garment','Lay a similar item flat and measure at the same points. Compare chest, length and sleeve together so that a label like L does not drive your whole decision.'],
    ['Match the exact variant','Check the chart for the specific seller and model. Verify that the option carried into the Oopbuy cart matches the size from the chart.'],
  ],['seller','guide']),
  make('oopbuy-product-link-fix','How to troubleshoot a broken Oopbuy product link','Check the marketplace and original seller page when an import fails.',[
    ['Open the original source','Return to CNFansSP and find the listed marketplace link. Check whether the seller page opens and still shows the product you intended to buy.'],
    ['Retry with the complete URL','Paste the seller URL into Oopbuy search. A bare ID can leave the marketplace ambiguous, so keep the host and item query together.'],
    ['Check the option again','A page can open while the selected size or color is unavailable. Confirm the variants after import. If the agent reports that it cannot purchase the item, choose another supported listing.'],
  ],['sample','guide','qc']),
  make('oopbuy-order-cost','How to compare Oopbuy item and shipping costs','Track amounts at the catalog, checkout and parcel stages.',[
    ['Record the catalog reference','Write down the listing price for the exact variant in its displayed currency. Different options on the same seller page can change the total.'],
    ['Review checkout charges','Check the item amount and any domestic delivery charge before paying. Use the same currency or a clearly recorded exchange rate when comparing listings.'],
    ['Estimate the parcel separately','Enter the parcel profile in the official estimator. If you compare two routes, keep each weight and dimension assumption alongside its estimate.'],
  ],['guide','estimate']),
  make('oopbuy-warehouse-parcel','What to check before creating an Oopbuy parcel','Review warehouse items and parcel inputs before sending them abroad.',[
    ['Check which items are ready','Review your orders and make a list of the warehouse items you intend to ship. Look for missing variants or purchases that have yet to arrive before selecting the parcel contents.'],
    ['Compare packaging and route inputs','Use estimated or actual package dimensions and weight to compare eligible routes. Review the destination and route conditions using the actual parcel details before confirming.'],
    ['Keep the parcel reference','Confirm the parcel contents and delivery address. Keep the parcel number and the list of included orders together so you can trace each item later.'],
  ],['qc','estimate']),
  make('oopbuy-marketplace-links','Weidian, Taobao and 1688 links in Oopbuy','Keep the original marketplace URL alongside the agent link.',[
    ['Read the URL host','Identify the marketplace from the seller URL before copying the link. Save the full URL so any required item identifier travels with it.'],
    ['Check the order unit','Pay attention to whether the seller page prices a single item, a set or a minimum quantity. Confirm the imported quantity and pricing on the agent page.'],
    ['Retain both references','Keep the seller URL and the Oopbuy order reference together. They help you compare the original listing with the purchased variant when reviewing the order or QC photos.'],
  ],['guide','sample']),
];
