const official = 'https://oopbuy.com';
const beginner = official + '/pages/article-details/index?id=1739829963819945985';
const shipping = official + '/estimation';
const sample = 'https://www.cnfanssp.com/AllProducts/6667.html';
const catalog = 'https://www.cnfanssp.com/AllProducts/';
const market = 'https://weidian.com/item.html?itemID=7632511460';
const product = official + '/product/weidian/7698563261?inviteCode=NO24WZ2A7';
const competitor = 'https://rep.tools/guides/oopbuy-spreadsheet';

export const articles = [
  ['oopbuy-spreadsheet', 'How to use an Oopbuy spreadsheet', catalog, 'CNFansSP catalog',
    ['Start with one distinctive keyword', 'Search by product type or a term from the seller’s title. If you start with Jersey, open the CNFansSP result and keep the detail page beside the original marketplace listing. A listing name can recur, so compare the item ID and the photos before saving it.'],
    ['Build a shortlist you can check later', 'Save the marketplace, item ID, seller, variant and date you checked the price. Use one row per variant when colors or sizes have different prices. Reopen the seller page before ordering to see whether your chosen option is still listed.'],
    ['Move from discovery to ordering', 'Use the Oopbuy purchase link on the detail page when available. Review the imported seller, option and quantity on Oopbuy before paying. Save the Oopbuy order number separately for warehouse or support follow-up.']],
  ['oopbuy-weidian-link', 'How to open a Weidian link in Oopbuy', sample, 'CNFansSP Jersey-60 example',
    ['Read the seller link', 'The Jersey-60 detail page shows Weidian item ID 7632511460. The 6667 in the CNFansSP address identifies the catalog page. Open the Weidian source and keep the complete seller URL when saving the listing.'],
    ['Check the Oopbuy import', 'Open the Oopbuy link supplied by CNFansSP or paste the complete seller URL into Oopbuy search. Check that the product and seller match, then select the size, color and quantity you actually want.'],
    ['Troubleshoot missing listings', 'If Oopbuy shows an unavailable result, check whether the original seller page still opens. Compare the marketplace and item ID with your saved link. If the seller offers a replacement listing, review the new item and options before ordering.']],
  ['oopbuy-qc-photos', 'Oopbuy QC photos: what to check before shipping', beginner, 'Oopbuy beginner guide',
    ['Find the photos for your order', 'Open the warehouse area after the item has been received and checked. Match the photo set to the order and variant. Seller photos help you identify the listing, while warehouse photos show the item received for your order.'],
    ['Compare visible details', 'Use an overview to check color and style, then examine labels, seams and marks. For garments, use a photo with a clearly placed ruler when you need to verify chest or length. Camera angle and lighting can affect the appearance.'],
    ['Resolve doubts while the item is in the warehouse', 'For a mismatch, save the affected photo and order number. Describe the exact issue and ask Oopbuy support about available options before submitting the parcel.']],
  ['oopbuy-shipping-calculator', 'How to use the Oopbuy shipping calculator', shipping, 'Oopbuy shipping estimator',
    ['Enter destination and parcel inputs', 'Select the destination country and appropriate product type in the estimator. Enter weight in grams and dimensions in centimeters. Use packed measurements when you have them and write down which assumptions you used.'],
    ['Compare two packing scenarios', 'Try a compact box and a larger box with the same weight. Review the routes shown for each scenario, then use the route details to check how billable weight and parcel restrictions are handled.'],
    ['Recheck at parcel submission', 'Compare your estimate with the actual packed measurements and selected route before paying. Keep domestic seller delivery and international shipping in separate fields in your budget.']],
  ['oopbuy-first-order', 'How to place your first Oopbuy order', beginner, 'Oopbuy order and parcel guide',
    ['Start with one item you can identify', 'Sign up on Oopbuy, paste the seller link or use the relevant product button, then match the imported listing to the seller page. Compare the variant, quantity and domestic shipping before payment.'],
    ['Follow the order to the warehouse', 'Check the order status after submitting it. Once the warehouse receives and inspects the item, review the photos against your saved variant. Keep the order number handy in case you need to report a mismatch.'],
    ['Create the international parcel', 'Select the stored item in the warehouse, verify the delivery address and compare eligible routes. Review the final packed details and shipping charges in Oopbuy before paying for the parcel.']],
  ['oopbuy-taobao-1688-weidian', 'Taobao, 1688 and Weidian links in Oopbuy', official, 'Oopbuy marketplace search',
    ['Save the source with the identifier', 'Keep the full seller link when comparing marketplace listings. The platform and listing ID together give you a stronger reference than the title or a number copied by itself.'],
    ['Compare the same purchase options', 'Open candidates side by side and select the same size, color, pack count and quantity. Check how the listing expresses price and whether the seller shows a minimum quantity or a tiered price.'],
    ['Confirm the imported listing', 'Paste the seller link into Oopbuy and compare the resulting options with the source. If the labels differ, write down the source option and confirm the mapping before paying.']],
  ['oopbuy-warehouse-consolidation', 'How Oopbuy warehouse consolidation works', beginner, 'Oopbuy warehouse and parcel guide',
    ['Wait until the intended items are available', 'Track which orders have reached the warehouse and which are still in transit. Review each item’s inspection photos and keep a list of items you want in the same shipment.'],
    ['Compare one parcel with two', 'Estimate the weight and dimensions for both layouts in the shipping calculator. Use the same destination for each quote and check whether any item type limits the routes available for a combined parcel.'],
    ['Review the submitted parcel', 'Select the intended inventory rows in the warehouse. Confirm packing choices, parcel contents and delivery details. Review the actual packed size and shipping fee when Oopbuy makes them available.']],
  ['oopbuy-size-chart', 'How to read a size chart before ordering on Oopbuy', sample, 'CNFansSP example listing',
    ['Find the chart for the exact option', 'Open the original seller page and check whether the chart belongs to the style and cut you selected. Record the measurement unit and whether width means a flat measurement or a full circumference.'],
    ['Compare against a garment you own', 'Lay a similar garment flat and measure it at the same points shown in the chart. For a jersey, chest width and body length are useful starting points. Compare the numbers and allow room for the fit you want.'],
    ['Keep the measurements for inspection', 'Save your selected size, the chart and the important measurements. After warehouse receipt, compare any visible size label with the order and request a measurement photo through available support channels if you still need one.']],
  ['oopbuy-tracking', 'How to track an Oopbuy order and parcel', beginner, 'Oopbuy order and parcel guide',
    ['Identify which leg is in progress', 'A seller shipment goes to the warehouse first. Track its progress from the order status. International tracking begins after a parcel has been created and handed to the selected carrier.'],
    ['Use the identifier for the active leg', 'Use the product order number when discussing purchase or warehouse receipt. Use the parcel reference and carrier tracking number when discussing the outbound shipment. Keep both if the parcel contains several orders.'],
    ['Give support a specific status', 'Record the last event, its date and the carrier, then check the shipment in Oopbuy for updates. If you contact support, include the relevant identifier and the event you want clarified.']],
  ['oopbuy-item-unavailable', 'What to check when Oopbuy says an item is unavailable', product, 'Oopbuy product page and availability notice',
    ['Check the original listing', 'Open the marketplace URL in a browser. A deleted page, closed store or unavailable variant can leave a catalog reference pointing at a listing you cannot order. Add the marketplace and item ID to your notes.'],
    ['Reimport a clean seller link', 'Copy the complete URL from the source page into Oopbuy search. Compare the result with the seller page and verify the chosen variant. A working page can still have individual options out of stock.'],
    ['Follow the platform’s decision', 'If a purchase restriction appears or the listing still fails to load, use the support options to clarify the reason. If you choose a different listing, independently check its seller, price, variant and available photos.']],
];

const q = (question, answer, url = beginner) => ({ question, answer, url });

export const faq = [
  q('What is an Oopbuy spreadsheet?', 'A directory of product references with links to seller listings and buying agents. This directory reads its product data from CNFansSP.', competitor),
  q('Where does the search box go?', 'It opens CNFansSP search results for the words you entered.', catalog),
  q('Where do I register for Oopbuy?', 'Use the official registration form. The invitation code is optional.', official + '/register'),
  q('Which marketplaces does Oopbuy cover?', 'The official site lists Taobao, Weidian and 1688 among its marketplace sources.', official),
  q('Where does a category link go?', 'It opens the corresponding CNFansSP category with the source catalog’s products.', catalog),
  q('Where does a product card go?', 'It opens the CNFansSP detail page. That page can link to the seller and supported buying agents.', sample),
  q('What is the Jersey-60 item ID?', 'Its Weidian item ID is 7632511460. CNFansSP uses 6667 for the catalog detail page.', market),
  q('How do I import a seller link?', 'Copy the complete marketplace product URL and paste it into Oopbuy search. Check the imported item and variant.', official),
  q('Why might the seller price change?', 'Prices and variants can change. Recheck the marketplace page and your selected option before paying.', market),
  q('How do I choose a jersey size?', 'Use the chart for the exact option and compare the measurements with a jersey that fits you.', sample),
  q('What if a link shows Item not found?', 'Check the source seller listing and selected variant. A closed store or expired listing can produce this message.', product),
  q('Where can I see QC photos?', 'After warehouse receipt and inspection, open the order’s item in the Oopbuy warehouse area.'),
  q('How do I tell QC photos apart from seller photos?', 'Match the warehouse photos to your order. The seller gallery describes the listing.'),
  q('What if the warehouse photos show a mismatch?', 'Keep the order number, selected option and photo. Contact Oopbuy about available options before submitting the parcel.'),
  q('How do I estimate international shipping?', 'Enter the destination, product type, weight and package dimensions in the official estimator.', shipping),
  q('Which units does the shipping calculator use?', 'It takes grams for weight and centimeters for length, width and height.', shipping),
  q('Does the catalog price include international shipping?', 'The catalog displays the product price. Oopbuy shows the shipment charge separately during parcel processing.', product),
  q('Can several orders go into one parcel?', 'Oopbuy’s guide describes selecting multiple stored items when submitting a parcel. Check the routes available for the combined contents.'),
  q('Where do I find the parcel shipping options?', 'Select stocked items, enter the destination and review the routes offered in the parcel workflow.'),
  q('Which number should I use to track a shipment?', 'Use the outbound parcel’s tracking number after dispatch. Keep your purchase order number for warehouse or order support.'),
  q('Where do I check a warehoused item’s storage deadline?', 'Open the item in your Oopbuy warehouse and check its current storage terms before planning consolidation.'),
  q('What should I verify before paying for the parcel?', 'Confirm the delivery address, parcel contents, packed measurements, selected route and actual charges.'),
];
