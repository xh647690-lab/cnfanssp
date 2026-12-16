# eastmallbuystyle.site

Standalone Cloudflare Worker, dedicated production branch `deploy-eastmallbuystyle-site`.

- Root: `eastmallbuystyle.site`
- Build: `node build.mjs`
- Deploy: `npx wrangler deploy`
- Product catalogue uses cnfanssp.com; no local product database.
- Set the dedicated `GA4_ID` runtime environment variable after creating this site's independent GA4 property.
- Sitemap: `https://eastmallbuystyle.site/sitemap.xml`.
