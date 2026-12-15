import { getCatalogSource } from './lib/catalog-source.mjs';

export default {
  fetch(request, env) {
    if (request.method === 'GET' && new URL(request.url).pathname === '/catalog-source') {
      return getCatalogSource();
    }
    return env.ASSETS.fetch(request);
  }
};
