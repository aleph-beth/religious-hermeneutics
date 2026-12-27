import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { articleLinker, loadArticles } from './articles';
import { SITE_META, homeOf, type Lang } from './i18n';

/** RSS feed of the articles that exist in `lang`, newest first. */
export async function feed(context: APIContext, lang: Lang) {
  const all = await loadArticles();
  const href = articleLinker(all, lang);
  const items = all[lang]
    .filter(a => a.data.date)
    .sort((a, b) => (b.data.date || '').localeCompare(a.data.date || ''))
    .map(a => ({
      title: a.data.title,
      description: a.data.description,
      link: href(a.data.pair),
      pubDate: new Date(a.data.date as string),
      categories: [...(a.data.tags ?? []), ...(a.data.traditions ?? [])],
    }));
  return rss({
    title: SITE_META[lang].title,
    description: SITE_META[lang].description,
    site: new URL(homeOf(lang), context.site).href,
    items,
    customData: `<language>${lang}</language>`,
  });
}
