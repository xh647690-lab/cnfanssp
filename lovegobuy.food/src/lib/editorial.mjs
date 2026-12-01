export const official = {
  buying: 'https://www.lovegobuy.com/article/index?article_id=10003',
  fees: 'https://www.lovegobuy.com/article/index?article_id=10019',
  consolidation: 'https://www.lovegobuy.com/article/index?article_id=10093',
  estimate: 'https://m.lovegobuy.com/shipping/estimation/index',
  register: 'https://www.lovegobuy.com/join?invite_code=161CPG',
  catalog: 'https://www.cnfanssp.com/AllProducts/',
  jersey: 'https://www.cnfanssp.com/AllProducts/6667.html',
  seller: 'https://weidian.com/item.html?itemID=7632511460',
  competitor: 'https://www.lovegobuyfinder.com/link-converter/'
};

export const guides = [
  {
    slug: 'lovegobuy-spreadsheet', title: 'How to use a LoveGoBuy spreadsheet',
    summary: 'Find a listing in CNFansSP, check the seller and carry the correct link into LoveGoBuy.',
    sections: [
      ['Find the item by type', 'Start with a product name such as Jersey or open a category on CNFansSP. Results use the catalog’s original names. Open the detail page to see the source marketplace and the listing identifier. Keep the catalog link if you want to compare alternatives later.'],
      ['Compare the actual offer', 'Read the seller page before choosing a size or color. Two catalog cards can look similar but refer to different sellers or different options. Save the seller URL and the selected option together. Treat catalog prices and photos as references until the imported listing confirms them.'],
      ['Open it in LoveGoBuy', 'Choose the LoveGoBuy link on CNFansSP where available, or paste the original marketplace URL into LoveGoBuy search. Verify the resulting listing and selected option before placing the order.']
    ], sources: ['catalog', 'buying']
  },
  {
    slug: 'how-to-buy-on-lovegobuy', title: 'How to buy on LoveGoBuy',
    summary: 'Follow a first order from registration through warehouse review and international delivery.',
    sections: [
      ['Import and check the listing', 'Register on the official site, then paste the seller URL in search. Confirm the item name, color, size and quantity on the result. If the listing requires written options, use the seller’s exact labels and check the order summary before paying.'],
      ['Wait for the warehouse intake', 'After the product order is placed, the agent buys it from the seller. Open the warehouse area when the item arrives and compare the available QC photos with the seller listing and your order. Resolve discrepancies while the parcel is still at the warehouse.'],
      ['Submit a parcel', 'Select the stored items you want to ship, add the destination and compare available routes. Check the parcel total and address before paying for international shipping. Keep the parcel reference for later tracking.']
    ], sources: ['register', 'buying']
  },
  {
    slug: 'lovegobuy-link-converter', title: 'LoveGoBuy link converter and marketplace IDs',
    summary: 'Identify the marketplace and use the seller link when an agent URL stops opening.',
    sections: [
      ['Read the original link', 'Weidian seller links typically use itemID in the query string. Taobao listings commonly use id, and 1688 offer URLs place the number in the path. Keep the original marketplace URL so that the platform and identifier travel together.'],
      ['Check the Jersey-60 example', 'CNFansSP opens Jersey-60 at /AllProducts/6667.html. The detail page lists the Weidian ID 7632511460. A LoveGoBuy Weidian product link uses that number in id and names the marketplace in shop_type.'],
      ['Recover the item', 'If the converted URL fails, paste the original seller URL into LoveGoBuy’s search field. Compare the imported photos, seller and variant before ordering. If the seller listing is gone, search the catalog for an alternative and verify the replacement separately.']
    ], sources: ['jersey', 'seller', 'buying', 'competitor']
  },
  {
    slug: 'lovegobuy-qc-photos', title: 'How to review LoveGoBuy QC photos',
    summary: 'Compare warehouse photos with the exact color, size and construction you ordered.',
    sections: [
      ['Prepare a reference', 'Keep the order’s color, size and seller images together. Before approving a jersey, look for front and back views, the printed markings and any customization you requested. For shoes, compare both sides and the labels.'],
      ['Check what the photo can show', 'Look at seams, print placement and obvious marks. Color can shift under warehouse lighting, so use the label and multiple angles where available. If a measurement matters, review any ruler photo against the seller’s size chart and check that the measurement points match.'],
      ['Resolve a mismatch before shipping', 'Save a photo reference and describe the exact discrepancy in the order or support interface. Check available after-sales options and their deadlines before submitting the item for international shipping.']
    ], sources: ['buying']
  },
  {
    slug: 'lovegobuy-shipping-calculator', title: 'How to use the LoveGoBuy shipping calculator',
    summary: 'Estimate the parcel by destination, weight and dimensions before choosing a route.',
    sections: [
      ['Enter a realistic parcel', 'Choose the destination and enter estimated weight. Add length, width and height when you have them. Use dimensions for the packed box or bag. For a first estimate, record the assumptions so the figures are easy to compare later.'],
      ['Compare equivalent inputs', 'Keep destination and dimensions consistent as you compare routes. Check eligibility for the item type and the size or weight limits. If your parcel is oversized, compare a smaller package or separate shipments where available.'],
      ['Recheck at the warehouse', 'Repeat the estimate with actual packed dimensions when available. Review the final amount displayed for the submitted parcel before paying, especially when your first estimate used item weight alone.']
    ], sources: ['estimate', 'buying']
  },
  {
    slug: 'lovegobuy-size-guide', title: 'LoveGoBuy sizing guide for jerseys and clothing',
    summary: 'Use a garment you already own to compare seller measurements and verify your selection.',
    sections: [
      ['Measure a reference garment', 'Lay a similar garment flat and measure it at the points shown on the seller chart. Common examples are width under the arms, shoulder width and back length. Record the unit and check whether the chart gives a flat width or a full circumference.'],
      ['Select the variant explicitly', 'Compare the measurements to the product’s chart and factor in how loose you want it. If there are separate fits or versions, save the exact dropdown value and any customization text. Check both after the link is imported into LoveGoBuy.'],
      ['Use QC for a final comparison', 'Check the size tag and any available warehouse measurements before shipping. Use a consistent measurement method and contact support if the recorded option differs from the delivered item.']
    ], sources: ['buying', 'jersey']
  },
  {
    slug: 'lovegobuy-warehouse-consolidation', title: 'LoveGoBuy warehouse and parcel consolidation',
    summary: 'Decide which stored items should ship together using a real parcel estimate.',
    sections: [
      ['Check warehouse status', 'Review the orders you want to ship and wait for the ones you intend to combine. Verify the options and available QC photos for each item. Keep any order with an unresolved discrepancy out of the parcel.'],
      ['Compare one box with separate parcels', 'Estimate the packed weight and dimensions for both options. A bulky item can change which routes are available. Review each route’s size limits and item restrictions before committing to consolidation.'],
      ['Confirm the packed parcel', 'Review the item list, route, address and final charge. Record the parcel number and keep a copy of the item list so you can match the shipment to the warehouse orders.']
    ], sources: ['buying', 'estimate', 'consolidation']
  },
  {
    slug: 'lovegobuy-order-cost', title: 'What goes into a LoveGoBuy order total?',
    summary: 'Separate the seller price from domestic delivery and the final parcel quote.',
    sections: [
      ['Start with the selected option', 'The price next to a product card is a catalog reference. The seller may price sizes, colors or sets differently. Review the selected variant and any domestic delivery shown in the LoveGoBuy order summary.'],
      ['Budget the international parcel', 'Use the calculator with a destination and estimated packed dimensions. Note optional services separately and check what appears in the final quote. Compare different items with the same assumptions to see which affects shipping most.'],
      ['Keep the receipts', 'Save the product order and parcel totals separately. When comparing offers quoted in different currencies, use a consistent exchange rate for estimates and review the amount in your payment currency at checkout.']
    ], sources: ['catalog', 'buying', 'estimate', 'consolidation', 'fees']
  },
  {
    slug: 'lovegobuy-return-exchange', title: 'How to handle a LoveGoBuy return or exchange request',
    summary: 'Document the mismatch and check the options for the specific order before shipping.',
    sections: [
      ['Match the order to the photos', 'Open the order and identify which option was ordered and what the warehouse photos show. Save the seller image or chart that explains the mismatch and note the exact size, color or damage in your message.'],
      ['Check eligibility on that order', 'Review the after-sales options in LoveGoBuy and ask support about the deadline, any seller conditions and any domestic return charge if unclear. Keep any item under review at the warehouse until you know how the request will be handled.'],
      ['Follow up on the same order', 'Keep the order number and support reply in one place. For an exchange, check the replacement’s warehouse photos and options before adding it to an international parcel.']
    ], sources: ['buying']
  },
  {
    slug: 'lovegobuy-parcel-tracking', title: 'How to track a LoveGoBuy parcel',
    summary: 'Find the dispatched parcel reference and use the carrier’s tracking updates.',
    sections: [
      ['Find the parcel record', 'Open your LoveGoBuy user center after submitting international shipment. Match the parcel by its destination and item list. When the parcel record shows a tracking number and carrier, save both.'],
      ['Review the carrier updates', 'Use the carrier’s tracking lookup when a carrier and tracking number are available. Compare its last scan with the LoveGoBuy parcel status and keep the dates when you follow up. Scan frequency can vary between routes.'],
      ['Ask about a specific shipment', 'If you need help, provide the parcel reference, tracking number and last visible update. For delivery issues, check any notification from the local carrier and confirm the address against the parcel record.']
    ], sources: ['buying']
  }
];

export const faq = [
  ['What is the LoveGoBuy spreadsheet?', 'An independent directory for discovering CNFansSP product listings and opening their original details.'],
  ['Where do I create a LoveGoBuy account?', 'Use the official registration page linked from the header. Keep your order and shipping details in your LoveGoBuy account.'],
  ['Where does the search box go?', 'It sends your search to CNFansSP. Try Jersey to see matching listings in the main catalog.'],
  ['Where do category links open?', 'Each category opens the corresponding CNFansSP category page.'],
  ['Where do product cards open?', 'Every card opens the matching CNFansSP detail page, where you can see the marketplace link.'],
  ['What is the Jersey-60 item ID?', '7632511460 is its Weidian item ID. The CNFansSP detail page is numbered 6667.'],
  ['What if the LoveGoBuy link does not open?', 'Copy the original seller URL from CNFansSP and paste it into LoveGoBuy search.'],
  ['Which seller links does LoveGoBuy accept?', 'Its buying guide lists Taobao, Tmall, 1688 and Weidian links.'],
  ['How do I select the right variant?', 'Check the seller’s size and color labels, then verify the same options in the LoveGoBuy order summary.'],
  ['Which price should I use when budgeting?', 'Use the selected option in the LoveGoBuy order summary and estimate international shipping separately.'],
  ['How can I choose a jersey size?', 'Measure a similar garment flat and compare it to the seller chart using the same units and measuring points.'],
  ['Where can I view warehouse photos?', 'Open the warehouse area in your LoveGoBuy account after the item arrives.'],
  ['What should I check in QC photos?', 'Compare the item, color, label and condition with your order. Review requested customization and measurements where visible.'],
  ['Can I ask about a discrepancy?', 'Use the order or support interface and include the order number, expected variant and the photo showing the issue.'],
  ['How do I estimate international shipping?', 'Enter the destination, estimated weight and available packed dimensions in the official shipping calculator.'],
  ['Why can my final shipping quote change?', 'The final packed weight, dimensions or eligible route may differ from the assumptions used in the estimate.'],
  ['Can I send stored items together?', 'Use the warehouse to select items for a parcel and review the applicable route limits before submitting it.'],
  ['What if there are no routes for my parcel?', 'Check the route restrictions and packed dimensions, then estimate a smaller or split parcel where available.'],
  ['Where can I find my tracking number?', 'Open the submitted parcel record after dispatch and look for the tracking number and carrier.'],
  ['What should I do if tracking stalls?', 'Keep the last scan date and ask about the shipment using the exact parcel and tracking references.'],
  ['Can I return an item from the warehouse?', 'Review the after-sales options and deadline for the exact order before shipping, and ask support if the terms are unclear.'],
  ['Do I need to register to browse this catalog?', 'You can browse the CNFansSP listings first and open LoveGoBuy when you are ready to use its order services.']
];
