const help = 'https://mgt.orientdig.com/help-center/';
export const sources = {
  orders: help+'shopping-assistant-guidance/',
  qc: help+'the-inspection-scope-of-the-shopping-agent-service/',
  extras: help+'value-added-services/',
  weight: help+'actual-weight-and-volumetric-weight/',
  storage: help+'the-duration-for-which-goods-can-be-stored-in-the-orientdig-warehouse-is-90-days/',
  returns: help+'terms-of-promised-returns-with-no-reasons/',
  status: help+'status-of-the-shopping-agent-orders/',
  logistics: help+'logistics-platform-introduction/',
  registration: help+'orientdig-user-registration-agreement/',
  sample: 'https://www.cnfanssp.com/AllProducts/6667.html',
};
export const faq = [
  ['tracking','Why has my OrientDig tracking stopped updating?','Identify the most recent scan and the carrier holding the parcel. Compare the elapsed time with the route estimate. If the estimate has passed or the record shows an exception, send support the parcel number and the last dated scan.','logistics'],
  ['qc','Are the catalogue pictures OrientDig QC photos?','The catalogue displays CNFansSP listing images. Use the warehouse photos attached to your own OrientDig order to assess the received item.','qc'],
  ['cost','Why did my shipping quote change after packing?','The submitted estimate uses the information available before packing. The warehouse measures the finished parcel and the provider may recalculate the billable weight.','weight'],
  ['search','Where does the search box send my query?','It sends the keywords to CNFansSP search. Start with one product type or a specific catalogue name such as Jersey-60.','sample'],
  ['ids','Which number is the Weidian item ID?','Jersey-60 uses Weidian item ID 7632511460. CNFansSP uses 6667 in its own detail URL. Keep the marketplace and item ID together when copying the seller link.','sample'],
  ['register','Where do I create an OrientDig account?','Use the OrientDig registration button in the header. Manage your account and order records on OrientDig.','registration'],
  ['weidian','How do I submit a Weidian URL?','Use the OrientDig purchase button when available, or paste the full original Weidian product URL into the official OrientDig search box. Verify the seller page and options before ordering.','orders'],
  ['markets','Can I use a Taobao or 1688 link?','OrientDig’s buying guide lists Taobao, Tmall, 1688 and Weidian product links as supported inputs. Provide the original listing URL so the agent can identify the marketplace.','orders'],
  ['diy','What if a seller link does not import?','Open the seller link to test whether the listing still exists. If the URL comes from an unsupported site, check the DIY order option described in the OrientDig guide.','orders'],
  ['options','How do I check the right variant?','Match colour, size and seller notes on the live listing. Keep a record of the chosen option so you can compare it with the warehouse photos later.','orders'],
  ['images','When are inspection photos available?','Look in the order record after the warehouse has received and inspected the item. Incoming seller tracking is an earlier step.','qc'],
  ['measurement','Can I request a measurement photo?','Check the detailed photo service after intake. Specify the measurement points and the unit you need, such as flat chest width in centimetres.','extras'],
  ['scope','What can warehouse inspection establish?','The standard inspection covers visible appearance. Use clear photos for visible discrepancies and request a specific view when the evidence is incomplete.','qc'],
  ['rehearsal','What is rehearsal packing?','It is an OrientDig service for requesting packing and measurements before submitting the parcel. Use the resulting weight and dimensions to compare eligible routes.','extras'],
  ['storage','How long can goods stay in the warehouse?','OrientDig’s help page lists 90 days for goods storage. Check each item’s storage date and current extension options in your account.','storage'],
  ['consolidation','How do I choose which orders to combine?','Check which items are available in the warehouse and which routes accept the contents. Compare final dimensions and route quotes before committing to one parcel.','weight'],
  ['weight','What is volumetric weight?','It is a weight equivalent derived from package dimensions. The shipping route sets the divisor and how the calculated weight is applied.','weight'],
  ['refund','How do I request a return or exchange?','Contact OrientDig from the relevant order promptly. Include the selected option, a photo showing the issue, and whether you want a return or replacement.','returns'],
  ['return-fee','Who pays return shipping?','Check the order terms and seller eligibility. Ask OrientDig to confirm the return route and any applicable cost before approving the request.','returns'],
  ['states','What is the difference between order and parcel status?','The shopping order records the purchase and warehouse steps for an item. The parcel record follows the shipment submitted from the warehouse.','status'],
  ['number','Which tracking number should I check?','Use the domestic number for the seller-to-warehouse leg and the number on your OrientDig parcel record for international delivery.','logistics'],
  ['delivery','Where should I report a parcel exception?','Open the relevant parcel record and provide the tracking number, destination, last scan and any message from the carrier to OrientDig support.','logistics'],
] as const;

export const articles = [
  ['tracking','OrientDig tracking: diagnose a stalled parcel','OrientDig tracking','logistics',[
    ['Start with the right record','Open the parcel page and copy the international tracking number. A seller dispatch number follows a different journey and can show delivery while your international parcel is still being prepared. Record the carrier, status, location and timestamp together.'],
    ['Read the last event','A label creation event tells you that the carrier has shipment information. A collection scan tells you the parcel entered its network. For an apparent delay after arrival, check for a handoff to a local delivery carrier and look for its tracking reference.'],
    ['Decide when to ask for help','Compare elapsed time with the route estimate shown for your parcel. A customs or address exception calls for a specific response, so preserve the exact carrier message. Send OrientDig the last dated event, parcel number and route so the team can identify the leg to investigate.'],
  ]],
  ['qc-photos','OrientDig QC photos: inspect a jersey before shipping','OrientDig QC photos','qc',[
    ['Create a reference before ordering','Save the original item ID, selected size, colour and any customization instructions. For CNFansSP Jersey-60 the seller ID is 7632511460. The catalogue image is your reference for the listing, while the warehouse record documents the piece received.'],
    ['Compare photos in the right order','Start with the front and back, then check the label and any printing or numbering you specified. Look at the same section from two angles when glare or folds obscure it. Mark findings as visible, unclear or missing so you know which photo to ask for.'],
    ['Ask for evidence before submitting a parcel','For a fit concern request a flat measurement from one specified seam to the other, with the whole tape visible. For a print issue identify the exact location. Use the OrientDig order record to raise a discrepancy while the item is at the warehouse.'],
  ]],
  ['shipping-calculator','OrientDig shipping calculator: compare routes using packed size','OrientDig shipping calculator','weight',[
    ['Collect inputs you can compare','Use the same destination, packed dimensions, gross weight and parcel contents for each route. When you only have an unpacked item weight, record it as a preliminary estimate and check the chosen line’s restrictions before comparing prices.'],
    ['Calculate a useful example','A 40 × 30 × 20 cm box has a volume of 24,000 cm³. On a route with a 6,000 divisor that works out to 4 kg volumetric. If the parcel weighs 2.5 kg and the route bills the higher figure, compare quotes at 4 kg before applying the route’s rounding.'],
    ['Recheck before payment','Compare the warehouse-packed measurements with the figures you estimated. Inspect what each route includes and list any extras separately. If retail boxes materially increase one dimension, price the box-retained and box-removed options with the same route rules.'],
  ]],
  ['spreadsheet','How to use an OrientDig spreadsheet with CNFansSP','OrientDig spreadsheet','sample',[
    ['Start with a useful query','Use CNFansSP search for a product name or narrow category, then shortlist a few listings that match the same requirements. Write down the current size and colour you want so style variations do not distort the comparison.'],
    ['Follow the identifiers','Open the CNFansSP detail before opening the agent. Jersey-60 illustrates the two IDs: 6667 identifies the CNFansSP page, and 7632511460 identifies its original Weidian item. Save the seller URL with the marketplace name.'],
    ['Recheck before paying','Compare the live option and seller price in OrientDig with your shortlist. If the seller link opens a different listing or your chosen option is gone, remove the entry and repeat the comparison with the remaining shortlist.'],
  ]],
  ['weidian-link','How to open a Weidian product link in OrientDig','OrientDig Weidian link','orders',[
    ['Keep the original seller URL','Copy the full URL from the marketplace link on the product page. For Weidian look for itemID in the URL. If you start from a share link, open it first and confirm which listing it resolves to.'],
    ['Import and validate','Paste the full seller URL into OrientDig’s search box. Compare the seller, title, selected option and price against the source. A matching image alone is weak evidence because separate listings can reuse product pictures.'],
    ['Handle an import failure','Open the original URL separately. For unsupported marketplaces, review the official DIY flow and supply the URL and requested options. If the seller listing itself has disappeared, locate a current listing before sending a purchase request.'],
  ]],
  ['order-status','OrientDig order status: from purchase to warehouse intake','OrientDig order status','status',[
    ['Write down both records','An item order identifies the purchase made on your behalf. A parcel identifies a shipment assembled at the warehouse. Keep both numbers when several items are consolidated, because a parcel event may say little about an individual item issue.'],
    ['Find the current checkpoint','Before intake, check whether the order is waiting on the seller or travelling domestically. After intake, review the inspection result and selected options. Confirm that items are eligible for submission before expecting an international tracking number.'],
    ['Send a focused support request','State the current status exactly, when it appeared, which item you mean and the action you want. For example, ask for confirmation of warehouse intake and attach the domestic delivery scan to the item’s order record.'],
  ]],
  ['storage','OrientDig warehouse storage: plan a consolidation deadline','OrientDig warehouse storage','storage',[
    ['Work from the earliest item date','OrientDig’s guide describes a 90-day storage period. Write down the account’s date for each item in the planned parcel and prioritize the oldest item while you wait for newer purchases.'],
    ['Compare three choices','Price one shipment with everything available, two shipments split by arrival, and additional storage if your order allows it. Compare storage cost, route eligibility and how much schedule slack each option gives you.'],
    ['Choose a decision date','Set a review date before the oldest item’s deadline. Check incoming seller tracking and the account’s current extension terms then. Submit available items or request a confirmed extension while the account still offers the option.'],
  ]],
  ['rehearsal-packing','OrientDig rehearsal packing: when measurements change the decision','OrientDig rehearsal packing','extras',[
    ['Identify the uncertainty','Rehearsal packing is most informative when your route depends on dimensions or when the parcel is close to a route size limit. Write down the box, padding and protection you need before asking for a measurement.'],
    ['Request one precise packing plan','Decide which retail boxes must stay and which can go. Note any crush-sensitive items and keep comparable options under the same protection assumptions. Use the service shown in your account to request packed dimensions and weight.'],
    ['Use the result to compare again','Re-enter the measured size and weight for the same destination. Save the resulting route options and inspect what changed. Ask whether changing protection or parcel contents requires a new measurement before paying.'],
  ]],
  ['returns','OrientDig returns and exchanges: prepare a clear warehouse request','OrientDig returns','returns',[
    ['Check eligibility and timing','Open the order and review the seller and OrientDig terms while the item is in storage. Time-sensitive requests benefit from a first message that includes your desired outcome and the exact option ordered.'],
    ['Attach evidence the seller can use','For a wrong size, include the order selection and a readable label photo. For damage, include an overall image and a close-up. State the location, the expected result and what the photo shows in one short note.'],
    ['Confirm the cost and next step','Ask who pays the return leg, whether the seller must approve it, and how the replacement or refund will appear in the order. Keep the case tied to the warehouse order until the agent confirms its outcome.'],
  ]],
  ['size-check','OrientDig size checks: compare garment measurements before paying','OrientDig size chart','extras',[
    ['Measure something you own','Lay a garment with a similar cut flat on a table. Measure chest across the same points shown in the seller chart, then measure length from the corresponding reference point. Record the units and whether the value is a flat width or circumference.'],
    ['Compare like with like','Build a simple comparison of your garment and the seller’s size options. If your flat chest measures 54 cm and the chart reports circumference, compare against about 108 cm using the same measurement position. Fit and material stretch still matter.'],
    ['Confirm the received option','Keep the seller chart and selected size in your order notes. If the label or fit looks ambiguous at intake, use the detailed photo service and request a full tape view from the same endpoints before deciding how to proceed.'],
  ]],
] as const;

export const keywordResearch = [
  ['OrientDig spreadsheet / OrientDig Weidian link','https://spreadsheet-orientdig.com/orientdig-spreadsheet'],
  ['OrientDig QC photos / OrientDig size chart','https://orientdigwithqc.com/'],
  ['OrientDig shipping calculator / OrientDig tracking','https://orientdig.net/articles.html'],
  ['OrientDig order status / warehouse storage / rehearsal packing / returns','https://orientdig.com/help-center'],
] as const;
