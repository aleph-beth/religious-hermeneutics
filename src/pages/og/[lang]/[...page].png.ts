import type { APIRoute } from 'astro';
import { categories, dossiers, dossierTexts } from '../../../data/dossiers';
import { loadArticles } from '../../../lib/articles';
import { ABOUT, LANGS, SITE_META, type AboutLang } from '../../../lib/i18n';
import { renderShareImage, type ShareImage } from '../../../lib/share-image';

const DOSSIER = { en: 'Dossier', fr: 'Dossier', zh: '专题', es: 'Dosier', hi: 'संग्रह' };

/** One share image per page: /og/<lang>/<path of the page>.png, `index` for the home page (see BaseLayout). */
export async function getStaticPaths() {
  const all = await loadArticles();
  const pairs = new Set(all.en.map(a => a.data.pair));
  return LANGS.flatMap(lang => {
    const image = (page: string, props: Omit<ShareImage, 'lang'>) => ({ params: { lang, page }, props: { lang, ...props } });
    return [
      image('index', { title: SITE_META[lang].title.replace(/^Midrash – /, '') }),
      ...(lang in ABOUT ? [image('about', { title: ABOUT[lang as AboutLang].title })] : []),
      ...Object.entries(dossiers).map(([id, d]) =>
        image(`dossiers/${id}`, { title: dossierTexts(d).title[lang], kicker: DOSSIER[lang], glyph: d.icon })),
      ...all[lang].filter(a => pairs.has(a.data.pair)).map(a => {
        const source = all.en.find(x => x.data.pair === a.data.pair)!;
        const d = source.data.dossier ? dossiers[source.data.dossier] : undefined;
        const c = categories.find(x => x.id === source.data.category);
        const category = c && { en: c.titleEn, fr: c.titleFr, zh: c.titleZh, es: c.titleEs, hi: c.titleHi }[lang];
        return image(`articles/${a.data.pair}`, { title: a.data.title, kicker: d ? dossierTexts(d).title[lang] : category, glyph: d?.icon });
      }),
    ];
  });
}

export const GET: APIRoute = ({ props }) =>
  new Response(renderShareImage(props as ShareImage), { headers: { 'Content-Type': 'image/png' } });
