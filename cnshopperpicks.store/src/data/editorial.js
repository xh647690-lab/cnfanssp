const official = {
  order: 'https://m.cnshopper.com/shopping-guide/how-to-order',
  faq: 'https://www.cnshopper.cn/blog/faq-cnshopper-help',
  diy: 'https://cnshopper.cn/order_placement',
  help: 'https://cnshopper.com/help-center',
  returns: 'https://cnshopper.com/legal/return-and-refund-policy',
  contact: 'https://cnshopper.com/support/contact-us',
  original: 'https://www.cnfanssp.com/AllProducts/6667.html',
};

export const faq = [
 ['Where does the spreadsheet get its products?', 'The listing titles, photos and catalogue prices come from CNFansSP. Open the product card to see the source listing.'],
 ['How do I search for an item?', 'Enter a product type or name. The search form opens CNFansSP results for that query. Start with a short term such as Jersey.'],
 ['How do I browse a category?', 'Open Categories and choose a category. Each link leads to its matching CNFansSP category page.'],
 ['What is the difference between the two Jersey-60 IDs?', '6667 identifies the CNFansSP detail page. 7632511460 identifies the original Weidian listing.', 'original'],
 ['Where do I register?', 'Choose Sign up in the header to create an account on the official CNShopper site.'],
 ['How do I open a Weidian listing in CNShopper?', 'Copy the complete seller URL, paste it into CNShopper search and compare the returned listing with the original before picking a variant.', 'order'],
 ['Can I use Taobao, Tmall or 1688 links?', 'CNShopper lists these marketplaces alongside Weidian. Paste the complete product link and check which item is returned.', 'faq'],
 ['What if a purchase link fails to load?', 'Check whether the original seller listing still opens. If it does, try pasting the seller URL into CNShopper search or ask support about a manual order.', 'order'],
 ['What is a DIY order?', 'It is a manual request using a product link and specifications. The form asks for the item name, unit price, quantity and domestic shipping information.', 'diy'],
 ['Where do I put my size and colour?', 'Select the variant on the product page or enter the exact specifications on the DIY order form. Add measurements or seller variant labels when they clarify your choice.', 'diy'],
 ['Is the spreadsheet price my final cost?', 'Check the order quote for the selected variant and domestic delivery. International shipping is quoted separately for the packed parcel.', 'diy'],
 ['What are QC photos?', 'They are warehouse inspection photos of received items. Use them to compare the item, visible condition and variant with your order.', 'faq'],
 ['Can I request another inspection photo?', 'Ask CNShopper support for the exact detail you need, such as a size label or close-up, before submitting the parcel.', 'contact'],
 ['Can multiple sellers ship to my warehouse?', 'Orders from different sellers can arrive at different times. Check which orders have arrived before requesting consolidation.', 'faq'],
 ['How long does warehouse storage last?', 'The Help Center advertises up to 90 days of free storage. Check your order for its own timing and current terms.', 'help'],
 ['Does storage extend the return window?', 'The seller’s after-sales deadline can end before the warehouse storage period. Check the QC photos and report concerns promptly.', 'returns'],
 ['How do I estimate international shipping?', 'Enter the destination and estimated parcel measurements in CNShopper’s shipping estimator. Recheck the quote once packing is complete.', 'help'],
 ['Can I ship any item internationally?', 'Eligibility depends on the destination, carrier and product. Check restricted goods rules or ask support before ordering uncertain items.', 'faq'],
 ['How do I combine parcels?', 'Review arrived items and select those you want to ship together. Compare the final packed size and available lines before paying.', 'faq'],
 ['Can I cancel before the agent purchases?', 'Contact support promptly with the order number. Options depend on processing status, payment and seller terms.', 'returns'],
 ['How do I request a return after QC?', 'Send the order number, relevant photo and the mismatch to support before international dispatch. Approval depends on seller terms and timing.', 'returns'],
 ['Where do I find tracking?', 'Open the dispatched parcel record and use the carrier and tracking number shown there.', 'help'],
 ['What should I send support if tracking stalls?', 'Include the parcel number, tracking number, last scan and its date so support can find the shipment.', 'contact'],
];

export const guides = [
 {slug:'cnshopper-spreadsheet',title:'CNShopper Spreadsheet: Find and Verify a Listing',keyword:'CNShopper spreadsheet',source:'original',sections:[
 ['Start with the source listing','Search CNFansSP with a short product name or enter through a category. Open the product card and note its title, seller link and the options relevant to your purchase. Save the original seller URL alongside any shopping-agent link so you can revisit it later.'],
 ['Check both identifiers','Jersey-60 opens at /AllProducts/6667.html on CNFansSP. Its seller URL uses Weidian item ID 7632511460. Match marketplace plus item ID when transferring a listing. A similar title or photo can appear in several sellers’ listings.'],
 ['Confirm the order quote','Choose the exact size and colour on CNShopper and check whether that variant changes the price. The warehouse parcel quote comes later. Keep the source listing and your selected variant with the order record so you can compare them when QC photos arrive.']]},
 {slug:'weidian-link-converter',title:'CNShopper Link Converter: Open a Weidian Product',keyword:'CNShopper link converter',source:'order',sections:[
 ['Start from the full link','Open the original Weidian page. Keep the itemID value with its marketplace name. If you have an agent link, check its source listing first to recover the original URL.'],
 ['Open the same item','Paste the complete link into CNShopper search. For Jersey-60 the translated route uses keyword=7632511460 and platform=weidian. Compare the seller and variants against the source before paying.'],
 ['Recover from a blank result','Open the seller URL directly and check whether it still shows the item. An active source with a failed import is a reason to try the full URL or ask support about a DIY order. Save the full link in your request so the agent can identify the seller.']]},
 {slug:'first-order',title:'How to Buy on CNShopper: From Listing to Delivery',keyword:'how to buy on CNShopper',source:'order',sections:[
 ['Prepare the first order','Sign up on CNShopper, paste the seller link and record your variant and quantity. Read seller measurements where available and include a clear note for any requirements that affect the order.'],
 ['Expect two decisions','The first payment relates to the product order and applicable domestic costs. After the seller ships to the warehouse, review the received item and request any necessary follow-up before creating a parcel.'],
 ['Submit the parcel','Select arrived items, check the packed measurements and compare shipping lines for your destination. Keep the order number for item questions and the parcel number for shipment questions.']]},
 {slug:'diy-order',title:'CNShopper DIY Order: How to Submit a Manual Listing',keyword:'CNShopper DIY order',source:'diy',sections:[
 ['Identify the listing','When a seller page will not import, keep its full URL and original product title. Confirm the seller still offers your exact option before preparing a request.'],
 ['Fill in the agent’s form','Enter item link, product name, unit price, quantity and the seller’s domestic shipping charge using the units on the form. Describe colour and size using the seller’s exact labels. If there is an option image, use it to identify the requested variant.'],
 ['Review the quote before paying','Check the currency and the quantity multiplier. If the cost or option needs confirmation, include that question in the request. Estimate overseas shipping separately once you know the packed parcel.']]},
 {slug:'qc-photos',title:'CNShopper QC Photos: What to Check Before Shipping',keyword:'CNShopper QC photos',source:'faq',sections:[
 ['Match the item to the order','Open the warehouse pictures for the order you placed. Check visible colours, quantities and labels against the selected variant. For a jersey, inspect the number, size tag and visible print or stitching.'],
 ['Request a specific photo','If an angle obscures a detail, tell support exactly which side, label or measurement you need. Include the order number and the photo showing the gap. Photos can document visible condition, while fit and authenticity require other evidence.'],
 ['Act while the item is in the warehouse','If you see a mismatch, send the evidence promptly before parcel submission. Keep the QC image and the original variant selection together so support can compare them.']]},
 {slug:'shipping-calculator',title:'CNShopper Shipping Calculator: Estimate a Packed Parcel',keyword:'CNShopper shipping calculator',source:'help',sections:[
 ['Estimate using the destination','Choose the destination first, then enter the estimated packed weight and dimensions using the estimator’s units. Compare lines using the same inputs so the quotes are comparable.'],
 ['Ask how the line bills','Bulky items can increase billed weight for lines using volumetric pricing. Compare the line rules against the packed dimensions and actual weight. If removing an outer box is an option, consider the protection it provides as well as the dimensions.'],
 ['Recheck after packing','Use the final warehouse measurements for the shipping decision. Review tracking availability, restrictions and delivery estimates for the line before payment. Record the quoted amount and currency for your own comparison.']]},
 {slug:'warehouse-consolidation',title:'CNShopper Warehouse Storage and Parcel Consolidation',keyword:'CNShopper warehouse consolidation',source:'faq',sections:[
 ['Group the items you actually need','List orders by seller and note which ones have arrived. Decide whether to wait for the final item or submit the ready group. An item needed sooner or restricted on your chosen line may belong in a separate parcel.'],
 ['Review quality before combining','Check each order’s QC photos. Keep a mismatched item out of the parcel while support reviews it. Check after-sales timing per order even if the rest of the group can remain stored longer.'],
 ['Compare the packed options','Review estimated costs for one parcel versus separate parcels. Check billable weight, dimensions and eligibility of each item on the selected line before payment.']]},
 {slug:'parcel-tracking',title:'CNShopper Tracking: Find the Parcel and Read Its Status',keyword:'CNShopper tracking',source:'contact',sections:[
 ['Find the shipment record','Open the parcel record after dispatch and copy the tracking number and carrier. Save the parcel ID as well. An item order number helps identify a warehouse purchase, while the parcel ID identifies the shipment.'],
 ['Read the last checkpoint','Check the scan date and the carrier’s wording. An electronic record can appear before a first physical scan. Compare progress with the service estimate and check whether a handoff changed the tracking reference.'],
 ['Escalate with the useful details','If a delay exceeds the expected window or a status asks for action, contact support with the parcel ID, carrier, tracking number, destination and last scan. Attach a screenshot if the tracking page is unclear.']]},
 {slug:'returns-and-refunds',title:'CNShopper Returns and Refunds: What to Do After QC',keyword:'CNShopper return and refund',source:'returns',sections:[
 ['Check which stage the order is in','Before purchase, ask about cancellation promptly. If the seller already shipped, check the seller’s return conditions and the current location of the item. Timing and eligible refunds vary by order status.'],
 ['Send evidence before dispatch','Record the order ID, intended variant and QC photo. Explain the observed mismatch and say whether you want an exchange or a refund. Keep the item in the warehouse while the request is reviewed.'],
 ['Check the decision and costs','Ask whether domestic return postage or other charges apply, and where an eligible refund will be sent. International dispatch can make returns more difficult, so review the policy and the seller response first.']]},
 {slug:'cost-breakdown',title:'CNShopper Fees: Separate Item, Domestic and Overseas Costs',keyword:'CNShopper fees',source:'diy',sections:[
 ['Write down the seller costs','Record unit price, quantity and domestic delivery to the warehouse. Use the chosen variant’s quote. If buying from multiple sellers, check each order subtotal separately.'],
 ['Budget the overseas parcel','After inspection and packing, compare available shipping lines for the packed measurements. Add any applicable optional services and check destination-related charges before comparing your total across options.'],
 ['Compare on the same basis','Use one currency and keep the exchange rate date with your estimate. For example, calculate item subtotal and domestic delivery first, then add the parcel quote separately. This makes it easy to update your estimate if only the shipping line changes.']]},
];

export { official };
