const cn = 'https://www.cnfanssp.com';
const vb = 'https://vigorbuy.com';
const beginner = ['VigorBuy Beginner’s Guide', vb + '/beginner-guide'];
const help = ['VigorBuy Help Center', vb + '/help-center'];
const estimate = ['VigorBuy shipping estimator', vb + '/estimation'];
const jersey = ['CNFansSP · Jersey-60', cn + '/AllProducts/6667.html'];
const original = ['Weidian · Jersey-60', 'https://weidian.com/item.html?itemID=7632511460'];
const official = ['VigorBuy', vb + '/'];
const search = ['CNFansSP catalog search', cn + '/search.html?channelid=2&keywords=Jersey'];
const sources = { beginner, help, estimate, jersey, original, official, search };

const article = (slug, title, intro, sections, references) => ({
  slug, title, intro, sections, references: references.map((id) => sources[id]),
});

// Ordered by publication sequence, newest first.
export const guides = [
  article('vigorbuy-spreadsheet', 'VigorBuy spreadsheet: find and check a listing',
    'Use the spreadsheet to find the seller’s listing, then verify the product, variant and current charges on VigorBuy.',
    [
      ['Start with a short query', 'Enter a product type or a listing name. A search for Jersey opens the matching CNFansSP results, where you can compare listing names and photos. If your query returns too much, use a category or add a specific model or garment type. A screenshot, nickname or broad brand name may match several sellers; save the detail page for each product you are actually comparing.'],
      ['Keep the catalog page and seller link together', 'Open the CNFansSP detail and record the marketplace and item ID. Jersey-60 is catalog page 6667; its source is Weidian item 7632511460. The original seller page is the place to read the options as published by the seller. Keep its URL with your shortlist so you can identify the same item even when search order changes.'],
      ['Compare the same variant across pages', 'Check the option selector, sizing and quantity on the ordering page. A listing image may show several colors, while the price may apply to one version. If a price changes when you pick a variant, compare the selected variant and quantity before deciding. Keep the selected option text alongside the seller link so you can match it against the warehouse inspection later.'],
      ['Use the right page for each decision', 'CNFansSP is where you browse and open the seller listing. VigorBuy is where you confirm availability, place the item order and later review the parcel. If a direct agent link cannot load, try opening the original seller listing first and importing its URL into VigorBuy. If the seller page is unavailable, use a current listing and check its details again.'],
    ], ['search','jersey','original','beginner']),
  article('how-to-buy-on-vigorbuy', 'How to buy on VigorBuy from your first seller link',
    'Follow one listing from the catalog to the warehouse and distinguish the item order from the later parcel payment.',
    [
      ['Find the source before signing up', 'Open a catalog detail and save the original marketplace URL. For a first order, choose a listing with readable options and a size chart if sizing matters. Use VigorBuy’s registration on its own domain and keep the item link ready for the search box. A catalog page number helps you return to the listing in CNFansSP; the seller URL is what you import.'],
      ['Review the item order', 'Open the imported listing, match the seller and item ID, and choose the exact option, size and quantity. Read the item checkout breakdown before continuing, including any shipping to the warehouse shown there. Save the option label and whatever measurement convinced you to choose it. That gives you a concrete comparison when VigorBuy posts warehouse photos.'],
      ['Wait for warehouse intake and review QC', 'The seller sends the item to the warehouse. When your order shows inspection photos, compare the order number, quantity, selected option and visible condition. If something looks wrong, keep the item in the warehouse and ask support about the discrepancy while it can still be inspected. Keep any measurements or pictures with the same order number.'],
      ['Create and check the parcel', 'Select the items you intend to send together, check the destination and review routes that accept the parcel. The shipping stage is a separate payment in VigorBuy’s workflow. Read the packed weight, dimensions and price displayed at parcel submission. Once dispatched, use the parcel record and the tracking number to follow delivery.'],
    ], ['official','beginner','help']),
  article('weidian-links-vigorbuy', 'How to open a Weidian link in VigorBuy',
    'Match the marketplace and the numeric item ID using Jersey-60 as a worked example.',
    [
      ['Find the original marketplace URL', 'On the CNFansSP Jersey-60 page, the displayed seller item ID is 7632511460 and the outgoing Weidian link carries that value in the itemID query parameter. The 6667 in the CNFansSP page address is its own page number. Copy the seller link from the detail page to keep the marketplace and ID together.'],
      ['Check what the agent imports', 'Paste the full seller URL into the search on VigorBuy. Check that the result still points to the same seller item and that its title and main photos fit the source listing. A short link for this example uses /product/2/7632511460. The full URL from Weidian is a useful fallback if the agent opens an error page or imports an empty record.'],
      ['Treat the variant as a separate choice', 'A matching item ID identifies a seller listing, which can include multiple versions. Compare the source option label and quantity with the agent selector and use the seller’s measurements when size matters. If two variants look alike, find the gallery associated with the selected option before proceeding; a thumbnail alone can be misleading.'],
      ['Diagnose a failed import in order', 'First load the source URL. If the seller page opens but the agent has trouble, check the full URL and whether the seller still shows the option you want. If the source listing is gone, find a new listing from the seller and start with its own marketplace link. A reused picture or product title can point to a different item.'],
    ], ['jersey','original','official']),
  article('taobao-1688-links', 'Taobao and 1688 links: check options and minimum quantities',
    'Import the full seller URL and inspect the order conditions before comparing Taobao and 1688 listings.',
    [
      ['Start with the resolved seller page', 'A shared link can pass through a short-link or affiliate redirect before it reaches the product. Open it first, then copy the seller’s full item URL into VigorBuy. Record the marketplace alongside the item identifier, since the numbers on different marketplaces belong to different systems. Compare the imported title and listing photos before selecting an option.'],
      ['Read the price beside the quantity', 'When a 1688 listing shows multiple price tiers, check which quantity unlocks each tier and what the listing treats as one unit. An accessory sold in packs can look cheaper than the same item sold separately. Check whether the current variant has a minimum or a different price from the one shown on the category card.'],
      ['Keep variant names and dimensions on hand', 'Some seller selectors bundle size, color or packaging in one label. Save that label and any product dimensions or quantity information that matters to your order. If the imported options differ from the seller page, ask the agent to confirm the selection before paying. Those notes also make it easier to review warehouse inspection photos later.'],
      ['Compare the delivered quantities and charge breakdown', 'Compare two offers at the same quantity and option. Review domestic shipping and any applicable fee on the item order, then allow for international shipping separately. If a minimum forces you to order more than you need, compare the full order and likely parcel rather than the lowest advertised unit rate.'],
    ], ['official','beginner','help']),
  article('vigorbuy-qc-photos', 'VigorBuy QC photos: what to look for before shipping',
    'Use warehouse inspection images to compare your received item against the option you ordered.',
    [
      ['Identify the photo and order', 'Read the gallery label before comparing images. A seller photo illustrates the listing; an inspection photo in your own warehouse order shows the product received for that order. A publicly shared QC photo can be helpful for comparison, but match its seller, item ID, and option before using it as a reference.'],
      ['Check details with a repeatable sequence', 'Open the order record and compare the option, color, size tag and count. Look across front, back and close-up photos for damage or a mismatch. For shoes, a view of both soles can help verify the pair; for a jersey, check numbering, front and back graphics and the size tag when they matter to your order.'],
      ['Request the one view that answers the question', 'If you need measurements, state the exact points and request a photograph with the ruler visible. For a jersey chest measurement, identify the two underarm points and ask to see the garment laid flat. If the concern is a stain or seam, specify the side and location. A focused request is easier for support to act on than a broad request for more pictures.'],
      ['Resolve discrepancies before parcel submission', 'Attach the relevant photo and order number to an enquiry and ask what options are available at the current stage. Keep the disputed item out of the parcel until you have a decision. Record the response together with the order so you can confirm that any replacement has a fresh set of inspection images.'],
    ], ['official','beginner','help']),
  article('vigorbuy-shipping-calculator', 'VigorBuy shipping calculator: compare parcels and routes',
    'Enter destination, packed weight and dimensions consistently before comparing shipping options.',
    [
      ['Estimate the packed parcel', 'Select your destination in the shipping estimator, enter the expected total weight and add the outside dimensions when requested. Include the box and packing material in your estimate. The loose products can be lighter and smaller than the parcel that will actually be handed to the carrier. Keep the units shown in the form.'],
      ['Compare the same scenario across routes', 'Use the same destination, dimensions, weight and product categories for an initial comparison. Note which routes accept the contents and read their displayed terms. If removing a shoe box or changing packaging is available, run a second estimate with updated measurements. Compare what each scenario costs and what protection it gives the items.'],
      ['Account for volume before choosing a box', 'A large carton can be charged by volumetric weight on routes that use it. For illustration, a 40 × 30 × 20 cm carton divided by a hypothetical divisor of 6000 gives 4 kg. If that same route bills the greater of actual and dimensional weight, a 2.5 kg parcel would be priced using 4 kg before rounding. Confirm the route’s own divisor and billing rule.'],
      ['Check the warehouse quote', 'The final packed measurements or route can differ from your estimate. Verify the current quote, selected items and destination before paying, and check what optional services and coverage are included. Keep the final quote with your parcel record so you can explain a difference if the shipping total changes.'],
    ], ['estimate','official','help']),
  article('vigorbuy-fees', 'VigorBuy fees: understand the item and parcel totals',
    'Use the order and parcel screens to keep item price, domestic delivery and international shipping separate.',
    [
      ['Record the selected item price', 'The catalog displays the price recorded by CNFansSP. Confirm the price of the exact variant, quantity and transaction currency on the VigorBuy order screen. If the source and agent pages differ, check whether a different option is selected or whether the listing price changed after publication. Compare the selected order total before deciding.'],
      ['Check domestic delivery and payment details', 'Read each line of the item order quote, including any charge for the seller’s delivery to the warehouse. If you pay in a different currency, review the displayed conversion and total you would pay before confirming. For an item you may return, keep this breakdown so you can identify which amounts were part of that order.'],
      ['Keep a separate total for the parcel', 'After items reach the warehouse, international freight is quoted for the parcel you actually submit. Its weight, packing dimensions and route may differ from your starting estimate. Review optional packaging or insurance shown at submission and check which services the selected route includes. Treat current terms and your visible quote as the source for specific charges.'],
      ['Make two quotes comparable', 'Put both quotes in the same currency and compare the same option, quantity, packed dimensions and destination. Record item orders and the parcel quote once each. This avoids counting an estimate twice or mistaking a catalog price for the delivered cost. Recheck the final totals after making any changes to the item selection or parcel.'],
    ], ['official','beginner','estimate','help']),
  article('vigorbuy-warehouse-consolidation', 'VigorBuy warehouse storage and parcel consolidation',
    'Track intake dates, review each item and compare a combined parcel with separate shipments.',
    [
      ['Build a warehouse list from your orders', 'Record each order number, seller and chosen option while you wait for receipt. When a parcel needs items from several sellers, track each order’s warehouse status and its displayed storage deadline. One late listing can delay everything if you combine it with orders that are already stocked.'],
      ['Clear inspection before grouping orders', 'Open the photo record for each stocked item that will go in the parcel. Match the order number and check the actual item quantity. If any inspection is unclear, leave that item out of your shipping plan until it is resolved. You can then compare what shipping the ready items now would cost versus waiting for the remainder.'],
      ['Price a combined box and the alternatives', 'Calculate the packed size and weight of a combined shipment, then compare quotes for separate parcels using the same destination. A combined box may reduce repeated charges but can change dimensional weight, available routes or content restrictions. If items have different packing needs, compare protective packaging options as part of the quote rather than assuming one box is cheaper.'],
      ['Review before submitting the shipment', 'Check the final item list, recipient information, packing options and quote. Read the latest storage rules if you decide to hold any item back. Save the parcel number after submission, then associate each shipped order with it so you know which items to expect from each delivery.'],
    ], ['official','beginner','estimate','help']),
  article('vigorbuy-returns-refunds', 'VigorBuy returns and refunds: what to check at each stage',
    'Use the order’s current status to decide what information to gather and what to ask VigorBuy support.',
    [
      ['Check whether the seller has dispatched', 'Open the order history and record its number and status. If you chose the wrong size or quantity, get in touch promptly and ask what actions are available at that stage. An order awaiting purchase, an order already placed with the seller, and an item stocked at the warehouse may have different options.'],
      ['Report a warehouse discrepancy clearly', 'If an inspection photo shows the wrong option or damage, attach the relevant image, explain the exact mismatch and point to the original selection. Ask whether a recheck, an exchange or a return is available for that product and which fees or deadlines apply. Hold the item in the warehouse while you wait for a decision.'],
      ['Keep evidence for a delivery issue', 'If the concern appears after international delivery, keep the shipping label and packaging together with photos of the affected item. Save both the order and parcel numbers so support can locate the right shipment. Check reporting windows in the Help Center and route terms; the available process can depend on the coverage you chose.'],
      ['Confirm the outcome in your order record', 'A sent message or open ticket is only the start of a request. Keep the acknowledgement, any approved terms and the final refund or replacement record. If only part of an order was affected, verify which item and charges the resolution covers. Use the status shown in your account for the next step.'],
    ], ['official','help']),
  article('vigorbuy-parcel-tracking', 'How to track a VigorBuy parcel and read its milestones',
    'Distinguish the seller-to-warehouse leg from your international shipment and save the identifiers needed for support.',
    [
      ['Find the number for the correct leg', 'Before warehouse intake, seller delivery in China is associated with the item order. After you create and dispatch a parcel, find the international tracking number in the parcel record. When you ship different parts of an order separately, map the contents to each parcel number so you know which shipment you are following.'],
      ['Read the scan history in sequence', 'Check the most recent scan and the route name in VigorBuy. A label can be created before a carrier scans the box. Later, a domestic or destination carrier may display its own events. Compare the tracking number and timestamps across the agent and carrier records before treating two scan descriptions as separate shipments.'],
      ['Prepare an enquiry with evidence', 'If the shipment is outside the route’s quoted window or an exception appears, capture the date and exact status. Give support the parcel number, carrier tracking number, destination and latest scan. If a local carrier requests an action, verify the notice through the carrier’s own tracking destination before sharing information or paying a charge.'],
      ['Keep delivery records for split orders', 'When a parcel is marked delivered, compare the expected contents with the items you actually receive. Retain the outer packaging, label and photos if something is missing or damaged. Report any issue under the correct parcel and item identifiers and check the available support process and deadlines.'],
    ], ['help','official']),
];

const qa = (slug, title, answer, guide) => ({ slug, title, answer, guide });
export const questions = [
  qa('search','How do I search the VigorBuy spreadsheet?','Enter a product name or category. Search opens the matching CNFansSP results. Open the listing to verify its marketplace and seller item ID.','vigorbuy-spreadsheet'),
  qa('weidian-id','What does Weidian item ID 7632511460 identify?','It is the original Weidian item ID for Jersey-60. Its CNFansSP page address ends in 6667.html, which is the catalog page number.','weidian-links-vigorbuy'),
  qa('shipping-estimate','How do I estimate VigorBuy shipping?','Enter your destination, packed weight and dimensions where requested. Compare eligible routes and review the final warehouse quote before submission.','vigorbuy-shipping-calculator'),
  qa('data-source','Where do the catalog images and prices come from?','The listing names, photos and prices are fetched from CNFansSP when the preview is built. Live seller options and charges may change.','vigorbuy-spreadsheet'),
  qa('category','Where does a category link lead?','Each category card opens the matching category on CNFansSP. A product card takes you to the CNFansSP detail for that listing.','vigorbuy-spreadsheet'),
  qa('signup','Where can I register for VigorBuy?','Use the Sign up button. The registration form is on vigorbuy.com, and the invitation code field is optional.','how-to-buy-on-vigorbuy'),
  qa('open-product','How do I open a product in VigorBuy?','Use the VigorBuy link for the featured listing or paste an original marketplace URL into VigorBuy’s search. Match the seller and selected option before paying.','weidian-links-vigorbuy'),
  qa('import-failed','What should I try if a product link fails?','Open the original seller URL first. If it still works, retry the full resolved seller URL. If it was removed, verify a replacement listing and its options.','weidian-links-vigorbuy'),
  qa('1688-minimum','How do 1688 minimum quantities affect an order?','Check the seller’s unit, minimum quantity and price tier for the chosen option. Calculate the order cost at the quantity you can actually purchase.','taobao-1688-links'),
  qa('variant','How can I verify the size and color?','Match the seller’s option label and read its measurement chart. Save the chosen label and any key measurements for the warehouse inspection.','how-to-buy-on-vigorbuy'),
  qa('price','Is the displayed catalog price the final cost?','Use the current variant and quantity on the VigorBuy order screen. Review domestic delivery when shown and the later parcel quote separately.','vigorbuy-fees'),
  qa('two-payments','When do I pay for the item and shipping?','The item order comes first. After warehouse intake and inspection, you select items for a parcel and review the separate international shipping payment.','vigorbuy-fees'),
  qa('qc-photos','What are warehouse QC photos?','They document an item received at a warehouse. Use the photos attached to your order to compare the selected option, quantity and visible condition.','vigorbuy-qc-photos'),
  qa('photo-type','How can I tell seller photos from my QC photos?','Catalog photos illustrate listings. For photos of your own order, open the inspection record associated with that order in the VigorBuy warehouse section.','vigorbuy-qc-photos'),
  qa('measurements','How should I ask for a measurement photo?','Specify the item, unit and the two points to measure, such as the chest width between the underarm seams with the garment laid flat.','vigorbuy-qc-photos'),
  qa('qc-discrepancy','What if QC shows the wrong item or a defect?','Keep the item out of the parcel while contacting support. Provide the order number, expected option and a photo of the difference.','vigorbuy-returns-refunds'),
  qa('storage','Where do I check my warehouse storage deadline?','Check the stocked item’s record and current warehouse rules before waiting for another item. Keep the displayed deadline with your order notes.','vigorbuy-warehouse-consolidation'),
  qa('consolidate','Can I combine orders from multiple sellers?','Compare routes for a combined parcel of eligible stocked items. Check content limits, packed dimensions and the price of shipping them separately.','vigorbuy-warehouse-consolidation'),
  qa('volumetric','What is volumetric weight?','It converts a parcel’s outside dimensions into a potential billable weight. Check the selected route’s formula, divisor and rounding.','vigorbuy-shipping-calculator'),
  qa('track','Where do I find my international tracking number?','Open the dispatched parcel in VigorBuy. The seller’s domestic tracking number covers delivery to the warehouse and belongs to the earlier item order.','vigorbuy-parcel-tracking'),
  qa('return','Can I exchange or return my item?','Ask about the terms for that listing and current order stage. Provide the order number and relevant photos and confirm any deadline or return shipping cost.','vigorbuy-returns-refunds'),
  qa('delivery-issue','What should I save for a delivery claim?','Save the parcel and order numbers, tracking status, shipping label, packaging photos and photos of the affected item. Check the route’s reporting window.','vigorbuy-parcel-tracking'),
];
