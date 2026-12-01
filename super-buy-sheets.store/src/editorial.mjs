export const sources = {
  catalog: ['CNFansSP catalog', 'https://www.cnfanssp.com/AllProducts/'],
  jersey: ['CNFansSP · Jersey-60', 'https://www.cnfanssp.com/AllProducts/6667.html'],
  shopping: ['Superbuy · User Guidance', 'https://www.superbuy.com/en/page/noviceguide/'],
  app: ['Superbuy · App User Guidance', 'https://www.superbuy.com/en/page/shopguidelines/'],
  help: ['Superbuy · Help Center', 'https://www.superbuy.com/en/page/help/'],
  shipping: ['Superbuy · Shipping Calculator', 'https://www.superbuy.com/en/page/query/freight/'],
  tracking: ['Superbuy · Parcel Tracking', 'https://www.superbuy.com/en/page/query/package/'],
  home: ['Superbuy · Official site', 'https://www.superbuy.com/'],
};

export const faq = [
  ['What is a Superbuy spreadsheet?', 'It is a directory of seller listings. This site reads the CNFansSP catalog. Superbuy handles the assisted purchase and delivery after you open a seller listing there.', 'catalog'],
  ['Where do searches go?', 'The search box opens matching results on CNFansSP. Try a short phrase from the listing name, such as Jersey.', 'catalog'],
  ['Where do category links go?', 'Each category opens its corresponding CNFansSP category. Select Jerseys for the jersey directory or Shoes for the shoe directory.', 'catalog'],
  ['What opens when I select a product?', 'The product image and title open the CNFansSP detail page. Follow its seller or agent link for purchasing.', 'jersey'],
  ['Which ID belongs to Jersey-60?', 'The original Weidian item ID is 7632511460. CNFansSP uses 6667 in its detail URL.', 'jersey'],
  ['How do I register on Superbuy?', 'Open Superbuy and select Sign up. Follow the prompts on the official account page.', 'home'],
  ['How do I open a Weidian listing in Superbuy?', 'Use the Superbuy link on the CNFansSP detail page when available, or paste the complete seller URL into Superbuy’s search bar.', 'jersey'],
  ['What if Superbuy cannot import the listing?', 'Open the seller URL and check whether the listing is still available. If Superbuy offers its manual order form, enter the seller’s current information there.', 'shopping'],
  ['How do I choose a size?', 'Compare the seller’s size chart with a garment you own, using the same measurement points and units. Select the matching variant on the order page.', 'shopping'],
  ['How do I confirm the color?', 'Compare the exact seller variant label with the selected option on the order form. Keep the seller’s variant reference if several colors look similar.', 'shopping'],
  ['Does the catalog price cover delivery?', 'Review the live item price and domestic shipping on the order screen, then check the international parcel estimate separately.', 'shopping'],
  ['Where do I check a purchase in progress?', 'Open your account’s Orders page and select the item. Read the latest purchasing or domestic delivery status attached to it.', 'app'],
  ['What are Superbuy QC photos?', 'They are inspection photos from the warehouse. Compare the photos attached to your own order with the variant and quantity you ordered.', 'home'],
  ['What if a QC photo is unclear?', 'Identify the missing angle or label and ask Superbuy about additional inspection. Share the order reference and specify the view you need.', 'help'],
  ['Where do I check warehouse storage?', 'Open the item in your Superbuy warehouse and consult the Storage section of the Help Center for the applicable terms.', 'help'],
  ['Can I combine warehouse items into one parcel?', 'Select eligible items when creating a parcel. Compare the resulting weight, dimensions and available shipping lines before submitting it.', 'app'],
  ['How do I estimate international shipping?', 'Enter the destination, parcel weight, dimensions and item category in the official calculator. Check the estimate again once packing is complete.', 'shipping'],
  ['How does volumetric weight affect the estimate?', 'Some routes price bulky parcels by volume. Use the actual box dimensions and check the calculation and rules for the selected route.', 'shipping'],
  ['Why might a route disappear?', 'Destination, item category, weight and dimensions affect eligibility. Check the current restrictions in the calculator and parcel form.', 'shipping'],
  ['How do I request a return after inspection?', 'Open the order’s after-sales options and review eligibility, deadlines and costs. Keep the inspection photos and order details available when contacting support.', 'help'],
  ['Where do I track an international parcel?', 'Use My Parcel or Superbuy’s tracking tool. Match the tracking number to the international parcel in your account.', 'tracking'],
  ['What should I send support if tracking stalls?', 'Share the parcel reference, tracking number, last scan and its date. Check the latest route estimate and any carrier notice before opening an enquiry.', 'tracking'],
].map(([question, answer, source], index) => ({ id: 'q' + (index + 1), question, answer, source }));

const entries = [
  ['superbuy-spreadsheet', 'How to use a Superbuy spreadsheet', 'Find the seller listing, verify its options and open the corresponding Superbuy purchase page.', ['catalog', 'jersey', 'shopping'], [
    ['Start with a searchable description', 'Search for a product type or a distinctive word from the listing title. If the results are broad, switch to the matching category and compare the title and images on the detail pages. Save the CNFansSP detail URL together with the original seller URL so you can return to the exact listing.'],
    ['Keep the two product IDs straight', 'For Jersey-60, 6667 identifies the directory page and 7632511460 identifies the original Weidian item. The seller URL is the reference to compare when you open the item in Superbuy. Product titles can be similar across several listings, so preserve the marketplace and item ID together.'],
    ['Check the live order information', 'Open the agent link on the detail page and verify the seller, variant, quantity and price on the order screen. Use the directory to shortlist items and the live seller or agent listing to decide what to order. If the listing cannot be opened, check the original link before submitting a manual order.'],
  ]],
  ['buy-from-weidian', 'How to buy from Weidian with Superbuy', 'Use a full Weidian product URL and verify the imported listing before paying.', ['jersey', 'shopping'], [
    ['Copy the complete Weidian URL', 'Open the CNFansSP product detail and choose its Weidian link. Keep the itemID in the URL. Agent links can include tracking parameters, so compare the embedded seller address with the original if you open the listing through a purchase button.'],
    ['Match the listing and your variant', 'Paste the seller URL into the Superbuy search bar if you are starting from the official site. Compare the seller listing with the item loaded in Superbuy. Select the exact size, color and quantity, then check any domestic delivery charge and variant-specific price.'],
    ['Handle an import failure', 'First check that the original listing is still visible. If Superbuy presents a manual order form, enter the seller title, URL, price and variant as shown on the current listing. If the seller page is missing or Superbuy restricts the item, ask support about availability before placing the order.'],
  ]],
  ['ordering-checklist', 'Superbuy ordering checklist for first-time buyers', 'Check seller links, sizes and the order amounts before you pay.', ['shopping', 'app'], [
    ['Write down the exact item', 'Save the seller link and the variant text from the original listing. Compare measurements against something you already own, using the same points on the garment and the same units. When a seller lists several styles under one product, verify the style identifier in addition to the color name.'],
    ['Read the order review', 'Compare the selected variant and quantity with your notes. Look for the item subtotal and any domestic freight. If a seller change moves the price away from the catalog value, use the live order amount and ask about any discrepancy before paying.'],
    ['Stop and review again at the warehouse', 'After delivery to the warehouse, open the order and review its inspection photos. Compare quantity and visible details with your original selection. Handle any return or inspection request before placing that item into an international parcel. Then estimate or confirm the separate shipping charge for that parcel.'],
  ]],
  ['qc-photos', 'How to read Superbuy QC photos', 'Use the warehouse photos to compare quantity, labels and visible condition.', ['home', 'help'], [
    ['Open photos from your own order', 'Start with the warehouse entry for the item you bought. Check the order reference and match the photo set to the item and variant. A seller image shows the advertised product, while a warehouse photo can help you examine what arrived for your order.'],
    ['Compare specific details', 'For clothing, check the size label, visible color, count and obvious marks. Compare unusual features such as a printed back, fastening or included accessory with the seller’s photos. Lighting changes how colors appear, so ask for another view if the original photo is ambiguous.'],
    ['Ask a precise question', 'If an important detail is missing, identify the exact view you want, such as a photo of the inner size label. Save the seller option and relevant photo along with the order number. If an issue affects your decision to keep the item, use the order’s after-sales options before submitting that item for shipment.'],
  ]],
  ['shipping-calculator', 'How to use the Superbuy shipping calculator', 'Compare shipping estimates with the same destination, dimensions and item category.', ['shipping'], [
    ['Prepare the parcel inputs', 'Enter the destination, parcel weight, length, width, height and item category. Use the expected packed dimensions when comparing estimates. A garment’s unpacked dimensions and total item weight can differ from the final parcel measurements because packaging adds volume and weight.'],
    ['Compare eligible lines', 'Keep the package inputs constant when comparing routes. Read the initial weight charge, additional weight steps, size limits and restrictions. Some lines use volumetric weight, so a light but bulky box may be billed differently from a compact box of the same actual weight.'],
    ['Run the estimate again after packing', 'Use the warehouse’s latest parcel measurements when they are available. Check the shipping options shown at submission and their current conditions. If no suitable line appears, review the item category and package limits and ask Superbuy which permitted options apply to the contents.'],
  ]],
  ['volumetric-weight', 'Superbuy volumetric weight and parcel dimensions', 'See why the same actual weight can produce different shipping estimates.', ['shipping'], [
    ['Measure the packed box', 'Volumetric weight uses parcel dimensions as an estimate of how much space the package occupies. Measure the outer length, width and height of the packed box. Avoid using the product’s own dimensions to forecast the weight billed by a carrier.'],
    ['Use the route rule', 'The calculator explains a common air-freight divisor of 6,000 for centimeters. With that divisor, a 40 × 30 × 20 cm box has a volumetric weight of 4 kg. Check the selected route for its divisor, thresholds, rounding and how it chooses a billable weight.'],
    ['Compare packaging with the same contents', 'If the items permit it, ask which packaging options are available. Estimate the current box and the proposed smaller box on the same eligible route. Compare cost with the protection your goods need, and recheck the estimate once the actual measurements are available.'],
  ]],
  ['warehouse-consolidation', 'Superbuy warehouse consolidation explained', 'Decide which warehouse items belong together before creating a parcel.', ['app', 'shipping', 'help'], [
    ['Check which items are ready', 'Open the warehouse and identify items that have arrived and passed your review. Keep unresolved defects, returns and missing pieces out of the parcel selection while you investigate. If you are waiting for another seller shipment, check the stored items’ applicable terms before deciding to wait.'],
    ['Compare a combined parcel with separate parcels', 'Create a list of the exact items in each option. Use the calculator with the same destination and the estimated measurements for each package. An item with a more restrictive shipping category may affect which lines can carry the combined package.'],
    ['Review the final parcel', 'Confirm the included items, packaging choice, delivery address and selected route at submission. When the warehouse updates the packed weight or size, compare that information against your estimate. Save the parcel reference so you can match later tracking events to the correct box.'],
  ]],
  ['returns-refunds', 'Superbuy returns and refunds after QC', 'Gather the evidence and check the item’s after-sales options before dispatch.', ['help', 'app'], [
    ['Document the discrepancy', 'Record the order number, selected variant, seller listing and relevant warehouse photo. Explain what differs, such as a label, color or missing piece. Keep the description specific so the order team can compare the same evidence you used.'],
    ['Review the available action', 'Open the order’s after-sales controls and check the applicable eligibility, request deadline and possible charges. Seller terms, item condition and order stage can affect the options. If the controls do not explain the case, contact support through the official Help Center and provide the order reference.'],
    ['Keep purchase and parcel records separate', 'While the request is pending, leave the disputed item out of any international parcel selection. Record the support case and track changes on the item’s order page. If you already have a shipment issue, include the parcel reference alongside the order number so support can locate the appropriate records.'],
  ]],
  ['parcel-tracking', 'Superbuy parcel tracking and stalled scans', 'Find the right tracking record and collect what support needs.', ['tracking', 'app', 'help'], [
    ['Find the international parcel number', 'Open My Parcel and choose the parcel you submitted from the warehouse. That record identifies the international shipment. A seller’s domestic tracking number belongs to the earlier shipment from the seller to the warehouse.'],
    ['Read the last event with its date', 'Record the time, location and status of the latest scan. Check whether the tracking page or carrier mentions a handoff, an address issue or an action needed from you. Compare the latest event with any delivery guidance for the selected route.'],
    ['Escalate with the parcel details', 'If the shipment has stalled beyond the route guidance or the carrier shows an exception, contact Superbuy using the parcel reference, tracking number, last event and its date. Include any carrier notice and keep the subsequent support response with the same parcel record.'],
  ]],
  ['shipping-line-checklist', 'Superbuy shipping lines and route restrictions', 'Compare eligible shipping lines using the parcel’s actual contents and dimensions.', ['shipping', 'help'], [
    ['Enter the real item category', 'Check the item category options in the shipping calculator and use the one that describes your parcel contents. Product categories such as electronics and certain liquids have distinct transport requirements. The calculator and Help Center identify route limitations and prohibited goods.'],
    ['Compare route details for one package', 'Use the same destination and package measurements for each route you compare. Review size limits, billing weight, expected delivery information and any relevant compensation terms. Keep track of whether the rate shown uses an estimate or the warehouse’s packed measurements.'],
    ['Resolve eligibility before submitting', 'If the line you expected is unavailable, check the parcel form and the applicable restrictions. Ask support about eligible services for the package contents and destination. If no permitted route is available, use the order or return options described in the Help Center.'],
  ]],
];

export const articles = entries.map(([slug, title, description, refs, sections]) => ({ slug, title, description, refs, sections }));
