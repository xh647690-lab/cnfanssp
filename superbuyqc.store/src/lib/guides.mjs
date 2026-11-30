const official = 'https://www.superbuy.com/en/';
const fees = 'https://login.superbuy.com/en/page/guide/feecomposition/';
const help = 'https://www.superbuy.com/en/page/help/';
const cn = 'https://www.cnfanssp.com/AllProducts/6667.html';
export const guides = [
  ['superbuy-spreadsheet','How to use a Superbuy spreadsheet','Find an item, verify its seller and move from the directory to the official order page.',[
    ['Start with the listing','Search CNFansSP by item type, such as Jersey, and open the product detail page. Record the original marketplace link alongside the name. Similar titles can refer to different sellers or variants. The catalog is a useful shortlist before opening the seller’s page.'],
    ['Verify the exact option','Match the seller, marketplace ID, photos and size chart. Note the desired size or color before opening Superbuy. Use the current seller and Superbuy screens to confirm what is available and what the item costs.'],
    ['Follow the order in Superbuy','After purchase, check the order in your Superbuy account. Review the warehouse inspection before choosing parcel delivery. Save the seller URL and order number together so you can find the right listing later.']
  ],[cn,official]],
  ['weidian-link','How to open a Weidian link in Superbuy','Use Jersey-60 to trace a CNFansSP entry back to its Weidian item.',[
    ['Keep both IDs','Jersey-60 lives at /AllProducts/6667.html on CNFansSP. Its Weidian seller URL ends with itemID=7632511460. Record both if you intend to revisit the directory and compare the original listing.'],
    ['Open the prefilled link','The Superbuy option on the CNFansSP detail page passes the original Weidian address to Superbuy. If you use Superbuy’s search instead, paste the full Weidian address. Compare the imported title and available options with the seller page.'],
    ['Review the result','If the listing opens without variants or with an unexpected price, go back to the seller link and check whether the listing changed. Use Superbuy’s support if the import is incomplete and follow any platform restrictions.']
  ],[cn,official]],
  ['qc-photos','How to review Superbuy QC photos','Use warehouse photos to check the specific item before releasing it for shipping.',[
    ['Identify your order','Open the purchased item in your account. Compare the warehouse images for that order with the size, color and quantity you selected. A seller gallery shows the advertised product, while warehouse QC photos show views of the item received.'],
    ['Check the details you care about','Look at the front and back, labels, selected color and any visible damage. For fit, prioritize a photo with a ruler or request the exact measurement you need. Ask for a specific view if the available angles do not show the detail clearly.'],
    ['Resolve discrepancies at the warehouse','Keep the images and order number together. Contact support from the order if the wrong variant arrived or a detail needs clarification. Review the available next steps before adding the item to an outbound parcel.']
  ],[official,help]],
  ['shipping-calculator','How to use the Superbuy shipping calculator','Compare routes using the same destination, weight and parcel dimensions.',[
    ['Start with consistent inputs','Open Shipping Calculator from Superbuy’s homepage. Enter the destination and your best estimate for the packed parcel. Use the same parcel size and weight when comparing multiple routes.'],
    ['Check the route details','Compare delivery estimates, tracking and restrictions alongside the price. Look for a route’s chargeable weight rule and any limits on parcel size. Repeat the estimate if you change packing or add another order.'],
    ['Treat the quote as an estimate','Record your inputs and the date. Review the packed dimensions and quote shown during parcel submission, then compare them to your estimate. Keep product and domestic freight costs separate so you can compare international delivery on the same basis.']
  ],[official,fees]],
  ['fees','Superbuy fees from checkout to delivery','Track item cost, domestic freight and international delivery as separate charges.',[
    ['List the purchase costs','Record the item price for the exact variant and quantity. Add any seller-to-warehouse freight displayed during checkout. Compare offers on this combined amount if the sellers charge different domestic freight.'],
    ['List the parcel costs','Once items are received, compare international quotes for the packed parcel. Include any options you choose at submission, such as extra packing. Verify any transaction or currency conversion amounts that apply to your own payment.'],
    ['Keep a running total','Write down what has already been paid and what remains estimated. Recalculate after adding or removing items or changing the route. Use Superbuy’s fee breakdown and the final order screen to reconcile the total before paying.']
  ],[fees,official]],
  ['warehouse-storage','Superbuy warehouse storage and consolidation','Track each item’s arrival date when combining orders into a single parcel.',[
    ['Track arrivals individually','Superbuy advertises 90 days of free warehouse storage. Check the date and remaining time shown for each item. Products from separate sellers can arrive days apart, so use the oldest item’s timeline when planning.'],
    ['Choose what travels together','Check each item’s QC and whether it qualifies for the same route. Compare a combined parcel against smaller shipments using estimated packed dimensions and the line’s limits.'],
    ['Review the final parcel','Confirm which warehouse items are selected before submission. Keep a separate list of items you leave behind and revisit their storage dates. Check the current storage policy and your account for any applicable fees or extensions.']
  ],[official,fees]],
  ['volumetric-weight','Superbuy volumetric weight and parcel size','Understand how parcel dimensions can change the shipping quote.',[
    ['Record packed dimensions','Actual weight comes from the scale. Volumetric weight uses the parcel’s outer dimensions, so a light but bulky parcel can receive a higher quote on some lines. Use the packed box dimensions rather than the size of an individual item.'],
    ['Read the rule for each line','When a route applies volumetric pricing, use its divisor and units. For example, a 40 × 30 × 20 cm box gives 4 kg when the divisor is 6,000. This calculation illustrates the method. Check the actual route for the divisor, rounding and billing rule.'],
    ['Compare packing choices','If a box adds bulk, compare quotes with different packing options. Retain any packaging needed to protect the item and check the final dimensions before confirming shipment.']
  ],[official,fees]],
  ['returns','Superbuy returns and exchanges before shipping','Check the seller’s policy and contact support while the item is still at the warehouse.',[
    ['Check eligibility first','Open the seller listing and the Superbuy order to review the return conditions. Eligibility can depend on the marketplace seller, the order status, item type and reason for return. Check the options displayed in your account.'],
    ['Gather the order evidence','Keep the order number, selected variant and relevant warehouse photos. Describe what differs from the order and state whether you want a return, exchange or clarification. Use the official order support channel.'],
    ['Confirm deadlines and costs','Ask which deadline applies and whether domestic return freight or other charges apply. Check the status of your request before submitting the item in an international parcel.']
  ],[official,help]],
  ['diy-order','When to use Superbuy DIY Orders','Gather the information needed when the official product importer cannot read a listing.',[
    ['Try the original seller link','Open the full marketplace listing and confirm it is accessible. Paste its link into Superbuy search and compare any imported choices with the seller’s variant selector.'],
    ['Prepare the manual request','If import fails, the official DIY Orders form can take the product link and details. Gather the item name, price, size, color and quantity from the seller page. Refer to the seller’s exact option names so the buyer can identify the selection.'],
    ['Resolve missing information','If the seller price or stock is unclear, ask Superbuy support before submitting. Follow the platform’s eligibility and shipping restrictions, and check the confirmed order details before payment.']
  ],['https://www.superbuy.com/en/page/buy/selfservice/',official]],
  ['tracking','How to track a Superbuy parcel','Know when to look for an item order update and when to look for carrier scans.',[
    ['Identify the stage','While the seller is sending goods to the warehouse, review the item order. After you submit an outbound shipment, use the parcel record. Save both references if the parcel contains several orders.'],
    ['Check carrier scans','Copy the international tracking number from the parcel record and compare Superbuy’s update with the carrier’s page. Note the last event and date if the shipment is handed off between carriers.'],
    ['Escalate with the useful details','If you need help, include the parcel number, carrier tracking number and last scan when contacting Superbuy. Check the route’s estimate and any delivery instructions in the parcel record.']
  ],[official,help]]
];

export const faq = [
  ['What is a Superbuy spreadsheet?','A catalog of marketplace listings to browse before ordering through Superbuy.'],
  ['How do I start a Superbuy order?','Open the official Superbuy page and paste the original seller link, or use the Superbuy link on the CNFansSP detail page.'],
  ['Where can I register?','Open Superbuy’s homepage and choose Sign up.'],
  ['Where does catalog search go?','It opens CNFansSP search results for your phrase.'],
  ['Where do category buttons go?','Each category opens its matching CNFansSP page.'],
  ['What is the Weidian ID for Jersey-60?','Its seller item ID is 7632511460. CNFansSP uses 6667 in its own detail URL.'],
  ['Can I paste a Weidian link?','Paste the complete seller URL into the Superbuy search field.'],
  ['What if the product fails to load?','Check the seller link first. Use Superbuy support or its DIY order feature if details cannot be imported.'],
  ['Where should I verify size?','Use the seller’s size chart for the exact listing, then confirm the selected option at checkout.'],
  ['Where should I verify price?','Confirm the current item price and domestic delivery in Superbuy before submitting the order.'],
  ['When are warehouse QC photos available?','Check the item in your Superbuy account after it arrives and is inspected.'],
  ['How do seller photos differ from QC photos?','Seller photos present the listing. Warehouse photos show the item that arrived for your order.'],
  ['Can I request a specific measurement?','Check the available inspection options or ask support for the exact measurement you need.'],
  ['How long is free storage?','Superbuy advertises 90 days of free warehouse storage. Check the remaining time in your account.'],
  ['Can I ship multiple orders together?','Select eligible items already in the warehouse when creating a parcel.'],
  ['How can I estimate shipping?','Enter your destination and estimated packed weight and dimensions in the official shipping calculator.'],
  ['What is volumetric weight?','A weight value calculated from parcel volume using the shipping line’s rules.'],
  ['Why did my shipping estimate change?','Packed dimensions, actual weight, route and selected services can change the quote.'],
  ['Where can I track an international parcel?','Open the parcel record in your Superbuy account and follow its tracking number.'],
  ['Can I return an item at the warehouse?','Check the seller and Superbuy terms for your order. Contact support before shipping the item out.'],
  ['What should I save before requesting an exchange?','Save the order number, selected option and relevant warehouse photos.'],
  ['Where do I check shipping restrictions?','Review Superbuy’s mail restrictions and the rules for the specific route.'],
  ['What is a DIY order?','Superbuy’s manual order form for supplying the original product URL and item details.'],
  ['Can I use this catalog to pay for an order?','Payments and order management take place in your Superbuy account.']
];
