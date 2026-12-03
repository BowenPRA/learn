// unit/src/utils/fracFill.js
//
// `fill` — fraction sentences with boxes to type into, on a notes slide (Maths 7.1,
// 20 November 2026: "some of the slides should be questions for the students to fill
// in the answers"). components/notes/FillActivity.jsx draws it; this file reads the
// lines, marks the boxes, words the hint after a mistake, and proves every line.
//
//   activity: {
//     id, type: 'fill', prompt, promptFr, explain, explainFr,
//     lines: [
//       '3/5 = [12]/20',              a number box: the answer in square brackets
//       '23/6 = [3] [5]/6',           a whole number then a fraction: a mixed number
//       '3 2/5 = [17]/5',
//       '3/4 {=} 9/12',               a sign box: tap = or ≠ (the answer in braces)
//       '5/6 {>} 7/9',                tap <, = or >
//       '1/4 + 3/8 = [5]/8',          a sum: + adds the numbers beside it (Maths 7.2)
//       '7/12 + 11/12 = [18]/12 = 1 [1]/2'   a chain: each side equals the next
//       '2/3 × 3/8 = [6]/[24] = [1]/[4]'      a product: × multiplies (Maths 7.3)
//       '1/2 of 1/8 = [1]/[16]'               "of" multiplies too, and is drawn as the word
//       { q: '12/16 = [3]/4', hint: '…', hintFr: '…' },   an authored hint wins
//     ],
//     split: 4,                       optional: the line the second column starts at
//   }
//
// Tokens are separated by spaces: a number, a fraction a/b (either part may be a box),
// a sign (= ≠ < >) or a sign box. A whole number followed straight by a fraction is
// one mixed number. The validator fills every box with its answer and checks that the
// sentence is true, so a wrong answer key cannot ship.
//
// A line can also be an equation to solve (Upper Secondary Maths, 21 November 2026):
//       { solve: '3x + 7 = 22' }      shows the equation, then "x = [ ]"
//       { solve: 'x/3 = 4', tex: '\\dfrac{x}{3} = 4' }   `tex` is how it is drawn
// The answer is worked out from the equation (utils/linearEquation.js), never typed by
// the author: a whole number, a negative or a fraction such as 5/2. The validator
// refuses an equation with no single answer.
//
// And a formula (Upper Secondary Maths 2, Formulas, 22 November 2026):
//       { rearrange: 'd = st', for: 't' }        "t = [        ]": make t the subject; any
//                                                correct form is right ("d/s", "t = d ÷ s")
//       { use: 'P = 2l + 2w', find: 'P', with: { l: 8, w: 5 } }   "P = [ ]": a number;
//                                                `find` may be any letter, so it is
//                                                rearranged first when it is not the subject
// Both take `tex` for how the formula is drawn. The answers come from utils/formula.js.
//
// And logs (Year 12 Maths 1, Logarithms, 27 November 2026): `{ log: [8, '4√2'] }`,
// `{ combine: { base, terms, number } }`, `{ pq: '0.72' }` and `{ rel: { k, base, arg } }`,
// read and worked out by utils/logFill.js, where they are described.
//
// And exponentials (Year 12 Maths 2, 30 November 2026): `{ sf: item }` (x to 3 significant
// figures), `{ hidden: item }` (a hidden quadratic, every x exact, either order),
// `{ undo: { terms } }`, `{ lnE: [3, '1/2'] }` and `{ meet: { a, b } }`, read and worked
// out by utils/expFill.js, where they are described with their calculator rule.
//
// And derivatives (Year 12 Maths 3, 3 December 2026): `{ deriv }`, `{ point }` and
// `{ tangent }`, typed expressions with e and ln, read and proved by utils/calcFill.js.
import { parseEquation, sub, div, frEq, frText, fr, isZero } from './linearEquation.js';
import { solveFormula, markTyped, moveWords, symbolsOf, evalSide, numText, checkRearrange, formulaLatex } from './formula.js';
import { logValueLine, combineLine, pqLine, relLine, sameRational, answerText, logHint, combineHint, pqHint, relHint, checkLogLine } from './logFill.js';
import { expKindOf, expFillLine, sfOk, expHint, checkExpLine } from './expFill.js';
import { calcKindOf, calcFillLine, calcBoxOk, calcHint, checkCalcLine } from './calcFill.js';

// Maths inside a Hebrew sentence, kept left to right (Unicode isolates), or
// "7 − 4 × 1 = ?" is laid out backwards.
const iso = (s) => `\u2066${s}\u2069`;

export const FILL_SIGNS = ['=', '≠', '<', '>'];
const MAX_LINES = 8;

const LOG_KINDS = ['log', 'combine', 'pq', 'rel'];
const logKindOf = (line) => (line && typeof line === 'object' ? LOG_KINDS.find((k) => line[k] !== undefined) : undefined);
const lineSrc = (line) => {
  if (typeof line === 'string') return line;
  const k = logKindOf(line) || expKindOf(line) || calcKindOf(line);
  if (k) return `${k} ${JSON.stringify(line[k])}`;
  return line?.q ?? line?.solve ?? line?.rearrange ?? line?.use;
};

/** A `rearrange` or `use` line worked out: { formula, target, latex, plain, letters, value? }. */
export function formulaLine(line) {
  const src = line.rearrange || line.use;
  const target = line.rearrange ? line.for : line.find;
  const w = solveFormula(src, target);
  const letters = [...symbolsOf(w.start.left), ...symbolsOf(w.start.right)];
  const out = { src, target, w, letters, plain: w.plain };
  if (line.use) {
    const missing = letters.filter((l) => l !== target && !Number.isFinite(line.with?.[l]));
    if (missing.length) throw new Error(`use "${src}" needs a number for ${missing.join(', ')}`);
    out.value = evalSide(w.end.right, line.with);
  }
  return out;
}


/** The one answer of a linear equation, as an exact fraction; throws when there is not one. */
export function solveLine(src) {
  const eq = parseEquation(src);
  if (eq.rel !== '=') throw new Error('a solve line needs an = sign');
  const a = sub(eq.left.x, eq.right.x);
  if (isZero(a)) throw new Error('the x terms cancel: no single answer');
  return { eq, answer: div(sub(eq.right.c, eq.left.c), a) };
}

/** A typed answer as an exact fraction ("-3", "5/2", "−4", "2.5"), or null. */
function typedValue(s) {
  const t = String(s ?? '').trim().replace(/[−–]/g, '-').replace(/\s+/g, '').replace(/^[a-z]=/i, '');
  const m = /^(-?\d{1,4}(?:\.\d{1,3})?)(?:\/(-?\d{1,4}))?$/.exec(t);
  if (!m) return null;
  try { return m[2] ? div(fr(Number(m[1])), fr(Number(m[2]))) : fr(Number(m[1])); } catch { return null; }
}

/** One number, or a number box: { box, value }. */
function partOf(tok) {
  const box = /^\[(\d{1,4})\]$/.exec(tok);
  if (box) return { box: true, value: Number(box[1]) };
  if (/^\d{1,4}$/.test(tok)) return { box: false, value: Number(tok) };
  return null;
}

/**
 * A line read into terms: values ({ kind: 'value', whole, top, bottom }, each part a
 * { box, value, id? } or null) and signs ({ kind: 'sign', sign, box, id? }), in turn.
 * Boxes are numbered left to right: ids `${lineIndex}.${n}`. Throws on a bad line.
 */
export function parseFillLine(src, lineIndex = 0) {
  const toks = String(src ?? '').trim().split(/\s+/).filter(Boolean);
  if (!toks.length) throw new Error('the line is empty');
  const terms = [];
  let n = 0;
  const stamp = (p) => (p.box ? { ...p, id: `${lineIndex}.${n++}` } : p);
  for (let i = 0; i < toks.length; i += 1) {
    const tok = toks[i];
    // + adds the numbers either side of it (Maths 7.2: "3/8 + 2/8 = [5]/8"); it is never a box.
    if (tok === '+') { terms.push({ kind: 'sign', sign: '+', op: true, box: false, value: '+' }); continue; }
    // × multiplies the numbers beside it, and so does "of" (Maths 7.3: "1/2 of 1/8 = [1]/[16]").
    if (tok === '×' || tok === 'of') { terms.push({ kind: 'sign', sign: tok, op: true, mul: true, box: false, value: tok }); continue; }
    const signBox = /^\{(.)\}$/.exec(tok);
    if (FILL_SIGNS.includes(tok) || signBox) {
      const sign = signBox ? signBox[1] : tok;
      if (!FILL_SIGNS.includes(sign)) throw new Error(`"${tok}": a sign box holds one of ${FILL_SIGNS.join(' ')}`);
      terms.push(stamp({ kind: 'sign', sign, box: !!signBox, value: sign }));
      continue;
    }
    const slash = tok.split('/');
    if (slash.length === 2) {
      const top = partOf(slash[0]);
      const bottom = partOf(slash[1]);
      if (!top || !bottom) throw new Error(`"${tok}" is not a fraction`);
      const prev = terms[terms.length - 1];
      // a whole number written straight before a fraction: a mixed number
      if (prev?.kind === 'value' && prev.top == null) {
        prev.top = stamp(top);
        prev.bottom = stamp(bottom);
      } else terms.push({ kind: 'value', whole: null, top: stamp(top), bottom: stamp(bottom) });
      continue;
    }
    const whole = partOf(tok);
    if (!whole) throw new Error(`"${tok}" is not a number, a fraction or a sign`);
    terms.push({ kind: 'value', whole: stamp(whole), top: null, bottom: null });
  }
  terms.forEach((t, i) => {
    if ((i % 2 === 0) !== (t.kind === 'value')) throw new Error('numbers and signs must take turns, starting and ending with a number');
  });
  if (terms.length < 3 || terms[terms.length - 1].kind !== 'value') throw new Error('a line needs a number, a sign and a number');
  return terms;
}

/** Every box of the parsed terms, left to right: { id, kind: 'num' | 'sign', answer }. */
export function boxesOf(terms) {
  const out = [];
  for (const t of terms) {
    if (t.kind === 'sign') { if (t.box) out.push({ id: t.id, kind: 'sign', answer: t.sign }); continue; }
    for (const p of [t.whole, t.top, t.bottom]) if (p?.box) out.push({ id: p.id, kind: 'num', answer: String(p.value) });
  }
  return out;
}

/** A value term as a fraction [numerator, denominator], every box at its answer. */
export function ratioOf(t) {
  const w = t.whole ? t.whole.value : 0;
  if (t.top == null) return [w, 1];
  return [w * t.bottom.value + t.top.value, t.bottom.value];
}

/**
 * A line's sides: the values between its signs, each run of + added up ([n, d]), and
 * the signs between them (Maths 7.2). "1/2 + 1/4 = [3]/4" is two sides and one =.
 */
export function sidesOf(terms) {
  const sides = [];
  const signs = [];
  let acc = null;
  let mul = false;
  const add = ([a, b], [c, d]) => [a * d + c * b, b * d];
  const times = ([a, b], [c, d]) => [a * c, b * d];
  terms.forEach((t, i) => {
    if (t.kind === 'value') { acc = acc ? (mul ? times : add)(acc, ratioOf(t)) : ratioOf(t); mul = false; return; }
    if (t.op) { mul = !!t.mul; return; }
    sides.push(acc); signs.push(terms[i]); acc = null; mul = false;
  });
  sides.push(acc);
  return { sides, signs };
}

const cmp = ([a, b], [c, d]) => Math.sign(a * d - c * b);
const holds = (sign, x, y) => {
  const c = cmp(x, y);
  return sign === '=' ? c === 0 : sign === '≠' ? c !== 0 : sign === '<' ? c < 0 : c > 0;
};

/** The choices a sign box offers: = ≠ for an equal-or-not box, < = > for a which-is-bigger box. */
export const signChoices = (answer) => (answer === '=' || answer === '≠' ? ['=', '≠'] : ['<', '=', '>']);

/** The whole activity read: { lines: [{ terms, boxes, hint }], boxes, split }. Throws on a bad line. */
export function fillModel(activity) {
  const src = activity?.lines || [];
  const lines = src.map((line, i) => {
    const hint = typeof line === 'object' && line?.hint ? { en: line.hint, fr: line.hintFr || line.hint, he: line.hintHe || line.hint } : null;
    if (line?.solve) {
      const { eq, answer } = solveLine(line.solve);
      return { solve: line.solve, eq, tex: line.tex || line.solve, v: eq.v, terms: [], boxes: [{ id: `${i}.0`, kind: 'sol', answer: frText(answer) }], hint };
    }
    if (expKindOf(line)) return { ...expFillLine(line, i), terms: [], hint };
    if (calcKindOf(line)) return { ...calcFillLine(line, i), terms: [], hint };
    const lk = logKindOf(line);
    if (lk === 'log') {
      const l = logValueLine(line.log);
      return { logKind: lk, tex: l.tex, info: l, terms: [], boxes: [{ id: `${i}.0`, kind: 'rat', answer: answerText(l.answer) }], hint };
    }
    if (lk === 'combine') {
      const c = combineLine(line.combine);
      const boxes = [{ id: `${i}.0`, kind: 'rat', answer: answerText(c.model.value) }];
      if (c.model.evaluates) boxes.push({ id: `${i}.1`, kind: 'rat', answer: answerText(c.model.exponent) });
      return { logKind: lk, tex: c.tex, name: c.name, info: c, terms: [], boxes, hint };
    }
    if (lk === 'pq') {
      const q = pqLine(line.pq);
      return { logKind: lk, tex: q.tex, info: q, terms: [], boxes: [{ id: `${i}.0`, kind: 'expr', answer: q.plain, letters: q.letters }], hint };
    }
    if (lk === 'rel') {
      const r = relLine(line.rel);
      return { logKind: lk, tex: r.tex, info: r, terms: [], boxes: [{ id: `${i}.0`, kind: 'rat', answer: answerText(r.answer) }], hint };
    }
    if (line?.rearrange || line?.use) {
      const f = formulaLine(line);
      const given = line.use ? Object.entries(line.with).map(([k, v]) => `${k} = ${v}`).join(',\\ ') : '';
      const box = line.rearrange
        ? { id: `${i}.0`, kind: 'expr', answer: f.plain, target: f.target, letters: f.letters }
        // 'value', not 'num': 'num' is a fraction line's whole-number box (Maths 7.1).
        : { id: `${i}.0`, kind: 'value', answer: numText(f.value) };
      return { formula: f, kind: line.rearrange ? 'rearrange' : 'use', tex: line.tex || formulaLatex(f.w.start), given, v: f.target, terms: [], boxes: [box], hint };
    }
    const terms = parseFillLine(lineSrc(line), i);
    return { terms, boxes: boxesOf(terms), hint };
  });
  // Equations to solve are wide: one column unless the slide says otherwise.
  const wide = (l) => l.solve || l.formula || (l.logKind && l.logKind !== 'log') || l.expKind || l.calcKind;
  const split = Number.isInteger(activity?.split) ? activity.split : lines.some(wide) ? lines.length : Math.ceil(lines.length / 2);
  return { lines, boxes: lines.flatMap((l) => l.boxes), split };
}

/** Is a typed (or tapped) answer right? Numbers ignore spaces and leading zeros. */
export function boxOk(box, typed) {
  const s = String(typed ?? '').trim();
  if (box.kind === 'sign') return s === box.answer;
  if (box.kind === 'expr') return !!markTyped(s, box.answer, { target: box.target, letters: box.letters }).ok;
  if (box.kind === 'value') {
    const t = s.replace(/[−–]/g, '-').replace(/\s+/g, '').replace(/^[a-z]=/i, '');
    return /^-?\d+(\.\d+)?$/.test(t) && Math.abs(Number(t) - Number(box.answer)) < 0.005;
  }
  if (box.kind === 'rat') return sameRational(s, box.answer);
  if (box.kind === 'sf') return sfOk(box, s);
  if (box.kind === 'calc') return calcBoxOk(box, s);
  if (box.kind === 'sol') {
    const got = typedValue(s);
    return !!got && frEq(got, typedValue(box.answer));
  }
  return /^\d{1,4}$/.test(s) && Number(s) === Number(box.answer);
}

/**
 * The hint for a line after a wrong answer, { en, fr }. It names the method with the
 * line's own numbers and never states a box's answer. An authored `hint` wins.
 */
export function fillHint(line) {
  if (line.hint) return line.hint;
  if (line.expKind) {
    const h = expHint(line);
    return { en: h.en, fr: h.en, he: h.he };
  }
  if (line.calcKind) {
    const h = calcHint(line);
    return { en: h.en, fr: h.en, he: h.he };
  }
  if (line.logKind) {
    const h = line.logKind === 'log' ? logHint(line.info) : line.logKind === 'combine' ? combineHint(line.info) : line.logKind === 'pq' ? pqHint(line.info) : relHint(line.info);
    return { en: h.en, fr: h.en, he: h.he };
  }
  if (line.formula) {
    // Name the first move from the taught strategy, and never the answer.
    const { target, w } = line.formula;
    const first = w.steps.find((x) => x.move.kind !== 'swap');
    if (line.kind === 'use' && !first) return { en: `Put each number in place of its letter. Then work it out.`, fr: `Remplace chaque lettre par son nombre. Puis calcule.` };
    const move = first ? moveWords(first.move) : '';
    const lead = line.kind === 'use' ? `Make ${target} the subject first. ` : '';
    return {
      en: `${lead}First move: ${move}. Then keep going until ${target} is on its own.${line.kind === 'use' ? ' Then put the numbers in.' : ''}`,
      fr: `${lead}First move: ${move}. Then keep going until ${target} is on its own.`,
    };
  }
  if (line.solve) {
    // Worded from the equation's shape: x on both sides, a number added, a number in front.
    const { left, right } = line.eq;
    const both = !isZero(left.x) && !isZero(right.x);
    const xSide = isZero(left.x) ? right : left;
    const plus = !isZero(xSide.c);
    const times = !frEq(xSide.x, fr(1));
    const check = { en: ' Then put your answer back in to check.', fr: ' Puis remets ta réponse pour vérifier.' };
    const h = both
      ? { en: 'Take the smaller x term away from both sides first.', fr: 'Enlève d’abord le plus petit terme en x des deux côtés.' }
      : plus && times
        ? { en: 'Undo the + or − first, then the × or ÷. Do it to both sides.', fr: 'Défais d’abord le + ou le −, puis le × ou le ÷. Fais-le des deux côtés.' }
        : plus
          ? { en: 'Undo the + or − with the opposite, on both sides.', fr: 'Défais le + ou le − avec l’opération inverse, des deux côtés.' }
          : { en: 'Undo the × or ÷ with the opposite, on both sides.', fr: 'Défais le × ou le ÷ avec l’opération inverse, des deux côtés.' };
    return { en: h.en + check.en, fr: h.fr + check.fr };
  }
  const vals = line.terms.filter((t) => t.kind === 'value');
  const sign = line.terms.find((t) => t.kind === 'sign');
  const frac = (t) => t.whole == null && t.top != null;
  const given = (p) => p && !p.box;
  // A product (Maths 7.3): × or "of".
  if (line.terms.some((t) => t.mul)) {
    const of = line.terms.some((t) => t.sign === 'of');
    return {
      en: `${of ? 'Of means ×. ' : ''}Multiply the tops. Multiply the bottoms. Cancel if you can.`,
      fr: `${of ? 'De (of) veut dire ×. ' : ''}Multiplie les hauts. Multiplie les bas. Simplifie si tu peux.`,
      he: `${of ? 'of זה כפל. ' : ''}כופלים את המונים. כופלים את המכנים. מצמצמים אם אפשר.`,
    };
  }
  // A sum (Maths 7.2): the fractions before the first = with the same bottom, or not.
  if (line.terms.some((t) => t.op)) {
    const firstEq = line.terms.findIndex((t) => t.kind === 'sign' && !t.op);
    const bottoms = line.terms.slice(0, firstEq < 0 ? undefined : firstEq).filter((t) => t.kind === 'value' && t.bottom && !t.bottom.box).map((t) => t.bottom.value);
    if (bottoms.length >= 2 && bottoms.every((b) => b === bottoms[0])) {
      return {
        en: `The same bottom: add the tops. The bottom stays ${bottoms[0]}. Then finish it.`,
        fr: `Le même bas : additionne les hauts. Le bas reste ${bottoms[0]}. Puis termine.`,
        he: `אותו מכנה: מחברים את המונים. המכנה נשאר ${bottoms[0]}. אחר כך מסיימים.`,
      };
    }
    if (bottoms.length >= 2) {
      const list = bottoms.join(' and ');
      return {
        en: `Make the bottoms the same first: the LCM of ${list}. Then add the tops.`,
        fr: `Mets d’abord le même bas : le PPCM de ${bottoms.join(' et ')}. Puis additionne les hauts.`,
        he: `קודם הביאו לאותו מכנה: הכמק"ב של ${bottoms.join(' ו-')}. אחר כך חברו את המונים.`,
      };
    }
  }
  if (vals.length === 2 && sign?.box) {
    if (sign.sign === '=' || sign.sign === '≠') {
      return {
        en: 'Did the top and the bottom change by the same × or ÷? If you have to add, they are not equal.',
        fr: 'Le haut et le bas ont-ils changé avec le même × ou ÷ ? S’il faut ajouter, elles ne sont pas égales.',
        he: 'האם המונה והמכנה השתנו באותו כפל או חילוק? אם צריך לחבר, הם לא שווים.',
      };
    }
    const same = vals.every(frac) && vals[0].bottom.value === vals[1].bottom.value;
    return same
      ? { en: 'The bottoms are the same: compare the tops.', fr: 'Les bas sont les mêmes : compare les hauts.', he: 'המכנים זהים: השוו את המונים.' }
      : { en: 'Change them to the same bottom first. Then compare the tops.', fr: 'Mets-les d’abord sur le même bas. Puis compare les hauts.', he: 'קודם הביאו אותם לאותו מכנה. אחר כך השוו את המונים.' };
  }
  if (vals.length === 2 && sign && !sign.box && sign.sign === '=') {
    const [a, b] = vals;
    // equivalent fractions: one fraction given, a box in the other
    if (frac(a) && frac(b)) {
      const G = given(a.top) && given(a.bottom) ? a : b;
      const X = G === a ? b : a;
      const [gk, xk, other] = given(X.bottom) ? [G.bottom.value, X.bottom.value, 'top'] : [G.top.value, X.top.value, 'bottom'];
      const part = other === 'top' ? { en: 'The bottom', fr: 'En bas', he: 'המכנה' } : { en: 'The top', fr: 'En haut', he: 'המונה' };
      const todo = other === 'top' ? { en: 'Do the same to the top.', fr: 'Fais pareil en haut.', he: 'עשו אותו דבר למונה.' } : { en: 'Do the same to the bottom.', fr: 'Fais pareil en bas.', he: 'עשו אותו דבר למכנה.' };
      const step = xk % gk === 0 ? `${gk} × ${xk / gk} = ${xk}` : gk % xk === 0 ? `${gk} ÷ ${gk / xk} = ${xk}` : null;
      if (step) return { en: `${part.en}: ${step}. ${todo.en}`, fr: `${part.fr} : ${step}. ${todo.fr}`, he: `${part.he}: ${iso(step)}. ${todo.he}` };
    }
    // improper → mixed: a given fraction, boxes in the mixed number
    if (frac(a) && given(a.top) && given(a.bottom) && b.whole && b.top) {
      const s = `${a.top.value} ÷ ${a.bottom.value}`;
      return {
        en: `Divide: ${s}. The answer is the whole number. The remainder goes on top.`,
        fr: `Divise : ${s}. La réponse est le nombre entier. Le reste va en haut.`,
        he: `חלקו: ${iso(s)}. התוצאה היא המספר השלם. השארית נכתבת במונה.`,
      };
    }
    // mixed → improper: a given mixed number, a box on top of the fraction
    if (a.whole && given(a.whole) && given(a.top) && given(a.bottom) && frac(b)) {
      const { value: w } = a.whole;
      const { value: t } = a.top;
      const { value: d } = a.bottom;
      return {
        en: `Multiply first: ${w} × ${d}. Then add the top, ${t}. The bottom stays ${d}.`,
        fr: `Multiplie d’abord : ${w} × ${d}. Puis ajoute le haut, ${t}. Le bas reste ${d}.`,
        he: `קודם כפלו: ${iso(`${w} × ${d}`)}. אחר כך הוסיפו את המונה, ${t}. המכנה נשאר ${d}.`,
      };
    }
  }
  return { en: 'Look at that box again and work it out step by step.', fr: 'Regarde encore cette case et calcule étape par étape.', he: 'הסתכלו שוב על התיבה הזאת ופתרו שלב אחרי שלב.' };
}

/**
 * Mark every box. Returns { marks: { [id]: 'good' | 'bad' }, blank, firstBad } where
 * blank is true when a box is still empty and firstBad is the first wrong line's index.
 */
export function markFill(model, entries) {
  const marks = {};
  let blank = false;
  let firstBad = null;
  model.lines.forEach((line, i) => {
    // A hidden quadratic's values of x may be typed in either order: each box is right
    // when it matches an answer no box before it has used.
    const unused = line.anyOrder ? [...line.boxes] : null;
    for (const b of line.boxes) {
      const typed = String(entries?.[b.id] ?? '').trim();
      if (!typed) { blank = true; continue; }
      let ok;
      if (unused) {
        const k = unused.findIndex((u) => boxOk(u, typed));
        ok = k !== -1;
        if (ok) unused.splice(k, 1);
      } else ok = boxOk(b, typed);
      marks[b.id] = ok ? 'good' : 'bad';
      if (marks[b.id] === 'bad' && firstBad == null) firstBad = i;
    }
  });
  return { marks, blank, firstBad };
}

/** Problems with one `fill` activity, as strings (utils/activity.js runs it). */
export function checkFillActivity(a) {
  const out = [];
  const src = a?.lines;
  if (!Array.isArray(src) || !src.length) return ['fill needs lines'];
  if (src.length > MAX_LINES) out.push(`fill has ${src.length} lines — at most ${MAX_LINES} on a slide`);
  src.forEach((line, i) => {
    const at = `line ${i + 1} "${lineSrc(line)}"`;
    if (typeof line === 'object' && line.hint && !line.hintFr) out.push(`${at}: hint needs hintFr`);
    if (line?.solve) {
      try { solveLine(line.solve); } catch (e) { out.push(`${at}: ${e.message}`); }
      return;
    }
    if (logKindOf(line)) {
      out.push(...checkLogLine(line).map((m) => `${at}: ${m}`));
      return;
    }
    if (expKindOf(line)) {
      out.push(...checkExpLine(line).map((m) => `${at}: ${m}`));
      return;
    }
    if (calcKindOf(line)) {
      out.push(...checkCalcLine(line).map((m) => `${at}: ${m}`));
      return;
    }
    if (line?.rearrange || line?.use) {
      const src = line.rearrange || line.use;
      const target = line.rearrange ? line.for : line.find;
      if (!target) { out.push(`${at}: needs ${line.rearrange ? 'for' : 'find'}`); return; }
      out.push(...checkRearrange(src, target).map((m) => `${at}: ${m}`));
      try {
        const f = formulaLine(line);
        if (line.rearrange && !markTyped(f.plain, f.plain, { target, letters: f.letters }).ok) out.push(`${at}: does not accept its own answer`);
        if (line.use && Math.abs(f.value * 100 - Math.round(f.value * 100)) > 1e-6) out.push(`${at}: the answer ${f.value} is not a tidy number`);
      } catch (e) { out.push(`${at}: ${e.message}`); }
      return;
    }
    let terms;
    try { terms = parseFillLine(lineSrc(line), i); } catch (e) { out.push(`${at}: ${e.message}`); return; }
    if (!boxesOf(terms).length) out.push(`${at} has no box to fill`);
    const vals = terms.filter((t) => t.kind === 'value');
    for (const v of vals) {
      if (v.bottom && v.bottom.value === 0) out.push(`${at}: a bottom of 0`);
      if (v.whole && v.top && !(v.top.value > 0 && v.top.value < v.bottom.value)) out.push(`${at}: ${v.whole.value} ${v.top.value}/${v.bottom.value} is not a mixed number — the top must be less than the bottom`);
    }
    const { sides, signs } = sidesOf(terms);
    if (!signs.length) out.push(`${at} needs =, ≠, < or >`);
    // + and × in one side would be worked left to right, not × first: not allowed.
    let side = [];
    for (const t of [...terms, { kind: 'sign' }]) {
      if (t.kind === 'sign' && !t.op) {
        if (side.some((o) => o.mul) && side.some((o) => !o.mul)) out.push(`${at}: a side mixes + and ×`);
        side = [];
      } else if (t.op) side.push(t);
    }
    signs.forEach((s, k) => {
      if (!holds(s.sign, sides[k], sides[k + 1])) out.push(`${at} is not true with its answers filled in`);
    });
  });
  if (a.split !== undefined && !(Number.isInteger(a.split) && a.split >= 1 && a.split <= src.length)) out.push(`fill split ${a.split} must be a line number from 1 to ${src.length}`);
  return out;
}
