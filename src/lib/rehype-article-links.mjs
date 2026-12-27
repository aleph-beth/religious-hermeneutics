/**
 * Rehype plugin for links between articles, written `../<slug>/` in the Markdown.
 * They stay in the language of the article when the target is translated, and go to the English
 * version otherwise (the page would not exist).
 */
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const isPublished = file => existsSync(file) && !/^draft:\s*true/m.test(readFileSync(file, 'utf8').split(/^---$/m)[1] ?? '');

export default function rehypeArticleLinks() {
  return (tree, file) => {
    const dir = file.path && dirname(file.path);
    if (!dir) return;
    const walk = node => {
      const m = node.tagName === 'a' && String(node.properties?.href ?? '').match(/^\.\.\/([a-z0-9-]+)\/(#.*)?$/);
      if (m && !isPublished(join(dir, `${m[1]}.md`))) {
        node.properties.href = `../../../en/articles/${m[1]}/${m[2] ?? ''}`;
        node.properties.hrefLang = 'en';
      }
      node.children?.forEach(walk);
    };
    walk(tree);
  };
}
