import {guides} from '../data/editorial.js';

export const GET = ({site}) => {
  const paths = ['/', '/spreadsheet/', '/categories/', '/faq/', '/guides/',
    ...guides.map(guide => '/guides/' + guide.id + '/')];
  const urls = paths.map(path => '<url><loc>' + new URL(path,site).href + '</loc></url>');
  return new Response('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + urls.join('\n') + '</urlset>', {
    headers:{'Content-Type':'application/xml; charset=UTF-8'}
  });
};
