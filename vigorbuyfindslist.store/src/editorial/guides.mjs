const official = 'https://vigorbuy.com/';
const buying = 'https://vigorbuyfindsheet.com/guides/how-to-buy/';
const answers = 'https://vigorbuyfindsheet.com/faq/';
const sourceCatalog = 'https://www.cnfanssp.com/AllProducts/';
const jersey = 'https://www.cnfanssp.com/AllProducts/6667.html';
const shipping = 'https://spreadsheet-vigorbuy.com/vigorbuy-shipping';
const comparison = 'https://www.cnbuypilot.com/vigorbuy/tutorial';

export const guides = [
  {
    slug: 'vigorbuy-spreadsheet',
    title: 'How to use a VigorBuy spreadsheet',
    summary: 'Find a specific product, confirm the seller listing and keep track of the item you chose.',
    sections: [
      ['Start with a product or category', 'If you know what you want, enter a product name or an item ID in the search box. For a general search, open Categories and pick a product type. Both routes take you to CNFansSP. Open a result and record the seller listing URL before comparing candidates.'],
      ['Compare listings side by side', 'Keep the item name, seller URL, listed price and your preferred variant together. A shared product name or stock photo can refer to different sellers, so use the marketplace ID when rechecking the listing. If a product detail page has no sizing or variant information, consult the seller page.'],
      ['Move the shortlist to VigorBuy', 'Open the listing through the purchase button when one is available. Otherwise paste the original seller URL into VigorBuy. Match the seller ID, check that your size and color are currently available, and review the order total. Save the agent order number after purchase so the listing stays tied to the right warehouse item.'],
    ],
    sources: [sourceCatalog, buying],
  },
  {
    slug: 'vigorbuy-first-order',
    title: 'How to buy on VigorBuy for the first time',
    summary: 'Follow your first item from signup to the warehouse and onward to an international parcel.',
    sections: [
      ['Prepare one item', 'Use the VigorBuy registration page on its official domain. Keep the original marketplace URL and your selected size, color and quantity ready. For a first order, one item helps you follow each stage and spot problems before repeating the process.'],
      ['Review the first payment', 'Open the exact listing in VigorBuy and check the option names and figures in the order summary. Record the item price and any domestic delivery charge shown. Confirm the shipment destination separately when you create a parcel, since international freight is assessed at that later stage.'],
      ['Wait for the warehouse check', 'Use the order record to follow the seller shipment. When the item appears in the warehouse, compare the photos and quantity against your order. Resolve any discrepancy before submitting the parcel. Review the packing options, available routes and final freight quote before confirming dispatch.'],
    ],
    sources: [official, buying, comparison],
  },
  {
    slug: 'vigorbuy-weidian-links',
    title: 'How to open Weidian links on VigorBuy',
    summary: 'Use the original seller URL and verify the product ID when switching from CNFansSP to VigorBuy.',
    sections: [
      ['Find the source ID', 'On the CNFansSP Jersey-60 page, the catalog path ends in 6667.html and the product ID is 7632511460. Open the Weidian link and compare its itemID parameter. Use that marketplace ID with the seller link when checking the item on VigorBuy.'],
      ['Open the matching purchase route', 'Public examples use the VigorBuy route /product/2/ followed by the Weidian ID. You can also paste the full Weidian link into the official site to open the listing. Compare the title, gallery and variants after the page loads. Select the exact option shown by VigorBuy before proceeding.'],
      ['Diagnose an import problem', 'Try opening the original seller URL. When the seller link opens but VigorBuy cannot import it, record the URL and the error for support. When the seller listing is unavailable, compare any replacement listing as a separate product with its own seller ID and available variants.'],
    ],
    sources: [jersey, buying, 'https://vigorbuywithqc.com/about'],
  },
  {
    slug: 'vigorbuy-taobao-1688',
    title: 'How to import Taobao and 1688 links into VigorBuy',
    summary: 'Identify the original marketplace and check what the listing actually sells before ordering.',
    sections: [
      ['Keep the full marketplace URL', 'Open the original link from the product record and copy the address after any marketplace redirect. If all you have is another agent’s link, open it and look for the original seller listing. Retain the marketplace and item identifier together when you save the product.'],
      ['Check unit price and quantity', 'After importing the listing into VigorBuy, confirm the seller, specification and quantity. Check whether the displayed price depends on a variant or minimum quantity, especially for bulk-oriented listings. Review what the price covers if the seller offers sets, accessories or several options under one listing.'],
      ['Confirm the option before payment', 'Compare the selected option against the marketplace page and save its original label for reference. If a variant is ambiguous or missing after import, provide the source URL and exact variant to support so it can identify your intended listing.'],
    ],
    sources: [official, 'https://vigorbuywithqc.com/about', 'https://rep.tools/guides/vigorbuy-spreadsheet'],
  },
  {
    slug: 'vigorbuy-qc-photos',
    title: 'How to check VigorBuy QC photos',
    summary: 'Identify which photos show your order and review the item before you release it for shipping.',
    sections: [
      ['Identify the image source', 'Seller photos show how the listing is presented. Historical warehouse photos may show what a previous customer received. For your own purchase, open the inspection images linked to the corresponding order in your VigorBuy warehouse.'],
      ['Review each item systematically', 'Match the order number first. Check the visible color, quantity, labels and condition against your order. For footwear, look at both shoes and the size labels. For clothing, look at the front and back and check any visible measurements against the size you selected.'],
      ['Ask for the information you need', 'If the images leave an important detail unclear, specify the item, angle or measurement you need and check the available support options. Keep the order number and photo references together. If you see a discrepancy, resolve the next action before releasing the item for international dispatch.'],
    ],
    sources: [buying, answers],
  },
  {
    slug: 'vigorbuy-size-chart',
    title: 'How to use a VigorBuy size chart',
    summary: 'Compare the seller’s actual measurements with something you already own.',
    sections: [
      ['Choose a comparable item at home', 'Measure a similar item that fits as intended. Lay clothing flat and note chest width, length or inseam as appropriate. For shoes, follow the seller’s guidance about whether the chart uses foot length or insole length. Record the measurement unit.'],
      ['Match the seller’s measurement method', 'Check whether the listed chest dimension represents flat width or circumference. Compare the same unit and measurement points. When two sizes are close, look at the relevant fit preference and fabric stretch, then confirm the selected option on the VigorBuy order page.'],
      ['Use warehouse evidence before dispatch', 'Look for the size tag in the QC photos and compare any visible measurements with the listing. If the label and your order differ, keep the photos and order number together when contacting support. If a critical measurement is missing, ask what photos or measurements are available.'],
    ],
    sources: [answers, buying],
  },
  {
    slug: 'vigorbuy-shipping-calculator',
    title: 'How to use the VigorBuy shipping calculator',
    summary: 'Compare routes with the same destination, packing measurements and product type.',
    sections: [
      ['Enter comparable inputs', 'Start with the destination country, expected packed weight and package dimensions. If you are estimating before warehouse intake, record your assumptions and rerun the comparison after packing. Route availability may depend on the item type as well as the destination.'],
      ['Compare the basis for the quote', 'Check which routes use actual or volumetric weight and how each route rounds or applies minimum weight. Compare estimated price, delivery window and restrictions for the same parcel. Keep the comparison date because the route list and quotes can change.'],
      ['Recheck at parcel submission', 'Select the packing options you actually intend to use. Recheck the size and weight shown after packing, then confirm address, route and freight total. If you are comparing protection options, evaluate the coverage terms shown for the chosen route alongside its price.'],
    ],
    sources: [official, buying, shipping],
  },
  {
    slug: 'vigorbuy-parcel-consolidation',
    title: 'How to consolidate a VigorBuy parcel',
    summary: 'Decide which warehouse items to ship together and review how packing affects the route.',
    sections: [
      ['Review stocked items', 'Open the warehouse and match each item to its order number. Finish any QC review and settle order issues before creating a parcel. Keep a separate list of items still in domestic transit so you can decide whether to wait for them.'],
      ['Compare one parcel with multiple parcels', 'For a single shipment, check the packed weight, dimensions and contents against route limits. Multiple parcels may change route eligibility and minimum charges. Compare the estimates with the same destination and similar packing protection.'],
      ['Confirm the packing instructions', 'Review which original packaging you want to keep and whether a fragile item needs extra protection. Check the revised parcel dimensions and price once packing is confirmed. Make sure the selected line accepts all contents and retain the parcel record after submission.'],
    ],
    sources: [official, buying],
  },
  {
    slug: 'vigorbuy-parcel-tracking',
    title: 'How to track a VigorBuy parcel',
    summary: 'Tell the seller delivery number apart from the international tracking number.',
    sections: [
      ['Identify the stage', 'Before warehouse intake, use the VigorBuy order record to check the domestic shipment from the seller. After the agent ships your international parcel, open the parcel record and use the tracking number shown there with the carrier associated with that route.'],
      ['Read events in order', 'Write down the most recent dated event, the carrier and the tracking number. Compare the agent’s parcel status with the carrier’s public history. If the route transferred the parcel to a local carrier, check whether the record provides a second number for final delivery.'],
      ['Prepare a support request', 'If tracking stalls, record the last scan, destination, route and parcel number. Check the timeframe shown for your selected service before asking about an investigation. Keep your order and parcel reference handy if the issue involves an individual item inside a consolidated shipment.'],
    ],
    sources: [official, buying, answers],
  },
  {
    slug: 'vigorbuy-returns',
    title: 'How to ask about VigorBuy returns and exchanges',
    summary: 'Collect evidence, check eligibility and get a decision before forwarding the item.',
    sections: [
      ['Document what you received', 'Compare the warehouse photos with the order confirmation. Record the selected variant, quantity, order number and a clear description of the discrepancy. Save the seller listing and relevant photos so support can locate the exact issue.'],
      ['Confirm the seller’s terms', 'Open the order and check the terms and available after-sales action for that item. Ask whether an exchange, return or another resolution is possible and clarify who would pay any domestic return or replacement cost. Eligibility and deadlines can vary by seller and product.'],
      ['Avoid conflicting actions', 'Keep the affected item out of new parcels while the request is being reviewed. If the item has already been forwarded, provide the parcel number as well as the order number and ask which options are still available. Keep the resolution in the order record.'],
    ],
    sources: [answers, comparison],
  },
];

export const faq = [
  ['where-to-start', 'Where do I start with the VigorBuy spreadsheet?', 'Search by product name in the preview or use a category. CNFansSP opens the results and provides the original seller listing on the detail page.'],
  ['item-id', 'What does product ID 7632511460 identify?', 'It identifies the Weidian listing for Jersey-60. The CNFansSP detail page ends in 6667.html.'],
  ['warehouse-qc', 'Where are the QC photos for my order?', 'Check the matching item in your VigorBuy warehouse after receipt and inspection. Compare the photos with your selected size, color and quantity before shipping.'],
  ['data-source', 'Where do the product data and pictures come from?', 'The preview reads the catalog, listed prices and photos from CNFansSP. Product purchases take place on VigorBuy or the original marketplace.'],
  ['search', 'Can I search by product name or item ID?', 'Yes. Submit either value to CNFansSP. If an ID has no search result, open the original seller URL to verify the listing directly.'],
  ['categories', 'Where do category links go?', 'Each category opens its corresponding CNFansSP category. Select a listing there to see its product photos and seller link.'],
  ['account', 'Where do I register for VigorBuy?', 'Use the registration button in the header to open the official VigorBuy sign-up page.'],
  ['browse-account', 'Do I need an account to browse?', 'The preview and the public CNFansSP catalog are available for browsing. Use your VigorBuy account for placing and managing orders.'],
  ['weidian', 'How do I open a Weidian listing on VigorBuy?', 'Copy the original Weidian link from CNFansSP and paste it on VigorBuy. Confirm that the listing and item ID match.'],
  ['taobao-1688', 'Can I use Taobao and 1688 links?', 'VigorBuy supports imports from these marketplaces. Paste the original product URL and verify that the option and quantity you need are available.'],
  ['unavailable', 'What if VigorBuy cannot import a listing?', 'Open the original seller link to check its status. If the seller listing works, send the source link and an image or description of the error to VigorBuy support.'],
  ['currency', 'What currency are the catalog prices in?', 'The catalog displays the source prices in Chinese yuan. Check the amount and currency shown on VigorBuy before paying.'],
  ['shipping-price', 'Does the catalog price include international freight?', 'Use the VigorBuy parcel submission quote for international shipping. Compare it separately with the seller price and any domestic delivery charge.'],
  ['variants', 'How do I confirm the correct variant?', 'Compare the color, size, quantity and any specifications on the seller page with the selected option in VigorBuy. Save the seller label if you need to ask for help.'],
  ['sizes', 'What if the seller uses unfamiliar sizing?', 'Use the seller’s measurement table and check its units. Compare the same measurements against a similar item you already own.'],
  ['photo-types', 'How do seller photos and warehouse QC photos differ?', 'Seller photos illustrate the listing. The warehouse pictures attached to your order show the specific item received for inspection.'],
  ['extra-pictures', 'Can I ask for another warehouse photo?', 'Check the available photo or support options for the item. Specify the detail, camera angle or measurement you need.'],
  ['wrong-item', 'What if the warehouse shows the wrong item?', 'Keep the order number and QC images, note what differs and contact VigorBuy through the order before submitting that item in a parcel.'],
  ['calculator', 'Which inputs should I use for a freight estimate?', 'Use the actual destination and your best estimates for packed weight and dimensions. Compare routes again when the warehouse measurements are available.'],
  ['consolidation', 'Can I group orders into one parcel?', 'The VigorBuy warehouse lets you select stocked items for packaging. Check route limits, compatibility and the resulting quote before you submit.'],
  ['tracking', 'Where do I find international tracking?', 'After international dispatch, check the parcel record in your VigorBuy account for the carrier and tracking number.'],
  ['stalled-tracking', 'What should I do if parcel tracking stops updating?', 'Record the latest scan date, parcel number and carrier. Check the route’s expected timeframe and include those details if you contact support.'],
  ['returns', 'Can I return an item from the warehouse?', 'Check the item’s seller terms and the available after-sales options in VigorBuy. Request a decision while the item is still in the warehouse.'],
  ['languages', 'What happens when I change the language?', 'The preview updates the current page and remembers your choice. Seller names and listing titles stay in their original wording.'],
];
