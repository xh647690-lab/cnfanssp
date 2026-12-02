export const faq = [
 ['What is a LoveGoBuy spreadsheet?', 'It is a directory for discovering seller listings. This preview uses CNFansSP for the catalog and links out to LoveGoBuy for assisted buying.'],
 ['How do I search the spreadsheet?', 'Enter a product name such as Jersey and submit the search. Results open on CNFansSP.'],
 ['Where do category links go?', 'Each category opens its corresponding CNFansSP listing page.'],
 ['Where do product cards go?', 'Product names and images link to the individual listing on CNFansSP.'],
 ['Which number identifies Jersey-60?', '7632511460 is its Weidian item ID. CNFansSP stores it on detail page 6667.'],
 ['How do I register for LoveGoBuy?', 'Open the official homepage and use its registration control.'],
 ['How do I import a Weidian product?', 'Copy the complete seller URL and paste it into the official LoveGoBuy search box.'],
 ['Can I import Taobao and 1688 links?', 'LoveGoBuy lists both as supported sources. Paste a complete item URL and verify what loads.'],
 ['What if a shopping-agent link fails?', 'Open the original marketplace link from CNFansSP and try importing it directly.'],
 ['Where can I see the current price?', 'Check the selected variant on the seller or agent page before paying.'],
 ['Why can the price change when I select a variant?', 'A listing may group multiple options with different prices. Compare the amount after selecting the size and color.'],
 ['How do I choose a jersey size?', 'Compare the seller chart against a garment you own and check whether it shows garment or body measurements.'],
 ['What are QC photos?', 'They are warehouse inspection photos of an item. Use them to check visible details before shipping.'],
 ['How do I know whether a picture is a QC photo?', 'Check its source label. A seller listing image shows the advertised item and may differ from the delivered unit.'],
 ['Can I rely on an older QC photo?', 'Use it as a reference and check the size, color and batch. Review your own warehouse photos when they are available.'],
 ['How do I estimate international shipping?', 'Check the agent’s estimate for the destination and packed parcel weight and dimensions. Compare available routes.'],
 ['What is volumetric weight?', 'It is a carrier’s size-based weight calculation. Check which divisor and billing rule apply to your route.'],
 ['What is parcel consolidation?', 'It means combining eligible warehouse items into one shipment. Compare the packed quote with separate parcels.'],
 ['How do I track a parcel?', 'Use the tracking number and carrier shown on the shipped parcel record. Follow carrier updates if the parcel changes hands.'],
 ['What if there is a defect in warehouse QC?', 'Record the issue with photos, confirm the return deadline and contact the agent before shipping the parcel.'],
 ['Is there one return policy for every item?', 'Check the seller and agent terms for your order. Eligibility, deadlines and fees can depend on the item and its status.'],
 ['Are coupons included in these links?', 'The preview uses links without an invite code. Review any offer and its conditions directly on LoveGoBuy.'],
] as const;

const main = 'https://www.cnfanssp.com';
const official = 'https://www.lovegobuy.com/';
const buying = 'https://lovegobuyfindsheet.com/guide/how-to-buy/';
const help = 'https://lovegobuyfindsheet.com/faq/';
const converter = 'https://www.lovegobuyfinder.com/link-converter/';
const sheet = 'https://lovegobuysheet.org/guide.html';

export const guides = [
 {
 slug:'how-to-buy', title:'How to Buy on LoveGoBuy', intro:'Follow a Weidian listing from CNFansSP to a warehouse order.',
 sections:[
 ['Start from the original listing','Search CNFansSP for Jersey and open Jersey-60. The detail page links to the Weidian seller. Open that page to check the current listing, the variant names and the seller’s size chart. Save the seller URL alongside the option you want.'],
 ['Import and check the order','Paste the seller URL into the official LoveGoBuy search. Confirm the item and select the variant in the imported result. Review each visible amount, including domestic delivery if listed. If the item cannot be imported, check whether the seller link still opens before trying another listing.'],
 ['Review before international dispatch','When warehouse photos are available, compare the received item with the selected option. Check parcel routes and their cost before submitting shipment. Keep the seller link and parcel tracking number in your order notes.']
 ], sources:[main+'/AllProducts/6667.html',official,buying]
 },
 {
 slug:'weidian-links', title:'Weidian to LoveGoBuy Link Guide', intro:'Match a marketplace listing to its LoveGoBuy product URL.',
 sections:[
 ['Read the seller URL','Weidian item pages commonly include an itemID query parameter. For Jersey-60 it is 7632511460. Save the entire seller URL if it includes information you may need for support.'],
 ['Match the marketplace and item ID','A LoveGoBuy product link uses the product route, an id parameter and a marketplace tag. CNFansSP’s LoveGoBuy link for Jersey-60 uses id=7632511460 and shop_type=weidian. The CNFansSP detail URL ends in 6667.html because it identifies a catalog record.'],
 ['Resolve redirects and missing items','Open the seller page and compare the product before ordering. A correct link format alone cannot confirm stock or that the agent can import the item. Try pasting the seller URL into LoveGoBuy directly if the product page fails.']
 ], sources:[main+'/AllProducts/6667.html',converter]
 },
 {
 slug:'qc-photos', title:'LoveGoBuy QC Photos Checklist', intro:'Inspect the warehouse photos before submitting a parcel.',
 sections:[
 ['Identify the photos','Start with photos tied to your warehouse order. A seller gallery illustrates the offer, and earlier QC may show a different size or batch. Check which photos are attached to your item before drawing conclusions.'],
 ['Compare features with the order','Check the label, selected color, seams and any visible flaws. For printed clothing, compare placement across front and back views. If the size matters and a photo lacks scale, ask whether a measurement photo is available.'],
 ['Document discrepancies','Save the relevant image and describe the exact issue, such as a different label size. Check the item’s return window before submitting the parcel. Ask support which options are available for that order.']
 ], sources:[official,'https://lovegobuyfindsheet.com/']
 },
 {
 slug:'shipping-calculator', title:'LoveGoBuy Shipping Calculator Guide', intro:'Compare parcel quotes using the same address and package assumptions.',
 sections:[
 ['Prepare the inputs','Use the destination country and postal code where the estimator requests them. Enter the packed parcel weight and dimensions if available. Before warehouse packing, estimate a range to account for boxes and protective material.'],
 ['Compare like-for-like quotes','Record route, estimated cost and transit window for the same parcel. Check carrier size limits and route-specific restrictions. Treat the estimate as a planning figure until the warehouse shows the final parcel details.'],
 ['Review the payable amount','Open the final shipping quote before submitting the parcel. Compare any selectable extras and applicable discounts with the original estimate. Save the final quote with the date and route.']
 ], sources:[help,official]
 },
 {
 slug:'volumetric-weight', title:'Actual vs Volumetric Shipping Weight', intro:'Understand why a large, light box can cost more to ship.',
 sections:[
 ['Record the outer dimensions','Measure the longest exterior sides of the finished parcel. Use the packed box measurements, including any protrusions the carrier counts. Record the actual scale weight separately.'],
 ['Apply the selected route’s rule','A common size-based calculation divides length × width × height by a route-specific divisor. Confirm the required units and divisor before calculating. A route may bill whichever weight is greater or apply its own rounding and thresholds.'],
 ['Example calculation','With a hypothetical divisor of 5,000 and a 40 × 30 × 25 cm box, volumetric weight is 6 kg. If it weighs 4 kg on a scale, a greater-of rule would begin with 6 kg before any rounding. Use the actual route rule for your quote.']
 ], sources:[help]
 },
 {
 slug:'parcel-consolidation', title:'LoveGoBuy Parcel Consolidation Guide', intro:'Decide when to combine warehouse items and when to split shipments.',
 sections:[
 ['List items that can ship together','Check which orders have arrived and which are awaiting inspection or a seller resolution. Group the items you plan to send and note anything with special packaging requirements.'],
 ['Compare combined and separate quotes','Estimate the combined parcel using its packed dimensions, then compare against two plausible smaller parcels. Check route limits, weight increments and how protective packaging affects each estimate.'],
 ['Check the final packing details','Review the order list in each parcel before paying. Confirm the route accepts the combined contents. Keep each parcel reference so it is easy to match tracking updates to its items.']
 ], sources:[help,official]
 },
 {
 slug:'parcel-tracking', title:'How to Track a LoveGoBuy Parcel', intro:'Follow the international shipment from the warehouse to local delivery.',
 sections:[
 ['Find the parcel record','Open the parcel in your LoveGoBuy account and record its tracking number and carrier. A marketplace order number refers to the purchase and may not identify the international shipment.'],
 ['Read the latest carrier scan','Check the date and location of the last event. If a local carrier takes over, see whether the shipment record provides a second number. Compare both histories before interpreting a gap.'],
 ['Prepare a support request','If the parcel is outside the estimated window, provide the parcel reference, route and last tracking event. Keep the order and shipping records available if support asks you to confirm the contents.']
 ], sources:[help,official]
 },
 {
 slug:'returns', title:'LoveGoBuy Warehouse Returns and Exchanges', intro:'Check the options for an incorrect item before international dispatch.',
 sections:[
 ['Check the order and timing','Compare the warehouse label and photos with your selected size, color and seller listing. Record the warehouse arrival date and check the current deadline and eligibility in your account.'],
 ['Send a precise description','Describe the discrepancy with a photo and the requested resolution. Include the order number and variant details. Ask whether the seller accepts a return or exchange and whether the return shipment carries a fee.'],
 ['Review the outcome before packing','Follow the order’s support record for the seller response. Confirm the item’s status and any refund or replacement details before including it in an international parcel.']
 ], sources:[help,official]
 },
 {
 slug:'spreadsheet-search', title:'How to Search the LoveGoBuy Spreadsheet', intro:'Find the right CNFansSP record by category, name and marketplace ID.',
 sections:[
 ['Begin with a product type','Try a short English term such as Jersey. The preview sends your search to CNFansSP. Use the main catalog’s category pages when several names refer to similar products.'],
 ['Open the details and compare variants','Select a result and identify the original seller link. Compare the photo, title and variant descriptions against the seller page. If the products look alike, use the marketplace ID to tell the listings apart.'],
 ['Keep a repeatable reference','Save the CNFansSP URL for navigating back to the listing and the seller URL for importing into LoveGoBuy. If a listed item is no longer offered, use those references to distinguish it from any replacement you find.']
 ], sources:[main+'/AllProducts/','https://www.cnfanssp.com/search.html?channelid=2&keywords=Jersey',sheet]
 },
 {
 slug:'taobao-1688', title:'Taobao and 1688 Links on LoveGoBuy', intro:'Compare marketplace variants and quantity rules before you import.',
 sections:[
 ['Use the actual product page','Copy the seller’s item link instead of a shop homepage or a search result. Look for the listing ID and the correct storefront. Open the link once to verify it points to the item you intend to buy.'],
 ['Compare quantity and variant requirements','A 1688 offer can show tiered pricing or a minimum order. Read the quantity and option details for the selection you want. Check whether the price represents one unit, a bundle or a starting tier.'],
 ['Confirm what LoveGoBuy imports','Paste the full seller link into the official search. Compare the imported variant, quantity and listed price with the seller page. Ask for clarification if the agent’s result does not show an option you can match.']
 ], sources:[official,converter,sheet]
 }
];
