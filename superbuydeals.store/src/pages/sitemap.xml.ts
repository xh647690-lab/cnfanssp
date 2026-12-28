import {pages} from '../lib/content.mjs';
export function GET(){return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+pages.map(([slug])=>'<url><loc>https://superbuydeals.store/'+(slug?slug+'/':'')+'</loc></url>').join('')+'</urlset>',{headers:{'Content-Type':'application/xml'}})}
