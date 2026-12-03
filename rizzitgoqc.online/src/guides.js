export const sources = {
  official: ['RizzitGO official buying guide','https://rizzitgo.com/how-it-work/'],
  catalog: ['SSFinds RizzitGO spreadsheet','https://www.ssfinds.com/rizzitgo-spreadsheet'],
  example: ['CNFansSP Jersey-60 listing','https://cnfanssp.com/AllProducts/6667.html'],
  qc: ['RizzitGO Findsheet buying guide','https://rizzitgofindsheet.com/how-to-buy/'],
  shipping: ['W2CFind RizzitGO spreadsheet','https://www.w2cfind.com/spreadsheet/rizzitgo'],
  faq: ['RizzitGO Findsheet FAQ','https://rizzitgofindsheet.com/faq/'],
  help: ['RizzitGO Help Center search comparison','https://www.rizzitgo.net/help-center/']
};
export const guides = [
 ['rizzitgo-spreadsheet','How to use a RizzitGO spreadsheet','Find a listing, verify its seller link and open it on RizzitGO.','catalog example official',[
 ['Start with the catalog','Search CNFansSP by a product type such as jersey. Open the matching category to compare listings, then open a product detail page to see the seller source. Save the detail page if you want to keep a shortlist of similar items.'],
 ['Check the product you are opening','Use Jersey-60 as a worked example. Its CNFansSP detail page ends in 6667.html and its Weidian URL carries itemID=7632511460. Copy the original seller URL before switching platforms so you can verify the item again after import.'],
 ['Confirm the options before ordering','Open the RizzitGO purchase link when shown, or paste the seller URL into RizzitGO. Match the seller photos, size and color against the original. For variants with different prices, review the amount after selecting the exact option.']]],
 ['first-order','How to buy on RizzitGO for the first time','Follow one item from seller link through warehouse review.','official qc',[
 ['Prepare your first order','Create an account on the official site. Start with one item with a clear size chart and a recognizable seller listing. Copy the source URL, then check that the RizzitGO import shows the same item before selecting variants.'],
 ['Review the order total','Select the precise color, size and quantity. Check the options and charges shown at checkout, including any domestic delivery amount. Keep enough room in the budget for the separate international shipping step.'],
 ['Review the warehouse item','Once the item is received, open the warehouse entry and compare the photos with your order. Resolve any visible discrepancy through the order interface before submitting the parcel.']]],
 ['weidian-links','Open a Weidian item on RizzitGO','Check the product ID and preserve the original seller URL.','example official catalog',[
 ['Find the original ID','Open the original Weidian listing from CNFansSP. For Jersey-60 the marketplace ID is 7632511460. The number in the CNFansSP page address is the directory record.'],
 ['Open the same item on RizzitGO','The sample RizzitGO link uses goodsId=7632511460 and source=3. For other items, paste the complete original URL so the platform can identify the marketplace and listing together.'],
 ['Recover an import that fails','Open the original listing and check it still displays outside the agent. Retry with the canonical product URL if you copied a short share link. If it still fails, keep the seller URL and ask support to identify the listing.']]],
 ['taobao-1688-links','Import Taobao and 1688 links into RizzitGO','Identify the seller page and verify its options after import.','official catalog',[
 ['Copy the product page','Open the item in the source marketplace and copy the product URL. If a short share link opens an app landing page, locate the item page and retry with its full address.'],
 ['Check quantity and options','Compare the seller’s image and variant table with the imported product. For 1688 listings, review any minimum quantity and quantity-dependent price shown for the selected variant.'],
 ['Handle incomplete imports','Keep the original URL and record the exact option you want. Contact support if the import drops a required option or the seller page shows a different price.']]],
 ['qc-photos','How to review RizzitGO QC photos','Compare warehouse photos with the exact version you ordered.','official qc faq',[
 ['Start with visible checks','Compare the color, labels and included parts with your order. Use close-up pictures to inspect any obvious damage or mismatch. A listing image can show a different variant, so keep the order selection beside the photos.'],
 ['Check measurements where available','Compare garment width or length using the same points as the seller chart. If the photo does not show a needed angle or measurement, check the warehouse interface for additional photo options.'],
 ['Act while the item is in the warehouse','Save the relevant photo and describe the discrepancy in terms of your selected option. Ask support through the order interface before adding the item to a shipment.']]],
 ['size-chart','How to read size charts before ordering','Use garment measurements and compare like for like.','official faq',[
 ['Measure a garment you already own','Lay a similar garment flat and record the same measurements used by the seller, such as chest width or sleeve length. Use the seller’s units and identify whether a chest measurement means flat width or circumference.'],
 ['Check how you want it to fit','Compare each measurement with the item you already wear. If between two sizes, look at the limiting measurement first, such as shoulder width on a jacket, then decide how much extra room you want.'],
 ['Save the selected option','Capture the selected size and the chart before ordering. If warehouse photos show a ruler, check that it starts at the same point used by the chart.']]],
 ['shipping-estimate','How to estimate RizzitGO shipping costs','Compare quotes using the same destination and parcel assumptions.','official shipping help',[
 ['Build a usable estimate','Enter the destination and any parcel measurements requested by the platform. Keep merchandise, domestic delivery and international shipping as separate amounts when setting a budget.'],
 ['Compare available lines','Compare two quotes with the same parcel inputs. Read any listed restrictions and check whether the line prices by actual weight or volumetric weight. A bulky parcel can produce a different quote even at the same scale weight.'],
 ['Check again at submission','Use the packed measurements shown during parcel submission when available. Compare the final checkout with the estimate before paying.']]],
 ['combine-parcel','How to combine warehouse items into one parcel','Review item readiness before comparing combined and separate shipments.','official qc shipping',[
 ['Choose items that are ready','Open your warehouse list and identify the items that have arrived and passed your own review. Resolve open questions about size, color or damage before including those items in a parcel.'],
 ['Compare parcel combinations','Try the same destination with a combined shipment and with smaller groups if the available lines differ. Check limits on the resulting parcel size and whether every item is eligible for the chosen line.'],
 ['Verify the submission','Review the items, destination and any selected packing services on the confirmation page. Keep the parcel ID to connect the shipment to your original orders.']]],
 ['track-parcel','How to track a RizzitGO parcel','Find the tracking number and read status changes in context.','official help qc',[
 ['Find the parcel record','Open the parcel section of your account, identify the shipment by destination or parcel ID, and copy its tracking number when assigned. Check the carrier listed for that parcel.'],
 ['Read the status in sequence','Compare the timestamp of the last scan with earlier updates. A tracking number being assigned and a carrier showing its first scan are different events. Check the carrier page associated with the shipment.'],
 ['Gather details for support','If the status stays unclear, collect the parcel ID, last scan and carrier name. Contact platform support so it can identify the shipment without asking you to repeat the order details.']]],
 ['returns','What to check before requesting a RizzitGO return','Identify the problem and review the terms before dispatch.','official qc faq',[
 ['Document the mismatch','Save the warehouse photo, order number and exact variant ordered. Explain what differs from the order, such as a different color label or a missing accessory.'],
 ['Check the order’s options','Open the order or warehouse page and review the return or exchange options currently shown. Availability may depend on the seller, the item and when you make the request.'],
 ['Ask before shipping','Keep the item out of the international parcel while support reviews the issue. Ask about any return charges and how a refund or exchange will be handled before agreeing to proceed.']]]
];
export const faqs = [
 ['Can I return or exchange a warehouse item?','Check the order’s current options and seller terms. Submit photos and the order number before the item is shipped.','returns'],
 ['Where is my parcel tracking number?','Open the parcel record in your RizzitGO account and look for the carrier and tracking number.','track-parcel'],
 ['Can I combine several items into one parcel?','Review the ready items in your warehouse, then check the combined parcel against the shipping line’s limits.','combine-parcel'],
 ['What is a RizzitGO spreadsheet?','It is a product directory for finding seller listings before ordering through RizzitGO.','rizzitgo-spreadsheet'],
 ['Where do I register for RizzitGO?','Use the Register button on this preview to open the official site, then select Sign Up.','first-order'],
 ['Where does the search box go?','It sends your keywords to CNFansSP. Try “Jersey” to look for the sample listing.','rizzitgo-spreadsheet'],
 ['Where do category links go?','Each category opens its corresponding CNFansSP category page.','rizzitgo-spreadsheet'],
 ['Where do product cards go?','The photo and detail link open the item’s CNFansSP detail page.','rizzitgo-spreadsheet'],
 ['What is the ID for Jersey-60?','The Weidian item ID is 7632511460. The CNFansSP page number is 6667.','weidian-links'],
 ['Can I paste a Weidian URL into RizzitGO?','Yes. Paste the full seller URL and verify the seller and variant on the imported page.','weidian-links'],
 ['What if a link opens a different item?','Compare the marketplace, product ID and original seller page before ordering.','weidian-links'],
 ['Can I import a Taobao listing?','Copy the item page URL and paste it into the official RizzitGO search box.','taobao-1688-links'],
 ['What should I check on a 1688 item?','Review minimum quantity, variant price and the selected options on the order page.','taobao-1688-links'],
 ['What are warehouse QC photos?','They show the item after receipt at the warehouse and help you compare it with the order.','qc-photos'],
 ['What if the photos miss an angle?','Check the warehouse entry for available photo services or ask support for the view you need.','qc-photos'],
 ['How do I choose a size?','Measure a garment you wear and compare it with the seller’s chart using the same reference points.','size-chart'],
 ['Why does a size label stay in the seller’s language?','Variant names come from the listing. Compare its size chart and label before choosing.','size-chart'],
 ['Does the item price cover international shipping?','Check the merchandise charges at order checkout and the international charges when submitting the parcel.','shipping-estimate'],
 ['Why can a packed parcel cost more than the estimate?','Final measurements, rounding rules and the selected line can affect the charge.','shipping-estimate'],
 ['What does volumetric weight mean?','A line can price a parcel using its dimensions. Compare the rules shown for the selected line.','shipping-estimate'],
 ['Should I check all warehouse items before shipping?','Compare each item with the order and resolve discrepancies before adding it to your parcel.','combine-parcel'],
 ['What should I send support about a stalled parcel?','Include the parcel ID, tracking number, carrier and timestamp of the latest scan.','track-parcel']
];
