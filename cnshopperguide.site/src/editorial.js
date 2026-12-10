const official = 'https://cnshopper.com';
export const sources = {
  order: ['CNShopper ordering guide', official + '/shopping-guide/how-to-order'],
  account: ['CNShopper registration', official + '/register'],
  payment: ['CNShopper two-step payment', official + '/shopping-guide/2-step-payment-process'],
  qc: ['CNShopper inspection service', official + '/buyer-protection/qc-inspection-service'],
  storage: ['CNShopper storage policy', official + '/legal/warehouse-storage-policy'],
  returns: ['CNShopper after-sales help', official + '/support/after-sales-and-returns'],
  tracking: ['CNShopper order tracking', official + '/buyer-protection/order-tracking'],
  delivery: ['CNShopper delivery and customs', official + '/support/delivery-and-customs'],
  shipping: ['CNShopper shipping estimator', official + '/freightEstimation'],
  consolidate: ['CNShopper package consolidation', official + '/buyer-protection/package-consolidation'],
  diy: ['CNShopper DIY order form', 'https://m.cnshopper.com/order_placement'],
  sample: ['CNFansSP Jersey-60', 'https://www.cnfanssp.com/AllProducts/6667.html'],
  reference: ['CNShopper spreadsheet search reference', 'https://cnshopperwithqc.com/spreadsheet'],
  converter: ['Weidian link format reference', 'https://cnshopperwithqc.com/link-converter'],
  qcReference: ['Public QC search reference', 'https://cnshopperwithqc.com/qc'],
  explore: ['CNShopper product search guide', 'https://blog.cnshopper.com/explore/'],
};

export const guides = [
  ['spreadsheet-search', 'How to use a CNShopper spreadsheet', 'Search CNFansSP, identify a seller listing, and build a shortlist you can verify.', ['sample', 'reference', 'explore'], [
    ['Start with a product type', 'Use a specific term such as Jersey or Sweatshirts. The search box on this site opens the matching CNFansSP results. If your first term gives you unrelated items, use a category and narrow it by the seller’s listing title. Open promising cards in separate tabs so you can compare them against each other.'],
    ['Save the marketplace and item ID', 'CNFansSP calls the example Jersey-60. Its catalog URL ends in /6667.html, while the Weidian listing uses item ID 7632511460. Write down the name, the marketplace, the marketplace item ID and the variant you want. A spreadsheet identifier and a marketplace identifier serve different purposes.'],
    ['Compare the same variant', 'Open the original seller link and compare the title, photos and measurements. Pay attention to options like youth sizing, personalized print and bundled items, which can change the listed price. Save the selected variant and seller URL together so you can verify the same item when you open CNShopper.'],
  ]],
  ['weidian-buying-link', 'How to open a Weidian link in CNShopper', 'Use a full seller URL and verify that CNShopper loads the right product before ordering.', ['order', 'sample', 'converter'], [
    ['Copy the full seller URL', 'On the CNFansSP item detail page, open the original marketplace listing. For Jersey-60, the Weidian URL uses itemID=7632511460. For a shortened share link, open it first and copy the resulting marketplace URL so the search service receives the seller’s listing address.'],
    ['Check the import', 'Paste the URL into the CNShopper search bar. Compare the imported title, first image, seller price and available variants against the source. A generated agent link can open a page while item data is still unavailable. If no size or colour loads and the purchase buttons remain disabled, direct ordering for that item is unconfirmed.'],
    ['Use the official fallback', 'If the seller link still works, check whether CNShopper offers a DIY order path for that item. Keep the original URL, exact variant and quantity ready. Wait for the agent to confirm what can be sourced and the final item cost before proceeding. If the seller removed the listing, search the catalog for a different listing and verify its own item ID.'],
  ]],
  ['registration-first-order', 'CNShopper registration and first-order checklist', 'Create an account and prepare the exact listing, variant and quantity for your first order.', ['account', 'order', 'payment'], [
    ['Create an account on the official site', 'Open CNShopper’s registration page and choose one of the displayed sign-up methods. If using email, follow the on-page verification process. An invitation code is optional on the registration form. Keep your order confirmation and account messages under the same account you use to buy.'],
    ['Prepare the listing before checkout', 'Copy the original marketplace link and note the size, colour and quantity. Compare the seller’s chart with a garment that already fits. If the product offers customization, verify what the seller needs and whether return conditions change. Review the selected option in the order summary.'],
    ['Check both payment stages', 'Record the item price and domestic shipping shown at checkout. International shipping is handled later, after warehouse processing and parcel selection. Before placing a first order, check the estimator for your destination and allow for differences when final packed weight and dimensions are known.'],
  ]],
  ['cnshopper-qc-photos', 'CNShopper QC photos: what to check before shipping', 'Compare warehouse photos with your actual order and capture useful evidence if something looks wrong.', ['qc', 'tracking', 'qcReference'], [
    ['Verify the identity of the item', 'Open the warehouse inspection photos attached to your order. Compare the size label, colour, quantity and visible accessories with your chosen variant. Seller gallery pictures and public photos from older orders can help you compare, while the photos on your order show the specific item received by the warehouse.'],
    ['Inspect fit and condition', 'For a jersey, check that the size label, number or print and colour match what you requested. Inspect seams, visible stains and signs of damage. If a measurement photo is provided, verify where the tape starts and ends before comparing it with the seller’s chart.'],
    ['Document any mismatch before parcel submission', 'Save the order reference and the clearest photo, then describe the expected option and the visible difference. Ask support about more photos, exchange or return eligibility before submitting the item for international shipping. Visual inspection alone cannot establish authenticity or test every function.'],
  ]],
  ['cnshopper-shipping-calculator', 'How to use the CNShopper shipping calculator', 'Compare estimates with the same destination, weight and dimensions, then check the actual parcel quote.', ['shipping', 'delivery', 'payment'], [
    ['Collect comparable inputs', 'Start with the actual destination and an estimated packed weight. If the estimator asks for dimensions or product type, use the same values across the routes you compare. A product’s weight alone can omit protective packaging and the outer carton.'],
    ['Compare routes on more than price', 'Record the quoted fee, estimated delivery range and any stated restrictions. A bulky parcel may be billed differently from a dense one, depending on the route’s weight rules. Compare available protection and tracking as well as the estimated time, which can change during customs and local delivery.'],
    ['Recheck the actual quote before paying', 'After packing, compare the displayed weight and dimensions with your input. Recalculate if you combine orders or change packaging. Keep product checkout amounts separate from the international parcel payment, and review whether customs costs may apply to the destination.'],
  ]],
  ['cnshopper-two-payments', 'CNShopper costs: product checkout and international shipping', 'Use a two-stage cost breakdown to compare what a listing and a shipped parcel may cost.', ['payment', 'delivery', 'shipping'], [
    ['Write down the first-stage amounts', 'At item checkout, capture the selected variant, quantity, item subtotal and applicable domestic delivery charge. A catalog price is a reference from the source listing. Compare it with the order summary in CNShopper before you authorize payment.'],
    ['Build a parcel-stage estimate', 'International shipping is selected after warehouse intake and parcel preparation. Enter the probable packed weight, dimensions and destination in the estimator. Write the estimate next to the product total as a separate cost, and include any optional services you actually select.'],
    ['Compare totals on the same basis', 'For two alternatives, use the same destination and similar packaging assumptions. Reconcile the eventual parcel quote with your estimate and look for changes in size, weight or route. Check the destination’s customs rules separately if applicable, since route estimates and import costs answer different questions.'],
  ]],
  ['cnshopper-warehouse-consolidation', 'CNShopper warehouse storage and parcel consolidation', 'Group eligible items only after checking their inspection status, storage deadlines and route limits.', ['storage', 'consolidate', 'shipping'], [
    ['Track each arrival separately', 'Check the warehouse entry for each item and record its displayed storage deadline. Two orders from different sellers can arrive on different dates. Use each item’s own warehouse information to plan how long you can wait for the rest of the parcel.'],
    ['Compare a combined parcel with separate boxes', 'Once items are eligible, estimate their combined packed dimensions and weight. Compare that quote with the cost of separate shipments. Check category and size limits for the route, especially if an item needs protective packaging or has a shipping restriction.'],
    ['Submit after the QC review', 'Confirm that every included item matches the order and that unresolved return or exchange requests stay outside the parcel. Verify the selected items, delivery address, route and final charge on the parcel screen. Keep the tracking number issued for the international parcel.'],
  ]],
  ['cnshopper-tracking', 'CNShopper tracking: seller, warehouse and international parcel', 'Find out which shipment a tracking number belongs to and when to contact support.', ['tracking', 'delivery'], [
    ['Read the stage before reading the number', 'The seller’s domestic tracking shows movement from the seller to CNShopper’s warehouse. After the order arrives, the warehouse must match and process the item. Review the warehouse status and any QC photos before assuming it is ready to leave China.'],
    ['Track the international parcel separately', 'When your international parcel is dispatched, use its own logistics entry. Write down the route, number and latest event with its date. A gap between dispatch, customs and local handover can occur when different carriers provide updates at different times.'],
    ['Send support a specific question', 'If the displayed estimate or stage is unclear, send the order or parcel reference, current status and most recent scan. Ask whether the next expected step is a warehouse scan, carrier handover, customs update or local delivery. This gives support a starting point for investigating the correct shipment.'],
  ]],
  ['cnshopper-return-exchange', 'CNShopper returns and exchanges after warehouse QC', 'Make a clear request while the affected item is still at the warehouse.', ['returns', 'qc', 'storage'], [
    ['Check eligibility first', 'Review the order and the seller’s available after-sales options. An incorrect item or visible defect, a sizing preference and a customized item may have different conditions. Check deadlines and any shipping charges before choosing a remedy.'],
    ['Show the mismatch in one note', 'Include the order reference, the seller listing, the option you selected and the issue shown in the inspection image. For a wrong-size example, attach the label photo and quote the size in the order confirmation. State whether you are asking about replacement, return or additional evidence.'],
    ['Keep the item out of the outgoing parcel', 'Wait for the after-sales response before adding the affected item to a parcel. The request may depend on seller approval or domestic shipping arrangements. Check the warehouse storage deadline while the request is pending and keep the support response with your order records.'],
  ]],
  ['cnshopper-diy-order', 'CNShopper DIY orders when a product link fails to import', 'Prepare the fields the official DIY form needs and verify seller availability before submitting.', ['diy', 'order', 'sample'], [
    ['Diagnose the link first', 'Open the original listing in your browser. If it still works, confirm that the link leads to a product and shows a selectable variant. Try the full marketplace link in CNShopper. If no item data loads, keep the original address and check the official DIY form.'],
    ['Record the seller’s required information', 'The DIY order form asks for the product link and name and includes fields for specifications, quantity, price and domestic shipping. Copy the seller’s variant wording for colour and size. Add a clear note if the listing splits price by option or the seller requires prior contact.'],
    ['Verify the final quote and scope', 'Check with CNShopper whether the item can be sourced and which costs are confirmed. If the seller or price changes, compare the updated variant and amount before paying. The DIY form separates domestic costs from the international shipment, which is arranged after warehouse processing.'],
  ]],
].map(([slug, title, summary, refs, sections]) => ({ slug, title, summary, refs, sections }));

export const faqGroups = [
  ['Catalog and buying links', [
    ['What is a CNShopper spreadsheet?', 'It is a product directory used to find seller listings. This preview gets its catalog from CNFansSP and sends you to the source to inspect the item.', 'reference'],
    ['Where does the search box take me?', 'It opens CNFansSP search results for the words you enter. Try Jersey to find the sample listing.', 'sample'],
    ['Where do category and product links go?', 'Categories open their corresponding CNFansSP category. Each product card opens its own CNFansSP detail page.', 'sample'],
    ['Which ID is used for Jersey-60?', 'The Weidian item ID is 7632511460. CNFansSP uses 6667 in its own page address.', 'sample'],
    ['What if the CNShopper product page is blank?', 'Check the seller page, then paste the full marketplace URL into CNShopper. If it still does not import, check whether DIY ordering is available.', 'diy'],
    ['Can I paste Taobao, Weidian or 1688 links?', 'CNShopper supports product searches using links from those marketplaces. Verify the result and selected variant before submitting.', 'order'],
  ]],
  ['Account, orders and payment', [
    ['Where do I create an account?', 'Open CNShopper’s registration page and use one of its sign-up options. The invitation code on the form is optional.', 'account'],
    ['How do I confirm a clothing size?', 'Compare the seller’s measurement chart against a similar garment that fits. Check the selected variant in the final order summary.', 'order'],
    ['Is the catalog price the final delivered price?', 'Treat the catalog price as an item reference. Check domestic shipping on the order and international shipping on the parcel quote.', 'payment'],
    ['When do I pay international shipping?', 'After the warehouse stage, prepare the parcel, choose an eligible route and review the international shipping payment.', 'payment'],
    ['What information is needed for a DIY order?', 'Prepare the seller URL, item name, exact variant, quantity, listed price and any known domestic shipping charge.', 'diy'],
    ['How do I check if the seller has my exact option?', 'Open the original listing and confirm the variant. If the order platform shows different options, contact support before paying.', 'order'],
  ]],
  ['Warehouse, QC and after-sales', [
    ['What are QC photos?', 'They are warehouse inspection images that can help you check the appearance and condition of the item associated with your order.', 'qc'],
    ['Where can I see my own QC photos?', 'Check the warehouse information for the item after intake and processing. Open the images attached to the matching order reference.', 'tracking'],
    ['Do public QC photos show my order?', 'Public examples show other orders linked to a listing. Use the photos attached to your own warehouse entry to inspect your specific item.', 'qcReference'],
    ['What if the size or colour is wrong?', 'Save the QC image and order reference. Ask about a return or exchange before submitting the item in an outgoing parcel.', 'returns'],
    ['What determines when a warehouse item expires?', 'Check the item’s warehouse entry and the current storage policy. Record each item’s displayed deadline when combining orders.', 'storage'],
    ['Can I combine multiple orders?', 'Eligible warehouse items can be included in one parcel. Check route limits and compare the packed cost before submitting.', 'consolidate'],
  ]],
  ['Delivery and tracking', [
    ['What do I enter in the shipping estimator?', 'Use the destination and estimated packed weight. Include dimensions and product type where the selected calculator asks for them.', 'shipping'],
    ['Why can the final shipping quote change?', 'Actual packaging, measured weight, parcel size and selected route can change the quote. Review the final value before payment.', 'delivery'],
    ['Where do I track the seller’s shipment?', 'Use the domestic tracking in the order stage to follow the item from the seller to the warehouse.', 'tracking'],
    ['Where do I track international delivery?', 'Open the dispatched parcel and use its international tracking entry. This follows a separate shipment from the seller’s delivery to the warehouse.', 'tracking'],
    ['Are estimated delivery dates guaranteed?', 'Transit time depends on the route, customs and local delivery. Use the displayed estimate as a planning range.', 'delivery'],
    ['What should I send support if a parcel stops updating?', 'Send the parcel reference, tracking number, latest scan and its date. Ask which shipment stage or carrier handover applies.', 'tracking'],
  ]],
];
