const official = 'https://cnshopper.com';
export const sources = {
 order: official+'/shopping-guide/how-to-order',
 faq: official+'/blog/faq-cnshopper-help',
 support: official+'/support/contact-us',
 tracking: official+'/buyer-protection/order-tracking',
 diy: 'https://cnshopper.cn/order_placement',
 register: 'https://m.cnshopper.com/register',
 catalog: 'https://www.cnfanssp.com/AllProducts/6667.html',
};
export const guides = [
 ['signup','CNShopper sign-up and first-order checklist','register',[
 'Open the official registration screen and choose email, Google or Apple if offered. For email, verify that you can receive a code at the address you entered. The referral field is optional on the registration page. Keep verification codes private.',
 'Before ordering, save the seller URL and write down the size, color and quantity. Open the URL again to check that it still shows the same item. A spreadsheet entry helps you find it, but the seller and agent pages show the choices you can actually order.',
 'Use one small order to learn both payment stages. Check the item and domestic delivery at order confirmation. Review the warehouse photos and compare available parcel quotes before paying for international shipment.',
 ]],
 ['spreadsheet','How to use a CNShopper spreadsheet','catalog',[
 'Start with a broad category. Narrow your shortlist using product type and visible details, then open the CNFansSP product page. The seller link there is the one to carry into the agent. Compare current variants and price in the live listing before submitting.',
 'For example, Jersey-60 appears at CNFansSP detail page 6667. Its seller link is a Weidian URL containing itemID=7632511460. Searching an agent for 6667 can select the wrong result because that number only identifies the CNFansSP page.',
 'Keep a shortlist with columns for original URL, variant, seller price and domestic delivery. Record a second price after the agent resolves the URL. If the listing disappears or the variant changes, revisit your shortlist instead of substituting a similarly titled item.',
 ]],
 ['weidian','How to open a Weidian link in CNShopper','order',[
 'Copy the full Weidian item URL, including the itemID parameter, and paste it into the CNShopper search bar. For the Jersey-60 example, the identifying part is itemID=7632511460. Keep the Weidian host and that ID together when you copy.',
 'Check the result against the original seller page. Compare photos, available sizes and colors, then choose the same variant in the agent. If the product is unavailable at the seller, look for an updated listing before trying another import.',
 'If the original page loads but the agent cannot parse it, use the official DIY Order form where appropriate. Add the original URL and the exact variant notes. Check the quote and product eligibility before authorizing purchase.',
 ]],
 ['diy-order','CNShopper DIY Order for links that do not import','diy',[
 'First open the seller page and confirm that it still carries the intended product. If the standard agent search has trouble reading the page, open DIY Order and enter the full seller URL and current product title.',
 'Fill in each requested variant separately. For clothing, list the seller’s size as shown on the chart, the color name and the quantity. Enter the unit price and any domestic delivery stated by the seller, then review what the form requires.',
 'Use the order notes to identify details that might be lost in translation. If the seller offers two nearly identical variants, use the label in the listing and add a clear reference image if needed. Check any revised quote before proceeding.',
 ]],
 ['order-notes','CNShopper order notes for sizes and variants','order',[
 'Write one variant per line using the seller’s actual option names. Include the size, color, quantity and any reference picture needed to distinguish the correct listing. For a jersey, clarify whether the listing offers a custom name or number before requesting one.',
 'Use measurements from a garment that already fits. Compare the same points on the seller’s chart, such as flat chest width and garment length. Check units and whether the chart shows circumference before choosing your size.',
 'At the warehouse, compare the tag and visible details against your notes. If a measurement is missing and fit matters, ask support for the specific angle or measurement you need before the parcel leaves.',
 ]],
 ['payments','CNShopper fees and the two payment stages','order',[
 'Split your budget into the item stage and the parcel stage. The item stage starts with seller price and domestic freight. Check the agent confirmation for any additional charges and use the currency displayed at checkout.',
 'The parcel stage depends on what actually arrives at the warehouse and the route you choose. Record destination, parcel dimensions and weight when comparing quotes. Separate any optional extras shown at checkout so you can compare equivalent choices.',
 'If you are ordering several products, keep individual item costs in your notes and one combined parcel estimate. Update the total after weighing and packaging. This makes it easier to compare the full landed cost rather than the listing price alone.',
 ]],
 ['returns','CNShopper warehouse returns and exchanges','faq',[
 'Check the order photos as soon as you can. Compare the product label, variant and measurements against what you ordered. Save the order number, seller URL and photos showing the specific mismatch.',
 'Contact CNShopper support before submitting the item for international shipping. Ask whether the seller accepts a return or exchange and what deadline, freight charge or evidence applies to this order.',
 'Keep the disputed item out of the outgoing parcel while support reviews it. If several items are ready, decide whether to ship the others separately based on the current quotes and any storage deadlines in your account.',
 ]],
 ['qc-photos','CNShopper QC photos checklist before shipping','order',[
 'Start by matching the warehouse photos to the order number and variant. Use the seller photo for comparison, then check the images of your actual item for visible issues such as damage, wrong labels or missing parts.',
 'For Jersey-60, inspect the size tag, front print and any customization requested. If measurements matter, ask for a flat photo showing a tape measure across the exact point you want checked. A perspective shot can hide the measurement you need.',
 'If you see a mismatch, save the clearest image and tell support what differs from your order. Review their response and the return or exchange options before selecting the item for international shipment.',
 ]],
 ['consolidation','CNShopper consolidation and shipping estimator','order',[
 'List the warehouse items you want to ship together and check that each is ready and reviewed. Consolidation combines selected items into one parcel. Compare the combined quote with separate parcels if your items have different restrictions.',
 'Use the same destination and packed dimensions when comparing routes. Some quotes may depend on the space a box occupies as well as scale weight. Check the billing basis, tracking and item restrictions shown for each available route.',
 'Compare protective packaging with the size and weight it adds. A rigid box can be worth keeping for a fragile item. Review the packed quote and confirm the delivery address before submitting the parcel.',
 ]],
 ['tracking','CNShopper tracking from seller to delivery','tracking',[
 'A domestic tracking number covers the seller-to-warehouse leg. Match it to the order in your account and check whether the warehouse has received and processed the item before looking for international tracking.',
 'After parcel submission, use the parcel’s international tracking number. Record the date and location of the last scan. A carrier handoff can create a gap, so compare the agent’s parcel history with the carrier page.',
 'If a scan asks you to take action or the movement has stalled, contact official support with your order number, parcel number, tracking number and a screenshot of the last scan. Keep these details together so support can identify the affected leg.',
 ]],
];
export const faq = [
 ['How do I sign up for CNShopper?','Open the official registration page and follow the email or sign-in options shown.','register'],
 ['Is a referral code required?','The registration form labels the referral field optional.','register'],
 ['Where should I start browsing?','Use the homepage categories or search to open the corresponding catalog on CNFansSP.','catalog'],
 ['What is the ID for Jersey-60?','The Weidian item ID is 7632511460. CNFansSP uses 6667 for its detail page.','catalog'],
 ['Which link do I paste into CNShopper?','Copy the original marketplace URL on the product detail page.','order'],
 ['Can I paste a Weidian link?','Yes. Paste the full seller URL and check that the imported item and variant match.','order'],
 ['Which other marketplace links are supported?','The official order guide lists Taobao, Tmall and 1688 among the supported sources.','order'],
 ['What if a working link does not import?','Check the original listing, then try the official DIY Order form if appropriate.','diy'],
 ['What does the DIY form ask for?','It asks for a product link and details such as the unit price, quantity and domestic delivery.','diy'],
 ['What should I write in my order notes?','Use the seller’s exact size and color labels, then add quantity and any special instructions.','order'],
 ['When will I see international shipping prices?','The parcel quote is part of the international shipping stage after the items reach the warehouse.','order'],
 ['What are the two payment stages?','Review item and domestic shipping costs first. Review international delivery when submitting a parcel.','order'],
 ['What are warehouse QC photos?','They show the item received for your order so you can inspect it before international shipping.','order'],
 ['Can I verify clothing size from a QC photo?','Check the size tag, and ask for a specific measurement if it is needed and missing.','support'],
 ['What if the warehouse photos show the wrong item?','Send support the order number, expected variant and a photo before submitting the parcel.','support'],
 ['Can I return or exchange a warehouse item?','Ask about eligibility, timing and charges for your seller and order before shipping.','faq'],
 ['Where do I check storage terms?','Review the current terms and the storage information shown for the item in your account.','faq'],
 ['What is package consolidation?','It combines selected warehouse items in an outgoing parcel. Review the packed quote before paying.','order'],
 ['How should I compare shipping lines?','Use the same destination and parcel details, then compare price, restrictions and tracking.','order'],
 ['Why do I see two tracking numbers?','The seller-to-warehouse leg and the international parcel may have separate tracking numbers.','tracking'],
 ['What should I do if parcel tracking stalls?','Check the last carrier scan and share it with official support along with the parcel and tracking numbers.','tracking'],
 ['How do I contact CNShopper?','Use the official website or app support channel. Include the relevant order number and screenshots.','support'],
];
