import { languages } from '../copy.mjs';
import { guides } from '../guides.mjs';

export function GET() {
  const sections = ['', 'categories', 'faq', 'guides', ...guides.map(guide => 'guides/' + guide.slug)];
  const locations = Object.keys(languages).flatMap(language => sections.map(section => {
    const path = [language === 'en' ? '' : language, section].filter(Boolean).join('/');
    return '<url><loc>https://superbuyfindslist.fun/' + (path ? path + '/' : '') + '</loc></url>';
  }));
  return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + locations.join('') + '</urlset>', {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' }
  });
}
