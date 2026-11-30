export const catalogSource = 'https://www.cnfanssp.com/';
export const sample = catalogSource + 'AllProducts/6667.html';
export const seller = 'https://weidian.com/item.html?itemID=7632511460';
export const official = 'https://oopbuy.com/';
export const estimate = official + 'estimation';
export const returns = official + 'notice/1740667069341470722';
const spreadsheet = 'https://rep.tips/spreadsheet/oopbuy';
const qc = 'https://oopbuywithqc.com/qc';
const tools = 'https://oopbuy.click/tools';
const product = 'https://oopbuy.com/product/weidian/7632511460?inviteCode=U68CWQBN5';

// Ordered newest first for this release.
export const faq = [
 ['How do I open a Weidian find in Oopbuy?', 'Open the CNFansSP detail page and choose Oopbuy when the main site lists it as a purchase platform. Compare the resulting listing with the original seller page before selecting a variant.', sample],
 ['Where do Oopbuy QC photos come from?', 'Warehouse QC photos are taken after receipt of an order. Compare the images attached to your specific item with the listing and your order details.', qc],
 ['How do I estimate Oopbuy shipping?', 'Select a destination and product type in the official estimator, enter gross weight and add the dimensions of the packed box where available.', estimate],
 ['What is an Oopbuy spreadsheet?', 'It is a directory of product listings that helps you find seller links. The agent handles assisted ordering and shipping.', spreadsheet],
 ['Where does this catalog get its products?', 'CNFansSP supplies the catalog names, prices, product links and product images shown here.', catalogSource],
 ['What does the search box do?', 'It opens matching results on CNFansSP. Start with a product type such as Jersey, then try a narrower term.', catalogSource + 'search.html?channelid=2&keywords=Jersey'],
 ['Where do category links lead?', 'Each category opens the corresponding section of CNFansSP.', catalogSource + 'AllProducts/'],
 ['Where do product cards lead?', 'They open the exact catalog detail page on CNFansSP, where you can check the seller link.', sample],
 ['What is the seller ID of Jersey-60?', 'The original Weidian itemID is 7632511460. Its CNFansSP catalog page uses 6667 in the URL.', sample],
 ['Where do I sign up?', 'Use the Oopbuy registration page and follow the verification steps shown there.', official + 'register'],
 ['Do I need an invitation code?', 'The registration form labels the invitation code optional. Check any referral terms presented on the official form.', official + 'register'],
 ['Can I use a Taobao or 1688 link?', 'Try the complete original product URL in Oopbuy. Check the returned seller, listing and options before ordering.', official],
 ['Why can two links show different numbers?', 'A catalog record and a marketplace listing can have different identifiers. Keep the marketplace name with its original item number.', sample],
 ['What currency are catalog prices shown in?', 'The catalog shows the source price in yuan. Check the current item price and fees in the agent checkout.', seller],
 ['Does the displayed price include shipping?', 'Use the product price for comparison. Check domestic freight at checkout and estimate international parcel charges separately.', estimate],
 ['How do I pick a jersey size?', 'Compare the seller size chart with a similar garment laid flat. Check whether the chart measures the garment or your body.', seller],
 ['Can a seller photo serve as QC?', 'A seller photo describes the listing. For a received order, use the warehouse photographs linked to your own item.', qc],
 ['What should I do if a QC photo is unclear?', 'Record the order number and request a specific view or measurement through the agent before submitting the parcel.', official],
 ['Why does the estimator ask for dimensions?', 'A shipping line may charge by dimensional weight. Packed dimensions let you compare lines on the same inputs.', estimate],
 ['How do I check which shipping lines are available?', 'Run the official estimate for your destination and product type, then check the options available for the packed parcel.', estimate],
 ['What if the item arrives in the wrong size?', 'Keep the parcel at the warehouse and review the applicable return or exchange conditions. Share the order details and photo evidence with support.', returns],
 ['What if a product link stops working?', 'Reopen the original seller page from CNFansSP. If the listing is unavailable, compare a new listing and variant before placing a new order.', sample],
 ['Will the language switch translate seller titles?', 'The menu translates navigation and catalog controls. Product names follow CNFansSP, and the guides are currently written in English.', catalogSource],
 ['Where do I check an existing order?', 'Sign in to Oopbuy and locate the order or warehouse item in your account.', official + 'login'],
];

const article = (slug, title, description, sections, sources) => ({slug,title,description,sections,sources});
export const guides = [
 article('weidian-to-oopbuy','How to open a Weidian link in Oopbuy','Use Jersey-60 to trace a marketplace listing from CNFansSP to Oopbuy.',[
 ['Start with the seller link','Open Jersey-60 on CNFansSP and locate its Weidian link. The catalog URL ends with 6667.html. The seller URL uses itemID=7632511460. Keep that seller URL in your notes so you can compare the product across agents.'],
 ['Use the purchase link on the detail page','Choose Oopbuy in the purchase-platform menu. The resulting address includes weidian and 7632511460. The inviteCode parameter is a referral value. If the agent view fails to load, open Oopbuy and try the full original Weidian URL in its search box.'],
 ['Confirm the order before paying','Compare the seller gallery and the available options. Select the intended color and size, check the item price and any domestic delivery charge, and resolve any availability or purchase notice with the agent first.']
 ], [['CNFansSP Jersey-60',sample],['Weidian seller listing',seller],['Oopbuy purchase page',product]]),
 article('oopbuy-qc-photos','Oopbuy QC photos: what to check at the warehouse','Compare your received item with the order details before parcel submission.',[
 ['Use the photographs attached to your order','Start with the item in your Oopbuy warehouse account and match the item number and variant. Historical QC examples can help you decide which angles to request. Your own photos are the evidence for the unit received.'],
 ['Check the details that affect use','For a jersey, compare the color, printed design, size tag, seams and any customization text. For footwear, check that both shoes are visible and the size markings match. Ask for a measurement photo with the ruler aligned from the correct edge.'],
 ['Record what needs follow-up','Save a screenshot and give support the order number plus one specific question per issue. If the received variant differs, review exchange or return conditions before submitting international shipping.']
 ],[['QC search patterns',qc],['Oopbuy return policy',returns]]),
 article('oopbuy-shipping-calculator','How to use the Oopbuy shipping calculator','Compare parcel estimates using destination, weight and packed dimensions.',[
 ['Prepare comparable inputs','Select the destination and product type on the official estimator. Use packed gross weight in grams and box dimensions in centimeters where available. If you only know the item weight, label the result preliminary and run it again after packing.'],
 ['Compare the same parcel across routes','Record the estimate, route restrictions and any delivery information shown for each eligible option. A bulky light box may be billed differently from a smaller box of the same weight. Follow the chargeable-weight terms shown for the specific line.'],
 ['Recheck the parcel before submission','Compare the estimate with the final parcel screen using the actual dimensions. Keep the item subtotal, domestic delivery and optional packing services separate when comparing the total cost of the order.']
 ],[['Oopbuy shipping estimator',estimate],['Shipping comparison inputs',tools]]),
 article('oopbuy-spreadsheet','How to use an Oopbuy spreadsheet','Find products by category or keyword, then check their original seller listings.',[
 ['Search by the product type first','Start with a term such as Jersey or use a category such as Jackets. The search on this site opens CNFansSP results. Use a more specific term if the first page contains unrelated results.'],
 ['Keep a simple shortlist','For each candidate, save its CNFansSP detail URL, original marketplace link, color, size and displayed price. For two similar-looking listings, compare the original photographs and variant menus before treating them as interchangeable.'],
 ['Reopen your shortlist at order time','Seller stock and options can change between browsing and payment. Open the original listing again and confirm the item in the agent interface before adding it to the cart.']
 ],[['CNFansSP catalog',catalogSource],['Spreadsheet search intent',spreadsheet]]),
 article('oopbuy-first-order','Oopbuy first order: from listing to parcel','Prepare a first purchase and know which details to verify at each stage.',[
 ['Before purchase','Register on the official site, open a seller listing through the agent, and confirm color, size and quantity. Save the seller URL and a screenshot of your selected option for your own reference.'],
 ['At warehouse receipt','Check the order entry once the item reaches the warehouse. Review available images against the selected variant, including any label or personalization that would be difficult to correct after shipping.'],
 ['Before international shipping','Choose the warehouse items, verify the packed dimensions and compare available routes for your destination. Review address and shipping charges on the parcel screen before submitting.']
 ],[['Official registration',official+'register'],['Oopbuy shipping estimator',estimate],['First-order terminology',spreadsheet]]),
 article('oopbuy-link-converter','Oopbuy link converter: check the marketplace and item ID','Verify imported Weidian, Taobao and 1688 listings without guessing the source.',[
 ['Keep the original marketplace URL','Copy the full product URL from the seller page. A number on its own loses the marketplace context, which makes a link harder to reconstruct if a shortlist or converter points to the wrong destination.'],
 ['Compare the imported listing','Paste the source link into Oopbuy and compare the name, gallery and options with the seller page. In a Weidian URL, check itemID. For other marketplaces, preserve the source URL and verify the seller directly.'],
 ['Recover a broken link','If an import fails, open the source listing outside the agent and see whether it is still available. If a replacement listing is needed, treat it as a new candidate and reconfirm the variant and price.']
 ],[['Oopbuy search',official],['Weidian example',seller],['Converter terminology',tools]]),
 article('oopbuy-total-cost','Oopbuy prices: from item price to total order cost','Build a cost worksheet before choosing a seller or shipment.',[
 ['Record the current item subtotal','Use the listing price for the selected variant and enter the intended quantity. Capture any domestic delivery shown by the agent. A catalog price can be a starting reference while the selected variant has its own price.'],
 ['Estimate the parcel separately','Group items you intend to ship together and enter the destination, gross weight and dimensions in the estimator. If packaging details are unknown, compare two plausible sizes so you can see how sensitive the estimate is.'],
 ['Update before paying','Enter each charge shown at checkout in the currency actually billed. Compare the totals using the same exchange basis and count a discount only once its eligibility has been confirmed on the order.']
 ],[['Official estimator',estimate],['Cost worksheet inputs',tools]]),
 article('oopbuy-jersey-size','How to check jersey sizing before ordering','Use seller measurements and a garment you already own to select a size.',[
 ['Measure a garment that fits','Lay a similar jersey flat without stretching it. Record the width across the chest from the same positions the seller illustrates and measure from the shoulder to the hem if that is how length is defined.'],
 ['Check units and measurement conventions','Compare centimeters with centimeters. A flat garment width and a chest circumference describe different measurements. If the table is ambiguous, ask the seller or agent which convention it uses before choosing a size.'],
 ['Write down the selected option','Save the exact size and color label, plus any customization text. On warehouse receipt, compare the label and request a measurement photo if the fit is uncertain.']
 ],[['Jersey-60 seller listing',seller],['Measurement guide topics',tools]]),
 article('oopbuy-warehouse-returns','Oopbuy warehouse returns and exchanges','Collect evidence and check the current policy before shipping an affected item.',[
 ['Document the issue','Record the order number, selected variant and date of warehouse receipt. Save the relevant QC photograph and explain the mismatch in one sentence, such as a different tag size from the option confirmed in your order.'],
 ['Check seller and platform conditions','Open Oopbuy’s policy and check eligibility, any relevant time limit, exclusions and possible return freight or service fees. Ask support about the specific order if the terms depend on the seller.'],
 ['Wait for a resolution before shipping','If you decide to request an exchange or return, leave the affected item in the warehouse while the request is handled. Check the refunded amount or review the replacement photos when they become available.']
 ],[['Oopbuy return and exchange policy',returns]]),
 article('oopbuy-register','Oopbuy registration and invite codes','Find the official form and understand what the invitation field does.',[
 ['Open the official form','Use the register link on oopbuy.com. If registering by email, use the method displayed by Oopbuy and follow the on-screen verification and password instructions.'],
 ['Review any invitation field','The form labels the invitation code optional. A referral value in a purchase link identifies a referral path. Confirm any associated benefit with Oopbuy using the offer shown for your account.'],
 ['Keep your catalog and order links handy','Once signed in, open a product from CNFansSP and compare the agent result against the original seller link. Login and verification actions belong on the official agent domain.']
 ],[['Oopbuy registration',official+'register'],['Example source detail',sample]]),
];
