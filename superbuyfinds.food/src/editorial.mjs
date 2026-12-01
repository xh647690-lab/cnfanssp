export const help = 'https://www.superbuy.com/en/page/help/';
const official = 'https://www.superbuy.com/en/';
const guide = official + 'page/shopguidelines/';
const calc = official + 'page/query/freight/';
const catalog = 'https://www.cnfanssp.com/AllProducts/';
const sample = catalog + '6667.html';

export const articles = [
  ['superbuy-spreadsheet', 'How to use a Superbuy spreadsheet', 'Build a shortlist, compare seller options and carry the correct link into your order.', catalog, [
    ['Start with the catalog', 'Search CNFansSP by the item type, or start in a category. Compare a few listings and open the item detail before recording a link. Save the title, original marketplace link and the date you checked it. The catalog is a starting point for comparison and the seller page is where you check the options currently offered.'],
    ['Keep a usable shortlist', 'Record the seller, listing ID, size or color and the price shown for that option. A product title can cover several variants at different prices. For clothing, measure a garment you already own and compare it with the seller’s size chart using the same measurement points.'],
    ['Hand off to Superbuy', 'Use the complete seller URL. Once Superbuy imports the listing, compare the seller and the variant against your shortlist before checking out. Review the item and domestic delivery charges separately from the later international parcel charge.']]],
  ['weidian-links', 'How to open a Weidian link in Superbuy', 'Keep the Weidian item ID attached to the full seller URL.', sample, [
    ['Identify the original listing', 'Open the Weidian link from the CNFansSP detail page. Jersey-60, for example, has a Weidian item ID of 7632511460. Keep that value with the original marketplace URL so you can recover the listing even if the spreadsheet entry changes.'],
    ['Check the imported product', 'Paste the complete Weidian address into Superbuy’s product search or use the Superbuy button supplied by the catalog. Compare the returned seller, title, listing images and chosen option with the original listing. A matching ID gives you a stable reference when translated names differ.'],
    ['If product fields are missing', 'First confirm the seller link still opens and the chosen option exists. If Superbuy only shows an empty product shell or zero price, reopen the link from Superbuy search or use its shopping enquiry service to check eligibility. Review the live price before continuing.']]],
  ['link-converter', 'Superbuy link converter guide for Taobao, Weidian and 1688', 'Match the marketplace, listing ID and exact variant before checkout.', guide, [
    ['Collect the seller URL', 'Open the marketplace’s listing and copy its product detail URL. If you got a short link, open it first and check the destination is still the specific listing. Separate the marketplace ID from any ID used by a catalog or shopping agent.'],
    ['Import and compare', 'Paste the entire product URL into Superbuy search. Compare the marketplace, seller and listing image before choosing the variant. For wholesale listings also check pack size and minimum quantity because an advertised unit price may apply only above a quantity threshold.'],
    ['Save a reliable record', 'Keep the original listing URL with your chosen variant and record any seller notes you will need later. If the product is unavailable or the import loses variant information, use Superbuy’s official help or shopping enquiry before ordering.']]],
  ['qc-photos', 'How to review Superbuy QC photos', 'Use warehouse inspection images to check the items in your order.', help, [
    ['Know which photos you have', 'Seller photos show the listing. Warehouse inspection photos, when available, show the items received for your order. Community QC examples can help you recognize likely details, but use your own warehouse photos when deciding whether to ship your parcel.'],
    ['Check against your order', 'Compare the item count, color, visible condition and any labels that identify the ordered option. Zoom in on features that commonly vary, such as print placement, seams and fastenings. Keep a copy of your order notes so the comparison is specific.'],
    ['Act while the item is in the warehouse', 'If a measurement or detail is unclear, check the service options and request a close-up if available. Report a mismatch through the order’s after-sales workflow and review the available return window before submitting the parcel.']]],
  ['shipping-calculator', 'How to use the Superbuy shipping calculator', 'Compare routes with destination, packed weight, dimensions and item type.', calc, [
    ['Enter the actual destination', 'Start with the country or region you will ship to. Select the relevant item type and warehouse where the calculator requests them. Keep the destination consistent when comparing routes so the quoted services are comparable.'],
    ['Measure the packed parcel', 'Enter gross weight and external box dimensions. Routes can use different chargeable-weight rules, so compare rates using the same dimensions and check the route’s own limits. A light bulky box can cost more to ship than its scale reading suggests.'],
    ['Compare the complete route', 'Record the estimate, stated delivery window, item restrictions and tracking or compensation terms. When the parcel is packed, compare the updated measurements with your estimate before selecting a route.']]],
  ['volumetric-weight', 'Actual vs. volumetric weight on Superbuy', 'Understand why two parcels of the same weight can have different quotes.', calc, [
    ['Start with two measurements', 'Actual weight is the scale reading for the packed parcel. Volumetric weight represents the space the parcel occupies. Follow the selected route’s rules for units, divisor and rounding. Do the comparison using the final outer dimensions.'],
    ['Run two parcel estimates', 'Use one estimate with the expected packaging and another with a smaller practical box. Keep the contents and destination the same. Compare the resulting eligible routes because a change in box size can affect eligibility as well as price.'],
    ['Keep necessary protection', 'Select packaging based on the item’s needs. A smaller box makes sense only if the contents still have adequate protection. Review add-on packaging costs and the route’s compensation terms along with the rate.']]],
  ['warehouse-consolidation', 'How Superbuy warehouse storage and consolidation work', 'Track arrivals and decide which items belong in the same parcel.', help, [
    ['Track items separately', 'Individual seller orders can reach the warehouse at different times. Record the warehouse arrival date and storage deadline for each order. Review any outstanding inspection or return requests before combining items.'],
    ['Group compatible items', 'Put items together only after checking destination restrictions and parcel dimensions. Combining products can change the category and eligible shipping routes. Use the same destination to compare one consolidated parcel with two smaller ones.'],
    ['Review before submitting', 'Check every line against your warehouse list, confirm the delivery address and review available packing services. Keep an order-to-parcel record so you can identify the relevant tracking number for each product later.']]],
  ['rehearsal-shipping', 'How to plan a Superbuy parcel with Shipping Expert', 'Prepare packing instructions and compare the resulting route options.', calc, [
    ['Decide what you need checked', 'Use assistance when your shipment needs specific packaging or when estimated dimensions make route comparison difficult. Check the current Shipping Expert options and fees on Superbuy before adding a service.'],
    ['Write specific instructions', 'List the warehouse items that should be included and identify which packaging or protective materials must stay. Note which items may be packed separately if needed. Clear instructions help staff estimate a parcel that matches your priorities.'],
    ['Use the measured result', 'Compare available routes using the resulting weight and dimensions. Confirm any remaining changes to packaging before you submit payment, since adding or removing items can change the final quote.']]],
  ['returns-refunds', 'How to request a Superbuy return or exchange', 'Gather order details and check timing while the item is still in the warehouse.', help, [
    ['Record the issue', 'Write down the order reference and identify the supplied option that differs from the order. Include photos or measurements if relevant. A precise description gives staff something concrete to compare with the seller’s listing.'],
    ['Check the available request', 'Open the order and review the current return or exchange options. Timing, eligibility and costs can depend on order status and the seller. Ask which domestic return fees apply and what evidence is needed before authorizing any charge.'],
    ['Track the resolution', 'Keep the after-sales reference until the replacement or refund is confirmed. If you are waiting to ship other warehouse items, check their storage deadlines before holding the rest of your parcel.']]],
  ['first-order-checklist', 'Superbuy first order checklist from item link to tracking', 'Review the order, warehouse inspection and international parcel as separate steps.', guide, [
    ['Before placing the item order', 'Verify seller and marketplace ID, selected option and quantity. Review the domestic shipping charge and return conditions. Make a preliminary international shipping estimate for your destination so you can plan for both payment stages.'],
    ['When the item arrives', 'Match the inspection photos and order details to your chosen option. Report issues and follow the official after-sales workflow while the item remains in storage. Check the available shipping routes using the packed measurements.'],
    ['After dispatch', 'Record the tracking number against the parcel contents and delivery address. Use Superbuy parcel tracking for progress. Keep the item order references and packing records if you later need to contact support.']]],
];

export const faqs = [
  ['What is a Superbuy spreadsheet?', 'It is a browsable list of seller listings. This independent directory displays product entries from CNFansSP.'],
  ['Where does catalog search go?', 'The search box opens the corresponding CNFansSP results using your search term.'],
  ['Where do category links go?', 'Each category opens its matching CNFansSP catalog page.'],
  ['Where can I see a product’s original listing?', 'Open the CNFansSP item detail and select the marketplace link shown on that page.'],
  ['How do I register for Superbuy?', 'Use the registration link in the navigation to open Superbuy’s account page.'],
  ['How do I open a Weidian item on Superbuy?', 'Paste the complete seller URL into Superbuy’s product search, or use the Superbuy button on the featured listing.'],
  ['Where do I find the marketplace product ID?', 'Look at the original marketplace URL. The sample Jersey-60 has Weidian item ID 7632511460 and CNFansSP detail number 6667.'],
  ['Can I paste a marketplace link into Superbuy?', 'Open Superbuy and use its product search. Confirm the seller and listing after import.'],
  ['Why is the option price different from the listing price?', 'Listings can show a starting price. Check the exact variant and quantity chosen in the purchasing flow.'],
  ['What if a listing does not import?', 'Open the original link to verify it still works, then use Superbuy’s shopping enquiry if the import remains incomplete.'],
  ['Can I estimate international shipping in advance?', 'Use the official calculator with the destination, approximate packed dimensions, weight and item type.'],
  ['What is volumetric weight?', 'It uses the parcel’s outer dimensions to represent space occupied. Check the selected route for how it is calculated and billed.'],
  ['Why do some shipping lines disappear?', 'Possible factors include destination, parcel dimensions, item type and each route’s current limits.'],
  ['When do warehouse inspection photos appear?', 'Check the warehouse order after the item is received and processed. Available images and services depend on the order.'],
  ['What can I check in QC photos?', 'Check observable features such as quantity, color, labels and visible condition against your selected option.'],
  ['What if the QC photos show a mismatch?', 'Collect the relevant photos and contact Superbuy through the order’s after-sales workflow before shipping.'],
  ['How long can an item stay in the warehouse?', 'Check the warehouse order’s storage deadline and current storage terms in Superbuy.'],
  ['Can I ship several orders in one parcel?', 'Eligible warehouse items can be grouped. Check dimensions and route limits for the combined contents.'],
  ['Can I request a packing estimate?', 'Check the current Shipping Expert options on Superbuy if you need help assessing how your items will pack.'],
  ['How can I request a return or exchange?', 'Open the relevant order and check the current after-sales options, deadlines and fees.'],
  ['Where do I track a parcel?', 'Open tracking from your Superbuy parcel record or use the official parcel tracking feature.'],
  ['Who handles checkout and shipping?', 'Superbuy handles the agent order and parcel workflow after you move from the catalog to Superbuy.'],
  ['Do language choices change the source listing?', 'The language menu translates this website’s interface. Catalog names remain as supplied by CNFansSP.'],
  ['Why is the original link worth saving?', 'It keeps the marketplace and seller listing ID together even if a catalog title or link changes.'],
];
