export const official = 'https://rizzitgo.com/how-it-work/';
const ssfinds = 'https://www.ssfinds.com/rizzitgo-spreadsheet';
const findSheet = 'https://rizzitgofindsheet.com/how-to-buy/';
const qcFinds = 'https://www.qqfinds.com/agents/rizzitgo';
const jersey = 'https://cnfanssp.com/AllProducts/6667.html';
const researchDesk = 'https://rizzitgo-spreadsheet.net/about/';

export const faq = [
  ['Finding products', [
    ['What is the RizzitGO spreadsheet?', 'It is an independent interface for browsing product records from CNFansSP. Open a listing there to check its original marketplace link.'],
    ['How do I search the spreadsheet?', 'Enter a product term such as Jersey in the search box. The results open on CNFansSP.'],
    ['Where do category links go?', 'Each category opens the matching CNFansSP category. You can continue browsing the source catalog from there.'],
    ['Can I search by product ID?', 'Try the numeric ID as a keyword. If the search does not return a match, search the listing title and check the seller ID on its detail page.'],
    ['Where do the product photos come from?', 'Product photos shown here are requested from CNFansSP. Use the corresponding source detail page to inspect any additional images.'],
    ['Why might a search show several similar listings?', 'Different seller listings can use similar titles or photos. Compare the marketplace address and seller item ID.']
  ]],
  ['Links and accounts', [
    ['Where do I register for RizzitGO?', 'Use the Sign up button to open rizzitgo.com and select its account registration option.'],
    ['Do I need an account to browse?', 'You can browse this directory and follow CNFansSP links without registering here. Use the RizzitGO account flow when you are ready to order.'],
    ['Which ID identifies Jersey-60?', 'Its CNFansSP detail page ends in 6667.html. The Weidian seller URL has itemID=7632511460.'],
    ['What if a RizzitGO product link does not load?', 'Open the CNFansSP detail page, copy the original seller URL and paste it into RizzitGO search. Compare the imported item before ordering.'],
    ['Can I paste a Taobao or 1688 URL into RizzitGO?', 'RizzitGO documents importing marketplace URLs through its search field. Copy the complete item URL and confirm the result matches the seller page.'],
    ['Can I order directly here?', 'Use RizzitGO for ordering, payment and shipment. This directory links to product listings and guides.']
  ]],
  ['Options and warehouse QC', [
    ['How do I choose a size?', 'Compare the seller chart with a similar item you own. Match units and measurement points before selecting a size.'],
    ['What if the color names differ after import?', 'Check the images and SKU labels against the original seller page. Ask support to confirm the option if the translated label remains unclear.'],
    ['What are warehouse QC photos?', 'They document visible details of an item at inspection. Review the photos attached to your own warehouse item before arranging shipment.'],
    ['Can I use public QC photos to compare listings?', 'Use them as a visual reference. Check the item number, color and size, and rely on your own inspection photos for the unit you ordered.'],
    ['What should I inspect in QC photos?', 'Compare the chosen variant, visible condition, labels and requested measurements with the order and the seller page.'],
    ['What if the warehouse item looks wrong?', 'Keep the order number, SKU and relevant photos together. Contact RizzitGO support before submitting the parcel.']
  ]],
  ['Prices, shipping and tracking', [
    ['Is the displayed price my final total?', 'The directory displays the source item price in CNY when available. Check the live item price, delivery charges and any optional services at checkout.'],
    ['How do I estimate international shipping?', 'Select the destination and use the available packed dimensions and weight when comparing route quotes. The final quote depends on the parcel and route.'],
    ['What is volumetric weight?', 'It is a size-based weight calculated from packed dimensions using the carrier’s divisor. Check the divisor and billing rule shown for your route.'],
    ['Can I ship multiple warehouse items together?', 'Review the items available for parcel submission in the warehouse and check the eligible routes for the combined parcel before paying.'],
    ['Where do I check tracking?', 'Open the parcel record in RizzitGO and use its tracking number. Compare the latest status with the carrier once a scan is available.'],
    ['Where should I ask about returns or storage deadlines?', 'Check the current terms attached to your order or warehouse item. Contact official support with the order number and relevant photos before confirming shipment.']
  ]]
];

export const guides = [
  ['how-to-buy', 'How to buy with RizzitGO', 'Follow an item from CNFansSP to the warehouse and parcel checkout.', findSheet, [
    ['Open the seller listing', 'Search by product name, open the matching CNFansSP detail and locate the marketplace link. Save the full link and the variant you want. When multiple listings share the same cover photo, compare their seller links before making a choice.'],
    ['Confirm the order in RizzitGO', 'Paste the seller URL into the official search field or use an available RizzitGO product button. Compare the imported title and variant with the original listing. Confirm color, size, quantity and the current price before choosing Add to Bag or Buy Now.'],
    ['Review the item before sending it', 'Once the order is available in the warehouse, inspect the order’s photos and check that the option matches. If something looks different, collect the order number, SKU and photos for support. Compare eligible shipping routes after you know which items will go in the parcel.']
  ]],
  ['weidian-links', 'Open Weidian links in RizzitGO', 'Find the marketplace item number and carry it into RizzitGO.', ssfinds, [
    ['Identify the right number', 'Jersey-60 appears on CNFansSP at /AllProducts/6667.html. Its seller link contains itemID=7632511460. Use the seller number and the Weidian platform together when identifying the product. Copy the full seller URL so you preserve both.'],
    ['Check what the import opens', 'Paste the seller link into RizzitGO search. Compare the product title, seller photos and available options before adding anything to the cart. For this sample, the RizzitGO detail route uses goodsId=7632511460 and source=3.'],
    ['Recover a link that opens the wrong page', 'Return to the original seller page. Confirm the item ID and whether the page still lists your variant. If the import opens a blank or different listing, save the original URL and ask RizzitGO support to verify it.']
  ], jersey],
  ['spreadsheet', 'Find products in a RizzitGO spreadsheet', 'Search by product type, then verify the source listing.', ssfinds, [
    ['Start with the product type', 'Use a short search like Jersey or browse the closest category. Add a descriptive term only when the initial query is broad. Search results and category pages come from CNFansSP, so a term absent from the seller title may return fewer useful matches.'],
    ['Compare a short list', 'Open two or three listings, compare the source images and check the price of the specific option you want. Save each seller URL alongside its market and item ID so that you can find the exact listing again.'],
    ['Verify availability at order time', 'Open the listing in RizzitGO and check its current variants and price. If the source shows several versions, verify which option the imported price applies to. The directory price is a reference for comparison.']
  ]],
  ['qc-photos', 'Check RizzitGO QC photos', 'Review the variant, visible condition and measurements before shipping.', qcFinds, [
    ['Start with the order details', 'Open the warehouse record and compare its SKU, color and size with your order. Public QC photos may help you recognize details, while the photos attached to your warehouse item show what arrived for your order.'],
    ['Check visible details', 'Review front and back views, labels, closures and corners. For footwear, compare both shoes and check the sizing labels. When you need a measurement, ask for a photo that shows the full tape and both endpoints.'],
    ['Record anything that needs attention', 'Keep the order number, selected variant and relevant images together. Describe the visible difference and ask what options are available while the item is still in the warehouse. Wait until the question is resolved before submitting the parcel.']
  ]],
  ['size-chart', 'Use seller size charts for RizzitGO orders', 'Compare garment measurements and preserve the exact SKU.', qcFinds, [
    ['Measure the same points', 'Lay a garment that fits you flat. Compare chest width, length and sleeve length using the positions shown in the seller chart. A flat width and a circumference represent different measurements, so confirm the seller’s convention and units.'],
    ['Record the variant', 'Save a copy of the size chart and the color or size label you selected. Watch for variants with similar translated names and check whether a different cut or material has its own chart.'],
    ['Inspect the warehouse item', 'Compare any available measurement photos with the chart and the original order. If the photo lacks one end of the tape or a label is unclear, ask support for a clearer view before making a shipping decision.']
  ]],
  ['shipping-cost', 'Estimate RizzitGO shipping costs', 'Compare item fees, packed dimensions and destination quotes.', researchDesk, [
    ['Separate the charges', 'Record the item total, any domestic delivery charge, international shipping and any optional services. That makes it easier to see which parts of the total can still change after inspection and packing.'],
    ['Use packed measurements', 'Enter the destination and the measured parcel weight and dimensions when available. Where a carrier uses volumetric weight, follow the route’s published divisor and compare the quoted billable weight. Size changes after repacking can affect the total.'],
    ['Compare eligible routes', 'Check the live quote alongside the carrier’s item restrictions, tracking and any optional coverage. Compare routes using the same parcel inputs and verify the final total at parcel checkout.']
  ]],
  ['parcel-tracking', 'Track a RizzitGO parcel', 'Read order and parcel statuses and find the carrier number.', official, [
    ['Find the shipment record', 'Open the submitted parcel and save its parcel number, route and any carrier tracking number. An individual product order and an international parcel may have different reference numbers.'],
    ['Read the latest carrier event', 'Check the date and location of the latest event. A prepared label and a carrier acceptance scan describe different stages. Use the carrier link on the parcel record once the tracking number is active.'],
    ['Prepare a support request', 'If the parcel status needs a follow-up, share the parcel reference, route and latest scan time with RizzitGO support. Keep address and contact details inside the official support channel.']
  ]],
  ['warehouse-returns', 'Handle order issues before shipping', 'Check the order terms and give support enough evidence.', official, [
    ['Gather the relevant records', 'Identify the warehouse item, save the original listing and record the selected size and color. Copy the product order number so support can find the right record if your parcel has several items.'],
    ['Describe the mismatch', 'Point out the specific difference between the listing, order and photo. Include a full photo and a close-up where appropriate. If a label is ambiguous, ask support to verify the SKU with the seller.'],
    ['Review the available remedies', 'Check current seller and platform terms for the item and ask about applicable return options, timing and charges. Handle the question before submitting international shipping, while the item is still available for inspection.']
  ]],
  ['taobao-1688-links', 'Import Taobao and 1688 links into RizzitGO', 'Keep the seller address, option and order quantity intact.', official, [
    ['Copy the original item page', 'Open the listing in its marketplace and copy the share or item URL. If the address opens a storefront or a search result, return to the individual product page and get its link there.'],
    ['Compare available options', 'Paste the link into RizzitGO search. Confirm the photos, option labels and quantity. For any listing with tiered pricing or a minimum order quantity, check the actual total shown for the number of units you want.'],
    ['Keep the source for reference', 'Save the URL and selected option with the order record. If the marketplace or importer shows limited options, check the source page and ask official support which variant can be ordered.']
  ]],
  ['consolidate-parcels', 'Combine warehouse items into a RizzitGO parcel', 'Choose compatible items and compare packing and shipping quotes.', official, [
    ['Check items ready for submission', 'Start with the warehouse list and only select the items whose options and inspection photos you have reviewed. Resolve any missing pieces or condition questions before including those items in a parcel.'],
    ['Compare packing and route constraints', 'Check whether your selected route accepts every item and the estimated parcel dimensions. Keep any packaging needed for protection. When size affects the quote, compare the latest packed measurements before paying.'],
    ['Review the final parcel record', 'Confirm the destination, selected items, chosen shipping route and displayed total. Save the parcel reference and tracking number once available so you can match international updates to the correct shipment.']
  ]]
];
