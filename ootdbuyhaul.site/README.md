# ootdbuyhaul.site

Independent OOTDBuy product directory backed by cnfanssp.com; no database.

Cloudflare Pages: root directory ootdbuyhaul.site, build command npm run build, output directory dist.
Cloudflare Worker alternative: deploy the standalone worker using wrangler.jsonc. Bind only ootdbuyhaul.site.

Environment variables (all optional): GA4_MEASUREMENT_ID (must belong to this domain), GSC_VERIFICATION or GSC_HTML_FILE, BING_VERIFICATION.
Sitemap: https://ootdbuyhaul.site/sitemap.xml (16 independent routes). Only the custom domain permits indexing.
