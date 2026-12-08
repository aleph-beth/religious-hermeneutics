/**
 * Rehype plugin for Hebrew, Aramaic and Arabic inside the articles.
 *
 * 1. Wraps each run of Hebrew or Arabic script in <bdi class="sem" lang="he|ar">, so that the run
 *    is isolated for bidi (punctuation stays in place in a French or English sentence) and gets
 *    the right font.
 * 2. Marks a blockquote whose letters are mostly Hebrew or Arabic as `quote-original` (dir="rtl"),
 *    and the paragraph right after it, when it is a translation in italics, as `quote-translation`.
 *
 * No dependency: walks the hast tree by hand.
 */

const HE = '\\u0590-\\u05FF\\uFB1D-\\uFB4F';
const AR = '\\u0600-\\u06FF\\u0750-\\u077F\\u08A0-\\u08FF\\uFB50-\\uFDFF\\uFE70-\\uFEFF';
// A run: script letters, possibly joined by spaces, maqaf, geresh/gershayim, apostrophes or hyphens.
const RUN = new RegExp(`[${HE}](?:[${HE}\\s'’\\-־׳״]*[${HE}])?|[${AR}](?:[${AR}\\s'’\\-]*[${AR}])?`, 'g');
const IS_HE = new RegExp(`[${HE}]`);
const LETTER_RTL = new RegExp(`[${HE}${AR}]`, 'g');
const LETTER_ANY = /\p{L}/gu;
const SKIP = new Set(['code', 'pre', 'svg', 'script', 'style', 'bdi', 'math']);

function textOf(node) {
  if (node.type === 'text') return node.value;
  return (node.children || []).map(textOf).join('');
}

function wrapRuns(node) {
  if (!node.children || SKIP.has(node.tagName)) return;
  const out = [];
  for (const child of node.children) {
    if (child.type !== 'text') {
      wrapRuns(child);
      out.push(child);
      continue;
    }
    const value = child.value;
    let last = 0;
    for (const m of value.matchAll(RUN)) {
      if (m.index > last) out.push({ type: 'text', value: value.slice(last, m.index) });
      out.push({
        type: 'element',
        tagName: 'bdi',
        properties: { className: ['sem'], lang: IS_HE.test(m[0]) ? 'he' : 'ar' },
        children: [{ type: 'text', value: m[0] }],
      });
      last = m.index + m[0].length;
    }
    if (last === 0) out.push(child);
    else if (last < value.length) out.push({ type: 'text', value: value.slice(last) });
  }
  node.children = out;
}

function markQuotes(node) {
  if (!node.children) return;
  const kids = node.children;
  kids.forEach((child, i) => {
    if (child.type !== 'element') return;
    if (child.tagName === 'blockquote') {
      const text = textOf(child);
      const rtl = (text.match(LETTER_RTL) || []).length;
      const all = (text.match(LETTER_ANY) || []).length;
      if (all > 0 && rtl / all > 0.6) {
        child.properties = { ...child.properties, dir: 'rtl', lang: IS_HE.test(text) ? 'he' : 'ar' };
        child.properties.className = [...(child.properties.className || []), 'quote-original'];
        // Next element (skipping whitespace): a paragraph made of a single <em> is the translation
        const next = kids.slice(i + 1).find(k => k.type === 'element' || (k.type === 'text' && k.value.trim()));
        if (next && next.type === 'element' && next.tagName === 'p') {
          const content = next.children.filter(k => !(k.type === 'text' && !k.value.trim()));
          if (content[0]?.type === 'element' && content[0].tagName === 'em') {
            next.properties = { ...next.properties, className: [...(next.properties?.className || []), 'quote-translation'] };
          }
        }
      }
    }
    markQuotes(child);
  });
}

export default function rehypeSemitic() {
  return tree => {
    markQuotes(tree);
    wrapRuns(tree);
  };
}
