# ootdbuyqc.site
Independent OOTDBuy QC catalog, live CNFansSP source data; no database. 22 languages, 24 FAQ detail pages and 10 guides. Intended hostname https://ootdbuyqc.site. Cloudflare Worker entry index.js. Dedicated production branch deploy-ootdbuyqc-site. Build from worker.js and translations.js using npm run build, then copy dist/server/index.js to index.js. Sitemap at /sitemap.xml; robots at /robots.txt. GA4 must be the dedicated ootdbuyqc.site web stream; no shared analytics ID.

Cloudflare production builds must use the dedicated branch and `ootdbuyqc.site` as the root directory.
