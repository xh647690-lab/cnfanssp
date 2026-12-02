from html import escape

CATALOG = 'https://www.cnfanssp.com/AllProducts/'
SAMPLE = 'https://www.cnfanssp.com/AllProducts/6667.html'
SELLER = 'https://weidian.com/item.html?itemID=7632511460'
AGENT = 'https://www.lovegobuy.com/'
HOW = 'https://lovegobuyfindsheet.com/guide/how-to-buy/'
FORMAT = 'https://lovegobuywithqc.com/about'
QC = 'https://lovegobuy.com/articles/lovegobuy-quality-check-guide-how-to-inspect-your-items-before-shipping/'
SHIP = 'https://m.lovegobuy.com/shipping/estimation/index'
FAQ_SOURCE = 'https://lovegobuyfindsheet.com/faq/'
GUIDE = 'https://lovegobuysheet.org/guide.html'

# Ordered by publication sequence, newest first.
FAQ = [
("How do I search the LoveGoBuy spreadsheet?", "Enter a product name in the search box. Results open on CNFansSP, where you can compare matches and open the product detail.", CATALOG),
("Where do the categories and product cards go?", "Category links open the matching CNFansSP category. Each product photo and title links to that product’s CNFansSP detail.", CATALOG),
("Can I open Jersey-60 with item ID 7632511460?", "Open CNFansSP listing 6667 to see Jersey-60. The original Weidian listing uses item ID 7632511460.", SAMPLE),
("What is a LoveGoBuy spreadsheet?", "It is a directory of seller listings you can browse before opening a product in the buying agent. This directory uses CNFansSP as its catalog source.", FORMAT),
("Where do I create a LoveGoBuy account?", "Open the LoveGoBuy website and use its account interface. Product browsing here requires no account.", AGENT),
("Can I paste a Weidian product link?", "Copy the full seller URL and paste it into LoveGoBuy search. Verify the imported item before choosing a variant.", HOW),
("Does a CNFansSP page number work as a seller ID?", "Use the identifier in the original seller URL. For the Jersey-60 example, the catalog number is 6667 and the Weidian item ID is 7632511460.", SAMPLE),
("What if the LoveGoBuy link opens an unavailable listing?", "Open the seller URL from CNFansSP. If the seller listing still loads, try importing that full URL through LoveGoBuy search.", HOW),
("How do I check the color and size?", "Compare the imported options with the seller listing and read the seller’s sizing chart. Check which measurements and units the chart uses.", GUIDE),
("Can I order several sizes?", "Select each desired option and verify the variant and quantity of each cart line before submitting the order.", GUIDE),
("Does the product price include international delivery?", "Review the item order and the parcel shipping quote separately. The catalog price is a reference, and the checkout shows the current payable amounts.", GUIDE),
("How do I estimate LoveGoBuy shipping?", "Choose a destination and enter the estimated weight and package dimensions in the official shipping estimator.", SHIP),
("What is dimensional weight?", "It estimates how much space a parcel occupies. Compare the actual weight and the billed weight for the specific line you are considering.", SHIP),
("What if a route is unavailable?", "Check the line’s size and item restrictions, and confirm that the destination and parcel dimensions are correct.", SHIP),
("Where can I see my order’s QC photos?", "After warehouse arrival, open the order in LoveGoBuy and inspect the photos associated with that specific item.", QC),
("How can I tell if a photo is a warehouse QC photo?", "Look for a photo associated with a warehouse inspection or order. Use seller photos to compare the advertised product, and rely on your order photos to inspect the actual received item.", FAQ_SOURCE),
("What should I check in warehouse photos?", "Compare color, labels, visible stitching and any size measurements with the seller listing and your submitted variant.", QC),
("What if the inspection photos show the wrong variant?", "Keep the order reference and photos and contact LoveGoBuy while the item is still in the warehouse. Check the current return or exchange terms for that order.", QC),
("Can I combine items into one parcel?", "When the items you want are ready in the warehouse, select them together and review the parcel options and available shipping lines.", GUIDE),
("What if a size measurement is missing from QC?", "Check whether the order interface offers an additional photo or measurement request before approving the parcel.", FAQ_SOURCE),
("Where do I track the parcel?", "Once it has shipped, open the parcel record and use the carrier and tracking number shown there.", GUIDE),
("Why is the final shipping quote different from the estimate?", "Packing can change both dimensions and weight. Review the packed parcel and the selected line’s current billing details before paying.", SHIP),
]

GUIDES = [
('lovegobuy-spreadsheet', 'LoveGoBuy Spreadsheet: Search, Categories and Product Links', 'Find a specific listing and carry the correct seller link into your purchase.',
[
('Choose a search that will narrow the results', 'Start with an item type or a title fragment, such as Jersey. If that brings back too many results, use the relevant CNFansSP category or add another word from the listing title. Open the matching card and use the product detail to compare images and names.'),
('Read both identifiers on the detail page', 'For Jersey-60, the CNFansSP detail URL ends in 6667.html. The detail itself shows 7632511460 and links to Weidian. Save the detail URL for browsing and the seller URL for ordering.'),
('Recheck before checkout', 'When you open the item through LoveGoBuy, cross-check the seller and variant against the original page. If the direct link fails, import the seller URL in LoveGoBuy search and compare the result before adding it to your cart.')
], [('CNFansSP Jersey-60', SAMPLE), ('LoveGoBuy link format', FORMAT)]),
('how-to-buy-on-lovegobuy', 'How to Buy on LoveGoBuy from a Weidian Listing', 'Move from a seller URL to an order you can inspect before dispatch.',
[
('Import the exact seller listing', 'Copy the complete Weidian URL and paste it into the LoveGoBuy search bar. If you start on this spreadsheet, follow the CNFansSP product card to find the original seller URL. Check that the imported page matches the listing images and options.'),
('Review the item order', 'Choose size, color and quantity. If the seller uses letters or numbers for options, compare them with the variant photos before paying. Review the amount shown for the item order and keep a record of the selection.'),
('Review the parcel separately', 'Once the order arrives at the LoveGoBuy warehouse, open its inspection photos. Select approved items for shipping, compare available lines and check the parcel total before submitting.')
], [('Illustrated buying workflow', HOW), ('LoveGoBuy official QC guide', QC)]),
('weidian-product-id', 'Weidian Product IDs and LoveGoBuy Purchase Links', 'Identify the marketplace and item ID before constructing a purchase link.',
[
('Read the original URL', 'The seller link for Jersey-60 is a Weidian item page with itemID=7632511460. Its CNFansSP page number is 6667. Copy the seller link from the detail page to preserve the marketplace and identifier together.'),
('Match the marketplace parameter', 'For a Weidian listing, LoveGoBuy product links commonly use the id and shop_type=weidian parameters. Taobao and 1688 use their own marketplace values. Identify the seller domain first, especially when two catalogs show similar product names.'),
('Recover a link that fails', 'Open the seller URL and check if the product still appears. If so, import the full URL directly from the agent’s homepage. Compare seller, options and listing photos before ordering.')
], [('Original Weidian listing', SELLER), ('Link format reference', FORMAT)]),
('lovegobuy-qc-photos', 'LoveGoBuy QC Photos: What to Check Before Shipping', 'Compare the warehouse item with the order while the parcel is still editable.',
[
('Match the order first', 'Open the QC photos attached to your order. Check the item reference and selected color and size before inspecting the photos. Browse seller photos for comparison, then use warehouse photos to check the received unit.'),
('Look for specific visual differences', 'Compare the color, labels, stitching and any visible damage. For a jersey, compare the graphic placement, lettering and trim. If you need a measurement that is missing, check the available inspection options.'),
('Act while the item is in the warehouse', 'If something differs, keep the photo and order reference and ask LoveGoBuy about the appropriate correction or return before parcel submission. Confirm the conditions for that order.')
], [('Official LoveGoBuy QC guide', QC), ('QC questions and examples', FAQ_SOURCE)]),
('lovegobuy-shipping-calculator', 'How to Use the LoveGoBuy Shipping Calculator', 'Compare shipping lines with a destination, weight and realistic parcel dimensions.',
[
('Enter the shipment destination and contents', 'Choose the country you will ship to. Use a measured packed weight or a preliminary estimate and identify any item categories that could affect line eligibility.'),
('Add all three dimensions', 'Length, width and height can change a line’s billed weight. Run the estimate with your expected packed dimensions and compare it with a smaller package if the packaging can be reduced.'),
('Compare the available lines again at submission', 'Read the line’s price and any size or contents limits. Once the warehouse has measured the packed parcel, run the comparison with the actual data and confirm the final quote.')
], [('Official LoveGoBuy shipping estimator', SHIP)]),
('volumetric-weight', 'LoveGoBuy Volumetric Weight: Compare Actual and Billed Weight', 'Understand why two parcels with the same physical weight can cost different amounts.',
[
('Measure the outside of the final parcel', 'Write down the longest outside dimension in each direction. Use the packed box, including protective packaging. A compressed clothing parcel can occupy less space than the same items in individual boxes.'),
('Check the divisor for the line', 'A 50 × 40 × 20 cm parcel has a dimensional weight of 5 kg on a line using a divisor of 8000. A different divisor changes the result, so use the selected route’s method and rounding rules.'),
('Compare both weight measures', 'A parcel that weighs 1.5 kg on a scale could be billed on 5 kg under that example. Use the estimator to see which routes are available for your packed dimensions.')
], [('Official estimator and example', SHIP)]),
('warehouse-consolidation', 'LoveGoBuy Warehouse Consolidation: Plan a Single Parcel', 'Group ready orders and compare how the resulting parcel affects delivery options.',
[
('Group orders that are ready to ship', 'Review the warehouse list and confirm which items have arrived and cleared your own photo check. Keep an item with an open exchange request out of the parcel you are preparing.'),
('Compare packaging and route eligibility', 'Use the expected dimensions and weight to compare one combined parcel with two smaller parcels. If an item has a specific shipping restriction, check whether it affects the entire parcel.'),
('Check the final parcel contents', 'Review which units are included and verify the destination before paying. Save the parcel reference so you can find the tracking details after dispatch.')
], [('LoveGoBuy warehouse overview', AGENT), ('Official estimator and restrictions', SHIP)]),
('jersey-sizing', 'Buying Jerseys on LoveGoBuy: Check Size and Color', 'Use the listing, seller chart and warehouse photos to verify a jersey variant.',
[
('Start with the seller chart', 'Open the original listing and check how the seller measures jersey width and length. Compare the chart with a jersey you already own. If a label refers to a style or player name, cross-check the corresponding picture.'),
('Confirm the selected cart line', 'Make sure the imported variant and quantity match the selection you intended. The CNFansSP Jersey-60 example links to a seller listing that also mentions custom jerseys. Use the seller’s published options and instructions for that listing.'),
('Review the received item', 'Compare lettering and trim with the variant you selected. If the warehouse photo omits a needed measurement, check the inspection options before approving shipment.')
], [('Jersey-60 seller listing', SELLER), ('Official QC guide', QC)]),
('warehouse-return', 'Wrong Size or Color in LoveGoBuy QC: What to Do Next', 'Document a mismatch and review the options before international shipping.',
[
('Record the discrepancy', 'Compare the approved order details with the inspection photos. Capture the order reference and the photo that shows the mismatch. Describe the expected and received variant in the same terms the seller uses.'),
('Check the order’s current options', 'Open the order in LoveGoBuy and review the available return or exchange actions. Ask for a response before adding the item to a parcel. The options can depend on the seller and the current order status.'),
('Review a replacement on arrival', 'When a replacement reaches the warehouse, repeat the variant and photo check before adding it to a shipment.')
], [('Official QC guide', QC), ('Warehouse FAQ', FAQ_SOURCE)]),
('parcel-tracking', 'LoveGoBuy Parcel Tracking: From Warehouse to Delivery', 'Use the parcel record and carrier number to check dispatch and delivery.',
[
('Find the parcel record', 'After submitting international shipping, open the parcel in your LoveGoBuy account. Use its parcel reference when asking about packing or dispatch. The original order reference identifies the item purchase.'),
('Open the carrier’s tracking page', 'Copy the tracking number for the selected line and check the latest event. If a parcel has just been handed over, recent events can be sparse while the carrier scans it into its network.'),
('Report a specific tracking issue', 'Save the latest event and date and verify your parcel number. If the carrier requests an action, use the contact details shown by the carrier or LoveGoBuy and include the parcel reference.')
], [('Order and delivery walkthrough', GUIDE), ('Shipping and tracking FAQ', FAQ_SOURCE)]),
]
