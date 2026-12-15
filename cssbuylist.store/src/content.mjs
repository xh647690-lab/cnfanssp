export const main = 'https://www.cnfanssp.com';
export const register = "https://www.cssbuy.com/register";
export const item = main + "/AllProducts/6667.html";
export const buy = "https://www.cssbuy.com/shop/goodsDetail?type=micro&id=7632511460";

// Previously observed CNFansSP listings and their original image URLs.
export const featuredProducts = [
  [6667, 'Jersey-60', 99, '1-26043021142K50.jpg'],
  [6666, 'Jersey-59', 99, '1-260430211425539.jpg'],
  [6665, 'Jersey-58', 99, '1-260430211423422.jpg'],
  [6664, 'Jersey-57', 99, '1-2604302114224a.jpg'],
  [6663, 'Jersey-56', 180, '1-260430211421Z1.jpg'],
].map(([id,name,price,image]) => ({
  url: main + '/AllProducts/' + id + '.html',
  name,
  price,
  image: 'https://cnfanssp.com/uploads/allimg/20260430/' + image,
}));

export const categories = [
  ['shoes','Shoes'], ['hoodies-sweaters','Hoodies'], ['t-shirts','T-shirts'], ['jackets','Jackets'],
  ['pants-shorts','Pants'], ['headwear','Headwear'], ['accessories','Accessories'], ['Jersey','Jerseys'],
  ['electronics','Electronics'], ['other-stuff','Other'],
];

export const guides = [
  ["cssbuy-spreadsheet", "CSSBuy spreadsheet guide", "Find CNFansSP listings and carry the right seller link into CSSBuy.", [
    ["Check the listing before saving it", "Start with a category or a short search term such as “Jersey”. On the CNFansSP detail, compare the seller link and photos before shortlisting. Save the source marketplace, item ID and your preferred option together, especially when products have similar catalog titles."],
    ["Open the same seller item on CSSBuy", "Use the purchase button for the featured item or paste its original marketplace link into CSSBuy. In the Jersey-60 example, the CNFansSP record is 6667, while the seller’s Weidian ID is 7632511460. Verify the seller item ID when links open with a similar title or a different product photo."],
    ["Check the quote for your actual option", "Review size, color and quantity on CSSBuy before using the price. Keep the item subtotal, domestic delivery and later international parcel quote as distinct figures. If the import is missing a variant, return to the seller record before choosing an alternative."],
  ], ["https://www.cnfanssp.com/AllProducts/6667.html", "https://www.cssbuy.com/shop/goodsDetail?type=micro&id=7632511460", "https://cssbuy.org/faq"]],
  ["how-to-order", "How to order on CSSBuy", "Follow a CSSBuy purchase from seller link to warehouse receipt and parcel submission.", [
    ["Set up the account and import the seller link", "Open the official registration page and complete its verification prompts. Paste the full Taobao, Weidian or 1688 link into CSSBuy. If the automatic import has missing options, compare the original listing and follow the manual purchase option if CSSBuy offers it."],
    ["Make the order specific", "Choose the exact color, size and quantity. Where the seller uses an image for a variant name, record the selected image and option together. Review the amount, currency and domestic delivery before paying. Keep the order reference so you can match it to later warehouse records."],
    ["Inspect the order before submitting the parcel", "When the item arrives, check its warehouse record and available photos. Hold any item with an unresolved mismatch. When the other items are ready, select the ones to ship, confirm the packed weight, destination and route, and retain the separate parcel reference."],
  ], ["https://www.cssbuy.com/register", "https://www.cssbuy.com/", "https://cssbuyindex.com/en/guide"]],
  ["weidian-links", "CSSBuy Weidian link converter guide", "Match a Weidian item ID to the correct CSSBuy purchase URL.", [
    ["Read the original link", "Open the full Weidian address and look for itemID. For Jersey-60, that value is 7632511460. Keep the marketplace beside the number. Using 6667 from the CNFansSP detail URL would pass the catalog record number instead of the seller item number."],
    ["Check the converted URL", "A CSSBuy desktop Weidian link uses /shop/goodsDetail with type=micro and the seller ID in the id parameter. Mobile links can also use item-micro followed by the ID. Open the result and match the displayed reference, seller and option with the original listing."],
    ["Recover from a missing import", "Try pasting the original full Weidian link into CSSBuy instead of changing numbers in the converted address. If the seller on Weidian moved or removed the listing, confirm the replacement link before ordering. A successful redirect alone does not confirm that stock is available."],
  ], ["https://weidian.com/item.html?itemID=7632511460", "https://www.cssbuy.com/shop/goodsDetail?type=micro&id=7632511460", "https://pandaback.cc/en/agents/cssbuy"]],
  ["taobao-1688-links", "How to use Taobao and 1688 links on CSSBuy", "Import the correct listing and verify the variant, quantity and unit-price tier.", [
    ["Start from the final seller address", "Open the shared link on the marketplace and let it resolve before copying it. Taobao commonly uses an id parameter, while a 1688 listing commonly has its number under /offer/. Paste the complete address into CSSBuy so the marketplace is carried with the number."],
    ["Compare quantity and pricing", "On 1688, a quoted unit price can depend on quantity or an option. Check the required minimum, the selected seller variant and the total for your intended quantity. For Taobao, match color and size to the seller’s option list and check the delivery charge before payment."],
    ["Keep enough detail for manual review", "If CSSBuy cannot import the listing, retain the original link, seller title and exact size, color and quantity. Attach an option screenshot only when needed to identify it. Ask for a quote through the purchase workflow and compare it with the current seller page."],
  ], ["https://www.cssbuy.com/", "https://repbuytools.com/agents/cssbuy-spreadsheet", "https://cssbuyindex.com/en/guide"]],
  ["qc-photos", "CSSBuy QC photos checklist", "Compare warehouse photos, measurements and visible condition before shipping.", [
    ["Match each photo to its warehouse item", "Open the CSSBuy record for the specific order. Match your color, quantity and option before inspecting defects. Photos from CNFansSP help when browsing. For a shipping decision, use the photos tied to your own warehouse receipt."],
    ["Use a repeatable measurement check", "For clothing, look for a tape aligned with the seller’s method for chest width or length. For shoes, compare size markings and request a suitable measurement if the fit depends on it. Request a closer photo when stitching, hardware or a mark is hard to see."],
    ["Keep the evidence with the order", "Save the image that shows the discrepancy alongside the seller link, order number and requested option. Raise an order note before placing the item in an outgoing parcel. Photos can support a visible condition check, while material claims or hidden defects may need separate confirmation."],
  ], ["https://www.cssbuy.com/", "https://www.cssbuy.com/shop/shipForMe", "https://cssbuy.org/faq", "https://cssbuyindex.com/en/guide"]],
  ["shipping-calculator", "CSSBuy shipping calculator guide", "Compare routes with the same parcel size, weight and destination.", [
    ["Use complete parcel inputs", "Open the CSSBuy estimator and enter the destination and currently known parcel weight and dimensions. Check the item category and any route restrictions. For an early comparison, use the same measurements for every candidate route."],
    ["Compare the chargeable weight rule", "Some routes price by actual weight and others apply a volumetric calculation. Check the divisor or pricing rule shown for each option. A large lightweight box can cost more than an item-only weight suggests. Compare the full quote and its included services."],
    ["Run the estimate again after packing", "Use the final packed dimensions and weight from the parcel record when available. Match the shipping line, destination, packaging and optional services before comparing the estimate to the total shown at submission. Record the quote date when comparing routes later."],
  ], ["https://www.cssbuy.com/estimates", "https://cssbuy-spreadsheet.net/tools/", "https://cssbuyindex.com/en/guide"]],
  ["warehouse-storage", "CSSBuy warehouse storage and parcel consolidation", "Track item deadlines and choose which warehouse orders to pack together.", [
    ["Record receipt and storage expiry", "Keep a short list of each order number, warehouse item, receipt status and storage deadline shown in your account. Items received on different days can have different dates. Resolve missing entries against the domestic tracking reference before selecting items for a parcel."],
    ["Choose which items travel together", "Review the available photos and set aside items with open returns or questions. Combine compatible items only after checking the current restrictions of the destination and route. Independently bought items can follow CSSBuy’s forwarding workflow with the warehouse address issued to your account."],
    ["Compare packing plans with equivalent inputs", "Check whether extra packaging changes weight, box dimensions or protection. Compare one combined parcel with smaller ones using the same destination and available lines. Keep the item list with the final parcel ID so each order remains traceable."],
  ], ["https://www.cssbuy.com/shop/shipForMe", "https://www.cssbuy.com/", "https://cssbuyindex.com/en/guide"]],
  ["fees-and-price", "CSSBuy fees and total order cost", "Track the product, domestic delivery, services and international shipping quotes.", [
    ["Start from the selected option price", "Use the size, color and quantity shown at CSSBuy order review. A CNFansSP price is a browsing reference. Write down the item amount, domestic delivery and any separately shown purchase service fee. Record the currency and the screen on which the amount is shown."],
    ["Keep parcel charges in a separate subtotal", "Add outbound shipping and any packaging, insurance or other options shown by CSSBuy to the parcel subtotal. If several orders share it, keep the whole parcel charge available before assigning a share to each item. Record any destination charges separately when applicable."],
    ["Compare providers on a like-for-like basis", "Check the equivalent variant, destination and packed size. Keep the same currency or use the conversion actually shown at checkout. Compare the final amounts, including any payment or conversion charges shown, rather than applying a fee percentage copied from a spreadsheet."],
  ], ["https://www.cssbuy.com/", "https://www.cssbuy.com/estimates", "https://cssbuy-spreadsheet.net/tools/", "https://cssbuychina.net/"]],
  ["parcel-tracking", "CSSBuy parcel tracking guide", "Find the right reference for domestic delivery, warehouse receipt or international dispatch.", [
    ["Identify which leg you are tracking", "Before the warehouse has received the order, use its domestic tracking or item reference. When a parcel has been submitted and dispatched, use the tracking number from the international parcel record. Save the carrier and the date of the last scan."],
    ["Separate a warehouse update from a carrier scan", "Packing, dispatch and a public carrier scan can appear at different times. Check the latest timestamp and ensure the reference belongs to this parcel, especially if you split an order. Keep the item IDs associated with each outgoing package."],
    ["Route the question to the right record", "Use an order note for a missing domestic item or purchase status. For an international parcel, attach the tracking number, most recent scan and parcel ID to the parcel inquiry. This gives CSSBuy a direct link to the correct case."],
  ], ["https://www.cssbuy.com/", "https://www.cssbuy.com/?act=openticket&go=ticket", "https://cssbuyindex.com/en/guide"]],
  ["returns-and-after-sales", "CSSBuy returns, exchanges and after-sales guide", "Document a mismatch and check the next step in your order or parcel record.", [
    ["Show the difference clearly", "Keep the selected seller option and CSSBuy order number beside the warehouse photo that shows the problem. Include the requested and observed size, color or quantity. For a measurement mismatch, include the seller’s size chart and a clear photo showing the same measurement points."],
    ["Check the options for the current stage", "For an item still at the warehouse, use the order record to ask about a return or exchange. Confirm the seller’s terms, deadline and any shipping costs displayed for the specific case before deciding. Keep the item out of an outbound parcel while resolving it."],
    ["Keep parcel cases with the parcel", "If the package has already left, use its parcel record for tracking, damage or delivery questions. Save packaging photos and carrier scans where relevant. Record the response and any refund or exchange confirmation with the associated order or parcel."],
  ], ["https://www.cssbuy.com/shop/shipForMe", "https://www.cssbuy.com/?act=openticket&go=ticket", "https://cssbuyindex.com/en/guide"]],
];

export const faqs = [
  ["source", "Where do the catalog products and photos come from?", "The catalog reads product records and image addresses from CNFansSP.", 0],
  ["search", "Where does the search box send my keyword?", "It opens CNFansSP search results. Try a product type or the short title shown on the product record.", 0],
  ["category", "Where can I browse a product category?", "Choose a category to open its corresponding directory on CNFansSP.", 0],
  ["detail", "Where does a product card open?", "The card opens its CNFansSP listing. The featured purchase button opens the corresponding CSSBuy item.", 0],
  ["two-ids", "Why does Jersey-60 have two numbers?", "The CNFansSP page number is 6667. The seller’s Weidian item ID is 7632511460.", 2],
  ["account", "Where do I register for CSSBuy?", "Open the CSSBuy registration button and follow the account verification steps shown there.", 1],
  ["weidian", "How do I convert a Weidian link for CSSBuy?", "Keep the original item ID and use type=micro for a CSSBuy desktop Weidian link. You can also paste the full seller URL into CSSBuy.", 2],
  ["taobao", "How do I import a Taobao product into CSSBuy?", "Open the full Taobao listing, then paste the seller URL in CSSBuy search and check that the imported option matches.", 3],
  ["1688", "What should I check before ordering from 1688?", "Confirm the minimum quantity, variation and unit-price tier for the total you intend to order.", 3],
  ["old-link", "What if the CSSBuy item link no longer loads?", "Copy the original seller link from CNFansSP and try it in CSSBuy. Check whether the seller has removed or replaced the listing.", 2],
  ["manual", "When should I ask about a manual CSSBuy order?", "If CSSBuy cannot read the seller listing, check for a manual order option and supply the complete seller URL, option and quantity.", 3],
  ["price", "Does the listing price include international shipping?", "Compare the selected item price and domestic delivery at purchase review. International shipping is quoted separately for the packed parcel.", 7],
  ["qc", "Where can I see CSSBuy photos for my own order?", "Open the item’s warehouse record in CSSBuy and check the available inspection images tied to that order.", 4],
  ["measure", "How can I use QC photos to check sizing?", "Compare a visible tape measurement against the same points on the seller’s size chart, such as chest width or garment length.", 4],
  ["wrong", "What if the CSSBuy photos show the wrong option?", "Save the photo, check the order reference, and raise the issue in the order record before including the item in a parcel.", 9],
  ["storage", "How do I check my CSSBuy storage deadline?", "Read the deadline on each warehouse item in your account. Items received on different dates can expire at different times.", 6],
  ["consolidate", "Can CSSBuy combine warehouse orders in one parcel?", "Select compatible received items for consolidation and compare the packed quote and route restrictions before submitting.", 6],
  ["calculator", "What do I enter in the CSSBuy shipping calculator?", "Use your destination plus the parcel’s weight and dimensions. Keep those inputs the same when comparing lines.", 5],
  ["weight", "Why does the CSSBuy parcel quote differ from my estimate?", "The packed size and weight, line charging rule and selected services can change the amount at submission.", 5],
  ["tracking", "Which CSSBuy tracking number should I use?", "Use the item order for domestic tracking and the outbound parcel record for international tracking after dispatch.", 8],
  ["returns", "Where do I request a CSSBuy return or exchange?", "Check the item order’s support options and the current seller terms. Keep the item out of an outgoing parcel while the request is open.", 9],
  ["language", "What changes when I switch the site language?", "The navigation, catalog controls, FAQ and guides follow your chosen language. Brand names and item IDs remain recognizable.", 0],
  ["offline", "What happens if CNFansSP cannot load the catalog?", "The live catalog is temporarily unavailable. You can reload later or use the source links when CNFansSP responds again.", 0],
  ["variant", "How do I confirm my CSSBuy variant before paying?", "Compare the actual option, size, color and quantity on CSSBuy against the seller listing and review the order subtotal.", 1],
];

export const labels = {
 home:'Home', faq:'FAQ', guides:'Guides', choose:'Language',
 faqIntro:'Answers about the catalog, buying, QC and shipping.',
 guideIntro:'Practical guides to seller links, QC photos and parcels.',
 popularQuestions:'Latest FAQs', latestGuides:'Latest guides',
 read:'Read guide', sources:'Sources', previous:'Previous', next:'Next',
 moreFaq:'View all FAQs', moreGuides:'View all guides',
 catalogIntro:'Browse product records from CNFansSP.',
 categoriesIntro:'Open the corresponding category on CNFansSP.',
 logo:'CSSBuy home', guideNumber:'Guides', guideFallback:'This page is shown in English when a translation is unavailable.',
};
