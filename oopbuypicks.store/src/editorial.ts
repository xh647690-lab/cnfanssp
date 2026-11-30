export const official = {
  order: 'https://oopbuy.com/notice/1740653409764216834',
  warehouse: 'https://oopbuy.com/pages/article-details/index?id=1739829963819945985',
  shipping: 'https://oopbuy.com/estimation',
  forwarding: 'https://oopbuy.com/pages/transport/index',
  catalog: 'https://www.cnfanssp.com/AllProducts/6667.html',
};

export const articles = [
  {
    slug:'oopbuy-spreadsheet', title:'How to use an Oopbuy spreadsheet', topic:'Oopbuy spreadsheet',
    summary:'Find a product, check its seller listing and carry the correct link into Oopbuy.', source:official.catalog,
    sections:[
      ['Start with the catalog','Search for a product type such as Jersey. Open a CNFansSP result and use the product title, photos and seller link together. If two listings look alike, compare the source URLs before saving either one.'],
      ['Use the seller URL','The Jersey-60 example lives at CNFansSP page 6667 and links to Weidian item 7632511460. Save the full Weidian URL so the marketplace and item ID travel together. Paste that URL into the Oopbuy search field when a direct agent link fails to load.'],
      ['Check the selected option','Before paying, verify size, color, seller and quantity on the imported listing. A headline photo can show several variations while the selected option covers only one. Save the selected option alongside the seller URL if you are comparing multiple listings.'],
    ],
  },
  {
    slug:'how-to-buy-on-oopbuy', title:'How to buy on Oopbuy for the first time', topic:'how to buy on Oopbuy',
    summary:'Follow a first order from seller link to warehouse and international shipment.', source:official.order,
    sections:[
      ['Prepare the first order','Register on Oopbuy and open the full seller URL in its search field. Select the exact variation and quantity. Check the item subtotal and domestic charges shown for that order before paying.'],
      ['Review the warehouse arrival','Follow the purchase in your order history. When the item reaches the warehouse, open its inspection photos and compare the actual item with the option you selected. Raise any mismatch before including it in a parcel.'],
      ['Submit the international parcel','Select the accepted items in the warehouse, verify the shipping address and check the route and packing options. Review the estimated freight, then follow the waybill for the shipment and any final charge adjustment.'],
    ],
  },
  {
    slug:'weidian-taobao-1688-links', title:'Open Weidian, Taobao and 1688 links in Oopbuy', topic:'Oopbuy product link',
    summary:'Identify the source marketplace and troubleshoot an import that fails.', source:official.order,
    sections:[
      ['Identify the marketplace','Check the host after opening the seller link. Weidian, Taobao and 1688 can use different URL structures. Keep the complete resolved URL and confirm it opens the expected listing before importing it.'],
      ['Test the original page','If a shared agent URL opens an error page, try the original marketplace link. Check the title, seller and variant. If both links fail, look for another active listing and verify it independently.'],
      ['Check quantity and options','Review the variant menu and any minimum quantity displayed, especially for wholesale listings. If choosing a different variation changes the price or minimum quantity, recalculate the item subtotal before comparing it with another seller.'],
    ],
  },
  {
    slug:'oopbuy-qc-photos', title:'How to review Oopbuy QC photos', topic:'Oopbuy QC photos',
    summary:'Check the warehouse photos against your actual order before shipping.', source:official.warehouse,
    sections:[
      ['Open your warehouse record','Open the item under Warehouse after inspection and match it with your order. Seller photos show the listing. Use the warehouse photos for details of the unit received.'],
      ['Review the details you can see','Check the quantity, color, size label and visible condition. If the listing specifies a measurement, look for a photo showing the relevant dimension. Lighting can shift colors, so compare several angles if available.'],
      ['Record a specific discrepancy','If a photo is missing or an option looks wrong, note the order number and name the exact area you need checked. Contact support before submitting the parcel so there is time to review the issue and available options.'],
    ],
  },
  {
    slug:'oopbuy-shipping-calculator', title:'Use the Oopbuy shipping calculator', topic:'Oopbuy shipping calculator',
    summary:'Estimate shipping with the destination, product type and packed dimensions.', source:official.shipping,
    sections:[
      ['Enter a realistic parcel','Select the destination and product type. Enter weight in grams and dimensions in centimeters. Use packed dimensions when available, since a shoebox and protective material can change the size of the shipment.'],
      ['Compare routes on the same inputs','Keep the destination, contents and parcel measurements constant while comparing routes. Look at the rules and services shown for each option before comparing prices. Recalculate when you remove a box or add an item.'],
      ['Recheck after packing','Record the estimate and the measurements used to obtain it. Once packing is complete, compare the final waybill charge with the estimate, and consult the order tutorial if a payment difference appears.'],
    ],
  },
  {
    slug:'oopbuy-order-tracking', title:'Track an Oopbuy order and parcel', topic:'Oopbuy tracking',
    summary:'Find the relevant status at each stage of a purchase.', source:official.order,
    sections:[
      ['Find the right record','Use the order record while the seller purchase is in progress. Once the warehouse receives it, look up the item in Warehouse to check inspection status. Use the waybill after submitting international shipping.'],
      ['Read the latest scan','Compare the last scan location and timestamp with the current stage. Save the tracking number with the relevant waybill if you have more than one parcel. The seller-to-warehouse shipment and the international parcel have separate journeys.'],
      ['Ask about the right stage','For a seller-side issue, provide the item order number. For a submitted parcel, provide the waybill number, last scan and date. That gives support enough context to identify which shipment needs investigation.'],
    ],
  },
  {
    slug:'oopbuy-warehouse-consolidation', title:'Combine items in an Oopbuy warehouse parcel', topic:'Oopbuy warehouse consolidation',
    summary:'Compare one combined shipment with separate parcels.', source:official.warehouse,
    sections:[
      ['Wait for the intended items','Check that each item you want in the parcel is available in Warehouse and review its inspection photos. Keep track of any item with a pending issue or storage deadline before deciding to wait.'],
      ['Compare packing scenarios','Estimate one combined parcel and an alternative split. Use the same destination and realistic packed dimensions in both estimates. Check line restrictions for the combined contents and packing options on the selected route.'],
      ['Confirm the parcel list','Select the intended items and verify the delivery information before submitting the waybill. If you excluded an item for separate shipping, check that it is still visible in your warehouse afterward.'],
    ],
  },
  {
    slug:'oopbuy-total-order-cost', title:'Estimate the total cost of an Oopbuy order', topic:'Oopbuy shipping cost',
    summary:'Track item cost, domestic charges and international freight separately.', source:official.shipping,
    sections:[
      ['Separate the costs by stage','Start with item price and any domestic charge shown at checkout. Add an international freight estimate using the actual destination. Track any optional packing or insurance displayed at parcel submission separately.'],
      ['Compare the same basket','When comparing sellers, keep product option and quantity constant. When comparing routes, keep the packed size and contents constant. Write down the currency and payment amount so a price shown in a different currency can be compared correctly.'],
      ['Update with the final charge','Replace the estimate with the final freight when it becomes available. Record any adjustment separately so a refund or extra payment does not get counted twice.'],
    ],
  },
  {
    slug:'oopbuy-size-guide', title:'Check clothing size before ordering with Oopbuy', topic:'Oopbuy size guide',
    summary:'Use the seller chart and warehouse photos to verify a clothing size.', source:official.warehouse,
    sections:[
      ['Measure a garment you already wear','Lay a similar garment flat and record comparable lengths, such as chest width and body length. Check the unit and whether the seller lists flat width or circumference before comparing numbers.'],
      ['Match the selected variation','Open the chart for the specific seller listing and verify the selected option before paying. The same size letter can refer to different measurements across listings. Save the chart and the selected variant with your order notes.'],
      ['Verify what arrived','Compare the warehouse label with the order. If fit depends on a close measurement, look for a corresponding inspection photo or ask whether the warehouse can take one before shipment.'],
    ],
  },
  {
    slug:'oopbuy-forwarding', title:'Use Oopbuy parcel forwarding for a domestic order', topic:'Oopbuy forwarding',
    summary:'Register the domestic tracking number and match it to warehouse intake.', source:official.forwarding,
    sections:[
      ['Get the warehouse address','Log in to the official forwarding page and use the warehouse address it displays for your account. Confirm the seller can ship domestically to that address before placing your order.'],
      ['Register the domestic shipment','Ask the sender for the tracking number and enter it on the forwarding page with a recognizable parcel name. Check the number before confirming, especially when the seller splits one order across multiple packages.'],
      ['Submit international shipping','Check warehouse intake for the expected parcel and review the available route and shipping details. Keep the domestic tracking record separate from the international waybill you receive when submitting shipment.'],
    ],
  },
];

export const faq = [
  ['What is an Oopbuy spreadsheet?','A product directory that helps you find marketplace listings before opening them in Oopbuy.'],
  ['Where do I register?','Use the Oopbuy registration button in the header.'],
  ['Where does product search go?','The search box opens the matching keyword results on CNFansSP.'],
  ['Where do category links go?','Each category opens the corresponding CNFansSP category.'],
  ['Where does a product card go?','It opens the matching CNFansSP product detail.'],
  ['What is the Jersey-60 item ID?','The Weidian item ID is 7632511460. CNFansSP stores it on catalog page 6667.'],
  ['How do I find the seller URL?','Open a CNFansSP detail and follow the source marketplace link.'],
  ['How do I import a seller link?','Paste the complete original URL into Oopbuy search and check the imported title and variant.'],
  ['Why might a listing fail to open?','The seller link may have changed, the listing may be unavailable, or agent import may fail. Check the original seller page first.'],
  ['Where do I see the order status?','Open the order history in Oopbuy after placing the purchase.'],
  ['When can I review QC photos?','Look in Warehouse after Oopbuy has received and inspected the item.'],
  ['How do I check a size?','Compare the seller chart with measurements from a similar garment you already wear.'],
  ['What if the photos show a mismatch?','Record the specific mismatch and contact Oopbuy support before submitting the parcel.'],
  ['Can I ship several items together?','Select the items in Warehouse after they have arrived, then check which routes accept that combination.'],
  ['Where can I estimate shipping?','Use the official Oopbuy Shipping Estimation page.'],
  ['Which measurements does the estimator take?','It accepts weight in grams and length, width and height in centimeters.'],
  ['Can my freight charge change after packing?','Yes. The official tutorial describes adjustments when the prepaid and actual charges differ.'],
  ['Where is international tracking?','Open the submitted shipment’s waybill in your Oopbuy account.'],
  ['What is parcel forwarding?','It lets you send a domestic order to an Oopbuy warehouse and arrange international shipping from there.'],
  ['Which tracking number do I enter for forwarding?','Enter the domestic number supplied by your sender in the forwarding form.'],
  ['Does the catalog show current stock?','Confirm the requested variant and availability on the seller or Oopbuy listing before paying.'],
];
