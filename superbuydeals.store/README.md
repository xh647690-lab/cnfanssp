# superbuydeals.store
Independent Superbuy shopping guide. Product data and images are read live from CNFansSP; no database. Astro generates 16 public canonical routes.

## Build and deploy
```sh
npm ci
npm run build
npx wrangler deploy
```
Use only authorized Cloudflare account 1 and this site's Worker/domain. If Wrangler authentication is unavailable, `node scripts/bundle-dashboard.mjs` creates a standalone dashboard-worker.mjs for this site's Worker editor. Do not modify other sites or tokens.

## Analytics and localization
Dedicated GA4 measurement ID: G-NKNHRZ0T9R, guarded by exact hostname superbuydeals.store.
26 UI/category locale dictionaries. English and Simplified Chinese editorial text are present; the other 24 locales fall back to English for article and FAQ bodies. Live product titles remain in the source language.
