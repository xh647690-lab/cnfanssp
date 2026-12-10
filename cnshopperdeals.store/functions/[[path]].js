import site from '../src/index.js';

export function onRequest({ request, env }) {
  return site.fetch(request, env);
}
