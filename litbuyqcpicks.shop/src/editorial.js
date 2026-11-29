const help = 'https://litbuy.com/help';
const converter = 'https://litbuydeals.com/tools/link-converter/';
const catalog = 'https://www.cnfanssp.com/AllProducts/';
const jersey = 'https://www.cnfanssp.com/AllProducts/6667.html';

export const articles = [
  {
    slug: 'litbuy-spreadsheet',
    title: 'How to use a LitBuy spreadsheet',
    summary: 'Find a listing, verify the seller link and check the exact option before ordering.',
    sections: [
      ['Start with the spreadsheet', 'Search by a short product term or start with a category. On this site both actions take you to CNFansSP. Open the product detail and note the exact marketplace and ID. For example, Jersey-60 on CNFansSP is catalog page 6667, while the original Weidian product ID is 7632511460.'],
      ['Compare what the seller actually offers', 'Open the original link and read the option labels. A photo may show a full outfit while the option you selected buys only one piece. Note the variant, size and quantity before changing sites. If an option disappears, check the original listing again rather than guessing which option replaced it.'],
      ['Continue in LitBuy', 'Paste the original marketplace URL into LitBuy. Compare the imported title, options and seller details against the source. Review the total shown for the selected option before submitting an order, then keep the link and order number for later reference.'],
    ],
    sources: [['CNFansSP example listing',jersey],['LitBuy Help Center',help]],
  },
  {
    slug: 'litbuy-weidian-link-converter',
    title: 'Convert a Weidian link for LitBuy',
    summary: 'Use the original marketplace URL to avoid losing the product ID or selecting the wrong source.',
    sections: [
      ['Extract the original link', 'The source on a CNFansSP product detail is labelled with the marketplace name. Open it and copy the full URL. A Weidian link typically includes itemID. If you were given a short link, let your browser resolve it and use the resulting marketplace address.'],
      ['Import and compare', 'Paste the original URL into LitBuy search. For Jersey-60 the Weidian link carries itemID=7632511460. Compare the page you land on with the original seller listing, especially the option photos and variant labels. Two agents can display different translated names for the same option.'],
      ['Diagnose a failed import', 'Open the marketplace URL independently. If it works there, copy it again and retry in LitBuy. If the original listing is missing or has changed, ask the seller or find a current listing. Check LitBuy Help before attempting a manual order.'],
    ],
    sources: [['CNFansSP source example',jersey],['LitBuyDeals converter reference',converter],['LitBuy Help Center',help]],
  },
  {
    slug: 'litbuy-first-order',
    title: 'How to place your first LitBuy order',
    summary: 'Follow a purchase from the original link through warehouse inspection and parcel submission.',
    sections: [
      ['Before ordering', 'Create an account on LitBuy and import the marketplace URL. Review the selected style, size, quantity and displayed charges. Write any essential instruction in plain language and verify it appears in your order before paying.'],
      ['After seller dispatch', 'Follow the purchase in your account. Keep the order number and seller tracking number separate. When warehouse photos are available, use the order line to confirm the photos are for the correct size and color. Address any discrepancies through the order before requesting a parcel.'],
      ['Before submitting the parcel', 'Confirm destination and receiver details, compare available routes and review package options. Save the parcel number separately from each item number. Use parcel tracking after dispatch and the order conversation for questions about individual items.'],
    ],
    sources: [['LitBuy Help Center',help],['LitBuy ordering guide', 'https://litbuysheetlinks.com/how-to-order-litbuy']],
  },
  {
    slug: 'litbuy-qc-photos',
    title: 'How to check LitBuy QC photos',
    summary: 'Use warehouse photos to verify the received item and gather evidence before forwarding.',
    sections: [
      ['Identify the photo source', 'Seller galleries show a listing. Warehouse QC photos are tied to a received item. Start from the paid order in your account and match the order line, variant and quantity before reviewing the images.'],
      ['Check what the photos can show', 'Read size tags and look for obvious differences in color, stitching, prints or included pieces. Light can shift color, so compare several views. If measurements are important, look for a readable ruler placed on the correct points of the garment.'],
      ['Request a specific follow-up', 'If a view is missing, describe the exact detail you need, such as the front of the size label or a flat chest measurement. For an apparent mismatch, attach the relevant QC image and the selected option from your order. Review the reply before forwarding the item.'],
    ],
    sources: [['LitBuy Help Center',help],['Sheet Lab photo FAQ','https://www.litbuysheetlab.com/faq/']],
  },
  {
    slug: 'litbuy-shipping-estimate',
    title: 'How to estimate LitBuy shipping',
    summary: 'Compare international routes using the same destination, weight and package dimensions.',
    sections: [
      ['Build a comparable quote', 'Choose your destination and enter a plausible packed weight and dimensions in the official estimator. Compare only services available to that destination and check route restrictions against the entire parcel, including batteries and liquids.'],
      ['Separate the charges', 'Track the product amount, domestic seller delivery if shown, and international parcel charge on separate lines. Include optional packing services only if you plan to select them. Save the route and inputs alongside any estimate.'],
      ['Refresh before payment', 'Once the parcel is packed, replace your assumed inputs with the available warehouse measurements. Recompare eligible routes if the measurements or selected packing options changed. Read the current parcel total in LitBuy before paying.'],
    ],
    sources: [['LitBuy official site','https://litbuy.com/'],['LitBuy Help Center',help]],
  },
  {
    slug: 'litbuy-volumetric-weight',
    title: 'LitBuy shipping weight: actual vs volumetric',
    summary: 'Understand why removing bulky packaging can change the shipping quote.',
    sections: [
      ['Check the route rule', 'Actual weight is what the parcel weighs on a scale. Volumetric weight represents the space it takes up. Some services compare both values to decide what to bill. Read the divisor, unit and rounding rules for the route you are considering.'],
      ['Use consistent units', 'If a route uses centimetres and a divisor of 6,000, a hypothetical 40 × 30 × 25 cm box gives 5 kg of volumetric weight. On a route that charges the higher value, a 3 kg scale weight would still be billed using 5 kg before any rounding. This example is arithmetic only. Use your actual route terms.'],
      ['Compare packing options', 'If the warehouse offers packaging changes, compare the resulting dimensions and protection before choosing. Record measured dimensions and re-run the same route quote so you can see the effect of the change.'],
    ],
    sources: [['LitBuy Help Center',help],['LitBuy Spreadsheet Guides','https://litbuyspreadsheet.io/guides/']],
  },
  {
    slug: 'litbuy-order-tracking',
    title: 'Track a LitBuy order from seller to delivery',
    summary: 'Find the right tracking number for the seller, warehouse or international stage.',
    sections: [
      ['Identify the stage', 'Check whether the order is awaiting seller dispatch, in transit to the warehouse or already stored. A domestic tracking number describes the seller-to-warehouse movement. Keep that number with the corresponding order line.'],
      ['Find the parcel record', 'Once a warehouse parcel is submitted, use the parcel entry for the destination, route and international tracking information. Several orders may be in one parcel, so save the list of order lines included.'],
      ['Follow up with evidence', 'If updates stop, record the last status and timestamp, the tracking number and the affected order or parcel number. Send a concise message in the relevant LitBuy account record so support can find the transaction.'],
    ],
    sources: [['LitBuy Help Center',help]],
  },
  {
    slug: 'litbuy-returns-and-storage',
    title: 'LitBuy returns and warehouse storage',
    summary: 'Check return eligibility and storage deadlines before shipping your parcel.',
    sections: [
      ['Read the terms for the item', 'Check the applicable return conditions in your LitBuy order and Help Center. Note any seller restrictions, current deadlines and fees. Use the date shown for your actual order when deciding when to act.'],
      ['Document a mismatch promptly', 'Save the source listing, selected option, order number and QC photo. State the exact problem and the outcome you are requesting, such as an exchange for the ordered size. Check the account for any approval or fee request before proceeding.'],
      ['Plan the stored items together', 'Review the storage deadline on each item separately. If you are waiting for another order to arrive, compare that wait against the earliest deadline. Resolve the return or exchange before including an affected item in a parcel.'],
    ],
    sources: [['LitBuy Help Center',help]],
  },
  {
    slug: 'litbuy-size-guide',
    title: 'LitBuy size guide for clothing and shoes',
    summary: 'Choose a variant by comparing actual measurements and verifying the size tag.',
    sections: [
      ['Make a comparison item', 'Measure a similar garment you already like. Lay it flat and use the same measuring points as the seller chart. For a top, note chest width, shoulder width and length. Compare width to width. A full chest circumference is approximately twice a flat width.'],
      ['Read the variant label', 'Check that you are viewing the chart for the exact product option. For shoes, compare your foot length to the seller guidance and verify whether the chart lists foot length or insole length. If the chart is ambiguous, ask for clarification before ordering.'],
      ['Verify at the warehouse', 'When QC is available, compare the photographed tag with your order. If the expected fit depends on a particular measurement, ask about obtaining a clear photo showing the measurement points before parcel submission.'],
    ],
    sources: [['LitBuy Help Center',help],['LitBuy Spreadsheet Guides','https://litbuyspreadsheet.io/guides/']],
  },
  {
    slug: 'litbuy-total-cost',
    title: 'Budget for a LitBuy parcel',
    summary: 'Build a landed-cost estimate from item, domestic delivery and international parcel charges.',
    sections: [
      ['Record the two purchase stages', 'At the item stage record the chosen option, quantity and seller delivery amounts if shown. At the parcel stage record the route, measured size and weight, and selected packing services. Keep both estimates in the same currency for comparison.'],
      ['Compare realistic parcel scenarios', 'Quote your expected parcel and a slightly larger alternative using the same destination. If an item is bulky, compare the parcel with and without it. Check route restrictions and potential destination charges with the official route terms and local authority.'],
      ['Budget from current totals', 'Compare the final payment amounts in your account with the estimate. If a coupon appears, confirm the eligible route and actual deduction before relying on it. Keep item receipts and parcel receipts together to reconcile the final cost.'],
    ],
    sources: [['LitBuy Help Center',help],['CNFansSP catalog',catalog]],
  },
];

export const faq = [
  ['What is a LitBuy spreadsheet?', 'It is a browsable index of product links. Use it to identify listings and variants before opening the marketplace or shopping agent.'],
  ['Where does this catalog get product data?', 'The product names, images and listed prices come from CNFansSP. The product detail link opens the original CNFansSP record.'],
  ['How do I search?', 'Enter a product name in the homepage search box. The resulting page opens on CNFansSP and shows matches for that term.'],
  ['Where do categories open?', 'Category buttons open the matching CNFansSP category so you can browse, sort and open listings there.'],
  ['Where do I register for LitBuy?', 'Use Sign up in the header to open the official LitBuy registration route. The button carries no referral code.'],
  ['What does product ID 7632511460 refer to?', 'It identifies the original Weidian listing linked from Jersey-60. The matching CNFansSP detail uses its own route, /AllProducts/6667.html.'],
  ['Can I paste a Weidian URL into LitBuy?', 'Open LitBuy and paste the full marketplace link into its search. Review the imported seller and options against the original.'],
  ['What if a source link fails?', 'Try opening the original seller link directly. If the listing was removed, look for a current listing and verify its options before ordering.'],
  ['How do I compare product variants?', 'Read the exact option label, size, color and quantity. Check the photo for that variant against the main gallery.'],
  ['Which price should I rely on?', 'Use the live order total for your selected option. The CNFansSP card shows the catalog price, which can change when the listing or variant changes.'],
  ['What are warehouse QC photos?', 'They are photos of the item received by the warehouse. Open the matching order to see which QC photos are available.'],
  ['Are product card images QC photos?', 'The card uses the CNFansSP product image. Check the image label and source in product detail or the LitBuy warehouse order before treating it as QC.'],
  ['What measurements should I check for clothing?', 'Use a garment you already own and compare the same points with the seller chart. Check whether chest numbers describe flat width or circumference.'],
  ['How do I confirm the right shoe size?', 'Check what the chart measures, such as foot length or insole length. Compare that basis before choosing the listed size.'],
  ['Can I ship several orders in one parcel?', 'Review the stored items in your LitBuy warehouse and select eligible items for parcel submission. Shipping restrictions depend on the route and contents.'],
  ['How do I estimate shipping?', 'Use LitBuy’s freight estimator with your destination and expected packed dimensions and weight. Refresh the estimate when measured values are available.'],
  ['What is volumetric weight?', 'It expresses the space a parcel occupies as a weight. Check the divisor and billing rule for the shipping route you choose.'],
  ['Why did my shipping quote change?', 'Compare the estimated and packed dimensions, weight, route and selected services. Any of those inputs can affect the parcel total.'],
  ['Which number tracks international delivery?', 'Open the parcel record for international tracking. Seller-to-warehouse tracking is associated with the individual purchase.'],
  ['What should I do if QC shows a mismatch?', 'Save the selected variant and QC photo. Contact support through the affected order before including it in a parcel.'],
  ['How long can I leave an item in the warehouse?', 'Review the current storage policy and the displayed deadline for your item in LitBuy. Track the earliest deadline when combining several items.'],
  ['Who handles a return or an exchange?', 'Use the affected LitBuy order. Check its current seller conditions and any deadline or fee before sending a request.'],
  ['Where can I get help with a paid order?', 'Use the order or parcel support entry in your LitBuy account. Include the relevant reference number and a brief description of the issue.'],
];

export const newestArticles = articles.slice(0, 3);
export const newestFaq = faq.slice(-3).reverse().map((entry,index) => ({entry,index:faq.length - index}));
