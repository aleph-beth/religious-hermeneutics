import type { APIRoute } from 'astro';
import { loadArticles, type Article } from '../lib/articles';
import { dossiers } from '../data/dossiers';

/** Level-2 headings of a Markdown body: their text without inline markup, and their `{#id}` anchor when set. */
function headings(body: string | undefined): { t: string; id?: string }[] {
  if (!body) return [];
  return [...body.matchAll(/^##\s+(.+?)\s*$/gm)]
    .map(m => {
      const id = m[1].match(/\{#([^}]+)\}\s*$/)?.[1];
      const t = m[1].replace(/\s*\{#[^}]*\}\s*$/, '').replace(/[*_`]/g, '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').trim();
      return id ? { t, id } : { t };
    })
    .filter(h => h.t);
}

/**
 * Lightweight index for the global search (Cmd+K / Ctrl+K), built once at build time.
 * One entry per article pair and per dossier, with the French and English texts.
 */
export const GET: APIRoute = async () => {
  const { en, fr } = await loadArticles();
  const frByPair = new Map(fr.map(a => [a.data.pair, a] as [string, Article]));

  const articles = en.map(a => {
    const f = frByPair.get(a.data.pair);
    const d = a.data.dossier ? dossiers[a.data.dossier] : undefined;
    return {
      type: 'article',
      url: `articles/${a.data.pair}/`,
      title: { en: a.data.title, fr: f?.data.title ?? a.data.title },
      desc: { en: a.data.description ?? '', fr: f?.data.description ?? a.data.description ?? '' },
      h2: { en: headings(a.body), fr: headings(f?.body) },
      dossier: d ? { id: a.data.dossier, en: d.titleEn, fr: d.titleFr } : null,
      category: a.data.category,
      format: a.data.format,
      traditions: a.data.traditions ?? [],
      tags: a.data.tags ?? [],
    };
  });

  const dossierEntries = Object.entries(dossiers).map(([id, d]) => ({
    type: 'dossier',
    url: `dossiers/${id}/`,
    title: { en: d.titleEn, fr: d.titleFr },
    desc: { en: d.descEn, fr: d.descFr },
    h2: { en: [], fr: [] },
    dossier: null,
    category: null,
    format: 'dossier',
    traditions: [...new Set(en.filter(a => a.data.dossier === id).flatMap(a => a.data.traditions ?? []))],
    tags: [...new Set(en.filter(a => a.data.dossier === id).flatMap(a => a.data.tags ?? []))],
  }));

  return new Response(JSON.stringify([...dossierEntries, ...articles]), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
