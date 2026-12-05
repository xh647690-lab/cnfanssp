export const sources = {
 platform:['OrientDig Help Center','https://orientdig.com/help-center'],
 workflow:['OrientDig shopping workflow','https://orientdig.com/'],
 statuses:['OrientDig parcel and order statuses','https://mgt.orientdig.com/help-center/status-of-the-shopping-agent-orders/'],
 competitor:['OrientDig With QC','https://orientdigwithqc.com/'],
 converter:['OrientDig link converter reference','https://orientdigwithqc.com/link-converter'],
 comparison:['QCRadar OrientDig spreadsheet','https://qcradar.com/orientdig-spreadsheet'],
 catalog:['CNFansSP catalog','https://cnfanssp.com/AllProducts/']
};
export const guides = [
 ['spreadsheet','OrientDig spreadsheet: Find and verify a seller listing','OrientDig spreadsheet · OrientDig finds',['competitor','comparison','catalog'],[
 ['Start with a search that narrows the catalog','Search for the product type plus one distinguishing term, such as “jersey long sleeve.” If a broad query includes unrelated products, use the matching category and open the detail page to identify the seller listing. Save the original link with the exact option you want.'],
 ['Match the two identifiers','For Jersey-60, CNFansSP opens /AllProducts/6667.html while the Weidian listing uses 7632511460. The first number identifies the catalog page. The second identifies the seller listing and is the one to look for after importing into OrientDig.'],
 ['Compare like for like','Create a shortlist with the original URL, selected variant, measured size, listed price and any reference QC. Compare the same variant across listings. Recheck the seller price and availability on the agent page before paying.']]],
 ['weidian-link','How to open a Weidian link in OrientDig','OrientDig Weidian link · link converter',['workflow','converter'],[
 ['Copy the actual listing URL','Open the seller link from the catalog detail. Copy a full Weidian URL with its itemID parameter. For example, Jersey-60 uses https://weidian.com/item.html?itemID=7632511460. Save the URL alongside the product name.'],
 ['Import and verify the listing','Paste that URL into the official OrientDig search box. Compare the seller image, title and item ID against the original before choosing an option. Shortened links can be expanded in a browser first so you can see the listing ID.'],
 ['Handle a failed import','Try opening the full seller URL directly. If it still works for the seller but fails on OrientDig, save the URL and share it with official support. Keep both links handy when you compare color labels or confirm size.']]],
 ['taobao-1688','Buying from Taobao and 1688 through OrientDig','OrientDig Taobao · OrientDig 1688',['workflow','platform'],[
 ['Record the exact variant','Copy the original listing URL, then note the color, size and quantity you need. Gallery images can represent several options. Choose the option by its seller label and compare the resulting line price in the order form.'],
 ['Check the quantity and unit','A 1688 listing may price one unit, a bundle or a quantity tier. Verify the unit count and minimum quantity for your selection. Multiply the displayed unit price by your actual quantity before comparing offers.'],
 ['Attach clear purchasing instructions','If an option name is ambiguous, include its seller label and the corresponding listing image in your order notes or ask support to clarify. For clothing, provide the size as listed rather than a guessed conversion.']]],
 ['qc-photos','How to review OrientDig QC photos','OrientDig QC photos · OrientDig QC finder',['workflow','competitor'],[
 ['Separate reference photos from your order photos','Use historical photos to spot things to check, such as seam placement or logo alignment. Review the inspection images attached to your own order when the item arrives. Confirm that they show your variant and quantity.'],
 ['Inspect details systematically','Start with the whole item, then zoom in on wear, marks, seams and accessories. For clothing, ask whether a flat measurement photo is available if the seller chart is critical. Check that the measuring tape begins at zero and follows the intended seam.'],
 ['Report discrepancies while the item is in the warehouse','Collect the selected option, the seller listing image and the relevant QC image. Describe the visible difference in one sentence and contact support from the order before submitting the parcel.']]],
 ['shipping-estimate','Estimate OrientDig shipping before you submit a parcel','OrientDig shipping calculator · shipping estimate',['platform','workflow'],[
 ['Gather inputs for a useful estimate','Record destination, approximate packed weight and outer dimensions. A thick coat or a boxed pair of shoes can have a very different shipping quote from another item of similar weight. Recheck once packing measurements are available.'],
 ['Compare eligible routes using the same parcel','Check the agent’s current quote for each eligible route with identical dimensions and destination. Note the billed weight, expected delivery range and whether the goods in your parcel qualify for that route.'],
 ['Leave room for changes','Record the date and what the estimate includes. Compare it with the parcel submission screen after the warehouse has measured the box. Check optional services and any location-specific charges before paying.']]],
 ['warehouse','OrientDig warehouse: Review and consolidate items','OrientDig warehouse · parcel consolidation',['platform','workflow'],[
 ['Keep a list of incoming orders','Track the seller order number and the status of each item. When items reach the warehouse, use their own inspection records to confirm the quantity and variant. Keep a note of any items with unresolved discrepancies.'],
 ['Check storage and parcel eligibility','Open the warehouse view and review the storage deadline shown for each item. Check whether the things you plan to combine can go on the same route. If a restriction applies to one item, compare available routes before choosing which orders to group.'],
 ['Review packing choices','Choose protective packaging by considering fragility, box size and final shipping quote. Save a list of what should be inside each parcel. That list helps support investigate a missing or incorrect item later.']]],
 ['returns','How to request an OrientDig return or exchange','OrientDig returns · OrientDig refund',['platform','workflow'],[
 ['Open the affected order first','Note the order ID, seller link and selected option. If the issue is visible in the warehouse photos, save the relevant image and identify the mismatched label, measurement or damage.'],
 ['Ask about timing and domestic costs','Contact the order agent while the item is still at the warehouse. Ask whether the seller accepts a return or exchange, how long the window lasts and what domestic postage or fees apply to your order.'],
 ['Track the resolution separately from parcel shipping','Keep evidence of the request and review the order status before including the item in a parcel. For an exchange, inspect the replacement when received. For a refund, check the order record and the destination of the refund.']]],
 ['order-status','Read OrientDig order and parcel statuses','OrientDig order status · OrientDig tracking',['statuses','platform'],[
 ['Identify which stage you are tracking','An item’s seller order can still be on the way to the warehouse while a different shipment has already been submitted for international delivery. Compare the item order number with the parcel number before contacting support.'],
 ['Check the timestamp and the next action','Look for the latest update in the parcel record. A payment or verification step may still be pending, whereas a shipped parcel may show a carrier tracking number. Use the instructions attached to the current status.'],
 ['Give support enough detail to trace the case','Send the relevant number, last update and date, carrier tracking number if available, and a concise description of the issue. If the latest information differs between the carrier and agent, include both timestamps.']]],
 ['signup','Set up an OrientDig account for your first order','OrientDig sign up · OrientDig registration',['platform','workflow'],[
 ['Open the official registration page','Visit orientdig.com/register/ and use an email address you can access. Complete the verification prompts shown in the form. If you already have an account, use the recovery flow described in the Help Center.'],
 ['Check your account before ordering','Confirm that you can sign in, then review the current payment methods and destination options. Keep the original seller link and the chosen variant ready before opening the first order.'],
 ['Use the correct support channel','Account activation and password queries belong in the official Help Center. For a purchase issue, refer to the order number inside OrientDig so support can find it.']]],
 ['total-cost','Estimate your first OrientDig order total','OrientDig fees · OrientDig total cost',['platform','workflow','comparison'],[
 ['Track costs by stage','Start with the listing price for your exact option and quantity. Record domestic delivery and any charge shown by the agent. Keep these figures separate from the eventual international parcel quote.'],
 ['Compare in the same currency','Record the currency shown on each screen. When comparing two orders, use the conversion actually quoted by the payment flow at the time of payment. Compare the complete payment amount to the amount originally listed.'],
 ['Update when the parcel is ready','Replace the estimate with actual packed weight, dimensions and selected shipping service. Add optional packing, protection and any destination charges you have confirmed. Save both payment receipts so you can see what each stage cost.']]]
];
export const faqs = [
 ['How do I search CNFansSP from this catalog?','Enter a product name or a distinguishing keyword. The results open on CNFansSP. Open a matching detail page to check the seller link.'],
 ['Why does Jersey-60 have two IDs?','CNFansSP uses 6667 for its detail page. The Weidian listing uses 7632511460. Use the latter to match the listing in OrientDig.'],
 ['Can I find the seller link from a catalog card?','Open the product detail on CNFansSP and look for the original marketplace link. The individual listing ID helps confirm the match.'],
 ['What is an OrientDig spreadsheet?','It is a catalog of listings that can help you find a seller link. The order itself is placed through OrientDig.'],
 ['Where do I register?','Use the Sign up button to open the official OrientDig registration page.'],
 ['What if I cannot access my account?','Use the password or activation guidance in OrientDig’s Help Center.'],
 ['Does OrientDig accept Weidian links?','Yes. Paste the full listing URL into OrientDig and verify the returned item ID.'],
 ['Can I import a Taobao listing?','Paste the original Taobao item URL into OrientDig and check the variant and seller details.'],
 ['How do I read a 1688 unit price?','Check the selected quantity, unit and minimum order together. A listing can show a lower rate for a larger quantity.'],
 ['What if my product link will not open?','Open the original seller URL and verify that it still resolves. If the agent import fails, send the original URL to OrientDig support.'],
 ['Can I order the item at the catalog price?','Check the live offer and selected option in OrientDig. Domestic and international delivery may be billed separately.'],
 ['How should I select a clothing size?','Compare the seller’s garment dimensions with a garment you own using the same measurement points.'],
 ['What are QC photos?','These are warehouse inspection pictures. The pictures attached to your order can help you check the visible condition and variant.'],
 ['Can I use someone else’s QC photos?','They can help identify details worth checking. Use the photos attached to your own order to assess the item that actually arrived.'],
 ['What should I do if a QC photo shows a mismatch?','Save the image and chosen option, then contact your agent before submitting the parcel for international delivery.'],
 ['What does warehouse consolidation mean?','It combines eligible items currently in the warehouse into one parcel. Compare the packed size and resulting route options.'],
 ['Where can I check storage time?','Use the warehouse item record and current OrientDig Help Center guidance to confirm the deadline.'],
 ['How do I estimate shipping?','Use the current agent quote with your destination, packed dimensions and weight. Rerun it when the warehouse records final measurements.'],
 ['Why can a light package have an expensive quote?','Some routes consider the space a box occupies. Compare the billed weight and packed dimensions on the route quote.'],
 ['How do I track an international parcel?','Open the parcel record for the carrier and tracking number after shipment. The seller’s domestic tracking number refers to a different leg.'],
 ['Can I return an item?','Ask OrientDig about your specific order while the item is still in the warehouse. Confirm the seller window, any charges and available options.'],
 ['Where can I verify parcel restrictions?','Check the eligible routes shown for your parcel and consult official support if an item’s eligibility is unclear.']
];
