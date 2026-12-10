// unit/src/utils/calcExpr.js
//
// Expressions in x with e, ln and roots, for Year 12 Maths 3, Derivatives of Exponential
// Functions (3 December 2026). One small engine reads what an author writes or a student
// types, works it out at a point, differentiates it, draws it in KaTeX and says whether
// two expressions are the same function. Nothing here uses eval.
//
// How it reads (typed the way a calculator is):
//   (x - 2)e^x   x e^(-2x)   e^(x^2 - 3x)   2^x ln 2   e^x/(x - 1)   -1/e   4/e^2   1/sqrt(e)
//   - Juxtaposition multiplies: 2x, x(x + 1), (x + 1)(x - 2), e^x(x - 1), xe^x.
//   - A power with no bracket takes a number and the letter straight after it:
//     e^2x is e^(2x), e^-x is e^(-x), e^-2x is e^(-2x); x^2e^x is x² · eˣ (e never joins a
//     power without a bracket). The screens show the student how a box was read.
//   - ln and sqrt take a bracket, or the number, letter or power straight after them:
//     ln 2, ln x, x ln 2 + 1, sqrt(e), √e.
//   - × · ÷ − ² ³ π { } [ ] are read as * * / - ^2 ^3 pi ( ) ( ).
//   - A leading "f'(x) =" or "y =" is dropped: only the part after the last = counts.
//   - Year 12 Maths 4 (7 December 2026), integrals: |x - 3| and abs(x - 3) are the absolute
//     value, and a trailing "+ C" is dropped, so an antiderivative may be typed with or
//     without it. markCalc kind 'anti' takes any antiderivative: the same function up to an
//     added number.
//
// The tree: { k: 'n', v } a number, { k: 'x' }, { k: 'e' }, { k: 'pi' },
// { k: 'add', a: [...] }, { k: 'neg', a }, { k: 'mul', a: [...] }, { k: 'div', a, b },
// { k: 'pow', a, b }, { k: 'ln', a }, { k: 'sqrt', a }, { k: 'abs', a }.

const FN = ['sqrt', 'ln', 'abs', 'sin', 'cos', 'tan'];
// Year 12 Maths 6 (10 December 2026): the trig functions, in radians. sin^2 x is (sin x)^2.
const TRIG = ['sin', 'cos', 'tan'];

/* ------------------------------------------------------------------ reading */

function tokenize(raw, v) {
  const s = String(raw ?? '')
    .replace(/[−–—]/g, '-')
    .replace(/[×·⋅∙]/g, '*')
    .replace(/÷/g, '/')
    .replace(/²/g, '^2')
    .replace(/³/g, '^3')
    .replace(/ˣ/g, `^${v}`)
    .replace(/π/g, 'pi')
    .replace(/\\left|\\right/g, '')
    .replace(/\\cdot/g, '*')
    .replace(/\\ln/g, 'ln')
    .replace(/\\sqrt/g, 'sqrt')
    .replace(/[{[]/g, '(')
    .replace(/[}\]]/g, ')');
  const out = [];
  let i = 0;
  let sp = false;
  let bars = 0;
  while (i < s.length) {
    const c = s[i];
    if (/\s/.test(c)) { sp = true; i += 1; continue; }
    // |u| is abs(u): the bars open and close in turn
    if (c === '|') {
      if (bars % 2 === 0) out.push({ t: 'fn', v: 'abs', sp }, { t: '(', sp: false });
      else out.push({ t: ')', sp });
      bars += 1; i += 1; sp = false; continue;
    }
    if (/[0-9.]/.test(c)) {
      let j = i;
      while (j < s.length && /[0-9.]/.test(s[j])) j += 1;
      const lit = s.slice(i, j);
      if (!/^(\d+\.?\d*|\.\d+)$/.test(lit)) throw new Error(`bad number ${lit}`);
      out.push({ t: 'num', v: Number(lit), sp });
      i = j; sp = false; continue;
    }
    if (c === '√') { out.push({ t: 'fn', v: 'sqrt', sp }); i += 1; sp = false; continue; }
    if (/[a-zA-Z]/.test(c)) {
      let j = i;
      while (j < s.length && /[a-zA-Z]/.test(s[j])) j += 1;
      let run = s.slice(i, j);
      let first = true;
      while (run) {
        const f = FN.find((name) => run.startsWith(name));
        const tokSp = first ? sp : false;
        if (f) { out.push({ t: 'fn', v: f, sp: tokSp }); run = run.slice(f.length); }
        else if (run.startsWith('pi')) { out.push({ t: 'const', v: 'pi', sp: tokSp }); run = run.slice(2); }
        else if (run[0] === 'e') { out.push({ t: 'const', v: 'e', sp: tokSp }); run = run.slice(1); }
        else if (run[0] === v) { out.push({ t: 'var', sp: tokSp }); run = run.slice(1); }
        else throw new Error(`unknown letter ${run[0]}`);
        first = false;
      }
      i = j; sp = false; continue;
    }
    if ('+-*/^(),'.includes(c)) { out.push({ t: c, sp }); i += 1; sp = false; continue; }
    throw new Error(`unexpected ${c}`);
  }
  if (bars % 2) throw new Error('an absolute value is not closed');
  return out;
}

const N = (v) => ({ k: 'n', v });
const X = { k: 'x' };
const E = { k: 'e' };
function add(...terms) {
  const a = [];
  for (const t of terms) if (t.k === 'add') a.push(...t.a); else a.push(t);
  return a.length === 1 ? a[0] : { k: 'add', a };
}
function mul(...factors) {
  const a = [];
  for (const f of factors) if (f.k === 'mul') a.push(...f.a); else a.push(f);
  return a.length === 1 ? a[0] : { k: 'mul', a };
}
const neg = (a) => ({ k: 'neg', a });
const div = (a, b) => ({ k: 'div', a, b });
const pow = (a, b) => ({ k: 'pow', a, b });
const lnOf = (a) => ({ k: 'ln', a });
const sqrtOf = (a) => ({ k: 'sqrt', a });
const absOf = (a) => ({ k: 'abs', a });

function parseTokens(toks) {
  let i = 0;
  const peek = () => toks[i];
  const eat = (t) => {
    const tk = toks[i];
    if (!tk || (t && tk.t !== t)) throw new Error(`expected ${t || 'more'}`);
    i += 1;
    return tk;
  };
  const startsFactor = (tk) => tk && (tk.t === 'num' || tk.t === 'var' || tk.t === 'const' || tk.t === 'fn' || tk.t === '(');

  function expr() {
    const terms = [unary()];
    while (peek() && (peek().t === '+' || peek().t === '-')) {
      const op = eat().t;
      const r = term();
      terms.push(op === '-' ? neg(r) : r);
    }
    return terms.length === 1 ? terms[0] : add(...terms);
  }
  // The first term may start with a sign; later terms take theirs from the + or −.
  function unary() {
    if (peek()?.t === '-') { eat(); return neg(term()); }
    if (peek()?.t === '+') { eat(); return term(); }
    return term();
  }
  function term() {
    let f = power();
    for (;;) {
      const tk = peek();
      if (!tk) break;
      if (tk.t === '*') { eat(); f = mul(f, signedPower()); continue; }
      if (tk.t === '/') { eat(); f = div(f, signedPower()); continue; }
      if (startsFactor(tk)) { f = mul(f, power()); continue; }
      break;
    }
    return f;
  }
  function signedPower() {
    if (peek()?.t === '-') { eat(); return neg(signedPower()); }
    return power();
  }
  function power() {
    const base = atom();
    if (peek()?.t === '^') { eat(); return pow(base, exponent()); }
    return base;
  }
  // A power with no bracket: a number and the letter straight after it (e^2x = e^(2x)).
  function exponent() {
    let ex;
    if (peek()?.t === '-') { eat(); ex = neg(expMono()); }
    else if (peek()?.t === '+') { eat(); ex = expMono(); }
    else ex = expMono();
    if (peek()?.t === '^') { eat(); ex = pow(ex, exponent()); }
    return ex;
  }
  function expMono() {
    const tk = peek();
    if (!tk) throw new Error('a power needs something after ^');
    if (tk.t === '(') return group();
    if (tk.t === 'num') {
      eat();
      const nx = peek();
      if (nx && nx.t === 'var' && !nx.sp) { eat(); return mul(N(tk.v), X); }
      return N(tk.v);
    }
    if (tk.t === 'var') { eat(); return X; }
    if (tk.t === 'const') { eat(); return tk.v === 'e' ? E : { k: 'pi' }; }
    if (tk.t === 'fn') return fnCall();
    throw new Error('a power needs a number, a letter or a bracket');
  }
  function group() {
    eat('(');
    const inner = expr();
    eat(')');
    return inner;
  }
  function fnCall() {
    const f = eat('fn').v;
    // sin^2 x, cos^3(2x): a power written on a trig function is the power of its value
    let outer = null;
    if (TRIG.includes(f) && peek()?.t === '^') {
      eat();
      const tk = peek();
      if (tk?.t === 'num') { eat(); outer = N(tk.v); } else if (tk?.t === '(') outer = group();
      else throw new Error(`${f}^ needs a number`);
    }
    let arg;
    if (peek()?.t === '(') arg = group();
    else {
      // ln 2, ln x, ln 2x, √e, √e^3: a number, a letter or a power straight after it.
      const tk = peek();
      if (!tk) throw new Error(`${f} needs something after it`);
      if (tk.t === 'num') {
        eat();
        const nx = peek();
        arg = nx && nx.t === 'var' && !nx.sp ? (eat(), mul(N(tk.v), X)) : N(tk.v);
      } else if (tk.t === 'var') { eat(); arg = X; }
      else if (tk.t === 'const') { eat(); arg = tk.v === 'e' ? E : { k: 'pi' }; }
      else if (tk.t === 'fn') arg = fnCall(); // ln|x|, ln sqrt x
      else throw new Error(`${f} needs a bracket`);
      if (peek()?.t === '^') { eat(); arg = pow(arg, exponent()); }
    }
    const node = f === 'ln' ? lnOf(arg) : f === 'abs' ? absOf(arg) : f === 'sqrt' ? sqrtOf(arg) : { k: f, a: arg };
    return outer ? pow(node, outer) : node;
  }
  function atom() {
    const tk = peek();
    if (!tk) throw new Error('unexpected end');
    if (tk.t === 'num') { eat(); return N(tk.v); }
    if (tk.t === 'var') { eat(); return X; }
    if (tk.t === 'const') { eat(); return tk.v === 'e' ? E : { k: 'pi' }; }
    if (tk.t === 'fn') return fnCall();
    if (tk.t === '(') return group();
    throw new Error(`unexpected ${tk.t}`);
  }

  if (!toks.length) throw new Error('empty');
  const tree = expr();
  if (i < toks.length) throw new Error(`unexpected ${toks[i].t}`);
  return tree;
}

/** Read an expression into a tree. `v` is the letter of the variable (x by default). Throws. */
export function parseCalc(src, v = 'x') {
  return parseTokens(tokenize(src, v));
}

/** A typed answer without a trailing "+ C" (an antiderivative's constant). */
const dropC = (raw) => String(raw ?? '').trim().replace(/\s*\+\s*[cC]\s*$/, '').trim();

/** What a student typed, without any "f'(x) =" or "y =" in front: { tree } or { error }. */
export function readTyped(raw, v = 'x') {
  let s = dropC(raw);
  if (s.includes('=')) s = s.slice(s.lastIndexOf('=') + 1).trim();
  if (!s) return { empty: true };
  try { return { tree: parseCalc(s, v) }; } catch (e) { return { error: e.message }; }
}

/**
 * How a typed box was read, as KaTeX, for the line under the box: '' when it is empty,
 * null when it cannot be read. A list is split on commas (and "or", "או"); "x =" or "t =" is dropped.
 */
export function readAsTex(raw, { v = 'x', list = false } = {}) {
  const s = dropC(raw);
  if (!s) return String(raw ?? '').trim() ? null : '';
  const body = s.includes('=') && !list ? s.slice(s.lastIndexOf('=') + 1) : s;
  const parts = list
    ? body.replace(/\b(or|and)\b/gi, ',').replace(/או/g, ',').replace(/;/g, ',').replace(/\b[a-z]\s*=/gi, '').split(',').map((p) => p.trim()).filter(Boolean)
    : [body];
  if (!parts.length) return null;
  try { return parts.map((p) => toTex(parseCalc(p, v), v)).join(',\\ '); } catch { return null; }
}

/* ------------------------------------------------------------------ working out */

/** The value of a tree at x (NaN where it does not exist). */
export function evalCalc(t, x = NaN) {
  switch (t.k) {
    case 'n': return t.v;
    case 'x': return x;
    case 'e': return Math.E;
    case 'pi': return Math.PI;
    case 'add': return t.a.reduce((s, u) => s + evalCalc(u, x), 0);
    case 'neg': return -evalCalc(t.a, x);
    case 'mul': return t.a.reduce((s, u) => s * evalCalc(u, x), 1);
    case 'div': return evalCalc(t.a, x) / evalCalc(t.b, x);
    case 'pow': {
      const b = evalCalc(t.a, x);
      const p = evalCalc(t.b, x);
      return Math.pow(b, p);
    }
    case 'ln': { const a = evalCalc(t.a, x); return a > 0 ? Math.log(a) : NaN; }
    case 'sqrt': { const a = evalCalc(t.a, x); return a >= 0 ? Math.sqrt(a) : NaN; }
    case 'abs': return Math.abs(evalCalc(t.a, x));
    case 'sin': return Math.sin(evalCalc(t.a, x));
    case 'cos': return Math.cos(evalCalc(t.a, x));
    case 'tan': { const a = evalCalc(t.a, x); return Math.abs(Math.cos(a)) < 1e-12 ? NaN : Math.tan(a); }
    default: return NaN;
  }
}

/** Does the tree hold the variable? */
export function hasVar(t) {
  if (t.k === 'x') return true;
  if (t.a && Array.isArray(t.a)) return t.a.some(hasVar);
  return (t.a && hasVar(t.a)) || (t.b && hasVar(t.b)) || false;
}

const ZERO = N(0);
const ONE = N(1);

/**
 * The derivative, as a tree. `slip` works it out WRONG in one named way, to recognise a
 * student's mistake:
 *   'chain'     (e^u)' = e^u and (a^u)' = a^u ln a: the derivative of the power left off
 *   'power'     (e^u)' = u·e^(u−1): e treated like x to a power
 *   'noLn'      (a^u)' = u'·a^u: the ln a left off
 *   'divLn'     (a^u)' = u'·a^u / ln a
 *   'product'   (fg)' = f'g'
 *   'quotient'  (f/g)' = (fg' − f'g)/g²: the top the wrong way round
 *   'square'    (f/g)' = (f'g − fg')/g: the bottom not squared
 */
export function deriv(t, slip = null) {
  const d = (u) => deriv(u, slip);
  switch (t.k) {
    case 'n': case 'e': case 'pi': return ZERO;
    case 'x': return ONE;
    case 'add': return add(...t.a.map(d));
    case 'neg': return neg(d(t.a));
    case 'mul': {
      const withX = t.a.filter(hasVar);
      if (slip === 'product' && withX.length >= 2) {
        const consts = t.a.filter((u) => !hasVar(u));
        return mul(...consts, ...withX.map(d));
      }
      return add(...t.a.map((u, i) => (hasVar(u) ? mul(...t.a.map((w, j) => (j === i ? d(w) : w))) : ZERO)));
    }
    case 'div': {
      if (!hasVar(t.b)) return div(d(t.a), t.b);
      const top = slip === 'quotient'
        ? add(mul(t.a, d(t.b)), neg(mul(d(t.a), t.b)))
        : add(mul(d(t.a), t.b), neg(mul(t.a, d(t.b))));
      return div(top, slip === 'square' ? t.b : pow(t.b, N(2)));
    }
    case 'pow': {
      const baseX = hasVar(t.a);
      const powX = hasVar(t.b);
      if (!baseX && !powX) return ZERO;
      if (baseX && !powX) return mul(t.b, pow(t.a, add(t.b, N(-1))), d(t.a));
      if (!baseX) {
        const isE = t.a.k === 'e';
        if (slip === 'power') return mul(t.b, pow(t.a, add(t.b, N(-1))));
        if (slip === 'chain') return isE ? t : mul(t, lnOf(t.a));
        if (!isE && slip === 'noLn') return mul(d(t.b), t);
        if (!isE && slip === 'divLn') return div(mul(d(t.b), t), lnOf(t.a));
        return isE ? mul(d(t.b), t) : mul(d(t.b), t, lnOf(t.a));
      }
      // a variable base to a variable power: a^b (b' ln a + b a'/a)
      return mul(t, add(mul(d(t.b), lnOf(t.a)), div(mul(t.b, d(t.a)), t.a)));
    }
    case 'ln': return div(d(t.a), t.a);
    case 'sqrt': return div(d(t.a), mul(N(2), t));
    // |u|′ = u′ · u/|u| (where u ≠ 0)
    case 'abs': return mul(d(t.a), div(t.a, t));
    // (sin u)′ = u′ cos u, (cos u)′ = −u′ sin u, (tan u)′ = u′ / cos² u
    case 'sin': return mul(d(t.a), { k: 'cos', a: t.a });
    case 'cos': return neg(mul(d(t.a), { k: 'sin', a: t.a }));
    case 'tan': return div(d(t.a), pow({ k: 'cos', a: t.a }, N(2)));
    default: throw new Error(`cannot differentiate ${t.k}`);
  }
}

/* ------------------------------------------------------------------ comparing */

// Points spread out, none a whole number, so a gap at 0, 1 or 2 is never hit.
const SAMPLES = [-3.37, -2.71, -1.93, -1.28, -0.61, 0.37, 0.83, 1.46, 2.18, 2.89, 3.71, 4.33];
const close = (a, b, tol) => Math.abs(a - b) <= tol * (1 + Math.abs(b));

/**
 * Are two trees the same function? Compared at points where the answer exists; the typed
 * one must exist and agree at each (at least four of them).
 */
export function sameFunction(typed, answer, tol = 1e-7) {
  let n = 0;
  for (const x of SAMPLES) {
    const want = evalCalc(answer, x);
    if (!Number.isFinite(want) || Math.abs(want) > 1e9) continue;
    const got = evalCalc(typed, x);
    if (!Number.isFinite(got) || !close(got, want, tol)) return false;
    n += 1;
  }
  return n >= 4;
}

/** Are two trees with no variable the same number? */
export function sameNumber(typed, answer, tol = 1e-9) {
  if (hasVar(typed)) return false;
  const a = evalCalc(typed);
  const b = evalCalc(answer);
  return Number.isFinite(a) && Number.isFinite(b) && close(a, b, tol);
}

/** Is the tree exactly a fraction (no e, ln, root or π)? */
const plainNumber = (t) => {
  if (t.k === 'n') return true;
  if (t.k === 'e' || t.k === 'pi' || t.k === 'ln' || t.k === 'sqrt' || t.k === 'x' || TRIG.includes(t.k)) return false;
  if (t.k === 'pow') return plainNumber(t.a) && t.b.k === 'n' && Number.isInteger(t.b.v);
  if (t.a && Array.isArray(t.a)) return t.a.every(plainNumber);
  return plainNumber(t.a) && (!t.b || plainNumber(t.b));
};

/**
 * Mark a typed box. `kind` 'fn' compares functions of `v`; 'value' compares numbers; 'anti'
 * takes any antiderivative of the answer's derivative (an added number is fine).
 * Returns { ok } or { nudge } where nudge is 'empty', 'unread' (cannot be read) or
 * 'decimal' (a calculator value where an exact one is wanted: never counted as a try).
 * `answer` is a string the author wrote or a tree.
 */
export function markCalc(typed, answer, { kind = 'fn', v = 'x', exact = true } = {}) {
  const r = readTyped(typed, v);
  if (r.empty) return { nudge: 'empty' };
  if (r.error) return { nudge: 'unread' };
  const want = typeof answer === 'string' ? parseCalc(answer, v) : answer;
  if (kind === 'anti') return markAnti(r.tree, want);
  if (kind === 'value') {
    if (hasVar(r.tree)) return { ok: false };
    if (sameNumber(r.tree, want)) return { ok: true };
    if (exact && /\d\.\d/.test(String(typed)) && !plainNumber(want) && close(evalCalc(r.tree), evalCalc(want), 5e-3)) return { nudge: 'decimal' };
    return { ok: false };
  }
  return { ok: sameFunction(r.tree, want) };
}

/**
 * An antiderivative (Year 12 Maths 4): right when its derivative is the answer's, so any
 * added number (or none) is fine. One that is right but does not exist where the answer
 * does, ln(x − 3) for ln|x − 3|, is the nudge 'abs': keep the absolute value.
 */
function markAnti(tree, want) {
  if (!hasVar(tree)) return { ok: false };
  let dT;
  let dW;
  try { dT = deriv(tree); dW = deriv(want); } catch { return { ok: false }; }
  if (!sameFunction(dT, dW)) return { ok: false };
  for (const x of SAMPLES) {
    if (Number.isFinite(evalCalc(want, x)) && !Number.isFinite(evalCalc(tree, x))) return { nudge: 'abs' };
  }
  return { ok: true };
}

/** A list of values typed with commas ("-3, 0"), each read: { trees } or { error } / { empty }. */
export function readList(raw, v = 'x') {
  let s = String(raw ?? '').trim();
  if (!s) return { empty: true };
  s = s.replace(/\b(or|and)\b/gi, ',').replace(/או/g, ',').replace(/;/g, ',').replace(/\b[a-z]\s*=/gi, '');
  const parts = s.split(',').map((p) => p.trim()).filter(Boolean);
  const trees = [];
  for (const p of parts) {
    const r = readTyped(p, v);
    if (r.error || r.empty) return { error: r.error || 'empty' };
    if (hasVar(r.tree)) return { error: 'a value has x in it' };
    trees.push(r.tree);
  }
  return { trees };
}

/**
 * Mark a typed list of values against the right list, in any order: every value right,
 * none missing, none extra. Returns { ok, missing, extra } or { nudge }.
 */
export function markCalcList(typed, answer, { v = 'x', exact = true } = {}) {
  const r = readList(typed, v);
  if (r.empty) return { nudge: 'empty' };
  if (r.error) return { nudge: 'unread' };
  const want = (Array.isArray(answer) ? answer : String(answer).split(',')).map((a) => (typeof a === 'string' ? parseCalc(a.trim(), v) : a));
  const used = new Set();
  let extra = 0;
  let decimal = false;
  for (const t of r.trees) {
    const j = want.findIndex((w, k) => !used.has(k) && sameNumber(t, w));
    if (j >= 0) used.add(j);
    else {
      extra += 1;
      if (exact && want.some((w, k) => !used.has(k) && !plainNumber(w) && close(evalCalc(t), evalCalc(w), 5e-3))) decimal = true;
    }
  }
  if (decimal && extra) return { nudge: 'decimal' };
  const missing = want.length - used.size;
  return { ok: !extra && !missing, missing, extra };
}

/** Mark any calculus box: { kind: 'fn' | 'value' | 'list', answer, v, exact }. */
export function markCalcBox(box, typed) {
  if (box.kind === 'list') return markCalcList(typed, box.answer, box);
  return markCalc(typed, box.answer, box);
}

/* ------------------------------------------------------------------ drawing */

const isAtom = (t) => t.k === 'n' || t.k === 'x' || t.k === 'e' || t.k === 'pi';
const numTex = (v) => {
  if (Number.isInteger(v)) return String(v);
  return String(Number(v.toPrecision(10)));
};

/** The tree as KaTeX: (x - 2)e^{x}, \dfrac{e^{x}}{x - 1}, -\dfrac{1}{e}, 2^{x}\ln 2. */
export function toTex(t, v = 'x', inExp = false) {
  const tx = (u) => toTex(u, v, inExp);
  const wrap = (u) => `\\left(${tx(u)}\\right)`;
  switch (t.k) {
    case 'n': return numTex(t.v);
    case 'x': return v;
    case 'e': return 'e';
    case 'pi': return '\\pi';
    case 'add': return t.a.map((u, i) => {
      if (u.k === 'neg') return `${i ? ' - ' : '-'}${u.a.k === 'add' ? wrap(u.a) : tx(u.a)}`;
      if (u.k === 'n' && u.v < 0) return `${i ? ' - ' : '-'}${numTex(-u.v)}`;
      return `${i ? ' + ' : ''}${tx(u)}`;
    }).join('');
    case 'neg': return `-${t.a.k === 'add' ? wrap(t.a) : tx(t.a)}`;
    case 'mul': {
      let out = '';
      t.a.forEach((u, i) => {
        let s = u.k === 'add' || u.k === 'neg' ? wrap(u) : tx(u);
        if (i > 0) {
          const prev = t.a[i - 1];
          // a number after anything, or anything after a fraction, needs a dot
          if (u.k === 'n' || (u.k === 'pow' && u.a.k === 'n') || prev.k === 'div') s = ` \\cdot ${s}`;
          else if (u.k === 'ln' || TRIG.includes(u.k) || (u.k === 'pow' && TRIG.includes(u.a.k))) s = `\\,${s}`;
        }
        out += s;
      });
      return out;
    }
    case 'div': return `\\${inExp ? '' : 'd'}frac{${tx(t.a)}}{${tx(t.b)}}`;
    case 'pow': {
      // sin² x, cos²(2x): the power written on the function, as on paper
      if (TRIG.includes(t.a.k) && t.b.k === 'n' && Number.isInteger(t.b.v) && t.b.v > 0) {
        return `\\${t.a.k}^{${t.b.v}}${isAtom(t.a.a) ? ` ${tx(t.a.a)}` : wrap(t.a.a)}`;
      }
      const base = isAtom(t.a) && !(t.a.k === 'n' && t.a.v < 0) ? tx(t.a) : wrap(t.a);
      return `${base}^{${toTex(t.b, v, true)}}`;
    }
    case 'ln': return isAtom(t.a) ? `\\ln ${tx(t.a)}` : t.a.k === 'abs' ? `\\ln${tx(t.a)}` : `\\ln${wrap(t.a)}`;
    case 'sqrt': return `\\sqrt{${tx(t.a)}}`;
    case 'sin': case 'cos': case 'tan': return isAtom(t.a) ? `\\${t.k} ${tx(t.a)}` : `\\${t.k}${wrap(t.a)}`;
    case 'abs': return `\\left|${tx(t.a)}\\right|`;
    default: return '?';
  }
}

/** An author's string as KaTeX (read, then drawn). */
export const texOf = (src, v = 'x') => toTex(parseCalc(src, v), v);

/** A typed value made readable as plain text: -e^2 → −e², 1/sqrt(e) → 1/√e, 4/e^2 → 4/e². */
export function prettyText(src) {
  const sup = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  return String(src)
    .replace(/sqrt\(([^()]*)\)/g, '√$1')
    .replace(/\^\(?(\d)\)?/g, (_, d) => sup[d])
    .replace(/\s*\*\s*/g, '·')
    .replace(/-/g, '−');
}

/* ------------------------------------------------------------------ numbers */

/** Every x in [a, b] where f changes sign or touches 0, found on a fine grid and refined. */
export function rootsIn(fn, a, b, steps = 4000) {
  const out = [];
  const h = (b - a) / steps;
  let px = a;
  let pv = fn(a);
  for (let i = 1; i <= steps; i += 1) {
    const x = a + i * h;
    const v = fn(x);
    if (Number.isFinite(pv) && Number.isFinite(v)) {
      if (pv === 0) out.push(px);
      else if (pv * v < 0) {
        let lo = px; let hi = x; let lv = pv;
        for (let k = 0; k < 60; k += 1) {
          const m = (lo + hi) / 2;
          const mv = fn(m);
          if (lv * mv <= 0) hi = m; else { lo = m; lv = mv; }
        }
        out.push((lo + hi) / 2);
      }
    }
    px = x; pv = v;
  }
  return out.filter((x, i) => i === 0 || Math.abs(x - out[i - 1]) > 1e-6);
}

/**
 * The definite integral of fn from a to b, by Simpson's rule on n strips (Year 12 Maths 4):
 * used to prove an author's exact value and the areas, never to mark a student's typing.
 */
export function integrate(fn, a, b, n = 4000) {
  if (a === b) return 0;
  const h = (b - a) / n;
  let s = fn(a) + fn(b);
  for (let i = 1; i < n; i += 1) s += (i % 2 ? 4 : 2) * fn(a + i * h);
  return (s * h) / 3;
}
