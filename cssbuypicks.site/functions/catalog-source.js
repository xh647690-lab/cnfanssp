import { getCatalogSource } from '../src/lib/catalog-source.mjs';

export function onRequestGet() {
  return getCatalogSource();
}
