const official = 'https://orientdig.com/help-center';
const convert = 'https://orientdigwithqc.com/link-converter';
const competition = 'https://orientdig.net/faq.html';
const catalog = 'https://www.cnfanssp.com/AllProducts/';
const sample = catalog + '6667.html';
const pricing = 'https://orientdig.com/';

export const guides = [
 ['orientdig-spreadsheet','How to use an OrientDig spreadsheet','OrientDig spreadsheet, OrientDig finds',[
 ['Start with an item you can identify','Search the catalog for a product type, then open its CNFansSP detail page. Keep the listing URL and note the original marketplace. A short title such as Jersey-60 is useful for finding the catalog entry, but it provides little information about the seller or the version you will receive.'],
 ['Keep the catalog and the order together','Save the seller link, your chosen color and size, and the measurements or product photos that informed your choice. On the OrientDig order page, cross-check those details against the source listing before submitting the order.'],
 ['Worked example','Jersey-60 has CNFansSP page 6667 and Weidian item ID 7632511460. Bookmark the catalog detail for comparison, and use its OrientDig button to open the current agent listing. Check the live variant and price there.']
 ],[catalog,sample,competition]],
 ['orientdig-weidian-link','Open a Weidian link in OrientDig','OrientDig Weidian link, OrientDig link converter',[
 ['Get the original address','Open the seller listing from the catalog and copy its full Weidian URL. If it came from an app share or a short link, follow the redirect first so you can see the itemID parameter. Keep the final address as a reference.'],
 ['Import the same listing','Paste the seller URL into OrientDig’s product search. For example, Weidian item 7632511460 corresponds to the OrientDig product route with shop_type=weidian and id=7632511460. The sample catalog page has a ready-to-use link.'],
 ['Troubleshoot a blank result','Reopen the original seller page. If it loads but the agent import fails, try re-pasting the full URL or ask the platform’s customer service to check the exact seller link. Compare the returned title and options before ordering.']
 ],[sample,pricing,convert]],
 ['orientdig-taobao-1688','Import Taobao and 1688 listings','OrientDig Taobao links, OrientDig 1688 links',[
 ['Resolve the marketplace link','Copy the final product URL from Taobao or 1688 after following any app-share redirect. Paste it into the official OrientDig search so the platform can identify the marketplace and seller listing.'],
 ['Read the quantity and options together','Some supplier listings show quantity tiers or require multiple units. Confirm the price at your intended quantity and check whether you can combine colors or sizes before relying on a displayed starting price.'],
 ['Save a usable order note','Record the marketplace URL and specify the exact option and quantity. If a listing uses pictures for its options, name the chosen option and keep a screenshot for your own reference. Compare the agent cart before payment.']
 ],[pricing,convert,official]],
 ['orientdig-qc-photos','How to review OrientDig QC photos','OrientDig QC photos, OrientDig warehouse inspection',[
 ['Prepare a comparison','Save the seller’s photos, the selected variant and the size chart when you order. When warehouse QC is available, match the photographed color, pattern, label and quantity against that record.'],
 ['Choose what to inspect','For a jersey, look for front and back views, the size label, print placement and obvious marks. If a dimension matters, ask whether a ruler photo can be provided and specify exactly where the measurement should start and end.'],
 ['Act before parcel submission','If a photo shows the wrong variant or damage, save the image and contact the order agent while the item is still in the warehouse. Ask about the applicable return or exchange window before submitting the parcel.']
 ],[pricing,official,competition]],
 ['orientdig-shipping-estimate','Estimate OrientDig shipping before ordering','OrientDig shipping calculator, OrientDig shipping cost',[
 ['Make a like-for-like comparison','Estimate the same destination, parcel weight and outer dimensions for each available line. Actual weight measures the parcel on a scale. Volumetric weight uses outer dimensions and the carrier’s own divisor. Use the billing method shown for the route you select.'],
 ['Record what the estimate includes','Write down the route name, estimated charge, limitations and any optional insurance or packaging. Keep product cost and seller-to-warehouse shipping separate from warehouse-to-destination freight.'],
 ['Check again after packing','A warehouse measurement may differ from the product-weight estimate. Compare the final packed dimensions and applicable charge before paying, especially for shoes, bags or multi-item parcels.']
 ],[official,competition]],
 ['orientdig-parcel-consolidation','Combine warehouse items into one parcel','OrientDig parcel consolidation, OrientDig packaging',[
 ['Pick the items you can ship together','Open your warehouse list and confirm which items have arrived and passed your own QC review. Select the ones you plan to send to the same address, and check the destination line for restrictions on the whole parcel.'],
 ['Decide what packaging to keep','A shoe box adds bulk but can protect an item. Removing seller packaging may change the parcel dimensions. Check the packing choices displayed for your shipment and choose based on protection and the price shown.'],
 ['Reconcile the packed parcel','Before payment, compare the item count, address, shipping line and packed size with your plan. Save the parcel number so you can find the shipment and the associated warehouse items later.']
 ],[pricing,official]],
 ['orientdig-returns-exchanges','Request an OrientDig return or exchange','OrientDig refund, OrientDig returns and exchanges',[
 ['Check the state of the order','Find the order number and check whether the seller has shipped, the item is in the warehouse or the international parcel has already left. The relevant request and seller terms depend on that stage.'],
 ['Send evidence the agent can use','Give the order number, your chosen variant and a short description of the mismatch. Attach the relevant QC view and clearly state whether you want a refund or a replacement. Ask who covers return shipping and whether any deadline applies.'],
 ['Follow the resolution','Keep the request and order number together. Check for agent confirmation and verify the outcome in the order or account before treating the case as closed.']
 ],[pricing,official]],
 ['orientdig-track-parcel','Track an OrientDig parcel','OrientDig parcel tracking, OrientDig tracking number',[
 ['Locate the international tracking number','Open the parcel after dispatch and record the tracking number and shipping line displayed there. If the order also has a seller-to-warehouse number, keep the two numbers in separate fields.'],
 ['Read the latest dated scan','Check the carrier shown for the shipment and compare its most recent dated scan with OrientDig’s parcel status. If the status changes to a local carrier after a handoff, look for a second number on the shipment record.'],
 ['Have the parcel details ready','If tracking stalls beyond the carrier guidance or delivery is disputed, have the shipment number, tracking code, last scan and date ready when contacting customer service.']
 ],[official]],
 ['orientdig-size-check','Check seller measurements before ordering','OrientDig sizing, Weidian size chart, OrientDig jersey sizing',[
 ['Pick a garment you already own','Lay a similar item flat and measure it using the points shown on the seller chart. For a jersey, commonly useful comparisons are chest width laid flat and back length. Record the units.'],
 ['Compare the measurement method','Some charts give a flat half-chest measurement and others give full circumference. For example, a 52 cm flat width represents about 104 cm around before accounting for fit. Check the chart headings before comparing.'],
 ['Check the exact variant','Open the seller or agent listing and confirm the chart applies to the fabric and cut you plan to buy. After arrival, ask for a QC measurement if the fit depends on a specific dimension.']
 ],[sample,competition,official]],
 ['orientdig-cost-checklist','Compare product price and total order cost','OrientDig service fees, OrientDig order cost',[
 ['Build the estimate in parts','Start from the live price for the exact variant and quantity. Add seller-to-warehouse delivery and any displayed service or payment charges. Keep international freight and optional packaging on separate lines so you can compare scenarios.'],
 ['Compare identical quantities','When changing variants or sellers, confirm currency and quantity in the cart. A low advertised price might apply to a different option or a different quantity tier. Use the amount OrientDig displays at checkout for the selected item.'],
 ['Update after the warehouse weighs the parcel','Replace the estimated freight with the packed-parcel quote. Keep the item and transit charges separately so you can see which number changed and decide whether to ship together or split the parcel.']
 ],[official,competition]]
];

export const faqs = [
 ['Where do I register for OrientDig?','Use the Create account button, which opens the OrientDig registration page. Account verification takes place on the platform.',official],
 ['How do I open a catalog item in OrientDig?','Open the CNFansSP product detail and choose its OrientDig purchase link. Compare the item, seller and variant on the agent page.',sample],
 ['What do ID 7632511460 and page 6667 mean?','7632511460 is the Weidian item ID for Jersey-60. 6667 identifies its CNFansSP catalog page.',sample],
 ['Where do the catalog images and prices come from?','This site reads the product records and image addresses from CNFansSP. Check the current amount for your variant on OrientDig before paying.',catalog],
 ['How do I search the catalog?','Enter a product, brand or category in the search box. It opens CNFansSP results for your search term.',catalog],
 ['Which marketplaces can OrientDig import?','OrientDig advertises shopping from sources including Weidian, Taobao and 1688. Paste the complete item address into the official search box.',pricing],
 ['Why is a pasted product link not recognized?','Resolve any short link first and retry the full seller listing. If the original page opens but import still fails, send it to customer service.',official],
 ['Where do I see choices for size and color?','Check the current seller or agent listing and confirm the option shown in the cart matches your intended order.',pricing],
 ['How should I compare sizes?','Measure a similar garment you already own and compare the same points and units with the seller’s chart.',competition],
 ['What does QC mean on OrientDig?','QC stands for quality control. OrientDig offers warehouse inspection photos after the item arrives.',pricing],
 ['What should I check in QC photos?','Compare the visible size label, color, quantity and key details against the variant you ordered. Raise any mismatch with the order agent.',official],
 ['Can I ask for a measurement photo?','Contact your order agent and specify the exact dimension and measurement points. Check whether extra inspection is available for the item.',official],
 ['Where do I estimate international shipping?','Use OrientDig’s shipping information for the destination and estimated parcel weight and dimensions. Verify the amount once the parcel is packed.',official],
 ['Why does parcel size affect the freight quote?','A route can use a volumetric weight calculation. Compare the route’s billing rules using the final outside dimensions.',official],
 ['Can I combine several warehouse items?','OrientDig supports parcel consolidation. Check the selected line’s restrictions and confirm each intended item is in the parcel.',pricing],
 ['How long can items stay in the warehouse?','Check the storage policy and the date displayed for each warehouse item. Contact support if you need an extension.',official],
 ['How do I track a dispatched parcel?','Find the tracking number and shipping line in the parcel record and use the carrier’s tracking page.',official],
 ['What if my QC photos show a different product?','Keep the QC evidence and message the order agent with the order number and intended variant before international dispatch.',pricing],
 ['How do returns and exchanges work?','Ask the agent about the specific item, order stage, seller deadline and return freight before acting.',official],
 ['How do I check the full order cost?','Use the selected product price, domestic freight, any displayed service fees and the international shipping quote for the packed parcel.',official],
 ['Where can I see available payment methods?','Check the official Payment Methods help topic and the options displayed for your account at checkout.',official],
 ['Who handles payment and delivery?','OrientDig handles its orders, payment and parcel services. This catalog sends you to CNFansSP or to OrientDig for the relevant action.',pricing]
];
