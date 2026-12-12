const dictionaries = import.meta.glob('../../lib/locale-data/*.json', { eager: true, import: 'default' });

export function getStaticPaths() {
  return Object.entries(dictionaries).map(([path, dictionary]) => ({
    params: { language: path.split('/').at(-1).slice(0, -5) },
    props: { dictionary }
  }));
}

export function GET({ props }) {
  return Response.json(props.dictionary);
}
