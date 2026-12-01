export const guide = 'https://www.lovegobuy.com/article/index?article_id=10003';
export const freight = 'https://m.lovegobuy.com/shipping/estimation/index';
export const register = 'https://www.lovegobuy.com/join?invite_code=161CPG';
export const detail = 'https://www.cnfanssp.com/AllProducts/6667.html';
export const buy = 'https://www.lovegobuy.com/product?id=7632511460&invite_code=161CPG&shop_type=weidian';
const competitor = 'https://lovegobuyfindsheet.com/faq/';
const sourceListing = 'https://weidian.com/item.html?itemID=7632511460';

export const articles = [
['lovegobuy-spreadsheet','How to use a LoveGoBuy spreadsheet','Find a listing, identify its marketplace and follow it from CNFansSP to LoveGoBuy.',guide,[
['Start with a category','Open a category on CNFansSP if you are comparing an item type. Use the search box if you already know the product name. For example, searching Jersey leads to the main catalog’s results, where Jersey-60 has its own detail page.'],
['Read the source listing','Check the seller link on the detail page. Compare price, available variations and size information on the marketplace before choosing a listing. Record the original URL so you can recover it if an agent link fails.'],
['Hand off to the agent','Open the LoveGoBuy button where CNFansSP supplies one. If the agent page cannot import the item, paste the original seller URL into LoveGoBuy and check that its result shows the same item.']]],
['how-to-buy-on-lovegobuy','How to buy on LoveGoBuy','Follow the order from seller listing to warehouse and international parcel.',guide,[
['Import and compare','Copy the original marketplace listing. Paste it into LoveGoBuy, then check the title, seller, quantity and variant before you add it to the cart. If the seller uses a separate sizing chart, compare measurements before choosing a size.'],
['Check the purchase order','Review the items and any charges shown before payment. The purchase order sends the goods from the seller to the agent’s warehouse. Keep the original URL and order number handy if you need to ask about a detail.'],
['Review QC before shipping','Open the warehouse entry after arrival. Compare the inspection photos against your selected options. Once the order looks right, select the items to include in your parcel and review the shipping choices.']]],
['weidian-item-id','How to open a Weidian item on LoveGoBuy','Use Jersey-60 to see which IDs belong to the catalog and the original seller.',detail,[
['Identify the seller ID','The Jersey-60 page on CNFansSP ends in /6667.html. Its displayed marketplace ID is 7632511460, and the Weidian seller URL carries that value as itemID.'],
['Follow the marketplace and ID together','The LoveGoBuy link supplied by CNFansSP uses id=7632511460 and shop_type=weidian. Preserve the marketplace parameter when copying the link. IDs alone cannot identify which site should supply the product.'],
['Recover an import','Open the original Weidian URL and confirm that it still refers to the same product. Paste that full URL into the official LoveGoBuy search field if the direct agent page fails to load.']]],
['taobao-tmall-links','Using Taobao and Tmall links on LoveGoBuy','Carry the original listing, measurements and variant choices into the agent order.',guide,[
['Copy the full listing URL','Open the merchant product page and copy its URL. A seller homepage or an image alone leaves the exact item ambiguous. Check which product opens after pasting into the agent.'],
['Match the variant','Compare the colors and sizes shown in the imported result with the seller listing. If you see a single price for multiple options, check the selected option’s price before creating the order.'],
['Use measurements to decide','Check the seller’s chart against a similar garment you already own. Keep the measurements with your order notes so you can compare them when you receive warehouse photos.']]],
['1688-product-links','How to order 1688 listings through LoveGoBuy','Check quantities, variant pricing and seller terms before ordering.',guide,[
['Read the 1688 listing','Look at the requested quantity, available variants and price for the combination you want. Where a listing shows multiple price tiers, check which tier applies to your order quantity.'],
['Confirm the imported order','Paste the original 1688 URL in LoveGoBuy. Review the selected variant and quantity in the agent cart. Ask the agent for clarification if the imported information omits the seller’s quantity terms.'],
['Check what arrived','Compare the warehouse record and photos with the purchase order. Verify quantity and options while the items are still at the warehouse, especially when ordering several units.']]],
['warehouse-qc-photos','How to review LoveGoBuy warehouse QC photos','Check the item you ordered using the photos attached to its warehouse record.',guide,[
['Find the correct warehouse record','Match the warehouse entry to your purchase order. Save the seller size chart and variant choices so you can put the inspection images in context.'],
['Compare one detail at a time','Review the visible color, label, quantity and notable details. A useful photo should show the area you need to inspect clearly. If a measurement matters, check whether a readable ruler photo is available.'],
['Resolve discrepancies before shipping','Write down the specific mismatch and attach the relevant images when contacting support. Ask what resolution is available for that order before including the item in a parcel.']]],
['shipping-estimator','How to use the LoveGoBuy shipping estimator','Compare shipping options with the same destination, packed weight and dimensions.',freight,[
['Estimate a specific parcel','Set the destination and item category. Use the packed weight and dimensions when known. Before a parcel exists, record the assumptions so you can update them when you receive measurements.'],
['Compare like for like','Use the same dimensions, weight and destination across options. Review restrictions and the cost the estimator shows for each route. If you change the parcel size, rerun the comparison with the new inputs.'],
['Check the final parcel quote','Review the charge at parcel submission. Repacking or adding an item can change the measurements, available routes and shipping price.']]],
['warehouse-parcel-consolidation','Combining orders into a LoveGoBuy parcel','Group warehouse items and compare a single parcel with separate shipments.',guide,[
['List what is ready','Open the warehouse and confirm which items have arrived and passed your review. Keep any order with a size, quantity or damage question out of the proposed parcel until it is resolved.'],
['Compare parcel options','Estimate a combined parcel and compare it with separate parcels using the same destination. Bulky packaging and route restrictions can change the comparison.'],
['Verify the submission','Before submitting, review the order items, quantities, delivery address and shipping line. Save the parcel identifier alongside the purchase orders so you can find the relevant records later.']]],
['lovegobuy-image-search','LoveGoBuy image search for finding similar listings','Use photo searches to find candidates, then compare original seller links.',guide,[
['Prepare the image','Choose a clear image of the product and crop out unrelated items or personal information. The platform’s purchase guide lists image search as one way to find products.'],
['Check the candidates','Compare several results by shape, material description, available colors and size chart. A similar photo can belong to a different seller or product variant.'],
['Save the seller URL','Once you identify the listing you want, keep the original URL and verify it when importing into LoveGoBuy. On this spreadsheet, keyword search and category browsing take you to CNFansSP.']]],
['lovegobuy-vs-kakobuy','LoveGoBuy vs KakoBuy for the same listing','Compare both agents with a consistent seller URL and parcel scenario.','https://www.uidbuyspreadsheet.com/agents/lovegobuy/',[
['Start with the same seller','Copy one marketplace URL and check that both agents import the same item, variant and quantity. Comparing two different seller listings obscures whether differences come from the seller or agent.'],
['Compare the final scenarios','Use the same destination, product type and parcel dimensions. Check each platform’s current quote, available routes and any order or parcel charges shown.'],
['Review the support workflow','Check where each agent shows warehouse photos and how to raise a question before dispatch. If one quote leaves out a requirement you care about, ask the platform about it before picking an agent.']]],
].map(([slug,title,summary,source,sections], index) => ({slug,title,summary,source,sections,date:'2026-12-01',order:index}));

export const faqs = [
['spreadsheet','What is the LoveGoBuy spreadsheet?','It is an independent way to browse CNFansSP listings. Use product details to verify the seller, then open the agent for purchasing.',detail],
['search','How do I search the spreadsheet?','Enter a product name, such as Jersey. The results open on CNFansSP. Try a shorter product term if the full listing name does not return results.','https://www.cnfanssp.com/search.html?channelid=2&keywords=Jersey'],
['item-id','What does item ID 7632511460 identify?','It identifies the Weidian listing for Jersey-60. The CNFansSP page uses 6667 in its catalog URL.',detail],
['signup','Where do I sign up for LoveGoBuy?','Use the Sign up button to open LoveGoBuy’s registration entry. Check the displayed invite information on LoveGoBuy.',register],
['marketplaces','Which marketplaces can LoveGoBuy import?','The purchase guide lists Taobao, Tmall, 1688 and Weidian. Paste the seller’s original listing URL in LoveGoBuy.',guide],
['weidian','How do I buy a Weidian item?','Copy the Weidian item URL into LoveGoBuy. Confirm the seller and variant before adding it to the cart.',sourceListing],
['taobao','How do I import a Taobao listing?','Paste the complete seller listing URL and compare the imported product title, options and price against the original.',guide],
['wholesale','What should I check on 1688?','Check the seller’s requested quantity and whether the selected variant and quantity qualify for the displayed unit price.',guide],
['categories','Where do category links open?','Category tiles open the corresponding live category on CNFansSP. Choose a product there to review its detail page.','https://www.cnfanssp.com/'],
['details','Where do the photos and prices come from?','The catalog preview reads CNFansSP. Confirm the current item price, stock and options on the original seller page or agent checkout.',detail],
['currency','What does ¥ mean on the catalog cards?','The cards display the source price in yuan. Check the payment currency and the total shown in your agent cart before payment.',sourceListing],
['image-search','Does LoveGoBuy offer image search?','Its official guide lists image search. Use it on LoveGoBuy to find candidates and check their full listing details.',guide],
['size','How should I choose a size?','Compare the seller’s sizing chart with a similar garment you already own. Confirm that the selected variant matches the measurements you intend to order.',guide],
['broken-link','What if the LoveGoBuy product link fails?','Open the seller URL on the CNFansSP detail page and paste the full URL into LoveGoBuy. Verify the imported item before continuing.',detail],
['qc','Where can I see warehouse QC photos?','The purchase guide directs buyers to the Warehouse section of their LoveGoBuy account after the item arrives.',guide],
['qc-check','What should I check in QC photos?','Compare the photos with your ordered color, size markings, quantity and other visible details before arranging international shipping.',guide],
['wrong-item','What if the warehouse item looks wrong?','Contact LoveGoBuy about that order and include the photos and the expected variant. Ask what options apply before adding the item to a shipment.',guide],
['shipping-cost','How do I estimate shipping costs?','Use the official estimator with your destination and parcel details. Compare the estimate with the quote when submitting the parcel.',freight],
['dimensional-weight','What is volumetric weight?','It is a weight calculated from the space a parcel occupies. Check the formula and billing rules for the route you are comparing.',freight],
['consolidation','Can I ship several warehouse orders together?','The official guide describes consolidation. Review the warehouse items and select the ones you want in the parcel.',guide],
['payments','Where do I pay and track orders?','Place and pay for the order on LoveGoBuy. Use its account area to review the purchase and warehouse status.',guide],
['comparison','How do I compare LoveGoBuy with another agent?','Compare the exact seller link, variant, quantity and shipping scenario so each quote covers the same order.',competitor],
].map(([id,question,answer,source]) => ({id,question,answer,source}));
