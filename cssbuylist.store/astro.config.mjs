import { defineConfig } from 'astro/config';
export default defineConfig({ site: 'https://cssbuylist.store', outDir: './build', build: { inlineStylesheets: 'always' }, telemetry: false });
