/**
 * Share images (og:image): a 1200×630 PNG with the title of the page, drawn at build time.
 * The fonts come from the @fontsource packages, so the result does not depend on the machine.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { Resvg } from '@resvg/resvg-js';
import { create, type Font } from 'fontkit';
import type { Lang } from './i18n';

export const WIDTH = 1200;
export const HEIGHT = 630;

const MARGIN = 84;
const TITLE_WIDTH = WIDTH - 2 * MARGIN;
const TITLE_HEIGHT = 330;
/** Largest first: the title takes the first size at which it fits. */
const SIZES = [84, 76, 68, 62, 56, 50, 44, 38];
const LINE_HEIGHT = 1.18;
// Light theme of the site (src/styles/global.css)
const COLORS = { bg: '#fbf9f5', text: '#1c1917', secondary: '#57534e', accent: '#991b1b', glyph: '#eae3d5' };

/** Fonts of a title, by priority: each character is drawn with the first one that has it. */
const LATIN = ['newsreader-latin-500', 'newsreader-latin-ext-500', 'newsreader-vietnamese-500'];
// Newsreader lacks the letters of scholarly transliteration (ṛ, ḥ, ʿ)
const TRANSLIT = ['noto-serif-latin-500', 'noto-serif-latin-ext-500'];
const FONTS: Record<Lang, string[]> = {
  fr: [...LATIN, ...TRANSLIT],
  en: [...LATIN, ...TRANSLIT],
  es: [...LATIN, ...TRANSLIT],
  zh: [...LATIN, 'noto-serif-sc-chinese-simplified-500', ...TRANSLIT],
  // Hindi titles in Latin script are full of them: one font for the whole word
  hi: [...TRANSLIT, 'noto-serif-devanagari-devanagari-500'],
};
const GLYPHS = ['noto-sans-phoenician-phoenician-400'];
const PACKAGES = ['newsreader', 'noto-serif-sc', 'noto-serif-devanagari', 'noto-sans-phoenician', 'noto-serif'];

const fonts = new Map<string, Font>();
function font(name: string): Font {
  if (!fonts.has(name)) {
    const pkg = PACKAGES.find(p => name.startsWith(p))!;
    const file = join(process.cwd(), 'node_modules/@fontsource', pkg, 'files', `${name.replace(/-(\d+)$/, '-$1-normal')}.woff2`);
    fonts.set(name, create(readFileSync(file)) as Font);
  }
  return fonts.get(name)!;
}

/** Splits a text into runs that a single font can draw; marks and joiners stay with the letter before them. */
function runs(text: string, names: string[]): { font: Font; text: string }[] {
  const out: { font: Font; text: string }[] = [];
  for (const char of text.normalize('NFC')) {
    const last = out.at(-1);
    const joins = last && /[\p{M}\u200c\u200d]/u.test(char) && last.font.hasGlyphForCodePoint(char.codePointAt(0)!);
    const f = joins ? last.font : names.map(font).find(x => x.hasGlyphForCodePoint(char.codePointAt(0)!));
    if (!f) {
      console.warn(`Share image: no font has "${char}" (U+${char.codePointAt(0)!.toString(16)}), left out of "${text}"`);
      continue;
    }
    if (last?.font === f) last.text += char;
    else out.push({ font: f, text: char });
  }
  return out;
}

/** Shapes a text at 1px: its width, and its outlines as SVG. */
function shape(text: string, names: string[]) {
  let x = 0;
  let svg = '';
  for (const run of runs(text, names)) {
    const scale = 1 / run.font.unitsPerEm;
    const { glyphs, positions } = run.font.layout(run.text);
    glyphs.forEach((g, i) => {
      const p = positions[i];
      const d = g.path.toSVG();
      if (d) svg += `<path transform="translate(${x + p.xOffset * scale} ${-p.yOffset * scale}) scale(${scale} ${-scale})" d="${d}"/>`;
      x += p.xAdvance * scale;
    });
  }
  return { width: x, svg };
}

/** A line of text; `x` is its left edge, or its right edge with `end`. */
function line(text: string, names: string[], { x, y, size, fill, end = false }: { x: number; y: number; size: number; fill: string; end?: boolean }) {
  const s = shape(text, names);
  return `<g fill="${fill}" transform="translate(${end ? x - s.width * size : x} ${y}) scale(${size})">${s.svg}</g>`;
}

/** Pieces between which a line may break; punctuation stays with the word it belongs to. */
function pieces(title: string, lang: Lang): string[] {
  const words = title.trim().split(/ +/).flatMap((word, i) => {
    const parts = lang === 'zh' ? [...new Intl.Segmenter('zh', { granularity: 'word' }).segment(word)].map(s => s.segment) : [word];
    return i ? [` ${parts[0]}`, ...parts.slice(1)] : parts;
  });
  const out: string[] = [];
  for (const w of words) {
    const last = out.at(-1);
    if (last !== undefined && (/^\s*[-:;!?»，。：；？！、）》」』…—–]/u.test(w) || /[-«（《「『]\s*$/u.test(last))) out[out.length - 1] += w;
    else out.push(w);
  }
  return out;
}

function wrap(parts: { text: string; width: number }[], max: number): string[] {
  const lines: string[] = [];
  let line = '';
  let used = 0;
  for (const p of parts) {
    if (line && used + p.width > max) {
      lines.push(line.trim());
      line = '';
      used = 0;
    }
    line += p.text;
    used += p.width;
  }
  return [...lines, line.trim()];
}

function layout(title: string, lang: Lang) {
  const parts = pieces(title, lang).map(text => ({ text, width: shape(text, FONTS[lang]).width }));
  const widest = Math.max(...parts.map(p => p.width));
  for (const size of SIZES) {
    const max = TITLE_WIDTH / size;
    const lines = wrap(parts, max);
    const fits = widest <= max && lines.length * size * LINE_HEIGHT <= TITLE_HEIGHT;
    if (!fits && size !== SIZES.at(-1)) continue;
    // Same number of lines on the narrowest measure: no lone word at the end
    let balanced = lines;
    for (let m = max; m >= widest; m -= 0.25) {
      const next = wrap(parts, m);
      if (next.length > lines.length) break;
      balanced = next;
    }
    return { size, lines: balanced };
  }
  throw new Error('unreachable');
}

export interface ShareImage {
  lang: Lang;
  title: string;
  /** Line above the title: dossier or category. */
  kicker?: string;
  /** Phoenician letter of the dossier. */
  glyph?: string;
}

export function renderShareImage({ lang, title, kicker, glyph }: ShareImage): Uint8Array<ArrayBuffer> {
  const { size, lines } = layout(title.replaceAll('*', ''), lang);
  const step = size * LINE_HEIGHT;
  // Title centred between the line above and the signature
  const top = 315 - (lines.length * step) / 2 + size * 0.86;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}">
<rect width="${WIDTH}" height="${HEIGHT}" fill="${COLORS.bg}"/>
<rect width="16" height="${HEIGHT}" fill="${COLORS.accent}"/>
${glyph ? line(glyph, GLYPHS, { x: WIDTH - 60, y: HEIGHT - 70, size: 420, fill: COLORS.glyph, end: true }) : ''}
${kicker ? line(kicker, FONTS[lang], { x: MARGIN, y: 104, size: 30, fill: COLORS.accent }) : ''}
${lines.map((l, i) => line(l, FONTS[lang], { x: MARGIN, y: top + i * step, size, fill: COLORS.text })).join('\n')}
${line('𐤀', GLYPHS, { x: MARGIN, y: 562, size: 38, fill: COLORS.accent })}
${line('Midrash', LATIN, { x: MARGIN + 48, y: 560, size: 36, fill: COLORS.text })}
${line('midrash.academy', LATIN, { x: MARGIN + 190, y: 560, size: 28, fill: COLORS.secondary })}
</svg>`;
  // Everything is outlined already: loading the system fonts would only cost time
  return new Uint8Array(new Resvg(svg, { font: { loadSystemFonts: false } }).render().asPng());
}
