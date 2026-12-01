const official = 'https://www.superbuy.com';
export const sources = {
  guide: [official + '/en/page/shopguidelines/', 'Superbuy shopping guide'],
  help: [official + '/en/page/help/', 'Superbuy Help Center'],
  freight: [official + '/en/page/query/freight/', 'Official shipping calculator'],
  agent: [official + '/en/page/shoppingagent/', 'Superbuy shopping agent'],
  home: [official + '/', 'Superbuy homepage'],
  catalog: ['https://www.cnfanssp.com/AllProducts/6667.html','CNFansSP Jersey-60'],
};

export const articles = [
  ['superbuy-returns','Superbuy Returns and Exchanges','Check seller eligibility, collect evidence and contact support while the item is still in the warehouse.','help',[
    ['Confirm the return window','Open the order and check its current status, the seller’s policy and the date the warehouse received it. Eligibility can vary by seller, product and order condition. If the timing is unclear, contact support promptly from the order.'],
    ['Describe the mismatch','Identify the exact option you ordered and compare it with the warehouse photo or measurement. For example, attach the selected size, the size-label photo and a measurement taken at the same points as the listing chart. Request a specific remedy, such as an exchange for the correct size.'],
    ['Compare the costs before agreeing','Ask whether domestic return postage, service charges or a replacement shipping charge applies. Keep the affected item out of your international parcel while the request is open. Check the order history for the outcome and refund destination.'],
  ]],
  ['superbuy-tracking','Superbuy Parcel Tracking and Order Status','Identify which shipment you are tracking and what to do when updates pause.','home',[
    ['Identify the shipment','A purchase order tracks the seller-to-warehouse stage. A parcel tracks the warehouse-to-destination stage. Use the purchase order for seller delays and the parcel record for international carrier updates.'],
    ['Compare scans with the carrier','Copy the tracking number from your parcel and check Superbuy’s Parcel Tracking entry or the relevant carrier. A label or dispatch notice can appear before the first physical scan. Record the timestamp and wording of the last scan.'],
    ['Send a focused enquiry','If the parcel exceeds the line’s stated timeframe, share the parcel number, destination, last scan and date with support. If the carrier reports delivery, check the delivery location and any handoff to a local carrier before opening a claim.'],
  ]],
  ['superbuy-diy-order','Superbuy DIY Orders: When Link Import Fails','Verify the original listing and prepare the details that a manual order needs.','agent',[
    ['Check the original link','Open the marketplace item directly. Copy the product page instead of the shop home or a short share message. If you started in the spreadsheet, use the link from the matching CNFansSP detail page.'],
    ['Prepare an unambiguous request','Use the official DIY order or shopping enquiry entry. Include the URL, the exact option names, quantity and the displayed price. If a color name is ambiguous, add the marketplace option name and a short identifying detail.'],
    ['Review the response before paying','Ask whether the item is eligible, whether the seller can supply the requested variant, and whether additional fees apply. If Superbuy reports a purchasing or shipping restriction, request clarification or select another eligible listing.'],
  ]],
  ['superbuy-spreadsheet','How to Use a Superbuy Spreadsheet','Follow a catalog listing from CNFansSP to the seller and Superbuy.','catalog',[
    ['Find the original listing','Search a product type such as Jersey and open the matching CNFansSP product. Compare the photo and seller item identifier. Jersey-60 has Weidian ID 7632511460, while the CNFansSP page uses 6667 in its address.'],
    ['Check the option before paying','Open Buy Link and select Superbuy if available. Compare the title, seller link, selected size, color and quantity. The seller or agent page can show updated prices and availability, so use the current order screen for the payable amount.'],
    ['Keep your purchase record','Save the listing URL, variant and purchase order number. You can compare them with warehouse QC later or give them to support if the seller sends an incorrect option.'],
  ]],
  ['superbuy-weidian-links','How to Buy from Weidian with Superbuy','Keep the full Weidian URL and confirm that Superbuy imports the intended item.','guide',[
    ['Keep the marketplace and item together','A Weidian link includes its host and item identifier. For example, Jersey-60 uses itemID=7632511460. The catalog page number only identifies a CNFansSP page, so copy the original marketplace link from that page.'],
    ['Compare the imported listing','Paste the original link into Superbuy or use the corresponding buy button on the catalog detail. Verify the image and exact seller option before selecting quantity. Compare the domestic shipping charge and total at checkout.'],
    ['Diagnose an empty product page','Reopen the seller URL, remove surrounding share text and retry the clean product address. If the seller page opens but Superbuy leaves it blank, check the DIY order or enquiry options and confirm eligibility.'],
  ]],
  ['superbuy-shipping-calculator','How to Use the Superbuy Shipping Calculator','Compare shipping lines using realistic dimensions and item categories.','freight',[
    ['Enter destination and parcel inputs','Choose your destination, then enter a weight in grams and packed length, width and height in centimeters. Select the item categories that actually apply so the list can reflect line restrictions.'],
    ['Test two packing scenarios','For a boxed item, compare the estimate with and without its retail box using plausible packed dimensions. Compare the same destination across scenarios. Pay attention to whether each line bills by actual or volumetric weight.'],
    ['Update the estimate before submission','Replace your estimated measurements with warehouse packing measurements when available. Review the line’s limits, tracking and estimated timing alongside the price, then check the parcel charge before paying.'],
  ]],
  ['superbuy-fees','Superbuy Fees and Total Order Cost','Budget separately for the domestic order and international parcel.','help',[
    ['Record the purchase subtotal','Write down the current product price, quantity, domestic shipping and any displayed agent fee. If ordering several items, keep one subtotal per seller so you can spot consolidated or separate domestic charges.'],
    ['Create a separate parcel subtotal','Add the actual line quote and selected packing, inspection or insurance extras. Compare in one currency and record the conversion shown at payment. Keep import charges as a separate estimate if they depend on your destination.'],
    ['Leave room for packing changes','The initial parcel quote can shift once the warehouse measures the package. Recalculate before payment and compare the combined cost with your budget rather than choosing from the listing price alone.'],
  ]],
  ['superbuy-qc-photos','How to Review Superbuy QC Photos','Check item identity, option and visible condition before dispatch.','guide',[
    ['Start with the label and overall view','Open the item in My Warehouse and compare its photos with your order details. Check the quantity, size and color labels first, then look at the overall condition and any marks shown in close-up.'],
    ['Request one useful additional view','When a detail matters, name the exact area to photograph. For a garment measurement, identify both endpoints and request the tape scale in view. Check any extra-service fee before ordering additional photography.'],
    ['Act while the item is in the warehouse','If the photos show a mismatch, keep that item out of your parcel and contact support from the order. Keep the order screenshot and relevant warehouse image together so the discrepancy is easy to assess.'],
  ]],
  ['superbuy-storage','Superbuy Warehouse Storage and Parcel Consolidation','Track expiry dates and combine compatible items when it makes sense.','guide',[
    ['Track each item’s deadline','The official guide advertises 90 days of free storage. Check the date shown for each stored item in My Warehouse. Items from different orders can have different arrival and expiry dates.'],
    ['Compare one parcel with two','Select items that share compatible shipping restrictions. Estimate the price and dimensions for one combined parcel, then compare separate parcels where an item restricts the available routes or substantially increases volume.'],
    ['Decide before the earliest expiry','If another seller order is delayed, use the earliest date among your stored items to decide when to ship. Check the warehouse’s current extension or disposal options before letting the date pass.'],
  ]],
  ['superbuy-volumetric-weight','Superbuy Volumetric Weight and Parcel Packing','Understand why a light package can still have a higher shipping quote.','freight',[
    ['Distinguish actual and dimensional weight','Actual weight is what the parcel weighs on the scale. Dimensional weight reflects the space it takes up. The divisor, thresholds and rounding depend on the selected line, so check the formula in its details.'],
    ['Compare the same set of items','Run the calculator with the retail boxes included, then with a smaller packing estimate if removing them is suitable. Fragile items still need enough protection, and packing materials add both weight and size.'],
    ['Review the final packed values','Use the warehouse’s measured dimensions and weight to check whether the line now bills differently. If the quote changes substantially, compare eligible lines again before submitting the parcel.'],
  ]],
];

export const faq = [
 ['How do I request a return or exchange?','Open the affected Superbuy order and contact support while the item is in the warehouse. Include the reason and supporting photos, and ask whether the seller accepts the request.',0],
 ['Where do I track an international parcel?','Use your Superbuy parcel record or paste the parcel tracking number into the official tracking entry. A seller’s domestic tracking number covers a different shipment.',1],
 ['What if Superbuy cannot import the product link?','Open the original seller link, copy the exact product URL and retry. If the item still does not load, check the official DIY order or shopping enquiry entry.',2],
 ['What is a Superbuy spreadsheet?','It is a product directory. This site opens CNFansSP listings for product details and Superbuy handles the separate shopping-agent order.',3],
 ['Where does catalog search go?','The search form opens CNFansSP and passes your keywords to its product search.',3],
 ['Can I shop by category?','Yes. Each category button opens the corresponding catalog section on CNFansSP.',3],
 ['Where is the original seller link?','Open the CNFansSP product detail page and look for the marketplace link near Buy Link.',3],
 ['What is the marketplace ID for Jersey-60?','The original Weidian item ID is 7632511460. The CNFansSP detail page is numbered 6667.',4],
 ['Can I paste a Weidian link into Superbuy?','Paste the full product URL into Superbuy and verify the item and option it imports.',4],
 ['Where do I create a Superbuy account?','Open the Superbuy website and use its Sign up button.',3],
 ['Which size should I order?','Check the seller’s exact measurement chart and compare the same measurement points against a garment you already own.',4],
 ['Is the listing price my total?','Compare item price, China domestic shipping, any agent charges and international shipping before setting a budget.',6],
 ['When do I pay for international shipping?','After your item reaches the warehouse, build a parcel and review the international charge before paying.',6],
 ['What do I enter in the shipping calculator?','Enter your destination, packed weight, parcel dimensions and the appropriate item category.',5],
 ['Why do two shipping lines show different prices?','Lines can use different billing rules, restrictions and destination coverage. Compare their details using the same parcel inputs.',5],
 ['What is volumetric weight?','It is a billing calculation based on parcel dimensions. Check the chosen line’s formula and thresholds.',9],
 ['Can I remove retail boxes to reduce parcel volume?','If suitable for the item, compare packing options before shipping. Consider how much protection the item needs.',9],
 ['Where do warehouse QC photos appear?','Look for the inspection photos on the item in Superbuy’s My Warehouse after it arrives and is inspected.',7],
 ['Can I ask for a closer QC photo?','Check the available photo services and any fee, then specify the detail or measurement you want shown.',7],
 ['What if QC shows the wrong item?','Leave that item out of the parcel and contact support from the order with the selected option and the QC photo.',7],
 ['How long is free warehouse storage?','Superbuy’s guide advertises 90 days. Check the deadline displayed for the specific item in My Warehouse.',8],
 ['Can I ship several stored items together?','Select eligible items in My Warehouse and compare the combined parcel’s dimensions and restrictions with separate shipments.',8],
 ['Can all categories ship by the same line?','Check eligible lines with the correct item category in the official calculator. Different lines accept different goods.',5],
 ['Do catalog photos show my actual order?','Catalog images help identify the listing. Review photos taken in your Superbuy warehouse to check the specific item received.',7],
];
