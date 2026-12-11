const cn = 'https://www.cnfanssp.com';
const vb = 'https://vigorbuy.com';
export const references = {
  catalog: ['CNFansSP', cn + '/AllProducts/'],
  example: ['CNFansSP · Jersey-60', cn + '/AllProducts/6667.html'],
  seller: ['Weidian · 7632511460', 'https://weidian.com/item.html?itemID=7632511460'],
  register: ['VigorBuy · Sign up', vb + '/signUp'],
  help: ['VigorBuy · Help Center', vb + '/help-center'],
  beginner: ['VigorBuy · Beginner Guide', vb + '/beginner-guide'],
  estimate: ['VigorBuy · Shipping Estimator', vb + '/estimation'],
  finds: ['VigorBuy Findsheets · Shopping guide', 'https://vigorbuyfindsheet.com/guides/how-to-buy/'],
  qc: ['ImgQC · VigorBuy QC Finder', 'https://www.imgqc.com/agents/vigorbuy'],
  formats: ['VigorBuy with QC · Link formats', 'https://vigorbuywithqc.com/about']
};

export const articles = [
  {
    slug: 'vigorbuy-spreadsheet',
    title: 'How to use a VigorBuy spreadsheet',
    intro: 'Use the catalog to find a seller listing, check the product details and carry the same item into VigorBuy.',
    summary: 'A practical workflow for going from a CNFansSP search to the exact seller listing.',
    sections: [
      ['Start with a product type', 'Search for a short phrase such as “Jersey” or open the matching category. The search form sends your query to CNFansSP. If a long model name returns little, remove the color or size and repeat the search. The catalog may use a simpler title than the seller.'],
      ['Record the original listing', 'Open a candidate and save its CNFansSP page together with the original marketplace link. Jersey-60 is a useful example: the catalog page is 6667, while the linked Weidian listing is 7632511460. A screenshot alone can be hard to match later, especially when different sellers reuse the same photos.'],
      ['Check the option before you order', 'Open the listing through VigorBuy and compare the seller photos, size chart and selected option. A low displayed price can correspond to a different variant. Record the exact option and the current item quote before moving to checkout. Plan international shipping separately using the estimate for your destination.'],
      ['Keep a small shortlist', 'For each candidate, record the original URL, color or model, size and selected price. Add one note about what you still need to verify. Compare two or three complete entries before selecting one. If a listing disappears, use its saved ID to confirm whether a replacement is actually from the same seller.']
    ],
    sources: ['catalog','example','finds']
  },
  {
    slug: 'vigorbuy-weidian-links',
    title: 'How to open Weidian links in VigorBuy',
    intro: 'Keep the marketplace and seller item ID together when moving a product from CNFansSP to VigorBuy.',
    summary: 'Read the seller URL and use Jersey-60 to verify a VigorBuy product link.',
    sections: [
      ['Read the seller URL', 'On the CNFansSP detail page, find the marketplace link. For Jersey-60 it opens Weidian and contains itemID=7632511460. The number 6667 belongs to the CNFansSP page. Save the complete marketplace URL so that you can check the product even if an agent link changes.'],
      ['Open the VigorBuy route', 'A Weidian example uses vigorbuy.com/product/2/7632511460. The /2/ segment identifies Weidian in this link format. For an unfamiliar marketplace, paste the full source URL into the official VigorBuy search instead of guessing a platform code. Invitation parameters are optional for this example.'],
      ['Match the listing and selected variant', 'Check the seller photos and options after the page loads. Compare text on the option selector, especially for bundles, single pieces, custom names or sizes sold as separate options. If your first view is a verification page, finish the normal site prompt and check the original product again.'],
      ['Diagnose a dead link', 'Open the source marketplace page directly. If the listing still loads, retry with its complete URL. If the seller page itself has been removed, find an active listing and check its ID and options as a new candidate. Keep the original item ID in your notes for reference.']
    ],
    sources: ['example','seller','formats','finds']
  },
  {
    slug: 'vigorbuy-qc-photos',
    title: 'How to review VigorBuy QC photos',
    intro: 'Inspect the photos for your own warehouse order while you still have time to ask for a closer look.',
    summary: 'Compare listing photos, past QC and your own warehouse inspection.',
    sections: [
      ['Identify which photos you are looking at', 'Seller images show a marketed example. Historical QC may show another buyer’s item, color or batch. Start by matching the seller ID, then check the recorded size, color and date where available. Use historical QC to decide what you want the warehouse to photograph on your own order.'],
      ['Review the item in a consistent order', 'Verify the item count, color and tag against your order. Next, inspect seams, closures and the main print or hardware. Zoom in on any area that looks irregular, then compare with the full photo so lighting and folds do not distort your judgment.'],
      ['Ask for a photo that answers one question', 'Give support the item or order reference and point to a specific location. For example, ask for a clear photo of the size tag beside the collar, or a flat chest-width measurement with the tape endpoints visible. A precise request is easier to confirm than asking for more photos in general.'],
      ['Decide before submitting the parcel', 'Save the photo and note why you think the option or condition is wrong. Check the current order status and after-sales options in VigorBuy. If you need support to review a discrepancy, ask while the warehouse still has the item and keep the parcel submission on hold until you know the available choices.']
    ],
    sources: ['beginner','finds','qc']
  },
  {
    slug: 'vigorbuy-shipping-calculator',
    title: 'How to use the VigorBuy shipping calculator',
    intro: 'Compare routes with the same destination, packed weight and dimensions before selecting a parcel option.',
    summary: 'A repeatable way to compare shipping estimates and the eventual warehouse quote.',
    sections: [
      ['Build one comparable estimate', 'Open the official estimator and select the destination. Use the units displayed by the form. Enter the best packed weight and dimensions you have, and choose the relevant product category if requested. Write those inputs down so you can use the same assumptions across the available routes.'],
      ['Compare the chargeable weight', 'Some routes account for carton volume as well as scale weight. Compare how each result describes its charging basis and limits. Two packages containing the same items can produce different estimates if one carton is much larger. Check the estimator or route details for the rule it applies.'],
      ['Run a second scenario', 'If the final box has not been measured, run one estimate for the likely parcel and another with a slightly larger box. Compare differences in the routes offered and the total. When the warehouse measures the parcel, replace the estimate with the actual measurements.'],
      ['Review the parcel quote', 'Check the chosen route, item eligibility, delivery window, insurance or packing options, and final charge as displayed in your account. Record the route and total before paying. If the estimate and checkout differ, compare weights, dimensions and optional services first.']
    ],
    sources: ['estimate','beginner','finds']
  },
  {
    slug: 'vigorbuy-first-order',
    title: 'VigorBuy first order walkthrough',
    intro: 'Follow the item from registration and variant selection through warehouse QC and parcel submission.',
    summary: 'The buying and shipping steps to review before your first order.',
    sections: [
      ['Create the account you will track the order with', 'Open the VigorBuy registration page and complete its required fields. The form shows the invitation field as optional. Save your confirmation details in your own account records so you can return to the same order and parcel history later.'],
      ['Confirm the item before the first payment', 'Open the original listing through VigorBuy, choose the color, size and quantity, and review the line items shown at checkout. Compare the selected option with the seller’s size or model chart. Start with an item whose options and expected measurements are clear.'],
      ['Wait for the warehouse check', 'Use the order status to monitor the seller step and look for the item in the warehouse view once it arrives. Compare your order with the photos before adding it to a parcel. If an option is wrong, save the photo and the order reference for support.'],
      ['Submit the parcel when your items are ready', 'Pick the stocked items you want to ship together and review the packed measurements, destination and available routes. Read the final breakdown before paying. Record the parcel or tracking reference after submission so that you can tell shipment updates apart from earlier seller updates.']
    ],
    sources: ['register','beginner','finds']
  },
  {
    slug: 'vigorbuy-size-chart',
    title: 'How to read a seller size chart on VigorBuy',
    intro: 'Measure a similar garment you already own and compare like-for-like measurements.',
    summary: 'Compare lengths and widths across sellers, then check the same measurement in QC.',
    sections: [
      ['Choose a comparison garment', 'Pick an item that fits the way you want the new one to fit. Lay it flat without stretching it. For a jersey or shirt, record width across the chest, shoulder width and length from a consistent starting point. For pants, record the flat waistband, rise and inseam.'],
      ['Read the heading and units on the chart', 'Some charts present a flat width, while others show a circumference. Verify which convention the seller uses before comparing numbers. Compare centimetres with centimetres and check whether the seller describes the garment or the body. If the chart is a picture, zoom in on the column headings.'],
      ['Choose by fit priorities', 'Compare two adjacent sizes to your notes. Give the most weight to the dimension that affects wear, such as chest width for a fitted jersey or inseam for trousers. If you fall between sizes, write down the trade-off so you can review it before checking out.'],
      ['Verify the option when it reaches the warehouse', 'Check the tag against your chosen size. If the photo leaves a measurement uncertain, ask support for a flat measurement in the same position you used at home. Save the chart and the tape photo together so you can describe any mismatch clearly.']
    ],
    sources: ['finds','example']
  },
  {
    slug: 'vigorbuy-warehouse-parcel',
    title: 'VigorBuy warehouse and parcel workflow',
    intro: 'Track each item until it has arrived and passed your review, then choose what to pack together.',
    summary: 'Manage several item orders and one international parcel without losing track of either.',
    sections: [
      ['Keep item records separate', 'For each item in a multi-seller order, note the option, quantity and the seller listing. Check item status separately because sellers can dispatch at different times. Compare each line with what has appeared in the warehouse rather than treating the first warehouse arrival as the whole order.'],
      ['Review the items you plan to pack', 'Open each stocked item’s photos. Check tags, quantities and condition before you mark it ready for your own records. If one line still needs clarification, compare the cost and timing of waiting for that item with the current options for shipping the items already ready.'],
      ['Compare packing and route options', 'Look at the assembled parcel’s estimated or measured weight and dimensions. If the route options differ from your earlier estimate, check carton size, product restrictions and the destination in the official estimator. Review any packing choice and its displayed price before accepting the parcel quote.'],
      ['Track the parcel after dispatch', 'Save the parcel reference and carrier tracking code once assigned. Use the parcel view for international tracking and the order view for seller or warehouse questions. When contacting support, identify whether your question concerns one item or the whole parcel.']
    ],
    sources: ['beginner','estimate','finds']
  },
  {
    slug: 'vigorbuy-order-cost',
    title: 'How to estimate the total cost of a VigorBuy order',
    intro: 'Separate the listing price, the first checkout and the later parcel quote when comparing options.',
    summary: 'A worksheet for comparing current item charges and shipping without guessing fees.',
    sections: [
      ['Write down the price for the chosen variant', 'Open the product on VigorBuy and choose the exact size, color and quantity. Copy the amount shown for that selection. Record its currency and the date. The number printed in a spreadsheet can help with browsing, while the current selected listing is where to confirm the payable price.'],
      ['Save the first checkout breakdown', 'Write down the item total and any seller delivery or other line items as they are presented. Compare both candidates using the same currency. If your payment provider displays a converted amount, record that total separately so you can later reconcile it with the order.'],
      ['Estimate international freight separately', 'Use the official estimator with the destination and approximate packed measurements. Record the route and the assumptions behind its figure. If your choice depends on the shipping price, also try a larger parcel scenario to see how sensitive your comparison is to dimensions.'],
      ['Replace estimates with the quoted charges', 'Once the warehouse offers a parcel quote, update your notes with the displayed line items and any packing choices. Include a discount only when your account shows that it applies to the relevant checkout. Add the final confirmed order and parcel totals in the same currency.']
    ],
    sources: ['estimate','finds']
  },
  {
    slug: 'vigorbuy-returns',
    title: 'What to do when a VigorBuy warehouse item is wrong',
    intro: 'Record the discrepancy clearly and check the options available for that order before dispatch.',
    summary: 'Prepare a clear support request when a warehouse photo shows the wrong size, color or item.',
    sections: [
      ['Compare the photo to the order line', 'Check the selected option and item ID. Identify a specific discrepancy such as a label showing the wrong size or a photo showing a missing piece. Compare it with the seller listing and your checkout record. If the photo could be ambiguous, request a closer view of the relevant part.'],
      ['Collect the useful evidence', 'Keep the order reference, the selected option text and one or two warehouse photos. Include the source listing if it helps distinguish variants. Describe what you expected, what appears to have arrived and what you want support to check. Keep the original images available.'],
      ['Check the options for this item', 'Open the order’s after-sales actions or the official Help Center. Confirm what is available for its status and seller, including any stated deadlines or costs. A general guide cannot determine whether the platform will accept a return or exchange for a particular order.'],
      ['Resolve the item before shipping it', 'If the item is still under review, confirm its status before including it in an international parcel. Save the reply and any reference number. If the seller’s listing is replaced, check the new source ID and variant before placing another order.']
    ],
    sources: ['help','beginner','finds']
  },
  {
    slug: 'vigorbuy-broken-links',
    title: 'How to fix a broken VigorBuy product link',
    intro: 'Determine whether the product URL, seller listing or VigorBuy page is causing the problem.',
    summary: 'Recover a listing using its original marketplace URL and item ID.',
    sections: [
      ['Start with the full seller URL', 'From the CNFansSP detail page, copy the original marketplace link. If you only have a screenshot, find its original catalog entry first. For the sample Jersey-60, compare the Weidian item ID 7632511460 with the number in the original seller link.'],
      ['Check whether the item is still listed', 'Open the marketplace link itself. If the product opens, compare the seller and current options before pasting the full link into VigorBuy. If it is unavailable at the source, search for another active listing and treat its photos, variants and price as a fresh comparison.'],
      ['Look at the page VigorBuy shows', 'An official verification screen means that the site is asking for a browser check. A product page showing an unavailable variant is a different situation. After the page loads, confirm the item, option and current status rather than treating any redirect as a successful import.'],
      ['Update the saved reference', 'Keep both the current seller URL and the CNFansSP page you used to discover it. For an order already placed, retain the previous link and order reference as well. That makes it easier to explain to support which listing or item you are asking about.']
    ],
    sources: ['example','seller','formats','help']
  }
];

export const faqGroups = [
  ['catalog', [
    ['search-products','How do I search for products?','Type a short product name in the search form. It opens the matching search on CNFansSP. Try “Jersey” to see the sample product.', 'catalog'],
    ['product-id','Which ID identifies Jersey-60?','7632511460 is its Weidian item ID. CNFansSP uses page number 6667 for its catalog detail.', 'example'],
    ['catalog-source','Where do the product photos and prices come from?','The catalog reads CNFansSP during each build, and product images load from CNFansSP. Check a selected variant on VigorBuy for its current order price.', 'catalog'],
    ['categories','Where do category links go?','They open the matching CNFansSP category. Product cards open their individual CNFansSP detail pages.', 'catalog'],
    ['original-link','Where can I find the original listing?','Open the CNFansSP detail and use its seller link. The sample Jersey-60 links directly to Weidian.', 'example'],
    ['compare-variants','How can I compare two similar listings?','Save each seller URL and compare the selected color, size, product photos and quoted price. Match item IDs before comparing reviews or QC photos.', 'example']
  ]],
  ['ordering', [
    ['registration','Where do I create a VigorBuy account?','Use the registration button to open VigorBuy’s signup form. The form shows the invitation field as optional.', 'register'],
    ['browse-account','Can I browse before signing in?','This catalog and its category links are public. Use your VigorBuy account when you want to place or manage an order.', 'catalog'],
    ['weidian-in-vigorbuy','How do I import a Weidian item?','Copy the full Weidian item URL and paste it into VigorBuy search. Check the seller and selected variant after the item opens.', 'finds'],
    ['buy-sample','Where does the Jersey-60 buy button go?','It opens the VigorBuy route for Weidian item 7632511460. If VigorBuy asks for a browser check, use its standard prompt.', 'example'],
    ['price-difference','Why can the catalog price differ from checkout?','An item’s available variants and price can change after a catalog build. Check the exact variant and the line items displayed at checkout.', 'finds'],
    ['listing-unavailable','What if a product link stops working?','Check whether the original marketplace listing opens. If the seller removed it, verify the seller details and item ID on any replacement listing.', 'help']
  ]],
  ['quality', [
    ['qc-meaning','What does QC mean?','QC means quality control. The warehouse can take inspection photos so you can review the item before arranging international shipping.', 'beginner'],
    ['own-qc','Where do I see QC for my own order?','Look for the stocked item in your VigorBuy warehouse view. Open its available inspection photos from your account.', 'beginner'],
    ['historical-qc','Do earlier QC photos show my actual item?','Historical photos may show another buyer’s item or batch. Check your own warehouse photos once your order is stocked.', 'qc'],
    ['extra-photo','How do I ask for a clearer photo?','Give support the order reference and name the specific area or measurement to photograph. Check the options available for that item.', 'help'],
    ['size-chart','How should I check size before buying?','Compare the seller chart with a similar item you own. Check whether each measurement is a flat width or a circumference.', 'finds'],
    ['wrong-variant','What if QC shows a wrong color or size?','Save the inspection photo and the selected option from your order. Check the after-sales options with support before submitting that item for shipping.', 'help']
  ]],
  ['shipping', [
    ['estimate','Where can I estimate international shipping?','Use the official estimator and enter the destination and the best available packed weight and dimensions.', 'estimate'],
    ['estimate-change','Why might the final shipping quote change?','The warehouse may measure a different carton size or packed weight. Compare the final dimensions, route and packing choices with your estimate.', 'estimate'],
    ['combine-items','Can I send several stocked items together?','In the warehouse view, select the stocked items you want to include and review the parcel options offered for the selection.', 'beginner'],
    ['seller-shipping','How is seller delivery different from international shipping?','Seller delivery gets the item to the warehouse. International shipping is arranged later, when you submit the warehouse items as a parcel.', 'finds'],
    ['tracking','Where do I find a parcel tracking number?','Check the parcel details in your VigorBuy account after dispatch. Keep the parcel reference handy if you need to contact support.', 'help'],
    ['returns','Can I return an item after it reaches the warehouse?','Check the after-sales actions for that order and ask support about the seller, item status and current options before dispatch.', 'help']
  ]]
];
