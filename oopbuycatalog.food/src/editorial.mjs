const catalog = 'https://www.cnfanssp.com/AllProducts/'
const sample = catalog + '6667.html'
const agent = 'https://oopbuy.com/pages/article-details/index?id=1739829963819945985'
const shipping = 'https://oopbuy.com/estimation'
const converter = 'https://pandaback.cc/en/agents/oopbuy'

export const guides = [
  ['oopbuy-spreadsheet', 'How to use an Oopbuy spreadsheet', 'Find a listing and verify the seller before opening Oopbuy.', [
    ['Start with a specific search', 'Use the type of item and one visible detail, such as jersey and long sleeve. If a long phrase returns nothing, drop the least important word and try again. Enter through the matching category when you want to scan a wider range of products.'],
    ['Keep the source listing with your shortlist', 'Save the CNFansSP detail URL and the original marketplace URL together. Different sellers can use the same product photo. Compare the seller and available options on the marketplace page before treating two entries as equivalent.'],
    ['Confirm the option in Oopbuy', 'Choose Oopbuy from the purchase options on the CNFansSP detail page. Compare the imported title and seller with the original, then check the selected size, color and item price. Use the Oopbuy order page for the amount payable.'],
  ], ['CNFansSP catalog', catalog]],
  ['weidian-link-converter', 'Oopbuy Weidian link converter and item IDs', 'Match the Weidian item ID to the purchase link.', [
    ['Read the seller URL', 'A Weidian listing URL can carry the product ID in its itemID parameter. Save the full seller URL so the marketplace and identifier stay together. A catalog entry can also have a separate number used in its own page address.'],
    ['Check the Jersey-60 example', 'The CNFansSP page for Jersey-60 ends in 6667.html. Its source is the Weidian listing with item ID 7632511460. The Oopbuy link from that page uses /product/weidian/7632511460 followed by an optional query string.'],
    ['Recover an unresolved listing', 'Open the seller URL directly and verify that it still shows the expected product. Paste the original link into Oopbuy to check the import. If the seller link or selected variant is unavailable, look for a current listing and verify it from the beginning.'],
  ], ['Jersey-60 source listing', sample], ['Weidian route reference', converter]],
  ['first-order', 'How to place your first Oopbuy order', 'Follow a listing through purchase, warehouse inspection and parcel submission.', [
    ['Prepare the order', 'Open the official Oopbuy registration page. Once signed in, open the product’s Oopbuy link from CNFansSP. Check the title, source seller and variant selections. Write down any size or personalization details that you need to confirm before payment.'],
    ['Watch for warehouse arrival', 'Oopbuy’s guide describes purchase, warehouse receipt and inspection as separate steps. Allow the seller to dispatch the item domestically, then check the warehouse entry for the order and review any photos or remarks provided.'],
    ['Submit international shipping', 'Select the items you want to send from the warehouse. Review the recipient address, final route quote, line restrictions and parcel details on the platform before submitting. Save the parcel number so you can track that shipment separately from the seller’s domestic shipment.'],
  ], ['Oopbuy ordering guide', agent]],
  ['qc-photos', 'Oopbuy QC photos checklist', 'Review warehouse photos for the variant, measurements and visible damage.', [
    ['Identify the photo source', 'A seller gallery illustrates the listing. Warehouse inspection images, when available, show the item received for your order. Open the inspection entry associated with the order and confirm the item count and selected variant.'],
    ['Look at the details you can verify', 'For a jersey, review the front and back print placement, visible seams and size label. Compare measurements only when the photo shows where the tape starts and ends. If a mark could be a shadow, request a closer view where the platform offers that option.'],
    ['Raise discrepancies before shipping', 'Keep the order number, relevant photo and selected variant together. Describe one observable issue per note and ask what return or exchange options apply to that seller and order before submitting the international parcel.'],
  ], ['Oopbuy warehouse process', agent]],
  ['shipping-calculator', 'How to use the Oopbuy shipping calculator', 'Compare shipping lines for the same destination and parcel inputs.', [
    ['Use consistent inputs', 'Open the official estimator and select your destination. Enter the best available weight and package dimensions where requested. Compare routes using the same parcel assumptions so that differences come from the lines themselves.'],
    ['Read the route conditions', 'Check eligible item types, weight and size limits, tracking and any terms shown for the line. A route that appears affordable for a light sample may be unavailable when you add a bulky item or change the parcel dimensions.'],
    ['Recheck the warehouse quote', 'When your warehouse items are ready, compare the parcel submission quote against the estimate. Note the weight and dimensions used for the live quote and review the final amount before paying.'],
  ], ['Official Oopbuy shipping estimator', shipping]],
  ['volumetric-weight', 'Oopbuy shipping and volumetric weight', 'Understand how a large package can change the billable weight.', [
    ['Identify what each line charges for', 'Actual weight comes from a scale. Volumetric weight reflects the space a parcel occupies. Check whether the specific line uses dimensions and where it displays the calculation or billing rule. Divisors and rounding can differ by route.'],
    ['Compare packed dimensions', 'Measure or request the packed dimensions when available. A bulky shoe box can take more room than the item alone. Compare a packaging change against protection needs and any route size limits before removing packaging.'],
    ['Re-estimate both scenarios', 'Enter the same destination and item type for both scenarios. Change only the estimated packed dimensions and weight. Reopen the final quote once the warehouse confirms parcel details.'],
  ], ['Official Oopbuy shipping estimator', shipping]],
  ['warehouse-consolidation', 'Oopbuy warehouse and parcel consolidation', 'Decide which warehouse items to ship together.', [
    ['List the items that are ready', 'Use the warehouse records to identify items you have inspected and approved for shipping. Keep pending inspections and disputed orders out of your proposed parcel until you know their status.'],
    ['Compare one parcel with two', 'Use the estimator to compare a combined parcel and separate shipments for the same destination. Check how the combined dimensions and item types affect line availability. Consolidation can simplify tracking, but size or item restrictions can change the available options.'],
    ['Verify before submission', 'Review the item count, packing choices and destination address on the parcel screen. Save each parcel’s tracking reference and the list of items it contains so that you can identify what shipped if packages arrive separately.'],
  ], ['Oopbuy warehouse process', agent], ['Shipping estimator', shipping]],
  ['order-cost', 'Oopbuy order cost and coupon checks', 'Compare the merchandise cost and shipping charges before applying a coupon.', [
    ['Record the merchandise amount', 'Use the selected variant’s agent price and any domestic delivery shown on the order page. A spreadsheet price is a useful reference. The order total depends on the selected option and the charges displayed by Oopbuy.'],
    ['Estimate the second leg', 'Estimate international shipping separately using the destination and expected packed dimensions. Record any applicable packing, payment or optional service charges if the platform displays them. Compare routes with the same inputs.'],
    ['Check what the coupon applies to', 'Open the coupon terms in your account and check expiration, minimum spend and the eligible charge. Confirm the discount in the checkout summary before relying on it when comparing totals.'],
  ], ['Oopbuy registration and account entry', 'https://oopbuy.com/register'], ['Shipping estimator', shipping]],
  ['jersey-size', 'How to check jersey sizing before ordering', 'Compare a seller’s size chart with a jersey you already own.', [
    ['Choose a comparison garment', 'Lay a jersey that fits you flat. Measure the chest across the garment and the back length using the points shown in the seller chart. Record the units. Check whether the chart uses flat width or full circumference before comparing the numbers.'],
    ['Check the exact option', 'Open the original marketplace listing from CNFansSP. Compare the selected team, color and size with the option imported into Oopbuy. Ask about customization before submitting if the seller requires separate instructions.'],
    ['Confirm a measurement discrepancy', 'If inspection photos are provided, use images that show the entire tape and garment endpoints. If the placement is unclear or the size label differs, ask the agent to confirm the measurement before authorizing shipment.'],
  ], ['CNFansSP Jersey-60 example', sample]],
  ['marketplace-links', 'Weidian, Taobao and 1688 links in Oopbuy', 'Keep the marketplace and the product ID together when comparing listings.', [
    ['Identify the source domain first', 'Open the seller link on CNFansSP and check whether it goes to Weidian, Taobao or 1688. Preserve the original link. A numeric ID only has meaning within the marketplace that assigned it.'],
    ['Let the platform interpret the link', 'Open the Oopbuy option provided by CNFansSP or try pasting the original seller URL into Oopbuy. For Weidian, the Oopbuy product route can include the Weidian ID directly. Use the source listing to verify the imported title and options for each marketplace.'],
    ['Compare the sale unit', 'Check whether the displayed price covers a single item, a set or a minimum quantity. Similar listings can have different variants and seller terms. Compare the final order contents before paying.'],
  ], ['Oopbuy ordering guide', agent], ['Weidian route reference', converter]],
].map(([slug, title, summary, sections, ...sources]) => ({slug, title, summary, sections, sources}))

export const questions = [
  ['How are Oopbuy shipping quotes estimated?', 'Open the Oopbuy estimator with your destination and expected parcel weight. Compare the quote again when the warehouse has final measurements.'],
  ['What should I check in Oopbuy QC photos?', 'Confirm the variant, size label, quantity and visible condition. Ask about unclear details before submitting the parcel.'],
  ['Where is the Weidian ID for Jersey-60?', 'Its CNFansSP detail page displays 7632511460. The original Weidian item URL carries the same number in itemID.'],
  ['What is an Oopbuy spreadsheet?', 'It is a directory for finding listings and opening them through Oopbuy. This directory uses CNFansSP for catalog entries.'],
  ['How do I search the catalog?', 'Type a product name or category term. The search opens matching results on CNFansSP.'],
  ['Where do category links go?', 'Each category goes to the matching CNFansSP category page.'],
  ['Where do product photos come from?', 'Product images are referenced directly from CNFansSP. Open the source detail page for the gallery.'],
  ['Which number is the CNFansSP page ID?', 'For Jersey-60, the source page ends in 6667.html. That page displays the marketplace item ID separately.'],
  ['How do I register for Oopbuy?', 'Use the Sign up button to open the official Oopbuy registration page.'],
  ['How do I order a product I found here?', 'Open its CNFansSP page, select Oopbuy under purchase platforms and confirm the imported seller listing and variant.'],
  ['What if the agent link shows the wrong option?', 'Open the original seller URL and compare its title and options. Review the agent’s variant selection before paying.'],
  ['What if the seller page is unavailable?', 'Check whether the listing was removed or changed. Search CNFansSP for another listing and verify the seller and variant.'],
  ['How can I compare jersey sizes?', 'Measure a jersey that fits you and match the seller chart’s measurement points and units.'],
  ['Where do I check personalization?', 'Read the original seller’s options and contact instructions. Confirm names, numbers or other custom details before ordering.'],
  ['How do I know which price applies?', 'Compare the chosen variant and current charges on the Oopbuy order page. Catalog prices are reference values.'],
  ['Why can a bulky parcel cost more?', 'Check whether your shipping line bills by volumetric weight and how it handles packed dimensions.'],
  ['Can I combine warehouse items?', 'Compare consolidation options for eligible items in your warehouse and review the available routes before submitting.'],
  ['When should I raise an inspection issue?', 'Contact Oopbuy while the item is still in the warehouse. Include the order number and the photo or measurement showing the issue.'],
  ['Where do I check return and exchange terms?', 'Check your order’s current after-sales options and the seller’s applicable terms before shipping internationally.'],
  ['How do I track the international shipment?', 'Use the tracking number shown for the submitted parcel. The seller’s domestic shipment has its own tracking reference.'],
  ['How do I check a shipping coupon?', 'Review its expiry, eligible charges and minimum spend in your account. Confirm the applied value in the checkout summary.'],
]
