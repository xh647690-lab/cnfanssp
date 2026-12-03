const official = 'https://blog.sugargoo.com/';
const competitor = 'https://sugargoo-spreadsheets.com/guides/how-to-use-sugargoo-spreadsheet/';

export const guides = [
  ['sugargoo-spreadsheet', 'How to use a Sugargoo spreadsheet', 'Start with a shortlist and confirm the seller listing.', competitor, [
    ['Search by what you can verify','Search for a product type or a model term. If a broad term produces too many results, add one useful detail such as “jersey” plus the team name. Open the CNFansSP detail card and keep the original marketplace URL beside the item name. A short directory title alone is often insufficient to tell two variants apart.'],
    ['Check the option before comparing prices','Open the seller listing and choose the intended size and color. Write down the displayed option price, the seller name and whether the listing shows domestic delivery charges. Compare two listings only after selecting equivalent options. If a seller uses a generic reference photo, look for an option-specific image or ask for clarification before paying.'],
    ['Hand the exact listing to Sugargoo','Use the complete seller URL as the input on Sugargoo. Compare the imported listing with the shortlist, including the merchant, images and variant label. Keep the original URL for later review if the import fails or the listing changes. After warehouse arrival, compare the QC photos with the option you ordered.']
  ]],
  ['weidian-link', 'How to open a Weidian link in Sugargoo', 'Preserve the full link and verify the seller and item ID.', official+'how-to-use-weidian-link-sugargoo-superbuy-acbuy-mulebuy-oopbuy/', [
    ['Copy the seller listing','From CNFansSP, choose the original Weidian link on the detail page. Jersey-60 is a practical example: the CNFansSP page number is 6667 and the Weidian itemID is 7632511460. Keep the complete seller link so the marketplace and product identifier both travel with the order.'],
    ['Import and compare','Paste the URL into the Sugargoo homepage search box. Compare the imported name, seller and photos with Weidian. Select an option, then confirm the price and quantity on the resulting form. If a shortened share link fails, open it on Weidian and copy the resolved product URL.'],
    ['Diagnose before retrying','Check whether the seller listing still opens and the desired option is available. If the source loads while the import fails, ask Sugargoo support whether the item can be handled. If the platform displays a purchase restriction, follow its guidance and consider a different listing.']
  ]],
  ['qc-photos', 'How to check Sugargoo QC photos', 'Use warehouse photos to verify the variant and visible condition.', official+'sugargoo-qc-service-quality-check-guide/', [
    ['Read the order alongside the photos','Open the item in your warehouse order and compare the size label, selected color and quantity against the order record. For a set, check whether the photographed pieces match what the seller described. Look at seams, prints, closures and visible marks if the photos show them.'],
    ['Request a specific angle','If a critical detail is obscured, ask for a close-up of a named area. For sizing, specify which points should be measured, such as chest width from armpit to armpit with a shirt laid flat. Compare it with a garment you own measured the same way. Sealed items can limit what the warehouse can inspect.'],
    ['Decide before consolidating','Check the visible deadline and available after-sales options when you see an issue. Keep the order number, warehouse photos and a screenshot of the selected seller option. Wait for the response before adding the item to a shipment if you may need a return.']
  ]],
  ['shipping-calculator', 'Sugargoo shipping calculator and billable weight', 'Compare route quotes using one set of parcel inputs.', official+'sugargoo-superbuy-mulebuy-kakobuy-shipping-calculator/', [
    ['Enter the same parcel for each quote','Use the same destination, estimated packed dimensions and actual weight when comparing routes. Include the box and protective materials in the estimate. The product weight alone can understate the final parcel weight, especially for footwear and fragile goods.'],
    ['Calculate the volume example','A 40 × 30 × 25 cm carton measures 30,000 cubic centimeters. If a route divides by 6,000, the volumetric weight is 5 kg. A scale reading of 3 kg can still yield a 5 kg charge if that route bills on the higher figure. Check the divisor and rounding rule for each route you compare.'],
    ['Check eligibility before the headline price','Confirm allowed item types, the maximum dimensions and whether the quote includes chosen services. Compare delivery estimates, tracking and any tax handling shown for the address. Refresh the quote once the warehouse provides packed measurements.']
  ]],
  ['rehearsal-shipping', 'How Sugargoo Rehearsal Shipping works', 'Check the packed size before you select a route.', official+'sugargoo-pre-shipment-package-simulation-guide/', [
    ['Choose the items you expect to send','In the Packing Center, select the warehouse items you plan to ship and choose your destination. Decide on outer-box reinforcement, box removal or other protection before running the rehearsal. Check the service charge shown in your account.'],
    ['Use the output to narrow routes','Record both scale weight and external dimensions from the rehearsal. Try those numbers in the route comparison and note whether each line bills on measured or volumetric weight. If you change which items go in the parcel, update the estimate before relying on it.'],
    ['Decide when rehearsal is worthwhile','A bulky coat, several shoe boxes or a mix of fragile items can make estimated dimensions unreliable. For a compact parcel with known dimensions, compare the potential savings with the rehearsal charge. Review the final parcel and shipping quote before completing submission.']
  ]],
  ['diy-order', 'How to submit a Sugargoo DIY order', 'Provide the seller URL and an unambiguous variant.', official+'how-to-use-diy-order-on-sugargoo/', [
    ['Prepare the listing information','Copy the original URL and write down the product name, option text, size, color and quantity. Record the available price and seller domestic delivery information where shown. Attach a reference photo if option labels are ambiguous, and keep the exact seller option in the order note.'],
    ['Use the DIY form if available','If automatic import fails on a listing the platform can handle, open the DIY order option and fill in the requested fields. Write each selection on its own line for items with several variants. Check the draft total and verify that the URL opens the intended seller listing.'],
    ['Respond to purchase questions','Watch for a message about price changes, unavailable options or details the buyer needs you to clarify. Check proposed substitutions against the original listing before accepting. When the item reaches the warehouse, compare the QC photos against the notes you submitted.']
  ]],
  ['consolidation', 'Sugargoo parcel consolidation and packing', 'Compare one parcel with split shipments using the packed dimensions.', official+'how-does-package-consolidation-work-at-sugargoo/', [
    ['Group items after QC','Select only items you have reviewed and decided to keep. Note fragile products and boxes you want to preserve. Warehouse arrival can happen at different times even when items were ordered together. Check storage deadlines as you wait for the other items.'],
    ['Estimate the parcel both ways','Compare one larger parcel with two smaller ones using rates for the actual destination. Consolidation can reduce repeated base charges, while a larger carton can trigger a different size band or exclude a cheaper route. Include packing charges in both comparisons.'],
    ['Match protection to the contents','Removing a box can save volume, but original packaging may protect the item. Make a deliberate choice for fragile goods. Review the packing instructions on the final parcel summary and record the shipment number after dispatch.']
  ]],
  ['returns-refunds', 'How to request Sugargoo returns and refunds', 'Check the order stage and gather evidence before requesting a return.', official+'sugargoo-returns-refunds-guide/', [
    ['Check the current order stage','The available action can change between payment, seller dispatch and warehouse storage. Open the exact order and check its return or cancellation options. For a warehouse issue, act when you see the QC problem so the seller’s window has time left.'],
    ['Describe the discrepancy','Attach the QC photo and identify the selected seller option. Write a concise comparison such as “ordered blue, label and photo show black.” Check who will pay return freight and whether the seller’s policy covers the reason before approving the request.'],
    ['Track the request to completion','Keep the item out of an international parcel while the request is pending. Check the order status for seller confirmation and the account balance for the credited amount. If the status stalls, give support the order number and the date you submitted evidence.']
  ]],
  ['first-order', 'How to place your first Sugargoo order', 'Follow the item from the seller to the warehouse and then to your address.', official+'how-does-ordering-from-sugargoo-work-learn-how-to-buy-from-china-step-by-step/', [
    ['Create your account and check the listing','Open Sugargoo and choose Register from the sign-in screen. Confirm the destination you plan to ship to, then import the seller URL. Compare the listing with the source and verify color, size and quantity before submitting the order.'],
    ['Budget for both payments','The initial purchase can include the item price and Chinese domestic freight. International shipment is submitted separately after warehouse arrival. Compare the carton estimate and route choices before assuming an inexpensive item will also be inexpensive to deliver.'],
    ['Review before dispatch','When the order reaches the warehouse, review the QC photos and confirm you want to keep the item. In the Packing Center, choose the items and delivery address, compare route details, then submit the parcel. Save the parcel reference for tracking and support.']
  ]],
  ['parcel-tracking', 'How to track a Sugargoo parcel', 'Find the international tracking number and read the latest carrier scan.', official+'sugargoo-customer-service-ordering-to-shipping/', [
    ['Open the parcel rather than the product order','Use the parcel record after international dispatch. A seller-to-warehouse tracking number follows the first leg inside China. Copy the international tracking number shown for the parcel and confirm which carrier or route was assigned.'],
    ['Read the last event and its date','Compare the parcel page with the carrier’s tracking entry. A label-created message describes an earlier stage than a physical departure scan. When a service uses a separate delivery partner, check whether the route provides a last-mile number and look it up with that carrier.'],
    ['Send support the evidence it needs','Keep the parcel ID, tracking number, last scan and destination available. If the parcel is overdue according to the route estimate, share those details with Sugargoo support. For a delivery scan you cannot reconcile, check the carrier’s delivery record and report the issue promptly.']
  ]]
];

export const faq = [
 ['What is the Sugargoo spreadsheet?', 'It is a product directory connected to CNFansSP. Use its categories and search to open original catalog details before ordering through Sugargoo.', 0],
 ['Where do I register for Sugargoo?', 'Open the Sugargoo homepage and choose Register from the sign-in screen. Follow the email verification prompts.', 8],
 ['How do I search the spreadsheet?', 'Enter a product name or category in the homepage search. The query opens matching results on CNFansSP.', 0],
 ['Where do categories and item cards go?', 'Categories open the matching CNFansSP category. Each product card opens its original CNFansSP detail page.', 0],
 ['What does ID7632511460 identify?', 'It is the Weidian item ID for Jersey-60. Its CNFansSP detail page is /AllProducts/6667.html.', 1],
 ['Can I use a Weidian link in Sugargoo?', 'Paste the complete seller link into Sugargoo search and compare the imported item with the seller listing.', 1],
 ['Why does a product link fail to import?', 'Check that the full seller URL opens and the item remains listed. Contact Sugargoo if a working source URL still fails.', 1],
 ['What is a DIY order?', 'It is a manual order form for eligible products. Provide the URL and the exact item variant and quantity.', 5],
 ['Does the listing price include international shipping?', 'International freight is quoted separately when you prepare your warehouse parcel. Review domestic freight and service charges when placing the order.', 8],
 ['How do I verify size and color?', 'Match the option label with the seller’s chart and photos, then compare the option with the order and warehouse QC photos.', 2],
 ['Where are warehouse QC photos?', 'Open the stored item in your order or warehouse view and look for the quality inspection photos.', 2],
 ['Can QC photos confirm the fit?', 'A clearly measured garment can help you compare dimensions with one you own. Ask for the exact measurement view you need.', 2],
 ['Can I request an extra QC photo?', 'Check the item’s available photo service. Specify the angle, label or measurement you need the warehouse to capture.', 2],
 ['How is volumetric weight calculated?', 'Multiply external length, width and height in centimeters and divide by the route’s stated divisor.', 3],
 ['How do I compare shipping calculator quotes?', 'Use the same destination, contents, packed dimensions and actual weight for each eligible route.', 3],
 ['What is Rehearsal Shipping?', 'The warehouse prepares a packing simulation so you can review the parcel dimensions and weight before selecting a shipping route.', 4],
 ['Can I combine multiple warehouse items?', 'Select reviewed items in the Packing Center and compare the consolidated quote with split parcels if the carton is large.', 6],
 ['Should I remove a shoe box?', 'Compare the likely dimension savings with the protection and value of retaining the original box.', 6],
 ['How do I check my storage deadline?', 'Review the current storage status in your Sugargoo account and ask support about any item with an unclear deadline.', 6],
 ['How do I return the wrong option?', 'Open the order’s after-sales options promptly, attach the QC photo and state the option ordered and the one received.', 7],
 ['How do I check a refund?', 'Follow the order’s after-sales status and review your account balance after the refund is marked complete.', 7],
 ['Which tracking number should I use?', 'After dispatch, use the international tracking number in the parcel record. The seller number covers shipment to the warehouse.', 9],
 ['What should I send support about a delayed parcel?', 'Share the parcel ID, tracking number, latest scan and date, and the destination so support can locate the shipment.', 9],
 ['When should I pay for international delivery?', 'After reviewing QC and choosing the warehouse items you want to keep, submit a parcel and review the route and fee before paying.', 8]
];
