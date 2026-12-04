import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Cada post es un archivo .md en src/content/posts con esta cabecera:
const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    titulo: z.string(),
    resumen: z.string(),
    fecha: z.coerce.date(),
    tema: z.enum(['meteorologia', 'agapornis', 'domotica', 'ingenieria']),
    borrador: z.boolean().default(false),
  }),
});

export const collections = { posts };
