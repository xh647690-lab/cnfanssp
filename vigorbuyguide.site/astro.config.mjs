import { defineConfig } from 'astro/config'
import { origin } from './src/lib/site.js'

export default defineConfig({
  site: origin,
  output: 'static',
  devToolbar: { enabled: false },
})
