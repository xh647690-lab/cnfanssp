export const sources = {
  official: 'https://orientdig.com/',
  help: 'https://orientdig.com/help-center',
  links: 'https://orientdigwithqc.com/link-converter',
  spreadsheet: 'https://spreadsheet-orientdig.com/orientdig-spreadsheet',
  qc: 'https://qc-checker.com/qc-checker/orientdig',
  listing: 'https://www.cnfanssp.com/AllProducts/6667.html'
};

// Ordered newest first. Search intent is based on the linked public results.
export const originalGuides = [
  ['shipping-calculator','OrientDig shipping calculator: compare two parcel quotes','shipping estimate, parcel dimensions and landed cost','help',
   ['Quote the same parcel','Enter the same destination and packed weight for each route. Once the warehouse reports dimensions, add those too. A route that looks cheaper for an estimate can change position after packing if it bills by volumetric weight. Record both the quoted amount and its currency.'],
   ['Work an example','Suppose two quotes are 24 and 30 in the same currency. The first includes no optional packaging and the second includes packaging valued at 4. Compare 28 against 30 after adding that same packaging to the first. Then check whether each quote includes insurance, tracking and the same delivery terms. These figures illustrate the comparison only.'],
   ['Recheck before paying','Add the item subtotal, seller-to-warehouse delivery, carrier quote and any separate charges you can identify. If you change the address, remove a box or combine items, run both quotes again. Use the final parcel screen to confirm what the agent actually charges.']],
  ['qc-photos','OrientDig QC photos: a warehouse inspection checklist','QC photos, measurements and warehouse inspection','qc',
   ['Start with the ordered variant','Open the order details and note the size, color and quantity before looking at the gallery. A photo from another buyer can show how a seller presents the item, but only photos attached to your order show the parcel you are deciding about.'],
   ['Review the images in order','Use the overview to count pieces and match color. Use close-ups for seams, closures, labels and visible damage. If size matters, request a photo with the tape flat across the exact measurement point and both ends visible. For a jersey, chest width laid flat and body length use different endpoints, so specify each separately.'],
   ['Make a decision with evidence','Save the order number and circle the specific area you want the agent to inspect. Ask for another angle first when glare or folds make the photo ambiguous. If there is a confirmed mismatch, raise it while the item is still at the warehouse and check the order’s available remedies.']],
  ['product-link','OrientDig product links: convert a Weidian URL safely','link converter, shop type and item ID','links',
   ['Read the original URL','Open the original seller link and identify the marketplace and item number. In the CNFansSP Jersey-60 example, the directory page ends in 6667.html and the source Weidian URL contains itemID=7632511460. The marketplace number identifies the item the agent should import.'],
   ['Open it in OrientDig','Paste the complete original seller URL into OrientDig’s search box. A direct Weidian route uses /product/?shop_type=weidian&id=7632511460. When a short share link hides the marketplace ID, open it first and compare the final address with the imported result.'],
   ['Double-check before adding to cart','Compare the seller, item name, photos and the specific variant. A converter can carry over a valid ID even when a seller has changed a listing. If the direct route stops loading, retry with the full seller URL. Use the order’s current seller and option details for your purchasing decision.']],
  ['spreadsheet','How to use an OrientDig spreadsheet to shortlist finds','spreadsheet, finds and seller comparisons','spreadsheet',
   ['Start with a short search','Search CNFansSP for a plain product term, then try its category page when the results are too broad. Open two or three plausible listings instead of ranking everything by the first visible price. Keep their original marketplace links in your shortlist.'],
   ['Keep comparable notes','For each candidate record the seller, marketplace ID, variant, date checked, seller price and the evidence for sizing. A catalog entry with a lower base price may represent a different variant. Compare the exact size or configuration in the live agent page for each candidate.'],
   ['Turn the shortlist into one order','Review seller links again when you are ready to order. Remove any dead URLs and candidates whose variants have changed. Open the selected listing in OrientDig and compare the imported item before adding it to the cart. Keep the original link so you can trace the order later.']],
  ['first-order','How to order on OrientDig for the first time','registration, cart and first order','official',
   ['Prepare your source link','Start at the OrientDig registration page. Have the full original marketplace URL and your intended size or color ready before opening the purchasing form. Import the link and confirm that the displayed seller and listing match what you reviewed in the catalog.'],
   ['Review the first payment','Select the exact variant and quantity and review the charges shown for the item and domestic delivery. Save the order number and note which variant you chose. When there is only a remark field, describe the option using the seller’s wording and ask for clarification if the form is ambiguous.'],
   ['Review the parcel separately','When the item reaches the warehouse, inspect its photos before adding it to a parcel. At parcel submission, review packaging, destination and shipping choices. Keep the parcel number separately from the item order number so you can find each record later.']],
  ['size-chart','OrientDig sizing: read a seller size chart before ordering','size chart and variant selection','qc',
   ['Measure a garment you already own','Lay a similar item flat and measure the points shown on the seller’s chart. For a top, note width across the chest, shoulder width and body length. If the chart uses full circumference, compare it with twice the flat width where the garment construction permits.'],
   ['Compare the exact option','Use the chart from the seller listing and check whether different colors or models have separate tables. A letter size can represent different measurements across sellers. Pick the option whose measurements suit the fit you want, and save a copy of the chart with its date.'],
   ['Resolve an unclear chart','Ask the agent to confirm the unit and measurement points before buying. When the product reaches the warehouse, a measurement photo can verify a key dimension if that service is available for your order. Ask for endpoints and the garment laid flat so the result is comparable.']],
  ['tracking','OrientDig tracking: follow an item order and its parcel','warehouse status and parcel tracking','official',
   ['Identify which shipment you mean','A seller sends the item to the warehouse first. The international carrier receives a separate parcel later. Use the item order view to check the seller-to-warehouse leg and the parcel view for international shipping. Write down both references if you are waiting on multiple items.'],
   ['Read the latest event','Check whether the tracking view shows label creation, carrier acceptance or movement. These are different steps. Copy the international parcel number into the carrier link provided with your parcel and compare the time and wording of the latest event.'],
   ['Send a precise question','If a status is overdue according to the service shown on your order, include the order or parcel number, the last scan and its date, and the delivery destination. For a consolidated parcel, specify whether the question is about a missing warehouse item or the dispatched package.']],
  ['returns','OrientDig returns: what to prepare before contacting the agent','returns, refunds and warehouse evidence','help',
   ['Open the exact order','Check whether the item is still in the warehouse and whether the order screen offers a return or exchange. The seller’s conditions and the order stage can affect what is available. Keep an item with a pending issue out of any parcel you are about to submit.'],
   ['Gather a useful evidence set','Save the ordered variant, the seller’s listing reference, the order number and two or three images that show the issue. Describe the mismatch plainly, such as an ordered black item that arrived in blue. If a photo does not show the label clearly, ask for another before escalating.'],
   ['Confirm the terms with the agent','Say whether you are asking for a replacement or refund and ask about deadlines and any return freight. Save the reply and watch for the order status to change. If the parcel has already shipped internationally, consult the support options for that parcel.']],
  ['warehouse','OrientDig warehouse storage: consolidate orders without missing deadlines','storage, warehouse and consolidation','help',
   ['Build a parcel checklist','List each order number, arrival date, visible storage deadline and QC status. If one warehouse item arrives earlier than the others, check its remaining time before waiting for the final seller. Use the expiration date displayed for your order.'],
   ['Decide what belongs together','Group accepted items that can travel on the same available route. A different product type or packaging choice can change the available shipping options. If one item needs more inspection, compare shipping the ready items now with waiting for a single combined parcel.'],
   ['Verify the packed parcel','Compare the packed item count against your checklist. Verify the delivery address, weight, dimensions and optional packaging before payment. Record the parcel number and which order numbers went inside so a later tracking inquiry refers to the right shipment.']],
  ['fees','OrientDig fees: separate the item price from delivery charges','service fees, domestic freight and total cost','help',
   ['Record costs in stages','At the item stage, write down the selected variant’s price and any seller-to-warehouse shipping or service charge shown. At parcel submission, record the international freight quote and packaging or insurance you select. Keep the dates and currency attached to each number.'],
   ['Compare two listings fairly','If one listing costs 80 plus 15 domestic delivery and another costs 92 plus 4, the initial totals are 95 and 96 in the same currency. International parcel quotes can differ after packing. Compare using the option you intend to order and a matching level of carrier service.'],
   ['Reconcile the last screen','Use the amount presented at checkout to confirm which costs are included. For a card payment, check separately what your card provider shows if it converts currency. Keep any destination charges that remain unknown as a separate line in your budget.']]
];

export const originalFaq = [
 ['where-to-start','Where do I start with an OrientDig spreadsheet?','Search by a product term or open a category. Compare a few CNFansSP entries, then open the seller link for the item you want.','spreadsheet'],
 ['search','How do I search for an item?','The search field sends your keyword to CNFansSP. Try a category word such as Jersey when an exact item name returns few results.','spreadsheet'],
 ['photos','Where do the catalog photos and prices come from?','The preview reads them from CNFansSP. The price of the selected variant and checkout charges are shown in OrientDig.','fees'],
 ['categories','Where do category links take me?','Each category opens its corresponding CNFansSP category page. A product card opens that product’s CNFansSP detail page.','spreadsheet'],
 ['ids','Is 6667 the same ID as 7632511460?','6667 identifies the CNFansSP directory page. The related marketplace listing uses the Weidian item ID 7632511460.','product-link'],
 ['short-links','How do I handle a short marketplace link?','Open the short link to find the full seller address. Paste that address into OrientDig and compare the imported listing with the seller page.','product-link'],
 ['register','Where do I register for OrientDig?','Use the Register button to open the official OrientDig signup page. Your order and parcel history are managed there.','first-order'],
 ['marketplaces','Which marketplaces can I import?','OrientDig lists Weidian, Taobao and 1688 among its supported marketplaces. Import the original seller URL and confirm the result.','product-link'],
 ['dead-link','What if an OrientDig product link stops working?','Try importing the original seller link. If the seller page itself is gone, search for another listing and compare the seller and variant before ordering.','product-link'],
 ['variant','How do I choose a variant?','Match the seller’s option name and size chart to the dropdown on the imported listing. Check the selected option again in the cart.','size-chart'],
 ['size','How do I compare size charts?','Measure a similar garment you own and compare the same endpoints using the same unit. Check the chart for the exact seller option.','size-chart'],
 ['order-charge','What should I confirm before item checkout?','Check the seller, variant, quantity, item price and any seller-to-warehouse charge shown on the current order.','fees'],
 ['qc','What are OrientDig QC photos?','They are warehouse inspection images. Use the gallery attached to your order to check its specific color, labels and visible condition.','qc-photos'],
 ['extra-photo','What if a QC photo is unclear?','Ask for a close-up of a specific part or a measurement with visible endpoints. Include the order number and which image is unclear.','qc-photos'],
 ['compare-quotes','How do I compare shipping quotes?','Use the same destination, packed weight, dimensions and packaging choices for each quote. Compare tracking and coverage as well as price.','shipping-calculator'],
 ['volume','Why might parcel dimensions affect cost?','A carrier may use volumetric weight for a bulky parcel. Compare the billed weight and the actual packed dimensions shown for each route.','shipping-calculator'],
 ['combine','Can I combine several orders into one parcel?','Check that the items have reached the warehouse and share an available shipping route. Review the packed item count before paying.','warehouse'],
 ['storage','Where do I check the warehouse deadline?','Use the storage date shown for the specific warehouse item before waiting for other orders to arrive.','warehouse'],
 ['track','Which tracking number should I use?','Use the item order reference for the seller-to-warehouse leg and the parcel tracking number for international shipping.','tracking'],
 ['label','What does label creation tell me?','It indicates a label was generated. Look for carrier acceptance or a later movement scan to see what happened next.','tracking'],
 ['return','What should I send for a return request?','Send the order number, ordered variant, clear evidence and your requested outcome. Ask the agent to confirm conditions and freight.','returns'],
 ['refund','When should I ask about a refund?','If you spot a mismatch in QC, ask about the order’s options while the item is still in the warehouse and before adding it to a parcel.','returns'],
 ['total','What goes into the total landed cost?','Record the selected item cost, domestic delivery, international freight and optional fees. Account separately for any destination charges that apply.','fees'],
 ['split','When should I split items into different parcels?','Compare available routes, storage deadlines and quotes. Splitting can help when one item is delayed or has different carrier restrictions.','warehouse']
];

export const logo = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4811 1024"><path d="M619.015758 0c14.235152 2.56 28.431515 5.507879 42.78303 7.602424 117.100606 17.260606 212.363636 71.873939 284.586667 166.167273-40.067879-29.362424-83.587879-51.781818-132.072728-62.875152-113.726061-25.987879-221.401212-7.602424-321.241212 50.85091-124.082424 72.610909-208.484848 177.648485-238.390303 319.767272-29.556364 140.334545 2.404848 264.727273 113.726061 361.541818 55.738182 48.484848 122.375758 73.231515 195.878788 80.446061 101.003636 9.929697 192.73697-17.221818 280.630303-65.900606-10.938182 9.580606-21.643636 19.432727-32.892122 28.586667-11.869091 9.69697-24.009697 19.161212-36.538181 28.004848-78.312727 55.311515-164.770909 90.414545-259.723637 104.378182-9.541818 1.396364-18.967273 3.568485-28.470303 5.352727h-85.604848c-17.92-3.646061-35.84-7.330909-53.76-10.938182-182.574545-36.732121-313.987879-175.515152-340.441212-359.369697-1.978182-13.808485-4.964848-27.461818-7.486061-41.192727v-55.970909c1.551515-6.206061 3.607273-12.295758 4.499394-18.579394 1.861818-12.955152 2.327273-26.14303 4.654545-39.020606C33.435152 363.364848 98.676364 250.453333 200.145455 158.526061c90.724848-82.269091 196.305455-134.555152 318.448484-151.311516 13.769697-1.900606 27.42303-4.770909 41.115152-7.214545h59.267879zM3250.579394 868.38303c9.774545-46.700606 18.540606-89.444848 27.61697-132.150303 29.323636-138.046061 58.957576-276.014545 87.854545-414.138182 2.947879-14.041212 8.378182-18.695758 22.768485-18.618181 110.312727 0.73697 220.625455-0.853333 330.899394 1.512727 59.112727 1.28 116.557576 13.963636 164.615757 52.48 38.361212 30.758788 56.475152 71.912727 58.802425 120.164848 4.072727 83.859394-9.813333 164.150303-53.566061 236.955152-49.764848 82.850909-126.642424 127.340606-219.035151 146.036364-30.836364 6.244848-63.107879 7.13697-94.72 7.408484-100.964848 0.892121-201.929697 0.310303-302.933334 0.310303h-22.264242z m180.557576-111.825454c5.585455 1.124848 7.68 1.939394 9.774545 1.900606 61.866667-1.008485 123.849697 0.116364 185.483637-3.878788 49.570909-3.180606 89.367273-27.655758 109.34303-74.97697 13.304242-31.534545 24.32-64.504242 31.689697-97.861818 6.128485-27.849697 7.563636-57.173333 7.292121-85.837576-0.54303-61.750303-43.985455-76.295758-85.953939-78.584242-54.613333-2.986667-109.459394-1.745455-164.150303-3.607273-17.570909-0.581818-23.156364 6.361212-26.453334 22.613333-16.252121 80.329697-33.82303 160.349091-50.812121 240.523637-5.507879 26.065455-10.627879 52.208485-16.213333 79.747879z" fill="#F7931E"/><path d="M382.603636 330.550303c69.313939-91.190303 158.409697-150.729697 272.213334-169.658182 163.723636-27.229091 323.995152 62.72 359.602424 235.209697 19.122424 92.664242 0.193939 180.014545-47.90303 260.305455-66.56 111.049697-163.064242 182.729697-291.335758 206.273939-133.779394 24.591515-265.50303-25.444848-333.847273-146.191515-3.684848-6.477576-6.749091-13.265455-11.558788-22.768485 17.144242 12.024242 30.603636 23.311515 45.614546 31.728485 69.275152 38.749091 140.373333 36.38303 211.781818 6.593939 103.020606-42.97697 175.476364-149.449697 174.700606-255.573333-0.814545-114.65697-90.686061-203.597576-205.187879-204.916364-65.435152-0.73697-122.14303 21.333333-174.118788 59.035152zM4655.010909 451.956364h136.649697c21.527273 0 21.876364 0.155152 17.570909 20.48-27.229091 128.387879-53.372121 257.086061-82.424242 385.047272-21.604848 95.107879-84.092121 149.682424-181.643637 154.686061-95.728485 4.887273-191.844848 2.792727-287.767272 3.801212-9.464242 0.116364-12.606061-3.064242-10.123637-13.032727 5.546667-22.30303 10.550303-44.761212 14.584243-67.335758 2.172121-12.25697 7.912727-15.90303 19.975757-15.825454 70.244848 0.465455 140.489697 0.54303 210.695758 0 14.08-0.116364 28.470303-2.133333 42.007273-5.895758 9.658182-2.676364 19.587879-8.22303 26.647272-15.243636 6.477576-6.438788 9.270303-16.562424 13.692122-25.095758-8.067879-1.706667-16.135758-4.732121-24.242425-4.848485-42.78303-0.659394-85.604848-0.232727-128.387879-0.892121-76.101818-1.163636-136.22303-44.528485-154.647272-112.09697-12.450909-45.730909-5.275152-90.530909 11.675151-133.546666 37.701818-95.650909 109.808485-151.001212 209.997576-165.275152 54.458182-7.757576 110.429091-4.809697 165.740606-6.671515 0 0.581818 0 1.202424 0.038788 1.784243z m-69.66303 99.878788c-12.06303 0-24.126061-0.077576-36.227879 0-68.654545 0.387879-112.678788 35.723636-127.495758 102.244848-1.318788 5.85697-2.443636 11.752727-3.568484 17.687273-10.278788 54.031515 2.831515 81.764848 50.695757 90.530909 39.486061 7.253333 80.484848 6.593939 120.86303 8.145454 3.917576 0.155152 10.666667-8.339394 11.907879-13.769697 14.273939-62.913939 27.61697-126.060606 41.503031-189.090909 2.598788-11.752727-1.357576-16.213333-13.187879-15.825454-14.81697 0.504242-29.633939 0.116364-44.450909 0.077576zM2569.774545 869.740606c10.472727-49.726061 20.441212-97.241212 30.526061-144.756364 7.951515-37.430303 16.484848-74.78303 23.854546-112.329697 2.094545-10.589091 3.490909-22.535758 0.581818-32.54303-2.327273-7.990303-10.511515-16.562424-18.269091-20.053333-9.541818-4.305455-21.294545-4.654545-32.155152-4.887273-28.509091-0.620606-57.095758 0.814545-85.56606-0.620606-15.747879-0.814545-20.712727 5.973333-23.583031 19.704242-19.587879 93.672727-39.873939 187.190303-59.306666 280.901819-2.521212 12.06303-7.486061 16.290909-19.743031 16.096969-37.313939-0.659394-74.627879-0.620606-111.90303 0-13.420606 0.193939-18.152727-1.82303-14.739394-17.454545 28.121212-128.73697 55.466667-257.706667 82.424243-386.715152 2.443636-11.713939 7.408485-15.321212 18.618181-15.243636 93.827879 0.426667 187.655758-0.930909 281.406061 1.629091 27.694545 0.73697 56.164848 9.386667 82.346667 19.510303 33.202424 12.8 47.709091 41.115152 50.307878 76.450909 3.568485 48.601212-11.791515 94.215758-20.906666 140.761212-10.705455 54.729697-23.699394 109.032727-34.676364 163.684849-2.521212 12.567273-6.865455 17.726061-20.208485 17.454545-37.85697-0.73697-75.713939-0.232727-113.570909-0.310303-4.266667 0-8.533333-0.659394-15.437576-1.241212zM1923.141818 610.366061h281.832727c-4.499394 21.643636-8.067879 40.688485-12.412121 59.539394-9.192727 40.029091-9.347879 39.990303-50.695757 39.990303-72.41697 0-144.833939-0.232727-217.212122 0.310303-8.649697 0.077576-23.311515 2.715152-24.785454 7.447272-4.38303 14.118788-3.413333 31.030303 11.481212 39.524849 10.97697 6.244848 24.475152 10.472727 37.042424 10.97697 49.803636 2.055758 99.646061 2.404848 149.488485 3.141818 22.962424 0.349091 45.963636 0.038788 72.106667 0.038788-3.335758 17.37697-6.012121 33.163636-9.541818 48.795151-3.452121 15.36-3.10303 36.693333-12.916364 44.06303-10.78303 8.106667-31.301818 4.033939-47.592727 4.03394-61.98303 0.116364-124.004848 1.241212-185.910303-0.930909-45.381818-1.590303-88.940606-12.838788-125.517576-42.356364-29.595152-23.893333-43.946667-55.738182-45.187879-93.090909-2.637576-79.049697 19.471515-149.488485 76.955152-206.041212 41.890909-41.192727 94.138182-65.047273 151.272727-68.848485 84.635152-5.624242 169.774545-3.723636 254.681212-5.003636 8.22303-0.116364 12.218182 2.715152 10.084849 12.024242-5.469091 23.970909-10.627879 48.019394-15.36 72.184242-2.210909 11.287273-9.231515 12.955152-19.122425 12.916364-54.846061-0.271515-109.730909-0.698182-164.538182 0.19394-21.21697 0.349091-42.666667 2.637576-63.495757 6.555151-29.478788 5.546667-48.717576 26.841212-50.65697 54.49697zM2852.848485 546.01697c6.593939-30.603636 11.713939-57.406061 18.65697-83.743031 1.163636-4.460606 9.890909-9.541818 15.398787-9.852121 20.247273-1.202424 40.572121-0.73697 60.858182-0.426666 10.356364 0.155152 15.515152-3.258182 17.726061-14.429091a3172.887273 3172.887273 0 0 1 26.026667-120.242425c1.241212-5.197576 8.339394-12.761212 12.877575-12.877575 43.791515-0.969697 87.621818-0.581818 134.322425-0.581819-4.57697 23.389091-8.727273 45.071515-13.071516 66.676364-4.111515 20.363636-8.494545 40.688485-12.683636 61.013333-3.995152 19.355152-3.374545 20.208485 16.911515 20.286061 31.26303 0.155152 62.564848 0 93.827879 0.077576 5.313939 0 10.627879 0.620606 17.958788 1.08606-6.012121 28.819394-11.054545 56.087273-17.958788 82.889697-1.086061 4.189091-10.550303 8.727273-16.213333 8.843637-33.435152 0.814545-66.947879 1.047273-100.383031 0.116363-13.420606-0.387879-19.781818 3.84-22.419394 17.105455-10.472727 52.014545-21.992727 103.796364-32.504242 155.810909-6.865455 34.133333 6.438788 51.432727 41.115151 53.992727 25.522424 1.900606 51.122424 2.831515 79.515152 4.344243-6.050909 29.013333-11.636364 57.134545-18.113939 85.02303-0.659394 2.909091-6.477576 6.671515-9.852122 6.632727-54.225455-0.54303-109.149091 3.490909-162.482424-3.84-72.184242-9.929697-93.129697-59.190303-81.532121-123.073939 10.938182-60.237576 25.173333-119.854545 37.85697-179.781818 0.892121-4.111515 1.086061-8.378182 1.900606-15.166061h-87.621819zM1316.111515 634.33697c3.723636-18.501818 7.292121-34.909091 10.162424-51.432728 1.396364-8.029091 3.025455-16.601212 1.47394-24.32-1.008485-4.964848-7.447273-8.998788-11.752727-13.110303-0.892121-0.853333-3.180606-0.387879-4.809697-0.387878-18.424242-0.116364-41.541818-6.904242-53.915152 1.706666-11.248485 7.835152-11.558788 32.271515-15.321212 49.687273-18.501818 85.488485-36.732121 171.015758-54.574546 256.659394-2.598788 12.489697-6.94303 18.65697-21.294545 18.230303-37.818182-1.047273-75.675152-0.581818-113.493333-0.232727-11.907879 0.116364-15.088485-3.529697-12.450909-15.747879 27.384242-127.185455 54.419394-254.448485 80.911515-381.827879 3.335758-16.019394 9.037576-22.380606 26.68606-22.070303 71.253333 1.163636 142.584242 0.232727 213.876364 0.659394 16.872727 0.116364 34.055758 1.047273 50.579394 4.227879 47.980606 9.153939 68.305455 37.934545 60.935757 86.30303-4.111515 26.996364-10.084848 53.721212-16.019393 80.407273-0.930909 4.227879-6.012121 10.705455-9.270303 10.78303-43.170909 0.73697-86.341818 0.465455-131.684849 0.465455zM4209.18303 451.956364c-9.231515 43.985455-17.764848 85.139394-26.492121 126.215757-19.432727 91.500606-39.214545 182.923636-58.220606 274.501818-2.831515 13.614545-7.796364 19.161212-22.613333 18.695758-38.94303-1.124848-77.924848-0.698182-116.867879-0.193939-12.916364 0.155152-17.570909-2.676364-14.467879-17.066667 27.539394-127.806061 54.49697-255.728485 81.260606-383.689697 2.792727-13.34303 7.951515-19.2 22.729697-18.850909 43.791515 1.008485 87.621818 0.349091 134.710303 0.349091zM1477.197576 871.020606c10.356364-49.415758 20.014545-95.922424 29.905454-142.351515 18.307879-86.147879 36.926061-172.218182 54.846061-258.443636 2.831515-13.575758 8.145455-19.006061 22.807273-18.618182 38.94303 1.047273 77.924848 0.659394 116.867878 0.193939 13.226667-0.155152 17.260606 3.490909 14.235152 17.454546-27.461818 127.26303-54.49697 254.603636-81.105455 382.021818-3.10303 14.778182-8.494545 20.712727-24.746666 20.208485-43.209697-1.357576-86.49697-0.465455-132.770909-0.465455zM1750.768485 304.09697c-8.300606 38.128485-15.553939 72.727273-23.738182 107.093333-0.853333 3.607273-7.253333 8.339394-11.093333 8.378182-46.429091 0.581818-92.858182 0.387879-142.351515 0.387879 4.072727-20.092121 7.718788-38.477576 11.52-56.824243 3.219394-15.476364 6.012121-31.107879 10.201212-46.312727 1.318788-4.809697 6.555152-12.101818 10.084848-12.140606 47.398788-0.814545 94.836364-0.54303 145.37697-0.54303zM4140.334545 419.995152c-20.867879 0-41.69697-0.271515-62.564848 0.116363-11.170909 0.193939-14.312727-3.335758-11.597576-14.855757 6.787879-28.741818 12.412121-57.755152 18.11394-86.729697 1.978182-10.046061 6.244848-15.049697 17.493333-14.933334 41.153939 0.504242 82.307879 0.387879 123.461818 0.077576 11.752727-0.077576 15.398788 3.258182 12.373333 15.709091-6.865455 28.121212-12.412121 56.630303-17.958787 85.061818-2.249697 11.558788-7.486061 16.523636-20.053334 15.825455-19.704242-1.124848-39.486061-0.310303-59.229091-0.310303z" fill="#F7931E"/><path d="M1185.28 229.313939c-20.053333 5.895758-39.408485 10.084848-57.406061 17.532122-8.41697 3.452121-16.989091 12.024242-20.635151 20.363636-7.13697 16.368485-10.860606 34.249697-17.144243 55.427879-4.421818-15.515152-8.921212-27.539394-11.170909-39.990303-4.421818-24.785455-19.006061-38.012121-43.170909-42.472728-10.123636-1.861818-19.93697-5.236364-34.715151-9.192727 17.648485-6.012121 30.913939-11.326061 44.567272-15.049697 16.407273-4.499394 26.298182-14.351515 30.797576-30.603636 4.227879-15.204848 9.270303-30.17697 14.506667-46.972121 5.701818 19.2 9.580606 37.158788 16.601212 53.837575 3.335758 7.912727 11.597576 16.058182 19.587879 19.277576 18.113939 7.369697 37.430303 11.752727 58.14303 17.92z" fill="#f7e51e"/></svg>';

// Category labels follow the CNFansSP category slugs. Product identifiers stay intact.
export const categoryLabels = {
en:'Shoes|Hoodies / Sweaters|T-Shirts|Jackets|Pants / Shorts|Headwear|Accessories|Jerseys|Electronics|Other',
zh:'鞋类|连帽衫与毛衣|T 恤|夹克|长裤与短裤|帽饰|配饰|球衣|电子产品|其他',
de:'Schuhe|Kapuzenpullover und Pullover|T-Shirts|Jacken|Hosen und Shorts|Kopfbedeckungen|Accessoires|Trikots|Elektronik|Sonstiges',
es:'Calzado|Sudaderas y jerséis|Camisetas|Chaquetas|Pantalones y shorts|Gorras y sombreros|Accesorios|Camisetas deportivas|Electrónica|Otros',
fr:'Chaussures|Sweats à capuche et pulls|T-shirts|Vestes|Pantalons et shorts|Couvre-chefs|Accessoires|Maillots|Électronique|Autres',
it:'Scarpe|Felpe e maglioni|Magliette|Giacche|Pantaloni e shorts|Copricapi|Accessori|Maglie sportive|Elettronica|Altro',
pl:'Buty|Bluzy i swetry|Koszulki|Kurtki|Spodnie i szorty|Nakrycia głowy|Akcesoria|Koszulki sportowe|Elektronika|Inne',
pt:'Calçado|Camisolas e moletons|Camisetas|Casacos|Calças e shorts|Chapéus e bonés|Acessórios|Camisas esportivas|Eletrônicos|Outros',
ro:'Încălțăminte|Hanorace și pulovere|Tricouri|Jachete|Pantaloni și șorturi|Articole pentru cap|Accesorii|Tricouri de sport|Electronice|Altele',
sv:'Skor|Huvtröjor och tröjor|T-shirts|Jackor|Byxor och shorts|Huvudbonader|Accessoarer|Matchtröjor|Elektronik|Övrigt',
nl:'Schoenen|Hoodies en truien|T-shirts|Jassen|Broeken en shorts|Hoofddeksels|Accessoires|Sportshirts|Elektronica|Overig',
da:'Sko|Hættetrøjer og trøjer|T-shirts|Jakker|Bukser og shorts|Hovedbeklædning|Tilbehør|Sportstrøjer|Elektronik|Andet',
fi:'Kengät|Hupparit ja neuleet|T-paidat|Takit|Housut ja shortsit|Päähineet|Asusteet|Pelipaidat|Elektroniikka|Muut',
el:'Παπούτσια|Φούτερ και πουλόβερ|Μπλουζάκια|Μπουφάν|Παντελόνια και σορτς|Καπέλα|Αξεσουάρ|Αθλητικές φανέλες|Ηλεκτρονικά|Άλλα',
cs:'Boty|Mikiny a svetry|Trička|Bundy|Kalhoty a kraťasy|Pokrývky hlavy|Doplňky|Dresy|Elektronika|Ostatní',
hu:'Cipők|Kapucnis felsők és pulóverek|Pólók|Dzsekik|Nadrágok és rövidnadrágok|Fejfedők|Kiegészítők|Sportmezek|Elektronika|Egyéb',
bg:'Обувки|Суитшърти и пуловери|Тениски|Якета|Панталони и шорти|Шапки|Аксесоари|Спортни фланелки|Електроника|Други',
sk:'Topánky|Mikiny a svetre|Tričká|Bundy|Nohavice a šortky|Pokrývky hlavy|Doplnky|Dresy|Elektronika|Ostatné',
hr:'Obuća|Majice s kapuljačom i veste|Majice kratkih rukava|Jakne|Hlače i kratke hlače|Pokrivala za glavu|Dodaci|Dresovi|Elektronika|Ostalo',
sl:'Obutev|Puloverji s kapuco in puloverji|Majice|Jakne|Hlače in kratke hlače|Pokrivala|Dodatki|Dresi|Elektronika|Drugo',
lt:'Avalynė|Džemperiai ir megztiniai|Marškinėliai|Striukės|Kelnės ir šortai|Galvos apdangalai|Aksesuarai|Sportiniai marškinėliai|Elektronika|Kita',
lv:'Apavi|Džemperi un svīteri|T-krekli|Jakas|Bikses un šorti|Galvassegas|Aksesuāri|Sporta krekli|Elektronika|Citi',
et:'Jalatsid|Kapuutsidega pusad ja kampsunid|T-särgid|Joped|Püksid ja lühikesed püksid|Peakatted|Aksessuaarid|Spordisärgid|Elektroonika|Muu',
ga:'Bróga|Geansaithe agus cochaill|T-léinte|Seaicéid|Brístí agus brístí gearra|Ceannbhearta|Oiriúintí|Geansaithe spóirt|Leictreonaic|Eile',
mt:'Żraben|Ġersijiet u flokkijiet bil-barnuża|Flokkijiet|Ġkieket|Qliezet u xorts|Kpiepel|Aċċessorji|Flokkijiet sportivi|Elettronika|Oħrajn',
uk:'Взуття|Худі та светри|Футболки|Куртки|Штани та шорти|Головні убори|Аксесуари|Спортивні футболки|Електроніка|Інше'
};
export const faqZh = [
['如何开始使用 OrientDig 商品目录？','先搜索商品或打开对应分类，比较几个 CNFansSP 条目后，再查看选中商品的卖家链接。'],
['怎样搜索商品？','搜索框会把关键词提交给 CNFansSP。如果商品全名搜不到，可换成 Jersey 等分类关键词。'],
['商品图片和价格来自哪里？','预览从 CNFansSP 读取。所选规格的实际价格和结算费用以 OrientDig 页面为准。'],
['分类和商品链接会跳到哪里？','分类跳到 CNFansSP 的对应分类页，商品卡片跳到该商品在 CNFansSP 上的详情页。'],
['6667 和 7632511460 是同一个编号吗？','6667 是 CNFansSP 目录页编号。对应的微店商品编号是 7632511460。'],
['怎样处理商品短链接？','先打开短链接，找到完整卖家地址。把地址粘贴到 OrientDig，然后核对导入结果。'],
['在哪里注册 OrientDig？','点击注册按钮打开 OrientDig 官网，注册后可在那里管理订单和包裹。'],
['可导入哪些平台的商品？','OrientDig 支持微店、淘宝、1688 等平台。请导入原始卖家链接并核对结果。'],
['OrientDig 购买链接失效怎么办？','尝试重新导入卖家原始链接。如果原商品已下架，找另一条有效链接，重新核对卖家和规格。'],
['如何选择商品规格？','把卖家描述和尺码表与导入页的选项核对，下单前再检查一次购物车中的规格。'],
['怎样比较尺码表？','测量一件自己穿着合适的同类衣服，在相同单位下比较同一测量位置，并确认尺码表对应选定款式。'],
['支付商品订单前要核对哪些内容？','检查卖家、规格、数量、商品价和页面显示的卖家至仓库运费。'],
['什么是 OrientDig QC 照片？','这是仓库验货照片。打开自己订单的相册，检查颜色、款式、标签和可见状态。'],
['验货照片看不清怎么办？','附上订单号，指出哪张照片和哪个位置看不清，并说明需要特写还是带尺测量图。'],
['怎样比较两条线路的运费？','使用同一个地址、打包重量、尺寸及包装选项报价，同时比较追踪和保障范围。'],
['为什么包裹尺寸会影响运费？','部分承运商可能按体积重计费。对比各线路显示的计费重量和实际包裹尺寸。'],
['能合并多个订单一起寄吗？','先确认商品已经入仓并可走同一条线路。付款前对照订单清单检查打包件数。'],
['在哪里查看仓储到期日？','以每件仓库商品页面显示的截止日期为准。等其他订单时，先检查最早入仓的那件。'],
['查询物流该用哪个号码？','卖家到仓库看商品订单记录，国际物流看包裹追踪号。'],
['物流显示生成面单是什么意思？','这只表示生成了标签。查看后续是否有承运商揽收或运输扫描。'],
['申请退货需要提供什么？','提供订单号、购买规格、问题照片和希望得到的处理结果，并请客服确认条件和运费。'],
['什么时候咨询退款合适？','如果验货发现不符，在商品还在仓库、尚未加入待寄包裹时联系代购客服。'],
['到手总成本包括什么？','记下规格售价、国内运费、国际运费和选用的额外服务费，适用的目的地费用另列。'],
['什么情况下应该拆包寄？','比较线路限制、各件商品的仓储期限和不同方案的运费。一件延误或线路要求不同时可以考虑拆分。']
];
export const guidesZh = [
['OrientDig 运费计算器：怎么比较两条包裹线路','运费估算、包裹尺寸与到手成本',['按同一个包裹报价','使用相同的目的地和打包重量。拿到仓库的长宽高后也要填进去。按体积重计费时，打包前看似便宜的线路，最终未必更便宜。记录报价和币种。'],['用一组数字比较','假设同币种两条线路分别报价 24 和 30。前者不含价值 4 的包装，后者已含。换成相同包装后再比较 28 和 30，并检查保险、物流追踪和配送条款。这组数字仅用于说明计算方法。'],['付款前重算','列出商品金额、卖家至仓库运费、国际运费以及已知的单列费用。换地址、拆盒或合包后应重新报价，以最终包裹页面显示的收费为准。']],
['OrientDig QC 照片：仓库验货清单','验货照片、尺寸与仓库检查',['先确认下单规格','查看订单记录中的颜色、尺码和件数再看照片。其他买家的照片可以参考卖家展示方式，自己订单的仓库照片才对应准备发走的这件商品。'],['按顺序检查照片','先看全图核对数量和颜色，再看缝线、扣件、标签和可见破损。如需量尺寸，请仓库放平商品和软尺，让测量两端同框。球衣的平铺胸宽和衣长需要分别写清测量起止点。'],['用证据决定下一步','保存订单号，在照片中圈出希望检查的区域。反光或褶皱遮挡时先补拍。如果确认规格不符，趁商品还在仓库时提出问题，并查看该订单可用的处理方式。']],
['OrientDig 商品链接：怎样正确导入微店商品','链接转换、渠道参数和商品编号',['读懂原始链接','打开卖家原始商品页，确认平台和商品编号。CNFansSP 的 Jersey-60 页面是 6667.html，原始微店链接包含 itemID=7632511460。代购导入要使用微店商品编号。'],['用 OrientDig 导入','将完整原始链接粘贴到 OrientDig 搜索框。微店直达链接使用 /product/?shop_type=weidian&id=7632511460。短链接没有显示编号时，先打开它再检查跳转后的地址。'],['加购前核对一次','比对卖家、名称、图片和具体规格。卖家可能会修改同一个商品页，即使编号正确也要检查。直达链接打不开时，用完整原始地址重新导入。']],
['怎样用 OrientDig 商品目录筛选商品','使用目录、筛选商品与比较卖家',['用短关键词起步','先在 CNFansSP 搜索普通商品名。结果太多时打开对应分类。优先比较两三个合适的条目，把原始卖家链接一起保存。'],['用同一套字段比较','记下卖家、市场商品编号、选项、查看日期、标价和尺码依据。低起售价可能对应另一种规格，比较时以你打算购买的实际选项为准。'],['下单前再次确认','准备购买时重新打开原始链接，移除已失效或规格改变的候选。用 OrientDig 打开选中的商品，核对结果后加购。保留原链接，以后可追溯订单。']],
['第一次怎样在 OrientDig 下单','注册、购物车和首次下单',['准备原始链接','在 OrientDig 注册后，准备好完整卖家链接，以及想要的颜色或尺码。导入后先确认卖家和商品与目录中查看的一致。'],['检查第一次付款','选定规格和数量，检查商品金额和国内运费。保存订单编号。只有备注栏时，照抄卖家选项名称描述需求；描述有歧义先问客服。'],['单独核对国际包裹','商品入仓后先看验货照片。提交包裹时检查包装、目的地和线路。分别保存包裹号与商品订单号，方便后续查询。']],
['OrientDig 尺码怎么选：下单前读懂卖家尺码表','尺码表与规格选择',['先量自己合身的衣服','将类似衣物平铺，按卖家尺码表的测量点量取。上衣常用胸宽、肩宽和衣长。如果表里写的是整圈胸围，而款式允许换算，可用平铺胸宽乘二对比。'],['比较实际选项','按卖家商品页对应版本的尺码表查找。同一个字母尺码在不同卖家处可能尺寸不同。保存尺码表及日期，按想要的松紧程度选择。'],['不清楚时补确认','下单前询问尺寸单位和测量起止位置。商品到仓后，可在该订单支持的情况下请仓库补拍带尺照片，明确商品平铺、软尺两端可见。']],
['OrientDig 物流查询：商品订单和国际包裹怎么跟踪','仓库状态与包裹物流',['区分两段运输','卖家先将商品发到仓库，国际承运商之后才接收包裹。国内段看商品订单，跨境段看包裹记录。多个订单一起寄时，两种编号都记下来。'],['看最新物流事件','生成面单、承运商揽收和运输中是三个不同阶段。用包裹记录给出的国际单号在承运商页面核对最新一次扫描的时间和状态。'],['把问题说具体','若记录超过订单所示的预计时限，向客服提供订单号或包裹号、最后扫描时间和目的地。合包时说明是在等某件入仓商品，还是查询已寄出的整包。']],
['OrientDig 退货：联系客服前准备什么','退货、退款和仓库证据',['打开对应订单','确认商品是否仍在仓库，订单里有没有退货或换货入口。处理方式会受卖家条款及订单阶段影响。问题尚未解决前先别把这件加入待发包裹。'],['准备能说明问题的材料','保存购买规格、卖家商品链接、订单号及两三张清楚的图片。直说差异，例如下单为黑色却收到蓝色。标签不清晰时先请仓库补拍。'],['向客服确认条款','写清要换货还是退款，并确认截止时间和退货运费。保存客服回复，查看订单状态是否更新。如果包裹已经寄往国外，查看该包裹的售后选项。']],
['OrientDig 仓储：如何合包并避免超期','仓储、入仓与合包',['建立包裹清单','记下每个订单号、入仓日、仓储到期日和验货状态。先到的一件商品可能最早到期，等待最后一位卖家前先查具体订单的期限。'],['决定哪些商品放一起','选择已经确认验货、且可走同一条线路的商品。商品类型和包装可能影响线路。如果一件仍在复验，比较先发已就绪商品与等齐合包两种方案。'],['确认实际打包信息','对照清单核验件数，并检查地址、重量、尺寸和包装服务。保存包裹号和其中的订单号，后续查询时能定位到正确的包裹。']],
['OrientDig 费用：如何计算商品价和运费','服务费、国内运费与总成本',['分阶段记账','下单时记录所选规格的价格、卖家到仓库的运费及显示的服务费用。提交包裹时，再记跨境运费和选用的包装或保险。每个金额附上币种和查看日期。'],['在相同条件下比较','同币种的两个商品分别是 80 加 15 国内运费、92 加 4 国内运费，则第一阶段合计为 95 和 96。打包后的国际报价可能不同，应按打算购买的规格和相近的物流服务比较。'],['以最终结算为准','在付款页核对已包含的项目。使用银行卡且涉及换汇时，另看发卡方显示的金额或费率。尚不确定的目的地费用可以单列预算。']]
];

export const faqLabels = {
  en:'FAQ',zh:'常见问题',de:'Häufige Fragen',es:'Preguntas frecuentes',fr:'Questions fréquentes',
  it:'Domande frequenti',pl:'Częste pytania',pt:'Perguntas frequentes',ro:'Întrebări frecvente',
  sv:'Vanliga frågor',nl:'Veelgestelde vragen',da:'Ofte stillede spørgsmål',fi:'Usein kysytyt kysymykset',
  el:'Συχνές ερωτήσεις',cs:'Časté dotazy',hu:'Gyakori kérdések',bg:'Често задавани въпроси',
  sk:'Časté otázky',hr:'Česta pitanja',sl:'Pogosta vprašanja',lt:'Dažni klausimai',lv:'Biežākie jautājumi',
  et:'Korduma kippuvad küsimused',ga:'Ceisteanna coitianta',mt:'Mistoqsijiet komuni',uk:'Поширені запитання'
};

// One translation per FAQ title/answer and guide title/summary/section text, keyed by route slug.
export const editorialTranslations = {
  "de": {
    "faq": {
      "where-to-start": [
        "Wie fange ich mit einer OrientDig-Produktliste an?",
        "Suche nach einem Produktbegriff oder öffne eine Kategorie. Vergleiche einige CNFansSP-Einträge und öffne dann den Händlerlink des gewünschten Artikels."
      ],
      "search": [
        "Wie suche ich nach einem Artikel?",
        "Das Suchfeld leitet dein Stichwort an CNFansSP weiter. Liefert der genaue Artikelname wenige Treffer, probiere einen Kategoriebegriff wie Jersey."
      ],
      "photos": [
        "Woher stammen die Katalogbilder und Preise?",
        "Die Vorschau liest sie von CNFansSP ein. Den Preis der ausgewählten Variante und die Kosten beim Bezahlen zeigt OrientDig an."
      ],
      "categories": [
        "Wohin führen die Kategorielinks?",
        "Jede Kategorie öffnet die passende CNFansSP-Kategorieseite. Eine Produktkarte öffnet die Detailseite des Artikels bei CNFansSP."
      ],
      "ids": [
        "Sind 6667 und 7632511460 dieselbe ID?",
        "6667 bezeichnet die CNFansSP-Verzeichnisseite. Das zugehörige Marktplatzangebot verwendet die Weidian-Artikelnummer 7632511460."
      ],
      "short-links": [
        "Was mache ich mit einem Kurzlink eines Marktplatzes?",
        "Öffne den Kurzlink, um die vollständige Händleradresse zu erhalten. Füge sie in OrientDig ein und vergleiche das importierte Angebot mit der Händlerseite."
      ],
      "register": [
        "Wo registriere ich mich bei OrientDig?",
        "Über die Schaltfläche zur Registrierung gelangst du zur offiziellen Anmeldeseite von OrientDig. Dort verwaltest du deinen Bestell- und Paketverlauf."
      ],
      "marketplaces": [
        "Welche Marktplätze kann ich importieren?",
        "OrientDig nennt unter anderem Weidian, Taobao und 1688. Importiere die ursprüngliche Händleradresse und prüfe das Ergebnis."
      ],
      "dead-link": [
        "Was tun, wenn ein OrientDig-Produktlink nicht mehr funktioniert?",
        "Versuche, den ursprünglichen Händlerlink zu importieren. Ist die Händlerseite nicht mehr verfügbar, suche ein anderes Angebot und vergleiche Händler und Variante, bevor du bestellst."
      ],
      "variant": [
        "Wie wähle ich eine Variante aus?",
        "Gleiche die Bezeichnung und Größentabelle des Händlers mit der Auswahlliste des importierten Angebots ab. Kontrolliere die Variante anschließend im Warenkorb."
      ],
      "size": [
        "Wie vergleiche ich Größentabellen?",
        "Miss ein vergleichbares Kleidungsstück und vergleiche dieselben Messpunkte in derselben Einheit. Achte auf die Größentabelle der gewünschten Händlervariante."
      ],
      "order-charge": [
        "Was prüfe ich vor dem Bezahlen eines Artikels?",
        "Prüfe Händler, Variante, Menge, Artikelpreis und etwaige Versandkosten vom Händler zum Lager, die für die aktuelle Bestellung angezeigt werden."
      ],
      "qc": [
        "Was sind QC-Fotos bei OrientDig?",
        "Es sind Bilder aus der Lagerprüfung. Im Album deiner Bestellung kannst du Farbe, Etiketten und sichtbaren Zustand des Artikels prüfen."
      ],
      "extra-photo": [
        "Was tun, wenn ein QC-Foto unklar ist?",
        "Bitte um eine Nahaufnahme des betreffenden Bereichs oder um ein Messfoto mit sichtbaren Messpunkten. Nenne die Bestellnummer und das betreffende Foto."
      ],
      "compare-quotes": [
        "Wie vergleiche ich Versandangebote?",
        "Verwende für jedes Angebot dasselbe Ziel, Paketgewicht, dieselben Maße und dieselbe Verpackung. Vergleiche neben dem Preis auch Sendungsverfolgung und Schutz."
      ],
      "volume": [
        "Warum beeinflussen Paketmaße den Preis?",
        "Bei großen Paketen kann der Versanddienst nach Volumengewicht abrechnen. Vergleiche das berechnete Gewicht mit den tatsächlichen Paketmaßen für die jeweilige Route."
      ],
      "combine": [
        "Kann ich mehrere Bestellungen zu einem Paket zusammenfassen?",
        "Prüfe, ob alle Artikel im Lager angekommen sind und über dieselbe verfügbare Route versandt werden können. Kontrolliere vor dem Bezahlen die Anzahl der verpackten Artikel."
      ],
      "storage": [
        "Wo prüfe ich die Lagerfrist?",
        "Achte auf die beim jeweiligen Lagerartikel angezeigte Frist, bevor du auf weitere Bestellungen wartest."
      ],
      "track": [
        "Welche Sendungsnummer soll ich verwenden?",
        "Nutze für den Weg vom Händler zum Lager die Bestellreferenz und für den internationalen Versand die Sendungsnummer des Pakets."
      ],
      "label": [
        "Was bedeutet die Erstellung eines Versandetiketts?",
        "Das Etikett wurde angelegt. Suche nach der Übernahme durch den Versanddienst oder einem späteren Scan, um den nächsten Schritt zu erkennen."
      ],
      "return": [
        "Was soll ich bei einer Rückgabeanfrage angeben?",
        "Sende Bestellnummer, bestellte Variante, klare Nachweise und die gewünschte Lösung. Lass Bedingungen und Rücksendekosten vom Agenten bestätigen."
      ],
      "refund": [
        "Wann sollte ich nach einer Erstattung fragen?",
        "Entdeckst du bei der Lagerprüfung eine Abweichung, erkundige dich nach den Möglichkeiten, solange der Artikel im Lager ist und bevor du ihn einem Paket hinzufügst."
      ],
      "total": [
        "Was zählt zu den Gesamtkosten bis zur Ankunft?",
        "Notiere Artikelpreis, Inlandsversand, internationalen Versand und optionale Gebühren. Führe etwaige Kosten im Zielland gesondert auf."
      ],
      "split": [
        "Wann sollte ich Artikel auf mehrere Pakete aufteilen?",
        "Vergleiche verfügbare Routen, Lagerfristen und Angebote. Eine Aufteilung kann helfen, wenn sich ein Artikel verspätet oder andere Versandbeschränkungen gelten."
      ]
    },
    "guides": {
      "shipping-calculator": [
        "OrientDig-Versandrechner: Zwei Paketangebote vergleichen",
        "Versandschätzung, Paketmaße und Gesamtkosten",
        [
          "Dasselbe Paket berechnen",
          "Gib für jede Route dasselbe Ziel und dasselbe verpackte Gewicht ein. Ergänze die Maße, sobald das Lager sie meldet. Rechnet eine Route nach Volumengewicht ab, kann sich die Reihenfolge nach dem Verpacken ändern. Notiere jeweils Betrag und Währung."
        ],
        [
          "Ein Rechenbeispiel",
          "Zwei Angebote lauten in derselben Währung auf 24 und 30. Das erste enthält keine optionale Verpackung, das zweite enthält Verpackung für 4. Mit gleichwertiger Verpackung vergleichst du also 28 mit 30. Prüfe anschließend Versicherung, Sendungsverfolgung und Lieferbedingungen. Die Zahlen dienen nur als Beispiel."
        ],
        [
          "Vor der Zahlung nachrechnen",
          "Addiere Artikelbetrag, Versand zum Lager, Angebot des Versanddienstes und erkennbare Zusatzkosten. Berechne beide Angebote neu, wenn du die Adresse änderst, eine Schachtel entfernst oder Artikel zusammenfasst. Den tatsächlich berechneten Betrag zeigt die letzte Paketübersicht an."
        ]
      ],
      "qc-photos": [
        "QC-Fotos bei OrientDig: Checkliste für die Lagerprüfung",
        "QC-Fotos, Maße und Lagerprüfung",
        [
          "Mit der bestellten Variante beginnen",
          "Öffne die Bestelldetails und notiere Größe, Farbe und Menge, bevor du die Galerie ansiehst. Fotos anderer Käufer zeigen, wie ein Händler den Artikel präsentiert. Welche Ware tatsächlich für dich bereitliegt, zeigen die Fotos deiner Bestellung."
        ],
        [
          "Bilder der Reihe nach prüfen",
          "Nutze die Übersicht für Stückzahl und Farbe. Kontrolliere auf Nahaufnahmen Nähte, Verschlüsse, Etiketten und sichtbare Schäden. Bitte bei wichtigen Maßen um ein Foto mit flach anliegendem Maßband, auf dem beide Messpunkte erkennbar sind. Gib bei einem Trikot Brustbreite und Körperlänge mit ihren jeweiligen Messpunkten gesondert an."
        ],
        [
          "Anhand von Nachweisen entscheiden",
          "Speichere die Bestellnummer und markiere den zu prüfenden Bereich. Bitte bei Spiegelungen oder Falten zunächst um einen anderen Winkel. Melde eine bestätigte Abweichung, solange der Artikel noch im Lager ist, und prüfe die für deine Bestellung verfügbaren Lösungen."
        ]
      ],
      "product-link": [
        "OrientDig-Produktlinks: Eine Weidian-Adresse sicher umwandeln",
        "Linkumwandlung, Marktplatztyp und Artikelnummer",
        [
          "Die ursprüngliche Adresse lesen",
          "Öffne den ursprünglichen Händlerlink und ermittle Marktplatz und Artikelnummer. Beim CNFansSP-Beispiel Jersey-60 endet die Verzeichnisseite auf 6667.html, die Weidian-Adresse enthält itemID=7632511460. Diese Marktplatznummer identifiziert den Artikel für den Import."
        ],
        [
          "Den Link in OrientDig öffnen",
          "Füge die vollständige ursprüngliche Händleradresse in das OrientDig-Suchfeld ein. Eine direkte Weidian-Adresse lautet /product/?shop_type=weidian&id=7632511460. Ist die Marktplatznummer in einem Kurzlink verborgen, öffne ihn zuerst und vergleiche die endgültige Adresse mit dem importierten Ergebnis."
        ],
        [
          "Vor dem Hinzufügen zum Warenkorb kontrollieren",
          "Vergleiche Händler, Produktname, Fotos und konkrete Variante. Eine gültige ID kann gleich bleiben, obwohl der Händler das Angebot geändert hat. Ist der direkte Link nicht verfügbar, versuche es mit der vollständigen Händleradresse. Richte deine Kaufentscheidung nach den aktuellen Angaben zu Händler und Variante."
        ]
      ],
      "spreadsheet": [
        "Eine OrientDig-Produktliste für eine Vorauswahl nutzen",
        "Produktlisten, Fundstücke und Händlervergleich",
        [
          "Mit einer kurzen Suche anfangen",
          "Suche bei CNFansSP zunächst nach einem einfachen Produktbegriff. Sind die Treffer zu breit, verwende die Kategorieseite. Öffne zwei oder drei passende Angebote, bevor du nach sichtbarem Preis sortierst. Speichere ihre ursprünglichen Marktplatzlinks."
        ],
        [
          "Einheitliche Notizen anlegen",
          "Notiere für jedes Angebot Händler, Marktplatz-ID, Variante, Prüfdatum, Preis und Größenangaben. Ein geringerer Einstiegspreis kann zu einer anderen Variante gehören. Vergleiche die genaue Größe oder Ausführung jeweils auf der aktuellen OrientDig-Seite."
        ],
        [
          "Aus der Auswahl eine Bestellung machen",
          "Prüfe die Händlerlinks erneut, wenn du bestellen möchtest. Entferne nicht mehr verfügbare Angebote und geänderte Varianten. Öffne das ausgewählte Angebot in OrientDig und prüfe den importierten Artikel vor dem Hinzufügen zum Warenkorb. Bewahre den ursprünglichen Link für spätere Rückfragen auf."
        ]
      ],
      "first-order": [
        "So bestellst du zum ersten Mal bei OrientDig",
        "Registrierung, Warenkorb und erste Bestellung",
        [
          "Den ursprünglichen Link bereithalten",
          "Beginne mit der Registrierung bei OrientDig. Halte die vollständige Marktplatzadresse und die gewünschte Größe oder Farbe für das Bestellformular bereit. Importiere den Link und prüfe, ob Händler und Angebot mit deiner Katalogauswahl übereinstimmen."
        ],
        [
          "Die erste Zahlung prüfen",
          "Wähle konkrete Variante und Menge. Prüfe Artikelpreis und Inlandsversand. Speichere Bestellnummer und gewählte Variante. Gibt es nur ein Bemerkungsfeld, übernimm die Bezeichnung des Händlers und frage nach, wenn das Formular unklar bleibt."
        ],
        [
          "Das Paket separat prüfen",
          "Sieh dir nach der Ankunft im Lager die Fotos an, bevor du den Artikel einem Paket hinzufügst. Prüfe beim Einreichen Verpackung, Ziel und Versandoptionen. Bewahre Paketnummer und Artikelbestellnummer getrennt auf."
        ]
      ],
      "size-chart": [
        "Größen bei OrientDig: Die Größentabelle des Händlers lesen",
        "Größentabelle und Variantenwahl",
        [
          "Ein vorhandenes Kleidungsstück messen",
          "Lege ein ähnliches Kleidungsstück flach hin und miss an den Punkten aus der Größentabelle. Bei einem Oberteil sind das etwa Brustbreite, Schulterbreite und Körperlänge. Gibt die Tabelle den vollen Umfang an, vergleiche ihn mit der doppelten flach gemessenen Breite, wenn der Schnitt das erlaubt."
        ],
        [
          "Die konkrete Option vergleichen",
          "Verwende die Tabelle des Händlerangebots und prüfe, ob Farben oder Modelle eigene Tabellen haben. Dieselbe Buchstabengröße kann je nach Händler andere Maße haben. Wähle die Maße für deine gewünschte Passform und speichere eine datierte Kopie der Tabelle."
        ],
        [
          "Eine unklare Tabelle klären",
          "Lass Einheit und Messpunkte vor dem Kauf durch den Agenten bestätigen. Ein Messfoto im Lager kann ein wichtiges Maß überprüfen, wenn der Dienst für deine Bestellung verfügbar ist. Bitte um ein flach liegendes Kleidungsstück und sichtbare Messpunkte."
        ]
      ],
      "tracking": [
        "Sendungsverfolgung bei OrientDig: Bestellung und Paket verfolgen",
        "Lagerstatus und Paketverfolgung",
        [
          "Die betreffende Sendung bestimmen",
          "Der Händler schickt den Artikel zunächst ins Lager. Der internationale Versanddienst erhält später ein eigenes Paket. Nutze für den Schritt zum Lager die Bestellansicht und für den internationalen Versand die Paketansicht. Notiere bei mehreren Artikeln beide Referenzen."
        ],
        [
          "Das letzte Ereignis lesen",
          "Prüfe, ob die Verfolgung Etiketterstellung, Übernahme durch den Versanddienst oder Weitertransport meldet. Gib die internationale Paketnummer über den bereitgestellten Link beim Versanddienst ein und vergleiche Uhrzeit und Wortlaut des letzten Ereignisses."
        ],
        [
          "Eine konkrete Frage stellen",
          "Wurde die laut Bestellung angegebene Dauer überschritten, nenne Bestell- oder Paketnummer, Datum des letzten Scans und Zustellziel. Gib bei einem Sammelpaket an, ob es um einen fehlenden Lagerartikel oder das verschickte Paket geht."
        ]
      ],
      "returns": [
        "Rückgaben bei OrientDig: Vorbereitung für die Kontaktaufnahme",
        "Rückgaben, Erstattungen und Nachweise aus dem Lager",
        [
          "Die betreffende Bestellung öffnen",
          "Prüfe, ob der Artikel noch im Lager liegt und ob die Bestellansicht Rückgabe oder Umtausch anbietet. Händlerbedingungen und Bestellstatus können die Optionen beeinflussen. Lass einen Artikel mit offenem Problem aus dem nächsten Paket heraus."
        ],
        [
          "Brauchbare Nachweise sammeln",
          "Speichere bestellte Variante, Händlerreferenz, Bestellnummer und zwei oder drei aussagekräftige Fotos. Beschreibe die Abweichung klar, etwa wenn ein schwarz bestellter Artikel blau ankam. Bitte bei unleserlichem Etikett erst um ein weiteres Foto."
        ],
        [
          "Die Bedingungen bestätigen lassen",
          "Sage, ob du Ersatz oder eine Erstattung möchtest, und frage nach Fristen und Rücksendekosten. Speichere die Antwort und prüfe den Bestellstatus. Wurde das Paket bereits international versandt, nutze die Beratungsoptionen für dieses Paket."
        ]
      ],
      "warehouse": [
        "Lagerung bei OrientDig: Bestellungen fristgerecht zusammenfassen",
        "Lagerung und Paketkonsolidierung",
        [
          "Eine Paketcheckliste erstellen",
          "Notiere Bestellnummer, Ankunftsdatum, angezeigte Lagerfrist und Prüfstatus. Trifft ein Artikel früher ein, prüfe seine verbleibende Lagerzeit, bevor du auf den letzten Händler wartest. Maßgeblich ist das Ablaufdatum in deiner Bestellung."
        ],
        [
          "Entscheiden, was zusammenpasst",
          "Gruppiere geprüfte Artikel, die über dieselbe verfügbare Route verschickt werden können. Produkttyp und Verpackung können die Versandoptionen ändern. Benötigt ein Artikel weitere Prüfungen, vergleiche einen sofortigen Versand der fertigen Artikel mit einem späteren gemeinsamen Paket."
        ],
        [
          "Das verpackte Paket prüfen",
          "Gleiche die Stückzahl mit deiner Checkliste ab. Prüfe vor der Zahlung Lieferanschrift, Gewicht, Maße und optionale Verpackung. Notiere Paketnummer und enthaltene Bestellnummern, damit spätere Nachfragen zur richtigen Sendung führen."
        ]
      ],
      "fees": [
        "Kosten bei OrientDig: Artikel- und Versandpreis getrennt erfassen",
        "Servicegebühren, Inlandsversand und Gesamtkosten",
        [
          "Kosten nach Bestellschritt erfassen",
          "Notiere bei der Artikelbestellung den Preis der gewählten Variante und angezeigte Versand- oder Servicekosten bis zum Lager. Erfasse in der Paketansicht internationalen Versand, Verpackung und Versicherung. Halte Datum und Währung bei jedem Betrag fest."
        ],
        [
          "Zwei Angebote vergleichbar machen",
          "Kostet ein Angebot 80 plus 15 Inlandsversand und ein anderes 92 plus 4, ergeben sich zunächst 95 und 96 in derselben Währung. Internationale Versandkosten können sich nach dem Verpacken unterscheiden. Vergleiche die konkrete Variante und eine gleichwertige Versandleistung."
        ],
        [
          "Die letzte Übersicht abgleichen",
          "Kontrolliere anhand des Zahlbetrags, welche Kosten enthalten sind. Prüfe bei Kartenzahlung zusätzlich die Angaben des Kartenanbieters zur Währungsumrechnung. Noch unbekannte Kosten im Zielland bleiben ein eigener Posten in deiner Kalkulation."
        ]
      ]
    }
  },
  "es": {
    "faq": {
      "where-to-start": [
        "¿Cómo empiezo a usar una hoja de productos de OrientDig?",
        "Busca un producto o abre una categoría. Compara varias fichas de CNFansSP y abre el enlace del vendedor del artículo que te interese."
      ],
      "search": [
        "¿Cómo busco un artículo?",
        "El buscador envía tu término a CNFansSP. Si el nombre exacto da pocos resultados, prueba con una palabra de categoría como Jersey."
      ],
      "photos": [
        "¿De dónde proceden las fotos y los precios del catálogo?",
        "La vista previa los obtiene de CNFansSP. OrientDig muestra el precio de la variante seleccionada y los cargos al pagar."
      ],
      "categories": [
        "¿Adónde llevan los enlaces de las categorías?",
        "Cada categoría abre su página correspondiente en CNFansSP. La ficha del producto abre su página de detalles en CNFansSP."
      ],
      "ids": [
        "¿Son 6667 y 7632511460 el mismo identificador?",
        "6667 identifica la página del directorio de CNFansSP. El anuncio correspondiente de Weidian usa el identificador de artículo 7632511460."
      ],
      "short-links": [
        "¿Qué hago con un enlace corto de un mercado?",
        "Ábrelo para obtener la dirección completa del vendedor. Pégala en OrientDig y compara el anuncio importado con la página del vendedor."
      ],
      "register": [
        "¿Dónde me registro en OrientDig?",
        "El botón de registro abre la página oficial de OrientDig. Allí puedes gestionar el historial de tus pedidos y paquetes."
      ],
      "marketplaces": [
        "¿De qué mercados se pueden importar artículos?",
        "OrientDig indica que admite Weidian, Taobao y 1688, entre otros. Importa el enlace original del vendedor y comprueba el resultado."
      ],
      "dead-link": [
        "¿Qué hago si un enlace de producto de OrientDig deja de funcionar?",
        "Intenta importar el enlace original del vendedor. Si el anuncio se retiró, busca otro y comprueba el vendedor y la variante antes de pedir."
      ],
      "variant": [
        "¿Cómo elijo una variante?",
        "Compara el nombre de la opción y la tabla de tallas del vendedor con el menú del anuncio importado. Revisa la opción elegida en el carrito."
      ],
      "size": [
        "¿Cómo comparo las tablas de tallas?",
        "Mide una prenda parecida que ya tengas y compara los mismos puntos y unidades. Consulta la tabla de la variante exacta del vendedor."
      ],
      "order-charge": [
        "¿Qué compruebo antes de pagar el artículo?",
        "Revisa el vendedor, la variante, la cantidad, el precio y cualquier cargo de envío desde el vendedor al almacén que figure en el pedido."
      ],
      "qc": [
        "¿Qué son las fotos QC de OrientDig?",
        "Son fotos de la inspección en el almacén. Consulta la galería de tu pedido para comprobar el color, las etiquetas y el estado visible."
      ],
      "extra-photo": [
        "¿Qué hago si una foto QC no se ve bien?",
        "Pide un primer plano de la zona o una foto de la medición con ambos extremos visibles. Indica el número de pedido y la imagen en cuestión."
      ],
      "compare-quotes": [
        "¿Cómo comparo presupuestos de envío?",
        "Usa el mismo destino, peso del paquete, dimensiones y embalaje. Compara el seguimiento y la cobertura además del precio."
      ],
      "volume": [
        "¿Por qué influyen las dimensiones en el precio?",
        "Un transportista puede cobrar por peso volumétrico si el paquete es grande. Compara el peso facturado y las dimensiones reales en cada ruta."
      ],
      "combine": [
        "¿Puedo juntar varios pedidos en un paquete?",
        "Comprueba que hayan llegado al almacén y que exista una ruta común. Revisa cuántos artículos se han embalado antes de pagar."
      ],
      "storage": [
        "¿Dónde consulto el plazo de almacenamiento?",
        "Consulta la fecha de almacenamiento indicada para ese artículo en el almacén antes de esperar a que lleguen otros pedidos."
      ],
      "track": [
        "¿Qué número de seguimiento debo usar?",
        "Usa la referencia del pedido para el trayecto del vendedor al almacén y el número de seguimiento del paquete para el envío internacional."
      ],
      "label": [
        "¿Qué significa que se ha creado la etiqueta?",
        "Significa que se generó una etiqueta. Busca un registro posterior de recogida por el transportista o de movimiento del paquete."
      ],
      "return": [
        "¿Qué datos envío para pedir una devolución?",
        "Indica el número de pedido, la variante solicitada, pruebas claras y la solución que deseas. Pide al agente que confirme las condiciones y los costes de retorno."
      ],
      "refund": [
        "¿Cuándo pregunto por un reembolso?",
        "Si detectas una discrepancia en la inspección, consulta tus opciones mientras el artículo siga en el almacén y antes de añadirlo a un paquete."
      ],
      "total": [
        "¿Qué incluye el coste total de entrega?",
        "Anota el precio, la entrega nacional, el transporte internacional y los cargos opcionales. Registra por separado los gastos aplicables en destino."
      ],
      "split": [
        "¿Cuándo conviene dividir los artículos en varios paquetes?",
        "Compara rutas, plazos de almacenamiento y precios. Dividir puede ayudar si un artículo se retrasa o tiene restricciones de transporte distintas."
      ]
    },
    "guides": {
      "shipping-calculator": [
        "Calculadora de envíos de OrientDig: compara dos presupuestos para un paquete",
        "Estimación de envío, dimensiones del paquete y coste total de entrega",
        [
          "Calcula el envío del mismo paquete",
          "Introduce el mismo destino y peso embalado para cada ruta. Añade las dimensiones que indique el almacén. Si una ruta cobra por peso volumétrico, la opción más barata antes de embalar puede cambiar. Anota el importe y la moneda de cada presupuesto."
        ],
        [
          "Haz la comparación con un ejemplo",
          "Dos rutas cuestan 24 y 30 en la misma moneda. La primera no incluye el embalaje opcional y la segunda incluye embalaje por valor de 4. Con el mismo embalaje, compara 28 con 30. Comprueba el seguro, el seguimiento y las condiciones de entrega. Las cifras son solo ilustrativas."
        ],
        [
          "Repite las comprobaciones antes de pagar",
          "Suma el subtotal, el envío del vendedor al almacén, el presupuesto del transportista y cualquier cargo aparte. Recalcula ambas rutas si cambias de dirección, quitas una caja o agrupas artículos. Confirma el cargo real en la pantalla final del paquete."
        ]
      ],
      "qc-photos": [
        "Fotos QC de OrientDig: lista de comprobación de la inspección en almacén",
        "Fotos QC, medidas e inspección en almacén",
        [
          "Empieza por la variante pedida",
          "Consulta los detalles del pedido y anota talla, color y cantidad antes de abrir la galería. Las imágenes de otros compradores muestran cómo presenta el vendedor el producto. Las de tu pedido muestran el artículo que estás evaluando."
        ],
        [
          "Revisa las imágenes en orden",
          "Usa la vista general para comprobar la cantidad y el color. Examina costuras, cierres, etiquetas y daños visibles en los primeros planos. Si importa la talla, pide una foto con la cinta de medir plana y ambos extremos visibles. En una camiseta deportiva, especifica por separado los puntos de medida del ancho de pecho y del largo."
        ],
        [
          "Decide a partir de las pruebas",
          "Guarda el número de pedido y marca la zona que quieres que el agente inspeccione. Si un reflejo o un pliegue dificultan la revisión, pide primero otra toma. Comunica una discrepancia confirmada antes de que el artículo salga del almacén y consulta las opciones del pedido."
        ]
      ],
      "product-link": [
        "Enlaces de productos de OrientDig: cómo convertir una URL de Weidian con seguridad",
        "Conversión de enlaces, tipo de mercado e identificador de artículo",
        [
          "Lee la URL original",
          "Abre el enlace del vendedor e identifica el mercado y el número de artículo. En el ejemplo Jersey-60 de CNFansSP, la ficha termina en 6667.html y la URL de Weidian contiene itemID=7632511460. El número del mercado identifica el artículo que se debe importar."
        ],
        [
          "Abre el enlace en OrientDig",
          "Pega la URL completa del vendedor en el buscador de OrientDig. El enlace directo de Weidian usa /product/?shop_type=weidian&id=7632511460. Si un enlace corto oculta el identificador, ábrelo y compara la dirección final con el resultado importado."
        ],
        [
          "Comprueba los datos antes de añadir al carrito",
          "Compara vendedor, nombre, fotos y variante exacta. Un convertidor puede conservar un identificador válido aunque el vendedor haya cambiado el anuncio. Si el enlace directo falla, vuelve a intentar con la URL completa. Decide según el vendedor y la opción que figuran en el pedido."
        ]
      ],
      "spreadsheet": [
        "Cómo usar una hoja de OrientDig para preseleccionar productos",
        "Hojas de productos, hallazgos y comparación de vendedores",
        [
          "Empieza con una búsqueda breve",
          "Busca un término sencillo en CNFansSP y abre la categoría si los resultados son demasiado amplios. Abre dos o tres anuncios razonables antes de ordenar por precio. Guarda sus enlaces originales en la lista de candidatos."
        ],
        [
          "Toma notas comparables",
          "Anota vendedor, identificador, variante, fecha de consulta, precio y referencias de talla. Un precio de partida menor puede corresponder a otra variante. Compara la talla o configuración exacta en la página actual del agente."
        ],
        [
          "Convierte la selección en un pedido",
          "Revisa los enlaces al preparar el pedido y descarta los que ya no funcionen o cuyas variantes hayan cambiado. Abre la ficha elegida en OrientDig y revisa el artículo importado antes de añadirlo al carrito. Guarda el enlace original para futuras consultas."
        ]
      ],
      "first-order": [
        "Cómo hacer tu primer pedido en OrientDig",
        "Registro, carrito y primer pedido",
        [
          "Prepara el enlace original",
          "Empieza en la página de registro de OrientDig. Ten a mano la URL completa del mercado y la talla o el color que quieras. Importa el enlace y comprueba que el vendedor y el anuncio coincidan con los que viste en el catálogo."
        ],
        [
          "Revisa el primer pago",
          "Elige la variante exacta y la cantidad. Revisa los cargos por el artículo y la entrega nacional. Guarda el número de pedido y la variante. Si solo hay un campo de observaciones, usa los términos del vendedor y pide una aclaración si hace falta."
        ],
        [
          "Revisa el paquete por separado",
          "Cuando el artículo llegue al almacén, revisa sus fotos antes de añadirlo a un paquete. Comprueba embalaje, destino y opciones de envío al solicitarlo. Guarda por separado el número del paquete y el del pedido."
        ]
      ],
      "size-chart": [
        "Tallas en OrientDig: cómo leer la tabla del vendedor antes de pedir",
        "Tabla de tallas y elección de variante",
        [
          "Mide una prenda que ya tengas",
          "Coloca una prenda similar sobre una superficie plana y mide los puntos de la tabla. Para una prenda de arriba, mide ancho de pecho, ancho de hombros y largo. Si la tabla usa el contorno completo, compáralo con el doble del ancho plano cuando el diseño lo permita."
        ],
        [
          "Compara la opción exacta",
          "Usa la tabla del anuncio y comprueba si cada color o modelo tiene una distinta. La misma letra de talla puede corresponder a medidas diferentes según el vendedor. Elige el ajuste que prefieras y guarda una copia de la tabla con la fecha."
        ],
        [
          "Aclara las dudas sobre la tabla",
          "Antes de comprar, pide al agente que confirme la unidad y los puntos de medición. Si el servicio está disponible en el almacén, solicita una foto de la prenda extendida con los extremos visibles para comprobar la medida."
        ]
      ],
      "tracking": [
        "Seguimiento de OrientDig: consulta tu pedido y tu paquete",
        "Estado en el almacén y seguimiento del paquete",
        [
          "Identifica el envío",
          "El vendedor envía primero el producto al almacén. Más tarde, el transportista internacional recibe un paquete distinto. Consulta el pedido para el tramo hasta el almacén y la ficha del paquete para el tramo internacional. Guarda ambas referencias si esperas varios artículos."
        ],
        [
          "Lee el último registro",
          "Comprueba si el seguimiento indica creación de etiqueta, recogida o movimiento. Son etapas distintas. Introduce el número internacional en el enlace del transportista y compara la hora y la descripción del último evento."
        ],
        [
          "Haz una consulta precisa",
          "Si ya pasó el plazo indicado en el pedido, facilita su número o el del paquete, la fecha del último registro y el destino. En un envío consolidado, aclara si preguntas por un artículo que falta en el almacén o por un paquete que ya salió."
        ]
      ],
      "returns": [
        "Devoluciones en OrientDig: qué preparar antes de contactar con el agente",
        "Devoluciones, reembolsos y pruebas del almacén",
        [
          "Abre el pedido exacto",
          "Comprueba si el artículo sigue en el almacén y si la pantalla permite devolverlo o cambiarlo. Las condiciones del vendedor y la fase del pedido pueden afectar tus opciones. Deja fuera del siguiente paquete cualquier artículo con incidencias pendientes."
        ],
        [
          "Reúne pruebas útiles",
          "Guarda la variante pedida, la referencia del anuncio, el número de pedido y dos o tres fotos donde se vea el problema. Describe la diferencia con claridad, por ejemplo, pediste negro y llegó azul. Si no se ve la etiqueta, pide otra imagen antes de escalar la consulta."
        ],
        [
          "Confirma las condiciones con el agente",
          "Indica si buscas un reemplazo o un reembolso y pregunta por plazos y gastos de retorno. Guarda la respuesta y comprueba el estado del pedido. Si el paquete ya salió hacia otro país, consulta las opciones de asistencia de ese paquete."
        ]
      ],
      "warehouse": [
        "Almacenamiento en OrientDig: agrupa pedidos dentro del plazo",
        "Almacenamiento y consolidación de paquetes",
        [
          "Prepara una lista para el paquete",
          "Anota el número de pedido, la llegada, el plazo visible de almacenamiento y el estado de la inspección. Si un artículo llegó antes que los demás, revisa cuánto tiempo le queda antes de esperar al último vendedor. Usa la fecha que figura en tu pedido."
        ],
        [
          "Decide qué artículos pueden ir juntos",
          "Agrupa los artículos aprobados que puedan viajar por la misma ruta. Un tipo de producto o un embalaje distinto puede cambiar las rutas disponibles. Si un artículo requiere más comprobaciones, compara enviar ahora los listos con esperar al paquete conjunto."
        ],
        [
          "Comprueba el paquete preparado",
          "Contrasta el número de artículos con tu lista. Antes de pagar, revisa la dirección, el peso, las dimensiones y el embalaje opcional. Apunta el número de paquete y los pedidos que incluye para futuras consultas."
        ]
      ],
      "fees": [
        "Cargos de OrientDig: separa el precio del artículo de los gastos de entrega",
        "Cargos de servicio, envío nacional y coste total",
        [
          "Anota los costes por etapas",
          "Al comprar, anota el precio de la variante y el envío hasta el almacén u otros cargos de servicio indicados. Al solicitar el paquete, apunta el transporte internacional y el embalaje o seguro que elijas. Registra las fechas y monedas."
        ],
        [
          "Compara dos anuncios en igualdad de condiciones",
          "Si uno cuesta 80 más 15 de entrega nacional y otro cuesta 92 más 4, los totales iniciales son 95 y 96 en la misma moneda. El presupuesto internacional puede variar al embalar. Compara la variante que quieres y un servicio de transporte equivalente."
        ],
        [
          "Revisa la pantalla final",
          "Comprueba qué gastos incluye el importe final. Si pagas con tarjeta y hay conversión de moneda, consulta también lo que muestra el emisor. Reserva una partida aparte para los gastos en destino que aún desconozcas."
        ]
      ]
    }
  },
  "fr": {
    "faq": {
      "where-to-start": [
        "Par où commencer avec un catalogue OrientDig ?",
        "Recherchez un produit ou ouvrez une catégorie. Comparez quelques fiches CNFansSP, puis ouvrez le lien vendeur de l’article voulu."
      ],
      "search": [
        "Comment rechercher un article ?",
        "Le champ de recherche envoie votre mot-clé à CNFansSP. Si le nom exact renvoie peu de résultats, essayez un terme de catégorie comme Jersey."
      ],
      "photos": [
        "D’où viennent les photos et les prix du catalogue ?",
        "L’aperçu les récupère sur CNFansSP. Le prix de la variante sélectionnée et les frais à payer apparaissent sur OrientDig."
      ],
      "categories": [
        "Où mènent les liens des catégories ?",
        "Chaque lien ouvre la catégorie correspondante sur CNFansSP. La fiche d’un produit ouvre sa page de détails sur CNFansSP."
      ],
      "ids": [
        "Les identifiants 6667 et 7632511460 désignent-ils la même chose ?",
        "6667 correspond à la page du répertoire CNFansSP. L’annonce associée sur Weidian porte l’identifiant d’article 7632511460."
      ],
      "short-links": [
        "Comment utiliser un lien court de place de marché ?",
        "Ouvrez le lien pour obtenir l’adresse complète du vendeur. Collez-la dans OrientDig et comparez l’annonce importée à la page du vendeur."
      ],
      "register": [
        "Où s’inscrire sur OrientDig ?",
        "Le bouton d’inscription ouvre la page officielle d’OrientDig. Vous pourrez y gérer l’historique de vos commandes et colis."
      ],
      "marketplaces": [
        "Depuis quelles places de marché puis-je importer des articles ?",
        "OrientDig prend notamment en charge Weidian, Taobao et 1688. Importez le lien d’origine du vendeur et vérifiez le résultat."
      ],
      "dead-link": [
        "Que faire si un lien produit OrientDig ne fonctionne plus ?",
        "Essayez d’importer le lien vendeur d’origine. Si la page n’existe plus, cherchez une autre annonce et vérifiez le vendeur et la variante avant de commander."
      ],
      "variant": [
        "Comment choisir une variante ?",
        "Comparez le nom de l’option et le guide des tailles du vendeur à ceux du menu de l’annonce importée. Vérifiez de nouveau la variante dans le panier."
      ],
      "size": [
        "Comment comparer les guides des tailles ?",
        "Mesurez un vêtement similaire que vous possédez aux mêmes points et dans la même unité. Consultez le tableau de la variante exacte du vendeur."
      ],
      "order-charge": [
        "Que vérifier avant de payer un article ?",
        "Vérifiez le vendeur, la variante, la quantité, le prix de l’article et le coût éventuel de la livraison du vendeur à l’entrepôt affiché dans la commande."
      ],
      "qc": [
        "Que sont les photos QC d’OrientDig ?",
        "Ce sont des images prises pendant le contrôle en entrepôt. Dans la galerie de votre commande, vérifiez le coloris, les étiquettes et l’état visible."
      ],
      "extra-photo": [
        "Que faire si une photo QC manque de clarté ?",
        "Demandez un gros plan de la zone ou une mesure dont les deux extrémités sont visibles. Indiquez le numéro de commande et la photo concernée."
      ],
      "compare-quotes": [
        "Comment comparer les devis d’expédition ?",
        "Utilisez la même destination, le même poids après emballage, les mêmes dimensions et le même emballage. Comparez le suivi et la couverture en plus du prix."
      ],
      "volume": [
        "Pourquoi les dimensions du colis influencent-elles le prix ?",
        "Un transporteur peut facturer un colis encombrant selon son poids volumétrique. Pour chaque itinéraire, comparez le poids facturé aux dimensions réelles du colis."
      ],
      "combine": [
        "Puis-je regrouper plusieurs commandes dans un colis ?",
        "Vérifiez que les articles sont arrivés à l’entrepôt et qu’une même option d’expédition les accepte. Contrôlez le nombre d’articles emballés avant de payer."
      ],
      "storage": [
        "Où consulter la date limite de stockage ?",
        "Consultez la date affichée pour chaque article en entrepôt avant d’attendre l’arrivée des autres commandes."
      ],
      "track": [
        "Quel numéro dois-je utiliser pour le suivi ?",
        "Utilisez la référence de la commande pour le trajet du vendeur à l’entrepôt et le numéro de suivi du colis pour l’expédition internationale."
      ],
      "label": [
        "Qu’indique la création d’une étiquette ?",
        "Une étiquette a été générée. Cherchez ensuite une prise en charge par le transporteur ou un scan indiquant un mouvement du colis."
      ],
      "return": [
        "Qu’envoyer pour demander un retour ?",
        "Indiquez le numéro de commande, la variante commandée, les preuves et la solution souhaitée. Demandez à l’agent de confirmer les conditions et les frais de retour."
      ],
      "refund": [
        "Quand demander un remboursement ?",
        "Si vous trouvez une différence lors du contrôle, renseignez-vous sur les options tant que l’article est en entrepôt et avant de l’ajouter à un colis."
      ],
      "total": [
        "Que comprend le coût total à destination ?",
        "Relevez le prix de l’article, la livraison intérieure, le transport international et les frais facultatifs. Comptez séparément les frais applicables à destination."
      ],
      "split": [
        "Quand répartir les articles dans plusieurs colis ?",
        "Comparez les itinéraires, les délais de stockage et les devis. La séparation peut être utile lorsqu’un article est en retard ou soumis à des restrictions différentes."
      ]
    },
    "guides": {
      "shipping-calculator": [
        "Calculateur d’expédition OrientDig : comparer deux devis pour un colis",
        "Estimation, dimensions du colis et coût total à destination",
        [
          "Comparer le même colis",
          "Pour chaque itinéraire, saisissez la même destination et le même poids après emballage. Ajoutez les dimensions fournies par l’entrepôt. Un itinéraire facturé au poids volumétrique peut se révéler moins avantageux après emballage. Notez le montant et sa devise."
        ],
        [
          "Faire le calcul sur un exemple",
          "Deux devis s’élèvent à 24 et 30 dans la même devise. Le premier ne comprend pas l’emballage facultatif; le second comprend un emballage d’une valeur de 4. À emballage identique, comparez donc 28 à 30. Vérifiez ensuite l’assurance, le suivi et les conditions de livraison. Ces chiffres sont uniquement illustratifs."
        ],
        [
          "Vérifier avant de payer",
          "Additionnez le sous-total des articles, la livraison à l’entrepôt, le devis du transporteur et les frais distincts repérés. Relancez les devis si vous changez d’adresse, enlevez une boîte ou regroupez des articles. Confirmez le montant réel sur l’écran final du colis."
        ]
      ],
      "qc-photos": [
        "Photos QC OrientDig : liste de contrôle en entrepôt",
        "Photos QC, mesures et inspection en entrepôt",
        [
          "Commencer par la variante commandée",
          "Consultez la taille, le coloris et la quantité de la commande avant d’ouvrir la galerie. Les photos d’autres acheteurs montrent la présentation du vendeur. Seules les photos de votre commande montrent l’article que vous devez évaluer."
        ],
        [
          "Examiner les images dans l’ordre",
          "Vérifiez d’abord le nombre de pièces et le coloris sur la vue d’ensemble. En gros plan, contrôlez coutures, fermetures, étiquettes et dommages visibles. Si la taille compte, demandez une photo avec le mètre à plat et les deux extrémités visibles. Pour un maillot, précisez séparément les points de mesure de la largeur de poitrine et de la longueur."
        ],
        [
          "Décider sur la base des preuves",
          "Conservez le numéro de commande et entourez la zone à examiner. Demandez d’abord une autre prise de vue si un reflet ou un pli rend la photo ambiguë. Si l’écart est confirmé, signalez-le avant la sortie d’entrepôt et consultez les solutions disponibles."
        ]
      ],
      "product-link": [
        "Liens produits OrientDig : convertir une URL Weidian en toute sécurité",
        "Conversion de liens, type de marché et identifiant produit",
        [
          "Lire l’URL d’origine",
          "Ouvrez le lien vendeur et identifiez le marché et le numéro d’article. Dans l’exemple Jersey-60 de CNFansSP, la page du répertoire se termine par 6667.html et l’URL Weidian contient itemID=7632511460. Ce numéro identifie l’article à importer."
        ],
        [
          "Ouvrir le lien dans OrientDig",
          "Collez l’adresse complète dans la recherche OrientDig. Un lien direct Weidian utilise /product/?shop_type=weidian&id=7632511460. Si un lien court masque l’identifiant, ouvrez-le d’abord et comparez l’adresse finale au résultat importé."
        ],
        [
          "Vérifier avant d’ajouter au panier",
          "Comparez le vendeur, le nom, les photos et la variante précise. Un convertisseur peut conserver un identifiant valide alors que le vendeur a modifié l’annonce. Si le lien direct ne charge plus, réessayez avec l’adresse vendeur complète et fiez-vous au vendeur et à la variante affichés dans la commande."
        ]
      ],
      "spreadsheet": [
        "Utiliser un catalogue OrientDig pour présélectionner des produits",
        "Catalogue, sélections et comparaison des vendeurs",
        [
          "Commencer par une recherche courte",
          "Cherchez un terme simple sur CNFansSP. Si les résultats sont trop larges, ouvrez une catégorie. Examinez deux ou trois annonces plausibles avant de trier par prix. Gardez leurs liens d’origine dans votre sélection."
        ],
        [
          "Prendre des notes comparables",
          "Relevez le vendeur, l’identifiant, la variante, la date de consultation, le prix et les informations de taille. Un prix de départ inférieur peut correspondre à une autre variante. Comparez la taille ou la configuration voulue sur les fiches OrientDig actuelles."
        ],
        [
          "Passer de la sélection à la commande",
          "Revérifiez les liens lorsque vous allez commander. Écartez les liens inactifs et les variantes modifiées. Ouvrez l’annonce retenue dans OrientDig et vérifiez l’article importé avant de l’ajouter au panier. Gardez le lien d’origine pour retrouver la commande."
        ]
      ],
      "first-order": [
        "Passer sa première commande sur OrientDig",
        "Inscription, panier et première commande",
        [
          "Préparer le lien d’origine",
          "Commencez sur la page d’inscription OrientDig. Préparez l’URL complète du marché et la taille ou le coloris souhaité. Importez le lien et vérifiez que le vendeur et l’annonce correspondent à votre sélection dans le catalogue."
        ],
        [
          "Vérifier le premier paiement",
          "Choisissez la variante exacte et la quantité. Contrôlez les frais d’article et de livraison intérieure. Gardez le numéro de commande et la variante choisie. Si le formulaire ne propose qu’un champ de remarque, reprenez les termes du vendeur et demandez des précisions au besoin."
        ],
        [
          "Vérifier le colis séparément",
          "À l’arrivée en entrepôt, examinez les photos avant d’ajouter l’article à un colis. Lors de la demande d’expédition, vérifiez emballage, destination et options de transport. Conservez séparément les numéros de colis et de commande."
        ]
      ],
      "size-chart": [
        "Tailles OrientDig : lire le guide du vendeur avant de commander",
        "Guide des tailles et choix de la variante",
        [
          "Mesurer un vêtement que vous possédez",
          "Posez un vêtement similaire à plat et mesurez-le aux points indiqués. Pour un haut, relevez les largeurs de poitrine et d’épaules ainsi que la longueur. Si le tableau indique un tour complet, comparez-le au double de la largeur à plat lorsque la coupe le permet."
        ],
        [
          "Comparer l’option exacte",
          "Consultez le tableau de l’annonce et voyez si les couleurs ou modèles ont des tableaux distincts. Une même taille en lettres peut désigner des mesures différentes selon le vendeur. Choisissez la coupe voulue et conservez une copie datée du tableau."
        ],
        [
          "Clarifier un tableau ambigu",
          "Demandez à l’agent de confirmer l’unité et les points de mesure avant l’achat. Si le service est disponible en entrepôt, demandez une photo du vêtement à plat avec les points visibles pour vérifier les mesures."
        ]
      ],
      "tracking": [
        "Suivi OrientDig : suivre une commande et son colis",
        "État en entrepôt et suivi du colis",
        [
          "Identifier l’expédition concernée",
          "Le vendeur envoie d’abord l’article à l’entrepôt. Le transporteur international reçoit ensuite un colis distinct. Consultez la commande pour le trajet jusqu’à l’entrepôt et la fiche colis pour l’international. Gardez les deux références si vous attendez plusieurs produits."
        ],
        [
          "Lire le dernier événement",
          "Distinguez création de l’étiquette, prise en charge et déplacement. Saisissez le numéro de colis international dans le lien fourni vers le transporteur et comparez l’heure et le libellé du dernier événement."
        ],
        [
          "Poser une question précise",
          "Si le délai indiqué pour votre commande est dépassé, précisez le numéro de commande ou colis, le dernier scan et sa date, ainsi que la destination. Pour un colis groupé, indiquez si votre question concerne un article manquant à l’entrepôt ou le colis expédié."
        ]
      ],
      "returns": [
        "Retours OrientDig : que préparer avant de contacter l’agent",
        "Retours, remboursements et preuves en entrepôt",
        [
          "Ouvrir la commande exacte",
          "Vérifiez si l’article est toujours à l’entrepôt et si la commande propose un retour ou un échange. Les conditions du vendeur et l’étape de la commande influencent vos options. Laissez un article en litige hors du colis que vous allez soumettre."
        ],
        [
          "Réunir des preuves utiles",
          "Conservez la variante commandée, la référence vendeur, le numéro de commande et deux ou trois images qui montrent le problème. Décrivez-le clairement, par exemple un article commandé en noir qui arrive en bleu. Demandez une autre photo si l’étiquette est illisible."
        ],
        [
          "Confirmer les conditions avec l’agent",
          "Indiquez si vous souhaitez un remplacement ou un remboursement. Demandez les délais et les frais de retour, gardez la réponse et surveillez l’état de la commande. Si le colis a déjà été expédié à l’international, consultez l’assistance de ce colis."
        ]
      ],
      "warehouse": [
        "Stockage OrientDig : regrouper les commandes dans les délais",
        "Entrepôt, stockage et regroupement des colis",
        [
          "Faire une liste de contrôle",
          "Notez le numéro de commande, l’arrivée, l’échéance de stockage et l’état du contrôle. Si un article arrive avant les autres, vérifiez son temps restant avant d’attendre le dernier vendeur. Référez-vous à l’échéance affichée dans la commande."
        ],
        [
          "Déterminer les articles compatibles",
          "Regroupez les articles validés qui peuvent suivre le même itinéraire. Le type de produit et l’emballage peuvent modifier les possibilités. Si un article demande un nouveau contrôle, comparez un envoi des articles prêts et l’attente d’un colis commun."
        ],
        [
          "Contrôler le colis emballé",
          "Comparez le nombre d’articles à votre liste. Vérifiez l’adresse, le poids, les dimensions et l’emballage facultatif avant paiement. Notez le numéro de colis et les commandes qu’il contient pour toute demande ultérieure."
        ]
      ],
      "fees": [
        "Frais OrientDig : distinguer le prix de l’article de la livraison",
        "Frais de service, transport intérieur et coût total",
        [
          "Noter les coûts par étape",
          "À la commande, relevez le prix de la variante et les éventuels frais de service ou de livraison jusqu’à l’entrepôt. Lors de la demande de colis, notez le devis international, l’emballage ou l’assurance choisis. Conservez la date et la devise de chaque montant."
        ],
        [
          "Comparer deux annonces à conditions égales",
          "Si l’une coûte 80 plus 15 de livraison intérieure et l’autre 92 plus 4, les totaux initiaux sont 95 et 96 dans la même devise. Le prix international peut changer après emballage. Comparez la variante voulue et un service de transport équivalent."
        ],
        [
          "Vérifier le dernier écran",
          "Utilisez le montant à payer pour vérifier les frais inclus. Pour un paiement par carte avec conversion, consultez aussi les informations de l’émetteur. Gardez une ligne distincte pour les frais à destination encore inconnus."
        ]
      ]
    }
  },
  "it": {
    "faq": {
      "where-to-start": [
        "Da dove comincio con un catalogo OrientDig?",
        "Cerca un articolo o apri una categoria. Confronta alcune schede CNFansSP, quindi apri il link del venditore per l’articolo che ti interessa."
      ],
      "search": [
        "Come cerco un articolo?",
        "Il campo di ricerca invia la parola chiave a CNFansSP. Se il nome esatto restituisce pochi risultati, prova un termine di categoria come Jersey."
      ],
      "photos": [
        "Da dove vengono foto e prezzi del catalogo?",
        "L’anteprima li legge da CNFansSP. Su OrientDig trovi il prezzo della variante selezionata e le spese mostrate al pagamento."
      ],
      "categories": [
        "Dove portano i link delle categorie?",
        "Ogni categoria apre la pagina corrispondente su CNFansSP. La scheda prodotto apre la sua pagina di dettaglio su CNFansSP."
      ],
      "ids": [
        "6667 e 7632511460 sono lo stesso identificativo?",
        "6667 identifica la pagina del catalogo CNFansSP. L’annuncio corrispondente su Weidian usa il codice articolo 7632511460."
      ],
      "short-links": [
        "Come uso un link breve di un marketplace?",
        "Aprilo per trovare l’indirizzo completo del venditore. Incollalo su OrientDig e confronta l’annuncio importato con la pagina del venditore."
      ],
      "register": [
        "Dove mi registro per OrientDig?",
        "Il pulsante di registrazione apre la pagina ufficiale di OrientDig. Da lì gestisci la cronologia di ordini e pacchi."
      ],
      "marketplaces": [
        "Da quali marketplace posso importare articoli?",
        "OrientDig elenca tra i marketplace supportati Weidian, Taobao e 1688. Importa l’indirizzo originale del venditore e controlla il risultato."
      ],
      "dead-link": [
        "Cosa faccio se un link prodotto di OrientDig non funziona più?",
        "Prova a importare il link originale del venditore. Se la pagina è stata rimossa, cerca un altro annuncio e verifica venditore e variante prima dell’ordine."
      ],
      "variant": [
        "Come scelgo una variante?",
        "Abbina il nome dell’opzione e la tabella taglie del venditore alle voci del menu nell’annuncio importato. Ricontrolla la variante nel carrello."
      ],
      "size": [
        "Come confronto le tabelle delle taglie?",
        "Misura un capo simile che possiedi, usando gli stessi punti e la stessa unità di misura. Consulta la tabella della variante specifica del venditore."
      ],
      "order-charge": [
        "Cosa verifico prima di pagare l’articolo?",
        "Controlla venditore, variante, quantità, prezzo ed eventuali spese dal venditore al magazzino indicate nell’ordine."
      ],
      "qc": [
        "Cosa sono le foto QC di OrientDig?",
        "Sono immagini dell’ispezione in magazzino. Consulta la galleria del tuo ordine per verificare colore, etichette e condizioni visibili dell’articolo."
      ],
      "extra-photo": [
        "Cosa faccio se una foto QC è poco chiara?",
        "Chiedi una foto ravvicinata del punto che ti interessa o una misurazione con entrambe le estremità visibili. Indica il numero d’ordine e la foto."
      ],
      "compare-quotes": [
        "Come confronto i preventivi di spedizione?",
        "Usa la stessa destinazione, lo stesso peso del pacco, le stesse dimensioni e le stesse opzioni di imballaggio. Confronta anche tracciamento e copertura."
      ],
      "volume": [
        "Perché le dimensioni del pacco incidono sul prezzo?",
        "Per un pacco ingombrante, il corriere può addebitare il peso volumetrico. Confronta per ogni tratta il peso fatturato e le dimensioni effettive."
      ],
      "combine": [
        "Posso riunire più ordini in un pacco?",
        "Verifica che gli articoli siano arrivati in magazzino e che possano usare una tratta comune. Controlla il numero di articoli imballati prima di pagare."
      ],
      "storage": [
        "Dove verifico la scadenza del deposito?",
        "Consulta la data indicata per ogni articolo in magazzino prima di aspettare l’arrivo di altri ordini."
      ],
      "track": [
        "Quale numero di tracciamento devo usare?",
        "Usa il riferimento dell’ordine per il tragitto dal venditore al magazzino e il codice di tracciamento del pacco per la spedizione internazionale."
      ],
      "label": [
        "Cosa indica la creazione dell’etichetta?",
        "Indica che è stata generata un’etichetta. Cerca un aggiornamento di presa in carico o una scansione successiva per capire se il pacco si è mosso."
      ],
      "return": [
        "Che cosa invio per chiedere un reso?",
        "Invia numero d’ordine, variante ordinata, prove chiare e soluzione desiderata. Chiedi all’agente di confermare condizioni e costi di ritorno."
      ],
      "refund": [
        "Quando chiedo informazioni su un rimborso?",
        "Se il controllo qualità mostra una discrepanza, chiedi quali opzioni offre l’ordine mentre l’articolo è in magazzino e prima di inserirlo in un pacco."
      ],
      "total": [
        "Cosa comprende il costo totale a destinazione?",
        "Annota il prezzo dell’articolo, la consegna nazionale, il trasporto internazionale e le spese facoltative. Conteggia a parte gli eventuali costi a destinazione."
      ],
      "split": [
        "Quando conviene dividere gli articoli in più pacchi?",
        "Confronta tratte, scadenze del deposito e preventivi. Dividere può essere utile se un articolo è in ritardo o ha restrizioni di trasporto diverse."
      ]
    },
    "guides": {
      "shipping-calculator": [
        "Calcolatore di spedizione OrientDig: confrontare due preventivi",
        "Stima di spedizione, dimensioni del pacco e costo totale a destinazione",
        [
          "Confronta lo stesso pacco",
          "Usa per ogni tratta la stessa destinazione e lo stesso peso dopo l’imballaggio. Aggiungi le dimensioni quando il magazzino le comunica. Una tratta che sembra più economica può diventare più cara se addebita il peso volumetrico. Annota importo e valuta."
        ],
        [
          "Esegui un confronto di esempio",
          "Due preventivi sono 24 e 30 nella stessa valuta. Il primo non include l’imballaggio facoltativo; il secondo comprende un imballaggio da 4. A parità di imballaggio, confronta 28 con 30. Verifica poi copertura, tracciamento e condizioni di consegna. Le cifre sono solo illustrative."
        ],
        [
          "Ricontrolla prima di pagare",
          "Somma il subtotale, la consegna al magazzino, il preventivo del corriere e le voci separate. Rifai entrambi i preventivi se cambi indirizzo, togli una scatola o riunisci articoli. Verifica l’addebito reale nell’ultima schermata del pacco."
        ]
      ],
      "qc-photos": [
        "Foto QC di OrientDig: lista di controllo per l’ispezione in magazzino",
        "Foto QC, misure e ispezione in magazzino",
        [
          "Parti dalla variante ordinata",
          "Apri i dettagli dell’ordine e annota taglia, colore e quantità. Le foto di altri acquirenti mostrano come il venditore presenta l’articolo. La galleria del tuo ordine mostra la merce su cui devi decidere."
        ],
        [
          "Controlla le immagini in ordine",
          "Usa la vista d’insieme per contare i pezzi e verificare il colore. Guarda da vicino cuciture, chiusure, etichette e danni visibili. Per una misura importante chiedi una foto con il metro piatto e le estremità visibili. Per una maglia, specifica separatamente i punti di misura della larghezza del torace e della lunghezza."
        ],
        [
          "Decidi in base alle prove",
          "Salva il numero d’ordine e cerchia la zona che vuoi far verificare. Se riflessi o pieghe rendono la foto ambigua, chiedi prima un’altra inquadratura. Segnala una discrepanza confermata mentre l’articolo è in magazzino e verifica le opzioni dell’ordine."
        ]
      ],
      "product-link": [
        "Link prodotto OrientDig: convertire un URL Weidian in sicurezza",
        "Conversione dei link, tipo di marketplace e codice articolo",
        [
          "Leggi l’URL originale",
          "Apri il link del venditore e individua marketplace e codice articolo. Nell’esempio Jersey-60 di CNFansSP, la pagina del catalogo termina in 6667.html e l’URL di Weidian contiene itemID=7632511460. Il numero del marketplace identifica l’articolo da importare."
        ],
        [
          "Aprilo su OrientDig",
          "Incolla l’indirizzo completo del venditore nella ricerca di OrientDig. Un link diretto Weidian usa /product/?shop_type=weidian&id=7632511460. Se un link breve nasconde il codice, aprilo e confronta l’indirizzo finale con il risultato importato."
        ],
        [
          "Ricontrolla prima di aggiungere al carrello",
          "Confronta venditore, nome, foto e variante esatta. Un convertitore può conservare un ID valido anche se il venditore ha cambiato l’annuncio. Se il link diretto non si apre, riprova con l’URL completo. Decidi in base al venditore e all’opzione presenti nell’ordine."
        ]
      ],
      "spreadsheet": [
        "Come usare un catalogo OrientDig per selezionare prodotti",
        "Catalogo, selezione e confronto dei venditori",
        [
          "Comincia con una ricerca breve",
          "Cerca un termine semplice su CNFansSP e usa la categoria se i risultati sono troppo ampi. Apri due o tre annunci plausibili prima di ordinare per prezzo. Conserva i link originali nella selezione."
        ],
        [
          "Prendi appunti confrontabili",
          "Per ogni articolo annota venditore, codice marketplace, variante, data di controllo, prezzo e informazioni sulle taglie. Un prezzo di partenza inferiore può riferirsi a un’altra variante. Confronta la configurazione esatta nelle schede attuali di OrientDig."
        ],
        [
          "Passa dalla selezione all’ordine",
          "Quando vuoi ordinare, controlla ancora i link ed elimina quelli inattivi e le varianti cambiate. Apri l’annuncio scelto su OrientDig e verifica l’articolo importato prima di aggiungerlo al carrello. Conserva il link originale per ritrovare l’ordine."
        ]
      ],
      "first-order": [
        "Come fare il primo ordine su OrientDig",
        "Registrazione, carrello e primo ordine",
        [
          "Prepara il link originale",
          "Inizia dalla pagina di registrazione di OrientDig. Tieni pronti l’URL originale e la taglia o il colore che desideri. Importa il link e verifica che venditore e annuncio coincidano con quelli consultati nel catalogo."
        ],
        [
          "Controlla il primo pagamento",
          "Scegli la variante esatta e la quantità, poi controlla prezzo e consegna nazionale. Salva numero d’ordine e variante. Se c’è solo un campo per le note, usa le parole del venditore e chiedi chiarimenti se necessario."
        ],
        [
          "Controlla il pacco separatamente",
          "Quando l’articolo arriva in magazzino, guarda le foto prima di aggiungerlo al pacco. Alla richiesta di spedizione verifica imballaggio, destinazione e opzioni. Tieni separati numero del pacco e numero dell’ordine."
        ]
      ],
      "size-chart": [
        "Taglie su OrientDig: leggere la tabella del venditore",
        "Tabella delle taglie e scelta della variante",
        [
          "Misura un capo che già possiedi",
          "Disponi un capo simile in piano e misura i punti indicati nella tabella. Per un indumento superiore annota larghezza di torace e spalle e lunghezza. Quando la costruzione lo consente, confronta la circonferenza intera con il doppio della larghezza rilevata in piano."
        ],
        [
          "Confronta l’opzione esatta",
          "Consulta la tabella dell’annuncio e cerca eventuali tabelle specifiche per colore o modello. La stessa taglia in lettere può avere misure diverse tra venditori. Scegli la vestibilità che preferisci e salva una copia datata della tabella."
        ],
        [
          "Chiarisci una tabella ambigua",
          "Chiedi all’agente di confermare unità e punti di misura prima dell’acquisto. Se disponibile in magazzino, richiedi una foto del capo in piano con entrambe le estremità visibili per verificare la misura."
        ]
      ],
      "tracking": [
        "Tracciamento OrientDig: seguire un ordine e il suo pacco",
        "Stato in magazzino e tracciamento del pacco",
        [
          "Individua la spedizione interessata",
          "Il venditore manda prima l’articolo al magazzino. In seguito il corriere internazionale prende in carico un pacco distinto. Consulta l’ordine per la prima tratta e il pacco per quella internazionale. Se aspetti più articoli, conserva entrambi i riferimenti."
        ],
        [
          "Leggi l’ultimo evento",
          "Distingui creazione dell’etichetta, presa in carico e movimento. Inserisci il numero del pacco internazionale nel link del corriere e confronta orario e descrizione dell’ultimo evento."
        ],
        [
          "Poni una domanda precisa",
          "Se è trascorso il tempo indicato nell’ordine, comunica numero d’ordine o pacco, ultima scansione con data e destinazione. In un invio consolidato, specifica se cerchi un articolo non ancora in magazzino o il pacco già spedito."
        ]
      ],
      "returns": [
        "Resi OrientDig: cosa preparare prima di contattare l’agente",
        "Resi, rimborsi e prove dal magazzino",
        [
          "Apri l’ordine esatto",
          "Verifica se l’articolo è ancora in magazzino e se l’ordine prevede reso o cambio. Le condizioni del venditore e la fase dell’ordine incidono sulle opzioni. Tieni fuori dal prossimo pacco gli articoli con problemi in sospeso."
        ],
        [
          "Raccogli prove utili",
          "Salva la variante ordinata, il riferimento dell’annuncio, il numero d’ordine e due o tre foto del problema. Descrivi la differenza con precisione, per esempio se un articolo nero è arrivato blu. Chiedi un’altra foto se l’etichetta è illeggibile."
        ],
        [
          "Fatti confermare le condizioni",
          "Indica se chiedi sostituzione o rimborso e informati su scadenze e costi di reso. Salva la risposta e controlla lo stato. Se il pacco è già in spedizione internazionale, consulta l’assistenza relativa a quel pacco."
        ]
      ],
      "warehouse": [
        "Deposito OrientDig: riunire gli ordini entro le scadenze",
        "Deposito, magazzino e consolidamento dei pacchi",
        [
          "Prepara una lista per il pacco",
          "Annota numero dell’ordine, data di arrivo, scadenza visibile del deposito e stato QC. Se un articolo arriva prima degli altri, verifica quanto tempo resta prima di aspettare l’ultimo venditore. Usa la data riportata nell’ordine."
        ],
        [
          "Decidi quali articoli possono viaggiare insieme",
          "Riunisci gli articoli approvati che possono usare la stessa tratta. Tipo di prodotto e imballaggio possono cambiare le opzioni di spedizione. Se un articolo richiede un altro controllo, confronta l’invio immediato dei prodotti pronti con l’attesa di un pacco unico."
        ],
        [
          "Verifica il pacco imballato",
          "Confronta il numero di articoli con la lista. Prima di pagare verifica indirizzo, peso, dimensioni e imballaggio facoltativo. Annota numero del pacco e ordini contenuti, così potrai individuare la spedizione nelle richieste successive."
        ]
      ],
      "fees": [
        "Costi OrientDig: distinguere il prezzo dell’articolo dalla consegna",
        "Spese di servizio, trasporto nazionale e costo totale",
        [
          "Annota i costi per fase",
          "All’ordine registra il prezzo della variante e gli eventuali costi di servizio e spedizione al magazzino. Alla richiesta del pacco, registra il preventivo internazionale e l’imballaggio o l’assicurazione scelti. Conserva valuta e data di ogni importo."
        ],
        [
          "Confronta due annunci in modo omogeneo",
          "Se uno costa 80 più 15 di consegna nazionale e l’altro 92 più 4, i subtotali sono 95 e 96 nella stessa valuta. Il preventivo internazionale può cambiare dopo l’imballaggio. Confronta la variante esatta e un livello di servizio equivalente."
        ],
        [
          "Controlla il riepilogo finale",
          "Verifica quali costi include l’importo da pagare. Se usi una carta con conversione di valuta, consulta anche le informazioni dell’emittente. Tieni in una voce di bilancio separata gli eventuali costi a destinazione ancora sconosciuti."
        ]
      ]
    }
  },
  "pl": {
    "faq": {
      "where-to-start": [
        "Od czego zacząć korzystanie z arkusza OrientDig?",
        "Wpisz nazwę produktu lub otwórz kategorię. Porównaj kilka pozycji z CNFansSP, a następnie otwórz link sprzedawcy wybranego produktu."
      ],
      "search": [
        "Jak wyszukać produkt?",
        "Pole wyszukiwania przekazuje hasło do CNFansSP. Gdy pełna nazwa daje mało wyników, spróbuj nazwy kategorii, na przykład Jersey."
      ],
      "photos": [
        "Skąd pochodzą zdjęcia i ceny w katalogu?",
        "Podgląd pobiera je z CNFansSP. Cenę wybranego wariantu i opłaty przy zakupie zobaczysz w OrientDig."
      ],
      "categories": [
        "Dokąd prowadzą linki kategorii?",
        "Każda kategoria otwiera odpowiednią stronę CNFansSP. Karta produktu prowadzi do jego szczegółów w CNFansSP."
      ],
      "ids": [
        "Czy 6667 i 7632511460 to ten sam identyfikator?",
        "6667 to numer strony katalogowej CNFansSP. Powiązana oferta w Weidian ma numer produktu 7632511460."
      ],
      "short-links": [
        "Jak skorzystać ze skróconego linku do oferty?",
        "Otwórz skrócony link, by znaleźć pełny adres sprzedawcy. Wklej go w OrientDig i porównaj zaimportowaną ofertę ze stroną sprzedawcy."
      ],
      "register": [
        "Gdzie zarejestruję się w OrientDig?",
        "Przycisk rejestracji otwiera oficjalną stronę OrientDig, na której znajdziesz później historię zamówień i paczek."
      ],
      "marketplaces": [
        "Z jakich platform można importować oferty?",
        "OrientDig wymienia między innymi Weidian, Taobao i 1688. Zaimportuj oryginalny adres oferty i sprawdź wynik."
      ],
      "dead-link": [
        "Co zrobić, gdy link produktu w OrientDig przestanie działać?",
        "Spróbuj zaimportować oryginalny link sprzedawcy. Jeśli jego strona już nie istnieje, znajdź inną ofertę i sprawdź sprzedawcę oraz wariant."
      ],
      "variant": [
        "Jak wybrać wariant?",
        "Porównaj nazwę opcji i tabelę rozmiarów sprzedawcy z listą w zaimportowanej ofercie. W koszyku sprawdź, którą opcję zaznaczono."
      ],
      "size": [
        "Jak porównać tabele rozmiarów?",
        "Zmierz podobne ubranie, które już masz. Porównaj te same punkty pomiaru w tej samej jednostce i użyj tabeli właściwej dla wariantu."
      ],
      "order-charge": [
        "Co sprawdzić przed opłaceniem produktu?",
        "Sprawdź sprzedawcę, wariant, liczbę sztuk, cenę i ewentualny koszt dostawy od sprzedawcy do magazynu."
      ],
      "qc": [
        "Co to są zdjęcia QC w OrientDig?",
        "To zdjęcia z kontroli w magazynie. Na zdjęciach przypisanych do zamówienia sprawdź kolor, metki i widoczny stan produktu."
      ],
      "extra-photo": [
        "Co zrobić, gdy zdjęcie QC jest nieczytelne?",
        "Poproś o zbliżenie konkretnego miejsca lub zdjęcie pomiaru, na którym widać oba końce miarki. Podaj numer zamówienia i wskaż nieczytelne zdjęcie."
      ],
      "compare-quotes": [
        "Jak porównać wyceny wysyłki?",
        "We wszystkich wycenach użyj tej samej destynacji, wagi po spakowaniu, wymiarów i opcji pakowania. Porównaj cenę, śledzenie oraz zakres ochrony."
      ],
      "volume": [
        "Dlaczego wymiary paczki wpływają na cenę?",
        "Przy dużej paczce przewoźnik może stosować wagę gabarytową. Sprawdź wagę rozliczeniową i rzeczywiste wymiary paczki dla każdej trasy."
      ],
      "combine": [
        "Czy mogę połączyć kilka zamówień w jedną paczkę?",
        "Sprawdź, czy wszystkie produkty dotarły do magazynu i mogą jechać tą samą trasą. Przed zapłatą sprawdź liczbę spakowanych sztuk."
      ],
      "storage": [
        "Gdzie sprawdzę termin przechowywania?",
        "Zanim zaczekasz na kolejne zamówienia, sprawdź termin podany dla konkretnego produktu w magazynie."
      ],
      "track": [
        "Którego numeru użyć do śledzenia?",
        "Do dostawy od sprzedawcy do magazynu użyj numeru zamówienia. Do wysyłki międzynarodowej użyj numeru śledzenia paczki."
      ],
      "label": [
        "Co oznacza utworzenie etykiety?",
        "Etykieta została wygenerowana. Dopiero przyjęcie przez przewoźnika lub późniejszy skan potwierdzą dalszy etap."
      ],
      "return": [
        "Co wysłać przy zgłoszeniu zwrotu?",
        "Podaj numer zamówienia, wybrany wariant, czytelne dowody i oczekiwane rozwiązanie. Poproś pośrednika o potwierdzenie warunków i kosztu transportu."
      ],
      "refund": [
        "Kiedy zapytać o zwrot pieniędzy?",
        "Jeśli kontrola QC wykaże niezgodność, zapytaj o dostępne opcje, gdy produkt jest jeszcze w magazynie i przed dodaniem go do paczki."
      ],
      "total": [
        "Co składa się na całkowity koszt dostawy?",
        "Zapisz cenę produktu, dostawę krajową, wysyłkę międzynarodową i opłaty opcjonalne. Oddzielnie uwzględnij ewentualne opłaty w kraju docelowym."
      ],
      "split": [
        "Kiedy rozdzielić produkty na kilka paczek?",
        "Porównaj trasy, terminy magazynowania i wyceny. Rozdzielenie może pomóc, gdy jeden produkt jest opóźniony lub podlega innym ograniczeniom przewoźnika."
      ]
    },
    "guides": {
      "shipping-calculator": [
        "Kalkulator wysyłki OrientDig – porównanie dwóch wycen paczki",
        "Wycena wysyłki, wymiary paczki i koszt całkowity",
        [
          "Wyceń tę samą paczkę",
          "Dla każdej trasy wpisz tę samą destynację i wagę po spakowaniu. Dodaj wymiary, gdy poda je magazyn. Trasa tańsza we wstępnej wycenie może się okazać droższa po uwzględnieniu wagi gabarytowej. Zapisz kwotę i walutę każdej wyceny."
        ],
        [
          "Przykład porównania",
          "Załóżmy, że wyceny wynoszą 24 i 30 w tej samej walucie. W drugiej ujęto dodatkowe opakowanie warte 4. Po doliczeniu tego samego opakowania do pierwszej porównaj 28 z 30. Sprawdź też ubezpieczenie, śledzenie i warunki dostawy. Kwoty służą wyłącznie jako przykład."
        ],
        [
          "Przelicz przed płatnością",
          "Zsumuj wartość produktów, dostawę do magazynu, wycenę przewoźnika i znane odrębne opłaty. Po zmianie adresu, usunięciu pudełka lub połączeniu produktów wykonaj obie wyceny ponownie. Faktyczną kwotę sprawdź na końcowym ekranie paczki."
        ]
      ],
      "qc-photos": [
        "Zdjęcia QC OrientDig – lista kontrolna odbioru w magazynie",
        "Zdjęcia QC, wymiary i kontrola magazynowa",
        [
          "Zacznij od zamówionego wariantu",
          "Przed otwarciem galerii sprawdź w szczegółach rozmiar, kolor i liczbę sztuk. Zdjęcie innego klienta pokazuje sposób prezentacji oferty, a stan konkretnego produktu ocenisz na zdjęciach przypisanych do własnego zamówienia."
        ],
        [
          "Oglądaj zdjęcia po kolei",
          "Na zdjęciu ogólnym policz sztuki i sprawdź kolor. Zbliżenia wykorzystaj do sprawdzenia szwów, zapięć, metek i uszkodzeń. Przy pomiarze poproś, by miarka leżała płasko we właściwym miejscu, z oboma końcami w kadrze. W koszulce szerokość klatki na płasko i długość wymagają różnych punktów pomiaru."
        ],
        [
          "Zdecyduj na podstawie zdjęć",
          "Zapisz numer zamówienia i zaznacz obszar do sprawdzenia. Gdy odblask lub zagięcie utrudnia ocenę, poproś o ujęcie z innej strony. Potwierdzoną niezgodność zgłoś jeszcze w magazynie, by sprawdzić dostępne rozwiązania."
        ]
      ],
      "product-link": [
        "Linki produktów OrientDig – jak poprawnie przekonwertować adres Weidian",
        "Konwersja linku, typ sklepu i identyfikator produktu",
        [
          "Odczytaj oryginalny adres",
          "Otwórz link sprzedawcy i znajdź platformę oraz numer produktu. Dla pozycji Jersey-60 w CNFansSP adres strony katalogowej kończy się na 6667.html, a adres Weidian zawiera itemID=7632511460. Do importu służy numer z platformy sprzedaży."
        ],
        [
          "Otwórz w OrientDig",
          "Wklej pełny adres sprzedawcy w wyszukiwarkę OrientDig. Bezpośredni adres Weidian przyjmuje postać /product/?shop_type=weidian&id=7632511460. Jeśli skrócony link ukrywa numer oferty, otwórz go i porównaj końcowy adres z wynikiem importu."
        ],
        [
          "Sprawdź przed dodaniem do koszyka",
          "Porównaj sprzedawcę, nazwę, zdjęcia i wariant. Konwerter może przenieść poprawny numer mimo późniejszej zmiany oferty przez sprzedawcę. Gdy adres bezpośredni nie działa, użyj pełnego linku sprzedawcy. Decyzję oprzyj na aktualnych danych sprzedawcy i wariantu."
        ]
      ],
      "spreadsheet": [
        "Jak wybierać oferty za pomocą arkusza OrientDig",
        "Arkusz ofert, selekcja i porównanie sprzedawców",
        [
          "Zacznij od krótkiego zapytania",
          "Wpisz prostą nazwę produktu w CNFansSP. Gdy wyników jest zbyt dużo, otwórz odpowiednią kategorię. Sprawdź dwie lub trzy pasujące oferty i zachowaj ich oryginalne linki."
        ],
        [
          "Zapisuj porównywalne informacje",
          "W każdej ofercie zapisz sprzedawcę, identyfikator produktu, wariant, datę sprawdzenia, cenę i źródło informacji o rozmiarze. Niższa cena początkowa może dotyczyć innej opcji. Porównaj dokładnie ten sam rozmiar lub konfigurację w aktualnej ofercie pośrednika."
        ],
        [
          "Wybierz ofertę do zamówienia",
          "Przed zakupem otwórz zapisane linki ponownie. Usuń nieaktywne adresy i pozycje ze zmienionymi wariantami. Otwórz wybraną ofertę w OrientDig, zweryfikuj wynik importu i dopiero wtedy dodaj produkt do koszyka. Zachowaj oryginalny link."
        ]
      ],
      "first-order": [
        "Jak złożyć pierwsze zamówienie w OrientDig",
        "Rejestracja, koszyk i pierwsze zamówienie",
        [
          "Przygotuj link do oferty",
          "Zacznij od rejestracji w OrientDig. Przygotuj pełny link z platformy i wybrany rozmiar lub kolor. Zaimportuj adres i upewnij się, że widoczna oferta i sprzedawca odpowiadają temu, co sprawdzono w katalogu."
        ],
        [
          "Sprawdź pierwszą płatność",
          "Wybierz wariant i liczbę sztuk. Przejrzyj cenę i koszt dostawy krajowej. Zapisz numer zamówienia i wybraną opcję. Jeśli dostępne jest tylko pole uwag, wpisz wariant w brzmieniu sprzedawcy i w razie niejasności poproś o wyjaśnienie."
        ],
        [
          "Sprawdź paczkę osobno",
          "Po przyjęciu produktu do magazynu obejrzyj zdjęcia przed dodaniem go do paczki. Składając dyspozycję wysyłki, sprawdź opakowanie, adres i opcje dostawy. Zapisz numer paczki osobno od numeru zamówienia."
        ]
      ],
      "size-chart": [
        "Rozmiary w OrientDig – jak czytać tabelę sprzedawcy przed zakupem",
        "Tabela rozmiarów i wybór wariantu",
        [
          "Zmierz ubranie, które już masz",
          "Rozłóż podobną rzecz na płasko i zmierz miejsca pokazane w tabeli sprzedawcy. W przypadku bluzki zapisz szerokość w klatce piersiowej, szerokość ramion i długość. Jeśli tabela podaje obwód, porównaj go z podwojoną szerokością, o ile pozwala na to krój."
        ],
        [
          "Porównaj dokładny wariant",
          "Sprawdź tabelę z oferty sprzedawcy i zobacz, czy kolory lub modele mają odrębne tabele. Tę samą literę różni sprzedawcy mogą przypisać do innych wymiarów. Wybierz odpowiednie dopasowanie i zachowaj kopię tabeli z datą."
        ],
        [
          "Wyjaśnij wątpliwości",
          "Przed zakupem poproś pośrednika o potwierdzenie jednostki i punktów pomiaru. Po przyjęciu do magazynu możesz poprosić o zdjęcie pomiaru, jeśli usługa jest dostępna. Ustal punkty pomiaru i poproś o rozłożenie ubrania na płasko."
        ]
      ],
      "tracking": [
        "Śledzenie w OrientDig – zamówienie produktu i paczka",
        "Status magazynowy i śledzenie paczki",
        [
          "Ustal, której przesyłki szukasz",
          "Sprzedawca najpierw dostarcza produkt do magazynu. Przewoźnik międzynarodowy otrzymuje później oddzielną paczkę. Pierwszy etap sprawdzisz w zamówieniu produktu, a drugi w widoku paczki. Przy kilku produktach zanotuj oba numery."
        ],
        [
          "Odczytaj ostatnie zdarzenie",
          "Sprawdź, czy zapis dotyczy utworzenia etykiety, przyjęcia przez przewoźnika czy dalszego ruchu. Wpisz międzynarodowy numer paczki na stronie przewoźnika podanej w zamówieniu i porównaj godzinę oraz opis ostatniego zdarzenia."
        ],
        [
          "Zadaj precyzyjne pytanie",
          "Jeżeli termin wskazany dla danej usługi minął, podaj numer zamówienia lub paczki, ostatni skan z datą i miejsce dostawy. Przy paczce zbiorczej doprecyzuj, czy chodzi o produkt, którego brakuje w magazynie, czy o nadaną paczkę."
        ]
      ],
      "returns": [
        "Zwroty w OrientDig – co przygotować przed rozmową z pośrednikiem",
        "Zwroty, zwrot pieniędzy i dokumentacja magazynowa",
        [
          "Otwórz właściwe zamówienie",
          "Sprawdź, czy produkt nadal jest w magazynie i czy ekran zamówienia umożliwia zwrot albo wymianę. Opcje zależą od warunków sprzedawcy i etapu realizacji. Produkt z nierozwiązaną sprawą odłóż poza paczkę."
        ],
        [
          "Zbierz czytelne dowody",
          "Zachowaj zamówiony wariant, odnośnik do oferty, numer zamówienia i dwa lub trzy zdjęcia dokumentujące problem. Opisz różnicę wprost, na przykład dostarczono wariant niebieski zamiast czarnego. Jeśli nie widać metki, poproś najpierw o nowe zdjęcie."
        ],
        [
          "Potwierdź warunki z pośrednikiem",
          "Podaj, czy chcesz wymiany, czy zwrotu pieniędzy. Zapytaj o terminy i koszt przesyłki zwrotnej. Zachowaj odpowiedź i obserwuj status zamówienia. Jeżeli paczka jest już w drodze za granicę, sprawdź opcje pomocy dla tej paczki."
        ]
      ],
      "warehouse": [
        "Magazyn OrientDig – jak połączyć zamówienia i pilnować terminów",
        "Magazynowanie, terminy i łączenie przesyłek",
        [
          "Sporządź listę do spakowania",
          "Zapisz numery zamówień, daty przyjęcia, widoczne terminy magazynowania i status kontroli QC. Jeśli jeden produkt dotarł wcześniej, sprawdź, ile czasu mu pozostało, zanim zaczekasz na ostatnie zamówienie. Kieruj się datą przy danej pozycji."
        ],
        [
          "Zdecyduj, co wysłać razem",
          "Połącz zaakceptowane produkty dostępne na tej samej trasie. Rodzaj produktu lub opakowanie może zmienić dostępność tras. Gdy jeden produkt czeka na kontrolę, porównaj wysyłkę gotowych pozycji teraz z oczekiwaniem na jedną paczkę."
        ],
        [
          "Sprawdź spakowaną paczkę",
          "Porównaj liczbę sztuk z listą. Przed płatnością sprawdź adres, wagę, wymiary i dodatki do pakowania. Zanotuj numer paczki i numery umieszczonych w niej zamówień."
        ]
      ],
      "fees": [
        "Opłaty OrientDig – cena produktu i koszty dostawy",
        "Opłaty usługowe, dostawa krajowa i koszt całkowity",
        [
          "Zapisuj koszty etapami",
          "Przy zamówieniu zanotuj cenę wariantu, dostawę do magazynu i widoczne opłaty usługowe. Przy zgłoszeniu paczki zapisz wycenę wysyłki międzynarodowej oraz wybrane pakowanie lub ubezpieczenie. Zapisz też datę i walutę."
        ],
        [
          "Porównaj dwie oferty na równych zasadach",
          "Jeśli jeden produkt kosztuje 80 plus 15 za dostawę krajową, a drugi 92 plus 4, wstępne sumy wynoszą 95 i 96 w tej samej walucie. Wyceny wysyłki zagranicznej mogą się różnić po spakowaniu. Porównuj wybrany wariant i zbliżoną usługę."
        ],
        [
          "Zweryfikuj końcową kwotę",
          "Na ekranie płatności sprawdź, które koszty są ujęte. Przy płatności kartą i przewalutowaniu sprawdź też kwotę u wystawcy karty. Nieznane jeszcze opłaty docelowe trzymaj w budżecie osobno."
        ]
      ]
    }
  },
  "pt": {
    "faq": {
      "where-to-start": [
        "Por onde começo no catálogo da OrientDig?",
        "Pesquise um produto ou abra uma categoria. Compare algumas opções na CNFansSP e abra o link do vendedor do item desejado."
      ],
      "search": [
        "Como procuro um produto?",
        "O campo de busca envia a palavra-chave à CNFansSP. Se o nome exato der poucos resultados, tente uma categoria como Jersey."
      ],
      "photos": [
        "De onde vêm as fotos e os preços do catálogo?",
        "A prévia consulta a CNFansSP. O preço da variante escolhida e as cobranças finais aparecem na OrientDig."
      ],
      "categories": [
        "Para onde vão os links das categorias?",
        "Cada categoria abre a página correspondente na CNFansSP. O cartão do produto abre a página de detalhes desse item na CNFansSP."
      ],
      "ids": [
        "6667 e 7632511460 são o mesmo identificador?",
        "6667 identifica a página do catálogo da CNFansSP. O anúncio correspondente na Weidian usa o identificador 7632511460."
      ],
      "short-links": [
        "Como uso um link encurtado de um marketplace?",
        "Abra o link curto para encontrar o endereço completo do vendedor. Cole-o na OrientDig e compare o resultado importado com a página original."
      ],
      "register": [
        "Onde crio uma conta na OrientDig?",
        "Use o botão de cadastro para abrir a página oficial da OrientDig. O histórico dos pedidos e dos pacotes fica nessa plataforma."
      ],
      "marketplaces": [
        "De quais marketplaces posso importar produtos?",
        "A OrientDig lista Weidian, Taobao e 1688 entre os marketplaces compatíveis. Importe o endereço original do vendedor e verifique o resultado."
      ],
      "dead-link": [
        "O que faço se um link de produto da OrientDig parar de funcionar?",
        "Tente importar o link original do vendedor. Se a página saiu do ar, busque outro anúncio e confira vendedor e variante antes de pedir."
      ],
      "variant": [
        "Como escolho uma variante?",
        "Compare o nome da opção e a tabela de medidas do vendedor com o menu do anúncio importado. Revise a escolha no carrinho."
      ],
      "size": [
        "Como comparo tabelas de medidas?",
        "Meça uma peça semelhante que você já tenha entre os mesmos pontos e na mesma unidade. Confira a tabela da opção exata do vendedor."
      ],
      "order-charge": [
        "O que devo conferir antes de pagar pelo produto?",
        "Confira vendedor, variante, quantidade, preço e qualquer cobrança pela entrega do vendedor ao armazém exibida no pedido."
      ],
      "qc": [
        "O que são as fotos de controle de qualidade da OrientDig?",
        "São imagens da inspeção no armazém. Veja na galeria do seu pedido a cor, as etiquetas e o estado visível do item."
      ],
      "extra-photo": [
        "E se uma foto da inspeção não estiver clara?",
        "Peça uma foto aproximada da parte específica ou uma medição com os dois pontos visíveis. Informe o número do pedido e a imagem em dúvida."
      ],
      "compare-quotes": [
        "Como comparo cotações de frete?",
        "Use o mesmo destino, peso embalado, dimensões e opções de embalagem. Compare também rastreamento e cobertura."
      ],
      "volume": [
        "Por que as dimensões do pacote podem mudar o preço?",
        "Uma transportadora pode cobrar pelo peso volumétrico de um pacote grande. Compare o peso cobrado e as dimensões reais da embalagem em cada rota."
      ],
      "combine": [
        "Posso reunir vários pedidos em um pacote?",
        "Confira se os produtos chegaram ao armazém e se podem seguir pela mesma rota disponível. Revise a quantidade embalada antes de pagar."
      ],
      "storage": [
        "Onde consulto o prazo do armazém?",
        "Veja a data-limite de armazenamento exibida para o item antes de esperar a chegada dos demais pedidos."
      ],
      "track": [
        "Qual número de rastreamento devo usar?",
        "Consulte a referência do pedido para o trecho do vendedor ao armazém e o código do pacote para o envio internacional."
      ],
      "label": [
        "O que significa etiqueta criada?",
        "Significa que a etiqueta foi gerada. Procure um registro de aceite da transportadora ou uma atualização de trânsito posterior."
      ],
      "return": [
        "O que envio para solicitar uma devolução?",
        "Envie o número do pedido, a variante comprada, provas claras e o resultado desejado. Peça ao agente que confirme as condições e o frete de retorno."
      ],
      "refund": [
        "Quando devo perguntar sobre reembolso?",
        "Se identificar uma divergência na inspeção, consulte as opções enquanto o produto está no armazém e antes de acrescentá-lo a um pacote."
      ],
      "total": [
        "O que entra no custo total até o destino?",
        "Registre preço do produto, entrega doméstica, frete internacional e serviços opcionais. Liste à parte as cobranças aplicáveis no destino."
      ],
      "split": [
        "Quando vale dividir os itens em pacotes diferentes?",
        "Compare rotas, prazos de armazenamento e cotações. Separar pode ajudar se um item estiver atrasado ou sujeito a restrições da transportadora."
      ]
    },
    "guides": {
      "shipping-calculator": [
        "Calculadora de frete da OrientDig para comparar duas cotações",
        "Estimativa de frete, dimensões do pacote e custo até o destino",
        [
          "Simule o mesmo pacote",
          "Informe o mesmo destino e peso embalado para cada rota. Acrescente as dimensões assim que o armazém as informar. Se houver cobrança por peso volumétrico, a rota mais barata na simulação pode ficar mais cara após a embalagem. Registre o valor e a moeda."
        ],
        [
          "Compare um exemplo",
          "Imagine cotações de 24 e 30 na mesma moeda. A primeira exclui uma embalagem opcional, enquanto a segunda inclui essa embalagem, que vale 4. Acrescente 4 à primeira e compare 28 com 30. Veja também se ambas incluem seguro, rastreamento e as mesmas condições de entrega. Os valores são ilustrativos."
        ],
        [
          "Refaça a conta antes de pagar",
          "Some o subtotal dos produtos, a entrega ao armazém, a cotação da transportadora e as cobranças separadas que conseguir identificar. Refaça ambas as simulações se mudar o endereço, retirar uma caixa ou juntar itens. Confirme na tela final quanto o agente cobra."
        ]
      ],
      "qc-photos": [
        "Fotos da OrientDig para inspeção no armazém",
        "Fotos de controle de qualidade, medições e inspeção no armazém",
        [
          "Comece pela variante pedida",
          "Abra os detalhes do pedido e anote tamanho, cor e quantidade antes de olhar a galeria. Fotos de outros compradores mostram como o vendedor apresenta o produto. As imagens do seu pedido mostram o que você está avaliando."
        ],
        [
          "Examine as imagens em sequência",
          "Conte as peças e confira a cor na foto geral. Veja costuras, fechos, etiquetas e danos nas fotos aproximadas. Se o tamanho importar, peça uma foto com a fita estendida sobre o ponto exato e os dois extremos visíveis. Em uma camisa esportiva, especifique a largura do peito com a peça estendida e o comprimento do corpo separadamente."
        ],
        [
          "Decida com base nas imagens",
          "Guarde o número do pedido e marque a área que o agente deve examinar. Se houver reflexos ou dobras, peça outra foto primeiro. Se confirmar uma divergência, comunique o problema antes de o produto sair do armazém e confira as soluções disponíveis."
        ]
      ],
      "product-link": [
        "Links da OrientDig para converter um endereço da Weidian com segurança",
        "Conversão de links, tipo de marketplace e identificador de produto",
        [
          "Leia o endereço original",
          "Abra o link do vendedor e identifique o marketplace e o número do produto. No exemplo Jersey-60 da CNFansSP, a página do catálogo termina em 6667.html e o link da Weidian contém itemID=7632511460. É esse número do marketplace que indica qual produto o agente deve importar."
        ],
        [
          "Abra o anúncio na OrientDig",
          "Cole o endereço completo do vendedor no campo de busca. Um caminho direto da Weidian usa /product/?shop_type=weidian&id=7632511460. Se um link compartilhado ocultar o ID, abra-o e compare o endereço final com o resultado importado."
        ],
        [
          "Revise antes de adicionar ao carrinho",
          "Compare vendedor, nome, fotos e variante exata. Um conversor pode manter o ID de um anúncio que o vendedor já editou. Se o caminho direto falhar, importe o endereço completo. Use os dados atuais do vendedor e da opção para decidir."
        ]
      ],
      "spreadsheet": [
        "Como selecionar produtos no catálogo da OrientDig",
        "Catálogo, seleção de produtos e comparação de vendedores",
        [
          "Use termos curtos na pesquisa",
          "Busque um termo simples na CNFansSP. Se os resultados forem muito amplos, abra a categoria. Analise dois ou três anúncios adequados e guarde seus links originais, sem decidir de imediato pelo primeiro preço exibido."
        ],
        [
          "Anote os mesmos dados para cada opção",
          "Registre vendedor, identificador no marketplace, variante, data da consulta, preço e evidência das medidas. Um preço-base inferior pode corresponder a outra variante. Compare o tamanho ou a configuração exata na página atual de cada opção."
        ],
        [
          "Escolha o anúncio antes de comprar",
          "Revise os links dos vendedores quando for comprar e descarte URLs inacessíveis ou variantes alteradas. Abra o anúncio escolhido na OrientDig e verifique a importação antes de adicionar ao carrinho. Guarde o link original para localizar o pedido depois."
        ]
      ],
      "first-order": [
        "Como fazer o primeiro pedido na OrientDig",
        "Cadastro, carrinho e primeiro pedido",
        [
          "Prepare o link de origem",
          "Abra a página de cadastro da OrientDig. Antes de abrir o formulário de compra, tenha o endereço completo do marketplace e a cor ou o tamanho desejado. Importe o link e confira o vendedor e o anúncio exibidos."
        ],
        [
          "Revise o primeiro pagamento",
          "Escolha a variante exata e a quantidade, e confira as cobranças do produto e da entrega doméstica. Guarde o número do pedido e registre a variante. Se houver apenas um campo de observação, use os termos do vendedor e peça confirmação se houver ambiguidade."
        ],
        [
          "Revise também o pacote",
          "Quando o produto chegar ao armazém, confira as fotos antes de incluí-lo em um pacote. Na hora de solicitar o envio, revise a embalagem, o destino e as opções de frete. Guarde separadamente os números do produto e do pacote."
        ]
      ],
      "size-chart": [
        "Como ler a tabela de medidas do vendedor na OrientDig",
        "Tabela de medidas e seleção de variantes",
        [
          "Meça uma peça que já possui",
          "Coloque uma peça semelhante sobre uma superfície plana e use os pontos da tabela do vendedor. Em uma blusa, anote largura no peito, largura dos ombros e comprimento. Se a tabela usar circunferência total, compare com o dobro da largura plana quando o corte permitir."
        ],
        [
          "Compare a opção exata",
          "Use a tabela do anúncio e confira se cores ou modelos diferentes têm tabelas próprias. O mesmo tamanho indicado por letra pode ter medidas diferentes entre vendedores. Escolha a opção com o caimento desejado e guarde uma cópia datada da tabela."
        ],
        [
          "Esclareça medidas ambíguas",
          "Peça ao agente que confirme as unidades e os pontos de medição antes da compra. No armazém, solicite uma foto com a medida principal se o pedido oferecer esse serviço. Especifique os pontos e peça que deixem a peça estendida."
        ]
      ],
      "tracking": [
        "Rastreamento da OrientDig para pedidos e pacotes",
        "Estado no armazém e rastreamento do pacote",
        [
          "Identifique o trecho que você quer acompanhar",
          "O vendedor envia o produto ao armazém primeiro. A transportadora internacional recebe outro pacote depois. Consulte os detalhes do pedido para o primeiro trecho e a página do pacote para o internacional. Anote as duas referências se estiver esperando vários itens."
        ],
        [
          "Confira o registro mais recente",
          "Verifique se aparece criação de etiqueta, aceite da transportadora ou trânsito. São etapas distintas. Abra o link da transportadora do pacote, insira o número internacional e compare o horário e a descrição da atualização mais recente."
        ],
        [
          "Faça uma pergunta precisa",
          "Se o estado estiver atrasado segundo o serviço indicado no pedido, informe número do pedido ou pacote, data do último registro e destino. Num pacote consolidado, esclareça se falta um produto no armazém ou se a dúvida é sobre a encomenda expedida."
        ]
      ],
      "returns": [
        "Devoluções na OrientDig e o que preparar para falar com o agente",
        "Devoluções, reembolsos e fotos do armazém",
        [
          "Abra o pedido correto",
          "Confira se o produto está no armazém e se o pedido oferece devolução ou troca. As condições do vendedor e a etapa do pedido afetam as opções. Deixe o produto de fora dos pacotes enquanto a questão estiver pendente."
        ],
        [
          "Reúna a documentação necessária",
          "Guarde a variante comprada, a referência do anúncio, o número do pedido e duas ou três imagens claras. Descreva a divergência, por exemplo uma peça comprada em preto que chegou azul. Se a etiqueta estiver ilegível, peça outra foto primeiro."
        ],
        [
          "Confirme as condições com o agente",
          "Diga se quer troca ou reembolso e pergunte sobre prazos e frete de retorno. Guarde a resposta e acompanhe a atualização do pedido. Se o pacote já tiver sido enviado ao exterior, consulte as opções de suporte do próprio pacote."
        ]
      ],
      "warehouse": [
        "Como consolidar pedidos na OrientDig sem perder prazos de armazenamento",
        "Armazenamento, armazém e consolidação",
        [
          "Monte uma lista para o pacote",
          "Anote número do pedido, data de chegada, prazo de armazenamento exibido e estado da inspeção. Antes de esperar pelo último vendedor, veja quanto tempo resta para o produto que chegou primeiro. Use a data de expiração exibida no seu pedido."
        ],
        [
          "Decida quais produtos vão juntos",
          "Agrupe itens aprovados que possam seguir pela mesma rota disponível. O tipo de produto ou a embalagem pode mudar as opções de envio. Se um item precisar de nova inspeção, compare o envio imediato dos demais com a espera por um único pacote."
        ],
        [
          "Confira o pacote embalado",
          "Compare a contagem de itens com sua lista. Confira endereço, peso, dimensões e embalagem opcional antes do pagamento. Anote o número do pacote e os pedidos nele para consultar o envio certo depois."
        ]
      ],
      "fees": [
        "Como separar o preço do produto do frete na OrientDig",
        "Taxas de serviço, frete doméstico e custo total",
        [
          "Registre os custos por etapa",
          "Na compra, anote o preço da variante e as cobranças de serviço ou entrega até o armazém. Ao solicitar o pacote, registre a cotação internacional e o preço da embalagem ou seguro selecionado. Guarde a data e a moeda de cada valor."
        ],
        [
          "Compare anúncios nas mesmas condições",
          "Se um produto custa 80 mais 15 de frete doméstico e outro custa 92 mais 4, os totais iniciais são 95 e 96 na mesma moeda. O frete internacional pode mudar após a embalagem. Compare a variante pretendida e serviços equivalentes de transporte."
        ],
        [
          "Revise a tela final",
          "Confirme no pagamento quais custos estão inclusos. Se pagar com cartão e houver conversão, consulte também o que o emissor exibe. Deixe cobranças ainda desconhecidas no destino em uma linha separada do orçamento."
        ]
      ]
    }
  },
  "ro": {
    "faq": {
      "where-to-start": [
        "Cum încep să folosesc catalogul OrientDig?",
        "Caută un produs sau deschide o categorie. Compară câteva rezultate din CNFansSP, apoi deschide linkul vânzătorului pentru produsul dorit."
      ],
      "search": [
        "Cum caut un produs?",
        "Câmpul de căutare trimite cuvântul-cheie către CNFansSP. Încearcă un termen de categorie, cum ar fi Jersey, dacă numele exact dă puține rezultate."
      ],
      "photos": [
        "De unde provin fotografiile și prețurile din catalog?",
        "Previzualizarea le citește din CNFansSP. Prețul variantei alese și costurile de la finalizarea comenzii apar în OrientDig."
      ],
      "categories": [
        "Unde duc linkurile către categorii?",
        "Fiecare categorie deschide pagina corespunzătoare din CNFansSP. Un card de produs deschide pagina de detalii a produsului în același catalog."
      ],
      "ids": [
        "Este 6667 același identificator cu 7632511460?",
        "6667 identifică pagina din catalogul CNFansSP. Anunțul corespunzător din Weidian are identificatorul 7632511460."
      ],
      "short-links": [
        "Cum folosesc un link scurt de pe o platformă de cumpărături?",
        "Deschide linkul scurt pentru a găsi adresa completă a vânzătorului. Lipește adresa în OrientDig și compară anunțul importat cu pagina originală."
      ],
      "register": [
        "Unde îmi creez un cont OrientDig?",
        "Butonul de înregistrare deschide pagina oficială OrientDig. Acolo găsești istoricul comenzilor și al coletelor."
      ],
      "marketplaces": [
        "De pe ce platforme pot importa produse?",
        "OrientDig include Weidian, Taobao și 1688 printre platformele acceptate. Importă adresa originală și verifică rezultatul."
      ],
      "dead-link": [
        "Ce fac dacă un link de produs OrientDig nu mai funcționează?",
        "Încearcă să imporți linkul original. Dacă pagina vânzătorului a dispărut, caută alt anunț și verifică vânzătorul și varianta înainte de comandă."
      ],
      "variant": [
        "Cum aleg o variantă?",
        "Compară denumirea opțiunii și tabelul de mărimi ale vânzătorului cu opțiunile din anunțul importat. Verifică din nou în coș."
      ],
      "size": [
        "Cum compar tabelele de mărimi?",
        "Măsoară o haină similară pe care o ai, între aceleași puncte și în aceeași unitate. Folosește tabelul asociat variantei exacte."
      ],
      "order-charge": [
        "Ce verific înainte să plătesc produsul?",
        "Verifică vânzătorul, varianta, cantitatea, prețul și orice cost de transport de la vânzător la depozit afișat în comandă."
      ],
      "qc": [
        "Ce sunt fotografiile de control al calității din OrientDig?",
        "Sunt imagini făcute la inspecția din depozit. Folosește galeria comenzii proprii pentru a verifica nuanța, etichetele și starea vizibilă."
      ],
      "extra-photo": [
        "Dacă o fotografie de inspecție este neclară?",
        "Cere un prim-plan sau o fotografie de măsurare cu ambele capete vizibile. Precizează numărul comenzii și imaginea neclară."
      ],
      "compare-quotes": [
        "Cum compar ofertele de transport?",
        "Folosește aceeași destinație, greutate și dimensiuni ale coletului ambalat și aceleași opțiuni de ambalare. Compară prețul, urmărirea și acoperirea."
      ],
      "volume": [
        "De ce contează dimensiunile coletului?",
        "Pentru colete voluminoase, transportatorul poate factura greutatea volumetrică. Compară greutatea facturată și dimensiunile ambalajului pe fiecare rută."
      ],
      "combine": [
        "Pot combina mai multe comenzi într-un colet?",
        "Verifică dacă toate produsele au ajuns la depozit și pot călători pe aceeași rută disponibilă. Verifică numărul de articole ambalate înainte de plată."
      ],
      "storage": [
        "Unde verific termenul de depozitare?",
        "Folosește termenul afișat pentru articolul respectiv înainte să aștepți sosirea altor comenzi."
      ],
      "track": [
        "Ce număr de urmărire folosesc?",
        "Pentru segmentul vânzător–depozit verifică referința comenzii. Pentru transportul internațional folosește codul de urmărire al coletului."
      ],
      "label": [
        "Ce înseamnă că eticheta a fost creată?",
        "Eticheta a fost generată. Caută confirmarea preluării de către transportator sau o scanare ulterioară."
      ],
      "return": [
        "Ce trimit pentru a solicita un retur?",
        "Trimite numărul comenzii, varianta comandată, dovezi clare și soluția dorită. Cere agentului să confirme condițiile și costul transportului de retur."
      ],
      "refund": [
        "Când întreb despre rambursare?",
        "Dacă inspecția arată o diferență, întreabă ce opțiuni ai cât timp articolul este încă în depozit și înainte de a-l adăuga la un colet."
      ],
      "total": [
        "Ce intră în costul total până la destinație?",
        "Notează prețul produsului ales, livrarea internă, transportul internațional și serviciile opționale. Calculează separat taxele aplicabile la destinație."
      ],
      "split": [
        "Când ar trebui să împart articolele în colete diferite?",
        "Compară rutele, termenele de depozitare și cotațiile. Separarea poate ajuta dacă un articol întârzie sau dacă i se aplică alte restricții."
      ]
    },
    "guides": {
      "shipping-calculator": [
        "Calculatorul de transport OrientDig pentru compararea a două cotații",
        "Estimarea transportului, dimensiunile coletului și costul total",
        [
          "Cere cotații pentru același colet",
          "Introdu aceeași destinație și aceeași greutate după ambalare pe fiecare rută. Adaugă dimensiunile când le comunică depozitul. O rută aparent mai ieftină poate deveni mai scumpă dacă tariful se bazează pe greutatea volumetrică. Notează suma și moneda."
        ],
        [
          "Compară un exemplu concret",
          "Să presupunem că două cotații sunt 24 și 30 în aceeași monedă. Prima exclude ambalajul opțional, iar a doua include ambalaj de 4. Adaugă ambalajul la prima și compară 28 cu 30. Verifică asigurarea, urmărirea și condițiile de livrare. Sumele sunt ilustrative."
        ],
        [
          "Verifică din nou înainte să plătești",
          "Adună subtotalul produselor, livrarea până la depozit, cotația transportatorului și taxele evidențiate separat. Schimbarea adresei, scoaterea unei cutii sau combinarea articolelor impun recalcularea ambelor cotații. Confirmă suma efectivă pe ecranul final al coletului."
        ]
      ],
      "qc-photos": [
        "Fotografiile OrientDig și verificările la inspecția din depozit",
        "Fotografii de control al calității, măsurători și inspecție",
        [
          "Pornește de la varianta comandată",
          "Notează mărimea, culoarea și cantitatea din detaliile comenzii înainte să consulți galeria. Fotografiile altor cumpărători arată cum prezintă vânzătorul articolul. Fotografiile propriei comenzi arată articolul pe care îl evaluezi."
        ],
        [
          "Examinează imaginile în ordine",
          "Verifică numărul și culoarea în fotografia de ansamblu. Caută cusăturile, închiderile, etichetele și defectele în prim-plan. Pentru mărime, cere ca ruleta să fie întinsă între punctele exacte, cu ambele capete vizibile. Pentru un tricou sport, precizează separat lățimea pieptului și lungimea pe plat."
        ],
        [
          "Ia o decizie pe baza dovezilor",
          "Păstrează numărul comenzii și încercuiește zona de verificat. Dacă lumina reflectată sau cutele fac imaginea neclară, cere un alt unghi. Semnalează diferența confirmată cât timp articolul este în depozit și verifică opțiunile de soluționare."
        ]
      ],
      "product-link": [
        "Cum convertești corect un link Weidian pentru OrientDig",
        "Conversie de linkuri, tip de platformă și identificator de produs",
        [
          "Citește adresa originală",
          "Deschide linkul vânzătorului și identifică platforma și numărul produsului. Pentru Jersey-60 din CNFansSP, pagina catalogului se termină în 6667.html, iar linkul Weidian conține itemID=7632511460. Numărul de pe platformă identifică produsul care trebuie importat."
        ],
        [
          "Deschide articolul în OrientDig",
          "Lipește adresa completă a vânzătorului în câmpul de căutare. O rută Weidian directă este /product/?shop_type=weidian&id=7632511460. Dacă un link scurt ascunde identificatorul, deschide-l mai întâi și compară adresa finală cu rezultatul importat."
        ],
        [
          "Verifică înainte să adaugi în coș",
          "Compară vânzătorul, numele articolului, imaginile și varianta exactă. Un convertor poate păstra numărul unor anunțuri modificate. Dacă ruta directă nu se încarcă, încearcă adresa completă. Decide pe baza informațiilor actuale despre vânzător și variantă."
        ]
      ],
      "spreadsheet": [
        "Cum alegi produse din catalogul OrientDig",
        "Catalog, selecție de produse și compararea vânzătorilor",
        [
          "Pornește cu o căutare scurtă",
          "Caută un termen simplu pe CNFansSP. Deschide categoria dacă ai prea multe rezultate. Alege două sau trei anunțuri plauzibile și păstrează linkurile originale, fără să le ordonezi doar după primul preț afișat."
        ],
        [
          "Notează date comparabile",
          "Pentru fiecare candidat, notează vânzătorul, identificatorul de pe platformă, varianta, data, prețul și informațiile de mărime. Un preț de bază mai mic poate fi al altei variante. Compară dimensiunea sau configurația exactă din pagina actuală a agentului."
        ],
        [
          "Transformă lista scurtă într-o comandă",
          "Reverifică linkurile înainte de comandă și elimină adresele nefuncționale și variantele schimbate. Deschide anunțul ales în OrientDig și verifică articolul importat înainte de a-l adăuga în coș. Păstrează linkul de origine."
        ]
      ],
      "first-order": [
        "Cum plasezi prima comandă în OrientDig",
        "Înregistrare, coș și prima comandă",
        [
          "Pregătește linkul de origine",
          "Începe la pagina de înregistrare OrientDig. Pregătește adresa completă a vânzătorului și culoarea sau mărimea dorită înainte de formularul de cumpărare. Importă linkul și verifică vânzătorul și anunțul afișat."
        ],
        [
          "Verifică prima plată",
          "Alege varianta exactă și cantitatea, apoi verifică prețul articolului și livrarea internă. Păstrează numărul comenzii și varianta aleasă. Dacă există doar un câmp de observații, folosește denumirea dată de vânzător și cere lămuriri dacă formularul este ambiguu."
        ],
        [
          "Verifică separat coletul",
          "Când articolul ajunge la depozit, examinează fotografiile înainte de a-l pune într-un colet. La trimitere verifică ambalajul, destinația și variantele de transport. Notează numărul coletului separat de numărul comenzii."
        ]
      ],
      "size-chart": [
        "Cum citești tabelul de mărimi al vânzătorului pe OrientDig",
        "Tabele de mărimi și alegerea variantei",
        [
          "Măsoară o haină pe care o ai",
          "Așază o haină similară pe o suprafață plată și măsoară punctele din tabelul vânzătorului. Pentru partea de sus, notează lățimea pieptului și a umerilor și lungimea. Dacă tabelul indică circumferința, compară cu dublul lățimii pe plat unde permite croiala."
        ],
        [
          "Compară opțiunea exactă",
          "Verifică tabelul anunțului și vezi dacă există tabele distincte pe culori sau modele. Aceeași literă poate desemna dimensiuni diferite între vânzători. Alege măsurile potrivite și salvează o copie datată a tabelului."
        ],
        [
          "Clarifică un tabel ambiguu",
          "Cere agentului să confirme unitatea și punctele măsurate înainte de cumpărare. Dacă există serviciul de măsurare la depozit, cere o fotografie a dimensiunii esențiale. Specifică punctele de măsurare și cere ca haina să fie așezată pe plat."
        ]
      ],
      "tracking": [
        "Cum urmărești o comandă și coletul OrientDig",
        "Starea la depozit și urmărirea coletului",
        [
          "Identifică transportul corect",
          "Vânzătorul trimite mai întâi articolul la depozit. Transportatorul internațional primește un colet separat ulterior. Verifică pagina comenzii pentru segmentul intern și pagina coletului pentru cel internațional. Notează ambele referințe dacă aștepți mai multe articole."
        ],
        [
          "Citește ultimul eveniment",
          "Verifică dacă urmărirea afișează etichetă creată, colet preluat sau deplasare. Sunt etape diferite. Introdu codul internațional în linkul transportatorului și compară ora și descrierea ultimului eveniment."
        ],
        [
          "Pune o întrebare precisă",
          "Dacă actualizarea întârzie conform serviciului afișat, indică numărul comenzii sau al coletului, ultima scanare și data ei, apoi destinația. Pentru un colet consolidat, precizează dacă lipsește un articol din depozit sau dacă întrebarea privește coletul expediat."
        ]
      ],
      "returns": [
        "Retururi OrientDig și ce să pregătești pentru agent",
        "Retururi, rambursări și dovezi din depozit",
        [
          "Deschide comanda exactă",
          "Verifică dacă articolul este încă în depozit și dacă ecranul comenzii oferă retur sau schimb. Condițiile vânzătorului și stadiul comenzii pot schimba opțiunile. Ține articolul cu problema nerezolvată în afara coletelor pregătite."
        ],
        [
          "Adună dovezile relevante",
          "Păstrează varianta, referința anunțului, numărul comenzii și două sau trei imagini relevante. Descrie diferența concret, de exemplu ai ales negru și ai primit albastru. Dacă eticheta nu se vede clar, cere încă o fotografie."
        ],
        [
          "Confirmă condițiile cu agentul",
          "Spune dacă vrei înlocuire sau rambursare. Întreabă despre termen și transportul de retur. Salvează răspunsul și urmărește starea comenzii. Dacă a plecat deja coletul internațional, consultă opțiunile de asistență ale coletului."
        ]
      ],
      "warehouse": [
        "Cum consolidezi comenzi la OrientDig fără să depășești termenul de depozitare",
        "Depozitare, depozit și consolidare",
        [
          "Fă o listă a produselor din colet",
          "Notează numărul comenzii, data sosirii, termenul de depozitare și starea inspecției. Dacă un produs a sosit devreme, consultă termenul afișat pentru el înainte să aștepți ultimul vânzător."
        ],
        [
          "Decide ce poți trimite împreună",
          "Grupează produsele acceptate care pot călători pe aceeași rută. Tipul produsului sau ambalajul poate schimba opțiunile. Dacă un articol așteaptă inspecția, compară expedierea celor pregătite cu așteptarea unui singur colet consolidat."
        ],
        [
          "Verifică produsul ambalat și datele coletului",
          "Compară numărul de articole împachetate cu lista. Verifică adresa, greutatea, dimensiunile și ambalajul opțional înainte de plată. Notează numărul coletului și comenzile din el pentru viitoarele întrebări despre transport."
        ]
      ],
      "fees": [
        "Cum separi prețul produsului de livrare în OrientDig",
        "Taxe de serviciu, transport intern și cost total",
        [
          "Înregistrează costurile pe etape",
          "La comandă notează prețul variantei și costurile afișate pentru serviciu sau livrare până la depozit. La expedierea coletului, notează cotația internațională și serviciile de ambalare sau asigurare alese. Păstrează suma, data și moneda."
        ],
        [
          "Compară anunțurile în condiții echivalente",
          "Dacă un articol costă 80 plus 15 livrare internă, iar altul 92 plus 4, totalurile inițiale sunt 95 și 96 în aceeași monedă. Cotațiile internaționale pot diferi după ambalare. Compară variantele dorite la același nivel de transport."
        ],
        [
          "Verifică ecranul final",
          "Consultă suma de la plată pentru a confirma costurile incluse. Pentru card cu conversie valutară, verifică separat suma afișată de emitentul cardului. Trece costurile necunoscute la destinație pe o linie separată a bugetului."
        ]
      ]
    }
  },
  "sv": {
    "faq": {
      "where-to-start": [
        "Hur kommer jag i gång med ett OrientDig-kalkylblad?",
        "Sök på ett produktord eller öppna en kategori. Jämför några poster på CNFansSP och öppna sedan säljarens länk för varan du vill ha."
      ],
      "search": [
        "Hur söker jag efter en vara?",
        "Sökfältet skickar ditt sökord till CNFansSP. Prova ett kategoriord som Jersey om det exakta produktnamnet ger få träffar."
      ],
      "photos": [
        "Varifrån kommer bilderna och priserna i katalogen?",
        "Förhandsvisningen hämtar dem från CNFansSP. Pris för vald variant och kostnader vid betalning visas i OrientDig."
      ],
      "categories": [
        "Vart leder kategorilänkarna?",
        "Varje kategori öppnar motsvarande sida på CNFansSP. Ett produktkort öppnar varans detaljsida på CNFansSP."
      ],
      "ids": [
        "Är 6667 samma id som 7632511460?",
        "6667 identifierar katalogsidan på CNFansSP. Den länkade varan har artikel-id 7632511460 på Weidian."
      ],
      "short-links": [
        "Vad gör jag med en förkortad marknadsplatslänk?",
        "Öppna kortlänken för att hitta säljarens fullständiga adress. Klistra in adressen i OrientDig och jämför den importerade annonsen med säljarens sida."
      ],
      "register": [
        "Var registrerar jag mig för OrientDig?",
        "Registreringsknappen öppnar OrientDigs officiella registreringssida. Där hanterar du dina beställningar och tidigare paket."
      ],
      "marketplaces": [
        "Från vilka marknadsplatser kan jag importera varor?",
        "OrientDig stöder bland annat Weidian, Taobao och 1688. Importera säljarens ursprungliga webbadress och kontrollera resultatet."
      ],
      "dead-link": [
        "Vad gör jag om en produktlänk till OrientDig slutar fungera?",
        "Prova att importera säljarens ursprungslänk. Om säljarsidan är borta, leta efter en annan annons och kontrollera säljare och variant före beställning."
      ],
      "variant": [
        "Hur väljer jag en variant?",
        "Jämför säljarens alternativ och storlekstabell med rullistan i den importerade annonsen. Kontrollera valet igen i varukorgen."
      ],
      "size": [
        "Hur jämför jag storlekstabeller?",
        "Mät ett liknande plagg du äger, med samma måttpunkter och enhet. Kontrollera tabellen för just det alternativ som säljaren erbjuder."
      ],
      "order-charge": [
        "Vad bör jag kontrollera innan jag betalar för varan?",
        "Kontrollera säljare, variant, antal, pris och eventuell frakt från säljaren till lagret som visas i den aktuella beställningen."
      ],
      "qc": [
        "Vad är QC-foton i OrientDig?",
        "Det är bilder från kvalitetskontrollen på lagret. Öppna bildgalleriet för din beställning för att kontrollera varans färg, etiketter och synliga skick."
      ],
      "extra-photo": [
        "Vad gör jag om ett QC-foto är otydligt?",
        "Be om en närbild av en viss del eller en mätbild där båda mätpunkterna syns. Ange ordernumret och bilden som är otydlig."
      ],
      "compare-quotes": [
        "Hur jämför jag fraktpriser?",
        "Använd samma destination, packade vikt, mått och emballage för varje offert. Jämför spårning och täckning utöver priset."
      ],
      "volume": [
        "Varför kan paketets mått påverka kostnaden?",
        "Transportören kan använda volymvikt för skrymmande paket. Jämför debiterad vikt och faktiska paketmått för varje alternativ."
      ],
      "combine": [
        "Kan jag slå ihop flera beställningar till ett paket?",
        "Kontrollera att varorna kommit till lagret och kan skickas med samma alternativ. Kontrollera antalet packade artiklar innan du betalar."
      ],
      "storage": [
        "Var ser jag sista dagen för lagerförvaring?",
        "Kontrollera förvaringsdatumet för den enskilda lagervaran innan du väntar på andra beställningar."
      ],
      "track": [
        "Vilket spårningsnummer ska jag använda?",
        "Använd varans beställningsreferens på sträckan från säljare till lager och paketets spårningsnummer för den internationella frakten."
      ],
      "label": [
        "Vad innebär det att fraktetiketten har skapats?",
        "En fraktetikett har tagits fram. Leta efter att transportören har tagit emot paketet eller en senare skanning som visar nästa steg."
      ],
      "return": [
        "Vad ska jag skicka med i en returförfrågan?",
        "Skicka ordernummer, beställd variant, tydligt underlag och vilken lösning du vill ha. Be agenten bekräfta villkor och fraktkostnader."
      ],
      "refund": [
        "När ska jag fråga om återbetalning?",
        "Om kvalitetskontrollen visar en avvikelse, fråga om alternativen medan varan ligger kvar på lagret och innan du lägger till den i ett paket."
      ],
      "total": [
        "Vad ingår i den totala kostnaden fram till leverans?",
        "Anteckna varupris, inrikes leverans, utlandsfrakt och tillval. Redovisa eventuella avgifter på destinationen separat."
      ],
      "split": [
        "När bör jag dela upp varor i flera paket?",
        "Jämför fraktalternativ, förvaringsfrister och offerter. Det kan vara bra att dela upp om någon vara dröjer eller har andra transportbegränsningar."
      ]
    },
    "guides": {
      "shipping-calculator": [
        "OrientDigs fraktkalkylator: jämför två paketofferter",
        "fraktberäkning, paketmått och total kostnad fram till leverans",
        [
          "Räkna på samma paket",
          "Ange samma destination och packade vikt för varje alternativ. Lägg till måtten när lagret rapporterar dem. En frakt som först ser billigare ut kan kosta mer efter packning om den debiteras efter volymvikt. Anteckna offertbelopp och valuta."
        ],
        [
          "Räkna på ett exempel",
          "Två offerter är på 24 respektive 30 i samma valuta. Den första inkluderar inget extra emballage, medan den andra omfattar emballage värt 4. Lägg till samma emballage i den första och jämför 28 med 30. Kontrollera försäkring, spårning och leveransvillkor. Beloppen är bara ett exempel."
        ],
        [
          "Kontrollera igen före betalning",
          "Lägg ihop varusumma, frakt från säljare till lager, transportörens offert och särskilda avgifter. Beräkna båda offerterna igen om du ändrar adressen, tar bort en kartong eller slår ihop varor. Kontrollera vad agenten faktiskt tar betalt på den sista paketsidan."
        ]
      ],
      "qc-photos": [
        "QC-foton i OrientDig: checklista för lagerkontroll",
        "QC-foton, mått och kvalitetskontroll på lagret",
        [
          "Börja med den beställda varianten",
          "Öppna orderinformationen och anteckna storlek, färg och antal innan du tittar i galleriet. En annan köpares bild kan visa hur säljaren presenterar varan. Bilderna för din beställning visar den vara som du själv ska bedöma."
        ],
        [
          "Gå igenom bilderna i följd",
          "Räkna artiklarna och kontrollera färgen i översiktsbilden. Studera sömmar, stängningar, etiketter och synliga skador i närbild. Be vid behov om en bild med måttbandet plant vid rätt ställe och båda ändpunkterna synliga. På en matchtröja har bröstbredd och längd olika mätpunkter. Ange därför måtten separat."
        ],
        [
          "Fatta beslut med hjälp av bilderna",
          "Spara ordernumret och ringa in området som agenten ska titta på. Be först om en annan vinkel om reflexer eller veck skymmer. Rapportera en bekräftad avvikelse medan varan är kvar på lagret och kontrollera vilka lösningar din beställning erbjuder."
        ]
      ],
      "product-link": [
        "Produktlänkar i OrientDig: konvertera en Weidian-adress säkert",
        "länkkonverterare, butikstyp och artikelnummer",
        [
          "Läs den ursprungliga webbadressen",
          "Öppna säljarens ursprungslänk och identifiera marknadsplatsen och artikelnumret. I CNFansSP-exemplet Jersey-60 slutar katalogsidan på 6667.html och Weidian-länken innehåller itemID=7632511460. Marknadsplatsens artikelnummer berättar vilken vara agenten ska importera."
        ],
        [
          "Öppna länken i OrientDig",
          "Klistra in säljarens fullständiga originaladress i OrientDigs sökfält. Den direkta Weidian-sökvägen är /product/?shop_type=weidian&id=7632511460. Om en kortlänk döljer marknadsplatsens id, öppna den först och jämför slutadressen med det importerade resultatet."
        ],
        [
          "Kontrollera innan du lägger varan i varukorgen",
          "Jämför säljare, namn, foton och exakt variant. En konverterare kan föra över ett giltigt artikelnummer även efter att säljaren har ändrat annonsen. Prova säljarens fullständiga webbadress om direktlänken inte öppnas. Fatta köpbeslutet utifrån aktuell säljare och variant."
        ]
      ],
      "spreadsheet": [
        "Så använder du ett OrientDig-kalkylblad för att välja ut fynd",
        "kalkylblad, fynd och jämförelser mellan säljare",
        [
          "Börja med en kort sökning",
          "Sök på ett enkelt produktord i CNFansSP och prova en kategorisida om du får för många träffar. Öppna två eller tre intressanta annonser i stället för att sortera allt på första synliga priset. Spara deras ursprungliga marknadsplatslänkar."
        ],
        [
          "Anteckna jämförbara uppgifter",
          "Spara säljare, artikel-id, variant, kontrolldatum, säljarpris och underlag för storleksvalet. En lägre grundkostnad kan gälla en annan variant. Jämför den exakta storleken eller konfigurationen på agentens aktuella sida för varje vara."
        ],
        [
          "Gör urvalslistan till en beställning",
          "Granska säljlänkarna igen när du är redo att beställa. Ta bort länkar som inte fungerar och varor med ändrade varianter. Öppna vald annons i OrientDig och kontrollera den importerade varan före köp. Spara ursprungslänken för att kunna hitta beställningen senare."
        ]
      ],
      "first-order": [
        "Så beställer du från OrientDig första gången",
        "registrering, varukorg och första beställning",
        [
          "Förbered källänken",
          "Börja på OrientDigs registreringssida. Ha marknadsplatsens fullständiga originaladress och önskad storlek eller färg redo innan du öppnar beställningsformuläret. Importera länken och kontrollera att säljare och annons stämmer med uppgifterna i katalogen."
        ],
        [
          "Granska den första betalningen",
          "Välj exakt variant och antal och kontrollera pris och inrikes leverans. Spara ordernummer och notera varianten. Om formuläret bara har ett kommentarsfält, använd säljarens beskrivning av alternativet och be om förtydligande vid behov."
        ],
        [
          "Granska paketet separat",
          "Kontrollera lagerbilderna innan du lägger till varan i ett paket. Kontrollera emballage, destination och frakt vid inlämning av paketet. Spara paketnumret separat från ordernumret för varan."
        ]
      ],
      "size-chart": [
        "Storlekar i OrientDig: läs säljarens storlekstabell före köp",
        "storlekstabell och variantval",
        [
          "Mät ett plagg du redan äger",
          "Lägg ett liknande plagg plant och mät punkterna som visas i säljarens tabell. Notera bröstbredd, axelbredd och längd för en överdel. Om tabellen visar hela omkretsen kan du jämföra med dubbla bredden där plaggkonstruktionen tillåter det."
        ],
        [
          "Jämför rätt variant",
          "Använd tabellen i annonsen och se om olika färger eller modeller har separata tabeller. Samma bokstavsstorlek kan ge olika mått mellan säljare. Välj den variant som ger önskad passform och spara tabellen med datum."
        ],
        [
          "Red ut en otydlig storlekstabell",
          "Be agenten bekräfta enheten och mätpunkterna före köp. På lagret kan en mätbild bekräfta ett viktigt mått om det finns en sådan tjänst för din beställning. Be om synliga mätpunkter och ett plant plagg."
        ]
      ],
      "tracking": [
        "Spårning i OrientDig: följ en order och dess paket",
        "lagerstatus och paketspårning",
        [
          "Identifiera vilken försändelse du menar",
          "Säljaren skickar först varan till lagret. Senare får den internationella transportören ett separat paket. Följ första sträckan i vyn för varans beställning och utrikesfrakten i paketvyn. Spara båda referenserna om du väntar på flera varor."
        ],
        [
          "Läs den senaste händelsen",
          "Kontrollera om spårningen visar en skapad etikett, transportörens mottagning eller rörelse. Det är olika steg. Öppna transportörens länk från paketvyn med paketnumret och jämför tidpunkt och text för senaste händelse."
        ],
        [
          "Ställ en preciserad fråga",
          "Om statusen dröjer enligt villkoren i ordern, ange order- eller paketnummer, senaste skanning med datum samt destination. Ange för ett samlastat paket om frågan gäller en saknad vara på lagret eller det skickade paketet."
        ]
      ],
      "returns": [
        "Retur hos OrientDig: förbered detta innan du kontaktar agenten",
        "retur, återbetalning och underlag från lagret",
        [
          "Öppna rätt beställning",
          "Kontrollera om varan finns kvar på lagret och om beställningssidan erbjuder retur eller byte. Säljarens villkor och beställningens status kan avgöra vad som är möjligt. Lämna varor med pågående ärenden utanför paket du ska skicka in."
        ],
        [
          "Samla relevant underlag",
          "Spara beställd variant, säljarens annonsreferens, ordernummer och två eller tre bilder på felet. Beskriv vad som avviker, exempelvis att en svart vara beställdes och en blå kom fram. Be om en ny bild om etiketten inte framgår tydligt."
        ],
        [
          "Bekräfta villkoren med agenten",
          "Säg om du vill ha en ersättningsvara eller återbetalning och fråga om tidsfrister och returfrakt. Spara svaret och följ orderstatus. Om paketet redan skickats utomlands, se hjälpalternativen för det paketet."
        ]
      ],
      "warehouse": [
        "Lagerförvaring i OrientDig: slå ihop beställningar i tid",
        "förvaring, lager och samlastning",
        [
          "Skapa en checklista för paketet",
          "Lista ordernummer, ankomstdatum, synlig förvaringsfrist och QC-status. När en vara kommit före de andra, se hur länge den kan ligga kvar innan du väntar på sista säljaren. Använd slutdatumet för din beställning."
        ],
        [
          "Välj vad som kan samlastas",
          "Gruppera godkända varor som kan gå med samma fraktalternativ. En annan produkttyp eller annat emballage kan påverka alternativen. Om en vara kräver mer kontroll, jämför att skicka de klara varorna nu med att vänta på ett samlat paket."
        ],
        [
          "Granska det packade paketet",
          "Stäm av antalet varor med din lista. Kontrollera leveransadress, vikt, mått och extra emballage före betalning. Notera paketnummer och vilka ordernummer som ingår så att senare spårningsfrågor avser rätt försändelse."
        ]
      ],
      "fees": [
        "Avgifter i OrientDig: skilj varans pris från fraktkostnader",
        "serviceavgifter, inrikes frakt och totalkostnad",
        [
          "Anteckna kostnaderna steg för steg",
          "När du beställer varan, skriv ner variantens pris och eventuell frakt eller avgift från säljare till lager. När du lämnar in paketet, notera internationell fraktoffert och valt emballage eller försäkring. Behåll datum och valuta för varje belopp."
        ],
        [
          "Jämför två annonser på lika villkor",
          "Om den ena annonsen kostar 80 plus 15 för inrikes leverans och den andra 92 plus 4, blir de första summorna 95 och 96 i samma valuta. Internationell frakt kan skilja sig efter packning. Jämför den variant och servicenivå du avser att välja."
        ],
        [
          "Stäm av sista betalningssidan",
          "Kontrollera vilka utgifter som ingår i beloppet vid betalning. Kontrollera kortutgivarens valutaomräkning separat om den används. Lägg okända avgifter på destinationen på en egen rad i budgeten."
        ]
      ]
    }
  },
  "nl": {
    "faq": {
      "where-to-start": [
        "Hoe begin ik met een OrientDig-spreadsheet?",
        "Zoek op een productterm of open een categorie. Vergelijk een paar vermeldingen op CNFansSP en open de verkoperslink bij het gewenste artikel."
      ],
      "search": [
        "Hoe zoek ik een artikel?",
        "Het zoekveld stuurt je zoekterm naar CNFansSP. Probeer een categorie zoals Jersey als de exacte productnaam weinig oplevert."
      ],
      "photos": [
        "Waar komen de catalogusfoto’s en prijzen vandaan?",
        "De preview haalt ze op bij CNFansSP. De prijs van de gekozen variant en de afrekenkosten staan in OrientDig."
      ],
      "categories": [
        "Waar brengen de categorielinks me naartoe?",
        "Een categorie opent de bijbehorende pagina op CNFansSP. Een productkaart opent de detailpagina van dat artikel op CNFansSP."
      ],
      "ids": [
        "Is 6667 hetzelfde ID als 7632511460?",
        "6667 is het nummer van de cataloguspagina op CNFansSP. De bijbehorende aanbieding op Weidian heeft artikelnummer 7632511460."
      ],
      "short-links": [
        "Wat doe ik met een verkorte marktplaatslink?",
        "Open de korte link en kopieer het volledige adres van de verkoper. Plak het in OrientDig en vergelijk de geïmporteerde aanbieding met de verkoperspagina."
      ],
      "register": [
        "Waar registreer ik me voor OrientDig?",
        "Via de knop Registreren open je de officiële registratiepagina van OrientDig. Daar beheer je je bestel- en pakketgeschiedenis."
      ],
      "marketplaces": [
        "Van welke marktplaatsen kan ik artikelen importeren?",
        "OrientDig ondersteunt onder meer Weidian, Taobao en 1688. Importeer de oorspronkelijke verkoperslink en controleer het resultaat."
      ],
      "dead-link": [
        "Wat als een OrientDig-productlink niet meer werkt?",
        "Probeer de oorspronkelijke verkoperslink te importeren. Is die pagina ook verdwenen, zoek dan een andere aanbieding en controleer de verkoper en variant."
      ],
      "variant": [
        "Hoe selecteer ik een variant?",
        "Vergelijk de optienaam en maattabel van de verkoper met de keuzelijst bij de geïmporteerde aanbieding. Controleer je keuze nogmaals in het winkelmandje."
      ],
      "size": [
        "Hoe vergelijk ik maattabellen?",
        "Meet een vergelijkbaar kledingstuk op dezelfde punten en in dezelfde eenheid. Bekijk de tabel voor de exacte optie van de verkoper."
      ],
      "order-charge": [
        "Wat controleer ik voordat ik een artikel afreken?",
        "Controleer verkoper, variant, aantal, artikelprijs en eventuele bezorgkosten van de verkoper naar het magazijn."
      ],
      "qc": [
        "Wat zijn QC-foto’s van OrientDig?",
        "Dat zijn foto’s van de magazijncontrole. Bekijk de fotogalerij van je bestelling om kleur, labels en zichtbare staat van het artikel te controleren."
      ],
      "extra-photo": [
        "Wat als een QC-foto onduidelijk is?",
        "Vraag om een detailfoto of een meting waarbij beide uiteinden zichtbaar zijn. Noem het bestelnummer en de onduidelijke foto."
      ],
      "compare-quotes": [
        "Hoe vergelijk ik verzendoffertes?",
        "Gebruik telkens dezelfde bestemming, hetzelfde verpakte gewicht, dezelfde afmetingen en verpakking. Vergelijk ook tracking en dekking."
      ],
      "volume": [
        "Waarom beïnvloeden pakketafmetingen de prijs?",
        "Bij grote pakketten kan de vervoerder het volumegewicht hanteren. Vergelijk het aangerekende gewicht en de werkelijke buitenmaten per route."
      ],
      "combine": [
        "Kan ik meerdere bestellingen in één pakket combineren?",
        "Controleer of alles in het magazijn is aangekomen en dezelfde verzendroute kan gebruiken. Controleer voor betaling hoeveel artikelen zijn ingepakt."
      ],
      "storage": [
        "Waar staat de uiterste opslagdatum?",
        "Kijk naar de opslagdatum van het specifieke artikel in het magazijn voordat je op andere bestellingen wacht."
      ],
      "track": [
        "Welk trackingnummer gebruik ik?",
        "Gebruik de bestelreferentie voor het traject van verkoper naar magazijn en het trackingnummer van het pakket voor internationaal vervoer."
      ],
      "label": [
        "Wat betekent het dat het label is aangemaakt?",
        "Er is een verzendlabel gegenereerd. Kijk of de vervoerder het pakket heeft aangenomen of dat er een latere scan is."
      ],
      "return": [
        "Wat stuur ik mee bij een retourverzoek?",
        "Stuur bestelnummer, bestelde variant, duidelijk bewijs en de gewenste oplossing. Vraag de agent naar de voorwaarden en transportkosten."
      ],
      "refund": [
        "Wanneer vraag ik naar terugbetaling?",
        "Zie je bij de QC-controle een afwijking, vraag dan naar de mogelijkheden zolang het artikel nog in het magazijn ligt en niet aan een pakket is toegevoegd."
      ],
      "total": [
        "Wat telt mee voor de totale kosten bij levering?",
        "Noteer artikelprijs, binnenlandse bezorging, internationaal transport en optionele kosten. Houd toepasselijke bestemmingskosten apart."
      ],
      "split": [
        "Wanneer verstuur ik artikelen in verschillende pakketten?",
        "Vergelijk routes, opslagtermijnen en offertes. Splitsen kan helpen als een artikel vertraagd is of onder andere vervoersbeperkingen valt."
      ]
    },
    "guides": {
      "shipping-calculator": [
        "OrientDig-verzendcalculator: vergelijk twee pakketoffertes",
        "verzendraming, pakketafmetingen en totale kosten bij levering",
        [
          "Vraag offertes op voor hetzelfde pakket",
          "Voer voor elke route dezelfde bestemming en hetzelfde verpakte gewicht in. Voeg de afmetingen toe zodra het magazijn die opgeeft. Een route die volgens de eerste raming voordeliger is, kan na het inpakken duurder uitvallen als ze op volumegewicht rekent. Noteer het bedrag en de valuta."
        ],
        [
          "Werk een voorbeeld uit",
          "Twee offertes bedragen 24 en 30 in dezelfde valuta. De tweede omvat verpakking ter waarde van 4, de eerste niet. Voeg diezelfde verpakking bij de eerste toe en vergelijk 28 met 30. Controleer daarna verzekering, tracking en leveringsvoorwaarden. De bedragen dienen alleen als voorbeeld."
        ],
        [
          "Controleer opnieuw vóór betaling",
          "Tel het subtotaal van de artikelen, bezorging naar het magazijn, de vervoersofferte en eventuele afzonderlijke kosten op. Vraag beide offertes opnieuw op als je het adres wijzigt, een doos verwijdert of artikelen combineert. Controleer op het laatste pakketscherm wat de agent daadwerkelijk aanrekent."
        ]
      ],
      "qc-photos": [
        "QC-foto’s van OrientDig: checklist voor de magazijncontrole",
        "QC-foto’s, metingen en magazijncontrole",
        [
          "Begin bij de bestelde variant",
          "Noteer maat, kleur en aantal uit de bestelgegevens voordat je de fotogalerij opent. Een foto van een andere koper kan laten zien hoe de verkoper het artikel presenteert. Alleen foto’s bij jouw bestelling tonen het exemplaar waarover jij beslist."
        ],
        [
          "Controleer de foto’s stap voor stap",
          "Tel de artikelen en vergelijk de kleur op de overzichtsfoto. Bekijk naden, sluitingen, labels en zichtbare schade op detailfoto’s. Vraag bij een maatcontrole om een plat liggend meetlint met beide meetpunten in beeld. Bij een sportshirt hebben de plat gemeten borstbreedte en de lengte verschillende meetpunten. Geef beide afzonderlijk aan."
        ],
        [
          "Beslis op basis van bewijs",
          "Bewaar het bestelnummer en omcirkel wat de agent moet bekijken. Vraag eerst een foto vanuit een andere hoek als schittering of vouwen het beeld onduidelijk maken. Meld een bevestigde afwijking terwijl het artikel nog in het magazijn is en ga na welke oplossingen bij de bestelling mogelijk zijn."
        ]
      ],
      "product-link": [
        "OrientDig-productlinks: een Weidian-URL veilig omzetten",
        "linkconverter, winkeltype en artikelnummer",
        [
          "Lees de oorspronkelijke URL",
          "Open de oorspronkelijke verkoperslink en zoek de marktplaats en het artikelnummer. De CNFansSP-pagina voor Jersey-60 eindigt op 6667.html, terwijl de Weidian-bronlink itemID=7632511460 bevat. Dat marktplaatsnummer bepaalt welk artikel de agent importeert."
        ],
        [
          "Open de link in OrientDig",
          "Plak de volledige oorspronkelijke verkoperslink in het zoekveld van OrientDig. De directe Weidian-route gebruikt /product/?shop_type=weidian&id=7632511460. Verbergt een korte deellink het marktplaatsnummer, open die dan eerst en vergelijk het uiteindelijke adres met het importresultaat."
        ],
        [
          "Controleer vóór toevoeging aan het winkelmandje",
          "Vergelijk verkoper, naam, foto’s en exacte variant. Een converter kan een geldig nummer overnemen terwijl de verkoper de aanbieding heeft gewijzigd. Werkt de directe link niet meer, probeer dan de volledige verkoperslink. Baseer je aankoop op de huidige verkoper en optie in de bestelling."
        ]
      ],
      "spreadsheet": [
        "Zo gebruik je een OrientDig-spreadsheet om vondsten te selecteren",
        "spreadsheet, vondsten en vergelijking van verkopers",
        [
          "Begin met een korte zoekterm",
          "Zoek op CNFansSP naar een eenvoudige productterm. Gebruik de categoriepagina als de resultaten te breed zijn. Open twee of drie kansrijke aanbiedingen in plaats van alles op de eerst zichtbare prijs te rangschikken. Bewaar hun oorspronkelijke marktplaatslinks."
        ],
        [
          "Maak vergelijkbare notities",
          "Noteer per kandidaat verkoper, marktplaatsnummer, variant, controledatum, verkopersprijs en onderbouwing voor de maat. Een lagere basisprijs kan voor een andere variant gelden. Vergelijk bij elke kandidaat de precieze maat of configuratie op de actuele pagina van de agent."
        ],
        [
          "Maak van je selectie één bestelling",
          "Controleer bij het bestellen alle verkoperslinks opnieuw. Verwijder dode links en kandidaten met gewijzigde opties. Open de gekozen aanbieding in OrientDig en vergelijk het geïmporteerde artikel voordat je het toevoegt. Bewaar de oorspronkelijke link om je bestelling later terug te vinden."
        ]
      ],
      "first-order": [
        "Zo plaats je je eerste bestelling in OrientDig",
        "registratie, winkelmandje en eerste bestelling",
        [
          "Leg de bronlink klaar",
          "Begin op de registratiepagina van OrientDig. Houd de volledige oorspronkelijke marktplaatslink en je gewenste maat of kleur klaar vóór je het bestelformulier opent. Importeer de link en controleer of verkoper en aanbieding overeenkomen met wat je in de catalogus zag."
        ],
        [
          "Controleer de eerste betaling",
          "Kies de exacte variant en het aantal en controleer de getoonde kosten voor artikel en binnenlandse bezorging. Bewaar het bestelnummer en noteer de variant. Is er alleen een opmerkingenveld, neem dan de bewoording van de verkoper over en vraag bij twijfel om uitleg."
        ],
        [
          "Controleer het pakket apart",
          "Bekijk bij aankomst in het magazijn de foto’s voordat je het artikel aan een pakket toevoegt. Controleer bij het indienen van het pakket de verpakking, bestemming en verzendopties. Houd pakketnummer en bestelnummer apart zodat je beide terugvindt."
        ]
      ],
      "size-chart": [
        "Maten bij OrientDig: lees de maattabel vóór je bestelt",
        "maattabel en keuze van de variant",
        [
          "Meet kleding die je al hebt",
          "Leg een vergelijkbaar kledingstuk plat en meet op de punten uit de tabel van de verkoper. Noteer bij een bovenstuk borstbreedte, schouderbreedte en lengte. Vermeldt de tabel de hele omtrek, vergelijk die dan met tweemaal de platte breedte als de constructie dat toelaat."
        ],
        [
          "Vergelijk de exacte optie",
          "Gebruik de tabel bij de aanbieding en kijk of kleuren of modellen eigen tabellen hebben. Een lettermaat kan per verkoper andere afmetingen betekenen. Kies wat past bij de gewenste pasvorm en bewaar een kopie van de tabel met datum."
        ],
        [
          "Vraag uitleg bij een onduidelijke tabel",
          "Laat de agent vóór aankoop eenheid en meetpunten bevestigen. In het magazijn kan een foto een belangrijke maat bevestigen als die dienst voor jouw bestelling beschikbaar is. Vraag om een plat liggend kledingstuk en zichtbare meetpunten voor een eerlijke vergelijking."
        ]
      ],
      "tracking": [
        "Tracking bij OrientDig: volg de bestelling en het pakket",
        "magazijnstatus en pakkettracking",
        [
          "Bepaal welk traject je bedoelt",
          "De verkoper stuurt het artikel eerst naar het magazijn. Later krijgt de internationale vervoerder een apart pakket. Gebruik de artikelbestelling voor het eerste traject en de pakketweergave voor internationaal vervoer. Noteer beide referenties als je op meerdere artikelen wacht."
        ],
        [
          "Lees de laatste status",
          "Kijk of het label is gemaakt, de vervoerder het pakket heeft ontvangen of het pakket onderweg is. Dat zijn verschillende stappen. Gebruik het internationale pakketnummer via de vervoerderslink bij je pakket en vergelijk tijd en tekst van de laatste status."
        ],
        [
          "Stel een gerichte vraag",
          "Is een stap later dan de termijn bij de bestelling, geef dan het bestel- of pakketnummer, de laatste scan met datum en de bestemming door. Vermeld bij een gecombineerd pakket of het om een ontbrekend magazijnartikel of om het verzonden pakket gaat."
        ]
      ],
      "returns": [
        "Retouren via OrientDig: wat je klaarlegt vóór je contact opneemt",
        "retouren, terugbetalingen en bewijs uit het magazijn",
        [
          "Open de juiste bestelling",
          "Controleer of het artikel nog in het magazijn ligt en of je op het bestelscherm kunt retourneren of ruilen. Verkopersvoorwaarden en bestelstadium bepalen mede wat mogelijk is. Houd een artikel met een lopend probleem buiten pakketten die je wilt indienen."
        ],
        [
          "Verzamel bruikbaar bewijs",
          "Bewaar de bestelde variant, de verkopersreferentie, het bestelnummer en twee of drie duidelijke foto’s. Beschrijf precies wat afwijkt, bijvoorbeeld zwart besteld maar blauw ontvangen. Vraag een extra foto als een label onleesbaar is voordat je het probleem verder meldt."
        ],
        [
          "Bevestig de voorwaarden met de agent",
          "Zeg of je een vervangend artikel of terugbetaling wilt en vraag naar termijnen en retourkosten. Bewaar het antwoord en volg de bestelstatus. Is het pakket al internationaal verzonden, bekijk dan de ondersteuningsopties bij dat pakket."
        ]
      ],
      "warehouse": [
        "Magazijnopslag bij OrientDig: combineer bestellingen op tijd",
        "opslag, magazijn en samenvoegen van bestellingen",
        [
          "Maak een pakketchecklist",
          "Noteer per bestelling nummer, aankomstdatum, zichtbare opslagtermijn en QC-status. Komt één artikel eerder aan, controleer hoeveel tijd je nog hebt voordat je op de laatste verkoper wacht. Gebruik de uiterste datum die bij jouw bestelling staat."
        ],
        [
          "Bepaal wat samen kan",
          "Groepeer goedgekeurde artikelen die via dezelfde beschikbare route kunnen reizen. Een ander producttype of andere verpakking kan de verzendopties veranderen. Moet één artikel nog worden gecontroleerd, vergelijk dan direct versturen met wachten op één gecombineerd pakket."
        ],
        [
          "Controleer het ingepakte pakket",
          "Vergelijk het aantal ingepakte artikelen met je checklist. Controleer vóór betaling adres, gewicht, afmetingen en optionele verpakking. Noteer pakketnummer en bestelnummers zodat een latere trackingvraag over de juiste zending gaat."
        ]
      ],
      "fees": [
        "Kosten bij OrientDig: houd artikelprijs en bezorgkosten apart",
        "servicekosten, binnenlands vervoer en totale kosten",
        [
          "Noteer kosten per fase",
          "Noteer bij de artikelbestelling de variantprijs en de getoonde service- of bezorgkosten naar het magazijn. Noteer bij pakketindiening de internationale offerte en gekozen verpakking of verzekering. Sla bij elk bedrag datum en valuta op."
        ],
        [
          "Vergelijk twee aanbiedingen eerlijk",
          "Een aanbieding van 80 plus 15 binnenlandse bezorging komt op 95. Een van 92 plus 4 komt op 96, in dezelfde valuta. Internationale offertes kunnen na het inpakken verschillen. Vergelijk de gewenste variant met een gelijkwaardig vervoersniveau."
        ],
        [
          "Controleer het laatste afrekenscherm",
          "Kijk welke kosten in het afrekenbedrag zijn opgenomen. Controleer bij betaling per kaart afzonderlijk welke valutaomrekening de kaartuitgever toont. Zet onbekende bestemmingskosten op een aparte regel in je budget."
        ]
      ]
    }
  },
  "da": {
    "faq": {
      "where-to-start": [
        "Hvordan kommer jeg i gang med et OrientDig-regneark?",
        "Søg på et produktnavn, eller åbn en kategori. Sammenlign nogle opslag på CNFansSP, og åbn sælgerens link til den ønskede vare."
      ],
      "search": [
        "Hvordan søger jeg efter en vare?",
        "Søgefeltet sender dit søgeord til CNFansSP. Prøv en kategori som Jersey, hvis det nøjagtige varenavn giver få resultater."
      ],
      "photos": [
        "Hvor kommer katalogets fotos og priser fra?",
        "Forhåndsvisningen henter dem fra CNFansSP. Prisen på den valgte variant og beløbene ved betaling vises i OrientDig."
      ],
      "categories": [
        "Hvor fører kategorilinkene hen?",
        "En kategori åbner den tilsvarende side hos CNFansSP. Et produktkort åbner varens detaljeside hos CNFansSP."
      ],
      "ids": [
        "Er 6667 og 7632511460 samme id?",
        "6667 identificerer katalogsiden på CNFansSP. Den tilknyttede vare på Weidian har id 7632511460."
      ],
      "short-links": [
        "Hvad gør jeg med et forkortet link til en markedsplads?",
        "Åbn det korte link for at få sælgerens fulde adresse. Indsæt adressen i OrientDig, og sammenlign det importerede opslag med sælgerens side."
      ],
      "register": [
        "Hvor opretter jeg en konto hos OrientDig?",
        "Brug registreringsknappen til at åbne OrientDigs officielle tilmeldingsside. Her administreres din ordre- og pakkehistorik."
      ],
      "marketplaces": [
        "Hvilke markedspladser kan jeg importere varer fra?",
        "OrientDig understøtter blandt andet Weidian, Taobao og 1688. Importér sælgerens oprindelige adresse, og kontrollér resultatet."
      ],
      "dead-link": [
        "Hvad gør jeg, hvis et produktlink i OrientDig holder op med at virke?",
        "Prøv at importere sælgerens oprindelige link. Hvis sælgerens side er væk, så find et andet opslag, og kontrollér sælger og variant før bestilling."
      ],
      "variant": [
        "Hvordan vælger jeg en variant?",
        "Sammenhold sælgerens variantnavn og størrelsesguide med valgmulighederne i det importerede opslag. Tjek dit valg igen i indkøbskurven."
      ],
      "size": [
        "Hvordan sammenligner jeg størrelsesguider?",
        "Mål et lignende stykke tøj, du allerede har. Brug de samme målepunkter og enheder, og tjek guiden til sælgerens konkrete variant."
      ],
      "order-charge": [
        "Hvad skal jeg tjekke, før jeg betaler for varen?",
        "Kontrollér sælger, variant, antal, varepris og eventuel fragt fra sælger til lager i den aktuelle ordre."
      ],
      "qc": [
        "Hvad er OrientDigs QC-fotos?",
        "De viser lagerets kvalitetskontrol. Se billederne tilknyttet din ordre for at tjekke farve, mærker og varens synlige stand."
      ],
      "extra-photo": [
        "Hvad gør jeg, hvis et QC-foto er utydeligt?",
        "Bed om et nærbillede af den konkrete del eller en måling, hvor begge målepunkter er synlige. Angiv ordrenummer og billede."
      ],
      "compare-quotes": [
        "Hvordan sammenligner jeg fragttilbud?",
        "Brug samme destination, pakket vægt, mål og emballage. Sammenlign både pris, sporing og dækning."
      ],
      "volume": [
        "Hvorfor kan pakkens mål påvirke prisen?",
        "En transportør kan prissætte en stor pakke ud fra volumenvægt. Sammenlign afregningsvægten og pakkens faktiske mål for hver rute."
      ],
      "combine": [
        "Kan jeg samle flere ordrer i én pakke?",
        "Kontrollér, at varerne er ankommet til lageret og kan sendes ad samme rute. Tjek antallet af indpakkede varer inden betaling."
      ],
      "storage": [
        "Hvor tjekker jeg lagerfristen?",
        "Se opbevaringsfristen for den konkrete lagervare, før du venter på de andre ordrer."
      ],
      "track": [
        "Hvilket sporingsnummer skal jeg bruge?",
        "Brug varens ordrereference fra sælger til lager og pakkens sporingsnummer til den internationale forsendelse."
      ],
      "label": [
        "Hvad betyder det, at fragtlabelen er oprettet?",
        "Der er dannet en fragtlabel. Se efter transportørens modtagelse eller en senere scanning for at finde næste status."
      ],
      "return": [
        "Hvad skal jeg sende sammen med en returanmodning?",
        "Send ordrenummer, bestilt variant, tydelig dokumentation og dit ønske til en løsning. Bed agenten bekræfte vilkårene og fragten."
      ],
      "refund": [
        "Hvornår bør jeg spørge om tilbagebetaling?",
        "Opdager du en afvigelse ved kvalitetskontrollen, så spørg om ordrens muligheder, mens varen er på lager og før du føjer den til en pakke."
      ],
      "total": [
        "Hvad indgår i de samlede omkostninger ved levering?",
        "Notér varens pris, indenlandsk levering, international fragt og tilvalg. Opgør eventuelle omkostninger på destinationen særskilt."
      ],
      "split": [
        "Hvornår bør jeg sende varerne i separate pakker?",
        "Sammenlign ruter, lagerfrister og fragttilbud. Det kan hjælpe at dele op, hvis en vare er forsinket eller underlagt særlige transportbegrænsninger."
      ]
    },
    "guides": {
      "shipping-calculator": [
        "OrientDigs fragtberegner: sammenlign to pakkepriser",
        "fragtoverslag, pakkemål og samlede omkostninger ved levering",
        [
          "Beregn prisen for samme pakke",
          "Indtast samme destination og pakket vægt for begge ruter. Tilføj målene, når lageret oplyser dem. En rute, der ser billig ud i overslaget, kan blive dyrere efter indpakning, hvis fragten afregnes efter volumenvægt. Notér både beløb og valuta."
        ],
        [
          "Regn på et eksempel",
          "To tilbud lyder på 24 og 30 i samme valuta. Det første har ingen ekstra emballage, mens det andet inkluderer emballage til en værdi af 4. Tilføj den samme emballage til første tilbud, og sammenlign 28 med 30. Kontrollér forsikring, sporing og leveringsvilkår. Tallene er kun et regneeksempel."
        ],
        [
          "Tjek beløbet igen før betaling",
          "Læg varesum, fragt fra sælger til lager, transportørens tilbud og særskilte gebyrer sammen. Beregn begge tilbud igen, hvis du ændrer adressen, fjerner en æske eller samler varer. Tjek på det endelige pakkeskærmbillede, hvad agenten faktisk opkræver."
        ]
      ],
      "qc-photos": [
        "QC-fotos hos OrientDig: tjekliste til lagerkontrol",
        "QC-fotos, mål og lagerkontrol",
        [
          "Begynd med den variant, du har bestilt",
          "Notér størrelse, farve og antal i ordreoplysningerne, inden du åbner galleriet. En anden købers foto kan vise, hvordan sælgeren præsenterer varen. Kun billeder knyttet til din ordre viser den vare, du skal tage stilling til."
        ],
        [
          "Gennemgå billederne i rækkefølge",
          "Brug oversigtsfotoet til at tælle varerne og tjekke farven. Se nærbilleder af sømme, lukninger, mærker og synlige skader. Hvis målet er vigtigt, så bed om at få målebåndet lagt plant over det præcise sted med begge ender synlige. For en sportstrøje bruger brystbredde og længde forskellige målepunkter. Angiv dem hver for sig."
        ],
        [
          "Træf en beslutning ud fra dokumentationen",
          "Gem ordrenummeret, og markér det område, agenten skal undersøge. Bed først om en anden vinkel, hvis genskin eller folder gør fotoet uklart. Meld en bekræftet afvigelse, mens varen stadig er på lager, og undersøg ordrens løsningsmuligheder."
        ]
      ],
      "product-link": [
        "Produktlinks i OrientDig: konvertér et Weidian-link sikkert",
        "linkkonvertering, butikstype og vare-id",
        [
          "Læs den oprindelige adresse",
          "Åbn sælgerens oprindelige link, og find markedspladsen og varenummeret. Katalogsiden for Jersey-60 på CNFansSP slutter på 6667.html, og Weidian-kilden indeholder itemID=7632511460. Markedspladsens nummer identificerer den vare, agenten skal importere."
        ],
        [
          "Åbn linket i OrientDig",
          "Indsæt sælgerens fulde, oprindelige adresse i OrientDigs søgefelt. Et direkte Weidian-link bruger /product/?shop_type=weidian&id=7632511460. Skjuler et kort delingslink vare-id’et, så åbn det først, og sammenlign den endelige adresse med den importerede vare."
        ],
        [
          "Tjek igen, før varen lægges i kurven",
          "Sammenlign sælger, varenavn, billeder og den konkrete variant. En linkkonverter kan beholde et gyldigt id, selv om sælgeren har ændret opslaget. Virker det direkte link ikke, så prøv sælgerens fulde adresse. Brug de aktuelle sælger- og variantoplysninger til din købsbeslutning."
        ]
      ],
      "spreadsheet": [
        "Sådan laver du en kortliste med et OrientDig-regneark",
        "regneark, produktfund og sammenligning af sælgere",
        [
          "Begynd med en kort søgning",
          "Søg efter en enkel produktbetegnelse på CNFansSP, og prøv kategorisiden, hvis resultaterne er for brede. Åbn to eller tre relevante opslag frem for at rangere alt efter den første synlige pris. Gem deres oprindelige markedspladslinks på listen."
        ],
        [
          "Notér de samme oplysninger for hver vare",
          "For hver kandidat bør du gemme sælger, markedsplads-id, variant, kontroldato, sælgerpris og grundlaget for størrelsesvalget. En lavere startpris kan gælde en anden variant. Sammenlign den nøjagtige størrelse eller konfiguration på agentens aktuelle side."
        ],
        [
          "Gør kortlisten til en ordre",
          "Gennemgå sælgerlinkene igen, når du er klar til at bestille. Fjern links, der ikke virker, og varer med ændrede varianter. Åbn det valgte opslag i OrientDig, og kontrollér den importerede vare før tilføjelse til kurven. Gem det oprindelige link til senere."
        ]
      ],
      "first-order": [
        "Sådan bestiller du i OrientDig første gang",
        "registrering, kurv og første ordre",
        [
          "Hav kildelinket klar",
          "Begynd på OrientDigs registreringsside. Hav det fulde oprindelige markedspladslink og den ønskede størrelse eller farve klar, før du åbner bestillingsformularen. Importér linket, og kontrollér, at sælger og vare svarer til katalogopslaget."
        ],
        [
          "Gennemgå den første betaling",
          "Vælg variant og antal, og kontrollér varepris og indenlandsk levering. Gem ordrenummeret, og notér dit variantvalg. Findes kun et bemærkningsfelt, så brug sælgerens ordlyd, og spørg agenten, hvis formularen er uklar."
        ],
        [
          "Gennemgå pakken særskilt",
          "Se varens fotos, når den er på lager, før du føjer den til en pakke. Kontrollér emballage, destination og fragtmuligheder ved indsendelse. Gem pakkenummer og varens ordrenummer hver for sig."
        ]
      ],
      "size-chart": [
        "Størrelser i OrientDig: læs sælgerens størrelsesguide inden køb",
        "størrelsesguide og valg af variant",
        [
          "Mål noget tøj, du allerede ejer",
          "Læg et lignende stykke tøj fladt, og mål punkterne fra sælgerens guide. For en overdel kan du notere brystbredde, skulderbredde og længde. Hvis guiden angiver hele omkredsen, kan du sammenligne med dobbelt brystbredde, hvor tøjets konstruktion tillader det."
        ],
        [
          "Sammenlign den præcise variant",
          "Brug guiden fra sælgerens opslag, og se efter særskilte tabeller for farver eller modeller. Samme bogstavstørrelse kan dække forskellige mål fra sælger til sælger. Vælg mål, der passer til den ønskede pasform, og gem en kopi af guiden med dato."
        ],
        [
          "Få afklaret en uklar størrelsesguide",
          "Bed agenten bekræfte enheden og målepunkterne før købet. Når varen er på lager, kan et målefoto bekræfte et vigtigt mål, hvis din ordre har adgang til ydelsen. Bed om synlige målepunkter og om, at tøjet ligger fladt."
        ]
      ],
      "tracking": [
        "Sporing i OrientDig: følg ordre og pakke",
        "lagerstatus og pakkesporing",
        [
          "Find den rette forsendelse",
          "Først sender sælgeren varen til lageret. Senere modtager den internationale transportør et særskilt kolli. Ordrevisningen dækker turen til lageret, og pakkevisningen dækker den internationale fragt. Notér begge referencer, hvis du venter på flere varer."
        ],
        [
          "Læs den seneste hændelse",
          "Se, om sporingen viser oprettet fragtlabel, modtagelse hos transportøren eller bevægelse. Det er forskellige trin. Brug det internationale pakkenummer i transportørens link, og sammenlign tidspunkt og ordlyd for den seneste hændelse."
        ],
        [
          "Stil et konkret spørgsmål",
          "Overskrides fristen fra ordren, så oplys ordre- eller pakkenummer, sidste scanning med dato og destinationen. For en samlet pakke bør du præcisere, om du spørger til en manglende lagervare eller den afsendte pakke."
        ]
      ],
      "returns": [
        "Retur hos OrientDig: forbered dette, før du kontakter agenten",
        "retur, tilbagebetaling og dokumentation fra lageret",
        [
          "Åbn den præcise ordre",
          "Se, om varen stadig er på lager, og om ordren tilbyder retur eller ombytning. Sælgerens vilkår og ordrens trin kan have betydning. Hold en vare med en uafklaret sag ude af pakker, du er ved at indsende."
        ],
        [
          "Saml brugbar dokumentation",
          "Gem varianten, sælgerens opslag, ordrenummeret og to eller tre billeder, der viser problemet. Beskriv forskellen konkret, f.eks. at du bestilte sort og modtog blå. Bed om et nyt billede, hvis mærket ikke fremgår tydeligt."
        ],
        [
          "Bekræft vilkårene med agenten",
          "Angiv, om du ønsker ombytning eller tilbagebetaling, og spørg om frister og eventuel returfragt. Gem svaret, og hold øje med ordrestatus. Er pakken allerede sendt internationalt, så se supportmulighederne for den pågældende pakke."
        ]
      ],
      "warehouse": [
        "Lageropbevaring i OrientDig: saml ordrer inden fristen",
        "opbevaring, lager og samling af ordrer",
        [
          "Lav en tjekliste til pakken",
          "Skriv hvert ordrenummer, ankomstdato, synlig lagerfrist og QC-status op. Kommer en vare først, så undersøg dens resterende opbevaringstid, inden du afventer sidste sælger. Brug udløbsdatoen, der vises ved din ordre."
        ],
        [
          "Afgør, hvad der kan sendes sammen",
          "Saml godkendte varer, der kan sendes via samme rute. En anden varetype eller emballage kan ændre de mulige fragtvalg. Skal en vare undersøges yderligere, så sammenlign at sende de klarlagte varer nu med at vente på én fælles pakke."
        ],
        [
          "Kontrollér den pakkede forsendelse",
          "Sammenlign antallet af indpakkede varer med tjeklisten. Kontrollér adresse, vægt, mål og ekstra emballage før betaling. Gem pakkenummeret og de ordrenumre, pakken indeholder, så en senere forespørgsel gælder den rette forsendelse."
        ]
      ],
      "fees": [
        "Gebyrer hos OrientDig: adskil varepris fra fragt",
        "servicegebyrer, indenlandsk fragt og samlede omkostninger",
        [
          "Notér beløbene i hver fase",
          "Notér variantens pris og eventuelt gebyr eller fragt fra sælger til lager, når du bestiller varen. Ved indsendelse af pakken noteres fragttilbud, valgt emballage og forsikring. Gem dato og valuta for hvert beløb."
        ],
        [
          "Sammenlign to opslag på samme grundlag",
          "Koster den ene vare 80 plus 15 i indenlandsk levering og den anden 92 plus 4, er de foreløbige summer 95 og 96 i samme valuta. International fragt kan ændre sig efter indpakning. Sammenlign den ønskede variant og et tilsvarende serviceniveau hos transportørerne."
        ],
        [
          "Afstem det afsluttende beløb",
          "Brug beløbet ved betaling til at se, hvilke udgifter der er medregnet. Kontrollér en eventuel valutaomregning særskilt hos kortudstederen. Sæt ukendte omkostninger på destinationen på en særskilt linje i budgettet."
        ]
      ]
    }
  },
  "fi": {
    "faq": {
      "where-to-start": [
        "Miten aloitan OrientDig-tuoteluettelon käytön?",
        "Hae tuotetta tai avaa kategoria. Vertaile muutamaa CNFansSP:n tuotetta ja avaa sitten haluamasi tuotteen myyjälinkki."
      ],
      "search": [
        "Miten haen tuotetta?",
        "Hakukenttä lähettää hakusanan CNFansSP:hen. Jos tarkka nimi tuottaa vähän tuloksia, kokeile kategorian nimeä, kuten Jersey."
      ],
      "photos": [
        "Mistä tuotekuvat ja hinnat tulevat?",
        "Esikatselu lukee ne CNFansSP:stä. Valitsemasi tuoteversion hinta ja tilauskulut näkyvät OrientDigissä."
      ],
      "categories": [
        "Minne kategorialinkit vievät?",
        "Jokainen linkki avaa vastaavan kategoriasivun CNFansSP:ssä. Tuotekortti avaa saman sivuston tuotesivun."
      ],
      "ids": [
        "Ovatko 6667 ja 7632511460 sama tunniste?",
        "6667 on CNFansSP:n tuotesivun tunniste. Vastaavan Weidian-tuotteen tunniste on 7632511460."
      ],
      "short-links": [
        "Miten käytän lyhyttä tuotelinkkiä?",
        "Avaa lyhyt linkki ja kopioi myyjän koko osoite. Liitä osoite OrientDigiin ja tarkista tuotetiedot myyjän sivulta."
      ],
      "register": [
        "Missä rekisteröidyn OrientDigiin?",
        "Rekisteröintipainike avaa OrientDigin virallisen rekisteröintisivun. Tilauksia ja paketteja hallitaan siellä."
      ],
      "marketplaces": [
        "Miltä kauppapaikoilta voin tuoda tuotteita?",
        "OrientDig tukee muun muassa Weidiania, Taobaoa ja 1688:aa. Liitä alkuperäinen myyjälinkki ja varmista tulos."
      ],
      "dead-link": [
        "Mitä teen, jos OrientDig-tuotelinkki lakkaa toimimasta?",
        "Kokeile tuoda alkuperäinen myyjälinkki. Jos myyjän sivu on poistettu, etsi toinen ilmoitus ja tarkista myyjä ja tuoteversio ennen tilaamista."
      ],
      "variant": [
        "Miten valitsen oikean tuoteversion?",
        "Vertaa myyjän vaihtoehdon nimeä ja kokotaulukkoa tuodun tuotteen valikkoon. Tarkista valinta myös ostoskorissa."
      ],
      "size": [
        "Miten vertaan kokotaulukoita?",
        "Mittaa vastaava vaate, joka sinulla jo on. Käytä vertailussa samoja mittauskohtia ja yksiköitä. Tarkista taulukko juuri valitulle tuotteelle."
      ],
      "order-charge": [
        "Mitä tarkistan ennen tuotteen maksamista?",
        "Tarkista myyjä, tuoteversio, määrä, tuotteen hinta ja myyjän ja varaston välisen toimituksen mahdollinen maksu."
      ],
      "qc": [
        "Mitä OrientDigin QC-kuvat ovat?",
        "Ne ovat varastolla otettuja tarkastuskuvia. Tarkista väri, merkinnät ja näkyvä kunto oman tilauksesi kuvista."
      ],
      "extra-photo": [
        "Mitä teen, jos QC-kuva on epäselvä?",
        "Pyydä lähikuva tietystä kohdasta tai mittauskuva, jossa mittanauhan päät näkyvät. Ilmoita tilausnumero ja kerro, mikä kuva on epäselvä."
      ],
      "compare-quotes": [
        "Miten vertaan toimitustarjouksia?",
        "Käytä jokaisessa tarjouksessa samaa määränpäätä, pakatun lähetyksen painoa, mittoja ja pakkausvalintoja. Vertaa myös seurantaa ja vakuutusturvaa."
      ],
      "volume": [
        "Miksi paketin mitat voivat vaikuttaa hintaan?",
        "Kuljetusyhtiö voi veloittaa suuren paketin tilavuuspainon mukaan. Vertaa laskutuspainoa ja pakatun lähetyksen todellisia mittoja."
      ],
      "combine": [
        "Voinko yhdistää useita tilauksia samaan pakettiin?",
        "Tarkista, että tuotteet ovat saapuneet varastolle ja että ne voi lähettää samalla reitillä. Varmista pakattujen tuotteiden määrä ennen maksua."
      ],
      "storage": [
        "Missä näen säilytysajan päättymisen?",
        "Katso tuotteen kohdalla varastossa näkyvä määräaika ennen kuin jäät odottamaan muita tilauksia."
      ],
      "track": [
        "Mitä seurantanumeroa käytän?",
        "Katso myyjän ja varaston välinen osuus tuotetilauksesta. Käytä kansainväliseen seurantaan paketin seurantanumeroa."
      ],
      "label": [
        "Mitä lähetysetiketin luominen tarkoittaa?",
        "Tunnus kertoo, että lähetysetiketti on tehty. Katso seuraavista tapahtumista, onko kuljetusyhtiö vastaanottanut paketin tai onko se liikkunut."
      ],
      "return": [
        "Mitä tietoja lähetän palautuspyyntöön?",
        "Lähetä tilausnumero, tilattu versio, selkeät kuvat ja toivottu ratkaisu. Pyydä välittäjää vahvistamaan ehdot ja palautuskulut."
      ],
      "refund": [
        "Milloin kannattaa pyytää hyvitystä?",
        "Jos QC-tarkastus paljastaa poikkeaman, kysy vaihtoehdoista tuotteen ollessa vielä varastolla ja ennen sen lisäämistä pakettiin."
      ],
      "total": [
        "Mitkä kulut kuuluvat toimitettuun kokonaishintaan?",
        "Kirjaa valitun tuotteen hinta, kotimaan toimitus, kansainvälinen rahti ja valinnaiset palvelut. Merkitse määränpään mahdolliset maksut erikseen."
      ],
      "split": [
        "Milloin tuotteet kannattaa jakaa eri paketteihin?",
        "Vertaa käytettävissä olevia reittejä, varaston määräaikoja ja hintoja. Jakaminen voi auttaa, jos yksi tuote viivästyy tai siihen sovelletaan toisia kuljetusrajoituksia."
      ]
    },
    "guides": {
      "shipping-calculator": [
        "OrientDigin toimituslaskuri: vertaile kahta pakettitarjousta",
        "Toimitusarvio, paketin mitat ja toimitettu kokonaishinta",
        [
          "Pyydä tarjoukset samasta paketista",
          "Anna jokaiselle reitille sama määränpää ja pakatun lähetyksen paino. Kun varasto ilmoittaa pituuden, leveyden ja korkeuden, lisää nekin. Ennakkoon halvin reitti voi kallistua, jos laskutus perustuu tilavuuspainoon. Kirjaa kunkin tarjouksen summa ja valuutta."
        ],
        [
          "Laske esimerkin avulla",
          "Kaksi samaan valuuttaan ilmoitettua tarjousta ovat 24 ja 30. Ensimmäisestä puuttuu pakkaus, jonka arvo on 4, mutta toinen sisältää sen. Vertaa saman pakkauksen kanssa 28:aa ja 30:tä. Tarkista myös vakuutus, seuranta ja toimitusehdot. Luvut ovat esimerkkilukuja."
        ],
        [
          "Tarkista uudelleen ennen maksua",
          "Laske yhteen tuotteet, toimitus myyjältä varastolle, kuljetustarjous ja tiedossa olevat erilliset kulut. Pyydä uudet tarjoukset, jos osoite vaihtuu, poistat laatikon tai yhdistät tuotteita. Varmista todellinen veloitus paketin viimeisestä tilausnäkymästä."
        ]
      ],
      "qc-photos": [
        "OrientDigin QC-kuvat: varastotarkastuksen muistilista",
        "Tarkastuskuvat, mitat ja tuotteen tarkistus varastolla",
        [
          "Aloita tilatusta tuoteversiosta",
          "Katso tilauksesta koko, väri ja määrä ennen kuvien avaamista. Muiden ostajien kuvat kertovat, miten myyjä esittelee tuotteita. Omaan tilaukseesi liitetyt kuvat näyttävät tuotteen, jota olet lähettämässä."
        ],
        [
          "Tarkista kuvat järjestyksessä",
          "Tarkista yleiskuvasta määrä ja väri, lähikuvista saumat, kiinnikkeet, etiketit ja vauriot. Jos koko on tärkeä, pyydä kuva, jossa mittanauha kulkee suorana juuri oikeassa kohdassa ja sen päät näkyvät. Pelipaidan rinnan leveys ja selän pituus tarvitsevat eri mittauskohdat."
        ],
        [
          "Tee päätös kuvien perusteella",
          "Tallenna tilausnumero ja merkitse kuvaan kohta, jonka haluat tarkistaa. Jos heijastus tai taite peittää kohdan, pyydä kuva toisesta suunnasta. Jos huomaat selvän poikkeaman, ilmoita siitä tuotteen ollessa varastolla ja tarkista tilauksen vaihtoehdot."
        ]
      ],
      "product-link": [
        "OrientDigin tuotelinkit: tuo Weidian-linkki oikein",
        "Linkin muunnos, kauppapaikka ja tuotetunniste",
        [
          "Lue alkuperäinen osoite",
          "Avaa myyjän linkki ja tunnista kauppapaikka sekä tuotenumero. CNFansSP:n Jersey-60-sivu päättyy osoitteeseen 6667.html, kun Weidian-linkissä näkyy itemID=7632511460. Välittäjä käyttää Weidianin tuotetunnistetta."
        ],
        [
          "Avaa tuote OrientDigissä",
          "Liitä myyjän koko osoite OrientDigin hakukenttään. Suora Weidian-reitti on /product/?shop_type=weidian&id=7632511460. Jos lyhyt jakolinkki piilottaa tuotetunnisteen, avaa linkki ja vertaa lopullista osoitetta tuontitulokseen."
        ],
        [
          "Varmista tiedot ennen ostoskoria",
          "Vertaa myyjää, tuotteen nimeä, kuvia ja haluamaasi versiota. Myyjä voi muuttaa ilmoitusta, vaikka tunniste pysyy samana. Jos suora reitti lakkaa toimimasta, käytä koko alkuperäistä osoitetta. Tee päätös ajantasaisten tilaustietojen perusteella."
        ]
      ],
      "spreadsheet": [
        "Miten löydän oikean tuotteen OrientDig-tuoteluettelosta?",
        "Tuoteluettelo, tuotteiden valinta ja myyjien vertailu",
        [
          "Aloita lyhyellä hakusanalla",
          "Hae CNFansSP:ssä tavallisella tuotesanalla ja kokeile kategoriaa, jos tuloksia on liikaa. Avaa kaksi tai kolme varteenotettavaa vaihtoehtoa ja tallenna niiden alkuperäiset kauppapaikkalinkit."
        ],
        [
          "Merkitse vertailukelpoiset tiedot",
          "Kirjaa myyjä, kauppapaikan tunniste, versio, tarkistuspäivä, hinta ja koon perusteet. Halpa aloitushinta voi koskea eri versiota. Vertaa jokaiselta myyjältä samaa kokoa tai ominaisuutta ajantasaisella välittäjän sivulla."
        ],
        [
          "Valitse yksi tuote tilaukseen",
          "Avaa myyjän linkit vielä ostopäivänä. Poista vanhentuneet linkit ja tuotteet, joiden vaihtoehdot ovat muuttuneet. Avaa valittu tuote OrientDigissä ja vertaa tietoja ennen ostoskoriin lisäämistä. Säilytä alkuperäinen linkki myöhempää tarvetta varten."
        ]
      ],
      "first-order": [
        "Ensimmäisen OrientDig-tilauksen tekeminen",
        "Rekisteröinti, ostoskori ja ensimmäinen tilaus",
        [
          "Valmistele myyjän linkki",
          "Rekisteröidy OrientDigissä. Pidä kauppapaikan alkuperäinen linkki ja haluamasi koko tai väri valmiina. Tuo linkki ja varmista, että näkyvä myyjä ja tuote vastaavat aiemmin tarkistamiasi tietoja."
        ],
        [
          "Tarkista ensimmäinen veloitus",
          "Valitse tarkka versio ja määrä sekä tarkista tuotehinta ja kotimaan toimituskulut. Tallenna tilausnumero ja valintasi. Jos käytössä on vain huomautuskenttä, käytä myyjän sanamuotoa. Pyydä selvennystä, jos vaihtoehto jää epäselväksi."
        ],
        [
          "Tarkista kansainvälinen paketti erikseen",
          "Kun tuote on saapunut varastolle, tarkista kuvat ennen tuotteen lisäämistä pakettiin. Katso lähetysvaiheessa pakkaus, määränpää ja kuljetusvaihtoehdot. Säilytä paketin numero erillään tuotetilausnumerosta."
        ]
      ],
      "size-chart": [
        "OrientDigin koot: lue myyjän kokotaulukko ennen tilausta",
        "Kokotaulukko ja tuoteversion valinta",
        [
          "Mittaa ennestään sopiva vaate",
          "Aseta samanlainen vaate tasolle ja mittaa myyjän taulukossa mainitut kohdat. Paidasta voi mitata rinnan leveyden, hartialeveyden ja selän pituuden. Jos taulukko käyttää ympärysmittaa, vertaa sitä kaksinkertaiseen leveyteen vaatteen rakenteen salliessa."
        ],
        [
          "Vertaa juuri oikeaa vaihtoehtoa",
          "Tarkista taulukko myyjän tuotesivulta. Eri väreillä tai malleilla voi olla omat taulukkonsa, eikä sama kirjainkoko ole aina sama mitta. Valitse haluamaasi istuvuuteen sopivat mitat ja tallenna kokotaulukko päivämäärineen."
        ],
        [
          "Selvitä epäselvät kohdat",
          "Pyydä välittäjää vahvistamaan käytetyt yksiköt ja mittauskohdat ennen ostoa. Jos tilauksen palvelut sallivat, voit pyytää varastolta mittauskuvan. Pyydä, että vaate on tasolla ja mittanauhan päät näkyvät."
        ]
      ],
      "tracking": [
        "OrientDig-seuranta: seuraa tilausta ja pakettia",
        "Varaston tila ja paketin seuranta",
        [
          "Valitse oikea lähetys",
          "Myyjä lähettää tuotteen ensin varastolle. Kansainvälinen kuljetusyhtiö vastaanottaa myöhemmin erillisen paketin. Tarkista ensimmäinen osuus tuotetilauksesta ja jälkimmäinen pakettinäkymästä. Tallenna molemmat numerot, jos odotat useita tuotteita."
        ],
        [
          "Lue uusin tapahtuma",
          "Etiketin luominen, paketin vastaanotto ja kuljetus ovat eri vaiheita. Tarkista kansainvälinen pakettinumero kuljetusyhtiön linkistä ja vertaa uusimman tapahtuman kellonaikaa ja kuvausta."
        ],
        [
          "Lähetä täsmällinen kysymys",
          "Jos tilausnäkymän arvioitu aika on ylittynyt, anna tilaus- tai pakettinumero, viimeisin seurantatapahtuma päivämäärineen ja määränpää. Kerro, puuttuuko yksittäinen tuote varastolta vai kysytkö jo lähetetystä paketista."
        ]
      ],
      "returns": [
        "OrientDig-palautukset: valmistele yhteydenotto välittäjälle",
        "Palautukset, hyvitykset ja varastolla kerätyt todisteet",
        [
          "Avaa oikea tilaus",
          "Katso, onko tuote yhä varastolla ja näkyykö tilauksessa palautus- tai vaihtomahdollisuus. Myyjän ehdot ja tilauksen vaihe vaikuttavat siihen, mitä voit tehdä. Jätä selvitettävä tuote pois lähtevästä paketista."
        ],
        [
          "Kerää selkeä näyttö",
          "Tallenna tilattu versio, myyjän tuotetunniste, tilausnumero ja kaksi tai kolme kuvaa ongelmasta. Kuvaile ero suoraan, esimerkiksi tilasin mustan ja sain sinisen. Jos etiketti ei näy kunnolla, pyydä uusi kuva."
        ],
        [
          "Varmista ehdot välittäjältä",
          "Kerro, toivotko vaihtoa vai hyvitystä, ja kysy määräaikaa sekä palautusrahtia. Tallenna vastaus ja seuraa tilauksen tilaa. Jos paketti on jo lähetetty ulkomaille, katso sen omat tukivaihtoehdot."
        ]
      ],
      "warehouse": [
        "OrientDigin varastointi: yhdistä tilaukset ajoissa",
        "Säilytysaika, varasto ja pakettien yhdistäminen",
        [
          "Tee paketin tarkistuslista",
          "Merkitse kunkin tuotteen tilausnumero, saapumispäivä, säilytyksen päättymispäivä ja tarkastuksen tila. Jos yksi tuote saapui ennen muita, katso paljonko sillä on aikaa jäljellä ennen viimeisen myyjän odottamista."
        ],
        [
          "Päätä, mitä voi lähettää yhdessä",
          "Yhdistä tarkastetut tuotteet, joille on tarjolla sama reitti. Tuotetyyppi tai pakkaus voi muuttaa valittavia reittejä. Jos yhtä tuotetta tarkistetaan vielä, vertaa valmiiden tuotteiden lähettämistä nyt ja kaikkien lähettämistä myöhemmin."
        ],
        [
          "Varmista pakatun lähetyksen tiedot",
          "Vertaa pakattujen tuotteiden määrää listaasi. Tarkista osoite, paino, mitat ja valinnainen pakkaus. Tallenna pakettinumero ja tiedot sen sisältämistä tilauksista myöhempää seurantaa varten."
        ]
      ],
      "fees": [
        "OrientDigin maksut: erota tuotteen hinta ja toimituskulut",
        "Palvelumaksut, kotimaan rahti ja kokonaiskulut",
        [
          "Kirjaa kulut vaiheittain",
          "Merkitse tilauksessa valitun version hinta ja näkyvät kotimaan toimitus- tai palvelumaksut. Lisää pakettivaiheessa kansainvälinen rahtiarvio ja valitsemasi pakkaus tai vakuutus. Merkitse päivä ja valuutta jokaiselle summalle."
        ],
        [
          "Vertaa kahta tuotetta samoin ehdoin",
          "Jos yksi tuote maksaa 80 ja kotimaan toimitus 15, summa on 95. Jos toinen maksaa 92 ja toimitus 4, summa on 96 samassa valuutassa. Kansainväliset tarjoukset voivat muuttua pakkaamisen jälkeen. Vertaa haluamaasi versiota ja vastaavaa kuljetuspalvelua."
        ],
        [
          "Varmista viimeisen vaiheen summa",
          "Katso kassalta, mitkä kulut ovat mukana. Jos korttiyhtiö muuntaa valuuttaa, tarkista myös sen ilmoittama summa tai kurssi. Pidä toistaiseksi tuntemattomat määränpään kulut omalla rivillään budjetissa."
        ]
      ]
    }
  },
  "el": {
    "faq": {
      "where-to-start": [
        "Πώς ξεκινώ με τον κατάλογο του OrientDig;",
        "Αναζητήστε ένα προϊόν ή ανοίξτε μια κατηγορία. Συγκρίνετε μερικές καταχωρίσεις στο CNFansSP και ανοίξτε τον σύνδεσμο του πωλητή για το προϊόν που θέλετε."
      ],
      "search": [
        "Πώς αναζητώ ένα προϊόν;",
        "Το πεδίο αναζήτησης στέλνει τη λέξη στο CNFansSP. Αν το ακριβές όνομα δίνει λίγα αποτελέσματα, δοκιμάστε έναν όρο κατηγορίας όπως Jersey."
      ],
      "photos": [
        "Από πού προέρχονται οι φωτογραφίες και οι τιμές του καταλόγου;",
        "Η προεπισκόπηση τις αντλεί από το CNFansSP. Η τιμή της επιλεγμένης παραλλαγής και οι τελικές χρεώσεις εμφανίζονται στο OrientDig."
      ],
      "categories": [
        "Πού οδηγούν οι σύνδεσμοι των κατηγοριών;",
        "Κάθε κατηγορία ανοίγει την αντίστοιχη σελίδα στο CNFansSP. Η κάρτα προϊόντος ανοίγει τη σελίδα λεπτομερειών του προϊόντος."
      ],
      "ids": [
        "Είναι το 6667 ο ίδιος αριθμός με το 7632511460;",
        "Το 6667 προσδιορίζει τη σελίδα του καταλόγου CNFansSP. Η σχετική καταχώριση στο Weidian χρησιμοποιεί τον αριθμό προϊόντος 7632511460."
      ],
      "short-links": [
        "Τι κάνω με έναν σύντομο σύνδεσμο καταχώρισης;",
        "Ανοίξτε τον για να βρείτε την πλήρη διεύθυνση του πωλητή. Επικολλήστε τη στο OrientDig και συγκρίνετε την εισαγόμενη καταχώριση με την αρχική."
      ],
      "register": [
        "Πού εγγράφομαι στο OrientDig;",
        "Το κουμπί εγγραφής ανοίγει την επίσημη σελίδα του OrientDig. Εκεί διαχειρίζεστε το ιστορικό παραγγελιών και δεμάτων."
      ],
      "marketplaces": [
        "Από ποιες πλατφόρμες μπορώ να εισάγω καταχωρίσεις;",
        "Το OrientDig υποστηρίζει, μεταξύ άλλων, Weidian, Taobao και 1688. Εισαγάγετε την αρχική διεύθυνση του πωλητή και ελέγξτε το αποτέλεσμα."
      ],
      "dead-link": [
        "Τι κάνω αν πάψει να λειτουργεί ένας σύνδεσμος στο OrientDig;",
        "Δοκιμάστε να εισαγάγετε την αρχική διεύθυνση του πωλητή. Αν η καταχώριση έχει αφαιρεθεί, βρείτε άλλη και ελέγξτε τον πωλητή και την παραλλαγή πριν παραγγείλετε."
      ],
      "variant": [
        "Πώς επιλέγω παραλλαγή;",
        "Αντιστοιχίστε την ονομασία και τον πίνακα μεγεθών του πωλητή με το αναπτυσσόμενο μενού της εισαγόμενης καταχώρισης. Επιβεβαιώστε την επιλογή στο καλάθι."
      ],
      "size": [
        "Πώς συγκρίνω πίνακες μεγεθών;",
        "Μετρήστε ένα παρόμοιο ρούχο που έχετε και συγκρίνετε τα ίδια σημεία στην ίδια μονάδα. Χρησιμοποιήστε τον πίνακα για τη συγκεκριμένη επιλογή του πωλητή."
      ],
      "order-charge": [
        "Τι ελέγχω πριν πληρώσω το προϊόν;",
        "Ελέγξτε πωλητή, παραλλαγή, ποσότητα, τιμή και τυχόν εμφανιζόμενη χρέωση αποστολής προς την αποθήκη."
      ],
      "qc": [
        "Τι είναι οι φωτογραφίες QC του OrientDig;",
        "Είναι φωτογραφίες από τον έλεγχο στην αποθήκη. Στη συλλογή της παραγγελίας σας δείτε το χρώμα, τις ετικέτες και την ορατή κατάσταση του προϊόντος."
      ],
      "extra-photo": [
        "Τι κάνω αν μια φωτογραφία QC δεν είναι καθαρή;",
        "Ζητήστε κοντινή λήψη συγκεκριμένου σημείου ή φωτογραφία μέτρησης με ορατά άκρα. Αναφέρετε τον αριθμό παραγγελίας και ποια εικόνα δεν είναι καθαρή."
      ],
      "compare-quotes": [
        "Πώς συγκρίνω προσφορές αποστολής;",
        "Χρησιμοποιήστε ίδιο προορισμό, βάρος και διαστάσεις μετά τη συσκευασία και ίδιες επιλογές συσκευασίας. Συγκρίνετε επίσης την παρακολούθηση και την κάλυψη."
      ],
      "volume": [
        "Γιατί οι διαστάσεις του δέματος επηρεάζουν το κόστος;",
        "Ο μεταφορέας μπορεί να χρησιμοποιεί ογκομετρικό βάρος για ογκώδη δέματα. Συγκρίνετε το βάρος χρέωσης και τις πραγματικές διαστάσεις σε κάθε διαδρομή."
      ],
      "combine": [
        "Μπορώ να βάλω πολλές παραγγελίες σε ένα δέμα;",
        "Ελέγξτε ότι τα είδη έχουν φτάσει στην αποθήκη και εξυπηρετούνται από την ίδια διαθέσιμη διαδρομή. Πριν πληρώσετε, ελέγξτε πόσα είδη μπήκαν στο δέμα."
      ],
      "storage": [
        "Πού βλέπω την προθεσμία αποθήκευσης;",
        "Πριν περιμένετε άλλες παραγγελίες, δείτε την ημερομηνία που αναγράφεται για το συγκεκριμένο είδος στην αποθήκη."
      ],
      "track": [
        "Ποιον αριθμό χρησιμοποιώ για παρακολούθηση;",
        "Για τη διαδρομή από τον πωλητή μέχρι την αποθήκη χρησιμοποιήστε τον αριθμό παραγγελίας και για τη διεθνή αποστολή τον αριθμό παρακολούθησης του δέματος."
      ],
      "label": [
        "Τι σημαίνει ότι δημιουργήθηκε η ετικέτα;",
        "Σημαίνει ότι εκδόθηκε ετικέτα αποστολής. Αναζητήστε εγγραφή παραλαβής από τον μεταφορέα ή μεταγενέστερη σάρωση που δείχνει κίνηση."
      ],
      "return": [
        "Τι στέλνω με ένα αίτημα επιστροφής;",
        "Στείλτε τον αριθμό παραγγελίας, την παραλλαγή, σαφή αποδεικτικά και το αποτέλεσμα που ζητάτε. Ζητήστε επιβεβαίωση των όρων και των εξόδων επιστροφής."
      ],
      "refund": [
        "Πότε να ρωτήσω για επιστροφή χρημάτων;",
        "Αν εντοπίσετε ασυμφωνία στον έλεγχο QC, ρωτήστε για τις επιλογές σας όσο το προϊόν βρίσκεται στην αποθήκη και πριν το προσθέσετε σε δέμα."
      ],
      "total": [
        "Τι περιλαμβάνει το συνολικό κόστος έως τον προορισμό;",
        "Καταγράψτε την τιμή του είδους, την εγχώρια και διεθνή μεταφορά και τις προαιρετικές χρεώσεις. Υπολογίστε χωριστά τις χρεώσεις στον προορισμό που ισχύουν."
      ],
      "split": [
        "Πότε να χωρίσω τα προϊόντα σε περισσότερα δέματα;",
        "Συγκρίνετε διαθέσιμες διαδρομές, προθεσμίες αποθήκευσης και προσφορές. Ο διαχωρισμός μπορεί να βοηθήσει αν ένα είδος καθυστερεί ή έχει διαφορετικούς περιορισμούς μεταφοράς."
      ]
    },
    "guides": {
      "shipping-calculator": [
        "Υπολογιστής αποστολής OrientDig: συγκρίνετε δύο προσφορές",
        "Εκτίμηση αποστολής, διαστάσεις δέματος και συνολικό κόστος",
        [
          "Ζητήστε τιμές για το ίδιο δέμα",
          "Χρησιμοποιήστε ίδιο προορισμό και συσκευασμένο βάρος για κάθε διαδρομή. Μόλις η αποθήκη δώσει τις διαστάσεις, προσθέστε τις. Μια αρχικά φθηνότερη διαδρομή μπορεί να κοστίσει περισσότερο μετά τη συσκευασία, αν χρεώνει ογκομετρικό βάρος. Καταγράψτε ποσό και νόμισμα."
        ],
        [
          "Κάντε έναν ενδεικτικό υπολογισμό",
          "Έστω προσφορές 24 και 30 στο ίδιο νόμισμα. Η πρώτη δεν περιλαμβάνει προαιρετική συσκευασία, ενώ η δεύτερη περιλαμβάνει συσκευασία αξίας 4. Με την ίδια συσκευασία και στην πρώτη, συγκρίνετε 28 με 30. Ελέγξτε ασφάλιση, παρακολούθηση και όρους παράδοσης. Οι αριθμοί είναι ενδεικτικοί."
        ],
        [
          "Ελέγξτε ξανά πριν πληρώσετε",
          "Προσθέστε το κόστος των ειδών, τη μεταφορά προς την αποθήκη, την τιμή του μεταφορέα και τις χωριστές χρεώσεις. Αν αλλάξετε διεύθυνση, αφαιρέσετε κουτί ή ενώσετε προϊόντα, υπολογίστε ξανά και τις δύο τιμές. Δείτε την πραγματική χρέωση στην τελική οθόνη του δέματος."
        ]
      ],
      "qc-photos": [
        "Φωτογραφίες QC του OrientDig: λίστα επιθεώρησης στην αποθήκη",
        "Φωτογραφίες QC, μετρήσεις και έλεγχος στην αποθήκη",
        [
          "Ξεκινήστε από την παραλλαγή που παραγγείλατε",
          "Πριν ανοίξετε τη συλλογή, σημειώστε μέγεθος, χρώμα και ποσότητα από την παραγγελία. Η φωτογραφία άλλου αγοραστή δείχνει γενικά το προϊόν, ενώ οι φωτογραφίες της δικής σας παραγγελίας δείχνουν το είδος για το οποίο αποφασίζετε."
        ],
        [
          "Εξετάστε τις εικόνες με τη σειρά",
          "Μετρήστε τα κομμάτια και ελέγξτε το χρώμα στη γενική λήψη. Με κοντινές λήψεις ελέγξτε ραφές, κουμπώματα, ετικέτες και ζημιές. Για μέτρηση ζητήστε τη μεζούρα επίπεδα, στο ακριβές σημείο και με ορατά άκρα. Σε αθλητική φανέλα το πλάτος στήθους και το μήκος έχουν διαφορετικά άκρα."
        ],
        [
          "Αποφασίστε με τεκμήρια",
          "Κρατήστε τον αριθμό παραγγελίας και σημειώστε το σημείο ελέγχου. Αν αντανακλάσεις ή πτυχώσεις κρύβουν τη λεπτομέρεια, ζητήστε άλλη γωνία. Για επιβεβαιωμένη ασυμφωνία επικοινωνήστε όσο το είδος βρίσκεται στην αποθήκη και δείτε τις διαθέσιμες λύσεις."
        ]
      ],
      "product-link": [
        "Σύνδεσμοι προϊόντων OrientDig: σωστή εισαγωγή από το Weidian",
        "Μετατροπή διεύθυνσης, τύπος πλατφόρμας και αριθμός προϊόντος",
        [
          "Διαβάστε την αρχική διεύθυνση",
          "Ανοίξτε τον σύνδεσμο του πωλητή και βρείτε την πλατφόρμα και τον αριθμό. Για το Jersey-60 η σελίδα CNFansSP τελειώνει σε 6667.html και η αρχική διεύθυνση Weidian περιέχει itemID=7632511460. Αυτός είναι ο αριθμός που χρειάζεται για την εισαγωγή."
        ],
        [
          "Ανοίξτε την καταχώριση στο OrientDig",
          "Επικολλήστε την πλήρη αρχική διεύθυνση στο πεδίο αναζήτησης. Η απευθείας διαδρομή του Weidian είναι /product/?shop_type=weidian&id=7632511460. Αν ο σύντομος σύνδεσμος κρύβει τον αριθμό, ανοίξτε τον και αντιπαραβάλετε την τελική διεύθυνση με τη νέα καταχώριση."
        ],
        [
          "Ελέγξτε πριν προσθέσετε στο καλάθι",
          "Συγκρίνετε πωλητή, όνομα, φωτογραφίες και παραλλαγή. Ο αριθμός μπορεί να παραμένει έγκυρος όταν ο πωλητής αλλάξει την καταχώριση. Αν πάψει να λειτουργεί η απευθείας διαδρομή, δοκιμάστε την πλήρη αρχική διεύθυνση. Αποφασίστε βάσει των τρεχόντων στοιχείων."
        ]
      ],
      "spreadsheet": [
        "Πώς να επιλέξετε προϊόντα από τον κατάλογο OrientDig",
        "Κατάλογος, επιλογή ειδών και σύγκριση πωλητών",
        [
          "Ξεκινήστε με σύντομη αναζήτηση",
          "Αναζητήστε έναν απλό όρο στο CNFansSP. Ανοίξτε την κατηγορία αν τα αποτελέσματα είναι πολύ γενικά. Εξετάστε δύο ή τρεις εύλογες επιλογές αντί να τις κατατάξετε από την πρώτη εμφανιζόμενη τιμή. Κρατήστε τους αρχικούς συνδέσμους."
        ],
        [
          "Καταγράψτε συγκρίσιμα στοιχεία",
          "Για κάθε επιλογή σημειώστε πωλητή, αριθμό προϊόντος, παραλλαγή, ημερομηνία, τιμή και στοιχεία μεγέθους. Χαμηλότερη αρχική τιμή μπορεί να αφορά άλλη παραλλαγή. Συγκρίνετε το ακριβές μέγεθος ή τη διαμόρφωση στη σελίδα του μεσάζοντα."
        ],
        [
          "Περάστε από τη λίστα στην παραγγελία",
          "Ανοίξτε ξανά τις διευθύνσεις πριν παραγγείλετε και αφαιρέστε όσες έχουν λήξει ή αλλάξει παραλλαγή. Ανοίξτε την επιλογή στο OrientDig και ελέγξτε την εισαγόμενη καταχώριση προτού τη βάλετε στο καλάθι. Φυλάξτε τον αρχικό σύνδεσμο."
        ]
      ],
      "first-order": [
        "Πώς να κάνετε την πρώτη σας παραγγελία στο OrientDig",
        "Εγγραφή, καλάθι και πρώτη παραγγελία",
        [
          "Ετοιμάστε τον αρχικό σύνδεσμο",
          "Ξεκινήστε από την εγγραφή. Ετοιμάστε την πλήρη αρχική διεύθυνση και το μέγεθος ή χρώμα που θέλετε. Μετά την εισαγωγή, ελέγξτε ότι ο πωλητής και η καταχώριση συμφωνούν με όσα είδατε στον κατάλογο."
        ],
        [
          "Ελέγξτε την πρώτη πληρωμή",
          "Επιλέξτε παραλλαγή και ποσότητα. Δείτε τις χρεώσεις είδους και εγχώριας αποστολής. Κρατήστε τον αριθμό παραγγελίας και την παραλλαγή. Αν υπάρχει μόνο πεδίο σχολίων, χρησιμοποιήστε τη διατύπωση του πωλητή και ζητήστε διευκρίνιση όπου χρειάζεται."
        ],
        [
          "Ελέγξτε χωριστά το δέμα",
          "Όταν φτάσει το είδος στην αποθήκη, δείτε τις φωτογραφίες πριν το προσθέσετε στο δέμα. Κατά την υποβολή, ελέγξτε συσκευασία, προορισμό και μεταφορά. Κρατήστε χωριστά τον αριθμό δέματος και τον αριθμό παραγγελίας."
        ]
      ],
      "size-chart": [
        "Μεγέθη στο OrientDig: πώς διαβάζετε τον πίνακα του πωλητή",
        "Πίνακας μεγεθών και επιλογή παραλλαγής",
        [
          "Μετρήστε ένα ρούχο που έχετε ήδη",
          "Απλώστε παρόμοιο ρούχο και μετρήστε τα σημεία του πίνακα. Για μπλούζα, σημειώστε πλάτος στήθους, ώμων και μήκος. Αν ο πίνακας δίνει πλήρη περίμετρο, συγκρίνετε με διπλάσιο πλάτος, εφόσον το επιτρέπει η κατασκευή."
        ],
        [
          "Συγκρίνετε τη συγκεκριμένη επιλογή",
          "Ελέγξτε αν διαφορετικά χρώματα ή μοντέλα χρησιμοποιούν δικούς τους πίνακες. Το ίδιο γράμμα μεγέθους μπορεί να έχει διαφορετικές διαστάσεις. Επιλέξτε τις μετρήσεις που σας ταιριάζουν και αποθηκεύστε τον πίνακα με την ημερομηνία."
        ],
        [
          "Διευκρινίστε έναν ασαφή πίνακα",
          "Ζητήστε να σας επιβεβαιώσουν μονάδα και σημεία πριν αγοράσετε. Όταν το προϊόν φτάσει στην αποθήκη, ζητήστε φωτογραφία μέτρησης αν παρέχεται η υπηρεσία. Προσδιορίστε τα άκρα και ζητήστε το ρούχο να βρίσκεται σε επίπεδη επιφάνεια."
        ]
      ],
      "tracking": [
        "Παρακολούθηση στο OrientDig: παραγγελία είδους και δέμα",
        "Κατάσταση στην αποθήκη και παρακολούθηση δέματος",
        [
          "Ξεχωρίστε τα δύο στάδια μεταφοράς",
          "Ο πωλητής στέλνει πρώτα το είδος στην αποθήκη. Ο διεθνής μεταφορέας παραλαμβάνει αργότερα ξεχωριστό δέμα. Δείτε την παραγγελία για την πρώτη διαδρομή και το δέμα για τη διεθνή. Αν περιμένετε πολλά είδη, κρατήστε και τους δύο αριθμούς."
        ],
        [
          "Διαβάστε το πιο πρόσφατο συμβάν",
          "Η δημιουργία ετικέτας, η παραλαβή και η κίνηση είναι διαφορετικά στάδια. Εισαγάγετε τον διεθνή αριθμό στη σελίδα του μεταφορέα και συγκρίνετε την ώρα και τη διατύπωση της τελευταίας ενημέρωσης."
        ],
        [
          "Στείλτε συγκεκριμένη ερώτηση",
          "Αν υπάρχει καθυστέρηση σύμφωνα με την υπηρεσία της παραγγελίας, αναφέρετε αριθμό παραγγελίας ή δέματος, τελευταία σάρωση με ημερομηνία και προορισμό. Για κοινό δέμα, πείτε αν ρωτάτε για είδος που λείπει από την αποθήκη ή για το δέμα που έφυγε."
        ]
      ],
      "returns": [
        "Επιστροφές στο OrientDig: τι να προετοιμάσετε πριν επικοινωνήσετε",
        "Επιστροφές, επιστροφή χρημάτων και στοιχεία αποθήκης",
        [
          "Ανοίξτε τη σωστή παραγγελία",
          "Ελέγξτε αν το είδος βρίσκεται ακόμη στην αποθήκη και αν υπάρχει επιλογή επιστροφής ή αλλαγής. Οι όροι του πωλητή και το στάδιο της παραγγελίας μπορεί να επηρεάζουν τις επιλογές. Κρατήστε εκτός δέματος όσα είδη έχουν εκκρεμότητα."
        ],
        [
          "Συγκεντρώστε χρήσιμα τεκμήρια",
          "Κρατήστε την παραλλαγή, την καταχώριση του πωλητή, τον αριθμό παραγγελίας και δύο ή τρεις σαφείς εικόνες. Περιγράψτε την ασυμφωνία, π.χ. ότι παραγγείλατε μαύρο είδος και ήρθε μπλε. Αν η ετικέτα δεν φαίνεται, ζητήστε νέα λήψη."
        ],
        [
          "Επιβεβαιώστε τους όρους με τον μεσάζοντα",
          "Πείτε αν ζητάτε αντικατάσταση ή επιστροφή χρημάτων. Ρωτήστε για προθεσμίες και μεταφορικά επιστροφής. Κρατήστε την απάντηση και παρακολουθήστε την κατάσταση. Αν το δέμα έχει ήδη φύγει για το εξωτερικό, δείτε τις επιλογές υποστήριξης του δέματος."
        ]
      ],
      "warehouse": [
        "Αποθήκευση στο OrientDig: συνδυάστε έγκαιρα τις παραγγελίες",
        "Αποθήκη, προθεσμίες και ενοποίηση δεμάτων",
        [
          "Καταρτίστε λίστα για το δέμα",
          "Καταγράψτε αριθμό παραγγελίας, ημερομηνία άφιξης, διαθέσιμη προθεσμία αποθήκευσης και κατάσταση QC. Αν κάποιο είδος έφτασε νωρίτερα, ελέγξτε πόσος χρόνος απομένει πριν περιμένετε τον τελευταίο πωλητή. Χρησιμοποιήστε την ημερομηνία που δείχνει η παραγγελία."
        ],
        [
          "Αποφασίστε ποια είδη ταξιδεύουν μαζί",
          "Ομαδοποιήστε εγκεκριμένα προϊόντα που μπορούν να ακολουθήσουν την ίδια διαδρομή. Ο τύπος προϊόντος ή η συσκευασία μπορεί να αλλάξει τις επιλογές. Αν ένα είδος χρειάζεται νέο έλεγχο, συγκρίνετε την άμεση αποστολή των έτοιμων με την αναμονή για κοινό δέμα."
        ],
        [
          "Επιβεβαιώστε το περιεχόμενο του δέματος",
          "Συγκρίνετε τον αριθμό ειδών με τη λίστα σας. Πριν πληρώσετε, ελέγξτε διεύθυνση, βάρος, διαστάσεις και προαιρετική συσκευασία. Καταγράψτε τον αριθμό δέματος και τις παραγγελίες που περιέχει για μελλοντική παρακολούθηση."
        ]
      ],
      "fees": [
        "Χρεώσεις OrientDig: τιμή προϊόντος και έξοδα παράδοσης",
        "Χρεώσεις υπηρεσίας, εγχώρια μεταφορά και συνολικό κόστος",
        [
          "Καταγράψτε τα κόστη ανά στάδιο",
          "Στην παραγγελία κρατήστε την τιμή της παραλλαγής και τις χρεώσεις προς την αποθήκη ή για υπηρεσίες. Κατά την υποβολή δέματος καταγράψτε τη διεθνή τιμή και την επιλεγμένη συσκευασία ή ασφάλιση. Συνδέστε κάθε ποσό με ημερομηνία και νόμισμα."
        ],
        [
          "Συγκρίνετε δύο καταχωρίσεις με ίσους όρους",
          "Αν η πρώτη κοστίζει 80 και 15 για εγχώρια παράδοση, ενώ η άλλη 92 και 4, τα αρχικά σύνολα είναι 95 και 96 στο ίδιο νόμισμα. Οι διεθνείς τιμές μπορεί να αλλάξουν μετά τη συσκευασία. Συγκρίνετε τις παραλλαγές που θέλετε και το ίδιο επίπεδο υπηρεσίας."
        ],
        [
          "Ελέγξτε την τελική οθόνη",
          "Επαληθεύστε ποιες χρεώσεις περιλαμβάνονται στο ποσό πληρωμής. Αν ο πάροχος της κάρτας κάνει μετατροπή νομίσματος, ελέγξτε χωριστά το ποσό ή την ισοτιμία. Κρατήστε τυχόν άγνωστες χρεώσεις προορισμού σε ξεχωριστή γραμμή."
        ]
      ]
    }
  },
  "cs": {
    "faq": {
      "where-to-start": [
        "Jak začít s přehledem nabídek OrientDig?",
        "Vyhledejte název výrobku nebo otevřete kategorii. Porovnejte několik položek na CNFansSP a u vybrané položky otevřete odkaz prodejce."
      ],
      "search": [
        "Jak vyhledám výrobek?",
        "Vyhledávací pole předává výraz do CNFansSP. Pokud přesný název dává málo výsledků, zkuste název kategorie, například Jersey."
      ],
      "photos": [
        "Odkud jsou fotografie a ceny v katalogu?",
        "Náhled je načítá z CNFansSP. Cena zvolené varianty a poplatky při nákupu se zobrazují v OrientDig."
      ],
      "categories": [
        "Kam vedou odkazy kategorií?",
        "Každá kategorie otevře příslušnou stránku CNFansSP. Karta výrobku otevře jeho podrobnosti na CNFansSP."
      ],
      "ids": [
        "Jsou 6667 a 7632511460 stejný identifikátor?",
        "6667 označuje katalogovou stránku CNFansSP. Číslo související položky na Weidian je 7632511460."
      ],
      "short-links": [
        "Co dělat se zkráceným odkazem na nabídku?",
        "Otevřete zkrácený odkaz, abyste zjistili úplnou adresu prodejce. Vložte ji do OrientDig a porovnejte výsledek se stránkou prodejce."
      ],
      "register": [
        "Kde se zaregistruji do OrientDig?",
        "Tlačítko registrace vás přesměruje na oficiální stránku OrientDig. Tam také najdete historii objednávek a zásilek."
      ],
      "marketplaces": [
        "Ze kterých tržišť lze importovat nabídky?",
        "OrientDig uvádí mimo jiné Weidian, Taobao a 1688. Importujte původní adresu prodejce a ověřte výsledek."
      ],
      "dead-link": [
        "Co dělat, když odkaz na výrobek v OrientDig nefunguje?",
        "Zkuste importovat původní odkaz prodejce. Pokud jeho stránka zanikla, vyhledejte jinou nabídku a zkontrolujte prodejce i variantu."
      ],
      "variant": [
        "Jak vyberu variantu?",
        "Porovnejte název varianty a tabulku velikostí prodejce s rozbalovací nabídkou v importované položce. Výběr zkontrolujte znovu v košíku."
      ],
      "size": [
        "Jak porovnám tabulky velikostí?",
        "Přeměřte podobný oděv, který už máte. Porovnejte stejné měřicí body ve stejných jednotkách a použijte tabulku pro přesnou variantu."
      ],
      "order-charge": [
        "Co zkontrolovat před zaplacením výrobku?",
        "Ověřte prodejce, variantu, množství, cenu a případný poplatek za dopravu od prodejce do skladu."
      ],
      "qc": [
        "Co jsou fotografie QC v OrientDig?",
        "Jde o snímky z kontroly ve skladu. Na fotkách připojených k vaší objednávce zkontrolujte barvu, štítky a viditelný stav."
      ],
      "extra-photo": [
        "Co když na snímku QC něco není vidět?",
        "Požádejte o detail konkrétního místa nebo o snímek měření s oběma viditelnými konci. Uveďte číslo objednávky a označte nejasný snímek."
      ],
      "compare-quotes": [
        "Jak porovnám nabídky dopravy?",
        "Použijte stejnou destinaci, zabalenou hmotnost, rozměry i možnosti balení. Vedle ceny porovnejte sledování a rozsah ochrany."
      ],
      "volume": [
        "Proč ovlivňují rozměry balíku cenu?",
        "U velkého balíku může dopravce účtovat podle objemové hmotnosti. U každé trasy porovnejte účtovanou hmotnost se skutečnými rozměry."
      ],
      "combine": [
        "Mohu spojit několik objednávek do jednoho balíku?",
        "Ověřte, zda zboží dorazilo do skladu a zda je dostupná společná trasa. Před platbou zkontrolujte počet zabalených kusů."
      ],
      "storage": [
        "Kde najdu konec lhůty pro skladování?",
        "Než počkáte na další objednávky, zkontrolujte datum uvedené u konkrétní položky ve skladu."
      ],
      "track": [
        "Které číslo použít pro sledování?",
        "Pro přepravu od prodejce do skladu použijte číslo objednávky. Pro mezinárodní přepravu použijte sledovací číslo zásilky."
      ],
      "label": [
        "Co znamená vytvořený přepravní štítek?",
        "Štítek byl vygenerován. Další vývoj ukáže záznam o převzetí dopravcem nebo pozdější sken."
      ],
      "return": [
        "Co přiložit k žádosti o vrácení?",
        "Uveďte číslo objednávky, variantu, jasné důkazy a požadované řešení. Požádejte zprostředkovatele o potvrzení podmínek a přepravného."
      ],
      "refund": [
        "Kdy se zeptat na vrácení peněz?",
        "Zjistíte-li při QC nesrovnalost, zeptejte se na možnosti ještě ve skladu a dříve, než výrobek přidáte do zásilky."
      ],
      "total": [
        "Co patří do celkových nákladů na dodání?",
        "Zapište cenu výrobku, vnitrostátní dopravu, mezinárodní přepravu a volitelné poplatky. Případné poplatky v cílové zemi evidujte zvlášť."
      ],
      "split": [
        "Kdy rozdělit zboží do více balíků?",
        "Porovnejte trasy, lhůty pro skladování a ceny. Rozdělení může pomoci při zpoždění položky nebo rozdílných omezeních dopravce."
      ]
    },
    "guides": {
      "shipping-calculator": [
        "Kalkulačka dopravy OrientDig – porovnání dvou nabídek přepravy",
        "Odhad dopravy, rozměry zásilky a celkové náklady",
        [
          "Nechte nacenit stejný balík",
          "Pro každou trasu zadejte stejnou destinaci a hmotnost zabalené zásilky. Jakmile sklad oznámí rozměry, přidejte je. Trasa levnější v odhadu může po zabalení zdražit při účtování podle objemové hmotnosti. Zapište cenu i měnu."
        ],
        [
          "Vyzkoušejte příklad",
          "Představte si dvě nabídky za 24 a 30 ve stejné měně. První neobsahuje volitelné balení, druhá zahrnuje balení za 4. Po přičtení stejného balení k první porovnejte 28 a 30. Dále ověřte pojištění, sledování a podmínky dodání. Čísla slouží jen pro ilustraci."
        ],
        [
          "Znovu ověřte částku před platbou",
          "Sečtěte cenu zboží, dopravu do skladu, cenu dopravce a samostatné poplatky. Po změně adresy, odstranění krabice nebo spojení položek nacenění zopakujte. Ověřte konečnou částku na obrazovce zásilky."
        ]
      ],
      "qc-photos": [
        "Fotografie QC OrientDig – kontrolní seznam pro převzetí ve skladu",
        "Kontrolní fotografie QC, měření a kontrola ve skladu",
        [
          "Začněte objednanou variantou",
          "Před prohlížením galerie si v objednávce ověřte velikost, barvu a počet kusů. Fotografie jiného kupujícího ukazuje, jak prodejce výrobek prezentuje. Konkrétní zboží posuzujte podle snímků připojených ke své objednávce."
        ],
        [
          "Projděte fotografie postupně",
          "Na celkovém pohledu ověřte počet kusů a barvu. Na detailech zkontrolujte švy, zapínání, štítky a poškození. Pokud je rozhodující velikost, chtějte snímek metru položeného naplocho přes správné místo s oběma viditelnými konci. U dresu se šířka přes hrudník a délka měří od odlišných bodů."
        ],
        [
          "Rozhodněte se podle důkazů",
          "Uložte číslo objednávky a označte přesnou oblast ke kontrole. Při odlesku či přehybu požádejte o snímek z jiného úhlu. Potvrzenou nesrovnalost nahlaste, dokud je výrobek ve skladu, a zjistěte možnosti řešení."
        ]
      ],
      "product-link": [
        "Odkazy na výrobky OrientDig – správný převod adresy Weidian",
        "Převod odkazů, typ obchodu a identifikátor položky",
        [
          "Přečtěte původní adresu",
          "Otevřete odkaz prodejce a určete tržiště a číslo položky. U Jersey-60 končí adresa katalogu CNFansSP na 6667.html a zdrojový odkaz Weidian obsahuje itemID=7632511460. Zprostředkovatel k importu používá číslo tržiště."
        ],
        [
          "Otevřete nabídku v OrientDig",
          "Vložte úplný původní odkaz do vyhledávání OrientDig. Přímý odkaz pro Weidian je /product/?shop_type=weidian&id=7632511460. Pokud krátký sdílený odkaz skrývá číslo položky, otevřete jej a porovnejte konečnou adresu s importovanou nabídkou."
        ],
        [
          "Před vložením do košíku údaje porovnejte",
          "Ověřte prodejce, název, snímky a přesnou variantu. Správný identifikátor může fungovat i po změně nabídky. Když přímý odkaz nefunguje, zkuste úplnou adresu prodejce. Rozhodujte se podle aktuálních údajů o prodejci a variantě."
        ]
      ],
      "spreadsheet": [
        "Jak v přehledu OrientDig najít vhodné nabídky",
        "Přehled nabídek, výběr a porovnání prodejců",
        [
          "Začněte krátkým dotazem",
          "Zadejte do CNFansSP jednoduchý název výrobku. Při příliš mnoha výsledcích otevřete stránku kategorie. Prohlédněte si dvě nebo tři vhodné nabídky a uchovejte jejich původní odkazy."
        ],
        [
          "Zapisujte srovnatelné údaje",
          "U každé nabídky zaznamenejte prodejce, číslo položky, variantu, datum, cenu a zdroj údajů o velikosti. Nižší výchozí cena může patřit jiné variantě. Porovnejte přesnou velikost nebo konfiguraci v aktuální nabídce zprostředkovatele."
        ],
        [
          "Vyberte nabídku k objednání",
          "Před objednáním znovu otevřete odkazy. Vyřaďte nefunkční adresy a změněné varianty. Otevřete vybranou nabídku v OrientDig, zkontrolujte import a vložte zboží do košíku. Původní odkaz si ponechte."
        ]
      ],
      "first-order": [
        "Jak poprvé objednat v OrientDig",
        "Registrace, košík a první objednávka",
        [
          "Připravte odkaz na původní nabídku",
          "Začněte registrací v OrientDig. Připravte úplný původní odkaz a zvolenou velikost nebo barvu. Po importu ověřte, zda prodejce a nabídka odpovídají katalogu."
        ],
        [
          "Zkontrolujte první platbu",
          "Zvolte přesnou variantu a množství a projděte cenu výrobku a vnitrostátní dopravy. Uložte číslo objednávky a zvolenou variantu. Je-li k dispozici jen pole pro poznámku, použijte pojmenování prodejce a při nejasnosti si vyžádejte upřesnění."
        ],
        [
          "Balík vyřizujte samostatně",
          "Před přidáním výrobku do balíku si prohlédněte fotografie ze skladu. Při odeslání požadavku zkontrolujte balení, cíl a možnosti dopravy. Číslo zásilky si uložte odděleně od čísla objednávky."
        ]
      ],
      "size-chart": [
        "Velikosti v OrientDig – jak číst tabulku prodejce před nákupem",
        "Tabulka velikostí a výběr varianty",
        [
          "Změřte oděv, který už máte",
          "Položte podobný oděv naplocho a změřte místa podle tabulky prodejce. U horního dílu si poznamenejte šířku hrudníku, šířku ramen a délku. U celého obvodu porovnejte dvojnásobek šířky, pokud to střih dovoluje."
        ],
        [
          "Porovnejte přesnou variantu",
          "V nabídce prodejce ověřte, zda různé barvy nebo modely používají vlastní tabulku. Stejné písmeno si může každý prodejce vykládat jinak. Vyberte podle vhodných rozměrů a uložte tabulku s datem."
        ],
        [
          "Vyjasněte nejednoznačnou tabulku",
          "Před nákupem požádejte zprostředkovatele o potvrzení jednotek i měřicích bodů. Po přijetí zboží lze požádat o fotografii měření, je-li služba dostupná. Určete měřicí body a požádejte o položení oděvu naplocho."
        ]
      ],
      "tracking": [
        "Sledování v OrientDig – objednávka výrobku a zásilka",
        "Stav ve skladu a sledování zásilky",
        [
          "Určete, kterou přepravu řešíte",
          "Prodejce nejprve odešle výrobek do skladu. Mezinárodní dopravce poté obdrží samostatný balík. První cestu ověřte v objednávce výrobku, druhou v přehledu balíku. U více položek si poznamenejte obě čísla."
        ],
        [
          "Přečtěte poslední událost",
          "Rozlište vytvoření štítku, převzetí dopravcem a pohyb zásilky. Mezinárodní sledovací číslo zadejte na stránce dopravce uvedené u balíku a porovnejte čas a popis poslední události."
        ],
        [
          "Pošlete přesný dotaz",
          "Jestliže lhůta podle služby v objednávce uplynula, uveďte číslo objednávky nebo zásilky, poslední sken, datum a cíl. U společné zásilky upřesněte, zda řešíte chybějící položku ve skladu, nebo odeslaný balík."
        ]
      ],
      "returns": [
        "Vrácení v OrientDig – co připravit před kontaktováním zprostředkovatele",
        "Vrácení zboží, vrácení peněz a důkazy ze skladu",
        [
          "Otevřete správnou objednávku",
          "Zkontrolujte, zda je výrobek ještě ve skladu a zda stránka nabízí vrácení nebo výměnu. Výsledek závisí na podmínkách prodejce a stavu objednávky. Výrobek s otevřenou reklamací do zásilky nepřidávejte."
        ],
        [
          "Připravte použitelné důkazy",
          "Uložte variantu, odkaz na nabídku, číslo objednávky a dva nebo tři průkazné snímky. Popište rozdíl, například že místo černé varianty přišla modrá. Když na fotografii není vidět štítek, vyžádejte si další snímek."
        ],
        [
          "Ověřte podmínky",
          "Uveďte, zda žádáte o výměnu, nebo vrácení peněz. Zeptejte se na termíny a cenu zpáteční dopravy. Uložte odpověď a sledujte stav objednávky. Pokud už balík odcestoval do zahraničí, využijte podporu pro danou zásilku."
        ]
      ],
      "warehouse": [
        "Skladování v OrientDig – jak spojit objednávky a nepromeškat lhůty",
        "Sklad, lhůty a spojování zásilek",
        [
          "Připravte kontrolní seznam",
          "Zapište číslo objednávky, datum převzetí, zobrazenou lhůtu pro skladování a stav QC. Před čekáním na poslední nákup ověřte zbývající čas u výrobku, který dosáhl skladu nejdříve. Řiďte se lhůtou u dané položky."
        ],
        [
          "Rozhodněte, co poslat dohromady",
          "Spojte schválené položky s dostupnou společnou trasou. Odlišné zboží či balení může možnosti změnit. Pokud jedna položka čeká na další kontrolu, porovnejte okamžité odeslání ostatních s čekáním na společný balík."
        ],
        [
          "Ověřte zabalenou zásilku",
          "Porovnejte počet kusů se seznamem. Před platbou ověřte adresu, hmotnost, rozměry a volitelné balení. Uložte číslo zásilky a čísla objednávek uvnitř pro pozdější dotazy."
        ]
      ],
      "fees": [
        "Poplatky OrientDig – cena výrobku a náklady na doručení",
        "Poplatky za služby, vnitrostátní doprava a celková cena",
        [
          "Zapisujte výdaje po etapách",
          "Při objednávání zapište cenu varianty, dopravu do skladu a poplatky za služby. Při zadání zásilky přidejte cenu mezinárodní přepravy, zvoleného balení či pojištění. Uchovejte data a měny."
        ],
        [
          "Porovnejte dvě nabídky spravedlivě",
          "Při ceně 80 a vnitrostátní dopravě 15 vychází 95. Druhá nabídka 92 s dopravou 4 vychází na 96 ve stejné měně. Mezinárodní přeprava se může po zabalení lišit. Porovnejte plánovanou variantu a srovnatelné služby dopravce."
        ],
        [
          "Zkontrolujte konečnou obrazovku",
          "Při placení ověřte, které náklady jsou zahrnuté. U platby kartou zkontrolujte částku vydavatele karty, pokud převádí měnu. Dosud neznámé poplatky v cíli ponechte v rozpočtu samostatně."
        ]
      ]
    }
  },
  "hu": {
    "faq": {
      "where-to-start": [
        "Hogyan kezdjem el használni az OrientDig terméklistáját?",
        "Keressen egy terméknevet, vagy nyisson meg egy kategóriát. Hasonlítson össze néhány CNFansSP-ajánlatot, majd nyissa meg a kiválasztott termék eladói linkjét."
      ],
      "search": [
        "Hogyan kereshetek egy terméket?",
        "A keresőmező továbbítja a kulcsszót a CNFansSP-nek. Kevés találat esetén próbáljon ki kategórianevet, például a Jersey szót."
      ],
      "photos": [
        "Honnan származnak a katalógus képei és árai?",
        "Az előnézet a CNFansSP-ről tölti be őket. A kiválasztott változat ára és a fizetési díjak az OrientDigben jelennek meg."
      ],
      "categories": [
        "Hova vezetnek a kategórialinkek?",
        "Minden kategória a megfelelő CNFansSP-oldalt nyitja meg. A termékkártya a termék CNFansSP-adatlapjára vezet."
      ],
      "ids": [
        "A 6667 és a 7632511460 ugyanaz az azonosító?",
        "A 6667 a CNFansSP katalógusoldalát jelöli. A kapcsolódó Weidian-termék azonosítója 7632511460."
      ],
      "short-links": [
        "Mit tegyek egy rövidített piactéri linkkel?",
        "Nyissa meg a rövid linket, és keresse meg az eladó teljes címét. Illessze be az OrientDigbe, majd vesse össze az importált ajánlatot az eladó oldalával."
      ],
      "register": [
        "Hol regisztrálhatok az OrientDigre?",
        "A Regisztráció gomb a hivatalos OrientDig regisztrációs oldalra vezet. Ott kezelheti a rendeléseit és csomagjait is."
      ],
      "marketplaces": [
        "Mely piacterekről importálhatok?",
        "Az OrientDig a támogatott piacterek között sorolja fel a Weidiant, a Taobaót és az 1688-at. Importálja az eredeti eladói címet, és ellenőrizze az eredményt."
      ],
      "dead-link": [
        "Mi a teendő, ha egy OrientDig-terméklink nem működik?",
        "Próbálja újra importálni az eredeti eladói linket. Ha az eladó oldala megszűnt, keressen másik ajánlatot, és rendelés előtt ellenőrizze az eladót és a változatot."
      ],
      "variant": [
        "Hogyan válasszak termékváltozatot?",
        "Vesse össze az eladó megnevezését és mérettáblázatát az importált ajánlat legördülő listájával. A kosárban ellenőrizze újra a választást."
      ],
      "size": [
        "Hogyan hasonlítsam össze a mérettáblázatokat?",
        "Mérjen le egy hasonló, meglévő ruhadarabot. Azonos mérési pontokat és mértékegységeket használjon, és az adott termékváltozat táblázatát ellenőrizze."
      ],
      "order-charge": [
        "Mit ellenőrizzek a termék kifizetése előtt?",
        "Ellenőrizze az eladót, a változatot, a mennyiséget, az árat és az eladótól a raktárig történő szállítás feltüntetett díját."
      ],
      "qc": [
        "Mik az OrientDig QC-fotói?",
        "Raktári minőség-ellenőrzési képek. A rendeléséhez tartozó képeken ellenőrizze a színt, a címkéket és a termék látható állapotát."
      ],
      "extra-photo": [
        "Mit tegyek, ha egy QC-fotó nem egyértelmű?",
        "Kérjen közeli képet a megfelelő részről, vagy olyan mérési fotót, amelyen mindkét végpont látszik. Adja meg a rendelési számot és jelölje meg a kérdéses képet."
      ],
      "compare-quotes": [
        "Hogyan hasonlítsam össze a szállítási ajánlatokat?",
        "Azonos célállomással, becsomagolt tömeggel, méretekkel és csomagolással kérjen ajánlatot. Az ár mellett hasonlítsa össze a nyomkövetést és a biztosítási fedezetet."
      ],
      "volume": [
        "Miért befolyásolhatják a csomag méretei a díjat?",
        "Nagyobb csomagnál a futár térfogatsúly alapján számolhat. Hasonlítsa össze a díjszámításnál használt súlyt a tényleges méretekkel útvonalanként."
      ],
      "combine": [
        "Összevonhatok több rendelést egy csomagba?",
        "Ellenőrizze, hogy a termékek megérkeztek-e a raktárba, és szállíthatók-e ugyanazon az útvonalon. Fizetés előtt nézze meg a becsomagolt darabszámot."
      ],
      "storage": [
        "Hol nézhetem meg a tárolási határidőt?",
        "Mielőtt további rendelésekre várna, ellenőrizze a konkrét raktári termék mellett feltüntetett tárolási határidőt."
      ],
      "track": [
        "Melyik nyomkövetési számot használjam?",
        "Az eladótól a raktárig a termék rendelési azonosítóját használja. A nemzetközi szállításhoz a csomag nyomkövetési számát."
      ],
      "label": [
        "Mit jelent a szállítási címke létrehozása?",
        "A címkét elkészítették. A következő lépést a futárcég átvételi bejegyzése vagy egy későbbi állapotfrissítés jelzi."
      ],
      "return": [
        "Mit küldjek egy visszaküldési kérelemhez?",
        "Adja meg a rendelési számot, a rendelt változatot, a bizonyítékokat és a kért megoldást. Kérje a közvetítőtől a feltételek és a visszaszállítási díj megerősítését."
      ],
      "refund": [
        "Mikor érdeklődjek a visszatérítésről?",
        "Ha az ellenőrzési képeken eltérést lát, kérdezzen a lehetőségekről, amíg a termék raktáron van, még a csomagba helyezés előtt."
      ],
      "total": [
        "Miből áll a kiszállítás teljes költsége?",
        "Jegyezze fel a termék árát, a belföldi és nemzetközi szállítást, valamint a választható díjakat. Az esetleges célországi díjakat külön számolja."
      ],
      "split": [
        "Mikor osszam szét a termékeket több csomagra?",
        "Hasonlítsa össze az útvonalakat, tárolási határidőket és ajánlatokat. Hasznos lehet a bontás, ha az egyik termék késik vagy eltérő fuvarozási korlátozás alá esik."
      ]
    },
    "guides": {
      "shipping-calculator": [
        "OrientDig szállítási kalkulátor – két csomagajánlat összevetése",
        "Szállítási becslés, csomagméretek és teljes költség",
        [
          "Kérjen árat ugyanarra a csomagra",
          "Útvonalanként azonos célállomást és becsomagolt tömeget adjon meg. A raktártól kapott méreteket is rögzítse. A becslésben olcsóbb útvonal a csomagolás után drágább lehet, ha térfogatsúly szerint számláznak. Jegyezze fel az összeget és a pénznemet."
        ],
        [
          "Nézzünk egy példát",
          "Két ajánlat összege legyen 24 és 30, azonos pénznemben. Az elsőben nincs választható csomagolás, a második 4 értékű csomagolást tartalmaz. Ugyanezt az elsőhöz hozzáadva 28-at és 30-at hasonlítson össze. Nézze meg a biztosítást, a nyomkövetést és a kézbesítési feltételeket is. Az összegek szemléltető példák."
        ],
        [
          "Fizetés előtt számoljon újra",
          "Adja össze a termékek árát, a raktárig tartó szállítást, a futár ajánlatát és az ismert külön díjakat. Címcsere, doboz eltávolítása vagy összevonás után kérje le újra a két árat. A tényleges díjat a végső csomagképernyőn ellenőrizze."
        ]
      ],
      "qc-photos": [
        "OrientDig QC-fotók – raktári ellenőrzőlista",
        "Minőség-ellenőrzési képek, méretek és raktári átvizsgálás",
        [
          "Kezdje a rendelt változattal",
          "A galéria megnyitása előtt jegyezze fel a rendelésben szereplő méretet, színt és mennyiséget. Más vásárló képe megmutathatja, hogyan mutatja be az eladó a terméket. A saját termékéről a rendeléshez csatolt képek alapján döntsön."
        ],
        [
          "Nézze át sorban a képeket",
          "Az összképen számolja meg a darabokat és ellenőrizze a színt. Közelről vizsgálja a varrásokat, a záródást, a címkéket és a sérüléseket. Mérethez kérjen képet az adott ponton kifektetett mérőszalagról, mindkét végponttal. Egy mezen a mellkasi szélesség és a teljes hossz más pontok között mérendő."
        ],
        [
          "A képek alapján döntsön",
          "Mentse a rendelési számot, és jelölje meg az ellenőrizendő részt. Ha becsillanás vagy gyűrődés miatt bizonytalan, kérjen másik nézetet. Az igazolt eltérést jelezze még a raktározás alatt, és érdeklődjön a megoldási lehetőségekről."
        ]
      ],
      "product-link": [
        "OrientDig-terméklinkek – Weidian-cím helyes átalakítása",
        "Linkátalakítás, üzlettípus és termékazonosító",
        [
          "Olvassa ki az eredeti címet",
          "Nyissa meg az eladói linket, és keresse meg a piacteret és a termékszámot. A CNFansSP Jersey-60 példájában a katalóguscím vége 6667.html, az eredeti Weidian-címben pedig itemID=7632511460 szerepel. A közvetítő a piactéri azonosító alapján importálja a terméket."
        ],
        [
          "Nyissa meg az OrientDigben",
          "Illessze a teljes eladói címet az OrientDig keresőjébe. Közvetlen Weidian-link esetén az útvonal /product/?shop_type=weidian&id=7632511460. Ha egy rövid link elrejti a termékszámot, nyissa meg, és a végső címet vesse össze az importált ajánlattal."
        ],
        [
          "A kosárba helyezés előtt ellenőrizze",
          "Hasonlítsa össze az eladót, a terméknevet, a képeket és a választott változatot. Az azonosító akkor is érvényes lehet, ha az eladó már módosította az ajánlatot. Ha a közvetlen útvonal nem tölt be, próbálja a teljes eladói linket. Mindig az aktuális adatokból induljon ki."
        ]
      ],
      "spreadsheet": [
        "Hogyan szűkítse a választékot az OrientDig terméklistájával?",
        "Terméklista, keresés és az eladók összehasonlítása",
        [
          "Kezdje rövid kereséssel",
          "Keressen egyszerű terméknévre a CNFansSP-n. Túl sok találatnál nyissa meg a kategóriaoldalt. Nézzen meg két-három megfelelő ajánlatot, és mentse a piactéri linkjeiket."
        ],
        [
          "Jegyezze fel ugyanazokat az adatokat",
          "Ajánlatonként jegyezze fel az eladót, a piactéri azonosítót, a változatot, az ellenőrzés dátumát, az árat és a méretadatok forrását. Az alacsonyabb induló ár másik változatra vonatkozhat. Az aktuális közvetítői oldalon hasonlítsa össze a pontos opciókat."
        ],
        [
          "Válasszon egy ajánlatot a rendeléshez",
          "Rendelés előtt nyissa meg ismét az eladói linkeket. Hagyja ki a hibás linkeket és a megváltozott változatokat. A kiválasztott ajánlatot nyissa meg az OrientDigben, ellenőrizze az importot, és csak ezután tegye kosárba. Mentse az eredeti linket."
        ]
      ],
      "first-order": [
        "Hogyan adja le első rendelését az OrientDigben?",
        "Regisztráció, kosár és első rendelés",
        [
          "Készítse elő a forráslinket",
          "Kezdje az OrientDig-regisztrációval. Legyen kéznél az eredeti piactéri link, valamint a kívánt méret vagy szín. Importálás után ellenőrizze, hogy az eladó és a termék megfelel-e a katalógusban látottaknak."
        ],
        [
          "Ellenőrizze az első fizetést",
          "Válassza ki a pontos változatot és mennyiséget, majd nézze meg a termék és a belföldi szállítás összegét. Mentse a rendelési számot és a kiválasztott változatot. Ha csak megjegyzésmező van, használja az eladó megnevezését, és kérjen pontosítást, ha szükséges."
        ],
        [
          "A csomagot külön ellenőrizze",
          "A raktárba érkezés után nézze meg a fotókat, mielőtt a terméket csomaghoz adja. A szállítási kérésnél ellenőrizze a csomagolást, a célállomást és az útvonalat. A csomagszámot mentse a termék rendelési számától külön."
        ]
      ],
      "size-chart": [
        "Méretek az OrientDigben – az eladó mérettáblázata rendelés előtt",
        "Mérettáblázat és változatválasztás",
        [
          "Mérjen le egy meglévő ruhadarabot",
          "Terítsen ki egy hasonló ruhadarabot, és mérje meg a táblázatban jelölt pontokat. Felsőnél írja fel a mellkasi szélességet, a vállszélességet és a hosszt. Ha a táblázat teljes körméretet ad meg, a szélesség kétszeresét használja, ha a szabás ezt lehetővé teszi."
        ],
        [
          "Hasonlítsa össze a pontos opciót",
          "Nézze meg, hogy a színekhez vagy modellekhez külön táblázat tartozik-e. Ugyanaz a betűméret különböző eladóknál eltérő lehet. Válassza a kívánt szabáshoz illő méretet, és mentse a táblázatot a dátummal."
        ],
        [
          "Tisztázza a bizonytalan táblázatot",
          "Vásárlás előtt kérje a közvetítőt a mértékegység és a mérési pontok tisztázására. A raktárba érkezéskor mérési fotóval ellenőrizheti a méretet, ha elérhető ez a szolgáltatás. Adja meg a végpontokat, és kérjen síkban lefektetett ruhadarabot."
        ]
      ],
      "tracking": [
        "OrientDig nyomkövetés – a termékrendelés és a csomag követése",
        "Raktári állapot és csomagkövetés",
        [
          "Azonosítsa a szállítási szakaszt",
          "Az eladó először a raktárba küldi a terméket. A nemzetközi fuvarozó egy későbbi, külön csomagot vesz át. Az első szakaszt a termékrendelésben, a másodikat a csomagnézetben követheti. Több terméknél jegyezze fel mindkét azonosítót."
        ],
        [
          "Olvassa el a legfrissebb eseményt",
          "Különböző lépések a címke elkészítése, a futárcég átvétele és a csomag mozgása. A nemzetközi csomagszámot adja meg a csomagnál szereplő fuvarozói oldalon, majd ellenőrizze a legutóbbi esemény idejét és leírását."
        ],
        [
          "Tegyen fel pontos kérdést",
          "Ha az állapot a rendelésnél megadott szolgáltatás szerint késik, adja meg a rendelési vagy csomagszámot, a legutóbbi eseményt dátummal és a célállomást. Összevont küldeménynél jelezze, hogy hiányzó raktári tételről vagy feladott csomagról kérdez."
        ]
      ],
      "returns": [
        "Visszaküldés az OrientDigben – mit készítsen elő a közvetítő megkereséséhez?",
        "Visszaküldés, visszatérítés és raktári bizonyítékok",
        [
          "Nyissa meg a megfelelő rendelést",
          "Ellenőrizze, hogy a termék még a raktárban van-e, és elérhető-e visszaküldés vagy csere a rendelési oldalon. A lehetőségek az eladó feltételeitől és a rendelés állapotától függhetnek. A kérdéses terméket ne adja készülő csomaghoz."
        ],
        [
          "Gyűjtsön egyértelmű bizonyítékokat",
          "Mentse a rendelt változatot, az eladói linket, a rendelési számot és két-három képet a problémáról. Írja le az eltérést, például a megrendelt fekete helyett kék érkezett. Olvashatatlan címke esetén előbb kérjen további fotót."
        ],
        [
          "Egyeztessen a közvetítővel",
          "Jelezze, hogy cserét vagy visszatérítést kér, és kérdezzen a határidőről és a visszaszállítás díjáról. Mentse a választ, és figyelje a rendelés állapotát. Már külföldre feladott csomagnál nézze meg az adott csomaghoz elérhető ügyfélszolgálati lehetőségeket."
        ]
      ],
      "warehouse": [
        "OrientDig raktározás – rendelések összevonása a határidők betartásával",
        "Tárolás, raktár és csomagösszevonás",
        [
          "Készítsen csomagolási listát",
          "Írja fel a rendelési számot, az érkezés dátumát, a tárolási határidőt és a QC-állapotot minden termékhez. Mielőtt az utolsó termékre várna, ellenőrizze, mennyi idő maradt a legkorábban beérkezett terméknél. Az adott rendelésnél látható dátum alapján döntsön."
        ],
        [
          "Döntse el, mely termékek kerüljenek egy csomagba",
          "Csoportosítsa az elfogadott termékeket, amelyek együtt szállíthatók. A terméktípus és a csomagolás módosíthatja az elérhető útvonalakat. Ha egy termékre tovább kell várnia, hasonlítsa össze a kész tételek azonnali feladását az egyetlen csomagra várással."
        ],
        [
          "Ellenőrizze a becsomagolt küldeményt",
          "Vesse össze a darabszámot a listájával. Fizetés előtt ellenőrizze a címet, a tömeget, a méreteket és a választható csomagolást. Mentse a csomagszámot és a belekerült rendelések számát."
        ]
      ],
      "fees": [
        "OrientDig díjak – termékár és szállítási költségek",
        "Szolgáltatási díjak, belföldi fuvar és teljes költség",
        [
          "Lépésenként jegyezze fel a költségeket",
          "Rendeléskor írja fel a változat árát, a raktárba szállítás díját és a látható szolgáltatási díjakat. Feladáskor jegyezze fel a nemzetközi szállítás árát és a választott csomagolást vagy biztosítást. Az összegekhez rögzítse a pénznemet és a dátumot."
        ],
        [
          "Azonos feltételekkel hasonlítsa össze az ajánlatokat",
          "Ha az egyik termék 80 és a belföldi szállítás 15, a másik pedig 92 plusz 4, a kezdeti összeg 95 és 96 azonos pénznemben. A nemzetközi ajánlat változhat csomagolás után. A rendelni kívánt változatot és hasonló fuvarozói szolgáltatást vegyen alapul."
        ],
        [
          "Ellenőrizze a fizetési képernyőt",
          "A végösszegnél ellenőrizze, mely tételeket tartalmazza. Kártyás fizetésnél nézze meg a kártyakibocsátó által jelzett összeget, ha átváltja a pénznemet. A célországi ismeretlen díjakat külön soron tartsa a költségvetésben."
        ]
      ]
    }
  },
  "bg": {
    "faq": {
      "where-to-start": [
        "Как да започна с каталога на OrientDig?",
        "Потърсете продукт или отворете категория. Сравнете няколко записа в CNFansSP, след което отворете връзката на продавача за избрания артикул."
      ],
      "search": [
        "Как да потърся артикул?",
        "Полето изпраща ключовата дума към CNFansSP. Ако точното име дава малко резултати, опитайте с категория като Jersey."
      ],
      "photos": [
        "Откъде идват снимките и цените в каталога?",
        "Предварителният сайт ги зарежда от CNFansSP. Цената на конкретния вариант и таксите при плащане се показват в OrientDig."
      ],
      "categories": [
        "Къде водят връзките към категориите?",
        "Всяка категория отваря съответната страница в CNFansSP. Картата на продукта отваря неговата страница в същия каталог."
      ],
      "ids": [
        "Един и същ номер ли са 6667 и 7632511460?",
        "6667 е номерът на страницата в CNFansSP. 7632511460 е номерът на артикула в Weidian."
      ],
      "short-links": [
        "Какво да направя с кратка връзка към продукт?",
        "Отворете я, за да получите пълния адрес на продавача. Поставете адреса в OrientDig и сравнете импортирания артикул с оригинала."
      ],
      "register": [
        "Къде да се регистрирам в OrientDig?",
        "Бутонът за регистрация отваря официалната страница на OrientDig. Там се управляват поръчките и пратките."
      ],
      "marketplaces": [
        "От кои платформи мога да импортирам артикули?",
        "OrientDig посочва Weidian, Taobao и 1688 сред поддържаните платформи. Импортирайте оригиналния адрес и потвърдете резултата."
      ],
      "dead-link": [
        "Какво да направя, ако продуктова връзка в OrientDig не работи?",
        "Опитайте с оригиналната връзка към продавача. Ако обявата е свалена, намерете друга и проверете продавача и варианта, преди да поръчате."
      ],
      "variant": [
        "Как да избера вариант?",
        "Сравнете името на опцията и таблицата с размери на продавача с менюто в OrientDig. Проверете избора си отново в количката."
      ],
      "size": [
        "Как да сравня таблиците с размери?",
        "Измерете подобна дреха, която вече имате. Сравнете същите точки и мерни единици с таблицата за конкретния вариант."
      ],
      "order-charge": [
        "Какво да проверя преди плащане за артикула?",
        "Проверете продавача, варианта, количеството, цената и посочената такса за доставка до склада."
      ],
      "qc": [
        "Какво представляват QC снимките на OrientDig?",
        "Това са снимки от проверката в склада. Прегледайте албума на вашата поръчка за цвета, етикетите и видимото състояние на артикула."
      ],
      "extra-photo": [
        "Какво да направя, ако QC снимката не е ясна?",
        "Посочете номера на поръчката и неясната снимка. Поискайте близък план на конкретно място или измерване, при което се виждат двата края."
      ],
      "compare-quotes": [
        "Как да сравня офертите за доставка?",
        "Използвайте еднакви дестинация, тегло и размери на опакованата пратка и опции за опаковане. Сравнете и проследяването и покритието."
      ],
      "volume": [
        "Защо размерите на пратката могат да повлияят на цената?",
        "Превозвачът може да използва обемно тегло за голям пакет. Сравнете таксуваното тегло и действителните размери за всеки маршрут."
      ],
      "combine": [
        "Мога ли да събера няколко поръчки в една пратка?",
        "Проверете дали стоките са пристигнали в склада и имат общ маршрут. Проверете броя на опакованите артикули преди плащане."
      ],
      "storage": [
        "Къде виждам срока за съхранение?",
        "Проверете датата, показана за конкретния артикул в склада, преди да изчакате други поръчки."
      ],
      "track": [
        "Кой номер да използвам за проследяване?",
        "Използвайте номера на поръчката за доставката от продавача до склада, а номера на пратката за международното проследяване."
      ],
      "label": [
        "Какво означава, че е създаден етикет?",
        "Етикетът е издаден. Потърсете следващо събитие за приемане от превозвача или движение на пратката."
      ],
      "return": [
        "Какво да изпратя при заявка за връщане?",
        "Изпратете номера на поръчката, поръчания вариант, ясни доказателства и искания резултат. Попитайте посредника за условията и транспортните разходи."
      ],
      "refund": [
        "Кога да попитам за възстановяване на сумата?",
        "Ако при проверката забележите несъответствие, попитайте какви са възможностите, докато артикулът още е в склада и преди да го добавите към пратка."
      ],
      "total": [
        "Какво включва общата цена до получаване?",
        "Включете цената на варианта, вътрешната доставка, международния транспорт и избраните услуги. Отбележете отделно евентуалните такси на местоназначението."
      ],
      "split": [
        "Кога е по-добре да разделя артикулите в отделни пратки?",
        "Сравнете маршрутите, сроковете за съхранение и цените. Разделянето може да помогне, ако артикул се бави или има различни ограничения за превоз."
      ]
    },
    "guides": {
      "shipping-calculator": [
        "Калкулатор за доставка на OrientDig: сравнете две оферти за пратка",
        "Ориентировъчна цена, размери на пакета и общи разходи",
        [
          "Поискайте цена за една и съща пратка",
          "Въведете еднакви дестинация и тегло след опаковане за всеки маршрут. Добавете размерите, когато складът ги предостави. Ако маршрутът се таксува по обемно тегло, след опаковане може вече да не е най-евтиният. Запишете сумата и валутата."
        ],
        [
          "Сравнете с пример",
          "Две оферти в една валута са 24 и 30. Първата не включва опаковка на стойност 4, а втората я включва. При еднаква опаковка сравнете 28 и 30. Проверете застраховката, проследяването и условията за доставка. Числата са само пример."
        ],
        [
          "Проверете отново преди плащане",
          "Съберете стойността на артикулите, доставката до склада, международната оферта и известните отделни такси. Пресметнете отново при смяна на адрес, махане на кутия или обединяване на артикули. Проверете действителното начисление на последния екран за пратката."
        ]
      ],
      "qc-photos": [
        "QC снимки на OrientDig: списък за проверка в склада",
        "Снимки за контрол на качеството, измервания и проверка в склада",
        [
          "Започнете с поръчания вариант",
          "Отворете поръчката и вижте размера, цвета и броя, преди да разгледате снимките. Чужди снимки показват как се представя артикулът, а снимките към вашата поръчка показват конкретната стока."
        ],
        [
          "Разгледайте снимките в подходящ ред",
          "От общата снимка проверете броя и цвета. По близките планове проверете шевовете, закопчалките, етикетите и видимите повреди. За размер поискайте снимка с изправена лента и видими краища в точката на измерване. При спортна фланелка посочете отделно ширина в гърдите и дължина."
        ],
        [
          "Вземете решение въз основа на видимото",
          "Запазете номера на поръчката и отбележете мястото за допълнителна проверка. При отблясък или гънка първо поискайте друг ъгъл. При потвърдено несъответствие уведомете посредника, докато артикулът е в склада, и проверете какви решения предлага поръчката."
        ]
      ],
      "product-link": [
        "Продуктови връзки в OrientDig: правилно импортиране от Weidian",
        "Преобразуване на връзки, платформа и номер на артикул",
        [
          "Прочетете оригиналния адрес",
          "Отворете връзката на продавача и намерете платформата и номера. В примера Jersey-60 страницата на CNFansSP завършва на 6667.html, а връзката към Weidian съдържа itemID=7632511460. Посредникът използва номера от Weidian."
        ],
        [
          "Отворете артикула в OrientDig",
          "Поставете пълния адрес на продавача в търсачката. Директната връзка към Weidian използва /product/?shop_type=weidian&id=7632511460. Ако кратък адрес скрива номера, отворете го и сравнете крайния адрес с импортирания резултат."
        ],
        [
          "Проверете преди добавяне в количката",
          "Сравнете продавача, името, снимките и конкретния вариант. Продавачът може да промени обявата, дори номерът да остане същият. Ако директната връзка не се отваря, използвайте оригиналния адрес. Проверете текущите данни при поръчка."
        ]
      ],
      "spreadsheet": [
        "Как да използвате каталога на OrientDig, за да подберете артикули",
        "Каталог, избор на продукти и сравнение на продавачи",
        [
          "Започнете с кратка дума за търсене",
          "Потърсете обичайно название в CNFansSP. При твърде много резултати използвайте категорията. Отворете две или три подходящи обяви и запазете оригиналните връзки."
        ],
        [
          "Записвайте едни и същи показатели",
          "За всеки кандидат отбележете продавача, номера, варианта, датата, цената и данните за размера. Ниска начална цена може да се отнася за друга опция. Сравнявайте конкретния размер или конфигурация в текущата страница на посредника."
        ],
        [
          "Изберете артикул за поръчка",
          "Проверете връзките отново, когато сте готови за покупка. Премахнете неработещите адреси и обявите с променени варианти. Отворете избрания продукт в OrientDig, сравнете данните и чак тогава го добавете. Запазете оригиналната връзка за справка."
        ]
      ],
      "first-order": [
        "Как да направите първа поръчка в OrientDig",
        "Регистрация, количка и първа поръчка",
        [
          "Подгответе оригиналната връзка",
          "Започнете от регистрацията в OrientDig. Подгответе пълния адрес на продавача и желания размер или цвят. Импортирайте адреса и проверете дали продавачът и артикулът съвпадат с прегледаното в каталога."
        ],
        [
          "Прегледайте първото плащане",
          "Изберете точния вариант и количество, след което проверете цената и вътрешната доставка. Запазете номера на поръчката и избрания вариант. Ако има само поле за бележка, използвайте думите на продавача и уточнете всичко неясно."
        ],
        [
          "Проверете пратката отделно",
          "След пристигане в склада прегледайте снимките, преди да добавите стоката към пратка. При изпращане проверете опаковката, дестинацията и маршрута. Запишете номера на пратката отделно от номера на поръчката."
        ]
      ],
      "size-chart": [
        "Размери в OrientDig: как да четете таблицата на продавача",
        "Таблица с размери и избор на вариант",
        [
          "Измерете дреха, която вече ви става",
          "Поставете сходна дреха на равна повърхност и измерете точките от таблицата. За горна дреха запишете ширина в гърдите, рамене и дължина. Ако таблицата показва обиколка, сравнете я с двойната ширина, когато кройката позволява."
        ],
        [
          "Сравнете точния вариант",
          "Проверете таблицата в обявата и вижте дали различните цветове или модели имат отделни таблици. Една и съща буква може да означава различни размери. Запазете таблицата и датата и изберете според желаната кройка."
        ],
        [
          "Уточнете неясните размери",
          "Попитайте за единицата и точките на измерване преди покупка. Ако услугата е достъпна за поръчката, поискайте снимка с измерване в склада. Уточнете дрехата да е поставена равно и лентата да се вижда от край до край."
        ]
      ],
      "tracking": [
        "Проследяване в OrientDig: проверка на поръчката и пратката",
        "Състояние на поръчката в склада и проследяване на пратката",
        [
          "Уточнете за коя доставка става дума",
          "Продавачът първо изпраща артикула до склада. Международният превозвач по-късно получава отделна пратка. За първия етап използвайте поръчката, а за международния — страницата на пратката. Запишете и двата номера, ако чакате няколко артикула."
        ],
        [
          "Прочетете последното събитие",
          "Създаване на етикет, приемане от превозвача и движение са отделни етапи. Проверете номера на международната пратка чрез връзката към превозвача и сравнете часа и текста на последната актуализация."
        ],
        [
          "Задайте точен въпрос",
          "Ако срокът на услугата е изтекъл, посочете номера на поръчката или пратката, последния запис с дата и дестинацията. За обединена пратка уточнете дали липсва артикул в склада или питате за вече изпратения пакет."
        ]
      ],
      "returns": [
        "Връщане чрез OrientDig: какво да подготвите за посредника",
        "Връщане, възстановяване и доказателства от склада",
        [
          "Отворете точната поръчка",
          "Проверете дали артикулът е в склада и дали има опция за връщане или замяна. Условията на продавача и етапът на поръчката могат да променят възможностите. Оставете спорния артикул извън пратката до решаването на въпроса."
        ],
        [
          "Подгответе ясни доказателства",
          "Запазете поръчания вариант, обявата, номера на поръчката и две или три снимки на проблема. Опишете разликата например с „поръчах черно, получих синьо“. Ако етикетът не се вижда, поискайте друга снимка."
        ],
        [
          "Потвърдете условията с посредника",
          "Уточнете дали искате замяна или възстановяване и попитайте за срока и транспорта при връщане. Запазете отговора и следете състоянието. Ако международната пратка вече е изпратена, вижте възможностите за поддръжка за нея."
        ]
      ],
      "warehouse": [
        "Съхранение в OrientDig: обединяване на поръчки преди крайния срок",
        "Срок на съхранение, склад и обединяване на пратки",
        [
          "Направете списък за пратката",
          "Запишете номера на всеки артикул в поръчката, датата на пристигане, срока за съхранение и състоянието на проверката. При ранно пристигане проверете колко време остава, преди да чакате последния продавач."
        ],
        [
          "Решете кои артикули да комбинирате",
          "Групирайте одобрените артикули, които могат да ползват един маршрут. Видът на артикула и опаковката могат да променят наличните услуги. При допълнителна проверка сравнете изпращане на готовите артикули с изчакване за общ пакет."
        ],
        [
          "Проверете опакованата пратка",
          "Сравнете броя на артикулите със списъка. Проверете адреса, теглото, размерите и допълнителните услуги за опаковане. Запазете номера на пратката и номерата на включените поръчки за бъдещи справки."
        ]
      ],
      "fees": [
        "Такси на OrientDig: разграничете цената на продукта и доставката",
        "Такси за услуги, вътрешен транспорт и обща цена",
        [
          "Записвайте разходите по етапи",
          "При поръчка запишете цената на варианта, доставката от продавача до склада и показаните такси. При заявка за пратка добавете международната оферта и избраните опаковка или застраховка. Посочвайте дата и валута за всяка сума."
        ],
        [
          "Сравнете две обяви при еднакви условия",
          "Ако едната обява струва 80 плюс 15 за доставка, а другата 92 плюс 4, първите суми са 95 и 96 в същата валута. Международните оферти могат да се различават след опаковане. Сравнете вариантите, които искате, и равностойни транспортни услуги."
        ],
        [
          "Направете последна проверка",
          "Проверете на екрана за плащане кои суми са включени. При плащане с карта проверете и валутното превалутиране на издателя, ако има такова. Дръжте неизвестните такси на местоназначението на отделен ред."
        ]
      ]
    }
  },
  "sk": {
    "faq": {
      "where-to-start": [
        "Ako začať s prehľadom ponúk OrientDig?",
        "Vyhľadajte názov výrobku alebo otvorte kategóriu. Porovnajte niekoľko položiek na CNFansSP a pri vybranej položke otvorte odkaz predajcu."
      ],
      "search": [
        "Ako vyhľadám výrobok?",
        "Vyhľadávacie pole odošle výraz do CNFansSP. Ak presný názov dáva málo výsledkov, skúste názov kategórie, napríklad Jersey."
      ],
      "photos": [
        "Odkiaľ pochádzajú fotografie a ceny v katalógu?",
        "Náhľad ich načítava z CNFansSP. Cenu vybranej varianty a poplatky pri nákupe uvidíte v OrientDig."
      ],
      "categories": [
        "Kam vedú odkazy kategórií?",
        "Každá kategória otvorí príslušnú stránku CNFansSP. Karta výrobku vedie k jeho podrobnostiam na CNFansSP."
      ],
      "ids": [
        "Označujú 6667 a 7632511460 to isté?",
        "6667 označuje katalógovú stránku CNFansSP. Číslo príslušnej položky na Weidian je 7632511460."
      ],
      "short-links": [
        "Čo urobiť so skráteným odkazom na ponuku?",
        "Otvorte skrátený odkaz, aby ste našli úplnú adresu predajcu. Vložte ju do OrientDig a porovnajte výsledok so stránkou predajcu."
      ],
      "register": [
        "Kde sa zaregistrujem do OrientDig?",
        "Tlačidlo registrácie otvorí oficiálnu stránku OrientDig. Tam nájdete aj históriu objednávok a zásielok."
      ],
      "marketplaces": [
        "Z ktorých trhovísk možno importovať ponuky?",
        "OrientDig uvádza napríklad Weidian, Taobao a 1688. Importujte pôvodnú adresu predajcu a overte výsledok."
      ],
      "dead-link": [
        "Čo robiť, ak odkaz na výrobok v OrientDig prestane fungovať?",
        "Skúste importovať pôvodný odkaz predajcu. Ak jeho stránka zanikla, nájdite inú ponuku a skontrolujte predajcu aj variant."
      ],
      "variant": [
        "Ako vyberiem variant?",
        "Porovnajte názov možnosti a tabuľku veľkostí predajcu s ponukou importovanej položky. Výber ešte raz overte v košíku."
      ],
      "size": [
        "Ako porovnám tabuľky veľkostí?",
        "Odmerajte podobný odev, ktorý už máte. Porovnajte rovnaké meracie body v rovnakých jednotkách a použite tabuľku pre presný variant."
      ],
      "order-charge": [
        "Čo skontrolovať pred zaplatením výrobku?",
        "Overte predajcu, variant, počet kusov, cenu a prípadný poplatok za dopravu od predajcu do skladu."
      ],
      "qc": [
        "Čo sú fotografie QC v OrientDig?",
        "Ide o fotografie z kontroly v sklade. Na snímkach svojej objednávky skontrolujte farbu, štítky a viditeľný stav výrobku."
      ],
      "extra-photo": [
        "Čo ak je snímka QC nejasná?",
        "Požiadajte o detail konkrétneho miesta alebo o fotografiu merania s oboma viditeľnými koncami. Uveďte číslo objednávky a označte nejasný záber."
      ],
      "compare-quotes": [
        "Ako porovnám ceny dopravy?",
        "Použite rovnakú destináciu, hmotnosť po zabalení, rozmery a možnosti balenia. Okrem ceny porovnajte sledovanie a rozsah ochrany."
      ],
      "volume": [
        "Prečo ovplyvňujú rozmery balíka cenu?",
        "Pri objemnom balíku môže dopravca účtovať podľa objemovej hmotnosti. Pri každej trase porovnajte účtovanú hmotnosť so skutočnými rozmermi."
      ],
      "combine": [
        "Môžem spojiť viac objednávok do jedného balíka?",
        "Overte, či tovar dorazil do skladu a môže cestovať po spoločnej trase. Pred platbou skontrolujte počet zabalených kusov."
      ],
      "storage": [
        "Kde zistím termín uskladnenia?",
        "Pred čakaním na ďalšie objednávky si skontrolujte dátum skladovania pri konkrétnej položke."
      ],
      "track": [
        "Ktoré číslo použiť na sledovanie?",
        "Pri doprave od predajcu do skladu použite číslo objednávky. Pri medzinárodnej doprave použite sledovacie číslo balíka."
      ],
      "label": [
        "Čo znamená vytvorenie prepravného štítka?",
        "Štítok bol vytvorený. Ďalší krok potvrdí prevzatie dopravcom alebo neskorší záznam o pohybe."
      ],
      "return": [
        "Čo poslať pri žiadosti o vrátenie?",
        "Uveďte číslo objednávky, zakúpený variant, jasné dôkazy a očakávané riešenie. Požiadajte sprostredkovateľa o potvrdenie podmienok a prepravného."
      ],
      "refund": [
        "Kedy sa opýtať na vrátenie peňazí?",
        "Ak pri QC zistíte nezrovnalosť, zistite dostupné možnosti, kým je výrobok v sklade a pred pridaním do zásielky."
      ],
      "total": [
        "Čo patrí do celkových nákladov na doručenie?",
        "Započítajte cenu položky, vnútroštátne doručenie, medzinárodnú dopravu a voliteľné poplatky. Prípadné výdavky v cieľovej krajine uveďte samostatne."
      ],
      "split": [
        "Kedy rozdeliť tovar do viacerých balíkov?",
        "Porovnajte trasy, skladové lehoty a ceny. Rozdelenie môže pomôcť pri oneskorenej položke alebo odlišných obmedzeniach dopravcu."
      ]
    },
    "guides": {
      "shipping-calculator": [
        "Kalkulačka dopravy OrientDig – ako porovnať dve ceny prepravy",
        "Odhad dopravy, rozmery balíka a celkové náklady",
        [
          "Nechajte naceniť rovnaký balík",
          "Pre každú trasu zadajte rovnakú destináciu a hmotnosť zabaleného balíka. Keď sklad oznámi rozmery, doplňte ich. Pri účtovaní podľa objemovej hmotnosti sa poradie cien po zabalení môže zmeniť. Zapíšte si sumu aj menu."
        ],
        [
          "Ukážkový výpočet",
          "Predpokladajme dve ponuky za 24 a 30 v rovnakej mene. Prvá neobsahuje voliteľné balenie a druhá obsahuje balenie za 4. Po pripočítaní rovnakého balenia k prvej porovnajte 28 s 30. Skontrolujte poistenie, sledovanie i podmienky doručenia. Čísla slúžia iba na ilustráciu."
        ],
        [
          "Zopakujte kontrolu pred platbou",
          "Sčítajte cenu tovaru, dopravu do skladu, ponuku dopravcu a zistené samostatné poplatky. Po zmene adresy, odstránení škatule alebo spojení položiek si vyžiadajte nové kalkulácie. Skutočnú sumu overte na záverečnej obrazovke zásielky."
        ]
      ],
      "qc-photos": [
        "Fotografie QC OrientDig – zoznam pre kontrolu v sklade",
        "Kontrolné fotografie QC, merania a kontrola v sklade",
        [
          "Začnite objednaným variantom",
          "Pred prezeraním galérie si v objednávke overte veľkosť, farbu a počet kusov. Záber iného kupujúceho ukazuje, ako predajca predstavuje výrobok. Svoj výrobok posudzujte podľa snímok pripojených k vlastnej objednávke."
        ],
        [
          "Prejdite fotografie postupne",
          "Na celkovom zábere skontrolujte počet kusov a farbu. Detailné zábery použite na kontrolu švov, zapínania, štítkov a poškodenia. Pri meraní požiadajte o meter položený naplocho na správne miesto s oboma koncami v zábere. Šírka cez hrudník a dĺžka dresu majú iné meracie body."
        ],
        [
          "Rozhodnite sa podľa fotografií",
          "Uložte číslo objednávky a vyznačte oblasť na overenie. Pri odlesku alebo záhybe požiadajte o záber z iného uhla. Potvrdenú nezrovnalosť nahláste, kým je výrobok v sklade, a overte možnosti riešenia."
        ]
      ],
      "product-link": [
        "Odkazy výrobkov OrientDig – ako správne previesť adresu Weidian",
        "Prevod odkazov, typ obchodu a identifikátor výrobku",
        [
          "Prečítajte pôvodnú adresu",
          "Otvorte odkaz predajcu a zistite trhovisko a číslo položky. Pri Jersey-60 končí adresa stránky CNFansSP na 6667.html a odkaz Weidian obsahuje itemID=7632511460. Na import treba použiť číslo položky z trhoviska."
        ],
        [
          "Otvorte ponuku v OrientDig",
          "Vložte úplný pôvodný odkaz do vyhľadávania OrientDig. Priamy odkaz Weidian používa /product/?shop_type=weidian&id=7632511460. Ak skrátený odkaz skrýva číslo položky, otvorte ho a porovnajte konečnú adresu s výsledkom importu."
        ],
        [
          "Pred vložením do košíka údaje porovnajte",
          "Overte predajcu, názov, snímky a presný variant. Správny identifikátor môže fungovať aj po zmene ponuky. Ak nefunguje priamy odkaz, skúste úplnú adresu predajcu. Rozhodujte podľa aktuálnych údajov."
        ]
      ],
      "spreadsheet": [
        "Ako v prehľade OrientDig vybrať vhodné ponuky",
        "Prehľad ponúk, výber a porovnanie predajcov",
        [
          "Začnite krátkym dopytom",
          "Zadajte do CNFansSP jednoduchý názov výrobku. Ak je výsledkov priveľa, otvorte príslušnú kategóriu. Pozrite si dve či tri vhodné ponuky a uložte ich pôvodné odkazy."
        ],
        [
          "Zapisujte porovnateľné údaje",
          "Uveďte predajcu, číslo položky, variant, dátum kontroly, cenu a zdroj údajov o veľkosti. Nižšia základná cena môže patriť inému variantu. Porovnajte presnú veľkosť alebo konfiguráciu v aktuálnej ponuke sprostredkovateľa."
        ],
        [
          "Vyberte ponuku na objednanie",
          "Pred nákupom otvorte odkazy znova. Vyraďte nefunkčné adresy a zmenené varianty. Otvorte vybranú ponuku v OrientDig, porovnajte importovaný výrobok a pridajte ho do košíka. Pôvodný odkaz si ponechajte."
        ]
      ],
      "first-order": [
        "Ako prvýkrát objednať cez OrientDig",
        "Registrácia, košík a prvá objednávka",
        [
          "Pripravte si odkaz na pôvodnú ponuku",
          "Začnite registráciou v OrientDig. Pripravte úplný pôvodný odkaz a zvolenú veľkosť alebo farbu. Po importe overte, či predajca a ponuka zodpovedajú katalógu."
        ],
        [
          "Skontrolujte prvú platbu",
          "Vyberte presný variant a množstvo a overte cenu výrobku a vnútroštátnej dopravy. Uložte číslo objednávky aj zvolenú možnosť. Ak je dostupné iba pole poznámky, opíšte variant slovami predajcu a pri nejasnosti požiadajte o vysvetlenie."
        ],
        [
          "Zásielku skontrolujte samostatne",
          "Pred pridaním výrobku do balíka si pozrite skladové fotografie. Pri odoslaní požiadavky skontrolujte balenie, adresu a ponuku dopravy. Číslo zásielky si uložte osobitne od čísla objednávky."
        ]
      ],
      "size-chart": [
        "Veľkosti v OrientDig – ako pred nákupom čítať tabuľku predajcu",
        "Tabuľka veľkostí a výber variantu",
        [
          "Odmerajte odev, ktorý už máte",
          "Položte podobný odev naplocho a odmerajte miesta podľa tabuľky predajcu. Pri vrchnom diele si zapíšte šírku cez hrudník a ramená a celkovú dĺžku. Ak tabuľka uvádza obvod, porovnajte dvojnásobnú šírku, ak to strih dovoľuje."
        ],
        [
          "Porovnajte presný variant",
          "V ponuke overte, či majú rôzne farby alebo modely samostatné tabuľky. Rovnaké písmeno môže u rôznych predajcov znamenať iné rozmery. Vyberte vhodné miery a uložte si tabuľku s dátumom."
        ],
        [
          "Vyjasnite nejednoznačnú tabuľku",
          "Pred nákupom požiadajte sprostredkovateľa o potvrdenie jednotiek a meracích bodov. Po prijatí do skladu môžete požiadať o meraciu fotografiu, ak je služba dostupná. Určte meracie body a požiadajte o položenie odevu naplocho."
        ]
      ],
      "tracking": [
        "Sledovanie v OrientDig – objednávka výrobku a balík",
        "Stav v sklade a sledovanie zásielky",
        [
          "Určte, ktorú prepravu riešite",
          "Predajca najprv odošle výrobok do skladu. Medzinárodný dopravca neskôr dostane samostatný balík. Prvý krok uvidíte v objednávke výrobku, druhý v prehľade zásielky. Pri viacerých položkách si uložte obe čísla."
        ],
        [
          "Prečítajte posledný záznam",
          "Rozlíšte vytvorenie štítka, prevzatie dopravcom a pohyb zásielky. Medzinárodné sledovacie číslo zadajte na stránke dopravcu uvedenej pri balíku a porovnajte čas aj opis poslednej udalosti."
        ],
        [
          "Pošlite presnú otázku",
          "Ak uplynula lehota uvedená pri službe, poskytnite číslo objednávky alebo balíka, posledný záznam, dátum a cieľ. Pri spoločnom balíku vysvetlite, či ide o chýbajúcu položku v sklade alebo o odoslanú zásielku."
        ]
      ],
      "returns": [
        "Vrátenie v OrientDig – čo pripraviť pred kontaktovaním sprostredkovateľa",
        "Vrátenie tovaru, refundácia a skladové dôkazy",
        [
          "Otvorte správnu objednávku",
          "Overte, či je tovar stále v sklade a či objednávka ponúka vrátenie alebo výmenu. Dostupnosť závisí od podmienok predajcu a stavu objednávky. Výrobok s otvoreným problémom zatiaľ do balíka nepridávajte."
        ],
        [
          "Pripravte jasné dôkazy",
          "Uložte variant, odkaz na ponuku, číslo objednávky a dva či tri snímky problému. Popíšte rozdiel, napríklad že namiesto čierneho prišiel modrý variant. Pri nečitateľnom štítku si najprv vyžiadajte ďalší záber."
        ],
        [
          "Potvrďte podmienky",
          "Uveďte, či chcete výmenu alebo vrátenie peňazí. Opýtajte sa na lehoty a cenu spätnej dopravy. Uložte odpoveď a sledujte zmenu stavu. Ak balík odišiel do zahraničia, použite podporu pre daný balík."
        ]
      ],
      "warehouse": [
        "Skladovanie v OrientDig – spojenie objednávok bez zmeškania lehôt",
        "Sklad, termíny a spájanie zásielok",
        [
          "Pripravte kontrolný zoznam",
          "Zapíšte číslo objednávky, dátum prijatia, lehotu skladovania a stav QC. Pred čakaním na posledného predajcu zistite, koľko času zostáva pri najskôr prijatom výrobku. Použite lehotu zobrazenú pri konkrétnej položke."
        ],
        [
          "Rozhodnite, čo poslať spolu",
          "Spojte schválené položky, ktoré môžu cestovať po rovnakej trase. Rozdielny tovar alebo balenie môže zmeniť možnosti dopravy. Ak jedna položka čaká na ďalšiu kontrolu, porovnajte okamžitú dopravu hotových položiek s čakaním na spoločný balík."
        ],
        [
          "Overte zabalenú zásielku",
          "Porovnajte počet kusov so zoznamom. Pred platbou overte adresu, hmotnosť, rozmery aj voliteľné balenie. Zapíšte si číslo zásielky a čísla objednávok v nej."
        ]
      ],
      "fees": [
        "Poplatky OrientDig – cena výrobku a náklady na doručenie",
        "Poplatky za služby, vnútroštátna doprava a celková cena",
        [
          "Zapisujte výdavky po etapách",
          "Pri nákupe zaznamenajte cenu variantu, dopravu do skladu a servisné poplatky. Pri zadaní zásielky pridajte cenu medzinárodnej dopravy a vybrané balenie alebo poistenie. Pri každej sume uvádzajte dátum aj menu."
        ],
        [
          "Porovnajte dve ponuky na rovnakej báze",
          "Pri cene 80 a vnútroštátnej doprave 15 je súčet 95. Druhá ponuka 92 s dopravou 4 vychádza na 96 v rovnakej mene. Medzinárodné ceny sa môžu po zabalení líšiť. Porovnajte presný variant a porovnateľnú službu dopravcu."
        ],
        [
          "Zosúlaďte konečnú sumu",
          "Na platobnej obrazovke skontrolujte zahrnuté náklady. Pri platbe kartou si overte aj sumu zobrazenú vydavateľom karty, ak prepočítava menu. Ešte neznáme poplatky v cieli nechajte v rozpočte osobitne."
        ]
      ]
    }
  },
  "hr": {
    "faq": {
      "where-to-start": [
        "Kako početi koristiti OrientDigov katalog?",
        "Pretražite naziv proizvoda ili otvorite kategoriju. Usporedite nekoliko unosa na CNFansSP-u, pa otvorite poveznicu željenog artikla kod prodavatelja."
      ],
      "search": [
        "Kako pronaći artikl?",
        "Polje za pretraživanje šalje ključnu riječ na CNFansSP. Ako puni naziv daje malo rezultata, pokušajte s kategorijom poput Jersey."
      ],
      "photos": [
        "Odakle dolaze fotografije i cijene u katalogu?",
        "Pretpregled ih učitava s CNFansSP-a. Cijenu odabrane varijante i troškove naplate prikazuje OrientDig."
      ],
      "categories": [
        "Kamo vode poveznice kategorija?",
        "Svaka otvara pripadajuću kategoriju na CNFansSP-u. Kartica proizvoda otvara njegovu stranicu s detaljima."
      ],
      "ids": [
        "Jesu li 6667 i 7632511460 isti identifikatori?",
        "Broj 6667 označava stranicu u katalogu CNFansSP-a. Pripadajući oglas na Weidianu ima oznaku artikla 7632511460."
      ],
      "short-links": [
        "Kako postupiti s kratkom poveznicom na oglas?",
        "Otvorite kratku poveznicu kako biste dobili punu adresu prodavatelja. Zalijepite je u OrientDig i usporedite uvezeni oglas s izvornikom."
      ],
      "register": [
        "Gdje se mogu registrirati na OrientDigu?",
        "Gumb za registraciju vodi na službenu stranicu OrientDiga. Ondje možete upravljati narudžbama i paketima."
      ],
      "marketplaces": [
        "S kojih platformi mogu uvoziti oglase?",
        "OrientDig podržava, među ostalim, Weidian, Taobao i 1688. Uvezite izvornu adresu prodavatelja i provjerite rezultat."
      ],
      "dead-link": [
        "Što ako poveznica proizvoda na OrientDigu prestane raditi?",
        "Pokušajte uvesti izvornu poveznicu prodavatelja. Ako je izvorni oglas uklonjen, pronađite drugi i prije narudžbe provjerite prodavatelja i varijantu."
      ],
      "variant": [
        "Kako odabrati varijantu?",
        "Uskladite naziv opcije i tablicu veličina prodavatelja s padajućim izbornikom u uvezenom oglasu. Ponovno provjerite odabir u košarici."
      ],
      "size": [
        "Kako usporediti tablice veličina?",
        "Izmjerite sličan odjevni predmet koji već imate i usporedite iste točke u istoj jedinici. Koristite tablicu za točnu opciju prodavatelja."
      ],
      "order-charge": [
        "Što provjeriti prije plaćanja artikla?",
        "Provjerite prodavatelja, varijantu, količinu, cijenu i prikazani trošak dostave do skladišta."
      ],
      "qc": [
        "Što su OrientDigove QC fotografije?",
        "To su snimke skladišnog pregleda. U galeriji svoje narudžbe provjerite boju, oznake i vidljivo stanje artikla."
      ],
      "extra-photo": [
        "Što ako QC fotografija nije jasna?",
        "Zatražite krupni plan određenog dijela ili fotografiju mjerenja s vidljivim krajnjim točkama. Navedite broj narudžbe i nejasnu snimku."
      ],
      "compare-quotes": [
        "Kako usporediti ponude dostave?",
        "Koristite isto odredište, masu i dimenzije zapakiranog paketa te iste opcije pakiranja. Uz cijenu usporedite praćenje i pokriće."
      ],
      "volume": [
        "Zašto dimenzije paketa mogu utjecati na cijenu?",
        "Prijevoznik za glomazni paket može računati volumetrijsku masu. Usporedite obračunsku masu i stvarne dimenzije za svaku rutu."
      ],
      "combine": [
        "Mogu li spojiti više narudžbi u jedan paket?",
        "Provjerite jesu li artikli stigli u skladište i mogu li putovati istom dostupnom rutom. Prije plaćanja provjerite broj zapakiranih artikala."
      ],
      "storage": [
        "Gdje provjeriti rok skladištenja?",
        "Prije čekanja ostalih narudžbi provjerite rok prikazan uz konkretan artikl u skladištu."
      ],
      "track": [
        "Koji broj koristiti za praćenje?",
        "Za put od prodavatelja do skladišta koristite oznaku narudžbe artikla, a za međunarodnu dostavu broj za praćenje paketa."
      ],
      "label": [
        "Što znači da je naljepnica izrađena?",
        "To znači da je izrađena otpremna naljepnica. Potražite preuzimanje od strane prijevoznika ili kasnije skeniranje u prijevozu."
      ],
      "return": [
        "Što poslati u zahtjevu za povrat?",
        "Pošaljite broj narudžbe, kupljenu varijantu, jasne dokaze i željeno rješenje. Od posrednika zatražite potvrdu uvjeta i troška povratne dostave."
      ],
      "refund": [
        "Kada pitati za povrat novca?",
        "Ako pri QC pregledu uočite odstupanje, provjerite mogućnosti dok je artikl još u skladištu i prije nego što ga dodate u paket."
      ],
      "total": [
        "Što ulazi u ukupni trošak do odredišta?",
        "Zabilježite cijenu artikla, domaću dostavu, međunarodnu dostavu i dodatne naknade. Posebno evidentirajte primjenjive troškove na odredištu."
      ],
      "split": [
        "Kada artikle rasporediti u različite pakete?",
        "Usporedite dostupne rute, rokove skladištenja i ponude. Razdvajanje može pomoći ako jedan artikl kasni ili ima druga ograničenja prijevoza."
      ]
    },
    "guides": {
      "shipping-calculator": [
        "OrientDigov kalkulator dostave: usporedite dvije ponude",
        "Procjena dostave, dimenzije paketa i ukupni trošak do odredišta",
        [
          "Zatražite ponude za isti paket",
          "Za obje rute unesite isto odredište i masu zapakiranog paketa. Dodajte dimenzije čim ih skladište objavi. Ako se cijena određuje prema volumetrijskoj masi, naizgled povoljnija ruta može nakon pakiranja postati skuplja. Zabilježite iznos i valutu."
        ],
        [
          "Izračunajte primjer",
          "Pretpostavite ponude od 24 i 30 u istoj valuti. Prva ne uključuje dodatno pakiranje, a druga uključuje pakiranje vrijedno 4. Kad prvoj dodate isto pakiranje, usporedite 28 i 30. Provjerite uključuju li obje osiguranje, praćenje i iste uvjete dostave. Brojevi su samo primjer."
        ],
        [
          "Ponovno provjerite prije plaćanja",
          "Zbrojite cijenu artikala, dostavu od prodavatelja do skladišta, ponudu prijevoznika i zasebne naknade. Ako promijenite adresu, uklonite kutiju ili spojite artikle, ponovno zatražite obje ponude. Stvarni iznos provjerite na završnom zaslonu paketa."
        ]
      ],
      "qc-photos": [
        "OrientDigove QC fotografije: popis za skladišni pregled",
        "QC fotografije, mjerenja i skladišni pregled",
        [
          "Počnite od naručene varijante",
          "Prije otvaranja galerije pogledajte veličinu, boju i količinu u detaljima narudžbe. Fotografija drugog kupca pokazuje kako prodavatelj prikazuje artikl, dok snimke uz vašu narudžbu prikazuju upravo artikl o kojem odlučujete."
        ],
        [
          "Redom pregledajte fotografije",
          "Na široj snimci prebrojite komade i provjerite boju. Na krupnim planovima pregledajte šavove, zatvarače, oznake i oštećenja. Ako je mjera važna, tražite da vrpca leži ravno na pravom mjestu i da se vide oba kraja. Za dres navedite zasebne točke za širinu prsa i duljinu."
        ],
        [
          "Odlučite na temelju dokaza",
          "Spremite broj narudžbe i zaokružite područje za pregled. Ako odsjaj ili nabori zaklanjaju detalj, zatražite drugi kut. Potvrđeno odstupanje prijavite dok je artikl u skladištu i provjerite mogućnosti rješenja."
        ]
      ],
      "product-link": [
        "Poveznice proizvoda na OrientDigu: ispravan uvoz s Weidiana",
        "Pretvorba poveznice, vrsta platforme i oznaka artikla",
        [
          "Pogledajte izvornu adresu",
          "Otvorite izvornu poveznicu i prepoznajte platformu i broj artikla. Za Jersey-60 stranica CNFansSP-a završava s 6667.html, a izvorna poveznica na Weidianu sadrži itemID=7632511460. Posrednik artikl uvozi prema broju na platformi."
        ],
        [
          "Otvorite u OrientDigu",
          "Zalijepite punu adresu prodavatelja u pretraživanje na OrientDigu. Izravna Weidianova putanja glasi /product/?shop_type=weidian&id=7632511460. Ako kratka poveznica skriva broj, otvorite je i usporedite konačnu adresu s uvezenim oglasom."
        ],
        [
          "Provjerite prije dodavanja u košaricu",
          "Usporedite prodavatelja, naziv, fotografije i varijantu. Broj može ostati valjan i nakon što prodavatelj promijeni oglas. Ako izravna putanja prestane raditi, pokušajte s punom izvornom adresom. Odlučujte prema aktualnom prodavatelju i detaljima odabrane opcije."
        ]
      ],
      "spreadsheet": [
        "Kako iz kataloga OrientDiga izdvojiti proizvode",
        "Katalog, odabir proizvoda i usporedba prodavatelja",
        [
          "Počnite kratkim pretraživanjem",
          "Pretražite jednostavan naziv proizvoda na CNFansSP-u. Ako ima previše rezultata, otvorite kategoriju. Odaberite dva ili tri obećavajuća oglasa i spremite njihove izvorne poveznice, umjesto da ih rangirate po prvoj vidljivoj cijeni."
        ],
        [
          "Vodite usporedive bilješke",
          "Za svaki oglas zabilježite prodavatelja, broj artikla, varijantu, datum provjere, cijenu i podatke o veličini. Niža početna cijena može se odnositi na drugu varijantu. Usporedite točnu veličinu ili konfiguraciju na aktualnoj stranici posrednika."
        ],
        [
          "Od odabira do narudžbe",
          "Ponovno otvorite izvorne poveznice prije narudžbe i izbacite neaktivne oglase ili promijenjene varijante. Otvorite odabrani oglas u OrientDigu i provjerite uvezeni artikl prije dodavanja u košaricu. Sačuvajte izvornu poveznicu."
        ]
      ],
      "first-order": [
        "Kako prvi put naručiti na OrientDigu",
        "Registracija, košarica i prva narudžba",
        [
          "Pripremite izvornu poveznicu",
          "Započnite na stranici za registraciju. Pripremite punu izvornu adresu i željenu veličinu ili boju prije otvaranja obrasca. Nakon uvoza provjerite podudaraju li se prodavatelj i oglas s katalogom."
        ],
        [
          "Pregledajte prvo plaćanje",
          "Odaberite točnu varijantu i količinu te provjerite cijenu i domaću dostavu. Spremite broj narudžbe i odabranu varijantu. Ako postoji samo polje za napomenu, upotrijebite prodavateljev naziv opcije i zatražite pojašnjenje ako obrazac nije jasan."
        ],
        [
          "Zasebno provjerite paket",
          "Kada artikl dođe u skladište, prije dodavanja u paket pregledajte fotografije. Pri slanju paketa provjerite pakiranje, odredište i mogućnosti prijevoza. Broj paketa spremite odvojeno od broja narudžbe."
        ]
      ],
      "size-chart": [
        "Veličine na OrientDigu: kako čitati tablicu prodavatelja",
        "Tablica veličina i odabir varijante",
        [
          "Izmjerite odjevni predmet koji već imate",
          "Položite sličan predmet ravno i izmjerite točke iz tablice. Za gornji dio zabilježite širinu prsa, ramena i duljinu. Ako tablica navodi puni opseg, usporedite ga s dvostrukom širinom položenog odjevnog predmeta ako kroj to dopušta."
        ],
        [
          "Usporedite točnu opciju",
          "Provjerite ima li prodavatelj različite tablice za boje ili modele. Ista slovna veličina može označavati različite mjere. Odaberite mjere koje vam odgovaraju i sačuvajte tablicu s datumom."
        ],
        [
          "Razjasnite nepreciznu tablicu",
          "Prije kupnje pitajte posrednika za jedinicu i točke mjerenja. Nakon dolaska u skladište zatražite fotografiju mjerenja ako je usluga dostupna. Navedite krajnje točke i zatražite da predmet leži ravno."
        ]
      ],
      "tracking": [
        "Praćenje na OrientDigu: naručeni artikl i paket",
        "Status u skladištu i praćenje paketa",
        [
          "Odredite koju pošiljku pratite",
          "Prodavatelj prvo šalje artikl u skladište. Međunarodni prijevoznik kasnije prima zaseban paket. Za domaći dio pogledajte narudžbu artikla, a za međunarodni dio paket. Ako čekate više artikala, zabilježite obje oznake."
        ],
        [
          "Pročitajte zadnji događaj",
          "Izrada naljepnice, preuzimanje prijevoznika i kretanje različiti su koraci. Unesite međunarodni broj paketa na poveznicu prijevoznika i usporedite vrijeme i opis zadnjeg događaja."
        ],
        [
          "Postavite precizno pitanje",
          "Ako status kasni prema roku na narudžbi, navedite broj narudžbe ili paketa, zadnje skeniranje s datumom i odredište. Za objedinjeni paket recite nedostaje li skladišni artikl ili pitate za poslani paket."
        ]
      ],
      "returns": [
        "Povrati na OrientDigu: priprema prije javljanja posredniku",
        "Povrati, povrat novca i dokazi iz skladišta",
        [
          "Otvorite točnu narudžbu",
          "Provjerite je li artikl još u skladištu i nudi li zaslon povrat ili zamjenu. Mogućnosti mogu ovisiti o uvjetima prodavatelja i fazi narudžbe. Artiklu s neriješenim problemom pričekajte s dodavanjem u paket."
        ],
        [
          "Prikupite korisne dokaze",
          "Sačuvajte naručenu varijantu, oznaku prodavateljeva oglasa, broj narudžbe i dvije ili tri jasne slike. Opišite odstupanje, primjerice da je umjesto crnog stigao plavi artikl. Ako se oznaka ne vidi, zatražite jasniju fotografiju."
        ],
        [
          "Potvrdite uvjete s posrednikom",
          "Navedite tražite li zamjenu ili povrat novca. Pitajte za rok i trošak povratne dostave. Sačuvajte odgovor i pratite status narudžbe. Ako je paket već poslan, provjerite opcije podrške za taj paket."
        ]
      ],
      "warehouse": [
        "Skladištenje na OrientDigu: spojite narudžbe na vrijeme",
        "Skladište, rokovi i objedinjavanje",
        [
          "Sastavite popis za paket",
          "Navedite brojeve narudžbi, datume dolaska, vidljive rokove čuvanja i QC status. Ako je jedan artikl stigao ranije, prije čekanja zadnjeg provjerite preostalo vrijeme na zaslonu narudžbe."
        ],
        [
          "Odlučite što ide zajedno",
          "Grupirajte prihvaćene artikle koji mogu putovati istom rutom. Vrsta artikla i pakiranje mogu promijeniti mogućnosti dostave. Ako jedan artikl čeka dodatni pregled, usporedite slanje spremnih artikala odmah s čekanjem zajedničkog paketa."
        ],
        [
          "Potvrdite sadržaj zapakiranog paketa",
          "Usporedite broj artikala s popisom. Prije plaćanja provjerite adresu, masu, dimenzije i dodatno pakiranje. Zabilježite broj paketa i narudžbe u njemu kako biste ga kasnije lakše pratili."
        ]
      ],
      "fees": [
        "Naknade na OrientDigu: cijena proizvoda i troškovi dostave",
        "Naknade za usluge, domaća dostava i ukupni trošak",
        [
          "Bilježite troškove po fazama",
          "Pri kupnji zabilježite cijenu varijante, prijevoz od prodavatelja do skladišta i prikazane naknade. Pri prijavi paketa dodajte međunarodnu ponudu i odabrano pakiranje ili osiguranje. Uz svaki iznos zapišite datum i valutu."
        ],
        [
          "Usporedite dva oglasa pod istim uvjetima",
          "Ako jedan oglas stoji 80 i 15 za domaću dostavu, a drugi 92 i 4, početni iznosi su 95 i 96 u istoj valuti. Međunarodne se ponude mogu razlikovati poslije pakiranja. Usporedite željene varijante i jednaku razinu usluge."
        ],
        [
          "Uskladite završni prikaz",
          "Provjerite završni iznos i stavke uključene u plaćanje. Ako kartični pružatelj pretvara valutu, zasebno pogledajte njegov prikaz. Nepoznate troškove na odredištu vodite kao zasebnu stavku."
        ]
      ]
    }
  },
  "sl": {
    "faq": {
      "where-to-start": [
        "Kako začnem uporabljati katalog OrientDig?",
        "Poiščite izdelek po izrazu ali odprite kategorijo. Primerjajte nekaj vnosov na CNFansSP in odprite povezavo prodajalca za izbrani izdelek."
      ],
      "search": [
        "Kako poiščem izdelek?",
        "Iskalno polje pošlje ključno besedo na CNFansSP. Če polno ime vrne malo zadetkov, poskusite s kategorijo, na primer Jersey."
      ],
      "photos": [
        "Od kod so fotografije in cene izdelkov?",
        "Predogled jih prebere s CNFansSP. Ceno izbrane različice in stroške ob plačilu prikaže OrientDig."
      ],
      "categories": [
        "Kam vodijo povezave kategorij?",
        "Vsaka vodi do ustrezne kategorije na CNFansSP. Kartica izdelka odpre njegovo stran s podrobnostmi."
      ],
      "ids": [
        "Ali sta 6667 in 7632511460 ista identifikatorja?",
        "6667 je oznaka strani v imeniku CNFansSP. Povezani oglas na Weidianu uporablja številko izdelka 7632511460."
      ],
      "short-links": [
        "Kako uporabim skrajšano povezavo do oglasa?",
        "Odprite kratko povezavo in poiščite polni naslov prodajalca. Prilepite ga v OrientDig ter primerjajte uvoženi oglas z izvirnikom."
      ],
      "register": [
        "Kje se registriram v OrientDig?",
        "Gumb Registracija odpre uradno stran OrientDig. Tam upravljate zgodovino naročil in paketov."
      ],
      "marketplaces": [
        "S katerih tržnic lahko uvozim izdelke?",
        "OrientDig med drugim podpira Weidian, Taobao in 1688. Uvozite izvirni naslov prodajalca in potrdite pravilen rezultat."
      ],
      "dead-link": [
        "Kaj, če povezava izdelka v OrientDigu ne deluje več?",
        "Poskusite uvoziti izvirno povezavo prodajalca. Če je izvirna stran odstranjena, poiščite drug oglas ter pred naročilom preverite prodajalca in različico."
      ],
      "variant": [
        "Kako izberem različico?",
        "Ime možnosti in tabelo velikosti prodajalca primerjajte s spustnim seznamom v uvoženem oglasu. Izbiro znova preverite v košarici."
      ],
      "size": [
        "Kako primerjam tabele velikosti?",
        "Izmerite podoben kos oblačila, ki ga imate, in primerjajte enake merilne točke v isti enoti. Uporabite tabelo za točno različico prodajalca."
      ],
      "order-charge": [
        "Kaj preverim pred plačilom izdelka?",
        "Preverite prodajalca, različico, količino, ceno ter morebitni prikazani strošek dostave do skladišča."
      ],
      "qc": [
        "Kaj so fotografije QC v OrientDigu?",
        "Gre za posnetke skladiščnega pregleda. V galeriji svojega naročila preverite barvo, oznake in vidno stanje izdelka."
      ],
      "extra-photo": [
        "Kaj, če je posnetek QC nejasen?",
        "Prosite za bližnji posnetek določenega dela ali za meritev z vidnima končnima točkama. Navedite številko naročila in nejasno sliko."
      ],
      "compare-quotes": [
        "Kako primerjam ponudbe dostave?",
        "Za vse uporabite isti cilj, težo in mere zapakiranega paketa ter enako embalažo. Poleg cene primerjajte sledenje in kritje."
      ],
      "volume": [
        "Zakaj mere paketa vplivajo na ceno?",
        "Prevoznik lahko za velik paket uporabi prostorninsko težo. Za vsako pot primerjajte obračunsko težo in dejanske mere paketa."
      ],
      "combine": [
        "Ali lahko združim več naročil v en paket?",
        "Preverite, ali so izdelki že v skladišču in lahko potujejo po isti razpoložljivi poti. Pred plačilom preverite število zapakiranih izdelkov."
      ],
      "storage": [
        "Kje je naveden rok skladiščenja?",
        "Pred čakanjem na druga naročila preverite datum skladiščenja, prikazan pri posameznem izdelku."
      ],
      "track": [
        "Katero številko za sledenje naj uporabim?",
        "Za pot od prodajalca do skladišča uporabite oznako naročila izdelka, za mednarodno dostavo pa sledilno številko paketa."
      ],
      "label": [
        "Kaj pomeni izdelana nalepka?",
        "Pomeni, da je bila ustvarjena odpremna nalepka. Poiščite zapis prevzema pri prevozniku ali poznejšega premika."
      ],
      "return": [
        "Kaj naj pošljem pri zahtevi za vračilo?",
        "Pošljite številko naročila, naročeno različico, jasne dokaze in želeni izid. Posrednika prosite za potrditev pogojev in stroška povratne dostave."
      ],
      "refund": [
        "Kdaj naj vprašam o vračilu kupnine?",
        "Če pri pregledu QC opazite neskladje, povprašajte o možnostih, ko je izdelek še v skladišču in preden ga dodate v paket."
      ],
      "total": [
        "Kaj zajema skupni strošek do cilja?",
        "Zabeležite ceno izdelka, domačo dostavo, mednarodni prevoz in dodatne storitve. Ločeno vključite veljavne stroške na cilju."
      ],
      "split": [
        "Kdaj naj izdelke razdelim v več paketov?",
        "Primerjajte razpoložljive poti, roke skladiščenja in ponudbe. Ločitev je koristna, če izdelek zamuja ali ima drugačne omejitve prevoza."
      ]
    },
    "guides": {
      "shipping-calculator": [
        "Kalkulator dostave OrientDig: primerjava dveh ponudb",
        "Ocena dostave, mere paketa in skupni strošek do cilja",
        [
          "Pridobite ponudbi za isti paket",
          "Za obe poti vnesite isti cilj in težo zapakiranega paketa. Mere dodajte, ko jih sporoči skladišče. Pri prostorninskem obračunu se lahko sprva cenejša pot po pakiranju podraži. Zapišite znesek in valuto."
        ],
        [
          "Izračunajte primer",
          "Predpostavite ponudbi 24 in 30 v isti valuti. Prva ne vključuje dodatne embalaže, druga vključuje embalažo v vrednosti 4. Če prvi dodate isto embalažo, primerjajte 28 in 30. Preverite tudi zavarovanje, sledenje in pogoje dostave. Številke so zgolj ponazoritev."
        ],
        [
          "Pred plačilom preverite znova",
          "Seštejte vrednost izdelkov, dostavo do skladišča, prevoznikovo ponudbo in ločene stroške. Če spremenite naslov, odstranite škatlo ali združite izdelke, pridobite obe ponudbi znova. Dejanski znesek preverite na končnem zaslonu paketa."
        ]
      ],
      "qc-photos": [
        "Fotografije QC v OrientDigu: seznam za skladiščni pregled",
        "Fotografije QC, merjenje in pregled v skladišču",
        [
          "Začnite pri naročeni različici",
          "Pred odpiranjem galerije v naročilu preverite velikost, barvo in količino. Posnetek drugega kupca lahko pokaže, kako prodajalec predstavlja izdelek, fotografije vašega naročila pa prikazujejo prav kos, o katerem odločate."
        ],
        [
          "Preglejte posnetke po vrstnem redu",
          "Na skupnem posnetku preštejte kose in preverite barvo. Od blizu poglejte šive, zapirala, oznake in poškodbe. Za pomembno mero zahtevajte posnetek z ravnim trakom na točni merilni točki in obema vidnima koncema. Pri dresu imata širina čez prsi in dolžina različne točke."
        ],
        [
          "Odločite se na podlagi dokazov",
          "Shranite številko naročila in obkrožite mesto za pregled. Če bleščanje ali gube zakrivajo podrobnost, prosite za drug zorni kot. Potrjeno neskladje prijavite, dokler je izdelek v skladišču, in preverite možnosti rešitve."
        ]
      ],
      "product-link": [
        "Povezave izdelkov v OrientDigu: pravilen uvoz z Weidiana",
        "Pretvorba povezave, vrsta tržnice in številka izdelka",
        [
          "Preberite izvirni naslov",
          "Odprite izvirno povezavo in poiščite tržnico ter številko izdelka. Pri Jersey-60 se stran CNFansSP konča z 6667.html, naslov Weidian pa vsebuje itemID=7632511460. Ta številka določa, kateri izdelek naj posrednik uvozi."
        ],
        [
          "Odprite izdelek v OrientDigu",
          "Polni izvirni naslov prilepite v iskalnik OrientDig. Neposredna pot Weidiana je /product/?shop_type=weidian&id=7632511460. Če kratka povezava skrije številko, jo odprite ter primerjajte končni naslov z uvoženim oglasom."
        ],
        [
          "Pred dodajanjem v košarico preverite ujemanje",
          "Primerjajte prodajalca, ime, slike in različico. Številka lahko ostane veljavna tudi po spremembi oglasa. Če neposredna pot ne deluje, poskusite celotni izvirni naslov. Odločajte se po aktualnem prodajalcu in možnostih naročila."
        ]
      ],
      "spreadsheet": [
        "Kako iz kataloga OrientDig izbrati primerne izdelke",
        "Katalog, izbor in primerjava prodajalcev",
        [
          "Začnite s kratkim iskanjem",
          "Na CNFansSP poiščite preprost izraz, ob preveč zadetkih pa preizkusite kategorijo. Odprite dva ali tri primerne oglase, namesto da vse razvrstite po prvi prikazani ceni. Shranite izvirne povezave."
        ],
        [
          "Zapisujte primerljive podatke",
          "Za vsak oglas zapišite prodajalca, številko tržnice, različico, datum, ceno in podatke o merah. Nižja začetna cena lahko velja za drugo različico. Na aktualni strani posrednika primerjajte točne velikosti ali izvedbe."
        ],
        [
          "Izbor pretvorite v eno naročilo",
          "Pred naročilom znova odprite povezave in odstranite neveljavne ali spremenjene možnosti. Izbrani oglas odprite v OrientDigu ter pred dodajanjem v košarico preverite uvoženi izdelek. Shranite izvirni naslov za poznejše preverjanje."
        ]
      ],
      "first-order": [
        "Kako prvič naročiti v OrientDigu",
        "Registracija, košarica in prvo naročilo",
        [
          "Pripravite izvirno povezavo",
          "Začnite na registracijski strani OrientDig. Pripravite polni naslov tržnice ter želeno velikost ali barvo. Po uvozu preverite, ali prikazana prodajalec in oglas ustrezata vnosu v katalogu."
        ],
        [
          "Preglejte prvo plačilo",
          "Izberite točno različico in količino ter preverite ceno izdelka in domačo dostavo. Shranite številko naročila in svojo izbiro. Če je na voljo le opomba, navedite možnost z besedami prodajalca in ob nejasnosti prosite za pojasnilo."
        ],
        [
          "Paket preglejte posebej",
          "Ko izdelek prispe v skladišče, si pred dodajanjem v paket oglejte fotografije. Pri oddaji paketa preverite embalažo, cilj in prevoz. Številko paketa shranite ločeno od številke naročila."
        ]
      ],
      "size-chart": [
        "Velikosti v OrientDigu: branje tabele prodajalca",
        "Tabela velikosti in izbira različice",
        [
          "Izmerite oblačilo, ki ga imate",
          "Podoben kos položite ravno in izmerite prikazane točke. Pri zgornjem delu zabeležite širino prsi, ramen ter dolžino. Če tabela navaja polni obseg, ga primerjajte z dvakratno širino, če kroj to omogoča."
        ],
        [
          "Primerjajte točno možnost",
          "Preverite, ali imajo različne barve ali modeli ločene tabele. Enaka črkovna velikost lahko pri prodajalcih pomeni drugačne mere. Izberite želeno prileganje ter shranite tabelo z datumom."
        ],
        [
          "Razjasnite nejasno tabelo",
          "Pred nakupom vprašajte posrednika o enoti in merilnih točkah. Po prihodu v skladišče lahko zahtevate fotografijo meritve, če je storitev na voljo. Zahtevajte ravno položen izdelek in vidne končne točke."
        ]
      ],
      "tracking": [
        "Sledenje v OrientDigu: naročilo in pripadajoči paket",
        "Status v skladišču in sledenje paketu",
        [
          "Ugotovite, kateri pošiljki sledite",
          "Prodajalec najprej pošlje izdelek v skladišče. Mednarodni prevoznik pozneje prejme ločen paket. Za prvi del uporabite prikaz naročila, za mednarodni prevoz pa prikaz paketa. Pri več izdelkih si zapišite obe oznaki."
        ],
        [
          "Preberite zadnji dogodek",
          "Izdelava nalepke, prevzem in premik so različne faze. Mednarodno številko vnesite na prevoznikovo povezavo ter primerjajte besedilo in čas zadnjega dogodka."
        ],
        [
          "Postavite točno vprašanje",
          "Če status zamuja glede na navedeni rok, priložite številko naročila ali paketa, zadnji zapis z datumom in cilj dostave. Pri združenem paketu povejte, ali manjka skladiščni izdelek ali sprašujete o že odposlanem paketu."
        ]
      ],
      "returns": [
        "Vračila v OrientDigu: kako se pripraviti na stik s posrednikom",
        "Vračilo, povračilo kupnine in skladiščni dokazi",
        [
          "Odprite ustrezno naročilo",
          "Preverite, ali je izdelek še v skladišču in ali je mogoča vrnitev ali menjava. Možnosti so lahko odvisne od pogojev prodajalca in faze naročila. Izdelka z nerešeno težavo še ne vključujte v paket."
        ],
        [
          "Zberite uporabne dokaze",
          "Shranite naročeno različico, oznako oglasa, številko naročila in dve ali tri jasne slike. Opišite razliko, na primer da je namesto črnega prispel moder izdelek. Če oznaka ni vidna, prosite za še en posnetek."
        ],
        [
          "Potrdite pogoje s posrednikom",
          "Povejte, ali zahtevate zamenjavo ali vračilo kupnine. Vprašajte za rok in strošek povratnega prevoza. Shranite odgovor ter spremljajte status. Če je paket že odposlan, preverite možnosti podpore za ta paket."
        ]
      ],
      "warehouse": [
        "Skladiščenje v OrientDigu: združite naročila pravočasno",
        "Skladišče, roki in združevanje paketov",
        [
          "Sestavite seznam za paket",
          "Zapišite številko naročila, datum prihoda, rok skladiščenja in stanje QC. Če je en izdelek prispel prej, pred čakanjem na zadnjega preverite njegov preostali čas, kot je prikazan pri naročilu."
        ],
        [
          "Odločite se, kaj sodi skupaj",
          "Združite sprejete izdelke, ki lahko potujejo po isti poti. Vrsta izdelka in embalaža lahko spremenita možnosti. Če en kos potrebuje dodaten pregled, primerjajte takojšnje pošiljanje pripravljenih kosov s čakanjem na skupni paket."
        ],
        [
          "Preverite zapakirani paket",
          "Primerjajte število kosov s seznamom. Pred plačilom preverite naslov, težo, mere in dodatno embalažo. Zabeležite številko paketa in številke naročil v njem, da boste pri sledenju našli pravo pošiljko."
        ]
      ],
      "fees": [
        "Stroški v OrientDigu: cena izdelka in dostava",
        "Storitvene pristojbine, domača dostava in skupni strošek",
        [
          "Stroške beležite po fazah",
          "Pri nakupu zapišite ceno različice ter prikazane stroške prevoza do skladišča in storitev. Pri oddaji paketa dodajte mednarodno ponudbo in izbrano embalažo ali zavarovanje. Pri vsakem znesku označite datum in valuto."
        ],
        [
          "Pošteno primerjajte dva oglasa",
          "Če prvi stane 80 in 15 za domačo dostavo, drugi pa 92 in 4, sta začetna zneska 95 in 96 v isti valuti. Mednarodni ponudbi se po pakiranju lahko razlikujeta. Primerjajte želeno različico in enako raven storitve."
        ],
        [
          "Preverite končni prikaz",
          "Na zaslonu plačila preverite vključene stroške. Pri plačilu s kartico ločeno poglejte prikaz ponudnika, če preračunava valuto. Neznane stroške na cilju vodite kot ločeno postavko."
        ]
      ]
    }
  },
  "lt": {
    "faq": {
      "where-to-start": [
        "Kaip pradėti naudotis „OrientDig“ katalogu?",
        "Ieškokite pagal prekės pavadinimą arba atverkite kategoriją. Palyginkite kelis CNFansSP įrašus, tada atverkite pasirinktos prekės pardavėjo nuorodą."
      ],
      "search": [
        "Kaip rasti prekę?",
        "Paieškos laukelis perduoda raktažodį CNFansSP. Jei tikslus pavadinimas duoda mažai rezultatų, išbandykite kategorijos žodį, pavyzdžiui, „Jersey“."
      ],
      "photos": [
        "Iš kur gaunamos katalogo nuotraukos ir kainos?",
        "Peržiūros versija jas gauna iš CNFansSP. Pasirinkto varianto kainą ir atsiskaitymo mokesčius matysite „OrientDig“."
      ],
      "categories": [
        "Kur veda kategorijų nuorodos?",
        "Kiekviena nuoroda atveria atitinkamą CNFansSP kategoriją, o prekės kortelė – jos informacijos puslapį CNFansSP."
      ],
      "ids": [
        "Ar 6667 ir 7632511460 yra tas pats ID?",
        "6667 žymi CNFansSP katalogo puslapį. Susijusio „Weidian“ skelbimo prekės ID yra 7632511460."
      ],
      "short-links": [
        "Ką daryti su sutrumpinta prekyvietės nuoroda?",
        "Atverkite ją, kad rastumėte visą pardavėjo adresą. Įklijuokite adresą į „OrientDig“ ir palyginkite importuotą skelbimą su pardavėjo puslapiu."
      ],
      "register": [
        "Kur registruotis „OrientDig“?",
        "Registracijos mygtukas atveria oficialų „OrientDig“ registracijos puslapį. Ten tvarkoma užsakymų ir siuntų istorija."
      ],
      "marketplaces": [
        "Iš kokių prekyviečių galiu importuoti prekes?",
        "„OrientDig“ nurodo palaikantis „Weidian“, „Taobao“ ir 1688. Importuokite originalų pardavėjo adresą ir patikrinkite rezultatą."
      ],
      "dead-link": [
        "Ką daryti, jei „OrientDig“ prekės nuoroda nebeveikia?",
        "Pamėginkite importuoti originalią pardavėjo nuorodą. Jei pats pardavėjo puslapis pašalintas, raskite kitą skelbimą ir prieš užsakydami palyginkite pardavėją ir variantą."
      ],
      "variant": [
        "Kaip išsirinkti variantą?",
        "Sulyginkite pardavėjo varianto pavadinimą ir dydžių lentelę su importuoto skelbimo parinktimis. Pasirinkimą dar kartą patikrinkite krepšelyje."
      ],
      "size": [
        "Kaip palyginti dydžių lenteles?",
        "Išmatuokite panašų savo drabužį tarp tų pačių taškų ir tais pačiais vienetais. Atsiverskite būtent pasirinkto pardavėjo varianto lentelę."
      ],
      "order-charge": [
        "Ką patikrinti prieš mokant už prekę?",
        "Patikrinkite pardavėją, variantą, kiekį, kainą ir užsakyme nurodytą pristatymo nuo pardavėjo iki sandėlio mokestį."
      ],
      "qc": [
        "Kas yra „OrientDig“ QC nuotraukos?",
        "Tai sandėlyje atliekamos kokybės patikros nuotraukos. Savo užsakymo galerijoje patikrinkite spalvą, etiketes ir matomą būklę."
      ],
      "extra-photo": [
        "Ką daryti, jei QC nuotrauka neaiški?",
        "Paprašykite konkrečios vietos stambaus plano arba matavimo nuotraukos su matomais galiniais taškais. Nurodykite užsakymo numerį ir neaiškią nuotrauką."
      ],
      "compare-quotes": [
        "Kaip palyginti siuntimo pasiūlymus?",
        "Visur naudokite tą pačią paskirties vietą, supakuotos siuntos svorį, matmenis ir pakavimo pasirinkimus. Palyginkite kainą, sekimą ir draudimo apimtį."
      ],
      "volume": [
        "Kodėl siuntos matmenys gali paveikti kainą?",
        "Vežėjas gali taikyti tūrinį svorį didelei siuntai. Kiekvienam maršrutui palyginkite apmokestinamą svorį ir faktinius pakuotės matmenis."
      ],
      "combine": [
        "Ar galiu sujungti kelis užsakymus į vieną siuntą?",
        "Įsitikinkite, kad prekės pasiekė sandėlį ir gali keliauti tuo pačiu maršrutu. Prieš mokėdami patikrinkite supakuotų prekių skaičių."
      ],
      "storage": [
        "Kur patikrinti saugojimo terminą?",
        "Laukdami kitų užsakymų vadovaukitės konkrečiai sandėlio prekei rodoma saugojimo pabaigos data."
      ],
      "track": [
        "Kurį sekimo numerį naudoti?",
        "Atkarpai nuo pardavėjo iki sandėlio naudokite prekės užsakymo numerį, o tarptautiniam siuntimui – siuntos sekimo numerį."
      ],
      "label": [
        "Ką reiškia, kad sukurta siuntos etiketė?",
        "Tai reiškia, kad sugeneruota etiketė. Vėliau ieškokite vežėjo priėmimo įrašo arba kito judėjimo skenavimo."
      ],
      "return": [
        "Ką pateikti prašant grąžinti prekę?",
        "Pateikite užsakymo numerį, užsakytą variantą, aiškius įrodymus ir pageidaujamą sprendimą. Paprašykite patvirtinti grąžinimo sąlygas ir siuntimo kainą."
      ],
      "refund": [
        "Kada teirautis dėl pinigų grąžinimo?",
        "Pastebėję neatitikimą per QC patikrą, pasiteiraukite dėl užsakymo variantų, kol prekė dar sandėlyje ir nepridėta prie siuntos."
      ],
      "total": [
        "Kas įeina į galutinę pristatytos prekės kainą?",
        "Užrašykite pasirinktos prekės kainą, vietinį pristatymą, tarptautinį siuntimą ir pasirenkamus mokesčius. Atskirai įvertinkite taikomus paskirties vietos mokesčius."
      ],
      "split": [
        "Kada prekes verta padalyti į kelias siuntas?",
        "Palyginkite galimus maršrutus, saugojimo terminus ir kainas. Dalijimas gali padėti, jei viena prekė vėluoja arba jai taikomi kiti vežėjo apribojimai."
      ]
    },
    "guides": {
      "shipping-calculator": [
        "„OrientDig“ siuntimo skaičiuoklė: kaip palyginti du pasiūlymus",
        "Siuntimo sąmata, pakuotės matmenys ir bendra pristatymo kaina",
        [
          "Skaičiuokite tą pačią siuntą",
          "Kiekvienam maršrutui įveskite tą pačią paskirties vietą ir supakuotos siuntos svorį. Sandėliui pateikus matmenis, įtraukite ir juos. Taikant tūrinį svorį, po supakavimo preliminariai pigesnis maršrutas gali pabrangti. Užrašykite pasiūlymo sumą ir valiutą."
        ],
        [
          "Palyginkite pagal pavyzdį",
          "Tarkime, pasiūlymai ta pačia valiuta yra 24 ir 30. Į pirmą neįtraukta pasirenkama pakuotė, o į antrą įtraukta pakuotė už 4. Pridėję tokią pačią pakuotę prie pirmo, lyginkite 28 su 30. Patikrinkite draudimą, sekimą ir pristatymo sąlygas. Skaičiai skirti tik palyginimui iliustruoti."
        ],
        [
          "Prieš mokėdami perskaičiuokite",
          "Sudėkite prekių sumą, pristatymą iki sandėlio, vežėjo pasiūlymą ir atskirus mokesčius. Pakeitę adresą, pašalinę dėžę arba sujungę prekes, abu pasiūlymus skaičiuokite iš naujo. Tikrą mokėtiną sumą tikrinkite galutiniame siuntos ekrane."
        ]
      ],
      "qc-photos": [
        "„OrientDig“ QC nuotraukos: patikros sandėlyje sąrašas",
        "QC nuotraukos, matavimai ir patikra sandėlyje",
        [
          "Pradėkite nuo užsakyto varianto",
          "Prieš atverdami galeriją užsakyme pasižymėkite dydį, spalvą ir kiekį. Kitų pirkėjų nuotraukos gali parodyti pardavėjo pateikimą, tačiau tik jūsų užsakymo nuotraukos rodo jums skirtas prekes."
        ],
        [
          "Nuotraukas apžiūrėkite iš eilės",
          "Bendrame vaizde suskaičiuokite prekes ir patikrinkite spalvą. Stambiu planu įvertinkite siūles, užsegimus, etiketes ir pažeidimus. Jei svarbus dydis, prašykite nuotraukos su lygiai ištiesta matavimo juosta, kurioje matomi abu taškai. Guldomų marškinėlių krūtinės plotį ir ilgį nurodykite atskirai, nes jų matavimo taškai skiriasi."
        ],
        [
          "Sprendimą pagrįskite įrodymais",
          "Išsaugokite užsakymo numerį ir apibraukite vietą, kurią norite patikrinti. Jei trukdo atspindys ar klostė, pirmiausia paprašykite kito kampo. Patvirtintą neatitikimą praneškite dar sandėlyje ir peržiūrėkite galimus sprendimus užsakyme."
        ]
      ],
      "product-link": [
        "„OrientDig“ prekių nuorodos: kaip patikimai konvertuoti „Weidian“ adresą",
        "Nuorodų konvertavimas, parduotuvės tipas ir prekės ID",
        [
          "Perskaitykite originalų adresą",
          "Atverkite pardavėjo nuorodą ir nustatykite prekyvietę bei prekės numerį. CNFansSP „Jersey-60“ pavyzdyje katalogo adresas baigiasi 6667.html, o „Weidian“ adrese yra itemID=7632511460. Agentui importuoti reikalingas prekyvietės, o ne katalogo numeris."
        ],
        [
          "Atverkite „OrientDig“",
          "Į „OrientDig“ paiešką įklijuokite visą originalų pardavėjo adresą. Tiesioginis kelias į „Weidian“ prekę yra /product/?shop_type=weidian&id=7632511460. Jei bendrinimo nuoroda paslepia ID, pirmiausia ją atverkite ir galutinį adresą palyginkite su importuotu rezultatu."
        ],
        [
          "Dar kartą patikrinkite prieš dėdami į krepšelį",
          "Palyginkite pardavėją, pavadinimą, nuotraukas ir konkretų variantą. Konverteris gali perduoti galiojantį ID net atnaujinus skelbimą. Jei tiesioginis kelias nebeveikia, pakartokite naudodami visą pardavėjo adresą. Pirkinį rinkitės pagal dabartinius pardavėjo ir varianto duomenis."
        ]
      ],
      "spreadsheet": [
        "Kaip iš „OrientDig“ katalogo susidaryti trumpą prekių sąrašą",
        "Katalogas, prekių atranka ir pardavėjų palyginimas",
        [
          "Pradėkite nuo trumpos užklausos",
          "CNFansSP ieškokite paprasto prekės pavadinimo. Jei rezultatų per daug, atverkite kategoriją. Užuot rikiavę pagal pirmą matomą kainą, atverkite du ar tris tinkamus skelbimus ir išsaugokite jų originalias prekyviečių nuorodas."
        ],
        [
          "Užrašykite palyginamus duomenis",
          "Kiekvienam kandidatui pasižymėkite pardavėją, prekyvietės ID, variantą, patikros datą, pardavėjo kainą ir dydžio pagrindą. Mažesnė bazinė kaina gali reikšti kitą variantą. Tikslų kiekvieno pasirinkimo dydį ar komplektaciją tikrinkite aktualiame agento puslapyje."
        ],
        [
          "Iš trumpo sąrašo pereikite prie užsakymo",
          "Prieš užsakydami dar kartą peržiūrėkite pardavėjų nuorodas. Atmeskite neveikiančius adresus ir pasikeitusius variantus. Atverkite pasirinktą skelbimą „OrientDig“ ir prieš dėdami į krepšelį palyginkite importuotą prekę. Išsaugokite originalią nuorodą užsakymo atsekamumui."
        ]
      ],
      "first-order": [
        "Kaip pirmą kartą užsakyti per „OrientDig“",
        "Registracija, krepšelis ir pirmas užsakymas",
        [
          "Paruoškite originalią nuorodą",
          "Pradėkite nuo „OrientDig“ registracijos puslapio. Prieš atverdami pirkimo formą pasiruoškite visą prekyvietės adresą ir norimą dydį ar spalvą. Importavę patikrinkite, ar rodomas tas pardavėjas ir skelbimas, kurį matėte kataloge."
        ],
        [
          "Patikrinkite pirmąjį mokėjimą",
          "Pasirinkite tikslų variantą bei kiekį, peržiūrėkite prekės ir vietinio pristatymo kainas. Išsaugokite užsakymo numerį ir parinktį. Jei yra tik pastabų laukelis, variantą aprašykite pardavėjo žodžiais, o dėl neaiškios formos pasiteiraukite."
        ],
        [
          "Siuntą peržiūrėkite atskirai",
          "Prekei pasiekus sandėlį, patikrinkite nuotraukas prieš įtraukdami ją į siuntą. Pateikdami siuntą peržiūrėkite pakuotę, paskirties vietą ir siuntimo galimybes. Siuntos ir prekės užsakymo numerius laikykite atskirai."
        ]
      ],
      "size-chart": [
        "„OrientDig“ dydžiai: ką perskaityti pardavėjo lentelėje prieš užsakant",
        "Dydžių lentelė ir varianto pasirinkimas",
        [
          "Išmatuokite savo drabužį",
          "Paguldykite panašų drabužį ir išmatuokite pardavėjo lentelėje nurodytus taškus. Viršutinei daliai pasižymėkite krūtinės ir pečių plotį bei ilgį. Jei nurodyta visa apimtis, kai drabužio konstrukcija leidžia, lyginkite su dvigubu paguldyto drabužio pločiu."
        ],
        [
          "Palyginkite konkretų variantą",
          "Naudokite pardavėjo lentelę ir patikrinkite, ar kitoms spalvoms bei modeliams nėra atskirų lentelių. Dydžio raidė skirtingų pardavėjų skelbimuose gali reikšti kitus matmenis. Rinkitės norimo prigludimo variantą ir išsaugokite lentelę su data."
        ],
        [
          "Išsiaiškinkite neaiškią lentelę",
          "Prieš pirkdami paprašykite agento patvirtinti matavimo vienetus ir taškus. Atvykus į sandėlį paprašykite svarbaus matmens nuotraukos, jei užsakymas leidžia šią paslaugą. Nurodykite galinius taškus ir prašykite drabužį paguldyti, kad duomenys būtų palyginami."
        ]
      ],
      "tracking": [
        "„OrientDig“ sekimas: prekės užsakymas ir jos siunta",
        "Sandėlio būsenos ir siuntų sekimas",
        [
          "Nustatykite, kurią atkarpą sekate",
          "Pardavėjas pirma siunčia prekę į sandėlį, vėliau atskirą siuntą priima tarptautinis vežėjas. Pardavėjo atkarpą tikrinkite prekės užsakyme, tarptautinę – siuntos rodinyje. Laukdami kelių prekių užrašykite abu numerius."
        ],
        [
          "Perskaitykite paskutinį įvykį",
          "Atskirkite etiketės sukūrimą, vežėjo priėmimą ir judėjimą. Tarptautinės siuntos numerį įveskite nurodyto vežėjo puslapyje ir palyginkite naujausio įvykio laiką bei aprašymą."
        ],
        [
          "Pateikite konkretų klausimą",
          "Jeigu būsena vėluoja pagal užsakymo paslaugos sąlygas, nurodykite užsakymo ar siuntos numerį, paskutinį skenavimą, jo datą ir pristatymo vietą. Sujungtai siuntai paaiškinkite, ar klausiate apie trūkstamą prekę sandėlyje, ar išsiųstą paketą."
        ]
      ],
      "returns": [
        "„OrientDig“ grąžinimai: ką pasiruošti prieš kreipiantis į agentą",
        "Prekių ir pinigų grąžinimas, sandėlio įrodymai",
        [
          "Atverkite konkretų užsakymą",
          "Patikrinkite, ar prekė dar sandėlyje ir ar užsakymo ekrane galima ją grąžinti arba pakeisti. Galimybės priklauso nuo pardavėjo sąlygų ir užsakymo etapo. Kol klausimas neišspręstas, prekės nedėkite į siunčiamą paketą."
        ],
        [
          "Surinkite tinkamus įrodymus",
          "Išsaugokite užsakytą variantą, pardavėjo skelbimo nuorodą, užsakymo numerį ir dvi ar tris problemą rodančias nuotraukas. Paprastai aprašykite neatitikimą, tarkime, vietoje juodos atėjo mėlyna prekė. Jei etiketės nesimato, pirmiau paprašykite kitos nuotraukos."
        ],
        [
          "Sąlygas suderinkite su agentu",
          "Nurodykite, ar norite pakeitimo, ar pinigų grąžinimo. Pasiteiraukite terminų ir grąžinimo siuntimo kainos, išsaugokite atsakymą ir stebėkite užsakymo būseną. Jeigu siunta jau išvyko į užsienį, naudokitės tai siuntai rodomomis pagalbos galimybėmis."
        ]
      ],
      "warehouse": [
        "„OrientDig“ sandėlio saugojimas: kaip sujungti užsakymus laiku",
        "Saugojimas, sandėlio terminai ir siuntų sujungimas",
        [
          "Sudarykite siuntos sąrašą",
          "Užrašykite kiekvieną užsakymo numerį, pristatymo į sandėlį datą, matomą saugojimo terminą ir QC būseną. Anksčiau atvykusiai prekei patikrinkite likusį laiką iki laukdami paskutinio pardavėjo. Vadovaukitės savo užsakyme rodoma data."
        ],
        [
          "Nuspręskite, ką siųsti kartu",
          "Sugrupuokite priimtas prekes, kurias galima siųsti vienu galimu maršrutu. Kitas prekės tipas ar pakuotė gali pakeisti galimybes. Jei vienai prekei reikia papildomos patikros, palyginkite paruoštų prekių išsiuntimą dabar su laukimu dėl vienos bendros siuntos."
        ],
        [
          "Patikrinkite supakuotą siuntą",
          "Supakuotų prekių skaičių palyginkite su sąrašu. Prieš mokėdami tikrinkite pristatymo adresą, svorį, matmenis ir pasirenkamą pakuotę. Užrašykite siuntos numerį ir į ją įtrauktus užsakymų numerius tolesnei paieškai."
        ]
      ],
      "fees": [
        "„OrientDig“ mokesčiai: atskirkite prekės kainą nuo pristatymo",
        "Paslaugų mokesčiai, vietinis siuntimas ir bendra kaina",
        [
          "Registruokite išlaidas pagal etapus",
          "Užrašykite varianto kainą ir nurodytus pristatymo iki sandėlio ar aptarnavimo mokesčius. Formuodami siuntą pasižymėkite tarptautinio siuntimo pasiūlymą, pasirinktą pakuotę ir draudimą. Prie kiekvienos sumos pridėkite datą ir valiutą."
        ],
        [
          "Sąžiningai palyginkite du skelbimus",
          "Jei viename prekė kainuoja 80 ir pristatymas 15, o kitame 92 ir 4, pradinės sumos ta pačia valiuta yra 95 ir 96. Supakavus tarptautiniai pasiūlymai gali skirtis. Lyginkite norimą variantą pagal vienodo lygio vežėjo paslaugą."
        ],
        [
          "Sutikrinkite galutinį ekraną",
          "Atsiskaitydami patikrinkite, kokios išlaidos įtrauktos. Mokant kortele su valiutos konvertavimu atskirai patikrinkite kortelės teikėjo sumą. Nežinomus paskirties vietos mokesčius biudžete palikite atskiroje eilutėje."
        ]
      ]
    }
  },
  "lv": {
    "faq": {
      "where-to-start": [
        "Kā sākt izmantot OrientDig katalogu?",
        "Meklējiet preci pēc atslēgvārda vai izvēlieties kategoriju. Salīdziniet dažus CNFansSP ierakstus, tad atveriet izvēlētās preces pārdevēja saiti."
      ],
      "search": [
        "Kā atrast preci?",
        "Meklēšanas lauks pārsūta atslēgvārdu uz CNFansSP. Ja precīzs nosaukums dod maz rezultātu, izmēģiniet kategorijas nosaukumu, piemēram, Jersey."
      ],
      "photos": [
        "No kurienes nāk kataloga attēli un cenas?",
        "Priekšskatījums tos saņem no CNFansSP. Izvēlētā varianta cenu un norēķinu izmaksas rāda OrientDig."
      ],
      "categories": [
        "Kur ved kategoriju saites?",
        "Katra kategorijas saite atver atbilstošo CNFansSP kategoriju, savukārt preces kartīte atver attiecīgās preces informāciju CNFansSP."
      ],
      "ids": [
        "Vai 6667 un 7632511460 ir viens un tas pats ID?",
        "6667 apzīmē kataloga lapu CNFansSP. Saistītās Weidian preces identifikators ir 7632511460."
      ],
      "short-links": [
        "Ko darīt ar īso tirdzniecības vietnes saiti?",
        "Atveriet īso saiti, lai iegūtu pārdevēja pilno adresi. Ielīmējiet to OrientDig un salīdziniet importēto ierakstu ar pārdevēja lapu."
      ],
      "register": [
        "Kur reģistrēties OrientDig?",
        "Reģistrācijas poga atver oficiālo OrientDig reģistrācijas lapu. Tur tiek pārvaldīta pasūtījumu un sūtījumu vēsture."
      ],
      "marketplaces": [
        "No kurām tirdzniecības vietnēm var importēt preces?",
        "OrientDig min Weidian, Taobao un 1688 starp atbalstītajām vietnēm. Importējiet sākotnējo pārdevēja saiti un pārbaudiet rezultātu."
      ],
      "dead-link": [
        "Ja OrientDig preces saite vairs nedarbojas?",
        "Mēģiniet importēt sākotnējo pārdevēja saiti. Ja arī pārdevēja lapa ir noņemta, atrodiet citu piedāvājumu un pirms pasūtīšanas salīdziniet pārdevēju un variantu."
      ],
      "variant": [
        "Kā izvēlēties variantu?",
        "Salīdziniet pārdevēja varianta nosaukumu un izmēru tabulu ar importētā ieraksta izvēlni. Vēlreiz pārbaudiet izvēli grozā."
      ],
      "size": [
        "Kā salīdzināt izmēru tabulas?",
        "Izmēriet līdzīgu apģērbu no savas garderobes starp tiem pašiem punktiem un tajās pašās mērvienībās. Pārbaudiet konkrētajam variantam paredzēto tabulu."
      ],
      "order-charge": [
        "Kas jāpārbauda, pirms maksāju par preci?",
        "Pārbaudiet pārdevēju, variantu, daudzumu, cenu un pašreizējā pasūtījumā norādīto maksu par nogādi līdz noliktavai."
      ],
      "qc": [
        "Kas ir OrientDig QC fotoattēli?",
        "Tie ir kvalitātes pārbaudes attēli no noliktavas. Sava pasūtījuma galerijā pārbaudiet krāsu, etiķetes un redzamo preces stāvokli."
      ],
      "extra-photo": [
        "Ja kvalitātes pārbaudes attēls nav skaidrs?",
        "Palūdziet konkrētās vietas tuvplānu vai mērījuma foto ar redzamiem abiem gala punktiem. Norādiet pasūtījuma numuru un neskaidro attēlu."
      ],
      "compare-quotes": [
        "Kā salīdzināt sūtīšanas piedāvājumus?",
        "Katram piedāvājumam izmantojiet to pašu galamērķi, iepakotā sūtījuma svaru, izmērus un iepakojumu. Līdztekus cenai salīdziniet izsekošanu un apdrošināšanas segumu."
      ],
      "volume": [
        "Kāpēc sūtījuma izmēri ietekmē cenu?",
        "Apjomīgai pakai pārvadātājs var piemērot tilpumsvaru. Katrā maršrutā salīdziniet apmaksājamo svaru un faktiskos iepakojuma izmērus."
      ],
      "combine": [
        "Vai vairākus pasūtījumus var apvienot vienā sūtījumā?",
        "Pārbaudiet, vai preces ir ieradušās noliktavā un tām der viens maršruts. Pirms maksāšanas pārbaudiet iepakoto vienību skaitu."
      ],
      "storage": [
        "Kur pārbaudīt glabāšanas termiņu?",
        "Gaidot citus pasūtījumus, vadieties pēc konkrētajai precei noliktavā norādītā glabāšanas beigu datuma."
      ],
      "track": [
        "Kuru izsekošanas numuru izmantot?",
        "Posmam no pārdevēja līdz noliktavai izmantojiet preces pasūtījuma atsauci, bet starptautiskajam posmam – sūtījuma izsekošanas numuru."
      ],
      "label": [
        "Ko nozīmē, ka izveidota sūtījuma etiķete?",
        "Tas nozīmē, ka sagatavota etiķete. Lai uzzinātu nākamo soli, meklējiet pārvadātāja pieņemšanas vai vēlākas kustības ierakstu."
      ],
      "return": [
        "Ko nosūtīt, piesakot preces atgriešanu?",
        "Norādiet pasūtījuma numuru, pasūtīto variantu, skaidrus pierādījumus un vēlamo risinājumu. Lūdziet aģentam apstiprināt nosacījumus un sūtīšanas maksu."
      ],
      "refund": [
        "Kad jautāt par naudas atmaksu?",
        "Ja kvalitātes pārbaudē pamanāt neatbilstību, jautājiet par pasūtījuma iespējām, kamēr prece ir noliktavā un vēl nav pievienota sūtījumam."
      ],
      "total": [
        "Kas ietilpst kopējās izmaksās ar piegādi?",
        "Pierakstiet preces cenu, vietējo piegādi, starptautisko pārvadājumu un izvēles maksas. Atsevišķi ņemiet vērā attiecīgās galamērķa nodevas."
      ],
      "split": [
        "Kad preces sadalīt dažādās pakās?",
        "Salīdziniet pieejamos maršrutus, glabāšanas termiņus un cenas. Sadalīšana var noderēt, ja kāda prece kavējas vai tai piemēro citus pārvadātāja ierobežojumus."
      ]
    },
    "guides": {
      "shipping-calculator": [
        "OrientDig sūtīšanas kalkulators: divu piedāvājumu salīdzināšana",
        "Sūtīšanas tāme, pakas izmēri un piegādes kopējās izmaksas",
        [
          "Aprēķiniet cenu vienai un tai pašai pakai",
          "Katram maršrutam ievadiet identisku galamērķi un iepakoto svaru. Kad noliktava norāda izmērus, pievienojiet arī tos. Pēc iepakošanas šķietami lētākais maršruts var sadārdzināties, ja piemēro tilpumsvaru. Pierakstiet katra piedāvājuma summu un valūtu."
        ],
        [
          "Izskatiet piemēru",
          "Pieņemsim, ka vienā valūtā piedāvājumi ir 24 un 30. Pirmajā nav izvēles iepakojuma, bet otrajā iekļauts iepakojums par 4. Pieskaitot tādu pašu iepakojumu pirmajam, salīdziniet 28 ar 30. Pārbaudiet apdrošināšanu, izsekošanu un piegādes noteikumus. Skaitļi paredzēti tikai piemēram."
        ],
        [
          "Pārrēķiniet pirms maksājuma",
          "Saskaitiet preču starpsummu, nogādi līdz noliktavai, pārvadātāja piedāvājumu un atsevišķās maksas. Ja mainās adrese, tiek izņemta kaste vai apvienotas preces, atkārtojiet abus aprēķinus. Faktisko summu pārbaudiet sūtījuma gala ekrānā."
        ]
      ],
      "qc-photos": [
        "OrientDig QC attēli: noliktavas pārbaudes saraksts",
        "Kvalitātes pārbaudes foto, mērījumi un pārbaude noliktavā",
        [
          "Sāciet ar pasūtīto variantu",
          "Pirms galerijas apskates pasūtījumā atzīmējiet izmēru, krāsu un daudzumu. Citu pircēju foto rāda, kā pārdevējs preci pasniedz, taču tieši jūsu pasūtījuma attēli attiecas uz jums paredzēto preci."
        ],
        [
          "Pārskatiet attēlus secīgi",
          "Kopskatā pārbaudiet gabalu skaitu un krāsu, tuvplānā – vīles, aizdares, etiķetes un bojājumus. Ja svarīgs ir izmērs, pieprasiet foto, kur mērlente novietota taisni un redzami abi gali. Sporta krekla platumu krūšu daļā un garumu norādiet atsevišķi, jo tie jāmēra starp dažādiem punktiem."
        ],
        [
          "Pieņemiet lēmumu, pamatojoties uz pierādījumiem",
          "Saglabājiet pasūtījuma numuru un atzīmējiet vietu, kas aģentam jāpārbauda. Ja atspīdums vai kroka apgrūtina apskati, vispirms palūdziet citu leņķi. Apstiprinātu neatbilstību piesakiet, kamēr prece ir noliktavā, un apskatiet pasūtījumam pieejamos risinājumus."
        ]
      ],
      "product-link": [
        "OrientDig preču saites: droša Weidian adreses pārveidošana",
        "Saišu pārveidošana, veikala tips un preces ID",
        [
          "Izlasiet sākotnējo adresi",
          "Atveriet pārdevēja saiti un nosakiet tirdzniecības vietni un preces numuru. CNFansSP piemērā Jersey-60 lapas adrese beidzas ar 6667.html, bet Weidian adresē ir itemID=7632511460. Importējamās preces numurs ir tirdzniecības vietnes ID."
        ],
        [
          "Atveriet preci OrientDig",
          "Ielīmējiet pilno pārdevēja adresi OrientDig meklētājā. Weidian tiešā adrese izmanto /product/?shop_type=weidian&id=7632511460. Ja īsā saite slēpj ID, atveriet to un salīdziniet gala adresi ar importēto ierakstu."
        ],
        [
          "Pārbaudiet pirms pievienošanas grozam",
          "Salīdziniet pārdevēju, preces nosaukumu, attēlus un variantu. Pārveidotājs var importēt derīgu ID arī pēc tam, kad pārdevējs mainījis ierakstu. Ja tiešā saite vairs nedarbojas, mēģiniet lietot pilno pārdevēja saiti. Pirkumu izvēlieties pēc aktuālajiem pasūtījuma datiem."
        ]
      ],
      "spreadsheet": [
        "Kā OrientDig katalogā atlasīt piemērotākās preces",
        "Katalogs, preču atlase un pārdevēju salīdzināšana",
        [
          "Sāciet ar īsu meklēšanas frāzi",
          "CNFansSP meklējiet ar vienkāršu preces nosaukumu; ja rezultāti pārāk plaši, atveriet kategoriju. Apskatiet divus vai trīs ticamus piedāvājumus, nesarindojot visu pēc pirmās redzamās cenas. Sarakstā saglabājiet sākotnējās tirdzniecības vietņu saites."
        ],
        [
          "Pierakstiet salīdzināmus datus",
          "Katram piedāvājumam pierakstiet pārdevēju, vietnes ID, variantu, pārbaudes datumu, pārdevēja cenu un izmēru pamatojumu. Zemāka sākumcena var attiekties uz citu variantu. Precīzo izmēru vai komplektāciju pārbaudiet aktuālajā aģenta lapā."
        ],
        [
          "Izvēlieties no saraksta un pasūtiet",
          "Kad gatavojaties pasūtīt, pārskatiet saites un izņemiet nederīgās vai ierakstus ar mainītiem variantiem. Izvēlēto piedāvājumu atveriet OrientDig un pārbaudiet importēto preci pirms pievienošanas grozam. Saglabājiet oriģinālo saiti turpmākai uzziņai."
        ]
      ],
      "first-order": [
        "Kā veikt pirmo pasūtījumu OrientDig",
        "Reģistrācija, grozs un pirmais pasūtījums",
        [
          "Sagatavojiet oriģinālo saiti",
          "Sāciet OrientDig reģistrācijas lapā. Pirms pirkuma formas atvēršanas sagatavojiet pilno tirdzniecības vietnes adresi un vēlamo izmēru vai krāsu. Importējiet saiti un pārbaudiet, vai redzamais pārdevējs un ieraksts sakrīt ar katalogā redzēto."
        ],
        [
          "Pārskatiet pirmo maksājumu",
          "Izvēlieties precīzu variantu un daudzumu, pārskatiet preces un vietējās piegādes maksu. Saglabājiet pasūtījuma numuru un izvēlēto variantu. Ja ir tikai piezīmju lauks, lietojiet pārdevēja formulējumu un lūdziet precizējumu, ja forma nav skaidra."
        ],
        [
          "Pārbaudiet sūtījumu atsevišķi",
          "Kad prece nonāk noliktavā, apskatiet tās foto pirms pievienošanas pakai. Noformējot sūtījumu, pārbaudiet iepakojumu, galamērķi un piegādes variantus. Sūtījuma numuru glabājiet atsevišķi no preces pasūtījuma numura."
        ]
      ],
      "size-chart": [
        "OrientDig izmēri: kā lasīt pārdevēja tabulu pirms pasūtīšanas",
        "Izmēru tabula un varianta izvēle",
        [
          "Izmēriet sev piederošu apģērbu",
          "Izklājiet līdzīgu apģērbu līdzeni un izmēriet pārdevēja tabulā norādītos punktus. Augšdaļai atzīmējiet krūšu platumu, plecu platumu un garumu. Ja tabula rāda pilnu apkārtmēru, salīdziniet ar divkāršu platumu, ja apģērba piegriezums to ļauj."
        ],
        [
          "Salīdziniet konkrēto variantu",
          "Izmantojiet pārdevēja tabulu un pārbaudiet, vai dažādām krāsām vai modeļiem nav citu tabulu. Viens un tas pats burta izmērs dažādiem pārdevējiem var atšķirties. Izvēlieties vēlamā pieguluma izmērus un saglabājiet tabulu ar datumu."
        ],
        [
          "Precizējiet neskaidru tabulu",
          "Pirms pirkuma lūdziet aģentam apstiprināt mērvienību un mērīšanas punktus. Kad prece nonāk noliktavā, būtisku izmēru var pārbaudīt foto, ja šis pakalpojums ir pieejams. Norādiet gala punktus un palūdziet apģērbu izklāt līdzeni."
        ]
      ],
      "tracking": [
        "OrientDig izsekošana: preces pasūtījums un tā sūtījums",
        "Noliktavas statuss un sūtījumu izsekošana",
        [
          "Nosakiet, kuru pārvadājuma posmu meklējat",
          "Pārdevējs vispirms nosūta preci uz noliktavu. Vēlāk starptautiskais pārvadātājs saņem atsevišķu paku. Pirmo posmu pārbaudiet preces pasūtījumā, starptautisko – sūtījuma skatā. Gaidot vairākas preces, pierakstiet abas atsauces."
        ],
        [
          "Izlasiet jaunāko notikumu",
          "Izsekošanā atšķiriet etiķetes izveidi, pārvadātāja pieņemšanu un kustību. Ievadiet starptautisko numuru pie pakas norādītajā pārvadātāja lapā un pārbaudiet jaunākā notikuma laiku un aprakstu."
        ],
        [
          "Uzdodiet precīzu jautājumu",
          "Ja statuss kavējas salīdzinājumā ar norādīto pakalpojumu, pievienojiet pasūtījuma vai pakas numuru, pēdējo skenējumu ar datumu un galamērķi. Apvienotai pakai norādiet, vai jautājums ir par trūkstošu preci noliktavā vai jau izsūtīto paku."
        ]
      ],
      "returns": [
        "OrientDig preču atgriešana: ko sagatavot pirms sazināšanās",
        "Atgriešana, atmaksa un noliktavas pierādījumi",
        [
          "Atveriet attiecīgo pasūtījumu",
          "Pārbaudiet, vai prece vēl ir noliktavā un pasūtījumā tiek piedāvāta atgriešana vai apmaiņa. Iespējas ietekmē pārdevēja noteikumi un pasūtījuma posms. Kamēr jautājums nav atrisināts, nepievienojiet preci nosūtāmai pakai."
        ],
        [
          "Sagādājiet noderīgus pierādījumus",
          "Saglabājiet pasūtīto variantu, pārdevēja ieraksta atsauci, pasūtījuma numuru un divus vai trīs problēmu rādošus attēlus. Aprakstiet neatbilstību, piemēram, melnas preces vietā atnāca zila. Ja etiķete nav skaidri redzama, vispirms lūdziet citu foto."
        ],
        [
          "Noskaidrojiet nosacījumus ar aģentu",
          "Pasakiet, vai vēlaties apmaiņu vai atmaksu. Pajautājiet par termiņiem un atpakaļsūtīšanas maksu, saglabājiet atbildi un vērojiet statusu. Ja paka jau izsūtīta starptautiski, izmantojiet šim sūtījumam piedāvāto atbalstu."
        ]
      ],
      "warehouse": [
        "OrientDig noliktava: kā apvienot pasūtījumus, nepārsniedzot termiņus",
        "Glabāšana, noliktava un sūtījumu apvienošana",
        [
          "Izveidojiet sūtījuma pārbaudes sarakstu",
          "Pierakstiet katra pasūtījuma numuru, saņemšanas datumu, parādīto glabāšanas termiņu un QC statusu. Agrāk atnākušai precei pārbaudiet atlikušo glabāšanas laiku, pirms gaidāt pēdējo pārdevēju. Vadieties pēc pasūtījumā redzamā termiņa."
        ],
        [
          "Izlemiet, ko var sūtīt kopā",
          "Apvienojiet apstiprinātas preces, kuras var sūtīt pa vienu maršrutu. Preces veids vai iepakojums var mainīt piegādes iespējas. Ja vienai nepieciešama papildu pārbaude, salīdziniet gatavo preču nosūtīšanu tagad ar gaidīšanu uz pilnībā apvienotu paku."
        ],
        [
          "Pārbaudiet iepakoto sūtījumu",
          "Salīdziniet vienību skaitu ar sarakstu. Pirms maksāšanas pārbaudiet adresi, svaru, izmērus un papildu iepakojumu. Pierakstiet pakas numuru un tajā iekļautos pasūtījumu numurus izsekošanai."
        ]
      ],
      "fees": [
        "OrientDig maksas: preces cena un piegādes izmaksas",
        "Pakalpojumu maksas, vietējie pārvadājumi un kopējās izmaksas",
        [
          "Reģistrējiet izmaksas pa posmiem",
          "Preces pasūtīšanas brīdī pierakstiet varianta cenu un norādītās vietējās piegādes vai pakalpojumu maksas. Noformējot sūtījumu, pierakstiet starptautiskās pārvadāšanas cenu un izvēlēto iepakojumu vai apdrošināšanu. Katrai summai atzīmējiet datumu un valūtu."
        ],
        [
          "Salīdziniet divus piedāvājumus vienādi",
          "Ja viena prece maksā 80 ar vietējo piegādi par 15, bet otra 92 ar piegādi par 4, sākotnējās summas ir 95 un 96 vienā valūtā. Starptautiskie piedāvājumi pēc iepakošanas var mainīties. Salīdziniet variantu, kuru plānojat pasūtīt, ar līdzvērtīgu pārvadājuma pakalpojumu."
        ],
        [
          "Saskaņojiet gala maksājumu",
          "Apmaksas ekrānā pārbaudiet summā iekļautās izmaksas. Ja maksājot ar karti tiek konvertēta valūta, atsevišķi pārbaudiet kartes izdevēja norādīto summu. Nezināmās galamērķa nodevas budžetā atstājiet atsevišķi."
        ]
      ]
    }
  },
  "et": {
    "faq": {
      "where-to-start": [
        "Kuidas OrientDigi kataloogi kasutama hakata?",
        "Otsige toote märksõna järgi või avage kategooria. Võrrelge mõnda CNFansSP kirjet ja avage soovitud toote müüjalink."
      ],
      "search": [
        "Kuidas toodet otsida?",
        "Otsinguväli saadab märksõna CNFansSP-sse. Kui täpne tootenimi annab vähe tulemusi, proovige kategooria märksõna, näiteks Jersey."
      ],
      "photos": [
        "Kust pärinevad kataloogi fotod ja hinnad?",
        "Eelvaade loeb need CNFansSP-st. Valitud variandi hind ja ostuga seotud tasud kuvatakse OrientDigis."
      ],
      "categories": [
        "Kuhu kategoorialingid viivad?",
        "Iga kategooria avab vastava CNFansSP lehe. Tootekaart avab selle toote andmed CNFansSP-s."
      ],
      "ids": [
        "Kas 6667 ja 7632511460 on sama ID?",
        "6667 tähistab CNFansSP kataloogilehte. Seotud Weidiani kuulutuse toote ID on 7632511460."
      ],
      "short-links": [
        "Mida teha lühikese müügilingiga?",
        "Avage lühilink, et leida müüja täielik aadress. Kleepige aadress OrientDigi ja võrrelge imporditud kuulutust müüja lehega."
      ],
      "register": [
        "Kus OrientDigi kasutajaks registreeruda?",
        "Registreerimisnupp avab OrientDigi ametliku registreerimislehe. Seal saab hallata tellimuste ja pakkide ajalugu."
      ],
      "marketplaces": [
        "Millistelt müügiplatvormidelt tooteid importida saab?",
        "OrientDig toetab muu hulgas Weidiani, Taobaod ja 1688. Importige müüja algne aadress ja kontrollige tulemust."
      ],
      "dead-link": [
        "Mida teha, kui OrientDigi tootelink enam ei tööta?",
        "Proovige importida müüja algne link. Kui müüja leht on eemaldatud, otsige teine kuulutus ning kontrollige enne tellimist müüjat ja varianti."
      ],
      "variant": [
        "Kuidas valida varianti?",
        "Võrrelge müüja variandi nimetust ja suurustabelit imporditud kuulutuse rippmenüüga. Kontrollige valikut uuesti ostukorvis."
      ],
      "size": [
        "Kuidas suurustabeleid võrrelda?",
        "Mõõtke endale kuuluvat sarnast rõivaeset samade mõõtepunktide ja ühikutega. Kasutage valitud müüjavariandi täpset tabelit."
      ],
      "order-charge": [
        "Mida enne toote eest tasumist kontrollida?",
        "Kontrollige müüjat, varianti, kogust, toote hinda ja tellimusel näidatud müüjalt lattu saatmise tasu."
      ],
      "qc": [
        "Mis on OrientDigi QC-fotod?",
        "Need on laos tehtud kvaliteedikontrolli fotod. Kontrollige oma tellimuse galeriist värvi, silte ja nähtavat seisukorda."
      ],
      "extra-photo": [
        "Mida teha, kui QC-foto on ebaselge?",
        "Paluge kindlast kohast lähivõtet või mõõtmisfotot, millel mõlemad mõõtepunktid on näha. Lisage tellimuse number ja nimetage ebaselge foto."
      ],
      "compare-quotes": [
        "Kuidas saatmispakkumisi võrrelda?",
        "Kasutage sama sihtkohta, paki kaalu, mõõtmeid ja pakendivalikuid. Võrrelge hinna kõrval ka jälgimist ja kindlustuskaitset."
      ],
      "volume": [
        "Miks võivad paki mõõtmed hinda mõjutada?",
        "Vedaja võib mahuka paki puhul kasutada mahukaalu. Võrrelge igal marsruudil arvestuslikku kaalu ja paki tegelikke mõõtmeid."
      ],
      "combine": [
        "Kas mitu tellimust saab ühte pakki koondada?",
        "Kontrollige, kas need on jõudnud lattu ja saavad kasutada sama marsruuti. Vaadake enne maksmist üle pakitud esemete arv."
      ],
      "storage": [
        "Kus vaadata hoiustamistähtaega?",
        "Teiste tellimuste saabumist oodates järgige konkreetse laotoote juures kuvatavat hoiustamise lõppkuupäeva."
      ],
      "track": [
        "Millist jälgimisnumbrit kasutada?",
        "Müüjalt lattu saatmiseks kasutage toote tellimuse viidet, rahvusvahelise saadetise puhul paki jälgimisnumbrit."
      ],
      "label": [
        "Mida tähendab saatesildi loomine?",
        "See näitab, et silt on loodud. Paki edasise käigu kohta otsige vedaja vastuvõtu- või hilisemat liikumiskannet."
      ],
      "return": [
        "Mida lisada tagastustaotlusele?",
        "Saatke tellimuse number, tellitud variant, selged tõendid ja soovitud lahendus. Paluge vahendajal kinnitada tingimused ning tagasisaatmise tasu."
      ],
      "refund": [
        "Millal küsida raha tagasimakset?",
        "Kui märkate kvaliteedikontrollis erinevust, uurige tellimuse võimalusi kohe, kui toode on veel laos ja pakki lisamata."
      ],
      "total": [
        "Millest koosneb kättesaamise kogukulu?",
        "Märkige üles toote hind, riigisisene ja rahvusvaheline saatmine ning valikulised tasud. Arvestage sihtkohas rakenduvad tasud eraldi."
      ],
      "split": [
        "Millal jagada tooted eri pakkidesse?",
        "Võrrelge marsruute, hoiustamistähtaegu ja pakkumisi. Jagamisest võib abi olla, kui üks ese hilineb või sellele kehtivad teistsugused veopiirangud."
      ]
    },
    "guides": {
      "shipping-calculator": [
        "OrientDigi saatmiskalkulaator: kahe pakipakkumise võrdlus",
        "Saatmiskulu hinnang, paki mõõtmed ja kättesaamise kogukulu",
        [
          "Küsige pakkumisi samale pakile",
          "Sisestage igal marsruudil sama sihtkoht ja pakitud kaal. Lisage ka mõõtmed, kui ladu need teatab. Mahukaalu korral võib esialgu soodsam marsruut pärast pakkimist kallimaks osutuda. Märkige üles summa ja valuuta."
        ],
        [
          "Võrrelge näite järgi",
          "Oletame, et hinnad on samas valuutas 24 ja 30. Esimene ei sisalda lisapakendit, teises on pakend hinnaga 4. Lisage esimesele sama pakend ning võrrelge 28 ja 30. Kontrollige, kas kindlustus, jälgimine ja tarnetingimused on samad. Arvud on vaid näitlikud."
        ],
        [
          "Kontrollige enne maksmist uuesti",
          "Liitke toodete hind, müüjalt lattu saatmine, vedaja hind ja muud tuvastatavad tasud. Kui muudate aadressi, eemaldate karbi või ühendate tooteid, arvutage mõlemad hinnad uuesti. Tegelik vahendaja tasu selgub paki viimasel kuval."
        ]
      ],
      "qc-photos": [
        "OrientDigi QC-fotod: lao kvaliteedikontrolli nimekiri",
        "Kvaliteedikontrolli fotod, mõõtmised ja laokontroll",
        [
          "Alustage tellitud variandist",
          "Enne galerii vaatamist pange tellimuselt kirja suurus, värv ja kogus. Teise ostja foto näitab, kuidas müüja eset esitleb, kuid otsus puudutab teie tellimusele lisatud fotodel kujutatud eset."
        ],
        [
          "Vaadake fotod järjest läbi",
          "Kontrollige üldpildilt kogust ja värvi, lähivõtetelt õmblusi, kinniseid, silte ja kahjustusi. Kui suurus loeb, paluge fotot, millel mõõdulint kulgeb sirgelt täpse mõõtekoha kohal ja mõlemad otsad on näha. Spordisärgi rinnalaiusel ja pikkusel on eri mõõtepunktid, seega nimetage need eraldi."
        ],
        [
          "Otsustage tõendite alusel",
          "Salvestage tellimuse number ja märkige koht, mida vahendaja peaks kontrollima. Helgi või voldi korral paluge esmalt teise nurga alt fotot. Kui erinevus kinnitub, teatage sellest, kui toode on veel laos, ja vaadake tellimuse lahendusvõimalusi."
        ]
      ],
      "product-link": [
        "OrientDigi tootelingid: Weidiani aadressi turvaline teisendamine",
        "Linkide teisendamine, poe tüüp ja toote ID",
        [
          "Lugege algset aadressi",
          "Avage müüja link ning leidke platvorm ja tootenumber. CNFansSP toote Jersey-60 kataloogileht lõpeb aadressiga 6667.html, Weidiani aadressis on itemID=7632511460. Vahendaja impordib toote platvormi tootenumbri järgi."
        ],
        [
          "Avage toode OrientDigis",
          "Kleepige müüja algne täisaadress OrientDigi otsingusse. Otselink Weidiani tootele kasutab aadressi /product/?shop_type=weidian&id=7632511460. Kui lühilink peidab toote ID, avage see ja võrrelge lõplikku aadressi impordi tulemusega."
        ],
        [
          "Kontrollige enne korvi lisamist uuesti",
          "Võrrelge müüjat, tootenime, pilte ja konkreetset varianti. Teisendaja võib edastada kehtiva ID ka siis, kui müüja on kuulutust muutnud. Kui otselink ei lae, proovige uuesti müüja täislingiga. Otsustage praeguste müüja- ja variandiandmete järgi."
        ]
      ],
      "spreadsheet": [
        "Kuidas OrientDigi kataloogis sobivad tooted välja valida",
        "Kataloog, toodete valik ja müüjate võrdlus",
        [
          "Alustage lihtsast otsingust",
          "Otsige CNFansSP-st üldise tootenime järgi. Liiga laia tulemuse korral proovige kategoorialehte. Esimese nähtava hinna järgi järjestamise asemel avage kaks või kolm sobivat kuulutust ja säilitage nende algsed müügilingid."
        ],
        [
          "Pidage võrreldavaid märkmeid",
          "Pange iga kandidaadi kohta kirja müüja, platvormi ID, variant, kontrollimise kuupäev, müüja hind ja suuruse andmed. Odavam alghind võib viidata teisele variandile. Võrrelge iga variandi täpset suurust või komplekti vahendaja ajakohasel lehel."
        ],
        [
          "Valige nimekirjast ja tellige",
          "Tellimise eel avage müüjalingid uuesti. Eemaldage katkised aadressid ja muutunud variandid. Avage valitud kuulutus OrientDigis ja võrrelge imporditud toodet enne korvi lisamist. Säilitage algne link, et hiljem tellimuse päritolu leida."
        ]
      ],
      "first-order": [
        "Kuidas teha esimene tellimus OrientDigis",
        "Registreerimine, ostukorv ja esimene tellimus",
        [
          "Pange algne link valmis",
          "Alustage OrientDigi registreerimislehel. Enne ostuvormi avamist hoidke käepärast algne täisaadress ja soovitud suurus või värv. Pärast linki importimist kontrollige, et kuvatud müüja ja kuulutus vastavad kataloogis vaadatule."
        ],
        [
          "Vaadake esimene makse üle",
          "Valige täpne variant ja kogus ning kontrollige toote ja riigisisese tarne tasusid. Salvestage tellimuse number ja valitud variant. Kui on ainult märkuseväli, kasutage müüja sõnastust. Ebaselge vormi puhul paluge täpsustust."
        ],
        [
          "Vaadake pakk eraldi üle",
          "Kontrollige lattu jõudnud eseme fotosid enne pakki lisamist. Paki esitamisel vaadake üle pakend, sihtkoht ja tarneviisid. Hoidke paki number toote tellimuse numbrist eraldi."
        ]
      ],
      "size-chart": [
        "OrientDigi suurused: kuidas müüja suurustabelit enne ostmist lugeda",
        "Suurustabel ja variandi valimine",
        [
          "Mõõtke kodus olevat rõivaeset",
          "Asetage sarnane rõivas tasasele pinnale ja mõõtke müüja tabelis näidatud punktide järgi. Ülaosal mõõtke rinnalaiust, õlgade laiust ja pikkust. Kui tabelis on ümbermõõt, võrrelge seda kahekordse tasapinnal mõõdetud laiusega, kui rõiva lõige seda lubab."
        ],
        [
          "Võrrelge just valitud varianti",
          "Kasutage müüja tabelit ja vaadake, kas värvidel või mudelitel on eri tabelid. Sama suurusetäht võib eri müüjatel tähendada eri mõõte. Valige sobiva istuvuse järgi ja salvestage tabel koos kuupäevaga."
        ],
        [
          "Täpsustage ebaselget tabelit",
          "Paluge vahendajal enne ostu kinnitada mõõtühik ja mõõtepunktid. Laos tehtud mõõtefoto aitab tähtsat mõõtu kontrollida, kui teenus on tellimusel olemas. Paluge näidata mõõte alg- ja lõpp-punkte ning asetada rõivas tasasele pinnale."
        ]
      ],
      "tracking": [
        "OrientDigi jälgimine: toote tellimuse ja paki jälgimine",
        "Laoolek ja paki jälgimine",
        [
          "Tehke kindlaks, millist veolõiku jälgite",
          "Müüja saadab kauba esmalt lattu. Rahvusvaheline vedaja saab hiljem eraldi paki. Müüjalt lattu liikumist vaadake toote tellimuse kuvalt ja rahvusvahelist vedu paki kuvalt. Mitut toodet oodates pange kirja mõlemad viited."
        ],
        [
          "Lugege viimast kirjet",
          "Vaadake, kas kuval on sildi loomine, vedaja vastuvõtt või liikumine. Need on eri etapid. Sisestage rahvusvaheline pakinumber pakiga seotud vedaja lehele ja võrrelge uusima sündmuse aega ning kirjeldust."
        ],
        [
          "Esitage täpne küsimus",
          "Kui olek hilineb võrreldes tellimusel märgitud teenusega, lisage tellimuse või paki number, viimase kande sisu ja kuupäev ning sihtkoht. Koondpaki puhul täpsustage, kas küsimus on puuduva laotoote või juba teele saadetud paki kohta."
        ]
      ],
      "returns": [
        "OrientDigi tagastused: mida vahendaja poole pöördumiseks valmis panna",
        "Tagastused, tagasimaksed ja laost saadud tõendid",
        [
          "Avage konkreetne tellimus",
          "Kontrollige, kas toode on veel laos ja tellimuse vaade pakub tagastamist või vahetamist. Võimalused sõltuvad müüja tingimustest ja tellimuse etapist. Jätke lahendamata probleemiga toode väljuvast pakist välja."
        ],
        [
          "Koguge sobivad tõendid",
          "Salvestage tellitud variant, müüjakuulutuse viide, tellimuse number ja kaks-kolm probleemi näitavat fotot. Kirjeldage erinevust, näiteks tellitud musta toote asemel saabus sinine. Ebaselge sildi korral küsige esmalt uut pilti."
        ],
        [
          "Kinnitage vahendajaga tingimused",
          "Öelge, kas soovite asendust või raha tagasi, ning küsige tähtaegade ja tagastuskulu kohta. Säilitage vastus ja jälgige olekut. Kui pakk on juba välismaale saadetud, kasutage selle paki abivõimalusi."
        ]
      ],
      "warehouse": [
        "OrientDigi laos hoiustamine: ühendage tellimused enne tähtaega",
        "Hoiustamine, ladu ja pakkide koondamine",
        [
          "Koostage paki kontrollnimekiri",
          "Pange kirja iga tellimuse number, lattu saabumise kuupäev, nähtav hoiustamistähtaeg ja QC olek. Varem saabunud tootel kontrollige järelejäänud aega enne viimase müüja ootamist. Kasutage tellimuse kuval olevat lõppkuupäeva."
        ],
        [
          "Otsustage, mida koos saata",
          "Rühmitage vastu võetud esemed, mis saavad liikuda samal marsruudil. Erinev tooteliik või pakend võib tarneviise muuta. Kui üks ese vajab veel kontrolli, võrrelge valmis esemete kohe saatmist ja ühe koondpaki ootamist."
        ],
        [
          "Kontrollige pakitud saadetist",
          "Võrrelge pakitud esemete arvu nimekirjaga. Kontrollige enne makset aadressi, kaalu, mõõtmeid ja valitud pakendit. Pange kirja paki number ning tellimused, mis selle sisse läksid, et jälgimispäring jõuaks õige saadetiseni."
        ]
      ],
      "fees": [
        "OrientDigi tasud: toote hind ja tarnetasud",
        "Teenustasud, riigisisene vedu ja kogukulu",
        [
          "Pange kulud kirja etappide kaupa",
          "Toote etapis kirjutage üles variandi hind, müüjalt lattu saatmise kulu ja näidatud teenustasu. Paki esitamisel märkige rahvusvaheline veohind ning valitud pakend või kindlustus. Lisage summadele kuupäevad ja valuutad."
        ],
        [
          "Võrrelge kaht kuulutust samadel alustel",
          "Kui üks toode maksab 80 ja kohalik tarne 15, teine aga 92 ja 4, on algsummad samas valuutas 95 ja 96. Rahvusvahelised hinnad võivad pakkimise järel erineda. Võrrelge soovitud varianti samaväärse veoteenusega."
        ],
        [
          "Kontrollige viimast maksekuva",
          "Vaadake ostu vormistamisel, millised kulud on summas sees. Kaardimakse valuutavahetuse puhul vaadake eraldi, mida kaardipakkuja näitab. Esialgu teadmata sihtkoha tasud hoidke eelarves eraldi real."
        ]
      ]
    }
  },
  "ga": {
    "faq": {
      "where-to-start": [
        "Conas a thosaím ar chatalóg OrientDig a úsáid?",
        "Cuardaigh táirge nó oscail catagóir. Cuir cúpla toradh ó CNFansSP i gcomparáid agus oscail nasc an díoltóra don táirge atá uait."
      ],
      "search": [
        "Conas a chuardaím táirge?",
        "Seolann an réimse cuardaigh d’eochairfhocal chuig CNFansSP. Bain triail as ainm catagóire ar nós Jersey mura bhfaigheann tú mórán torthaí ón ainm cruinn."
      ],
      "photos": [
        "Cá bhfaightear grianghraif agus praghsanna na catalóige?",
        "Léitear ó CNFansSP iad sa réamhamharc. Feicfidh tú praghas an leagain roghnaithe agus na táillí íocaíochta ar OrientDig."
      ],
      "categories": [
        "Cá dtéim nuair a osclaím nasc catagóire?",
        "Osclaíonn gach catagóir an leathanach cuí ar CNFansSP. Osclaíonn cárta táirge leathanach mionsonraí an táirge ansin."
      ],
      "ids": [
        "An ionann 6667 agus 7632511460?",
        "Aithníonn 6667 leathanach catalóige CNFansSP. Is é 7632511460 aitheantas an táirge chomhfhreagraigh ar Weidian."
      ],
      "short-links": [
        "Conas a úsáidim nasc giorraithe ó ionad margaidh?",
        "Oscail an nasc gearr chun seoladh iomlán an díoltóra a fháil. Greamaigh an seoladh in OrientDig agus cuir an liostú iompórtáilte i gcomparáid leis an leathanach bunaidh."
      ],
      "register": [
        "Cá gcruthaím cuntas OrientDig?",
        "Osclaíonn an cnaipe clárúcháin leathanach oifigiúil OrientDig. Is ann a bhainistíonn tú stair d’orduithe agus do bheartán."
      ],
      "marketplaces": [
        "Cé na hionaid mhargaidh ar féidir liom iompórtáil uathu?",
        "Tá Weidian, Taobao agus 1688 ar liosta na n-ionad margaidh a dtacaíonn OrientDig leo. Iompórtáil nasc bunaidh an díoltóra agus seiceáil an toradh."
      ],
      "dead-link": [
        "Cad a dhéanfaidh mé má stopann nasc táirge OrientDig ag obair?",
        "Bain triail as nasc bunaidh an díoltóra a iompórtáil. Má tá leathanach an díoltóra imithe, aimsigh liostú eile agus seiceáil an díoltóir agus an leagan sula n-ordaíonn tú."
      ],
      "variant": [
        "Conas a roghnaím leagan den táirge?",
        "Cuir ainm na rogha agus tábla méideanna an díoltóra i gcomparáid leis an roghchlár sa liostú iompórtáilte. Seiceáil an rogha arís sa chiseán."
      ],
      "size": [
        "Conas a chuirim táblaí méideanna i gcomparáid?",
        "Tomhais ball éadaigh den chineál céanna atá agat. Úsáid na pointí tomhais agus na haonaid chéanna, agus seiceáil tábla an leagain bheacht."
      ],
      "order-charge": [
        "Cad ba cheart a sheiceáil sula n-íocaim as táirge?",
        "Seiceáil an díoltóir, an leagan, an chainníocht, an praghas agus aon táille seachadta ón díoltóir chuig an stóras a léirítear ar an ordú."
      ],
      "qc": [
        "Cad iad grianghraif rialaithe cáilíochta OrientDig?",
        "Is grianghraif ó chigireacht sa stóras iad. Úsáid gailearaí d’ordaithe féin chun an dath, na lipéid agus riocht infheicthe an táirge a sheiceáil."
      ],
      "extra-photo": [
        "Cad a dhéanfaidh mé mura bhfuil grianghraf cigireachta soiléir?",
        "Iarr garghrianghraf de chuid ar leith nó grianghraf a léiríonn dhá cheann an tomhais. Luaigh uimhir an ordaithe agus an grianghraf atá doiléir."
      ],
      "compare-quotes": [
        "Conas a chuirim meastacháin loingseoireachta i gcomparáid?",
        "Úsáid an ceann scríbe, meáchan agus toisí an bheartáin phacáilte, agus na roghanna pacáistithe céanna i ngach cás. Cuir an rianú agus an clúdach i gcomparáid leis an bpraghas."
      ],
      "volume": [
        "Cén fáth a n-athraíonn toisí an bheartáin an costas?",
        "Féadfaidh iompróir meáchan toirtmhéadrach a úsáid do bheartán mór. Cuir an meáchan a úsáidtear don táille agus na toisí iarbhír i gcomparáid do gach bealach."
      ],
      "combine": [
        "An féidir roinnt orduithe a chur in aon bheartán amháin?",
        "Cinntigh go bhfuil na táirgí tagtha chuig an stóras agus go bhfuil bealach loingseoireachta amháin oiriúnach dóibh. Seiceáil an líon atá pacáilte sula n-íocann tú."
      ],
      "storage": [
        "Cá seiceálaim spriocdháta an stórais?",
        "Féach ar an dáta stórála atá tugtha don táirge áirithe sula gcinneann tú fanacht le horduithe eile."
      ],
      "track": [
        "Cén uimhir rianaithe ba cheart dom a úsáid?",
        "Úsáid tagairt ordú an táirge don turas ón díoltóir go dtí an stóras. Úsáid uimhir rianaithe an bheartáin don turas idirnáisiúnta."
      ],
      "label": [
        "Cad is brí le lipéad a bheith cruthaithe?",
        "Ciallaíonn sé gur gineadh lipéad. Féach an bhfuil glacadh ag an iompróir nó scanadh gluaiseachta níos déanaí sa rianú."
      ],
      "return": [
        "Cad ba cheart dom a sheoladh chun táirge a chur ar ais?",
        "Seol uimhir an ordaithe, an leagan a roghnaigh tú, fianaise shoiléir agus an toradh atá uait. Iarr ar an ngníomhaire na coinníollacha agus costas iompair an earra ar ais a dheimhniú."
      ],
      "refund": [
        "Cathain ar cheart dom ceist a chur faoi aisíocaíocht?",
        "Má fheiceann tú neamhréir sna grianghraif chigireachta, fiafraigh faoi na roghanna fad atá an táirge sa stóras agus sula gcuireann tú i mbeartán é."
      ],
      "total": [
        "Cad atá san áireamh sa chostas iomlán go dtí an ceann scríbe?",
        "Breac síos praghas an táirge roghnaithe, an seachadadh intíre, an loingseoireacht idirnáisiúnta agus táillí roghnacha. Cuir táillí an chinn scríbe san áireamh ar leithligh."
      ],
      "split": [
        "Cathain ar cheart dom táirgí a scaradh idir beartáin?",
        "Cuir na bealaí, spriocdhátaí stórála agus meastacháin i gcomparáid. D’fhéadfadh scaradh a bheith úsáideach má tá táirge amháin mall nó faoi shrianta eile."
      ]
    },
    "guides": {
      "shipping-calculator": [
        "Áireamhán loingseoireachta OrientDig chun dhá mheastachán a chur i gcomparáid",
        "Meastachán loingseoireachta, toisí an bheartáin agus costas iomlán",
        [
          "Faigh meastacháin don bheartán céanna",
          "Cuir isteach an ceann scríbe céanna agus meáchan céanna an bheartáin phacáilte do gach bealach. Cuir na toisí leis nuair a thabharfaidh an stóras iad. D’fhéadfadh rogha a bhfuil cuma níos saoire uirthi éirí níos costasaí má ghearrtar táille de réir meáchain toirtmhéadraigh. Breac síos an tsuim agus an t-airgeadra."
        ],
        [
          "Cuir na roghanna i gcomparáid le sampla",
          "Samhlaigh dhá mheastachán, 24 agus 30, san airgeadra céanna. Ní áirítear pacáistiú roghnach sa chéad cheann, ach tá pacáistiú ar fiú 4 é sa dara ceann. Cuir an pacáistiú leis an gcéad rogha chun 28 a chur i gcomparáid le 30. Seiceáil árachas, rianú agus téarmaí seachadta. Is chun an chomparáid a léiriú amháin atá na suimeanna."
        ],
        [
          "Seiceáil arís roimh íoc",
          "Suimigh praghsanna na dtáirgí, seachadadh ón díoltóir go dtí an stóras, meastachán an iompróra agus aon táille ar leith atá ar eolas agat. Má athraíonn tú an seoladh, má bhaineann tú bosca nó má chumascann tú táirgí, faigh an dá mheastachán arís. Deimhnigh an táille iarbhír ar scáileán deiridh an bheartáin."
        ]
      ],
      "qc-photos": [
        "Grianghraif OrientDig agus seicliosta don chigireacht sa stóras",
        "Grianghraif rialaithe cáilíochta, tomhais agus cigireacht sa stóras",
        [
          "Tosaigh leis an leagan a d’ordaigh tú",
          "Féach ar mhionsonraí an ordaithe agus breac síos an méid, an dath agus an chainníocht roimh an ngailearaí a oscailt. Léiríonn grianghraif ceannaitheoirí eile cur i láthair an díoltóra. Is iad grianghraif d’ordaithe féin a léiríonn an táirge atá tú ag meas."
        ],
        [
          "Féach ar na híomhánna in ord",
          "Úsáid an pictiúr iomlán chun an líon agus an dath a sheiceáil. Féach ar uaim, dúntóirí, lipéid agus damáiste sna garghrianghraif. Má tá an méid tábhachtach, iarr téip thomhais atá luite go cothrom idir na pointí beachta agus an dá cheann le feiceáil. Maidir le geansaí, sonraigh leithead an chliabhraigh agus fad an choirp ar leith."
        ],
        [
          "Bunaigh do chinneadh ar an bhfianaise",
          "Sábháil uimhir an ordaithe agus marcáil an chuid atá le scrúdú. Má fhágann frithchaitheamh nó fillteacha an grianghraf doiléir, iarr radharc eile. Má dheimhnítear an neamhréir, cuir an gníomhaire ar an eolas agus an táirge sa stóras fós, agus seiceáil na réitigh atá ar fáil."
        ]
      ],
      "product-link": [
        "Conas nasc Weidian a iompórtáil i gceart chuig OrientDig",
        "Tiontú nasc, cineál ionaid mhargaidh agus aitheantas táirge",
        [
          "Léigh an seoladh bunaidh",
          "Oscail nasc bunaidh an díoltóra agus aimsigh an t-ionad margaidh agus uimhir an táirge. I sampla Jersey-60 ar CNFansSP, críochnaíonn leathanach na catalóige le 6667.html agus tá itemID=7632511460 i nasc Weidian. Aithníonn uimhir an ionaid mhargaidh an táirge atá le hiompórtáil."
        ],
        [
          "Oscail an táirge in OrientDig",
          "Greamaigh seoladh iomlán an díoltóra sa bhosca cuardaigh. Úsáideann nasc díreach Weidian /product/?shop_type=weidian&id=7632511460. Má cheileann nasc gearr aitheantas an táirge, oscail é agus cuir an seoladh deiridh i gcomparáid leis an toradh iompórtáilte."
        ],
        [
          "Seiceáil arís sula gcuireann tú sa chiseán é",
          "Cuir an díoltóir, ainm an táirge, na grianghraif agus an leagan beacht i gcomparáid. Is féidir le tiontaire an t-aitheantas céanna a choinneáil tar éis don díoltóir an liostú a athrú. Mura n-osclaíonn an nasc díreach, bain úsáid as seoladh iomlán an díoltóra. Déan do rogha de réir na sonraí reatha."
        ]
      ],
      "spreadsheet": [
        "Conas gearrliosta táirgí a dhéanamh i gcatalóg OrientDig",
        "Catalóg, roghnú táirgí agus comparáid idir díoltóirí",
        [
          "Tosaigh le cuardach gearr",
          "Cuardaigh focal simplí ar CNFansSP. Má tá na torthaí róleathan, oscail leathanach na catagóire. Scrúdaigh dhá nó trí liostú oiriúnacha agus coinnigh a naisc bhunaidh, seachas an cinneadh a bhunú ar an gcéad phraghas a fheiceann tú."
        ],
        [
          "Coinnigh na sonraí céanna do gach rogha",
          "Breac síos an díoltóir, aitheantas an táirge, an leagan, dáta na seiceála, an praghas agus fianaise don mhéid. D’fhéadfadh bunphraghas níos ísle baint le leagan eile. Cuir an méid nó an leagan beacht ar leathanach reatha an ghníomhaire i gcomparáid i ngach cás."
        ],
        [
          "Déan ordú ón ngearrliosta",
          "Seiceáil naisc na ndíoltóirí arís nuair atá tú réidh chun ordú a dhéanamh. Bain naisc bhriste agus leaganacha a athraíodh. Oscail an liostú roghnaithe in OrientDig agus seiceáil an táirge iompórtáilte sula gcuireann tú sa chiseán é. Coinnigh an nasc bunaidh."
        ]
      ],
      "first-order": [
        "Conas an chéad ordú a dhéanamh ar OrientDig",
        "Clárú, ciseán agus an chéad ordú",
        [
          "Ullmhaigh an nasc bunaidh",
          "Tosaigh ag leathanach clárúcháin OrientDig. Bíodh seoladh iomlán an díoltóra agus an dath nó an méid atá uait réidh agat. Iompórtáil an nasc agus cinntigh go bhfuil an díoltóir agus an liostú céanna le feiceáil is a chonaic tú sa chatalóg."
        ],
        [
          "Athbhreithnigh an chéad íocaíocht",
          "Roghnaigh an leagan beacht agus an chainníocht. Seiceáil táillí an táirge agus an tseachadta intíre. Coinnigh uimhir an ordaithe agus nóta den leagan. Mura bhfuil ach réimse nótaí ann, bain úsáid as foclaíocht an díoltóra agus iarr soiléiriú má bhíonn débhríocht ann."
        ],
        [
          "Seiceáil an beartán ar leithligh",
          "Nuair a thagann an táirge chuig an stóras, féach ar ghrianghraif na cigireachta sula gcuireann tú i mbeartán é. Seiceáil an pacáistiú, an ceann scríbe agus na roghanna loingseoireachta. Coinnigh uimhir an bheartáin agus uimhir an ordaithe ar leithligh."
        ]
      ],
      "size-chart": [
        "Conas tábla méideanna díoltóra a léamh ar OrientDig",
        "Tábla méideanna agus roghnú leagain",
        [
          "Tomhais ball éadaigh atá agat cheana",
          "Leag ball éadaigh den chineál céanna cothrom agus tomhais ag na pointí i dtábla an díoltóra. Do bharr éadaigh, breac síos leithead trasna an chliabhraigh, leithead na nguaillí agus an fad. Má úsáidtear imlíne sa tábla, cuir í i gcomparáid le dhá oiread an leithid chothroim nuair is féidir."
        ],
        [
          "Cuir an rogha bheacht i gcomparáid",
          "Úsáid tábla liostú an díoltóra agus seiceáil an bhfuil táblaí éagsúla ann do dhathanna nó do mhúnlaí éagsúla. Féadfaidh méideanna éagsúla a bheith i gceist leis an litir chéanna ó dhíoltóirí éagsúla. Roghnaigh na toisí a oireann duit agus sábháil cóip dátaithe den tábla."
        ],
        [
          "Iarr míniú ar thábla doiléir",
          "Iarr ar an ngníomhaire na haonaid agus na pointí tomhais a dheimhniú roimh cheannach. Nuair a shroicheann an táirge an stóras, iarr grianghraf tomhais má tá an tseirbhís ar fáil. Sonraigh na pointí agus iarr go leagfar an ball éadaigh cothrom."
        ]
      ],
      "tracking": [
        "Conas ordú agus beartán OrientDig a rianú",
        "Stádas an stórais agus rianú beartán",
        [
          "Aithin an turas atá i gceist",
          "Seolann an díoltóir an táirge chuig an stóras ar dtús. Faigheann an t-iompróir idirnáisiúnta beartán ar leith níos déanaí. Úsáid leathanach an ordaithe chun an chéad chéim a sheiceáil agus leathanach an bheartáin don turas idirnáisiúnta. Breac síos an dá thagairt má tá tú ag fanacht le roinnt táirgí."
        ],
        [
          "Léigh an nuashonrú is déanaí",
          "Seiceáil an bhfuil lipéad cruthaithe, an bhfuil an beartán glactha ag an iompróir nó an bhfuil sé ag gluaiseacht. Is céimeanna éagsúla iad. Cuir uimhir idirnáisiúnta an bheartáin isteach sa nasc a thug an t-iompróir agus cuir am agus cur síos na heachtra is déanaí i gcomparáid."
        ],
        [
          "Cuir ceist shonrach",
          "Má tá an stádas thar an am atá luaite don tseirbhís, seol uimhir an ordaithe nó an bheartáin, dáta agus sonraí an scanta deiridh agus an ceann scríbe. Maidir le beartán comhdhlúite, soiléirigh an táirge atá in easnamh sa stóras nó an beartán seolta atá i gceist."
        ]
      ],
      "returns": [
        "Táirgí a chur ar ais ar OrientDig agus an t-eolas a theastaíonn ón ngníomhaire",
        "Táirgí a chur ar ais, aisíocaíochtaí agus fianaise ón stóras",
        [
          "Oscail an t-ordú ceart",
          "Seiceáil an bhfuil an táirge sa stóras fós agus an bhfuil rogha um chur ar ais nó mhalartú ar scáileán an ordaithe. Braitheann na roghanna ar choinníollacha an díoltóra agus ar stádas an ordaithe. Fág an táirge lasmuigh de bheartán fad atá an fhadhb gan réiteach."
        ],
        [
          "Bailigh fianaise shoiléir",
          "Coinnigh an leagan a d’ordaigh tú, tagairt an liostaithe, uimhir an ordaithe agus dhá nó trí íomhá a léiríonn an fhadhb. Déan cur síos soiléir ar an neamhréir, mar shampla gur tháinig táirge gorm agus gur ordaigh tú ceann dubh. Mura bhfeictear an lipéad go soiléir, iarr grianghraf eile."
        ],
        [
          "Deimhnigh na téarmaí leis an ngníomhaire",
          "Abair an bhfuil táirge ionaid nó aisíocaíocht uait. Fiafraigh faoi spriocdhátaí agus an costas chun an táirge a chur ar ais. Sábháil an freagra agus lean stádas an ordaithe. Má tá an beartán seolta go hidirnáisiúnta cheana, féach ar roghanna tacaíochta an bheartáin."
        ]
      ],
      "warehouse": [
        "Conas orduithe OrientDig a chomhdhlúthú roimh spriocdháta an stórais",
        "Stóráil, stóras agus comhdhlúthú",
        [
          "Déan seicliosta don bheartán",
          "Breac síos uimhir gach ordaithe, dáta teachta, spriocdháta stórála agus stádas na cigireachta. Má tháinig táirge amháin roimh na cinn eile, seiceáil an t-am atá fágtha sula bhfanann tú leis an díoltóir deiridh. Úsáid an dáta éaga ar d’ordú."
        ],
        [
          "Socraigh cé na táirgí is féidir a sheoladh le chéile",
          "Cuir táirgí atá glactha agat le chéile má tá an bealach céanna ar fáil dóibh. Féadfaidh cineál an táirge agus an pacáistiú na roghanna a athrú. Má tá cigireacht eile le déanamh ar tháirge amháin, cuir seoladh na dtáirgí réidh anois i gcomparáid le fanacht le beartán amháin."
        ],
        [
          "Seiceáil an beartán pacáilte",
          "Cuir líon na dtáirgí pacáilte i gcomparáid leis an seicliosta. Deimhnigh an seoladh, an meáchan, na toisí agus aon phacáistiú roghnach roimh íoc. Coinnigh uimhir an bheartáin agus liosta na n-orduithe ann le haghaidh ceisteanna rianaithe."
        ]
      ],
      "fees": [
        "Táillí OrientDig agus praghas an táirge a scaradh ó chostas seachadta",
        "Táillí seirbhíse, iompar intíre agus costas iomlán",
        [
          "Coinnigh taifead ar chostais ag gach céim",
          "Ag céim an táirge, scríobh síos praghas an leagain agus táillí seirbhíse nó iompair chuig an stóras. Nuair a sheolann tú an beartán, breac síos an meastachán idirnáisiúnta, an pacáistiú agus an t-árachas a roghnaíonn tú. Coinnigh an dáta agus an t-airgeadra le gach suim."
        ],
        [
          "Cuir dhá liostú i gcomparáid ar bhonn cothrom",
          "Má chosnaíonn táirge 80 móide 15 ar sheachadadh intíre agus táirge eile 92 móide 4, is iad 95 agus 96 na suimeanna tosaigh san airgeadra céanna. D’fhéadfadh na meastacháin idirnáisiúnta athrú tar éis pacáistithe. Déan comparáid ar bhonn an leagain atá uait agus leibhéal seirbhíse comhchosúil."
        ],
        [
          "Deimhnigh an tsuim ar an scáileán deiridh",
          "Seiceáil an méid atá dlite chun a fháil amach cé na costais atá áirithe. Má íocann tú le cárta agus má thiontaítear an t-airgeadra, seiceáil an méid a thaispeánann eisitheoir an chárta. Coinnigh aon táille anaithnid ag an gceann scríbe ar líne ar leith sa bhuiséad."
        ]
      ]
    }
  },
  "mt": {
    "faq": {
      "where-to-start": [
        "Kif nibda nuża l-katalgu ta’ OrientDig?",
        "Fittex prodott jew iftaħ kategorija, qabbel ftit entrati fuq CNFansSP, imbagħad ara l-link tal-bejjiegħ."
      ],
      "search": [
        "Kif infittex prodott?",
        "It-tfittxija tibgħat il-kelma lil CNFansSP. Jekk ma ssibx l-isem preċiż, ipprova kelma ta’ kategorija bħal Jersey."
      ],
      "photos": [
        "Minn fejn jiġu r-ritratti u l-prezzijiet?",
        "Il-katalgu jaqrahom minn CNFansSP. Iċċekkja l-prezz tal-varjant u l-ħlasijiet f’OrientDig."
      ],
      "categories": [
        "Fejn iwasslu l-kategoriji u l-prodotti?",
        "Kull kategorija tiftaħ il-paġna tagħha fuq CNFansSP; kull prodott jiftaħ id-dettalji tiegħu hemmhekk."
      ],
      "ids": [
        "6667 u 7632511460 huma l-istess numru?",
        "6667 hu n-numru tal-paġna fuq CNFansSP. 7632511460 hu n-numru tal-prodott fuq Weidian."
      ],
      "short-links": [
        "X’nagħmel b’link qasira?",
        "Iftaħha biex issib l-indirizz sħiħ tal-bejjiegħ, daħħlu f’OrientDig u qabbel ir-riżultat mal-paġna oriġinali."
      ],
      "register": [
        "Fejn nirreġistra għal OrientDig?",
        "Il-buttuna tar-reġistrazzjoni tiftaħ is-sit uffiċjali, fejn tista’ tara l-ordnijiet u l-pakketti tiegħek."
      ],
      "marketplaces": [
        "Minn liema swieq nista’ nimporta prodotti?",
        "OrientDig jappoġġja Weidian, Taobao u 1688 fost oħrajn. Daħħal l-indirizz oriġinali u vverifika r-riżultat."
      ],
      "dead-link": [
        "X’nagħmel jekk il-link tal-prodott ma taħdimx?",
        "Erġa’ daħħal il-link oriġinali. Jekk il-paġna tal-bejjiegħ tneħħiet, sib prodott ieħor u vverifika l-bejjiegħ u l-varjant."
      ],
      "variant": [
        "Kif nagħżel il-varjant?",
        "Qabbel l-isem tal-għażla u t-tabella tad-daqs tal-bejjiegħ mal-għażliet f’OrientDig. Iċċekkja mill-ġdid fil-karrettun."
      ],
      "size": [
        "Kif inqabbel it-tabelli tad-daqs?",
        "Kejjel libsa simili li għandek. Qabbel l-istess punti u unitajiet mat-tabella tal-varjant li se tordna."
      ],
      "order-charge": [
        "X’niċċekkja qabel inħallas għall-prodott?",
        "Ivverifika l-bejjiegħ, il-varjant, il-kwantità, il-prezz u l-ispiża tal-kunsinna sal-maħżen."
      ],
      "qc": [
        "X’inhuma r-ritratti QC ta’ OrientDig?",
        "Huma ritratti tal-ispezzjoni fil-maħżen. Ara l-album tal-ordni tiegħek biex tiċċekkja l-kulur, it-tikketti u l-kundizzjoni."
      ],
      "extra-photo": [
        "X’nagħmel jekk ritratt QC ma jkunx ċar?",
        "Semmi n-numru tal-ordni u r-ritratt. Itlob ritratt mill-qrib jew kejl li juri ż-żewġt itruf."
      ],
      "compare-quotes": [
        "Kif inqabbel il-prezzijiet tat-tbaħħir?",
        "Uża l-istess destinazzjoni, piż, qisien u ppakkjar. Qabbel ukoll it-traċċar u l-kopertura."
      ],
      "volume": [
        "Għaliex il-qisien tal-pakkett ibiddlu l-prezz?",
        "Xi trasportaturi jużaw il-piż volumetriku. Qabbel il-piż użat għall-ħlas mal-qisien reali."
      ],
      "combine": [
        "Nista’ ngħaqqad diversi ordnijiet?",
        "Iċċekkja li waslu l-maħżen u jistgħu jużaw l-istess rotta. Qabbel l-għadd ta’ prodotti qabel il-ħlas."
      ],
      "storage": [
        "Fejn nara meta jagħlaq iż-żmien tal-ħażna?",
        "Ara d-data murija għal kull prodott fil-maħżen qabel tistenna prodotti oħra."
      ],
      "track": [
        "Liema numru nuża għat-traċċar?",
        "Uża n-numru tal-ordni għall-vjaġġ sal-maħżen u n-numru tal-pakkett għat-tbaħħir internazzjonali."
      ],
      "label": [
        "Xi tfisser li nħolqot it-tikketta?",
        "Tfisser li t-tikketta nħarġet. Fittex skennjar li juri li t-trasportatur irċieva l-pakkett jew li dan mexa."
      ],
      "return": [
        "X’nibgħat biex nitlob ritorn?",
        "Ibgħat in-numru tal-ordni, il-varjant ordnat, ritratti ċari u r-riżultat mixtieq. Staqsi dwar il-kundizzjonijiet u l-ispejjeż."
      ],
      "refund": [
        "Meta nistaqsi dwar rifużjoni?",
        "Jekk l-ispezzjoni turi differenza, ikkuntattja lill-aġent waqt li l-prodott għadu fil-maħżen u qabel tagħżlu għal pakkett."
      ],
      "total": [
        "X’jidħol fl-ispiża totali?",
        "Żid il-prezz tal-varjant, il-kunsinna domestika, it-tbaħħir internazzjonali u l-għażliet żejda. Żomm l-ispejjeż tad-destinazzjoni separati."
      ],
      "split": [
        "Meta jaqbel naqsam l-ordnijiet f’pakketti differenti?",
        "Qabbel ir-rotot, l-iskadenzi tal-ħażna u l-prezzijiet. Aqsam jekk prodott idum jew ikollu restrizzjonijiet differenti."
      ]
    },
    "guides": {
      "shipping-calculator": [
        "Il-kalkulatur tat-tbaħħir ta’ OrientDig: qabbel żewġ kwotazzjonijiet",
        "Stima, qisien tal-pakkett u spiża totali",
        [
          "Qabbel l-istess pakkett",
          "Daħħal l-istess destinazzjoni u piż għall-ippakkjar. Meta jkollok il-qisien tal-maħżen, daħħalhom ukoll. Il-piż volumetriku jista’ jbiddel liema rotta tiswa inqas. Niżżel l-ammont u l-munita."
        ],
        [
          "Eżempju ta’ paragun",
          "Jekk rotta tiswa 24 u oħra 30, u l-ewwel waħda teħtieġ ippakkjar ta’ 4 li t-tieni diġà jinkludi, qabbel 28 ma’ 30. Ara jekk jinkludux l-istess assigurazzjoni, traċċar u kundizzjonijiet."
        ],
        [
          "Erġa’ ċċekkja qabel tħallas",
          "Żid il-prodotti, il-kunsinna sal-maħżen u l-ħlasijiet l-oħra. Erġa’ kkalkula jekk tibdel l-indirizz, tneħħi kaxxa jew tgħaqqad ordnijiet. Uża l-iskrin finali tal-pakkett għall-ammont attwali."
        ]
      ],
      "qc-photos": [
        "Ritratti QC ta’ OrientDig: lista għall-ispezzjoni fil-maħżen",
        "Ritratti, kejl u spezzjoni",
        [
          "Ibda mill-varjant ordnat",
          "Ara d-daqs, il-kulur u l-kwantità fl-ordni qabel tiftaħ l-album. Ir-ritratti ta’ xerrejja oħra jgħinu biex tifhem il-prodott, filwaqt li l-album tiegħek juri l-oġġett li se jintbagħatlek."
        ],
        [
          "Eżamina r-ritratti fl-ordni",
          "Ibda b’ritratt sħiħ għall-kulur u l-għadd. Ara d-dettalji tal-ħjatat, l-irbit, it-tikketti u l-ħsara. Għall-qisien itlob tejp ċatt biż-żewġt itruf viżibbli. Il-wisa’ tas-sider u t-tul tal-flokk għandhom punti differenti."
        ],
        [
          "Agħżel skont l-evidenza",
          "Żomm in-numru tal-ordni u mmarka l-post li trid tivverifika. Itlob angolu ieħor jekk hemm rifless jew tinja. Iftaħ talba dwar differenza kkonfermata waqt li l-prodott għadu fil-maħżen."
        ]
      ],
      "product-link": [
        "Links ta’ OrientDig: kif timporta prodott minn Weidian",
        "Konverżjoni ta’ link, tip ta’ suq u numru tal-prodott",
        [
          "Aqra l-link oriġinali",
          "Iftaħ il-link tal-bejjiegħ u sib is-suq u n-numru. Għal Jersey-60, il-paġna CNFansSP tispiċċa b’6667.html u l-link ta’ Weidian fih itemID=7632511460. Dan tal-aħħar hu n-numru tal-prodott."
        ],
        [
          "Iftaħ il-prodott f’OrientDig",
          "Daħħal il-link oriġinali fit-tfittxija ta’ OrientDig. Link diretta ta’ Weidian tuża /product/?shop_type=weidian&id=7632511460. Jekk għandek link qasira, iftaħha u ivverifika l-indirizz sħiħ."
        ],
        [
          "Iċċekkja qabel iżżid mal-karrettun",
          "Qabbel il-bejjiegħ, l-isem, ir-ritratti u l-varjant. Bejjiegħ jista’ jibdel paġna bl-istess numru. Jekk il-link diretta ma taħdimx, uża l-indirizz oriġinali sħiħ."
        ]
      ],
      "spreadsheet": [
        "Kif tuża l-katalgu ta’ OrientDig biex tagħżel prodotti",
        "Katalgu, għażliet u paragun bejn bejjiegħa",
        [
          "Ibda bi tfittxija qasira",
          "Fittex tip ta’ prodott fuq CNFansSP. Uża kategorija jekk hemm wisq riżultati. Iftaħ żewġ jew tliet entrati li jaqblu u żomm il-links oriġinali."
        ],
        [
          "Uża l-istess punti ta’ paragun",
          "Irreġistra l-bejjiegħ, in-numru tal-prodott, il-varjant, id-data, il-prezz u l-kejl. Il-prezz inizjali jista’ jirreferi għal għażla oħra. Qabbel il-varjanti li biħsiebek tixtri."
        ],
        [
          "Iċċekkja qabel tordna",
          "Iftaħ mill-ġdid il-links biex tara jekk il-prodott għadux disponibbli jew inbidilx. Qabbel ir-riżultat f’OrientDig qabel iżżid mal-karrettun. Żomm il-link għall-futur."
        ]
      ],
      "first-order": [
        "Kif tagħmel l-ewwel ordni f’OrientDig",
        "Reġistrazzjoni, karrettun u ordni",
        [
          "Ipprepara l-link oriġinali",
          "Irreġistra fuq OrientDig. Żomm il-link tal-bejjiegħ u l-kulur jew id-daqs mixtieq. Wara l-importazzjoni, ivverifika l-bejjiegħ u l-prodott."
        ],
        [
          "Iċċekkja l-ewwel ħlas",
          "Agħżel il-varjant u l-kwantità, u ara l-prezz u l-kunsinna domestika. Żomm in-numru tal-ordni. Jekk hemm biss kaxxa għan-noti, ikteb l-għażla bl-istess kliem tal-bejjiegħ."
        ],
        [
          "Iċċekkja l-pakkett separatament",
          "Ara r-ritratti tal-ispezzjoni qabel iżżid il-prodott mal-pakkett. Iċċekkja l-ippakkjar, l-indirizz u r-rotta. Żomm in-numru tal-pakkett separat minn dak tal-ordni."
        ]
      ],
      "size-chart": [
        "Kif tagħżel id-daqs f’OrientDig: aqra t-tabella tal-bejjiegħ",
        "Tabella tad-daqs u għażla tal-varjant",
        [
          "Kejjel libsa li taqbillek",
          "Qiegħed libsa simili ċatta u kejjel il-punti tat-tabella. Għal flokk ara s-sider, l-ispallejn u t-tul. Jekk it-tabella tuża ċ-ċirkonferenza, qabbel mad-doppju tal-wisa’ fejn jagħmel sens."
        ],
        [
          "Qabbel l-għażla preċiża",
          "Iċċekkja jekk mudelli jew kuluri differenti għandhomx tabelli separati. L-istess ittra tista’ tirrappreżenta qisien differenti. Żomm kopja tat-tabella u d-data tagħha."
        ],
        [
          "Iċċara tabella mhux ċara",
          "Qabel tixtri, staqsi dwar l-unità u l-punti tal-kejl. Fil-maħżen, itlob ritratt tal-kejl jekk disponibbli. It-tejp għandu jkun ċatt u juri ż-żewġt itruf."
        ]
      ],
      "tracking": [
        "Traċċar ta’ OrientDig: segwi l-ordni u l-pakkett",
        "Stat tal-maħżen u traċċar internazzjonali",
        [
          "Identifika l-vjaġġ",
          "Il-bejjiegħ jibgħat il-prodott lejn il-maħżen. Aktar tard trasportatur jieħu l-pakkett internazzjonali. Għall-ewwel vjaġġ uża l-ordni; għat-tieni uża l-paġna tal-pakkett."
        ],
        [
          "Aqra l-aħħar avveniment",
          "Tikketta maħluqa, aċċettazzjoni mit-trasportatur u moviment huma stadji differenti. Iftaħ il-link tat-trasportatur u qabbel il-ħin u l-kliem tal-aħħar skennjar."
        ],
        [
          "Ibgħat mistoqsija preċiża",
          "Jekk għadda l-ħin indikat, agħti n-numru tal-ordni jew tal-pakkett, l-aħħar skennjar u d-destinazzjoni. Għal pakkett magħqud, speċifika jekk qed tistenna prodott jew il-pakkett kollu."
        ]
      ],
      "returns": [
        "Ritorn f’OrientDig: x’għandek tipprepara għall-aġent",
        "Ritorn, rifużjoni u evidenza mill-maħżen",
        [
          "Iftaħ l-ordni preċiża",
          "Ara jekk il-prodott għadux fil-maħżen u jekk hemmx għażla ta’ ritorn jew tibdil. Il-kundizzjonijiet tal-bejjiegħ u l-istadju tal-ordni jistgħu jaffettwaw l-għażliet. Żomm il-prodott barra mill-pakkett sakemm tissolva l-kwistjoni."
        ],
        [
          "Iġbor ir-ritratti u d-dettalji",
          "Żomm il-varjant ordnat, il-link tal-bejjiegħ, in-numru tal-ordni u ftit ritratti ċari. Iddeskrivi d-differenza. Jekk it-tikketta ma tidhirx biżżejjed, itlob ritratt ieħor."
        ],
        [
          "Ikkonferma l-kundizzjonijiet",
          "Għid jekk tridx tibdil jew rifużjoni. Staqsi dwar l-iskadenza u l-ispiża tar-ritorn. Żomm it-tweġiba. Jekk il-pakkett diġà ntbagħat, ara l-għażliet ta’ appoġġ tal-pakkett."
        ]
      ],
      "warehouse": [
        "Ħażna ta’ OrientDig: għaqqad ordnijiet fil-ħin",
        "Maħżen, skadenzi u pakketti magħquda",
        [
          "Agħmel lista",
          "Irreġistra n-numru tal-ordni, id-data tal-wasla, l-iskadenza u l-istat tal-ispezzjoni. Jekk prodott wasal qabel il-bqija, iċċekkja kemm fadallu ħin."
        ],
        [
          "Agħżel x’jista’ jintbagħat flimkien",
          "Għaqqad prodotti li għaddew mill-ispezzjoni u jistgħu jużaw l-istess rotta. It-tip tal-prodott u l-ippakkjar jistgħu jbiddlu r-rotot. Qabbel l-ispiża jekk tibgħat dawk lesti jew tistenna oħrajn."
        ],
        [
          "Qabbel id-dettalji tal-pakkett",
          "Ivverifika n-numru ta’ oġġetti, l-indirizz, il-piż, il-qisien u l-ippakkjar qabel tħallas. Żomm in-numru tal-pakkett flimkien mal-lista tal-ordnijiet."
        ]
      ],
      "fees": [
        "Ħlasijiet ta’ OrientDig: il-prezz tal-prodott u l-kunsinna",
        "Ħlasijiet tas-servizz, kunsinna domestika u spiża totali",
        [
          "Irreġistra l-ispejjeż skont l-istadju",
          "Niżżel il-prezz tal-varjant, il-kunsinna sal-maħżen u s-servizzi murija. Meta tissottometti l-pakkett, żid il-kwotazzjoni internazzjonali u l-ippakkjar jew l-assigurazzjoni magħżula. Żomm il-munita u d-data."
        ],
        [
          "Qabbel żewġ prodotti b’mod ġust",
          "Prezz ta’ 80 u kunsinna ta’ 15 jagħtu 95. Prezz ta’ 92 u kunsinna ta’ 4 jagħtu 96 fl-istess munita. Il-kwotazzjonijiet internazzjonali jistgħu jinbidlu wara l-ippakkjar. Qabbel il-varjanti u s-servizzi ekwivalenti."
        ],
        [
          "Ivverifika l-iskrin finali",
          "Iċċekkja l-ammont fil-ħlas u liema spejjeż jinkludi. Jekk tħallas b’kard u ssir konverżjoni, iċċekkja wkoll dak li juri l-fornitur. Żomm ħlasijiet mhux magħrufa tad-destinazzjoni separati fil-baġit."
        ]
      ]
    }
  },
  "uk": {
    "faq": {
      "where-to-start": [
        "З чого почати роботу з каталогом OrientDig?",
        "Шукайте за назвою товару або відкрийте категорію. Порівняйте кілька позицій CNFansSP і перейдіть до продавця вибраного товару."
      ],
      "search": [
        "Як знайти товар?",
        "Поле пошуку передає запит до CNFansSP. Якщо точна назва дає мало результатів, спробуйте назву категорії, наприклад Jersey."
      ],
      "photos": [
        "Звідки в каталозі фото й ціни?",
        "Дані для попереднього перегляду надходять із CNFansSP. Вартість обраного варіанта й суми до сплати показує OrientDig."
      ],
      "categories": [
        "Куди ведуть посилання на категорії?",
        "Кожна категорія відкриває відповідну сторінку CNFansSP. Картка товару веде на його сторінку з докладною інформацією на CNFansSP."
      ],
      "ids": [
        "Чи 6667 та 7632511460 позначають один і той самий товар?",
        "6667 — номер сторінки каталогу CNFansSP. Ідентифікатор товару в пов’язаному оголошенні Weidian — 7632511460."
      ],
      "short-links": [
        "Що робити зі скороченим посиланням на товар?",
        "Відкрийте його, щоб знайти повну адресу продавця. Вставте адресу в OrientDig і порівняйте імпортоване оголошення зі сторінкою продавця."
      ],
      "register": [
        "Де зареєструватися в OrientDig?",
        "Кнопка реєстрації відкриває офіційну сторінку OrientDig. Там зберігається історія ваших замовлень і посилок."
      ],
      "marketplaces": [
        "З яких майданчиків можна імпортувати товари?",
        "OrientDig підтримує, зокрема, Weidian, Taobao та 1688. Імпортуйте вихідну адресу продавця й перевірте результат."
      ],
      "dead-link": [
        "Що робити, якщо посилання на товар в OrientDig не працює?",
        "Спробуйте імпортувати вихідне посилання продавця. Якщо зникла й сама сторінка продавця, знайдіть інше оголошення та перевірте продавця й варіант перед замовленням."
      ],
      "variant": [
        "Як вибрати варіант товару?",
        "Зіставте назву варіанта й таблицю розмірів продавця з переліком в імпортованому оголошенні. Перевірте вибір ще раз у кошику."
      ],
      "size": [
        "Як порівнювати таблиці розмірів?",
        "Виміряйте схожий одяг, який уже маєте, між тими самими точками й у тих самих одиницях. Перевірте таблицю потрібного варіанта продавця."
      ],
      "order-charge": [
        "Що перевірити перед оплатою товару?",
        "Звірте продавця, варіант, кількість, ціну й вартість доставки від продавця до складу, зазначену в поточному замовленні."
      ],
      "qc": [
        "Що таке фото QC в OrientDig?",
        "Це знімки перевірки якості на складі. Перевірте колір, етикетки й видимий стан товару за галереєю свого замовлення."
      ],
      "extra-photo": [
        "Що робити, якщо фото QC нечітке?",
        "Попросіть крупний план конкретної ділянки або фото заміру з видимими кінцевими точками. Додайте номер замовлення й зазначте, який знімок нечіткий."
      ],
      "compare-quotes": [
        "Як порівняти ціни доставки?",
        "Використовуйте ті самі пункт призначення, вагу й розміри запакованої посилки та варіант пакування. Порівняйте ціни, відстеження й страхове покриття."
      ],
      "volume": [
        "Чому розміри посилки впливають на ціну?",
        "Для габаритної посилки перевізник може застосувати об’ємну вагу. Для кожного маршруту порівняйте вагу, за якою нараховано оплату, з фактичними розмірами пакунка."
      ],
      "combine": [
        "Чи можна об’єднати кілька замовлень в одну посилку?",
        "Перевірте, що всі товари надійшли на склад і для них доступний спільний маршрут. Звірте кількість запакованих одиниць перед оплатою."
      ],
      "storage": [
        "Де перевірити строк зберігання на складі?",
        "Поки чекаєте на інші замовлення, орієнтуйтеся на дату завершення зберігання, зазначену для конкретної одиниці товару."
      ],
      "track": [
        "Який номер використовувати для відстеження?",
        "Для ділянки від продавця до складу використовуйте номер замовлення товару, а для міжнародної доставки — номер відстеження посилки."
      ],
      "label": [
        "Що означає створення транспортної етикетки?",
        "Це повідомлення про створення етикетки. Щоб дізнатися наступний крок, шукайте запис про прийняття вантажу перевізником або подальше переміщення."
      ],
      "return": [
        "Що надіслати для запиту на повернення товару?",
        "Надішліть номер замовлення, обраний варіант, чіткі докази й бажаний результат. Попросіть агента підтвердити умови та вартість повернення."
      ],
      "refund": [
        "Коли варто запитати про повернення грошей?",
        "Виявивши невідповідність під час QC, уточніть варіанти вирішення, поки товар ще на складі й не доданий до посилки."
      ],
      "total": [
        "Що входить у повну вартість отримання товару?",
        "Запишіть ціну обраного товару, доставку країною продавця, міжнародну доставку й додаткові послуги. Збори в країні призначення врахуйте окремо."
      ],
      "split": [
        "Коли варто розділити товари між посилками?",
        "Порівняйте маршрути, строки зберігання й тарифи. Поділ може допомогти, якщо один товар затримується або на нього діють інші обмеження перевізника."
      ]
    },
    "guides": {
      "shipping-calculator": [
        "Калькулятор доставки OrientDig: як порівняти дві пропозиції",
        "Оцінка доставки, розміри посилки й повна вартість отримання",
        [
          "Розраховуйте доставку тієї самої посилки",
          "Для кожного маршруту вводьте однаковий пункт призначення й вагу пакунка. Коли склад повідомить розміри, додайте і їх. Якщо перевізник рахує об’ємну вагу, після пакування попередньо дешевший маршрут може подорожчати. Запишіть суму й валюту."
        ],
        [
          "Розберіть приклад",
          "Припустімо, дві ціни в одній валюті — 24 і 30. Перша не включає додаткове пакування, друга включає пакування вартістю 4. Додайте ті самі 4 до першого варіанта й порівняйте 28 із 30. Потім звірте страхування, відстеження та умови доставки. Цифри наведено лише для прикладу."
        ],
        [
          "Перерахуйте перед оплатою",
          "Складіть ціну товарів, доставку до складу, тариф перевізника й відомі окремі збори. Якщо змінили адресу, прибрали коробку або об’єднали товари, зробіть обидва розрахунки ще раз. Фактичну суму перевірте на фінальній сторінці посилки."
        ]
      ],
      "qc-photos": [
        "Фото QC OrientDig: що перевірити на складі",
        "Фото контролю якості, заміри й перевірка на складі",
        [
          "Почніть із замовленого варіанта",
          "Перед переглядом галереї відкрийте замовлення та запишіть розмір, колір і кількість. Фото іншого покупця показує, як продавець представляє товар, але саме знімки вашого замовлення допомагають оцінити отриманий складом товар."
        ],
        [
          "Огляньте фото по черзі",
          "На загальному фото звірте кількість і колір, а на крупних планах — шви, застібки, етикетки та видимі пошкодження. Якщо важливий розмір, попросіть фото з рівною стрічкою й обома видимими кінцями. Для спортивної футболки ширину в грудях і довжину вимірюють між різними точками, тому зазначайте їх окремо."
        ],
        [
          "Приймайте рішення на підставі доказів",
          "Збережіть номер замовлення й обведіть ділянку, яку агент має перевірити. Якщо заважають відблиски або складки, спочатку попросіть фото з іншого ракурсу. Про підтверджену невідповідність повідомте, поки товар на складі, і перегляньте доступні способи вирішення."
        ]
      ],
      "product-link": [
        "Посилання на товари в OrientDig: безпечне перетворення адреси Weidian",
        "Перетворення посилань, тип майданчика й ідентифікатор товару",
        [
          "Перевірте вихідну адресу",
          "Відкрийте посилання продавця й визначте майданчик і номер товару. У прикладі Jersey-60 адреса каталогу CNFansSP закінчується на 6667.html, а адреса Weidian містить itemID=7632511460. Агент імпортує товар за ідентифікатором майданчика."
        ],
        [
          "Відкрийте товар в OrientDig",
          "Вставте повну вихідну адресу продавця в пошук OrientDig. Прямий шлях для Weidian має вигляд /product/?shop_type=weidian&id=7632511460. Якщо коротке посилання приховує ID, відкрийте його й порівняйте кінцеву адресу з результатом імпорту."
        ],
        [
          "Перевірте все перед додаванням до кошика",
          "Зіставте продавця, назву, фото й конкретний варіант. Перетворювач може перенести чинний ID, навіть якщо продавець змінив оголошення. Якщо прямий шлях не завантажується, спробуйте повне посилання продавця. Рішення приймайте за актуальними даними замовлення."
        ]
      ],
      "spreadsheet": [
        "Як відібрати товари в каталозі OrientDig",
        "Каталог, добір товарів і порівняння продавців",
        [
          "Почніть із короткого запиту",
          "Шукайте в CNFansSP за загальною назвою товару, а якщо результатів забагато, відкрийте категорію. Перегляньте два-три придатні оголошення замість сортування лише за першою видимою ціною. Збережіть у списку вихідні посилання на майданчики."
        ],
        [
          "Збирайте зіставні дані",
          "Для кожного варіанта запишіть продавця, ID майданчика, конкретну опцію, дату перевірки, ціну й підтвердження розміру. Нижча початкова ціна може стосуватися іншого варіанта. Порівнюйте точний розмір або комплектацію на актуальній сторінці агента."
        ],
        [
          "Виберіть зі списку й замовте",
          "Перед замовленням перевірте посилання ще раз. Вилучіть непрацюючі адреси й варіанти, які змінилися. Відкрийте вибране оголошення в OrientDig, перевірте імпортований товар і додайте до кошика. Збережіть вихідне посилання для подальших перевірок."
        ]
      ],
      "first-order": [
        "Як зробити перше замовлення в OrientDig",
        "Реєстрація, кошик і перше замовлення",
        [
          "Підготуйте вихідне посилання",
          "Почніть зі сторінки реєстрації OrientDig. Перед відкриттям форми покупки підготуйте повну адресу товару й бажаний розмір або колір. Імпортуйте посилання та переконайтеся, що продавець і оголошення збігаються з переглянутими в каталозі."
        ],
        [
          "Перевірте перший платіж",
          "Виберіть точний варіант і кількість, звірте ціну товару та вартість внутрішньої доставки. Збережіть номер замовлення й обраний варіант. Якщо є тільки поле приміток, опишіть варіант словами продавця, а за потреби попросіть уточнення."
        ],
        [
          "Перевірте посилку окремо",
          "Коли товар надійде на склад, перегляньте фото перед додаванням до посилки. Під час оформлення перевірте пакування, пункт призначення й доступні способи доставки. Номер посилки зберігайте окремо від номера замовлення товару."
        ]
      ],
      "size-chart": [
        "Розміри в OrientDig: як читати таблицю продавця",
        "Таблиця розмірів і вибір варіанта",
        [
          "Виміряйте свій одяг",
          "Розкладіть схожу річ на рівній поверхні й виміряйте її між точками, позначеними в таблиці продавця. Для верхнього одягу зафіксуйте ширину грудей, ширину плечей і довжину. Якщо таблиця дає повний обхват, порівняйте його з подвійною шириною розкладеної речі, якщо це дозволяє крій."
        ],
        [
          "Порівняйте конкретний варіант",
          "Користуйтеся таблицею з оголошення та перевірте, чи мають різні кольори або моделі окремі таблиці. Однакова літера розміру в різних продавців може мати різні заміри. Виберіть варіант із бажаною посадкою та збережіть таблицю з датою."
        ],
        [
          "Уточніть незрозумілі заміри",
          "До покупки попросіть агента підтвердити одиниці й точки вимірювання. На складі фото заміру допоможе перевірити ключовий розмір, якщо послуга доступна. Щоб зіставити результат, попросіть розкласти одяг і показати обидві кінцеві точки."
        ]
      ],
      "tracking": [
        "Відстеження в OrientDig: замовлення товару та його посилка",
        "Стан товару на складі й відстеження посилки",
        [
          "Визначте ділянку доставки",
          "Спочатку продавець надсилає товар на склад, а пізніше міжнародний перевізник отримує окрему посилку. Доставку від продавця до складу дивіться в замовленні товару, міжнародну — у даних посилки. Якщо чекаєте кілька товарів, збережіть обидві позначки."
        ],
        [
          "Прочитайте останню подію",
          "Перевірте, чи йдеться про створення етикетки, приймання перевізником або переміщення. Це різні етапи. Введіть міжнародний номер на вказаній сторінці перевізника й порівняйте час і зміст останньої події."
        ],
        [
          "Поставте точне запитання",
          "Якщо стан не оновився у строк, передбачений послугою, зазначте номер замовлення або посилки, останнє відмічене сканування з датою й пункт призначення. Для об’єднаної посилки уточніть, чи запит стосується товару, якого бракує на складі, чи вже відправленого пакунка."
        ]
      ],
      "returns": [
        "Повернення в OrientDig: що підготувати перед зверненням",
        "Повернення товару й грошей та докази зі складу",
        [
          "Відкрийте потрібне замовлення",
          "Перевірте, чи товар ще на складі та чи є можливість повернення або обміну. Умови продавця й етап замовлення можуть змінювати доступні дії. Товар із невирішеною проблемою не додавайте до посилки, яку збираєтеся відправити."
        ],
        [
          "Зберіть докази",
          "Збережіть замовлений варіант, посилання на сторінку продавця, номер замовлення й два-три знімки проблеми. Поясніть розбіжність, наприклад, замість чорної речі надійшла синя. Якщо етикетку погано видно, спершу попросіть інше фото."
        ],
        [
          "Узгодьте умови з агентом",
          "Скажіть, чи потрібна заміна або повернення коштів, і запитайте про строки та вартість зворотного пересилання. Збережіть відповідь і стежте за станом замовлення. Якщо посилку вже відправили за кордон, перегляньте способи підтримки цієї посилки."
        ]
      ],
      "warehouse": [
        "Зберігання в OrientDig: як об’єднати замовлення вчасно",
        "Зберігання, склад і об’єднання посилок",
        [
          "Створіть список товарів для посилки",
          "Запишіть номер кожного замовлення, дату надходження, показаний строк зберігання й стан QC. Якщо один товар надійшов раніше, перевірте, скільки часу залишилося, перш ніж чекати останнього продавця. Орієнтуйтеся на дату, зазначену в замовленні."
        ],
        [
          "Визначте, що можна відправити разом",
          "Поєднайте прийняті товари, для яких доступний той самий маршрут. Вид товару або тип пакування може змінити доступні способи доставки. Якщо один товар потребує додаткового огляду, порівняйте негайне надсилання готових товарів з очікуванням на спільний пакунок."
        ],
        [
          "Перевірте запаковану посилку",
          "Звірте кількість товарів зі списком. До оплати перевірте адресу, вагу, розміри й додаткове пакування. Запишіть номер посилки та номери вкладених замовлень, щоб пізніше відстежувати потрібне відправлення."
        ]
      ],
      "fees": [
        "Витрати в OrientDig: як відокремити ціну товару від доставки",
        "Плата за послуги, внутрішня доставка й повна вартість",
        [
          "Записуйте витрати за етапами",
          "До замовлення запишіть ціну варіанта й зазначені послуги або вартість доставки від продавця до складу. Оформлюючи посилку, зафіксуйте міжнародний тариф і вибране пакування або страхування. Біля кожної суми зазначте дату й валюту."
        ],
        [
          "Зіставте два оголошення на однакових умовах",
          "Якщо перша ціна становить 80 плюс 15 за внутрішню доставку, а друга — 92 плюс 4, початкові суми становлять 95 і 96 в одній валюті. Після пакування міжнародні тарифи можуть різнитися. Порівнюйте бажаний варіант з однаковим рівнем послуг перевізника."
        ],
        [
          "Звірте остаточний платіж",
          "Перевірте на екрані оплати, що входить у зазначену суму. Якщо платите карткою з конвертацією валюти, окремо перевірте дані емітента картки. Невідомі збори в пункті призначення залиште окремим рядком у бюджеті."
        ]
      ]
    }
  }
};

const main = 'https://www.cnfanssp.com';
const agent = 'https://orientdig.com';
const copy = {
  en:'Product catalog|Search products|Search|Categories|Latest products|View all|Register|Buy on OrientDig|Catalog temporarily unavailable',
  zh:'商品目录|搜索商品|搜索|商品分类|最新商品|查看全部|注册|前往 OrientDig 购买|商品目录暂时无法加载',
  de:'Produktkatalog|Produkte suchen|Suchen|Kategorien|Neueste Produkte|Alle ansehen|Registrieren|Bei OrientDig kaufen|Katalog vorübergehend nicht verfügbar',
  es:'Catálogo de productos|Buscar productos|Buscar|Categorías|Últimos productos|Ver todo|Registrarse|Comprar en OrientDig|Catálogo temporalmente no disponible',
  fr:'Catalogue de produits|Rechercher des produits|Rechercher|Catégories|Derniers produits|Tout voir|S’inscrire|Acheter sur OrientDig|Catalogue temporairement indisponible',
  it:'Catalogo prodotti|Cerca prodotti|Cerca|Categorie|Ultimi prodotti|Vedi tutto|Registrati|Acquista su OrientDig|Catalogo temporaneamente non disponibile',
  pl:'Katalog produktów|Szukaj produktów|Szukaj|Kategorie|Najnowsze produkty|Zobacz wszystko|Zarejestruj się|Kup w OrientDig|Katalog chwilowo niedostępny',
  pt:'Catálogo de produtos|Pesquisar produtos|Pesquisar|Categorias|Produtos recentes|Ver todos|Criar conta|Comprar na OrientDig|Catálogo temporariamente indisponível',
  ro:'Catalog de produse|Caută produse|Caută|Categorii|Produse noi|Vezi toate|Înregistrare|Cumpără prin OrientDig|Catalog temporar indisponibil',
  sv:'Produktkatalog|Sök produkter|Sök|Kategorier|Senaste produkterna|Visa alla|Registrera dig|Köp via OrientDig|Katalogen är tillfälligt otillgänglig',
  nl:'Productcatalogus|Zoek producten|Zoeken|Categorieën|Nieuwste producten|Alles bekijken|Registreren|Koop via OrientDig|Catalogus tijdelijk niet beschikbaar',
  da:'Produktkatalog|Søg efter produkter|Søg|Kategorier|Nyeste produkter|Se alle|Opret konto|Køb via OrientDig|Kataloget er midlertidigt utilgængeligt',
  fi:'Tuoteluettelo|Hae tuotteita|Hae|Kategoriat|Uusimmat tuotteet|Näytä kaikki|Rekisteröidy|Osta OrientDigistä|Luettelo ei ole tilapäisesti käytettävissä',
  el:'Κατάλογος προϊόντων|Αναζήτηση προϊόντων|Αναζήτηση|Κατηγορίες|Νεότερα προϊόντα|Προβολή όλων|Εγγραφή|Αγορά μέσω OrientDig|Ο κατάλογος δεν είναι προσωρινά διαθέσιμος',
  cs:'Katalog produktů|Hledat produkty|Hledat|Kategorie|Nejnovější produkty|Zobrazit vše|Registrace|Koupit přes OrientDig|Katalog je dočasně nedostupný',
  hu:'Termékkatalógus|Termékek keresése|Keresés|Kategóriák|Legújabb termékek|Összes megtekintése|Regisztráció|Vásárlás az OrientDig oldalán|A katalógus átmenetileg nem elérhető',
  bg:'Продуктов каталог|Търси продукти|Търси|Категории|Най-нови продукти|Виж всички|Регистрация|Купи чрез OrientDig|Каталогът временно е недостъпен',
  sk:'Katalóg produktov|Hľadať produkty|Hľadať|Kategórie|Najnovšie produkty|Zobraziť všetky|Registrácia|Kúpiť cez OrientDig|Katalóg je dočasne nedostupný',
  hr:'Katalog proizvoda|Pretraži proizvode|Traži|Kategorije|Najnoviji proizvodi|Prikaži sve|Registracija|Kupi putem OrientDiga|Katalog je privremeno nedostupan',
  sl:'Katalog izdelkov|Poišči izdelke|Išči|Kategorije|Najnovejši izdelki|Prikaži vse|Registracija|Kupi prek OrientDiga|Katalog začasno ni na voljo',
  lt:'Prekių katalogas|Ieškoti prekių|Ieškoti|Kategorijos|Naujausios prekės|Rodyti visas|Registruotis|Pirkti per OrientDig|Katalogas laikinai nepasiekiamas',
  lv:'Preču katalogs|Meklēt preces|Meklēt|Kategorijas|Jaunākās preces|Skatīt visas|Reģistrēties|Pirkt ar OrientDig|Katalogs īslaicīgi nav pieejams',
  et:'Tootekataloog|Otsi tooteid|Otsi|Kategooriad|Uusimad tooted|Kuva kõik|Registreeru|Osta OrientDigi kaudu|Kataloog pole ajutiselt saadaval',
  ga:'Catalóg táirgí|Cuardaigh táirgí|Cuardaigh|Catagóirí|Táirgí is déanaí|Féach ar gach ceann|Cláraigh|Ceannaigh ar OrientDig|Níl an chatalóg ar fáil faoi láthair',
  mt:'Katalgu tal-prodotti|Fittex prodotti|Fittex|Kategoriji|L-aħħar prodotti|Ara kollox|Irreġistra|Ixtri minn OrientDig|Il-katalgu temporanjament mhux disponibbli',
  uk:'Каталог товарів|Шукати товари|Пошук|Категорії|Найновіші товари|Переглянути всі|Зареєструватися|Купити через OrientDig|Каталог тимчасово недоступний'
};
const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
function catalogURL(value) {
  const url = new URL(value, main);
  return ['www.cnfanssp.com','cnfanssp.com'].includes(url.hostname) && url.protocol === 'https:' ? url.href : '';
}
async function readCatalog() {
  const categories = [];
  const products = [];
  let category;
  let product;
  const response = await fetch(main + '/', {signal: AbortSignal.timeout(8500)});
  if (!response.ok) throw new Error('Catalog unavailable');
  await new HTMLRewriter()
    .on('a.category-item', {element(el) {
      category = {url:catalogURL(el.getAttribute('href')), name:''};
      categories.push(category);
    }})
    .on('a.category-item h3', {text(chunk) { if (category) category.name += chunk.text; }})
    .on('.product-card a.product-image', {element(el) {
      product = {url:catalogURL(el.getAttribute('href')), name:'', image:'', price:''};
      products.push(product);
    }})
    .on('.product-card a.product-image img', {element(el) {
      if (!product) return;
      product.image = catalogURL(el.getAttribute('data-src') || el.getAttribute('src'));
      product.name = el.getAttribute('alt');
    }})
    .on('.product-card .product-price', {text(chunk) { if (product) product.price += chunk.text; }})
    .transform(response).text();
  return {
    categories:categories.filter(item => item.url && item.name.trim()),
    products:products.filter(item => item.url && item.name && item.image).slice(0, 12)
  };
}
async function buyLink() {
  const response = await fetch(main + '/AllProducts/6667.html', {signal: AbortSignal.timeout(8500)});
  if (!response.ok) return '';
  let purchase = '';
  await new HTMLRewriter().on('a.platform-option[href]', {element(el) {
    const href = el.getAttribute('href');
    if (!href.startsWith(agent + '/product/')) return;
    const url = new URL(href);
    if (url.searchParams.get('id') === '7632511460') purchase = url.href;
  }}).transform(response).text();
  return purchase;
}
const css = `
:root{color-scheme:light;--ink:#221a35;--muted:#5f5871;--line:#e7e1ef;--purple:#542bb5;--paper:#f9f7fc}*{box-sizing:border-box}body{margin:0;background:var(--paper);color:var(--ink);font:1rem/1.5 system-ui,sans-serif}a{color:inherit;text-decoration:none}a:focus-visible,button:focus-visible,input:focus-visible,select:focus-visible{outline:3px solid #a16dff;outline-offset:3px}.wrap{width:min(1120px,calc(100% - 40px));margin:auto}.top{background:#fff;border-bottom:1px solid var(--line)}nav{display:flex;align-items:center;justify-content:space-between;min-height:70px;gap:14px}.brand{font-size:1.38rem;font-weight:850;letter-spacing:-.045em}.brand span{color:var(--purple)}.actions{display:flex;gap:10px;align-items:center;flex-wrap:wrap}.button,select{font:inherit;font-weight:650;border-radius:9px;padding:9px 14px}.button{border:1px solid transparent;display:inline-block;background:var(--purple);color:white;cursor:pointer}.plain,select{border:1px solid var(--line);background:white;color:var(--ink)}.hero{margin-top:26px;background:linear-gradient(118deg,#22163d,#3a1b69);color:white;border-radius:20px;padding:clamp(25px,6vw,65px);display:grid;gap:20px}.hero h1{font-size:clamp(2.25rem,6vw,4.2rem);line-height:1.04;letter-spacing:-.055em;margin:0;max-width:820px}.hero p{margin:0;color:#ddd1f7}.search{display:flex;gap:7px;background:white;border-radius:11px;padding:5px;max-width:610px}.search input{flex:1;min-width:0;font:inherit;border:0;padding:8px 10px;border-radius:7px}.heading{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin-top:30px}.heading a{color:var(--purple);font-weight:650}.heading h2{letter-spacing:-.035em;margin:0 0 13px;font-size:1.55rem}.chips{display:flex;gap:8px;flex-wrap:wrap}.chip{background:white;border:1px solid var(--line);padding:8px 12px;border-radius:8px}.chip:hover,.card:hover{border-color:#9e80d4}.grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}.card{border:1px solid var(--line);background:white;border-radius:12px;overflow:hidden}.card img{display:block;width:100%;height:auto;aspect-ratio:1;object-fit:contain;background:#f0edf3}.card div{padding:10px 12px}.card strong{display:block;overflow-wrap:anywhere}.price{color:var(--muted)}.purchase{display:inline-block;margin:0 12px 12px;color:var(--purple);font-weight:650}.note{color:var(--muted)}footer{border-top:1px solid var(--line);margin-top:35px;padding:20px 0;color:var(--muted)}@media(max-width:740px){.grid{grid-template-columns:repeat(3,minmax(0,1fr))}}@media(max-width:500px){.wrap{width:calc(100% - 24px)}.grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}nav{flex-wrap:wrap;padding:10px 0}.hero{margin-top:12px}.button,select{padding:7px 10px}}
`;
const navigation = {
  en:'Home|Guides|Language|Sources', zh:'首页|购物指南|语言|资料来源',
  de:'Startseite|Ratgeber|Sprache|Quellen', es:'Inicio|Guías|Idioma|Fuentes',
  fr:'Accueil|Guides|Langue|Sources', it:'Home|Guide|Lingua|Fonti',
  pl:'Strona główna|Poradniki|Język|Źródła', pt:'Início|Guias|Idioma|Fontes',
  ro:'Acasă|Ghiduri|Limbă|Surse', sv:'Startsida|Guider|Språk|Källor',
  nl:'Startpagina|Gidsen|Taal|Bronnen', da:'Forside|Vejledninger|Sprog|Kilder',
  fi:'Etusivu|Oppaat|Kieli|Lähteet', el:'Αρχική|Οδηγοί|Γλώσσα|Πηγές',
  cs:'Úvod|Průvodci|Jazyk|Zdroje', hu:'Kezdőlap|Útmutatók|Nyelv|Források',
  bg:'Начало|Ръководства|Език|Източници', sk:'Domov|Príručky|Jazyk|Zdroje',
  hr:'Početna|Vodiči|Jezik|Izvori', sl:'Domov|Vodniki|Jezik|Viri',
  lt:'Pradžia|Vadovai|Kalba|Šaltiniai', lv:'Sākums|Ceļveži|Valoda|Avoti',
  et:'Avaleht|Juhendid|Keel|Allikad', ga:'Baile|Treoracha|Teanga|Foinsí',
  mt:'Paġna ewlenija|Gwidi|Lingwa|Sorsi', uk:'Головна|Посібники|Мова|Джерела'
};
const editorialCSS = `
.brand img{display:block;width:154px;height:auto}.top nav{padding:10px 0}.navlinks{display:flex;gap:13px;flex-wrap:wrap;align-items:center}.navlinks a[aria-current]{color:var(--purple);font-weight:750}.subpage{padding-top:25px}.subpage h1{font-size:clamp(1.85rem,5vw,3rem);line-height:1.16;letter-spacing:-.045em;margin:10px 0 17px}.compact{max-width:710px}.editorial{display:grid;gap:10px}.previews{grid-template-columns:repeat(3,minmax(0,1fr))}.editorial a,.editorial details,.faq-answer{padding:12px 15px;border:1px solid var(--line);border-radius:10px;background:#fff;display:block}.editorial a:hover{border-color:#9e80d4}.editorial a span{display:block;color:var(--muted);margin-top:4px}.editorial summary{font-weight:650;cursor:pointer}.editorial details p{margin:.5rem 0}.editorial details a{padding:0;border:0;color:var(--purple);font-weight:650}.pager{display:flex;justify-content:flex-start;min-height:0;gap:7px;margin-top:16px}.pager a[aria-current]{background:var(--purple);color:white}.article-body{max-width:680px}.article-body h2{font-size:1.19rem;margin:19px 0 3px}.article-body p{margin:0}.references{margin-top:16px;color:var(--muted)}.references a{text-decoration:underline}.back{color:var(--purple);font-weight:650}.catalog-categories .chip{display:block}.catalog-categories{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.catalog-layout .grid{grid-template-columns:repeat(4,minmax(0,1fr))}
@media(max-width:740px){.top nav{justify-content:space-between;flex-wrap:wrap}.navlinks{order:3;width:100%;gap:8px 14px}.catalog-layout .grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:500px){.brand img{width:112px}.top .actions{gap:5px}.top select{max-width:110px}.previews{grid-template-columns:1fr}.subpage{padding-top:16px}.article-body{font-size:1rem}.editorial a,.editorial details{padding:9px 11px}}
`;

const categorySlugs = ['shoes','hoodies-sweaters','t-shirts','jackets','pants-shorts','headwear','accessories','jersey','electronics','other-stuff'];
function localizedEditorial(lang) {
  if (lang === 'en') return {guides:originalGuides,faq:originalFaq};
  if (lang === 'zh') {
    return {
      guides:originalGuides.map(([slug,,,source], i) => {
        const [title,summary,...sections] = guidesZh[i];
        return [slug,title,summary,source,...sections];
      }),
      faq:originalFaq.map(([slug,,,related], i) => [slug,...faqZh[i],related])
    };
  }
  const translations = editorialTranslations[lang];
  return {
    faq:originalFaq.map(([slug,,,related]) => [slug,...translations.faq[slug],related]),
    guides:originalGuides.map(([slug,,,source]) => {
      const [title,summary,...sections] = translations.guides[slug];
      return [slug,title,summary,source,...sections];
    })
  };
}

const siteOrigin = 'https://orientdigsheet.site';
const urls = ['/', '/catalog', '/categories', '/faq', '/guides', ...originalFaq.map(([slug]) => '/faq/'+slug), ...originalGuides.map(([slug]) => '/guides/'+slug)];
function analytics(env) {
  const id = env?.GA4_MEASUREMENT_ID;
  if (!/^G-[A-Z0-9]+$/.test(id ?? '')) return '';
  return `<script async src="https://www.googletagmanager.com/gtag/js?id=${id}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${id}');</script>`;
}
export default {async fetch(request, env) {
  const url = new URL(request.url);
  const pathname = url.pathname.replace(/\/$/, '') || '/';
  if (pathname === '/robots.txt') return new Response('User-agent: *\nAllow: /\nSitemap: '+siteOrigin+'/sitemap.xml\n');
  if (pathname === '/sitemap.xml') return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.map(path=>'<url><loc>'+siteOrigin+path+'</loc></url>').join('')+'</urlset>',{headers:{'content-type':'application/xml; charset=utf-8'}});
  if (pathname === '/logo.svg') return new Response(logo, {headers:{'content-type':'image/svg+xml','cache-control':'public, max-age=86400'}});

  const sourceGuide = pathname.startsWith('/guides/') && originalGuides.find(item => item[0] === pathname.split('/').at(-1));
  const sourceQuestion = pathname.startsWith('/faq/') && originalFaq.find(item => item[0] === pathname.split('/').at(-1));
  if (!['/','/catalog','/categories','/guides','/faq'].includes(pathname) && !sourceGuide && !sourceQuestion) {
    return new Response('Not found', {status:404});
  }
  const selected = url.searchParams.get('lang');
  const lang = Object.hasOwn(copy, selected) ? selected : 'en';
  const catalogPath = ['/', '/catalog', '/categories'].includes(pathname);
  const loadingCatalog = catalogPath && Promise.all([
    readCatalog().catch(() => ({categories:[],products:[]})),
    pathname === '/categories' ? '' : buyLink().catch(() => '')
  ]);
  const {guides,faq} = localizedEditorial(lang);
  const guide = sourceGuide && guides.find(item => item[0] === sourceGuide[0]);
  const question = sourceQuestion && faq.find(item => item[0] === sourceQuestion[0]);
  const faqLabel = escape(faqLabels[lang]);
  const categoryNames = categoryLabels[lang].split('|');
  const categoryName = item => categoryNames[categorySlugs.indexOf(new URL(item.url).pathname.split('/').filter(Boolean).at(-1)?.toLowerCase())] || item.name.trim();
  const productName = name => lang === 'en' ? name : name.replace(/^Jersey(?=-\d+$)/i,categoryNames[7]);
  const [title,query,search,sections,latest,all,register,buy,unavailable] = copy[lang].split('|').map(escape);
  const [home,guideLabel,language,sourceLabel] = navigation[lang].split('|').map(escape);
  const local = (path, page) => `${path}${page ? '?page='+page+'&amp;lang=' : '?lang='}${lang}`;
  const nav = (path, label) => `<a href="${local(path)}" ${pathname === path || (path !== '/' && pathname.startsWith(path+'/')) ? 'aria-current="page"' : ''}>${label}</a>`;
  const searchBox = `<form class="search" action="${main}/search.html" method="get"><input type="hidden" name="channelid" value="2"><input name="keywords" type="search" aria-label="${query}" placeholder="${query}" required><button class="button">${search}</button></form>`;
  const options = Object.keys(copy).map(code => {
    const label = ({ga:'Gaeilge',mt:'Malti',zh:'简体中文'})[code] ?? new Intl.DisplayNames([code], {type:'language'}).of(code);
    return `<option value="${code}" ${code === lang ? 'selected' : ''}>${escape(label)} · ${code.toUpperCase()}</option>`;
  }).join('');
  const guideCard = item => `<a href="${local('/guides/'+item[0])}" lang="${lang}"><strong>${escape(item[1])}</strong><span>${escape(item[2])}</span></a>`;
  const faqCard = item => `<a href="${local('/faq/'+item[0])}" lang="${lang}"><strong>${escape(item[1])}</strong></a>`;
  const heading = (label, link, linkLabel = all) => `<div class="heading"><h2>${label}</h2>${link ? `<a href="${link}">${linkLabel}</a>` : ''}</div>`;
  const pager = (count, size) => {
    const pages = Math.ceil(count/size);
    const page = Math.max(1,Math.min(pages,Number.parseInt(url.searchParams.get('page'),10)||1));
    const controls = Array.from({length:pages}, (_,i) => `<a class="chip" href="${local(pathname,i+1)}" ${i+1 === page ? 'aria-current="page"' : ''}>${i+1}</a>`).join('');
    return {offset:(page-1)*size, html:`<nav class="pager">${controls}</nav>`};
  };
  let pageTitle = title;
  let body;
  if (guide) {
    pageTitle = escape(guide[1]);
    const refs = new Set([guide[3], 'help']);
    if (guide[0] === 'product-link') refs.add('listing');
    body = `<div class="subpage compact"><a class="back" href="${local('/guides')}">${guideLabel}</a><article class="article-body" lang="${lang}"><h1>${pageTitle}</h1>${guide.slice(4).map(([name,text]) => `<section><h2>${escape(name)}</h2><p>${escape(text)}</p></section>`).join('')}</article><div class="references">${sourceLabel} · ${[...refs].map(key => `<a href="${sources[key]}">${new URL(sources[key]).hostname}</a>`).join(' · ')}</div></div>`;
  } else if (question) {
    pageTitle = escape(question[1]);
    body = `<div class="subpage compact"><a class="back" href="${local('/faq')}">${faqLabel}</a><article class="article-body" lang="${lang}"><h1>${pageTitle}</h1><p class="faq-answer">${escape(question[2])}</p></article><div class="editorial">${guideCard(guides.find(item => item[0] === question[3]))}</div></div>`;
  } else if (pathname === '/faq' || pathname === '/guides') {
    const isFaq = pathname === '/faq';
    const entries = isFaq ? faq : guides;
    const size = isFaq ? 8 : 5;
    const paging = pager(entries.length,size);
    pageTitle = isFaq ? faqLabel : guideLabel;
    body = `<div class="subpage compact"><h1>${pageTitle}</h1><div class="editorial">${entries.slice(paging.offset,paging.offset+size).map(isFaq ? item => `<details lang="${lang}"><summary>${escape(item[1])}</summary><p>${escape(item[2])}</p>${guideCard(guides.find(guide => guide[0] === item[3]))}</details>` : guideCard).join('')}</div>${paging.html}</div>`;
  } else {
    const [catalog,purchase] = await loadingCatalog;
    const categoryLinks = catalog.categories.map(item => `<a class="chip" href="${escape(item.url)}">${escape(categoryName(item))}</a>`).join('') || `<a class="chip" href="${main}/AllProducts/">${all}</a>`;
    const cards = catalog.products.slice(0, pathname === '/catalog' ? 8 : 12).map((item,i) => `<article class="card"><a href="${escape(item.url)}"><img ${i > 3 ? 'loading="lazy"' : ''} src="${escape(item.image)}" alt="${escape(productName(item.name))}" width="280" height="280"><div><strong>${escape(productName(item.name))}</strong>${item.price.trim() ? `<span class="price">¥${escape(item.price.trim())}</span>` : ''}</div></a>${purchase && new URL(item.url).pathname === '/AllProducts/6667.html' ? `<a class="purchase" href="${escape(purchase)}">${buy}</a>` : ''}</article>`).join('') || `<p class="note">${unavailable}</p>`;
    if (pathname === '/categories') {
      pageTitle = sections;
      body = `<div class="subpage compact"><h1>${sections}</h1><div class="catalog-categories">${categoryLinks}</div></div>`;
    } else if (pathname === '/catalog') {
      body = `<div class="subpage catalog-layout"><h1>${title}</h1>${searchBox}${heading(latest,main+'/AllProducts/')}<div class="grid">${cards}</div></div>`;
    } else {
      body = `<section class="hero"><p>CNFansSP</p><h1>OrientDig · ${title}</h1>${searchBox}</section>
<section>${heading(sections,local('/categories'))}<div class="chips">${categoryLinks}</div></section>
<section>${heading(latest,main+'/AllProducts/')}<div class="grid">${cards}</div></section>
<section>${heading(faqLabel,local('/faq'))}<div class="editorial previews">${faq.slice(0,3).map(faqCard).join('')}</div></section>
<section>${heading(guideLabel,local('/guides'))}<div class="editorial previews">${guides.slice(0,3).map(guideCard).join('')}</div></section>`;
    }
  }
  return new Response(`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">${analytics(env)}<title>OrientDig · ${pageTitle}</title><link rel="icon" href="${agent}/site.ico"><style>${css}${editorialCSS}</style></head><body>
<header class="top"><nav class="wrap"><a class="brand" href="${local('/')}"><img src="/logo.svg" width="154" height="33" alt="OrientDig"></a><div class="navlinks">${nav('/',home)}${nav('/catalog',title)}${nav('/categories',sections)}${nav('/faq',faqLabel)}${nav('/guides',guideLabel)}</div><div class="actions"><form action="${escape(pathname)}" method="get">${url.searchParams.has('page') ? `<input type="hidden" name="page" value="${escape(url.searchParams.get('page'))}">` : ''}<select name="lang" aria-label="${language}" onchange="this.form.requestSubmit()">${options}</select><noscript><button class="button plain">${language}</button></noscript></form><a class="button" href="${agent}/register/">${register}</a></div></nav></header>
<main class="wrap">${body}</main><footer><div class="wrap">OrientDig · <a href="${main}/">CNFansSP</a></div></footer></body></html>`,{headers:{'content-type':'text/html; charset=utf-8'}});
}};
