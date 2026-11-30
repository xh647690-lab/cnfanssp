const official = 'https://www.superbuy.com/en/page/';
export const sources = {
  guide: [official + 'guide/shoppingagent/', 'Superbuy shopping guide'],
  help: [official + 'help/', 'Superbuy Help Center'],
  freight: [official + 'query/freight/', 'Superbuy shipping estimator'],
  tracking: [official + 'query/package/', 'Superbuy parcel tracking'],
  catalog: ['https://www.cnfanssp.com/AllProducts/6667.html', 'CNFansSP Jersey-60 listing'],
};
export const faq = [
  ['How do I recover a broken Superbuy link?', 'Open the CNFansSP item page and copy its original marketplace URL. Paste it into Superbuy and compare the seller and variant before ordering.', 'guide'],
  ['Can I return an item after seeing warehouse photos?', 'Check the option on the warehouse order and contact support promptly. The seller’s policy and the order status determine what can be returned.', 'help'],
  ['What do I enter in the shipping calculator?', 'Set your destination and enter estimated packed weight and dimensions. Compare the eligible lines with those shown at parcel submission.', 'freight'],
  ['What is a Superbuy spreadsheet?', 'It is a product directory that helps you find seller listings you can open through the shopping agent.', 'catalog'],
  ['Where does the search box go?', 'It opens the CNFansSP results page for the words you submit. Try Jersey to browse matching entries.', 'catalog'],
  ['Who supplies the product images?', 'Product images on this directory come from CNFansSP. Warehouse inspection photos are viewed on the Superbuy order when available.', 'guide'],
  ['What is the ID for Jersey-60?', 'Its Weidian item ID is 7632511460. CNFansSP uses 6667 for its own detail page.', 'catalog'],
  ['Do I need an account to browse?', 'You can browse CNFansSP listings without using the Superbuy registration button. Use a Superbuy account to manage agent orders and parcels.', 'help'],
  ['Can I use a Taobao or 1688 link?', 'Use the original marketplace URL in Superbuy and compare the imported listing before you choose a variant.', 'guide'],
  ['Can I use a Weidian link?', 'Yes. Jersey-60 is an example with an original Weidian listing and a Superbuy purchase link on CNFansSP.', 'catalog'],
  ['What if the listing opens with a blank price?', 'Recheck the original seller URL and the selected variant. Ask Superbuy for help if importing the verified listing still fails.', 'help'],
  ['Which price should I use when comparing listings?', 'Compare the same variant and quantity. Use the agent’s current order total when deciding whether to pay.', 'guide'],
  ['When will I see QC photos?', 'Look for inspection photos after your order arrives and is processed at the warehouse.', 'guide'],
  ['Can I see a particular detail in QC?', 'Check the order’s available inspection options or ask support about the specific angle or measurement you need.', 'help'],
  ['How should I verify size?', 'Use the seller’s measurement units and compare with a similar garment you own. Check the selected size again in the order.', 'guide'],
  ['Where do I find warehouse items?', 'Superbuy’s guide points to User Center → My Warehouse after warehouse processing.', 'guide'],
  ['How do I check my storage deadline?', 'Review the storage information for the order in your account, especially if you are waiting on other purchases.', 'help'],
  ['Can I combine orders into one parcel?', 'The official purchase guide describes selecting warehouse items for consolidation. Compare routes and packed estimates for the combined parcel.', 'guide'],
  ['Why can an estimate change after packing?', 'Packing changes the weight and dimensions used to quote a route. Use the parcel’s current figures when comparing the available lines.', 'freight'],
  ['Are all shipping lines available for every item?', 'Eligibility depends on the destination and what is in the parcel. Review the line restrictions before submitting.', 'freight'],
  ['Where can I track a shipped parcel?', 'Use your parcel’s tracking number in Superbuy’s tracking tool. Keep the parcel number for support enquiries.', 'tracking'],
  ['What should I send support if my order has a problem?', 'Provide the order or parcel number, the exact issue, and relevant photos or tracking events so support can identify the transaction.', 'help'],
];
export const articles = [
  {
    slug: 'superbuy-spreadsheet-guide', title: 'How to use a Superbuy spreadsheet', keyword: 'Superbuy spreadsheet', source: 'guide',
    intro: 'Use a spreadsheet to find a listing, then confirm the seller and variant on the purchasing platform. CNFansSP is the starting point for the examples in this guide.',
    sections: [
      ['Start with a specific search', 'Search CNFansSP for the product type first. Try Jersey for the sample listing. When many entries look alike, open the relevant category and compare the title and images on each detail page. Keep the original marketplace link for any item you want to compare again later.'],
      ['Check the listing before importing it', 'Open the detail page and follow the marketplace link. Compare product images, seller and available options against what you intended to buy. A catalog entry may outlast a seller’s listing. If the seller changes the item or removes your size, go back to the search results and choose another listing.'],
      ['Review the Superbuy order', 'Open the Superbuy link for the selected item. Confirm quantity, color and size in the agent page, then check the amount due and domestic delivery charge. Save your order number after purchase. Once the order reaches the warehouse, review inspection details before submitting an international parcel.'],
    ],
  },
  {
    slug: 'weidian-link-converter', title: 'From a Weidian link to a Superbuy order', keyword: 'Superbuy Weidian link', source: 'catalog',
    intro: 'Jersey-60 shows how one listing can have two different IDs. Keeping each ID with its source prevents failed imports and accidental orders.',
    sections: [
      ['Identify the URL that belongs to the seller', 'CNFansSP lists Jersey-60 at /AllProducts/6667.html and displays Weidian item ID 7632511460. The seller link is the Weidian URL with that value in itemID. Keep the full URL including the marketplace host whenever you copy it between services.'],
      ['Open the agent link from the product page', 'Select Superbuy from the purchase options on CNFansSP. Superbuy receives the original marketplace URL in its purchase link. When pasting a URL manually, paste the marketplace URL into Superbuy’s product search and let the platform process it. Confirm the imported listing corresponds to the same item.'],
      ['Recover a failed import', 'Open the seller URL separately. If the listing has moved or closed, return to the catalog to find a current listing. If the seller page is accessible and Superbuy still shows a blank import, save the URL and ask the agent about its assisted order options. Confirm the right variant before any payment.'],
    ],
  },
  {
    slug: 'superbuy-qc-photos', title: 'How to review Superbuy QC photos', keyword: 'Superbuy QC photos', source: 'guide',
    intro: 'Use seller images to decide what to order and warehouse inspection images to check what actually arrived. Superbuy’s shopping guide describes photo inspection after warehouse arrival.',
    sections: [
      ['Find the warehouse inspection', 'Open the order inside My Warehouse once it has been processed. Match the order number with your selected size and color, then inspect the available photos. If you purchased several similar items, check each warehouse entry against its own order.'],
      ['Look for differences that change your decision', 'Start with the overall color, quantity, size tag and details that distinguish variants. Then look for visible damage, missing accessories or inconsistent stitching. If dimensions matter, look for a clear measurement with visible endpoints. Ask about an extra image when the available angle cannot show the detail you need.'],
      ['Resolve discrepancies before dispatch', 'Save the image and the seller’s option description. Contact support with the order number and explain the difference in one sentence. Check return or exchange options while the item is still in the warehouse, and wait for an answer before including it in a parcel.'],
    ],
  },
  {
    slug: 'superbuy-shipping-calculator', title: 'How to use the Superbuy shipping calculator', keyword: 'Superbuy shipping calculator', source: 'freight',
    intro: 'An estimate is most useful when the parcel inputs match what you plan to send. Compare eligible routes using the same destination, weight and dimensions.',
    sections: [
      ['Build a realistic estimate', 'Set the destination and use the expected packed parcel weight. Include packaging and enter dimensions when the tool requests them. If you have only item weights, save your estimate and mark those values as provisional until the warehouse packs the parcel.'],
      ['Compare like-for-like routes', 'Run each line against the same inputs, then compare restrictions, tracking and available delivery estimates. Pay attention to size limits and the way a route treats bulky parcels. A lighter item can still take up enough space to affect the quoted charge.'],
      ['Recheck after packing', 'Compare your first estimate with the packed parcel’s weight and dimensions in the submission screen. If a line disappears, review its restrictions and parcel limits. If you are considering two parcels, estimate both separately and compare the combined cost and tracking arrangements.'],
    ],
  },
  {
    slug: 'superbuy-shipping-cost', title: 'What makes up a Superbuy order and shipping cost?', keyword: 'Superbuy shipping cost', source: 'guide',
    intro: 'Keep a running total from seller checkout to parcel submission so a low catalog price does not obscure the rest of the purchase cost.',
    sections: [
      ['Record the purchase total', 'Start with the price for your exact option, the quantity and any domestic shipping shown in the agent order. Record the currency used for each amount. Check the total shown when paying, especially if the amount you funded and the order currency differ.'],
      ['Compare the parcel estimate separately', 'International delivery is quoted when arranging shipment from the warehouse. Use the same destination and packed dimensions for route comparisons. Include any extra services you select in your total, and record what is provisional until the parcel is ready to submit.'],
      ['Compare the delivered cost per item', 'Add actual recorded costs and divide shared charges consistently if multiple items travel together. For a bulky item, also price a separate parcel to see how much room it uses in the budget. Check the route’s information for how destination charges are handled before comparing options.'],
    ],
  },
  {
    slug: 'superbuy-warehouse-storage', title: 'Superbuy warehouse storage and consolidation', keyword: 'Superbuy warehouse storage', source: 'guide',
    intro: 'If several orders are arriving on different days, track the deadline on each warehouse entry and plan a dispatch date around the earliest one.',
    sections: [
      ['Keep a short warehouse list', 'Record your order number, arrival status, inspection status and storage deadline. Superbuy’s shopping guide describes 90 days of free storage for items. Check the date and terms shown for each actual order in your account before planning around it.'],
      ['Choose what will travel together', 'Select items after reviewing their warehouse inspection. Check whether any item affects available shipping lines because of its size or category. Compare the estimated packed dimensions and costs with and without bulky items before selecting the final group.'],
      ['Submit while you can still make changes', 'Confirm the warehouse entries, address and eligible route on the parcel screen. If an order is late or has an unresolved return, consider sending the remaining items separately so their deadlines remain manageable. Save the new parcel number so you can track it independently.'],
    ],
  },
  {
    slug: 'superbuy-returns-refunds', title: 'Superbuy returns and refunds after QC', keyword: 'Superbuy returns and refunds', source: 'help',
    intro: 'When a warehouse item differs from your order, gather the details before asking for a return, exchange or other resolution.',
    sections: [
      ['Document what arrived', 'Open your order, note the order number and save the relevant inspection images. Compare them against the marketplace description and the options on your order. State the precise issue, such as a different size tag or missing component, and include the photo that shows it.'],
      ['Check the current order options', 'Look for an eligible after-sales action on the order and review applicable deadlines. Return feasibility can depend on the seller and processing status. Ask support which fees apply and what happens if the seller declines before agreeing to the proposed resolution.'],
      ['Follow the order until resolved', 'Keep the item out of a parcel while the issue is pending. Record the case reference and check the status in the order. If a refund is approved, compare the credited amount with the agreed resolution and contact support with the same reference if it differs.'],
    ],
  },
  {
    slug: 'superbuy-parcel-tracking', title: 'How to track a Superbuy parcel', keyword: 'Superbuy parcel tracking', source: 'tracking',
    intro: 'Track international movement using the parcel’s tracking number. Keep the individual shopping order numbers for warehouse and seller enquiries.',
    sections: [
      ['Find the right number', 'Open the international parcel record in your account and copy the tracking number once it is available. If you sent two parcels, label each number with its contents and dispatch date. This makes it easier to match updates when the parcels follow different routes.'],
      ['Read the last dated event', 'Look up the number in the official tracking tool. Compare the date and wording of the most recent scan before deciding whether it is moving normally. After handoffs, record any local carrier details shown and use the carrier lookup for additional delivery information when available.'],
      ['Escalate with a useful record', 'If a parcel has passed an expected milestone without an update, contact support with the tracking number, parcel number, latest event and date. For an attempted delivery, check the carrier’s instructions and your address details so you can respond before the next attempt or pickup deadline.'],
    ],
  },
  {
    slug: 'taobao-1688-weidian-superbuy', title: 'Taobao, Weidian and 1688 links in Superbuy', keyword: 'Taobao Weidian 1688 Superbuy spreadsheet', source: 'guide',
    intro: 'Start with the full seller URL and compare the terms of the exact listing, especially when shopping across marketplaces.',
    sections: [
      ['Keep the marketplace and ID together', 'Copy the original listing from the marketplace or the CNFansSP detail page. A bare number leaves out which marketplace owns the product. If you have a shared or shortened link, open it first and confirm it lands on the product you expected.'],
      ['Compare quantities and variant terms', 'Review size, color and seller minimums for each listing. An attractive unit price may apply only to a specific option or order size. Compare total prices for the quantity you actually want and account for any domestic delivery shown with the order.'],
      ['Inspect the import before paying', 'Open the full URL in Superbuy and check the item name, image and selected options against the seller page. If the import lacks the option you need, ask support before paying. Keep the seller URL and a copy of the selected options so you can verify the order at warehouse arrival.'],
    ],
  },
  {
    slug: 'superbuy-shopping-checklist', title: 'Superbuy finds checklist for a first order', keyword: 'Superbuy finds', source: 'guide',
    intro: 'A first purchase is easier to follow when you save the key information at each handoff from catalog to seller, warehouse and international parcel.',
    sections: [
      ['Before you pay', 'Save the CNFansSP detail link and original marketplace URL. Confirm that the Superbuy order shows the intended seller, color, size and quantity. Check the checkout total and use the shipping estimator with your destination if delivery cost affects your budget.'],
      ['After warehouse arrival', 'Find the order in My Warehouse and review the photos. Match the tag, color and count. If something differs, save the photos and ask support about your options before the item is included in a parcel. Record the storage deadline if you plan to wait for more purchases.'],
      ['Before international dispatch', 'Confirm the shipping address, packed item list and route restrictions. Compare the final parcel quote with your estimate under the same dimensions. Save the parcel number for support and the tracking number for carrier updates once they appear.'],
    ],
  },
];
