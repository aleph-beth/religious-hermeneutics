export interface DossierMeta {
  titleEn: string;
  titleFr: string;
  titleZh: string;
  titleEs: string;
  titleHi: string;
  descEn: string;
  descFr: string;
  descZh: string;
  descEs: string;
  descHi: string;
  icon: string;
  /** Optional grouping of the parts into acts, by `order` range (inclusive). */
  acts?: DossierAct[];
}

export interface DossierAct {
  from: number;
  to: number;
  titleEn: string;
  titleFr: string;
  titleZh: string;
  titleEs: string;
  titleHi: string;
}

export const dossiers: Record<string, DossierMeta> = {
  'kafir-kippour': {
    titleEn: 'Kafir / Kippur: the root of recovering',
    titleFr: 'Kafir / Kippour : la racine du recouvrement',
    titleZh: 'Kafir / Kippur：覆盖之根',
    titleEs: 'Kafir / Kippur: la raíz del recubrimiento',
    titleHi: 'काफ़िर / किप्पुर: आवरण की जड़',
    descEn: 'A common Semitic root (K-P-R / K-F-R), seven poles, three traditions, one modern rupture.',
    descFr: 'Une racine sémitique commune (K-P-R / K-F-R), sept pôles, trois traditions, une rupture moderne.',
    descZh: '一个共同的闪米特词根（K-P-R / K-F-R），七个面向，三种传统，一次现代断裂。',
    descEs: 'Una raíz semítica común (K-P-R / K-F-R), siete polos, tres tradiciones, una ruptura moderna.',
    descHi: 'एक साझा सामी जड़ (K-P-R / K-F-R), सात ध्रुव, तीन परंपराएँ, एक आधुनिक विच्छेद।',
    icon: '🌱',
  },
  'charte-medine': {
    titleEn: 'The Charter of Medina: the plural pact',
    titleFr: 'La Charte de Médine : le pacte pluriel',
    titleZh: '麦地那宪章：多元契约',
    titleEs: 'La Carta de Medina: el pacto plural',
    titleHi: 'मदीना का घोषणापत्र: बहुल संधि',
    descEn: 'One pact, a plural umma including the Jewish tribes, and the mechanism of conflict resolution.',
    descFr: 'Un pacte, une umma plurielle incluant les tribus juives, et les mécanismes de résolution des conflits.',
    descZh: '一份契约，一个包含犹太部落的多元乌玛，以及冲突解决的机制。',
    descEs: 'Un pacto, una umma plural que incluye las tribus judías, y los mecanismos de resolución de conflictos.',
    descHi: 'एक संधि, यहूदी क़बीलों को समाहित करने वाली एक बहुल उम्मा, और विवाद-समाधान की प्रणालियाँ।',
    icon: '📜',
  },
  'cordoue-lumieres': {
    titleEn: 'Cordoba and the Enlightenment: what Europe owes the Arab world',
    titleFr: 'Cordoue et les Lumières : ce que l\'Europe doit au monde arabe',
    titleZh: '科尔多瓦与启蒙：欧洲欠阿拉伯世界的债',
    titleEs: 'Córdoba y la Ilustración: lo que Europa debe al mundo árabe',
    titleHi: 'कोर्दोबा और प्रबोधन: यूरोप पर अरब जगत का ऋण',
    descEn: 'Reception, expulsion, conquest: how al-Andalus built European modernity (philosophy, optics, medicine, paper, music) and was erased from its account.',
    descFr: 'Réception, expulsion, conquête : comment al-Andalus a bâti la modernité européenne (philosophie, optique, médecine, papier, musique) avant d\'être effacée de son récit.',
    descZh: '接纳、驱逐、征服：安达卢西亚如何建构了欧洲的现代性（哲学、光学、医学、造纸、音乐），又如何从欧洲的叙述中被抹去。',
    descEs: 'Recepción, expulsión, conquista: cómo al-Ándalus construyó la modernidad europea (filosofía, óptica, medicina, papel, música) antes de ser borrada de su relato.',
    descHi: 'ग्रहण, निष्कासन, विजय: अल-अंदलुस ने यूरोपीय आधुनिकता (दर्शन, प्रकाशिकी, चिकित्सा, काग़ज़, संगीत) का निर्माण कैसे किया, और फिर उसकी कथा से कैसे मिटा दिया गया।',
    icon: '🕌',
    acts: [
      { from: 1, to: 3, titleEn: 'Act I. The mechanism', titleFr: 'Acte I. Le mécanisme', titleZh: '第一幕：机制', titleEs: 'Acto I. El mecanismo', titleHi: 'अंक I. प्रणाली' },
      { from: 4, to: 7, titleEn: 'Act II. Thought: philosophy, mysticism, science', titleFr: 'Acte II. La pensée : philosophie, mystique, science', titleZh: '第二幕：思想——哲学、神秘主义、科学', titleEs: 'Acto II. El pensamiento: filosofía, mística, ciencia', titleHi: 'अंक II. चिंतन: दर्शन, रहस्यवाद, विज्ञान' },
      { from: 8, to: 12, titleEn: 'Act III. Knowledge and arts handed down', titleFr: 'Acte III. Les savoirs et les arts transmis', titleZh: '第三幕：传承的知识与技艺', titleEs: 'Acto III. Los saberes y las artes transmitidos', titleHi: 'अंक III. हस्तांतरित ज्ञान और कलाएँ' },
      { from: 13, to: 18, titleEn: 'Act IV. The reversal: conquest and erasure', titleFr: 'Acte IV. Le retournement : conquête et effacement', titleZh: '第四幕：逆转——征服与抹除', titleEs: 'Acto IV. El vuelco: conquista y borrado', titleHi: 'अंक IV. उलटफेर: विजय और विलोपन' },
    ],
  },
  'origine-litteraire-hadith': {
    titleEn: 'The literary origins of the hadith',
    titleFr: "L'origine littéraire des hadiths",
    titleZh: '圣训的文学起源',
    titleEs: 'Los orígenes literarios del hadiz',
    titleHi: 'हदीस के साहित्यिक स्रोत',
    descEn: 'The hadith read as literature: ancient materials rearranged under a new guarantor, and the migration of the guarantor of truth from verse to chain.',
    descFr: 'Le hadith lu comme littérature : des matériaux antiques réagencés sous un garant nouveau, et la migration du garant de vérité du verset à la chaîne.',
    descZh: '作为文学阅读的圣训：古老材料在新的担保人之下被重新编排，真理的担保人从经文转向传述链。',
    descEs: 'El hadiz leído como literatura: materiales antiguos reordenados bajo un nuevo garante y la migración del garante de la verdad del versículo a la cadena.',
    descHi: 'साहित्य के रूप में पढ़ी गई हदीस: एक नए प्रमाणकर्ता के अधीन पुनर्व्यवस्थित प्राचीन सामग्री, और सत्य के प्रमाण का आयत से वर्णन-शृंखला (इस्नाद) की ओर प्रवास।',
    icon: '🔗',
  },
  'ephese': {
    titleEn: 'Ephesus: the feminine and the sacred',
    titleFr: 'Éphèse : le féminin et le sacré',
    titleZh: '以弗所：女性与神圣',
    titleEs: 'Éfeso: lo femenino y lo sagrado',
    titleHi: 'इफ़िसुस: स्त्रीत्व और पवित्र',
    descEn: 'A valley, two mountains and one persistent feminine: from Artemis and the Amazons to Mary and the Seven Sleepers, through the emperors.',
    descFr: 'Une vallée, deux montagnes et un féminin qui demeure : d\'Artémis et des Amazones à Marie et aux Sept Dormants, en passant par les empereurs.',
    descZh: '一座山谷，两座山，和一个持久的女性形象：从阿耳忒弥斯与亚马逊人，到玛利亚与七睡者，历经诸帝。',
    descEs: 'Un valle, dos montañas y un femenino persistente: de Artemisa y las Amazonas a María y los Siete Durmientes, pasando por los emperadores.',
    descHi: 'एक घाटी, दो पर्वत और एक स्थायी स्त्रीत्व: आर्टेमिस और अमेज़नों से मरियम और सात सोने वालों तक, सम्राटों के युग से होते हुए।',
    icon: '🏛️',
  },
  'eschatologie-islam': {
    titleEn: 'The Eschatology of Islam: the root S-L-M',
    titleFr: 'Eschatologie de l\'islam : la racine S-L-M',
    titleZh: '伊斯兰末世论：词根 S-L-M',
    titleEs: 'La escatología del islam: la raíz S-L-M',
    titleHi: 'इस्लाम का युगांत-शास्त्र: मूल S-L-M',
    descEn: 'Five parts on eschatology and its mechanisms: war and peace as two hands of a single demand for wholeness, the death-by-fulfilment of a name turned empire, the mechanism by which expansion manufactured internal divisions, Sodom, Babel and the two ends of time read through blood, the gate and money, and the vocabulary of the crusade — infidel, Antichrist, end of time — read as an archive of lexical, legal and eschatological mechanisms.',
    descFr: 'Cinq volets sur l\'eschatologie et ses mécanismes : la guerre et la paix comme deux mains d\'une même exigence de totalité, la mort par accomplissement d\'un nom devenu empire, le mécanisme par lequel l\'expansion a fabriqué les divisions internes, Sodome, Babel et les deux fins des temps lus à travers le sang, la porte et l\'argent, et le vocabulaire de la croisade — infidèle, Antéchrist, fin des temps — lu comme l\'archive de mécanismes lexicaux, juridiques et eschatologiques.',
    descZh: '五个部分论述末世论及其机制：战争与和平作为同一整体性诉求的双手，一个化为帝国之名后以死亡完成自身的名字，扩张制造内部裂痕的机制，以及通过血、门与金来解读的所多玛、巴别与时间的两端，还有十字军的词汇——异教徒、敌基督、末世——被解读为词汇、法律与末世论机制的档案。',
    descEs: 'Cinco partes sobre escatología y sus mecanismos: la guerra y la paz como dos manos de una misma exigencia de totalidad, la muerte por cumplimiento de un nombre convertido en imperio, el mecanismo por el que la expansión fabricó divisiones internas, Sodoma, Babel y los dos fines de los tiempos leídos a través de la sangre, la puerta y el dinero, y el vocabulario de la cruzada — infiel, Anticristo, fin de los tiempos — leído como archivo de mecanismos léxicos, jurídicos y escatológicos.',
    descHi: 'युगांत-शास्त्र और उसकी प्रणालियों पर पाँच भाग: युद्ध और शांति, पूर्णता की एक ही माँग के दो हाथ; साम्राज्य बन चुके एक नाम की पूर्णता द्वारा मृत्यु; वह प्रणाली जिससे विस्तार ने आंतरिक विभाजन रचे; रक्त, द्वार और धन के माध्यम से पढ़े गए सदोम, बाबेल और समय के दो अंत; और धर्मयुद्ध की शब्दावली — काफ़िर, मसीह-विरोधी, क़यामत — शाब्दिक, विधिक और युगांतिक प्रणालियों के अभिलेख के रूप में।',
    icon: '⏳',
  },
  'lettres-racines': {
    titleEn: 'Letters and roots',
    titleFr: 'Lettres et racines',
    titleZh: '字母与词根',
    titleEs: 'Letras y raíces',
    titleHi: 'अक्षर और मूल',
    descEn: 'Five Semitic letters and roots read as matrices of meaning: the dalet and the door, Nabu the scribe, Babel and the heart, the hewn stone, shalom and settlement.',
    descFr: 'Cinq lettres et racines sémitiques lues comme des matrices de sens : le dalet et la porte, Nabu le scribe, Babel et le cœur, la pierre taillée, le shalom et l\'acquittement.',
    descZh: '五个闪米特字母与词根，作为意义的母体来阅读：达列特与门、书写之神那波、巴别与心、凿石，以及平安与清偿。',
    descEs: 'Cinco letras y raíces semíticas leídas como matrices de sentido: la dalet y la puerta, Nabu el escriba, Babel y el corazón, la piedra tallada, el shalom y la saldación.',
    descHi: 'पाँच सामी अक्षर और मूल, अर्थ के साँचों के रूप में पढ़े गए: दालेत और द्वार, लेखक देवता नबू, बाबेल और हृदय, तराशा हुआ पत्थर, शालोम और ऋण-चुकौती।',
    icon: '✒️',
  },
  'evangiles-midrash-histoire': {
    titleEn: 'The Gospels: Midrash Text or Historical Account?',
    titleFr: 'Les Évangiles : texte midrash ou récit historique ?',
    titleZh: '福音书：米德拉什文本还是历史叙述？',
    titleEs: 'Los Evangelios: ¿texto midrásico o relato histórico?',
    titleHi: 'सुसमाचार: मिद्राश पाठ या ऐतिहासिक विवरण?',
    descEn: 'One corpus, two regimes of truth: what happens to a text when the language that carried its genre is replaced by another.',
    descFr: 'Un même corpus, deux régimes de vérité : ce qui arrive à un texte quand la langue qui portait son genre est remplacée par une autre.',
    descZh: '同一部文献，两种真理体制：当承载其文类的语言被另一种语言取代时，文本会发生什么？',
    descEs: 'Un mismo corpus, dos regímenes de verdad: qué le ocurre a un texto cuando el idioma que portaba su género es reemplazado por otro.',
    descHi: 'एक ही ग्रंथ-संग्रह, सत्य की दो व्यवस्थाएँ: जब किसी पाठ की विधा को वहन करने वाली भाषा की जगह दूसरी भाषा ले लेती है, तब उस पाठ का क्या होता है।',
    icon: '📖',
  },
};

export const categories = [
  {
    id: 'hermeneutics',
    titleEn: 'Hermeneutics',
    titleFr: 'Herméneutique',
    titleZh: '阐释学',
    titleEs: 'Hermenéutica',
    titleHi: 'व्याख्या',
    descEn: 'Structural and text-critical readings of foundational scriptures.',
    descFr: 'Lectures structurelles et critiques des écrits fondateurs.',
    descZh: '对奠基性经文的结构性与文本批评式解读。',
    descEs: 'Lecturas estructurales y textocríticas de las escrituras fundacionales.',
    descHi: 'मूल ग्रंथों के संरचनात्मक और पाठ-आलोचनात्मक पठन।',
    badgeClass: 'badge-hermeneutics',
  },
  {
    id: 'etymology',
    titleEn: 'Etymology',
    titleFr: 'Étymologie',
    titleZh: '词源学',
    titleEs: 'Etimología',
    titleHi: 'शब्द-व्युत्पत्ति',
    descEn: 'Root analysis across Semitic languages and philosophical concepts.',
    descFr: 'Analyse des racines des langues sémitiques et des concepts philosophiques.',
    descZh: '跨闪米特诸语言与哲学概念的词根分析。',
    descEs: 'Análisis de raíces en las lenguas semíticas y de conceptos filosóficos.',
    descHi: 'सामी भाषाओं और दार्शनिक अवधारणाओं में मूलों का विश्लेषण।',
    badgeClass: 'badge-etymology',
  },
  {
    id: 'philosophy',
    titleEn: 'Philosophy & History',
    titleFr: 'Philosophie & Histoire',
    titleZh: '哲学与历史',
    titleEs: 'Filosofía e Historia',
    titleHi: 'दर्शन और इतिहास',
    descEn: 'Maimonides, Spinoza, Averroes, Farabi, and secularity.',
    descFr: 'Maïmonide, Spinoza, Averroès, Farabi et la laïcité.',
    descZh: '迈蒙尼德、斯宾诺莎、阿维罗伊、法拉比与世俗性。',
    descEs: 'Maimónides, Spinoza, Averroes, Farabi y la laicidad.',
    descHi: 'मैमोनिडीज़, स्पिनोज़ा, इब्न रुश्द, फ़ाराबी और धर्मनिरपेक्षता।',
    badgeClass: 'badge-philosophy',
  },
  {
    id: 'cultural',
    titleEn: 'Cultural Analysis',
    titleFr: 'Analyse culturelle',
    titleZh: '文化分析',
    titleEs: 'Análisis cultural',
    titleHi: 'सांस्कृतिक विश्लेषण',
    descEn: 'Contemporary mythologies, narrative mechanics, and symbols.',
    descFr: 'Mythologies contemporaines, mécanismes narratifs et symboles.',
    descZh: '当代神话、叙事机制与象征。',
    descEs: 'Mitologías contemporáneas, mecanismos narrativos y símbolos.',
    descHi: 'समकालीन मिथक, कथा-प्रणालियाँ और प्रतीक।',
    badgeClass: 'badge-cultural',
  },
];

export const categoryBadges: Record<string, { labelEn: string; labelFr: string; labelZh: string; labelEs: string; labelHi: string; badgeClass: string }> = Object.fromEntries(
  categories.map(c => [c.id, { labelEn: c.titleEn, labelFr: c.titleFr, labelZh: c.titleZh, labelEs: c.titleEs, labelHi: c.titleHi, badgeClass: c.badgeClass }])
);

/** Every category represented in a dossier, in the order of `categories`. */
export function dossierCategories(parts: { data: { category: string } }[]) {
  const ids = new Set(parts.map(p => p.data.category));
  return categories.filter(c => ids.has(c.id));
}

/** The act a part belongs to, if the dossier is divided into acts. */
export function actOf(meta: DossierMeta, order: number | undefined): DossierAct | undefined {
  if (!meta.acts || order === undefined) return undefined;
  return meta.acts.find(a => order >= a.from && order <= a.to);
}

export function readingTime(bodyText: string | undefined): number {
  if (!bodyText) return 4;
  const wordCount = bodyText.replace(/<[^>]*>/g, '').trim().split(/\s+/).length;
  return Math.max(2, Math.ceil(wordCount / 220));
}
