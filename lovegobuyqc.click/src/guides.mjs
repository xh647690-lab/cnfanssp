const official = 'https://www.lovegobuy.com/article/index?article_id=';
const order = official + '10003';
const qc = 'https://lovegobuy.com/articles/lovegobuy-quality-check-guide-how-to-inspect-your-items-before-shipping/';
const shipping = 'https://m.lovegobuy.com/shipping/estimation/index';
const costs = official + '10019';
const storage = 'https://lovegobuy.com/article/index?article_id=10075';
const returns = official + '10041';
const catalog = 'https://www.cnfanssp.com/AllProducts/';
const sample = catalog + '6667.html';
export const guides = [
 ['spreadsheet', 'How to use the LoveGoBuy spreadsheet', 'Search CNFansSP, shortlist a listing and verify the seller before opening the agent.', [
 ['Start with a specific search','Search for the item type plus one useful detail: “jersey” is broad, while a team, season, or fit helps narrow the shortlist. Open the matching CNFansSP detail page and look for its marketplace link.'],
 ['Compare listings on the same basis','Keep the original seller URL, the selected size and colour, the seller’s price and any domestic shipping together. Two visually similar cards may refer to different options or sellers. Compare the same variant at both stores.'],
 ['Verify the handoff','Open the source listing first, then import that URL into LoveGoBuy. If the listing title, seller or variant differs from your notes, recheck the marketplace URL before paying. Save the seller link alongside the agent order number.'],
 ], catalog],
 ['product-links', 'LoveGoBuy product links: Weidian, Taobao and 1688', 'Identify the marketplace and preserve the seller item ID when importing a link.', [
 ['Use the marketplace URL','Start on the CNFansSP detail page and open the seller link. Preserve both the marketplace and the item identifier. Identical numeric IDs on different marketplaces can refer to different items.'],
 ['Work through a real example','The CNFansSP Jersey-60 page is numbered 6667. The Weidian listing it links to has itemID=7632511460. In the LoveGoBuy product URL, that becomes id=7632511460 with shop_type=weidian.'],
 ['Recover a failed import','Paste the original seller URL into LoveGoBuy’s search. If it still fails, open the seller page to see whether the listing remains available. For 1688, confirm the minimum quantity and the unit price for your order size.'],
 ], sample],
 ['first-order', 'How to place your first LoveGoBuy order', 'Follow the order from the seller listing to the warehouse and then to your address.', [
 ['Before submitting','Confirm the seller, variant, quantity and domestic delivery cost. Save a screenshot of the variant selector if the listing uses similar-looking thumbnails. Enter any item-specific request before paying.'],
 ['When the item arrives','Open the order and review the inspection photos. Match the appearance and size labels against your saved listing details. Request a specific angle or measurement if you cannot confirm an important detail.'],
 ['Create the international parcel','Select warehouse items, verify the recipient address and compare the available shipping routes. Review the final amount on the parcel screen. Keep the purchase order and parcel number together for follow-up.'],
 ], order],
 ['qc-photos', 'LoveGoBuy QC photos: what to inspect', 'Use warehouse photos to check the variant, measurements and visible condition.', [
 ['Check the item identity','Compare the QC image against the exact option you bought. Start with visible labels and colour placement. For multi-part items, count the pieces and check that accessories shown in the listing are present.'],
 ['Ask for one useful measurement','Choose the measurement that determines fit. For a jersey, request a flat chest width measured between the underarms with the tape visible. Compare it with a garment you already wear using the same method.'],
 ['Resolve a discrepancy before shipping','Save the image that shows the issue and quote the original order option in your message. If a seam, label or stain is unclear, request a close-up. Check the order’s after-sales options before creating a parcel.'],
 ], qc],
 ['shipping-calculator', 'How to use the LoveGoBuy shipping calculator', 'Compare estimates using destination, parcel weight, dimensions and item category.', [
 ['Enter your actual destination','Choose the country and correct item category. Enter the best available weight, then add dimensions if you have them. Run an estimate early and repeat it once warehouse packing gives you better measurements.'],
 ['Check which weight the route bills','Some routes charge by volumetric weight when it exceeds the real weight. A 50 × 40 × 20 cm carton is 40,000 cm³. With an 8,000 divisor that gives 5 kg, even when the scale shows 1.5 kg. Read the divisor and rounding rules for the available route.'],
 ['Compare routes using the same inputs','Record the quote, delivery estimate and size limits for each eligible route. Re-run the calculation if you change packaging or combine items. Use the amount shown at parcel checkout for the final decision.'],
 ], shipping],
 ['order-cost', 'LoveGoBuy costs: item price, freight and checkout', 'Keep domestic shipping, international freight and optional charges visible in one budget.', [
 ['Separate the two shipments','The seller sends the item to the LoveGoBuy warehouse first. The second shipment starts when you submit the international parcel. Record domestic delivery next to each item and leave a separate line for international freight.'],
 ['Record prices in the checkout currency','Write down what you will actually pay and the original currency. If the payment method shows a conversion rate or charge, record it alongside the item total. Keep optional photos or packing services on their own lines.'],
 ['Compare landed costs consistently','Use the same destination and parcel assumptions across quotes. Include applicable import charges when known. Revisit the budget at parcel checkout when weight and route details are available.'],
 ], costs],
 ['warehouse', 'LoveGoBuy warehouse storage and parcel consolidation', 'Track stored items and decide when combining them makes sense.', [
 ['Track each stored item','Record the date each order enters stored status and check the deadline shown in your account. The help center describes a 60-day storage period from stored status. Review your earliest deadline before waiting for a later order.'],
 ['Compare one parcel with two','Use the estimator for both scenarios with realistic dimensions. A larger carton can raise billable weight or exceed a route limit. Verify that the combined parcel is eligible for the item category you select.'],
 ['Review the packed parcel','Check the warehouse measurements, package contents and shipping option before payment. If an item is still under after-sales review, leave it out of the parcel until the issue is resolved.'],
 ], storage],
 ['returns', 'LoveGoBuy returns and exchanges after QC', 'Check eligibility and submit clear evidence before adding an item to a parcel.', [
 ['Find the issue while the item is stored','Open the order and compare the QC photos with the seller’s variant and your original request. Capture the image, order number and affected option so support can identify the item.'],
 ['Check the order’s deadline','Open the after-sales action as soon as you identify a problem. Eligibility can depend on timing, seller acceptance and item type. Read the current terms and any return costs for your specific order before confirming.'],
 ['State the outcome you want','Ask for an exchange with the exact replacement size or colour, or request a return if eligible. Keep the item out of an international parcel while the warehouse is handling your request. Save the response and check the order status.'],
 ], returns],
 ['tracking', 'How to track a LoveGoBuy parcel', 'Follow the international parcel using the Parcels page and the carrier’s tracking number.', [
 ['Locate the parcel record','Open Parcels in LoveGoBuy and select the shipment. Save the parcel number, tracking identifier and route name. If several purchases are packed together, note which order numbers are inside.'],
 ['Read the latest event in context','Check the event time and compare it with the dispatch date. A new tracking number may appear before the first physical scan. During a carrier handoff, check both the original route events and the destination carrier if one is identified.'],
 ['Prepare a useful support request','If progress stalls past the route’s estimate, include the parcel number, tracking number, latest scan and date. A short timeline makes it easier to distinguish a warehouse status question from a carrier enquiry.'],
 ], order],
 ['jersey-sizing', 'How to compare jersey listings and sizes', 'Use seller measurements and QC photos to choose a jersey from CNFansSP.', [
 ['Check what the option includes','Open the CNFansSP listing and its seller link. Confirm the selected size, colour and included pieces. If custom lettering matters, ask whether it is offered for the chosen version and confirm the spelling and number.'],
 ['Compare flat measurements','Measure a jersey you already own flat across the chest and from shoulder to hem. Match the seller’s method and units. A label such as L has less value than comparable measurements taken the same way.'],
 ['Use the photos to verify the order','At warehouse arrival, compare visible markings, trim and the size label. If fit is close, request a flat measurement photo with both tape ends visible. Resolve any mismatch before sending the parcel.'],
 ], sample],
];
export const faqs = [
 ['Where do site searches go?', 'The search form sends your keyword to the CNFansSP results page.', catalog],
 ['Where do category buttons go?', 'Each button opens the matching CNFansSP category so you can see the main catalog’s listings.', catalog],
 ['How do I open a product?', 'Select a catalog card to visit its CNFansSP detail page and find the seller link.', catalog],
 ['Where do I register?', 'Use the LoveGoBuy sign-up link in the header to open the platform’s site.', 'https://www.lovegobuy.com/?invite_code=161CPG'],
 ['What is the ID for Jersey-60?', 'The Weidian item ID is 7632511460. The CNFansSP detail page number is 6667.', sample],
 ['Which links can I search in LoveGoBuy?', 'The platform guides cover importing Taobao, Weidian and 1688 seller links.', order],
 ['What if a purchase link fails?', 'Open the seller link from CNFansSP and paste the full URL into LoveGoBuy search.', sample],
 ['How can I compare sizes?', 'Compare flat measurements in the seller chart with a garment you already own.', sample],
 ['How do I confirm a 1688 minimum order?', 'Read the quantity and price tiers on the original seller listing before placing your order.', order],
 ['What does domestic shipping cover?', 'It covers the seller-to-warehouse leg of the order.', costs],
 ['When do I choose international shipping?', 'Choose an available route when you create a parcel from warehouse items.', order],
 ['Where do I find QC photos?', 'Review inspection photos for your item through its LoveGoBuy warehouse or order record.', qc],
 ['Can I request a close-up?', 'Check the detailed-photo options and describe the specific label, seam or measurement you need.', qc],
 ['Can a photo confirm the fit?', 'Use documented measurements alongside the photos. Ask for a tape-measure photo when fit is uncertain.', qc],
 ['Where do I request a return?', 'Use the after-sales options for the relevant order and check its eligibility and deadline.', returns],
 ['How do I document a QC mismatch?', 'Save the order option and the inspection photo that shows the difference.', qc],
 ['When does warehouse storage start?', 'LoveGoBuy’s published storage guide counts from stored status. Check the deadline in your account.', storage],
 ['Can I consolidate warehouse items?', 'You can select eligible warehouse items for one parcel and compare available routes before paying.', order],
 ['What inputs does the estimator use?', 'Choose the destination and item category, then enter weight and parcel dimensions if available.', shipping],
 ['What is volumetric weight?', 'It is a billing weight calculated from the carton dimensions using a route-specific divisor.', shipping],
 ['Where do I find tracking?', 'Open Parcels in LoveGoBuy and select your shipment.', order],
 ['What information should I send to support?', 'Include the relevant order or parcel number and attach photos or the most recent tracking event.', order],
];
