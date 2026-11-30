export const official = 'https://oopbuy.com/pages/article-details/index?id=1739829963819945985';
export const example = 'https://www.cnfanssp.com/AllProducts/6667.html';
export const spreadsheetResearch = 'https://rep.tools/guides/oopbuy-spreadsheet';
export const qcResearch = 'https://qcradar.com/oopbuy-spreadsheet';
export const faq = [
 ['How do I search the Oopbuy spreadsheet?', 'Enter a product name such as Jersey. Results open in the CNFansSP catalog.'],
 ['Where do I find the original seller listing?', 'Open the CNFansSP detail page and select its marketplace link, such as Weidian Link.'],
 ['How do I register for Oopbuy?', 'Use the Register button to open the official Oopbuy registration page.'],
 ['What is the Oopbuy spreadsheet?', 'It is a browsing directory that sends you to source listings and helps you open an item in Oopbuy.'],
 ['Which site supplies the catalog?', 'CNFansSP supplies the categories, listings and product images shown here.'],
 ['Who processes the order?', 'Oopbuy handles orders submitted through its platform. This directory links to the catalog and buying agent.'],
 ['How do I browse by category?', 'Open Categories and choose a category. The corresponding CNFansSP page opens.'],
 ['Can I search by item ID?', 'You can try the marketplace ID in CNFansSP search. If the result does not appear, use the verified seller link or the item name.'],
 ['Which ID identifies Jersey-60?', 'The marketplace ID is 7632511460. The CNFansSP detail page has its own number, 6667.'],
 ['Do the listed prices include international delivery?', 'Treat a catalog price as an item reference. Check the live variant price, domestic freight and international quote separately.'],
 ['Can I paste a Weidian URL into Oopbuy?', 'Open Oopbuy and use the full original seller URL to look up the item. Confirm that the imported listing matches.'],
 ['Can Oopbuy handle Taobao or 1688 listings?', 'Oopbuy supports sourcing from these marketplaces. Check the resolved item and any purchase eligibility warning before ordering.'],
 ['Why did an imported listing change?', 'Sellers can edit options, prices or availability. Compare the current seller listing and selected variant with the information you saved.'],
 ['What are QC photos?', 'Warehouse inspection photos show the received item. Review them against the selected variant before requesting shipment.'],
 ['Are catalog images warehouse QC?', 'The product cards show CNFansSP catalog images. Check your Oopbuy warehouse order for inspection images of your item.'],
 ['What should I inspect in clothing QC?', 'Check labels, color, seams and measurements against the ordered options and the seller chart.'],
 ['How do I compare sizes?', 'Measure a garment that fits, then match the seller’s measuring points and units. Check whether a number is a flat width or a circumference.'],
 ['When should I compare shipping lines?', 'Compare once you have a destination and estimated parcel weight and dimensions. Refresh the quote before submitting the parcel.'],
 ['Why can a light package cost more to ship?', 'Some lines bill by volumetric weight when the parcel takes up more space than its scale weight suggests. Check the line’s formula.'],
 ['What is parcel consolidation?', 'Combining warehouse items into one outbound parcel. Compare the packed dimensions and line limits before choosing one or multiple parcels.'],
 ['How do I request an exchange?', 'Open the affected order in Oopbuy, capture the discrepancy and check current eligibility and deadlines with support before shipment.'],
 ['How do I track a parcel?', 'Use the tracking number on the Oopbuy parcel page and check the carrier’s tracking after dispatch.'],
 ['Can I change the site language?', 'Use the header language menu to open the current page in another available language. Product titles and editorial guides keep their source language.'],
 ['Where do I check for listing restrictions?', 'Read the message on the Oopbuy item page and contact official support if the reason or eligible options are unclear.']
].map(([title, body], i) => ({id: 'answer-' + (i + 1), title, body}));

export const articles = [
 ['oopbuy-spreadsheet','How to use an Oopbuy spreadsheet','A practical workflow for finding a listing, matching its seller URL and checking the live options.',[
  ['Start with the product type','Use a specific term such as Jersey or open the matching category. Open the CNFansSP detail page to keep the title, catalog photo and seller link together. Save the seller URL with the size and color you want so a similar-looking listing cannot replace it by mistake.'],
  ['Check the handoff','Open the seller URL through Oopbuy and compare the option names, listing photos and item ID. A screenshot can help identify a changed listing, while the live item page controls the available selection.'],
  ['Review the full order','Record the live item price and domestic freight. After the item reaches the warehouse, review inspection photos and compare outbound quotes before submitting the parcel.']
 ], spreadsheetResearch],
 ['oopbuy-weidian-links','How to open Weidian links in Oopbuy','Use Jersey-60 to see the difference between a catalog URL and a marketplace item ID.',[
  ['Read the seller address','Jersey-60 is catalog page 6667 on CNFansSP. Its Weidian listing carries itemID=7632511460. Save the complete marketplace URL and its host, because a numeric ID alone gives the agent no marketplace context.'],
  ['Match the imported listing','Open the CNFansSP Oopbuy link or paste the full Weidian URL into Oopbuy search. Check that the same item is shown and select the required size and color from the live options.'],
  ['Handle a failed import','Try the original seller URL if a shortened link fails. For an unavailable item, verify the seller status and ask Oopbuy about eligibility before spending time on checkout.']
 ], example],
 ['oopbuy-beginner-guide','Oopbuy beginner guide for a first order','Follow one item through checkout, warehouse review and international shipping.',[
  ['Place a simple first order','Register on the official site and start with an item whose seller options and measurement chart are clear. Confirm the delivery destination, the current item selection and the checkout breakdown before paying.'],
  ['Review the warehouse arrival','Check the order after domestic delivery. Compare inspection photos with the item and option you selected, and open a support request from the affected order if something differs.'],
  ['Submit the outbound parcel','Compare the destination lines using the packed weight and dimensions. Check service restrictions, select the package and retain the parcel number for tracking.']
 ], official],
 ['oopbuy-qc-photos','How to review Oopbuy QC photos','Build a repeatable inspection checklist for the exact item received at the warehouse.',[
  ['Verify the variant first','Compare the size label and color with your order. When an item has subtle variant differences, check the distinguishing features such as a closure, pocket layout or print position.'],
  ['Inspect useful angles','Review seams, corners and fasteners. Request a close-up or measurement through available warehouse options when a specific concern remains. Consider lighting and perspective before concluding that the color or size differs.'],
  ['Document a discrepancy','Save the order number and the relevant photo, then describe the visible mismatch in one sentence. Contact Oopbuy from the order before committing the item to outbound shipping.']
 ], qcResearch],
 ['oopbuy-shipping-estimate','How to estimate Oopbuy shipping','Compare parcel quotes for the same destination, weight and dimensions.',[
  ['Use a comparable parcel','Set the destination and use a packed weight and dimensions where available. Quotes for a bare product and a boxed parcel use different inputs, so record the packaging assumption before comparing lines.'],
  ['Read the billing weight','Check whether the line uses actual or volumetric weight and how it rounds to billing steps. A wide shoebox may push a light parcel into a higher step.'],
  ['Compare service and total','Review restrictions, estimated transit and any selectable insurance or packaging charges alongside price. Recheck the final quote before submission, because the packed measurement or available lines can change.']
 ], official],
 ['oopbuy-1688-taobao','Oopbuy with Taobao and 1688 links','Check variants, pack quantities and seller terms before submitting a marketplace order.',[
  ['Capture the exact option','Save the original marketplace link and identify the color, model and size. Use the seller’s option labels if translation makes two choices appear identical.'],
  ['Check quantity and minimums','Read the unit shown alongside the price. On wholesale listings, confirm whether one selection represents a single item or a pack, and check the minimum order for that variant.'],
  ['Confirm the imported order','Compare the Oopbuy selection, quantity and domestic freight with the seller listing. If options are missing or the quote differs, resolve the discrepancy with official support before paying.']
 ], official],
 ['oopbuy-size-chart','How to use a seller size chart for Oopbuy finds','Compare measurements from a garment you own with the exact seller variant.',[
  ['Measure a reference garment','Lay a garment that fits flat and record the chest across, body length and sleeve length. Use the same edge and seam points shown in the seller diagram.'],
  ['Check units and measuring method','Convert inches to centimeters when needed and distinguish half chest width from full circumference. Use a second fitting measurement to resolve a size when adjacent sizes are close.'],
  ['Verify after warehouse arrival','Save the option and the relevant chart when ordering. If warehouse measurements are available and fit is important, compare them before international shipping.']
 ], official],
 ['oopbuy-warehouse-parcel','Oopbuy warehouse consolidation and parcel planning','Decide which warehouse items to ship together using actual package constraints.',[
  ['Group compatible orders','Make a list of items ready to dispatch and note size, fragility and restrictions. Check available storage deadlines so a late item does not delay an earlier one unexpectedly.'],
  ['Model one parcel and two','Compare the packed weight, dimensions, billing steps and available lines for both scenarios. Large packaging can change price or line eligibility even if the products weigh the same.'],
  ['Confirm after packing','Review the measured parcel and updated quote before paying. Retain the parcel reference and a list of included orders for tracking and support.']
 ], official],
 ['oopbuy-returns-exchanges','How to request an Oopbuy return or exchange','Record the affected order, check seller eligibility and act before dispatch.',[
  ['Identify the exact issue','Record the order number, seller option selected and the item received. Include the relevant QC angle or measurement and keep the description specific enough for support to act on it.'],
  ['Check current terms','Look up the order status and any seller deadline. Ask which action is available, what return freight may apply and whether an exchange requires a fresh purchase.'],
  ['Keep the parcel decision separate','Wait for the outcome on the affected order before including that item in an outbound parcel. Keep the support record and confirm that the order status reflects the agreed resolution.']
 ], official],
 ['oopbuy-parcel-tracking','How to track an Oopbuy parcel after dispatch','Distinguish seller delivery to the warehouse from outbound carrier tracking.',[
  ['Find the outbound tracking number','Use the parcel details after submission. The seller’s domestic shipment follows the purchase into the warehouse, while the outbound tracking number belongs to the international parcel.'],
  ['Read tracking events in sequence','Check the carrier named in the parcel record. A label record can appear before physical acceptance, and a final-mile handoff can create a second tracking reference.'],
  ['Escalate with specific evidence','If the timeline exceeds the carrier or Oopbuy guidance, send support the parcel number, carrier, most recent event and event date. That information helps identify the leg in progress.']
 ], official]
].map(([slug,title,summary,sections,source]) => ({slug,title,summary,sections,source}));
