/** One URL per language: /<lang>/, /<lang>/articles/<slug>/, /<lang>/dossiers/<id>/. */
export const LANGS = ['fr', 'en', 'zh', 'es', 'hi'] as const;
export type Lang = (typeof LANGS)[number];
/** Served to readers whose language is not available (hreflang x-default), and used as text fallback. */
export const DEFAULT_LANG: Lang = 'en';

export const OG_LOCALES: Record<Lang, string> = { fr: 'fr_FR', en: 'en_US', zh: 'zh_CN', es: 'es_ES', hi: 'hi_IN' };
export const LANG_LABELS: Record<Lang, string> = { fr: 'FR', en: 'EN', zh: '中文', es: 'ES', hi: 'हिन्दी' };
export const LANG_NAMES: Record<Lang, string> = { fr: 'Français', en: 'English', zh: '中文', es: 'Español', hi: 'हिन्दी' };

/** Title and description of the home page and of the feeds. */
export const SITE_META: Record<Lang, { title: string; description: string }> = {
  fr: {
    title: 'Midrash – Herméneutique comparée : judaïsme, christianisme, islam',
    description: 'Essais et dossiers comparés sur les traditions juive, chrétienne et islamique : midrash, étymologie sémitique, philosophie et histoire.',
  },
  en: {
    title: 'Midrash – Comparative Hermeneutics: Judaism, Christianity, Islam',
    description: 'Comparative essays on the Jewish, Christian and Islamic traditions: midrash, Semitic etymology, philosophy and history.',
  },
  zh: {
    title: 'Midrash – 比较阐释学：犹太教、基督教与伊斯兰教',
    description: '关于犹太、基督教与伊斯兰传统的比较研究文章：米德拉什、闪米特词源学、哲学与历史。',
  },
  es: {
    title: 'Midrash – Hermenéutica comparada: judaísmo, cristianismo, islam',
    description: 'Ensayos comparados sobre las tradiciones judía, cristiana e islámica: midrash, etimología semítica, filosofía e historia.',
  },
  hi: {
    title: 'Midrash – तुलनात्मक व्याख्याशास्त्र: यहूदी, ईसाई और इस्लामी परंपराएँ',
    description: 'यहूदी, ईसाई और इस्लामी परंपराओं पर तुलनात्मक निबंध: मिद्राश, सामी शब्द-व्युत्पत्ति, दर्शन और इतिहास।',
  },
};

/** About page (/<lang>/about/), in the languages where it is written. */
export const ABOUT = {
  fr: { title: 'À propos', description: 'Midrash Academy : ce que publie le site, comment ses textes sont écrits, qui les signe et comment signaler une erreur.' },
  en: { title: 'About', description: 'Midrash Academy: what the site publishes, how its texts are written, who signs them and how to report an error.' },
};
export type AboutLang = keyof typeof ABOUT;

/** Site root, with a trailing slash. */
export const BASE = import.meta.env.BASE_URL.replace(/\/?$/, '/');
/** Home page of a language, with a trailing slash. */
export const homeOf = (lang: Lang) => `${BASE}${lang}/`;

/** Language of a page, read from its URL. */
export function langOf(url: URL): Lang {
  const first = url.pathname.slice(BASE.length).split('/')[0];
  return LANGS.find(l => l === first) ?? DEFAULT_LANG;
}

/** Path of a page inside its language: '' for the home page, 'articles/babel/' for an article. */
export const pathInLang = (url: URL) =>
  url.pathname.slice(BASE.length).replace(/^[a-z]{2}(\/|$)/, '').replace(/([^/])$/, '$1/');
