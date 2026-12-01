export const main = 'https://www.cnfanssp.com'
export const official = 'https://www.lovegobuy.com'
export const purchaseGuide = official + '/article/index?article_id=10003'
export const feeGuide = official + '/article/index?article_id=10019'
export const estimator = 'https://m.lovegobuy.com/shipping/estimation/index'
const sample = main + '/AllProducts/6667.html'
const sources = {
  catalog: ['CNFansSP catalog', main + '/AllProducts/'],
  example: ['CNFansSP Jersey-60 listing', sample],
  order: ['LoveGoBuy purchase guide', purchaseGuide],
  fees: ['LoveGoBuy fee guide', feeGuide],
  shipping: ['LoveGoBuy shipping estimator', estimator]
}

export const faqs = [
  ['How do I use the LoveGoBuy spreadsheet?', 'Search a product name or browse the categories. Open the result on CNFansSP and compare the seller listing and product options before ordering.'],
  ['How do I import a Weidian link into LoveGoBuy?', 'Copy the full Weidian product URL from the CNFansSP detail page. Paste it into the official LoveGoBuy search box and check the seller, item and options.'],
  ['Where are my LoveGoBuy QC photos?', 'Open the ordered item in your LoveGoBuy warehouse after it is received and inspected. Check the photos attached to your own order before submitting the parcel.'],
  ['Where does catalog search open?', 'The search box opens the corresponding results on CNFansSP. Try a product name such as Jersey-60.'],
  ['Where do category links go?', 'Every category link opens the matching CNFansSP category. Browse the category there for more products.'],
  ['What is the source for product photos?', 'The preview loads the original catalog images from CNFansSP. Warehouse QC photos for your order are available through LoveGoBuy.'],
  ['What do the IDs 6667 and 7632511460 refer to?', '6667 is the CNFansSP detail page number for Jersey-60. 7632511460 is the item ID on Weidian.'],
  ['Which marketplaces does LoveGoBuy support?', 'Its official purchase guide lists Taobao, Tmall, 1688 and Weidian for link-based purchasing.'],
  ['Can I order from the spreadsheet itself?', 'The catalog helps you find products. Orders, payments and warehouse actions take place in your official LoveGoBuy account.'],
  ['What if a purchase link fails to load?', 'Try opening the original seller listing and pasting its full URL into LoveGoBuy. Compare the result before paying.'],
  ['Does the product price include shipping?', 'The catalog displays the source item price. Check domestic shipping, international freight and any selected extras in your actual checkout.'],
  ['Can the price or stock change?', 'Yes. Confirm the exact variant, quantity, availability and live price in LoveGoBuy before placing the order.'],
  ['How do I choose a size?', 'Use the exact seller chart for the listing. Compare its units and measurement points with a similar garment that fits you.'],
  ['What should I inspect in QC photos?', 'Check visible color, labels, seams, damage and measurements. Ask support about a missing angle or an unclear measurement before shipping.'],
  ['What if QC shows the wrong item?', 'Keep the order ID and the relevant photo, and contact LoveGoBuy from your order before arranging international delivery. Ask what options and costs apply.'],
  ['How do I estimate LoveGoBuy shipping?', 'Open the official estimator and enter your destination, item category, weight and parcel dimensions if available. Compare eligible routes.'],
  ['What is volumetric weight?', 'It is the weight derived from parcel size using the shipping route’s divisor. Check the route’s own rule to see how it determines billable weight.'],
  ['Can two orders ship in one parcel?', 'The official guide describes selecting warehouse items together when submitting for delivery. Check limits and eligible routes for the combined parcel.'],
  ['What is parcel rehearsal?', 'The estimator suggests rehearsal when you need more accurate weight and dimensions. Check available services and pricing in your account.'],
  ['Where can I track my parcel?', 'Open the Parcels page in LoveGoBuy to see the shipment progress and the tracking information provided for the route.'],
  ['What if tracking has not updated?', 'Check the latest scan and the carrier or route estimate. If the delay exceeds that estimate, contact LoveGoBuy with your parcel and tracking numbers.'],
  ['Where should I check current fees and promotions?', 'Use the official checkout and your account’s current offers. Compare the order and parcel totals before each payment.']
]

export const guides = [
  {slug:'lovegobuy-spreadsheet',title:'How to use the LoveGoBuy spreadsheet',summary:'Find a listing, verify its source and carry the right product into LoveGoBuy.', refs:['catalog','example','order'], sections:[
    ['Start with the search that matches what you know','If you know a product name, use the search box and check what CNFansSP returns. Try the category page when you only know the product type. Save the detail URL once you find a close match so you can return to the exact listing.'],
    ['Compare the details that change the order','Open each shortlist entry and compare the seller link, photos and advertised price. Check that the seller offers the size or color you want. Two similar photos can link to different sellers or listings with different options.'],
    ['Verify the source ID on a real example','Jersey-60 sits at CNFansSP detail page 6667. Its Weidian item ID is 7632511460. Save the full seller URL alongside the catalog page. In LoveGoBuy, confirm the same listing and variant before adding it to your cart.'],
    ['Keep a short record for the warehouse','Write down the ordered variant, the seller’s size chart if relevant and the order reference. When warehouse photos arrive, use that record to compare the received item with what you selected.']
  ]},
  {slug:'how-to-buy-on-lovegobuy',title:'How to buy on LoveGoBuy',summary:'Follow a first order from the seller link through QC and parcel submission.',refs:['order','fees'],sections:[
    ['Open the exact listing','Paste the complete seller URL into LoveGoBuy. Check the seller and select the intended color, size and quantity. If a listing uses an option code, compare it with the seller photo before you submit the order.'],
    ['Review the initial payment','Confirm the product amount and domestic freight shown at checkout. Save the order reference after payment so you can match the incoming warehouse item to the correct purchase.'],
    ['Review warehouse QC','Open the item in the warehouse and compare the photos with the original selection. If a detail is unclear, ask for clarification while the item is still in the warehouse.'],
    ['Submit the parcel separately','Choose which inspected items to ship, confirm the destination and compare eligible shipping routes. Pay the displayed international freight and follow the parcel status in LoveGoBuy.']
  ]},
  {slug:'weidian-taobao-1688-links',title:'LoveGoBuy links for Weidian, Taobao and 1688',summary:'Identify the marketplace and import the original listing without losing the item ID.',refs:['order','example'],sections:[
    ['Read the marketplace and ID together','Open the seller link and check its host. Weidian item pages commonly carry an itemID parameter. An item number copied without its marketplace can point to an unrelated listing. Keep the full seller link whenever possible.'],
    ['Use the original URL first','LoveGoBuy’s purchase guide lists Weidian, Taobao, Tmall and 1688. Paste the full seller URL into the official search field, then compare the seller and title before selecting a variant.'],
    ['Recover a failed import','Check whether the seller page still opens. If your URL came from a share screen, open it and copy the final listing address. If the agent still cannot import the listing, ask support for the available options and include the original URL.'],
    ['Keep the spreadsheet reference','Store the CNFansSP detail link beside the original seller URL. For Jersey-60 the CNFansSP route ends in 6667.html and the Weidian link carries itemID=7632511460. These references serve different steps in the workflow.']
  ]},
  {slug:'lovegobuy-qc-photos',title:'How to check LoveGoBuy QC photos',summary:'Check the photos attached to your order before submitting international shipping.',refs:['order'],sections:[
    ['Open the inspection for your order','Once LoveGoBuy receives and inspects the item, locate it in the warehouse and open its inspection photos. Match the entry to the order, especially if several variants of the same product arrived together.'],
    ['Check what the photos can show','Look for visible damage, color, design placement and labels. If sizing matters, check that the picture shows readable tape markings and the same measurement points as the seller chart. A photo under different lighting can change the apparent color.'],
    ['Ask for the evidence you need','When a measurement is hidden or a seam is out of frame, give support the order reference and specify the photo or measurement you need. Include the expected variant if you suspect a mix-up.'],
    ['Resolve discrepancies before parcel submission','Compare the response with your order record and decide whether to proceed. If there is a confirmed issue, ask about return or exchange options while the item is still in the warehouse.']
  ]},
  {slug:'lovegobuy-shipping-calculator',title:'How to use the LoveGoBuy shipping calculator',summary:'Compare eligible shipping routes using the same destination, weight and dimensions.',refs:['shipping','fees'],sections:[
    ['Enter the same parcel for each comparison','Set the actual destination and item category. Enter the packed weight and dimensions if you have them. For a parcel still in planning, treat the result as an estimate and record the inputs you used.'],
    ['Compare eligible routes','Check which routes accept the item category and whether the dimensions and weight fit. Compare the price and delivery estimate for the same parcel. An estimate for loose items may change after packing.'],
    ['Test a second packing scenario','If bulky packaging drives the cost, compare the original size with a realistic smaller packed size. Check what protection would be lost before choosing a packaging change.'],
    ['Use the quote at parcel submission','Enter the received parcel details when available. Review any selected packing services and the total shown at checkout. Keep the route and parcel reference with your order notes.']
  ]},
  {slug:'lovegobuy-volumetric-weight',title:'LoveGoBuy volumetric weight explained',summary:'Work out how parcel dimensions can affect the billed weight for a specific route.',refs:['shipping'],sections:[
    ['Read the route rule before calculating','Actual weight is measured on a scale. Volumetric weight is calculated from the external parcel dimensions. The route tells you which divisor and billing rule apply, so compare routes using their own terms.'],
    ['Run a worked example','A box measuring 50 × 40 × 20 cm has a volume of 40,000 cm³. A route using a divisor of 8,000 gives 5 kg of volumetric weight. With a divisor of 6,000 the same box is about 6.67 kg.'],
    ['Compare with packed scale weight','If the parcel weighs 1.5 kg and the route bills the greater figure, the 8,000-divisor example bills from 5 kg before any applicable rounding. Check the actual route’s increments and minimums.'],
    ['Recalculate when packaging changes','Use the packed box dimensions when you have them. A smaller box can lower volumetric weight, but fragile items may still need room for protection.']
  ]},
  {slug:'lovegobuy-parcel-consolidation',title:'LoveGoBuy parcel consolidation and rehearsal',summary:'Decide which warehouse items to combine and when packed measurements are useful.',refs:['order','shipping'],sections:[
    ['Group inspected items first','In your warehouse, pick the received items that have cleared your own QC review. Keep an unresolved item out of the shipment while you wait for support. Check the permitted item types for each route.'],
    ['Compare combined and split parcels','Estimate a single box, then compare two smaller boxes using the same destination. A larger parcel can exceed a route limit or increase dimensional weight. Separate parcels can have separate starting charges.'],
    ['Check rehearsal when size is uncertain','The official estimator lists rehearsal as an option for more accurate packed size and weight. Review the actual service and fees in your account. Use the resulting size to compare routes again if you proceed.'],
    ['Confirm the final contents','Before paying freight, confirm the warehouse items, delivery address, selected services and final quote. Keep the parcel reference so you can match tracking to the correct contents.']
  ]},
  {slug:'lovegobuy-order-cost',title:'LoveGoBuy order costs and shipping fees',summary:'Build a budget that accounts for the product, domestic delivery and overseas freight.',refs:['fees','order','shipping'],sections:[
    ['Record the price for your variant','Use the price shown for the size, color and quantity at checkout. Write it down in the displayed currency. The amount you saw on a spreadsheet can change with the seller’s price or selected options.'],
    ['Record domestic and international delivery separately','Domestic freight covers the shipment from the seller to the warehouse. International freight depends on the parcel and destination. Use the official fee guide and estimator to see which costs apply at each stage.'],
    ['Compare route totals on equal inputs','Use the same parcel dimensions and weight for each route. Review any selected packing extras and the account’s current offer terms. A coupon can depend on minimum spend or route eligibility.'],
    ['Save both payment records','Keep the order reference and parcel reference with their payment breakdowns. When you compare a later shipment, use those records to distinguish a higher item price from a change in parcel costs.']
  ]},
  {slug:'lovegobuy-size-guide',title:'How to check sizing before ordering on LoveGoBuy',summary:'Compare the seller’s size chart and warehouse measurements for the exact variant.',refs:['order','example'],sections:[
    ['Find the chart for the exact listing','Open the seller page and check whether it offers a chart for your item and variant. Record the unit and which points the diagram measures. A chest width measured flat differs from a full chest circumference.'],
    ['Measure a comparable item','Lay a similar garment that fits you flat. Measure it at the same points shown by the seller. Compare figures and consider the cut you prefer, especially if you wear a layer underneath.'],
    ['Save your choice before paying','Record the selected size, color and seller option label. If the listing offers no usable chart, ask for clarification before ordering. Use the exact option name when describing the item.'],
    ['Check the measurement again in the warehouse','When reviewing QC, compare any shown measurement with your saved chart and note which points were used. Ask for a clearer photo if the tape is angled or the markings are unreadable.']
  ]},
  {slug:'lovegobuy-parcel-tracking',title:'How to track a LoveGoBuy parcel and report a delay',summary:'Find parcel and carrier updates, then send support the information needed to investigate.',refs:['order'],sections:[
    ['Start in the Parcels page','Open your submitted LoveGoBuy parcel and save the parcel reference. Copy the carrier tracking number if one is shown. For multiple parcels, check that the number belongs to the box you expect.'],
    ['Read the latest recorded scan','Use the status, location and timestamp as your starting point. Compare the dates with the delivery estimate for that route. A gap between scans alone does not identify where the parcel is.'],
    ['Compare with the carrier update','If the route provides an official tracking page, compare its latest scan with the LoveGoBuy parcel page. Record any label, handoff or delivery exception message so you can describe it accurately.'],
    ['Contact support with a concise record','When you need help, send the parcel reference, tracking number and last scan date. Mention any delivery notice you received and what you already checked. Keep order and shipment issues tied to the correct references.']
  ]}
]

export { sources }
