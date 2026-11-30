export const guide = 'https://www.superbuy.com/en/page/guide/shoppingagent/';
export const appGuide = 'https://www.superbuy.com/en/page/shopguidelines/';
export const freight = 'https://www.superbuy.com/en/page/query/freight/';
export const home = 'https://www.superbuy.com/en/page/';
export const catalogPage = 'https://www.cnfanssp.com/AllProducts/';
export const sample = 'https://www.cnfanssp.com/AllProducts/6667.html';

export const articles = [
  ['superbuy-spreadsheet','How to use a Superbuy spreadsheet','Find a listing, verify its seller URL and open the matching Superbuy order.',[
    ['Start with the catalog','Search CNFansSP with a short product term. Open the detail page to compare the listing title and source image. If several listings look alike, compare their seller URLs before saving one.'],
    ['Verify the handoff','Jersey-60 is an example. Its CNFansSP page ends in 6667.html and shows Weidian item ID 7632511460. Open the Superbuy link from the listing, then compare the seller URL, product image and available variants.'],
    ['Record your selection','Save the seller link, selected size and color, and the total you see at checkout. That gives you something to compare with the warehouse photos after the item arrives.'],
  ],[[catalogPage,'CNFansSP catalog'],[sample,'Jersey-60 example'],[guide,'Superbuy purchase guide']]],
  ['superbuy-weidian-links','How to open Weidian links in Superbuy','Keep the marketplace and item ID together when importing a listing.',[
    ['Copy the original link','On the CNFansSP detail page, open the Weidian link and copy its full URL. Keep the itemID parameter. A numeric ID alone leaves out the marketplace.'],
    ['Check what Superbuy imports','Paste the source URL into Superbuy’s search field. Check the item title, seller imagery and selectable variants before adding anything to the cart. Use the original listing to resolve unexpected differences.'],
    ['If the page cannot import','Reopen the seller link and see whether the listing is still available. If it opens but Superbuy cannot process it, check the official guidance for manual orders or ask support about eligibility.'],
  ],[[sample,'CNFansSP source example'],[home,'Superbuy link search'],[guide,'Superbuy purchase guide']]],
  ['taobao-1688-links','Taobao and 1688 links in Superbuy','Check variants, seller quantities and the price of your exact selection.',[
    ['Read the original listing first','Open the seller URL and find the variant table. Confirm the exact size, color and quantity. If a listing shows a range, check the price for the option you want.'],
    ['Look for quantity requirements','On a wholesale listing, review any minimum order quantity and tiered unit prices. Compare the total for the required quantity, including seller delivery, with the cost of a single-unit alternative.'],
    ['Confirm before paying','Paste the full URL into Superbuy and compare the imported selection with the seller listing. Resolve any differences in variants or quantities with the agent before submitting payment.'],
  ],[[guide,'Supported marketplaces and ordering'],[home,'Superbuy link search']]],
  ['superbuy-order-guide','Your first Superbuy order','Follow an order from the seller listing to the warehouse and the final parcel.',[
    ['Prepare the order','Save the product link and confirm the seller, options and item quantity. Use the Superbuy order page to review the product cost and domestic delivery fee.'],
    ['Check warehouse arrival','After the seller delivers the item to the warehouse, open the warehouse entry and inspect the item information and available photos. If a variant seems wrong, check the order’s after-sales options before shipping it.'],
    ['Submit international delivery','Select the items in My Warehouse and enter your destination. Compare eligible shipping lines and packaging options before submitting the parcel and paying the required amount.'],
  ],[[appGuide,'Official order and parcel walkthrough']]],
  ['superbuy-qc-photos','How to review Superbuy QC photos','Compare what arrived with the size, color and quantity you ordered.',[
    ['Use the right reference','Open your original order first. Keep the selected size, color and quantity beside the warehouse photos. Seller images can help identify the design, while photos of your own warehouse item show what arrived.'],
    ['Inspect useful details','Start with the overall item and any label visible in the photos. For clothing, compare markings and visible dimensions with your order. For a multi-item order, check whether the photos show each item clearly.'],
    ['Resolve unclear photos early','If a label or measurement is unreadable, check the inspection options in your account or contact support. Keep the item in the warehouse while any discrepancy is being resolved.'],
  ],[[home,'Official QC and storage overview'],[appGuide,'Superbuy warehouse workflow']]],
  ['superbuy-shipping-calculator','How to use the Superbuy shipping calculator','Compare shipping lines using destination, parcel size and item category.',[
    ['Enter realistic inputs','Start with your destination, warehouse, parcel weight, outer dimensions and item category. Where you only have item measurements, allow for packaging and compare a range of parcel sizes.'],
    ['Compare eligible routes','Open the line details and check its size and weight limits. Pay attention to the first weight unit and the increment charged after it, especially for small differences in packed weight.'],
    ['Recalculate before submission','Run the estimate again once you have better package dimensions. Review the parcel quote and any line restrictions inside your order before paying.'],
  ],[[freight,'Official Superbuy shipping calculator'],[appGuide,'Shipping deposit and packing guide']]],
  ['superbuy-volume-weight','Superbuy parcel dimensions and billable weight','Compare the same items in different box sizes before choosing a line.',[
    ['Record three dimensions','Measure the parcel at its outermost points. Keep the packed scale weight and the length, width and height together. A calculator that asks for dimensions needs all three values.'],
    ['Use the selected line rules','Check whether the route uses actual weight, volumetric weight or another rule. Compare the result for your original carton and an alternative carton using the same line settings.'],
    ['Account for protection','Before removing retail boxes or reducing packing materials, consider whether the contents need that protection. Review the updated parcel estimate after deciding on packaging.'],
  ],[[freight,'Route estimates and limits'],[appGuide,'Official packing and shipping workflow']]],
  ['superbuy-warehouse-storage','Superbuy warehouse storage and consolidation','Plan which orders to ship together and when to submit the parcel.',[
    ['Track each arrival','Keep a simple list of order numbers, arrival dates, QC status and displayed storage deadlines. Check every order individually when several sellers are shipping at different times.'],
    ['Compare one parcel with two','Enter an estimated weight and carton size for a combined parcel, then estimate the split parcels using the same destination. Review line eligibility because combining different categories can narrow the available options.'],
    ['Submit when the items are ready','Resolve warehouse discrepancies first. Select the items to ship in My Warehouse, review packaging and confirm which items will be included.'],
  ],[[home,'Official storage and consolidation overview'],[freight,'Superbuy parcel calculator']]],
  ['superbuy-order-costs','Superbuy order costs before checkout','Separate product cost, domestic delivery and international parcel charges.',[
    ['Record the seller-stage charges','Check the selected item price, quantity and seller delivery to the warehouse. Review your checkout for any listed purchase service or payment charges.'],
    ['Build a parcel estimate','Use the shipping calculator for the full parcel. Include chosen packing services and check whether your destination or carrier lists additional import charges.'],
    ['Update your estimate after packing','Compare the estimate with the amount shown when the parcel is prepared. If you compare agents, use the same item, destination, dimensions and service options for each quote.'],
  ],[[guide,'Official purchase and payment steps'],[freight,'Superbuy freight estimate']]],
  ['superbuy-shipping-restrictions','Check Superbuy shipping restrictions before ordering','Verify whether a parcel line accepts the item and destination before paying.',[
    ['Identify the item category','Read the source listing and check for details relevant to shipping, such as batteries or liquids. If the description is unclear, ask the seller or agent before committing to the item.'],
    ['Check restrictions for the route','Enter the destination and category in the official calculator. Review the available line’s restrictions and weight and size limits. If eligibility is unclear, contact Superbuy with the item description.'],
    ['Review warehouse options if needed','If an item arrives and no line accepts it, check the order’s available return or after-sales options in Superbuy. Keep the product information and order number handy when asking support.'],
  ],[[freight,'Official route and item restrictions'],[home,'Superbuy help and after-sales links']]],
];

export const faqs = [
  ['Using the catalog', [
    ['What is a Superbuy spreadsheet?','It is a catalog of product links you can open in a shopping agent. This directory uses CNFansSP for listings and images.',catalogPage],
    ['Where does the search box go?','It opens the matching keyword search on CNFansSP. Try Jersey to find the sample listing.',catalogPage],
    ['Where do category links open?','Each category opens its corresponding CNFansSP listing page.',catalogPage],
    ['Which ID belongs to Jersey-60?','The seller’s Weidian ID is 7632511460. The CNFansSP detail URL ends in 6667.html.',sample],
    ['Where do I find the original seller?','Open the CNFansSP detail page and look for the marketplace link near the item information.',sample],
    ['Where do I create a Superbuy account?','Use the Sign up button. It opens the registration page on Superbuy’s login domain.', 'https://login.superbuy.com/en/page/login/?type=register'],
    ['How do I open a Weidian item?','Copy the complete seller URL and paste it into Superbuy’s link search. Verify the result before ordering.',home],
  ]],
  ['Ordering and warehouse', [
    ['How do I check the selected size?','Read the seller’s measurement chart and compare it with a garment that fits you. Confirm units and measurement points.',guide],
    ['How do I check a 1688 quantity?','Review the seller’s minimum quantity and the price tier for the quantity you plan to order.',guide],
    ['What if a listing does not import?','Open the original seller URL to check that it still resolves, then review Superbuy’s manual purchase or support options.',guide],
    ['When is domestic shipping paid?','Review domestic delivery and product charges when submitting the purchase order.',guide],
    ['Where can I see incoming orders?','Check the Superbuy order status and My Warehouse after the seller dispatches the item.',appGuide],
    ['What are QC photos?','They are warehouse inspection photos you can use to compare the received item with your order.',home],
    ['What if the photos show a different color?','Compare the warehouse photos with your confirmed order and ask Superbuy about after-sales options before parcel submission.',home],
    ['Where can I check storage time?','Open the item in your warehouse and check its storage information and current policies.',home],
  ]],
  ['Shipping and delivery', [
    ['How do I estimate international shipping?','Use the official calculator with destination, warehouse, packed weight, dimensions and item category.',freight],
    ['What is the first weight unit?','It is the minimum billable weight unit listed for a route. The route specifies how excess weight is charged.',freight],
    ['Why does box size matter?','Dimensions affect a route’s size eligibility and can affect its billable weight. Compare the route using packed dimensions.',freight],
    ['Can I ship several orders together?','Select eligible items in My Warehouse and compare a combined quote with quotes for separate parcels.',appGuide],
    ['What if the parcel exceeds the line limit?','Check other eligible lines or compare quotes for separately packed parcels.',freight],
    ['How can I check whether an item is restricted?','Check the calculator’s category and route notices for your destination before buying it.',freight],
    ['When should I compare the final shipping charge?','Review the parcel quote after choosing packaging and a route. Estimated and packed weights can differ.',appGuide],
  ]],
];
