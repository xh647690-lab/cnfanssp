const product = ['CNFansSP · Jersey-60', 'https://www.cnfanssp.com/AllProducts/6667.html'];
const agent = ['Oopbuy · product and purchasing guide', 'https://oopbuy.com/product/weidian/7632511460?inviteCode=U68CWQBN5'];
const official = ['Oopbuy official site', 'https://oopbuy.com/'];
const signup = ['Oopbuy registration', 'https://oopbuy.com/register'];
const spreadsheet = ['RepTips · Oopbuy spreadsheet guide', 'https://rep.tips/spreadsheet/oopbuy'];
const shipping = ['W2CFind · Oopbuy QC and shipping overview', 'https://www.w2cfind.com/spreadsheet/oopbuy'];

export const articles = [
  ['oopbuy-spreadsheet', 'How to use an Oopbuy spreadsheet', [
    ['Start with the source catalog', 'Use the search box for a name like Jersey, or open a category if you are comparing several items. Both routes go to CNFansSP. Open an item to see its source marketplace, listing image and marketplace ID. Keep the original listing URL if you want to revisit it later.'],
    ['Compare the listings before choosing', 'When two cards look similar, compare the original marketplace links, seller, size chart and available options. A catalog picture can appear on several listings, so use the seller page to check what the selected variant actually includes.'],
    ['Continue to Oopbuy', 'Use the Oopbuy purchase link from the CNFansSP detail page. In the agent’s item page, compare the imported item and variant against the seller listing. Review the product amount and domestic delivery before placing the order, then check international shipping separately when preparing a parcel.']
  ], [product, spreadsheet, agent]],
  ['oopbuy-weidian-link', 'Oopbuy Weidian links and product IDs', [
    ['Read the marketplace ID', 'A Weidian seller URL identifies the listing with itemID. On the Jersey-60 example, that value is 7632511460. CNFansSP indexes the same item on its own detail page numbered 6667. Save the complete seller URL together with the item ID so the marketplace stays clear.'],
    ['Check the agent link', 'The purchase link provided by CNFansSP opens Oopbuy’s Weidian product route for 7632511460. The inviteCode value belongs to referral tracking. Verify the seller and variant on the imported page before using it.'],
    ['Recover a failed import', 'Open the original Weidian listing from CNFansSP. If it still shows the intended product, try pasting the complete seller URL into Oopbuy search. If the agent still cannot import the item, retain the seller URL and ask Oopbuy support about the listing.']
  ], [product, agent]],
  ['oopbuy-qc-photos', 'How to review Oopbuy QC photos', [
    ['Know which images you are looking at', 'The CNFansSP product card gives you the catalog images associated with the listing. Once your item reaches the agent warehouse, review any inspection photos available for that order. The order record ties those photos to the specific unit received.'],
    ['Inspect the details that matter', 'Compare the visible size tag, color and included accessories against your selected variant. For a jersey, check both sides, any print or name customization, and the size label. If measurements appear in a photo, check the starting point and units before comparing them with the size chart.'],
    ['Resolve discrepancies before shipping', 'Save the order reference and identify the photo and feature in question. Ask support whether another view is available, or whether the seller will accept a return or exchange. Review any costs and deadlines shown for your order before deciding.']
  ], [agent, shipping]],
  ['oopbuy-shipping-calculator', 'How to estimate Oopbuy shipping costs', [
    ['Collect comparable inputs', 'Start with destination, packed dimensions, total warehouse weight and the type of goods in the parcel. A product’s individual weight can differ from the final parcel weight after packaging or consolidation. Update the estimate when actual measurements are available.'],
    ['Compare eligible lines', 'Use the same parcel inputs when comparing options. Check each line’s chargeable weight, estimated transit window and restrictions. If a line uses dimensional weight, a bulky lightweight shipment can cost more than its scale weight suggests.'],
    ['Review the final parcel quote', 'Compare the calculator estimate with the price shown when submitting the parcel. Packaging services, current rates and applicable discounts can change the total. Keep the item cost and international delivery cost separate in your budget.']
  ], [agent, shipping]],
  ['oopbuy-sign-up', 'How to register for Oopbuy', [
    ['Open the official form', 'Use the Oopbuy registration link and check the domain before entering account details. The email registration form has fields for email, password, password confirmation and a verification code. Follow the password rules displayed on the form.'],
    ['Complete the verification', 'Request the verification email and enter the code in the official form. If the message is delayed, confirm the address and check spam before requesting another code. The invitation field is optional on the registration form.'],
    ['Find your listing again', 'After signing in, reopen your CNFansSP detail page and follow its Oopbuy link or paste the original marketplace URL into Oopbuy search. Check the item and variant before entering order or payment information.']
  ], [signup, product]],
  ['oopbuy-taobao-1688', 'Buying Taobao and 1688 listings through Oopbuy', [
    ['Identify the marketplace first', 'Read the seller domain before copying a link. Taobao and 1688 are separate marketplaces, so use the full URL instead of relying on a numeric ID. Open the listing through Oopbuy and compare the imported title and options with the seller page.'],
    ['Check units and options', 'Look at the unit for sale, the minimum quantity and how the price changes with quantity. If the imported label is shorter than the original, compare color and size names against the seller page before choosing.'],
    ['Prepare a clear request', 'If the import leaves out a needed variant, keep the seller link and the exact option name. Check the official site’s current manual order or support options before you order. Include measurements or customization details where they matter.']
  ], [official, ['Oopbuy · 1688 route example','https://oopbuy.com/pages/goods/details?channel=1688&id=940284021235']]],
  ['oopbuy-product-link-not-working', 'What to check when an Oopbuy product link fails', [
    ['Check the original listing', 'Return to the CNFansSP detail page and use its marketplace link. If the seller page is unavailable or has changed, search CNFansSP for another listing and verify it separately. Avoid assuming that the same image indicates the same item.'],
    ['Retry with the full URL', 'When the seller listing is available, copy the full link and paste it into Oopbuy search. Compare the domain and item ID before retrying so the agent loads the right marketplace.'],
    ['Keep the evidence for support', 'If the import still fails, note the seller URL, the variant and the error text. Contact Oopbuy support through the official site for current availability or purchase eligibility. Choose another eligible listing if the agent cannot process it.']
  ], [product, agent, official]],
  ['oopbuy-size-guide', 'How to check sizing before ordering on Oopbuy', [
    ['Find the chart for the chosen listing', 'Use the seller chart for the actual item and variant. Verify the units and whether a number describes a flat width or the full circumference. An identical letter size across two seller listings can have different measurements.'],
    ['Compare with a garment you own', 'Lay a similar garment flat and measure at the same points as the seller chart. For jerseys, prioritize chest width and body length. If one chart uses circumference and the other uses flat width, convert them consistently before comparing.'],
    ['Recheck before dispatch', 'Confirm the size option selected in Oopbuy before paying. When warehouse photos are available, compare the visible label with the variant. Ask support about available measurement photos when the pictured details are unclear.']
  ], [product, agent]],
  ['oopbuy-warehouse-parcel', 'From Oopbuy warehouse receipt to parcel dispatch', [
    ['Follow the two shipping stages', 'First the seller sends the goods to the agent’s warehouse. After the items arrive, prepare an international parcel in the agent account. Seller dispatch and international parcel dispatch have separate timelines.'],
    ['Review each received item', 'Match order references to the warehouse inventory. Check the inspection photos and resolve any size, condition or quantity concern before selecting items for the parcel. If you plan to combine orders, review each item’s current warehouse status.'],
    ['Confirm parcel options', 'Check your address, packing options and eligible shipping lines. Compare the final packed quote and keep the parcel reference once dispatched so you can track the correct shipment.']
  ], [agent, shipping]],
  ['oopbuy-order-cost', 'What makes up the total cost of an Oopbuy order?', [
    ['Start with merchandise and domestic delivery', 'Read the current seller price for the selected variant and compare it with the amount on the agent’s purchase page. The displayed catalog price is a reference. Check quantity and any seller-to-warehouse delivery cost separately.'],
    ['Budget for the parcel', 'International shipping is assessed when preparing the parcel. Review available lines, measured weight, dimensions and any selected packaging services before paying. Check discounts against the actual checkout conditions.'],
    ['Keep both stages in your budget', 'Record the amount paid for the items and the amount paid for the parcel. Check the currency and applicable payment or delivery charges before comparing two orders. Separate the estimated total from the final receipts so you can see where costs changed.']
  ], [product, agent, shipping]]
].map(([slug, title, sections, sources]) => ({ slug, title, sections, sources }));

export const faq = [
  ['Where do Oopbuy product links come from?', 'The links for items shown here come from the corresponding CNFansSP detail pages. Open the product card to see the source listing and the Oopbuy option.'],
  ['Can I search CNFansSP by product name?', 'Yes. Enter a product name in the search box. It opens the main site’s results, where you can refine the term.'],
  ['What is the Weidian ID for Jersey-60?', 'Its Weidian listing uses 7632511460. Its CNFansSP catalog detail page is numbered 6667.'],
  ['What is an Oopbuy spreadsheet?', 'It is a directory for finding product listings and opening them through the Oopbuy shopping agent.'],
  ['Where do I register for Oopbuy?', 'Use Register in the navigation to open the official Oopbuy registration form.'],
  ['Is an invitation code required to register?', 'The official email registration form marks the invitation code as optional.'],
  ['Where do category links go?', 'Each category opens the corresponding category on CNFansSP.'],
  ['Can I paste a marketplace link into Oopbuy?', 'Use Oopbuy search to open the full seller URL, then compare the imported item against the seller page.'],
  ['What if a seller link is unavailable?', 'Check the original listing from CNFansSP. If it no longer shows the item, search for another listing and verify it independently.'],
  ['Can I order Taobao or 1688 products?', 'Oopbuy supports listings from these marketplaces. Check the availability and import results for the specific item.'],
  ['Where do warehouse QC photos appear?', 'Check the corresponding received item in your Oopbuy warehouse account for available inspection photos.'],
  ['What can I check in a QC photo?', 'Compare the visible label, color, quantity and features with your order. Ask support about other views if necessary.'],
  ['Can QC show how a jersey fits?', 'Review the size chart and available measurements. Compare them with a garment you already own.'],
  ['Why is the checkout price different?', 'The seller’s price, quantity, variant and domestic shipping can change the checkout amount.'],
  ['When is international shipping quoted?', 'Use an estimate for planning and check the current amount when creating your parcel.'],
  ['What affects a shipping estimate?', 'Destination, eligible shipping line, packed dimensions, chargeable weight and packing choices can affect the amount.'],
  ['Can I combine warehouse items?', 'If the items are eligible, select them together when preparing a parcel and confirm the resulting quote.'],
  ['What does warehouse received mean?', 'The agent has received the item from the seller. Check its inspection and parcel status in your account.'],
  ['What if the imported size is unclear?', 'Compare it with the original seller option and size chart. Contact support if the mapping is ambiguous.'],
  ['Can I request a return or exchange?', 'Ask support through the order record and check current seller eligibility, deadlines and costs before dispatch.'],
  ['Who handles ordering and delivery?', 'Oopbuy handles the assisted order and parcel workflow. CNFansSP supplies the listings shown here.'],
  ['Why is the product name still in English?', 'The language selector changes the interface. Product names stay as supplied by CNFansSP.']
];
