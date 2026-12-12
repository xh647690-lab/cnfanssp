export const faq = [
  ['stalled-parcel', 'tracking', 'What if my BBDBuy tracking has stopped updating?', 'Compare the last timestamp in BBDBuy with the carrier’s scan history. A handoff can leave a gap. If the status stays unchanged beyond the carrier’s stated window, contact support with the parcel number and last scan.'],
  ['missing-qc', 'warehouse', 'What should I do if a QC photo is missing?', 'Check whether the item has reached the warehouse status in your order. Ask BBDBuy for the specific angle or label you need before submitting the parcel, especially when a size or variant is unclear.'],
  ['broken-link', 'catalog', 'What if a BBDBuy product link opens the login page?', 'Sign in on the official BBDBuy site, then reopen the item link. If it still fails, open the original seller page and paste its full URL into the official search bar.'],
  ['spreadsheet', 'catalog', 'What is the BBDBuy spreadsheet?', 'This preview lets you browse listings and images from CNFansSP. The sample purchase link opens BBDBuy for ordering.'],
  ['search', 'catalog', 'How do I search for products?', 'Enter a product name or category in the search box. The query opens on CNFansSP. Try a shorter term such as Jersey if a detailed search has few results.'],
  ['category', 'catalog', 'Where do categories and product cards go?', 'A category opens the matching CNFansSP category. A product card opens its original CNFansSP detail page.'],
  ['item-id', 'catalog', 'Which number identifies the sample product?', 'The sample Weidian seller ID is 7632511460. Its corresponding CNFansSP detail page uses 6667 in the URL. Keep the seller ID with its marketplace when buying.'],
  ['image-source', 'catalog', 'Where do listing photos come from?', 'Product images in this preview are loaded from CNFansSP. Photos for your own order are reviewed in BBDBuy when available.'],
  ['register', 'ordering', 'Where do I register for BBDBuy?', 'Use Register in the site header to open the official BBDBuy registration form. The form labels the invitation code as optional.'],
  ['marketplaces', 'ordering', 'Which marketplace URL should I paste?', 'Use the full original link for the product. A Weidian link usually contains itemID, while Taobao and Tmall often use id. 1688 typically puts the number after /offer/.'],
  ['unavailable-item', 'ordering', 'What if the seller listing is unavailable?', 'Open the original marketplace link and check the seller’s listing first. Use a current link from the seller and verify the option again before committing to an order.'],
  ['variants', 'ordering', 'How do I confirm size and color?', 'Compare the exact variant text with the seller’s size chart. If the description is ambiguous, attach the listing photo or variant label when contacting support.'],
  ['manual-order', 'ordering', 'What is a BBDBuy custom order?', 'If a seller link opens a manual order form, provide the full URL and precise product, option, and quantity. Review the proposed price before proceeding.'],
  ['forwarding', 'ordering', 'When should I use parcel forwarding?', 'Forwarding applies when you bought the item from the seller yourself. Obtain the current warehouse address and identification details inside your BBDBuy account before sending it.'],
  ['listed-price', 'ordering', 'Is the catalog price my checkout total?', 'The source price is a listing reference. Review the selected variant price, domestic delivery, and the separate parcel quote in BBDBuy.'],
  ['qc', 'warehouse', 'What are BBDBuy QC photos?', 'They are warehouse inspection images associated with an order. Compare the item count, selected option, visible condition, and relevant labels before shipping.'],
  ['issue', 'warehouse', 'What if QC shows the wrong size or color?', 'Open the order and contact BBDBuy with the order number, requested variant, and the photo showing the mismatch. Check the available return or exchange window before submitting the parcel.'],
  ['storage', 'warehouse', 'Where do I check the storage deadline?', 'Check the stored item’s warehouse record and displayed deadline. Review each item separately when combining orders that arrived on different dates.'],
  ['consolidation', 'warehouse', 'What does consolidating a parcel mean?', 'You select multiple eligible stored items and submit them together. Compare the resulting parcel dimensions and route restrictions before choosing how to group items.'],
  ['estimate', 'tracking', 'How do I estimate BBDBuy international shipping?', 'Enter the destination, weight and dimensions in BBDBuy’s estimator. Check eligible routes and any handling or optional services displayed in the parcel quote.'],
  ['volume', 'tracking', 'What is volumetric weight?', 'It is a carrier calculation based on parcel dimensions. Consult the selected route’s formula and billing rules to see how size and measured weight affect the estimate.'],
  ['shipping-adjustment', 'tracking', 'Why can the shipping quote change?', 'Packed dimensions, actual weight, route, and selected services can change the final charge. Compare the final parcel breakdown with the earlier estimate.'],
  ['parcel-number', 'tracking', 'Where can I find the tracking number?', 'Open the dispatched parcel’s details in BBDBuy. Use the parcel tracking number with the carrier shown for that shipment.'],
  ['support', 'tracking', 'Which number should I give customer support?', 'Use the item order number for a purchase or QC issue and the parcel number for a shipment issue. Include the latest status, date, and relevant photos or scans.'],
];

export const guides = [
  ['bbdbuy-tracking', 'BBDBuy tracking: follow the parcel from dispatch to delivery', [
    'Start with the parcel record in BBDBuy. Copy the carrier name, tracking number, and last event. Keep the item order number separately in case the question is about a product reaching the warehouse.',
    'Enter the displayed tracking number on the named carrier’s website. Compare the last scan and timestamp with the BBDBuy record. The latest update can differ between systems during handoffs. A label creation event confirms that a label exists, and the next scan can indicate when a carrier receives the parcel.',
    'If the route shows a local carrier after handoff, use the final-mile number only when the parcel record provides it. For a stalled shipment, note the last scan, elapsed time, destination, and parcel number. Send that information to support so they can check the specific leg.',
    'At delivery, compare the parcel against your order records. If items are missing or damaged, retain the label, outer packaging, and photos while you check the current support process.',
  ], 'guide'],
  ['bbdbuy-qc-photos', 'BBDBuy QC photos: what to check before shipping', [
    'Open the warehouse record for the exact order and identify the ordered size, color, and quantity. Keep the seller listing beside the warehouse photos so you can match each item without relying on memory.',
    'Start with identifying details. Locate the size label, color, count, and visible accessories. Then inspect seams, fasteners, and any marks that matter for the item. Lighting and camera angles can change how a color looks, so request a clearer angle when the decision depends on it.',
    'For a jersey, compare the front, back, size tag, and printed details with the original listing. If measurements matter, request a photo with a visible measuring tape and specify the points to measure.',
    'If something differs, save the order number and relevant photo and contact BBDBuy before submitting the parcel. Review the return or exchange options and deadline shown for the item.',
  ], 'guide'],
  ['bbdbuy-weidian-links', 'BBDBuy Weidian links: open the right item by ID', [
    'Open the original Weidian listing and read the itemID parameter. For the sample jersey it is 7632511460. The number 6667 on the CNFansSP detail page belongs to the catalog URL.',
    'Sign in to BBDBuy and paste the complete Weidian URL into its search bar. A BBDBuy product link can also use the path /goods/WEIDIAN/7632511460. If the direct link opens the login page, sign in and try the seller URL again.',
    'Check the imported seller, product photos, options, quantity, and price against the original listing. A correct item number identifies a listing, while the size and style still need to be selected.',
    'If the seller page opens and the import fails, look for the manual order option. Keep the source URL and option text together so support can identify the exact item.',
  ], 'links'],
  ['bbdbuy-spreadsheet', 'How to use the BBDBuy spreadsheet and CNFansSP catalog', [
    'Start with a short product term such as Jersey. The search goes to CNFansSP with your query attached. Browse Categories when you know the product type and want to compare several listings.',
    'Open an individual product to check which marketplace supplies it. Save the full seller URL, the title, and the chosen option together. The example jersey has a CNFansSP page ID and a separate Weidian item ID.',
    'Compare photos and source price before moving to the agent. Product cards on this site open the corresponding CNFansSP listing. The sample purchase link opens BBDBuy for the buying step.',
    'When the source catalog returns an error, retry once it is available. If you already have a verified seller URL, it can be entered directly on BBDBuy after signing in.',
  ], 'catalog'],
  ['bbdbuy-registration', 'BBDBuy registration: open the official sign-up page', [
    'Use the Register button or open the registration page on the bbdbuy.com domain. The current form offers email registration and a Google option. It identifies the invitation field as optional.',
    'Choose the account method you intend to keep. Review the form’s current terms and follow any verification step presented on the official page. Keep your credentials on the official domain.',
    'Once signed in, return to the product link and check the seller and options before adding anything to an order. For a login loop, open the login page directly and then paste the original seller URL into BBDBuy.',
    'If the form gives an error, record its wording and use the official support channel. Include the time of the issue and the step where it happened.',
  ], 'registration'],
  ['bbdbuy-first-order', 'How to buy with BBDBuy: a first-order walkthrough', [
    'Find the original seller listing and copy its URL. Keep the requested color, size and quantity in a short note. Import the URL into BBDBuy and verify that the same product and variant appear.',
    'Before ordering, compare the variant price and any domestic delivery amount. Use the order record to follow the purchase until the warehouse receives it.',
    'Review the warehouse photos and raise any discrepancy against the order before sending the parcel. When the items are ready, select the items you want to ship, check packing options, and compare eligible delivery routes.',
    'Save the item order number and the parcel number for different stages of support. After dispatch, check the carrier listed in the parcel record.',
  ], 'guide'],
  ['bbdbuy-link-formats', 'Taobao, Tmall and 1688 links in BBDBuy', [
    'Open the original marketplace page before copying an address. A typical Taobao or Tmall listing has an id query parameter. A typical 1688 listing puts its offer number in the path after /offer/.',
    'Follow seller-provided short links to their destination first. Copy the complete resulting seller URL and keep it together with the selected option. Paste it into the official BBDBuy search field after signing in.',
    'Check the returned platform and seller. Compare the selected variant text and any displayed unit or quantity requirements. An image match alone can miss important options.',
    'If the import opens a manual order form, provide the full source URL, option label, requested quantity, and any product-specific instructions. Confirm the quoted amount before proceeding.',
  ], 'links'],
  ['bbdbuy-shipping-estimate', 'BBDBuy shipping estimate: compare weight, size and routes', [
    'Prepare the destination country or region, parcel weight and dimensions. Run the estimator with the same inputs across routes so the quotes are comparable.',
    'Check how each route bills actual and volumetric weight. Some routes use dimensions to calculate chargeable weight. A light, bulky parcel can therefore land in a different price tier after packing.',
    'Review the route’s item restrictions and available services in the account. When comparing quotes, record which services are included and which appear as separate charges.',
    'After packing, compare the actual measurements and final breakdown with your estimate. If the amount changed, identify which input or service changed before contacting support.',
  ], 'tools'],
  ['bbdbuy-warehouse-consolidation', 'BBDBuy warehouse: storage deadlines and parcel consolidation', [
    'Open the warehouse list and group items by status. Check the storage deadline on each record. Items that arrive on different days can have different deadlines.',
    'Review the QC photos before selecting products for a parcel. If a product still needs an exchange or inspection, resolve that item’s request before including it in a shipment.',
    'Compare one combined parcel with smaller combinations using the actual dimensions and route limits. Keep fragile or bulky items in mind when comparing packaging options and the resulting chargeable weight.',
    'Check the final parcel contents, route and address before submission. Keep the parcel number and continue tracking any stored items left behind.',
  ], 'guide'],
  ['bbdbuy-forwarding-custom-order', 'BBDBuy forwarding vs. custom order: choose the right tool', [
    'Use a custom order when you want BBDBuy to buy from a seller and the item cannot be imported normally. Supply the original listing URL and exact size, style, quantity, and any instructions the buyer needs.',
    'Use forwarding when you placed the order yourself and need it sent to the warehouse. Use the current address and account identifier from your BBDBuy account, and save the domestic tracking number when the seller ships.',
    'If a package reaches the warehouse without being matched, compare the sender’s tracking number with the forwarding record. Send support both references and the delivery scan if one is available.',
    'After the warehouse records the item, review the applicable packing, shipment and tracking steps in the account before submitting the international parcel.',
  ], 'tools'],
];

export const sourcePages = {
  help: 'https://www.bbdbuy.com/help',
  guide: 'https://bbdbuy.net/guide/',
  links: 'https://bbdbuye.com/en/how-to-order-bbdbuy',
  catalog: 'https://www.cnfanssp.com/AllProducts/',
  registration: 'https://www.bbdbuy.com/register',
  tools: 'https://bbdbuy.net/tools/',
};

export const editorialLabels = {
  home: 'Home', faq: 'FAQ', guides: 'Buying guides', allFaq: 'View all FAQ', allGuides: 'View all guides',
  faqTitle: 'BBDBuy frequently asked questions', guideTitle: 'BBDBuy buying guides', relatedSources: 'Sources',
  openMainDetail: 'View product on CNFansSP', ordering: 'Accounts and ordering', warehouse: 'QC and warehouse',
  tracking: 'Shipping and tracking', helpCenter: 'BBDBuy Help Center',
  navigation: 'Main navigation', workingLanguage: 'Loading this language…', languageError: 'Could not load that language. Please try again.',
  independent: 'Independent shopping guide',
};
