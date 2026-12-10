const official = 'https://cnshopper.com';
const ordering = 'https://blog.cnshopper.com/how-to-order/';
const shipping = official + '/shopping-guide/shipping-guide';
const warehouse = 'https://m.cnshopper.com/legal/warehouse-and-storage-policy';
const payments = official + '/support/top-up-and-payment';
const returns = official + '/support/after-sales-and-returns';
export const faq = [
 ['What is the CNShopper spreadsheet?', 'It is a browsable catalogue of CNFansSP listings. Use it to find a source listing, then review current options in CNShopper.'],
 ['How do I search the spreadsheet?', 'Enter a product name, item ID or category keyword. The search box opens CNFansSP results for your query.'],
 ['Where do category links lead?', 'Each category links to its corresponding CNFansSP directory, where you can browse the full selection.'],
 ['Where do the product photos come from?', 'Catalogue photos load from CNFansSP. Check the item in your order when the warehouse provides inspection photos.'],
 ['What is product ID 7632511460?', 'It is the Weidian ID for Jersey-60. The CNFansSP detail page is numbered 6667.'],
 ['How do I register for CNShopper?', 'Use Register in the site header to reach the CNShopper registration entry.'],
 ['Can I use a Weidian link?', 'Yes. Paste the complete original Weidian product URL into CNShopper search and verify the result.'],
 ['Can I order from Taobao?', 'CNShopper supports Taobao product links. Check that the seller and selected variant match before ordering.'],
 ['Can I order from 1688?', 'CNShopper supports 1688 product links. Review the seller’s unit price and any minimum order quantity.'],
 ['What if the product link does not import?', 'Open the source listing. If it still works, try the full URL or submit it through CNShopper’s DIY order entry.'],
 ['How do I choose the right size?', 'Compare the seller’s measurements with a garment you own, then confirm the size on the order.'],
 ['What is a QC photo?', 'It is a warehouse inspection image of the received item. Review the visible details before submitting a parcel.'],
 ['Where can I ask about a QC discrepancy?', 'Contact CNShopper with the order number, the chosen variant and the image that shows the discrepancy.'],
 ['When is international postage paid?', 'International shipping is paid separately after warehouse arrival and parcel details are available.'],
 ['How can I estimate shipping?', 'Enter your destination and estimated parcel weight in the CNShopper shipping calculator, then compare the final quote after packing.'],
 ['What is volumetric weight?', 'It is a shipment weight derived from box dimensions. Check the shipping line’s billing rules for your parcel.'],
 ['Can I combine multiple orders?', 'CNShopper offers parcel consolidation. Compare the packed quote against separate parcels before choosing.'],
 ['How do I check the storage deadline?', 'Review each item in your warehouse and confirm the applicable storage terms before leaving it there.'],
 ['How do I track my parcel?', 'Once a tracking number is available, use the parcel record or the listed carrier’s tracking page.'],
 ['Can I request a return after QC?', 'Contact support before parcel submission. Eligibility can depend on the seller, item and order status.'],
 ['Can I edit a submitted parcel?', 'Contact support promptly. Changes can be limited once the warehouse has started packing or dispatched it.'],
 ['What should I send to support?', 'Include the relevant order or parcel number, source link, issue description and any screenshots that show the problem.']
];
export const guides = [
 {slug:'spreadsheet', title:'CNShopper spreadsheet: find the original listing', source:ordering, sections:[
 ['Start with a precise search','Search by product type and a useful qualifier, such as jersey and team name. If the query returns few results, remove the qualifier and use the relevant category. A product card opens the full CNFansSP detail.'],
 ['Match the marketplace and item ID','Jersey-60 demonstrates the two identifiers you may see. The CNFansSP route ends in 6667.html, while Weidian uses item ID 7632511460. Copy the marketplace link from the detail page when importing the listing.'],
 ['Compare the selected option','Before placing an order, match the seller, item number, size and color in CNShopper. A catalogue image can represent several variants. Check the current price for the one you actually selected.']]},
 {slug:'weidian-links', title:'How to open Weidian links in CNShopper',source:ordering,sections:[
 ['Copy the seller link','From the CNFansSP detail, open the original Weidian listing and copy its full address. Keep the itemID parameter, which identifies the listing. An image URL or a catalogue page number does not identify the seller’s item.'],
 ['Paste it into CNShopper','Use the search box that accepts marketplace links. For Jersey-60, compare the imported listing to Weidian item 7632511460. Review the variant labels before adding the item to your cart.'],
 ['Recover a failed import','First check whether the original listing opens. If it does, retry with the complete seller URL. If the platform still cannot resolve the variant, ask support or use the DIY order entry with the link and exact option notes.']]},
 {slug:'taobao-1688',title:'Buying from Taobao and 1688 with CNShopper',source:ordering,sections:[
 ['Keep the original marketplace','Taobao and 1688 both use product links, but seller terms and available options vary by listing. Import the original URL into CNShopper and compare the result with the seller page.'],
 ['Check the price at your quantity','Look at the unit price for the exact variation. Where a listing shows quantity tiers or a minimum purchase, make sure the selected quantity meets the seller’s terms. Check the domestic delivery amount at checkout.'],
 ['Write notes the agent can act on','Record the selected color, size, quantity and any option text from the seller. If a variant has a picture, pair the written description with the listing rather than relying on a general instruction such as “the one shown.”']]},
 {slug:'first-order',title:'How to place your first CNShopper order',source:ordering,sections:[
 ['Confirm what the seller will send','Sign in, import a marketplace link and choose one exact variant. Check the unit count and domestic postage. If the seller uses a measurement chart, compare it with an item you already own.'],
 ['Review the warehouse intake','After the seller ships to the warehouse, open the order’s intake record. Compare the received item and visible options with your order. Raise a mismatch before submitting the parcel.'],
 ['Create the international parcel','Select the items and check the delivery address, packing options and eligible routes. Compare the final shipping charge and tracking terms before paying. Keep the order and parcel references for support.']]},
 {slug:'qc-photos',title:'CNShopper QC photos: what to check before shipping',source:warehouse,sections:[
 ['Start with order identity','Open the QC images from your own warehouse order and match the order number and selected variation. Check how many units were expected and whether the pictures cover the areas you care about.'],
 ['Compare visible details','For clothing, examine color, stitching and any photographed measurements. For accessories, check pieces, closures and obvious damage. If size matters and the image lacks a scale, ask support what measurement options are available.'],
 ['Document discrepancies before packing','Save the relevant photo, order number and selected option. Describe exactly what differs, then ask support about the seller’s available remedy before approving international shipment. An image alone cannot confirm material composition or fit.']]},
 {slug:'shipping-calculator',title:'How to use the CNShopper shipping calculator',source:shipping,sections:[
 ['Start with a plausible parcel','Enter the destination and an estimated packed weight. Include packaging in your estimate if possible, and record dimensions when the tool requests them. Compare routes under the same destination and parcel assumptions.'],
 ['Check the billing weight','Some routes take box dimensions into account. A bulky light parcel can therefore cost more than its scale weight suggests. Review each route’s packing, weight and dimension limits.'],
 ['Replace estimates with the warehouse quote','Once the parcel is prepared, compare the actual size and weight against your estimate. Review delivery range, tracking and any route restrictions alongside cost. Use the current parcel quote to make the final choice.']]},
 {slug:'consolidation',title:'CNShopper parcel consolidation and warehouse storage',source:warehouse,sections:[
 ['Check the last item and the earliest deadline','Open the warehouse order list and note which items have arrived, which still need QC review and which storage deadline comes first. This helps decide whether to await another order.'],
 ['Compare one box against two','Combining orders reduces the number of parcels, but packed dimensions and route availability can change. Compare the quotes for a combined parcel and separate shipments when the tools allow it.'],
 ['Confirm the parcel contents','Before submission verify every selected item, the address and the packing options. Keep the parcel number. Once packing is underway, changes may be limited, so resolve item issues first.']]},
 {slug:'payments',title:'CNShopper payments: product cost and shipping',source:payments,sections:[
 ['Identify the charges at each step','The product order covers the seller purchase and applicable domestic charges shown during ordering. The later parcel payment covers the international shipment. Compare the order total and parcel total separately.'],
 ['Check the available payment methods','The methods and currency available to you can vary at checkout. Review the displayed total and any conversion or provider charges before confirming. If using wallet balance, confirm the amount credited after a top-up.'],
 ['Check status before retrying','If the payment screen closes unexpectedly, review the order status and transaction history. If a charge appears without an updated status, contact support with the transaction reference and amount before paying again.']]},
 {slug:'tracking',title:'How to track a CNShopper parcel',source:official+'/support/delivery-and-customs',sections:[
 ['Find the international parcel record','Use the parcel number in your account to find the route, carrier and tracking identifier. A seller’s domestic tracking number only covers transport to the warehouse.'],
 ['Read the latest carrier event','Look at the time and location of the last scan. A created label can appear before carrier collection. Compare later scans against the estimated delivery window and note any message requesting action.'],
 ['Escalate with the right details','If tracking shows an address issue or remains stalled beyond the expected range, gather the parcel number, tracking ID, carrier and last scan. Share those with support so they can identify the specific shipment.']]},
 {slug:'returns',title:'CNShopper returns and exchanges after warehouse QC',source:returns,sections:[
 ['Act while the item is in the warehouse','If you see a wrong size, color or visible damage in QC, open the order and note the original selection. Contact support with the order number and photos before submitting it for international shipping.'],
 ['Ask which remedies are available','Check whether the seller accepts return or exchange for the item, the deadline, and which domestic postage or other charges apply. Ask what happens to the original order and when any replacement can be checked.'],
 ['Keep the parcel separate while waiting','Leave the affected item out of a new parcel until the request is resolved. If the parcel is already submitted, provide the parcel number too so support can check whether warehouse processing can still be changed.']]}
];
