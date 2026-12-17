# iTaoBuy Deals — itaobuydeals.store

Independent discovery catalog. All product listings, prices, product imagery, and categories are fetched from CNFansSP at request time. No product database. Site-specific worker, localized UI/FAQ/articles in 23 languages, official iTaoBuy logo/icon; registration redirects to iTaoBuy. Search, category and product detail link directly to CNFansSP.

Deploy only this directory: `npx wrangler deploy --config wrangler.jsonc`. Cloudflare Worker name `itaobuydeals-store`, custom domain `itaobuydeals.store`. Set `GA_MEASUREMENT_ID` only to the measurement ID of this site's dedicated GA4 stream, and optionally `GSC_VERIFICATION` / `BING_VERIFICATION` for this domain only. The 16 public routes are listed at /sitemap.xml; /robots.txt identifies the sitemap.
