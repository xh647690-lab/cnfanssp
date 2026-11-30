const official = 'https://www.superbuy.com/en/';
export const links = {
  catalog: 'https://www.cnfanssp.com/AllProducts/',
  sample: 'https://www.cnfanssp.com/AllProducts/6667.html',
  register: 'https://login.superbuy.com/en/page/login/?type=register',
  shopping: official + 'page/guide/shoppingagent/',
  freight: official + 'page/query/freight/',
  warehouse: 'https://login.superbuy.com/en/page/guide/transportagent/',
  qc: official + 'page/help/#p4_55_helpId1172',
  returns: official + 'page/help/#search_helpId145',
  restrictions: official + 'page/help/#p2_29_helpId1416',
  status: official + 'page/help/#p0_14_helpId21',
  support: official + 'page/about/contactus/',
  kako: 'https://kakobuypicklist.com/',
  competitor: 'https://www.supersheet.net/agent-spreadsheet-guide/',
};

export const faq = [
  {name:'Finding products', entries:[
    ['How do I search the Superbuy spreadsheet?', 'Enter a product name in the search box. Results open on CNFansSP. Try “Jersey” or a specific category to narrow the list.', 'catalog'],
    ['Which ID identifies Jersey-60?', 'The Weidian seller item ID is 7632511460. CNFansSP uses 6667 in its own detail URL. Keep the original marketplace and ID together when sharing the listing.', 'sample'],
    ['Where do the category buttons go?', 'Each category opens the corresponding CNFansSP page. The All Products link opens the complete catalog.', 'catalog'],
    ['Where do the product photos come from?', 'The preview loads product images from CNFansSP. Open the source detail to review the photos attached to that listing.', 'sample'],
    ['Does the displayed price include shipping?', 'The grid shows the CNFansSP listing price. Check the selected variant in Superbuy and estimate domestic or international shipping separately.', 'freight'],
    ['What if the source listing no longer opens?', 'Return to the CNFansSP catalog and look for a current listing. Compare the seller, photos and variants before choosing a replacement.', 'catalog'],
  ]},
  {name:'Registration and ordering', entries:[
    ['Where do I register for Superbuy?', 'Use the official registration page. Your Superbuy account handles orders, warehouse inventory and parcel submissions.', 'register'],
    ['Is the catalog operated by Superbuy?', 'This is an independent product directory using CNFansSP listings. Superbuy handles its own accounts and orders.', 'shopping'],
    ['Where does the Superbuy purchase button go?', 'The button on Jersey-60 opens the Superbuy purchase URL supplied by CNFansSP. Check the imported product and available options on Superbuy before paying.', 'sample'],
    ['How do I submit a Taobao or Weidian link?', 'Copy the full seller product URL and paste it into Superbuy. Verify the seller, listing and selected size or color on the imported page.', 'shopping'],
    ['What if a seller link needs a manual order?', 'If Superbuy offers a manual form, enter the seller URL and specify the exact variant and quantity. Ask support if availability or the item price is unclear.', 'shopping'],
    ['Where can I follow my order status?', 'Check the order in your Superbuy account. Seller dispatch, warehouse intake and international tracking describe different stages.', 'status'],
  ]},
  {name:'QC and warehouse', entries:[
    ['Where do I find Superbuy QC photos?', 'After warehouse intake, open the item in My Warehouse and review its inspection photos. Availability and coverage depend on the order and inspection service.', 'qc'],
    ['How can I check the size using QC photos?', 'Look for the size label first. If the fit depends on a measurement, request the exact points you need, such as pit to pit or shoulder to hem.', 'qc'],
    ['Can I request a more detailed photo?', 'Check the item’s available inspection options. Identify the exact view you need, such as the label or a close-up of a seam.', 'qc'],
    ['Can I combine items from different orders?', 'Select eligible stocked items in My Warehouse when preparing a parcel. Compare the packed size and available routes before submitting.', 'warehouse'],
    ['How long can I store an item?', 'Superbuy advertises an initial free storage period. Check the deadline displayed for each item because purchases can reach the warehouse on different dates.', 'warehouse'],
  ]},
  {name:'Shipping and returns', entries:[
    ['How do I estimate Superbuy shipping costs?', 'Enter the destination, warehouse, weight, dimensions and item category in the official estimator. Run it again with the packed measurements once available.', 'freight'],
    ['Why do parcel dimensions affect shipping?', 'Some routes bill using volumetric weight when it exceeds measured weight. Compare the rules of the routes available for your parcel.', 'freight'],
    ['Where can I check shipping restrictions?', 'Review Superbuy’s mail restrictions and the selected route’s requirements before submitting. Item classification can change which lines are available.', 'restrictions'],
    ['What should I do if the item is damaged or wrong?', 'Open the order, save the warehouse photos and request after-sales help before submitting the parcel. Eligibility and deadlines depend on the order.', 'returns'],
    ['Where do I ask about a delayed parcel?', 'Check international tracking in your account. Contact Superbuy with the parcel number, last scan and the date the status stopped changing.', 'support'],
  ]},
];

export const articles = [
  {
    slug:'superbuy-spreadsheet', title:'How to use a Superbuy spreadsheet', keyword:'superbuy spreadsheet',
    summary:'Find the seller listing, confirm the item ID and open the correct Superbuy order page.',
    sections:[
      ['Search the catalog with a product term', 'Start with the product type or a distinctive detail. “Jersey” is a useful test because it opens matching results on CNFansSP, where you can compare thumbnails before opening a listing. If several results have similar names, keep the detail URL with the item you selected. A saved search alone may show a different order of results the next time you visit.'],
      ['Follow Jersey-60 from the sheet to the seller', 'CNFansSP lists Jersey-60 at /AllProducts/6667.html and displays Weidian item ID 7632511460. The first number identifies the catalog page. The second identifies the seller listing. Open the original Weidian link and compare the listing photos and variant labels before relying on the spreadsheet price.'],
      ['Check the handoff before you order', 'Use the Superbuy link supplied on the detail page when it is available. In Superbuy, confirm the selected color, size, quantity and current item price. Save the seller URL, exact variant and order reference together if you plan to check the warehouse photos later.'],
    ], sources:['sample','shopping','competitor'],
  },
  {
    slug:'superbuy-weidian-link', title:'How to open a Weidian link in Superbuy', keyword:'superbuy weidian link',
    summary:'Use the full seller URL and check that Superbuy imported the same product and options.',
    sections:[
      ['Copy the actual item page', 'A Weidian product URL contains an itemID parameter. For the Jersey-60 example, that value is 7632511460. A shop homepage or a screenshot cannot point to the selected listing as reliably as the full item URL. If a shared short link opens a marketplace page, copy the resolved product page from your browser.'],
      ['Check the product after importing the link', 'Paste the seller URL into Superbuy’s search box or use the Superbuy link on the CNFansSP product page. Compare the title, main photo and seller with the original. Color codes can look similar, so check the thumbnail alongside the label. If the listing has changed or an option cannot be selected, confirm availability before paying.'],
      ['Handle an incomplete import', 'If Superbuy offers a manual order form, use the original product link and give the exact option, quantity and any seller instructions. Copy the option label as displayed and add a description only if it helps Superbuy identify the right variant. Follow any restrictions shown by the platform and contact support when the order cannot be completed.'],
    ], sources:['sample','shopping','support'],
  },
  {
    slug:'superbuy-taobao-links', title:'How to buy from Taobao with Superbuy', keyword:'superbuy taobao',
    summary:'Import a Taobao listing and verify the price, size and variant before submitting the order.',
    sections:[
      ['Start with a direct listing link', 'Open the seller’s product page before you paste the link into Superbuy. A search results page can include several products and will not identify a single size or color. Keep the original listing URL handy so you can compare the imported product image and options.'],
      ['Review the selected variant', 'On a Taobao listing, the lowest displayed price can belong to a different option. In Superbuy, select the intended size and color before recording the price. Check whether product measurements refer to the garment or the wearer. Flat measurements can be compared with a garment you already own when the seller uses the same measurement points.'],
      ['Plan for two shipment stages', 'Review the item charge and any domestic delivery fee before submitting the order. Once it reaches the Superbuy warehouse, check its photos and request international delivery separately. If the imported listing is incomplete, consult the shopping guidance or use the manual form if Superbuy offers it for that product.'],
    ], sources:['shopping','qc','freight'],
  },
  {
    slug:'superbuy-1688-orders', title:'Superbuy and 1688 orders: check quantity and variants', keyword:'superbuy 1688 order',
    summary:'Read minimum quantities, tier prices and option rules before submitting a 1688 listing.',
    sections:[
      ['Check quantity at the variant level', 'A 1688 seller may set a minimum order or display tier prices based on quantity. Check the seller’s listing and the selected option. If you want two colors in small quantities, confirm whether the minimum applies to the combined order or to each color with the seller or the agent.'],
      ['Calculate the cost of the actual basket', 'Use the price tier that applies to the quantity you can order. Compare the resulting item total and domestic shipping charge. If the seller lists a multipack, confirm whether the displayed quantity means individual units or packs. Keep the exact variant names with your request to avoid a substitution.'],
      ['Confirm the purchasing and delivery rules', 'Consult Superbuy’s shopping guidance for 1688 before submitting. At warehouse intake, compare counts and labels with your order notes. When estimating international shipping for several units, include the packaging weight and dimensions and check the category against the available routes.'],
    ], sources:['shopping','qc','freight'],
  },
  {
    slug:'superbuy-qc-photos', title:'Superbuy QC photos: what to check before shipping', keyword:'superbuy qc photos',
    summary:'Verify the received item and request a specific photo when the standard views leave a gap.',
    sections:[
      ['Match photos to the warehouse item', 'Open the item in My Warehouse and compare the size label, color and quantity with the order. Use the current warehouse photos for this check. A seller image shows how the listing was presented and may differ from the exact unit the warehouse received.'],
      ['Check the details that affect whether you keep it', 'Look at labels, hardware, seams and visible damage. For sizing, ask for a photo of the measurement you will actually use to decide, such as the width across the chest with the garment laid flat. Specify the measurement endpoints and the desired units. For a marked spot, describe its location and request a close-up.'],
      ['Decide before submitting the parcel', 'If the photos show a wrong variant or a defect, keep the order number and relevant photo and check the after-sales options while the item is still in storage. If a photo cannot resolve the issue, ask support before shipping. Review the inspection rules to see what the service covers for your item.'],
    ], sources:['qc','warehouse','returns'],
  },
  {
    slug:'superbuy-shipping-calculator', title:'How to use the Superbuy shipping calculator', keyword:'superbuy shipping calculator',
    summary:'Compare available routes using the destination, estimated weight, dimensions and category.',
    sections:[
      ['Enter the destination and parcel details', 'Select the destination and warehouse in the official calculator. Enter the estimated packed weight in grams, dimensions in centimeters and item category. When you only have the seller’s product dimensions, leave room for the shipping box and packing material.'],
      ['Compare routes on the same inputs', 'Use identical destination, dimensions, weight and categories for each route comparison. Note the displayed price and the relevant size or item restrictions. A route that accepts a small parcel may be unavailable after adding another item, even when the total weight stays within its limit.'],
      ['Recheck when the warehouse measures the box', 'Update the estimate with the finished parcel’s measurements before submitting it. For a bulky shipment, compare a combined box with two plausible smaller boxes using each route’s rules. Keep international shipping separate from the goods price and domestic delivery when comparing the total outlay.'],
    ], sources:['freight','restrictions','warehouse'],
  },
  {
    slug:'superbuy-volumetric-weight', title:'Superbuy volumetric weight and parcel size', keyword:'superbuy volumetric weight',
    summary:'See how a larger box can change billable weight and compare packing choices in the calculator.',
    sections:[
      ['Use the packed dimensions', 'Check the outer length, width and height of the parcel. A light box can take up enough space to be charged by volume on some routes. For example, if a route uses a divisor of 6,000 for centimeters, a 40 × 30 × 25 cm box corresponds to 5 kg of volumetric weight. Confirm the divisor and rounding rules on the specific route.'],
      ['Compare measured weight and route rules', 'If that box physically weighs 3 kg and the route charges the higher of measured and volumetric weight, the 5 kg figure is the relevant starting point before rounding. Other routes may use a different divisor or charging method. A smaller box can help only if the parcel still meets the carrier’s restrictions and has adequate protection.'],
      ['Model another packing option', 'Change the calculator inputs one at a time to see which dimension materially affects the estimate. Keep the destination and item classification constant. After the warehouse packs the parcel, use its measured dimensions to run the final comparison.'],
    ], sources:['freight','restrictions'],
  },
  {
    slug:'superbuy-warehouse-consolidation', title:'Superbuy warehouse storage and parcel consolidation', keyword:'superbuy warehouse consolidation',
    summary:'Track arrivals, inspection decisions and storage deadlines when combining several orders.',
    sections:[
      ['Group orders by arrival and deadline', 'As items reach My Warehouse, record each order’s arrival and the storage deadline displayed in your account. Compare the earliest deadline with the expected arrival of any order you are still waiting for. This gives you a concrete date for deciding whether to wait or ship ready items.'],
      ['Decide which items are ready to ship', 'Review photos, labels and quantities for each item before adding it to a parcel. Keep items with a pending return or photo request out of the shipment. Check whether one item’s category affects the available routes for the entire box.'],
      ['Compare a combined box with smaller parcels', 'Estimate the weight and packed dimensions for each option. Include any materials needed to protect fragile goods. Compare eligible routes and your storage timeline before submitting. Consolidation can reduce the number of parcels, while a larger box can change the line’s price or eligibility.'],
    ], sources:['warehouse','qc','freight'],
  },
  {
    slug:'superbuy-returns-and-refunds', title:'Superbuy returns and refunds: what to prepare', keyword:'superbuy returns and refunds',
    summary:'Document a damaged, missing or incorrect item and check eligibility before it leaves the warehouse.',
    sections:[
      ['Start from the order and its current status', 'Open the order in Superbuy and check whether the item is still with the seller, in warehouse storage or already assigned to an international parcel. Check the applicable return terms and request deadline. A product that has already shipped internationally may require a different after-sales process.'],
      ['Give support specific evidence', 'Record the seller link, order number and the exact variant you selected. Attach the warehouse photo showing the issue and explain the difference in one or two clear sentences. For damage, describe the location and extent. For a wrong item, pair the order option with the label or photo of what arrived.'],
      ['Confirm the next step and its cost', 'Check whether the seller accepts a return or exchange, whether a domestic return shipment is required, and what costs apply. Keep the item out of a parcel while the request is open. Use the status shown in your account and the official support response to track the resolution.'],
    ], sources:['returns','qc','support'],
  },
  {
    slug:'superbuy-vs-cnfans-kakobuy', title:'Superbuy, CNFans and Kakobuy spreadsheets: compare the same listing', keyword:'superbuy vs cnfans spreadsheet',
    summary:'Use one original seller URL to compare routes, inspection options and order costs across agents.',
    sections:[
      ['Keep the seller and variant constant', 'Start with a product found in a spreadsheet and open the original marketplace page. Save the full URL and the desired color, size and quantity. This lets you compare the same offer when you encounter related searches such as CNFans spreadsheet or Kakobuy spreadsheet. Avoid drawing a price comparison from similar photos alone.'],
      ['Separate directory usability from order costs', 'A directory comparison can focus on search, product categories and whether the original link is easy to find. An agent comparison should use the selected variant’s price, domestic shipping, inspection options and a shipping estimate for the same destination and box dimensions. Check the service’s own terms where the result matters.'],
      ['Record what you verified', 'Keep a short list of the seller URL, variant, quoted item total, eligible routes and the date you checked. If an agent displays different options or does not import the product, leave that entry unresolved until you can confirm the match. Compare current values when you are ready to order.'],
    ], sources:['kako','competitor','freight'],
  },
];
