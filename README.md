# Midrash — Herméneutique comparée / Comparative Hermeneutics

Essais comparatifs sur les traditions juive, chrétienne et islamique : herméneutique, étymologie sémitique, philosophie et histoire. Chaque article existe en français et en anglais.

Comparative essays on the Jewish, Christian, and Islamic traditions: hermeneutics, Semitic etymology, philosophy and history. Every article exists in French and in English.

**Site : https://midrash.academy/**

## Organisation

```
src/content/en/<slug>.md   version anglaise
src/content/fr/<slug>.md   version française
src/data/dossiers.ts       dossiers (séries en plusieurs volets) et catégories
src/pages/                 /<lang>/, /<lang>/articles/<slug>/, /<lang>/dossiers/<id>/ (sans langue : redirections)
src/about/<lang>.md        page « À propos » (FR et EN)
src/lib/share-image.ts     images de partage, générées à partir des titres
scripts/check-content.mjs  vérification des conventions éditoriales
```

Les conventions d'écriture (frontmatter, structure des sections, citations) sont décrites dans [CONTRIBUTING.md](CONTRIBUTING.md). Le tableau des articles ci-dessous est généré par `npm run readme`.

## Développement

```bash
npm install
npm run dev      # http://localhost:3000
npm run check    # vérifie les articles
npm run build    # génère dist/
```

Le déploiement sur GitHub Pages se fait automatiquement à chaque fusion dans `main`.

## Articles

<!-- ARTICLES:START -->
### Essais / Essays

| Date | FR | EN | Catégorie | Format | Tags |
|---|---|---|---|---|---|
| 2026-12-26 | [Al-Ghazali : un titre contre toute la philosophie](https://midrash.academy/fr/articles/ghazali-title-against-philosophy/) | [Al-Ghazali: a title against all philosophy](https://midrash.academy/en/articles/ghazali-title-against-philosophy/) | Philosophie & Histoire | Essai | Ghazali, Falsafa, Takfir, K-F-R, Kāfir, Mongols, Sunnisme, Midrash, Histoire, Polysémie |
| 2026-12-24 | [Le drapeau français et sa dette : ce que les harkis disent du mépris français](https://midrash.academy/fr/articles/french-flag-harkis/) | [The French flag and its debt: what the harkis say about French contempt](https://midrash.academy/en/articles/french-flag-harkis/) | Philosophie & Histoire | Essai | Harkis, Thiaroye, Françafrique, Tirailleurs coloniaux, Dette de l'État, La Réponse de Caïn |
| 2026-12-17 | [Ibn Khaldoun : l’homme, les livres, les idées, la postérité](https://midrash.academy/fr/articles/ibn-khaldoun/) | [Ibn Khaldun: The Man, the Books, the Ideas, the Legacy](https://midrash.academy/en/articles/ibn-khaldoun/) | Philosophie & Histoire | Essai | Ibn Khaldoun, Muqaddima, ʿAṣabiyya, Midrash, Cycle dynastique |
| 2026-12-17 | [Le nouvel antisémitisme : anatomie d’une accusation](https://midrash.academy/fr/articles/new-antisemitism/) | [The New Antisemitism: Anatomy of an Accusation](https://midrash.academy/en/articles/new-antisemitism/) | Philosophie & Histoire | Essai | Antisémitisme, Bernard-Henri Lévy, Shoah, Protocoles des Sages de Sion, Négationnisme |
| 2026-12-17 | [La vérité face à Dieu : cartographie des trois monothéismes et position de la laïcité française](https://midrash.academy/fr/articles/truth-before-god/) | [Truth before God: Mapping the Three Monotheisms and the Position of French Laïcité](https://midrash.academy/en/articles/truth-before-god/) | Philosophie & Histoire | Essai | Euthyphron, Volontarisme, Ash'arisme, Laïcité, Tawhid, Sécularisation |
| 2026-12-16 | [Le livre de Jonas : quand Dieu se moque des prophètes](https://midrash.academy/fr/articles/jonah-god-mocks-prophets/) | [The Book of Jonah: When God Mocks the Prophets](https://midrash.academy/en/articles/jonah-god-mocks-prophets/) | Herméneutique | Essai | Jonas, Yonah, Ninive, K-F-R, Prophétie, Teshuvah |
| 2026-12-09 | [Ni Dieu universel, ni majorité du nombre : la double aporie du fondement du droit](https://midrash.academy/fr/articles/no-god-no-majority/) | [Neither a Universal God nor the Majority of Numbers: The Double Aporia of the Foundation of Law](https://midrash.academy/en/articles/no-god-no-majority/) | Philosophie & Histoire | Essai | Y-R-H, K-F-R, S-L-M, F-T-N, H-W-Y, Fitna, Philologie |
| 2026-12-02 | [Laïcité, prophétie et traduction : une norme universelle aux justifications particulières](https://midrash.academy/fr/articles/prophete-laicite-genealogie/) | [Secularism, Prophecy and Translation: A Universal Norm with Particular Justifications](https://midrash.academy/en/articles/prophete-laicite-genealogie/) | Philosophie & Histoire | Essai | Laïcité, Prophétie, Traduction, Monothéisme |
| 2026-12-01 | [La religion est raison : le dīn comme voie du calcul](https://midrash.academy/fr/articles/religion-is-reason/) | [Religion Is Reason: the Dīn as the Way of Calculation](https://midrash.academy/en/articles/religion-is-reason/) | Philosophie & Histoire | Essai | Dīn, Raison, Calcul |
| 2026-11-30 | [Outils et bibliographie de la philosophie arabe et islamique](https://midrash.academy/fr/articles/arabic-philosophy-bibliography/) | [Working Tools and Bibliography of Arabic and Islamic Philosophy](https://midrash.academy/en/articles/arabic-philosophy-bibliography/) | Philosophie & Histoire | Outil | Falsafa, Bibliographie |
| 2026-10-29 | [Le voile sur la graine : de l'islam de la justice et du choix individuel à l'idéologie communautaire de la haine](https://midrash.academy/fr/articles/veil-over-the-seed/) | [The Veil Over the Seed: From the Islam of Justice and Individual Choice to the Communal Ideology of Hatred](https://midrash.academy/en/articles/veil-over-the-seed/) | Philosophie & Histoire | Essai | K-P-R, Kāfir, Justice |
| 2026-10-22 | [Des animaux de La Fontaine aux miracles des évangiles : dire la vérité sous le voile du récit](https://midrash.academy/fr/articles/lafontaine-gospel-miracles/) | [From La Fontaine's Animals to the Gospel Miracles: Telling the Truth beneath the Veil of Story](https://midrash.academy/en/articles/lafontaine-gospel-miracles/) | Herméneutique | Essai | La Fontaine, Miracles, Évangiles, Midrash |
| 2026-10-22 | [Morris « Two-Gun » Cohen, la Chine et Esther](https://midrash.academy/fr/articles/morris-cohen-esther/) | [Morris “Two-Gun” Cohen, China and Esther](https://midrash.academy/en/articles/morris-cohen-esther/) | Analyse culturelle | Essai | Esther, Morris Cohen, Chine |
| 2026-10-08 | [Le doré et le voilé : ce que les mots kāfir et dajjāl disent de la violence du 7 octobre](https://midrash.academy/fr/articles/kafir-dajjal-october-7/) | [The Gilded and the Veiled: What the Words Kāfir and Dajjāl Say About the Violence of October 7](https://midrash.academy/en/articles/kafir-dajjal-october-7/) | Étymologie | Essai | K-P-R, Kāfir, Dajjāl, 7 octobre |
| 2026-10-08 | [Fiche méthode](https://midrash.academy/fr/articles/method-sheet/) | [Method Sheet](https://midrash.academy/en/articles/method-sheet/) | Herméneutique | Outil | Méthode, Philologie |
| 2026-09-06 | [Falsafa et Califat : une chronologie parallèle de la pensée arabe](https://midrash.academy/fr/articles/falsafa-caliphate/) | [Falsafa and Caliphate: A Parallel Chronology of Arab Thought](https://midrash.academy/en/articles/falsafa-caliphate/) | Philosophie & Histoire | Outil | Falsafa, Califat, Chronologie |
| 2026-09-06 | [La flamme et son ombre : une physique de l'origine](https://midrash.academy/fr/articles/zohar-flame-microgravity/) | [The Flame and Its Shadow: A Physics of Origin](https://midrash.academy/en/articles/zohar-flame-microgravity/) | Herméneutique | Essai | Zohar, Midrash, Flamme, Physique |
| 2026-07-02 | [Le mensonge de l'éternité, la justice de la mort — Gilgamesh et le jardin d'Éden](https://midrash.academy/fr/articles/gilgamesh-eden/) | [The Lie of Eternity, the Justice of Death — Gilgamesh and the Garden of Eden](https://midrash.academy/en/articles/gilgamesh-eden/) | Herméneutique | Essai | Gilgamesh, Éden, Mort, Immortalité |
| 2026-04-26 | [Hillel, Shammaï et les Évangiles](https://midrash.academy/fr/articles/hillel-shammai-gospels/) | [Hillel, Shammai and the Gospels](https://midrash.academy/en/articles/hillel-shammai-gospels/) | Herméneutique | Essai | Hillel, Shammai, Jésus, Évangiles, Midrash |
| 2026-04-15 | [Islam, Europe et Mongols : chronologie des rencontres](https://midrash.academy/fr/articles/islam-europe-chronology/) | [Islam, Europe, and the Mongols: A Chronology of Encounters](https://midrash.academy/en/articles/islam-europe-chronology/) | Philosophie & Histoire | Outil | Chronologie, Croisades, Reconquista, Mongols |
| 2026-04-11 | [Laïcité et Islam : le malentendu mutazilite](https://midrash.academy/fr/articles/laicite-mutazilisme/) | [Secularism and Islam: The Mutazilite Misunderstanding](https://midrash.academy/en/articles/laicite-mutazilisme/) | Philosophie & Histoire | Essai | Laïcité, Mutazilisme, Sunnisme |
| 2026-04-07 | [Les juifs de Médine avaient-ils reconnu Jésus comme prophète ?](https://midrash.academy/fr/articles/jews-medina-isa/) | [Did the Jews of Medina Recognize Jesus as a Prophet?](https://midrash.academy/en/articles/jews-medina-isa/) | Herméneutique | Essai | Médine, Jésus, Coran, Judéo-christianisme |
| 2026-04-06 | [Le mythe comme mécanisme](https://midrash.academy/fr/articles/myth-mechanism/) | [Myth as Mechanism](https://midrash.academy/en/articles/myth-mechanism/) | Philosophie & Histoire | Essai | Mythe, Caïn, Rome |
| 2026-03-21 | [L'Eau Midrashique](https://midrash.academy/fr/articles/midrash-water/) | [Midrashic Water](https://midrash.academy/en/articles/midrash-water/) | Herméneutique | Essai | Midrash, Eau, Torah, Charia, Halakha |
| 2026-03-08 | [Pierres, arbres et Loi](https://midrash.academy/fr/articles/stones-trees-law/) | [Stones, Trees, and the Law](https://midrash.academy/en/articles/stones-trees-law/) | Herméneutique | Essai | Hadith, Midrash, Gharqad, Abu Hurayra, Eschatologie |
| 2026-02-11 | [Laïcité et raison dans le monde sémite](https://midrash.academy/fr/articles/semitic-reason/) | [Secularism and Reason in the Semitic World](https://midrash.academy/en/articles/semitic-reason/) | Philosophie & Histoire | Essai | Farabi, Laïcité, Raison, Midrash |
| 2026-01-29 | [La confiance après la peur : Raya and the Last Dragon](https://midrash.academy/fr/articles/raya-last-dragon/) | [Trust After Fear: Raya and the Last Dragon](https://midrash.academy/en/articles/raya-last-dragon/) | Analyse culturelle | Essai | Disney, Confiance, Mythe |
| 2026-01-28 | [Dieu, rationalité et médiation](https://midrash.academy/fr/articles/who-is-god/) | [God, Rationality, and Mediation](https://midrash.academy/en/articles/who-is-god/) | Herméneutique | Essai | Dieu, Raison, Médiation |
| 2026-01-27 | [Maïmonide, le Spinoza manqué du monde islamique ?](https://midrash.academy/fr/articles/maimonides-spinoza/) | [Maimonides, the Spinoza that the Islamic World Never Had?](https://midrash.academy/en/articles/maimonides-spinoza/) | Philosophie & Histoire | Essai | Maïmonide, Spinoza, Raison |

### Dossier — Kafir / Kippour : la racine du recouvrement

[FR](https://midrash.academy/fr/dossiers/kafir-kippour/) · [EN](https://midrash.academy/en/dossiers/kafir-kippour/)

| Volet | FR | EN | Tags |
|---|---|---|---|
| 1 | [La racine du recouvrement : K-P-R / K-F-R](https://midrash.academy/fr/articles/kpr-kfr-recouvrement/) | [The Root of Recovering: K-P-R / K-F-R](https://midrash.academy/en/articles/kpr-kfr-recouvrement/) | K-P-R, Kofer, Kāfir, Kippour |
| 2 | [Une histoire des lectures : la racine K-P-R à travers les traditions](https://midrash.academy/fr/articles/kpr-kfr-histoire/) | [A History of Readings: the Root K-P-R across Traditions](https://midrash.academy/en/articles/kpr-kfr-histoire/) | K-P-R, Kāfir, Akkadien, Réception |
| 3 | [Le retournement contemporain : la modernité du takfīr étendu](https://midrash.academy/fr/articles/kpr-kfr-takfir/) | [The Contemporary Reversal: the Modernity of Extended Takfīr](https://midrash.academy/en/articles/kpr-kfr-takfir/) | K-P-R, Kāfir, Takfir |
| 4 | [Voile et recouvrement : le khimār coranique et le niqāb contemporain](https://midrash.academy/fr/articles/kpr-kfr-voile/) | [Veil and Recovering: the Qur'anic Khimār and the Contemporary Niqāb](https://midrash.academy/en/articles/kpr-kfr-voile/) | K-P-R, Voile, Khimār, Niqāb |
| 5 | [Le sémeur et l'oiseau : argumentaire pour une réouverture sémantique](https://midrash.academy/fr/articles/kpr-kfr-argumentaire/) | [The Sower and the Bird: an Argument for Semantic Reopening](https://midrash.academy/en/articles/kpr-kfr-argumentaire/) | K-P-R, Kāfir, Philologie |
| 6 | [Yom Kippour : la fête du grand pardon](https://midrash.academy/fr/articles/kpr-kfr-yom-kippour/) | [Yom Kippur: the Day of Great Atonement](https://midrash.academy/en/articles/kpr-kfr-yom-kippour/) | K-P-R, Kippour, Lévitique, Veau d'or |
| 7 | [La pierre qui recouvre](https://midrash.academy/fr/articles/the-stone-that-covers/) | [The Stone That Covers](https://midrash.academy/en/articles/the-stone-that-covers/) | K-P-R, Évangile de Luc, Tombeaux des prophètes |

### Dossier — La Charte de Médine : le pacte pluriel

[FR](https://midrash.academy/fr/dossiers/charte-medine/) · [EN](https://midrash.academy/en/dossiers/charte-medine/)

| Volet | FR | EN | Tags |
|---|---|---|---|
| 1 | [Charte de Médine, I — Avant la dhimma : les Juifs membres de la umma](https://midrash.academy/fr/articles/medina-umma-dhimma/) | [The Charter of Medina, I — Before the dhimma: Jews as Members of the umma](https://midrash.academy/en/articles/medina-umma-dhimma/) | Charte de Médine, Umma, Dhimma |
| 2 | [Charte de Médine, II — Le manquement du pacte : juger sans tribunal](https://midrash.academy/fr/articles/medina-conflict-management/) | [The Charter of Medina, II — The Pact's Blind Spot: Judging Without a Court](https://midrash.academy/en/articles/medina-conflict-management/) | Charte de Médine, Pluralisme, Justice |
| 3 | [La Charte de Médine : de l'alliance plurielle à l'orthodoxie impériale](https://midrash.academy/fr/articles/charter-of-medina/) | [The Charter of Medina: From Pluralistic Alliance to Imperial Orthodoxy](https://midrash.academy/en/articles/charter-of-medina/) | Charte de Médine, Umma, Omeyyades, Pluralisme |

### Dossier — Cordoue et les Lumières : ce que l'Europe doit au monde arabe

[FR](https://midrash.academy/fr/dossiers/cordoue-lumieres/) · [EN](https://midrash.academy/en/dossiers/cordoue-lumieres/)

| Volet | FR | EN | Tags |
|---|---|---|---|
| 1 | [Cordoue et les Lumières — L'apport du monde arabe à l'Europe](https://midrash.academy/fr/articles/cordoba-enlightenment/) | [Cordoba and the Enlightenment — What Europe Owes the Arab World](https://midrash.academy/en/articles/cordoba-enlightenment/) | al-Andalus, Lumières, Dette |
| 2 | [Le mécanisme réception-expulsion-conquête](https://midrash.academy/fr/articles/reception-expulsion-conquest-mechanism/) | [The Reception-Expulsion-Conquest Mechanism](https://midrash.academy/en/articles/reception-expulsion-conquest-mechanism/) | Mécanisme, Réception, Expulsion, Conquête |
| 3 | [L'ironie étymologique — L'Europe parle arabe sans le savoir](https://midrash.academy/fr/articles/etymological-irony/) | [Etymological Irony — Europe Speaks Arabic Without Knowing It](https://midrash.academy/en/articles/etymological-irony/) | Emprunts à l'arabe, Étymologie, Dette |
| 4 | [Averroès et Maïmonide — La philosophie de Cordoue comme fondement des Lumières européennes](https://midrash.academy/fr/articles/averroes-maimonides/) | [Averroes and Maimonides — Cordoba's Philosophy as Foundation of the Enlightenment](https://midrash.academy/en/articles/averroes-maimonides/) | Averroès, Maïmonide, Spinoza, al-Andalus, Lumières |
| 5 | [Le Zohar — La mystique de Cordoue comme matrice de la Renaissance européenne](https://midrash.academy/fr/articles/zohar-cordoba-mysticism/) | [The Zohar — Cordoba's Mysticism as Matrix of the European Renaissance](https://midrash.academy/en/articles/zohar-cordoba-mysticism/) | Zohar, Kabbale, Renaissance |
| 6 | [L'optique d'Ibn al-Haytham — La méthode expérimentale comme héritage islamique](https://midrash.academy/fr/articles/ibn-al-haytham-optics/) | [Ibn al-Haytham's Optics — The Experimental Method as Islamic Heritage](https://midrash.academy/en/articles/ibn-al-haytham-optics/) | Ibn al-Haytham, Optique, Méthode expérimentale, Roger Bacon |
| 7 | [Dante et l'imaginaire islamique — La Divine Comédie fille du Miraj](https://midrash.academy/fr/articles/dante-islamic-imagination/) | [Dante and the Islamic Imagination — The Divine Comedy as Daughter of the Miraj](https://midrash.academy/en/articles/dante-islamic-imagination/) | Dante, Miʿraj, Transmission |
| 8 | [La médecine andalouse — D'Al-Zahrawi aux facultés européennes](https://midrash.academy/fr/articles/andalusian-medicine/) | [Andalusian Medicine — From Al-Zahrawi to European Faculties](https://midrash.academy/en/articles/andalusian-medicine/) | al-Andalus, Médecine, Al-Zahrawi, Ibn Zuhr, Transmission |
| 9 | [Le papier de Xàtiva — De la Chine à Gutenberg par l'Islam](https://midrash.academy/fr/articles/xativa-paper/) | [The Paper of Xativa — From China to Gutenberg via Islam](https://midrash.academy/en/articles/xativa-paper/) | Papier, Xàtiva, Imprimerie, al-Andalus |
| 10 | [La révolution agricole andalouse — Quand l'Islam nourrit l'Europe](https://midrash.academy/fr/articles/andalusian-agricultural-revolution/) | [The Andalusian Agricultural Revolution — When Islam Fed Europe](https://midrash.academy/en/articles/andalusian-agricultural-revolution/) | al-Andalus, Agriculture, Transmission |
| 11 | [Ziryab et les troubadours — La musique et la poésie andalouses en Europe](https://midrash.academy/fr/articles/ziryab-troubadours/) | [Ziryab and the Troubadours — Andalusian Music and Poetry in Europe](https://midrash.academy/en/articles/ziryab-troubadours/) | Ziryab, Troubadours, Musique, Muwashshah |
| 12 | [L'arc brisé de Cordoue — L'architecture islamique et le gothique européen](https://midrash.academy/fr/articles/pointed-arch-cordoba/) | [The Pointed Arch of Cordoba — Islamic Architecture and European Gothic](https://midrash.academy/en/articles/pointed-arch-cordoba/) | Arc brisé, Architecture, Gothique, al-Andalus |
| 13 | [L'Espagne et le Portugal — Puissances maritimes grâce à Cordoue](https://midrash.academy/fr/articles/spain-portugal-maritime-powers/) | [Spain and Portugal — Maritime Powers Thanks to Cordoba](https://midrash.academy/en/articles/spain-portugal-maritime-powers/) | al-Andalus, Navigation, Grandes découvertes |
| 14 | [La poudre retournée — De Hasan al-Rammah aux canons coloniaux](https://midrash.academy/fr/articles/gunpowder-turned-around/) | [Gunpowder Turned Around — From Hasan al-Rammah to Colonial Cannons](https://midrash.academy/en/articles/gunpowder-turned-around/) | Poudre à canon, Hasan al-Rammah, Colonisation |
| 15 | [Napoléon en Égypte 1798 — La science cordouane contre les Mamelouks](https://midrash.academy/fr/articles/napoleon-egypt/) | [Napoleon in Egypt 1798 — Cordoban Science Against the Mamluks](https://midrash.academy/en/articles/napoleon-egypt/) | Napoléon, Égypte, Colonisation |
| 16 | [La colonisation du Maghreb — Quand l'Andalousie revient en armes](https://midrash.academy/fr/articles/maghreb-colonization/) | [The Colonization of the Maghreb — When Al-Andalus Returns in Arms](https://midrash.academy/en/articles/maghreb-colonization/) | Colonisation, Maghreb, Morisques, al-Andalus |
| 17 | [L'occultation de la dette — Comment l'Europe a effacé Cordoue de son récit](https://midrash.academy/fr/articles/debt-concealment/) | [The Concealment of the Debt — How Europe Erased Cordoba from Its Narrative](https://midrash.academy/en/articles/debt-concealment/) | Dette, Renan, Roger Bacon, Historiographie |
| 18 | [Décolonisation — Le retour du boomerang](https://midrash.academy/fr/articles/decolonization-boomerang/) | [Decolonization — The Boomerang Effect](https://midrash.academy/en/articles/decolonization-boomerang/) | Décolonisation, Colonisation, État-nation |

### Dossier — L'origine littéraire des hadiths

[FR](https://midrash.academy/fr/dossiers/origine-litteraire-hadith/) · [EN](https://midrash.academy/en/dossiers/origine-litteraire-hadith/)

| Volet | FR | EN | Tags |
|---|---|---|---|
| 1 | [Le hadith comme Mishna : enquête sur la fabrication de la tradition islamique](https://midrash.academy/fr/articles/hadith-as-mishna/) | [The Hadith as Mishnah: An Inquiry into the Making of Islamic Tradition](https://midrash.academy/en/articles/hadith-as-mishna/) | Hadith, Mishna, Isnad, Transmission |

### Dossier — Éphèse : le féminin et le sacré

[FR](https://midrash.academy/fr/dossiers/ephese/) · [EN](https://midrash.academy/en/dossiers/ephese/)

| Volet | FR | EN | Tags |
|---|---|---|---|
| 1 | [Géographie sacrée d'Éphèse : une vallée, deux montagnes, trois niveaux](https://midrash.academy/fr/articles/ephesus-sacred-geography/) | [The Sacred Geography of Ephesus: One Valley, Two Mountains, Three Levels](https://midrash.academy/en/articles/ephesus-sacred-geography/) | Éphèse, Géographie sacrée, Sept Dormants, Marie |
| 2 | [Les empereurs à Éphèse et leurs rapports au féminin](https://midrash.academy/fr/articles/ephesus-emperors-feminine/) | [The Emperors at Ephesus and Their Relation to the Feminine](https://midrash.academy/en/articles/ephesus-emperors-feminine/) | Éphèse, Artémis, Empereurs, Féminin |
| 3 | [Artémis, Amazones et Marie : le féminin, la fondation et la virginité](https://midrash.academy/fr/articles/ephesus-artemis-amazons-mary/) | [Artemis, the Amazons and Mary: the Feminine, Foundation and Virginity](https://midrash.academy/en/articles/ephesus-artemis-amazons-mary/) | Éphèse, Artémis, Amazones, Marie, Féminin |
| 4 | [Les Sept Dormants d'Éphèse et le féminin](https://midrash.academy/fr/articles/ephesus-seven-sleepers/) | [The Seven Sleepers of Ephesus and the Feminine](https://midrash.academy/en/articles/ephesus-seven-sleepers/) | Éphèse, Sept Dormants, Féminin, Coran |

### Dossier — Eschatologie de l'islam : la racine S-L-M

[FR](https://midrash.academy/fr/dossiers/eschatologie-islam/) · [EN](https://midrash.academy/en/dossiers/eschatologie-islam/)

| Volet | FR | EN | Tags |
|---|---|---|---|
| 1 | [L'islam, religion de guerre ou de paix ?](https://midrash.academy/fr/articles/slm-war-or-peace/) | [Islam: A Religion of War or of Peace?](https://midrash.academy/en/articles/slm-war-or-peace/) | S-L-M, Guerre, Paix |
| 2 | [Domination totale, mort de l'institution, accomplissement de la voie : le double destin de S-L-M](https://midrash.academy/fr/articles/slm-dominate-then-die/) | [Total domination, death of the institution, fulfilment of the path: the double destiny of S-L-M](https://midrash.academy/en/articles/slm-dominate-then-die/) | S-L-M, Califat, Eschatologie |
| 3 | [L'expansion de l'islam et la fabrique de ses divisions internes : essai sur un mécanisme historique](https://midrash.academy/fr/articles/expansion-islam-internal-divisions/) | [The expansion of Islam and the making of its internal divisions: an essay on a historical mechanism](https://midrash.academy/en/articles/expansion-islam-internal-divisions/) | Expansion, Fitna, Succession |
| 4 | [Sodome, Babel et les deux fins des temps — Le sang, la tour et la pièce : essai de sémiologie comparée](https://midrash.academy/fr/articles/sodom-babel-two-ends/) | [Sodom, Babel and the Two Ends of Time — Blood, the Tower and the Coin: An Essay in Comparative Semiology](https://midrash.academy/en/articles/sodom-babel-two-ends/) | Sodome, Babel, Dajjāl, Eschatologie |
| 5 | [Infidèle, Antéchrist et fin des temps : mécanismes d'un vocabulaire de la croisade](https://midrash.academy/fr/articles/infidel-antichrist-end-times/) | [Infidel, Antichrist and the End of Time: The Mechanisms of a Crusade Vocabulary](https://midrash.academy/en/articles/infidel-antichrist-end-times/) | Croisades, Infidèle, Antéchrist, Eschatologie |

### Dossier — Lettres et racines

[FR](https://midrash.academy/fr/dossiers/lettres-racines/) · [EN](https://midrash.academy/en/dossiers/lettres-racines/)

| Volet | FR | EN | Tags |
|---|---|---|---|
| 1 | [La Dalet : le pauvre et la porte](https://midrash.academy/fr/articles/dalet-poor-door/) | [The Dalet: The Poor and the Door](https://midrash.academy/en/articles/dalet-poor-door/) | Dalet, Lettres hébraïques, Pauvreté, Racines |
| 2 | [Nabu, le dieu qui écrit le monde](https://midrash.academy/fr/articles/nabu/) | [Nabu, the God Who Writes the World](https://midrash.academy/en/articles/nabu/) | Nabu, N-B-ʾ, Écriture, Nabuchodonosor |
| 3 | [Babel — Le noyau, la technique et la scientia Dei](https://midrash.academy/fr/articles/babel/) | [Babel — The Kernel, Technology, and Scientia Dei](https://midrash.academy/en/articles/babel/) | Babel, L-B-B, Racines, Science |
| 4 | [La pierre, la taille et le rocher](https://midrash.academy/fr/articles/even-gazit-tsur/) | [The Stone, the Hewing, and the Rock](https://midrash.academy/en/articles/even-gazit-tsur/) | Pierre, Autel, Racines, Sacré |
| 5 | [Shalom : la lettre cassée](https://midrash.academy/fr/articles/shalom-shillem/) | [Shalom: The Broken Letter](https://midrash.academy/en/articles/shalom-shillem/) | S-L-M, Shalom, Phinées |

### Dossier — Les Évangiles : texte midrash ou récit historique ?

[FR](https://midrash.academy/fr/dossiers/evangiles-midrash-histoire/) · [EN](https://midrash.academy/en/dossiers/evangiles-midrash-histoire/)

| Volet | FR | EN | Tags |
|---|---|---|---|
| 1 | [Les Évangiles : du midrash à l'histoire](https://midrash.academy/fr/articles/gospels-midrash-to-history/) | [The Gospels: From Midrash to History](https://midrash.academy/en/articles/gospels-midrash-to-history/) | Évangiles, Midrash, Miracles, Grec |
<!-- ARTICLES:END -->

## Licence

[CC0 1.0 Universal](LICENSE) — domaine public.
