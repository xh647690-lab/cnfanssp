const help = 'https://litbuy.com/help';
const warehouse = 'https://litbuy.com/pages/account/warehouse';
const converter = 'https://litbuysheetlinks.com/tools/litbuy-link-converter';
const tools = 'https://litbuydeals.com/tools/';
const qcFinder = 'https://litbuy.tools/en/qc-photos/';
const spreadsheet = 'https://repsheet.net/spreadsheet/litbuy';
const tracker = 'https://litbuy.works/';

export const articles = [
  ['litbuy-spreadsheet','How to use a LitBuy spreadsheet','Find a listing on CNFansSP and verify the seller before ordering.',[spreadsheet,'https://www.cnfanssp.com/AllProducts/',help],[
    ['Find the exact listing','Start with a product name or category. Save the CNFansSP detail and the original seller link. When two results look similar, compare the item IDs, seller photos and size charts before shortlisting.'],
    ['Check the listing on LitBuy','Paste the seller link into LitBuy. Compare the result with the original item, then confirm size, colour and availability. If the import opens a different marketplace or item ID, return to the original seller link.'],
    ['Record your choice','Keep the link and exact variant together. Compare the checkout amount with the catalog price. When the item reaches the warehouse, use the same record to check the inspection photos.']]],
  ['litbuy-weidian-links','How to open Weidian links in LitBuy','Keep the marketplace and item ID together when converting links.',[converter,help],[
    ['Read the original URL','A Weidian product URL uses itemID. For example, the CNFansSP Jersey-60 listing references item 7632511460. The product page ID in the CNFansSP URL is a separate number.'],
    ['Know what the code means','LitBuy’s product details link can carry the marketplace and original ID separately. For Jersey-60, the full link uses channel=WEIDIAN and id=7632511460. Paste the seller URL into LitBuy if you are unsure of the marketplace.'],
    ['Check an unavailable listing','Open the seller page directly. If it is unavailable, look for a new listing from the seller and verify the variant again. If the seller listing works but the import fails, ask LitBuy support about the item.']]],
  ['litbuy-first-order','How to place your first LitBuy order','Follow the order from seller link to parcel dispatch.',[help,warehouse],[
    ['Create an account and import the item','Open the LitBuy registration page and complete the prompts. Paste the seller link, pick a variant and check the product total and any domestic shipping shown. Keep the order number after payment.'],
    ['Check warehouse intake','Follow the order status until warehouse intake. Review inspection photos against the seller page and your order. Resolve a wrong color or missing quantity before selecting items for shipping.'],
    ['Submit a parcel','Select eligible stored items and enter the delivery address. Compare route rules, packing options, the shipment amount and coverage before payment. Save the parcel number once it is created.']]],
  ['litbuy-qc-photos','How to check LitBuy QC photos','Compare the warehouse inspection with the variant you ordered.',[warehouse,qcFinder],[
    ['Compare the identifiers','Start with the tag, colour, quantity and variant. For jerseys, check the front and back separately and compare any requested name or number. Keep the seller photo and order details available.'],
    ['Ask for a specific view','If a seam, print or tag is hidden, ask support which photo options are available. Name the side and detail you need. For measurements, specify the start and end points for the ruler.'],
    ['Resolve discrepancies before dispatch','Save the photo and order number and point out the exact mismatch. Photographs can help verify visible details. Ask support about eligibility and deadlines before choosing an exchange or return.']]],
  ['litbuy-shipping-calculator','How to estimate LitBuy shipping costs','Compare shipping routes using the same parcel assumptions.',[tools,help],[
    ['Start with the destination and parcel','Enter the destination, estimated packed weight and outer dimensions wherever the estimator accepts them. Use the same values for each route. Keep item cost and domestic freight in separate budget lines.'],
    ['Compare the full route quote','Compare the final estimate alongside any size limits, delivery estimate, tracking and coverage. Check discount eligibility against the route and destination before including a discount in your budget.'],
    ['Recheck after packing','Packing choices can change the measured parcel weight and dimensions. Compare the packed quote with your estimate and check route availability again before paying.']]],
  ['litbuy-volumetric-weight','Actual and volumetric weight on LitBuy','Understand why a compact parcel can have a different quote.',[tools,help],[
    ['Use the outer measurements','Volumetric weight is calculated from the packed box. For example, a 40 × 30 × 20 cm box has a volume of 24,000 cm³. A route with a 6,000 divisor would calculate 4 kg.'],
    ['Check the route formula','For a 2.6 kg box measured at 4 kg volumetric, a route that charges the higher figure starts at 4 kg before rounding. Use the divisor and rounding rules displayed for your actual line.'],
    ['Compare packing options','For bulky items, compare any offered box-removal and reinforcement choices. Consider product protection, then calculate again from the final outer dimensions before comparing the totals.']]],
  ['litbuy-warehouse-storage','LitBuy warehouse storage and parcel consolidation','Track storage deadlines and decide which items to pack together.',[warehouse,help],[
    ['Check deadlines per item','Orders can reach the warehouse on different dates. Check each item’s intake date and displayed storage deadline. Review the current terms before waiting for another order to arrive.'],
    ['Compare a combined parcel with separate shipments','Combining items may reduce duplicated packing. Compare eligible lines and total costs for both layouts, especially when a single item affects route options or outer dimensions.'],
    ['Review the parcel summary','Check the quantities and packing choices before submitting. If you need an item’s original packaging, confirm it is included before paying for international dispatch.']]],
  ['litbuy-parcel-tracking','How to track a LitBuy parcel','Find the tracking number for the correct part of your order.',[help,tracker],[
    ['Identify the shipment leg','The seller’s tracking number covers the domestic trip to the warehouse. Once the order shows warehouse intake, check the item workflow for inspection and storage updates.'],
    ['Open the international parcel record','After dispatch, use the carrier and tracking number shown for the international parcel. Look for a destination carrier or local number if the original tracking record indicates a handoff.'],
    ['Collect the details before asking support','Save the parcel number, last scan and carrier. If delivery is marked complete but the parcel is missing, keep the delivery notification and use the parcel support flow.']]],
  ['litbuy-returns-refunds','LitBuy returns, exchanges and refunds','Collect the order details before raising an issue.',[help,warehouse],[
    ['Check timing and eligibility','Open the warehouse order when you notice an issue. Review the current return conditions, seller eligibility and the displayed deadline. Customised goods may be subject to different terms.'],
    ['Describe what should change','Include your order number, seller listing, selected variant and a clear inspection photo. For an exchange, specify the replacement variant. Confirm fees and the expected refund before accepting terms.'],
    ['Use parcel support after dispatch','For international delivery damage or missing items, preserve the packing summary, tracking and photos. Check the current after-sales process for shipped parcels.']]],
  ['litbuy-agent-comparison','How to compare LitBuy with other buying agents','Compare an identical item and destination across agents.',[tools,converter],[
    ['Hold the listing constant','Start with one original seller link and variant. Confirm that each agent imports the same item ID. Record the quoted item price, currency and exchange rate, and seller-to-warehouse freight where available. Convert both quotes to the same currency on the same day before totaling them.'],
    ['Compare the same parcel','Keep the destination and estimated dimensions constant. Compare route availability, the shipping estimate and coupon conditions. Independent tools can help organise the comparison; verify final amounts at checkout.'],
    ['Include services you expect to use','Check inspection photographs, storage deadlines and available support before committing. If your order requires extra measurements or special packing, compare the quoted fees for those too.']]]
];

export const faq = [
  ['What is a LitBuy spreadsheet?','A catalog for finding seller listings. Use the CNFansSP detail to check the original listing before placing an order.'],
  ['Where do catalog prices and images come from?','The catalog pulls listings and image URLs directly from CNFansSP. Check final prices and availability on the ordering page.'],
  ['How do I search for an item?','Enter a product name in the search bar to open the matching CNFansSP results.'],
  ['Where can I register?','Use Register in the header to open LitBuy’s registration page.'],
  ['How do I open a Weidian link?','Paste the full Weidian listing URL into LitBuy and check that the result shows the same item ID.'],
  ['Can I import Taobao and 1688 links?','Paste the original marketplace URL into LitBuy and verify the returned product and variants.'],
  ['What if a product link stops working?','Open the seller URL to check whether it is still listed. If the seller page works but LitBuy cannot import it, ask support.'],
  ['Does a catalog price include international shipping?','Compare the item price at checkout and review international shipping separately when submitting your parcel.'],
  ['When do QC photos appear?','Check the item order after warehouse intake and inspection.'],
  ['How do I check a jersey in QC photos?','Compare the selected colour, size tag, front and back graphics, and any requested numbering.'],
  ['Can I request a measurement photo?','Check the item’s photo options or ask support. Specify the exact points to measure.'],
  ['Can QC photos verify authenticity?','Photos help verify visible details and order options. Obtain independent verification if authenticity matters.'],
  ['Can I combine multiple orders?','Add eligible stored items to a parcel and review the routes and final packing details.'],
  ['How do I check my storage deadline?','Look for the intake date and displayed storage deadline on each warehouse item.'],
  ['How do I estimate shipping?','Compare available routes using your destination and estimated packed weight and dimensions.'],
  ['What is volumetric weight?','It estimates the space your parcel occupies using its outer dimensions and a divisor set by the route.'],
  ['Why did my shipping quote change?','Compare the packed measurements and route rules with the values used for the initial estimate.'],
  ['How do I compare shipping discounts?','Check eligible routes and minimum charges, then compare the final amount payable for the same parcel.'],
  ['Which tracking number should I use?','Use the seller’s number for the warehouse leg and the international number from the parcel record after dispatch.'],
  ['What if tracking has stopped updating?','Check the carrier and last scan. If the delay persists, ask parcel support with the tracking and parcel numbers.'],
  ['How do I report a wrong variant?','Save the QC photos and order number, then submit the discrepancy while the item is still in the warehouse.'],
  ['Can I return a shipped item?','Check the current after-sales rules and use parcel support for issues that arise after international dispatch.'],
  ['What should I check before submitting a parcel?','Confirm the address, selected items, packing choices, route restrictions and total payable amount.'],
  ['How do I compare LitBuy with other agents?','Use the same seller listing, variant, destination and packed dimensions in each quote.']
];
