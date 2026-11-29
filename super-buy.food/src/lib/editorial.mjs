export const shipping = 'https://www.superbuy.com/en/page/query/freight/';
export const help = 'https://www.superbuy.com/en/page/help/';
const novice = 'https://www.superbuy.com/en/page/noviceguide/';
const sample = 'https://www.cnfanssp.com/AllProducts/6667.html';

export const articles = [
  ['superbuy-spreadsheet', 'How to use a Superbuy spreadsheet', 'Find a listing, verify its source, and move it into Superbuy.', [
    ['Start with the item page', 'Search CNFansSP by a product name or browse a category. Open the full detail page and record the source marketplace and item number. For example, Jersey-60 has catalog page number 6667 and Weidian item number 7632511460. Copy the marketplace link if you need to open the item manually.'],
    ['Verify the option before paying', 'Check the seller’s current photos, available variants and size chart. Treat the catalog price as a reference and use the live order quote. If the seller lists several products under one title, match the actual option and its price before adding the item.'],
    ['Keep a record for QC', 'Save the listing link, selected variant and any measurement that matters. When the order reaches the warehouse, compare those notes with the inspection photos before you commit to international shipping.']
  ], sample],
  ['weidian-links', 'How to order from Weidian with Superbuy', 'Check the item ID, seller options, and purchase preview.', [
    ['Open the original listing', 'Use the Weidian link from the catalog detail page. Verify the itemID in the address and record the color or style code. Similar titles and repeated catalog rows are common, so keep both the source link and the specific option.'],
    ['Check the Superbuy preview', 'Open the Superbuy action on the catalog page where available, or paste the complete Weidian URL into Superbuy. Compare the seller name, main image and current option price with the source listing. If the page rejects the link or the item, check the agent’s current purchasing rules.'],
    ['Write a clear order remark', 'Include the exact variant text and the size from the seller’s chart. For a listing with confusing photos, describe the visible difference, such as a numbered color swatch. If a material detail matters, confirm it with customer service before payment.']
  ], novice],
  ['taobao-1688', 'Taobao and 1688 links in Superbuy', 'Compare variations, quantity requirements, and seller terms.', [
    ['Identify what the price covers', 'Check the exact Taobao variation and inspect any 1688 quantity tiers. A low displayed price can belong to an accessory, a sample, or a larger order tier. Compare the real cost for your chosen quantity and option.'],
    ['Record the listing details', 'Save the seller link, specification name, size and quantity. Copy the full listing link into Superbuy and check how the options appear after parsing. Ask customer service about conflicting quantity or pricing information before placing the order.'],
    ['Compare seller terms', 'Read the seller’s return conditions and check whether the listing is made to order. Keep screenshots of key specifications so you can compare them with the warehouse photos when the item arrives.']
  ], novice],
  ['fees', 'Superbuy fees and total landed cost', 'Build an estimate from the item price through to delivery.', [
    ['Budget the purchase stage', 'Start with the selected option price and domestic delivery. Note the exchange rate and payment charges shown during checkout. Price each item separately so that a price change in one variation does not distort the rest of your estimate.'],
    ['Budget the shipping stage', 'Add international freight and any optional packing, photography or service charges you select. Use the shipping calculator with your destination and a realistic packed size. Recalculate after the warehouse confirms the final parcel measurements.'],
    ['Keep estimates and payments separate', 'Record each estimate next to the amount actually charged. Factor in any applicable destination charges using the relevant authority’s guidance and the selected shipping line’s terms.']
  ], 'https://login.superbuy.com/en/page/guide/feecomposition/'],
  ['shipping-calculator', 'How to use the Superbuy shipping calculator', 'Compare eligible routes using the same parcel assumptions.', [
    ['Enter a realistic parcel', 'Choose the destination and warehouse, then enter the packed weight, length, width and height. Select every applicable item category. If you only know the item’s unpacked weight, leave room for its box, wrapping and the outer carton.'],
    ['Compare matching inputs', 'Keep the parcel inputs fixed while you compare available lines. Look at the estimate, time range shown, tracking and coverage, and any size or item limits. Check which charges are included so the totals are comparable.'],
    ['Run a final estimate', 'Replace your initial assumptions with warehouse measurements before submission. If a line disappears, check the destination, dimensions and item categories against the line’s eligibility criteria.']
  ], shipping],
  ['volumetric-weight', 'Superbuy volumetric weight explained', 'See how package size can change the billable weight.', [
    ['Read the line’s calculation', 'Volume-based weight uses the length, width and height of the packed parcel. The line may compare physical and volumetric weight and apply a minimum or rounding rule. Read the calculation displayed for your chosen line.'],
    ['Work through an example', 'For a line using a divisor of 6,000, a 40 × 30 × 25 cm carton yields a volumetric weight of 5 kg. If that carton physically weighs 3 kg and the line uses the greater figure, the comparison starts at 5 kg before rounding.'],
    ['Compare a second packing option', 'Ask whether bulky outer packaging can be safely removed. Estimate the smaller dimensions and check whether the lower freight offsets any packing fee or loss of protection.']
  ], shipping],
  ['qc-photos', 'How to review Superbuy QC photos', 'Check the item you received against the order you placed.', [
    ['Compare the same variant', 'Open the photos attached to your warehouse order. Compare the visible option, size label, color and quantity with your order notes. Use the seller image as a reference for shape and placement, since studio lighting can differ from inspection lighting.'],
    ['Request a specific angle', 'For a size question, ask for a flat measurement with the tape endpoints visible. For missing contents, ask for one photo showing everything delivered. A precise request is easier for the warehouse to act on than a general recheck.'],
    ['Resolve issues before shipping', 'Save the photos and open the relevant order if something looks wrong. Ask about return or exchange eligibility before you consolidate the item. Standard photos can reveal visible differences, while material performance may require a separate check.']
  ], help],
  ['warehouse-consolidation', 'Superbuy warehouse storage and parcel consolidation', 'Group eligible items and compare packing options.', [
    ['Track each item separately', 'Check when each item entered storage and record the deadline shown in your account. If one order is delayed, compare the storage time left on earlier items with the domestic delivery estimate.'],
    ['Build a proposed shipment', 'Group inspected items by destination and shipping eligibility. Compare one consolidated package with two smaller ones if an item is bulky or restricts route choice. Include packaging and service costs in the comparison.'],
    ['Confirm packing instructions', 'Decide which retail boxes you need to keep and identify fragile items that need protection. Recheck the packed dimensions and the shipping lines they qualify for before paying.']
  ], help],
  ['returns-exchanges', 'Superbuy returns and exchanges before shipping', 'Document problems early and request the right resolution.', [
    ['Open the matching order', 'Locate the warehouse order and compare the inspection photos with the paid variant. Save the picture that shows the discrepancy and note when you received the inspection update.'],
    ['Ask about eligibility and costs', 'Check the seller’s conditions and the return or exchange options shown for your order. Ask about the decision deadline, any domestic return freight and what happens if the seller declines the request.'],
    ['Check the outcome', 'Follow the order record until the seller accepts the return or the replacement arrives. For a replacement, review the new QC photos before adding the item to a parcel.']
  ], help],
  ['parcel-tracking', 'How to track a Superbuy parcel', 'Read dispatch and carrier handoff updates in the right place.', [
    ['Record the parcel number', 'Use the parcel record for international tracking and the order record for seller-to-warehouse status. Save the international tracking number and the carrier or line name.'],
    ['Read the most recent carrier event', 'Check the timestamp and location, especially around export and local carrier handoff. If a second tracking number appears, compare both timelines and check which carrier is responsible for final delivery.'],
    ['Prepare your support request', 'If the parcel has exceeded the line’s displayed estimate or shows an exception, send the parcel number, latest scan and destination to official support. Keep packing photos and any delivery evidence if you need to discuss a claim.']
  ], help]
];

export const faq = [
 ['How do I start a Superbuy order?', 'Open the Superbuy registration page, then paste the seller URL into the agent or open the linked Superbuy purchase page. Review the variants before paying.'],
 ['Where do the catalog products come from?', 'CNFansSP supplies product names, details and images. The seller and Superbuy show the current order options and terms.'],
 ['What does product ID 7632511460 mean?', 'It is the Weidian item number. CNFansSP uses 6667 for the Jersey-60 detail page, and multiple catalog rows may share a seller item number.'],
 ['Where does the search box send me?', 'It submits the keyword to CNFansSP’s product search.'],
 ['Can I browse by category?', 'Yes. The category links open the corresponding listings on CNFansSP.'],
 ['Why do similar catalog rows share an ID?', 'The source listing may offer several options. Compare option text and photos before choosing a variant.'],
 ['How do I check the current price?', 'Open the seller listing and verify the selected option in the Superbuy order preview.'],
 ['How do I order a Weidian item?', 'Copy the full Weidian link or use the Superbuy button when available on the item page.'],
 ['Can I use Taobao and 1688 links?', 'Superbuy accepts product links for supported platforms. Check the selected option and any quantity requirements.'],
 ['What should I write in an order remark?', 'Use the seller’s exact option wording and explain any special size or variant requirement.'],
 ['What fees should I budget for?', 'Consider the item, domestic and international freight, and the optional services you select. Check the live quote before paying.'],
 ['How can I estimate shipping?', 'Enter the destination, warehouse, weight, box dimensions and item category in Superbuy’s shipping calculator.'],
 ['What is volumetric weight?', 'It is a weight derived from package dimensions. Check the formula and billing rules for the chosen line.'],
 ['What are warehouse QC photos?', 'They are inspection photos associated with the warehouse order. Compare them with your selected options and order notes.'],
 ['Can I request a specific photo?', 'Check the order’s available services. Describe the exact label, dimension or angle you need.'],
 ['When should I check inspection photos?', 'Review them when they become available and resolve issues before submitting the international parcel.'],
 ['Where do I check my storage deadline?', 'Check the storage information displayed for each warehouse item in your Superbuy account.'],
 ['Can I combine warehouse orders?', 'Check whether the eligible items can be selected together when you submit a parcel. Compare route and packing limits.'],
 ['Should I keep the retail boxes?', 'Keep boxes you want for storage or protection. Ask about packing options if the boxes are bulky.'],
 ['What if an item arrives in the wrong size?', 'Open the warehouse order, attach the relevant inspection photo and ask about a return or exchange.'],
 ['Can I return an item after it ships internationally?', 'Check the seller and agent terms. If the parcel is still in the warehouse, ask about your options before submitting it.'],
 ['Where can I see international tracking?', 'Open the parcel record and use its carrier or tracking number for shipment events.'],
 ['Why is my shipping line unavailable?', 'Check destination, item restrictions, weight and size limits in the calculator and in parcel checkout.'],
 ['Is this the official Superbuy website?', 'This is an independent catalog that links to CNFansSP and Superbuy. Superbuy handles account registration and orders on its own website.']
];
