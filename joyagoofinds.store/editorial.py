OFFICIAL = 'https://joyagoo.com/page?slug=shopping-assistant-guidance'
CATALOG = 'https://www.cnfanssp.com/AllProducts/'
SAMPLE = CATALOG + '6667.html'
QC = 'https://qc-checker.com/qc-checker/joyagoo'
COMPETITOR = 'https://joyagoowithqc.com/about'
REGISTER = 'https://joyagoo.com/register'
WEIDIAN = 'https://weidian.com/item.html?itemID=7632511460'

GUIDES = [('spreadsheet',
  'How to buy on JoyaGoo from a spreadsheet',
  'Follow one item from CNFansSP to the warehouse and then into a parcel.',
  [('Start with the seller listing',
    'Open the CNFansSP detail, follow its marketplace link and copy the full seller URL. Paste it into '
    'JoyaGoo. Compare the seller, photos and listing ID before choosing a size or color.'),
   ('Separate the two payments',
    'At the product step, review the variant, quantity and domestic delivery charge. Once the parcel is '
    'packed, choose an international route and review the separate shipping quote.'),
   ('Approve the item before dispatch',
    'When the order shows QC Completed, compare its warehouse photos against your choice. If it '
    'matches, add it to the parcel. If it differs, open the after-sales request from that order and '
    'attach the relevant photo.')],
  [('CNFansSP sample', 'https://www.cnfanssp.com/AllProducts/6667.html'),
   ('JoyaGoo shopping guidance', 'https://joyagoo.com/page?slug=shopping-assistant-guidance')]),
 ('weidian-links',
  'How to open a Weidian link on JoyaGoo',
  'Check the seller ID and recover from a broken product link.',
  [('Read the numbers in context',
    'In this catalog, Jersey-60 is at /AllProducts/6667.html. Its original Weidian URL contains '
    'itemID=7632511460. Save both for cross-checking. A catalog path can take you back to the discovery '
    'card while the marketplace ID identifies the seller listing.'),
   ('Import the seller URL',
    'Open the original link from the catalog detail. Copy the entire Weidian address, including its '
    'itemID, into JoyaGoo. For the catalog’s direct JoyaGoo button, compare the loaded title and '
    'variant to the seller listing before choosing a quantity.'),
   ('Recover a failed import',
    'Open the source by itself to distinguish a seller listing that is unavailable from a failed '
    'import. When the source opens but JoyaGoo cannot parse it, its shopping guidance describes DIY '
    'orders for cases where automated lookup is unavailable. Provide the exact link and option and '
    'confirm the quote before paying.')],
  [('Original Weidian sample', 'https://weidian.com/item.html?itemID=7632511460'),
   ('JoyaGoo shopping guidance', 'https://joyagoo.com/page?slug=shopping-assistant-guidance')]),
 ('qc-photos',
  'JoyaGoo QC photos checklist',
  'Use the order’s warehouse photos to evaluate the item you received.',
  [('Compare the ordered variant',
    'Open your order and record color, size and quantity. Compare the label and visible measurements '
    'with those values. On a jersey, check front and back prints and requested numbering.'),
   ('Ask for a specific angle',
    'If the tag is obscured, ask for a close-up of that tag. For measurements, specify the two points '
    'to measure, such as armpit to armpit with the jersey laid flat.'),
   ('Record a mismatch',
    'Save the photo that shows the issue and the option you ordered. Open the after-sales request while '
    'the item is in the warehouse and check the deadline shown on the order.')],
  [('JoyaGoo shopping guidance', 'https://joyagoo.com/page?slug=shopping-assistant-guidance'),
   ('JoyaGoo QC Checker', 'https://qc-checker.com/qc-checker/joyagoo')]),
 ('sign-up',
  'How to buy on JoyaGoo',
  'Follow one listing from CNFansSP to the warehouse and checkout.',
  [('Where do I register?',
    'Use the header registration button to open the official JoyaGoo registration page.'),
   ('Check the imported listing',
    'Paste the full seller link into the JoyaGoo search box. Compare the listing title, pictures and '
    'selectable options with the seller page. Review the domestic shipping amount and quantity before '
    'paying for the item. If the imported page lacks the option you saw, ask support before '
    'substituting a similar one.'),
   ('Check the item before booking delivery',
    'Domestic seller dispatch and international parcel dispatch are different events. When QC is '
    'complete, review the photos from the order record while return or exchange options are still '
    'visible. Select the accepted items in the warehouse, compare available international services, and '
    'record the parcel number after submission.')],
  [('JoyaGoo registration', 'https://joyagoo.com/register'),
   ('JoyaGoo shopping guidance', 'https://joyagoo.com/page?slug=shopping-assistant-guidance')]),
 ('taobao-1688',
  'How to import Taobao and 1688 links into JoyaGoo',
  'Verify the marketplace, quantity and variant before confirming a third-party order.',
  [('Copy the product page',
    'Open the listing from the CNFansSP detail and copy the full product URL. Paste it in JoyaGoo '
    'search. A seller storefront may contain several nearly identical listings, so use the item page '
    'itself.'),
   ('Check quantity and tiers',
    'Compare the unit price at your intended quantity with the listing. Look for a minimum quantity and '
    'verify how many pieces are represented by the selected option.'),
   ('Match variations',
    'Compare the source option photo, label and size chart with the JoyaGoo dropdown. For a missing '
    'variant, keep the source URL and the exact option label when contacting support.')],
  [('JoyaGoo shopping guidance', 'https://joyagoo.com/page?slug=shopping-assistant-guidance')]),
 ('shipping-cost',
  'How to estimate JoyaGoo shipping costs',
  'Compare quotes using the same destination, size and weight.',
  [('Prepare comparable inputs',
    'Select the destination and enter the packed weight and dimensions wherever the estimate supports '
    'them. Keep the contents and packaging assumptions identical for each route. Comparing a pre-pack '
    'guess for one service with a measured parcel for another hides the effect of packing.'),
   ('Record what each quote covers',
    'Compare the available service, its estimated delivery window and optional charges shown during '
    'parcel submission. For a light but bulky parcel, check whether the route bills according to '
    'volume. Use the route’s published calculation where available because divisors and billing '
    'increments can vary.'),
   ('Recheck with packed measurements',
    'After rehearsal, use the updated figures to revisit your comparison and check any route '
    'restrictions. Keep the actual checkout total separate from the item price and first domestic '
    'shipping payment when you reconcile your spending.')],
  [('JoyaGoo shopping guidance', 'https://joyagoo.com/page?slug=shopping-assistant-guidance'),
   ('JoyaGoo rehearsal packing', 'https://mapi.joyagoo.com/help-center/joyabuy-rehearsal-packing/')]),
 ('parcel-tracking',
  'How to track a JoyaGoo parcel',
  'Use the reference that corresponds to the parcel’s current leg.',
  [('Check the domestic leg',
    'Before the item reaches the warehouse, use the order record to check seller dispatch and domestic '
    'tracking. A single parcel may eventually contain orders that arrived on different days.'),
   ('Switch to the parcel number',
    'After international dispatch, open the parcel record and use the tracking reference assigned to '
    'that shipment. Save the carrier name and timestamp of the latest scan.'),
   ('Report a stalled shipment',
    'Use the parcel support entry with the parcel number, tracking number, shipping line and last scan. '
    'Include any delivery or customs message the carrier displayed.')],
  [('JoyaGoo shopping guidance', 'https://joyagoo.com/page?slug=shopping-assistant-guidance')]),
 ('returns',
  'JoyaGoo returns and exchanges after QC',
  'Document a mismatch and check order eligibility promptly.',
  [('Find the relevant order',
    'Open the QC record and match it to your seller listing and selected option. Save the photos and '
    'identify a specific discrepancy, such as a wrong size tag or the number of pieces received.'),
   ('Check the available action',
    'The official shopping guide asks customers to raise a QC return or exchange within five days after '
    'inspection. Use the active action shown on the order and confirm seller eligibility, deadlines and '
    'any related charges with support. If you are choosing between a refund and replacement, check the '
    'expected timing.'),
   ('Wait for the decision before shipping',
    'Keep the item out of the outgoing parcel while the request is being reviewed. If you accept a '
    'replacement, review its incoming QC; if the seller accepts a return, record the resolution '
    'alongside the original order.')],
  [('JoyaGoo shopping guidance', 'https://joyagoo.com/page?slug=shopping-assistant-guidance')]),
 ('size-chart',
  'How to check jersey sizing before ordering',
  'Use the seller’s measurements and QC photos for a listing-specific fit check.',
  [('Measure a jersey you own',
    'Lay it flat and measure chest width and body length from consistent points. Record the units and '
    'compare them to the seller’s chart for the specific listing.'),
   ('Check the chosen option',
    'For Jersey-60, start at CNFansSP and confirm the Weidian ID. Check whether the selected option '
    'includes printing or other customization and ask the seller when the variation label is unclear.'),
   ('Verify at the warehouse',
    'Compare the tag with the order. If measurements matter, request a photo with a tape placed at the '
    'same points you used at home before approving dispatch.')],
  [('JoyaGoo shopping guidance', 'https://joyagoo.com/page?slug=shopping-assistant-guidance'),
   ('CNFansSP jersey sample', 'https://www.cnfanssp.com/AllProducts/6667.html')]),
 ('warehouse',
  'JoyaGoo warehouse storage and parcel consolidation',
  'Plan consolidation around each item’s warehouse deadline.',
  [('Track each stored item',
    'JoyaGoo’s guidance describes 90 days of free storage. Read the dates displayed for each item in '
    'the warehouse and use the earliest expiry when deciding how long to wait.'),
   ('Compare one parcel with two',
    'Check route limits for the combined dimensions and contents. Compare the final shipping quote for '
    'a single parcel against separate quotes if the combined shipment exceeds a size band.'),
   ('Handle delayed items',
    'If another seller has not dispatched, check whether extending storage is offered and compare its '
    'fee with shipping the ready items separately.')],
  [('JoyaGoo shopping guidance', 'https://joyagoo.com/page?slug=shopping-assistant-guidance')])]

FAQ = [('Where does the catalog data come from?',
  'Product titles and images are read from CNFansSP. Open its detail page for the source listing.'),
 ('How do I search by product name?',
  'Type a name or category in the homepage search. CNFansSP opens its matching results.'),
 ('Which listing is 7632511460?',
  'It is the original Weidian item ID for Jersey-60. The CNFansSP detail page is numbered 6667.'),
 ('Where do category links go?', 'Each category opens its corresponding CNFansSP category page.'),
 ('Where do I register?',
  'Use the header registration button to open the official JoyaGoo registration page.'),
 ('How do I import a Weidian link?',
  'Paste the complete Weidian seller link into JoyaGoo’s official product search and compare the result '
  'with the seller page.'),
 ('Does JoyaGoo support Taobao and 1688?',
  'Its official shopping guidance lists both. Use the exact seller URL to import a specific product.'),
 ('What if a link cannot be imported?',
  'Check whether the seller page still loads. The official guide describes DIY orders for eligible '
  'listings that need manual entry.'),
 ('Which price should I use to make a decision?',
  'Confirm the current price for the exact option in JoyaGoo and include any domestic shipping shown at '
  'checkout.'),
 ('How do I choose a size?',
  'Use the current seller measurements. For fit-critical items, compare the relevant measurement '
  'against a garment that fits.'),
 ('When will I see QC photos?',
  'The official workflow shows inspection photos in the order record after the warehouse receives and '
  'checks the item.'),
 ('What should I check in QC?',
  'Compare the actual selection, size tag, quantity and condition. Request a clearer angle or '
  'measurement if a key detail is missing.'),
 ('Can I ask for additional photos?',
  'Check the available warehouse services on the order and verify any fee before submitting the '
  'request.'),
 ('When should I raise a QC return?',
  'Review the order promptly. The official guide asks users to raise QC returns or exchanges within '
  'five days after inspection.'),
 ('How long does warehouse storage last?',
  'JoyaGoo’s published guidance describes 90 free days. Check the deadline and renewal option shown for '
  'each item.'),
 ('Can I combine several orders?',
  'Use the warehouse parcel flow to select eligible stored items together and check the shipping '
  'restrictions for the combined contents.'),
 ('What is rehearsal packing?',
  'It provides packed measurements and an updated quote for the selected route. Review the terms shown '
  'in your parcel.'),
 ('What is volumetric weight?',
  'It expresses the size of a parcel as a billing weight. Check whether your selected route applies it '
  'and how it calculates it.'),
 ('Where do I see international shipping options?',
  'Choose the destination and items in the parcel flow to see the services and terms currently '
  'available.'),
 ('Can I track the international parcel with the seller tracking number?',
  'Use the tracking number shown in the JoyaGoo parcel record for the international leg. The seller '
  'dispatch number identifies the domestic leg.'),
 ('Where can I get help with a paid order?',
  'Contact JoyaGoo from the relevant order or parcel record and include its reference, the issue and '
  'any supporting photos.'),
 ('What if the color is wrong?',
  'Save the ordered option and a QC photo, then request after-sales review before shipping.'),
 ('What if my parcel stops updating?',
  'Contact parcel support with the tracking reference, carrier and most recent scan.'),
 ('What does my first payment cover?', 'Review the item price and domestic delivery charges shown at checkout.')]
