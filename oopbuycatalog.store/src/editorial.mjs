const catalog = 'https://www.cnfanssp.com/AllProducts/';
const jersey = catalog + '6667.html';
const official = 'https://oopbuy.com/';
const guide = 'https://oopbuy.com/product/1688/622576235285';

export const faqs = [
  ['Why does a listing open but show no available options?', 'The seller may have changed, removed or sold out of that variant. Open the seller link and compare the options there before choosing another listing.'],
  ['What should I compare in Oopbuy QC photos?', 'Compare the received item with your selected color, size label and quantity. For clothes, ask for a measurement or label photo if the standard angles leave a question unanswered.'],
  ['Does the catalog price include international shipping?', 'The price shown is from CNFansSP. Check the item, seller-to-warehouse delivery and international shipping separately in Oopbuy.'],
  ['What is the Oopbuy Spreadsheet?', 'It is an independent directory for finding CNFansSP listings and checking the source before using Oopbuy for assisted purchasing.'],
  ['How do I search the spreadsheet?', 'Enter a product name or category in the search box. It opens the matching results on CNFansSP.'],
  ['Where do category buttons go?', 'Each opens the corresponding CNFansSP category, where you can see the full list.'],
  ['Where do product cards go?', 'They open the CNFansSP product detail page with the product photos and any marketplace links the source provides.'],
  ['What is the sample product ID?', 'Jersey-60 is Weidian item 7632511460. Its CNFansSP detail URL uses the catalog record number 6667.'],
  ['What does Oopbuy do?', 'Oopbuy purchases the selected seller item on your behalf and gives you a warehouse step before international shipping.'],
  ['Where do I sign up?', 'Use the registration button in the header to open the official Oopbuy registration page.'],
  ['Is an invitation code required for registration?', 'Oopbuy labels its email registration invitation code field optional.'],
  ['Which marketplaces should I look for?', 'Oopbuy lists Weidian, Taobao and 1688 among its supported sources. Use the direct product URL for the marketplace you see on the source page.'],
  ['Can I paste the original seller URL into Oopbuy?', 'Yes. Use the product name or link field on Oopbuy, then check that the imported listing matches the original one.'],
  ['What should I do if the Oopbuy link fails?', 'Reopen the original marketplace listing. If it still resolves, paste its complete link into Oopbuy and see if the current listing can be imported.'],
  ['How do I choose between two similar listings?', 'Compare the seller listing, selectable options, stated measurements and total item cost before choosing. Similar photos alone cannot establish that two listings are identical.'],
  ['How can I check a jersey size?', 'Measure a similar jersey flat, then compare chest width and length using the seller’s units and measuring points.'],
  ['When are warehouse QC photos available?', 'Oopbuy’s purchase flow shows QC photos after the item is received and stocked at the warehouse.'],
  ['Can a photo confirm fit?', 'Use photos to check visible details and request measurements when needed. Compare them with a garment you own to assess likely fit.'],
  ['What do I do if the QC photos show a mismatch?', 'Save the order number, variant and a photo of the mismatch. Contact Oopbuy through the order or Help Center before submitting the parcel.'],
  ['How do I compare shipping estimates?', 'Compare routes for the same destination, parcel contents, dimensions and weight, then review the actual quote after packing.'],
  ['Does the spreadsheet accept payment?', 'The spreadsheet helps you browse listings. Orders and payments are handled in Oopbuy or the marketplace you choose.'],
  ['How do I find popular or lower-priced items?', 'Use the source sorting controls to open CNFansSP’s latest, popular or price-sorted catalog, then verify the current price of your chosen option.']
].map(([question, answer], index) => ({ question, answer, id: 'q' + (index + 1) }));

export const articles = [
 ['oopbuy-spreadsheet','How to Use an Oopbuy Spreadsheet','Oopbuy spreadsheet','Build a shortlist from CNFansSP and verify it against the seller listing.',catalog,[
  ['Start with a category or an exact name','Use a category when you want to compare alternatives. If you already know the item, search its listing name. The search opens the CNFansSP result page, where changing the query can reveal more options.'],
  ['Save the seller link alongside your choice','Record the original marketplace URL, color, size and item price for each candidate. Open the CNFansSP detail and inspect the original listing before saving an option. Two records with similar images can come from different sellers.'],
  ['Verify the item at the agent','Open the Oopbuy link from the source detail or paste the original marketplace URL into Oopbuy. Compare the imported option names and price with your shortlist, then review domestic shipping separately.']
 ]],
 ['oopbuy-qc-photos','Oopbuy QC Photos: What to Check Before Shipping','Oopbuy QC photos','Review the warehouse images while there is time to ask about a mismatch.',guide,[
  ['Match the photos to the order','Open your own warehouse photos and check the SKU, color, quantity and size label against the order. A listing gallery shows the seller’s advertised item. Your order’s QC set shows what reached the warehouse.'],
  ['Check visible details in a fixed order','Start with the entire item, then inspect closures, seams, prints, labels and the sole or hem. A shadow or fold can look like a defect. Request a close-up or a ruler photo if the available view leaves the issue ambiguous.'],
  ['Resolve differences before dispatch','Note the order number, expected option and photo that shows the problem. Ask Oopbuy about available remedies before paying for parcel dispatch. Keep the source listing and screenshots available in case the listing changes.']
 ]],
 ['oopbuy-shipping-estimate','Oopbuy Shipping Estimate: How to Compare Parcel Quotes','Oopbuy shipping estimate','Compare shipping with the same destination, weight and dimensions.',guide,[
  ['Budget for the two legs separately','Use the agent product page to check seller-to-warehouse shipping. Estimate international shipping separately. A catalog price covers neither the shipping route comparison nor the final parcel quote.'],
  ['Compare like for like','Use the same destination and package inputs across routes. Record the route name, estimated delivery range and pricing basis. If a route bills by volume, compare the actual and dimensional weight shown for those package dimensions.'],
  ['Recheck once the parcel is packed','Replace your early assumptions with the measured package dimensions and weight. Review what changed, then confirm the displayed quote and route requirements before paying.']
 ]],
 ['weidian-to-oopbuy','How to Open a Weidian Link in Oopbuy','Weidian to Oopbuy','Follow a real example from CNFansSP to the marketplace and agent.',jersey,[
  ['Start with the full Weidian URL','Open Jersey-60 on CNFansSP and locate the Weidian link. Its itemID value is 7632511460, while 6667 identifies the CNFansSP detail page. Save the seller URL with the marketplace and item ID together.'],
  ['Use the source agent link when available','The sample detail page also lists an Oopbuy link. Open it or paste the full Weidian link into Oopbuy. Check the item title, selected option and seller price after the product loads.'],
  ['Diagnose an empty result','Open the Weidian page again. If the seller page is live, copy its complete link and retry. If the listing has changed, find an alternative from the catalog and verify its own marketplace ID before placing an order.']
 ]],
 ['taobao-product-links','Taobao Product Links in Oopbuy','Oopbuy Taobao agent','Check that a shared Taobao link resolves to the intended product.',official,[
  ['Get a product-level link','Open the individual item in Taobao and retrieve the link from that page. A shop homepage or screenshot can help you recognize the product, but gives the agent less information than a direct product link.'],
  ['Compare the import with the seller page','Paste the link into Oopbuy. Compare the main image, seller option labels and exact size or color before proceeding. If a shared link lands on a general page, open the item first and copy the resolved URL.'],
  ['Record option-level pricing','A displayed starting price may describe the least expensive variant. Select your actual option and review its price and domestic freight together. Save details of the chosen variant for warehouse inspection.']
 ]],
 ['1688-quantity','Buying Through Oopbuy From 1688: Quantity and Variants','Oopbuy 1688 agent','Check minimum quantities, bundles and variant-level pricing.',guide,[
  ['Identify the unit on the listing','Inspect whether the pictured offer refers to one piece, a pair or a bundle. If the seller displays tiered pricing, compare the tier for the quantity you intend to order.'],
  ['Confirm minimum quantity and selected variant','Paste the 1688 item URL into Oopbuy and read any quantity rules presented for the selected option. Check whether the price changes after adding the exact variant and quantity.'],
  ['Use the unit and quantity in your QC notes','Write down what should arrive, including any components pictured in the offer. Check this against warehouse photos and ask about discrepancies before you combine or ship the parcel.']
 ]],
 ['oopbuy-jersey-size','How to Compare Jersey Sizes Before Ordering on Oopbuy','Oopbuy jersey sizing','Use flat measurements and the seller chart to choose a size.',jersey,[
  ['Measure a jersey that already fits','Lay the jersey flat and measure across the chest and from the shoulder to the hem. Note the measurement points, units and how much room you prefer for layering.'],
  ['Read the listing chart carefully','Check whether the seller lists flat width or full circumference. Convert units and compare both chest and length. If the seller offers multiple cuts, use the chart tied to your chosen option.'],
  ['Verify the size in the warehouse','Keep the selected size and expected measurements in your notes. The size label is useful for checking the variant. Request laid-flat measurements if fit depends on a small difference.']
 ]],
 ['oopbuy-link-not-working','Oopbuy Product Link Not Working: A Troubleshooting Guide','Oopbuy product link not working','Identify whether the source changed or the agent import failed.',jersey,[
  ['Identify where the failure occurs','A CNFansSP card, marketplace product and Oopbuy import are separate pages. Open each in turn. A working catalog page can still point to a seller listing whose variants have changed.'],
  ['Retry from the original seller detail','Copy the full product URL from the live seller detail and paste it in Oopbuy. Compare the marketplace and item identifier. If only the agent import fails, ask its Help Center with the original URL and displayed error.'],
  ['Verify any replacement independently','If the original item is unavailable, use the same category or search terms to find another seller. Recheck measurements, options and current price before ordering the replacement.']
 ]],
 ['oopbuy-order-process','Oopbuy Order Process From Seller to Warehouse','how to order on Oopbuy','Understand the seller, receiving and parcel steps before placing an order.',guide,[
  ['Review the item and domestic leg','Open the marketplace product in Oopbuy and choose the exact option and quantity. Review product total and domestic shipping. Keep the order reference and seller link together.'],
  ['Wait for receiving and inspect the result','Seller dispatch and warehouse intake are separate steps in the Oopbuy product guide. Once the item is stocked, use the QC images to compare it with your order. Resolve open questions before packaging.'],
  ['Choose and pay for a parcel route','Select the received items you want to ship. Review the resulting parcel quote and route conditions, then follow the Oopbuy parcel tracking information after dispatch.']
 ]],
 ['oopbuy-total-cost','Oopbuy Total Cost: Item Price, Freight and Options','Oopbuy total cost','Build a realistic comparison before choosing a listing.',guide,[
  ['Start with the price of your chosen variant','Use CNFansSP to discover comparable items. On the agent product page, select the variant you intend to order and check the price for your quantity. Add the seller-to-warehouse shipping shown.'],
  ['Keep international shipping in its own column','Use the same destination and comparable parcel inputs for each estimate. Record packing extras only when selected. If the route bills by dimensional weight, update your comparison when packing measurements are available.'],
  ['Compare the confirmed amounts','Review the current order total and the parcel quote separately. A lower unit price may come with higher domestic freight or a larger parcel. Compare the combined cost under equivalent options before choosing.']
 ]]
].map(([slug, title, keyword, description, source, sections], index) => ({ slug, title, keyword, description, source, sections, publishedAt: '2026-11-30', order: index }));
