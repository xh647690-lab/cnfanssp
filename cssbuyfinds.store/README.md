# cssbuyfinds.store

Standalone Cloudflare Worker, 24 locales; product data and images fetched from CNFansSP without a database. Run `npm run build` to regenerate `dist/server/index.js` from the editable source and translations.

Production: https://cssbuyfinds.store/ (Worker `cssbuyfinds-store`, dashboard deployment; GitHub auto-deploy not connected). Sitemap: https://cssbuyfinds.store/sitemap.xml (16 URLs). Dedicated GA4 measurement ID: `G-GXG50Y8C68`. Do not reuse it for other domains.

Keep all changes within this directory and deploy only this Worker.
