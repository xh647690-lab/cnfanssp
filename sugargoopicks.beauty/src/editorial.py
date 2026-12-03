OFFICIAL = 'https://blog.sugargoo.com/'
ORDER = 'start-here/how-to-shop-from-china/'
WEIDIAN = 'how-to-use-weidian-link-sugargoo-superbuy-acbuy-mulebuy-oopbuy/'
ACCOUNT = 'how-to-create-a-sugargoo-account/'
QC = 'sugargoo-qc-service-quality-check-guide/'
PACK = 'how-does-ordering-from-sugargoo-work-learn-how-to-buy-from-china-step-by-step/'
REHEARSAL = 'sugargoo-pre-shipment-package-simulation-guide/'
TRACK = 'sugargoo-tracking-guide/'
RETURNS = 'sugargoo-returns-refunds-guide/'
ARTICLES = [
('use-sugargoo-spreadsheet', 'How to use a Sugargoo spreadsheet', 'Go from a catalog search to a verified seller link and a correctly selected item.', ORDER, (
('Start with a specific search', 'Search the CNFansSP catalog for the product type, then narrow the results by model or garment. Open the detail page and save its original marketplace link. The catalog title helps you browse, while the original listing supplies the seller, item identifier and options you need to compare.'),
('Verify the imported listing', 'Open the verified marketplace link in Sugargoo. Check that the seller, product image and available variants match your saved listing. Select the intended size, color and quantity before comparing the price. Keep a note of the exact option if the seller uses several similar thumbnails.'),
('Budget for both stages', 'The initial order covers acquiring the goods and getting them to the warehouse. International parcel shipping is arranged later. Before paying for a parcel, review the QC photos linked to your own warehouse item and confirm that the route supports all of its contents.'))),
('weidian-link-to-sugargoo', 'How to open a Weidian link in Sugargoo', 'Use the seller URL and item ID to check that the imported product is the one you selected.', WEIDIAN, (
('Keep the complete source URL', 'On the CNFansSP page for Jersey-60, the catalog path ends in 6667.html and the original Weidian URL contains itemID=7632511460. Paste the complete Weidian URL into Sugargoo. Keeping the marketplace domain with its item ID avoids confusing the source listing with the catalog page.'),
('Compare seller and options', 'When Sugargoo loads the listing, compare the seller and the selected variant against the source page. A correct title can still display a default size or color different from the one you intended. Keep the source URL nearby until the selection is confirmed.'),
('Handle a failed import', 'Open the original seller page first. If it still works, copy its full link again and try the official search box. If the listing has been removed or Sugargoo marks it unavailable, ask Sugargoo to confirm eligibility or choose another listing.'))),
('sugargoo-qc-photos', 'How to check Sugargoo QC photos', 'Check variant, condition and measurements while an item is still at the warehouse.', QC, (
('Open the photos for your order', 'Use the warehouse item entry and compare its size label, color and quantity with your order. Catalog images help identify a listing. Warehouse QC photos show what the warehouse received for your order, so use those photos for decisions about packing or after-sales.'),
('Check what each image can show', 'Review front and back views for obvious damage or differences. Look closely at seams, fastenings and labels where available. For a size concern, ask for a measurement at a defined point, such as a flat chest width measured between the armpits. Compare the measurement against the same method on the seller chart.'),
('Decide before submitting the parcel', 'If an angle is unclear, ask support about another photo or check the available photography add-on. Keep the item in the warehouse while you clarify a mismatch. Sealed items can have inspection limits, so confirm what the warehouse could actually see.'))),
('sugargoo-first-order', 'How to place your first Sugargoo order', 'Follow the item from account setup and purchase to warehouse review and parcel submission.', PACK, (
('Create an account and choose the item', 'Open the official Sugargoo site, choose Register on the account page and complete email verification. Then open a valid seller link and verify the exact size, color and quantity. Save the source listing alongside your order reference so you can compare the received variant later.'),
('Review goods and domestic delivery', 'Check the goods total and any domestic shipping charges shown before submitting payment. After the agent places the order, the seller dispatches to the warehouse. Look for the order to move into the Packing Center and open the QC records for each item.'),
('Submit a separate international parcel', 'Choose the approved warehouse items you want to send, enter the destination and compare eligible routes. Check the estimated shipping, any add-ons and the address before paying. Keep your parcel number for logistics tracking after dispatch.'))),
('sugargoo-shipping-calculator', 'How to estimate Sugargoo shipping costs', 'Compare routes using the same destination, contents, packed weight and dimensions.', REHEARSAL, (
('Start with the packed parcel', 'Estimate with your delivery country and postal code, all the items you plan to send, and realistic external dimensions. A product weight excludes the carton and packing material. Keep units consistent when entering dimensions and check whether a listed route accepts the items in your parcel.'),
('Compare the billable weight rules', 'Some lines use actual weight and others may charge by volumetric weight or another published rule. A box of bulky, lightweight clothing can be billed differently from a compact box of the same weight. Compare like-for-like costs and check which add-ons each estimate includes.'),
('Update the estimate before payment', 'If dimensions could change the route or price, consider Sugargoo’s pre-shipment package simulation. Use its measured results in the route comparison and review the final amount at parcel checkout. Route availability and charges can change as the destination, contents and packing change.'))),
('sugargoo-rehearsal-shipping', 'When to use Sugargoo rehearsal shipping', 'Use a packing simulation when the carton size could change the price or the available routes.', REHEARSAL, (
('Choose a parcel worth measuring', 'A single compact item often has fewer packing variables than a shipment with shoes, apparel and boxes. Consider a rehearsal if you are near a route limit or if a bulky carton could lead to volumetric billing. Decide which original boxes or protective materials you want to keep before submitting.'),
('Keep the rehearsal and shipment comparable', 'Select the same warehouse items and packing preferences you plan to use for the actual parcel. When the simulation is ready, record the external dimensions, actual weight and any reported volumetric weight. Recheck route eligibility with those figures and your destination.'),
('Review changes before committing', 'If you remove an item, add padding or change the carton, the earlier measurement may no longer describe your parcel. Recalculate the estimate using the new configuration. Compare the price and protection implications together, especially when original packaging matters to you.'))),
('sugargoo-parcel-consolidation', 'How to consolidate items into a Sugargoo parcel', 'Combine approved warehouse items and compare one parcel against split shipments.', PACK, (
('Build a list of items ready to ship', 'Open the Packing Center and select items whose variants and QC you have already checked. Keep any item with an unresolved return or measurement request out of the shipment. If some goods have yet to arrive, compare their expected arrival against the storage information in your account.'),
('Compare one box with two', 'Consolidation can reduce duplicate packaging, but a large carton can cross a dimension or weight threshold. Check route eligibility first. Compare the packed estimate for a single parcel against the combined cost of two smaller parcels, using matching packing and protection options.'),
('Review the parcel details', 'Confirm the destination, selected items, quantities and packing preferences before submitting. Save the parcel reference alongside the order references. That makes it easier to tell which of several goods orders went into a given international shipment.'))),
('sugargoo-parcel-tracking', 'How to track a Sugargoo parcel', 'Find the tracking number and identify which handoff produced the latest scan.', TRACK, (
('Start from the shipped parcel', 'Sign in to Sugargoo, open the shipped parcels section and find the tracking number associated with your parcel. Record the shipping route and the date of the last scan. The original goods order and its domestic courier describe an earlier trip to the warehouse.'),
('Read the last event in context', 'A label can be created before a carrier physically receives the box. International handoffs can also create gaps between scans. Compare the event time and carrier with the route shown in your account. If a last-mile carrier appears, check its official tracking page with the corresponding number.'),
('Escalate with the parcel reference', 'When the status stays unchanged beyond the route’s published guidance or shows a delivery exception, contact Sugargoo with your parcel number, carrier, last scan and its date. Ask which carrier currently has the parcel or what information is needed to resolve the exception.'))),
('sugargoo-returns-refunds', 'How to request a Sugargoo return or refund', 'Identify the order stage and submit the right evidence while seller options are available.', RETURNS, (
('Find the current order stage', 'Cancellation before purchase, a seller return from the warehouse and a problem after international delivery each follow different steps. Open the affected goods order and check which after-sales options are shown. Read the seller’s conditions and act promptly when a warehouse inspection reveals an issue.'),
('Send evidence tied to the item', 'Provide the order reference, the variant selected, the mismatch and the relevant QC photo. A request such as “the received shirt has size M on the label, while the order shows L” is easier to act on than an unexplained picture. Ask about eligibility and return shipping before authorizing a return.'),
('Follow the item and the refund', 'Keep the item out of international packing until the request is resolved. Track the approval, any return shipment and the refund status separately. If the return is accepted, check where the refund is credited and verify the completed amount in your account or payment records.'))),
('sugargoo-size-guide', 'How to choose a clothing size on Sugargoo', 'Compare listing-specific measurements against a garment that already fits you.', QC, (
('Use a comparable garment', 'Lay a shirt or jacket that fits as intended on a flat surface. Measure it using the same points shown on the seller chart. For example, compare flat chest width with flat chest width. If the seller shows a circumference, clarify how it is measured before comparing.'),
('Resolve differences before ordering', 'Check the selected version and its size chart on the original listing. Two variants under the same link can use different fit charts. If your best match falls between sizes, compare the dimensions that matter most to you, such as shoulder width for a jacket or length for a jersey.'),
('Request one useful QC measurement', 'If a particular dimension decides whether you will keep the item, ask for a photo showing a ruler at those exact measurement points. Compare the result while the goods are still at the warehouse and check the seller’s return conditions if the difference affects the fit.'))),
]

# Newest items appear first within this editorial release.
FAQ = [
('Where is the Sugargoo registration page?', 'Open the official site, select Sign In, then switch to Register and verify your email.', ACCOUNT),
('Can I use Sugargoo with a Weidian URL?', 'Paste the full Weidian item URL into Sugargoo search. Compare the imported seller and variant before ordering.', WEIDIAN),
('Where do the catalog searches go?', 'The search form opens CNFansSP results using the words you entered.', ''),
('Why does Jersey-60 have two identifiers?', 'CNFansSP uses 6667 for its detail page. The original Weidian listing uses item ID 7632511460.', ''),
('Where do category links go?', 'Each category opens its corresponding CNFansSP listing page.', ''),
('What does the listed price cover?', 'Use it as a catalog reference. Check the current goods price and domestic delivery in Sugargoo before placing an order.', ORDER),
('Which marketplace link should I keep?', 'Save the complete seller URL, including its item identifier, so you can verify the same listing later.', WEIDIAN),
('What if a product link no longer opens?', 'Check the original seller page and copy its complete address again. If it still fails, ask Sugargoo whether the item can be processed.', WEIDIAN),
('When do warehouse QC photos appear?', 'For eligible shopping-agent orders, Sugargoo uploads QC photos after the warehouse receives and checks in the item.', QC),
('Are catalog photos my warehouse QC photos?', 'Catalog photos describe the listing. Open the QC records on your own warehouse item to check what arrived.', QC),
('Can I ask for a clearer QC photo?', 'Contact Sugargoo about blurry photos. For an extra angle or measurement, check the photography service options.', QC),
('Can QC confirm a clothing measurement?', 'Ask to see a ruler placed at the exact measurement points shown on the seller chart.', QC),
('Does warehouse QC open sealed items?', 'Sugargoo describes limits for sealed goods. Check whether the service only examines the outer packaging for your item.', QC),
('What is rehearsal shipping?', 'Sugargoo simulates packing and reports measured weight and dimensions before the international parcel is shipped.', REHEARSAL),
('Why can shipping cost change with box size?', 'A route may use volumetric weight, so larger external dimensions can increase billable weight even if the contents weigh the same.', REHEARSAL),
('Can I combine multiple orders?', 'Use the Packing Center to select received items you want to submit together.', PACK),
('When do I pay international shipping?', 'After selecting warehouse items, submit a parcel, choose an eligible route and review the separate shipping payment.', ORDER),
('Where do I find the international tracking number?', 'Open your shipped parcel in Sugargoo and use its logistics or tracking details.', TRACK),
('Why is my tracking update delayed?', 'A carrier handoff can leave a gap between scans. Check the route and the latest dated event in your parcel record.', TRACK),
('What should I send support about a stalled parcel?', 'Share the parcel number, shipping route, latest scan and its timestamp so support can identify the handoff.', TRACK),
('What if QC shows the wrong size or color?', 'Keep the item in the warehouse and submit an after-sales request with the order reference, selected option and QC photo.', RETURNS),
('Can I return an item from the warehouse?', 'Check the item’s after-sales options and seller conditions. Eligibility and return costs can depend on the item and order stage.', RETURNS),
('Are refund and return statuses the same?', 'The return tracks the item going back. Check refund status and the credited amount separately.', RETURNS),
('Who handles Sugargoo orders?', 'This directory links to the catalog. Use your official Sugargoo account for purchases, payments and parcel support.', ORDER),
]
