import { getCollection, type CollectionEntry } from 'astro:content';

export type Article = CollectionEntry<'en'>;
export type Lang = 'en' | 'fr' | 'zh' | 'es' | 'hi';
/** Languages whose translations are partial: the site falls back to English for them. */
export const FALLBACK_LANGS = ['zh', 'es', 'hi'] as const;
export type FallbackLang = (typeof FALLBACK_LANGS)[number];

/**
 * Loads the five collections, without drafts.
 * A pair is a draft when its EN article has `draft: true`; drafts are visible
 * in `astro dev` and left out of the production build.
 */
export async function loadArticles() {
  const [en, fr, zh, es, hi] = await Promise.all(
    (['en', 'fr', 'zh', 'es', 'hi'] as const).map(l => getCollection(l) as Promise<Article[]>),
  );
  const drafts = new Set(en.filter(a => a.data.draft).map(a => a.data.pair));
  const keep = (a: Article) => !(import.meta.env.PROD && (a.data.draft || drafts.has(a.data.pair)));
  return { en: en.filter(keep), fr: fr.filter(keep), zh: zh.filter(keep), es: es.filter(keep), hi: hi.filter(keep) };
}

/** Banner shown when a page falls back to English. */
export const fallbackNotice: Record<FallbackLang, string> = {
  zh: '本文尚未译成中文——以英文显示。',
  es: 'Versión aún no traducida — se muestra en inglés.',
  hi: 'यह संस्करण अभी अनूदित नहीं है — अंग्रेज़ी में दिखाया जा रहा है।',
};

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
