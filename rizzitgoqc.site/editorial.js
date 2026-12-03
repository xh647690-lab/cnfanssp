const official = 'https://rizzitgo.com/';
const example = 'https://www.cnfanssp.com/AllProducts/6667.html';
const guide = 'https://rizzitgofindsheet.com/how-to-buy/';
const catalogGuide = 'https://rizzitgofindsheet.com/';
const competitor = 'https://ssfinds.com/rizzitgo-spreadsheet';
export const articles = [
['how-to-buy','How to buy on RizzitGO','From seller link to your first parcel',guide,[
['Verify the seller listing','Open the CNFansSP detail page and copy the original marketplace link. In RizzitGO compare the listing photos, seller and available options before selecting a size and quantity.'],
['Review checkout','Record the selected variant and order number. Check the displayed product subtotal, domestic freight, and payment total before approving the order.'],
['Wait for the warehouse check','When the item arrives, open the warehouse entry and compare any QC photos with your saved order details. When ready, create the parcel and review international delivery separately.']]],
['weidian-links','How to open Weidian links on RizzitGO','Verify the product ID before importing',competitor,[
['Start with the seller URL','Open the original Weidian link from CNFansSP and copy the full address. The itemID parameter identifies the seller listing.'],
['Check the sample','Jersey-60 shows Weidian ID 7632511460 on the CNFansSP detail page. CNFansSP uses 6667 in its own page address. Preserve the seller platform with the seller ID.'],
['Resolve a failed import','Paste the full Weidian URL into RizzitGO again. If the original listing is unavailable, verify a replacement by seller, photos and options before creating a new order.']]],
['qc-photos','How to check RizzitGO QC photos','Review your item before dispatch',guide,[
['Open the matching warehouse entry','Match the order number and variant to the item shown in the warehouse. Seller images describe the listing, while QC photos show an item received in a warehouse.'],
['Inspect the details','Check labels, color, visible seams, left and right sides of paired items, and any measurement photos. Compare those details against the selected option.'],
['Document a discrepancy','Save the photo and order reference. Ask support about the available options while the item is still in the warehouse and check the applicable response window.']]],
['shipping-calculator','How to use the RizzitGO shipping calculator','Compare estimates for the same parcel',catalogGuide,[
['Use a common baseline','Enter the destination and the same estimated weight and package dimensions for each route. Add the correct item type when assessing eligibility.'],
['Compare charging methods','Check whether each quote uses actual or volumetric weight, a minimum rate, or a weight increment. A bulky box may cost more than a compact parcel with identical scale weight.'],
['Review the measured quote','The warehouse can measure the packed parcel after preparation. Use the resulting route quote to compare price and any applicable fees before confirming shipment.']]],
['spreadsheet-search','How to search a RizzitGO spreadsheet','Find source listings by name and category',catalogGuide,[
['Use the CNFansSP search','Type a product name such as Jersey in the site search. The results open on CNFansSP, where you can compare entries across the main catalog.'],
['Narrow by category','For broad terms, browse a category such as Jersey or Shoes. Open the source detail to see the marketplace and the seller link for the specific item.'],
['Save the original link','Before placing an agent order, keep the seller URL and the selected size, color and quantity together. A product title can repeat across different sellers.']]],
['sign-up','How to register on RizzitGO','Find the official account entry',official,[
['Open the official homepage','Use the Sign Up button on rizzitgo.com. The official login and registration interface shows the account methods currently available.'],
['Keep your account accessible','Choose an email or account that you can access after placing an order. Review the current terms and finish any verification requested by the platform.'],
['Check your dashboard','Before ordering, locate the order and parcel sections. Use the platform account to check statuses and keep purchase and shipping references.']]],
['size-chart','How to compare a RizzitGO size chart','Use measurements before picking a variant',guide,[
['Find measurements for the exact listing','Open the original seller page and locate the chart for the selected style. Check centimeters versus inches and whether measurements are taken laid flat.'],
['Measure a garment that fits','Lay it flat and compare matching points, such as chest width and body length. If the chart gives circumference, convert any flat width before comparing.'],
['Record your choice','Save the chart and chosen variant. Review any warehouse measurement photos against the same reference points before requesting dispatch.']]],
['shipping-coupons','How to check RizzitGO shipping coupons','Review the terms in your account',official,[
['Find the current offer','Start from the official site or your account. Check whether an offer applies to your account and which charges it can reduce.'],
['Read the eligibility conditions','Look for the expiry date, minimum spend and eligible shipping lines. Compare the final totals for the same parcel with and without the eligible discount.'],
['Confirm before paying','Use the checkout summary to verify the discount actually applied. Keep the parcel quote for your records if the final charge differs from the estimate.']]],
['parcel-tracking','How to track a RizzitGO parcel','Find your tracking number and latest scan',catalogGuide,[
['Open Parcel Details','Find the correct parcel in your RizzitGO account and open tracking. Keep the parcel reference alongside the carrier tracking number.'],
['Read the latest recorded event','Check the timestamp and the event wording. Export, customs and last-mile handoffs can produce gaps between scans.'],
['Contact support with the reference','If tracking is outside the route’s published window or indicates a delivery problem, provide the parcel number and latest tracking event to support.']]],
['returns','How to report a RizzitGO order problem','Prepare evidence for warehouse or delivery issues',catalogGuide,[
['Identify where the issue occurred','For a variant mismatch or visible defect at the warehouse, use the item’s order information. For a parcel problem, keep the shipment and tracking records.'],
['Collect clear evidence','Include photos of the affected item, the expected variant, the product or parcel number and any relevant tracking entries. Keep packaging for a delivery issue.'],
['Check the available options','Review the platform’s current after-sales window and submit through the relevant order or parcel entry. Ask which costs and handling steps apply before approving a return.']]]
];
export const faq = [
['Catalog','What is this RizzitGO spreadsheet?','It is an independent browsing interface for the CNFansSP catalog.'],
['Catalog','Where do the product images come from?','The product images are loaded from CNFansSP.'],
['Catalog','Where does search open?','Search opens the CNFansSP results for the keyword you submit.'],
['Catalog','Where do category links go?','They open the corresponding live category on CNFansSP.'],
['Catalog','Where does a product card open?','It opens the corresponding CNFansSP detail page.'],
['Catalog','Which item uses Weidian ID 7632511460?','Jersey-60 on CNFansSP. Its catalog page address ends in 6667.html.'],
['Catalog','How do I find the original seller link?','Open the CNFansSP detail page and check its Buy Link section.'],
['Ordering','Where do I create a RizzitGO account?','Open rizzitgo.com and select the signup option.'],
['Ordering','How do I import a Weidian listing?','Paste the full original seller URL into the RizzitGO search field.'],
['Ordering','What should I verify before placing an order?','Confirm seller listing, size, color, quantity and the displayed total.'],
['Ordering','What if a seller link no longer opens?','Check the original listing and verify any replacement’s seller and variant before ordering.'],
['Ordering','How do I choose a size?','Compare the seller’s measurements with a garment you own, using the same units and measurement points.'],
['Ordering','What are QC photos?','Warehouse photos can help check the item received against the selected variant.'],
['Ordering','What if warehouse photos show a mismatch?','Save the images and order reference, then check the after-sales options before dispatch.'],
['Shipping','How do I estimate international shipping?','Use the official freight calculator with your destination, package dimensions and estimated weight.'],
['Shipping','What is volumetric weight?','It is a chargeable weight calculated from package dimensions under the route’s rules.'],
['Shipping','Why does a final shipping quote differ from the estimate?','A packed parcel can have different measured weight, dimensions or applicable fees.'],
['Shipping','Where can I check coupon eligibility?','Check the account or checkout terms for expiry, minimum spend and eligible routes.'],
['Shipping','Can I send items containing batteries?','Check the specific route’s eligibility for the actual item type before ordering.'],
['Shipping','Where do I track a parcel?','Find the shipment in Parcel Details and open tracking.'],
['Shipping','What evidence helps with a delivery problem?','Keep your parcel number, carrier scans, packaging and photos of the affected item.']
];
export const references = {official, example, guide, catalogGuide, competitor};
