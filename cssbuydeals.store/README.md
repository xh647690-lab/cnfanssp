# cssbuydeals.store
Independent CSSBuy shopping guide. Live catalog and images fetched only from CNFansSP.
Cloudflare Worker entry: index.mjs. Deploy from this folder: npx wrangler deploy.
Configure only this Worker's GA4_ID (a dedicated property), GSC_VERIFICATION and BING_VERIFICATION if needed. Bind cssbuydeals.store as a custom domain in the target zone. No shared analytics IDs or databases.
Sitemap: https://cssbuydeals.store/sitemap.xml (19 URLs).
