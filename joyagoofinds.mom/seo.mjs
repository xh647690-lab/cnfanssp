import {guides} from './editorial.mjs';
import {localizedNav} from './nav.mjs';

const origin = 'https://joyagoofinds.mom';
const pages = ['/', '/categories/', '/faq/', '/articles/', ...guides.map(([slug]) => '/articles/' + slug + '/')];

export function seoResponse(path) {
  if (path === '/robots.txt') {
    return new Response('User-agent: *\nAllow: /\nSitemap: ' + origin + '/sitemap.xml\n');
  }
  const urls = pages.flatMap(page => Object.keys(localizedNav).map(lang =>
    '<url><loc>' + origin + page + (lang === 'en' ? '' : '?lang=' + lang) + '</loc></url>'
  ));
  return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + urls.join('') + '</urlset>', {
    headers: {'content-type':'application/xml; charset=utf-8'}
  });
}
