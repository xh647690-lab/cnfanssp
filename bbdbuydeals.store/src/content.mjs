export const main = 'https://www.cnfanssp.com';
export const register = 'https://www.bbdbuy.com/register';
export const item = main + '/AllProducts/6667.html';
export const buy = 'https://www.bbdbuy.com/goods/WEIDIAN/7632511460';
export const seller = 'https://weidian.com/item.html?itemID=7632511460';
export const cover = main + '/uploads/allimg/20260430/1-26043021142K50.jpg';

export const categories = [
  ['shoes','Shoes'], ['hoodies-sweaters','Hoodies'], ['t-shirts','T-shirts'], ['jackets','Jackets'],
  ['pants-shorts','Pants'], ['headwear','Headwear'], ['accessories','Accessories'], ['Jersey','Jerseys'],
  ['electronics','Electronics'], ['other-stuff','Other'],
];

const order = 'https://bbdbuye.com/en/how-to-order-bbdbuy';
const converter = 'https://bbdbuye.com/liens-bbdbuy';
const calculator = 'https://bbdbuye.com/en/tools/bbdbuy-shipping-calculator';
const qc = 'https://bbdbuy.net/qc/';
const platform = 'https://www.bbdbuy.com/';
const reference = 'https://kakobuypicklist.com/';

export const guides = [
 ['bbdbuy-spreadsheet','BBDBuy spreadsheet guide','How to move from a catalog find to the original seller and the buying agent.', [
  ['Start with the catalog','Search a short product type, such as “Jersey,” or open the matching category. Select a product card to inspect the CNFansSP record. A catalog title can be generic, so use the listing photo and seller link together to identify the item.'],
  ['Keep the seller link','On the item page, copy the complete original link. Jersey-60 is listed at CNFansSP page 6667 and originates from Weidian item 7632511460. Save the seller URL with your size preference so similar-looking cards remain easy to distinguish.'],
  ['Verify the agent listing','Open the seller link in BBDBuy, compare the image and selected option, then confirm the quoted item price and domestic delivery charge. If a legacy agent button fails, paste the original marketplace URL into BBDBuy search.'],
 ],[item,reference,converter]],
 ['how-to-order','How to order on BBDBuy','Follow the first order from registration through the warehouse to shipment.', [
  ['Set up your account','Open the BBDBuy registration page directly and finish the verification shown there. Keep the product link, seller name and requested variant on hand before starting the order.'],
  ['Check the item quote','Paste the seller link into BBDBuy and select the precise color, size and quantity. Read the product charge and domestic delivery line in the order review. The international parcel is arranged after the warehouse receives the goods.'],
  ['Review before shipping','Compare the warehouse photos with the order, then pick which items to pack. Check the destination address and parcel quote before paying for shipment. Save both the purchase order and parcel references for later tracking.'],
 ],[register,order]],
 ['weidian-links','BBDBuy Weidian link converter','Use the original Weidian item ID to check a BBDBuy purchase link.', [
  ['Find the market and item ID','Open the seller page and find the itemID parameter in the address. For Jersey-60 the number is 7632511460. The CNFansSP page number, 6667, identifies the catalog page.'],
  ['Use the whole seller address','Copy the full Weidian address and paste it into BBDBuy search after signing in. You can also open the BBDBuy link for the same item. Keep the original seller page alongside it so you can compare the title and seller.'],
  ['Recover from a failed import','If the agent link opens a missing page, try the original marketplace link through BBDBuy search. If the seller page has gone down, look for an updated link from the seller and recheck the options before proceeding.'],
 ],[seller,buy,item,converter]],
 ['taobao-1688-links','BBDBuy Taobao and 1688 links','Identify the original marketplace and check the order options before importing.', [
  ['Resolve the complete listing','Open shared links in a browser and copy the final address. Taobao usually puts its item number in the id parameter, while 1688 commonly includes it after /offer/ in the path. Keep the source domain with the number.'],
  ['Check quantity and variants','Compare the seller, product photo and available variants after import. For 1688, inspect the minimum order quantity and any price tiers, then check whether the quoted price applies to the chosen quantity and option.'],
  ['Keep the source for support','Save the full link and a note of your selected size and color. If the importer cannot read the page, use the official manual order option only when available and enter the details from the original seller listing.'],
 ],[converter,order]],
 ['qc-photos','BBDBuy QC photos checklist','Compare the warehouse photos with the order before adding the item to a parcel.', [
  ['Match the identifying details','Check that the item, color and quantity correspond to the selected options. Request a closer view when a label, stitching detail or visible mark matters to your decision.'],
  ['Verify measurements','Compare the seller’s size chart with flat measurements. For a top, shoulder width, chest width and length are useful checks. A close photo is more helpful when the start and end of the measuring tape are visible.'],
  ['Keep questionable items outside the parcel','Save the photos and describe the mismatch in the order’s support or after-sales flow. Review any deadline in the account before confirming outbound shipping.'],
 ],[qc,order]],
 ['shipping-calculator','BBDBuy shipping calculator guide','Compare parcel estimates using the same destination, weight and parcel dimensions.', [
  ['Gather equivalent inputs','Set the destination and currency first. Enter an estimated parcel weight and dimensions once known. Compare each line using the same inputs and check how it calculates chargeable weight.'],
  ['Read the quote line by line','Keep the calculator estimate separate from the actual packed-parcel quote. Confirm what the active line includes, how the warehouse handles packaging and whether the checkout adds any fees.'],
  ['Compare like for like','Record the quoted total, tracking service and available delivery information for each line. Use the latest parcel checkout as the final source before confirming shipment.'],
 ],[calculator,order]],
 ['warehouse-storage','BBDBuy warehouse storage and consolidation','Track arrivals, storage deadlines and parcel contents before shipping.', [
  ['Make a list of warehouse arrivals','Record the arrival and status of each purchase. Check the storage expiry displayed for each item as the arrival dates may differ.'],
  ['Build the parcel after QC','Select only approved items. Confirm what should stay in the warehouse and review the packing options. Extra packaging and box dimensions can influence the shipping quote.'],
  ['Check the resulting parcel','Verify the address, item count and quoted parcel details against your selection. Save the parcel reference separately from each product order for tracking and support.'],
 ],[qc,order]],
 ['fees-and-price','BBDBuy costs from product price to parcel','Track the item price, domestic delivery and international parcel quote separately.', [
  ['Record the product quote','Start with the selected variant and quantity. A catalog price is a browsing reference. Use the amount displayed in the BBDBuy order review for the item and its domestic delivery.'],
  ['Record the parcel quote','After packing, record the selected shipping line, any optional services and the displayed total. When several orders share a parcel, keep the whole parcel charge beside the individual item amounts.'],
  ['Compare charges in one currency','Use the currency and actual conversion shown at checkout. Keep each quote date and payment receipt so a later parcel or exchange-rate adjustment is easy to trace.'],
 ],[order,calculator]],
 ['parcel-tracking','BBDBuy parcel tracking guide','Follow the domestic and international legs using the correct reference.', [
  ['Identify the current leg','Before warehouse receipt, check the item order for the Chinese domestic shipment status. After creating the outbound package, open the separate parcel record for international tracking.'],
  ['Check the carrier reference','Copy the current tracking number out of the parcel record. Note the most recent scan and date. A warehouse packing update and a carrier scan represent different steps.'],
  ['Give support enough context','If tracking needs clarification, provide the parcel ID, carrier reference and last scan. For a missing item before consolidation, send the product order reference and seller link instead.'],
 ],[order,platform]],
 ['returns-and-after-sales','BBDBuy returns and after-sales guide','Decide what to do when the warehouse photos or received item show a problem.', [
  ['Record the mismatch','Compare the purchase option with the warehouse photos. Save the order number, seller URL, requested option and the photo showing the issue. Describe the difference clearly.'],
  ['Check the current order options','Open the after-sales entry in the account and review the applicable window, seller terms and any return delivery charges. Keep the item out of a pending outbound parcel while support responds.'],
  ['Follow the decision in the order record','Save the confirmation for a return or exchange and check the resulting status. Use the parcel support path when the issue concerns a shipment that has already left the warehouse.'],
 ],[order,qc]],
];

export const faqs = [
 ['source','Where do product data and photos come from?','Product records and image addresses come from CNFansSP. The preview can display the last available catalog during an upstream interruption.',0],
 ['search','Where does the search box take me?','It sends the keyword to the CNFansSP search page. Try an exact title or a short product type.',0],
 ['category','Where do category links open?','Each category links to the corresponding CNFansSP category page.',0],
 ['detail','Where do product cards open?','They open the original CNFansSP detail page for that listing.',0],
 ['two-ids','Why does Jersey-60 show two IDs?','CNFansSP uses 6667 for the catalog page. Weidian uses 7632511460 for the seller listing.',2],
 ['account','Where do I create a BBDBuy account?','Use the official registration link in the header and complete the verification shown by BBDBuy.',1],
 ['weidian','How do I open a Weidian product in BBDBuy?','Paste the original seller URL into BBDBuy search and confirm that the displayed item and variant match.',2],
 ['taobao','Can I import a Taobao link?','Open the full seller link and paste it into BBDBuy. Verify the selected option on the imported listing.',3],
 ['1688','What should I check on 1688?','Check minimum quantity, the variant and the unit-price tier before requesting a quote.',3],
 ['old-link','What if an old purchase link shows 404?','Return to the CNFansSP detail page, copy its marketplace link and try that address in BBDBuy search.',2],
 ['manual','When is a manual order useful?','Use the agent’s manual order option when it is available and a publicly accessible listing cannot be imported automatically.',3],
 ['price','Is the displayed price my final cost?','Confirm the selected variant and domestic delivery cost at order review. Check the separate outbound parcel quote after packing.',7],
 ['qc','What are QC photos?','They are warehouse images used to compare the received item with your order before shipment.',4],
 ['measure','How do I check size in QC photos?','Compare the seller’s chart with visible tape measurements and ask for a closer image if you cannot verify the dimensions.',4],
 ['wrong','What if QC shows the wrong item?','Save the photos, keep the item out of the parcel and use the current after-sales option in your order.',9],
 ['storage','Where do I check warehouse storage time?','Use the item record in your BBDBuy account to check its displayed storage deadline.',6],
 ['consolidate','Can I ship multiple orders together?','Check which received items can be selected together in the parcel screen and confirm the packed quote.',6],
 ['calculator','What should I enter in the shipping calculator?','Use your destination and the parcel weight and dimensions. Compare lines with identical inputs.',5],
 ['weight','Why did the shipping estimate change?','The final packed weight, dimensions and service options may differ from the values used in the estimate.',5],
 ['tracking','Which tracking number should I use?','Use the item order for the domestic leg and the outbound parcel record for international tracking.',8],
 ['returns','Where do I check return or exchange options?','Open after-sales in the item order and check the applicable window and seller terms before confirming shipment.',9],
 ['language','Does changing language change the product name?','The interface, guides and category words in product titles change with the selected language. Brand names, item numbers and individual seller names stay as provided.',0],
 ['offline','What if CNFansSP is temporarily unavailable?','The preview labels the last available records. Reload later to check for updated products and images.',0],
 ['variant','How do I confirm I selected the right variant?','Check the seller’s size, color and quantity against the BBDBuy order review before you submit.',1],
];

export const labels = {
 home:'Home', faq:'FAQ', guides:'Guides', choose:'Language',
 faqIntro:'Answers about the catalog, buying, QC and shipping.',
 guideIntro:'Practical guides to seller links, QC photos and parcels.',
 popularQuestions:'Latest FAQs', latestGuides:'Latest guides',
 read:'Read guide', sources:'Sources', previous:'Previous', next:'Next',
 moreFaq:'View all FAQs', moreGuides:'View all guides',
 catalogIntro:'Browse product records from CNFansSP.',
 categoriesIntro:'Open the corresponding category on CNFansSP.',
 logo:'BBDBuy home', guideNumber:'Guides', guideFallback:'This page is shown in English when a translation is unavailable.',
};
