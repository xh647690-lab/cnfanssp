export const sources = {
  official: 'https://vigorbuy.com/',
  item: 'https://vigorbuy.com/product/2/7632511460',
  catalog: 'https://cnfanssp.com/AllProducts/6667.html',
  register: 'https://vigorbuy.com/signUp',
  sheet: 'https://www.ssfinds.com/vigorbuy-spreadsheet',
  qc: 'https://vigorbuywithqc.com/qc',
  faq: 'https://vigorbuyfindsheet.com/faq/',
  converter: 'https://www.imgqc.com/link-converter',
  costs: 'https://kakous.net/vigorbuy-spreadsheet',
  coupon: 'https://www.cnbuypilot.com/vigorbuy/coupon',
  tracker: 'https://qc-checker.com/tools',
};

export const articles = [
  ['first-order', 'How to buy on VigorBuy: your first order', 'Follow a first purchase from a seller listing to a warehouse parcel.', ['official','item','register'], [
    ['Start with the seller listing','Open the catalog detail and keep the original seller URL with your chosen option. On VigorBuy, open that URL using the shopping search. Before adding an item, compare its seller source, color, size and quantity with the listing you chose. Keep the link and a copy of the size chart so you can compare them with the item that reaches the warehouse.'],
    ['Check what the first payment covers','On the product screen, review the option-level price, delivery to the warehouse and any charges shown for this stage. The worked example, Weidian item 7632511460, displays the item price and the domestic warehouse delivery as separate lines. Compare the confirmation page with your selection, especially if you changed variants after entering the page.'],
    ['Approve the item and create a parcel','Once the purchase reaches the warehouse, open that item’s inspection record. Review the size label, color and condition before adding it to a parcel. If something differs, contact support from the item order while it remains in the warehouse. Then enter the destination, compare available routes and confirm the international charge in the parcel checkout.'],
    ['Keep two records','Save the item order number for questions about the seller purchase and the parcel record for questions about international delivery. Several item orders can be associated with a single parcel, so keep both references.'],
  ]],
  ['weidian-links', 'VigorBuy Weidian link converter and product IDs', 'Verify the exact listing when moving a Weidian link into VigorBuy.', ['item','catalog','converter'], [
    ['Read the original address','Find the marketplace name in the seller link and preserve the numeric item ID. The CNFansSP example uses detail page 6667.html and Weidian item 7632511460. A valid match comes from comparing the marketplace IDs on both pages. Keep the original seller URL in your notes so you can re-open it later.'],
    ['Verify the destination','On the verified Weidian example, the VigorBuy route is /product/2/7632511460. Its product link points back to the same Weidian listing. When starting with an unfamiliar marketplace or a shortened share link, open the original listing and use its full URL in VigorBuy’s product search. Compare the link the agent shows with the original before choosing an option.'],
    ['Recover an unavailable link','A listing can change, go out of stock or stop loading through the agent. Check the original seller page first. If it works, try opening VigorBuy through its official search with the full address. If you find an alternative listing, compare seller, photos and measurements again. Similar titles can describe different variants.'],
  ]],
  ['qc-photos', 'VigorBuy QC photos: warehouse inspection checklist', 'Separate seller pictures, historical QC and photos for your own order.', ['official','qc','faq'], [
    ['Check whose item is pictured','A seller gallery shows how the listing is advertised. A historical QC photo shows an item another buyer received, under different lighting or from a different option. The inspection record attached to your order is the one to use when deciding whether to create an international parcel for your item.'],
    ['Inspect the features that affect fit','Start with the order record and seller size chart. For a jersey, look for the size label, check the front and back designs and compare the color and trim. When photographs include measurements, match the start and end points to the seller chart. A chest width measured flat differs from a full chest circumference.'],
    ['Document issues before dispatch','For a visible mismatch, save the specific image and note the expected option. Ask support about the item order and what options are available while it is still at the warehouse. If the existing angles hide the issue, ask whether another photo can be requested and confirm any charge shown.'],
    ['Review each line of a multi-item order','A matching photo for one piece provides evidence for that piece only. Check every stored item you plan to ship, then review the selected items again when creating the parcel.'],
  ]],
  ['shipping-estimator', 'VigorBuy shipping calculator: compare actual and dimensional weight', 'Compare routes with the same destination, carton and item restrictions.', ['official','faq','tracker'], [
    ['Enter comparable inputs','Open Estimation from VigorBuy and use the same country, package assumptions and weight for every route you compare. Include packing material in the weight estimate and use the outside measurements when dimensions are required. A quote for a warehouse item alone can differ from one for the packed parcel.'],
    ['Understand how carton size affects a quote','Some routes use volumetric weight based on length × width × height divided by a route-specific factor. For example, 40 × 30 × 25 cm divided by 6,000 equals 5 kg. This is an illustration. When a route bills the larger figure, a carton weighing 3 kg on a scale could be billed at 5 kg before rounding. Look up the route’s actual factor and rules.'],
    ['Compare final shipping options','Check size limits, accepted item categories, tracking and any options shown in the final parcel review. Record the packed dimensions and quote with the date if you are comparing later. The available routes and total after warehouse packing can differ from your initial estimate.'],
  ]],
  ['costs-and-fees', 'VigorBuy fees: estimate the total before buying', 'Build a two-stage budget for the item, domestic delivery and your parcel.', ['official','item','costs'], [
    ['Track the seller purchase separately','Write down the variant price and the domestic delivery shown at checkout. Two colors on the same listing can have different prices. Save the currency and quantity, and record any handling or payment charge that actually appears on the screen.'],
    ['Add the parcel budget','VigorBuy describes the purchase and international shipping as separate payments. Estimate the international route using your destination and packed weight. Include any packing option or cover you select if it is shown as a separate charge. Where destination charges may apply, check the route terms and destination authority for the specific shipment.'],
    ['Use a worked estimate','Suppose an item costs 100 CNY, seller-to-warehouse shipping costs 10 CNY, and the parcel quote is 65 CNY. Your subtotal is 175 CNY before optional services or other applicable charges. Apply a coupon only to its eligible charge, and compare the final checkout total in the currency you intend to pay.'],
    ['Review the quote again after packing','Recalculate if the parcel becomes larger, a route disappears, or you add an item. Keep one estimate for the whole parcel and a separate subtotal for each seller order so that comparisons remain consistent.'],
  ]],
  ['parcel-tracking', 'VigorBuy tracking: item order, parcel and carrier number', 'Find the right reference for each part of a shipment.', ['official','faq','tracker'], [
    ['Identify the stage first','If the seller is sending goods to the warehouse, use the item order record to check purchase and domestic progress. Once the warehouse prepares an outbound parcel, open the parcel record and look for the route and carrier tracking details. A single international parcel can contain several seller orders.'],
    ['Compare the latest dated events','Copy the complete carrier number, including letters and leading zeroes, and use the tracker associated with the route when provided. Compare its latest dated scan with the parcel account. If a handoff lists a different delivery carrier, keep both identifiers and follow the most recent scan that actually refers to your package.'],
    ['Give support a precise reference','For a stalled package, save the last carrier event, the date shown, the route, parcel record and tracking number. If the status says it was delivered, check the delivery details and any proof available before escalating. Tell support which stage you think is affected and keep screenshots with timestamps.'],
  ]],
  ['returns', 'VigorBuy returns and exchanges after QC', 'Prepare a support request while the item is at the warehouse.', ['official','faq','item'], [
    ['Tie the issue to one order line','Open the stored item and compare the order option with the original listing and the inspection photos. For the wrong size, capture the order’s selected size and a photo of the size label. For a defect, include a clear close-up and a wider photo showing where it is.'],
    ['Check eligibility at the time you request','Before the item joins a parcel, ask about the seller’s policy, the request window, any return freight and the expected resolution. The available options can depend on the seller, the item’s status and what has already been shipped. Ask support to confirm where the refund would go if the request is approved.'],
    ['Keep the parcel decision separate','If your parcel contains several products, verify which item is affected before making any parcel changes. Leave the item out of the international parcel while your dispute is being reviewed. If already dispatched, open the outbound parcel record and ask support what options apply at that stage.'],
    ['Send a short factual message','A useful message includes the item order, seller listing, expected and received option, and inspection photo. Specify whether you are asking for inspection, exchange or return, and wait for the platform’s instructions before arranging any shipping yourself.'],
  ]],
  ['coupons', 'VigorBuy coupons: check eligibility and actual savings', 'Verify a discount with two comparable checkout totals.', ['official','register','coupon'], [
    ['Read the terms attached to the offer','Use the terms shown in your account or on the official promotion. Check its expiry and time zone, eligible account, destination or service, minimum spend and conflict rules for other discounts. The official signup page displays an optional invite code field. Treat registration and promotion eligibility as separate checks.'],
    ['Compare the same checkout twice','Record the amount due before applying a voucher. Add the offer with the same item list, route, destination and packing choices, then compare the new amount. For a shipping-only offer, look for the deduction at parcel checkout. If the route or items changed, recalculate with matching options before comparing.'],
    ['Read the amount that actually changed','For example, a 65 CNY parcel charge reduced to 58 CNY gives a 7 CNY saving on that quote when the other choices stay the same. If checkout shows no deduction, inspect the eligibility message before paying and keep a dated copy of the terms when contacting support.'],
  ]],
  ['warehouse-consolidation', 'VigorBuy warehouse consolidation: plan a parcel', 'Decide which stored items to group using comparable route quotes.', ['official','faq','costs'], [
    ['Make a warehouse inventory','Group only items you want to ship and whose inspection records you have reviewed. Record their warehouse status, approximate weights and item types. If one item is awaiting an inspection or a seller reply, decide whether waiting would affect the storage conditions shown in your account.'],
    ['Compare a combined parcel with a split','Estimate one combined box and two smaller boxes under the same destination and delivery assumptions. The combined box may be more efficient, but a dimension threshold or item restriction can change the available routes. Compare actual quotes and check any requested packing options before finalizing.'],
    ['Check the parcel contents at submission','Reconcile the number of selected warehouse items with your inventory. Review any address and packing options in the parcel checkout. When an item is fragile or has its own accessory set, check how it is represented in the inspection record and whether packaging changes affect protection or route eligibility.'],
    ['Save the final references','Keep the parcel number with the item order numbers it contains. That makes it easier to follow the carrier record or give support a complete picture if an item is missing later.'],
  ]],
  ['using-the-spreadsheet', 'VigorBuy spreadsheet: search, compare and verify products', 'Use the CNFansSP catalog to shortlist listings and check the original seller.', ['catalog','official','sheet'], [
    ['Search the main catalog','Try a short term such as Jersey in the homepage search. The search opens CNFansSP, where you can refine the words or browse a product category. Open a result and save the main catalog page and seller URL together so you can return to the same item after comparing others.'],
    ['Compare exact listings and options','For the sample item, CNFansSP labels the page Jersey-60 and shows Weidian ID 7632511460. Open the seller reference and check the marketplace, ID, design and measurements. Catalog names can be shorter than the seller’s title. Use the official VigorBuy view for the current variant selection, domestic delivery and payable amount.'],
    ['Keep a short buying record','For each shortlist entry, record the seller link, the option label and your planned quantity. If you change to another seller listing, record the new link and recheck the size chart before ordering. After receiving warehouse photos, compare them with the record for your own order.'],
    ['Delegate each step to its source','Use CNFansSP for finding and comparing products, then use VigorBuy for registration, opening the seller listing and managing purchases and parcels. Keep the catalog page and item order reference together if you need to find the original seller again.'],
  ]],
];

export const faq = [
  ['catalog-source','Where do the products and photos come from?','CNFansSP provides the catalog entries and product photos. Images in the catalog load from the original CNFansSP addresses.','catalog'],
  ['how-to-search','What happens when I submit the search form?','The keyword is sent to CNFansSP and opens its matching search results. Try Jersey to see results for the sample product.','catalog'],
  ['sample-item','Which number identifies Jersey-60?','Its Weidian item ID is 7632511460. The CNFansSP detail URL uses the catalog page number 6667.','catalog'],
  ['registration','Where do I register for VigorBuy?','Open the Register button to reach the VigorBuy registration form. The form shows the invite-code field as optional.','register'],
  ['start-order','How do I start an order?','Open the original seller link in the VigorBuy shopping search. Confirm the variant and quantity before checking the first payment.','official'],
  ['marketplaces','How do I open a Weidian, Taobao or 1688 listing?','Copy the full original listing address into the shopping search. Check that the seller and variant match the listing you intended to open.','converter'],
  ['broken-link','What should I check if an item link fails?','Open the original seller page first. If it still loads, use the full seller URL in VigorBuy and compare the item ID before trying any alternative.','item'],
  ['sizes','How do I compare different size charts?','Check the measurement units and compare the same points on each garment. For flat measurements, use a garment you own measured in the same way.','faq'],
  ['payments','Why are there two payments?','VigorBuy describes purchasing the item first and paying for the international parcel after warehouse processing. Review the applicable charges at each stage.','official'],
  ['domestic','Where can I see delivery to the warehouse?','The verified VigorBuy example displays the domestic delivery charge next to the warehouse destination. Check it for the variant you select.','item'],
  ['quote','How do I estimate international shipping?','Use Estimation on VigorBuy with your destination and expected packed weight. Compare current routes with identical parcel assumptions.','official'],
  ['dimensional','What is volumetric weight?','Some routes calculate a billable weight from the outside carton dimensions. Check the route’s formula, scale weight and rounding rule.','faq'],
  ['carrier','Why did my preferred route disappear?','Check the current destination, box dimensions and selected item types against the route limits. Availability can change after packing.','official'],
  ['photos','What is a QC photo?','It is a warehouse inspection photo. Use the photos attached to your own order when deciding whether to ship that item.','official'],
  ['photo-age','Can I rely on historical QC pictures?','Use them as visual references. For a shipping decision, verify the variant and condition using the inspection record for your order.','qc'],
  ['mismatch','What if QC shows the wrong variant?','Save the order option and the relevant photo, then contact support from the item record while the product is at the warehouse.','faq'],
  ['extra-photo','What if I need another photo angle?','Ask support whether an additional inspection photo is available. State the exact angle, label or measurement you need and check any charge shown.','faq'],
  ['returns','How do I check return eligibility?','Review the seller’s terms and ask VigorBuy about that order’s status, deadline and any return freight before including the item in an international parcel.','faq'],
  ['consolidation','Can I combine stored items in one parcel?','VigorBuy describes selecting and combining items at the warehouse. Compare the packed quote with the cost and eligibility of shipping separate parcels.','official'],
  ['tracking','Which tracking number should I use?','After dispatch, use the international carrier number from the outbound parcel record. Keep the item order number for warehouse or seller issues.','faq'],
  ['slow-scan','What should I save if tracking is delayed?','Keep the route, parcel number, carrier reference and the latest dated scan. Include those details when contacting support.','tracker'],
  ['voucher','How do I tell whether a coupon worked?','Compare the amount due before and after applying it with the same cart or parcel. Check the eligible charge, minimum and expiry.','coupon'],
];

export const groups = [
  ['browse', 'Catalog and registration', [0, 7]],
  ['buy', 'Ordering and costs', [7, 13]],
  ['quality', 'QC and returns', [13, 18]],
  ['ship', 'Parcels and coupons', [18, 22]],
];

export const labels = {
  home: 'Home', faq: 'FAQ', guides: 'Shopping guides', faqTitle: 'Frequently asked questions',
  faqIntro: 'Answers about finding products, ordering and shipping through VigorBuy.',
  guidesIntro: 'Practical guides to seller links, warehouse inspection, costs and delivery.',
  latestFaq: 'Latest FAQ', latestGuides: 'Latest guides', allFaq: 'All questions', allGuides: 'All guides',
  answer: 'Read answer', read: 'Read guide', references: 'Sources and further reading',
  language: 'Language', guide: 'Shopping guide',
};

export const editorialCopy = {
  ...labels,
  ...Object.fromEntries(groups.map(([id, title]) => [`group-${id}`, title])),
  ...Object.fromEntries(faq.flatMap(([id, question, answer]) => [[`q-${id}`, question], [`a-${id}`, answer]])),
  ...Object.fromEntries(articles.flatMap(([id, title, summary, , sections]) => [
    [`title-${id}`, title], [`summary-${id}`, summary],
    ...sections.flatMap(([heading, paragraph], index) => [[`h-${id}-${index}`, heading], [`p-${id}-${index}`, paragraph]]),
  ])),
};
