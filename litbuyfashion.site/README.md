# litbuyfashion.site
Independent catalog. The worker performs read-only requests to CNFansSP and parses its live ItemList JSON-LD; no database, admin panel, product image assets or fabricated product data.
26 local language packs, no page navigation needed when changing language. External CNFansSP and LitBuy have independent language settings.
Sample ID 7632511460 maps to https://www.cnfanssp.com/AllProducts/6667.html. The main detail has no LitBuy link; use the original Weidian URL with LitBuy or test the direct product route.
Production site on https://litbuyfashion.site. Only this directory and this Worker are deployed. Sitemap includes 16 canonical URLs. Set Worker variable GA_MEASUREMENT_ID to the independent site GA4 measurement ID after the property is created.
Build: node build.mjs
Test: node test-locales.mjs

Official brand files: https://litbuy.com/static/logo.png and https://litbuy.com/favicon-new.ico (the latter is served as PNG by LitBuy). Unmodified file bytes; only these two identity assets are stored locally, all product/category photos come from CNFansSP.
Keyword evidence: content.json per-article keywordEvidence and keywordMethodology record checked competing pages and primary LitBuy help pages, not invented search volumes.

Pages Git build: root directory litbuyfashion.site, production branch deploy-litbuyfashion-site, command node build.mjs, output dist/pages. For standalone Workers fallback, use npx wrangler deploy --config wrangler.worker.jsonc.
