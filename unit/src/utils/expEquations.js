// unit/src/utils/expEquations.js
//
// Exponential equations, the pure parts behind two tasks of Year 12 Maths 2, Exponential
// Equations, e and ln (Bowen, 30 November 2026, plan approved first): the Dashboard's
// Additional Maths 5B engine (src/utils/expEquations.js there), brought over with every
// sentence in English and Hebrew. Its third mode, Undo It, stayed behind: too easy after
// Year 11, its exact values are on the lesson's slide 11.
//
//   · Take Logs        (mode 'logs')   a^(px+q) = b, a number in front, a different base
//                                      on each side, e^(…) = k and ln(…) = k
//   · Hidden Quadratic (mode 'quad')   substitute y = a^x, solve for y, KEEP OR REJECT
//                                      each value, then turn what is kept back into x
//
// THE RULE: an item stores the QUESTION and everything else is derived here: the move that
// starts it, every line of working, the wrong lines a student would write and what is wrong
// with each, the quadratic, its roots, which roots survive, the exact answer and the answer
// to 3 significant figures. No answer key is authored, so none can drift, and
// `checkExpItems` refuses an item a student could not finish on the screen.
//
// THE CALCULATOR BADGE (Bowen, 30 November 2026: "identify clearly which problems require
// calculators"): a model's `calc` is true when a typed answer is a decimal to 3 significant
// figures, false when every answer is exact. The screen shows it on the item, so it is
// worked out from the answer and cannot disagree with it.
//
// ITEM SHAPES
//   logs   { id, level?, kind: 'exp',  base, power: [p, q], rhs, coef?, add?, give? }
//            coef · base^(px + q) + add = rhs.  base is a whole number or 'e'.
//          { id, level?, kind: 'exp2', left: { base, power }, right: { base, power } }
//            a^(px + q) = c^(rx + s), two different whole-number bases.
//          { id, level?, kind: 'ln',   arg: [p, q], rhs, coef?, give? }
//            coef · ln(px + q) = rhs.
//          give: '3sf' (default) or 'exact'.
//   quad   { id, level?, base, lhs: [term…], rhs: [term…], given?, linear?, expectNone?, give? }
//            a term is a number (a constant) or [c, m, k] for c · base^(mx + k);
//            [c, m, k, big] when the power is printed in a bigger base that is a power of
//            `base` (4^x with base 2). m may be −1: 2^(3 − x) = 8/y.
//
// A MODEL is { mode, questionLatex, head, register, calc, stages, answerLatex, answerWords?,
// checkLines, figure?, problems }. A STAGE is one of three kinds:
//   choice  { options: [{ id, tex | text, ok?, nudge?, why }], good }
//   typed   { rows: [[{ tex } | { box, width?, sup? }]], judge(values), fill }
//   keep    { rows: [{ key, tex, keep, why }] }
// Every stage carries `lines`: what it adds to the written working once passed. A line is a
// KaTeX string, or `{ text, tex? }`: a sentence in ordinary type with maths after it.
// Every model is built in one language (`lang`, 'en' or 'he'); maths stays left to right,
// and no Hebrew word goes inside KaTeX.

import {
  rat, rAdd, rMul, rDiv, rNeg, rAbs, rSign, rEq, rIsInt, rValue, rIsOne, parseRational, toRat,
  ppOfRat, ppRatio, ratLatex, ratText, gcd,
} from './logs.js';

export const EXP_MODES = ['logs', 'quad'];
export const LOGS_KINDS = ['exp', 'exp2', 'ln'];

// ------------------------------------------------------------------ language

// Plain-type maths inside a Hebrew sentence, kept left to right (Unicode isolates).
const iso = (s) => `⁦${s}⁩`;
/** The one language a model is built in: L(en, he) picks, m(s) keeps maths left to right. */
const speaker = (lang) => {
  const he = lang === 'he';
  return { he, L: (en, h) => (he ? h : en), m: (s) => (he ? iso(s) : s) };
};

// ------------------------------------------------------------------ numbers

const MINUS = '−';
const ONE = rat(1, 1);
const ZERO = rat(0, 1);
const rSub = (a, b) => rAdd(a, rNeg(b));
const lcm = (a, b) => (a / (gcd(a, b) || 1)) * b;
const isE = (b) => b === 'e';
const baseNum = (b) => (isE(b) ? Math.E : b);
const baseTex = (b) => (isE(b) ? 'e' : `${b}`);
const txt = (s) => String(s).replace(/-/g, MINUS);

/** An authored number held exactly: 45, '3/10', '0.3', -1.5. */
function R(v) {
  const r = typeof v === 'number' && !Number.isInteger(v) ? parseRational(String(v)) : toRat(v);
  if (!r) throw new Error(`"${v}" is not a number the engine can hold exactly`);
  return r;
}

/** A rational as a decimal string when it terminates within four places, else null. */
function decOf(r) {
  for (let k = 0; k <= 4; k += 1) if ((r[0] * 10 ** k) % r[1] === 0) return (r[0] / r[1]).toFixed(k);
  return null;
}
const numTex = (r, dec = false) => (dec && decOf(r) !== null ? decOf(r) : ratLatex(r));
const numS = (r, dec = false) => (dec && decOf(r) !== null ? txt(decOf(r)) : ratText(r));
/** What "Show me" types into a box. */
const typedForm = (r, dec = false) => (dec && decOf(r) !== null ? decOf(r) : (r[1] === 1 ? `${r[0]}` : `${r[0]}/${r[1]}`));

/** base^n for a whole-number base and any integer n, exactly. */
const powInt = (base, n) => (n >= 0 ? rat(base ** n, 1) : rat(1, base ** -n));

/** px + q as KaTeX: 3x - 1, x, -x, 2 - x. `v` is the letter (or a bracketed number). */
function linTex(p, q, v = 'x') {
  const px = `${Math.abs(p) === 1 ? '' : Math.abs(p)}${v}`;
  if (q === 0) return `${p < 0 ? '-' : ''}${px}`;
  if (p < 0 && q > 0) return `${q} - ${px}`;
  return `${p < 0 ? '-' : ''}${px} ${q < 0 ? '-' : '+'} ${Math.abs(q)}`;
}
const linText = (p, q, v = 'x') => txt(linTex(p, q, v));

/** A value to n significant figures as it should be WRITTEN: 1.30, 10.0, 0.0247. */
export function sfString(v, n = 3) {
  if (!Number.isFinite(v)) return '?';
  if (v === 0) return '0';
  const s = Number(v.toPrecision(n)).toPrecision(n);
  return /e/.test(s) ? String(Number(s)) : s;
}
const sfS = (v, n = 3) => txt(sfString(v, n));

const cleanNum = (s) => String(s ?? '').replace(/[−–]/g, '-').replace(/\s+/g, '');
const isDecimal = (s) => /^-?(\d+\.?\d*|\.\d+)$/.test(s);
const sigFigs = (s) => s.replace(/^-/, '').replace('.', '').replace(/^0+/, '').length;
const decimalsOf = (s) => (s.split('.')[1] || '').length;
const same = (a, b) => Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(a), Math.abs(b));
const near = (t, v) => Number.isFinite(v) && (same(t, Number(v.toPrecision(3))) || Math.abs(t - v) <= Math.abs(v) * 2e-3);

const hints = (L) => ({
  number: L('Type a number, such as 1.58 or −0.748.', 'הקלידו מספר, למשל 1.58 או ‎−0.748.'),
  value: L('Type a whole number, a negative number, a decimal or a fraction like 3/2.', 'הקלידו מספר שלם, מספר שלילי, מספר עשרוני או שבר כמו 3/2.'),
  calc: L('Not the value. Check what you keyed into the calculator.', 'זה לא הערך. בדקו מה הקלדתם במחשבון.'),
});

/**
 * A typed answer that should be `v` to n significant figures.
 *   ok       right (a `note` says so when a trailing zero was left off)
 *   nudge    the right value with too many figures: not a miss, type it again
 *   invalid  not a number: not a miss
 * `alts` are the wrong values worth naming, `[{ v, why }]`, tried in order.
 */
export function judgeSf(text, v, { n = 3, alts = [], generic, lang = 'en' } = {}) {
  const { L, m } = speaker(lang);
  const H = hints(L);
  const s = cleanNum(text);
  if (!isDecimal(s)) return { ok: false, invalid: true, why: H.number };
  const t = Number(s);
  const target = Number(v.toPrecision(n));
  if (same(t, target)) {
    if (sigFigs(s) < n && sfString(v, n) !== s) {
      return { ok: true, note: L(`Right. Written to ${n} significant figures it is ${sfS(v, n)}: the zero is a significant figure too.`, `נכון. ב-${n} ספרות משמעותיות כותבים ${m(sfS(v, n))}: גם האפס הוא ספרה משמעותית.`) };
    }
    return { ok: true };
  }
  if (sigFigs(s) > n && same(Number(t.toPrecision(n)), target) && Math.abs(t - v) <= 10 ** -decimalsOf(s)) {
    return { ok: false, nudge: true, why: L(`That is the right value, with too many figures. Round it to ${n} significant figures.`, `זה הערך הנכון, עם יותר מדי ספרות. עגלו אותו ל-${n} ספרות משמעותיות.`) };
  }
  for (const a of alts) if (near(t, a.v)) return { ok: false, why: a.why };
  const mag = 10 ** (n - 1 - Math.floor(Math.log10(Math.abs(v))));
  const cut = Math.trunc(v * mag) / mag;
  if (same(t, cut)) return { ok: false, why: L('You cut the number off instead of rounding it. The next figure is 5 or more, so the last figure you keep goes up by one.', 'קטעתם את המספר במקום לעגל אותו. הספרה הבאה היא 5 או יותר, ולכן הספרה האחרונה שנשארת עולה באחד.') };
  const d = decimalsOf(s);
  if (d !== decimalsOf(sfString(v, n)) && same(t, Number(v.toFixed(d)))) {
    return { ok: false, why: L(`That is rounded to ${d} decimal place${d === 1 ? '' : 's'}. Significant figures are counted from the first digit that is not zero, and the question asks for ${n} of them.`, `זה מעוגל ל-${d} ספרות אחרי הנקודה. ספרות משמעותיות סופרים מהספרה הראשונה שאינה אפס, והשאלה מבקשת ${n} כאלה.`) };
  }
  if (sigFigs(s) < n && (same(t, Number(v.toPrecision(n - 1))) || same(t, Number(v.toPrecision(1))))) {
    return { ok: false, why: L(`That is the right value, but with too few figures. The question asks for ${n} significant figures.`, `זה הערך הנכון, אבל עם מעט מדי ספרות. השאלה מבקשת ${n} ספרות משמעותיות.`) };
  }
  if (sigFigs(s) >= n && Math.abs(t - v) < 1.5 / mag) {
    return { ok: false, why: L(`Close, but not rounded correctly. Look at the figure after the ${n === 3 ? 'third' : `${n}th`} significant figure.`, 'קרוב, אבל העיגול לא נכון. הסתכלו על הספרה שאחרי הספרה המשמעותית השלישית.') };
  }
  if (same(t, -target)) return { ok: false, why: L('Right size, wrong sign. Go back through the last step and check each sign.', 'הגודל נכון, הסימן לא. חזרו על הצעד האחרון ובדקו כל סימן.') };
  return { ok: false, why: generic || H.calc };
}

/** A typed working value: right to at least 4 significant figures. */
export function judgeWorking(text, v, { alts = [], generic, lang = 'en' } = {}) {
  const { L } = speaker(lang);
  const H = hints(L);
  const s = cleanNum(text);
  if (!isDecimal(s)) return { ok: false, invalid: true, why: H.number };
  const t = Number(s);
  const close = same(Number(t.toPrecision(4)), Number(v.toPrecision(4)))
    || (sigFigs(s) >= 5 && Math.abs(t - v) <= 10 ** -decimalsOf(s));
  if (close && sigFigs(s) >= 4) return { ok: true };
  if (same(t, Number(v.toPrecision(3))) || same(t, Number(v.toPrecision(2))) || (close && sigFigs(s) < 4)) {
    return { ok: false, nudge: true, why: L('Right as far as it goes, but this is not the final answer yet. Keep at least 4 significant figures here, or the third figure of x can come out wrong.', 'נכון עד כאן, אבל זו עוד לא התשובה הסופית. השאירו כאן לפחות 4 ספרות משמעותיות, אחרת הספרה השלישית של x עלולה לצאת לא נכונה.') };
  }
  for (const a of alts) if (near(t, a.v)) return { ok: false, why: a.why };
  if (near(-t, v)) return { ok: false, why: L('Right size, wrong sign. Check the sign of each number you keyed in.', 'הגודל נכון, הסימן לא. בדקו את הסימן של כל מספר שהקלדתם.') };
  return { ok: false, why: generic || H.calc };
}

// ------------------------------------------------------------------ option helpers

const hash = (s) => [...String(s)].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) % 9973, 7);
/** The same options for an item every time, but not the right one always first. */
function rotate(options, seed) {
  const k = hash(seed) % options.length;
  return [...options.slice(k), ...options.slice(0, k)];
}
/** The right option plus the first three wrong ones that apply. */
const pickOptions = (right, wrong, seed) => rotate([{ ...right, ok: true }, ...wrong.filter(Boolean).slice(0, 3)], seed);

/** "x = a or x = b" as KaTeX: "or" in English, a comma in Hebrew (no Hebrew inside KaTeX). */
const orJoin = (parts, he) => parts.join(he ? ',\\quad ' : ' \\text{ or } ');
const sfTag = (he) => (he ? '' : '\\ \\text{(3 s.f.)}');

// =================================================================== TAKE LOGS

/** The four first moves. The same four, in the same order, on every question. */
const movesOf = (L) => [
  { id: 'isolate', text: L('Get the power or the log on its own first', 'קודם לבודד את החזקה או את הלוג') },
  { id: 'lg', text: L('Take lg of both sides', 'להפעיל lg על שני האגפים') },
  { id: 'ln', text: L('Take ln of both sides', 'להפעיל ln על שני האגפים') },
  { id: 'exp', text: L('Make each side a power of e', 'להפוך כל אגף לחזקה של e') },
];

const registers = (L) => ({
  '3sf': L('Give x correct to 3 significant figures', 'תנו את x ב-3 ספרות משמעותיות'),
  ln: L('Give x in terms of ln (an exact answer)', 'תנו את x בעזרת ln (תשובה מדויקת)'),
  exact: L('Give x in exact form', 'תנו את x בצורה מדויקת'),
});

const moveStage = (L, verdict, good, lines, sub) => ({
  id: 'move',
  label: L('First move', 'הצעד הראשון'),
  kind: 'choice',
  columns: 1,
  fixed: true,
  title: L('What is the first move?', 'מה הצעד הראשון?'),
  sub,
  options: movesOf(L).map((mv) => ({ ...mv, ...verdict[mv.id] })),
  good,
  lines,
});

/** (inner − q) / p as KaTeX, for an exact answer. `inner` is \ln 5, e^{3}, … */
function exactForm(p, q, inner) {
  const ap = Math.abs(p);
  const aq = Math.abs(q);
  if (p > 0) {
    const numer = q === 0 ? inner : `${inner} ${q > 0 ? '-' : '+'} ${aq}`;
    return ap === 1 ? numer : `\\dfrac{${numer}}{${ap}}`;
  }
  if (q === 0) return ap === 1 ? `-${inner}` : `-\\dfrac{${inner}}{${ap}}`;
  if (q > 0) return ap === 1 ? `${aq} - ${inner}` : `\\dfrac{${aq} - ${inner}}{${ap}}`;
  return ap === 1 ? `-${inner} - ${aq}` : `-\\dfrac{${inner} + ${aq}}{${ap}}`;
}

/** The wrong values of x worth naming once px + q = L is known. */
function linearAlts(S, p, q, Lv, Ls, what) {
  const { L, m } = S;
  const px = linText(p, 0);
  const op = q < 0 ? '+' : MINUS;
  const aq = Math.abs(q);
  const alts = [];
  if (q !== 0) {
    alts.push({ v: (Lv + q) / p, why: L(`Check the sign when you undo the ${q < 0 ? MINUS : '+'}${aq}: ${px} = ${Ls} ${op} ${aq}.`, `בדקו את הסימן כשמבטלים את ה-${m(`${q < 0 ? MINUS : '+'}${aq}`)}: ${m(`${px} = ${Ls} ${op} ${aq}`)}.`) });
    if (Math.abs(p) !== 1) alts.push({ v: Lv / p - q, why: L(`Undo in the right order: first the ${aq}, THEN divide by ${txt(p)}: x = (${Ls} ${op} ${aq}) ÷ ${txt(p)}.`, `בטלו בסדר הנכון: קודם את ה-${aq}, ורק אחר כך חלקו ב-${m(txt(p))}: ${m(`x = (${Ls} ${op} ${aq}) ÷ ${txt(p)}`)}.`) });
  }
  alts.push({ v: Lv, why: L(`That is the value of ${what}. Now solve for x.`, `זה הערך של ${m(what)}. עכשיו פתרו עבור x.`) });
  if (Math.abs(p) !== 1) alts.push({ v: (Lv - q) * p, why: L(`Divide by ${txt(p)}, do not multiply.`, `חלקו ב-${m(txt(p))}, אל תכפלו.`) });
  if (q !== 0 && p !== 1) {
    alts.push({ v: Lv - q, why: p === -1 ? L(`That is ${MINUS}x. Change the sign to get x.`, `זה ${m(`${MINUS}x`)}. החליפו סימן כדי לקבל את x.`) : L(`That is ${px}. Divide by ${txt(p)} to get x.`, `זה ${m(px)}. חלקו ב-${m(txt(p))} כדי לקבל את x.`) });
  }
  return alts;
}

function expLogsModel(item, lang) {
  const S = speaker(lang);
  const { he, L, m } = S;
  const H = hints(L);
  const REG = registers(L);
  const base = item.base;
  const [p, q] = item.power;
  const coef = R(item.coef ?? 1);
  const add = R(item.add ?? 0);
  const rhs = R(item.rhs);
  const give = item.give || '3sf';
  const dec = /\./.test(String(item.rhs));
  const e = isE(base);
  const b = baseNum(base);
  const B = baseTex(base);
  const K = rDiv(rSub(rhs, add), coef);
  const problems = [];
  if (K[0] <= 0) {
    problems.push(`the power would have to equal ${ratText(K)}, and a power is never zero or negative`);
    return { mode: 'logs', kind: 'exp', problems, stages: [], questionLatex: '' };
  }
  const Kv = rValue(K);
  const Lv = Math.log(Kv) / Math.log(b);
  const x = (Lv - q) / p;
  const plain = p === 1 && q === 0;
  const needIso = !rIsOne(coef) || add[0] !== 0;
  const lin = linTex(p, q);
  const linS = linText(p, q);
  const powT = `${B}^{${lin}}`;
  const powS = plain ? `${B}^x` : `${B}^(${linS})`;
  const Kt = numTex(K, dec);
  const Ks = numS(K, dec);
  const rhsT = numTex(rhs, dec);

  // ---- the question as printed
  const coefAbs = rAbs(coef);
  const coefT = rIsOne(coefAbs) ? '' : ratLatex(coefAbs);
  const body = coefT && !e ? `${coefT} \\times ${powT}` : `${coefT}${powT}`;
  const bodyS = `${rIsOne(coefAbs) ? '' : `${ratText(coefAbs)}${e && rIsInt(coefAbs) ? '' : ' × '}`}${powS}`;
  const termS = `${rSign(coef) < 0 ? MINUS : ''}${bodyS}`;
  let lhsT = `${rSign(coef) < 0 ? '-' : ''}${body}`;
  let lhsS = termS;
  if (add[0] !== 0) {
    const addAbsT = numTex(rAbs(add));
    const addAbsS = numS(rAbs(add));
    if (rSign(coef) < 0 && rSign(add) > 0) { lhsT = `${addAbsT} - ${body}`; lhsS = `${addAbsS} ${MINUS} ${bodyS}`; }
    else { lhsT = `${lhsT} ${rSign(add) < 0 ? '-' : '+'} ${addAbsT}`; lhsS = `${lhsS} ${rSign(add) < 0 ? MINUS : '+'} ${addAbsS}`; }
  }
  const questionLatex = `${lhsT} = ${rhsT}`;
  const coefS = ratText(coef);

  // ---- stage 1: the move
  const verdict = {};
  let good;
  const stages = [];
  const buries = L(`e to the power of each side makes e^(${powS}), which buries x deeper. A log is what brings a power down.`, `e בחזקת כל אגף נותן ${m(`e^(${powS})`)}, וזה קובר את x עמוק יותר. לוג הוא מה שמוריד חזקה.`);
  if (needIso) {
    verdict.isolate = { ok: true };
    const logsFirst = (w) => (add[0] !== 0
      ? { why: L(`${w} of the left-hand side is ${w}(${lhsS}), and the log of a ${rSign(coef) < 0 || rSign(add) < 0 ? 'difference' : 'sum'} cannot be split up. Get ${powS} on its own first.`, `${w} של אגף שמאל הוא ${m(`${w}(${lhsS})`)}, ואת הלוג של ${rSign(coef) < 0 || rSign(add) < 0 ? 'הפרש' : 'סכום'} אי אפשר לפרק. קודם בודדו את ${m(powS)}.`) }
      : { nudge: true, why: L(`That can be made to work, but it leaves an extra log to tidy away. It is quicker to get ${powS} on its own first.`, `אפשר, אבל זה משאיר לוג נוסף לסדר. מהיר יותר לבודד קודם את ${m(powS)}.`) });
    verdict.lg = logsFirst('lg');
    verdict.ln = logsFirst('ln');
    verdict.exp = { why: L(`That would put ${lhsS} up in a power of e, which buries x deeper. Get ${powS} on its own, then use a log.`, `זה מעלה את ${m(lhsS)} לחזקה של e, וקובר את x עמוק יותר. בודדו את ${m(powS)}, ואז השתמשו בלוג.`) };
    good = L(`Right. Undo what has been done to ${powS} before you take logs.`, `נכון. מבטלים את מה שנעשה ל-${m(powS)} לפני שמפעילים לוג.`);
    stages.push(moveStage(L, verdict, good, [], L('The unknown is in a power, and the power is not on its own.', 'הנעלם נמצא בחזקה, והחזקה לא לבד.')));
    const rhsMinusAdd = rSub(rhs, add);
    stages.push({
      id: 'isolate',
      label: L('Isolate', 'בידוד'),
      kind: 'typed',
      title: L(`Get ${powS} on its own.`, `בודדו את ${m(powS)}.`),
      sub: L(`${add[0] !== 0 ? 'Undo the number added or subtracted first, then the number multiplying. ' : ''}A fraction is typed like 5/2.`, `${add[0] !== 0 ? 'קודם בטלו את המספר שנוסף או הוחסר, אחר כך את המספר שכופל. ' : ''}שבר מקלידים כך: 5/2.`),
      show: [questionLatex],
      rows: [[{ tex: `${powT} =` }, { box: 'K' }]],
      fill: { K: typedForm(K, dec) },
      judge(vals) {
        const v = parseRational(vals.K);
        if (!v) return { ok: false, invalid: true, why: H.value };
        if (rEq(v, K)) return { ok: true, marks: { K: true } };
        let why = L(`Work backwards: ${add[0] !== 0 ? `first move the ${numS(rAbs(add))} across, then ` : ''}divide both sides by ${coefS}.`, `עבדו מהסוף להתחלה: ${add[0] !== 0 ? `קודם העבירו את ה-${m(numS(rAbs(add)))} אגף, ואז ` : ''}חלקו את שני האגפים ב-${m(coefS)}.`);
        if (add[0] !== 0 && rEq(v, rDiv(rAdd(rhs, add), coef))) {
          const sum = `${numS(rhs, dec)} ${rSign(add) > 0 ? MINUS : '+'} ${numS(rAbs(add))} = ${numS(rhsMinusAdd, dec)}`;
          why = L(`The ${numS(rAbs(add))} changes sign when it crosses the equals sign: ${sum}.`, `ה-${m(numS(rAbs(add)))} מחליף סימן כשהוא עובר אגף: ${m(sum)}.`);
        } else if (!rIsOne(coef) && rEq(v, rhsMinusAdd)) {
          why = L(`That is ${termS}. Now divide both sides by ${coefS}.`, `זה ${m(termS)}. עכשיו חלקו את שני האגפים ב-${m(coefS)}.`);
        } else if (!rIsOne(coef) && rEq(v, rMul(rhsMinusAdd, coef))) {
          why = L(`Divide by ${coefS}, do not multiply.`, `חלקו ב-${m(coefS)}, אל תכפלו.`);
        } else if (add[0] !== 0 && !rIsOne(coef) && rEq(v, rSub(rDiv(rhs, coef), add))) {
          why = L(`Deal with the ${numS(rAbs(add))} first, then divide everything that is left by ${coefS}.`, `קודם טפלו ב-${m(numS(rAbs(add)))}, ואז חלקו את כל מה שנשאר ב-${m(coefS)}.`);
        } else if (rEq(v, rNeg(K))) {
          why = L('Right size, wrong sign. Check the sign of each number as it crosses the equals sign, and again when you divide.', 'הגודל נכון, הסימן לא. בדקו את הסימן של כל מספר כשהוא עובר אגף, ושוב כשמחלקים.');
        }
        return { ok: false, marks: { K: false }, why };
      },
      good: L(`Right: ${powS} = ${Ks}. Now the power is on its own.`, `נכון: ${m(`${powS} = ${Ks}`)}. עכשיו החזקה לבד.`),
      lines: [`${powT} = ${Kt}`],
    });
  } else if (e) {
    verdict.ln = { ok: true };
    verdict.lg = { nudge: true, why: L(`lg would work, but it leaves lg e in the answer. ln is the log to base e, so ln ${powS} is simply the power. Choose ln.`, `גם lg יעבוד, אבל הוא משאיר ${m('lg e')} בתשובה. ln הוא לוג בבסיס e, ולכן ${m(`ln ${powS}`)} הוא פשוט החזקה. בחרו ln.`) };
    verdict.isolate = { why: L(`${powS} is already on its own. Now bring the power down.`, `${m(powS)} כבר לבד. עכשיו הורידו את החזקה.`) };
    verdict.exp = { why: buries };
    good = L(`Right. ln is the log to base e, so it undoes ${powS} exactly.`, `נכון. ln הוא לוג בבסיס e, ולכן הוא מבטל את ${m(powS)} בדיוק.`);
    stages.push(moveStage(L, verdict, good, [`\\ln ${powT} = \\ln ${Kt}`], L('The unknown is in a power of e.', 'הנעלם נמצא בחזקה של e.')));
  } else {
    verdict.lg = { ok: true };
    verdict.ln = { ok: true };
    verdict.isolate = { why: L(`${powS} is already on its own. Now bring the power down.`, `${m(powS)} כבר לבד. עכשיו הורידו את החזקה.`) };
    verdict.exp = { why: buries };
    good = (id) => (id === 'ln'
      ? L(`Right. Any log works: ln ${Ks} ÷ ln ${B} gives the same x as lg ${Ks} ÷ lg ${B}. The working here uses lg.`, `נכון. כל לוג עובד: ${m(`ln ${Ks} ÷ ln ${B}`)} נותן את אותו x כמו ${m(`lg ${Ks} ÷ lg ${B}`)}. הדרך כאן משתמשת ב-lg.`)
      : L(`Right. ${Ks} is not a whole-number power of ${B}, so the bases cannot be matched. A log brings the power down.`, `נכון. ${m(Ks)} אינו חזקה שלמה של ${m(B)}, ולכן אי אפשר להשוות בסיסים. לוג מוריד את החזקה.`));
    stages.push(moveStage(L, verdict, good, [`\\lg ${powT} = \\lg ${Kt}`], L('The unknown is in a power.', 'הנעלם נמצא בחזקה.')));
  }

  // ---- stage: bring the power down
  const wrap = plain ? 'x' : `(${lin})`;
  let downRight;
  if (e) {
    downRight = `${lin} = \\ln ${Kt}`;
    stages.push({
      id: 'down',
      label: L('Power down', 'הורדת החזקה'),
      kind: 'choice',
      columns: 1,
      title: needIso ? L('Now take ln of both sides.', 'עכשיו הפעילו ln על שני האגפים.') : L('ln and e undo each other.', 'ln ו-e מבטלים זה את זה.'),
      sub: L('Which line is right?', 'איזו שורה נכונה?'),
      show: [needIso ? `${powT} = ${Kt}` : `\\ln ${powT} = \\ln ${Kt}`],
      options: pickOptions({ id: 'right', tex: downRight }, [
        { id: 'noLog', tex: `${lin} = ${Kt}`, why: L('ln was taken of the left-hand side only. Whatever you do to one side, you do to the other.', 'הפעלתם ln רק על אגף שמאל. מה שעושים לאגף אחד, עושים גם לשני.') },
        { id: 'raised', tex: `${lin} = e^{${Kt}}`, why: L(`That raises e to the power ${Ks} on the right. You took ln of the left-hand side, so take ln of the right-hand side too.`, `זה מעלה את e בחזקת ${m(Ks)} באגף ימין. הפעלתם ln על אגף שמאל, אז הפעילו ln גם על אגף ימין.`) },
        { id: 'lgMix', tex: `${lin} = \\lg ${Kt}`, why: L('The left-hand side used ln, because that is what undoes e. The right-hand side must use ln as well, not lg.', 'באגף שמאל השתמשתם ב-ln, כי הוא מבטל את e. גם באגף ימין צריך ln, לא lg.') },
      ], `${item.id}down`),
      good: plain && give !== '3sf' ? L(`Right, and that is the exact answer: x = ln ${Ks}.`, `נכון, וזו התשובה המדויקת: ${m(`x = ln ${Ks}`)}.`) : L('Right: ln eⁿ = n.', `נכון: ${m('ln eⁿ = n')}.`),
      lines: needIso ? [`\\ln ${powT} = \\ln ${Kt}`, downRight] : [downRight],
    });
  } else {
    downRight = `${wrap}\\lg ${B} = \\lg ${Kt}`;
    stages.push({
      id: 'down',
      label: L('Power down', 'הורדת החזקה'),
      kind: 'choice',
      columns: 1,
      title: needIso ? L('Take lg of both sides and bring the power down.', 'הפעילו lg על שני האגפים והורידו את החזקה.') : L('Use the power law to bring the power down.', 'השתמשו בחוק החזקה כדי להוריד את החזקה.'),
      sub: L('Which line is right?', 'איזו שורה נכונה?'),
      show: [needIso ? `${powT} = ${Kt}` : `\\lg ${powT} = \\lg ${Kt}`],
      options: pickOptions({ id: 'right', tex: downRight }, [
        q !== 0 && { id: 'noBracket', tex: `${lin}\\,\\lg ${B} = \\lg ${Kt}`, why: L(`The WHOLE power comes down in front of the log, so it needs a bracket: (${linS}) lg ${B}.`, `כל החזקה יורדת לפני הלוג, ולכן צריך סוגריים: ${m(`(${linS}) lg ${B}`)}.`) },
        q === 0 && { id: 'inside', tex: `\\lg\\left(${B} \\times ${linTex(p, 0)}\\right) = \\lg ${Kt}`, why: L(`The power comes down in FRONT of the log as a multiplier. It does not stay inside: lg ${powS} = ${linS} lg ${B}.`, `החזקה יורדת לפני הלוג ככופל. היא לא נשארת בפנים: ${m(`lg ${powS} = ${linS} lg ${B}`)}.`) },
        { id: 'sub', tex: `${lin} = \\lg ${Kt} - \\lg ${B}`, why: L(`lg ${B} is multiplying the power, so later it will be divided out. It is not subtracted.`, `${m(`lg ${B}`)} כופל את החזקה, ולכן אחר כך מחלקים בו. לא מחסירים אותו.`) },
        { id: 'dropLog', tex: `${wrap} \\times ${B} = ${Kt}`, why: L(`The logs have disappeared. Taking lg of both sides leaves a log on each side, and the power law only moves the power in front of lg ${B}.`, `הלוגים נעלמו. הפעלת lg על שני האגפים משאירה לוג בכל אגף, וחוק החזקה רק מעביר את החזקה לפני ${m(`lg ${B}`)}.`) },
      ], `${item.id}down`),
      good: L('Right: lg aⁿ = n lg a, and the whole power comes down.', `נכון: ${m('lg aⁿ = n lg a')}, וכל החזקה יורדת.`),
      lines: needIso ? [`\\lg ${powT} = \\lg ${Kt}`, downRight] : [downRight],
    });
  }

  // ---- stage: the answer
  const quotT = e ? `\\ln ${Kt}` : `\\dfrac{\\lg ${Kt}}{\\lg ${B}}`;
  const keyIn = e ? L(`Key in ln ${Ks}.`, `הקלידו ${m(`ln ${Ks}`)}.`) : L(`Key in lg ${Ks} ÷ lg ${B}.`, `הקלידו ${m(`lg ${Ks} ÷ lg ${B}`)}.`);
  const valueAlts = e
    ? [
      { v: Math.log10(Kv), why: L(`That is lg ${Ks}, the log to base 10. Base e needs the ln key.`, `זה ${m(`lg ${Ks}`)}, לוג בבסיס 10. בסיס e צריך את מקש ln.`) },
      { v: Kv < 15 ? Math.exp(Kv) : NaN, why: L(`That is e^${Ks}. You want ln ${Ks}: the power that e must be raised to.`, `זה ${m(`e^${Ks}`)}. אתם צריכים ${m(`ln ${Ks}`)}: החזקה שצריך להעלות בה את e.`) },
      { v: Kv / Math.E, why: L(`That is ${Ks} ÷ e. eˣ is a power, not e × x, so it is undone by ln.`, `זה ${m(`${Ks} ÷ e`)}. ${m('eˣ')} היא חזקה, לא ${m('e × x')}, ולכן מבטלים אותה עם ln.`) },
    ]
    : [
      { v: Math.log10(Kv / b), why: L(`lg ${Ks} ÷ lg ${B} is not lg(${Ks} ÷ ${B}), and it is not lg ${Ks} ${MINUS} lg ${B}. Dividing two logs is not a log law: key it in as it stands.`, `${m(`lg ${Ks} ÷ lg ${B}`)} אינו ${m(`lg(${Ks} ÷ ${B})`)}, וגם לא ${m(`lg ${Ks} ${MINUS} lg ${B}`)}. חילוק של שני לוגים הוא לא חוק: הקלידו אותו כמו שהוא.`) },
      { v: 1 / Lv, why: L(`Upside down. lg ${Ks} goes on top, because it came from the right-hand side.`, `הפוך. ${m(`lg ${Ks}`)} במונה, כי הוא הגיע מאגף ימין.`) },
      { v: Kv / b, why: L(`That is ${Ks} ÷ ${B}. Take the log of each number first: lg ${Ks} ÷ lg ${B}.`, `זה ${m(`${Ks} ÷ ${B}`)}. קודם קחו לוג של כל מספר: ${m(`lg ${Ks} ÷ lg ${B}`)}.`) },
      { v: Math.log10(Kv), why: L(`That is lg ${Ks} on its own. It still has to be divided by lg ${B}.`, `זה ${m(`lg ${Ks}`)} לבד. עוד צריך לחלק אותו ב-${m(`lg ${B}`)}.`) },
      { v: Math.log(Kv), why: L(`That is ln ${Ks} on its own. It still has to be divided by ln ${B}.`, `זה ${m(`ln ${Ks}`)} לבד. עוד צריך לחלק אותו ב-${m(`ln ${B}`)}.`) },
    ];
  const L5 = Lv.toPrecision(5);
  const xS = sfString(x);
  let answerLatex;
  if (give === '3sf') {
    const rows = plain
      ? [[{ tex: `x = ${quotT} =` }, { box: 'x', width: 'w-28' }]]
      : [[{ tex: `${lin} = ${quotT} =` }, { box: 'L', width: 'w-28' }], [{ tex: 'x =' }, { box: 'x', width: 'w-28' }]];
    const xAlts = plain ? valueAlts : linearAlts(S, p, q, Lv, txt(L5), linS);
    stages.push({
      id: 'answer',
      label: L('Work it out', 'חישוב'),
      kind: 'typed',
      title: plain ? L('Work it out on your calculator.', 'חשבו במחשבון.') : L('Work out the right-hand side, then solve for x.', 'חשבו את אגף ימין, ואז פתרו עבור x.'),
      sub: plain ? L('Give x correct to 3 significant figures.', 'תנו את x ב-3 ספרות משמעותיות.') : L('Keep at least 4 significant figures in the first box. Give x correct to 3 significant figures.', 'בתיבה הראשונה השאירו לפחות 4 ספרות משמעותיות. את x תנו ב-3 ספרות משמעותיות.'),
      show: [downRight],
      rows,
      fill: plain ? { x: xS } : { L: L5, x: xS },
      judge(vals) {
        const marks = {};
        if (!plain) {
          const a = judgeWorking(vals.L, Lv, { alts: valueAlts, generic: keyIn, lang });
          if (a.invalid) return a;
          marks.L = a.ok;
          if (!a.ok) { const bx = judgeSf(vals.x, x, { lang }); marks.x = cleanNum(vals.x) ? !!bx.ok : undefined; return { ...a, marks }; }
        }
        const r = judgeSf(vals.x, x, { alts: xAlts, generic: plain ? keyIn : L(`Solve ${linS} = ${txt(L5)} for x.`, `פתרו את ${m(`${linS} = ${txt(L5)}`)} עבור x.`), lang });
        if (r.invalid) return r;
        marks.x = !!r.ok;
        return { ...r, marks };
      },
      good: L(`Right: x = ${txt(xS)}, correct to 3 significant figures.`, `נכון: ${m(`x = ${txt(xS)}`)}, ב-3 ספרות משמעותיות.`),
      lines: plain
        ? [e ? `x = ${xS}${sfTag(he)}` : `x = ${quotT} = ${xS}${sfTag(he)}`]
        : [`${lin} = ${quotT} = ${L5}`, `x = ${xS}${sfTag(he)}`],
    });
    answerLatex = `x = ${xS}`;
  } else if (!plain) {
    const inner = `\\ln ${Kt}`;
    const right = exactForm(p, q, inner);
    const aq = Math.abs(q);
    const ap = Math.abs(p);
    const Kq = rSub(K, rat(q, 1));
    stages.push({
      id: 'answer',
      label: L('Exact answer', 'תשובה מדויקת'),
      kind: 'choice',
      columns: 2,
      title: L('Solve for x. Which is the exact answer?', 'פתרו עבור x. מהי התשובה המדויקת?'),
      sub: L('Leave ln in the answer. No calculator is needed.', 'השאירו ln בתשובה. לא צריך מחשבון.'),
      show: [downRight],
      options: pickOptions({ id: 'right', tex: `x = ${right}`, v: x }, [
        q !== 0 && { id: 'sign', tex: `x = ${exactForm(p, -q, inner)}`, v: (Lv + q) / p, why: L(`The ${aq} changes sign when it crosses the equals sign${ap === 1 ? '' : `, before you divide by ${txt(p)}`}.`, `ה-${aq} מחליף סימן כשהוא עובר אגף${ap === 1 ? '' : `, לפני שמחלקים ב-${m(txt(p))}`}.`) },
        q !== 0 && Kq[0] > 0 && { id: 'inside', tex: `x = ${exactForm(p, 0, `\\ln\\left(${Kt} ${q > 0 ? '-' : '+'} ${aq}\\right)`)}`, v: Math.log(rValue(Kq)) / p, why: L(`The ${aq} is outside the log. ln ${Ks} ${q > 0 ? MINUS : '+'} ${aq} is not ln(${Ks} ${q > 0 ? MINUS : '+'} ${aq}).`, `ה-${aq} מחוץ ללוג. ${m(`ln ${Ks} ${q > 0 ? MINUS : '+'} ${aq}`)} אינו ${m(`ln(${Ks} ${q > 0 ? MINUS : '+'} ${aq})`)}.`) },
        q !== 0 && ap !== 1 && { id: 'order', tex: `x = ${exactForm(p, 0, inner)} ${q > 0 ? '-' : '+'} ${aq}`, v: Lv / p - q, why: L(`Everything is divided by ${txt(p)}, the ${aq} as well. Undo the ${aq} first, then divide.`, `הכול מחולק ב-${m(txt(p))}, גם ה-${aq}. קודם בטלו את ה-${aq}, ואז חלקו.`) },
        q === 0 && ap !== 1 && { id: 'mult', tex: `x = ${p}${inner}`, v: Lv * p, why: L(`${linText(p, 0)} = ln ${Ks}, so divide by ${txt(p)}. Do not multiply.`, `${m(`${linText(p, 0)} = ln ${Ks}`)}, ולכן חלקו ב-${m(txt(p))}. אל תכפלו.`) },
        q === 0 && p === -1 && { id: 'lost', tex: `x = ${inner}`, v: Lv, why: L(`The line above says ${MINUS}x = ln ${Ks}. That is minus x, so keep the minus sign.`, `בשורה למעלה כתוב ${m(`${MINUS}x = ln ${Ks}`)}. זה מינוס x, אז שמרו על סימן המינוס.`) },
        q === 0 && p === -1 && { id: 'lnNeg', tex: `x = \\ln\\left(-${Kt}\\right)`, v: NaN, why: L('The ln of a negative number does not exist, so the minus sign cannot go inside the log.', 'ln של מספר שלילי לא קיים, ולכן המינוס לא יכול להיכנס לתוך הלוג.') },
        { id: 'raise', tex: `x = ${exactForm(p, q, `e^{${Kt}}`)}`, v: (Math.exp(Kv) - q) / p, why: L(`e^${Ks} is the opposite move. A power of e is undone by ln, so the answer has ln ${Ks} in it.`, `${m(`e^${Ks}`)} הוא הצעד ההפוך. חזקה של e מתבטלת עם ln, ולכן בתשובה יש ${m(`ln ${Ks}`)}.`) },
        { id: 'lg', tex: `x = ${exactForm(p, q, `\\lg ${Kt}`)}`, v: (Math.log10(Kv) - q) / p, why: L('Base e is undone by ln, not by lg.', 'בסיס e מתבטל עם ln, לא עם lg.') },
      ], `${item.id}answer`),
      good: L('Right. That is exact: no rounding anywhere.', 'נכון. זה מדויק: בלי עיגול בשום מקום.'),
      lines: [`x = ${right}`],
    });
    answerLatex = `x = ${right}`;
  } else {
    answerLatex = `x = \\ln ${Kt}`;
  }

  // ---- the reveal
  const checkLines = [];
  const subst = (xv) => {
    const neg = xv.startsWith('-');
    const inner = p === 1 ? (neg && q !== 0 ? `(${xv})` : xv) : p === -1 ? (neg ? `(${xv})` : xv) : `(${xv})`;
    return linTex(p, q, inner);
  };
  const lhsAt = (xv) => rValue(coef) * b ** (p * xv + q) + rValue(add);
  const withPow = (expo) => questionLatex.replace(powT, `${B}^{${expo}}`).replace(/ = [^=]*$/, '');
  if (give === '3sf') {
    const xr = Number(xS);
    checkLines.push({ text: L(`Put x = ${txt(xS)} back in:`, `הציבו ${m(`x = ${txt(xS)}`)}:`), tex: `${withPow(subst(xS))} \\approx ${sfString(lhsAt(xr))}` });
    checkLines.push({ text: L(`That is close to ${numS(rhs, dec)}. It is not exact, because x has been rounded.`, `זה קרוב ל-${m(numS(rhs, dec))}. זה לא מדויק, כי x עוגל.`) });
  } else {
    checkLines.push({ text: L('As a decimal,', 'כמספר עשרוני,'), tex: `x \\approx ${xS}` });
    checkLines.push({ text: L('Put the exact value back in and the left-hand side is', 'הציבו את הערך המדויק, ואגף שמאל הוא'), tex: `${rhsT}\\ \\checkmark` });
  }
  if (!e && plain) {
    const lo = Math.floor(Lv);
    checkLines.push({
      text: L('Sense check:', 'בדיקת היגיון:'),
      tex: `${B}^{${lo}} = ${ratLatex(powInt(base, lo))} < ${Kt} < ${ratLatex(powInt(base, lo + 1))} = ${B}^{${lo + 1}}`,
    });
    checkLines.push({ text: L(`so x is between ${txt(lo)} and ${txt(lo + 1)}.`, `ולכן x בין ${m(txt(lo))} ל-${m(txt(lo + 1))}.`) });
  }

  // ---- what the validator needs to know
  if (!e) {
    const k = ppRatio(ppOfRat(K), ppOfRat(rat(base, 1)));
    if (k !== null) problems.push(`${ratText(K)} is an exact power of ${base} (the power ${ratText(k)}), so this is solved by matching bases and needs no logs`);
  }
  if (give !== '3sf' && !e) problems.push('an exact answer is only asked for with base e');
  return {
    mode: 'logs', kind: 'exp', base, x, L: Lv, plain, needIso, give, questionLatex, stages, answerLatex, checkLines, problems,
    head: L('Solve', 'פתרו'), register: give === '3sf' ? REG['3sf'] : REG.ln, numbers: give === '3sf' ? [x] : [], calc: give === '3sf',
  };
}

/** c·lg a terms as KaTeX: 3\lg 2 - \lg 5. */
function combTex(parts) {
  const out = [];
  for (const [c, a] of parts) {
    if (c === 0) continue;
    const bodyT = `${Math.abs(c) === 1 ? '' : Math.abs(c)}\\lg ${a}`;
    out.push(out.length ? `${c < 0 ? '-' : '+'} ${bodyT}` : `${c < 0 ? '-' : ''}${bodyT}`);
  }
  return out.length ? out.join(' ') : '0';
}
const combText = (parts) => {
  const out = [];
  for (const [c, a] of parts) {
    if (c === 0) continue;
    const bodyS = `${Math.abs(c) === 1 ? '' : `${Math.abs(c)} `}lg ${a}`;
    out.push(out.length ? `${c < 0 ? MINUS : '+'} ${bodyS}` : `${c < 0 ? MINUS : ''}${bodyS}`);
  }
  return out.length ? out.join(' ') : '0';
};

function exp2Model(item, lang) {
  const { he, L, m } = speaker(lang);
  const REG = registers(L);
  const a = item.left.base;
  const c = item.right.base;
  const [p, q] = item.left.power;
  const [r, s] = item.right.power;
  const la = Math.log10(a);
  const lc = Math.log10(c);
  const D = p * la - r * lc;
  const N = s * lc - q * la;
  const x = N / D;
  const problems = [];
  const linA = linTex(p, q);
  const linC = linTex(r, s);
  const powA = `${a}^{${linA}}`;
  const powC = `${c}^{${linC}}`;
  const wrapA = p === 1 && q === 0 ? 'x' : `(${linA})`;
  const wrapC = r === 1 && s === 0 ? 'x' : `(${linC})`;
  const questionLatex = `${powA} = ${powC}`;
  const powAS = q === 0 && p === 1 ? `${a}^x` : `${a}^(${linText(p, q)})`;
  const powCS = s === 0 && r === 1 ? `${c}^x` : `${c}^(${linText(r, s)})`;
  const stages = [];

  stages.push(moveStage(L, {
    lg: { ok: true },
    ln: { ok: true },
    isolate: { why: L(`Each side is already a single power: ${powAS} and ${powCS}. Now bring both powers down.`, `כל אגף כבר חזקה אחת: ${m(powAS)} ו-${m(powCS)}. עכשיו הורידו את שתי החזקות.`) },
    exp: { why: L('e to the power of each side buries x deeper. A log brings a power down, and it works on both sides at once.', 'e בחזקת כל אגף קובר את x עמוק יותר. לוג מוריד חזקה, והוא עובד על שני האגפים יחד.') },
  }, (id) => (id === 'ln'
    ? L('Right. Any log works here, and ln gives the same x as lg. The working here uses lg.', 'נכון. כל לוג עובד כאן, ו-ln נותן את אותו x כמו lg. הדרך כאן משתמשת ב-lg.')
    : L(`Right. ${a} and ${c} are not powers of the same number, so the bases cannot be matched. Take logs of both sides.`, `נכון. ${a} ו-${c} אינם חזקות של אותו מספר, ולכן אי אפשר להשוות בסיסים. הפעילו לוג על שני האגפים.`)),
  [`\\lg ${powA} = \\lg ${powC}`], L('The unknown is in a power on BOTH sides, and the bases are different.', 'הנעלם נמצא בחזקה בשני האגפים, והבסיסים שונים.')));

  const downRight = `${wrapA}\\lg ${a} = ${wrapC}\\lg ${c}`;
  stages.push({
    id: 'down',
    label: L('Powers down', 'הורדת החזקות'),
    kind: 'choice',
    columns: 1,
    title: L('Bring both powers down.', 'הורידו את שתי החזקות.'),
    sub: L('Which line is right?', 'איזו שורה נכונה?'),
    show: [`\\lg ${powA} = \\lg ${powC}`],
    options: pickOptions({ id: 'right', tex: downRight }, [
      (q !== 0 || s !== 0) && { id: 'noBracket', tex: `${linA}\\,\\lg ${a} = ${linC}\\,\\lg ${c}`, why: L('Each WHOLE power comes down in front of its log, so each one needs its bracket.', 'כל חזקה יורדת בשלמותה לפני הלוג שלה, ולכן כל אחת צריכה סוגריים.') },
      { id: 'crossed', tex: `${wrapA}\\lg ${c} = ${wrapC}\\lg ${a}`, why: L(`Each power comes down in front of its OWN log: ${linText(p, q)} belongs with lg ${a}, and ${linText(r, s)} with lg ${c}.`, `כל חזקה יורדת לפני הלוג שלה: ${m(linText(p, q))} שייך ל-${m(`lg ${a}`)}, ו-${m(linText(r, s))} ל-${m(`lg ${c}`)}.`) },
      { id: 'dropLog', tex: `${wrapA} \\times ${a} = ${wrapC} \\times ${c}`, why: L('The logs have disappeared. The power law keeps them: each power comes down in front of the log of its base.', 'הלוגים נעלמו. חוק החזקה משאיר אותם: כל חזקה יורדת לפני הלוג של הבסיס שלה.') },
    ], `${item.id}down`),
    good: L('Right: each power comes down in front of the log of its own base.', 'נכון: כל חזקה יורדת לפני הלוג של הבסיס שלה.'),
    lines: [downRight],
  });

  const leftC = [[p, a], [-r, c]];
  const rightC = [[s, c], [-q, a]];
  const collectRight = `x\\left(${combTex(leftC)}\\right) = ${combTex(rightC)}`;
  const side = (pp, qq, bb) => {
    const xt = `${pp === 1 ? '' : pp === -1 ? '-' : pp}x\\lg ${bb}`;
    if (qq === 0) return xt;
    return `${xt} ${qq < 0 ? '-' : '+'} ${Math.abs(qq) === 1 ? '' : Math.abs(qq)}\\lg ${bb}`;
  };
  const [fp, fq, fb] = q !== 0 ? [p, q, a] : [r, s, c];
  const sideText = (pp, qq, bb) => {
    const xt = `${pp === 1 ? '' : pp === -1 ? MINUS : txt(pp)}x lg ${bb}`;
    return qq === 0 ? xt : `${xt} ${qq < 0 ? MINUS : '+'} ${Math.abs(qq) === 1 ? '' : `${Math.abs(qq)} `}lg ${bb}`;
  };
  const noExpandWhy = L(`Multiplying out (${linText(fp, fq)}) lg ${fb} gives ${sideText(fp, fq, fb)}: the ${Math.abs(fq)} is multiplied by lg ${fb} as well.`, `פתיחת ${m(`(${linText(fp, fq)}) lg ${fb}`)} נותנת ${m(sideText(fp, fq, fb))}: גם ה-${Math.abs(fq)} מוכפל ב-${m(`lg ${fb}`)}.`);
  const rx = txt(`${r === 1 ? '' : r === -1 ? '-' : r}x`);
  const signLeftWhy = L(`${rx} lg ${c} changes sign when it crosses to the left-hand side.`, `${m(`${rx} lg ${c}`)} מחליף סימן כשהוא עובר לאגף שמאל.`);
  const signRight = q !== 0
    ? { id: 'signRight', tex: `x\\left(${combTex(leftC)}\\right) = ${combTex([[s, c], [q, a]])}`, v: (s * lc + q * la) / D, why: L(`${combText([[q, a]])} changes sign when it crosses to the right-hand side.`, `${m(combText([[q, a]]))} מחליף סימן כשהוא עובר לאגף ימין.`) }
    : { id: 'signRight', tex: `x\\left(${combTex(leftC)}\\right) = ${combTex([[-s, c]])}`, v: -N / D, why: L(`${combText([[s, c]])} was already on the right-hand side, so it keeps its sign.`, `${m(combText([[s, c]]))} כבר היה באגף ימין, ולכן הוא שומר על הסימן שלו.`) };
  const collectWrong = [
    { id: 'noExpand', tex: `x\\left(${combTex(leftC)}\\right) = ${s - q}`, v: (s - q) / D, why: noExpandWhy },
    { id: 'signLeft', tex: `x\\left(${combTex([[p, a], [r, c]])}\\right) = ${combTex(rightC)}`, v: N / (p * la + r * lc), why: signLeftWhy },
    signRight,
  ];
  stages.push({
    id: 'collect',
    label: L('Collect x', 'כינוס x'),
    kind: 'choice',
    columns: 1,
    title: L('Multiply out both brackets, then collect the x terms on the left.', 'פתחו את שני הסוגריים, ואז כנסו את איברי x באגף שמאל.'),
    sub: L('Which line is right?', 'איזו שורה נכונה?'),
    show: [downRight],
    options: pickOptions({ id: 'right', tex: collectRight, v: x }, collectWrong, `${item.id}collect`),
    good: L('Right. x is now a factor of the left-hand side, so one division finishes it.', 'נכון. עכשיו x הוא גורם באגף שמאל, וחילוק אחד מסיים.'),
    lines: [`${side(p, q, a)} = ${side(r, s, c)}`, collectRight],
  });

  const fracT = `\\dfrac{${combTex(rightC)}}{${combTex(leftC)}}`;
  const xS = sfString(x);
  stages.push({
    id: 'answer',
    label: L('Work it out', 'חישוב'),
    kind: 'typed',
    title: L('Divide, and work it out on your calculator.', 'חלקו, וחשבו במחשבון.'),
    sub: L('Put brackets round the top and round the bottom. Give x correct to 3 significant figures.', 'שימו סוגריים סביב המונה וסביב המכנה. תנו את x ב-3 ספרות משמעותיות.'),
    show: [collectRight],
    rows: [[{ tex: `x = ${fracT} =` }, { box: 'x', width: 'w-28' }]],
    fill: { x: xS },
    judge(vals) {
      const res = judgeSf(vals.x, x, {
        alts: [
          { v: D / N, why: L('Upside down. The side without x goes on top.', 'הפוך. האגף בלי x הולך למונה.') },
          ...collectWrong.map((o) => ({ v: o.v, why: o.why })),
        ],
        generic: L(`Key in (${combText(rightC)}) ÷ (${combText(leftC)}), with both brackets.`, `הקלידו ${m(`(${combText(rightC)}) ÷ (${combText(leftC)})`)}, עם שני הסוגריים.`),
        lang,
      });
      if (res.invalid) return res;
      return { ...res, marks: { x: !!res.ok } };
    },
    good: L(`Right: x = ${txt(xS)}, correct to 3 significant figures.`, `נכון: ${m(`x = ${txt(xS)}`)}, ב-3 ספרות משמעותיות.`),
    lines: [`x = ${fracT} = ${xS}${sfTag(he)}`],
  });

  const xr = Number(xS);
  const at = (pp, qq) => {
    const inner = pp === 1 ? (xS.startsWith('-') && qq !== 0 ? `(${xS})` : xS) : pp === -1 ? (xS.startsWith('-') ? `(${xS})` : xS) : `(${xS})`;
    return linTex(pp, qq, inner);
  };
  const checkLines = [
    { text: L(`Put x = ${txt(xS)} into each side:`, `הציבו ${m(`x = ${txt(xS)}`)} בכל אגף:`), tex: `${a}^{${at(p, q)}} \\approx ${sfString(a ** (p * xr + q))},\\quad ${c}^{${at(r, s)}} \\approx ${sfString(c ** (r * xr + s))}` },
    { text: L('The two sides agree to about 3 figures. They are not exactly equal, because x has been rounded.', 'שני האגפים מסכימים בערך ב-3 ספרות. הם לא שווים בדיוק, כי x עוגל.') },
  ];
  if (Math.abs(D) < 1e-9) problems.push('the x terms cancel, so there is nothing to solve');
  if (a === c) problems.push('the two bases are the same, so the powers can simply be set equal');
  if (q === 0 && s === 0) problems.push('both powers are multiples of x, so the only solution is x = 0');
  if (ppRatio(ppOfRat(rat(a, 1)), ppOfRat(rat(c, 1))) !== null) problems.push(`${a} and ${c} are powers of the same number, so this is solved by matching bases and needs no logs`);
  return {
    mode: 'logs', kind: 'exp2', x, give: '3sf', questionLatex, stages, answerLatex: `x = ${xS}`, checkLines, problems,
    head: L('Solve', 'פתרו'), register: REG['3sf'], numbers: [x], calc: true,
  };
}

function lnLogsModel(item, lang) {
  const S = speaker(lang);
  const { he, L, m } = S;
  const H = hints(L);
  const REG = registers(L);
  const [p, q] = item.arg;
  const coef = R(item.coef ?? 1);
  const k = R(item.rhs);
  const give = item.give || '3sf';
  const K = rDiv(k, coef);
  const Kv = rValue(K);
  const V = Math.exp(Kv);
  const x = (V - q) / p;
  const plain = p === 1 && q === 0;
  const needIso = !rIsOne(coef);
  const arg = linTex(p, q);
  const argS = linText(p, q);
  const lnT = plain ? '\\ln x' : `\\ln(${arg})`;
  const lnS = plain ? 'ln x' : `ln(${argS})`;
  const Kt = numTex(K, true);
  const Ks = numS(K, true);
  const coefT = rIsOne(coef) ? '' : ratLatex(coef);
  const questionLatex = `${coefT}${lnT} = ${numTex(k, true)}`;
  const coefS = ratText(coef);
  const problems = [];
  const stages = [];
  const again = L('There is already a log on the left. Taking another log of it does not undo it.', 'כבר יש לוג באגף שמאל. לוג נוסף לא מבטל אותו.');

  if (needIso) {
    stages.push(moveStage(L, {
      isolate: { ok: true },
      exp: { nudge: true, why: L(`That can be made to work, but it turns the ${coefS} into a power and makes more to do. Divide by ${coefS} first and get ${lnS} on its own.`, `אפשר, אבל זה הופך את ה-${m(coefS)} לחזקה ומוסיף עבודה. קודם חלקו ב-${m(coefS)} ובודדו את ${m(lnS)}.`) },
      lg: { why: again },
      ln: { why: again },
    }, L(`Right. Divide by ${coefS} so that ${lnS} is on its own.`, `נכון. חלקו ב-${m(coefS)} כדי לבודד את ${m(lnS)}.`), [], L('The unknown is inside a log, and the log is not on its own.', 'הנעלם נמצא בתוך לוג, והלוג לא לבד.')));
    stages.push({
      id: 'isolate',
      label: L('Isolate', 'בידוד'),
      kind: 'typed',
      title: L(`Get ${lnS} on its own.`, `בודדו את ${m(lnS)}.`),
      sub: L('A decimal or a fraction such as 5/2 is fine.', 'אפשר מספר עשרוני או שבר כמו 5/2.'),
      show: [questionLatex],
      rows: [[{ tex: `${lnT} =` }, { box: 'K' }]],
      fill: { K: typedForm(K, true) },
      judge(vals) {
        const v = parseRational(vals.K);
        if (!v) return { ok: false, invalid: true, why: H.value };
        if (rEq(v, K)) return { ok: true, marks: { K: true } };
        let why = L(`Divide both sides by ${coefS}.`, `חלקו את שני האגפים ב-${m(coefS)}.`);
        if (rEq(v, rMul(k, coef))) why = L(`Divide by ${coefS}, do not multiply: ${numS(k, true)} ÷ ${coefS} = ${Ks}.`, `חלקו ב-${m(coefS)}, אל תכפלו: ${m(`${numS(k, true)} ÷ ${coefS} = ${Ks}`)}.`);
        else if (rEq(v, k)) why = L(`That is still ${coefS} ${lnS}. Divide both sides by ${coefS}.`, `זה עדיין ${m(`${coefS} ${lnS}`)}. חלקו את שני האגפים ב-${m(coefS)}.`);
        return { ok: false, marks: { K: false }, why };
      },
      good: L(`Right: ${lnS} = ${Ks}. Now the log is on its own.`, `נכון: ${m(`${lnS} = ${Ks}`)}. עכשיו הלוג לבד.`),
      lines: [`${lnT} = ${Kt}`],
    });
  } else {
    const inv = L('There is already a log on the left. To undo ln, use its inverse: make each side a power of e.', 'כבר יש לוג באגף שמאל. כדי לבטל ln משתמשים בהופכי שלו: הופכים כל אגף לחזקה של e.');
    stages.push(moveStage(L, {
      exp: { ok: true },
      isolate: { why: L(`${lnS} is already on its own. Now undo the log.`, `${m(lnS)} כבר לבד. עכשיו בטלו את הלוג.`) },
      lg: { why: inv },
      ln: { why: inv },
    }, L(`Right. e to the power is the inverse of ln, so e^(${lnS}) is just ${argS}.`, `נכון. e בחזקה הוא ההופכי של ln, ולכן ${m(`e^(${lnS})`)} הוא פשוט ${m(argS)}.`), [`e^{${lnT}} = e^{${Kt}}`], L('The unknown is inside a log.', 'הנעלם נמצא בתוך לוג.')));
  }

  const undoRight = `${arg} = e^{${Kt}}`;
  stages.push({
    id: 'undo',
    label: L('Undo the log', 'ביטול הלוג'),
    kind: 'choice',
    columns: 2,
    title: needIso ? L('Now make each side a power of e.', 'עכשיו הפכו כל אגף לחזקה של e.') : L('e and ln undo each other.', 'e ו-ln מבטלים זה את זה.'),
    sub: L('Which line is right?', 'איזו שורה נכונה?'),
    show: [needIso ? `${lnT} = ${Kt}` : `e^{${lnT}} = e^{${Kt}}`],
    options: pickOptions({ id: 'right', tex: undoRight }, [
      Kv > 0 && { id: 'lnAgain', tex: `${arg} = \\ln ${Kt}`, why: L('That takes a log again. ln is undone by its inverse, e to the power.', 'זה מפעיל לוג שוב. את ln מבטל ההופכי שלו, e בחזקה.') },
      Kv < 0 && { id: 'negPow', tex: `${arg} = -e^{${numTex(rAbs(K), true)}}`, why: L(`A negative power is not a negative number. e^(${Ks}) is small, but it is positive.`, `חזקה שלילית אינה מספר שלילי. ${m(`e^(${Ks})`)} קטן, אבל חיובי.`) },
      { id: 'ten', tex: `${arg} = 10^{${Kt}}`, why: L('10 to the power undoes lg. ln is the log to base e, so it is undone by e to the power.', '10 בחזקה מבטל את lg. ln הוא לוג בבסיס e, ולכן מבטל אותו e בחזקה.') },
      { id: 'times', tex: `${arg} = ${Kt}e`, why: L(`e^${Ks} means e to the POWER ${Ks}. It is not ${Ks} × e.`, `${m(`e^${Ks}`)} פירושו e בחזקת ${m(Ks)}. זה לא ${m(`${Ks} × e`)}.`) },
    ], `${item.id}undo`),
    good: plain && give !== '3sf' ? L(`Right, and that is the exact answer: x = e^${Ks}.`, `נכון, וזו התשובה המדויקת: ${m(`x = e^${Ks}`)}.`) : L('Right: e^(ln a) = a.', `נכון: ${m('e^(ln a) = a')}.`),
    lines: needIso ? [`e^{${lnT}} = e^{${Kt}}`, undoRight] : [undoRight],
  });

  const ekey = L(`Key in e^${Ks} with the eˣ key.`, `הקלידו ${m(`e^${Ks}`)} עם מקש ${m('eˣ')}.`);
  const valueAlts = [
    { v: Kv > 0 ? Math.log(Kv) : NaN, why: L(`That is ln ${Ks}. You want e^${Ks}: use the eˣ key.`, `זה ${m(`ln ${Ks}`)}. אתם צריכים ${m(`e^${Ks}`)}: השתמשו במקש ${m('eˣ')}.`) },
    { v: 10 ** Kv, why: L(`That is 10^${Ks}. The base here is e, not 10.`, `זה ${m(`10^${Ks}`)}. הבסיס כאן הוא e, לא 10.`) },
    { v: Kv * Math.E, why: L(`That is ${Ks} × e. e^${Ks} is e to the POWER ${Ks}.`, `זה ${m(`${Ks} × e`)}. ${m(`e^${Ks}`)} הוא e בחזקת ${m(Ks)}.`) },
  ];
  const V5 = V.toPrecision(5);
  const xS = sfString(x);
  let answerLatex;
  if (give === '3sf') {
    const rows = plain
      ? [[{ tex: `x = e^{${Kt}} =` }, { box: 'x', width: 'w-28' }]]
      : [[{ tex: `${arg} = e^{${Kt}} =` }, { box: 'L', width: 'w-28' }], [{ tex: 'x =' }, { box: 'x', width: 'w-28' }]];
    const xAlts = plain ? valueAlts : linearAlts(S, p, q, V, txt(V5), argS);
    stages.push({
      id: 'answer',
      label: L('Work it out', 'חישוב'),
      kind: 'typed',
      title: plain ? L('Work it out on your calculator.', 'חשבו במחשבון.') : L('Work out the right-hand side, then solve for x.', 'חשבו את אגף ימין, ואז פתרו עבור x.'),
      sub: plain ? L('Give x correct to 3 significant figures.', 'תנו את x ב-3 ספרות משמעותיות.') : L('Keep at least 4 significant figures in the first box. Give x correct to 3 significant figures.', 'בתיבה הראשונה השאירו לפחות 4 ספרות משמעותיות. את x תנו ב-3 ספרות משמעותיות.'),
      show: [undoRight],
      rows,
      fill: plain ? { x: xS } : { L: V5, x: xS },
      judge(vals) {
        const marks = {};
        if (!plain) {
          const a = judgeWorking(vals.L, V, { alts: valueAlts, generic: ekey, lang });
          if (a.invalid) return a;
          marks.L = a.ok;
          if (!a.ok) { const bx = judgeSf(vals.x, x, { lang }); marks.x = cleanNum(vals.x) ? !!bx.ok : undefined; return { ...a, marks }; }
        }
        const res = judgeSf(vals.x, x, { alts: xAlts, generic: plain ? ekey : L(`Solve ${argS} = ${txt(V5)} for x.`, `פתרו את ${m(`${argS} = ${txt(V5)}`)} עבור x.`), lang });
        if (res.invalid) return res;
        marks.x = !!res.ok;
        return { ...res, marks };
      },
      good: L(`Right: x = ${txt(xS)}, correct to 3 significant figures.`, `נכון: ${m(`x = ${txt(xS)}`)}, ב-3 ספרות משמעותיות.`),
      lines: plain
        ? [`x = ${xS}${sfTag(he)}`]
        : [`${arg} = e^{${Kt}} = ${V5}`, `x = ${xS}${sfTag(he)}`],
    });
    answerLatex = `x = ${xS}`;
  } else if (!plain) {
    const inner = `e^{${Kt}}`;
    const right = exactForm(p, q, inner);
    const aq = Math.abs(q);
    const ap = Math.abs(p);
    stages.push({
      id: 'answer',
      label: L('Exact answer', 'תשובה מדויקת'),
      kind: 'choice',
      columns: 2,
      title: L('Solve for x. Which is the exact answer?', 'פתרו עבור x. מהי התשובה המדויקת?'),
      sub: L('Leave e in the answer. No calculator is needed.', 'השאירו e בתשובה. לא צריך מחשבון.'),
      show: [undoRight],
      options: pickOptions({ id: 'right', tex: `x = ${right}`, v: x }, [
        q !== 0 && { id: 'sign', tex: `x = ${exactForm(p, -q, inner)}`, v: (V + q) / p, why: L(`The ${aq} changes sign when it crosses the equals sign${ap === 1 ? '' : `, before you divide by ${txt(p)}`}.`, `ה-${aq} מחליף סימן כשהוא עובר אגף${ap === 1 ? '' : `, לפני שמחלקים ב-${m(txt(p))}`}.`) },
        q !== 0 && { id: 'inside', tex: `x = ${exactForm(p, 0, `e^{${numTex(rSub(K, rat(q, 1)), true)}}`)}`, v: Math.exp(Kv - q) / p, why: L(`The ${aq} is not part of the power. e^${Ks} ${q > 0 ? MINUS : '+'} ${aq} is not e^(${Ks} ${q > 0 ? MINUS : '+'} ${aq}).`, `ה-${aq} אינו חלק מהחזקה. ${m(`e^${Ks} ${q > 0 ? MINUS : '+'} ${aq}`)} אינו ${m(`e^(${Ks} ${q > 0 ? MINUS : '+'} ${aq})`)}.`) },
        q !== 0 && ap !== 1 && { id: 'order', tex: `x = ${exactForm(p, 0, inner)} ${q > 0 ? '-' : '+'} ${aq}`, v: V / p - q, why: L(`Everything is divided by ${txt(p)}, the ${aq} as well. Undo the ${aq} first, then divide.`, `הכול מחולק ב-${m(txt(p))}, גם ה-${aq}. קודם בטלו את ה-${aq}, ואז חלקו.`) },
        Kv > 0 && { id: 'lnForm', tex: `x = ${exactForm(p, q, `\\ln ${Kt}`)}`, v: (Math.log(Kv) - q) / p, why: L(`That takes a log again. ln is undone by e to the power, so the answer has e^${Ks} in it.`, `זה מפעיל לוג שוב. את ln מבטל e בחזקה, ולכן בתשובה יש ${m(`e^${Ks}`)}.`) },
        { id: 'times', tex: `x = ${exactForm(p, q, `${Kt}e`)}`, v: (Kv * Math.E - q) / p, why: L(`e^${Ks} is e to the POWER ${Ks}. It is not ${Ks} × e.`, `${m(`e^${Ks}`)} הוא e בחזקת ${m(Ks)}. זה לא ${m(`${Ks} × e`)}.`) },
      ], `${item.id}answer`),
      good: L('Right. That is exact: no rounding anywhere.', 'נכון. זה מדויק: בלי עיגול בשום מקום.'),
      lines: [`x = ${right}`],
    });
    answerLatex = `x = ${right}`;
  } else {
    answerLatex = `x = e^{${Kt}}`;
  }

  const checkLines = [];
  if (give === '3sf') {
    const xr = Number(xS);
    const inner = p === 1 ? (xS.startsWith('-') && q !== 0 ? `(${xS})` : xS) : `(${xS})`;
    checkLines.push({ text: L(`Put x = ${txt(xS)} back in:`, `הציבו ${m(`x = ${txt(xS)}`)}:`), tex: `${coefT}\\ln(${linTex(p, q, inner)}) \\approx ${sfString(rValue(coef) * Math.log(p * xr + q))}` });
    checkLines.push({ text: L(`That is close to ${numS(k, true)}. It is not exact, because x has been rounded.`, `זה קרוב ל-${m(numS(k, true))}. זה לא מדויק, כי x עוגל.`) });
  } else {
    checkLines.push({ text: L('As a decimal,', 'כמספר עשרוני,'), tex: `x \\approx ${xS}` });
  }
  checkLines.push({ text: L(`${argS} comes out as ${sfS(V)}, which is positive, so the log exists.`, `${m(argS)} יוצא ${m(sfS(V))}, מספר חיובי, ולכן הלוג קיים.`) });
  if (V > 1e6) problems.push('e to that power is too big to work with');
  return {
    mode: 'logs', kind: 'ln', x, L: V, plain, needIso, give, questionLatex, stages, answerLatex, checkLines, problems,
    head: L('Solve', 'פתרו'), register: give === '3sf' ? REG['3sf'] : REG.exact, numbers: give === '3sf' ? [x] : [], calc: give === '3sf',
  };
}

export function logsModel(item, lang = 'en') {
  if (item.kind === 'exp') return expLogsModel(item, lang);
  if (item.kind === 'exp2') return exp2Model(item, lang);
  if (item.kind === 'ln') return lnLogsModel(item, lang);
  throw new Error(`unknown kind "${item.kind}"`);
}

// =================================================================== HIDDEN QUADRATIC

/** One monomial f·y^deg as KaTeX, without its sign. */
function monoTex(f, deg) {
  const a = rAbs(f);
  if (deg === 0) return ratLatex(a);
  if (deg === -1) return `\\dfrac{${ratLatex(a)}}{y}`;
  const c = rIsOne(a) ? '' : ratLatex(a);
  return `${c}y${deg === 1 ? '' : `^{${deg}}`}`;
}
/** A list of signed pieces `[sign, tex]` joined into one side of an equation. */
function joinSigned(pieces) {
  if (!pieces.length) return '0';
  return pieces.map(([sign, t], i) => (i === 0 ? `${sign < 0 ? '-' : ''}${t}` : `${sign < 0 ? '-' : '+'} ${t}`)).join(' ');
}

export function quadModel(item, lang = 'en') {
  const { he, L, m } = speaker(lang);
  const H = hints(L);
  const REG = registers(L);
  const base = item.base;
  const e = isE(base);
  const b = baseNum(base);
  const B = baseTex(base);
  const problems = [];

  /** An authored term → everything known about it. */
  const parse = (t) => {
    if (!Array.isArray(t)) { const c = R(t); return { c, isConst: true, deg: 0, f: c }; }
    const [cRaw, mm, k = 0, big] = t;
    const c = R(cRaw);
    let j = 1;
    if (big !== undefined && big !== base) {
      j = [2, 3].find((n) => !e && base ** n === big);
      if (!j) throw new Error(`${big} is not the square or the cube of the base ${base}`);
    }
    if (e && k !== 0) throw new Error('a power of e with a shift has an irrational coefficient: keep the shift at 0');
    const f = e ? c : rMul(c, powInt(base, j * k));
    const printed = big !== undefined && big !== base ? `${big}` : B;
    const P = `${printed}^{${linTex(mm, k)}}`;
    const PS = mm === 1 && k === 0 ? `${printed}^x` : `${printed}^(${linText(mm, k)})`;
    return { c, m: mm, k, j, big: j > 1 ? big : null, deg: j * mm, f, P, PS, shift: j * k, isConst: false };
  };
  const lhs = (item.lhs || []).map(parse);
  const rhs = (item.rhs || []).map(parse);
  const all = [...lhs, ...rhs];

  // ---- printing
  const termPiece = (t) => {
    if (t.isConst) return [rSign(t.c), ratLatex(rAbs(t.c))];
    const a = rAbs(t.c);
    if (rIsOne(a)) return [rSign(t.c), t.P];
    return [rSign(t.c), e ? `${ratLatex(a)}${t.P}` : `${ratLatex(a)}\\left(${t.P}\\right)`];
  };
  const sideTex = (side) => joinSigned(side.filter((t) => t.c[0] !== 0 || side.length === 1).map(termPiece));
  const questionLatex = `${sideTex(lhs)} = ${sideTex(rhs)}`;
  const ySide = (side) => joinSigned(side.filter((t) => t.c[0] !== 0 || side.length === 1).map((t) => [rSign(t.f), monoTex(t.f, t.deg)]));
  const yEquation = `${ySide(lhs)} = ${ySide(rhs)}`;

  /** How one power turns into y. A power with −x is a number over B^x: 2^(3 − x) = 8/y. */
  const hintOf = (t) => {
    if (t.deg === -1) {
      if (t.k === 0) return `${t.P} = \\dfrac{1}{${B}^{x}} = \\dfrac{1}{y}`;
      return `${t.P} = \\dfrac{${B}^{${t.k}}}{${B}^{x}} = \\dfrac{${ratLatex(powInt(base, t.k))}}{y}`;
    }
    const yd = t.deg === 1 ? 'y' : `y^{${t.deg}}`;
    const plainPow = `${t.big || B}^{${linTex(t.m, 0)}}`;
    if (t.k !== 0) {
      const num = powInt(t.big || base, t.k);
      const lead = `${plainPow} \\times ${t.big || B}^{${t.k}}`;
      return `${t.P} = ${lead} = ${rIsOne(num) ? '' : ratLatex(num)}${yd}`;
    }
    if (t.big) return `${t.P} = \\left(${B}^{${t.j}}\\right)^{x} = \\left(${B}^{x}\\right)^{${t.j}} = ${yd}`;
    if (t.deg === 1) return `${t.P} = y`;
    return `${t.P} = \\left(${B}^{x}\\right)^{${t.deg}} = ${yd}`;
  };
  /** The same, in plain type, for a message. */
  const hintText = (t) => {
    if (t.deg === -1) return t.k === 0 ? `${t.PS} = 1/${B}^x = 1/y` : `${t.PS} = ${B}^${t.k}/${B}^x = ${ratText(powInt(base, t.k))}/y`;
    const yd = t.deg === 1 ? 'y' : t.deg === 2 ? 'y²' : 'y³';
    const printed = t.big || B;
    if (t.k !== 0) {
      const num = powInt(t.big || base, t.k);
      const plainPow = `${printed}^${t.m === 1 ? 'x' : `(${t.m}x)`}`;
      return `${t.PS} = ${plainPow} × ${printed}^${t.k < 0 ? `(${txt(t.k)})` : t.k} = ${rIsOne(num) ? '' : ratText(num)}${yd}`;
    }
    if (t.big) return `${t.PS} = (${B}^${t.j})^x = (${B}^x)^${t.j} = ${yd}`;
    if (t.deg === 1) return `${t.PS} = y`;
    return `${t.PS} = (${B}^x)^${t.deg} = ${yd}`;
  };
  const powers = all.filter((t) => !t.isConst);
  const seen = new Set();
  const stageHints = powers.filter((t) => (seen.has(t.P) ? false : seen.add(t.P))).map(hintOf);

  // ---- collect: everything on the left
  const collect = (terms, shiftBy, rule = (t) => ({ deg: t.deg, f: t.f })) => {
    const poly = {};
    for (const [t, sign] of terms) {
      const { deg, f } = rule(t);
      const d = deg + (typeof shiftBy === 'function' ? shiftBy(t) : shiftBy);
      poly[d] = rAdd(poly[d] || ZERO, sign < 0 ? rNeg(f) : f);
    }
    return poly;
  };
  const signed = [...lhs.map((t) => [t, 1]), ...rhs.map((t) => [t, -1])];
  const negTerm = powers.find((t) => t.deg === -1);
  const hasNeg = !!negTerm;
  const shiftAll = hasNeg ? 1 : 0;
  const poly = collect(signed, shiftAll);
  for (const d of Object.keys(poly)) if (![0, 1, 2].includes(Number(d)) && poly[d][0] !== 0) problems.push(`a term of degree ${d} in y is left, so this is not a quadratic`);
  /** {2, 1, 0} → whole numbers with a positive leading coefficient, not divided down. */
  const integerise = (pl) => {
    const raw = [pl[2] || ZERO, pl[1] || ZERO, pl[0] || ZERO];
    const Lc = raw.reduce((acc, r0) => lcm(acc, r0[1]), 1);
    let ints = raw.map((r0) => (r0[0] * Lc) / r0[1]);
    const lead = ints.find((n) => n !== 0) || 1;
    if (lead < 0) ints = ints.map((n) => -n);
    return ints.map((n) => n + 0);
  };
  const [A, Bq, C] = integerise(poly);
  const linear = A === 0;
  if (linear && Bq === 0) problems.push('every term in y cancels, so there is nothing to solve');
  const proportional = (u, w) => {
    const i = w.findIndex((n) => n !== 0);
    if (i === -1 || u[i][0] === 0) return false;
    return u.every((uk, k2) => rEq(rMul(uk, rat(w[i], 1)), rMul(u[i], rat(w[k2], 1))));
  };

  // ---- roots
  let roots = [];
  if (linear && Bq !== 0) roots = [rat(-C, Bq)];
  else if (!linear) {
    const disc = Bq * Bq - 4 * A * C;
    const sq = Math.round(Math.sqrt(Math.max(disc, 0)));
    if (disc < 0 || sq * sq !== disc) problems.push(`the quadratic ${A}y² + ${Bq}y + ${C} = 0 has no rational roots, so its answers cannot be typed exactly`);
    else {
      roots = [rat(-Bq - sq, 2 * A), rat(-Bq + sq, 2 * A)];
      if (rEq(roots[0], roots[1])) problems.push('the quadratic has a repeated root: pick numbers that give two different values of y');
    }
  }
  const cand = roots.map((r, i) => {
    const keep = r[0] > 0;
    let exact = null;
    let xv = null;
    if (keep) {
      if (e) exact = rIsOne(r) ? ZERO : null;
      else exact = ppRatio(ppOfRat(r), ppOfRat(rat(base, 1)));
      xv = exact ? rValue(exact) : Math.log(rValue(r)) / Math.log(b);
    }
    return { key: `r${i + 1}`, xKey: `x${i + 1}`, r, keep, exact, x: xv, rT: ratLatex(r), rS: ratText(r) };
  });
  const kept = cand.filter((c0) => c0.keep);
  const give = e ? (item.give || '3sf') : 'mixed';

  // ---- stages
  const stages = [];
  const subLine = { text: L('Let', 'נציב'), tex: `y = ${B}^{x}` };
  const shifted = powers.find((t) => t.k !== 0 && t.deg !== -1);
  const bigTerm = powers.find((t) => t.big);
  const sqTerm = powers.find((t) => t.deg === 2 && !t.big);
  if (!item.given) {
    const wrong = [
      hasNeg && { id: 'neg', tex: `y = ${B}^{-x}`, nudge: true, why: L(`That works too, because then ${B}^x = 1/y. The usual choice is y = ${B}^x, and the working here uses it. Choose that one.`, `גם זה עובד, כי אז ${m(`${B}^x = 1/y`)}. הבחירה הרגילה היא ${m(`y = ${B}^x`)}, והדרך כאן משתמשת בה. בחרו אותה.`) },
      bigTerm && { id: 'big', tex: `y = ${bigTerm.big}^{x}`, why: L(`Then ${B}^x would be the square root of y, and the equation would not turn into a quadratic. Choose the SMALLER base: ${bigTerm.big}^x = (${B}^x)² = y².`, `אז ${m(`${B}^x`)} יהיה השורש של y, והמשוואה לא תהפוך לריבועית. בחרו את הבסיס הקטן: ${m(`${bigTerm.big}^x = (${B}^x)² = y²`)}.`) },
      !bigTerm && sqTerm && { id: 'big', tex: `y = ${B}^{2x}`, why: L(`Then ${B}^x would be the square root of y. Let y be the simple power ${B}^x, so that ${B}^(2x) = y².`, `אז ${m(`${B}^x`)} יהיה השורש של y. בחרו ב-y את החזקה הפשוטה ${m(`${B}^x`)}, כך ש-${m(`${B}^(2x) = y²`)}.`) },
      shifted && { id: 'shifted', tex: `y = ${shifted.P}`, nudge: true, why: L(`That can be made to work, but then every other power needs adjusting. It is simpler to split the shift off, ${hintText(shifted)}, and let y = ${B}^x. Choose that one.`, `אפשר, אבל אז צריך לתקן כל חזקה אחרת. פשוט יותר לפרק: ${m(hintText(shifted))}, ולהציב ${m(`y = ${B}^x`)}. בחרו אותה.`) },
      { id: 'xsq', tex: 'y = x^{2}', why: L(`There is no x² here: x is up in the power. The thing that repeats is ${B}^x.`, `אין כאן ${m('x²')}: x נמצא בחזקה. מה שחוזר הוא ${m(`${B}^x`)}.`) },
      { id: 'lin', tex: `y = ${B}x`, why: L(`${B}^x is a power, not ${B} × x, so ${B}x appears nowhere in the equation.`, `${m(`${B}^x`)} היא חזקה, לא ${m(`${B} × x`)}, ולכן ${m(`${B}x`)} לא מופיע במשוואה.`) },
    ];
    stages.push({
      id: 'sub',
      label: L('Substitute', 'הצבה'),
      kind: 'choice',
      columns: 2,
      title: L('Choose the substitution.', 'בחרו את ההצבה.'),
      sub: L('Which one turns this into an equation you already know how to solve?', 'איזו מהן הופכת את זה למשוואה שאתם כבר יודעים לפתור?'),
      options: pickOptions({ id: 'right', tex: `y = ${B}^{x}` }, wrong, `${item.id}sub`),
      good: L(`Right. Every power here can be written in terms of ${B}^x.`, `נכון. כל חזקה כאן אפשר לכתוב בעזרת ${m(`${B}^x`)}.`),
      lines: [subLine],
    });
  }

  if (hasNeg) {
    const constTerm = all.find((t) => t.isConst && t.c[0] !== 0);
    stages.push({
      id: 'multiply',
      label: L('Clear 1/y', 'ביטול השבר'),
      kind: 'choice',
      columns: 1,
      // The question, not the equation in y: writing that is the student's work (Bowen,
      // 30 November 2026: "you give away the answer").
      title: L(`A power has ${MINUS}x in it, so it becomes a fraction in y. How do you clear the fraction?`, `באחת החזקות יש ${m(`${MINUS}x`)}, ולכן היא הופכת לשבר ב-y. איך מבטלים את השבר?`),
      show: [questionLatex],
      options: rotate([
        { id: 'mulY', text: L('Multiply every term by y', 'לכפול כל איבר ב-y'), ok: true },
        { id: 'mulInv', text: L('Multiply every term by 1/y', 'לכפול כל איבר ב-1/y'), why: L('That makes it worse: the fraction would become a number over y².', `זה מחמיר: השבר יהפוך למספר חלקי ${m('y²')}.`) },
        { id: 'lnAll', text: L('Take ln of every term', 'להפעיל ln על כל איבר'), why: L('There is no law for the ln of a sum. ln(a + b) is not ln a + ln b, so logs cannot be taken term by term.', `אין חוק ל-ln של סכום. ${m('ln(a + b)')} אינו ${m('ln a + ln b')}, ולכן אי אפשר להפעיל לוג על כל איבר בנפרד.`) },
        { id: 'square', text: L('Square both sides', 'להעלות את שני האגפים בריבוע'), why: L('Squaring leaves y underneath, and adds a cross term as well.', 'העלאה בריבוע משאירה את y במכנה, ומוסיפה גם איבר מעורב.') },
      ], `${item.id}multiply`),
      good: constTerm ? L(`Right. Every term, the plain ${ratText(rAbs(constTerm.c))} as well.`, `נכון. כל איבר, גם ה-${m(ratText(rAbs(constTerm.c)))} לבד.`) : L('Right. Every term on both sides.', 'נכון. כל איבר בשני האגפים.'),
      lines: [{ text: L('Multiply every term by y.', 'כופלים כל איבר ב-y.') }],
    });
  }

  const quadPieces = [[A, 2], [Bq, 1], [C, 0]].filter(([n]) => n !== 0).map(([n, d]) => [Math.sign(n), monoTex(rat(n, 1), d)]);
  const quadTex = `${joinSigned(quadPieces)} = 0`;
  // The wrong quadratics worth naming.
  const altPolys = [];
  if (shifted) {
    altPolys.push({
      ints: integerise(collect(signed, shiftAll, (t) => ({ deg: t.deg, f: t.c }))),
      why: L(`A shifted power brings a number with it: ${hintText(shifted)}.`, `חזקה מוזזת מביאה איתה מספר: ${m(hintText(shifted))}.`),
    });
  }
  if (bigTerm) {
    const yj = bigTerm.j === 2 ? 'y²' : 'y³';
    altPolys.push({
      ints: integerise(collect(signed, shiftAll, (t) => (t.big ? { deg: t.m, f: rMul(t.f, rat(t.j, 1)) } : { deg: t.deg, f: t.f }))),
      why: L(`${bigTerm.big}^x = (${B}^${bigTerm.j})^x = (${B}^x)^${bigTerm.j}, which is ${yj}, not ${bigTerm.j}y.`, `${m(`${bigTerm.big}^x = (${B}^${bigTerm.j})^x = (${B}^x)^${bigTerm.j}`)}, וזה ${m(yj)}, לא ${m(`${bigTerm.j}y`)}.`),
    });
  }
  if (sqTerm) {
    altPolys.push({
      ints: integerise(collect(signed, shiftAll, (t) => (t === sqTerm ? { deg: 1, f: rMul(t.f, rat(2, 1)) } : { deg: t.deg, f: t.f }))),
      why: L(`${B}^(2x) = (${B}^x)², which is y², not 2y.`, `${m(`${B}^(2x) = (${B}^x)²`)}, וזה ${m('y²')}, לא ${m('2y')}.`),
    });
  }
  if (rhs.some((t) => t.c[0] !== 0)) {
    altPolys.push({
      ints: integerise(collect(signed.map(([t]) => [t, 1]), shiftAll)),
      why: L('Everything has to be on one side. A term changes sign when it crosses the equals sign.', 'הכול צריך להיות באגף אחד. איבר מחליף סימן כשהוא עובר אגף.'),
    });
  }
  if (hasNeg) {
    const constTerm = all.find((t) => t.isConst && t.c[0] !== 0);
    if (constTerm) {
      const cs = ratText(rAbs(constTerm.c));
      altPolys.push({
        ints: integerise(collect(signed, (t) => (t.isConst ? 0 : 1))),
        why: L(`Multiply EVERY term by y, the plain number as well: ${cs} becomes ${cs}y.`, `כפלו כל איבר ב-y, גם את המספר לבד: ${m(cs)} הופך ל-${m(`${cs}y`)}.`),
      });
    }
  }
  const truth = [A, Bq, C];
  if (linear) {
    // Keep the numbers the student will actually get: 4y + ½y = 27 is (9/2)y = 27.
    const rawB = poly[1] || ZERO;
    const rawC = rNeg(poly[0] || ZERO);
    const collectedTex = `${rSign(rawB) < 0 ? '-' : ''}${monoTex(rawB, 1)} = ${ratLatex(rawC)}`;
    const bS = ratText(rawB);
    stages.push({
      id: 'rewrite',
      label: L('Write in y', 'כתיבה ב-y'),
      kind: 'typed',
      title: L('Write each power as a number times y, then collect the y terms.', 'כתבו כל חזקה כמספר כפול y, ואז כנסו את איברי y.'),
      sub: L('The y terms on the left, the plain number on the right. A fraction is typed like 9/2.', 'איברי y באגף שמאל, המספר לבד באגף ימין. שבר מקלידים כך: 9/2.'),
      show: [questionLatex],
      hints: stageHints,
      rows: [[{ box: 'B', width: 'w-20' }, { tex: 'y =' }, { box: 'C', width: 'w-20' }]],
      fill: { B: typedForm(rawB), C: typedForm(rawC) },
      judge(vals) {
        const vb = parseRational(vals.B);
        const vc = parseRational(vals.C);
        if (!vb || !vc) return { ok: false, invalid: true, why: L('Fill in both boxes. A fraction is typed like 9/2.', 'מלאו את שתי התיבות. שבר מקלידים כך: 9/2.') };
        if (proportional([ZERO, vb, rNeg(vc)], truth)) return { ok: true, marks: { B: true, C: true } };
        let why = L('Write each power as a number times y, add up the y terms, and keep the plain number on the right.', 'כתבו כל חזקה כמספר כפול y, חברו את איברי y, והשאירו את המספר לבד באגף ימין.');
        for (const alt of altPolys) if (proportional([ZERO, vb, rNeg(vc)], alt.ints)) { why = alt.why; break; }
        if (proportional([ZERO, vb, vc], truth)) why = L('The plain number changes sign when it crosses the equals sign.', 'המספר לבד מחליף סימן כשהוא עובר אגף.');
        return { ok: false, marks: { B: rEq(vb, rawB), C: rEq(vc, rawC) }, why };
      },
      good: L('Right. Every power was a number times y, so they collect into one term.', 'נכון. כל חזקה הייתה מספר כפול y, ולכן הן מתכנסות לאיבר אחד.'),
      lines: yEquation === collectedTex ? [yEquation] : [yEquation, collectedTex],
    });
    stages.push({
      id: 'roots',
      label: L('Solve for y', 'פתרון עבור y'),
      kind: 'typed',
      title: L('Solve for y.', 'פתרו עבור y.'),
      show: [collectedTex],
      rows: [[{ tex: 'y =' }, { box: 'r1', width: 'w-24' }]],
      fill: { r1: typedForm(roots[0] || ZERO) },
      judge(vals) {
        const v = parseRational(vals.r1);
        if (!v) return { ok: false, invalid: true, why: H.value };
        if (roots[0] && rEq(v, roots[0])) return { ok: true, marks: { r1: true } };
        let why = L(`Divide both sides by ${bS}.`, `חלקו את שני האגפים ב-${m(bS)}.`);
        if (roots[0] && rEq(v, rNeg(roots[0]))) why = L(`Right size, wrong sign. Check the signs of ${ratText(rawC)} and ${bS} when you divide.`, `הגודל נכון, הסימן לא. בדקו את הסימנים של ${m(ratText(rawC))} ו-${m(bS)} כשמחלקים.`);
        else if (rEq(v, rMul(rawC, rawB))) why = L(`Divide by ${bS}, do not multiply.`, `חלקו ב-${m(bS)}, אל תכפלו.`);
        return { ok: false, marks: { r1: false }, why };
      },
      good: L(`Right: y = ${cand[0] ? cand[0].rS : '?'}.`, `נכון: ${m(`y = ${cand[0] ? cand[0].rS : '?'}`)}.`),
      lines: [`y = ${cand[0] ? cand[0].rT : '?'}`],
    });
  } else {
    stages.push({
      id: 'rewrite',
      label: L('Write in y', 'כתיבה ב-y'),
      kind: 'typed',
      title: hasNeg ? L('Multiply through by y and collect. What is the quadratic?', 'כפלו הכול ב-y וכנסו. מהי המשוואה הריבועית?') : L('Write every term in y. What is the quadratic?', 'כתבו כל איבר בעזרת y. מהי המשוואה הריבועית?'),
      sub: L('Everything on the left, zero on the right. Type a minus sign for a negative number, and 0 for a term that is missing.', 'הכול באגף שמאל, אפס באגף ימין. למספר שלילי הקלידו מינוס, ולאיבר שחסר הקלידו 0.'),
      show: [questionLatex],
      hints: stageHints,
      rows: [[{ box: 'A', width: 'w-16' }, { tex: 'y^2 +' }, { box: 'B', width: 'w-16' }, { tex: 'y +' }, { box: 'C', width: 'w-16' }, { tex: '= 0' }]],
      fill: { A: `${A}`, B: `${Bq}`, C: `${C}` },
      judge(vals) {
        const typed = [parseRational(vals.A), parseRational(vals.B), parseRational(vals.C)];
        if (typed.some((v) => !v)) return { ok: false, invalid: true, why: L('Fill in all three boxes. Type 0 if a term is missing.', 'מלאו את שלוש התיבות. הקלידו 0 אם איבר חסר.') };
        if (proportional(typed, truth)) return { ok: true, marks: { A: true, B: true, C: true } };
        let why = L('Turn one term at a time into y, move everything to the left, then read off the three numbers.', 'הפכו כל איבר בתורו ל-y, העבירו הכול לאגף שמאל, ואז קראו את שלושת המספרים.');
        for (const alt of altPolys) if (proportional(typed, alt.ints)) { why = alt.why; break; }
        const flip = typed[0][0] < 0 ? -1 : 1;
        return {
          ok: false,
          marks: { A: rEq(typed[0], rat(flip * A, 1)), B: rEq(typed[1], rat(flip * Bq, 1)), C: rEq(typed[2], rat(flip * C, 1)) },
          why,
        };
      },
      good: L('Right. That is the quadratic that was hiding in the equation.', 'נכון. זו המשוואה הריבועית שהסתתרה במשוואה.'),
      lines: yEquation === quadTex ? [quadTex] : [yEquation, quadTex],
    });
    const [r1, r2] = roots.length === 2 ? roots : [ZERO, ZERO];
    const fac = (r) => (r[0] === 0 ? 'y' : `(${linTex(r[1], -r[0], 'y')})`);
    const g = roots.length === 2 ? A / (r1[1] * r2[1]) : 1;
    const factorTex = `${g === 1 ? '' : g}${r1[0] === 0 ? `y${fac(r2)}` : r2[0] === 0 ? `y${fac(r1)}` : `${fac(r1)}${fac(r2)}`}`;
    const factorText = txt(factorTex);
    const prod = ratText(rat(C, A));
    const sum = ratText(rat(-Bq, A));
    const mulAdd = L(`The two values multiply to ${prod} and add up to ${sum}.`, `מכפלת שני הערכים היא ${m(prod)} וסכומם ${m(sum)}.`);
    stages.push({
      id: 'roots',
      label: L('Solve for y', 'פתרון עבור y'),
      kind: 'typed',
      title: L('Solve the quadratic for y.', 'פתרו את המשוואה הריבועית עבור y.'),
      sub: L('Factorise it, or use the formula. Give both values, in either order.', 'פרקו לגורמים, או השתמשו בנוסחה. תנו את שני הערכים, בכל סדר.'),
      show: [quadTex],
      rows: [[{ tex: 'y =' }, { box: 'r1', width: 'w-20' }, { tex: he ? ',\\quad y =' : '\\text{or}\\quad y =' }, { box: 'r2', width: 'w-20' }]],
      fill: { r1: typedForm(r1), r2: typedForm(r2) },
      after: [`${factorTex} = 0`],
      judge(vals) {
        const v1 = parseRational(vals.r1);
        const v2 = parseRational(vals.r2);
        if (!v1 || !v2) return { ok: false, invalid: true, why: L('Give both values of y. A fraction is typed like 1/2.', 'תנו את שני הערכים של y. שבר מקלידים כך: 1/2.') };
        const straight = rEq(v1, r1) && rEq(v2, r2);
        const swapped = rEq(v1, r2) && rEq(v2, r1);
        if (straight || swapped) return { ok: true, marks: { r1: true, r2: true } };
        const isRoot = (v) => rEq(v, r1) || rEq(v, r2);
        const marks = { r1: isRoot(v1), r2: isRoot(v2) && !(rEq(v1, v2)) };
        let why = mulAdd;
        const negated = (rEq(v1, rNeg(r1)) && rEq(v2, rNeg(r2))) || (rEq(v1, rNeg(r2)) && rEq(v2, rNeg(r1)));
        const ex = r1[0] !== 0 ? r1 : r2;
        if (negated) why = L(`Those have the wrong signs. In ${factorText} = 0, the bracket ${txt(fac(ex))} is zero when y = ${ratText(ex)}, not ${ratText(rNeg(ex))}.`, `הסימנים הפוכים. ב-${m(`${factorText} = 0`)}, הסוגריים ${m(txt(fac(ex)))} מתאפסים כש-${m(`y = ${ratText(ex)}`)}, לא ${m(ratText(rNeg(ex)))}.`);
        else if (rEq(v1, v2) && isRoot(v1)) why = L(`That is one value twice. ${mulAdd}`, `זה ערך אחד פעמיים. ${mulAdd}`);
        else if (marks.r1 || marks.r2) why = L(`One value is right. For the other: ${mulAdd}`, `ערך אחד נכון. בשביל השני: ${mulAdd}`);
        return { ok: false, marks, why };
      },
      good: L(`Right: y = ${ratText(r1)} or y = ${ratText(r2)}.`, `נכון: ${m(`y = ${ratText(r1)}`)} או ${m(`y = ${ratText(r2)}`)}.`),
      lines: [`${factorTex} = 0`, orJoin([`y = ${ratLatex(r1)}`, `y = ${ratLatex(r2)}`], he)],
    });
  }

  // ---- keep or reject
  const keepWhy = (c0) => {
    const v = rValue(c0.r);
    if (!c0.keep) {
      return v === 0
        ? L(`${B}^x = 0 has no solution. ${B}^x gets as close to 0 as you like, but never reaches it. Reject it.`, `ל-${m(`${B}^x = 0`)} אין פתרון. ${m(`${B}^x`)} מתקרב ל-0 כמה שרוצים, אבל אף פעם לא מגיע אליו. פוסלים.`)
        : L(`${B}^x = ${c0.rS} has no solution. Every power of ${B} is positive, however negative x is. Reject it.`, `ל-${m(`${B}^x = ${c0.rS}`)} אין פתרון. כל חזקה של ${m(B)} חיובית, גם כש-x שלילי מאוד. פוסלים.`);
    }
    if (v === 1) return L(`1 is positive, and ${B}^0 = 1, so this one gives x = 0. Keep it.`, `1 חיובי, ו-${m(`${B}^0 = 1`)}, ולכן זה נותן ${m('x = 0')}. משאירים.`);
    if (v < 1) return L(`${c0.rS} is small, but it is positive, so ${B}^x can equal it: a negative power of ${B} gives a number between 0 and 1. Keep it.`, `${m(c0.rS)} קטן, אבל חיובי, ולכן ${m(`${B}^x`)} יכול להיות שווה לו: חזקה שלילית של ${m(B)} נותנת מספר בין 0 ל-1. משאירים.`);
    return L(`${c0.rS} is positive, so ${B}^x can equal it. Keep it.`, `${m(c0.rS)} חיובי, ולכן ${m(`${B}^x`)} יכול להיות שווה לו. משאירים.`);
  };
  const rejected = cand.filter((c0) => !c0.keep);
  const keepLines = rejected.map((c0) => ({ text: L(`${B}^x = ${c0.rS} has no solution, because ${B}^x is always positive. Reject it.`, `ל-${m(`${B}^x = ${c0.rS}`)} אין פתרון, כי ${m(`${B}^x`)} תמיד חיובי. נפסל.`) }));
  if (cand.length && !kept.length) keepLines.push({ text: cand.length > 1 ? L('Neither value of y is possible, so the equation has no solutions.', 'אף ערך של y אינו אפשרי, ולכן למשוואה אין פתרונות.') : L('That value of y is not possible, so the equation has no solutions.', 'הערך הזה של y אינו אפשרי, ולכן למשוואה אין פתרונות.') });
  let keepGood;
  if (cand.length && !kept.length) keepGood = cand.length > 1 ? L('Right. Neither value is positive, so there are no solutions at all.', 'נכון. אף ערך אינו חיובי, ולכן אין פתרונות בכלל.') : L('Right. It is not positive, so there are no solutions at all.', 'נכון. הוא אינו חיובי, ולכן אין פתרונות בכלל.');
  else if (rejected.length) keepGood = rValue(rejected[0].r) === 0 ? L(`Right. ${B}^x is never zero, so ${rejected[0].rS} is rejected.`, `נכון. ${m(`${B}^x`)} אף פעם לא אפס, ולכן ${m(rejected[0].rS)} נפסל.`) : L(`Right. ${B}^x is never negative, so ${rejected[0].rS} is rejected.`, `נכון. ${m(`${B}^x`)} אף פעם לא שלילי, ולכן ${m(rejected[0].rS)} נפסל.`);
  else if (cand.length > 1) keepGood = L('Right. Both values are positive, so both give a value of x.', 'נכון. שני הערכים חיוביים, ולכן שניהם נותנים ערך של x.');
  else keepGood = L('Right. It is positive, so it gives a value of x.', 'נכון. הוא חיובי, ולכן הוא נותן ערך של x.');
  stages.push({
    id: 'keep',
    label: L('Keep or reject', 'להשאיר או לפסול'),
    kind: 'keep',
    tries: 1,
    title: cand.length > 1 ? L(`y stands for ${B}^x. Can ${B}^x really take each of these values?`, `y מסמן את ${m(`${B}^x`)}. האם ${m(`${B}^x`)} באמת יכול לקבל כל אחד מהערכים האלה?`) : L(`y stands for ${B}^x. Can ${B}^x really take this value?`, `y מסמן את ${m(`${B}^x`)}. האם ${m(`${B}^x`)} באמת יכול לקבל את הערך הזה?`),
    sub: cand.length > 1 ? L('Decide for each one: keep it or reject it.', 'החליטו לגבי כל אחד: להשאיר או לפסול.') : L('Decide: keep it or reject it.', 'החליטו: להשאיר או לפסול.'),
    rows: cand.map((c0) => ({ key: c0.key, tex: `${B}^{x} = ${c0.rT}`, keep: c0.keep, why: keepWhy(c0) })),
    good: keepGood,
    lines: keepLines,
  });

  // ---- back to x
  const xTexOf = (c0) => {
    if (c0.exact) return ratLatex(c0.exact);
    return e ? `\\ln ${c0.rT}` : `\\dfrac{\\lg ${c0.rT}}{\\lg ${B}}`;
  };
  let answerLatex;
  let answerWords = null;
  if (kept.length) {
    if (e && give === 'exact') {
      const form = (f) => orJoin(kept.map(f), he);
      const right = form((c0) => `x = ${c0.exact ? '0' : `\\ln ${c0.rT}`}`);
      const bad = rejected.find((c0) => c0.r[0] < 0);
      const one = kept.find((c0) => c0.exact);
      stages.push({
        id: 'convert',
        label: L('Back to x', 'חזרה ל-x'),
        kind: 'choice',
        columns: 1,
        title: kept.length > 1 ? L('Turn each value of y back into x. Which is the full answer?', 'החזירו כל ערך של y ל-x. מהי התשובה המלאה?') : L('Turn the value of y back into x. Which is the answer?', 'החזירו את הערך של y ל-x. מהי התשובה?'),
        sub: L('Leave ln in the answer. No calculator is needed.', 'השאירו ln בתשובה. לא צריך מחשבון.'),
        show: kept.map((c0) => `e^{x} = ${c0.rT}`),
        options: pickOptions({ id: 'right', tex: right }, [
          bad && { id: 'withRejected', tex: orJoin([right, `x = \\ln\\left(${bad.rT}\\right)`], he), why: L(`${bad.rS} was rejected. The ln of a negative number does not exist, so it gives no value of x.`, `${m(bad.rS)} נפסל. ln של מספר שלילי לא קיים, ולכן הוא לא נותן ערך של x.`) },
          one && { id: 'lnOne', tex: form((c0) => `x = ${c0.exact ? '1' : `\\ln ${c0.rT}`}`), why: L('ln 1 is 0, not 1, because e⁰ = 1.', `${m('ln 1')} הוא 0, לא 1, כי ${m('e⁰ = 1')}.`) },
          { id: 'raised', tex: form((c0) => `x = e^{${c0.rT}}`), why: L(`eˣ = ${kept[0].rS} is undone by taking ln. Writing e^${kept[0].rS} raises e a second time.`, `את ${m(`eˣ = ${kept[0].rS}`)} מבטלים עם ln. לכתוב ${m(`e^${kept[0].rS}`)} זה להעלות את e פעם שנייה.`) },
          { id: 'values', tex: form((c0) => `x = ${c0.rT}`), why: L('Those are the values of eˣ, which is y. x itself is the ln of each one.', `אלה הערכים של ${m('eˣ')}, כלומר y. x עצמו הוא ה-ln של כל אחד.`) },
          { id: 'lg', tex: form((c0) => `x = ${c0.exact ? '0' : `\\lg ${c0.rT}`}`), why: L('Base e is undone by ln, not by lg.', 'בסיס e מתבטל עם ln, לא עם lg.') },
        ], `${item.id}convert`),
        good: L('Right. Those are exact.', 'נכון. אלה ערכים מדויקים.'),
        lines: kept.map((c0) => `e^{x} = ${c0.rT} \\ \\Rightarrow\\ x = ${c0.exact ? '\\ln 1 = 0' : `\\ln ${c0.rT}`}`),
      });
      answerLatex = right;
    } else {
      const xStr = (c0) => (c0.exact ? typedForm(c0.exact) : sfString(c0.x));
      stages.push({
        id: 'convert',
        label: L('Back to x', 'חזרה ל-x'),
        kind: 'typed',
        title: kept.length > 1 ? L('Turn each value of y back into x.', 'החזירו כל ערך של y ל-x.') : L('Turn the value of y back into x.', 'החזירו את הערך של y ל-x.'),
        sub: e
          ? L('Use ln. Give 3 significant figures, unless the answer is exact.', 'השתמשו ב-ln. תנו 3 ספרות משמעותיות, אלא אם התשובה מדויקת.')
          : L(`If the value is an exact power of ${B}, give the power. If not, take logs and give 3 significant figures.`, `אם הערך הוא חזקה מדויקת של ${m(B)}, תנו את החזקה. אם לא, הפעילו לוג ותנו 3 ספרות משמעותיות.`),
        rows: kept.map((c0) => [{ tex: `${B}^{x} = ${c0.rT}\\ \\ \\Rightarrow\\ \\ x =` }, { box: c0.xKey, width: 'w-24' }]),
        fill: Object.fromEntries(kept.map((c0) => [c0.xKey, xStr(c0)])),
        judge(vals) {
          const marks = {};
          let fail = null;
          let note = null;
          for (const c0 of kept) {
            let res;
            const rv = rValue(c0.r);
            if (c0.exact) {
              const v = parseRational(vals[c0.xKey]);
              if (!v) return { ok: false, invalid: true, why: H.value };
              if (rEq(v, c0.exact)) res = { ok: true };
              else {
                let why = e ? L('Ask: e to what power gives 1?', 'שאלו: e בחזקת מה נותן 1?') : L(`Write ${c0.rS} as a power of ${B}. That power is x.`, `כתבו את ${m(c0.rS)} כחזקה של ${m(B)}. החזקה הזאת היא x.`);
                if (!e && rEq(v, rDiv(c0.r, rat(base, 1)))) why = L(`${B}^x = ${c0.rS} is not ${B} × x = ${c0.rS}. Ask which POWER of ${B} makes ${c0.rS}.`, `${m(`${B}^x = ${c0.rS}`)} אינו ${m(`${B} × x = ${c0.rS}`)}. שאלו איזו חזקה של ${m(B)} נותנת ${m(c0.rS)}.`);
                else if (c0.exact[0] !== 0 && rEq(v, rNeg(c0.exact))) why = c0.exact[0] < 0 ? L(`Check the sign: ${c0.rS} is less than 1, so the power of ${B} that makes it is negative.`, `בדקו את הסימן: ${m(c0.rS)} קטן מ-1, ולכן החזקה של ${m(B)} שנותנת אותו שלילית.`) : L(`Check the sign: ${c0.rS} is bigger than 1, so the power is positive.`, `בדקו את הסימן: ${m(c0.rS)} גדול מ-1, ולכן החזקה חיובית.`);
                else if (c0.exact[0] === 0 && rEq(v, ONE)) why = L(`${B}^1 = ${B}, not 1. Which power turns any number into 1?`, `${m(`${B}^1 = ${B}`)}, לא 1. איזו חזקה הופכת כל מספר ל-1?`);
                else if (rEq(v, c0.r)) why = L(`That is the value of y. You want the power x that makes ${B}^x = ${c0.rS}.`, `זה הערך של y. אתם צריכים את החזקה x שנותנת ${m(`${B}^x = ${c0.rS}`)}.`);
                res = { ok: false, why };
              }
            } else {
              res = judgeSf(vals[c0.xKey], c0.x, {
                alts: e
                  ? [
                    { v: Math.log10(rv), why: L(`That is lg ${c0.rS}, the log to base 10. Base e needs the ln key.`, `זה ${m(`lg ${c0.rS}`)}, לוג בבסיס 10. בסיס e צריך את מקש ln.`) },
                    { v: rv / Math.E, why: L(`eˣ = ${c0.rS} is not e × x = ${c0.rS}. Use ln: x = ln ${c0.rS}.`, `${m(`eˣ = ${c0.rS}`)} אינו ${m(`e × x = ${c0.rS}`)}. השתמשו ב-ln: ${m(`x = ln ${c0.rS}`)}.`) },
                    { v: rv, why: L(`That is the value of y. x is ln ${c0.rS}.`, `זה הערך של y. x הוא ${m(`ln ${c0.rS}`)}.`) },
                  ]
                  : [
                    { v: rv / b, why: L(`${B}^x = ${c0.rS} is not ${B} × x = ${c0.rS}. Take logs: x = lg ${c0.rS} ÷ lg ${B}.`, `${m(`${B}^x = ${c0.rS}`)} אינו ${m(`${B} × x = ${c0.rS}`)}. הפעילו לוג: ${m(`x = lg ${c0.rS} ÷ lg ${B}`)}.`) },
                    { v: Math.log10(rv / b), why: L(`lg ${c0.rS} ÷ lg ${B} is not lg(${c0.rS} ÷ ${B}). Key in lg ${c0.rS} ÷ lg ${B} as it stands.`, `${m(`lg ${c0.rS} ÷ lg ${B}`)} אינו ${m(`lg(${c0.rS} ÷ ${B})`)}. הקלידו ${m(`lg ${c0.rS} ÷ lg ${B}`)} כמו שהוא.`) },
                    { v: 1 / c0.x, why: L(`Upside down. lg ${c0.rS} goes on top: x = lg ${c0.rS} ÷ lg ${B}.`, `הפוך. ${m(`lg ${c0.rS}`)} במונה: ${m(`x = lg ${c0.rS} ÷ lg ${B}`)}.`) },
                    { v: Math.log10(rv), why: L(`That is lg ${c0.rS} on its own. It still has to be divided by lg ${B}.`, `זה ${m(`lg ${c0.rS}`)} לבד. עוד צריך לחלק ב-${m(`lg ${B}`)}.`) },
                    { v: rv, why: L(`That is the value of y. Take logs to find x: x = lg ${c0.rS} ÷ lg ${B}.`, `זה הערך של y. הפעילו לוג כדי למצוא את x: ${m(`x = lg ${c0.rS} ÷ lg ${B}`)}.`) },
                  ],
                generic: e ? L(`Use the ln key: x = ln ${c0.rS}.`, `השתמשו במקש ln: ${m(`x = ln ${c0.rS}`)}.`) : L(`${c0.rS} is not an exact power of ${B}, so take logs: x = lg ${c0.rS} ÷ lg ${B}.`, `${m(c0.rS)} אינו חזקה מדויקת של ${m(B)}, ולכן הפעילו לוג: ${m(`x = lg ${c0.rS} ÷ lg ${B}`)}.`),
                lang,
              });
              if (res.invalid) return res;
            }
            marks[c0.xKey] = !!res.ok;
            if (!res.ok && !fail) fail = res;
            if (res.ok && res.note && !note) note = res.note;
          }
          if (fail) return { ...fail, ok: false, marks };
          return { ok: true, marks, note };
        },
        good: L(`Right: x = ${kept.map((c0) => (c0.exact ? ratText(c0.exact) : sfS(c0.x))).join(' or x = ')}.`, `נכון: ${kept.map((c0) => m(`x = ${c0.exact ? ratText(c0.exact) : sfS(c0.x)}`)).join(' או ')}.`),
        lines: kept.map((c0) => `${B}^{x} = ${c0.rT} \\ \\Rightarrow\\ x = ${c0.exact ? ratLatex(c0.exact) : `${xTexOf(c0)} = ${sfString(c0.x)}`}`),
      });
      answerLatex = orJoin(kept.map((c0) => `x = ${c0.exact ? ratLatex(c0.exact) : sfString(c0.x)}`), he);
    }
  } else {
    answerLatex = '\\varnothing';
    answerWords = L('No solutions', 'אין פתרונות');
  }

  // ---- the reveal: put each answer back into the original equation
  const fmt = (v) => {
    if (Math.abs(v - Math.round(v)) < 1e-7) return `${Math.round(v)}`;
    if (Math.abs(v * 1000 - Math.round(v * 1000)) < 1e-6) return String(Number(v.toFixed(3)));
    return sfString(v);
  };
  const valOf = (t, xv) => (t.isConst ? rValue(t.c) : rValue(t.c) * baseNum(t.big || base) ** (t.m * xv + t.k));
  const sideVals = (side, xv) => {
    const live = side.filter((t) => t.c[0] !== 0 || side.length === 1);
    const vals = live.map((t) => valOf(t, xv));
    const total = vals.reduce((a0, v) => a0 + v, 0);
    const listed = joinSigned(vals.map((v) => [v < 0 ? -1 : 1, fmt(Math.abs(v))]));
    return { total, tex: vals.length > 1 ? `${listed} = ${fmt(total)}` : fmt(total) };
  };
  const checkLines = kept.map((c0) => {
    const xText = c0.exact ? ratText(c0.exact) : (e && give === 'exact' ? `ln ${c0.rS}` : sfS(c0.x));
    const l = sideVals(lhs, c0.x);
    const r = sideVals(rhs, c0.x);
    return {
      text: L(`x = ${xText}: left, then right`, `${m(`x = ${xText}`)}: אגף שמאל, ואז אגף ימין`),
      tex: `${l.tex},\\quad ${r.tex}\\ \\checkmark`,
    };
  });

  // ---- what the validator needs to know
  if (!linear && item.linear) problems.push('marked linear, but a y² term is left');
  if (linear && !item.linear) problems.push('the y² terms cancel, leaving one term in y: add linear: true if that is the point');
  if (cand.length && !kept.length && !item.expectNone) problems.push('no value of y is positive, so there are no solutions: add expectNone: true if that is the point');
  if (kept.length && item.expectNone) problems.push('marked expectNone, but a value of y is positive');
  if (item.give === 'exact' && !e) problems.push("give: 'exact' is only for base e");
  for (const c0 of cand) if (c0.r[1] > 9 || Math.abs(c0.r[0]) > 999) problems.push(`y = ${c0.rS} is awkward to type`);
  if (Math.max(Math.abs(A), Math.abs(Bq), Math.abs(C)) > 999) problems.push('a coefficient of the quadratic is too big to type');

  const numbers = kept.filter((c0) => !c0.exact && !(e && give === 'exact')).map((c0) => c0.x);
  return {
    mode: 'quad', kind: linear ? 'linear' : 'quadratic', base, questionLatex, stages, answerLatex, answerWords, checkLines, problems,
    head: L('Solve', 'פתרו'), givenTex: item.given ? `y = ${B}^{x}` : null,
    register: e
      ? (give === 'exact' ? REG.ln : L('Give x correct to 3 significant figures, unless it is exact', 'תנו את x ב-3 ספרות משמעותיות, אלא אם הוא מדויק'))
      : (numbers.length ? L('Give x exactly where you can, otherwise correct to 3 significant figures', 'תנו את x בדיוק איפה שאפשר, אחרת ב-3 ספרות משמעותיות') : L('Give x exactly', 'תנו את x בדיוק')),
    coefs: [A, Bq, C], roots: cand, kept, give,
    figure: { base: b, baseTex: B, candidates: cand.map((c0) => ({ key: c0.key, y: rValue(c0.r), keep: c0.keep, x: c0.x, yText: c0.rS, xText: c0.keep ? (c0.exact ? ratText(c0.exact) : sfS(c0.x)) : null })) },
    numbers,
    calc: numbers.length > 0,
  };
}

// =================================================================== shared

export function modelOf(mode, item, lang = 'en') {
  if (mode === 'logs') return logsModel(item, lang);
  if (mode === 'quad') return quadModel(item, lang);
  throw new Error(`unknown mode "${mode}"`);
}

/** Whether an item needs a calculator: a typed answer to 3 significant figures. */
export const calcOfItem = (mode, item) => !!modelOf(mode, item).calc;

/** The finished working: the question, then what every stage adds. */
export function workingOf(model, upTo = Infinity, lang = 'en') {
  const lines = [model.questionLatex];
  if (model.givenTex) lines.push({ text: lang === 'he' ? 'נציב' : 'Let', tex: model.givenTex });
  model.stages.forEach((s, i) => { if (i < upTo) lines.push(...(s.lines || [])); });
  return lines;
}

// ------------------------------------------------------------------ validation

const isInt = Number.isInteger;

/** A value whose n-th significant figure sits on a rounding boundary is a bad question. */
function onBoundary(v, n) {
  if (!Number.isFinite(v) || v === 0) return false;
  const mag = 10 ** (n - 1 - Math.floor(Math.log10(Math.abs(v))));
  const frac = Math.abs(v * mag) % 1;
  return Math.abs(frac - 0.5) < 2e-3;
}

/** Problems with a pool of items for one mode, as strings. Empty when all is well. Both languages are built. */
export function checkExpItems(items, mode) {
  const out = [];
  if (!EXP_MODES.includes(mode)) return [`unknown mode "${mode}"`];
  const seen = new Set();
  let lastLevel = -Infinity;
  for (const item of items || []) {
    const at = `item ${item?.id ?? '?'}`;
    if (!item?.id) { out.push('an item has no id'); continue; }
    if (seen.has(item.id)) out.push(`${at}: duplicate id`);
    seen.add(item.id);
    if (item.level !== undefined) {
      if (!isInt(item.level) || item.level < 1) out.push(`${at}: level must be a whole number from 1`);
      else if (item.level < lastLevel) out.push(`${at}: level ${item.level} comes after level ${lastLevel} — levels only climb`);
      else lastLevel = item.level;
    }
    if (item.note && !item.noteHe) out.push(`${at}: note needs noteHe`);
    const okBase = (b0) => isE(b0) || (isInt(b0) && b0 >= 2 && b0 <= 20);
    const okLin = (l) => Array.isArray(l) && l.length === 2 && l.every(isInt) && l[0] !== 0 && Math.abs(l[0]) <= 9 && Math.abs(l[1]) <= 9;
    let model;
    try {
      if (mode === 'logs') {
        if (!LOGS_KINDS.includes(item.kind)) { out.push(`${at}: kind "${item.kind}" — ${LOGS_KINDS.join(', ')}`); continue; }
        if (item.give !== undefined && !['3sf', 'exact'].includes(item.give)) { out.push(`${at}: give must be '3sf' or 'exact'`); continue; }
        if (item.kind === 'exp') {
          if (!okBase(item.base)) { out.push(`${at}: base must be 'e' or a whole number from 2 to 20`); continue; }
          if (!okLin(item.power)) { out.push(`${at}: power must be [p, q] whole numbers with p not 0`); continue; }
          if (rSign(R(item.coef ?? 1)) === 0) { out.push(`${at}: coef must not be 0`); continue; }
        } else if (item.kind === 'exp2') {
          const okSide = (sd) => !!sd && isInt(sd.base) && sd.base >= 2 && sd.base <= 20 && okLin(sd.power);
          if (!okSide(item.left) || !okSide(item.right)) { out.push(`${at}: each side needs { base: a whole number from 2 to 20, power: [p, q] }`); continue; }
          if (item.give === 'exact') out.push(`${at}: a question with two bases is answered to 3 significant figures`);
        } else {
          if (!okLin(item.arg)) { out.push(`${at}: arg must be [p, q] whole numbers with p not 0`); continue; }
          if (rSign(R(item.coef ?? 1)) === 0) { out.push(`${at}: coef must not be 0`); continue; }
        }
      } else {
        if (!(isE(item.base) || (isInt(item.base) && item.base >= 2 && item.base <= 9))) { out.push(`${at}: base must be 'e' or a whole number from 2 to 9`); continue; }
        if (!Array.isArray(item.lhs) || !Array.isArray(item.rhs) || !item.lhs.length || !item.rhs.length) { out.push(`${at}: needs lhs and rhs lists of terms`); continue; }
        let bad = false;
        for (const t of [...item.lhs, ...item.rhs]) {
          if (!Array.isArray(t)) continue;
          if (t.length < 2 || !isInt(t[1]) || ![1, 2, -1].includes(t[1]) || (t[2] !== undefined && (!isInt(t[2]) || Math.abs(t[2]) > 3))) {
            out.push(`${at}: a power term is [c, m, k] with m = 1, 2 or -1 and a small whole-number shift k`); bad = true;
          }
        }
        if (bad) continue;
        if (![...item.lhs, ...item.rhs].some(Array.isArray)) { out.push(`${at}: there is no power in the equation`); continue; }
      }
      model = modelOf(mode, item);
      modelOf(mode, item, 'he');
    } catch (err) {
      out.push(`${at}: ${err.message}`);
      continue;
    }
    for (const p of model.problems || []) out.push(`${at}: ${p}`);
    if (!model.stages.length) continue;
    // Every choice stage: exactly one right answer, no two options that read the same,
    // and no wrong option that is secretly right.
    for (const st of model.stages) {
      if (st.kind !== 'choice') continue;
      const right = st.options.filter((o) => o.ok);
      if (st.id === 'move') { if (!right.length) out.push(`${at}: no first move is marked right`); }
      else if (right.length !== 1) out.push(`${at}: stage ${st.id} has ${right.length} right answers`);
      if (st.options.length < 3) out.push(`${at}: stage ${st.id} has only ${st.options.length} options`);
      const faces = st.options.map((o) => o.tex || o.text);
      if (new Set(faces).size !== faces.length) out.push(`${at}: stage ${st.id} has two options that read the same`);
      const rv = right[0]?.v;
      if (Number.isFinite(rv)) {
        for (const o of st.options) if (!o.ok && Number.isFinite(o.v) && Math.abs(o.v - rv) <= 1e-6 * Math.max(1, Math.abs(rv))) out.push(`${at}: stage ${st.id}: the wrong option "${o.id}" has the same value as the right one`);
      }
      for (const o of st.options) if (!o.ok && !o.why) out.push(`${at}: stage ${st.id}: option "${o.id}" has nothing to say`);
    }
    // Every typed stage accepts its own filled-in answer.
    for (const st of model.stages) {
      if (st.kind !== 'typed') continue;
      const res = st.judge(st.fill);
      if (!res.ok) out.push(`${at}: stage ${st.id} does not accept its own answer (${JSON.stringify(st.fill)})`);
    }
    // Numbers a student has to type.
    for (const v of model.numbers || []) {
      if (!Number.isFinite(v)) { out.push(`${at}: an answer is not a number`); continue; }
      if (Math.abs(v) >= 1000 || (v !== 0 && Math.abs(v) < 0.001)) out.push(`${at}: the answer ${v} is too big or too small to give to 3 significant figures comfortably`);
      if (onBoundary(v, 3)) out.push(`${at}: the answer ${v} sits on a rounding boundary at the third significant figure`);
    }
    if (mode === 'logs' && Number.isFinite(model.L) && !model.plain && model.give === '3sf' && onBoundary(model.L, 4)) out.push(`${at}: the working value ${model.L} sits on a rounding boundary at the fourth figure`);
  }
  return out;
}
