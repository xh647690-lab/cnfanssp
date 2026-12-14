import { getCatalogSource } from './src/lib/catalog-source.mjs';

export default {
  fetch(request, env) {
    if (new URL(request.url).pathname === '/catalog-source' && request.method === 'GET') {
      return getCatalogSource();
    }
    return env.ASSETS.fetch(request);
  }
};
