import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import sitio from '../data/sitio.json';
import { getArticulos, getPilar, url } from '../lib/util';

export async function GET(context: APIContext) {
  const articulos = (await getArticulos()).filter((a) => !a.data.borrador);
  return rss({
    title: sitio.nombre,
    description: sitio.descripcion,
    site: new URL(url('/'), context.site),
    customData: '<language>es-es</language>',
    items: articulos.map((a) => ({
      title: a.data.titulo,
      description: a.data.bajada,
      pubDate: a.data.fecha,
      link: url(`/articulos/${a.id}/`),
      categories: [getPilar(a.data.pilar).nombre],
    })),
  });
}
