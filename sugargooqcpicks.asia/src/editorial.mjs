export const sources = {
  account: ['Sugargoo account registration', 'https://blog.sugargoo.com/how-to-create-a-sugargoo-account/'],
  weidian: ['Sugargoo guide to Weidian links', 'https://blog.sugargoo.com/how-to-use-weidian-link-sugargoo-superbuy-acbuy-mulebuy-oopbuy/'],
  buying: ['Sugargoo shopping workflow', 'https://blog.sugargoo.com/how-to-buy-from-china-a-step-by-step-guide/'],
  diy: ['Sugargoo DIY order guide', 'https://blog.sugargoo.com/how-to-use-diy-order-on-sugargoo/'],
  features: ['Sugargoo service overview', 'https://blog.sugargoo.com/features/'],
  calculator: ['Sugargoo shipping calculator guide', 'https://blog.sugargoo.com/sugargoo-oopbuy-acbuy-cnfans-shipping-calculator/'],
  rehearsal: ['Sugargoo parcel rehearsal guide', 'https://blog.sugargoo.com/sugargoo-pre-shipment-package-simulation-guide/'],
  tracking: ['Sugargoo parcel tracking guide', 'https://blog.sugargoo.com/how-to-track-your-package-shipping-status-transit-nodes-and-delivery-time-estimates/'],
  catalog: ['CNFansSP product catalog', 'https://www.cnfanssp.com/AllProducts/'],
  jersey: ['CNFansSP Jersey-60', 'https://www.cnfanssp.com/AllProducts/6667.html'],
  competitor: ['Sugargoo Spreadsheet buying guide', 'https://sugargoo.net/spreadsheet.html']
};

const article = (slug, title, description, sections, refs) => ({slug, title, description, sections, refs});
export const articles = [
  article('sugargoo-spreadsheet', 'How to use a Sugargoo spreadsheet', 'Find a listing, verify its seller link and open it in Sugargoo.', [
    ['Start with a category', 'Search for a product type such as “Jersey” or open a CNFansSP category. Open a result and save its full marketplace link. A directory card can help you shortlist a product, while the marketplace listing supplies the seller’s current options.'],
    ['Keep the two IDs straight', 'Jersey-60 appears on CNFansSP at /AllProducts/6667.html. The same detail page lists 7632511460 as the Weidian item ID. Use the full seller URL when importing the item into Sugargoo. A number copied from a directory URL may identify only the directory entry.'],
    ['Check the listing before ordering', 'Compare the seller, product photos and selected option after import. Read any purchase notice and check price and availability for your particular option. If the listing no longer loads, go back to the original marketplace link and confirm whether the seller still offers the product.']
  ], ['catalog','jersey','weidian','competitor']),
  article('weidian-link', 'How to open a Weidian link in Sugargoo', 'Copy the complete Weidian URL and check what Sugargoo imports.', [
    ['Copy the seller’s URL', 'Open the exact Weidian listing and use its share menu to copy the full product link. A standard link includes itemID=. For Jersey-60 that parameter is itemID=7632511460. Copy the entire address so the agent can identify both the marketplace and the listing.'],
    ['Import and compare', 'Paste the link into the Sugargoo homepage search box and run the search. Compare the imported title and photos to the seller page, then select the style, size or colour you want. Check the price after selecting an option because different options may cost different amounts.'],
    ['If the page fails to load', 'Open the seller URL directly and verify that it still points to the intended listing. If Sugargoo shows a restriction or cannot import the item, read the notice and consult support about that specific listing before paying.']
  ], ['weidian','jersey','buying']),
  article('qc-photos', 'How to review Sugargoo QC photos', 'Use warehouse photos to check your order before submitting a parcel.', [
    ['Compare against the order', 'Once warehouse inspection photos appear, open the item alongside your order details. Check the visible colour, pattern and size label against the selected option. For a set, confirm that each component is visible or ask support to verify the quantity.'],
    ['Check what the photos show', 'Look for visible damage, obvious discrepancies and clear labels. Lighting can change how colour appears, and a photograph may omit parts of the product. If a measurement matters, ask whether a close-up with a tape measure can be provided.'],
    ['Resolve differences before packing', 'If an option or component looks wrong, contact support from the relevant order. Include the photo and identify the exact point to check. Confirm the next step with support before adding the item to an international parcel.']
  ], ['features','buying','competitor']),
  article('shipping-calculator', 'How to use the Sugargoo shipping calculator', 'Compare routes using the same destination, weight and parcel dimensions.', [
    ['Enter the packed parcel details', 'Choose the destination and enter the packed weight and dimensions you expect to ship. A coat or shoe box may add more volume than its weight suggests. Use the final packed measurements when available.'],
    ['Compare like for like', 'Keep destination, weight and dimensions fixed while you compare routes. Check each route’s delivery estimate, size or weight limits, and accepted contents. A route that looks cheaper for a small parcel may be unavailable for a larger one.'],
    ['Read the result as an estimate', 'Use the calculator to budget before submitting the parcel. Recheck with measured data after packaging. Where the route bills by volumetric weight, changing the box size can change the estimate even when the goods weigh the same.']
  ], ['calculator','rehearsal']),
  article('volumetric-weight', 'Actual vs volumetric weight on Sugargoo', 'Understand how parcel size affects chargeable weight.', [
    ['Identify the two inputs', 'Actual weight is what the packed parcel weighs on a scale. Volumetric weight represents the space that parcel occupies. It is calculated using the outside length, width and height and the divisor specified for the route.'],
    ['Use the route’s own formula', 'Check the shipping line’s units and divisor before comparing estimates. For a hypothetical line using centimetres and a divisor of 6,000, a 40 × 30 × 25 cm box works out to 5 kg volumetric weight. The line’s billing rules determine which weight it charges and how it rounds.'],
    ['Estimate with the final box', 'An item’s dimensions alone omit padding and packaging. Use rehearsal or the final packed measurements to compare routes with the same inputs. Consider the protection the item needs before requesting any reduction in packaging.']
  ], ['calculator','rehearsal']),
  article('rehearsal-shipping', 'Sugargoo rehearsal shipping explained', 'Get a packed measurement before choosing an international route.', [
    ['When rehearsal helps', 'Rehearsal is most useful when a shipment is bulky, contains several small orders or is close to a route’s size limit. The warehouse simulates the packaging and reports parcel measurements you can use for an estimate.'],
    ['Select the intended items together', 'Choose the warehoused items you plan to include and review the packaging options shown in your account. Check the service terms before submitting it. Use the measured dimensions and weight to rerun the calculator for your destination.'],
    ['Recheck after changing the contents', 'If you change items or packaging after the simulation, the previous measurements may no longer apply. Compare the new estimate and route limits before submitting the final shipment.']
  ], ['rehearsal','calculator']),
  article('diy-order', 'How to use a Sugargoo DIY order', 'Provide the listing details when automatic import cannot read an available item.', [
    ['Check the original listing first', 'Confirm that the product is still listed and check the selected option, amount and seller’s price. Read any restriction displayed by the platform. A DIY order is a manual way to enter product details when automatic import cannot read a listing.'],
    ['Prepare a precise description', 'Use the full seller URL and record the title, quantity, price and exact colour or size as shown. For links with several variants, include the label visible on the seller page so support can match it.'],
    ['Review the order after submission', 'Watch for messages about price changes, missing options or unavailable stock. Use the order’s support channel if the buyer needs clarification, and check any revised amount before accepting it.']
  ], ['diy','weidian']),
  article('parcel-consolidation', 'How to consolidate a Sugargoo parcel', 'Select warehouse items together and compare the packed shipping options.', [
    ['Wait for the required items', 'Check that the items you want together have arrived at the warehouse and that you have reviewed the QC results. Resolve questions about the order first so you can choose the exact items when creating the parcel.'],
    ['Build the parcel in Packing Center', 'Select the items you intend to ship. Review packaging options and run a rehearsal if the final size is uncertain. Compare routes based on destination, accepted contents and packed weight and dimensions.'],
    ['Compare one parcel with a split', 'Consolidation can reduce duplicate packaging, while a larger parcel can exceed route limits or increase volumetric charges. If practical, estimate both configurations with the same destination before submitting.']
  ], ['buying','features','calculator','rehearsal']),
  article('track-sugargoo-parcel', 'How to track a Sugargoo parcel', 'Find the parcel record and interpret the latest tracking event.', [
    ['Open the right record', 'Once an international parcel has been created, open My Parcel and use Check Logistics on the relevant parcel. Match the tracking number to that parcel, especially if your items were sent in separate packages.'],
    ['Read the latest dated event', 'A packed order, carrier handover and a later transit scan represent different stages. Compare the date and location of the last event. If the platform lists a logistics partner, use that carrier’s tracking interface to cross-check the same number.'],
    ['Give support the useful details', 'If the parcel is delayed beyond the route’s estimate, contact support with the parcel number, carrier and last dated tracking event. This identifies the exact shipment and makes it easier to check which stage needs attention.']
  ], ['tracking','features']),
  article('sugargoo-registration', 'How to register for Sugargoo', 'Create an account and find the sections you will use for your first order.', [
    ['Open the official registration page', 'Visit sugargoo.com and choose Register from the sign-in screen. Enter your nickname, email and password, complete the requested verification and review the terms shown by the platform. Use an inbox you can access for verification and future recovery.'],
    ['Sign in and check your account', 'After registration, confirm you can sign in with the same email. Use the password reset flow if you lose access. Check the profile and any settings you need before you place an order.'],
    ['Try a product lookup first', 'Paste a complete marketplace URL into the home search box. Review the imported listing and variant before submitting an order. Later, use My Orders for purchasing updates and My Parcel for international tracking.']
  ], ['account','buying','tracking'])
];

const question = (id, title, answer, ref) => ({id, title, answer, ref});
export const faqGroups = [
  {title:'Catalog and account', items:[
    question('find-product','How do I search the spreadsheet?','Enter a product name, such as Jersey. The search opens matching results on CNFansSP.','catalog'),
    question('browse-categories','Where do category buttons go?','Each button opens the corresponding category on CNFansSP. Use All Products to browse the full catalog.','catalog'),
    question('find-id','Where is product ID 7632511460?','It appears on the CNFansSP detail page for Jersey-60. The detail URL uses page number 6667.','jersey'),
    question('source-data','Where do the product photos come from?','The catalog displays photos linked by CNFansSP. Open the original marketplace listing to compare current seller photos.','catalog'),
    question('register','Where do I register for Sugargoo?','Open Sugargoo’s sign-in page and choose Register. Follow the email verification instructions.','account'),
    question('reset','How do I reset my password?','Use the password recovery option on Sugargoo’s sign-in screen with the email associated with your account.','account')
  ]},
  {title:'Product links and orders', items:[
    question('weidian','How do I import a Weidian item?','Copy the full seller link and paste it into Sugargoo’s search field. Check the imported listing before ordering.','weidian'),
    question('marketplaces','Can I import Taobao and 1688 links?','Sugargoo supports product link search from these marketplaces. Use the full seller listing URL to open an item.','buying'),
    question('broken-link','What if the seller link stops opening?','Try the full original URL on the marketplace. If the listing is unavailable, check with support before paying.','weidian'),
    question('diy','What is a DIY order?','It is Sugargoo’s manual order form for supported products when automatic lookup cannot read the listing.','diy'),
    question('variants','How do I check which option I selected?','Compare the imported size, colour, style and quantity to the original seller listing before submitting.','buying'),
    question('payments','When do I pay international shipping?','Sugargoo’s workflow shows product payment at ordering and international shipping payment after parcel submission.','buying')
  ]},
  {title:'Warehouse and QC', items:[
    question('qc-meaning','What are QC photos?','They show the item during warehouse inspection. Compare the visible item and labels to the order you placed.','features'),
    question('qc-mismatch','What if the QC photo shows a different option?','Contact support from the order and point out the discrepancy before including the item in a parcel.','features'),
    question('consolidation','Can several warehouse items ship together?','Sugargoo’s Packing Center lets you select multiple available items and submit a consolidated parcel.','buying'),
    question('rehearsal','What is rehearsal shipping?','The warehouse simulates packing so you can estimate shipping using measured parcel dimensions and weight.','rehearsal'),
    question('box','Should I change the packaging before shipping?','Compare protection needs and packed size before choosing available packaging options. Rerun the estimate if the dimensions change.','rehearsal')
  ]},
  {title:'Shipping and tracking', items:[
    question('estimate','How do I estimate shipping costs?','Enter your destination and estimated packed measurements into the shipping calculator and compare eligible routes.','calculator'),
    question('weight','What is volumetric weight?','It represents parcel space and uses the package dimensions and the chosen route’s divisor.','calculator'),
    question('different-cost','Why can the final shipping cost change?','The final packed weight or dimensions can differ from your estimates. Check the latest measured values and route.','rehearsal'),
    question('track','Where do I track my parcel?','Open My Parcel and choose Check Logistics for the shipment you want to follow.','tracking'),
    question('delayed','What details should I send about a delayed parcel?','Provide the parcel number, carrier, and last dated tracking event when contacting support.','tracking')
  ]}
];

export const latestQuestions = ['find-product','browse-categories','find-id']
  .map(id => faqGroups.flatMap(group => group.items).find(item => item.id === id));
