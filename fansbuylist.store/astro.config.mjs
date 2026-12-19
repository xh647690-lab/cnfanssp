import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
export default defineConfig({site:'https://fansbuylist.store',output:'server',adapter:cloudflare()});
