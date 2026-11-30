const guide = 'https://oopbuy.com/notice/details?id=1739829963819945985';
const buying = 'https://oopbuy.com/notice/1740653409764216834';
const estimate = 'https://oopbuy.com/estimation';
const catalog = 'https://www.cnfanssp.com/AllProducts/6667.html';
const spreadsheet = 'https://rep.tips/spreadsheet/oopbuy';
const converter = 'https://pandaback.cc/en/agents/oopbuy';
export const articles = [
['oopbuy-spreadsheet','How to use an Oopbuy spreadsheet','Find a listing, verify the marketplace, and open the correct item in Oopbuy.',[
['Start with a specific query','Use a garment type or the exact catalog name. Search Jersey in CNFansSP, then open a result to inspect its listing rather than relying on the search thumbnail.'],
['Trace the listing to its seller','The catalog page groups photos and marketplace links. Open the source link and record its marketplace and item ID. That combination identifies the listing you need to import.'],
['Check variants after import','Open the item on Oopbuy, then compare seller, color, size and pack quantity. Similar listings can share photos while offering different options. Stop and recheck the source if the imported item differs.']
],[catalog,spreadsheet,buying]],
['weidian-links','Open a Weidian link in Oopbuy','Use the original Weidian item ID to verify an imported listing.',[
['Read the source URL','The Weidian itemID parameter identifies the item. On an Oopbuy URL using /product/weidian/, compare the number after the final slash with that source ID.'],
['Check a real example','CNFansSP lists Jersey-60 at /AllProducts/6667.html and displays Weidian ID 7632511460. The Oopbuy URL uses 7632511460. Save the original seller URL alongside the agent link so you can check both later.'],
['Recover a link that fails','Paste the full seller URL into Oopbuy search. If the item still fails to load, check whether the seller link opens and whether the listing remains available before choosing a substitute.']
],[catalog,converter,buying]],
['register','How to register for Oopbuy','Use the official signup page and verify your email.',[
['Open the official form','Go to oopbuy.com/register and select email registration. Use an email address you can access and enter the requested password and confirmation.'],
['Complete verification','Request the verification code on the registration form, then enter the code from your email. Review the registration agreement and privacy statement before submitting.'],
['Check your account before ordering','Confirm you can sign in and see your account area. The form marks the invitation code as optional. If you use a referral, check the code shown on the form before submitting.']
],['https://oopbuy.com/register',guide]],
['buying-process','How to buy through Oopbuy','Follow the item from seller link to parcel submission.',[
['Import the seller listing','Paste the full marketplace link into Oopbuy. Check the selected option against the seller page and confirm quantity. Record any packing request separately from the item option.'],
['Review the item order','Check the item amount and any displayed local delivery charges. Keep the item order reference so you can identify it when the warehouse entry appears.'],
['Review the parcel separately','When the warehouse receives the item, inspect the available photos and decide which items to ship together. Compare current parcel options and international delivery charges before submitting.']
],[buying,guide,estimate]],
['qc-photos','How to review Oopbuy QC photos','Check the warehouse photos against the option you ordered.',[
['Compare the right order','Open the warehouse entry tied to your order. Compare the color, size label and item count with your selected variant. Keep the seller option and order reference handy for this check.'],
['Inspect visible details','Look at seams, closures, logos and any visibly damaged areas relevant to the item. If a photo omits the detail you need, check available photo or support options while the item is still at the warehouse.'],
['Document any discrepancy','Save the photo and identify the exact mismatch in your support request. Warehouse photos help with visible checks, while measurements and fit require separate evidence.']
],[guide,buying]],
['shipping-estimate','How to estimate Oopbuy shipping','Use destination, parcel measurements and product type to compare quotes.',[
['Start with the official estimator','Choose the destination and relevant product type. Use measured dimensions and weight when available. Before packaging, run a small and a larger scenario to see how sensitive the quotes are.'],
['Compare routes using the same inputs','Keep the destination, contents and measurements fixed across quotes. Check each route’s eligibility, quoted price and transit estimate. Record the inputs alongside the quote so you can reproduce it.'],
['Recheck before submission','Packaging can change dimensions and weight. Compare the final checkout quote with your estimate and review any applicable extras on the parcel screen before paying.']
],[estimate]],
['parcel-weight','Actual vs volumetric weight in an Oopbuy parcel','Check how package size can change the shipping quote.',[
['Measure the packed box','Actual weight is what the packed parcel weighs. Volumetric weight expresses how much space it takes up. Have all three outer dimensions and the packed weight when comparing routes.'],
['Use each route’s displayed terms','Billing rules can differ by route. Enter the same parcel details in the official estimator and compare price changes when you adjust one dimension. Avoid carrying one route’s assumptions into another quote.'],
['Evaluate repacking with the item in mind','Smaller packaging may change the quote. Before changing a packing option, consider whether the item needs the original box or additional protection. Recheck the parcel after repacking.']
],[estimate,guide]],
['warehouse-consolidation','Oopbuy warehouse and parcel consolidation','Decide which received items to ship together.',[
['Review warehouse entries first','Match each received item to its order and check available photos. Note items you are still waiting for and check any storage deadline shown in your account.'],
['Compare one box with multiple parcels','Try both scenarios in the estimator with plausible packed dimensions. Contents can affect which routes are available, so compare eligibility as well as price.'],
['Confirm the parcel list','Verify that each intended item appears in the parcel and check your address. Review the updated quote after packing before completing submission.']
],[guide,buying,estimate]],
['sizing','How to choose a size from an Oopbuy listing','Compare the seller size chart with a garment you already own.',[
['Use a comparable garment','Lay flat a garment with the fit you want. Measure the points used in the seller chart, such as chest width, body length or waist. Check whether the chart gives flat width or full circumference.'],
['Compare the actual measurements','Convert units once and compare all the measurements that affect fit. Size letters can differ across sellers and batches. Check the variant and chart together before submitting the order.'],
['Review the label at the warehouse','Compare the visible label with your selected variant. Where exact measurements matter, check available photo options or ask support about a measurement before shipping.']
],[guide,buying]],
['returns','What to check before requesting an Oopbuy return','Review the order state, seller conditions and evidence before submitting a request.',[
['Start with the order status','Open the order and check which actions it offers. The available options can depend on whether the seller has shipped, whether the warehouse has received the item, and whether a parcel has been submitted.'],
['Gather evidence for the request','Keep the marketplace link, order number, selected option and relevant warehouse photos. Describe the specific issue and ask about the seller deadline and any domestic return charges.'],
['Confirm the outcome before shipping','Check the request status and any instructions in the order. Keep the item out of a parcel while you are waiting for a return decision.']
],[guide,buying]]
];
export const faq = [
['Where is the shipping calculator?','Open Oopbuy Shipping Estimation and enter your destination and parcel details.',estimate],
['Can I register without an invitation code?','The official email signup form marks the invitation code as optional.','https://oopbuy.com/register'],
['Where can I find the sample Jersey-60?','Open the CNFansSP product detail page. It shows Weidian ID 7632511460.',catalog],
['What is an Oopbuy spreadsheet?','It is a catalog of links that helps you find seller listings to open through Oopbuy.',spreadsheet],
['Where does the search box go?','It sends your keywords to CNFansSP search. Try Jersey to see matching product results.',catalog],
['Where do categories open?','Each category opens the corresponding listing on CNFansSP.',catalog],
['Where do product cards open?','Tap a product card to open its CNFansSP detail page.',catalog],
['Where do I find the marketplace ID?','Look at the ID and the original marketplace link on the product page.',catalog],
['Why is 6667 different from 7632511460?','6667 identifies the CNFansSP page. 7632511460 identifies the original Weidian listing.',catalog],
['Can I paste a marketplace URL?','Paste the full seller URL into Oopbuy search and verify the result before ordering.',buying],
['How do I check a Weidian import?','Match itemID in the source link to the ID in the imported Oopbuy address.',converter],
['What if the import fails?','Open the original seller page to check availability, then try importing the full URL again.',buying],
['What should I check before ordering?','Compare the seller, variant and quantity with the original listing before confirming.',buying],
['How do I choose a clothing size?','Compare the seller’s measurement chart with a similar garment you own.',buying],
['When should I look for QC photos?','Check the order or warehouse entry after the seller shipment reaches the warehouse.',guide],
['What can I check in QC photos?','Compare the visible label, color, item count and condition with your order.',guide],
['What if a photo shows the wrong option?','Save the photo and contact support from the relevant order before shipping.',guide],
['Can I estimate shipping before buying?','Use the estimator for a preliminary quote and recheck once packed dimensions are available.',estimate],
['Do box dimensions matter?','Enter the packed dimensions and weight because the available rates can depend on both.',estimate],
['How do I compare two shipping lines?','Use the same destination, contents and packed measurements for both quotes.',estimate],
['Can I ship warehouse items together?','Review the received items and compare parcel options before submitting a shipment.',guide],
['Where should I check return options?','Start in the item order and check available actions, seller terms and support instructions.',guide],
['Where do I confirm the final shipping price?','Review the parcel checkout quote after the items have been packed.',estimate],
['What should I save for support?','Keep the order reference, seller URL, selected option and photos of any discrepancy.',guide]
];
