import { defineConfig } from 'astro/config';
import { catalogResponse } from './src/lib/catalog.mjs';

export default defineConfig({
  site: "https://bbdbuysheet.store",
  vite: {
    plugins: [{
      name: 'cnfanssp-catalog-dev',
      configureServer(server) {
        server.middlewares.use('/api/catalog', async (_request, response) => {
          const catalog = await catalogResponse();
          response.statusCode = catalog.status;
          for (const [name, value] of catalog.headers) response.setHeader(name, value);
          response.end(await catalog.text());
        });
      },
    }],
  },
});
