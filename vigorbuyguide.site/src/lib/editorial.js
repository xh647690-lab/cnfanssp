export const official = 'https://vigorbuy.com/'
export const main = 'https://www.cnfanssp.com'
export const signup = official + 'signUp'
export const example = main + '/AllProducts/6667.html'
export const original = 'https://weidian.com/item.html?itemID=7632511460'
export const buyExample = official + 'product/2/7632511460'

const competitor = 'https://vigorbuyfindsheet.com/guides/how-to-buy/'
const qcCompetitor = 'https://vigorbuywithqc.com/'

export const topics = [
  ['catalog', 'Catalog & links'],
  ['order', 'Orders & payment'],
  ['qc', 'Sizing & warehouse QC'],
  ['shipping', 'Shipping & support'],
]

export const faqs = [
  ['catalog','find-jersey','How do I find Jersey-60?','Search for Jersey-60 from the homepage. Open the CNFansSP result and confirm it shows Weidian item ID 7632511460. The CNFansSP page number is 6667.',example],
  ['catalog','link-import','How do I open a Weidian link in VigorBuy?','Copy the original seller URL from the CNFansSP product detail. Paste the full URL into the official VigorBuy search box, then match the title, photos and variant.',official],
  ['catalog','catalog-source','Where do the product photos and prices come from?','The catalog reads CNFansSP listings and references their images. Check the active listing on the buying platform for the current variant price and availability.',main],
  ['catalog','search-query','What should I enter in the search box?','Start with a listing name such as Jersey-60 or a short product type. The form opens CNFansSP results for your query. Use the original marketplace URL on VigorBuy when you are ready to import an item.'],
  ['catalog','categories','Where do category links and product cards open?','A category opens the corresponding CNFansSP category. A product card opens the exact CNFansSP detail page. The featured VigorBuy purchase button opens the example listing on the agent site.'],
  ['catalog','id-difference','What is the difference between the listing ID and the page ID?','7632511460 identifies the seller listing on Weidian. The number 6667 belongs to the CNFansSP detail page. Use the seller ID with its marketplace when checking or converting a purchase link.'],
  ['order','register','Where do I register for VigorBuy?','Use the sign-up button to reach VigorBuy’s official registration page. Your account, order history and warehouse records are handled there.',signup],
  ['order','variants','How do I choose a product variant?','Match the current option text, product photo and measurements before choosing the color, size and quantity. If the seller uses an ambiguous option label, clarify it before paying.'],
  ['order','payments','Why are there two payment steps?','The official buying overview separates the initial item order from international shipping. Review all line items shown at each stage, including any domestic shipping or optional service charges that apply.',official],
  ['order','price-changes','Why is the checkout price different from the catalog price?','The catalog reflects the upstream listing. The selected option, seller updates or fees can change the checkout amount. Compare the current item subtotal and the charges shown beside it.'],
  ['order','coupons','Where do I check whether a VigorBuy coupon applies?','Check the offer in your account and inspect the affected checkout line. Confirm the expiry, minimum spend and eligible shipment or order before counting the discount.'],
  ['order','item-unavailable','What if an item fails to import?','Open the original seller link and confirm the listing still loads. Copy the entire direct link and try again. If the seller page works while import fails, ask VigorBuy support about that exact URL.',official],
  ['qc','qc-location','Where can I see my VigorBuy QC photos?','After warehouse intake, check the item record in your VigorBuy account. Match the order and variant before using photos to decide whether to ship.',official],
  ['qc','qc-checklist','What should I check in jersey QC photos?','Check the size tag, main color, front and back design, any printed number and visible seams. If a key detail is hidden, ask whether another photo is available before shipping.'],
  ['qc','qc-photo-types','How do seller photos differ from warehouse QC?','Seller photos show how the product was listed. Your order’s warehouse QC shows the unit received by the agent. Match the QC photos to the order and variant you selected.'],
  ['qc','size-chart','How do I choose a size from a seller chart?','Measure a similar garment you own laid flat, check whether the seller reports flat width or circumference, then compare matching measurements in the same unit.'],
  ['qc','measurement-photo','What if I need a measurement photo?','Ask support whether a photo is available and specify exactly what you need measured. For example, request chest width laid flat from one underarm seam to the other.'],
  ['qc','warehouse-mismatch','What should I do if the warehouse item looks wrong?','Save the order number, option label and a screenshot of the mismatched detail. Contact support through the order and ask what solutions are available before dispatch.'],
  ['shipping','estimate','How do I estimate VigorBuy shipping costs?','Use the official estimation tool with your destination and the packed weight. Include dimensions when requested, then verify the actual quote after warehouse packing.',official],
  ['shipping','volumetric','What is volumetric weight?','Volumetric weight represents how much space a parcel occupies. Routes can calculate chargeable weight differently. Compare estimates using the same packed dimensions and actual weight.'],
  ['shipping','consolidation','Can I send several warehouse items in one parcel?','Check which items are ready together in the warehouse. Review the combined packaging, route restrictions and resulting quote before submitting a parcel.'],
  ['shipping','tracking','Which tracking number should I use after dispatch?','Use the tracking number attached to the international parcel. The marketplace seller’s tracking number usually belongs to the domestic journey to the warehouse.'],
  ['shipping','missing-scan','What if my international parcel stops updating?','Check the latest scan with the carrier and record when it appeared. Contact parcel support with the parcel ID, tracking number and last scan date if you need an update.'],
  ['shipping','returns','Can I return or exchange an item after shipment?','Options depend on the order stage, the seller and the stated terms. Contact VigorBuy through the relevant order. If the problem is visible in QC, raise it before choosing an international route.'],
].map(([topic, slug, question, answer, source]) => ({topic, slug, question, answer, source}))

const entries = [
  ['vigorbuy-spreadsheet','How to use a VigorBuy spreadsheet','Search CNFansSP, read a seller listing and carry the right link into VigorBuy.',[
    ['Search where the listings are indexed','Start with a name visible in the catalog. For a concrete test, enter Jersey-60 and submit the search. The form passes the query to CNFansSP. A broad term such as jersey is useful when you want a range of listings, and the Jerseys category is easier to scan when the exact name is unknown.'],
    ['Match the seller listing before switching sites','Open the result and record the product name, marketplace and item ID together. In the running example, Jersey-60 is a Weidian listing with ID 7632511460. The CNFansSP URL ends in 6667.html. Keeping both IDs labeled makes it easier to reopen the right page or explain a problem to support.'],
    ['Use the original URL at checkout','From the detail page, open or copy the marketplace link. On VigorBuy, compare the product thumbnail, seller options and quantity with the record you just checked. If you are comparing several listings, keep the selected color and seller size chart beside each link so that similar photos do not cause a mix-up.'],
    ['Before you pay','Recheck the current option price, domestic delivery fee if shown, and the item URL in the order. Keep international shipping as a second decision when the packed parcel and available routes can be reviewed.'],
  ], [[example,'CNFansSP Jersey-60'],[competitor,'VigorBuy Findsheets buying workflow']]],
  ['weidian-links','How to open a Weidian link in VigorBuy','Use the original marketplace link and verify the exact item ID after import.',[
    ['Read the original seller URL','A Weidian item URL has an itemID value. The example ends with itemID=7632511460. Open it from CNFansSP to keep the source marketplace and the number together. An ID copied from the address bar of a catalog page can identify that catalog’s own record instead.'],
    ['Import the whole link','Paste the full Weidian URL into VigorBuy’s official search. A direct example link uses the path /product/2/7632511460. The full original URL is the easiest input when you are unsure how a marketplace maps to VigorBuy’s product routes.'],
    ['Check the product after it loads','Compare the seller title or product photo and review the option list. Select the intended color, seller size and quantity, then check the variant price in the order summary. Similar jersey photos can belong to different sellers or different product IDs.'],
    ['Diagnose a failed import','Open the original seller page in a separate tab. If the seller page loads, retry with its full direct address and no extra copied text. If VigorBuy presents a verification page, follow its on-screen flow. If import still fails, send support the exact original link and say whether the seller page opens.'],
  ],[[original,'Original Weidian listing'],[official,'VigorBuy official search']]],
  ['vigorbuy-first-order','How to place your first VigorBuy order','Follow the first order from product selection to the warehouse and final parcel.',[
    ['Prepare the exact item before registering','Keep the seller link, size chart and option label together. Use the official sign-up page when you are ready to order. Open the seller link in VigorBuy and make sure the proposed item matches what you chose in the directory.'],
    ['Review the first payment','Choose the current color, size and quantity. Review item charges and any domestic delivery or service amount shown in the order summary. Save the order number when it appears. It lets you locate the record later even when you have several similar products.'],
    ['Check the item at warehouse intake','The official workflow includes purchase, inspection and storage before international shipping. Open the item in the warehouse and match the photos to the variant. Raise any mismatch while you can still ask about the order’s available options.'],
    ['Review the second payment','When the item is ready, confirm the parcel contents, address, packed weight and chosen route. Review the quote and any listed extras before the international shipment step. Keep the international tracking number with the parcel record afterward.'],
  ],[[official,'VigorBuy official buying overview'],[competitor,'Illustrated buying workflow']]],
  ['warehouse-qc-photos','How to check VigorBuy warehouse QC photos','Use a short inspection checklist before you submit a parcel.',[
    ['Open the record for your exact order','Confirm that the warehouse photos belong to your order number and selected variant. Reference photos can help you know what angles to request, while your order photos show the received unit. Look for a clear front, back and label when the item is a garment.'],
    ['Check the details that affect your decision','For a jersey, compare color, size tag, print position and any requested number. For shoes, check both size labels and look at the soles and visible seams. A color can shift under warehouse lighting, so compare more than one angle if the shade matters.'],
    ['Document any mismatch','Keep the selected option, mark the problem photo and describe the difference in one sentence. For example, add the order number and note that the size tag reads L while your paid option was M. Ask support which actions are available for that item.'],
    ['Ask for an exact view when needed','If a size question remains, specify the measuring points and units, such as chest width from underarm seam to underarm seam with the garment laid flat. Decide after you have the evidence needed for the item you received.'],
  ],[[official,'VigorBuy warehouse overview'],[qcCompetitor,'Topic reference for QC photos']]],
  ['seller-size-chart','How to read a seller size chart before ordering','Compare real measurements in the correct unit and measure the same points.',[
    ['Start with an item that fits you','Lay a similar garment flat and measure it without stretching. For a jersey, chest width and body length usually give a more useful starting point than the letter printed on the label. Write down where the tape started and ended.'],
    ['Match the seller’s measurement method','Read column labels and units. If your garment is 54 cm across the chest when flat, the corresponding circumference is about 108 cm. Compare 54 against a flat-width column or 108 against a circumference column, then check length separately.'],
    ['Resolve conflicting option labels','Different variants may have their own chart. Confirm your chosen color or model uses the chart you are reading. If the seller states a measurement tolerance, factor it into a close call and prioritize the measurement that matters most for your fit.'],
    ['Use warehouse photos to check the received size','After intake, review the size tag in your order’s QC. Ask whether a measurement photo is available when the fit depends on a narrow range. Specify the seams or endpoints instead of requesting a generic size check.'],
  ],[[example,'Example CNFansSP jersey listing'],[competitor,'VigorBuy Findsheets sizing workflow']]],
  ['shipping-calculator','How to use the VigorBuy shipping calculator','Compare routes with one destination, weight and set of dimensions.',[
    ['Gather the same inputs for every route','Open Estimation on the official VigorBuy site. Select the delivery destination and enter the estimated packed weight in the units shown by the form. Add package dimensions where requested. Keep the destination and parcel inputs identical when comparing different routes.'],
    ['Check the quote conditions','Read the route restrictions, tracking availability and the displayed delivery estimate. Note whether the route includes any handling charges or services. Keep a copy of the figures you compared so you can distinguish an estimate from the packed quote.'],
    ['Try a second parcel size if bulk matters','A shoe box or oversized packaging can increase the dimensions while adding little actual weight. Compare the same shipment with and without an optional box only if the contents will still be adequately protected. Use the warehouse’s packing options to check what can actually be changed.'],
    ['Review the actual parcel quote before payment','After packing, compare the final dimensions, actual weight and available routes with the estimate. If a route drops out, review category and size limits first, then check eligible alternatives for the actual parcel.'],
  ],[[official,'VigorBuy official Estimation entry'],[competitor,'Shipping estimator walkthrough']]],
  ['volumetric-weight','Actual weight vs. volumetric weight on VigorBuy','Work out which parcel measurement is driving your route quote.',[
    ['Read the two weight figures','Actual weight is what the packed parcel weighs. Volumetric weight is a figure calculated from parcel dimensions using a route’s rule. A bulky lightweight item can therefore attract a higher quote than a compact item with the same actual weight.'],
    ['Compare two packaging scenarios','Suppose the same contents can fit into a 40 × 35 × 25 cm carton or a 35 × 30 × 20 cm carton. Their volumes are 35,000 cm³ and 21,000 cm³. Enter the actual dimensions into the estimator and review the difference using the same destination and actual weight.'],
    ['Use each line’s stated rule','Avoid applying a divisor from one route across all quotes. Check whether the carrier shows a minimum billable increment or package restriction as well as the weight calculation. Compare only routes that accept the parcel contents and dimensions.'],
    ['Check the packed quote','Ask the warehouse about an available packing option if the larger package makes a material difference. Review the real measurements before paying, and keep protective packing where removing it could damage the item.'],
  ],[[official,'VigorBuy estimation and packing overview'],[competitor,'Shipping quote workflow']]],
  ['fees-and-coupons','VigorBuy fees and coupons explained','Estimate the total across item checkout and international shipment.',[
    ['Keep the two checkouts separate','VigorBuy’s public buying flow separates item payment and international shipping. Record the selected variant’s item subtotal, then add any domestic delivery or service lines actually shown. Make a separate estimate for the future international parcel so you know which costs can still change.'],
    ['Read the coupon terms in your account','Look for the coupon type, expiry, minimum spend, applicable route or checkout stage, and how the discount appears. A shipping coupon only matters once the relevant parcel and route are selected. Avoid budgeting against an advertised amount before seeing an eligible line item.'],
    ['Compare totals on the same basis','If an item costs ¥99, keep ¥99 in the item column and list shipping or other fees separately. Where prices display in different currencies, use the checkout’s shown amount and note the currency. Compare the payable total for the same contents, options and destination.'],
    ['Reconcile the final amount','Review the final item and shipping receipts against your notes. When a coupon is missing, check the expiry and route or order eligibility first. Ask support about the exact coupon and checkout if the offer appears eligible.'],
  ],[[official,'VigorBuy official two-payment overview'],['https://www.ssfinds.com/vigorbuy-spreadsheet','Competitor topic reference for coupons']]],
  ['international-tracking','How to track a VigorBuy parcel','Find the international tracking number and interpret a delayed scan.',[
    ['Identify the shipment stage','An item can have a domestic journey from the seller to the warehouse, followed by an international journey after consolidation or parcel submission. Use the identifier attached to whichever shipment you are trying to find.'],
    ['Open the international parcel record','After dispatch, open the parcel in VigorBuy and copy its current tracking number. Read the latest scan and timestamp. If the record names a carrier or last-mile service, use that service’s tracking page to compare the most recent event.'],
    ['Know which details to collect','Save the parcel ID, carrier, full tracking number and the last visible scan. If the number changes after handoff, keep both numbers with a note stating which carrier displays each. This will help support locate the shipment faster.'],
    ['Escalate with a specific question','Use the parcel support entry and include the last scan date. Ask whether the parcel is awaiting its next carrier handoff or whether you need to provide missing information. Keep the official response with your parcel record.'],
  ],[[official,'VigorBuy official order and parcel workflow'],[competitor,'Tracking workflow']]],
  ['returns-and-exchanges','VigorBuy returns and exchanges before shipment','Document a mismatch and check the options tied to your order status.',[
    ['Find the correct order and stage','Open the order record first. A request before the seller dispatches, an item in warehouse and a parcel already sent internationally can each have different available actions. Read the terms shown for the order and ask support promptly when something is unclear.'],
    ['Record a clear reason and evidence','Keep the paid option, intended variant and photo showing the issue. A useful request says exactly what you chose and what arrived, for example that the tag or print number differs. Include the order identifier so support can distinguish it from another purchase.'],
    ['Compare the proposed options','Ask whether exchange, return or another resolution is available and which charges or deadlines apply. Confirm whether the seller needs more evidence and whether the item must stay in its current warehouse status while the request is reviewed.'],
    ['Wait for the next status before packing','If you are holding a parcel for review, confirm the support outcome and whether the affected item is still in the parcel selection. Save the response and check the order record before submitting the remaining items.'],
  ],[[official,'VigorBuy official support entry'],['https://vigorbuyfindsheet.com/faq/','Competitor topic reference for returns']]],
]

export const guides = entries.map(([slug, title, description, sections, sources]) => ({slug, title, description, sections, sources}))
