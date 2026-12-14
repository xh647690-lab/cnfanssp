import editorialLocales from '../../editorial-locales.json';
import type { APIRoute } from 'astro';

export function getStaticPaths() {
  return Object.entries(editorialLocales).map(([locale, dictionary]) => ({
    params: { locale },
    props: { dictionary },
  }));
}

export const GET: APIRoute = ({ props }) => Response.json(props.dictionary);
