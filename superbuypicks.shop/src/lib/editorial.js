const official = 'https://www.superbuy.com/en/';
const sources = {
  tutorial: [official + 'page/noviceguide/', 'Superbuy shopping tutorial'],
  estimator: [official + 'page/query/freight/', 'Superbuy shipping calculator'],
  help: [official + 'page/help/', 'Superbuy Help Center'],
  home: [official, 'Superbuy official site'],
  catalog: ['https://www.cnfanssp.com/AllProducts/6667.html', 'CNFansSP Jersey-60 listing'],
  spreadsheet: ['https://rep.tools/guides/superbuy-spreadsheet', 'Rep.tools spreadsheet guide'],
  qc: ['https://blog.sugargoo.com/sugargoo-superbuy-mulebuy-kakobuy-check-qc-photos/', 'Sugargoo QC comparison'],
  packing: ['https://sugargootop.com/guides/sugargoo-package-consolidation', 'Sugargoo Spreadsheet packing guide']
};

export const articles = [
  {
    slug: 'superbuy-spreadsheet', title: 'Superbuy Spreadsheet: Find and Verify a Product',
    date: '2026-12-01', description: 'Follow a CNFansSP listing to the original seller and match it to the Superbuy order form.',
    refs: [sources.catalog, sources.home, sources.spreadsheet],
    sections: [
      ['Start with a listing you can identify', 'Search the CNFansSP catalog by product name or browse a category. Open the detail page and record the original seller address, product title and applicable options. A spreadsheet title is a useful shorthand, but a similar title can lead to a completely different seller or version.'],
      ['Try the Jersey-60 example', 'The CNFansSP detail page ends in /6667.html. The Weidian seller link carries itemID=7632511460. Use the seller ID to match tabs or share the item with someone else. If you copy only 6667 into a shopping agent, you are giving it the catalog’s page number instead of the marketplace listing.'],
      ['Check the agent page before ordering', 'Open the Superbuy button from the source product page or paste the original seller URL into Superbuy. Match the photo, option labels and quantity with what you saved. If the page loads without the item title or returns a placeholder price, return to the seller listing and confirm the correct variant and price before placing an order.'],
      ['Keep the source handy', 'Save the seller URL and your selected option in your own order notes. You can use both to check warehouse photos and clarify a discrepancy. The catalog makes discovery easier, and the agent checkout is where you confirm the actual charges and what the buyer should order.']
    ]
  },
  {
    slug: 'how-to-order', title: 'How to Order on Superbuy: From Product Link to Parcel',
    date: '2026-12-01', description: 'Understand the item purchase, warehouse inspection and international shipping stages.',
    refs: [sources.tutorial, sources.help],
    sections: [
      ['Submit the right item', 'Sign in on Superbuy and paste the original product link. Select the seller’s size, colour and quantity. If a label is unclear, cross-check it against the original seller page and write the exact option in your order notes. Review what the buyer is being asked to purchase before you pay.'],
      ['Separate the two payments', 'In a standard agent order, the product and applicable domestic delivery charges come first. International shipping is arranged after your items reach the warehouse. Keep enough room in your budget for the second payment, packing choices and any applicable destination fees.'],
      ['Review the item in the warehouse', 'Find the warehouse entry and open its QC photos. Match the tag, option and quantity to your order. When the photos leave an important question unanswered, ask for a close-up or measurement while the item is still held at the warehouse.'],
      ['Submit the parcel and save the record', 'Choose which warehouse items to include, enter the delivery address and compare available routes. Review the final packing choices and current route terms before paying. After dispatch, save the parcel number alongside your order number so you can identify both if you need support.']
    ]
  },
  {
    slug: 'qc-photos', title: 'Superbuy QC Photos: What to Check Before Shipping',
    date: '2026-12-01', description: 'Use warehouse pictures to check the variant, condition, sizing and contents of your own order.',
    refs: [sources.home, sources.help, sources.qc],
    sections: [
      ['Match the order first', 'Open the warehouse record tied to your purchased order. Compare the colour label, size tag and number of units with the original order. Photos shared by other shoppers can help you compare styles, but you need the warehouse record tied to your parcel to verify the unit you received.'],
      ['Look for defects in a useful order', 'Start with full-item photos for obvious colour, cut and shape differences. Then inspect seams, closures and surface marks. If a photo makes a spot look ambiguous, request one close-up under clearer lighting and say exactly where the warehouse should look.'],
      ['Ask for measurements that help you decide', 'For a jersey, specify a flat chest width measured from armpit to armpit and a length from the shoulder to the hem. Compare those results with a similar garment you own. Record whether the seller chart describes flat width or full circumference.'],
      ['Resolve discrepancies before dispatch', 'Keep a copy of the original option and note which photo shows the mismatch. If you need an exchange or return, open the appropriate request while the item remains in storage and confirm the seller’s terms and deadlines with support.']
    ]
  },
  {
    slug: 'shipping-calculator', title: 'Superbuy Shipping Calculator: How to Compare Estimates',
    date: '2026-12-01', description: 'Compare eligible routes using the same destination, packed weight and box dimensions.',
    refs: [sources.estimator, sources.tutorial],
    sections: [
      ['Compare like for like', 'Enter the destination and any requested postcode details. Use one set of parcel measurements for every route comparison. If you only have seller weights, label the result as an early estimate and run the comparison again once the packed measurements are available.'],
      ['Check what the route charges by', 'Physical weight comes from the scale. Dimensional weight depends on the parcel dimensions and the route’s calculation method. Open the route terms and look for the billing rule, rounding steps and size limits. A bulky lightweight parcel can cost more than a heavier compact one.'],
      ['Read beyond the estimated price', 'Look at eligible contents, tracking coverage, insurance options and any stated taxes or destination handling. Keep a screenshot of the comparison and note the packed dimensions it used. Those details help you understand a difference between the estimate and later charges.'],
      ['Recalculate after packing changes', 'If you remove an outer box or add protective material, update all three dimensions as well as weight. A packing change only improves price when it moves the parcel into a cheaper billable step or makes another suitable route available.']
    ]
  },
  {
    slug: 'parcel-consolidation', title: 'Superbuy Parcel Consolidation: Combine or Split Your Items?',
    date: '2026-12-01', description: 'Choose which warehouse items to pack together and compare the actual parcel trade-offs.',
    refs: [sources.tutorial, sources.estimator, sources.packing],
    sections: [
      ['List what is ready to ship', 'Start with items that have passed your photo review. Mark anything awaiting exchange, a better photo or a seller reply. Create a short list of the items you can send now and note the storage status of anything you might hold back.'],
      ['Compare one parcel with two', 'Estimate the dimensions and weight of both layouts. Consolidation can remove duplicate outer packaging, but a larger carton may trigger a dimension limit or a different weight step. Compare the total cost across both layouts using the same destination.'],
      ['Separate incompatible contents', 'Confirm that your preferred route accepts every item in the consolidated box. If one item limits the available routes, compare sending it separately against changing the route for the whole order. Include tracking and protection in the comparison.'],
      ['Leave clear packing instructions', 'Name the item whose retail box you want to retain or remove, and call out fragile contents. Review any packing service costs and confirm that the package still protects the goods. After dispatch, keep the warehouse item IDs with the parcel record.']
    ]
  },
  {
    slug: 'rehearsal-packing', title: 'Superbuy Rehearsal Packing: When to Ask for Packed Measurements',
    date: '2026-12-01', description: 'Work out whether an advance packing estimate will help you choose a shipping route.',
    refs: [sources.tutorial, sources.estimator, sources.help],
    sections: [
      ['Identify the reason to measure early', 'Advance packing information is most valuable when you are comparing routes with strict size limits, combining bulky items or deciding whether to split a parcel. If the package is small and you have only one suitable route, the result may have little effect on that decision.'],
      ['Specify the proposed parcel', 'Group the exact warehouse items you intend to ship. Write down which retail boxes to keep, which packaging can be removed and which items need protection. The measured carton should correspond to the packing choices you actually plan to submit.'],
      ['Re-run your comparisons', 'Use the reported weight, length, width and height in the shipping calculator. Check actual versus dimensional billing on each eligible route. If a dimension still puts the carton over a limit, compare an adjusted packing configuration or a split before filing the final parcel request.'],
      ['Check service availability and the final bill', 'The account interface and current service terms determine how packing services are requested and priced. Keep the measurements for reference and compare them with the submitted parcel details. Final charges can differ when the delivered packing configuration changes.']
    ]
  },
  {
    slug: 'weidian-to-superbuy', title: 'Weidian to Superbuy: Verify the Original Product Link',
    date: '2026-12-01', description: 'Recognize a usable Weidian product URL and troubleshoot a failed import.',
    refs: [sources.catalog, sources.home, sources.tutorial],
    sections: [
      ['Copy a product-specific URL', 'For Jersey-60, CNFansSP links to a Weidian item page whose itemID is 7632511460. A store homepage or a category address points to multiple items. Use the full product address when you want Superbuy to open a specific listing.'],
      ['Compare the imported information', 'After pasting the link into Superbuy, check that the listing title and photos correspond to the source. Marketplace pages can be edited by sellers and options can change. If the agent lists a translated option, confirm its position and label on the source page before selecting it.'],
      ['Troubleshoot without changing the item ID', 'Open the original address in another tab. If it opens a store, search result or login screen, return to the source detail page and copy its actual seller link. If the seller page loads but the agent cannot fill the product fields, check Superbuy’s available enquiry options.'],
      ['Save the exact variant details', 'Record the seller version, size and quantity next to the full URL. If the seller displays a price range, match the selected variant with the displayed amount and review any domestic delivery charges when the agent accepts the order.']
    ]
  },
  {
    slug: 'tracking', title: 'Superbuy Tracking: Warehouse, Dispatch and Local Delivery',
    date: '2026-12-01', description: 'Find the right tracking number and interpret delayed or changing carrier updates.',
    refs: [sources.tutorial, sources.help],
    sections: [
      ['Identify the shipment stage', 'The seller’s domestic shipment ends at the warehouse. The international parcel begins after you submit your selected warehouse items and Superbuy sends the carton out. Check the warehouse or parcel record based on which part of the journey you are trying to trace.'],
      ['Keep the parcel and carrier numbers together', 'Open the parcel record after dispatch and save the displayed tracking number. If a local delivery carrier is named later, record its reference as well. A route may show a handoff after international transit or customs processing, so consult the carrier named for the latest stage.'],
      ['Read event history in context', 'A label can be generated before carrier pickup. Compare the timestamps for label creation, acceptance, transit and local delivery. Look for a carrier notice or an address issue if the history explicitly requests action.'],
      ['Prepare a support request with evidence', 'If tracking remains unclear beyond the route’s stated guidance, collect your parcel number, carrier number, latest event and timestamp. Contact support from the parcel record when possible. That gives support enough context to identify the shipment without sharing your address in a public forum.']
    ]
  },
  {
    slug: 'returns-and-exchanges', title: 'Superbuy Returns and Exchanges: Act While Items Are in Storage',
    date: '2026-12-01', description: 'Document an issue and check seller eligibility before committing it to an international parcel.',
    refs: [sources.help, sources.tutorial],
    sections: [
      ['Find the original order and current status', 'Open the order and the matching warehouse item. Note when the warehouse received it and whether it has already been included in a parcel request. A seller return before export follows a different process from an issue reported after international delivery.'],
      ['Describe the exact mismatch', 'Attach the relevant QC photo and include the ordered variant, observed discrepancy and requested outcome. For sizing, ask whether the difference comes from the measurement method or an incorrectly sent option. For missing units, state the ordered and observed quantities.'],
      ['Confirm terms before the warehouse acts', 'Seller eligibility, service charges, domestic postage and available deadlines vary. Verify the current terms through the order’s after-sales options or Superbuy support. Keep the item out of the outgoing parcel while the request is being reviewed.'],
      ['Check the replacement separately', 'If you choose an exchange, wait for the replacement to be received and review its own warehouse record. Compare the new images and measurements before submitting it for shipping. Save the original and replacement order references in case you need to follow up.']
    ]
  },
  {
    slug: 'superbuy-vs-sugargoo', title: 'Superbuy vs Sugargoo: Compare the Same Order',
    date: '2026-12-01', description: 'Use one item, destination and packing scenario to compare two shopping agents.',
    refs: [sources.home, sources.estimator, sources.qc, sources.packing],
    sections: [
      ['Use the same starting information', 'Pick one seller URL and variant, then enter the same destination and estimated package measurements on each service. Differences in currency settings or parcel assumptions can make the first quotes look farther apart than they really are. Record the quote date with the figures.'],
      ['Compare item and parcel costs together', 'List the item price, domestic delivery, any optional photos or packing services and international shipping. Compare routes that actually accept your items. Read current insurance and after-sales terms if replacing the item would be costly.'],
      ['Compare the review process', 'Use the competitor’s QC guide to identify which inspection and photo options to verify in both current interfaces. Look for the ability to inspect labels, request measurements and contact support from an order record. Check storage dates if you expect multiple orders to arrive weeks apart.'],
      ['Decide for this parcel', 'A service suitable for a small shirt order may present a different set of routes for a large carton. Choose based on the quotes and options for your particular parcel. Keep the inputs so you can repeat the comparison when the warehouse has final measurements.']
    ]
  }
];

export const faq = [
  ['What is a Superbuy spreadsheet?', 'A product directory that helps you find seller listings to review before placing an agent order.', 0],
  ['Where do I register for Superbuy?', 'Use the official Superbuy registration button in the site header.', 1],
  ['Where does spreadsheet search go?', 'It opens the matching CNFansSP search results for the keywords you enter.', 0],
  ['Where do the product and category links go?', 'Both go to their matching listings or category pages on CNFansSP.', 0],
  ['What does product ID 7632511460 identify?', 'It identifies the Weidian listing linked from CNFansSP’s Jersey-60 detail page, numbered 6667.', 6],
  ['Can I paste a Weidian link into Superbuy?', 'Use the full product URL with its itemID and verify the imported product and option.', 6],
  ['Why do I see a blank product title or zero price?', 'The agent may not have loaded the listing. Open the original seller URL and check the item and price before ordering.', 6],
  ['When do I pay international shipping?', 'Compare and submit international shipping after the items reach the warehouse and you choose what to pack.', 1],
  ['What are Superbuy QC photos?', 'Warehouse photos of the items received for your order. Use them to verify the selected variant and condition.', 2],
  ['Can I use someone else’s QC photos?', 'They are useful for comparison. Check your own warehouse photos before dispatch.', 2],
  ['How do I check jersey sizing?', 'Request a flat chest width and length, then compare them with a similar garment you own.', 2],
  ['What do I enter in the shipping calculator?', 'Start with the destination, parcel weight and dimensions. Use packed measurements when possible.', 3],
  ['Why is calculated shipping higher than expected?', 'Check the route’s size limits, billable weight and rounding rules, especially for bulky boxes.', 3],
  ['Can I ship several warehouse orders together?', 'Choose the eligible warehouse items you want to combine and check the resulting carton against the route rules.', 4],
  ['Should I remove a shoe box?', 'Compare space savings and protection. Specify which box to remove and confirm the new measurements.', 4],
  ['What is rehearsal packing?', 'It establishes packed measurements for a planned parcel so you can compare routes and packing choices.', 5],
  ['Does rehearsal packing guarantee the final charge?', 'Confirm the final charge when you submit the parcel. Packing and route changes can alter it.', 5],
  ['Where do I find my tracking number?', 'After dispatch, look in the parcel record in your Superbuy account.', 7],
  ['Why are there two tracking numbers?', 'The domestic delivery to the warehouse and the international parcel are separate shipment stages.', 7],
  ['What if the wrong size arrives at the warehouse?', 'Save the QC evidence and use the order’s after-sales options before adding it to an outgoing parcel.', 8],
  ['Can every item be returned?', 'Eligibility depends on the seller, item and timing. Check current terms in the order before proceeding.', 8],
  ['How should I compare Superbuy with Sugargoo?', 'Use the same listing, destination, dimensions and route eligibility when comparing costs and services.', 9]
];
