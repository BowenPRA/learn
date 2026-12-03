// unit/src/utils/calcFill.js
//
// Typed calculus questions on a lesson slide: three more kinds of `fill` line
// (utils/fracFill.js), for Year 12 Maths 3, Derivatives of Exponential Functions (3 December
// 2026). The author writes the function and the answer as it should be shown; this file
// works the answer out from the function (utils/calcExpr.js) and refuses a line whose shown
// answer is not the same function or number, so a wrong key cannot ship. Every line is
// exact: NO CALCULATOR, unless it sets `calc: true`.
//
//   { deriv: 'x^2 e^(-x)', show: 'e^(-x)(2x - x^2)' }
//        "f(x) = x²e⁻ˣ → f′(x) = [ ]": any form of the derivative is right.
//   { point: '(x - 3)e^x', type: 'min', at: '2', y: '-e^2' }
//        "f(x) = (x − 3)eˣ → min ([ ], [ ])": the x where f′(x) = 0, then f there, exactly.
//        The type is checked from the signs of f′ either side.
//   { tangent: 'x e^x', at: '1', show: '2e x - e' }
//        "y = xeˣ, x = 1 → y = [ ]": the tangent line; any form is right.
// `name` (default f) names the function on a deriv or point line.
import { parseCalc, toTex, deriv, evalCalc, sameFunction, sameNumber, markCalcBox, hasVar } from './calcExpr.js';

export const CALC_FILL_KINDS = ['deriv', 'point', 'tangent'];
export const calcKindOf = (line) => (line && typeof line === 'object' ? CALC_FILL_KINDS.find((k) => line[k] !== undefined) : undefined);

// Maths inside a Hebrew sentence, kept left to right (Unicode isolates).
const iso = (s) => `⁦${s}⁩`;

/** The sign of f′ just either side of a: [left, right] as −1, 0 or 1. */
function sidesOf(df, a) {
  const h = 1e-3;
  return [Math.sign(evalCalc(df, a - h)), Math.sign(evalCalc(df, a + h))];
}
/** 'max', 'min' or 'none' from the signs either side. */
export function turnType(df, a) {
  const [l, r] = sidesOf(df, a);
  if (l > 0 && r < 0) return 'max';
  if (l < 0 && r > 0) return 'min';
  return 'none';
}

/** The line read for fracFill: { calcKind, segs, boxes, info }. Throws on a bad line. */
export function calcFillLine(line, i) {
  const kind = calcKindOf(line);
  const name = line.name || 'f';
  const src = line[kind];
  const f = parseCalc(src);
  const fTex = toTex(f);
  if (kind === 'deriv') {
    if (!line.show) throw new Error('a deriv line needs `show`, the derivative as it should be shown');
    const df = deriv(f);
    const shown = parseCalc(line.show);
    if (!sameFunction(shown, df)) throw new Error(`"${line.show}" is not the derivative of ${src}`);
    return {
      calcKind: kind, info: { f, df, name },
      segs: [{ tex: `${name}(x) = ${fTex}` }, { arrow: true }, { tex: `${name}'(x) =` }, { box: 0 }],
      boxes: [{ id: `${i}.0`, kind: 'calc', wide: true, answer: line.show, calc: { kind: 'fn', answer: shown } }],
    };
  }
  if (kind === 'point') {
    const df = deriv(f);
    const at = parseCalc(String(line.at));
    const y = parseCalc(String(line.y));
    const a = evalCalc(at);
    if (Math.abs(evalCalc(df, a)) > 1e-9) throw new Error(`f'(${line.at}) is not 0`);
    if (!sameNumber(y, parseCalc(String(evalCalc(f, a))), 1e-9) && Math.abs(evalCalc(y) - evalCalc(f, a)) > 1e-9) throw new Error(`f(${line.at}) is not ${line.y}`);
    const type = turnType(df, a);
    if (type !== line.type) throw new Error(`x = ${line.at} is a ${type}, not a ${line.type}`);
    return {
      calcKind: kind, info: { f, df, name, type },
      segs: [{ tex: `${name}(x) = ${fTex}` }, { arrow: true }, { word: type }, { tex: '(' }, { box: 0 }, { tex: ',' }, { box: 1 }, { tex: ')' }],
      boxes: [
        { id: `${i}.0`, kind: 'calc', answer: String(line.at), calc: { kind: 'value', answer: at } },
        { id: `${i}.1`, kind: 'calc', answer: String(line.y), calc: { kind: 'value', answer: y } },
      ],
    };
  }
  // tangent
  if (!line.show) throw new Error('a tangent line needs `show`, the tangent as it should be shown');
  const at = parseCalc(String(line.at));
  const a = evalCalc(at);
  const df = deriv(f);
  const m = evalCalc(df, a);
  const c = evalCalc(f, a) - m * a;
  const shown = parseCalc(line.show);
  for (const x of [-1.3, 0.7, 2.2]) {
    if (Math.abs(evalCalc(shown, x) - (m * x + c)) > 1e-9 * (1 + Math.abs(m * x + c))) throw new Error(`"${line.show}" is not the tangent to ${src} at x = ${line.at}`);
  }
  return {
    calcKind: kind, info: { f, df, name, m, c },
    segs: [{ tex: `y = ${fTex},\\ x = ${toTex(at)}` }, { arrow: true }, { tex: 'y =' }, { box: 0 }],
    boxes: [{ id: `${i}.0`, kind: 'calc', wide: true, answer: line.show, calc: { kind: 'fn', answer: shown } }],
  };
}

/** Is a typed answer right for a calc box? */
export const calcBoxOk = (box, typed) => !!markCalcBox(box.calc, typed).ok;

/** The rule a function needs first, from its shape. */
function ruleOf(t) {
  if (t.k === 'add') return ruleOf(t.a.find(hasVar) || t.a[0]);
  if (t.k === 'neg') return ruleOf(t.a);
  if (t.k === 'mul') {
    const withX = t.a.filter(hasVar);
    return withX.length >= 2 ? 'product' : withX[0] ? ruleOf(withX[0]) : 'none';
  }
  if (t.k === 'div') return hasVar(t.b) ? 'quotient' : ruleOf(t.a);
  if (t.k === 'pow' && !hasVar(t.a)) return t.a.k === 'e' ? 'chainE' : 'chainA';
  return 'power';
}

const RULE_HINT = {
  product: { en: 'Product rule: (uv)′ = u′v + uv′. Then take the power of e out as a factor.', he: `מכפלה: ${iso('(uv)′ = u′v + uv′')}. אחר כך הוציאו את החזקה של e כגורם משותף.` },
  quotient: { en: 'Quotient rule: (u/v)′ = (u′v − uv′)/v².', he: `מנה: ${iso('(u/v)′ = (u′v − uv′)/v²')}.` },
  chainE: { en: '(e^u)′ = u′·e^u: the derivative of the power, times the same power of e.', he: `${iso('(e^u)′ = u′·e^u')}: הנגזרת של החזקה, כפול אותה חזקה של e.` },
  chainA: { en: '(a^u)′ = u′·a^u·ln a.', he: `${iso('(a^u)′ = u′·a^u·ln a')}.` },
  power: { en: 'Differentiate term by term.', he: 'גזרו איבר אחרי איבר.' },
  none: { en: 'Differentiate term by term.', he: 'גזרו איבר אחרי איבר.' },
};

/** The rule a function needs, as a hint { en, he }: the method, never the answer. */
export const ruleHint = (f) => RULE_HINT[ruleOf(f)];

/** The hint for a line after a mistake: the method, never the answer. */
export function calcHint(line) {
  const { calcKind: k, info } = line;
  if (k === 'deriv') return RULE_HINT[ruleOf(info.f)];
  if (k === 'point') return { en: 'Solve f′(x) = 0: e to a power is never 0, so only the other factor can be. Then put that x into f(x), not f′(x). Leave e in.', he: `פתרו ${iso('f′(x) = 0')}: חזקה של e אף פעם לא 0, ולכן רק הגורם השני יכול להתאפס. אחר כך הציבו את ה-x הזה ב-${iso('f(x)')}, לא ב-${iso('f′(x)')}. השאירו את e.` };
  return { en: 'Find f(a) and the slope f′(a). Then y − f(a) = f′(a)(x − a).', he: `מצאו את ${iso('f(a)')} ואת השיפוע ${iso('f′(a)')}. אחר כך ${iso('y − f(a) = f′(a)(x − a)')}.` };
}

/** Problems with one calculus line, as strings ([] when it is sound). */
export function checkCalcLine(line) {
  try {
    const l = calcFillLine(line, 0);
    for (const b of l.boxes) if (!calcBoxOk(b, b.answer)) return [`does not accept its own answer "${b.answer}"`];
    return [];
  } catch (e) {
    return [e.message];
  }
}
