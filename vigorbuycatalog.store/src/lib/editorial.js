export const sources = {
  official: 'https://vigorbuy.com/',
  help: 'https://vigorbuy.com/help-center',
  estimate: 'https://vigorbuy.com/estimation',
  signup: 'https://vigorbuy.com/signUp',
  sample: 'https://www.cnfanssp.com/AllProducts/6667.html',
  buySample: 'https://vigorbuy.com/product/2/7632511460',
  catalog: 'https://www.cnfanssp.com/AllProducts/',
};

export const ui = {
  home: 'Home', faq: 'FAQ', guides: 'Buying guides', nav: 'Main navigation',
  faqIntro: 'Find answers about product links, ordering, warehouse inspection and international delivery.',
  guidesIntro: 'Practical walkthroughs for finding, checking and shipping purchases through VigorBuy.',
  latestFaq: 'Latest FAQ', latestGuides: 'Latest guides', allFaq: 'Browse all questions',
  allGuides: 'Browse all guides', refs: 'Sources and tools',
  browseIntro: 'Browse recent CNFansSP listings or search the full catalog by product name.',
  categoriesIntro: 'Choose a category to open the matching listings on CNFansSP.',
  finding: 'Finding products', ordering: 'Ordering and payment',
  warehouse: 'Warehouse and QC', delivery: 'Shipping and after-sales',
  official: 'VigorBuy official website', help: 'VigorBuy Help Center',
  estimate: 'VigorBuy shipping estimator', signupSource: 'VigorBuy registration',
  sample: 'CNFansSP Jersey-60 listing', buySample: 'VigorBuy Jersey-60 purchase page',
  catalogSource: 'CNFansSP product catalog',
  languageError: 'Could not load this language. Please try again.',
};

export const faqGroups = [
  { key: 'finding', entries: [
    ['what-is-vigorbuy', 'What is VigorBuy?', 'VigorBuy is a shopping agent. It helps buy items from Chinese sellers, receive them at its warehouse and arrange onward shipping. Use this directory to find listings and VigorBuy to manage your orders.'],
    ['search-catalog', 'How do I search the CNFansSP catalog?', 'Enter a product name or a short category term in the search box. It opens the matching CNFansSP search results. If a long description returns little, try a shorter name or open the category page.'],
    ['jersey-item-id', 'Which ID should I use for Jersey-60?', 'Use 7632511460 for the original Weidian listing and the VigorBuy purchase link. The CNFansSP detail page uses 6667 as its own page number.'],
    ['source-listing', 'Where can I find the original seller link?', 'Open the CNFansSP product detail and look for the marketplace link beside the purchase options. Keep that source URL so you can compare the same item in VigorBuy.'],
    ['supported-marketplaces', 'Which marketplace links can I try in VigorBuy?', 'The official homepage shows Weidian, Taobao, 1688 and Xianyu as search options. Paste the complete source URL and check the seller, item ID and available variants that VigorBuy imports.'],
    ['empty-listing', 'What should I do if a product link opens an empty page?', 'Open the original seller listing to see whether it is still available. If it works, paste the full source URL into VigorBuy and compare the result. For an existing order, use its order reference when contacting support.'],
  ]},
  { key: 'ordering', entries: [
    ['register', 'Do I need a VigorBuy account?', 'You can browse the catalog without signing in. Open the official VigorBuy registration page when you need an account for ordering, warehouse items or parcel tracking.'],
    ['two-payments', 'Why are there two payments?', 'The order stage covers the product purchase and applicable domestic costs. International parcel shipping is quoted separately when you arrange shipment from the warehouse.'],
    ['catalog-price', 'Is the catalog price the final cost?', 'The catalog shows the CNFansSP listing price. Select the exact variant and quantity on VigorBuy to see the current amount, then review any domestic and international delivery charges at their respective steps.'],
    ['pick-size', 'How do I choose the correct size?', 'Read the seller’s chart and confirm whether it describes body measurements or flat garment dimensions. Compare it with a garment you own, then check that the order summary shows the same size label.'],
    ['choose-variant', 'What should I record before submitting an item order?', 'Keep the seller URL, selected variant, option label and quantity together. For listings with similar pictures, verify the selected option directly in the cart or order summary.'],
  ]},
  { key: 'warehouse', entries: [
    ['qc-meaning', 'What do VigorBuy QC photos show?', 'QC photos document visible details of the item received at the warehouse. Check the selected color, labels, count and visible condition. Photos are useful for comparison and have limits for checking materials or authenticity.'],
    ['seller-vs-qc', 'How do seller pictures differ from QC photos?', 'Seller pictures describe the listing. Your warehouse inspection photos show the unit received for your own order. Use the order reference to match the photos to the correct item.'],
    ['find-qc', 'Where do I see photos for my own order?', 'After warehouse intake and inspection, open the stocked item in the official VigorBuy account and review its inspection images. The public catalog is useful for comparing seller photos before ordering.'],
    ['qc-problem', 'What do I do if the QC photos show an issue?', 'Record the order reference and describe the discrepancy against the option you selected. Share the relevant image with official support and check return or exchange eligibility before submitting the parcel.'],
    ['storage-deadline', 'How do I check warehouse storage time?', 'Review the item’s warehouse record and the current storage notice in VigorBuy. When combining multiple orders, check each item’s deadline before waiting for a late seller.'],
    ['combine-parcels', 'Can I combine items from different sellers?', 'Once eligible items are in the warehouse, select them together to request a parcel. Confirm that the selected line accepts the combined contents, dimensions and packed weight.'],
  ]},
  { key: 'delivery', entries: [
    ['shipping-quote', 'How do I estimate international shipping?', 'Open VigorBuy Estimation and enter the destination, estimated packed weight and any required dimensions or product categories. Compare eligible route quotes again after the warehouse prepares the parcel.'],
    ['volumetric-weight', 'What is volumetric weight?', 'It is a measure based on the parcel’s outside dimensions. A light but bulky parcel can have a higher chargeable weight. Check the selected route’s divisor and charging rule before comparing prices.'],
    ['line-missing', 'Why does a shipping line disappear from the quote?', 'Route eligibility can change with the destination, contents, weight or dimensions. Review the inputs and the line’s restrictions before choosing a substitute.'],
    ['parcel-tracking', 'Where do I track my parcel?', 'After dispatch, open the international parcel record in VigorBuy and use its tracking number. For a seller-to-warehouse delivery, look in the individual product order.'],
    ['refund-window', 'Where can I confirm return or exchange eligibility?', 'Use VigorBuy’s returns guidance and the option shown on the specific order. Timing, condition, seller terms and the parcel’s status can affect the available remedies.'],
  ]},
];

export const latestQuestionIds = ['jersey-item-id', 'qc-problem', 'shipping-quote'];

export const articles = [
  {
    slug: 'how-to-buy-on-vigorbuy', refs: ['official', 'sample', 'buySample'],
    title: 'How to buy on VigorBuy from a CNFansSP listing',
    summary: 'Follow a verified Jersey-60 listing from the CNFansSP catalog to VigorBuy, then review the order and parcel separately.',
    sections: [
      ['Start from the product detail', 'Search CNFansSP for the exact listing name or use its category. Open the detail page and save the original marketplace URL before you compare options. Jersey-60 is a concrete example: CNFansSP publishes it on page 6667 and the seller link identifies the item as Weidian 7632511460. Saving both addresses makes it easy to check you are looking at the same listing later.'],
      ['Match the item before adding it to the cart', 'Open that same item in VigorBuy and compare its marketplace, photos, option names and displayed price. With jerseys, the option may combine a design, a size and a customization choice. Treat a broad listing title as a starting point and use the actual selected option to identify what you are buying. Check the quantity and any remarks before reviewing the order total.'],
      ['Review the two stages of the order', 'The product order and the international parcel are separate steps. After the seller sends the item to the warehouse, inspect the warehouse images against your chosen option. If several orders will travel together, confirm they have arrived and compare the eligible shipping routes on the packed parcel. Keep the product order number and international parcel number available for their respective support or tracking steps.'],
    ],
  },
  {
    slug: 'vigorbuy-shipping-estimator', refs: ['estimate', 'official'],
    title: 'VigorBuy shipping estimate and route comparison',
    summary: 'Use destination, packed weight and box dimensions to compare routes on the same basis.',
    sections: [
      ['Set a comparable parcel profile', 'Choose the destination first. Enter your expected packed weight in the unit the estimator requests and add outside dimensions if you have them. The product itself, the seller’s box and protective packing can all contribute. If you are still shopping, use two plausible pack sizes and keep both estimates so you can see whether the route changes with the box.'],
      ['Compare the route details alongside price', 'Write down the quoted price, weight rule, item restrictions and delivery estimate for each eligible route. Compare the same contents and box assumptions across all of them. A lower first quote may apply only to a different weight or product category, so read the quote details before choosing. Keep currency and any included services visible on your shortlist.'],
      ['Run the quote again at shipment', 'Once the warehouse has selected and packed the items, check the parcel’s measured weight and dimensions. Enter those values again or review the quote shown during parcel submission. If a route disappeared, compare the final parcel to its limits and revise packaging only if the protection is still appropriate. Use the quote shown for the actual parcel to make the final decision.'],
    ],
  },
  {
    slug: 'vigorbuy-qc-photos', refs: ['official', 'help', 'sample'],
    title: 'VigorBuy QC photos and inspection checklist',
    summary: 'Compare the warehouse photos against the seller selection and gather specific evidence if something differs.',
    sections: [
      ['Match the photos to the order', 'Open the warehouse item and check its product order reference before you inspect the images. Compare the selected option, size and quantity with the listing you saved. If a seller shows several designs in one gallery, use the option name and identifying details, such as a number or a color placement, to compare the correct design.'],
      ['Look at details the photos can confirm', 'Review the front and back, the size tag, stitching around high-stress areas and any obvious marks. On a jersey or set, check pieces and markings separately. If fit depends on a measurement and the existing pictures do not show it, describe the exact points you need measured and check which extra inspection options are available.'],
      ['Document a discrepancy before shipping', 'Save the image that shows the issue, the selected option and the order reference. Describe a specific difference, such as an L tag on an order for XL, so support can identify the next step. Keep the item available for warehouse review while you check return or exchange eligibility. A clear action request is more useful than a general quality rating.'],
    ],
  },
  {
    slug: 'weidian-links-for-vigorbuy', refs: ['sample', 'buySample', 'official'],
    title: 'Open Weidian product links in VigorBuy',
    summary: 'Identify the original Weidian item number and recover the listing when an agent link fails.',
    sections: [
      ['Identify the marketplace and item number', 'Start from the seller link on the CNFansSP detail page. A Weidian link includes an itemID parameter. In the Jersey-60 example the item number is 7632511460. The number 6667 in the CNFansSP detail address belongs to the catalog. Keep the source platform and item number together when you save a link for later.'],
      ['Import the full source URL', 'Paste the complete Weidian item URL into the official VigorBuy search field, or open a verified VigorBuy product link for the same item. The sample purchase URL uses the product path ending in 2/7632511460. Compare the imported seller item, gallery and variants before choosing a size. Use a full marketplace URL whenever the platform or link format is uncertain.'],
      ['Recover from an unavailable import', 'Try the seller page directly. If the seller took down the item, look for another listing and verify its variants from the beginning. If the seller page is present but the import fails, save the complete source URL and ask support about that exact listing. Keep the earlier item reference when you are following up on an existing order.'],
    ],
  },
  {
    slug: 'vigorbuy-order-costs', refs: ['official', 'estimate', 'buySample'],
    title: 'VigorBuy order costs and the two payment stages',
    summary: 'Separate a catalog price from the item-order amount and international parcel quote.',
    sections: [
      ['Compare the same product variant', 'Use the catalog price to shortlist products. Then open the agent listing and choose the same size, color and quantity for each comparison. If an option changes the price, record the selected option total beside the source link. Check the unit and currency shown before you compare with a different seller.'],
      ['Read the item-order amount first', 'Review the product amount and any domestic delivery or other charges shown at the order step. Domestic delivery covers the seller’s trip to the warehouse. Record what was quoted at this point so you can distinguish changes in the item order from changes in the parcel.'],
      ['Budget for the international parcel separately', 'Use Estimation with a likely packed weight and destination before buying items you intend to combine. Once everything arrives, review the actual parcel quote including the chosen packing and route. Compare the whole delivered amount using the same currency, and check the charge breakdown shown by the platform when a figure changes.'],
    ],
  },
  {
    slug: 'volumetric-weight', refs: ['estimate', 'help'],
    title: 'Volumetric weight on VigorBuy shipping routes',
    summary: 'See how a light but bulky parcel can be charged and how to compare packing choices.',
    sections: [
      ['Measure the space the package occupies', 'Volumetric weight uses the dimensions of the outside of the packed parcel. Ask for or enter the box measurements in the units specified by the route. For a parcel with a bulky outer box, the volume can affect the price even when the scale weight has barely changed.'],
      ['Apply the selected route’s charging rule', 'Some routes compare actual and volumetric weights, while quote details and divisors can differ. Check the route’s rule before calculating. For illustration, a 40 × 30 × 20 cm box has a volume of 24,000 cubic centimetres. With a hypothetical divisor of 6,000 it would correspond to 4 kg. Use the divisor displayed by your route for a real quote.'],
      ['Compare packages using the same contents', 'Price the original box and a smaller safe packing option with the same destination and items. Compare the change in eligible routes as well as the quoted total. An option that reduces the size can be useful for soft items, while fragile goods may need protection. Confirm the final measurements in the parcel record before paying.'],
    ],
  },
  {
    slug: 'warehouse-parcel-consolidation', refs: ['official', 'help', 'estimate'],
    title: 'VigorBuy warehouse consolidation and parcel planning',
    summary: 'Decide which items can travel together and compare a combined quote with separate parcels.',
    sections: [
      ['Prepare a warehouse shortlist', 'List the items you want to ship and match them to their stocked order records. Check inspection images and note each storage deadline. If one seller is late, compare the extra waiting time with the earliest deadline and decide whether the arrived items should go ahead.'],
      ['Check which items can share a route', 'Enter the destination and combined contents in the parcel workflow and review category and size restrictions. A parcel that includes a restricted item may have a narrower route selection. Compare a combined quote against two smaller parcels using the same contents and destination, especially when dimensions sit near a route limit.'],
      ['Submit the parcel you actually reviewed', 'Select the eligible items in the warehouse, confirm packing and check the measured or quoted total. Review the recipient details and route before submitting. Save the final parcel reference separately from the individual product orders so you can identify which shipment contains a particular item.'],
    ],
  },
  {
    slug: 'returns-and-exchanges', refs: ['help', 'official', 'buySample'],
    title: 'VigorBuy returns and exchanges after warehouse inspection',
    summary: 'Identify the order, collect evidence and check the remedy shown for that item before shipping.',
    sections: [
      ['Check the order’s current state', 'Open the order after a warehouse issue is discovered and check the actions and deadline displayed for that item. Seller terms and the order’s stage can affect eligibility. When a parcel has already left the warehouse, open its associated record so you can use the correct support route.'],
      ['Provide evidence tied to the original selection', 'Save the order reference, the selected seller option and the relevant inspection image. Describe the mismatch in one concrete comparison, such as the requested color versus the warehouse photo. If the problem concerns measurements, identify the measurement points and include the seller’s chart or selected option details.'],
      ['Review the offered outcome and follow its status', 'Ask what return, replacement or other options are available for that order and confirm any conditions the platform shows. If you are also planning international shipment, keep the affected item out of the parcel until the status is clear. Record the resolution in the same order record so you can find it again after other warehouse items move.'],
    ],
  },
  {
    slug: 'vigorbuy-parcel-tracking', refs: ['official', 'help'],
    title: 'VigorBuy tracking from seller dispatch to delivery',
    summary: 'Use the correct shipment record for domestic delivery and international tracking.',
    sections: [
      ['Identify which journey is underway', 'A seller first sends the item to the VigorBuy warehouse. Check its individual product order for updates about that domestic journey. When it is received and stocked, review the warehouse record and inspection photos before preparing international delivery.'],
      ['Track the international parcel after dispatch', 'Open the parcel record and use the carrier and tracking number shown there. If you sent several parcels, compare the parcel references and contents so you are looking up the correct shipment. Save the latest meaningful scan with its date and location before contacting support.'],
      ['Escalate the right record if the status stalls', 'Check the parcel’s displayed route guidance and the carrier tracker for the most recent update. Share the tracking number and last scan with parcel support when there is a delay. If the item has yet to arrive at the warehouse, share the product order reference instead so support checks the domestic leg.'],
    ],
  },
  {
    slug: 'vigorbuy-sign-up-first-order', refs: ['signup', 'official', 'sample'],
    title: 'VigorBuy registration and first order preparation',
    summary: 'Open the official registration form and prepare the product references you will need after signing in.',
    sections: [
      ['Find the official registration page', 'Use the Sign up link on vigorbuy.com and follow the form shown there. Read the linked account terms and use the official site again for future orders and tracking. Keep your catalog shortlist separately so you can revisit the original listings after creating the account.'],
      ['Prepare a first-item shortlist', 'Record the original product URL, the variant, the size and your desired quantity. When opening the listing after signing in, check the seller, selected option and order summary before continuing. For Jersey-60, the known Weidian identifier is 7632511460. The CNFansSP detail offers an additional reference if you need to compare the listing.'],
      ['Plan the warehouse and shipping steps early', 'Use the shipping estimator to see how destination and likely package size affect available routes. After the actual item arrives, confirm the order details in warehouse QC and review any concerns before parcel submission. Keep records of both the item order and the parcel if you later need support.'],
    ],
  },
];

export const questionEntries = faqGroups.flatMap(({ entries }) => entries);
export const faqMessage = (id, part) => 'faq_' + id + '_' + part;
export const articleMessage = (slug, part) => 'guide_' + slug + '_' + part;

export const relatedGuideSlugs = {
  'how-to-buy-on-vigorbuy': ['weidian-links-for-vigorbuy', 'vigorbuy-order-costs', 'vigorbuy-qc-photos'],
  'vigorbuy-shipping-estimator': ['volumetric-weight', 'warehouse-parcel-consolidation', 'vigorbuy-order-costs'],
  'vigorbuy-qc-photos': ['returns-and-exchanges', 'how-to-buy-on-vigorbuy', 'warehouse-parcel-consolidation'],
  'weidian-links-for-vigorbuy': ['how-to-buy-on-vigorbuy', 'vigorbuy-sign-up-first-order', 'vigorbuy-qc-photos'],
  'vigorbuy-order-costs': ['vigorbuy-shipping-estimator', 'volumetric-weight', 'how-to-buy-on-vigorbuy'],
  'volumetric-weight': ['vigorbuy-shipping-estimator', 'warehouse-parcel-consolidation', 'vigorbuy-order-costs'],
  'warehouse-parcel-consolidation': ['vigorbuy-shipping-estimator', 'vigorbuy-qc-photos', 'vigorbuy-parcel-tracking'],
  'returns-and-exchanges': ['vigorbuy-qc-photos', 'vigorbuy-parcel-tracking', 'how-to-buy-on-vigorbuy'],
  'vigorbuy-parcel-tracking': ['warehouse-parcel-consolidation', 'returns-and-exchanges', 'vigorbuy-shipping-estimator'],
  'vigorbuy-sign-up-first-order': ['how-to-buy-on-vigorbuy', 'weidian-links-for-vigorbuy', 'vigorbuy-order-costs'],
};
