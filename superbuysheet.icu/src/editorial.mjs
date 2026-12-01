const main = 'https://www.cnfanssp.com';
const help = 'https://www.superbuy.com/en/page/help/';
const workflow = 'https://www.superbuy.com/en/page/guide/appagent/';
const importGuide = 'https://www.superbuy.com/en/page/shopguidelines/';
const calculator = 'https://login.superbuy.com/en/page/query/freight/';

export const articles = [
  ['superbuy-spreadsheet', 'How to use a Superbuy spreadsheet', 'Turn a catalog result into a verified seller listing you can import.', [
    ['Start with the product type', 'Search CNFansSP for the item type, then open two or three results in the same category. Compare the photos and seller options. Search by a broader term if a specific model name returns too little.'],
    ['Check the source listing', 'Open the CNFansSP detail page, follow its marketplace link, and confirm the seller, price and chosen variant. Save the seller URL and size chart so you can refer to them again when the item reaches the warehouse.'],
    ['Import the listing into Superbuy', 'Paste the complete seller URL into Superbuy. Compare the imported selection with the seller page before adding it to your cart. For Jersey-60, the CNFansSP page is 6667 and the original Weidian item ID is 7632511460.']
  ], [['CNFansSP Jersey-60 example', main + '/AllProducts/6667.html'], ['Superbuy import guide', importGuide]]],
  ['weidian-links', 'How to open Weidian links in Superbuy', 'Copy the original listing, preserve its item ID and check the import.', [
    ['Copy the full Weidian URL', 'Follow the Weidian link on the CNFansSP detail page. For Jersey-60, the query parameter itemID identifies the seller listing. Copy the entire URL so Superbuy can identify the marketplace as well as the item.'],
    ['Compare the imported options', 'Select the color and size in Superbuy, then compare the option labels against the seller page. For custom jerseys, check which instructions the seller requires and confirm that the selected option is the one you intend to order.'],
    ['If the import stalls', 'Open the source link again and check whether the listing and variant are available. If the original is accessible but the import keeps failing, send the complete link and the observed error to Superbuy support.']
  ], [['CNFansSP example', main + '/AllProducts/6667.html'], ['Superbuy import guide', importGuide]]],
  ['taobao-1688-links', 'Using Taobao and 1688 links with Superbuy', 'Read listing variants and quantity requirements before checkout.', [
    ['Identify the source marketplace', 'Open the original seller link and keep a copy of the full address. The title can look identical across different listings, so record the marketplace and seller as well as the product name.'],
    ['Review quantity and unit', 'On a wholesale listing, look for a minimum order and any volume price breaks. Verify whether a price covers one item, a set or a pack. For Taobao listings with multiple prices, select your actual variant before comparing totals.'],
    ['Check the order line', 'After importing, compare the seller name, item, SKU, quantity and domestic delivery charge. If the seller’s quantity rules and the Superbuy cart disagree, ask for clarification before payment.']
  ], [['Superbuy import guide', importGuide], ['Superbuy Help Center', help]]],
  ['qc-photos', 'How to read Superbuy QC photos', 'Inspect the item, labels and measurements during warehouse review.', [
    ['Open the photos for your order', 'Superbuy’s agent guide describes photos taken when goods arrive at the warehouse. Open the matching order in My Warehouse and compare the photos with the seller listing and the SKU you selected.'],
    ['Check visible details', 'Review the color, size label, seams and obvious marks. For a jersey, check the number and lettering in addition to the size tag. A close photo with a ruler is more useful for fit than a photo taken at an angle.'],
    ['Document any discrepancy', 'Save a screenshot of the order line and the relevant photo. If something looks wrong or the photos lack the angle you need, ask about additional inspection or after-sales options before submitting the parcel.']
  ], [['Superbuy warehouse and inspection guide', workflow], ['Superbuy Help Center', help]]],
  ['clothing-size-chart', 'How to compare clothing sizes before ordering', 'Use garment measurements for jerseys, hoodies and T-shirts.', [
    ['Measure a garment that already fits', 'Lay the garment flat and note chest width, shoulder width and back length. Measure it the way the seller’s diagram shows. Some charts use chest circumference while others show the flat width.'],
    ['Select a size using the actual chart', 'Check the chart for the specific listing and variant. A letter size can correspond to different dimensions across sellers. Account for how much room you want and record the seller’s stated tolerance if one is provided.'],
    ['Check after arrival', 'Compare the warehouse size tag with your order. When fit depends on a close measurement, request a photo showing both ends of the tape or ruler before shipping internationally.']
  ], [['CNFansSP jersey category', main + '/jersey/'], ['Superbuy warehouse inspection', workflow]]],
  ['shipping-calculator', 'How to use the Superbuy shipping calculator', 'Compare routes using destination, parcel dimensions and item type.', [
    ['Enter the parcel details', 'Choose the destination and item category. Enter weight in grams and length, width and height in centimeters as requested by the calculator. Use your best estimate until the packed parcel has been measured.'],
    ['Compare routes on the same inputs', 'Keep the dimensions, weight and item category fixed while comparing route estimates. Check restrictions, tracking and delivery estimates alongside price. If your parcel contains mixed item types, confirm the route accepts each one.'],
    ['Update the estimate after packing', 'Recheck using the packed dimensions and weight. A bulky lightweight item can be priced differently from a compact item of the same weight, depending on which billable-weight rule the route uses.']
  ], [['Official shipping calculator', calculator], ['Superbuy Help Center', help]]],
  ['consolidating-parcels', 'How to consolidate a Superbuy parcel', 'Compare a combined shipment with separate parcels before submitting.', [
    ['Choose eligible warehouse items', 'In My Warehouse, wait for the intended items to be available and review their QC photos. Build a shortlist of which items can travel together to the same destination.'],
    ['Estimate both packing options', 'Compare one parcel against two using realistic packed dimensions and weights. Tall boxes and protective packing can change the quoted cost. Keep required protective packaging and consider removal only where the option is available and suitable.'],
    ['Review before paying', 'Check recipient data, route limits and item restrictions before submitting the parcel. Keep the item list and parcel reference so you can match later tracking updates.']
  ], [['Superbuy agent and consolidation guide', workflow], ['Official shipping calculator', calculator]]],
  ['returns-refunds', 'How to request a Superbuy return or exchange', 'Prepare the order reference and supporting photos before contacting support.', [
    ['Find the affected order line', 'In your Superbuy account, identify the item, seller and SKU. Save the warehouse photo and the original option or measurement chart that shows the discrepancy.'],
    ['Ask about your available options', 'Open the after-sales or order support action shown for the item. Explain whether you want a replacement, a different size or a refund. Confirm seller acceptance, deadlines and any domestic return charges for that order.'],
    ['Keep the item out of the parcel', 'If the item is at the warehouse, leave it out of the international parcel while the request is unresolved. Keep the response and check the account for the replacement or refund status.']
  ], [['Superbuy returns and after-sales help', help], ['Superbuy ordering guide', workflow]]],
  ['order-costs', 'How to estimate a Superbuy order’s total cost', 'Keep product, domestic delivery and international shipping in separate columns.', [
    ['Record the selected product price', 'Use the current price for the exact variant and quantity. Add any delivery charge from the seller to the warehouse. If the price differs from CNFansSP, investigate the seller and option before continuing.'],
    ['Budget for the parcel', 'Estimate international shipping separately using the destination, category and estimated packed measurements. Note any optional inspection, packing or insurance you have chosen so you can compare equal baskets.'],
    ['Reconcile before checkout', 'Check the final currency and payment amount, carrier terms and any destination charges applicable to your route. Keep the product subtotal separate from the amount charged for international delivery.']
  ], [['Superbuy Help Center', help], ['Official shipping calculator', calculator]]],
  ['compare-shopping-agents', 'How to compare Superbuy with other shopping agents', 'Use a single seller link and identical parcel inputs for a fair comparison.', [
    ['Use the same listing and SKU', 'For Superbuy, Kakobuy or another agent you are considering, start with one seller URL, variant and quantity. Check whether the platform can import it and whether it can ship the item category to your destination.'],
    ['Test the same parcel', 'Use identical size, weight and destination. Compare the current route quotes, restrictions, included inspection photos and optional services. Record when you checked a price or promotion.'],
    ['Compare the steps you will actually use', 'If fit or condition is important, check how you can request extra inspection and how after-sales requests work. A single comparable order sheet makes fee and service differences easier to spot.']
  ], [['Superbuy service and fees', help], ['Kakobuy Picklist catalog reference', 'https://kakobuypicklist.com/']]]
].map(([slug, title, summary, sections, links]) => ({slug, title, summary, sections, links}));

export const faq = [
  ['Where do I search for products?', 'Search from the homepage to open matching results on CNFansSP.'],
  ['Which ID should I use for Jersey-60?', 'Its CNFansSP detail page is 6667. The Weidian item ID is 7632511460.', 0],
  ['Where do I create a Superbuy account?', 'Use Sign up in the header to open the official registration form.'],
  ['Where do product cards open?', 'Each card opens its specific CNFansSP product detail page.'],
  ['Where do category links go?', 'Each category opens its matching listing on CNFansSP.'],
  ['How do I open a Weidian listing in Superbuy?', 'Copy the complete seller URL and paste it into the official Superbuy search box.', 1],
  ['How do I import a Taobao or 1688 item?', 'Use the seller URL and check the SKU, quantity and domestic delivery amount after import.', 2],
  ['Why does the imported price differ?', 'Check the selected size, color, minimum quantity and whether the seller updated the listing.', 8],
  ['What if a seller link stops loading?', 'Check the original marketplace listing first. If it loads there, ask Superbuy support about the import error.', 1],
  ['How do I verify the quantity on a 1688 listing?', 'Check the order minimum and whether the quoted unit is an item, set or pack.', 2],
  ['How do I choose the right clothing size?', 'Compare the seller chart with measurements from a garment that fits you.', 4],
  ['What are QC photos?', 'They are photos of the goods received at the warehouse for your order.', 3],
  ['Where do I see my QC photos?', 'Look for the matching item under My Superbuy → My Warehouse.', 3],
  ['What should I inspect in a jersey photo?', 'Check the selected color, number, lettering and size label against your order.', 3],
  ['Can I ask for a specific photo?', 'Check the inspection options for your order and describe the angle or measurement you need.', 3],
  ['Can I ship several items in one parcel?', 'Select eligible warehouse items and check whether the same route accepts their categories.', 6],
  ['How do I estimate shipping?', 'Enter destination, weight, dimensions and item category in the Superbuy calculator.', 5],
  ['Why can the parcel quote change after packing?', 'The estimate can change once the final package weight and dimensions are recorded.', 5],
  ['Where do I check shipping restrictions?', 'Review the item restrictions displayed by the calculator and the carrier terms for the route.', 5],
  ['How do I request a return or exchange?', 'Use the order’s after-sales action and attach the relevant QC photo and SKU.', 7],
  ['How can I compare two shopping agents?', 'Use the same SKU, quantity, parcel dimensions and destination to compare costs and options.', 9],
  ['Which costs should I track separately?', 'Track item price, seller-to-warehouse delivery, optional services and international shipping.', 8]
];
