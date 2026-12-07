import { getCollection, type CollectionEntry } from 'astro:content';
import type { ImageMetadata } from 'astro';
import pilares from '../data/pilares.json';

export type Articulo = CollectionEntry<'articulos'>;
export type Pilar = (typeof pilares)[number];

/** Ruta interna respetando la base de GitHub Pages (p. ej. /web-dde/). */
export function url(ruta = '/'): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const limpia = ruta.startsWith('/') ? ruta : `/${ruta}`;
  return `${base}${limpia}`;
}

/** Artículos visibles. Los borradores solo se ven en local (npm run dev) y en las pruebas
 *  (BORRADORES=1), nunca en la web publicada. */
const verBorradores = import.meta.env.DEV || process.env.BORRADORES === '1';
export async function getArticulos(): Promise<Articulo[]> {
  const todos = await getCollection('articulos', ({ data }) => verBorradores || !data.borrador);
  return todos.sort((a, b) => (b.data.fecha?.getTime() ?? 0) - (a.data.fecha?.getTime() ?? 0));
}

/** Ficha enlazada: el artículo no tiene texto en la web y se lee completo en LinkedIn. */
export function esFicha(a: Articulo): boolean {
  return (a.body ?? '').replace(/<!--[\s\S]*?-->/g, '').trim() === '';
}

export function getPilar(id: string): Pilar {
  const p = pilares.find((x) => x.id === id);
  if (!p) throw new Error(`Pilar desconocido: ${id}`);
  return p;
}

export { pilares };

const formato = new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
export const fechaLarga = (d: Date) => formato.format(d);
const formatoCorto = new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'short' });
export const fechaCorta = (d: Date) => formatoCorto.format(d).replace('.', '');

/** Minutos de lectura (200 palabras por minuto). */
export function minutosLectura(texto = ''): number {
  const palabras = texto.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(palabras / 200));
}

/** Divide un título para pintar la palabra clave en naranja. */
export function partirTitulo(titulo: string, clave?: string): [string, string, string] {
  if (!clave) return [titulo, '', ''];
  const i = titulo.toLowerCase().indexOf(clave.toLowerCase());
  if (i < 0) return [titulo, '', ''];
  return [titulo.slice(0, i), titulo.slice(i, i + clave.length), titulo.slice(i + clave.length)];
}

/** Fotos de src/assets/fotos/ por nombre de archivo (para usarlas desde los JSON). */
const fotos = import.meta.glob<{ default: ImageMetadata }>('/src/assets/fotos/*.{jpg,jpeg,png,webp,avif}', { eager: true });
export function foto(nombre?: string): ImageMetadata | undefined {
  if (!nombre) return undefined;
  const clave = Object.keys(fotos).find((k) => k.endsWith(`/${nombre}`));
  return clave ? fotos[clave].default : undefined;
}
