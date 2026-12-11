export function getStaticPaths() {
  const files = import.meta.glob('../../data/translations/*.json', { eager: true, import: 'default' })
  return Object.entries(files).map(([path, dictionary]) => ({
    params: { locale: path.split('/').at(-1).replace('.json', '') },
    props: { dictionary },
  }))
}

export function GET({ props }) {
  return new Response(JSON.stringify(props.dictionary), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  })
}
