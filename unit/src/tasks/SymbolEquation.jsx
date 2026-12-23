import { useState, useMemo } from 'react';
import {
  FlaskConical, CheckCircle2, XCircle, ArrowRight, Trophy, Construction, Lightbulb, Hand, Eye,
} from 'lucide-react';
import TopBar from '../components/TopBar';
import { balanceReport } from '../utils/chemFormula';
import { Formula, Species } from './chemWidgets';
import { CHEM } from './chemPalette';

/* ------------------------------------------------------------------ *
 * SYMBOL EQUATIONS — "turn the word equation into a balanced symbol
 * equation."
 *
 * From the Dashboard (SYMBOL_EQ, IGCSE Chemistry), brought to PRA Learn for
 * IGCSE Chemistry 6.2 on 14 December 2026. The screen is the Dashboard's; the
 * marking now works like Spectator Strike's: two tries, then the answer is
 * filled in, a "Show me", and the task carries on where it was left.
 *
 * The student is given a word equation (e.g. "sodium chloride → sodium +
 * chlorine") and one slot per reactant and product. For each slot they pick a
 * FORMULA from a shared candidate bank and set a whole-number COEFFICIENT
 * (1–6). Nothing is compared to a stored string: the component parses every
 * chosen formula into atom counts (src/utils/chemFormula.js) and DERIVES two
 * things — do the chosen formulae match the target species, and does the built
 * equation balance atom-for-atom.
 *
 * Reads a unit's `symbolEq`:
 *   { title, items: [{ id, wordEquation, reactants:[{formula,coeff}], products:[…], bank:[…], hint, note }] }
 *   (a bare array of items is read too). `hint` is shown WHILE the student works,
 *   so it must not contain the answer; `note` is shown once the item is finished.
 *
 * A WRONG CHECK names the slip: a formula that is not in the word equation (its
 * slot turns red), or, with every formula right, the elements that do not
 * balance yet. A second wrong check fills the answer in.
 *
 * SCORING. An item is worth 1 when it is built right, ½ when the answer was
 * filled in (a second wrong check, or Show me). The blob is { itemId: score },
 * saved after every item (`onProgress`); the task reopens on the first item
 * not yet done. XP is the mean item score, scaled from nativeMax 10.
 * ------------------------------------------------------------------ */

/** One slot: a big coefficient stepper + a formula, styled by state. */
function Slot({ side, idx, ans, selected, locked, verdict, onSelect, onCoeff }) {
  const isSel = !locked && selected?.side === side && selected?.idx === idx;
  const border = verdict === true ? 'border-[#58a700] bg-[#58cc02]/10'
    : verdict === false ? 'border-[#ff4b4b] bg-[#ff4b4b]/5'
      : isSel ? 'border-[#0087a8] ring-4 ring-[#0087a8]/20 bg-white dark:bg-slate-900'
        : ans.formula ? 'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900'
          : 'border-dashed border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900/50';
  return (
    <span className={`inline-flex items-stretch rounded-2xl border-2 overflow-hidden transition-all ${border}`}>
      {/* coefficient stepper */}
      <span className="flex flex-col justify-center border-r-2 border-slate-200/70 dark:border-slate-700">
        <button disabled={locked} onClick={() => onCoeff(side, idx, +1)} aria-label="bigger number in front"
          className="flex min-h-[34px] min-w-[40px] items-center justify-center text-slate-500 hover:text-[#0087a8] disabled:opacity-40 text-xs font-black leading-none">▲</button>
        <button disabled={locked} onClick={() => onCoeff(side, idx, -1)} aria-label="smaller number in front"
          className="flex min-h-[34px] min-w-[40px] items-center justify-center text-slate-500 hover:text-[#0087a8] disabled:opacity-40 text-xs font-black leading-none border-t-2 border-slate-200/70 dark:border-slate-700">▼</button>
      </span>
      {/* coefficient + formula (tap to select) */}
      <button disabled={locked} onClick={() => onSelect(side, idx)}
        className="flex items-center gap-0.5 pl-2 pr-3 py-2 min-w-[4.2rem] justify-center">
        <span className={`text-2xl font-mono font-black tabular-nums ${ans.coeff > 1 ? 'text-slate-800 dark:text-slate-100' : 'text-slate-300 dark:text-slate-600'}`}>
          {ans.coeff}
        </span>
        <span className="text-2xl text-slate-800 dark:text-slate-100">
          {ans.formula ? <Formula text={ans.formula} /> : <span className="text-slate-300 dark:text-slate-600 text-base font-black">tap</span>}
        </span>
      </button>
    </span>
  );
}

function EquationSide({ side, answers, selected, locked, marks, onSelect, onCoeff }) {
  return (
    <div className="flex flex-wrap items-center gap-x-1.5 gap-y-2 justify-center">
      {answers.map((ans, idx) => (
        <span key={idx} className="inline-flex items-center gap-1.5">
          {idx > 0 && <span className="text-2xl font-black text-slate-400">+</span>}
          <Slot side={side} idx={idx} ans={ans} selected={selected} locked={locked} verdict={marks?.[`${side}${idx}`]}
            onSelect={onSelect} onCoeff={onCoeff} />
        </span>
      ))}
    </div>
  );
}

const emptyFor = (it) => ({
  r: (it.reactants || []).map(() => ({ coeff: 1, formula: null })),
  p: (it.products || []).map(() => ({ coeff: 1, formula: null })),
});
const answerFor = (it) => ({
  r: it.reactants.map((s) => ({ coeff: Number(s.coeff) || 1, formula: s.formula })),
  p: it.products.map((s) => ({ coeff: Number(s.coeff) || 1, formula: s.formula })),
});

export default function SymbolEquation({ pool, savedData = {}, onProgress, onComplete, onQuit }) {
  const items = useMemo(() => (Array.isArray(pool) ? pool : pool?.items || []).filter((it) => it?.reactants && it?.products), [pool]);
  const idOf = (it, i) => it.id || `eq-${i}`;

  const [results, setResults] = useState(() => {
    const init = {};
    for (const [id, score] of Object.entries(savedData || {})) if (Number.isFinite(Number(score))) init[id] = Number(score);
    return init;
  });
  const [pos, setPos] = useState(() => {
    const i = items.findIndex((it, k) => savedData?.[idOf(it, k)] == null);
    return i === -1 ? 0 : i;
  });
  const [cur, setCur] = useState(() => (items[pos] ? emptyFor(items[pos]) : { r: [], p: [] }));
  const [selected, setSelected] = useState({ side: 'r', idx: 0 });
  const [wrongs, setWrongs] = useState(0);
  const [marks, setMarks] = useState({});
  const [msg, setMsg] = useState(null);        // { ok } | { bad, text } | { shown, text }
  const [done, setDone] = useState(false);     // this item is finished
  const [ended, setEnded] = useState(false);

  const item = items[pos];
  const isLast = pos >= items.length - 1;

  if (!items.length) {
    return (
      <div className="h-screen bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center p-6 text-center">
        <div className="w-16 h-16 bg-cyan-100 dark:bg-cyan-900/30 rounded-full flex items-center justify-center mb-4">
          <Construction className="w-8 h-8 text-[#0087a8]" strokeWidth={2.5} />
        </div>
        <h2 className="text-2xl font-black text-slate-800 dark:text-slate-100 mb-2">No equations yet</h2>
        <button onClick={onQuit} className="mt-4 px-6 py-3 bg-[#0087a8] text-white rounded-xl font-black text-base uppercase tracking-widest border-b-[4px] border-[#026e88] active:border-b-0 active:translate-y-[4px]">Back</button>
      </div>
    );
  }

  /* ------------------------------------------------------------ building */
  const edit = (next) => { setCur(next); setMarks({}); if (msg?.bad) setMsg(null); };
  const selectSlot = (side, sIdx) => { if (!done) setSelected({ side, idx: sIdx }); };
  const placeFormula = (formula) => {
    if (done || !selected) return;
    const side = selected.side;
    const merged = { ...cur, [side]: cur[side].map((s, i) => (i === selected.idx ? { ...s, formula } : s)) };
    edit(merged);
    // On to the next empty slot, so the bank can be tapped straight through.
    const order = [...cur.r.map((_, i) => ({ side: 'r', idx: i })), ...cur.p.map((_, i) => ({ side: 'p', idx: i }))];
    setSelected(order.find((o) => !merged[o.side][o.idx].formula) || null);
  };
  const bumpCoeff = (side, sIdx, delta) => {
    if (done) return;
    edit({ ...cur, [side]: cur[side].map((s, i) => (i === sIdx ? { ...s, coeff: Math.max(1, Math.min(6, s.coeff + delta)) } : s)) });
    setSelected({ side, idx: sIdx });
  };
  const allFilled = cur.r.every((s) => s.formula) && cur.p.every((s) => s.formula);

  /* ------------------------------------------------------------ marking */
  const summary = (res) => {
    const total = items.reduce((s, it, i) => s + (res[idOf(it, i)] || 0), 0);
    const raw = Math.round((total / items.length) * 10);
    const log = items.map((it, i) => ({ itemId: idOf(it, i), correct: res[idOf(it, i)] === 1 }));
    return { raw, blob: { ...res }, log };
  };
  const settleItem = (score, nextMsg, filled) => {
    if (filled) setCur(answerFor(item));
    setDone(true);
    setMsg(nextMsg);
    setSelected(null);
    const next = { ...results, [idOf(item, pos)]: score };
    setResults(next);
    const { raw, blob, log } = summary(next);
    onProgress?.(raw, blob, { items: log });
  };

  const check = () => {
    const built = { reactants: cur.r.filter((s) => s.formula), products: cur.p.filter((s) => s.formula) };
    const formulaeRight = sameFormulae(built.reactants, item.reactants) && sameFormulae(built.products, item.products);
    // Right means the formulae AND the item's numbers: a right equation doubled balances too.
    const exact = sameSpecies(built.reactants, item.reactants) && sameSpecies(built.products, item.products);
    const report = safeBalance(cur);
    if (exact && report.balanced) { settleItem(1, { ok: true }); return; }
    // What went wrong, in one sentence: a formula first, then the balance.
    let text;
    const m = {};
    if (!formulaeRight) {
      const want = { r: item.reactants.map((s) => s.formula), p: item.products.map((s) => s.formula) };
      for (const side of ['r', 'p']) cur[side].forEach((s, i) => { m[`${side}${i}`] = want[side].includes(s.formula); });
      text = 'A formula in red is not right. Read the word equation again, and check the charges on the ions.';
    } else {
      text = report.offenders.length
        ? `The formulae are right, but the atoms do not balance yet. Count the ${report.offenders.join(' and ')} atoms on each side.`
        : 'It balances, but the numbers in front can be smaller. Use the smallest whole numbers.';
    }
    if (wrongs >= 1) { settleItem(0.5, { shown: true, text: `${text} The answer is filled in for you.` }, true); return; }
    setWrongs(1);
    setMarks(m);
    setMsg({ bad: true, text });
  };
  const showMe = () => settleItem(0.5, { shown: true, text: 'Filled in for you. Read it through before you go on.' }, true);

  const goNext = () => {
    const n = pos + 1;
    setPos(n);
    setCur(emptyFor(items[n]));
    setSelected({ side: 'r', idx: 0 });
    setWrongs(0); setMarks({}); setMsg(null); setDone(false);
  };
  const finish = () => {
    if (ended) return;
    setEnded(true);
    const { raw, blob, log } = summary(results);
    onComplete?.(raw, blob, { items: log });
  };
  // The X keeps whatever has been done; with nothing done it just closes.
  const quit = () => (Object.keys(results).length ? finish() : onQuit?.());

  const firstTime = items.filter((it, i) => results[idOf(it, i)] === 1).length;
  const placed = done ? [] : [...cur.r, ...cur.p].map((s) => s.formula).filter(Boolean);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 font-sans transition-colors duration-300">
      <TopBar onQuit={quit} modeTitle={pool?.title || 'Equations'} current={pos + (done ? 1 : 0)} total={items.length} />

      <div className="flex-1 w-full max-w-2xl lg:max-w-4xl mx-auto p-3 sm:p-5 pb-10 flex flex-col gap-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 rounded-xl px-3 py-1.5 border-2" style={{ borderColor: CHEM.teal, backgroundColor: CHEM.tealSoft }}>
            <FlaskConical className="w-4 h-4" style={{ color: CHEM.tealDark }} strokeWidth={2.5} />
            <span className="font-black text-sm text-slate-800 dark:text-slate-100">Equation {pos + 1} of {items.length}</span>
          </div>
          <div className="text-xs font-black uppercase tracking-widest text-slate-400">{firstTime} / {items.length} right</div>
        </div>

        {/* word equation */}
        <div className="rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm px-5 py-4 text-center">
          <div className="text-[12px] font-black uppercase tracking-[0.2em] text-slate-400 mb-1">Word equation</div>
          <div className="text-lg sm:text-xl font-black text-slate-800 dark:text-slate-100 leading-snug">{item.wordEquation}</div>
        </div>

        {/* the builder */}
        <div className="rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm px-4 py-5">
          <div className="text-[12px] font-black uppercase tracking-[0.2em] text-slate-400 mb-3 text-center">
            Build the balanced symbol equation
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <EquationSide side="r" answers={cur.r} selected={selected} locked={done} marks={done ? null : marks}
              onSelect={selectSlot} onCoeff={bumpCoeff} />
            <span className="text-3xl font-black text-slate-400 px-1">→</span>
            <EquationSide side="p" answers={cur.p} selected={selected} locked={done} marks={done ? null : marks}
              onSelect={selectSlot} onCoeff={bumpCoeff} />
          </div>

          {/* formula bank */}
          {!done && (
            <div className="mt-5 pt-4 border-t-2 border-dashed border-slate-200 dark:border-slate-700">
              <div className="flex items-center justify-center gap-1.5 text-[12px] font-black uppercase tracking-[0.18em] text-slate-400 mb-2.5">
                <Hand className="w-3.5 h-3.5" strokeWidth={2.5} />
                {selected ? 'Now tap a formula' : 'Tap a slot above, then a formula'}
              </div>
              <div className="flex flex-wrap gap-2 justify-center">
                {(item.bank || []).map((f) => (
                  <button key={f} onClick={() => placeFormula(f)} disabled={!selected}
                    className={`px-3.5 py-2 rounded-xl border-2 text-lg bg-white dark:bg-slate-900 border-b-[4px] transition-all
                      border-slate-300 dark:border-slate-600 text-slate-800 dark:text-slate-100
                      ${selected ? 'active:translate-y-[3px] active:border-b-2 hover:border-[#0087a8]' : 'opacity-40 cursor-not-allowed'}
                      ${placed.includes(f) ? 'opacity-50' : ''}`}>
                    <Formula text={f} />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* the hint, while working; the note names the answer, so it waits for the end */}
        {item.hint && !done && !msg && (
          <div className="flex items-start gap-2 rounded-xl border-2 p-2.5" style={{ borderColor: CHEM.teal, backgroundColor: `${CHEM.teal}12` }}>
            <Lightbulb className="w-5 h-5 shrink-0 mt-0.5" style={{ color: CHEM.tealDark }} strokeWidth={2.5} />
            <div className="text-sm font-bold text-slate-600 dark:text-slate-300 leading-snug">{item.hint}</div>
          </div>
        )}

        {msg && (
          <div className="flex items-start gap-2 rounded-xl border-2 p-3"
            style={{ borderColor: msg.ok ? CHEM.green : msg.shown ? CHEM.amber : CHEM.red, backgroundColor: msg.ok ? `${CHEM.green}1f` : msg.shown ? `${CHEM.amber}1a` : `${CHEM.red}14` }}>
            {msg.ok ? <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" style={{ color: CHEM.greenDark }} strokeWidth={2.5} />
              : msg.shown ? <Eye className="w-5 h-5 shrink-0 mt-0.5 text-amber-600" strokeWidth={2.5} />
                : <XCircle className="w-5 h-5 shrink-0 mt-0.5" style={{ color: CHEM.red }} strokeWidth={2.5} />}
            <div className="text-sm font-black text-slate-800 dark:text-slate-100 leading-snug">
              {msg.ok ? 'Right formulae, and it balances.' : msg.text}
              {done && (
                <div className="mt-1.5 flex items-center gap-1 flex-wrap text-base">
                  {item.reactants.map((s, i) => <span key={`r${i}`} className="inline-flex items-center">{i > 0 && <span className="px-1 text-slate-400">+</span>}<Species coeff={s.coeff} formula={s.formula} /></span>)}
                  <span className="px-1 text-slate-400">→</span>
                  {item.products.map((s, i) => <span key={`p${i}`} className="inline-flex items-center">{i > 0 && <span className="px-1 text-slate-400">+</span>}<Species coeff={s.coeff} formula={s.formula} /></span>)}
                </div>
              )}
              {done && item.note && <div className="mt-1 text-xs font-bold text-slate-600 dark:text-slate-300">{item.note}</div>}
            </div>
          </div>
        )}

        {/* actions */}
        <div className="flex items-center justify-between gap-3">
          {!done ? (
            <button type="button" onClick={showMe} className="min-h-[44px] px-2 text-xs font-black uppercase tracking-widest text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">Show me</button>
          ) : <span />}
          {!done ? (
            <button onClick={check} disabled={!allFilled}
              className={`px-6 py-3 rounded-xl font-black text-sm uppercase tracking-widest text-white flex items-center gap-2
                ${allFilled ? 'bg-[#0087a8] border-b-[4px] border-[#026e88] active:border-b-0 active:translate-y-[4px]' : 'bg-slate-300 dark:bg-slate-700 cursor-not-allowed'}`}>
              <CheckCircle2 className="w-4 h-4" strokeWidth={3} /> Check
            </button>
          ) : isLast ? (
            <button onClick={finish}
              className="px-6 py-3 rounded-xl font-black text-sm uppercase tracking-widest text-white bg-[#47a602] border-b-[4px] border-[#3e7500] active:border-b-0 active:translate-y-[4px] flex items-center gap-2">
              <Trophy className="w-4 h-4" strokeWidth={3} /> Finish
            </button>
          ) : (
            <button onClick={goNext}
              className="px-6 py-3 rounded-xl font-black text-sm uppercase tracking-widest text-white bg-[#0087a8] border-b-[4px] border-[#026e88] active:border-b-0 active:translate-y-[4px] flex items-center gap-2">
              Next <ArrowRight className="w-4 h-4" strokeWidth={3} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---- helpers ------------------------------------------------------ */

/** The same formulae on a side, whatever the numbers in front. */
function sameFormulae(a, b) {
  if (a.length !== b.length) return false;
  const bag = {};
  for (const s of a) bag[s.formula] = (bag[s.formula] || 0) + 1;
  for (const s of b) { if (!bag[s.formula]) return false; bag[s.formula] -= 1; }
  return true;
}

/** The same formulae with the same numbers in front, in any order. */
function sameSpecies(a, b) {
  if (a.length !== b.length) return false;
  const key = (s) => `${Number(s.coeff) || 1}·${s.formula}`;
  const bag = {};
  for (const s of a) bag[key(s)] = (bag[key(s)] || 0) + 1;
  for (const s of b) { const k = key(s); if (!bag[k]) return false; bag[k] -= 1; }
  return true;
}

/** Which elements do not balance yet (balanceReport); a formula it cannot read counts as unbalanced. */
function safeBalance(cur) {
  try {
    return balanceReport(cur.r.filter((s) => s.formula), cur.p.filter((s) => s.formula));
  } catch {
    return { balanced: false, offenders: [] };
  }
}
