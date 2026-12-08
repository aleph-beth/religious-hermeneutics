import { defineCollection, z } from 'astro:content';

const articles = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    lang: z.enum(['en', 'fr', 'zh', 'es', 'hi']),
    pair: z.string(),
    category: z.enum(['hermeneutics', 'philosophy', 'cultural', 'etymology']),
    dossier: z.string().optional(),
    description: z.string().optional(),
    order: z.number().optional(),
    draft: z.boolean().optional(),
    date: z.union([z.string(), z.date()]).transform(d => (d instanceof Date ? d.toISOString().slice(0, 10) : d)).optional(),
  }),
});

export const collections = { en: articles, fr: articles, zh: articles, es: articles, hi: articles };
