// unit/src/tasks/chemWidgets.jsx (from the Dashboard, 14 December 2026)
// Shared chemistry rendering + tile styling for the Formulae (FormulaWrite) and
// Equations (SymbolEquation) tasks, so both read as one polished system.
//
// Chemistry is written with real typography: element counts as SUBSCRIPTS
// (PbBr₂) and ion charges as SUPERSCRIPTS (Pb²⁺, SO₄²⁻). We render <sub>/<sup>
// rather than baking Unicode, so it stays crisp at any size and is easy to author.

/** Render a formula string with numeric subscripts: "PbBr2" → Pb Br₂, "Al2O3" → Al₂O₃. */
export function Formula({ text, className = '' }) {
  if (text === null || text === undefined || text === '') {
    return <span className="text-slate-300 dark:text-slate-600">—</span>;
  }
  const parts = String(text).split(/(\d+)/g).filter((p) => p !== '');
  return (
    <span className={`font-mono font-black tracking-tight ${className}`}>
      {parts.map((p, i) =>
        /^\d+$/.test(p)
          ? <sub key={i} className="text-[0.68em] font-black">{p}</sub>
          : <span key={i}>{p}</span>
      )}
    </span>
  );
}

/**
 * Render an ion charge at the top right of its symbol: mag 2, sign '+' → ²⁺ ; mag 1 → just the sign.
 * Not <sup>: inside the Ion's flex row a <sup> is lifted twice and floats above the symbol
 * (seen in PRA Learn's Formulae, 14 December 2026), so it is a small span at the row's top.
 */
export function Charge({ mag, sign, className = '' }) {
  if (!sign) return null;
  return <span className={`text-[0.62em] font-black leading-none mt-[0.1em] ml-[1px] ${className}`}>{mag > 1 ? mag : ''}{sign === '+' ? '+' : '−'}</span>;
}

/** An ion written in full: symbol + superscript charge, e.g. Pb²⁺, Br⁻, SO₄²⁻. */
export function Ion({ symbol, mag, sign, className = '' }) {
  return (
    <span className={`inline-flex items-start font-mono font-black ${className}`}>
      <Formula text={symbol} />
      <Charge mag={mag} sign={sign} />
    </span>
  );
}

/** One species in an equation: optional coefficient + formula, e.g. 2NaCl. */
export function Species({ coeff, formula, className = '' }) {
  return (
    <span className={`inline-flex items-baseline ${className}`}>
      {Number(coeff) > 1 && <span className="font-mono font-black mr-[1px]">{coeff}</span>}
      <Formula text={formula} />
    </span>
  );
}

/**
 * Render one side of an equation, e.g. "CH4(g) + 2O2(g)".
 *
 * The two digits in "2O2" mean opposite things and must not look alike: the
 * LEADING one is a coefficient (full size, how many molecules) and the trailing
 * one is a subscript (part of the formula). `Formula` subscripts every digit it
 * meets, so each species is split first — peel off the coefficient, hand the
 * rest to `Formula`, and keep the state symbol upright at full size.
 * Shared by Energy Diagrams and Rate Reader.
 */
export function EquationSide({ text, className = '' }) {
  const species = String(text).split(/\s*\+\s*/).filter(Boolean);
  return (
    <span className={`inline-flex items-baseline flex-wrap justify-center gap-x-1 ${className}`}>
      {species.map((sp, i) => {
        const [, coeff, rest] = /^(\d*)([\s\S]*)$/.exec(sp.trim());
        const parts = rest.split(/(\([slgaq]+\))/g).filter((p) => p !== '');
        return (
          <span key={i} className="inline-flex items-baseline">
            {i > 0 && <span className="font-black text-slate-400 mr-1">+</span>}
            {coeff && <span className="font-mono font-black">{coeff}</span>}
            {parts.map((p, j) =>
              /^\([slgaq]+\)$/.test(p)
                ? <span key={j} className="font-mono font-bold opacity-70">{p}</span>
                : <Formula key={j} text={p} />
            )}
          </span>
        );
      })}
    </span>
  );
}

// The shared teal palette moved to ./chemPalette — this module exports only
// components, which is what lets fast refresh hot-swap it.
