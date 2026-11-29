export const sources = {
  catalog: ['CNFansSP catalog', 'https://www.cnfanssp.com/AllProducts/'],
  sample: ['CNFansSP · Jersey-60', 'https://www.cnfanssp.com/AllProducts/6667.html'],
  home: ['LitBuy official website', 'https://litbuy.com/'],
  search: ['LitBuy product search', 'https://litbuy.com/goods'],
  help: ['LitBuy Help Center', 'https://litbuy.com/help'],
  links: ['LitBuy Sheet Links · marketplace formats', 'https://litbuysheetlinks.com/litbuy-links'],
  qc: ['LitBuy.ink · QC and shipping guide topics', 'https://litbuy.ink/guides/'],
  register: ['LitBuy registration', 'https://litbuy.com/register'],
};
const article = (slug, title, description, sections, refs) => ({slug, title, description, sections, refs});
export const guides = [
  article('litbuy-shipping-cost', 'LitBuy shipping cost and freight estimates', 'Estimate shipping with packed dimensions, destination and carrier rules.', [
    ['Collect the inputs before comparing routes', 'Open Freight Estimator from the official LitBuy site and use the actual destination. Before the warehouse packs your order, keep a low and high estimate for the parcel’s weight and dimensions. A bulky box can make the high estimate more useful than a single number copied from a product listing.'],
    ['Separate scale weight from billing weight', 'Some carriers bill by volume when a parcel takes up more room than its scale weight suggests. Use the divisor and rounding rules shown on the route you are considering. For illustration only, a 40 × 30 × 25 cm box divided by 6,000 gives 5 kg of volumetric weight. A route using the larger of actual and volumetric weight would bill that box at 5 kg before rounding if it weighs 3 kg on a scale.'],
    ['Compare using the same package', 'Record the same dimensions, weight and destination for each comparison. Check route limits and packaging charges alongside the freight estimate. Compare again after packing because removing a shoe box or adding protection can change size, weight and route eligibility. Review the amount shown in your account before paying.'],
  ], ['home','qc']),
  article('litbuy-qc-photos', 'How to check LitBuy QC photos', 'Review the warehouse photos for your exact order and selected variant.', [
    ['Match photos to the order line', 'Open the warehouse record for the item you purchased. Compare the displayed colour, size and quantity to your order notes. A seller’s photo, a community QC reference and the inspection photo from your own order document three different things. Use the image from your own order to judge what arrived.'],
    ['Check details in a consistent order', 'Start with the full item and count the pieces. Next look at tags or markings that identify the size or option. For clothing, check both sides, seams and closures within the visible areas. If sizing is important, look for a clear photo that shows the full span of the measuring tape and where it starts.'],
    ['Ask for the missing evidence', 'If you see a possible mismatch, keep the order number and identify the image and area that concern you. Ask support what photo or measurement options are available. Resolve an issue while the item is still at the warehouse and check the applicable return window before combining the item into an international parcel. Photos alone cannot establish fit or authenticity.'],
  ], ['home','help','qc']),
  article('litbuy-weidian-link', 'How to open a Weidian link in LitBuy', 'Follow the original listing and identify the correct Weidian item ID.', [
    ['Open the main-site detail page', 'Use the CNFansSP product card to open its detail page and locate the original marketplace link. For the Jersey-60 example, the main site displays product ID 7632511460 and labels the source Weidian. Its own detail page uses the separate page number 6667, which is useful only on CNFansSP.'],
    ['Keep the marketplace with the ID', 'In a Weidian listing URL, look for itemID. Keep the original listing URL and paste it into the official LitBuy search when possible. LitBuy links documented for Weidian use platform code 2 in the short route. A number by itself does not establish the marketplace or whether the number still points to a live listing.'],
    ['Verify the variant before choosing it', 'Compare the opened listing with the original seller page. Check the selected option, size and price after changing the selections. If the listing cannot open, check its status at the source and use a current seller link if available. The example demonstrates link format. Purchase availability depends on what LitBuy shows when you open it.'],
  ], ['sample','search','links']),
  article('litbuy-spreadsheet', 'How to use a LitBuy spreadsheet', 'Turn catalog searches into a shortlist you can verify before buying.', [
    ['Find candidates by product type', 'Start with a category when you are comparing several kinds of items. Search by a short product term if you already know what you want. On this site, the search form opens CNFansSP results, and category links open their matching main-site pages. The spreadsheet is a browsing interface for listings.'],
    ['Record the details that distinguish a listing', 'Keep the original marketplace, product ID and seller link alongside the item title. Sellers can use similar names across different listings, and several options may share one image. When comparing two listings, note what is included and which size or variant the price refers to.'],
    ['Move to LitBuy after verifying the source', 'Open the source listing first, then follow the LitBuy purchase route or paste the source URL into LitBuy’s own search. Check current price and availability there. Separating discovery from ordering helps prevent a stale spreadsheet price or an old seller link from becoming an assumption at checkout.'],
  ], ['catalog','sample','search']),
  article('litbuy-taobao', 'Buying from Taobao with LitBuy', 'Use the Taobao product ID and compare variant-specific prices.', [
    ['Save the listing rather than the query', 'A search results page or shop homepage can lead you to a listing, but the page for one product is the address you need. A common Taobao desktop address includes item.htm and an id parameter. Open the original product page and save its address before switching to LitBuy.'],
    ['Match size, option and included items', 'A listing photo may show a set while the selected option is one piece. Compare the description with the seller’s size table, then record the exact option label. If a variant is listed separately for each size, choose the intended size before comparing money amounts.'],
    ['Recheck the translated product in LitBuy', 'Paste the source address into LitBuy’s product search and compare the returned listing. For Taobao, published short-route examples use code 1. If the listing opens but the option labels are unclear, keep the original label and ask for clarification before paying. Check the order summary for the selected quantity and domestic shipping if shown.'],
  ], ['search','links','help']),
  article('litbuy-1688', 'Buying from 1688 with LitBuy', 'Check minimum quantities and price tiers on 1688 listings.', [
    ['Find the offer URL', 'On a typical 1688 product URL, the offer number appears in the path after /offer/. Keep the complete URL when passing the listing to LitBuy. Public examples of short LitBuy links use route code 0 for 1688. Compare the listing title and shop after opening the URL.'],
    ['Translate the price into an order quantity', 'Look for the minimum order quantity and any price tiers. A low per-unit quote can apply to a larger tier than you intend to buy. For an illustrative example, a price of 20 per unit at five units means a 100 product subtotal at that tier, before any delivery or other charges. The quantity eligible for that price is part of the comparison.'],
    ['Check whether the quantity is per option', 'Some offers list a pack or set as one selectable unit. For orders with mixed sizes or colours, find out if the stated minimum applies across variants or to each one. Confirm the unit and quantity shown in LitBuy before submitting the order.'],
  ], ['search','links','help']),
  article('litbuy-broken-product-link', 'Fixing a broken LitBuy product link', 'Trace a failed redirect to its original marketplace before replacing it.', [
    ['Identify the part that is failing', 'Open the CNFansSP detail page and locate the marketplace link. If a short seller URL uses a redirect, open it and copy the final product page address. When the original seller listing fails too, record the marketplace and ID so you can distinguish a removed listing from the wrong link.'],
    ['Try the original in LitBuy search', 'Paste the full seller URL into LitBuy search. A link can fail if its source type and item number were paired incorrectly. For example, /product/2/ is documented for Weidian, so a Taobao ID cannot be verified with a Weidian route. Check the listing title and seller after opening.'],
    ['Choose a replacement deliberately', 'If the item was removed or the agent displays a purchase restriction, use a different eligible listing. Compare seller, option and price from scratch because replacing the URL can change them all. If you already paid for an order, use the order or Help Center rather than starting another purchase to troubleshoot the first.'],
  ], ['catalog','search','links','help']),
  article('litbuy-warehouse-consolidation', 'LitBuy warehouse and parcel consolidation', 'Decide which stored items should ship together and which should wait.', [
    ['Check what has reached the warehouse', 'Use LitBuy’s account screens to distinguish purchased items still in transit from items stored at the warehouse. Confirm which items are available for parcel submission and inspect each item’s QC record. Read the storage rules in the Help Center and check expiry details in your account before waiting for a late order.'],
    ['Compare one parcel with two', 'List which items are bulky, fragile or subject to carrier restrictions. Compare a single parcel with a split using the same delivery destination. A split can mean two base charges, while consolidation can force a larger box or disqualify a route. Inspect both effects before treating either option as cheaper.'],
    ['Document the final package', 'Review package protection, estimated dimensions and included order lines before submission. Save the parcel number so you can identify its tracking record later. If the final dimensions or amount change during packing, reopen the parcel summary to review the updated figures.'],
  ], ['home','help']),
  article('litbuy-order-tracking', 'How to track a LitBuy order or parcel', 'Find the right identifier from seller purchase through international delivery.', [
    ['Work out which shipment you are tracking', 'Seller-to-warehouse movement and warehouse-to-recipient delivery are separate stages. For an item that has not reached the warehouse, start with the item order. After international submission, find the parcel record and look for the tracking number shown there.'],
    ['Collect the last known event', 'When a scan is missing or delayed, note the parcel number, carrier and date of the last event. If a carrier hands off delivery to another operator, check the number shown on the parcel page and follow the tracking links available there. An order number is useful to account support even when a carrier cannot accept it as a tracking code.'],
    ['Use targeted questions with support', 'If the displayed status does not explain the delay, contact LitBuy through the Help Center or the relevant record. Include the last scan, the current status and what clarification you need. Account records and carrier updates are a better basis for delivery decisions than a general transit estimate.'],
  ], ['help','home']),
  article('litbuy-returns', 'LitBuy cancellations, returns and exchanges', 'Check the order stage and the applicable rules before requesting a return.', [
    ['Start with the account status', 'Check whether the seller has dispatched the item, the warehouse has received it, or the item is already in an international parcel. The options open to you will depend on that stage. The official Help Center has separate entries for cancellations and after-sales cases such as missing or damaged items.'],
    ['Gather the evidence for the issue', 'Write down the order number and selected option. For a wrong variant or a damaged item, point to the relevant warehouse photo or attach the evidence requested in your account. Explain whether you want an exchange or return so support can tell you which steps and charges apply.'],
    ['Check deadlines and costs before proceeding', 'Read the terms shown for the specific order and ask about seller eligibility and any applicable shipping cost. Keep the correspondence in the order record. If a mismatch is visible at the warehouse, address it before submitting the item for international shipping to avoid making that return more complex.'],
  ], ['help','home']),
];
const question = (slug, title, answer, ref) => ({slug, title, answer, ref});
export const faq = [
  question('shipping-estimate','How do I estimate LitBuy shipping?','Open the official Freight Estimator. Use the destination and your best available packed weight and dimensions, then review the amount after packing.','home'),
  question('my-qc','Where do I find QC photos for my order?','Check your warehouse or order record after the item arrives for inspection. Match photos to the selected item and option.','home'),
  question('weidian-id','How do I find a Weidian item ID?','Open the original Weidian link and look for its itemID parameter. CNFansSP shows the source ID for Jersey-60 on its detail page.','sample'),
  question('meaning','What is the LitBuy Spreadsheet?','It is a browsable product directory with search and category links leading to CNFansSP listings.','catalog'),
  question('data','Where do product photos and prices come from?','The directory reads public product data from CNFansSP, including the image URLs published by the main site.','catalog'),
  question('search','Where does the homepage search go?','It submits your keyword to the product search on CNFansSP.','catalog'),
  question('category','Where do category links open?','They open the matching category page on CNFansSP.','catalog'),
  question('detail','What opens when I select a product?','The product photo and title link to the item’s CNFansSP detail page.','sample'),
  question('signup','Where should I register for LitBuy?','Create your account through the registration page on litbuy.com.','register'),
  question('agent-search','Can I paste a seller URL into LitBuy?','LitBuy’s product search accepts a product name or a product link. Use the complete seller URL to preserve the marketplace and ID.','search'),
  question('taobao-id','Where is the Taobao ID?','On a common Taobao product URL it appears after id=. Copy the complete URL when opening it in an agent.','links'),
  question('1688-id','Where is the 1688 offer ID?','Look for the number between /offer/ and .html on the original desktop link.','links'),
  question('stale-link','What should I do with an old product link?','Open the source listing, check its status, and compare any replacement’s seller and options before buying.','links'),
  question('stock','Where do I confirm current stock?','Check the selected variant on the seller listing or LitBuy in your account before placing the order.','search'),
  question('price','Does a catalog price include international shipping?','Use the catalog price as a listing reference. Review product charges and international freight separately in LitBuy.','home'),
  question('seller-images','Are listing photos and warehouse inspection photos the same?','A listing photo shows how the seller presents the item. A warehouse inspection photo shows what was received for an order.','home'),
  question('hold','Where can I check my storage period?','Open the Storage Period entry in LitBuy Help Center and check the dates for the item in your account.','help'),
  question('combine','Can stored items be sent together?','LitBuy offers consolidation. Compare the packed dimensions and route limits before submitting the parcel.','home'),
  question('track','Where do I track an international shipment?','Open the parcel record in LitBuy or use Track Shipment in the Help Center.','help'),
  question('cancel','Where do I start a cancellation?','Check the order status and the Cancel Order guidance in the official Help Center.','help'),
  question('damage','Where do I report missing or damaged items?','Refer to After-sales Request in LitBuy Help Center and keep the order number and evidence ready.','help'),
  question('restricted','Where do I check purchase restrictions?','Review Prohibited Items in the official Help Center and the notice displayed for the listing or route.','help'),
  question('variant','What should I check before paying for an item?','Confirm seller, option, size, quantity and the amount shown for the selected variant in LitBuy.','search'),
];
