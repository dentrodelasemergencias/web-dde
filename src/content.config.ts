import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const PILARES = ['sistema', 'dispositivos', 'comunicaciones', 'cultura-profesional', 'analisis'] as const;

// Artículos: un archivo .md por artículo en src/content/articulos/.
// Los archivos que empiezan por «_» (como _plantilla.md) se ignoran.
const articulos = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/articulos' }),
  schema: ({ image }) =>
    z.object({
      titulo: z.string(),
      // Palabra o concepto del título que irá en naranja (debe aparecer tal cual en el título)
      clave: z.string().optional(),
      bajada: z.string(),
      pilar: z.enum(PILARES),
      fecha: z.coerce.date().optional(),
      imagen: image().optional(),
      alt: z.string().optional(),
      // Enlace al artículo en la newsletter de LinkedIn
      original: z.string().url().optional(),
      // Publicación de Instagram de la que sale la imagen
      instagram: z.string().url().optional(),
      // Nombre de la serie, si el artículo forma parte de una (p. ej. «Semana Santa y emergencias»)
      serie: z.string().optional(),
      borrador: z.boolean().default(false),
    }),
});

// Páginas de texto (Qué es DDE, Autor, legales…): un .md por página en src/content/paginas/.
const paginas = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/paginas' }),
  schema: z.object({
    titulo: z.string(),
    clave: z.string().optional(),
    antetitulo: z.string().optional(),
    descripcion: z.string(),
    bajada: z.string().optional(),
  }),
});

export const collections = { articulos, paginas };
