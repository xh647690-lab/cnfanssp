# super-buy-sheets.store

Cloudflare Pages project settings

- Repository: xh647690-lab/cnfanssp
- Root directory: `super-buy-sheets.store`
- Build command: `npm run build`
- Build output directory: `dist`
- Build watch include: `super-buy-sheets.store/*`
- Node.js: `24`

The Pages Worker fetches the public CNFansSP catalog on request. The production URLs are `/robots.txt` and `/sitemap.xml` for crawler discovery. Set `GSC_VERIFICATION` or `BING_VERIFICATION` only if the corresponding service uses HTML verification. The GA4 ID in `src/site.mjs` belongs to this domain's web stream. The tag is served only on the production hostname.

Run `npm ci && npm run build` to prepare the output locally.
