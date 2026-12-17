# Midrash — Herméneutique comparée / Comparative Hermeneutics

Essais comparatifs sur les traditions juive, chrétienne et islamique : herméneutique, étymologie sémitique, philosophie et histoire. Chaque article existe en français et en anglais.

Comparative essays on the Jewish, Christian, and Islamic traditions: hermeneutics, Semitic etymology, philosophy and history. Every article exists in French and in English.

**Site : https://aleph-beth.github.io/religious-hermeneutics/**

## Organisation

```
src/content/en/<slug>.md   version anglaise
src/content/fr/<slug>.md   version française
src/data/dossiers.ts       dossiers (séries en plusieurs volets) et catégories
src/pages/                 accueil, /articles/<slug>/, /dossiers/<id>/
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
| 2026-12-17 | [Ibn Khaldoun : l’homme, les livres, les idées, la postérité](https://aleph-beth.github.io/religious-hermeneutics/articles/ibn-khaldoun/) | [Ibn Khaldun: The Man, the Books, the Ideas, the Legacy](https://aleph-beth.github.io/religious-hermeneutics/articles/ibn-khaldoun/) | Philosophie & Histoire | Essai | Ibn Khaldoun, Muqaddima, ʿAṣabiyya, Midrash, Cycle dynastique |
| 2026-12-17 | [La vérité face à Dieu : cartographie des trois monothéismes et position de la laïcité française](https://aleph-beth.github.io/religious-hermeneutics/articles/truth-before-god/) | [Truth before God: Mapping the Three Monotheisms and the Position of French Laïcité](https://aleph-beth.github.io/religious-hermeneutics/articles/truth-before-god/) | Philosophie & Histoire | Essai | Euthyphron, Volontarisme, Ash'arisme, Laïcité, Tawhid, Sécularisation |
| 2026-12-16 | [Le livre de Jonas : quand Dieu se moque des prophètes](https://aleph-beth.github.io/religious-hermeneutics/articles/jonah-god-mocks-prophets/) | [The Book of Jonah: When God Mocks the Prophets](https://aleph-beth.github.io/religious-hermeneutics/articles/jonah-god-mocks-prophets/) | Herméneutique | Essai | Jonas, Yonah, Ninive, K-F-R, Prophétie, Teshuvah |
| 2026-12-09 | [Ni Dieu universel, ni majorité du nombre : la double aporie du fondement du droit](https://aleph-beth.github.io/religious-hermeneutics/articles/no-god-no-majority/) | [Neither a Universal God nor the Majority of Numbers: The Double Aporia of the Foundation of Law](https://aleph-beth.github.io/religious-hermeneutics/articles/no-god-no-majority/) | Philosophie & Histoire | Essai | Y-R-H, K-F-R, S-L-M, F-T-N, H-W-Y, Fitna, Philologie |
| 2026-12-02 | [Laïcité, prophétie et traduction : une norme universelle aux justifications particulières](https://aleph-beth.github.io/religious-hermeneutics/articles/prophete-laicite-genealogie/) | [Secularism, Prophecy and Translation: A Universal Norm with Particular Justifications](https://aleph-beth.github.io/religious-hermeneutics/articles/prophete-laicite-genealogie/) | Philosophie & Histoire | Essai | Laïcité, Prophétie, Traduction, Monothéisme |
| 2026-12-01 | [La religion est raison : le dīn comme voie du calcul](https://aleph-beth.github.io/religious-hermeneutics/articles/religion-is-reason/) | [Religion Is Reason: the Dīn as the Way of Calculation](https://aleph-beth.github.io/religious-hermeneutics/articles/religion-is-reason/) | Philosophie & Histoire | Essai | Dīn, Raison, Calcul |
| 2026-11-30 | [Outils et bibliographie de la philosophie arabe et islamique](https://aleph-beth.github.io/religious-hermeneutics/articles/arabic-philosophy-bibliography/) | [Working Tools and Bibliography of Arabic and Islamic Philosophy](https://aleph-beth.github.io/religious-hermeneutics/articles/arabic-philosophy-bibliography/) | Philosophie & Histoire | Outil | Falsafa, Bibliographie |
| 2026-10-29 | [Le voile sur la graine : de l'islam de la justice et du choix individuel à l'idéologie communautaire de la haine](https://aleph-beth.github.io/religious-hermeneutics/articles/veil-over-the-seed/) | [The Veil Over the Seed: From the Islam of Justice and Individual Choice to the Communal Ideology of Hatred](https://aleph-beth.github.io/religious-hermeneutics/articles/veil-over-the-seed/) | Philosophie & Histoire | Essai | K-P-R, Kāfir, Justice |
| 2026-10-22 | [Des animaux de La Fontaine aux miracles des évangiles : dire la vérité sous le voile du récit](https://aleph-beth.github.io/religious-hermeneutics/articles/lafontaine-gospel-miracles/) | [From La Fontaine's Animals to the Gospel Miracles: Telling the Truth beneath the Veil of Story](https://aleph-beth.github.io/religious-hermeneutics/articles/lafontaine-gospel-miracles/) | Herméneutique | Essai | La Fontaine, Miracles, Évangiles, Midrash |
| 2026-10-22 | [Morris « Two-Gun » Cohen, la Chine et Esther](https://aleph-beth.github.io/religious-hermeneutics/articles/morris-cohen-esther/) | [Morris “Two-Gun” Cohen, China and Esther](https://aleph-beth.github.io/religious-hermeneutics/articles/morris-cohen-esther/) | Analyse culturelle | Essai | Esther, Morris Cohen, Chine |
| 2026-10-08 | [Le doré et le voilé : ce que les mots kāfir et dajjāl disent de la violence du 7 octobre](https://aleph-beth.github.io/religious-hermeneutics/articles/kafir-dajjal-october-7/) | [The Gilded and the Veiled: What the Words Kāfir and Dajjāl Say About the Violence of October 7](https://aleph-beth.github.io/religious-hermeneutics/articles/kafir-dajjal-october-7/) | Étymologie | Essai | K-P-R, Kāfir, Dajjāl, 7 octobre |
| 2026-10-08 | [Fiche méthode](https://aleph-beth.github.io/religious-hermeneutics/articles/method-sheet/) | [Method Sheet](https://aleph-beth.github.io/religious-hermeneutics/articles/method-sheet/) | Herméneutique | Outil | Méthode, Philologie |
| 2026-09-06 | [Falsafa et Califat : une chronologie parallèle de la pensée arabe](https://aleph-beth.github.io/religious-hermeneutics/articles/falsafa-caliphate/) | [Falsafa and Caliphate: A Parallel Chronology of Arab Thought](https://aleph-beth.github.io/religious-hermeneutics/articles/falsafa-caliphate/) | Philosophie & Histoire | Outil | Falsafa, Califat, Chronologie |
| 2026-09-06 | [La flamme et son ombre : une physique de l'origine](https://aleph-beth.github.io/religious-hermeneutics/articles/zohar-flame-microgravity/) | [The Flame and Its Shadow: A Physics of Origin](https://aleph-beth.github.io/religious-hermeneutics/articles/zohar-flame-microgravity/) | Herméneutique | Essai | Zohar, Midrash, Flamme, Physique |
| 2026-07-02 | [Le mensonge de l'éternité, la justice de la mort — Gilgamesh et le jardin d'Éden](https://aleph-beth.github.io/religious-hermeneutics/articles/gilgamesh-eden/) | [The Lie of Eternity, the Justice of Death — Gilgamesh and the Garden of Eden](https://aleph-beth.github.io/religious-hermeneutics/articles/gilgamesh-eden/) | Herméneutique | Essai | Gilgamesh, Éden, Mort, Immortalité |
| 2026-04-26 | [Hillel, Shammaï et les Évangiles](https://aleph-beth.github.io/religious-hermeneutics/articles/hillel-shammai-gospels/) | [Hillel, Shammai and the Gospels](https://aleph-beth.github.io/religious-hermeneutics/articles/hillel-shammai-gospels/) | Herméneutique | Essai | Hillel, Shammai, Jésus, Évangiles, Midrash |
| 2026-04-15 | [Islam, Europe et Mongols : chronologie des rencontres](https://aleph-beth.github.io/religious-hermeneutics/articles/islam-europe-chronology/) | [Islam, Europe, and the Mongols: A Chronology of Encounters](https://aleph-beth.github.io/religious-hermeneutics/articles/islam-europe-chronology/) | Philosophie & Histoire | Outil | Chronologie, Croisades, Reconquista, Mongols |
| 2026-04-11 | [Laïcité et Islam : le malentendu mutazilite](https://aleph-beth.github.io/religious-hermeneutics/articles/laicite-mutazilisme/) | [Secularism and Islam: The Mutazilite Misunderstanding](https://aleph-beth.github.io/religious-hermeneutics/articles/laicite-mutazilisme/) | Philosophie & Histoire | Essai | Laïcité, Mutazilisme, Sunnisme |
| 2026-04-07 | [Les juifs de Médine avaient-ils reconnu Jésus comme prophète ?](https://aleph-beth.github.io/religious-hermeneutics/articles/jews-medina-isa/) | [Did the Jews of Medina Recognize Jesus as a Prophet?](https://aleph-beth.github.io/religious-hermeneutics/articles/jews-medina-isa/) | Herméneutique | Essai | Médine, Jésus, Coran, Judéo-christianisme |
| 2026-04-06 | [Le mythe comme mécanisme](https://aleph-beth.github.io/religious-hermeneutics/articles/myth-mechanism/) | [Myth as Mechanism](https://aleph-beth.github.io/religious-hermeneutics/articles/myth-mechanism/) | Philosophie & Histoire | Essai | Mythe, Caïn, Rome |
| 2026-03-21 | [L'Eau Midrashique](https://aleph-beth.github.io/religious-hermeneutics/articles/midrash-water/) | [Midrashic Water](https://aleph-beth.github.io/religious-hermeneutics/articles/midrash-water/) | Herméneutique | Essai | Midrash, Eau, Torah, Charia, Halakha |
| 2026-03-08 | [Pierres, arbres et Loi](https://aleph-beth.github.io/religious-hermeneutics/articles/stones-trees-law/) | [Stones, Trees, and the Law](https://aleph-beth.github.io/religious-hermeneutics/articles/stones-trees-law/) | Herméneutique | Essai | Hadith, Midrash, Gharqad, Abu Hurayra, Eschatologie |
| 2026-02-11 | [Laïcité et raison dans le monde sémite](https://aleph-beth.github.io/religious-hermeneutics/articles/semitic-reason/) | [Secularism and Reason in the Semitic World](https://aleph-beth.github.io/religious-hermeneutics/articles/semitic-reason/) | Philosophie & Histoire | Essai | Farabi, Laïcité, Raison, Midrash |
| 2026-01-29 | [La confiance après la peur : Raya and the Last Dragon](https://aleph-beth.github.io/religious-hermeneutics/articles/raya-last-dragon/) | [Trust After Fear: Raya and the Last Dragon](https://aleph-beth.github.io/religious-hermeneutics/articles/raya-last-dragon/) | Analyse culturelle | Essai | Disney, Confiance, Mythe |
| 2026-01-28 | [Dieu, rationalité et médiation](https://aleph-beth.github.io/religious-hermeneutics/articles/who-is-god/) | [God, Rationality, and Mediation](https://aleph-beth.github.io/religious-hermeneutics/articles/who-is-god/) | Herméneutique | Essai | Dieu, Raison, Médiation |
| 2026-01-27 | [Maïmonide, le Spinoza manqué du monde islamique ?](https://aleph-beth.github.io/religious-hermeneutics/articles/maimonides-spinoza/) | [Maimonides, the Spinoza that the Islamic World Never Had?](https://aleph-beth.github.io/religious-hermeneutics/articles/maimonides-spinoza/) | Philosophie & Histoire | Essai | Maïmonide, Spinoza, Raison |

### Dossier — Kafir / Kippour : la racine du recouvrement

[https://aleph-beth.github.io/religious-hermeneutics/dossiers/kafir-kippour/](https://aleph-beth.github.io/religious-hermeneutics/dossiers/kafir-kippour/)

| Volet | FR | EN | Tags |
|---|---|---|---|
| 1 | [La racine du recouvrement : K-P-R / K-F-R](https://aleph-beth.github.io/religious-hermeneutics/articles/kpr-kfr-recouvrement/) | [The Root of Recovering: K-P-R / K-F-R](https://aleph-beth.github.io/religious-hermeneutics/articles/kpr-kfr-recouvrement/) | K-P-R, Kofer, Kāfir, Kippour |
| 2 | [Une histoire des lectures : la racine K-P-R à travers les traditions](https://aleph-beth.github.io/religious-hermeneutics/articles/kpr-kfr-histoire/) | [A History of Readings: the Root K-P-R across Traditions](https://aleph-beth.github.io/religious-hermeneutics/articles/kpr-kfr-histoire/) | K-P-R, Kāfir, Akkadien, Réception |
| 3 | [Le retournement contemporain : la modernité du takfīr étendu](https://aleph-beth.github.io/religious-hermeneutics/articles/kpr-kfr-takfir/) | [The Contemporary Reversal: the Modernity of Extended Takfīr](https://aleph-beth.github.io/religious-hermeneutics/articles/kpr-kfr-takfir/) | K-P-R, Kāfir, Takfir |
| 4 | [Voile et recouvrement : le khimār coranique et le niqāb contemporain](https://aleph-beth.github.io/religious-hermeneutics/articles/kpr-kfr-voile/) | [Veil and Recovering: the Qur'anic Khimār and the Contemporary Niqāb](https://aleph-beth.github.io/religious-hermeneutics/articles/kpr-kfr-voile/) | K-P-R, Voile, Khimār, Niqāb |
| 5 | [Le sémeur et l'oiseau : argumentaire pour une réouverture sémantique](https://aleph-beth.github.io/religious-hermeneutics/articles/kpr-kfr-argumentaire/) | [The Sower and the Bird: an Argument for Semantic Reopening](https://aleph-beth.github.io/religious-hermeneutics/articles/kpr-kfr-argumentaire/) | K-P-R, Kāfir, Philologie |
| 6 | [Yom Kippour : la fête du grand pardon](https://aleph-beth.github.io/religious-hermeneutics/articles/kpr-kfr-yom-kippour/) | [Yom Kippur: the Day of Great Atonement](https://aleph-beth.github.io/religious-hermeneutics/articles/kpr-kfr-yom-kippour/) | K-P-R, Kippour, Lévitique, Veau d'or |
| 7 | [La pierre qui recouvre](https://aleph-beth.github.io/religious-hermeneutics/articles/the-stone-that-covers/) | [The Stone That Covers](https://aleph-beth.github.io/religious-hermeneutics/articles/the-stone-that-covers/) | K-P-R, Évangile de Luc, Tombeaux des prophètes |

### Dossier — La Charte de Médine : le pacte pluriel

[https://aleph-beth.github.io/religious-hermeneutics/dossiers/charte-medine/](https://aleph-beth.github.io/religious-hermeneutics/dossiers/charte-medine/)

| Volet | FR | EN | Tags |
|---|---|---|---|
| 1 | [Charte de Médine, I — Avant la dhimma : les Juifs membres de la umma](https://aleph-beth.github.io/religious-hermeneutics/articles/medina-umma-dhimma/) | [The Charter of Medina, I — Before the dhimma: Jews as Members of the umma](https://aleph-beth.github.io/religious-hermeneutics/articles/medina-umma-dhimma/) | Charte de Médine, Umma, Dhimma |
| 2 | [Charte de Médine, II — Le manquement du pacte : juger sans tribunal](https://aleph-beth.github.io/religious-hermeneutics/articles/medina-conflict-management/) | [The Charter of Medina, II — The Pact's Blind Spot: Judging Without a Court](https://aleph-beth.github.io/religious-hermeneutics/articles/medina-conflict-management/) | Charte de Médine, Pluralisme, Justice |
| 3 | [La Charte de Médine : de l'alliance plurielle à l'orthodoxie impériale](https://aleph-beth.github.io/religious-hermeneutics/articles/charter-of-medina/) | [The Charter of Medina: From Pluralistic Alliance to Imperial Orthodoxy](https://aleph-beth.github.io/religious-hermeneutics/articles/charter-of-medina/) | Charte de Médine, Umma, Omeyyades, Pluralisme |

### Dossier — Cordoue et les Lumières : ce que l'Europe doit au monde arabe

[https://aleph-beth.github.io/religious-hermeneutics/dossiers/cordoue-lumieres/](https://aleph-beth.github.io/religious-hermeneutics/dossiers/cordoue-lumieres/)

| Volet | FR | EN | Tags |
|---|---|---|---|
| 1 | [Cordoue et les Lumières — L'apport du monde arabe à l'Europe](https://aleph-beth.github.io/religious-hermeneutics/articles/cordoba-enlightenment/) | [Cordoba and the Enlightenment — What Europe Owes the Arab World](https://aleph-beth.github.io/religious-hermeneutics/articles/cordoba-enlightenment/) | al-Andalus, Lumières, Dette |
| 2 | [Le mécanisme réception-expulsion-conquête](https://aleph-beth.github.io/religious-hermeneutics/articles/reception-expulsion-conquest-mechanism/) | [The Reception-Expulsion-Conquest Mechanism](https://aleph-beth.github.io/religious-hermeneutics/articles/reception-expulsion-conquest-mechanism/) | Mécanisme, Réception, Expulsion, Conquête |
| 3 | [L'ironie étymologique — L'Europe parle arabe sans le savoir](https://aleph-beth.github.io/religious-hermeneutics/articles/etymological-irony/) | [Etymological Irony — Europe Speaks Arabic Without Knowing It](https://aleph-beth.github.io/religious-hermeneutics/articles/etymological-irony/) | Emprunts à l'arabe, Étymologie, Dette |
| 4 | [Averroès et Maïmonide — La philosophie de Cordoue comme fondement des Lumières européennes](https://aleph-beth.github.io/religious-hermeneutics/articles/averroes-maimonides/) | [Averroes and Maimonides — Cordoba's Philosophy as Foundation of the Enlightenment](https://aleph-beth.github.io/religious-hermeneutics/articles/averroes-maimonides/) | Averroès, Maïmonide, Spinoza, al-Andalus, Lumières |
| 5 | [Le Zohar — La mystique de Cordoue comme matrice de la Renaissance européenne](https://aleph-beth.github.io/religious-hermeneutics/articles/zohar-cordoba-mysticism/) | [The Zohar — Cordoba's Mysticism as Matrix of the European Renaissance](https://aleph-beth.github.io/religious-hermeneutics/articles/zohar-cordoba-mysticism/) | Zohar, Kabbale, Renaissance |
| 6 | [L'optique d'Ibn al-Haytham — La méthode expérimentale comme héritage islamique](https://aleph-beth.github.io/religious-hermeneutics/articles/ibn-al-haytham-optics/) | [Ibn al-Haytham's Optics — The Experimental Method as Islamic Heritage](https://aleph-beth.github.io/religious-hermeneutics/articles/ibn-al-haytham-optics/) | Ibn al-Haytham, Optique, Méthode expérimentale, Roger Bacon |
| 7 | [Dante et l'imaginaire islamique — La Divine Comédie fille du Miraj](https://aleph-beth.github.io/religious-hermeneutics/articles/dante-islamic-imagination/) | [Dante and the Islamic Imagination — The Divine Comedy as Daughter of the Miraj](https://aleph-beth.github.io/religious-hermeneutics/articles/dante-islamic-imagination/) | Dante, Miʿraj, Transmission |
| 8 | [La médecine andalouse — D'Al-Zahrawi aux facultés européennes](https://aleph-beth.github.io/religious-hermeneutics/articles/andalusian-medicine/) | [Andalusian Medicine — From Al-Zahrawi to European Faculties](https://aleph-beth.github.io/religious-hermeneutics/articles/andalusian-medicine/) | al-Andalus, Médecine, Al-Zahrawi, Ibn Zuhr, Transmission |
| 9 | [Le papier de Xàtiva — De la Chine à Gutenberg par l'Islam](https://aleph-beth.github.io/religious-hermeneutics/articles/xativa-paper/) | [The Paper of Xativa — From China to Gutenberg via Islam](https://aleph-beth.github.io/religious-hermeneutics/articles/xativa-paper/) | Papier, Xàtiva, Imprimerie, al-Andalus |
| 10 | [La révolution agricole andalouse — Quand l'Islam nourrit l'Europe](https://aleph-beth.github.io/religious-hermeneutics/articles/andalusian-agricultural-revolution/) | [The Andalusian Agricultural Revolution — When Islam Fed Europe](https://aleph-beth.github.io/religious-hermeneutics/articles/andalusian-agricultural-revolution/) | al-Andalus, Agriculture, Transmission |
| 11 | [Ziryab et les troubadours — La musique et la poésie andalouses en Europe](https://aleph-beth.github.io/religious-hermeneutics/articles/ziryab-troubadours/) | [Ziryab and the Troubadours — Andalusian Music and Poetry in Europe](https://aleph-beth.github.io/religious-hermeneutics/articles/ziryab-troubadours/) | Ziryab, Troubadours, Musique, Muwashshah |
| 12 | [L'arc brisé de Cordoue — L'architecture islamique et le gothique européen](https://aleph-beth.github.io/religious-hermeneutics/articles/pointed-arch-cordoba/) | [The Pointed Arch of Cordoba — Islamic Architecture and European Gothic](https://aleph-beth.github.io/religious-hermeneutics/articles/pointed-arch-cordoba/) | Arc brisé, Architecture, Gothique, al-Andalus |
| 13 | [L'Espagne et le Portugal — Puissances maritimes grâce à Cordoue](https://aleph-beth.github.io/religious-hermeneutics/articles/spain-portugal-maritime-powers/) | [Spain and Portugal — Maritime Powers Thanks to Cordoba](https://aleph-beth.github.io/religious-hermeneutics/articles/spain-portugal-maritime-powers/) | al-Andalus, Navigation, Grandes découvertes |
| 14 | [La poudre retournée — De Hasan al-Rammah aux canons coloniaux](https://aleph-beth.github.io/religious-hermeneutics/articles/gunpowder-turned-around/) | [Gunpowder Turned Around — From Hasan al-Rammah to Colonial Cannons](https://aleph-beth.github.io/religious-hermeneutics/articles/gunpowder-turned-around/) | Poudre à canon, Hasan al-Rammah, Colonisation |
| 15 | [Napoléon en Égypte 1798 — La science cordouane contre les Mamelouks](https://aleph-beth.github.io/religious-hermeneutics/articles/napoleon-egypt/) | [Napoleon in Egypt 1798 — Cordoban Science Against the Mamluks](https://aleph-beth.github.io/religious-hermeneutics/articles/napoleon-egypt/) | Napoléon, Égypte, Colonisation |
| 16 | [La colonisation du Maghreb — Quand l'Andalousie revient en armes](https://aleph-beth.github.io/religious-hermeneutics/articles/maghreb-colonization/) | [The Colonization of the Maghreb — When Al-Andalus Returns in Arms](https://aleph-beth.github.io/religious-hermeneutics/articles/maghreb-colonization/) | Colonisation, Maghreb, Morisques, al-Andalus |
| 17 | [L'occultation de la dette — Comment l'Europe a effacé Cordoue de son récit](https://aleph-beth.github.io/religious-hermeneutics/articles/debt-concealment/) | [The Concealment of the Debt — How Europe Erased Cordoba from Its Narrative](https://aleph-beth.github.io/religious-hermeneutics/articles/debt-concealment/) | Dette, Renan, Roger Bacon, Historiographie |
| 18 | [Décolonisation — Le retour du boomerang](https://aleph-beth.github.io/religious-hermeneutics/articles/decolonization-boomerang/) | [Decolonization — The Boomerang Effect](https://aleph-beth.github.io/religious-hermeneutics/articles/decolonization-boomerang/) | Décolonisation, Colonisation, État-nation |

### Dossier — L'origine littéraire des hadiths

[https://aleph-beth.github.io/religious-hermeneutics/dossiers/origine-litteraire-hadith/](https://aleph-beth.github.io/religious-hermeneutics/dossiers/origine-litteraire-hadith/)

| Volet | FR | EN | Tags |
|---|---|---|---|
| 1 | [Le hadith comme Mishna : enquête sur la fabrication de la tradition islamique](https://aleph-beth.github.io/religious-hermeneutics/articles/hadith-as-mishna/) | [The Hadith as Mishnah: An Inquiry into the Making of Islamic Tradition](https://aleph-beth.github.io/religious-hermeneutics/articles/hadith-as-mishna/) | Hadith, Mishna, Isnad, Transmission |

### Dossier — Éphèse : le féminin et le sacré

[https://aleph-beth.github.io/religious-hermeneutics/dossiers/ephese/](https://aleph-beth.github.io/religious-hermeneutics/dossiers/ephese/)

| Volet | FR | EN | Tags |
|---|---|---|---|
| 1 | [Géographie sacrée d'Éphèse : une vallée, deux montagnes, trois niveaux](https://aleph-beth.github.io/religious-hermeneutics/articles/ephesus-sacred-geography/) | [The Sacred Geography of Ephesus: One Valley, Two Mountains, Three Levels](https://aleph-beth.github.io/religious-hermeneutics/articles/ephesus-sacred-geography/) | Éphèse, Géographie sacrée, Sept Dormants, Marie |
| 2 | [Les empereurs à Éphèse et leurs rapports au féminin](https://aleph-beth.github.io/religious-hermeneutics/articles/ephesus-emperors-feminine/) | [The Emperors at Ephesus and Their Relation to the Feminine](https://aleph-beth.github.io/religious-hermeneutics/articles/ephesus-emperors-feminine/) | Éphèse, Artémis, Empereurs, Féminin |
| 3 | [Artémis, Amazones et Marie : le féminin, la fondation et la virginité](https://aleph-beth.github.io/religious-hermeneutics/articles/ephesus-artemis-amazons-mary/) | [Artemis, the Amazons and Mary: the Feminine, Foundation and Virginity](https://aleph-beth.github.io/religious-hermeneutics/articles/ephesus-artemis-amazons-mary/) | Éphèse, Artémis, Amazones, Marie, Féminin |
| 4 | [Les Sept Dormants d'Éphèse et le féminin](https://aleph-beth.github.io/religious-hermeneutics/articles/ephesus-seven-sleepers/) | [The Seven Sleepers of Ephesus and the Feminine](https://aleph-beth.github.io/religious-hermeneutics/articles/ephesus-seven-sleepers/) | Éphèse, Sept Dormants, Féminin, Coran |

### Dossier — Eschatologie de l'islam : la racine S-L-M

[https://aleph-beth.github.io/religious-hermeneutics/dossiers/eschatologie-islam/](https://aleph-beth.github.io/religious-hermeneutics/dossiers/eschatologie-islam/)

| Volet | FR | EN | Tags |
|---|---|---|---|
| 1 | [L'islam, religion de guerre ou de paix ?](https://aleph-beth.github.io/religious-hermeneutics/articles/slm-war-or-peace/) | [Islam: A Religion of War or of Peace?](https://aleph-beth.github.io/religious-hermeneutics/articles/slm-war-or-peace/) | S-L-M, Guerre, Paix |
| 2 | [Domination totale, mort de l'institution, accomplissement de la voie : le double destin de S-L-M](https://aleph-beth.github.io/religious-hermeneutics/articles/slm-dominate-then-die/) | [Total domination, death of the institution, fulfilment of the path: the double destiny of S-L-M](https://aleph-beth.github.io/religious-hermeneutics/articles/slm-dominate-then-die/) | S-L-M, Califat, Eschatologie |
| 3 | [L'expansion de l'islam et la fabrique de ses divisions internes : essai sur un mécanisme historique](https://aleph-beth.github.io/religious-hermeneutics/articles/expansion-islam-internal-divisions/) | [The expansion of Islam and the making of its internal divisions: an essay on a historical mechanism](https://aleph-beth.github.io/religious-hermeneutics/articles/expansion-islam-internal-divisions/) | Expansion, Fitna, Succession |
| 4 | [Sodome, Babel et les deux fins des temps — Le sang, la tour et la pièce : essai de sémiologie comparée](https://aleph-beth.github.io/religious-hermeneutics/articles/sodom-babel-two-ends/) | [Sodom, Babel and the Two Ends of Time — Blood, the Tower and the Coin: An Essay in Comparative Semiology](https://aleph-beth.github.io/religious-hermeneutics/articles/sodom-babel-two-ends/) | Sodome, Babel, Dajjāl, Eschatologie |
| 5 | [Infidèle, Antéchrist et fin des temps : mécanismes d'un vocabulaire de la croisade](https://aleph-beth.github.io/religious-hermeneutics/articles/infidel-antichrist-end-times/) | [Infidel, Antichrist and the End of Time: The Mechanisms of a Crusade Vocabulary](https://aleph-beth.github.io/religious-hermeneutics/articles/infidel-antichrist-end-times/) | Croisades, Infidèle, Antéchrist, Eschatologie |

### Dossier — Lettres et racines

[https://aleph-beth.github.io/religious-hermeneutics/dossiers/lettres-racines/](https://aleph-beth.github.io/religious-hermeneutics/dossiers/lettres-racines/)

| Volet | FR | EN | Tags |
|---|---|---|---|
| 1 | [La Dalet : le pauvre et la porte](https://aleph-beth.github.io/religious-hermeneutics/articles/dalet-poor-door/) | [The Dalet: The Poor and the Door](https://aleph-beth.github.io/religious-hermeneutics/articles/dalet-poor-door/) | Dalet, Lettres hébraïques, Pauvreté, Racines |
| 2 | [Nabu, le dieu qui écrit le monde](https://aleph-beth.github.io/religious-hermeneutics/articles/nabu/) | [Nabu, the God Who Writes the World](https://aleph-beth.github.io/religious-hermeneutics/articles/nabu/) | Nabu, N-B-ʾ, Écriture, Nabuchodonosor |
| 3 | [Babel — Le noyau, la technique et la scientia Dei](https://aleph-beth.github.io/religious-hermeneutics/articles/babel/) | [Babel — The Kernel, Technology, and Scientia Dei](https://aleph-beth.github.io/religious-hermeneutics/articles/babel/) | Babel, L-B-B, Racines, Science |
| 4 | [La pierre, la taille et le rocher](https://aleph-beth.github.io/religious-hermeneutics/articles/even-gazit-tsur/) | [The Stone, the Hewing, and the Rock](https://aleph-beth.github.io/religious-hermeneutics/articles/even-gazit-tsur/) | Pierre, Autel, Racines, Sacré |
| 5 | [Shalom : la lettre cassée](https://aleph-beth.github.io/religious-hermeneutics/articles/shalom-shillem/) | [Shalom: The Broken Letter](https://aleph-beth.github.io/religious-hermeneutics/articles/shalom-shillem/) | S-L-M, Shalom, Phinées |

### Dossier — Les Évangiles : texte midrash ou récit historique ?

[https://aleph-beth.github.io/religious-hermeneutics/dossiers/evangiles-midrash-histoire/](https://aleph-beth.github.io/religious-hermeneutics/dossiers/evangiles-midrash-histoire/)

| Volet | FR | EN | Tags |
|---|---|---|---|
| 1 | [Les Évangiles : du midrash à l'histoire](https://aleph-beth.github.io/religious-hermeneutics/articles/gospels-midrash-to-history/) | [The Gospels: From Midrash to History](https://aleph-beth.github.io/religious-hermeneutics/articles/gospels-midrash-to-history/) | Évangiles, Midrash, Miracles, Grec |
<!-- ARTICLES:END -->

## Licence

[CC0 1.0 Universal](LICENSE) — domaine public.
