import { useState, useMemo } from 'react';
import {
  FlaskConical, CheckCircle2, XCircle, ArrowRight, Trophy, Construction, Scale, Lightbulb, Eye,
} from 'lucide-react';
import TopBar from '../components/TopBar';
import { Formula, Ion } from './chemWidgets';
import { CHEM } from './chemPalette';

/* ------------------------------------------------------------------ *
 * FORMULAE — "turn the name into a formula: symbols, charges, subscripts."
 *
 * From the Dashboard (FORMULA_WRITE, IGCSE Chemistry), brought to PRA Learn for
 * IGCSE Chemistry 6.1 on 14 December 2026. The screen is the Dashboard's; the
 * marking now works like Equations and Spectator Strike: two tries, then the
 * answer is filled in, a "Show me", and the task carries on where it was left.
 *
 * For each compound the student:
 *   1. sets the CHARGE on each ion (the superscript): Pb²⁺, Br⁻;
 *   2. sets how many of each ion (the subscript) so the compound is neutral: PbBr₂.
 * A live charge balance shows the positive and the negative charge, so the
 * crossover rule is something they see. Marking comes from the charges and
 * counts chosen (right charges, the item's counts), never a stored string.
 *
 * Reads a unit's `formulaWrite`:
 *   { title, items: [{ id, name: 'lead(II) bromide',
 *       cation: { symbol: 'Pb', mag: 2 },   // the positive ion (a metal, or H⁺ in an acid)
 *       anion:  { symbol: 'Br', mag: 1 },   // the negative ion (a non-metal or polyatomic)
 *       formula: [{ symbol: 'Pb', count: 1 }, { symbol: 'Br', count: 2 }],   // the smallest numbers
 *       hint: 'Lead(II) means Pb²⁺.' }] }   (a bare array of items is read too)
 *
 * A WRONG CHECK names the slip: the ion card with the wrong charge turns red; with
 * the charges right, it says whether the charges do not balance or the numbers can
 * be smaller. A second wrong check fills the answer in.
 *
 * SCORING. An item is worth 1 when it is built right, ½ when the answer was filled
 * in. The blob is { itemId: score }, saved after every item (`onProgress`); the task
 * reopens on the first item not yet done. XP is the mean item score, from nativeMax 10.
 * ------------------------------------------------------------------ */

const MAGS = [1, 2, 3];

function ChargeChip({ mag, sign, active, disabled, onClick }) {
  return (
    <button
      disabled={disabled}
      onClick={onClick}
      className={`h-11 w-11 sm:w-14 rounded-xl border-2 font-mono font-black text-lg leading-none transition-all
        ${active
          ? 'bg-[#0087a8] border-[#026e88] text-white'
          : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-300 hover:border-[#0087a8]'}
        ${disabled ? 'opacity-60 cursor-default' : ''}`}>
      {mag}<sup className="text-[0.7em]">{sign === '+' ? '+' : '−'}</sup>
    </button>
  );
}

function IonCard({ role, ion, chosenMag, locked, verdict, onPick }) {
  const sign = role === 'cation' ? '+' : '-';
  const accent = role === 'cation' ? '#1a5fa8' : '#2f8f5b';
  return (
    <div className={`min-w-0 flex-1 rounded-2xl border-2 p-2.5 sm:p-4 bg-white dark:bg-slate-900
      ${verdict === true ? 'border-[#58a700]' : verdict === false ? 'border-[#ff4b4b]' : 'border-slate-200 dark:border-slate-700'}`}>
      <div className="text-[12px] font-black uppercase tracking-wider sm:tracking-[0.18em] mb-2 dark:brightness-[1.9]" style={{ color: accent }}>
        {role === 'cation' ? 'Positive ion (＋)' : 'Negative ion (－)'}
      </div>
      <div className="flex items-center justify-center h-14 mb-3">
        <span className="text-4xl text-slate-800 dark:text-slate-100">
          {chosenMag
            ? <Ion symbol={ion.symbol} mag={chosenMag} sign={sign} />
            : <span className="opacity-40"><Formula text={ion.symbol} /><sup className="text-[0.62em]">?</sup></span>}
        </span>
      </div>
      <div className="flex items-center justify-center gap-1.5">
        {MAGS.map((m) => (
          <ChargeChip key={m} mag={m} sign={sign} active={chosenMag === m} disabled={locked} onClick={() => onPick(m)} />
        ))}
      </div>
    </div>
  );
}

function CountStepper({ symbol, count, locked, verdict, onBump }) {
  return (
    <div className={`inline-flex items-center rounded-2xl border-2 overflow-hidden bg-white dark:bg-slate-900
      ${verdict === true ? 'border-[#58a700]' : verdict === false ? 'border-[#ff4b4b]' : 'border-slate-200 dark:border-slate-700'}`}>
      <span className="px-3 text-2xl min-w-[3.2rem] text-center text-slate-800 dark:text-slate-100">
        {/* unit() brackets a polyatomic ion: (SO4)3, not SO43. */}
        <Formula text={unit(symbol, count)} />
      </span>
      <span className="flex flex-col border-l-2 border-slate-200 dark:border-slate-700">
        <button disabled={locked} onClick={() => onBump(+1)} aria-label={`more ${symbol}`}
          className="flex h-10 w-12 items-center justify-center text-slate-500 hover:bg-slate-50 hover:text-[#0087a8] disabled:opacity-40 text-sm font-black leading-none dark:hover:bg-slate-800">▲</button>
        <button disabled={locked} onClick={() => onBump(-1)} aria-label={`fewer ${symbol}`}
          className="flex h-10 w-12 items-center justify-center text-slate-500 hover:bg-slate-50 hover:text-[#0087a8] disabled:opacity-40 text-sm font-black leading-none dark:hover:bg-slate-800 border-t-2 border-slate-200 dark:border-slate-700">▼</button>
      </span>
    </div>
  );
}

const blank = () => ({ catMag: 0, anMag: 0, catCount: 1, anCount: 1 });
const answerOf = (it) => ({ catMag: it.cation.mag, anMag: it.anion.mag, catCount: it.formula[0].count, anCount: it.formula[1].count });

export default function FormulaWrite({ pool, savedData = {}, onProgress, onComplete, onQuit }) {
  const items = useMemo(() => (Array.isArray(pool) ? pool : pool?.items || []).filter((it) => it?.cation && it?.anion && it?.formula), [pool]);
  const idOf = (it, i) => it.id || `formula-${i}`;

  const [results, setResults] = useState(() => {
    const init = {};
    for (const [id, score] of Object.entries(savedData || {})) if (Number.isFinite(Number(score))) init[id] = Number(score);
    return init;
  });
  const [pos, setPos] = useState(() => {
    const i = items.findIndex((it, k) => savedData?.[idOf(it, k)] == null);
    return i === -1 ? 0 : i;
  });
  const [cur, setCurState] = useState(blank);
  const [wrongs, setWrongs] = useState(0);
  const [marks, setMarks] = useState({});      // { cat, an, count }: false where the last check found the slip
  const [msg, setMsg] = useState(null);        // { ok } | { bad, text } | { shown, text }
  const [done, setDone] = useState(false);
  const [ended, setEnded] = useState(false);

  const item = items[pos];
  const isLast = pos >= items.length - 1;

  if (!items.length) {
    return (
      <div className="h-screen bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center p-6 text-center">
        <div className="w-16 h-16 bg-cyan-100 dark:bg-cyan-900/30 rounded-full flex items-center justify-center mb-4">
          <Construction className="w-8 h-8 text-[#0087a8]" strokeWidth={2.5} />
        </div>
        <h2 className="text-2xl font-black text-slate-800 dark:text-slate-100 mb-2">No formulae yet</h2>
        <button onClick={onQuit} className="mt-4 px-6 py-3 bg-[#0087a8] text-white rounded-xl font-black text-base uppercase tracking-widest border-b-[4px] border-[#026e88] active:border-b-0 active:translate-y-[4px]">Back</button>
      </div>
    );
  }

  // Changing anything clears the last check's marks and its message.
  const setCur = (patch) => { if (done) return; setCurState((c) => ({ ...c, ...patch })); setMarks({}); if (msg?.bad) setMsg(null); };

  // Live charge balance from the current choices.
  const posCharge = cur.catMag * cur.catCount;
  const negCharge = cur.anMag * cur.anCount;
  const chargesPicked = cur.catMag > 0 && cur.anMag > 0;
  const balanced = chargesPicked && posCharge === negCharge && posCharge > 0;

  const summary = (res) => {
    const total = items.reduce((s, it, i) => s + (res[idOf(it, i)] || 0), 0);
    const raw = Math.round((total / items.length) * 10);
    const log = items.map((it, i) => ({ itemId: idOf(it, i), correct: res[idOf(it, i)] === 1 }));
    return { raw, blob: { ...res }, log };
  };
  const settleItem = (score, nextMsg, filled) => {
    if (filled) setCurState(answerOf(item));
    setDone(true);
    setMarks({});
    setMsg(nextMsg);
    const next = { ...results, [idOf(item, pos)]: score };
    setResults(next);
    const { raw, blob, log } = summary(next);
    onProgress?.(raw, blob, { items: log });
  };

  const check = () => {
    const catOk = cur.catMag === item.cation.mag;
    const anOk = cur.anMag === item.anion.mag;
    const countOk = cur.catCount === item.formula[0].count && cur.anCount === item.formula[1].count;
    if (catOk && anOk && countOk) { settleItem(1, { ok: true }); return; }
    let text;
    const m = {};
    if (!catOk || !anOk) {
      m.cat = catOk; m.an = anOk;
      text = 'A charge in red is not right. Set the charges first: the name and the ion tell you.';
    } else if (!balanced) {
      m.count = false;
      text = `The charges are right, but they do not balance: ${posCharge}+ and ${negCharge}−. Change how many of each ion.`;
    } else {
      m.count = false;
      text = 'It is neutral, but the numbers can be smaller. Use the smallest numbers that balance.';
    }
    if (wrongs >= 1) { settleItem(0.5, { shown: true, text: `${text} The answer is filled in for you.` }, true); return; }
    setWrongs(1);
    setMarks(m);
    setMsg({ bad: true, text });
  };
  const showMe = () => settleItem(0.5, { shown: true, text: 'Filled in for you. Read it through before you go on.' }, true);

  const goNext = () => {
    setPos((p) => p + 1);
    setCurState(blank());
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

  const rightCount = items.filter((it, i) => results[idOf(it, i)] === 1).length;
  const cardVerdict = (key) => (done ? true : marks[key]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 font-sans transition-colors duration-300">
      <TopBar onQuit={quit} modeTitle={pool?.title || 'Formulae'} current={pos + (done ? 1 : 0)} total={items.length} />

      <div className="flex-1 w-full max-w-2xl lg:max-w-5xl mx-auto p-3 sm:p-5 pb-10 flex flex-col gap-4 lg:grid lg:grid-cols-2 lg:content-start lg:gap-5 lg:[&>*]:col-span-2 lg:[&>.half]:col-span-1">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 rounded-xl px-3 py-1.5 border-2" style={{ borderColor: CHEM.teal, backgroundColor: CHEM.tealSoft }}>
            <FlaskConical className="w-4 h-4" style={{ color: CHEM.tealDark }} strokeWidth={2.5} />
            <span className="font-black text-sm text-slate-800 dark:text-slate-100">Compound {pos + 1} of {items.length}</span>
          </div>
          <div className="text-xs font-black uppercase tracking-widest text-slate-500 dark:text-slate-400">{rightCount} / {items.length} right</div>
        </div>

        {/* the name */}
        <div className="rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm px-5 py-3 text-center">
          <div className="text-[12px] font-black uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400 mb-1">Write the formula of</div>
          <div className="text-2xl font-black text-slate-800 dark:text-slate-100">{item.name}</div>
        </div>

        {/* step 1: charges (beside step 2 from lg, so Check stays on the screen) */}
        <div className="half">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-5 h-5 rounded-full bg-[#0087a8] text-white text-[12px] font-black flex items-center justify-center">1</span>
            <span className="text-xs font-black uppercase tracking-[0.15em] text-slate-500 dark:text-slate-400">Set each ion's charge (the superscript)</span>
          </div>
          <div className="flex gap-3">
            <IonCard role="cation" ion={item.cation} chosenMag={cur.catMag} locked={done} verdict={cardVerdict('cat')} onPick={(m) => setCur({ catMag: m })} />
            <IonCard role="anion" ion={item.anion} chosenMag={cur.anMag} locked={done} verdict={cardVerdict('an')} onPick={(m) => setCur({ anMag: m })} />
          </div>
        </div>

        {/* step 2: subscripts + balance meter */}
        <div className="half">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-5 h-5 rounded-full bg-[#0087a8] text-white text-[12px] font-black flex items-center justify-center">2</span>
            <span className="text-xs font-black uppercase tracking-[0.15em] text-slate-500 dark:text-slate-400">How many of each? (the subscript)</span>
          </div>
          <div className="rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-5 flex flex-col items-center gap-4">
            <div className="flex items-center gap-3">
              <CountStepper symbol={item.cation.symbol} count={cur.catCount} locked={done} verdict={cardVerdict('count')} onBump={(d) => setCur({ catCount: Math.max(1, Math.min(6, cur.catCount + d)) })} />
              <CountStepper symbol={item.anion.symbol} count={cur.anCount} locked={done} verdict={cardVerdict('count')} onBump={(d) => setCur({ anCount: Math.max(1, Math.min(6, cur.anCount + d)) })} />
            </div>

            {/* live formula preview */}
            <div className="text-4xl text-slate-800 dark:text-slate-100 min-h-[2.5rem] flex items-center">
              <Formula text={formulaString(item, cur)} />
            </div>

            {/* charge balance meter */}
            <div className="w-full max-w-xs">
              <div className="flex items-center justify-between text-[12px] font-black uppercase tracking-widest mb-1">
                <span className="text-[#1a5fa8]">＋ charge {chargesPicked ? posCharge : '·'}</span>
                <span className="text-[#2f8f5b]">－ charge {chargesPicked ? negCharge : '·'}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex-1 h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden flex justify-end">
                  <div className="h-full bg-[#1a5fa8] transition-all" style={{ width: `${Math.min(100, posCharge * 25)}%` }} />
                </div>
                <span className={`text-xs font-black ${balanced ? 'text-[#3e7500]' : 'text-slate-500 dark:text-slate-400'}`}>
                  {balanced ? 'balanced' : '≠'}
                </span>
                <div className="flex-1 h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div className="h-full bg-[#2f8f5b] transition-all" style={{ width: `${Math.min(100, negCharge * 25)}%` }} />
                </div>
              </div>
              <div className="text-center text-[12px] font-bold text-slate-500 dark:text-slate-400 mt-1.5 flex items-center justify-center gap-1">
                <Scale className="w-3.5 h-3.5" strokeWidth={2.5} /> a correct formula has no overall charge
              </div>
            </div>
          </div>
        </div>

        {/* the hint while working; the verdict after */}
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
              {msg.ok ? 'Right charges, and a neutral formula.' : msg.text}
              {done && (
                <div className="mt-1.5 text-base">
                  <Ion symbol={item.cation.symbol} mag={item.cation.mag} sign="+" />
                  {' '}<Ion symbol={item.anion.symbol} mag={item.anion.mag} sign="-" />{' → '}
                  <Formula text={formulaString(item, answerOf(item))} />
                </div>
              )}
            </div>
          </div>
        )}

        {/* actions */}
        <div className="flex items-center justify-between gap-3">
          {!done ? (
            <button type="button" onClick={showMe} className="min-h-[44px] px-2 text-xs font-black uppercase tracking-widest text-slate-500 dark:text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">Show me</button>
          ) : <span />}
          {!done ? (
            <button onClick={check} disabled={!chargesPicked}
              className={`px-6 py-3 rounded-xl font-black text-sm uppercase tracking-widest text-white flex items-center gap-2
                ${chargesPicked ? 'bg-[#0087a8] border-b-[4px] border-[#026e88] active:border-b-0 active:translate-y-[4px]' : 'bg-slate-300 dark:bg-slate-700 cursor-not-allowed'}`}>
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

/** One ion with its count: a polyatomic ion in brackets when there is more than one, (SO4)2; Br2 otherwise. */
function unit(symbol, count) {
  if (count <= 1) return symbol;
  const polyatomic = /[A-Z].*[A-Z]/.test(symbol) || /\d/.test(symbol);
  return polyatomic ? `(${symbol})${count}` : `${symbol}${count}`;
}

function formulaString(item, cur) {
  return `${unit(item.cation.symbol, cur.catCount)}${unit(item.anion.symbol, cur.anCount)}`;
}
