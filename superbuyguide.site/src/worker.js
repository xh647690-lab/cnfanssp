import { onRequestGet } from '../functions/catalog.js';
export default {
  async fetch(request, env) {
    if (new URL(request.url).pathname === '/catalog') return onRequestGet();
    return env.ASSETS.fetch(request);
  }
};
