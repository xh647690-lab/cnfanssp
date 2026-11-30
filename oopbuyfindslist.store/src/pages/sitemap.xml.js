import { faq, guides } from '../content.mjs';

export function GET({ site }) {
  const paths = ['/', '/catalog/', '/categories/', '/faq/', '/guides/'];
  for (let page = 2; page <= Math.ceil(faq.length / 8); page++) paths.push(`/faq/${page}/`);
  for (const guide of guides) paths.push(`/guides/${guide.slug}/`);
  const urls = paths.map(path => `<url><loc>${new URL(path, site)}</loc></url>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
