import { defineConfig } from 'astro/config';
export default defineConfig({ outDir: './build', build: { inlineStylesheets: 'always' }, telemetry: false });
