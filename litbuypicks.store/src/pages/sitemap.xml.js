import {localeCodes, localizedPath, routes} from '../lib/routes.js';

export function GET({site}) {
  const entries = routes.flatMap(route => localeCodes.map(code => {
    const location = new URL(localizedPath(route, code), site);
    return '<url><loc>' + location.href + '</loc></url>';
  }));
  return new Response('<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + entries.join('') + '</urlset>',
  {headers: {'content-type': 'application/xml; charset=utf-8'}});
}
