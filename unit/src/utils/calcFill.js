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
//
// And integrals (Year 12 Maths 4, Integrals of Exponential and Log Functions, 7 December 2026):
//   { integ: 'e^(3x)', show: 'e^(3x)/3' }
//        "∫ e^{3x} dx = [ ] + C": any antiderivative is right (calcExpr.js kind 'anti'), with or
//        without a number added; the shown one must be one. ln(x − 3) where ln|x − 3| is
//        wanted is a nudge, never a try.
//   { defint: '1/x', from: '1', to: 'e^2', show: '2' }
//        "∫ from 1 to e² of 1/x dx = [ ]": the exact value, proved by integrating numerically.
import { parseCalc, toTex, deriv, evalCalc, sameFunction, sameNumber, markCalcBox, hasVar, integrate } from './calcExpr.js';

export const CALC_FILL_KINDS = ['deriv', 'point', 'tangent', 'integ', 'defint'];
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
  if (kind === 'integ') {
    if (!line.show) throw new Error('an integ line needs `show`, an antiderivative as it should be shown');
    const shown = parseCalc(line.show);
    if (!sameFunction(deriv(shown), f)) throw new Error(`"${line.show}" is not an antiderivative of ${src}`);
    return {
      calcKind: kind, info: { f },
      segs: [{ tex: `\\displaystyle\\int ${fTex}\\,dx` }, { eq: true }, { box: 0 }, { tex: '+\\ C' }],
      // not `wide`: the integral, the box and + C fit on one line beside a write note
      boxes: [{ id: `${i}.0`, kind: 'calc', answer: line.show, calc: { kind: 'anti', answer: shown } }],
    };
  }
  if (kind === 'defint') {
    if (line.show === undefined || line.from === undefined || line.to === undefined) throw new Error('a defint line needs `from`, `to` and `show`, the exact value');
    const a = parseCalc(String(line.from));
    const b = parseCalc(String(line.to));
    const shown = parseCalc(String(line.show));
    const value = integrate((x) => evalCalc(f, x), evalCalc(a), evalCalc(b));
    if (!Number.isFinite(value) || Math.abs(evalCalc(shown) - value) > 1e-7 * (1 + Math.abs(value))) throw new Error(`the integral of ${src} from ${line.from} to ${line.to} is ${value}, not ${line.show}`);
    return {
      calcKind: kind, info: { f, a, b },
      segs: [{ tex: `\\displaystyle\\int_{${toTex(a, 'x', true)}}^{${toTex(b, 'x', true)}} ${fTex}\\,dx` }, { eq: true }, { box: 0 }],
      boxes: [{ id: `${i}.0`, kind: 'calc', answer: String(line.show), calc: { kind: 'value', answer: shown } }],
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
  // Year 12 Maths 6: sin, cos and tan, and a power of one (sin² x)
  if (TRIG.includes(t.k)) return 'trig';
  if (t.k === 'pow' && TRIG.includes(t.a.k)) return 'trigPow';
  return 'power';
}
const TRIG = ['sin', 'cos', 'tan'];

const RULE_HINT = {
  trig: { en: '(sin u)′ = u′·cos u, (cos u)′ = −u′·sin u, (tan u)′ = u′/cos² u: the derivative of the inside comes out in front.', he: `${iso('(sin u)′ = u′·cos u')}, ${iso('(cos u)′ = −u′·sin u')}, ${iso('(tan u)′ = u′/cos² u')}: הנגזרת של הביטוי הפנימי יוצאת החוצה.` },
  trigPow: { en: 'Chain rule: (sin² u)′ = 2·sin u·(sin u)′. The power comes down, then the derivative of what is inside.', he: `כלל השרשרת: ${iso('(sin² u)′ = 2·sin u·(sin u)′')}. החזקה יורדת, ואחר כך הנגזרת של מה שבפנים.` },
  product: { en: 'Product rule: (uv)′ = u′v + uv′. Then take the power of e out as a factor.', he: `מכפלה: ${iso('(uv)′ = u′v + uv′')}. אחר כך הוציאו את החזקה של e כגורם משותף.` },
  quotient: { en: 'Quotient rule: (u/v)′ = (u′v − uv′)/v².', he: `מנה: ${iso('(u/v)′ = (u′v − uv′)/v²')}.` },
  chainE: { en: '(e^u)′ = u′·e^u: the derivative of the power, times the same power of e.', he: `${iso('(e^u)′ = u′·e^u')}: הנגזרת של החזקה, כפול אותה חזקה של e.` },
  chainA: { en: '(a^u)′ = u′·a^u·ln a.', he: `${iso('(a^u)′ = u′·a^u·ln a')}.` },
  power: { en: 'Differentiate term by term.', he: 'גזרו איבר אחרי איבר.' },
  none: { en: 'Differentiate term by term.', he: 'גזרו איבר אחרי איבר.' },
};

/** The rule a function needs, as a hint { en, he }: the method, never the answer. */
export const ruleHint = (f) => RULE_HINT[ruleOf(f)];

const isLinear = (t) => hasVar(t) && !hasVar(deriv(t));
/** The pattern an integrand needs first, from its shape (Year 12 Maths 4). */
function intRuleOf(t) {
  if (t.k === 'add') return 'terms';
  if (t.k === 'neg') return intRuleOf(t.a);
  if (t.k === 'mul') {
    const withX = t.a.filter(hasVar);
    if (withX.length === 1) return intRuleOf(withX[0]);
    if (withX.some((u) => u.k === 'pow' && u.a.k === 'e')) return 'fprimeE';
    if (withX.some((u) => u.k === 'ln')) return 'lnOverX';
    return 'terms';
  }
  if (t.k === 'div') {
    if (!hasVar(t.b)) return intRuleOf(t.a);
    if (!hasVar(t.a) && t.b.k === 'pow' && t.b.a.k === 'cos') return 'tanInt';
    if (hasVar(t.a) && (t.a.k === 'ln' || (t.a.k === 'pow' && t.a.a.k === 'ln'))) return 'lnOverX';
    if (!hasVar(t.a) && isLinear(t.b)) return 'recip';
    if (!hasVar(t.a) && t.b.k === 'pow' && hasVar(t.b.a) && !hasVar(t.b.b)) return 'power';
    return 'fprimeF';
  }
  if (t.k === 'pow' && !hasVar(t.a)) {
    if (t.a.k !== 'e') return 'aPow';
    return isLinear(t.b) ? 'expLin' : 'fprimeE';
  }
  if (TRIG.includes(t.k)) return 'trigLin';
  return 'power';
}
const INT_HINT = {
  trigLin: { en: '∫sin(ax + b) dx = −(1/a)·cos(ax + b) + C and ∫cos(ax + b) dx = (1/a)·sin(ax + b) + C.', he: `${iso('∫sin(ax + b) dx = −(1/a)·cos(ax + b) + C')} ו-${iso('∫cos(ax + b) dx = (1/a)·sin(ax + b) + C')}.` },
  tanInt: { en: '∫1/cos²(ax + b) dx = (1/a)·tan(ax + b) + C: divide by the number in front of x.', he: `${iso('∫1/cos²(ax + b) dx = (1/a)·tan(ax + b) + C')}: מחלקים במספר שלפני x.` },
  expLin: { en: '∫e^(ax + b) dx = (1/a)·e^(ax + b) + C: divide by the number in front of x.', he: `${iso('∫e^(ax + b) dx = (1/a)·e^(ax + b) + C')}: מחלקים במספר שלפני x.` },
  aPow: { en: '∫a^x dx = a^x / ln a + C. With a^(kx), divide by k as well.', he: `${iso('∫a^x dx = a^x / ln a + C')}. עם ${iso('a^(kx)')}, מחלקים גם ב-k.` },
  recip: { en: '∫1/(ax + b) dx = (1/a)·ln|ax + b| + C: divide by the number in front of x.', he: `${iso('∫1/(ax + b) dx = (1/a)·ln|ax + b| + C')}: מחלקים במספר שלפני x.` },
  fprimeF: { en: 'Is the top the derivative of the bottom, or a number times it? ∫f′/f dx = ln|f| + C.', he: `האם המונה הוא הנגזרת של המכנה, או מספר כפול הנגזרת? ${iso('∫f′/f dx = ln|f| + C')}.` },
  fprimeE: { en: 'Is the factor in front the derivative of the power, or a number times it? ∫f′·e^f dx = e^f + C.', he: `האם הגורם שבחוץ הוא הנגזרת של החזקה, או מספר כפול הנגזרת? ${iso('∫f′·e^f dx = e^f + C')}.` },
  lnOverX: { en: '1/x is the derivative of ln x: ∫f·f′ dx = ½f² + C.', he: `${iso('1/x')} היא הנגזרת של ${iso('ln x')}: ${iso('∫f·f′ dx = ½f² + C')}.` },
  power: { en: '∫x^n dx = x^(n + 1)/(n + 1) + C, for n ≠ −1.', he: `${iso('∫x^n dx = x^(n + 1)/(n + 1) + C')}, עבור ${iso('n ≠ −1')}.` },
  terms: { en: 'Integrate term by term. A fraction with one term on the bottom? Split it into terms first.', he: 'מבצעים אינטגרל איבר אחרי איבר. שבר עם איבר אחד במכנה? קודם מפרקים אותו לאיברים.' },
};

/** The pattern an integrand needs, as a hint { en, he }: the method, never the answer. */
export const intHint = (f) => INT_HINT[intRuleOf(f)];

/** The hint for a line after a mistake: the method, never the answer. */
export function calcHint(line) {
  const { calcKind: k, info } = line;
  if (k === 'integ') return intHint(info.f);
  if (k === 'defint') return { en: `Find an antiderivative F first. Then F(top) − F(bottom). Keep it exact: ${intHint(info.f).en}`, he: `קודם מצאו פונקציה קדומה F. אחר כך ${iso('F(עליון) − F(תחתון)')}. תשובה מדויקת: ${intHint(info.f).he}` };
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
