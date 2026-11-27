// unit/src/utils/logFill.js
//
// Typed log questions on a lesson slide: four more kinds of `fill` line
// (utils/fracFill.js), for Year 12 Maths Unit 1, Logarithms (Bowen, 27 November 2026:
// "a challeneging unit ... for my israli student who has finished her year 11"). Every
// answer is worked out here, exactly, from the question; none is typed by the author.
//
//   { log: [8, '4√2'] }              "log₈(4√2) = [ ]": the value of a log, a whole
//                                    number, a negative or a fraction. A base or a
//                                    number may be a whole number, "p/q", a decimal
//                                    ("0.001"), a root ("√5", "∛4") or a number times
//                                    a root ("4√2").
//   { combine: { base: 3, terms: [[2, 5], [1, 4], [-3, 2]], number } }
//                                    "2 log₃ 5 + log₃ 4 − 3 log₃ 2 = log₃ [ ]", then
//                                    "= [ ]" when the single log is an exact number.
//                                    The Log Simplifier's item shape (utils/logs.js).
//   { pq: '0.72' }                   "lg 0.72 = [ ]" in terms of p = lg 2 and q = lg 3
//                                    (and lg 5 = 1 − p): typed with letters, any
//                                    correct form right.
//   { rel: { k: 3, base: [1, 0], arg: [2, -1] } }
//                                    given log_a b = k: "log_a(a²/b) = [ ]". base and
//                                    arg are [power of a, power of b].
//
// A typed number is marked exactly (utils/logs.js parseRational): "-1/3", "−1/3" and
// "2.5" are read; "5/2" and "2.5" are the same answer.
import {
  rat, rAdd, rMul, rDiv, rEq, rIsInt, toRat, parseRational, ppOfRat, ppPow, ppMul, ppRatio,
  ratText, deriveLogItem, logQuestionLatex, logName,
} from './logs.js';

// Maths inside a Hebrew sentence, kept left to right (Unicode isolates).
const iso = (s) => `⁦${s}⁩`;
const ROOTS = { '√': 2, '∛': 3, '∜': 4 };

/**
 * A positive number written for a log: "8", "1/32", "0.001", "√5", "∛4", "4√2".
 * Returns { pp, latex, text, prime } (prime: its one prime, when it has only one).
 */
export function logNumber(src) {
  const s = String(src ?? '').trim().replace(/\s+/g, '');
  const m = /^(\d+)?([√∛∜])(\d+)$/.exec(s);
  let pp;
  let latex;
  if (m) {
    const r = ROOTS[m[2]];
    pp = ppMul(m[1] ? ppOfRat(rat(Number(m[1]), 1)) : {}, ppPow(ppOfRat(rat(Number(m[3]), 1)), rat(1, r)));
    latex = `${m[1] || ''}${r === 2 ? `\\sqrt{${m[3]}}` : `\\sqrt[${r}]{${m[3]}}`}`;
  } else {
    const q = parseRational(s);
    if (!q || q[0] <= 0) throw new Error(`"${src}" is not a positive number, fraction or root`);
    pp = ppOfRat(q);
    latex = /^\d*\.\d+$/.test(s) ? s : q[1] === 1 ? `${q[0]}` : `\\dfrac{${q[0]}}{${q[1]}}`;
  }
  const primes = Object.keys(pp);
  return { pp, latex, text: s, prime: primes.length === 1 ? primes[0] : null, coefRoot: !!(m && m[1]) };
}

/** A log's name for a base: \lg for 10, \log_{b} otherwise. */
const nameOf = (b) => (b.text === '10' ? '\\lg' : `\\log_{${b.latex.replace(/\\dfrac/g, '\\frac')}}`);

/** A `log` line worked out: { tex, answer, base, arg }. Throws when it is not an exact number. */
export function logValueLine(spec) {
  if (!Array.isArray(spec) || spec.length !== 2) throw new Error('a log line is [base, number]');
  const base = logNumber(spec[0]);
  const arg = logNumber(spec[1]);
  if (!Object.keys(base.pp).length) throw new Error('a base of 1 has no logs');
  const k = ppRatio(arg.pp, base.pp);
  if (!k) throw new Error(`log base ${base.text} of ${arg.text} is not an exact number`);
  // A fraction inside is set small (\tfrac), so the line stays one row high.
  const inside = arg.coefRoot ? `(${arg.latex})` : arg.latex.replace(/\\dfrac/g, '\\tfrac');
  return { tex: `${nameOf(base)} ${inside}`, answer: k, base, arg };
}

/** A `combine` line worked out: { tex, name, model }, model from utils/logs.js. */
export function combineLine(spec) {
  const item = { kind: 'combine', base: spec?.base, terms: spec?.terms, ...(spec?.number ? { number: spec.number } : {}) };
  if (!Number.isInteger(item.base) || item.base < 2) throw new Error('a combine line needs a whole-number base from 2');
  const model = deriveLogItem(item);
  if (!model.value) throw new Error('the power law leaves a root inside');
  if (model.stages.length === 1) throw new Error('there is nothing to combine');
  return { tex: logQuestionLatex(item), name: logName(item.base), model, item };
}

/** An exponent a^m b^n as KaTeX: a^{2}, \dfrac{a^{2}}{b}, 1 for [0, 0]. */
function abLatex([m, n]) {
  const pow = (x, e) => (e === 1 ? x : `${x}^{${e}}`);
  const top = [m > 0 ? pow('a', m) : '', n > 0 ? pow('b', n) : ''].filter(Boolean).join('');
  const bottom = [m < 0 ? pow('a', -m) : '', n < 0 ? pow('b', -n) : ''].filter(Boolean).join('');
  if (!bottom) return top || '1';
  return `\\dfrac{${top || '1'}}{${bottom}}`;
}

/** A `rel` line worked out: given log_a b = k, the value of log_{a^p b^q}(a^m b^n). */
export function relLine(spec) {
  const k = toRat(spec?.k);
  const [p, q] = spec?.base || [];
  const [m, n] = spec?.arg || [];
  if (!k || ![p, q, m, n].every(Number.isInteger)) throw new Error('a rel line needs k and [a, b] powers for base and arg');
  const bottom = rAdd(rat(p, 1), rMul(rat(q, 1), k));
  if (bottom[0] === 0) throw new Error('that base is 1');
  const answer = rDiv(rAdd(rat(m, 1), rMul(rat(n, 1), k)), bottom);
  const baseTex = abLatex([p, q]).replace(/\\dfrac/g, '\\frac');
  const argTex = abLatex([m, n]);
  const bare = /^[ab](\^\{\d+\})?$/.test(argTex);
  return { tex: `\\log_{${baseTex}} ${bare ? argTex : `\\left(${argTex}\\right)`}`, answer, k };
}

/**
 * A `pq` line worked out: lg N in terms of p = lg 2 and q = lg 3, with lg 5 = 1 − p.
 * Returns { tex, plain, letters }. Throws for a number with a prime other than 2, 3, 5.
 */
export function pqLine(src) {
  const n = logNumber(src);
  for (const prime of Object.keys(n.pp)) if (!['2', '3', '5'].includes(prime)) throw new Error(`${src} has a prime factor ${prime}: only 2, 3 and 5 can be written with p and q`);
  const e = (x) => n.pp[x] || rat(0, 1);
  if (![e('2'), e('3'), e('5')].every(rIsInt)) throw new Error(`${src} needs whole-number powers of 2, 3 and 5`);
  const a = e('2')[0] - e('5')[0];
  const b = e('3')[0];
  const c = e('5')[0];
  const parts = [];
  // Positive terms first, so lg 5 reads 1 - p, not -p + 1.
  const terms = [[a, 'p'], [b, 'q'], [c, '']].filter(([coef]) => coef);
  for (const [coef, letter] of [...terms.filter(([x]) => x > 0), ...terms.filter(([x]) => x < 0)]) {
    const abs = Math.abs(coef);
    const body = letter ? `${abs === 1 ? '' : abs}${letter}` : `${abs}`;
    parts.push(parts.length ? `${coef < 0 ? '-' : '+'} ${body}` : `${coef < 0 ? '-' : ''}${body}`);
  }
  if (!parts.length) throw new Error(`lg ${src} is 0`);
  return { tex: `\\lg ${n.latex}`, plain: parts.join(' '), letters: ['p', 'q'], n };
}

/** Is a typed number the same exact value as `want` ([p, q], or its text "5/2")? */
export function sameRational(typed, want) {
  const read = (v) => parseRational(String(v ?? '').replace(/[–]/g, '-').replace(/^[a-z]=/i, ''));
  const got = read(typed);
  const w = Array.isArray(want) ? want : read(want);
  return !!got && !!w && rEq(got, w);
}

/** A number for a box's answer, as it is shown: "5/2", "-1/3", "6". */
export const answerText = (r) => ratText(r).replace('−', '-');

// ------------------------------------------------------------------ hints

/** The hint for a `log` line after a mistake: the method with its numbers, never the answer. */
export function logHint({ base, arg }) {
  const prime = base.prime && base.prime === arg.prime ? base.prime : null;
  if (prime) {
    return {
      en: `Write ${base.text} and ${arg.text} as powers of ${prime}. Then ask: ${base.text} to what power makes ${arg.text}?`,
      he: `כתבו את ${iso(base.text)} ואת ${iso(arg.text)} כחזקות של ${prime}. אחר כך שאלו: ${iso(base.text)} בחזקת מה נותן ${iso(arg.text)}?`,
    };
  }
  return {
    en: `Write ${arg.text} as a power of ${base.text}. That power is the log.`,
    he: `כתבו את ${iso(arg.text)} כחזקה של ${iso(base.text)}. החזקה הזאת היא הלוג.`,
  };
}

/** The hint for a `combine` line: the next move from its shape, never the answer. */
export function combineHint({ model }) {
  const b = model.base;
  const lead = [];
  if (model.numbers.length) lead.push({ en: `Write ${model.numbers[0].k} as a log base ${b} first.`, he: `קודם כתבו את ${model.numbers[0].k} כלוג בבסיס ${b}.` });
  if (model.powers.length) lead.push({ en: 'Move each number in front inside, as a power.', he: 'הכניסו כל מספר שלפני הלוג פנימה, כחזקה.' });
  lead.push({ en: 'Plus logs multiply, minus logs divide.', he: 'חיבור לוגים כופל, חיסור לוגים מחלק.' });
  lead.push({ en: `Then ask: is the number a power of ${b}?`, he: `אחר כך שאלו: האם המספר הוא חזקה של ${b}?` });
  return { en: lead.map((x) => x.en).join(' '), he: lead.map((x) => x.he).join(' ') };
}

/** The hint for a `pq` line. */
export function pqHint({ n }) {
  const five = !!n.pp['5'];
  return {
    en: `Write ${n.text} with 2s, 3s${five ? ' and 5s' : ''}. Then use the laws.${five ? ' lg 5 = lg 10 − lg 2 = 1 − p.' : ''}`,
    he: `כתבו את ${iso(n.text)} בעזרת 2, 3${five ? ' ו-5' : ''}. אחר כך השתמשו בחוקים.${five ? ` ${iso('lg 5 = lg 10 − lg 2 = 1 − p')}.` : ''}`,
  };
}

/** The hint for a `rel` line. */
export function relHint({ k }) {
  const kt = ratText(k);
  return {
    en: `log_a b = ${kt} means b = a^${kt}. Write the base and the number as powers of a.`,
    he: `${iso(`log_a b = ${kt}`)} פירושו ${iso(`b = a^${kt}`)}. כתבו את הבסיס ואת המספר כחזקות של a.`,
  };
}

/** Problems with one log line, as strings ([] when it is sound). */
export function checkLogLine(line) {
  try {
    if (line.log) logValueLine(line.log);
    else if (line.combine) {
      const c = combineLine(line.combine);
      if (c.model.value[0] > 1e6 || c.model.value[1] > 1e6) return ['the number inside is too big to type'];
    } else if (line.pq) pqLine(line.pq);
    else if (line.rel) relLine(line.rel);
    return [];
  } catch (e) {
    return [e.message];
  }
}

