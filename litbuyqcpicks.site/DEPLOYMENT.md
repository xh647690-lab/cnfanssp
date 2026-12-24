# litbuyqcpicks.site

This independent directory belongs to the deploy-litbuyqcpicks-site branch only.

Production: Cloudflare account 1, Worker litbuyqcpicks-site, custom domain litbuyqcpicks.site.
The production version was deployed through the authenticated Cloudflare dashboard editor without an API token or any changes to existing sites. For updates use `npm run build:browser`, then paste dist/browser/worker.mjs into the same Worker's editor and deploy. The build embeds the locale packs and branding in one compressed, self-contained JavaScript file. Catalog data is still queried from cnfanssp.com; no database is used.
The standard Workers CLI configuration is wrangler.worker.toml. The separate wrangler.toml is for optional Pages builds only; the repository's existing Pages integration was not changed.
GA4: isolated property 571517199, Web data stream 16617207194, measurement G-CNPNB9VXBR. Production environment variable GA4_ID is configured on this Worker.
Sitemap: https://litbuyqcpicks.site/sitemap.xml (16 URLs). Both Google Search Console and Bing reported success on 2026-12-24. GA4 realtime received page_view, session_start and first_visit events.
Verification: `npm test` runs 26 languages × 16 routes.
