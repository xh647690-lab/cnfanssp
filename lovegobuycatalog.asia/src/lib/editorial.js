export const purchase = 'https://www.lovegobuy.com/article/index?article_id=10003';
export const estimate = 'https://m.lovegobuy.com/shipping/estimation/index';
export const sourceItem = 'https://www.cnfanssp.com/AllProducts/6667.html';
export const weidianItem = 'https://weidian.com/item.html?itemID=7632511460';
const competitor = 'https://lovegobuyfindsheet.com/faq/';
const discovery = 'https://lovegobuypicklist.com/';

export const faqs = [
  ['What is a LoveGoBuy spreadsheet?', 'It is a directory for finding seller listings. Start in the CNFansSP catalog, then use LoveGoBuy for the assisted order.'],
  ['Where does the search box go?', 'It opens the matching CNFansSP results. Try Jersey or the English name of a clothing category.'],
  ['Where do category links go?', 'Each opens the matching category on CNFansSP. Use the category when you want to compare several related listings.'],
  ['Where do I register?', 'Use the registration button to open LoveGoBuy. Create your account there before placing an order.'],
  ['Which marketplaces can I order from?', 'The official buying guide describes importing original links from Weidian, Taobao, Tmall and 1688.'],
  ['How do I find the original seller link?', 'Open the CNFansSP product detail and select the marketplace link in the Buy Link area.'],
  ['What is the Jersey-60 item ID?', 'The original Weidian ID is 7632511460. CNFansSP uses 6667 for its detail page.'],
  ['How do I open a Weidian product on LoveGoBuy?', 'Copy the complete Weidian item URL and paste it into LoveGoBuy search. Compare the seller and item options after it imports.'],
  ['Can I use a Taobao or Tmall link?', 'Yes. Use the individual listing URL. Compare images and options if the title is translated or shortened.'],
  ['What should I check on an 1688 listing?', 'Review the minimum order quantity, variant and applicable quantity tier before committing to an order.'],
  ['Why is the imported listing blank?', 'Open the original marketplace link and check whether the listing is still available. If it opens, retry with the complete original URL.'],
  ['Why do prices differ?', 'Catalog amounts are references. Check the current variant price and any charges shown by LoveGoBuy, including domestic delivery where applicable.'],
  ['How do I check jersey sizing?', 'Measure the chest width and length of a jersey you already wear. Compare the same points and units in the seller chart.'],
  ['How should I compare sneaker sizes?', 'Check the listing’s sizing chart and any stated foot or insole length. Confirm the size selected for the imported product.'],
  ['What does QC mean?', 'Quality control is the warehouse inspection step. Review the actual order’s photos and contact LoveGoBuy if an important detail is unclear.'],
  ['Where are my warehouse photos?', 'The official guide directs users to User Center → Warehouse after the seller item reaches the warehouse.'],
  ['What if the QC photos show the wrong size?', 'Save the images and the order’s selected variant. Contact LoveGoBuy before submitting the item for international shipping.'],
  ['How do I estimate shipping?', 'Use the LoveGoBuy estimation tool with the destination and parcel weight. Include dimensions when available.'],
  ['Why might billed weight differ?', 'A courier may use volumetric weight. Compare the route’s calculation with the parcel’s measured weight and dimensions.'],
  ['Can I combine items into one parcel?', 'LoveGoBuy’s guide describes consolidating stored items. Compare the eligible routes and the combined parcel’s quoted cost before paying.'],
  ['How do I read tracking?', 'Start with the parcel’s tracking entry. Distinguish warehouse processing from carrier movement and check the latest dated event.'],
  ['How do I ask about a return?', 'Contact LoveGoBuy from the order with the mismatch, order reference and photos. Confirm eligibility, deadline and any return delivery cost.'],
  ['Can I use the catalog price as my total budget?', 'Budget for the selected item, domestic shipping where applicable and the international parcel quote. Recheck the final checkout amount.'],
  ['What should I save before ordering?', 'Keep the seller URL, selected variant, size chart and checkout amount so you can compare them with the warehouse record later.'],
].map(([question,answer], index) => ({question,answer, id:'answer-'+(index+1)}));

export const guides = [
  {
    slug:'lovegobuy-spreadsheet',title:'How to use the LoveGoBuy spreadsheet',summary:'Find a listing in CNFansSP and keep the source link through to checkout.',refs:[discovery,purchase,sourceItem],
    sections:[
      ['Start with a category or a specific query','Browse a category when you are comparing styles. When you know the item, start with its English name, then shorten the query if results are thin. The search opens CNFansSP, so use the terminology shown in that catalog.'],
      ['Save the listing you actually want','Open the product detail and save the original seller URL with the size or color you want. For example, Jersey-60 opens at CNFansSP page 6667, and the original Weidian item is 7632511460. When comparing two similar thumbnails, match the marketplace and item ID.'],
      ['Check the imported item','Paste the seller URL into LoveGoBuy. Before ordering, match the product images and variant to the listing you saved, then review the current price and availability.'],
    ],
  },
  {
    slug:'lovegobuy-first-order',title:'How to buy on LoveGoBuy for the first time',summary:'Follow the order from seller link to warehouse review and international parcel.',refs:[purchase,competitor],
    sections:[
      ['Import and select the seller item','Start with the original Weidian, Taobao, Tmall or 1688 product URL. After importing it, choose each required option and quantity. If several options have similar names, compare their photos with the seller page before adding the item.'],
      ['Review the item order and warehouse arrival','Check what the item checkout includes and keep the order details. LoveGoBuy’s guide separates the item order from international shipping. When the seller item reaches the warehouse, review the warehouse images and report any mismatch before the parcel is packed.'],
      ['Create the international parcel','Select the warehouse items you intend to ship, verify the address, and read the quote for each available route. Review any limits affecting the contents or dimensions and keep the parcel reference for tracking.'],
    ],
  },
  {
    slug:'lovegobuy-link-converter',title:'LoveGoBuy links for Weidian, Taobao and 1688',summary:'Use the source marketplace and item ID to carry the right listing across.',refs:[purchase,sourceItem,weidianItem,'https://www.lovegobuyfinder.com/link-converter/'],
    sections:[
      ['Identify the source marketplace','Weidian listings carry an itemID in the original item URL. Taobao commonly uses an id parameter, and an 1688 offer number appears in its offer path. Preserve both source marketplace and item number when converting a link.'],
      ['Use the complete seller URL to import','Copy the original seller URL into LoveGoBuy search. A single item page is more reliable than a storefront, album or a cropped link. For Jersey-60, the source is Weidian item 7632511460, linked from CNFansSP page 6667.'],
      ['Troubleshoot a failed import','Check the original listing first. If the link opens there, retry from the seller page without copying a short preview URL. Compare the imported photos, options and listing title before buying. If the marketplace removed the item, return to the catalog to choose another listing.'],
    ],
  },
  {
    slug:'lovegobuy-warehouse-qc',title:'How to review LoveGoBuy QC photos',summary:'Check the actual warehouse images against what you selected.',refs:[purchase,competitor],
    sections:[
      ['Put the order and photos side by side','Open the warehouse record once the item arrives. Compare the full-item image, labels and visible finish with the variant in your order. If you bought several similar items, match the warehouse record to the order reference before reviewing.'],
      ['Focus on the details you can verify','Check the color, size label, quantity and obvious damage. For a jersey, inspect visible lettering and print alignment. If fit is critical and a photo does not show a ruler clearly, ask whether a measurement image is available.'],
      ['Resolve a mismatch before shipping','Point to the affected photo and include the order ID and selected option. Ask what handling or return options are available and confirm any cost and deadline before approving the parcel.'],
    ],
  },
  {
    slug:'lovegobuy-shipping-estimate',title:'How to estimate LoveGoBuy shipping costs',summary:'Compare delivery quotes using destination, weight and dimensions.',refs:[estimate,purchase],
    sections:[
      ['Enter a destination and realistic parcel values','Start with your intended country and the number and type of items. If warehouse measurements are available, replace rough weights with the actual total and enter dimensions in centimeters. Packaging can change both the scale weight and dimensions.'],
      ['Compare the same parcel across routes','Keep the parcel details fixed while comparing routes. Check the displayed billed weight, any route limits and the quoted delivery range. If the route calculates volumetric weight, enter measured dimensions instead of assuming the lighter scale weight controls the charge.'],
      ['Compare against the final warehouse quote','Save the estimate with the date and parcel assumptions. When the packed parcel is measured, use the live checkout total to decide. Consider a second estimate if your items can be packed into a smaller eligible box.'],
    ],
  },
  {
    slug:'lovegobuy-volumetric-weight',title:'Actual weight vs volumetric weight on LoveGoBuy',summary:'Understand why two parcels of the same weight can have different quotes.',refs:[estimate],
    sections:[
      ['Measure the outside of the packed parcel','Actual weight comes from the scale. Volumetric weight represents the space a parcel occupies and depends on its outside dimensions. Two boxes with the same contents weight can produce different quotes if one box takes up more space.'],
      ['Use the selected route’s rule','Enter length, width and height in the estimator along with actual weight. Compare the returned billed weight. If the route uses a dimensional divisor or billing increment, use the rule listed for that route instead of borrowing a number from another carrier.'],
      ['Compare packing choices','Run a second quote using the dimensions of a plausible smaller package. Confirm that any repacking still protects the item and that removing a box is acceptable to you. Use the warehouse’s final reported measurements when paying.'],
    ],
  },
  {
    slug:'lovegobuy-jersey-size-guide',title:'LoveGoBuy jersey sizing and customization guide',summary:'Measure a jersey you own and verify printing details before ordering.',refs:[sourceItem,weidianItem,purchase],
    sections:[
      ['Compare garment measurements directly','Lay a jersey you like flat and measure chest width under the arms and body length. Note the endpoints and units. Match those with the seller’s chart. A flat half-chest width and a full chest circumference are different measurements.'],
      ['Confirm the exact option with the seller listing','Jersey-60 maps to Weidian item 7632511460. The seller page mentions custom jerseys and directs buyers to the image details. Check whether the selected option includes customization and confirm the requested spelling, number and placement before paying.'],
      ['Use warehouse photos before dispatch','Compare the size label, selected colorway and any visible print. If dimensions or personalization are unclear, ask for clarification before the warehouse order is added to an international parcel.'],
    ],
  },
  {
    slug:'lovegobuy-parcel-consolidation',title:'How to consolidate a LoveGoBuy parcel',summary:'Choose which warehouse items to combine and compare the quotes.',refs:[purchase,estimate],
    sections:[
      ['List what is ready to ship','Start with the warehouse items that have arrived and passed your review. Record their order references, weights and any relevant route limitations. If part of an order is still moving domestically, compare the cost of waiting with the cost of sending an extra parcel.'],
      ['Compare one box against two','Estimate a combined shipment and a split shipment to the same destination. A larger box may change billed weight or make a preferred route unavailable. Compare the total quotes and check which items can travel together under each route’s conditions.'],
      ['Verify the chosen packing plan','Confirm the warehouse item list and packaging choices when submitting the parcel. Once packed dimensions are available, check the final quote and destination details before paying.'],
    ],
  },
  {
    slug:'lovegobuy-track-parcel',title:'How to track a LoveGoBuy parcel',summary:'Distinguish warehouse processing, carrier movement and local delivery.',refs:[purchase,'https://lovegobuytab.com/'],
    sections:[
      ['Start with the parcel record','Open the parcel record in LoveGoBuy and save its reference, route and tracking number when present. The seller’s domestic tracking describes delivery to the warehouse. Use the international parcel record for the shipment to your address.'],
      ['Read the latest dated event','Look for the last location and scan time. A tracking number can be assigned before the carrier records its first physical scan. If the route identifies a local delivery partner, use that carrier’s lookup for the final delivery events when available.'],
      ['Send enough information for a useful enquiry','When contacting support, include the parcel reference, tracking number, latest visible scan and the issue you observed. Preserve screenshots of specific errors or delivery notifications, and check for requests that require a response.'],
    ],
  },
  {
    slug:'lovegobuy-returns-after-sales',title:'LoveGoBuy returns and after-sales checklist',summary:'Document a discrepancy and ask about the available resolution.',refs:[purchase,competitor],
    sections:[
      ['Record the item and the mismatch','Save the order reference, marketplace link, selected option and the relevant images. Describe whether the issue is a wrong size, color, missing item or visible damage. Include only the photos or measurements that show the specific problem.'],
      ['Contact LoveGoBuy as soon as you spot it','If the item is at the warehouse, ask about after-sales options before international shipping. Confirm the seller’s eligibility rules, timing and return cost. If it has already been shipped internationally, provide the parcel reference and any delivery evidence as well.'],
      ['Track the resolution in the order','Keep the support response and review what the proposed exchange or return covers. If a replacement arrives at the warehouse, check its variant and QC photos again before including it in a parcel.'],
    ],
  },
].map((guide,index) => ({...guide, published: '2026-12-01', order: index}));

export const faqGroups = [
  {slug:'', start:0, end:8},
  {slug:'ordering', start:8, end:16},
  {slug:'shipping', start:16, end:24},
];
