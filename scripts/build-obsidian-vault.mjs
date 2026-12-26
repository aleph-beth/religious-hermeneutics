#!/usr/bin/env node
/**
 * Construit le coffre Obsidian « Midrash » à partir des articles FR du site.
 * - Notes : un fichier par article, frontmatter YAML, wikilinks (graphe).
 * - MOC : accueil, une note par catégorie, une par dossier.
 * - GraphRAG : corpus en texte brut dans graphrag/input/.
 * Usage : node scripts/build-obsidian-vault.mjs
 */
import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, basename } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const SRC = join(ROOT, 'src', 'content', 'fr');
const VAULT = join(ROOT, '..', 'Midrash');

const CATS = {
  hermeneutics: { name: 'Herméneutique', dir: 'Catégories' },
  etymology: { name: 'Étymologie', dir: 'Catégories' },
  philosophy: { name: 'Philosophie & Histoire', dir: 'Catégories' },
  cultural: { name: 'Analyse culturelle', dir: 'Catégories' },
};

function parse(file) {
  const raw = readFileSync(file, 'utf8');
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  const fm = {};
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^(\w+):\s*(.*)$/);
    if (kv) fm[kv[1]] = kv[2].replace(/^"(.*)"$/, '$1').trim();
  }
  return { fm, body: m[2] };
}

const articles = readdirSync(SRC).filter(f => f.endsWith('.md')).map(f => {
  const { fm, body } = parse(join(SRC, f));
  return { slug: f.replace(/\.md$/, ''), fm, body };
});

mkdirSync(VAULT, { recursive: true });
mkdirSync(join(VAULT, 'Catégories'), { recursive: true });
mkdirSync(join(VAULT, 'Dossiers'), { recursive: true });
mkdirSync(join(VAULT, 'graphrag', 'input'), { recursive: true });

const dossiers = {};
const byCat = {};
for (const a of articles) {
  (byCat[a.fm.category] ??= []).push(a);
  if (a.fm.dossier) (dossiers[a.fm.dossier] ??= []).push(a);
}
for (const id of Object.keys(dossiers)) {
  dossiers[id].sort((x, y) => Number(x.fm.order) - Number(y.fm.order));
}

// ---- Notes d'articles ----
for (const a of articles) {
  const body = a.body
    .replace(/\s*\{#s\d+\}/g, '')            // ancres du site, inutiles dans Obsidian
    .replace(/^# .+$/m, '');                   // jamais de H1 en plus du titre
  const links = [];
  if (a.fm.dossier && dossiers[a.fm.dossier].length > 1) {
    links.push(`**Dossier — [[Dossiers/${a.fm.dossier}|${a.fm.dossier}]]** : ` +
      dossiers[a.fm.dossier]
        .filter(s => s.slug !== a.slug)
        .map(s => `[[${s.slug}|${s.fm.title}]]`)
        .join(' · '));
  }
  const cat = CATS[a.fm.category];
  if (cat) links.push(`**Catégorie :** [[Catégories/${cat.name}|${cat.name}]]`);

  const note = `---
title: "${a.fm.title.replace(/"/g, '\\"')}"
date: ${a.fm.date}
category: ${a.fm.category}
tags: [midrash, article, ${a.fm.category}${a.fm.dossier ? `, ${a.fm.dossier}` : ''}]
url: https://aleph-beth.github.io/religious-hermeneutics/articles/${a.slug}/
---

# ${a.fm.title}

${a.fm.description}

${body.trim()}

---

## Liens

${links.join('\n\n')}

[[INDEX|← Index du coffre]]
`;
  writeFileSync(join(VAULT, `${a.slug}.md`), note);

  // corpus GraphRAG : texte brut
  const plain = `${a.fm.title}\n\n${a.fm.description}\n\n${body.replace(/[#*>|`\-]/g, ' ').replace(/\[\[.*?\]\]/g, '')}`
    .replace(/\n{3,}/g, '\n\n').trim();
  writeFileSync(join(VAULT, 'graphrag', 'input', `${a.slug}.txt`),
    `${plain}\n\nSource: https://aleph-beth.github.io/religious-hermeneutics/articles/${a.slug}/\n`);
}

// ---- MOC catégories ----
for (const [id, cat] of Object.entries(CATS)) {
  if (!byCat[id]) continue;
  const list = byCat[id].sort((x, y) => (y.fm.date || '').localeCompare(x.fm.date || ''));
  writeFileSync(join(VAULT, 'Catégories', `${cat.name}.md`),
`---
title: "${cat.name}"
category: ${id}
tags: [midrash, moc]
---

# ${cat.name}

${list.map(a => `- [[${a.slug}|${a.fm.title}]] (${a.fm.date})`).join('\n')}

[[INDEX|← Index du coffre]]
`);
}

// ---- MOC dossiers ----
for (const [id, list] of Object.entries(dossiers)) {
  writeFileSync(join(VAULT, 'Dossiers', `${id}.md`),
`---
title: "${id}"
tags: [midrash, moc, dossier]
---

# ${id}

${list.map(a => `${'  '.repeat(0)}- [[${a.slug}|${a.fm.title}]]`).join('\n')}

[[INDEX|← Index du coffre]]
`);
}

// ---- INDEX ----
const sections = Object.entries(CATS).map(([id, cat]) => {
  if (!byCat[id]) return '';
  return `## ${cat.name}\n\n${byCat[id].sort((x, y) => (y.fm.date || '').localeCompare(x.fm.date || ''))
    .map(a => `- [[${a.slug}|${a.fm.title}]]`).join('\n')}`;
}).filter(Boolean);

const dossierSections = Object.entries(dossiers).map(([id, list]) =>
  `## Dossier — ${id}\n\n${list.map(a => `- [[${a.slug}|${a.fm.title}]]`).join('\n')}`).join('\n\n');

writeFileSync(join(VAULT, 'INDEX.md'),
`---
title: "Midrash — Index"
tags: [midrash, moc, index]
---

# Midrash — Herméneutique comparée

Coffre Obsidian généré depuis [aleph-beth.github.io/religious-hermeneutics](https://aleph-beth.github.io/religious-hermeneutics/). ${articles.length} articles en français.

${sections.join('\n\n')}

${dossierSections}

## Catégories

${Object.values(CATS).map(c => `- [[Catégories/${c.name}|${c.name}]]`).join('\n')}
`);

console.log(`Coffre généré : ${VAULT} — ${articles.length} notes, ${Object.keys(dossiers).length} dossiers.`);
