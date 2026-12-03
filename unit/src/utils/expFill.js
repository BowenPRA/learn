// unit/src/utils/expFill.js
//
// Typed exponential questions on a lesson slide: five more kinds of `fill` line
// (utils/fracFill.js), for Year 12 Maths 2, Exponential Equations, e and ln (Bowen,
// 30 November 2026). Every answer is worked out here or by utils/expEquations.js from
// the question; none is typed by the author. Each line knows whether it needs a
// calculator, and `fillCalc` turns that into the slide's Calculator / No calculator badge.
//
//   { sf: { kind: 'exp', base: 2, power: [3, -1], rhs: 50 } }
//                          "2^(3x−1) = 50 → x = [ ]", x to 3 significant figures.
//                          Any Take Logs item (utils/expEquations.js): exp, exp2, ln.
//                          CALCULATOR.
//   { hidden: { base: 2, lhs: [...], rhs: [...] } }
//                          "2^(2x+1) − 9·2^x + 4 = 0 → x = [ ], x = [ ]": a Hidden
//                          Quadratic item whose every x is exact. Either order.
//                          NO CALCULATOR.
//   { undo: { terms: [[-2, 5]], front? } }
//                          "e^(−2 ln 5) = [ ]": front · e^(Σ k ln a), a fraction.
//                          NO CALCULATOR.
//   { lnE: [3, '1/2'] }    "ln(e³√e) = [ ]": the ln of a product of powers of e.
//                          NO CALCULATOR.
//   { meet: { a: [20000, '0.03'], b: [35000, '0.01'], v: 't' } }
//                          "20 000e^(0.03t) = 35 000e^(0.01t) → t = [ ]", to 3
//                          significant figures. CALCULATOR.
import { calcKindOf } from './calcFill.js';
import {
  rat, rAdd, rMul, rNeg, rIsOne, rValue, toRat, parseRational, ppOfRat, ppPow, ppMul, ppToRat, ratLatex, ratText,
} from './logs.js';
import { logsModel, quadModel, judgeSf, sfString } from './expEquations.js';

export const EXP_KINDS = ['sf', 'hidden', 'undo', 'lnE', 'meet'];
const CALC_KINDS = ['sf', 'meet'];
export const expKindOf = (line) => (line && typeof line === 'object' ? EXP_KINDS.find((k) => line[k] !== undefined) : undefined);

// Maths inside a Hebrew sentence, kept left to right (Unicode isolates).
const iso = (s) => `⁦${s}⁩`;
const R = (v) => {
  const r = typeof v === 'number' && !Number.isInteger(v) ? parseRational(String(v)) : toRat(v);
  if (!r) throw new Error(`"${v}" is not a number`);
  return r;
};
/** 20000 as KaTeX with a thin space: 20\,000. */
const bigTex = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
const fracTex = (r) => (r[1] === 1 ? `${r[0]}` : `${r[0] < 0 ? '-' : ''}\\frac{${Math.abs(r[0])}}{${r[1]}}`);

/** An `undo` line: front · e^(Σ k ln a), exactly. */
export function undoLine(spec) {
  const terms = spec?.terms;
  if (!Array.isArray(terms) || !terms.length) throw new Error('an undo line needs terms: [[k, a], …]');
  let pp = {};
  const parts = [];
  terms.forEach(([kRaw, aRaw], i) => {
    const k = R(kRaw);
    const a = R(aRaw);
    if (a[0] <= 0) throw new Error('the number inside ln must be positive');
    pp = ppMul(pp, ppPow(ppOfRat(a), k));
    const mag = rIsOne([Math.abs(k[0]), k[1]]) ? '' : fracTex([Math.abs(k[0]), k[1]]);
    const body = `${mag}\\ln ${a[1] === 1 ? a[0] : `\\frac{${a[0]}}{${a[1]}}`}`;
    parts.push(i === 0 ? `${k[0] < 0 ? '-' : ''}${body}` : `${k[0] < 0 ? '-' : '+'} ${body}`);
  });
  const value = ppToRat(pp);
  if (!value) throw new Error('that leaves a root: the answer is not a fraction');
  const front = spec.front !== undefined ? R(spec.front) : rat(1, 1);
  const answer = rMul(front, value);
  const frontTex = rIsOne(front) ? '' : rIsOne(rNeg(front)) ? '-' : ratLatex(front);
  return { tex: `${frontTex}e^{${parts.join(' ')}}`, answer, terms };
}

/** One power of e by its shape: e^{3}, \sqrt{e}, e. */
function ePow(p) {
  if (rIsOne(p)) return 'e';
  if (p[0] === 1 && p[1] === 2) return '\\sqrt{e}';
  return `e^{${fracTex(p)}}`;
}
/** An `lnE` line: ln of a product of powers of e, printed by its shape. */
export function lnELine(spec) {
  if (!Array.isArray(spec) || !spec.length) throw new Error('an lnE line is a list of powers of e');
  const pows = spec.map(R);
  const answer = pows.reduce((s, p) => rAdd(s, p), rat(0, 1));
  const pos = pows.filter((p) => p[0] > 0).map(ePow);
  const neg = pows.filter((p) => p[0] < 0).map((p) => ePow(rNeg(p)));
  const top = pos.join('') || '1';
  const inner = neg.length ? `\\dfrac{${top}}{${neg.join('')}}` : top;
  const bare = !neg.length && pos.length === 1 && !/sqrt/.test(top);
  return { tex: neg.length || bare ? `\\ln ${inner}` : `\\ln\\left(${inner}\\right)`, answer, pows };
}

/** An `sf` line: a Take Logs item, x to 3 significant figures. */
export function sfLine(item) {
  const model = logsModel({ id: 'fill', ...item, give: '3sf' });
  if (model.problems?.length) throw new Error(model.problems[0]);
  return { tex: model.questionLatex, x: model.x, answer: sfString(model.x), item };
}

/** A `hidden` line: a Hidden Quadratic item, every x exact, smallest first. */
export function hiddenLine(item) {
  const model = quadModel({ id: 'fill', ...item });
  if (model.problems?.length) throw new Error(model.problems[0]);
  if (!model.kept.length) throw new Error('no value of y is positive: there is nothing to type');
  if (model.kept.some((c) => !c.exact)) throw new Error('an x is not exact: that is a calculator question');
  const xs = model.kept.map((c) => c.exact).sort((p, q) => rValue(p) - rValue(q));
  return { tex: model.questionLatex, xs, model, item };
}

/** A `meet` line: A·e^(kt) = B·e^(jt), t to 3 significant figures. */
export function meetLine(spec) {
  const [A, k] = spec?.a || [];
  const [B, j] = spec?.b || [];
  const v = spec?.v || 't';
  const kv = Number(k);
  const jv = Number(j);
  if (!(A > 0 && B > 0) || !Number.isFinite(kv) || !Number.isFinite(jv) || kv === jv) throw new Error('a meet line needs a: [A, k] and b: [B, j] with A, B > 0 and k ≠ j');
  const t = Math.log(B / A) / (kv - jv);
  if (!(t > 0)) throw new Error('they never meet after the start');
  const side = (n, r) => `${bigTex(n)}e^{${r}${v}}`;
  return { tex: `${side(A, k)} = ${side(B, j)}`, x: t, answer: sfString(t), v, A, B, k: kv, j: jv };
}

/** The line read for fracFill: { expKind, tex, v, boxes, info, anyOrder? }. */
export function expFillLine(line, i) {
  const kind = expKindOf(line);
  if (kind === 'sf') {
    const s = sfLine(line.sf);
    return { expKind: kind, tex: s.tex, v: 'x', info: s, boxes: [{ id: `${i}.0`, kind: 'sf', answer: s.answer, value: s.x }] };
  }
  if (kind === 'meet') {
    const s = meetLine(line.meet);
    return { expKind: kind, tex: s.tex, v: s.v, info: s, boxes: [{ id: `${i}.0`, kind: 'sf', answer: s.answer, value: s.x }] };
  }
  if (kind === 'hidden') {
    const h = hiddenLine(line.hidden);
    return { expKind: kind, tex: h.tex, v: 'x', info: h, anyOrder: true, boxes: h.xs.map((x, n) => ({ id: `${i}.${n}`, kind: 'rat', answer: ratText(x).replace('−', '-') })) };
  }
  if (kind === 'undo') {
    const u = undoLine(line.undo);
    return { expKind: kind, tex: u.tex, info: u, boxes: [{ id: `${i}.0`, kind: 'rat', answer: ratText(u.answer).replace('−', '-') }] };
  }
  const l = lnELine(line.lnE);
  return { expKind: kind, tex: l.tex, info: l, boxes: [{ id: `${i}.0`, kind: 'rat', answer: ratText(l.answer).replace('−', '-') }] };
}

/**
 * Is a typed answer right for an `sf` box: the value to 3 significant figures, or the
 * right value with more figures (as the step sets take it: within half a unit of the
 * last figure). Two figures, or a value cut off instead of rounded, are wrong.
 */
export const sfOk = (box, typed) => {
  const r = judgeSf(typed, box.value);
  return !!(r.ok || r.nudge);
};

/**
 * The slide's badge from its lines: true when any line wants a calculator, false when
 * every line is an exact exponential one, undefined for any other fill (no badge).
 */
export function fillCalc(activity) {
  const lines = activity?.lines || [];
  // Derivative lines (utils/calcFill.js, Year 12 Maths 3) are exact unless one says calc: true.
  const kinds = lines.map((l) => expKindOf(l) || calcKindOf(l));
  if (lines.some((l) => calcKindOf(l) && l.calc)) return true;
  if (kinds.some((k) => CALC_KINDS.includes(k))) return true;
  if (kinds.length && kinds.every(Boolean)) return false;
  return undefined;
}

/** The hint for a line after a mistake: the method with its numbers, never the answer. */
export function expHint(line) {
  const { expKind: k, info } = line;
  if (k === 'sf') {
    const it = info.item;
    if (it.kind === 'ln') return { en: 'Get the log on its own, make each side a power of e, then solve. Round only at the end.', he: 'בודדו את הלוג, הפכו כל אגף לחזקה של e, ואז פתרו. עגלו רק בסוף.' };
    if (it.kind === 'exp2') return { en: 'Take lg of both sides, bring both powers down, collect the x terms, then divide. Round only at the end.', he: 'הפעילו lg על שני האגפים, הורידו את שתי החזקות, כנסו את איברי x, ואז חלקו. עגלו רק בסוף.' };
    if (it.base === 'e') return { en: 'Get the power of e on its own, take ln of both sides, then solve for x. Round only at the end.', he: 'בודדו את החזקה של e, הפעילו ln על שני האגפים, ואז פתרו עבור x. עגלו רק בסוף.' };
    return { en: `Take lg of both sides and bring the whole power down, in a bracket: (…) lg ${it.base}. Round only at the end.`, he: `הפעילו lg על שני האגפים והורידו את כל החזקה, בסוגריים: ${iso(`(…) lg ${it.base}`)}. עגלו רק בסוף.` };
  }
  if (k === 'meet') return { en: `Divide both sides by ${info.A} and by e^(${info.j}${info.v}). Then take ln.`, he: `חלקו את שני האגפים ב-${iso(String(info.A))} וב-${iso(`e^(${info.j}${info.v})`)}. אחר כך הפעילו ln.` };
  if (k === 'hidden') return { en: 'Let y be the smaller base to the power x. Solve the quadratic, reject any y that is not positive, then find each x.', he: 'הציבו y = הבסיס הקטן בחזקת x. פתרו את המשוואה הריבועית, פסלו כל y שאינו חיובי, ואז מצאו כל x.' };
  if (k === 'undo') return { en: 'Move each number in front of ln inside, as a power. Combine into one ln. Then e^(ln a) = a.', he: `הכניסו כל מספר שלפני ln פנימה, כחזקה. אחדו ל-ln אחד. אחר כך ${iso('e^(ln a) = a')}.` };
  return { en: 'Write everything inside as one power of e: add the powers. Then ln eⁿ = n.', he: `כתבו את כל מה שבפנים כחזקה אחת של e: חברו את החזקות. אחר כך ${iso('ln eⁿ = n')}.` };
}

/** Problems with one exponential line, as strings ([] when it is sound). */
export function checkExpLine(line) {
  try {
    const l = expFillLine(line, 0);
    for (const b of l.boxes) {
      if (b.kind === 'sf') {
        if (!sfOk(b, b.answer)) return ['does not accept its own answer'];
        if (Math.abs(b.value) >= 1000 || Math.abs(b.value) < 0.001) return [`the answer ${b.value} is too big or too small to give to 3 significant figures`];
      } else if (Math.abs(parseRational(b.answer)?.[1] ?? 1) > 999) return ['the answer is awkward to type'];
    }
    return [];
  } catch (e) {
    return [e.message];
  }
}
