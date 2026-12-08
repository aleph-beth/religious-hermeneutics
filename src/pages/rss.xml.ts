import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { loadArticles } from '../lib/articles';

/** French feed (the site's main language), English as a fallback for untranslated pairs; newest first. */
export async function GET(context: APIContext) {
  const { en, fr } = await loadArticles();
  const frByPair = new Map(fr.map(a => [a.data.pair, a]));
  const items = en
    .filter(a => a.data.date)
    .sort((a, b) => (b.data.date || '').localeCompare(a.data.date || ''))
    .map(a => {
      const f = frByPair.get(a.data.pair) ?? a;
      return {
        title: f.data.title,
        description: f.data.description,
        link: `/articles/${a.data.pair}/`,
        pubDate: new Date(a.data.date as string),
        categories: [...(a.data.tags ?? []), ...(a.data.traditions ?? [])],
      };
    });

  return rss({
    title: 'Midrash — Herméneutique comparée',
    description: 'Lectures comparées des traditions sémitiques : herméneutique, étymologie, philosophie et analyse culturelle.',
    site: context.site!,
    items,
    customData: '<language>fr</language>',
  });
}
