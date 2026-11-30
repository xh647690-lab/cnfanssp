const official = 'https://www.superbuy.com/en'
export const sources = {
  catalog: ['CNFansSP · Jersey-60', 'https://www.cnfanssp.com/AllProducts/6667.html'],
  guide: ['Superbuy · Shopping guide', official + '/page/noviceguide/'],
  home: ['Superbuy · Homepage', official + '/'],
  help: ['Superbuy · Help Center', official + '/page/help/'],
  freight: ['Superbuy · Shipping cost estimator', official + '/page/query/freight/'],
  register: ['Superbuy · Registration', 'https://login.superbuy.com/en/page/login/?type=register'],
}

export const articles = [
  {
    slug: 'superbuy-spreadsheet', title: 'How to use a Superbuy spreadsheet',
    summary: 'Go from a catalog search to a seller listing, then check the same product in Superbuy.',
    refs: ['catalog','guide'], sections: [
      ['Find a listing you can verify', 'Search by an item name or browse a CNFansSP category. Open the product detail before saving a link. Keep the marketplace, seller URL, and option you want together. A similar name or image can appear in multiple listings, so use the seller URL to identify the item.'],
      ['Follow one example', 'Jersey-60 appears at CNFansSP detail page 6667. The original Weidian link contains itemID=7632511460. Use the CNFansSP page to inspect the listing and choose its Superbuy purchase link when you are ready. Keeping both identifiers lets you return to either page.'],
      ['Check the imported order', 'Compare the product, size, colour, and quantity against the seller page. Recheck the displayed item price and domestic shipping charge before paying. Save the seller URL alongside your order reference so you can find the exact listing again if its headline changes.'],
    ],
  },
  {
    slug: 'superbuy-weidian-link', title: 'How to open a Weidian link in Superbuy',
    summary: 'Identify the Weidian item ID and check whether the product imports correctly.',
    refs: ['catalog','guide'], sections: [
      ['Start with the full seller URL', 'Open the original Weidian listing and copy its complete URL. In a URL such as weidian.com/item.html?itemID=7632511460, the number after itemID identifies the listing. A shop homepage can hold many products, so use the address of the individual item.'],
      ['Open the product in Superbuy', 'On CNFansSP, choose the Superbuy option on the product detail page when available. You can also paste the original seller URL into Superbuy’s product search. Compare the resulting title, photos and options with the source page before submitting an order.'],
      ['Check an incomplete import', 'If the imported page is blank or missing variants, open the seller link again and check whether it still resolves to the same product. If Superbuy offers a manual order form, supply the original URL and exact options. If the item is restricted, check with support before proceeding.'],
    ],
  },
  {
    slug: 'superbuy-qc-photos', title: 'Superbuy QC photos and warehouse inspection',
    summary: 'Use warehouse photos to check the variant and spot visible issues before international shipping.',
    refs: ['home','help'], sections: [
      ['Prepare a reference before ordering', 'Save a screenshot of the seller’s exact colour, size chart and product options. Keep it with the order reference. When your item arrives in the warehouse, compare Superbuy’s photos with that reference so the review stays tied to the specific option you selected.'],
      ['Inspect what the photos can show', 'Start with the overall item and packaging, then zoom in on the size tag, labels and visible seams. Check whether the number of pieces in the photo matches your order. For a concern about measurements or an obscured area, ask if a targeted photo is available.'],
      ['Act while the item is in storage', 'If something looks wrong, record the photo and order reference before contacting support. State which option you ordered and what the photo shows. Ask about inspection, exchange or return eligibility before including the item in a parcel.'],
    ],
  },
  {
    slug: 'superbuy-shipping-calculator', title: 'How to use the Superbuy shipping calculator',
    summary: 'Compare shipping routes using the same destination, weight and parcel dimensions.',
    refs: ['freight','help'], sections: [
      ['Enter comparable parcel details', 'Choose the destination and enter your estimated parcel weight and size. If you only know the weight before warehouse intake, run two scenarios using a compact box and a larger box. This will show whether the route quote is particularly sensitive to volume.'],
      ['Read the route conditions', 'Open the details for each eligible route. Compare item restrictions, weight limits, delivery estimates and what the quoted charge includes. Save the figures for one parcel configuration before changing the inputs, so you can compare rates on the same basis.'],
      ['Recheck after warehouse measurement', 'When packed dimensions and weight are available, run the estimate again. If the total changes substantially, check which input changed and whether the route applies a minimum charge or dimensional billing. Confirm the amount shown on the parcel submission screen.'],
    ],
  },
  {
    slug: 'superbuy-volumetric-weight', title: 'Superbuy volumetric weight and parcel dimensions',
    summary: 'Understand why two parcels with the same scale weight can receive different quotes.',
    refs: ['freight','help'], sections: [
      ['Distinguish the measurements', 'Actual weight comes from a scale. Volumetric weight converts the space occupied by the packed parcel into a weight using a divisor. A route may bill on the greater value, subject to that route’s own rules. Check its divisor and rounding before comparing prices.'],
      ['Compare a worked example', 'Suppose a route uses a divisor of 6,000 for centimetre measurements. A box of 40 × 30 × 25 cm works out to 5 kg volumetric weight. If it weighs 3 kg on a scale and the route takes the greater value, the calculation uses 5 kg before rounding.'],
      ['Estimate the effect of repacking', 'Under the same example rule, a 35 × 28 × 20 cm box comes to about 3.27 kg volumetric weight. Compare both dimensions in the estimator, then check whether the smaller box can protect the contents. Keep the warehouse’s final dimensions handy for any billing question.'],
    ],
  },
  {
    slug: 'superbuy-warehouse-storage', title: 'Superbuy warehouse storage and item deadlines',
    summary: 'Track warehouse arrival dates before deciding when to ship, consolidate or request after-sales help.',
    refs: ['home','help'], sections: [
      ['Track items individually', 'Use the warehouse entry for each order to record when it arrived and what deadline appears in your account. Items from different sellers can arrive on different dates, so a spreadsheet with one row per order is easier to check than a single planned ship date.'],
      ['Plan around the earliest deadline', 'When waiting for another order, compare its expected arrival with the earliest deadline among stored items. Check the current storage and extension terms in the Help Center and account. Keep a reminder a few days before the first deadline to leave time to make a decision.'],
      ['Clear issues before parcel submission', 'Review the inspection photos and resolve any missing pieces, wrong variants or return requests while the items are in storage. When everything is ready, select only the items you want to ship and review the parcel summary before paying.'],
    ],
  },
  {
    slug: 'superbuy-consolidation', title: 'How Superbuy parcel consolidation works',
    summary: 'Decide which warehouse items to ship together and compare a split-parcel estimate.',
    refs: ['home','freight','help'], sections: [
      ['Group compatible items', 'List the warehouse items and identify anything that may require a different route, such as an item with a battery or a fragile product needing extra packaging. Check the current route restrictions before selecting items together. A single restricted item can change the available routes for the entire parcel.'],
      ['Compare one parcel with two', 'Estimate the weight and dimensions for a combined parcel, then estimate the two groups separately. Compare the full cost of all parcels, including any minimum charges. Think about protection and delivery requirements when deciding whether the cheapest option is suitable.'],
      ['Review the parcel record', 'When submitting the parcel, verify the selected warehouse entries and package options. After dispatch, save the parcel reference and tracking number with the order references it contains. That record makes it easier to identify which item belongs to which shipment.'],
    ],
  },
  {
    slug: 'superbuy-parcel-tracking', title: 'How to track a Superbuy parcel',
    summary: 'Distinguish seller delivery from international tracking and collect the details support needs.',
    refs: ['guide','help'], sections: [
      ['Identify which shipment you are tracking', 'A seller’s domestic shipment ends at the Superbuy warehouse. The international parcel starts after you submit a parcel from the warehouse. For an international question, find the parcel reference and tracking number associated with the destination address, then note the selected route.'],
      ['Read the last useful update', 'Record the last scan, its timestamp and whether the carrier has acknowledged receipt. If the route passes to a local carrier, check for a separate last-mile number in the parcel details. Compare the scan with the route’s delivery estimate and any instructions in your account.'],
      ['Send a precise support request', 'If the parcel needs investigation, provide the parcel reference, tracking number, route and last scan. State whether you are checking dispatch, handoff or delivery. For a delivery exception, include the carrier’s notice and keep a copy of any action the carrier requests.'],
    ],
  },
  {
    slug: 'superbuy-returns-refunds', title: 'Superbuy returns and refunds after warehouse inspection',
    summary: 'Prepare a return or exchange request with the order reference and warehouse evidence.',
    refs: ['help'], sections: [
      ['Confirm the issue against the order', 'Compare the warehouse photo with your selected option and the original seller page. If there is a mismatch, record the order reference, the exact variant you ordered and the photo showing what arrived. Separate a wrong variant from a sizing preference when describing your request.'],
      ['Check eligibility and charges', 'Open the relevant after-sales entry and see which options are available for the order. Ask support to confirm deadlines and any return shipping or handling cost. Eligibility can depend on the seller’s policy and order status, so check before committing to an exchange or return.'],
      ['Keep a record until resolution', 'Save the request reference and check it for replies or instructions. If an exchange is approved, compare the new inspection images before shipping. If a refund is approved, check the amount and the account entry shown for that order.'],
    ],
  },
  {
    slug: 'superbuy-sign-up-first-order', title: 'Superbuy sign-up and first order checklist',
    summary: 'Create an account, verify the imported item and plan for both stages of shipping.',
    refs: ['register','guide','freight'], sections: [
      ['Create an account on the official site', 'Open Superbuy’s registration page or select Sign up from its homepage. Complete the account prompts there and sign in before preparing your first purchase. Keep your account details available so you can return to the warehouse and parcel pages after the seller ships.'],
      ['Check the shopping order', 'Open the exact seller listing, paste its URL into Superbuy or follow the matching purchase link, and compare the item details. Choose the variant and quantity. Review the item price and any domestic delivery charge on the order screen before submitting payment.'],
      ['Plan for the international parcel', 'Use the freight estimator to check routes for your destination. When the item arrives, review its inspection photos and check the stored item details. Submit an international parcel once the order is correct and you have compared the available route conditions.'],
    ],
  },
]

export const faq = [
  ['where-search','Where does the catalog search go?','It submits the search to CNFansSP. Try an item name such as Jersey to open the corresponding search results.','catalog'],
  ['product-id','Which ID identifies Jersey-60?','7632511460 is the Weidian item ID. CNFansSP uses 6667 in its catalog URL for the same listing.','catalog'],
  ['register','Where do I register for Superbuy?','Use Superbuy’s official registration page or select Sign up from its homepage.','register'],
  ['spreadsheet','What is a Superbuy spreadsheet?','It is a catalog of seller links you can browse before importing a chosen listing into Superbuy. This catalog sources product data from CNFansSP.','catalog'],
  ['categories','Where do category links open?','Each category tile opens the matching CNFansSP category, where you can browse the full selection.','catalog'],
  ['details','Where can I check the product details?','Tap the product card to open CNFansSP. The original seller link there lets you verify the listing on its marketplace.','catalog'],
  ['buy-link','How do I open a Weidian item in Superbuy?','Follow the Superbuy purchase link on the CNFansSP detail page where available, or paste the full seller URL into Superbuy.','guide'],
  ['manual-order','What should I do if an item imports without options?','Check the original listing. If a manual order form is available, enter the correct seller URL and exact order options.','guide'],
  ['size','How do I select the right size?','Compare the seller’s measurements with a similar item you own and select the matching variant on the order screen.','guide'],
  ['order-total','What do I pay for when ordering an item?','Check the order screen for the item cost and domestic delivery. Review international shipping separately when preparing the parcel.','guide'],
  ['warehouse','Where do my items go first?','The seller ships the item to a Superbuy warehouse, where it can be inspected before you submit an international parcel.','home'],
  ['qc','When can I see Superbuy QC photos?','Check the order or warehouse entry after the item arrives and Superbuy completes its inspection.','home'],
  ['qc-check','What should I look for in QC photos?','Compare the item with the ordered variant. Check the visible colour, labels, included pieces and any visible defect.','help'],
  ['extra-photos','How do I request a closer photo?','Check the available inspection options in your warehouse entry or contact support with the order reference and the area to photograph.','help'],
  ['storage','How do I check my storage deadline?','Open the item’s warehouse entry and check the current storage or extension terms before the listed deadline.','help'],
  ['consolidate','Can I combine orders into one parcel?','Select eligible warehouse items when creating a parcel. Check restrictions on the chosen route before grouping them.','home'],
  ['estimate','How do I calculate Superbuy shipping?','Use the estimator with your destination, parcel measurements, and weight. Open the route details before comparing prices.','freight'],
  ['dimensional','What is volumetric weight?','It is a weight calculated from packed dimensions. Check the specific route’s divisor and billing rule in the estimator.','freight'],
  ['restrictions','How do I check whether an item can ship?','Check the route restrictions for the item type and destination. Ask support about unclear cases before submitting the parcel.','freight'],
  ['tracking','Where can I find the international tracking number?','Open the dispatched parcel in your Superbuy account and use the tracking number shown in its details.','help'],
  ['tracking-delay','What if parcel tracking has stopped updating?','Check the last scan and route estimate. If you contact support, provide the parcel reference, tracking number and last update.','help'],
  ['return','Can I request a return on a warehouse item?','Check the order’s after-sales options and seller policy. Include your order reference and inspection photos when contacting support.','help'],
  ['refund','Where can I check a refund?','Open the after-sales request and check its status and the amount recorded for that order in your account.','help'],
  ['support','What should I include when contacting support?','Supply the order or parcel reference, describe the specific issue, and include relevant photos or tracking information.','help'],
]
