import type { APIRoute } from 'astro';
import { LANGS, homeOf, type Lang } from '../../lib/i18n';
import { articleLinker, loadArticles } from '../../lib/articles';
import { dossiers, dossierTexts } from '../../data/dossiers';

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

export const getStaticPaths = () => LANGS.map(lang => ({ params: { lang } }));

/**
 * Lightweight index for the global search (Cmd+K / Ctrl+K), one per language, built once at build time.
 * One entry per article pair and per dossier; untranslated articles appear in English.
 */
export const GET: APIRoute = async ({ params }) => {
  const lang = params.lang as Lang;
  const all = await loadArticles();
  const { en, fr } = all;
  const href = articleLinker(all, lang);

  const articles = en.map(source => {
    const { pair } = source.data;
    const a = all[lang].find(x => x.data.pair === pair) ?? source;
    const d = source.data.dossier ? dossiers[source.data.dossier] : undefined;
    return {
      type: 'article',
      url: href(pair),
      title: a.data.title,
      desc: a.data.description ?? '',
      h2: headings(a.body),
      alt: `${source.data.title} ${fr.find(x => x.data.pair === pair)?.data.title ?? ''}`,
      dossier: d ? dossierTexts(d).title[lang] : null,
      format: source.data.format,
      traditions: source.data.traditions ?? [],
      tags: source.data.tags ?? [],
    };
  });

  const dossierEntries = Object.entries(dossiers).map(([id, d]) => {
    const parts = en.filter(a => a.data.dossier === id);
    return {
      type: 'dossier',
      url: `${homeOf(lang)}dossiers/${id}/`,
      title: dossierTexts(d).title[lang],
      desc: dossierTexts(d).desc[lang],
      h2: [],
      alt: `${d.titleEn} ${d.titleFr}`,
      dossier: null,
      format: 'dossier',
      traditions: [...new Set(parts.flatMap(a => a.data.traditions ?? []))],
      tags: [...new Set(parts.flatMap(a => a.data.tags ?? []))],
    };
  });

  return new Response(JSON.stringify([...dossierEntries, ...articles]), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
