import { defineCollection, z } from 'astro:content';

/** Shared with scripts/check-content.mjs: keep both lists in sync. */
export const FORMATS = ['essay', 'dossier-part', 'tool'] as const;
export const TRADITIONS = ['judaism', 'christianity', 'islam', 'mesopotamia', 'antiquity', 'modernity'] as const;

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
    /** essay: standalone essay; dossier-part: part of a dossier; tool: chronology, bibliography, method. */
    format: z.enum(FORMATS).default('essay'),
    traditions: z.array(z.enum(TRADITIONS)).optional(),
    /** Transversal concepts, roots and names, in their French form (e.g. K-P-R, Spinoza, Maïmonide). */
    tags: z.array(z.string()).optional(),
    /** The article carries timelines or SVG diagrams. */
    hasVisuals: z.boolean().optional(),
    /** Hidden from the production build. */
    draft: z.boolean().optional(),
    date: z.union([z.string(), z.date()]).transform(d => (d instanceof Date ? d.toISOString().slice(0, 10) : d)).optional(),
  }),
});

export const collections = { en: articles, fr: articles, zh: articles, es: articles, hi: articles };
