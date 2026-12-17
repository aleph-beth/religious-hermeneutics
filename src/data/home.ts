/**
 * Editorial choices for the home page: the featured piece and the guided reading paths.
 * Change them here; the page reads everything else from the articles' frontmatter.
 */

type Texts = { en: string; fr: string; zh: string; es: string; hi: string };

/** Featured piece, shown full width: a dossier id (src/data/dossiers.ts) or an article pair. */
export const featured: { kind: 'dossier' | 'article'; id: string } = { kind: 'article', id: 'ibn-khaldoun' };

export interface ReadingPath {
  id: string;
  icon: string;
  title: Texts;
  desc: Texts;
  /** Article pairs, in reading order (three or four). */
  steps: string[];
}

export const readingPaths: ReadingPath[] = [
  {
    id: 'method-midrash',
    icon: '𐤃𐤓𐤔', // D-R-Sh, the root of midrash
    title: { en: 'Method & Midrash', fr: 'Méthode & Midrash', zh: '方法与米德拉什', es: 'Método y midrash', hi: 'विधि और मिद्राश' },
    desc: {
      en: 'How to read: the method sheet, then midrash as a way of thinking, from the rabbis to the Gospels.',
      fr: 'Comment lire : la fiche méthode, puis le midrash comme manière de penser, des rabbins aux Évangiles.',
      zh: '如何阅读：先读方法页，再看米德拉什作为一种思维方式，从拉比到福音书。',
      es: 'Cómo leer: la hoja metodológica y luego el midrash como forma de pensar, de los rabinos a los Evangelios.',
      hi: 'कैसे पढ़ें: पहले विधि-पत्र, फिर मिद्राश एक चिंतन-पद्धति के रूप में, रब्बियों से सुसमाचारों तक।',
    },
    steps: ['method-sheet', 'midrash-water', 'gospels-midrash-to-history', 'hillel-shammai-gospels'],
  },
  {
    id: 'semitic-roots',
    icon: '𐤔𐤓𐤔', // Sh-R-Sh, root
    title: { en: 'Semitic roots', fr: 'Racines sémitiques', zh: '闪米特词根', es: 'Raíces semíticas', hi: 'सामी मूल' },
    desc: {
      en: 'One word, one root, several traditions: K-P-R, S-L-M, the dalet and Babel.',
      fr: 'Un mot, une racine, plusieurs traditions : K-P-R, S-L-M, le dalet et Babel.',
      zh: '一个词，一个词根，多种传统：K-P-R、S-L-M、达列特与巴别。',
      es: 'Una palabra, una raíz, varias tradiciones: K-P-R, S-L-M, la dalet y Babel.',
      hi: 'एक शब्द, एक मूल, कई परंपराएँ: K-P-R, S-L-M, दालेत और बाबेल।',
    },
    steps: ['kpr-kfr-recouvrement', 'slm-war-or-peace', 'dalet-poor-door', 'babel'],
  },
  {
    id: 'history-of-reason',
    icon: '𐤇𐤊𐤌', // Ḥ-K-M, wisdom
    title: { en: 'A history of reason', fr: 'Histoire de la raison', zh: '理性史', es: 'Historia de la razón', hi: 'तर्क का इतिहास' },
    desc: {
      en: 'From Farabi to Spinoza by way of Cordoba: Semitic reason and its forks.',
      fr: 'De Farabi à Spinoza en passant par Cordoue : la raison sémitique et ses bifurcations.',
      zh: '从法拉比经科尔多瓦到斯宾诺莎：闪米特理性及其分岔。',
      es: 'De Farabi a Spinoza pasando por Córdoba: la razón semítica y sus bifurcaciones.',
      hi: 'फ़ाराबी से कोर्दोबा होते हुए स्पिनोज़ा तक: सामी तर्क और उसकी शाखाएँ।',
    },
    steps: ['semitic-reason', 'averroes-maimonides', 'maimonides-spinoza', 'laicite-mutazilisme'],
  },
  {
    id: 'truth-and-power',
    icon: '𐤀𐤌𐤕', // A-M-T, the root of ʾemet, truth
    title: { en: 'Truth and power', fr: 'Vérité et pouvoir', zh: '真理与权力', es: 'Verdad y poder', hi: 'सत्य और सत्ता' },
    desc: {
      en: 'What the status of truth before God implies for politics: laïcité and Islam, the map of the three monotheisms, and the aporia of the rights of man.',
      fr: 'Ce que le statut de la vérité face à Dieu implique pour le politique : la laïcité et l’islam, la cartographie des trois monothéismes, l’aporie des droits de l’homme.',
      zh: '真理在上帝面前的地位对政治的含义：政教分离与伊斯兰、三大一神教的图谱，以及人权的悖论。',
      es: 'Lo que el estatuto de la verdad ante Dios implica para lo político: la laicidad y el islam, el mapa de los tres monoteísmos y la aporía de los derechos del hombre.',
      hi: 'धर्मनिरपेक्षता और इस्लाम, तीनों एकेश्वरादों का नक्शा, मानवअधिकारों का द्वन्दव',
    },
    steps: ['laicite-mutazilisme', 'truth-before-god', 'no-god-no-majority'],
  },
];

/** Traditions offered as a filter on the home page (labels for the `traditions` frontmatter values). */
export const traditionFilters: { id: string; title: Texts }[] = [
  { id: 'judaism', title: { en: 'Judaism', fr: 'Judaïsme', zh: '犹太教', es: 'Judaísmo', hi: 'यहूदी धर्म' } },
  { id: 'christianity', title: { en: 'Christianity', fr: 'Christianisme', zh: '基督教', es: 'Cristianismo', hi: 'ईसाई धर्म' } },
  { id: 'islam', title: { en: 'Islam', fr: 'Islam', zh: '伊斯兰教', es: 'Islam', hi: 'इस्लाम' } },
  { id: 'mesopotamia', title: { en: 'Mesopotamia', fr: 'Mésopotamie', zh: '美索不达米亚', es: 'Mesopotamia', hi: 'मेसोपोटामिया' } },
];

/** Cards shown in the essays grid before "Show all". */
export const ESSAYS_SHOWN = 6;
