const blog = 'https://blog.sugargoo.com/';
const order = 'how-does-ordering-from-sugargoo-work-learn-how-to-buy-from-china-step-by-step/';
const qc = 'sugargoo-qc-service-quality-check-guide/';
const ship = 'sugargoo-pre-shipment-package-simulation-guide/';
export const guides = [
['sugargoo-spreadsheet','How to use a Sugargoo spreadsheet','Find a product on CNFansSP, identify its seller link and compare the listing before ordering.', order,
'Start with a product name you can recognize, such as Jersey-60, or open a category like Shoes or Jersey. Open a result on CNFansSP and locate the marketplace link. Save that link if you want to compare several sellers later.',
'CNFansSP gives the sample jersey the marketplace ID 7632511460, while its directory page ends in 6667.html. Save both URLs with distinct labels. The directory URL takes you back to the listing you found, and the seller URL identifies the item you want to import.',
'Open the seller link in Sugargoo and compare the available variants, listing photos and item price. If the seller changed the options, confirm the new selection before adding it to your cart.'],
['weidian-link','How to open a Weidian link in Sugargoo','Import a Weidian item URL and verify that Sugargoo has opened the correct listing.', 'how-to-use-weidian-link-sugargoo-superbuy-acbuy-mulebuy-oopbuy/',
'Open the seller listing from the Buy Link on CNFansSP. For Jersey-60, the original Weidian URL contains itemID=7632511460. If you start with a short share link, open it and save the resulting product page URL.',
'Paste the full Weidian product URL into the Sugargoo homepage search box. After the product loads, compare the title, main image and seller variants with the original listing. A similar thumbnail can be shared by several listings, so use the page URL as your reference.',
'If the page fails, check the original seller URL first. If it still opens and has the variant you want, try pasting that full URL again. Keep the exact error and seller link for Sugargoo support if import still fails.'],
['taobao-links','How to buy from Taobao with Sugargoo','Copy a Taobao product link, match the size and color, and review the order.', 'understanding-how-to-buy-from-taobao-using-a-sugargoo-agent/',
'Copy the link for the exact product from the Taobao app or website. A store homepage or a search results page can help you browse, but the individual item link is what you need to import. Save the original variant label and seller size chart alongside it.',
'Paste the URL in Sugargoo and compare the color and size options. Translated names can be ambiguous. When possible, compare the selected variant image and original seller label before choosing a quantity.',
'Review the price for that variant and any domestic delivery charge shown for the order. After payment, the agent places the order and the seller sends it to the warehouse. Review the received item before submitting an international parcel.'],
['1688-orders','How to read a 1688 listing before ordering','Check minimum quantity, price tiers, pack sizes and the landed cost of a 1688 order.',order,
'An attractive unit price can belong to a different quantity tier. Confirm how many units the seller requires and whether the displayed price is for one item, a bundle or a specific variant.',
'Import the exact 1688 product page and compare variant, quantity and domestic delivery before approving payment. For multipacks, note how many pieces should arrive and retain the original option label.',
'Review the warehouse photos when available. Ask about inspection coverage if the order has sealed packaging, multiple identical units or details the standard photos may not show.'],
['qc-photos','How to review Sugargoo QC photos','Use warehouse photos to check what arrived before submitting an international parcel.',qc,
'Open the inspection photos attached to your own warehouse order. Compare the overall shape, visible color, model, labels and quantities with what you ordered. Keep the listing and selected variant handy so each observation has a reference.',
'Standard photos can leave important details out. A shirt laid flat without a tape measure cannot confirm chest width, and a sealed box limits what the warehouse can show. If a detail matters, ask about extra photos or measurements.',
'If you spot a discrepancy, note the affected piece and photo and contact Sugargoo through the order before adding it to an outbound parcel.'],
['shipping-estimate','How to estimate Sugargoo shipping costs','Compare shipping routes with destination, packed weight and parcel dimensions.',ship,
'Estimate with the final destination and your best estimate of packed weight and dimensions. Include the outer box and protection when comparing a bulky item or a multi-item parcel.',
'Compare routes using the same inputs. Review size and product restrictions, and check how a route calculates chargeable weight. Large lightweight boxes can cost differently from compact boxes of the same scale weight.',
'Update your comparison after packing or use Sugargoo’s pre-shipment simulation when available. Review the amount and route shown before paying for the parcel.'],
['parcel-consolidation','How to consolidate a Sugargoo parcel','Choose which warehouse items to combine and compare packing options.',order,
'Wait for the intended items to appear in the warehouse and review their order details and QC. Keep any order with an unresolved issue out of the parcel until you have a decision.',
'Select the eligible items in the Packing Center and look at the combined weight, dimensions and available routes. Depending on the items and destination, a large box can reduce your options. Compare a combined parcel with a split before you commit.',
'Decide which retail boxes or padding you want to keep. Space-saving packing can change how well delicate items are protected. Confirm the contents, delivery address and route on the final submission.'],
['package-simulation','What is Sugargoo rehearsal shipping?','Learn when pre-shipment package simulation can narrow a shipping estimate.',ship,
'Use a simulation when you have items in the warehouse but packed dimensions are still uncertain. This is particularly useful when two route estimates are close or the parcel contains bulky boxes.',
'Select the intended items and note any packing choices such as retaining boxes or adding protection. The simulation uses the packed configuration to give more informative dimensions and weight for route comparison.',
'Review the simulation results against the routes shown for your destination. If you add products or change the packing instructions afterward, compare again using the revised parcel details.'],
['tracking','How to track a Sugargoo parcel','Find the international tracking number and interpret parcel status updates.', 'how-to-buy-from-china-a-step-by-step-guide/',
'Open the parcel record in Sugargoo and check its logistics details. The domestic tracking number used between the seller and the warehouse is separate from the international tracking number.',
'Save the route name, parcel number and most recent status. Compare dates and locations if you also open the carrier tracker. Different systems may publish the same scan at different times.',
'If the update stalls beyond the route’s indicated timing, use those details when contacting Sugargoo. State whether the parcel is awaiting dispatch, has already entered transit or shows a failed delivery attempt.'],
['total-cost','How to budget for a Sugargoo order','Separate item price, domestic delivery, packing and international freight.',order,
'Record item price and quantity from the selected seller variant. Add the domestic shipping amount shown for that order and any product-level service you choose. This gives you the portion you can review before warehouse intake.',
'Estimate international freight separately. Compare routes using packed weight and dimensions, then record possible packing extras separately so you can see which inputs drive the total.',
'Replace the estimate with actual parcel charges when available. If your payment uses a different currency, compare using the rate applied at payment and keep any separately charged costs on the same worksheet.']
].map(([slug,title,description,path,...paragraphs])=>({slug,title,description,source:blog+path,paragraphs,published:'2026-12-02'}));

export const faqs = [
['catalog','Using the catalog',[
['Where does the catalog data come from?','Product names, images and reference prices come from CNFansSP.'],
['Where does the search box go?','It sends your keyword to the CNFansSP product search page.'],
['Where do category links go?','Each opens the matching category on CNFansSP.'],
['Where do product cards open?','They open the product’s own detail page on CNFansSP.'],
['Which item is 7632511460?','It is Jersey-60. The CNFansSP detail page is /AllProducts/6667.html.'],
['Can catalog prices change?','Yes. Open the seller listing and confirm your variant price before ordering.'],
['Where do I get a seller link?','Open the CNFansSP detail and look for the marketplace Buy Link.']]],
['orders','Product links and orders',[
['How do I register?','Open Sugargoo, choose the sign-in area, then the Register tab.'],
['How do I import a Weidian item?','Paste the complete Weidian item URL into the Sugargoo search field.'],
['How do I import from Taobao?','Copy the individual product URL and paste it into Sugargoo.'],
['What should I check on 1688?','Confirm the variant, minimum quantity and the quantity tier attached to the unit price.'],
['What if import fails?','Check whether the seller page still works and retry with the full product URL.'],
['How do I choose a size?','Use the seller’s measurements and compare the option label before submitting.'],
['Where is the first payment made?','Review and pay for the item through Sugargoo. The international parcel is submitted separately.']]],
['shipping','QC and shipping',[
['When should I look for QC photos?','Check your warehouse order after the product has been received and inspected.'],
['How do I distinguish product images and QC?','Catalog images describe the listing. Warehouse QC photos belong to a received order.'],
['Can I request a close-up?','Check Sugargoo’s personalized photography options for the warehouse item.'],
['How do I report a mismatch?','Contact Sugargoo through the order with the selected variant and the relevant photo before parcel submission.'],
['Can items share an international parcel?','Select eligible items together in Packing Center and review the route options.'],
['What affects a shipping estimate?','Consider destination, packed weight, dimensions and the selected route.'],
['How do I track an international parcel?','Open the parcel record in Sugargoo and review its logistics details.'],
['What is rehearsal shipping for?','It helps estimate parcel dimensions, weight and freight for a specific packing configuration.']]]
];
