# OOTDBuy Style — ootdbuystyle.store

Independent stateless directory. All product data, images, categories, searches and product details originate from or link directly to cnfanssp.com. No database. 23 locale packs, 23 FAQs and 10 articles. Official OOTDBUY logo and favicon. This is an independent directory, not an official shopping account or payment service.

Deployment: build with `npm run build`, deploy the Worker in this folder only with `wrangler deploy --config wrangler.jsonc`. The config binds only ootdbuystyle.store. Use a separate GA4 property/web stream for this domain, set its Measurement ID as the Worker variable `GA4_MEASUREMENT_ID`. Optional GSC/Bing HTML verification variables: `GOOGLE_SITE_VERIFICATION`, `BING_VERIFICATION`. No credentials or existing site analytics IDs are stored.

Production sitemap: https://ootdbuystyle.store/sitemap.xml (16 canonical entries). Search engines decide indexing after submission.

Production branch: `deploy-ootdbuystyle-store`.
