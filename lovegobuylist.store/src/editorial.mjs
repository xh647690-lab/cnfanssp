const official = 'https://www.lovegobuy.com/article/index?article_id=10003';
const shipping = 'https://m.lovegobuy.com/shipping/estimation/index';
const example = 'https://www.cnfanssp.com/AllProducts/6667.html';
const finds = 'https://lovegobuyfindsheet.com/guide/how-to-buy/';
const converter = 'https://www.jadeship.com/converter';

export const guides = [
  ['spreadsheet', 'LoveGoBuy spreadsheet: find and compare products', 'Build a shortlist with seller links you can verify later.', [
    ['Start with a specific search', 'Use a product type and one distinguishing detail, such as “jersey long sleeve.” If that gives few results, search for just “jersey” and use the category links to narrow the catalog. The search form opens CNFansSP results directly.'],
    ['Save the listing and variant together', 'Open the main-site detail page and record the marketplace, original seller URL, size or color and the price you saw. Two cards can use similar photos while pointing at different sellers or options. Keeping the source URL beside each shortlisted variant makes it easier to reconcile the catalog with the order screen.'],
    ['Recheck before placing an order', 'Open the seller listing, then compare it with the product LoveGoBuy imports. Check the option price and domestic delivery charge after selecting your variant. If the picture, seller or available sizes have changed, look for an updated listing before paying.'],
  ], [['CNFansSP example', example], ['Findsheet buying guide', finds]]],
  ['how-to-buy', 'How to buy on LoveGoBuy from a seller link', 'Follow your item from the marketplace listing to the warehouse.', [
    ['Import the seller URL', 'Open the detail page in CNFansSP and copy the original listing URL. Paste it into LoveGoBuy search. The official purchase guide lists links from Taobao, Tmall, 1688 and Weidian as supported inputs. Check the title and selected seller before proceeding.'],
    ['Confirm the order details', 'Choose the size, color and quantity. If the item needs a customization note, enter the exact wording and confirm any extra charge with the agent. Review the purchase total shown by LoveGoBuy and save the chosen options so you can compare them with the inspection photos.'],
    ['Review the item at the warehouse', 'When the order reaches the warehouse, open it in LoveGoBuy’s user center. Review the photos and check the condition and variant. Raise discrepancies through the order before submitting a parcel. International delivery is a separate step after you have reviewed the stored items.'],
  ], [['LoveGoBuy purchase guide', official]]],
  ['weidian-links', 'LoveGoBuy Weidian links and product IDs', 'Use Jersey-60 to match the marketplace, item ID and agent URL.', [
    ['Read both identifiers', 'CNFansSP opens Jersey-60 under /AllProducts/6667.html, while the page identifies the Weidian listing as 7632511460. The first number belongs to the catalog route, and the second identifies the seller item. Record the marketplace alongside its item ID when sharing or comparing links.'],
    ['Check the agent parameters', 'In the LoveGoBuy URL for this example, id=7632511460 identifies the listing and shop_type=weidian names the marketplace. The invite_code parameter handles referral attribution. Compare the imported product with the seller page before selecting a variant.'],
    ['Recover a link that fails to load', 'Go back to the CNFansSP listing and copy the original Weidian URL. Paste that full URL into LoveGoBuy. If the source listing itself fails to load or the option has disappeared, check for a fresh seller listing before continuing.'],
  ], [['CNFansSP Jersey-60 detail', example], ['LoveGoBuy link format discussion', 'https://lovegobuywithqc.com/about']]],
  ['link-converter', 'LoveGoBuy link converter: keep the original seller URL', 'Move a listing between agents without losing its marketplace identity.', [
    ['Resolve the original link', 'Start with the original marketplace URL if you have it. For a shortened URL, open it and inspect the final marketplace page. If all you have is an agent URL, a converter can help recover the seller link. Check the resulting hostname and item ID against the listing before sharing it.'],
    ['Import into LoveGoBuy', 'Paste the complete marketplace link into LoveGoBuy search. A seller URL carries the marketplace context that an isolated numeric ID lacks. Copying an invite code or an order number will take you away from the item you intended to find.'],
    ['Confirm variants independently', 'A conversion identifies the listing. Re-select the size, color and quantity after import, since the new link may open a default option. If the match is uncertain, use the original seller page as the reference and keep it with your order notes.'],
  ], [['JadeShip link converter documentation', converter], ['LoveGoBuy purchase guide', official]]],
  ['qc-photos', 'LoveGoBuy QC photos: what to check at the warehouse', 'Review the actual parcel item before you request international shipping.', [
    ['Identify the right set of photos', 'Open the order in your LoveGoBuy warehouse and match its item, option and quantity with your order details. Public photos and seller photos can help you recognize an item, while the inspection photos attached to your order show the piece the warehouse received.'],
    ['Work through visible details', 'Start with color and labels, then zoom in on seams, closures and surfaces where damage would be apparent. For shoes, compare both sides and check the size marking. For clothing, compare any visible measurement with the seller chart and verify that the same measurement points were used.'],
    ['Request a specific follow-up', 'If the necessary angle is missing, identify the exact area or measurement in your request. Keep the order reference and a marked screenshot. Wait for the agent’s response before grouping the item into a parcel if the issue could change your decision to keep it.'],
  ], [['LoveGoBuy QC and storage workflow', official], ['Findsheet QC walkthrough', finds]]],
  ['shipping-estimate', 'LoveGoBuy shipping calculator: estimate parcel costs', 'Compare routes using destination, packed weight and dimensions.', [
    ['Use the packed parcel as your input', 'Enter the destination and estimate the complete parcel weight, including packaging. Where the quote accepts dimensions, enter the packed length, width and height. Use the same inputs for each route so you can compare the results on the same basis.'],
    ['Check the billed weight', 'LoveGoBuy’s estimator explains that volume can affect billed weight. Its example uses a 50 × 40 × 20 cm box and a divisor of 8000, yielding 5 kg of volumetric weight. Follow the divisor and billing rules displayed for the actual route you select.'],
    ['Confirm after packing', 'Review the quoted route constraints, the latest total and any optional services before paying. If you change the parcel size or split a shipment, run the estimate again and compare the combined total for every parcel.'],
  ], [['LoveGoBuy shipping estimator', shipping], ['JadeShip comparison methodology', 'https://www.jadeship.com/shipping-calculator']]],
  ['warehouse-parcel', 'LoveGoBuy warehouse: consolidate and submit a parcel', 'A checklist for grouping inspected items and preparing shipment.', [
    ['Reconcile the warehouse list', 'Match every intended item with its order, selected variant and inspection photos. Record any item still on its way to the warehouse. Group the items only after deciding which ones are ready to leave and which ones need a support response.'],
    ['Compare one parcel with several', 'Use the destination, dimensions and estimated packed weight to compare the available shipping routes. A large box can increase volumetric weight or remove a route from the options. If you plan to split an order, estimate each parcel and add the resulting charges.'],
    ['Review before submission', 'Confirm the address, contact information, parcel contents and available packing options. Keep the parcel reference and tracking information after dispatch. Any item you leave behind should remain on your warehouse checklist so you can review its current storage terms.'],
  ], [['LoveGoBuy buying and warehouse workflow', official], ['LoveGoBuy shipping estimator', shipping]]],
  ['size-chart', 'LoveGoBuy sizing guide: use the seller’s measurements', 'Compare the exact variant with a garment that already fits.', [
    ['Find the chart for your listing', 'Open the original seller listing and select the option you plan to buy. Check whether the chart applies to that model or to a different variant. Record the measurements, unit and the size label shown on the seller page.'],
    ['Compare like with like', 'Lay a similar garment flat and measure the same points as the chart. For a shirt, compare shoulder width, chest width and body length. When a chart gives full chest circumference, compare it with the equivalent full measurement. Account for the fit you want and any measurement tolerance the seller lists.'],
    ['Resolve discrepancies before shipment', 'Save the chart and your chosen variant when you order. If a warehouse photo shows a different size label, ask about that specific discrepancy. When you request a photo with a tape measure, name the exact endpoints so the result can be compared with the original chart.'],
  ], [['LoveGoBuy ordering and QC steps', official], ['CNFansSP example listing', example]]],
  ['order-cost', 'LoveGoBuy total cost: item price, shipping and options', 'Estimate the full order by keeping each payment component visible.', [
    ['Write down the domestic order total', 'Record the selected variant price, quantity and domestic shipping to the warehouse from the order screen. If two offers look similar, compare these amounts for the same quantity and destination. A catalog price is a reference until you choose the actual seller option.'],
    ['Estimate international delivery separately', 'Use your destination, approximate packed dimensions and weight in the shipping estimator. Track any optional packing charges or payment fees displayed during checkout. For comparison across currencies, record the checkout currency and conversion amount you actually see.'],
    ['Update estimates when the parcel changes', 'After the warehouse prepares the parcel, replace your estimated size and weight with the latest figures. Recalculate the expected cost if you add or remove items, split a shipment or change routes. Keep the item and parcel records together so a later charge can be traced to the appropriate stage.'],
  ], [['LoveGoBuy order workflow', official], ['LoveGoBuy shipping estimator', shipping]]],
  ['returns', 'LoveGoBuy returns: what to do when warehouse QC flags a problem', 'Gather evidence and check the order’s current after-sales options.', [
    ['Document the problem while the item is stored', 'Save the order reference, the seller option you requested and the photo showing the issue. For a missing piece, specify the expected set contents. For a sizing discrepancy, attach the seller chart and request a view that clearly shows the label or measurement.'],
    ['Contact support through the order', 'Describe the difference in one sentence and ask which remedies are available for the specific order. Check the current after-sales instructions, deadline and any applicable return shipping charges. Seller and order conditions can differ, so confirm those details before deciding.'],
    ['Keep the item out of the outgoing parcel while you wait', 'Review the response before submitting the package. If the agent approves an exchange, inspect the replacement when it arrives. If a return is approved, retain the order and refund records until the account reflects the resolution.'],
  ], [['LoveGoBuy Help Center and QC workflow', official]]],
].map(([slug, title, summary, sections, sources]) => ({ slug, title, summary, sections, sources }));

export const faq = [
  ['Catalog and links', [
    ['What is the LoveGoBuy spreadsheet?', 'This directory helps you locate product listings in CNFansSP and open seller details before ordering through LoveGoBuy.'],
    ['Where do catalog results come from?', 'The preview reads product titles, prices, categories and image URLs from CNFansSP when it builds.'],
    ['How do I search the catalog?', 'Enter a product name or category keyword. The form opens matching results in CNFansSP.'],
    ['Where does a category link go?', 'Each category links directly to its corresponding catalog page on CNFansSP.'],
    ['How do I find a seller link?', 'Open the product card, then look for the original marketplace link in the CNFansSP detail.'],
    ['Which ID identifies Jersey-60 on Weidian?', 'Use item ID 7632511460 with Weidian. The corresponding CNFansSP detail route is /AllProducts/6667.html.'],
  ]],
  ['Ordering and sizing', [
    ['Where do I create a LoveGoBuy account?', 'Use the sign-up button to open the LoveGoBuy website. The link includes the invitation code used on the CNFansSP sample listing.'],
    ['Can I paste a Weidian link into LoveGoBuy?', 'Yes. Copy the original seller URL, paste it in LoveGoBuy search and check the imported item.'],
    ['Which other seller links are supported?', 'The official purchase guide lists Taobao, Tmall and 1688 alongside Weidian.'],
    ['What if the product page fails to import?', 'Try the original seller URL. If the seller page also fails or the selected option is missing, look for an updated listing.'],
    ['How should I choose a size?', 'Compare the seller’s chart against a similar garment you own, using matching measurement points and units.'],
    ['Why can the listed price change at checkout?', 'The seller may charge a different amount for individual options. Confirm the current price and domestic shipping in the agent order screen.'],
  ]],
  ['Warehouse and QC', [
    ['What are warehouse QC photos?', 'They are inspection photos of an item received by the warehouse. Review them with the seller photos and your order details.'],
    ['Where do I find photos of my own item?', 'Open the item in your LoveGoBuy user center under Warehouse after it is received and inspected.'],
    ['What should I check in QC photos?', 'Verify the selected color, size markers and quantity. Look for visible damage and request a specific angle if needed.'],
    ['Can I send several orders together?', 'LoveGoBuy’s purchase guide describes consolidating stored items. Check parcel limits and routes when grouping them.'],
    ['What if QC shows the wrong variant?', 'Keep the item out of the outgoing parcel and contact support with the order details and the photo showing the difference.'],
  ]],
  ['Shipping and after-sales', [
    ['Where can I estimate LoveGoBuy shipping?', 'Use the official shipping estimator with your destination, packed weight and package dimensions.'],
    ['What is volumetric weight?', 'A route may calculate weight from the parcel dimensions and compare it with actual weight to determine billing.'],
    ['Can the shipping total change after packing?', 'Yes. Packed dimensions, weight, route and selected options affect the total displayed when you submit the parcel.'],
    ['When should I ask about a return?', 'Contact the agent when you notice an issue and check the deadline and options shown for that order.'],
    ['Where do I check current parcel and after-sales terms?', 'Use the relevant parcel or order screen and the current LoveGoBuy Help Center before submitting a parcel or requesting a return.'],
  ]],
];
export const latestFaq = [
  faq[3][1][2][0],
  faq[2][1][1][0],
  faq[0][1][5][0],
];
export const faqSources = [['LoveGoBuy purchase and QC guide', official], ['LoveGoBuy shipping estimation', shipping], ['CNFansSP Jersey-60 detail', example]];
export const slugify = title => title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '');
