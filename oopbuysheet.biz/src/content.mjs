export const faq = [
  ['How do I search the Oopbuy spreadsheet?', 'Enter a product name in the homepage search. CNFansSP shows the results. Try Jersey for a known sample.'],
  ['Where do product categories open?', 'Category chips open the matching category on CNFansSP. Use its filters and pagination to keep browsing.'],
  ['Where can I see the full listing?', 'Open a product card to see its CNFansSP detail page and seller link.'],
  ['How do I register on Oopbuy?', 'Use Sign up to open Oopbuy registration. Check the invitation field on Oopbuy before submitting.'],
  ['What does Buy via Oopbuy do?', 'It opens the Oopbuy link published on the CNFansSP sample listing. Verify the seller and variant on Oopbuy.'],
  ['What is an Oopbuy spreadsheet?', 'It is a browseable index of seller listings. Oopbuy handles purchases and shipping through its own site.'],
  ['What is the product ID for Jersey-60?', 'The Weidian item ID is 7632511460. CNFansSP stores the detail page at /AllProducts/6667.html.'],
  ['Can I search by product ID?', 'Use the item ID as a search term. If the main site returns no result, use the product title or browse its category.'],
  ['Where do these product images come from?', 'The homepage displays image URLs from the CNFansSP catalog.'],
  ['Which price should I check before paying?', 'Use the current price for the selected variant on Oopbuy. The directory price represents the CNFansSP listing at build time.'],
  ['What if my size or color is missing?', 'Reopen the original seller listing and check the current variants. Choose a different listing if the variant you need is unavailable.'],
  ['How do I check a size chart?', 'Read the seller measurement chart for the selected listing and compare it with a garment you already own.'],
  ['What are Oopbuy QC photos?', 'They are inspection photos taken after an item reaches the warehouse. Review the photos attached to your order.'],
  ['Are product gallery images QC photos?', 'Seller images show the listing. Warehouse QC photos show the item received for your order.'],
  ['Can I request another QC photo?', 'Check the photo options on your warehouse item. Confirm any fee before submitting a request.'],
  ['How do I estimate international shipping?', 'Open Oopbuy Shipping Estimation and enter your destination, parcel weight and dimensions when available.'],
  ['Why is shipping separate from the item price?', 'There are two legs: the seller ships to the warehouse in China, then Oopbuy ships the parcel to your destination.'],
  ['How do I submit a parcel?', 'Select eligible items in My Warehouse, enter the delivery address, review the available routes and submit the waybill.'],
  ['How do I track an Oopbuy parcel?', 'Open the parcel record after dispatch and use the carrier and tracking number shown there.'],
  ['Where do I check a shipping coupon?', 'Check your account and the parcel checkout for eligibility, expiry and the discount applied to that shipment.'],
  ['What if a seller link fails?', 'Reopen the CNFansSP detail page and check the original seller link. If the listing is unavailable, browse for another listing.'],
  ['Which parts does the language switch translate?', 'The selector changes the navigation and other interface labels on this site. Product data preserves the wording from CNFansSP.']
];
const official = 'https://oopbuy.com/pages/article-details/index?id=1739829963819945985';
const calculator = 'https://oopbuy.com/estimation';
const warehouse = 'https://oopbuy.com/notice/1740653409764216834';
const item = 'https://www.cnfanssp.com/AllProducts/6667.html';
const qc = 'https://oopbuy.com/pages/goods/details?channel=1688&id=940284021235';
export const articles = [
 ['oopbuy-spreadsheet','How to use the Oopbuy spreadsheet','Find items by category, verify the listing and save the seller link.',[
 ['Start with a category','Open the category that matches what you need. For a known example, search Jersey from the homepage. CNFansSP will show the results, where you can open Jersey-60 and check the details. A short category-specific query is also a useful fallback when a seller title is long.'],
 ['Compare the same information','Open two or three candidates and check the seller listing, available options and current price. Record the marketplace and item ID alongside any URL you save. Prices can differ across variants, so compare comparable colors and sizes before picking an item.'],
 ['Move to Oopbuy','Use the listing’s Oopbuy purchase option when present. Match the product name, marketplace ID and selected variant before you add the item to your cart.']
 ],item],
 ['how-to-buy-on-oopbuy','How to buy on Oopbuy','Follow an order from seller link to warehouse to international parcel.',[
 ['Review the listing','Start with the original seller URL. On Oopbuy, review the product page and confirm the size, color and quantity in your cart. Save a copy of the seller’s chart if it is relevant to your choice.'],
 ['Follow procurement','Oopbuy’s buying guide describes paying for the item and applicable domestic freight first. Watch order status and use Order Inquiry for questions about procurement. If the seller offers a replacement option, recheck the variant before accepting it.'],
 ['Review and ship','When the item arrives, inspect the warehouse photos before creating a parcel. Review destination, shipping options and costs separately from the product order, then follow the parcel record for dispatch.']
 ],official],
 ['oopbuy-weidian-links','Oopbuy Weidian links and product IDs','Match marketplace IDs to the right purchase page with a real example.',[
 ['Read the original link','Open the seller link from the CNFansSP detail page. Jersey-60 opens a Weidian URL whose itemID is 7632511460. The digits 6667 identify its CNFansSP detail page, which serves a different purpose.'],
 ['Keep the marketplace with the ID','A numeric ID alone leaves out the marketplace. Save the original link or keep the marketplace and ID together. For this sample, the Oopbuy link published by CNFansSP uses the Weidian route with the same item ID.'],
 ['Recheck after opening','Compare the listing name and seller options in Oopbuy. When a route fails, return to the source listing and check whether it is still available before looking for a replacement.']
 ],item],
 ['oopbuy-qc-photos','How to read Oopbuy QC photos','Compare the photos for your warehouse item with the variant you ordered.',[
 ['Start with your order record','Use the QC set attached to your warehouse item. First identify the selected color, size and quantity, then review the overview and label photos together. This helps catch a variant mismatch before you inspect smaller details.'],
 ['Check details with enough context','For apparel, look at the size tag, visible stitching and any requested measurements. In a measurement photo, check where the tape starts and ends. Lighting can change how a color appears, so use several photos when comparing it.'],
 ['Ask about ambiguous details','If the images leave a specific question open, check whether you can request a closer view. Name the part you need photographed, confirm the available options and wait for clarification before submitting the parcel.']
 ],qc],
 ['oopbuy-shipping-calculator','How to use the Oopbuy shipping calculator','Compare shipping estimates with a destination and consistent parcel measurements.',[
 ['Start with the destination','Enter your destination in Oopbuy Shipping Estimation. Use the parcel weight and external dimensions when you have them. During planning, label any estimate with the assumptions you used so you can update it later.'],
 ['Compare routes consistently','Use the same parcel measurements for each quote. Check the route’s weight or dimension limits and any restrictions displayed for your shipment. A rough weight range can show whether a small change in packing affects the options.'],
 ['Review the parcel quote','Compare your estimate with the waybill quote when the parcel is ready. Oopbuy’s parcel guidance describes adjustments when the prepaid amount differs from the actual shipping cost.']
 ],calculator],
 ['oopbuy-shipping-cost','What goes into Oopbuy shipping costs?','Break down the item price, local shipping and international parcel quote.',[
 ['Separate the two shipping legs','Write down the item price and the domestic freight from seller to warehouse. Then record the international shipping quote independently. This makes it easier to compare two listings whose domestic costs differ.'],
 ['Compare the packed parcels','The final parcel can have different dimensions from the product. If you are comparing consolidation and separate parcels, use the same destination and compare the resulting quotes and available routes for each configuration.'],
 ['Check the amount at submission','Before paying, review optional services, the applied discount and the displayed total. Keep the waybill number with the quote so you can identify any later shipping adjustment.']
 ],warehouse],
 ['oopbuy-warehouse-parcel','How to submit an Oopbuy warehouse parcel','Review eligible items, delivery details and shipping options before submitting.',[
 ['Confirm what is ready','Open My Warehouse and identify the items intended for the same shipment. Check the item identifiers and quantities against your order list, and review each available QC set before selecting the items.'],
 ['Review the delivery details','Confirm the recipient’s name, address, postal code and phone number. Compare routes for the selected parcel and read any route-specific packing or eligibility restrictions shown by Oopbuy.'],
 ['Keep the waybill record','Review the selected items and total again before submitting. Save the parcel reference for tracking and for questions about the shipping payment or later adjustments.']
 ],warehouse],
 ['oopbuy-tracking','How to track an Oopbuy parcel','Use the parcel record to distinguish order progress from carrier progress.',[
 ['Identify the stage','Seller procurement, warehouse receipt and international dispatch are separate stages. If an item is awaiting warehouse receipt, look in the order record for local progress. For international movement, locate the waybill for the corresponding parcel.'],
 ['Use the correct reference','Copy the carrier and tracking number shown after dispatch, then compare its latest scan with the parcel status. Record the scan date and location so you have a concrete reference if the statuses look different.'],
 ['Follow up with the right details','If a parcel update is unclear, use the shipment reference and the last observed scan when contacting support. Delivery timing depends on the selected route and actual movement.']
 ],warehouse],
 ['oopbuy-shipping-coupon','How to check Oopbuy shipping coupons','Confirm eligibility and compare the amount actually applied to your parcel.',[
 ['Check the account terms','Open the coupon in your account and note its expiry and any minimum or route conditions displayed. Confirm whether it applies to shipping or another charge. Keep the exact terms handy when comparing routes.'],
 ['Compare totals at checkout','Check the same parcel and destination across eligible routes. Compare final amounts after the coupon is applied. A route with a larger advertised discount can still cost more once the actual rate is included.'],
 ['Verify before paying','Review the checkout total and confirm the expected coupon is selected. If the offer fails to apply, check its conditions and account eligibility before relying on the discount.']
 ],warehouse],
 ['oopbuy-size-chart','How to compare Oopbuy clothing sizes','Use seller measurements and warehouse photos to check the selected variant.',[
 ['Measure an item that fits','Lay a comparable garment flat and measure it using the same points the seller’s chart describes. For tops, those could include chest width and body length. Check whether the chart reports flat width or circumference.'],
 ['Match the listing and variant','Use the chart attached to the specific seller listing. Compare the measurements that matter most for your preferred fit and confirm that the selected size and color in the cart match your notes.'],
 ['Read the QC photos in context','After warehouse receipt, inspect the item label and any measurement photo. Check tape placement against the seller’s method and ask for a clearer measurement when the reference points are hard to see.']
 ],qc]
].map(([slug,title,description,sections,source]) => ({slug,title,description,sections,source}));
export const languages = [['en','English EN'],['zh','简体中文 ZH'],['es','Español ES'],['de','Deutsch DE'],['fr','Français FR']];
