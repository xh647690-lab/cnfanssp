export const official = 'https://orientdig.com/'
export const help = 'https://mgt.orientdig.com/help-center/shopping-assistant-guidance/'
export const billing = 'https://mgt.orientdig.com/help-center/actual-weight-and-volumetric-weight/'
export const sourceItem = 'https://www.cnfanssp.com/AllProducts/6667.html'
export const faq = [
  ['How do I open the Jersey-60 listing with OrientDig?', 'Start from the CNFansSP detail page, select OrientDig, and confirm that the marketplace is Weidian and the listing ID is 7632511460. Check the variant in OrientDig before ordering.'],
  ['Why are 6667 and 7632511460 both used for Jersey-60?', '6667 is the CNFansSP detail-page number. 7632511460 identifies the seller’s Weidian listing and is used in the OrientDig product link.'],
  ['Which photos should I compare before accepting a warehouse item?', 'Compare the received-item photos with your order’s recorded color, size label and requested details. Ask for a closer view if the available photos do not show the discrepancy.'],
  ['What is an OrientDig spreadsheet?', 'It is a directory of seller listings you can research before ordering through OrientDig. This directory uses CNFansSP for catalogue entries and seller images.'],
  ['Where do I register for OrientDig?', 'Use Register in the header to open the OrientDig registration page. Account creation and sign-in are handled on orientdig.com.'],
  ['Where does the search box send my query?', 'It submits your keywords directly to the CNFansSP product search. Try the item name or a shorter category term.'],
  ['Where do category and product links go?', 'Each category opens its corresponding CNFansSP catalogue page. Product cards open the individual CNFansSP detail page.'],
  ['Which original marketplace links does OrientDig accept?', 'The official shopping guide lists Taobao, Tmall, 1688 and Weidian among supported original product links.'],
  ['Can I paste a seller link directly into OrientDig?', 'Yes. Open OrientDig and paste the full original marketplace URL into its product search field.'],
  ['What if a product link does not resolve?', 'Open the original seller URL first. Confirm the marketplace and seller item ID, then try pasting the original URL into OrientDig again.'],
  ['What is a DIY Order?', 'OrientDig’s DIY Order option lets you supply listing information when your source URL cannot be imported by the regular product-link flow. Consult the official guide for the required fields.'],
  ['Does the catalogue price include international shipping?', 'Treat the displayed price as the catalogue item value. Review the live product quote and the separate international parcel charge in OrientDig.'],
  ['Which size should I choose?', 'Compare the seller’s measurements with a garment you own. Check how they measure each dimension and review the selected option in the cart.'],
  ['What if different colors have different prices?', 'Select the exact color and size in OrientDig and review the resulting quote before placing the order.'],
  ['Are the catalogue images warehouse QC photos?', 'The catalogue shows CNFansSP product images. Check your own order in OrientDig for the warehouse inspection photos associated with the received item.'],
  ['Can QC photos confirm the fit?', 'Photos show visible details. For a fit check, compare actual measurement photos where available with your reference garment and the seller’s chart.'],
  ['What should I record if my order looks different?', 'Keep the ordered option, seller listing, QC photos and a short description of the difference together. Review the order’s support options in OrientDig.'],
  ['What does consolidating items mean?', 'It means selecting items currently in the warehouse to send together in one international parcel. Check route eligibility for the combined contents.'],
  ['What details do I need for a shipping estimate?', 'Use the destination, parcel dimensions, packed weight and product types. Compare options using the same inputs.'],
  ['Why can a light but bulky parcel cost more?', 'A route can use volumetric weight based on parcel dimensions. The provider rules determine which weight and rounding apply.'],
  ['Why can the estimated and final billing weight differ?', 'The initial estimate can include assumed packaging weight. Actual weighing and measurement or provider adjustments can change the billing weight.'],
  ['Where can I check my parcel status?', 'Open the parcel record in your OrientDig account. Use the carrier and tracking number shown there when the carrier has registered the parcel.']
]
export const articles = [
  ['weidian-links','How to open a Weidian link in OrientDig','Trace the Jersey-60 listing from CNFansSP to the seller and confirm the variant before ordering.',[
    ['Trace the two IDs','Open Jersey-60 from the catalogue. CNFansSP uses /AllProducts/6667.html for its own detail page. The page lists Weidian item 7632511460. Save the full seller link alongside the agent link so you can recover the listing even if the agent route changes.'],
    ['Open the correct listing','Use the OrientDig option on the detail page, or paste the original Weidian link into OrientDig. Check that the marketplace and item ID survive the handoff. Compare the seller title and images with the source page, especially if you land on a different option by default.'],
    ['Before adding to cart','Choose an exact size, color and quantity. Recheck the selected option and live price. When the seller page is unavailable, confirm the replacement with the seller before treating a similar-looking listing as the same product.']
  ],help,sourceItem],
  ['warehouse-qc','How to read OrientDig QC photos','Compare received-item photos with your order record and ask for evidence that resolves a specific question.',[
    ['Start with your order record','Pull up the seller URL and exact ordered option. Match the size label, color and any custom request against the received-item photos. Keep the product-page photo as a reference for what the seller offered.'],
    ['Look for what the photos actually show','Review front, back, labels and details relevant to that product. For a jersey, check the lettering layout, visible stitching and the requested number. If lighting makes a color ambiguous, ask for a clearer view and describe the area you need to see.'],
    ['Resolve discrepancies before parcel submission','Save the relevant photos and record the expected and received options. Use the order’s support options to ask about next steps while the item is in the warehouse. A photo review can reveal visible differences, while fit and material feel require different evidence.']
  ],help,'https://orientdigwithqc.com/qc'],
  ['shipping-estimate','How to estimate OrientDig shipping','Use one parcel specification to compare routes and keep the estimate distinct from the final charge.',[
    ['Collect parcel-level inputs','Start with the destination, product types, packed weight and outside dimensions. If you only know item weights, record that packaging is still unmeasured. A shoe box or protective packing can change dimensions enough to affect route selection.'],
    ['Compare routes with the same assumptions','For each available route, check the estimated price, allowable contents, service window and billing-weight method. Record the currency and date next to the quote. A screenshot from another buyer can help you identify a route to check, but use your parcel inputs for the decision.'],
    ['Recheck before paying','After weighing or packing, compare the current route quote with your initial estimate. Review weight, dimensions and provider rounding when a figure changes. Keep item charges and international shipping in separate rows so you can identify which part changed.']
  ],billing,'https://kakous.net/orientdig-spreadsheet'],
  ['spreadsheet-search','How to search the OrientDig spreadsheet','Use a broad catalogue search first, then keep a shortlist tied to exact seller listings.',[
    ['Start with a product concept','Search for a category word such as Jersey, then open the matching CNFansSP results. Use one extra descriptor at a time if results are too broad. If the exact title returns nothing, try a shorter term or browse the corresponding category.'],
    ['Save a shortlist you can reproduce','Keep the CNFansSP URL, original marketplace and seller item ID together. Record the displayed price with the date and attach any sizing notes to the seller listing they came from. That makes it easier to compare two cards that use similar names.'],
    ['Verify the selected listing in the agent','Open the purchase link for the chosen product and review the exact variant, availability and quote in OrientDig. Return to the seller page if the title or option names diverge.']
  ],help,'https://kakobuypicklist.com/'],
  ['register-and-order','OrientDig registration and first order','Follow the account and product handoff from signup to selecting a warehouse item.',[
    ['Register on the agent site','Use the OrientDig registration link and confirm the address bar shows orientdig.com before entering account information. Once signed in, keep the original seller URL ready so you can find your shortlisted product again.'],
    ['Review your first cart','Paste the seller link and select the option, color, quantity and size. Review the product quote and any domestic charges shown. Save the option labels or a screenshot so you have a reference when reviewing your warehouse item.'],
    ['Check the order and warehouse stages','For an order in progress, follow the status in OrientDig. When the item reaches the warehouse, review the available inspection details. International parcel selection happens after you decide which warehouse items to ship.']
  ],help,'https://orientdigwithqc.com/'],
  ['volumetric-weight','OrientDig actual weight vs volumetric weight','Understand why shipping prices can change when box dimensions change even when the scale barely moves.',[
    ['Record both weight and measurements','Actual weight is what the packed box weighs on a scale. Volumetric weight is calculated from the outside dimensions using a divisor set by the route. Record the three dimensions and the route formula together.'],
    ['Test a packing decision','Compare a parcel packed with a shoe box against a measured alternative that reduces empty space. Use the same destination and route, then check whether the billing weight changes after rounding. Consider whether reduced packing still protects the contents.'],
    ['Read the final weight basis','OrientDig describes an estimated packing weight during parcel submission. If the estimate and billed weight differ, compare the recorded warehouse measures with any logistics provider remeasurements.']
  ],billing,'https://orientdigindex.com/en/faq'],
  ['sizing','OrientDig clothing sizing guide','Compare finished-garment measurements before selecting a size and verify the ordered option at the warehouse.',[
    ['Choose a reference garment','Lay a garment that fits flat. Record comparable dimensions such as chest width, length and sleeve length. Note whether your reference uses a straight across measurement or a full circumference.'],
    ['Read the listing chart carefully','Compare the same units and measurement conventions. A chest width taken flat should be compared with a flat chest width. Where the seller uses a full chest measure, convert consistently before comparing.'],
    ['Verify the order option','Record the size label you ordered and the chart revision or product link. At the warehouse, use the label and measurement view, when available, to check your selected variant. If the method is unclear, describe how you need the garment measured.']
  ],help,'https://orientdigfinds.net/faq.html'],
  ['compare-prices','Compare OrientDig item prices and parcel costs','Build a small cost breakdown before comparing listings or choosing a route.',[
    ['Capture the variant quote','Open your exact size, color and quantity in OrientDig. Compare the live price against the CNFansSP card using the displayed currency. The listing price can vary by option.'],
    ['Keep the cost lines separate','Record the item subtotal, any domestic delivery shown, optional services and the international estimate separately. If the payment page presents a different currency, compare the amounts using the same units before choosing.'],
    ['Revisit the quote when packed','For a multi-item parcel, reuse the same destination and packed measures for each route. Keep the estimate dated and review the actual checkout amounts before payment, especially if packaging or eligible routes changed.']
  ],billing,'https://orientdigwithqc.com/'],
  ['packing','OrientDig parcel consolidation and packing','Plan which warehouse items travel together and choose protective packing with the route in mind.',[
    ['List what is ready to ship','Check the warehouse status for each item and resolve open QC questions. Group items by destination and note product traits that may limit available routes.'],
    ['Compare together versus separate','Compare a combined parcel with a reasonable split using route eligibility, weight and dimensions. Allow for packaging added to each box. Request measured dimensions if a packing option is being considered primarily to control volume.'],
    ['Check the parcel summary','Review the items selected, address, packing options and quoted route. Save the submitted summary so you can compare it with the parcel record and billed measurements.']
  ],billing,'https://kakous.net/orientdig-spreadsheet'],
  ['tracking','How to track an OrientDig parcel','Identify the right tracking number, read its latest scan and collect facts for a support request.',[
    ['Open the parcel record','Use the international parcel entry in OrientDig. Copy the tracking number and carrier shown for that parcel. If your order was split, match the number to the parcel contents before checking the scan history.'],
    ['Read the latest scan in context','Record the latest scan time, location and carrier. Check whether the carrier shows acceptance or only electronic label creation. When the record names a local carrier, follow the destination tracking reference if one is provided.'],
    ['Prepare a precise support message','If the parcel passes the route’s stated timeframe or shows an exception, include the parcel reference, tracking number, latest scan and the address details only through the official support channel. Ask what action is needed for that specific status.']
  ],official,help]
]
