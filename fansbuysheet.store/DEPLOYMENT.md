# fansbuysheet.store deployment

Dedicated Cloudflare Worker: `fansbuysheet-store`.
Production branch: `deploy-fansbuysheet-store`.
Root directory: `fansbuysheet.store`.
Build: `node build.mjs`.
Deploy: `npx wrangler deploy`.
Runtime environment: `GA_MEASUREMENT_ID` (dedicated web stream), optional verification variables.
Catalogue data is sourced from cnfanssp.com, with no separate database.
Sitemap: https://fansbuysheet.store/sitemap.xml
