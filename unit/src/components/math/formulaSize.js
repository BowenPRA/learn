// unit/src/components/math/formulaSize.js
// How big a formula working's maths is drawn (components/math/FormulaWorking.jsx and
// the Isolate It task; Upper Secondary Maths 2, 22 November 2026). Kept apart from the
// components so that file exports only components.

const tall = (tex) => /\\dfrac|\\sqrt/.test(tex || '');
export const rowTall = (row) => [row.cells.left.t, row.cells.left.o, row.cells.right.t, row.cells.right.o].some(tall);

/** Roughly how many characters wide a piece of KaTeX is: a fraction counts its wider half. */
function glyphs(tex) {
  const s = String(tex || '').replace(/\\left|\\right/g, '').replace(/\{\}/g, '');
  const group = (i) => {
    let depth = 0;
    for (let j = i; j < s.length; j++) {
      if (s[j] === '{') depth++;
      else if (s[j] === '}' && --depth === 0) return [s.slice(i + 1, j), j + 1];
    }
    return ['', s.length];
  };
  let n = 0;
  for (let i = 0; i < s.length;) {
    if (s.startsWith('\\dfrac{', i)) {
      const [top, afterTop] = group(i + 6);
      const [bottom, after] = group(afterTop);
      n += Math.max(glyphs(top), glyphs(bottom)) + 0.5;
      i = after;
    } else if (s[i] === '\\') {
      const m = /^\\([a-zA-Z]+|.)/.exec(s.slice(i));
      if (/^(pi|times|div|sqrt)$/.test(m[1])) n += 1;
      i += m[0].length;
    } else {
      if (!/[{}_^\s]/.test(s[i])) n += /[+\-=]/.test(s[i]) ? 1.6 : 1;
      i += 1;
    }
  }
  return n;
}

/**
 * How wide a working's grid is, in characters: each of its four columns is as wide as
 * its widest cell over all the lines, plus the = (measured: a character is about 0.68 of
 * the font size, and the gaps add about 3.5 font sizes).
 */
function widthOf(rows, written) {
  const col = (pick) => Math.max(0, ...rows.map((r) => glyphs(pick(r.cells))));
  const grid = col((c) => c.left.t) + col((c) => c.left.o) + col((c) => c.right.t) + col((c) => c.right.o) + 1.6;
  return Math.max(written ? glyphs(written.latex) : 0, grid);
}

/**
 * How big the maths is: worked out from how tall the whole working will be with every
 * step shown (a line with a fraction is nearly twice as tall), so that it fits the box it
 * is given. `room` is that box's height in px at laptop size; project mode scales it up.
 * On a phone the width limits it instead: the widest line fits the screen.
 */
export function sizeFor(rows, written, { isDisplayMode = false, room = 300, max = 34, min = 17, extra = 0 } = {}) {
  // Measured at 1366×768 (22 November 2026): a line is 1.5 font sizes tall, one with a
  // fraction 2.7, a move with its rule 1.35; the check line and Again take about 84 px.
  let units = written ? (tall(written.latex) ? 2.7 : 1.5) : 0;
  rows.forEach((r, i) => {
    units += rowTall(r) ? 2.7 : 1.5;
    if (r.move && i < rows.length - 1 && r.at !== 'across') units += 1.35;
  });
  const px = Math.max(min, Math.min(max, Math.floor((room - 84 - extra) / units)));
  const scale = isDisplayMode ? 1.4 : 1;
  // The grid may take 76% of the screen width, which a laptop never reaches.
  const vw = Math.min(6.2, 76 / (widthOf(rows, written) * 0.68 + 3.5)).toFixed(2);
  const cap = (p, k) => `min(${Math.round(p)}px, ${k}vw)`;
  return {
    big: { fontSize: cap(px * scale, vw), lineHeight: 1.15 },
    mid: { fontSize: cap(px * 0.72 * scale, (vw * 0.72).toFixed(2)), lineHeight: 1.1 },
    small: isDisplayMode ? 'text-[clamp(0.9rem,1.3vw,1.25rem)]' : 'text-sm',
  };
}
