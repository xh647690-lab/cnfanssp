export const references = {
  catalog: 'https://www.cnfanssp.com/',
  example: 'https://www.cnfanssp.com/AllProducts/6667.html',
  help: 'https://orientdig.com/help-center',
  order: 'https://mgt.orientdig.com/help-center/shopping-assistant-guidance/',
  status: 'https://mgt.orientdig.com/help-center/status-of-the-shopping-agent-orders/',
  storage: 'https://mgt.orientdig.com/help-center/what-do-i-do-after-items-status-is-stored/',
  logistics: 'https://mgt.orientdig.com/help-center/logistics-platform-introduction/',
  packing: 'https://mgt.orientdig.com/help-center/orientdig-parcel-packing-standard/',
  estimator: 'https://orientdig.com/estimation/',
};

export const groups = {
  finding: 'Finding products',
  ordering: 'Ordering and payment',
  warehouse: 'Warehouse and QC',
  delivery: 'Shipping and after-sales',
};

export const faqs = [
  ['tracking','delivery','How do I track an OrientDig parcel?','Open your international parcel record and copy its tracking number. Check the carrier shown there and note the last scan before contacting support.','logistics'],
  ['check-photos','warehouse','What should I inspect in OrientDig QC photos?','Match the order option, size tag and visible details to what you selected. If a relevant label or measurement cannot be read, ask about that detail before submitting the parcel.','help'],
  ['estimate','delivery','How do I estimate OrientDig shipping?','Use the official estimation tool with the destination and available parcel measurements. Compare the resulting quotes again after packing.','estimator'],
  ['spreadsheet','finding','What is this OrientDig spreadsheet?','It is an independent catalog that shows CNFansSP products and routes shoppers to seller listings and the OrientDig buying service.','catalog'],
  ['find-product','finding','Where does the search box send my query?','It opens CNFansSP search results using the words entered. Try a shorter item name or browse the matching category if the first query is too specific.','catalog'],
  ['product-number','finding','What does product ID 7632511460 refer to?','It is the Weidian item ID for Jersey-60. The CNFansSP detail uses its own page number, 6667.','example'],
  ['photos-source','finding','Where do catalog photos come from?','This site serves product photos using CNFansSP image URLs. The seller picture and the QC photos of your own warehouse order serve different purposes.','example'],
  ['category','finding','Where do the category links lead?','Open Categories, then choose a category to see the corresponding CNFansSP catalog page.','catalog'],
  ['signup','ordering','Where can I open an OrientDig account?','Use Register in the header to open the official OrientDig registration page and follow the instructions shown there.','help'],
  ['marketplaces','ordering','Which seller links can I paste into OrientDig?','OrientDig documents support for sources including Taobao, Tmall, 1688 and Weidian. Paste the full seller URL and compare the returned listing before proceeding.','order'],
  ['broken-link','ordering','What should I check if a seller link fails to import?','Open the original listing first. If the seller page still works, copy its direct link and verify the listing again in OrientDig. The official guide also describes DIY orders for other sources.','order'],
  ['final-cost','ordering','Does the catalog price include international shipping?','Use the catalog price as a reference. Review the chosen option and checkout amount, then review international freight when submitting the parcel.','status'],
  ['order-options','ordering','How do I avoid ordering the wrong variant?','Compare the option thumbnail, seller size chart and selected color before adding the item. Keep the option name so you can compare it with warehouse photos.','order'],
  ['domestic-delivery','ordering','Why are there two delivery stages?','The seller ships the item to the agent warehouse first. The agent sends the packed international parcel after you submit it and complete the freight step.','status'],
  ['qc-when','warehouse','When do QC pictures become available?','OrientDig describes warehouse inspection after the item arrives. Look for the inspection photos on your order and ask support if they are missing.','help'],
  ['stored','warehouse','What does Stored mean on my order?','OrientDig uses Stored for an item that has arrived at its warehouse. Select stored items in Warehouse when you are ready to submit a parcel.','storage'],
  ['combine','warehouse','Can I combine items from multiple sellers?','OrientDig offers parcel consolidation. Review which items have arrived and compare the size, weight and route options before submitting.','storage'],
  ['packing','warehouse','How can I check the packing method?','Review the warehouse packing guide and the choices available on your parcel. For fragile items, keep a record of the packing option selected.','packing'],
  ['weight','delivery','Why do shipping quotes change after packing?','Final packing can change both the weight and dimensions. For each route, compare the declared billing basis and the amount shown with the final parcel measurements.','logistics'],
  ['pending','delivery','What does international delivery fee pending mean?','The parcel has been submitted and is awaiting freight payment. Check the parcel screen for the current amount and payment status.','status'],
  ['stalled','delivery','What if international tracking has stopped updating?','Check the carrier page and identify the last scan. If the gap extends beyond the estimate or the carrier reports an exception, send support the parcel number and scan details.','logistics'],
  ['returns','delivery','How do I request a return or exchange?','Contact your OrientDig order agent before the item leaves the warehouse. Provide the order number, issue and any QC photos that show it, then check the resulting status.','status'],
  ['order-cancelled','delivery','Where can I see whether a return was completed?','Check the item order status. The official status guide distinguishes an item being returned to the seller from a completed return and refund.','status'],
].map(([id, group, q, a, source]) => ({id, group, q, a, source}));

export const guides = [
  ['orientdig-tracking','OrientDig tracking: from seller dispatch to international delivery','Match each stage of your purchase to the right record and tracking number.','logistics',[
    ['Identify the leg of the shipment','A seller dispatch scan records the domestic trip to the warehouse. Open the item order for that leg. After the warehouse packs and hands over your international parcel, use the number attached to the parcel record. If one parcel contains several purchases, look up the parcel once and keep the item order numbers for item-specific questions.'],
    ['Read the last recorded event','Record the date, location and exact message shown on the carrier page. A parcel that has a label but no pickup scan is at a different stage from one that has arrived at a destination sorting hub. Compare the last scan with OrientDig’s route estimate before treating a gap as a delay.'],
    ['Prepare a support request','Send the parcel number, carrier, most recent scan and the date it appeared. If the carrier shows an address or customs exception, include its wording. Keep the item order numbers handy when the question affects only one item in a consolidated shipment.'],
  ]],
  ['orientdig-qc-photos','OrientDig QC photos: what to check before shipping','Use inspection photos to compare the warehouse item with the option you ordered.','help',[
    ['Start with the order option','Open the order beside its warehouse photos. Check the seller option name first, then compare the color, label and visible design. With an item like Jersey-60, a photo of the front helps check graphics, while the rear view and tag help confirm the chosen version and size.'],
    ['Ask for one missing detail at a time','If a seam, label or measurement is unclear, name the exact area you need to see. For measurements, say where the tape should start and end. Keep your comparison based on matching points in the seller chart and the requested measurement.'],
    ['Keep evidence with the order','Use the warehouse order number when requesting help. Save the selected option and the photo showing the issue so customer service can trace the discrepancy. Resolve questions about the item in the warehouse before putting it in an international parcel.'],
  ]],
  ['orientdig-shipping-calculator','OrientDig shipping calculator: compare routes and parcel costs','Compare freight using the same destination, contents, weight and packing assumptions.','estimator',[
    ['Enter the same parcel when comparing routes','Start with destination and the best current weight and dimensions. Record whether dimensions came from the warehouse or your own estimate. If you compare one combined parcel with two smaller parcels, estimate the full cost of both smaller parcels before drawing a conclusion.'],
    ['Check the price basis','Some routes use parcel dimensions in their billing calculation. Read the route criteria and confirm that the contents and destination are eligible. If the estimate offers add-ons, record which you included so the alternatives reflect the same packing and coverage.'],
    ['Recheck the quote before payment','Compare the estimate with the figure shown during parcel submission after packing. Product charges and international freight appear at different stages. Save the current parcel measurements and amount if you need support to explain a change.'],
  ]],
  ['orientdig-spreadsheet','How to use an OrientDig spreadsheet to find products','Follow a CNFansSP listing from a keyword search to the original seller and agent link.','example',[
    ['Start with a product name or category','Search for a short phrase such as Jersey-60. The search opens CNFansSP results. Use categories when you know the item type but want to compare several listings. Open a result and note its product name, original marketplace and seller item ID.'],
    ['Save both IDs when useful','For Jersey-60, CNFansSP uses page 6667 and Weidian uses item ID 7632511460. Save the CNFansSP page as a catalog reference and use the Weidian ID when checking that the agent link opened the same listing. The marketplace matters because numeric IDs can appear on multiple platforms.'],
    ['Verify the live option in OrientDig','Use the purchase link to read the live listing, check the desired option and compare the current quote. If a saved link becomes unavailable, return to the source listing before choosing a replacement and recheck its photos, variant and item ID.'],
  ]],
  ['buy-weidian-on-orientdig','How to buy a Weidian item through OrientDig','Use the seller URL and item ID to check a Weidian listing inside OrientDig.','order',[
    ['Capture the original seller listing','Copy the Weidian product URL from the CNFansSP detail. For Jersey-60, the source item ID is 7632511460. Paste the full seller URL into OrientDig or follow the purchase link on the catalog. On the agent page, confirm that the marketplace and item ID still match.'],
    ['Check the listing before paying','Compare the title and preview image, then select the right option. Review the current quote and any seller delivery charge. If a translated option is ambiguous, compare its thumbnail and seller chart and ask for clarification before submitting the order.'],
    ['Follow the order through the warehouse','After the seller ships to the warehouse, use the order record to check the arrival and inspection. Confirm the item you received, then choose it for a parcel when you are ready to arrange international delivery.'],
  ]],
  ['taobao-1688-links','How to open Taobao and 1688 links in OrientDig','Verify marketplace, variant and minimum quantity before placing an order.','order',[
    ['Import the individual product page','Copy a seller product URL and paste it into OrientDig’s search. A share link can point to a promotion or shop page, so open the original seller page and verify the individual item if the import lands somewhere unexpected.'],
    ['Read quantity and option together','Compare the quantity required for your selected option with the price showing in OrientDig. If a seller offers tiers, record the quantity used for the quote. Check whether the size or color you chose has a different price or minimum.'],
    ['Check what is missing before using a manual order','If the supported import gives incomplete details, verify the seller listing first. OrientDig’s shopping guide describes a DIY order option for other sources. Keep the original link, option name and quantity together when asking customer service how to proceed.'],
  ]],
  ['orientdig-order-status','OrientDig order statuses from purchase to warehouse','Use item and parcel statuses to tell which step needs attention.','status',[
    ['Read the item record first','Check the purchase and domestic shipment in the item order. A request for confirmation means the purchaser needs information from you. Provide the exact option or instruction being requested so they can resume the order.'],
    ['Use Stored as the warehouse checkpoint','When the item is stored, review its inspection photos and open Warehouse to see whether it can be selected. If the status shows a return or exchange in progress, keep communication on the item record and confirm the outcome there.'],
    ['Switch to the parcel record after submission','Freight payment, packaging and international dispatch belong to the parcel. If a single consolidated parcel contains many orders, use its parcel number for freight or tracking questions and the relevant item number for a product discrepancy.'],
  ]],
  ['orientdig-parcel-consolidation','OrientDig parcel consolidation and packing','Decide which stored items to group and compare the resulting parcel options.','packing',[
    ['Group items that are ready','Open Warehouse and list products that have arrived and passed your inspection. If one item is still awaiting a seller response, check whether holding the rest of the parcel fits your timing and the warehouse storage period shown in your account.'],
    ['Compare packing choices with the parcel contents','Consider fragile pieces, irregular shapes and boxes you need to keep. In the official packing guide, item shape and fragility affect how products are arranged and protected. Check how your packing selection affects parcel measurements before comparing routes.'],
    ['Confirm the submission','Review the selected items and packing choices against the parcel record. Compare route eligibility, delivery address and freight quote before payment. Keep the parcel number to track the combined shipment after handover.'],
  ]],
  ['orientdig-returns-exchanges','OrientDig returns and exchanges: what to document','Gather the order details and confirm the status before sending the item abroad.','status',[
    ['Report the specific discrepancy','Record the order number, selected variant and the issue shown in warehouse photos. A labeled comparison helps the agent identify whether the issue is the wrong option, a missing part or a visible defect. Contact the order agent while the item is still in the warehouse.'],
    ['Ask which resolution is available','Tell the agent whether you prefer an exchange or a return. Ask about seller acceptance, any applicable charges and what will happen to other items in the same order. Check the options shown for your item before relying on a previous order’s outcome.'],
    ['Follow the status through completion','A return in progress means the seller process is still open. Check the order after the status changes and compare the resulting refund with the order record. For an exchange, review the replacement QC photos before including it in a parcel.'],
  ]],
  ['orientdig-registration','OrientDig registration and first-order checklist','Open the official sign-up page and keep the details you need for your first order.','help',[
    ['Open the official registration form','Use the Register link in the site header and check the destination is OrientDig. Follow the account activation steps presented there. Keep your account address accessible so you can receive any verification or order communication.'],
    ['Prepare a listing before placing the order','Keep the original seller URL, exact option name and quantity together. For the example Jersey-60, save the CNFansSP detail as a reference and check the Weidian item ID after opening OrientDig. Review the quote for the selected option before submitting.'],
    ['Plan for a second payment stage','The seller-to-warehouse order and international parcel have separate records. Review warehouse QC first, then submit the parcel, compare the displayed freight quote and check the delivery address. Save the parcel number for later tracking.'],
  ]],
].map(([id, title, intro, source, sections]) => ({id, title, intro, source, sections}));

export const ui = {
  home: 'Home', faq: 'FAQ', productId: 'Product ID', guides: 'Guides', allFaq: 'View all questions',
  allGuides: 'View all guides', source: 'Source', guideIntro: 'Practical guides for ordering, checking QC photos and shipping with OrientDig.',
  faqIntro: 'Find answers about the catalog, buying through OrientDig, warehouse inspection and delivery.',
  catalogIntro: 'Browse the latest products from CNFansSP.', categoriesIntro: 'Choose a category to open the matching CNFansSP catalog.',
};
