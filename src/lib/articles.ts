import { getCollection, type CollectionEntry } from 'astro:content';
import { DEFAULT_LANG, LANGS, homeOf, type Lang } from './i18n';

export type Article = CollectionEntry<'en'>;
/** Languages whose translations are partial: the site falls back to English for them. */
export const FALLBACK_LANGS = ['zh', 'es', 'hi'] as const;
export type FallbackLang = (typeof FALLBACK_LANGS)[number];

/**
 * Loads the five collections, without drafts.
 * A pair is a draft when its EN article has `draft: true`; drafts are visible
 * in `astro dev` and left out of the production build.
 */
export async function loadArticles(): Promise<AllArticles> {
  const [en, fr, zh, es, hi] = await Promise.all(
    (['en', 'fr', 'zh', 'es', 'hi'] as const).map(l => getCollection(l) as Promise<Article[]>),
  );
  const drafts = new Set(en.filter(a => a.data.draft).map(a => a.data.pair));
  const keep = (a: Article) => !(import.meta.env.PROD && (a.data.draft || drafts.has(a.data.pair)));
  return { en: en.filter(keep), fr: fr.filter(keep), zh: zh.filter(keep), es: es.filter(keep), hi: hi.filter(keep) };
}

export type AllArticles = Record<Lang, Article[]>;

/** Languages in which an article exists. */
export const langsOf = (all: AllArticles, pair: string): Lang[] =>
  LANGS.filter(l => all[l].some(a => a.data.pair === pair));

/** Link to an article from a page in `lang`: the same language when translated, English otherwise. */
export function articleLinker(all: AllArticles, lang: Lang) {
  const translated = new Set(all[lang].map(a => a.data.pair));
  return (pair: string) => `${homeOf(translated.has(pair) ? lang : DEFAULT_LANG)}articles/${pair}/`;
}

/** Banner for a dossier where `n` of `total` parts fall back to English. */
export function dossierFallbackNotice(lang: FallbackLang, n: number, total: number): string {
  if (n === total) {
    if (lang === 'zh') return '本专题尚未译成中文——以英文显示。';
    if (lang === 'es') return 'Dosier aún no traducido — se muestra en inglés.';
    return 'यह संग्रह अभी अनूदित नहीं है — अंग्रेज़ी में दिखाया जा रहा है।';
  }
  if (lang === 'zh') return `本专题 ${total} 篇中有 ${n} 篇尚未译成中文——以英文显示。`;
  if (lang === 'es') return `${n} de ${total} partes aún no traducidas — se muestran en inglés.`;
  return `${total} में से ${n} भाग अभी अनूदित नहीं हैं — अंग्रेज़ी में दिखाए जा रहे हैं।`;
}

/**
 * Articles closest to `article`: two points per shared tag, one per shared tradition, half a point
 * for the same category. Parts of the same dossier and tools are left out (the dossier has its own
 * navigation); ties go to the most recent.
 */
export function relatedArticles(article: Article, all: Article[], n = 3): Article[] {
  const tags = new Set(article.data.tags || []);
  const trads = new Set(article.data.traditions || []);
  return all
    .filter(a => a.data.pair !== article.data.pair && a.data.format !== 'tool')
    .filter(a => !article.data.dossier || a.data.dossier !== article.data.dossier)
    .map(a => {
      const t = (a.data.tags || []).filter(x => tags.has(x)).length;
      const d = (a.data.traditions || []).filter(x => trads.has(x)).length;
      const c = a.data.category === article.data.category ? 0.5 : 0;
      return { a, t, score: 2 * t + d + c };
    })
    .filter(x => x.t > 0 || x.score >= 1.5)
    .sort((x, y) => y.score - x.score || (y.a.data.date || '').localeCompare(x.a.data.date || ''))
    .slice(0, n)
    .map(x => x.a);
}
