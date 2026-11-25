// unit/src/utils/formula.js
//
// A FORMULA and the both-sides moves that change its subject (Upper Secondary Maths 2,
// Formulas, 22 November 2026). Brought over from the Dashboard's src/utils/formula.js
// (the Acellus Physics "Isolate It" task), which is a read-only source: this is a copy,
// trimmed for algebra. What changed here: no units table, no collision set-ups and no
// factoring; English only; a fraction in front is undone by multiplying by its bottom
// first ("× 9, then ÷ 5", never "÷ 5/9"), the way it is done on paper; and `sidePlain`
// writes a side the way a student types it, so a typed answer can be compared with it.
//
//   A SIDE   is a list of TERMS (a sum).
//   A TERM   is a product: an exact coefficient, a power of π, and FACTORS, each a base
//            raised to an exact power. `5/9 (F − 32)` is coef 5/9, [(F − 32)^1].
//   A BASE   is a letter (`l`, `F`) or a GROUP: a whole side in brackets, which is how
//            P − 2w survives being divided by 2 without being split up.
//
// Everything is worked out from the formula as written: the moves, Show me, the lines
// of working and the answer. Every function is pure and returns new objects.
import { fr, add, mul, div, neg, isZero, isOne, frText } from './linearEquation.js';

// ------------------------------------------------------------------ building blocks

const symBase = (name) => ({ sym: name });

/**
 * π is written as a letter that is never a quantity: it multiplies and divides like a
 * letter, so √(A/π) works, but it always means 3.14159… and is never asked for.
 */
export const PI = 'π';
const isLetter = (sym) => sym !== PI;
const groupBase = (side) => ({ group: side });

export const term = (coef = fr(1), pi = 0, factors = []) => ({ coef, pi, factors });
export const factor = (base, exp = fr(1)) => ({ base, exp });

function baseKey(base) {
  if (base.sym !== undefined) return `s:${base.sym}`;
  return `g:${canonicalSide(base.group)}`;
}

/** A term's identity for collecting like terms: everything but the coefficient. */
function termKey(t) {
  const fs = t.factors.map((f) => `${baseKey(f.base)}^${frText(f.exp)}`).sort();
  return `pi${t.pi}|${fs.join('*')}`;
}

function canonicalSide(side) {
  return side.map((t) => `${frText(t.coef)}·${termKey(t)}`).sort().join(' + ');
}

const sameBase = (a, b) => baseKey(a) === baseKey(b);

/** Multiply two terms; factors merge by base, so t × t⁻¹ disappears. */
export function mulTerm(a, b) {
  const factors = a.factors.map((f) => ({ ...f }));
  for (const g of b.factors) {
    const at = factors.findIndex((f) => sameBase(f.base, g.base));
    if (at === -1) factors.push({ ...g });
    else factors[at] = { ...factors[at], exp: add(factors[at].exp, g.exp) };
  }
  return term(mul(a.coef, b.coef), a.pi + b.pi, factors.filter((f) => !isZero(f.exp)));
}

/** The reciprocal of a term. */
export function invTerm(t) {
  if (isZero(t.coef)) throw new Error('cannot divide by zero');
  return term(div(fr(1), t.coef), -t.pi, t.factors.map((f) => ({ ...f, exp: neg(f.exp) })));
}

const isPerfectSquare = (n) => {
  if (n < 0) return false;
  const r = Math.round(Math.sqrt(n));
  return r * r === n;
};

/**
 * A term to a whole power, or to the half power (a square root). A square root needs a
 * coefficient that is a perfect square top and bottom and an even power of π.
 */
export function powTerm(t, e) {
  if (e.d === 1) {
    const k = e.n;
    let coef = fr(1);
    const mag = k < 0 ? invTerm(t).coef : t.coef;
    for (let i = 0; i < Math.abs(k); i++) coef = mul(coef, mag);
    return term(coef, t.pi * k, t.factors.map((f) => ({ ...f, exp: mul(f.exp, e) })).filter((f) => !isZero(f.exp)));
  }
  if (e.d === 2 && e.n === 1) {
    if (t.coef.n < 0) throw new Error('negative under the root');
    if (!isPerfectSquare(t.coef.n) || !isPerfectSquare(t.coef.d)) throw new Error('coefficient is not a perfect square');
    if (t.pi % 2 !== 0) throw new Error('odd power of pi under the root');
    return term(fr(Math.round(Math.sqrt(t.coef.n)), Math.round(Math.sqrt(t.coef.d))), t.pi / 2,
      t.factors.map((f) => ({ ...f, exp: mul(f.exp, e) })));
  }
  throw new Error(`unsupported power ${frText(e)}`);
}

/** True when the term is exactly one bare letter: coefficient 1, no π, `sym^1`. */
export function isBareSymbol(t, sym) {
  return isOne(t.coef) && t.pi === 0 && t.factors.length === 1
    && t.factors[0].base.sym === sym && isOne(t.factors[0].exp);
}

/** Does this side mention the letter anywhere, brackets included? */
export function contains(side, sym) {
  return side.some((t) => t.factors.some((f) => (f.base.sym !== undefined ? f.base.sym === sym : contains(f.base.group, sym))));
}

/** Every letter a side mentions, in first-seen order. */
export function symbolsOf(side, out = []) {
  for (const t of side) for (const f of t.factors) {
    if (f.base.sym !== undefined) { if (isLetter(f.base.sym) && !out.includes(f.base.sym)) out.push(f.base.sym); }
    else symbolsOf(f.base.group, out);
  }
  return out;
}

// ------------------------------------------------------------------ sides

/** Add a term to a side, collecting like terms and dropping what cancels. */
export function addTerm(side, t) {
  const out = side.map((s) => ({ ...s }));
  const key = termKey(t);
  const at = out.findIndex((s) => termKey(s) === key);
  if (at === -1) out.push(t);
  else out[at] = { ...out[at], coef: add(out[at].coef, t.coef) };
  return out.filter((s) => !isZero(s.coef));
}

/** A side as one term: itself if it has one, else the whole sum in brackets. */
function asTerm(side) {
  if (side.length === 1) return side[0];
  if (side.length === 0) return term(fr(0));
  return term(fr(1), 0, [factor(groupBase(side))]);
}

/** Multiply a whole side by a term. A sum goes into brackets rather than being multiplied out. */
export function mulSide(side, t) {
  if (side.length === 0) return [];
  return [mulTerm(asTerm(side), t)];
}

export function powSide(side, e) {
  if (side.length === 0) return [];
  return [powTerm(asTerm(side), e)];
}

/**
 * Tidy a side: a bracket holding one term is opened out, and a term that is nothing
 * but a bracket opens into its terms. Applied after every move.
 */
function tidySide(side) {
  const out = [];
  for (const t of side) {
    if (isOne(t.coef) && t.pi === 0 && t.factors.length === 1 && t.factors[0].base.group !== undefined && isOne(t.factors[0].exp)) {
      for (const inner of tidySide(t.factors[0].base.group)) out.push(inner);
      continue;
    }
    let cur = term(t.coef, t.pi, []);
    for (const f of t.factors) {
      if (f.base.group !== undefined) {
        const inner = tidySide(f.base.group);
        if (inner.length === 1) { cur = mulTerm(cur, powTerm(inner[0], f.exp)); continue; }
        cur = mulTerm(cur, term(fr(1), 0, [factor(groupBase(inner), f.exp)]));
      } else {
        cur = mulTerm(cur, term(fr(1), 0, [{ ...f }]));
      }
    }
    out.push(cur);
  }
  return out.reduce((acc, t) => addTerm(acc, t), []);
}

// ------------------------------------------------------------------ parsing

function tokenize(src) {
  const out = [];
  const s = String(src).replace(/[−–]/g, '-').replace(/²/g, '^2').replace(/³/g, '^3').replace(/π/g, 'pi').replace(/√/g, 'sqrt').replace(/×/g, '*').replace(/÷/g, '/');
  let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (/\s/.test(c)) { i++; continue; }
    if (/[0-9.]/.test(c)) {
      let j = i + 1;
      while (j < s.length && /[0-9.]/.test(s[j])) j++;
      out.push({ t: 'num', v: s.slice(i, j) }); i = j; continue;
    }
    if (s.startsWith('pi', i) && !/[A-Za-z]/.test(s[i + 2] || '')) { out.push({ t: 'id', v: PI }); i += 2; continue; }
    if (s.startsWith('sqrt', i)) { out.push({ t: 'sqrt' }); i += 4; continue; }
    // In algebra every letter is its own quantity: "lw" is l × w, "st" is s × t.
    if (/[A-Za-z]/.test(c)) { out.push({ t: 'id', v: c }); i++; continue; }
    if ('()^/*+-='.includes(c)) { out.push({ t: c }); i++; continue; }
    throw new Error(`unexpected character "${c}"`);
  }
  return out;
}

function parseExponent(tokens, pos) {
  let close = null;
  if (tokens[pos]?.t === '(') { close = ')'; pos++; }
  let sign = 1;
  if (tokens[pos]?.t === '-') { sign = -1; pos++; }
  if (tokens[pos]?.t !== 'num') throw new Error('an exponent needs a number');
  const n = tokens[pos].v; pos++;
  let d = '1';
  if (close && tokens[pos]?.t === '/') { pos++; if (tokens[pos]?.t !== 'num') throw new Error('bad exponent'); d = tokens[pos].v; pos++; }
  if (close) { if (tokens[pos]?.t !== close) throw new Error(`missing ${close}`); pos++; }
  if (n.includes('.') || d.includes('.')) throw new Error('exponents must be whole or a fraction like 1/2');
  return { exp: fr(sign * parseInt(n, 10), parseInt(d, 10)), pos };
}

/** A number token as an exact fraction: "0.5" → 1/2. */
function numFr(v) {
  if (!v.includes('.')) return fr(Number(v));
  const places = v.split('.')[1].length;
  return fr(Math.round(Number(v) * 10 ** places), 10 ** places);
}

/**
 * Parse a formula into { left, right }:
 *   P = 2l + 2w     d = st     s = d/t     C = 5/9(F - 32)     A = pi r^2
 * Letters side by side multiply, `/` divides by the one factor or bracket after it,
 * `^` takes a whole number, `sqrt(…)` is a square root, and + − split a side into terms.
 */
export function parseFormula(src) {
  const tokens = tokenize(src);
  let pos = 0;
  const peek = () => tokens[pos];
  const eat = () => tokens[pos++];

  function parseSide(stopAt) {
    const terms = [];
    let first = true;
    while (pos < tokens.length && !stopAt.includes(peek().t)) {
      let sign = 1;
      if (peek().t === '+') { eat(); }
      else if (peek().t === '-') { eat(); sign = -1; }
      else if (!first) throw new Error('terms must be joined with + or -');
      first = false;
      let t = parseProduct(stopAt);
      if (sign < 0) t = term(neg(t.coef), t.pi, t.factors);
      terms.push(t);
    }
    if (!terms.length) throw new Error('a side cannot be empty');
    return tidySide(terms);
  }

  function parseProduct(stopAt) {
    let t = term(fr(1));
    let any = false;
    while (pos < tokens.length && !stopAt.includes(peek().t) && peek().t !== '+' && peek().t !== '-') {
      if (peek().t === '*') { eat(); continue; }
      let divide = false;
      if (peek().t === '/') { eat(); divide = true; }
      let item = parseItem();
      if (peek()?.t === '^') { eat(); const r = parseExponent(tokens, pos); pos = r.pos; item = powTerm(item, r.exp); }
      if (divide) item = invTerm(item);
      t = mulTerm(t, item);
      any = true;
    }
    if (!any) throw new Error('expected a term');
    return t;
  }

  function parseItem() {
    const tk = eat();
    if (!tk) throw new Error('unexpected end');
    if (tk.t === 'num') return term(numFr(tk.v));
    if (tk.t === 'id') return term(fr(1), 0, [factor(symBase(tk.v))]);
    if (tk.t === 'sqrt') {
      if (peek()?.t !== '(') throw new Error('sqrt needs brackets');
      eat();
      const inner = parseSide([')']);
      if (peek()?.t !== ')') throw new Error('missing )');
      eat();
      return powTerm(asTerm(inner), fr(1, 2));
    }
    if (tk.t === '(') {
      const inner = parseSide([')']);
      if (peek()?.t !== ')') throw new Error('missing )');
      eat();
      return asTerm(inner);
    }
    throw new Error(`unexpected "${tk.t}"`);
  }

  const left = parseSide(['=']);
  if (peek()?.t !== '=') throw new Error('a formula needs an =');
  eat();
  const right = parseSide([]);
  if (pos !== tokens.length) throw new Error('more than one =');
  return { left, right };
}

// ------------------------------------------------------------------ writing it out

/** A number in the working: a whole number, a decimal that ends, or a fraction. */
export function numText(v) {
  if (!Number.isFinite(v)) return '?';
  const r = Math.round(v * 1e6) / 1e6;
  return String(r);
}

const expLatex = (e) => (isOne(e) ? '' : e.d === 1 ? `^{${e.n}}` : `^{${e.n}/${e.d}}`);

function baseLatex(base, opts) {
  if (base.sym !== undefined) {
    const s = opts.sub?.[base.sym];
    if (s !== undefined) return /^-/.test(String(s)) ? `\\left(${s}\\right)` : String(s);
    return base.sym === PI ? '\\pi' : base.sym;
  }
  return `\\left(${sideLatex(base.group, opts)}\\right)`;
}

// Letters sit together (2lw); numbers put in for letters need a × between them.
const joinFactors = (items, opts) => items.join(opts.sub ? ' \\times ' : ' ');

/**
 * A term in KaTeX: whole powers above or below one fraction bar, half powers under
 * one root. `opts.sub` maps a letter to the number put in for it; `opts.abs` drops the
 * sign (the caller writes it as the + or − between terms).
 */
export function termLatex(t, opts = {}) {
  const num = []; const den = []; const rootNum = []; const rootDen = [];
  const c = opts.abs ? { n: Math.abs(t.coef.n), d: t.coef.d } : t.coef;
  const negative = c.n < 0;
  const cn = Math.abs(c.n); const cd = c.d;
  const piTop = t.pi > 0 ? (t.pi === 1 ? '\\pi' : `\\pi^{${t.pi}}`) : '';
  if (cn !== 1 || (t.factors.length === 0 && t.pi === 0)) num.push(`${cn}${piTop}`);
  else if (piTop) num.push(piTop);
  if (cd !== 1) den.push(String(cd));
  if (t.pi < 0) den.push(t.pi === -1 ? '\\pi' : `\\pi^{${-t.pi}}`);
  for (const f of t.factors) {
    const e = f.exp;
    const b = baseLatex(f.base, opts);
    if (e.d === 1) {
      if (e.n > 0) num.push(`${b}${expLatex(e)}`);
      else den.push(`${b}${expLatex(neg(e))}`);
    } else if (e.d === 2) {
      const inner = fr(Math.abs(e.n));
      if (e.n > 0) rootNum.push(`${b}${expLatex(inner)}`);
      else rootDen.push(`${b}${expLatex(inner)}`);
    } else {
      num.push(`${b}^{${frText(e)}}`);
    }
  }
  // A bracketed sum that is the whole top or bottom needs no bracket: the bar does it.
  const unbracket = (items) => (items.length === 1 && /^\\left\((.*)\\right\)$/.test(items[0]) ? [items[0].slice(6, -7)] : items);
  let root = '';
  if (rootNum.length || rootDen.length) {
    const top = rootNum.length ? joinFactors(rootDen.length ? unbracket(rootNum) : rootNum, opts) : '1';
    root = rootDen.length ? `\\sqrt{\\dfrac{${top}}{${joinFactors(unbracket(rootDen), opts)}}}` : `\\sqrt{${top}}`;
  }
  const numItems = den.length && !root ? unbracket(num) : num;
  const top = [joinFactors(numItems, opts), root].filter(Boolean).join(opts.sub && num.length && root ? ' \\times ' : '') || '1';
  const body = den.length ? `\\dfrac{${top}}{${joinFactors(unbracket(den), opts)}}` : top;
  return negative ? `-${body}` : body;
}

/** A whole side: terms joined with + and −. An empty side is 0. */
export function sideLatex(side, opts = {}) {
  if (!side.length) return '0';
  return side.map((t, i) => {
    const body = termLatex(t, { ...opts, abs: true });
    const negative = t.coef.n < 0;
    if (i === 0) return negative ? `-${body}` : body;
    return `${negative ? ' - ' : ' + '}${body}`;
  }).join('');
}

export const formulaLatex = (eq, opts = {}) => `${sideLatex(eq.left, opts)} = ${sideLatex(eq.right, opts)}`;

/**
 * A side written the way a student types it: "(P - 2w)/2", "d/s", "9C/5 + 32",
 * "(12 - 2x)/3". It reads back through utils/mathEquivalence.js.
 */
export function sidePlain(side) {
  if (!side.length) return '0';
  return side.map((t, i) => {
    const body = termPlain(t);
    const negative = t.coef.n < 0;
    if (i === 0) return negative ? `-${body}` : body;
    return `${negative ? ' - ' : ' + '}${body}`;
  }).join('');
}

function termPlain(t) {
  const num = []; const den = [];
  const cn = Math.abs(t.coef.n); const cd = t.coef.d;
  if (cn !== 1 || (t.factors.length === 0 && t.pi === 0)) num.push(String(cn));
  if (t.pi > 0) num.push(t.pi === 1 ? 'pi' : `pi^${t.pi}`);
  if (cd !== 1) den.push(String(cd));
  if (t.pi < 0) den.push(t.pi === -1 ? 'pi' : `pi^${-t.pi}`);
  let root = null;
  const rootNum = []; const rootDen = [];
  for (const f of t.factors) {
    const b = f.base.sym === PI ? 'pi' : f.base.sym !== undefined ? f.base.sym : `(${sidePlain(f.base.group)})`;
    const e = f.exp;
    if (e.d === 1) {
      const k = Math.abs(e.n);
      (e.n > 0 ? num : den).push(k === 1 ? b : `${b}^${k}`);
    } else if (e.d === 2) {
      const k = Math.abs(e.n);
      (e.n > 0 ? rootNum : rootDen).push(k === 1 ? b : `${b}^${k}`);
    }
  }
  if (rootNum.length || rootDen.length) {
    const top = rootNum.join('') || '1';
    root = rootDen.length ? `sqrt(${top}/${rootDen.length > 1 ? `(${rootDen.join('')})` : rootDen[0]})` : `sqrt(${top})`;
  }
  // Letters sit together ("2lw"); "pi" and "sqrt" are words, so a space keeps them apart.
  const glue = (items) => items.reduce((acc, x) => acc + (acc && (x === 'pi' || acc.endsWith('pi') || x.startsWith('sqrt')) ? ' ' : '') + x, '');
  const top = glue([...num, ...(root ? [root] : [])]) || '1';
  if (!den.length) return top;
  const bottom = den.length > 1 ? `(${glue(den)})` : den[0];
  return `${top}/${bottom}`;
}

// ------------------------------------------------------------------ moves

/**
 * The moves, each done to BOTH sides:
 *   { kind: 'mul' | 'div', term }   multiply or divide by a letter, a number or π
 *   { kind: 'add' | 'sub', term }   add or take away a whole term
 *   { kind: 'square' } { kind: 'sqrt' }
 *   { kind: 'swap' }                turn it round: the left side and the right side change places
 */
export function applyMove(eq, move) {
  switch (move.kind) {
    case 'mul': return { left: tidySide(mulSide(eq.left, move.term)), right: tidySide(mulSide(eq.right, move.term)) };
    case 'div': {
      const inv = invTerm(move.term);
      return { left: tidySide(mulSide(eq.left, inv)), right: tidySide(mulSide(eq.right, inv)) };
    }
    case 'add': return { left: tidySide(addTerm(eq.left, move.term)), right: tidySide(addTerm(eq.right, move.term)) };
    case 'sub': {
      const n = term(neg(move.term.coef), move.term.pi, move.term.factors);
      return { left: tidySide(addTerm(eq.left, n)), right: tidySide(addTerm(eq.right, n)) };
    }
    case 'square': return { left: tidySide(powSide(eq.left, fr(2))), right: tidySide(powSide(eq.right, fr(2))) };
    case 'sqrt': return { left: tidySide(powSide(eq.left, fr(1, 2))), right: tidySide(powSide(eq.right, fr(1, 2))) };
    case 'swap': return { left: eq.right, right: eq.left };
    default: throw new Error(`unknown move ${move.kind}`);
  }
}

/** How a move is written under each side: "− 2w", "÷ 2", "× t", "√". */
export function moveLatex(move) {
  const by = !move.term ? '' : move.term.coef.n < 0 ? `\\left(${termLatex(move.term)}\\right)` : termLatex(move.term);
  switch (move.kind) {
    // The thin space keeps "− 2w" looking like Unit 1's "− 9", not a minus sign stuck on.
    case 'mul': return `\\times\\, ${by}`;
    case 'div': return `\\div\\, ${by}`;
    case 'add': return `+\\, ${termLatex(move.term)}`;
    case 'sub': return `-\\, ${termLatex(move.term)}`;
    case 'square': return '(\\;\\;)^{2}';
    case 'sqrt': return '\\sqrt{\\;\\;\\;}';
    default: return '';
  }
}

/** The words for a move, as the margin says them. */
export function moveWords(move) {
  const n = move.term ? `${move.term.coef.n < 0 ? '−' : ''}${termPlain(move.term).replace(/pi/g, 'π').replace(/ /g, '')}` : '';
  switch (move.kind) {
    case 'sub': return `take ${n} from both sides`;
    case 'add': return `add ${n} to both sides`;
    case 'mul': return `multiply both sides by ${n}`;
    case 'div': return `divide both sides by ${n}`;
    case 'square': return 'square both sides';
    case 'sqrt': return 'square root both sides';
    case 'swap': return 'turn it round';
    default: return '';
  }
}

/** Solved when one side is the bare target and the other side does not mention it. */
export function isIsolated(eq, target) {
  const bareL = eq.left.length === 1 && isBareSymbol(eq.left[0], target);
  const bareR = eq.right.length === 1 && isBareSymbol(eq.right[0], target);
  return (bareL && !contains(eq.right, target)) || (bareR && !contains(eq.left, target));
}

/** Solved with the target on the left, as every answer is written. */
export const isDone = (eq, target) => eq.left.length === 1 && isBareSymbol(eq.left[0], target) && !contains(eq.right, target);

/** The side that gives the target once it is alone, or null. */
export function solvedSide(eq, target) {
  if (!isIsolated(eq, target)) return null;
  return eq.left.length === 1 && isBareSymbol(eq.left[0], target) ? eq.right : eq.left;
}

/**
 * The chips a student may use, read off the formula as it stands: letters and numbers
 * to multiply or divide by, and whole terms to add or take away.
 */
export function chipsOf(eq) {
  const factors = [];
  const seen = new Set();
  const push = (chip) => { const k = termKey(chip) + frText(chip.coef); if (!seen.has(k)) { seen.add(k); factors.push(chip); } };
  const scan = (side) => {
    for (const t of side) {
      for (const f of t.factors) {
        if (f.base.sym !== undefined) push(term(fr(1), 0, [factor(f.base, fr(1))]));
        else scan(f.base.group);
      }
      if (t.pi !== 0) push(term(fr(1), 1));
      if (!isOne({ n: Math.abs(t.coef.n), d: 1 })) push(term(fr(Math.abs(t.coef.n))));
      if (t.coef.d !== 1) push(term(fr(t.coef.d)));
    }
  };
  scan(eq.left); scan(eq.right);
  const terms = [];
  const seenT = new Set();
  for (const side of [eq.left, eq.right]) {
    if (side.length < 2) continue;
    for (const t of side) {
      const chip = term({ n: Math.abs(t.coef.n), d: t.coef.d }, t.pi, t.factors.map((f) => ({ ...f })));
      const k = termKey(chip) + frText(chip.coef);
      if (!seenT.has(k)) { seenT.add(k); terms.push(chip); }
    }
  }
  return { factors, terms };
}

// ------------------------------------------------------------------ the taught strategy

/**
 * The next move, the way the lesson teaches it:
 *   0. the letter you want on the right only: turn it round
 *   1. a term added to it or taken from it: take it away / add it
 *   2. it is under a square root: square both sides
 *   3. it is on the bottom of a fraction: multiply it up
 *   4. a fraction in front (5/9, 1/2): multiply by the bottom number
 *   5. anything else dividing it: multiply; then anything multiplying it: divide
 *   6. it is squared: square root both sides
 * Null when it is alone (on the left), or when no taught move helps (on both sides,
 * or a power this cannot undo).
 */
export function suggestMove(eq, target) {
  const inL = contains(eq.left, target); const inR = contains(eq.right, target);
  if (inL && inR) return null;
  if (!inL && !inR) return null;
  if (!inL) return { kind: 'swap' };
  if (isDone(eq, target)) return null;
  const S = eq.left;
  const O = eq.right;

  if (S.length > 1) {
    const other = S.find((t) => !contains([t], target));
    if (!other) return null;
    const mag = term({ n: Math.abs(other.coef.n), d: other.coef.d }, other.pi, other.factors);
    return { kind: other.coef.n < 0 ? 'add' : 'sub', term: mag };
  }
  const T = S[0];
  const tf = T.factors.find((f) => f.base.sym === target);
  const coefDen = T.coef.d > 1 && T.pi === 0 ? { kind: 'mul', term: term(fr(T.coef.d)) } : null;
  if (!tf) {
    // The letter is inside a bracket, 5/9(F − 32): free the bracket. Multiply away a
    // fraction's bottom, then whatever divides the bracket, then divide by what multiplies it.
    const gf = T.factors.find((f) => f.base.group !== undefined && contains(f.base.group, target));
    if (!gf || !isOne(gf.exp)) return null;
    if (coefDen) return coefDen;
    const rest = T.factors.filter((f) => f !== gf);
    const under = rest.find((f) => f.exp.n < 0);
    if (under) return { kind: 'mul', term: term(fr(1), 0, [factor(under.base, neg(under.exp))]) };
    if (!isOne(T.coef) || T.pi !== 0) return { kind: 'div', term: term({ n: T.coef.n, d: 1 }, T.pi, []) };
    const by = rest.find((f) => f.exp.n > 0);
    if (by) return { kind: 'div', term: term(fr(1), 0, [factor(by.base, by.exp)]) };
    return null;
  }

  if (tf.exp.d === 2) return { kind: 'square' };
  if (tf.exp.d !== 1) return null;
  if (tf.exp.n < 0) return { kind: 'mul', term: term(fr(1), 0, [factor(tf.base, neg(tf.exp))]) };

  if (coefDen) return coefDen;
  const others = T.factors.filter((f) => f.base.sym !== target);
  const below = others.find((f) => f.exp.n < 0);
  if (below) return { kind: 'mul', term: term(fr(1), 0, [factor(below.base, neg(below.exp))]) };
  // A number or π in front goes before the letters beside it: ÷ 2 before ÷ b.
  if (!isOne(T.coef) || T.pi !== 0) return { kind: 'div', term: term(T.coef, T.pi, []) };
  const beside = others.find((f) => f.exp.n > 0);
  if (beside) return { kind: 'div', term: term(fr(1), 0, [factor(beside.base, beside.exp)]) };

  if (tf.exp.n === 2) {
    try { powSide(O, fr(1, 2)); } catch { return null; }
    return { kind: 'sqrt' };
  }
  return null;
}

/** The taught moves from a formula to its answer: [{ eq, move }] then the last eq. */
export function strategy(eq, target, limit = 12) {
  const steps = [];
  let cur = eq;
  while (!isDone(cur, target) && steps.length < limit) {
    const m = suggestMove(cur, target);
    if (!m) break;
    steps.push({ eq: cur, move: m });
    cur = applyMove(cur, m);
  }
  return { steps, end: cur, solved: isDone(cur, target) };
}

/** Both-sides moves the taught strategy needs (turning round is free). */
export const parMoves = (eq, target) => {
  const s = strategy(eq, target);
  return s.solved ? s.steps.filter((x) => x.move.kind !== 'swap').length : null;
};

/** Why a move is the right one, in the student's words. */
export function reasonFor(move, eq, target) {
  const chip = move.term ? termLatex(move.term) : '';
  switch (move.kind) {
    case 'swap': return `$${target}$ is on the right. Turn it round: the same formula, with $${target}$ on the left.`;
    case 'sub': return `$${chip}$ is added to the $${target}$ term. Take it away from both sides.`;
    case 'add': return `$${chip}$ is taken away on the $${target}$ side. Add it to both sides.`;
    case 'square': return 'Squaring undoes a square root.';
    case 'sqrt': return `$${target}$ is squared. A square root undoes a square.`;
    case 'mul': {
      const f = move.term.factors[0];
      if (f && f.base.sym === target) return `$${target}$ is on the bottom. Multiply both sides by $${target}$ to bring it up.`;
      return `The $${target}$ side is divided by $${chip}$. Multiply both sides by $${chip}$.`;
    }
    case 'div': return `$${chip}$ multiplies $${target}$. Divide both sides by $${chip}$.`;
    default: return '';
  }
}

// ------------------------------------------------------------------ numbers

/** Evaluate a side with { letter: number }. Throws on a letter with no value. */
export function evalSide(side, values) {
  return side.reduce((sum, t) => sum + evalTerm(t, values), 0);
}

export function evalTerm(t, values) {
  let v = (t.coef.n / t.coef.d) * Math.PI ** t.pi;
  for (const f of t.factors) {
    const base = f.base.sym === PI ? Math.PI : f.base.sym !== undefined ? values[f.base.sym] : evalSide(f.base.group, values);
    if (base === undefined || base === null || Number.isNaN(base)) throw new Error(`no value for ${f.base.sym ?? 'bracket'}`);
    v *= base ** (f.exp.n / f.exp.d);
  }
  return v;
}

/** A spread of made-up values for the proofs, different for each letter. */
function probeValue(sym, k = 0) {
  let h = 0;
  for (const ch of `${sym}${k}`) h = (h * 31 + ch.charCodeAt(0)) % 9973;
  return 1 + ((h * 7919) % 97) / 13;
}

/**
 * Problems with one rearranging, as strings: it must parse, have the letter, be solved
 * by the taught strategy, and the answer must mean the same as the formula (made-up
 * values for the other letters, the answer worked out, then the formula must balance).
 */
export function checkRearrange(formula, target) {
  let eq;
  try { eq = parseFormula(formula); } catch (e) { return [`"${formula}": ${e.message}`]; }
  if (!contains(eq.left, target) && !contains(eq.right, target)) return [`"${formula}" has no ${target}`];
  const s = strategy(eq, target);
  if (!s.solved) return [`"${formula}" cannot be solved for ${target} by the taught moves`];
  const out = [];
  for (let k = 0; k < 3; k++) {
    const vals = {};
    for (const sym of [...symbolsOf(eq.left), ...symbolsOf(eq.right)]) vals[sym] = probeValue(sym, k);
    try {
      vals[target] = evalSide(s.end.right, vals);
      const L = evalSide(eq.left, vals); const R = evalSide(eq.right, vals);
      if (Math.abs(L - R) > 1e-9 * Math.max(1, Math.abs(L), Math.abs(R))) { out.push(`rearranging "${formula}" for ${target} changed its meaning`); break; }
    } catch (e) { out.push(`"${formula}": ${e.message}`); break; }
  }
  return out;
}

/** The formula worked: { start, steps, end, answer (latex), plain (typed form), par }. Throws when it cannot be solved. */
export function solveFormula(formula, target) {
  const start = parseFormula(formula);
  const s = strategy(start, target);
  if (!s.solved) throw new Error(`"${formula}" cannot be solved for ${target}`);
  return {
    start,
    steps: s.steps,
    end: s.end,
    answer: `${target} = ${sideLatex(s.end.right)}`,
    plain: sidePlain(s.end.right),
    par: s.steps.filter((x) => x.move.kind !== 'swap').length,
  };
}

// ------------------------------------------------------------------ typed answers

/**
 * What a student typed, read as one or two sides: "(P - 2w)/2" is one; a whole line
 * such as "l = (P-2w)/2" or "d = st" is two, and either may be the answer. A capital
 * typed small (p for P) is read as the capital when the formula has only the capital.
 * Returns null when it cannot be read.
 */
export function readTyped(raw, { letters = [] } = {}) {
  let s = String(raw ?? '').trim().replace(/[−–]/g, '-').replace(/÷/g, '/').replace(/×/g, '*').replace(/\$/g, '');
  if (!s) return null;
  s = s.replace(/[A-Za-z]+/g, (w) => (w === 'pi' || w === 'sqrt' ? w : [...w].map((ch) => {
    if (letters.includes(ch)) return ch;
    const other = ch === ch.toLowerCase() ? ch.toUpperCase() : ch.toLowerCase();
    return letters.includes(other) ? other : ch;
  }).join('')));
  const parts = s.split('=');
  if (parts.length > 2) return null;
  try { return parts.map((x) => parseFormula(`0 = ${x}`).right); } catch { return null; }
}

/** Do two sides have the same value for every value of their letters? */
export function sameValue(a, b) {
  const syms = [...new Set([...symbolsOf(a), ...symbolsOf(b)])];
  let ok = 0;
  for (let k = 0; k < 8 && ok < 5; k++) {
    const vals = Object.fromEntries(syms.map((sym, i) => [sym, probeValue(sym, k + i)]));
    let x; let y;
    try { x = evalSide(a, vals); y = evalSide(b, vals); } catch { return false; }
    if (!Number.isFinite(x) || !Number.isFinite(y)) continue;
    if (Math.abs(x - y) > 1e-9 * Math.max(1, Math.abs(x), Math.abs(y))) return false;
    ok++;
  }
  return ok >= 3;
}

/** A side from its typed form ('(P - 2w)/2'), or the side itself. */
export const asSide = (want) => (typeof want === 'string' ? parseFormula(`0 = ${want}`).right : want);

/**
 * Mark a typed expression against the one wanted (a side, or its typed form):
 * { ok: true } or { code }: 'empty', 'unreadable', 'target' (the wanted letter is still
 * in it) or 'wrong'. `letters` are the formula's letters, for reading p as P.
 */
export function markTyped(raw, want, { target, letters } = {}) {
  if (!String(raw ?? '').trim()) return { code: 'empty' };
  const wantSide = asSide(want);
  const all = letters || symbolsOf(wantSide).concat(target ? [target] : []);
  const got = readTyped(raw, { letters: all });
  if (!got) return { code: 'unreadable' };
  // A whole line is right when either side of it is the answer ("t = d/s", "d = st").
  let leftover = false;
  for (const side of got) {
    if (target && contains(side, target) && !contains(wantSide, target)) { leftover = true; continue; }
    if (sameValue(side, wantSide)) return { ok: true };
  }
  return { code: leftover && got.length === 1 ? 'target' : 'wrong' };
}
