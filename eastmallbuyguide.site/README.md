# eastmallbuyguide.site
Isolated Worker, live product title/price/image/link data from cnfanssp.com; no database. 25 language interface and editorial translations. Official logo/favicons embedded at build time. Production sitemap has 16 canonical URLs. Run python3 src/build.py, then deploy using wrangler.toml. Add only the dedicated GA4 stream ID as Worker variable GA_MEASUREMENT_ID. Do not reuse another domain's stream.

Cloudflare production branch: deploy-eastmallbuyguide-site. Root directory: eastmallbuyguide.site. Deploy command: npx wrangler deploy. The prebuilt Worker is already committed; previews for other branches should remain disabled.
