export const official = 'https://orientdig.com/';
export const help = official + 'help-center';
export const tutorial = 'https://mgt.orientdig.com/help-center/shopping-assistant-guidance/';
export const example = 'https://www.cnfanssp.com/AllProducts/6667.html';
export const competitor = 'https://orientdigwithqc.com/';
export const reference = 'https://kakobuypicklist.com/';

export const faq = [
  ['spreadsheet', 'What is the OrientDig spreadsheet?', 'It is a browsing interface for CNFansSP listings. Find an item, open its CNFansSP detail page, and choose OrientDig from the available purchase platforms.', example],
  ['catalog-source', 'Where do these products and photos come from?', 'The preview reads the CNFansSP catalog when it builds. Product images load from CNFansSP, and the listing card opens the corresponding CNFansSP detail page.', example],
  ['search', 'How do I search for a product?', 'Enter the product name in the search field. The results open on CNFansSP. Try Jersey-60, or shorten the query to Jersey if you want comparable listings.', 'https://www.cnfanssp.com/search.html?channelid=2&keywords=Jersey-60'],
  ['categories', 'Where do category links go?', 'Choose a category such as shoes or jerseys to open that category on CNFansSP. The All Products link opens the complete source catalog.', 'https://www.cnfanssp.com/AllProducts/'],
  ['item-ids', 'Why does Jersey-60 have two IDs?', '7632511460 is the seller item ID on Weidian. 6667 is the number in the CNFansSP detail URL. Use the Weidian ID when matching the purchase link.', example],
  ['stock', 'Does a catalog price mean the item is in stock?', 'Open the purchase listing, select the exact size or color, and check the order price and availability there. The catalog price reflects the source listing when it was read.', example],
  ['register', 'Where do I create an OrientDig account?', 'Use the Register button to open the official form. Complete verification on OrientDig before trying to place an order.', official + 'register'],
  ['marketplaces', 'Which marketplace links can I paste?', 'OrientDig’s shopping guide lists Weidian, Taobao, Tmall and 1688. Copy the original item page URL and paste it into the OrientDig search field.', tutorial],
  ['short-links', 'Why does a shared product link fail?', 'Open the share link first. Copy the expanded item URL and try it in OrientDig. If the seller page itself cannot open, look for another listing.', tutorial],
  ['variant', 'How do I select the right size or color?', 'Read the seller’s option names and size chart together. Choose the option in OrientDig and use the order note to clarify anything ambiguous, such as personalization.', tutorial],
  ['order-review', 'What happens after I submit an order?', 'OrientDig reviews the order and purchases from the seller. Follow the order status in OrientDig for requests for missing information and updates.', official],
  ['qc', 'When do my warehouse QC photos appear?', 'OrientDig takes inspection photos after the seller’s shipment reaches its warehouse. Review the photos attached to your own order before submitting a parcel.', tutorial],
  ['qc-seller', 'How do seller photos differ from QC photos?', 'Seller photos describe the listing. Warehouse photos show what the agent received for a specific order. Compare the label, visible details and selected option with your order.', tutorial],
  ['qc-issue', 'What should I do if a QC photo shows a mismatch?', 'Keep the item in the warehouse while you contact the order agent. Send the order number, intended option and photo that shows the discrepancy.', official],
  ['consolidation', 'Can I send several warehouse items in one parcel?', 'Select the items you want to ship from My Warehouse. Check eligible routes, the destination and any packing options before you submit the parcel.', tutorial],
  ['estimate', 'What do I need to estimate international shipping?', 'Start with your destination and an estimated packed weight. Measure or estimate package dimensions as well, since final shipping depends on actual parcel dimensions and weight.', tutorial],
  ['deposit', 'Why can a shipping deposit differ from the final fee?', 'The initial amount uses the estimated shipment and chosen route. OrientDig’s guide says the final fee uses measurements confirmed for the packed parcel.', tutorial],
  ['packing', 'Can I request different packaging?', 'OrientDig’s guide lists packaging removal, reinforcement and insurance among the available options. Review what applies to your parcel and provide clear packing remarks.', tutorial],
  ['tracking', 'Where do I track a dispatched parcel?', 'After dispatch, open My Parcel in the OrientDig user center and use the tracking details for that international parcel.', tutorial],
  ['returns', 'When should I request a return?', 'Contact the order agent while the item is still at the warehouse and before international dispatch. Ask about the seller’s policy, fees and deadlines for the specific order.', official],
  ['warehouse', 'Where can I verify my storage deadline?', 'Check the warehouse entry and OrientDig’s current storage rules. Confirm the deadline shown for the specific item before deciding when to consolidate or ship.', help],
  ['route', 'Why can two items have different shipping options?', 'Route recommendations depend on parcel contents and destination. Compare the routes offered for the actual selected items in My Warehouse.', tutorial],
  ['order-help', 'What should I send to order support?', 'Include the OrientDig order or parcel number, marketplace item link, selected options and any relevant photos. Say whether the item is still in storage or has already shipped.', help],
  ['language', 'Does changing language change the seller listing?', 'The language menu updates this page, including FAQs and guides. Product links always open the same source listing.', reference]
];

export const guides = [
  {
    slug: 'orientdig-spreadsheet',
    title: 'How to use an OrientDig spreadsheet with CNFansSP',
    keyword: 'OrientDig spreadsheet',
    summary: 'Find an item, check its source listing, and carry the correct option into OrientDig.',
    sections: [
      ['Start by finding comparable listings', 'Search CNFansSP by product type first if you are still choosing. Use a precise product name once you have a candidate. The categories let you compare listings for the same type of item without mixing in unrelated results. Save the CNFansSP detail link for each finalist so you can return to the exact listing later.'],
      ['Match the source before buying', 'Open the detail page and locate the marketplace link. On Jersey-60, CNFansSP uses 6667 in its page path and shows 7632511460 as the Weidian item ID. Check for that second number in the OrientDig link. Write down the color and size from the seller’s listing before selecting them on OrientDig.'],
      ['Check what changed', 'Reopen the listing before paying. Compare the selected variant, current price and availability against your notes. If the seller changed the listing, clear your old selection and choose again from the current options. Treat the spreadsheet as a shortlist you can revisit, with checkout decisions made against the active listing.']
    ],
    sources: [example, competitor, tutorial]
  },
  {
    slug: 'weidian-link-converter',
    title: 'Convert a Weidian product link to OrientDig',
    keyword: 'OrientDig Weidian link converter',
    summary: 'Use the marketplace item ID to verify that the new link still points to the same seller listing.',
    sections: [
      ['Open the original listing', 'Expand any shared or shortened link in your browser first. A Weidian product page carries its item number in the itemID parameter. Record the number before copying the page into OrientDig’s search. A store link or category link lacks the product identifier the agent needs to open a particular item.'],
      ['Compare the two URLs', 'The CNFansSP Jersey-60 page links to Weidian item 7632511460 and to an OrientDig page with the same number as id and weidian as shop_type. Keep both the store platform and ID attached to your notes. When buying several similar products, open each marketplace listing in a separate tab and match its ID before choosing options.'],
      ['Recover from a failed import', 'Check that the original link still opens. Paste that full URL into the OrientDig search field again. If the seller listing has disappeared, search for a replacement and verify the new item ID, photos and variant independently before ordering.']
    ],
    sources: [example, tutorial, 'https://orientdigwithqc.com/link-converter']
  },
  {
    slug: 'weidian-taobao-1688',
    title: 'Buy from Weidian, Taobao or 1688 with OrientDig',
    keyword: 'how to buy from Weidian on OrientDig',
    summary: 'Import a product URL and check the order unit, seller options and notes.',
    sections: [
      ['Import a specific product', 'OrientDig’s shopping guide accepts product URLs from Weidian, Taobao, Tmall and 1688. Open the exact product at the seller, then paste that page URL into the agent’s search field. If you start from a CNFansSP card, open its detail page first to get the original marketplace URL.'],
      ['Read the order unit', 'Look at how the seller defines the variant and quantity. A product photo can show a set while a selected option covers one piece. For 1688, check the minimum order quantity and pack size displayed for that listing before you compare the unit price. OrientDig also documents different QC standards for 1688 orders.'],
      ['Make the order verifiable', 'Before submitting, write down the listing URL, selected option, unit count and any order notes. Use that record when you check the purchase confirmation and later the warehouse photos. If the order interface leaves an important option unclear, ask the agent to confirm it before shipment.']
    ],
    sources: [tutorial, official, example]
  },
  {
    slug: 'qc-photos',
    title: 'How to check OrientDig QC photos before shipping',
    keyword: 'OrientDig QC photos',
    summary: 'Compare warehouse photos against the order and decide what to ask support to confirm.',
    sections: [
      ['Keep a reference from purchase', 'Save your chosen size, color, quantity and any customization when you place the order. The listing gallery helps you specify what you expect. After the item reaches the OrientDig warehouse, open the inspection photos for the actual order, especially if multiple items on the same seller page look alike.'],
      ['Check details you can see', 'Compare the label, size marking and quantity first. Then review the front, back, fastening and any visible damage. On a jersey, look for the requested number or lettering and compare the placement with what you ordered. If you need dimensions, ask for a clear measurement of the exact area involved.'],
      ['Raise discrepancies before dispatch', 'Send the agent the order number and a specific photo, with the expected option and what you received. Ask what is possible before international dispatch. Set aside the questioned item when you build the parcel so you can resolve it while it is still at the warehouse.']
    ],
    sources: [tutorial, official, competitor]
  },
  {
    slug: 'shipping-calculator',
    title: 'Estimate OrientDig shipping using packed weight and dimensions',
    keyword: 'OrientDig shipping calculator',
    summary: 'Compare freight estimates for the same parcel and check final measurements after packing.',
    sections: [
      ['Start with the destination and parcel', 'Enter the destination and use an estimate of the entire packed parcel. Include any cartons or protective material you plan to keep. If you are still shopping, calculate separate estimates for your likely parcel and a heavier version so a small change in packing does not surprise you.'],
      ['Compare routes using consistent inputs', 'Keep destination, contents, dimensions and estimated weight the same across route comparisons. Ask what the quoted amount includes, particularly optional insurance or added packing. Look at route restrictions alongside price, since a less expensive route may be unavailable for one of the selected items.'],
      ['Check the final amount before dispatch', 'OrientDig’s guide says the initial shipping amount is estimated and the final amount depends on actual package size and weight. Compare the final parcel information with your notes. If the figure changed materially, check for new dimensions or services before deciding whether to keep the packing plan.']
    ],
    sources: [tutorial, 'https://doppei.fit/agents/orientdig']
  },
  {
    slug: 'warehouse-consolidation',
    title: 'Consolidate items in the OrientDig warehouse',
    keyword: 'OrientDig warehouse consolidation',
    summary: 'Choose which items to combine after reviewing QC, route restrictions and packing.',
    sections: [
      ['Build your list from warehouse entries', 'Mark each item as ready, pending warehouse arrival, or awaiting support. Verify the storage deadline for each ready item. Set aside any item with an unresolved size or QC issue; adding it to the parcel can make changes more difficult after dispatch.'],
      ['Compare one parcel with a split shipment', 'Check available routes for the full selection, then test smaller groups if one item affects the route choices. Compare total charges across the groups, not the cheapest quote for just one group. Consider packaging removal only after deciding which original boxes or inserts you want to keep.'],
      ['Confirm the final parcel contents', 'In My Warehouse, select the items for this parcel and check the item count against your list. Enter the delivery information and any packing notes before submitting. After dispatch, keep the OrientDig parcel number and the carrier tracking reference together.']
    ],
    sources: [tutorial, help]
  },
  {
    slug: 'order-tracking',
    title: 'Track an OrientDig order from seller to delivery',
    keyword: 'OrientDig order tracking',
    summary: 'Follow the seller shipment and the international parcel using the right reference for each leg.',
    sections: [
      ['Check which delivery stage you are in', 'After payment, OrientDig reviews the order and places it with the seller. If the item has been purchased but has no warehouse photos, look for seller shipment updates in the order. At this stage the item is still on its way to the warehouse or waiting to be received there.'],
      ['Find the parcel created at the warehouse', 'After the item arrives and you review it, submit the selected items from My Warehouse. The international parcel can contain products from several orders. Keep a list of which items were included and use the parcel record to follow that shipment.'],
      ['Use the matching reference when contacting support', 'The shopping guide directs buyers to My Parcel after dispatch. If a status appears stalled, record the latest event and its date. For warehouse issues, send the item order number; for international tracking, send the parcel number and carrier reference.']
    ],
    sources: [tutorial, help]
  },
  {
    slug: 'returns-before-shipping',
    title: 'Request an OrientDig return before international dispatch',
    keyword: 'OrientDig returns and refunds',
    summary: 'Prepare a return request using the selected variant, warehouse photos and order details.',
    sections: [
      ['Record the difference', 'Compare the ordered size, color or customization with the warehouse photos. Identify the single detail that requires action so the agent can check it against the order. Include the original product URL if there were several versions of the item or if the seller uses a shared gallery.'],
      ['Ask while the item is at the warehouse', 'OrientDig’s homepage directs buyers to contact the order agent before the item leaves its warehouse for international shipment. Ask whether a return or exchange is possible, which deadlines apply and who pays any domestic freight. Check the response before including that item in a parcel.'],
      ['Follow the request across the order', 'Save the support conversation and order number. If you choose an exchange, confirm the replacement size or variant in writing and review the replacement warehouse photos before submitting the parcel. For a refund, confirm which charges the agent says will be returned and where the refund will appear.']
    ],
    sources: [official, help]
  },
  {
    slug: 'registration-first-order',
    title: 'Register on OrientDig and prepare your first order',
    keyword: 'OrientDig registration',
    summary: 'Create the account on the official site, then check a specific listing before payment.',
    sections: [
      ['Use the official registration form', 'Open the Register link and complete the verification steps shown on orientdig.com. Keep access to the email account you register with so you can receive order questions or account notices from the service. The help center has account and password support if you cannot complete registration.'],
      ['Pick a single listing to review', 'Start with a product whose seller page opens and has a clear option list. Paste the full marketplace URL into OrientDig search. Review the displayed price and chosen variant together. Record both before checkout, and add a note for any customization the dropdown does not capture.'],
      ['Plan for the warehouse step', 'OrientDig receives and inspects the item in its warehouse, then you submit it for international shipment. Keep room in your budget for parcel freight and any packing services you select. Review your own QC photos after arrival and confirm the delivery information when you create the parcel.']
    ],
    sources: [official + 'register', help, tutorial]
  },
  {
    slug: 'total-order-cost',
    title: 'Compare catalog price with the total OrientDig order cost',
    keyword: 'OrientDig fees and shipping cost',
    summary: 'Separate the seller price, domestic delivery and international freight before you compare options.',
    sections: [
      ['Compare like-for-like seller prices', 'Use the same size, color, order unit and quantity for each comparison. A catalog price is a starting point. The seller may charge different prices for variants or add domestic delivery at checkout. Record the amounts shown for your actual selection inside OrientDig.'],
      ['Estimate the parcel separately', 'Use a destination and packed weight appropriate to your selection. Add optional packing or insurance only if you intend to request it. When comparing one parcel with two, add the freight estimates across both parcels so the comparison uses the same item count.'],
      ['Reconcile quantities and charges before dispatch', 'Check that the warehouse received the quantity you paid for. Compare the international estimate against the actual parcel information and selected route. OrientDig documents that the shipping deposit is based on an estimate and the final amount depends on the confirmed parcel measurements.']
    ],
    sources: [tutorial, help, example]
  }
];

export const faqPageSize = 8;
export const faqPage = page => page === 1 ? '/faq/' : `/faq/${page}/`;
