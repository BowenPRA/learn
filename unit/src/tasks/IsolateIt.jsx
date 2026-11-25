import { useMemo, useState } from 'react';
import {
  Scale, RotateCcw, Undo2, Lightbulb, ArrowRight, Construction, PartyPopper, Pencil, Check, Target, Repeat,
} from 'lucide-react';
import TopBar from '../components/TopBar';
import { SafeInlineMath } from '../components/notes/SafeMath.jsx';
import { FormulaRows } from '../components/math/FormulaWorking.jsx';
import { sizeFor } from '../components/math/formulaSize.js';
import { formulaRows } from '../utils/working.js';
import {
  parseFormula, applyMove, suggestMove, isDone, contains, chipsOf, termLatex, formulaLatex,
  moveLatex, moveWords, parMoves, term,
} from '../utils/formula.js';
import { fr } from '../utils/linearEquation.js';

/* ------------------------------------------------------------------ *
 * Isolate It — make a letter the subject of a formula, one move done to both sides
 * at a time (Upper Secondary Maths 2, Formulas, 22 November 2026).
 *
 * Brought over from the Dashboard's Acellus Physics task (src/tasks/Rearrange.jsx,
 * src/utils/formula.js; a read-only source, copied, never edited). What changed here:
 * English only; only the isolate stage (the Dashboard's units and calculate stages
 * are gone: "Use the formula" puts the numbers in); and, for Bowen's "especially
 * showing the balancing and rearranging", the formula sits on the Balance task's
 * beam, one side on each pan. The move you pick appears on BOTH pans before you press
 * "Do it to both sides", and the notebook working underneath is the lesson's own
 * (components/math/FormulaWorking.jsx): the term with the letter you want blue, the
 * rest amber, each move written under what it undoes on both sides, the words in the
 * margin. Turning the formula round is a button of its own and costs nothing.
 *
 * Reads a unit's `isolate`: [{ id, formula, for, tex?, prompt? }]. utils/formula.js
 * works out the moves, the target number of moves and "Show me" from the formula;
 * there is no answer key. Saves after each formula, opens at the first one not done;
 * solved = 1, solved after "Show me" = ½. Reports out of 10.
 * ------------------------------------------------------------------ */

const OPS = [
  { kind: 'add', sym: '+', label: 'Add' },
  { kind: 'sub', sym: '−', label: 'Take away' },
  { kind: 'mul', sym: '×', label: 'Multiply by' },
  { kind: 'div', sym: '÷', label: 'Divide by' },
  { kind: 'sqrt', sym: '√', label: 'Square root' },
];

const T = {
  title: 'Isolate It',
  make: 'Make this the subject',
  doBoth: 'Do it to both sides',
  turn: 'Turn it round',
  turnWhy: 'The letter you want is on the right. Turn the formula round: the same formula, with it on the left.',
  undo: 'Undo',
  reset: 'Reset',
  hint: 'Show me',
  solved: (v) => `${v} is on its own!`,
  moves: 'moves',
  par: 'target',
  pick: 'Pick a move, then what to do it with',
  stays: 'The beam stays level: whatever you do to one side, you do to the other.',
  hintUsed: 'Show me used: half marks',
  copyTitle: 'Copy this into your notebook',
  copyBody: 'Write every line, with each move under both sides. Not just the answer.',
  copied: 'I have written it down',
  none: 'No formulas yet',
  back: 'Back',
  pickFirst: 'Pick what to do it with first.',
  cannot: 'That move does not work here. Undo, or pick another.',
  root: 'Square root both sides: only when the letter you want is squared and alone.',
  stuck: 'The letter you want is now on both sides, or stuck. Undo the last move and try another.',
  finishTurn: 'Nearly: the letter is alone on the right. Turn it round to finish.',
  wholeSide: 'the whole side',
};

const BLUE_CHIP = 'bg-[#1cb0f6] border-[#1899d6] text-white';
const AMBER_CHIP = 'bg-[#ffc800] border-[#cca000] text-amber-950';
const GHOST = 'border-2 border-dashed border-pink-400 bg-pink-50 text-[#db2777] dark:bg-pink-900/30 dark:text-pink-200';

/** One side on its pan: a chip per term, the wanted letter's terms blue; the pending move in pink on top. */
function Pan({ side, target, ghost }) {
  return (
    <div className="flex-1 min-w-0 flex flex-col">
      <div className="w-0.5 h-5 bg-slate-300 dark:bg-slate-600 mx-auto" />
      <div className="flex-1 min-h-[6rem] rounded-2xl border-2 border-b-[6px] border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-2 sm:p-3 flex flex-col items-center justify-center gap-2">
        <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
          {side.map((t, i) => {
            const mine = contains([t], target);
            const tex = i === 0 ? termLatex(t) : `${t.coef.n < 0 ? '-' : '+'}\\,${termLatex(t, { abs: true })}`;
            return (
              <span key={i} className={`inline-flex items-center justify-center px-3 min-h-11 py-1 rounded-xl text-lg sm:text-xl border-b-[4px] shadow-sm ${mine ? BLUE_CHIP : AMBER_CHIP}`}>
                <SafeInlineMath math={tex} />
              </span>
            );
          })}
        </div>
        {ghost && (
          <span key={ghost.key} className={`inline-flex items-center gap-1.5 px-3 py-0.5 rounded-xl text-base sm:text-lg animate-in fade-in zoom-in-95 duration-200 ${GHOST}`}>
            <SafeInlineMath math={ghost.tex} />
            {ghost.whole && <span className="text-[11px] font-black uppercase tracking-widest">{T.wholeSide}</span>}
          </span>
        )}
      </div>
    </div>
  );
}

/** The beam: never tilts, because every move is done to both sides. */
function Beam({ eq, target, ghost }) {
  return (
    <div>
      <div className="relative">
        <div className="h-2.5 rounded-full bg-gradient-to-r from-slate-300 via-slate-400 to-slate-300 dark:from-slate-600 dark:via-slate-500 dark:to-slate-600" />
        <div className="absolute left-1/2 -translate-x-1/2 -bottom-1 w-3.5 h-3.5 rounded-full bg-slate-500 dark:bg-slate-400 border-2 border-white dark:border-slate-900" />
      </div>
      <div className="flex items-stretch gap-1.5 sm:gap-6">
        <Pan side={eq.left} target={target} ghost={ghost} />
        <div className="flex flex-col items-center pt-5 shrink-0">
          <div className="w-0 h-0 border-l-[13px] border-r-[13px] border-b-[20px] border-transparent border-b-slate-400 dark:border-b-slate-500" />
          <div className="w-10 h-1.5 rounded-full bg-slate-400 dark:bg-slate-500 -mt-0.5" />
        </div>
        <Pan side={eq.right} target={target} ghost={ghost} />
      </div>
    </div>
  );
}

const btnOutline = 'flex items-center gap-1.5 px-4 py-2 rounded-xl font-bold text-xs uppercase tracking-widest border-2 transition-all';
const keyOf = (t) => (t ? termLatex(t) : '');

/**
 * One formula. Mounted with `key={problem.id}` so the next formula starts clean.
 */
function Solver({ problem, onSolved, onHint, footer }) {
  const target = problem.for;
  const [history, setHistory] = useState(() => [{ eq: problem.start, move: null }]);
  const [opKind, setOpKind] = useState(null);
  const [chip, setChip] = useState(null);
  const [error, setError] = useState('');
  const [hintFlash, setHintFlash] = useState(false);

  const current = history[history.length - 1].eq;
  const solved = isDone(current, target);
  const moves = history.slice(1).filter((h, i) => history[i].move?.kind !== 'swap').length;
  const onRight = !contains(current.left, target) && contains(current.right, target);
  const next = useMemo(() => suggestMove(current, target), [current, target]);
  const stuck = !solved && !next;
  const chips = useMemo(() => {
    const c = chipsOf(current);
    // A negative number in front (−2x) is offered as −2 as well, for "÷ (−2)".
    const negs = [];
    for (const side of [current.left, current.right]) for (const t of side) {
      if (contains([t], target) && t.coef.n < 0) negs.push(term(fr(t.coef.n, 1)));
    }
    return { ...c, factors: [...c.factors, ...negs] };
  }, [current, target]);
  const needsChip = opKind && opKind !== 'sqrt';
  const chipRow = opKind === 'add' || opKind === 'sub' ? chips.terms : opKind === 'mul' || opKind === 'div' ? chips.factors : [];

  const pending = opKind && (!needsChip || chip) ? { kind: opKind, term: chip || undefined } : null;
  const ghost = pending ? { key: `${pending.kind}${keyOf(chip)}`, tex: moveLatex(pending), whole: pending.kind !== 'add' && pending.kind !== 'sub' } : null;

  // The working, built from the moves so far, drawn as on the lesson slides.
  const rows = useMemo(() => {
    const pairs = history.slice(0, -1).map((h, i) => ({ eq: h.eq, move: h.move, after: history[i + 1].eq }));
    return pairs.length ? formulaRows(null, pairs, target) : formulaRows(problem.start, [], target);
  }, [history, target, problem.start]);
  const written = useMemo(() => {
    // Shown above the working when the working writes the wanted letter's term first.
    const lead = problem.start.left[0];
    if (lead && contains(problem.start.left, target) && !contains([lead], target)) return { latex: problem.tex || formulaLatex(problem.start), say: `the ${target} term first` };
    return null;
  }, [problem, target]);
  const size = sizeFor(rows, written, { room: 380, max: 30 });

  const push = (move) => {
    let after;
    try { after = applyMove(current, move); } catch { setError(move.kind === 'sqrt' ? T.root : T.cannot); return; }
    setError('');
    setChip(null);
    setOpKind(null);
    setHintFlash(false);
    setHistory((h) => [...h.slice(0, -1), { ...h[h.length - 1], move }, { eq: after, move: null }]);
    if (isDone(after, target)) {
      const bothSides = history.slice(0, -1).filter((h) => h.move.kind !== 'swap').length + (move.kind === 'swap' ? 0 : 1);
      onSolved(bothSides);
    }
  };

  const apply = () => {
    if (solved || !opKind) return;
    if (needsChip && !chip) { setError(T.pickFirst); return; }
    if (opKind === 'sqrt') {
      const s = contains(current.left, target) ? current.left : current.right;
      const t = s.length === 1 ? s[0] : null;
      const f = t?.factors.find((x) => x.base.sym === target);
      if (!t || !f || f.exp.n !== 2 || f.exp.d !== 1 || t.factors.length !== 1 || t.coef.n !== 1 || t.coef.d !== 1) { setError(T.root); return; }
    }
    push(pending);
  };

  const undo = () => {
    if (history.length < 2) return;
    setHistory((h) => [...h.slice(0, -2), { ...h[h.length - 2], move: null }]);
    setError('');
  };
  const reset = () => { setHistory([{ eq: problem.start, move: null }]); setError(''); setChip(null); setOpKind(null); };

  const showHint = () => {
    if (solved || !next) return;
    onHint();
    setError('');
    if (next.kind === 'swap') { setHintFlash(true); setOpKind(null); setChip(null); return; }
    setOpKind(next.kind);
    setChip(next.term || null);
  };

  const opBtn = (on) => `py-3 rounded-2xl font-black text-2xl border-2 border-b-[5px] transition-all active:border-b-2 active:translate-y-[3px] ${on
    ? 'bg-[#1cb0f6] border-[#1899d6] text-white'
    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-[#1cb0f6]'}`;

  return (
    <div className={`flex flex-col gap-4 ${solved ? 'max-w-3xl mx-auto' : 'lg:grid lg:grid-cols-[1.15fr_1fr] lg:items-start lg:gap-5'}`}>
      <div className="flex flex-col gap-4 min-w-0">
        {!solved && (
          <div className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 shadow-sm p-4 sm:p-6">
            <Beam eq={current} target={target} ghost={ghost} />
            <p className="mt-5 text-center text-[11px] sm:text-xs font-bold text-slate-400 dark:text-slate-500 flex items-center justify-center gap-1.5">
              <Scale className="w-4 h-4 shrink-0" strokeWidth={2.5} /> {T.stays}
            </p>
          </div>
        )}

        <div className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 shadow-sm p-4 sm:p-6 flex flex-col items-center">
          <FormulaRows rows={rows} written={written} size={size} />
          {solved && footer(moves)}
        </div>
      </div>

      {!solved && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 shadow-sm p-4 sm:p-6 lg:sticky lg:top-4">
          {onRight && (
            <div className={`mb-4 rounded-2xl border-2 p-3 ${hintFlash ? 'border-violet-500 bg-violet-50 dark:bg-violet-900/30' : 'border-violet-200 dark:border-violet-800 bg-violet-50/50 dark:bg-violet-900/10'}`}>
              <p className="text-sm font-bold text-violet-700 dark:text-violet-300 mb-2">{isDone({ left: current.right, right: current.left }, target) ? T.finishTurn : T.turnWhy}</p>
              <button type="button" onClick={() => push({ kind: 'swap' })}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl font-black text-sm uppercase tracking-widest bg-[#7c3aed] border-b-[5px] border-[#5b21b6] text-white hover:bg-[#6d28d9] active:border-b-0 active:translate-y-[5px] transition-all">
                <Repeat className="w-5 h-5" strokeWidth={3} /> {T.turn}
              </button>
            </div>
          )}

          <div className="text-[10px] sm:text-xs font-black uppercase tracking-widest text-slate-400 mb-3">{T.pick}</div>
          <div className="grid grid-cols-5 gap-2 mb-3">
            {OPS.map((o) => (
              <button key={o.kind} type="button" aria-label={o.label} title={o.label}
                onClick={() => { setOpKind(o.kind); setChip(null); setError(''); }}
                className={opBtn(opKind === o.kind)}>
                {o.sym}
              </button>
            ))}
          </div>

          {needsChip && (
            <div className="flex flex-wrap items-center gap-2 mb-3 min-h-12">
              {chipRow.length === 0 && <span className="text-sm font-bold text-slate-400">{opKind === 'add' || opKind === 'sub' ? 'No term to move: each side is one term.' : ''}</span>}
              {chipRow.map((c, i) => {
                const on = chip && keyOf(chip) === keyOf(c) && chip.coef.n === c.coef.n;
                const letter = c.factors.length > 0 && c.factors.every((f) => f.base.sym !== 'π');
                const term_ = opKind === 'add' || opKind === 'sub';
                const blue = term_ && contains([c], target);
                return (
                  <button key={`${keyOf(c)}-${i}`} type="button" onClick={() => { setChip(c); setError(''); }}
                    className={`px-3.5 py-2 rounded-xl text-lg border-2 border-b-[4px] transition-all active:border-b-2 active:translate-y-[2px] ${on
                      ? (blue ? BLUE_CHIP : letter || term_ ? 'bg-[#f59e0b] border-[#b45309] text-white' : AMBER_CHIP)
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-[#f59e0b]'}`}>
                    <SafeInlineMath math={termLatex(c)} />
                  </button>
                );
              })}
            </div>
          )}

          {/* What is about to happen, said in words. */}
          <div className="min-h-7 mb-2 text-center text-sm font-bold text-[#db2777] dark:text-pink-300">
            {pending && moveWords(pending)}
          </div>

          {error && <div className="text-center text-sm font-bold text-rose-500 mb-3">{error}</div>}
          {stuck && <div className="mb-3 rounded-xl border-2 border-amber-300 bg-amber-50 dark:bg-amber-950/20 dark:border-amber-700 p-3 text-sm font-bold text-amber-800 dark:text-amber-300">{T.stuck}</div>}

          <button type="button" onClick={apply} disabled={!pending}
            className="w-full py-4 rounded-2xl font-black text-base sm:text-lg uppercase tracking-widest bg-[#58cc02] border-b-[6px] border-[#58a700] text-white hover:bg-[#46a802] active:border-b-0 active:translate-y-[6px] transition-all disabled:opacity-40 disabled:pointer-events-none">
            {T.doBoth}
          </button>

          <div className="flex items-center justify-center gap-2 mt-3">
            <button type="button" onClick={undo} disabled={history.length < 2}
              className={`${btnOutline} text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-30 disabled:pointer-events-none`}>
              <Undo2 className="w-4 h-4" strokeWidth={2.5} /> {T.undo}
            </button>
            <button type="button" onClick={reset} disabled={history.length < 2}
              className={`${btnOutline} text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-30 disabled:pointer-events-none`}>
              <RotateCcw className="w-4 h-4" strokeWidth={2.5} /> {T.reset}
            </button>
            <button type="button" onClick={showHint} disabled={!next}
              className={`${btnOutline} text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-800 hover:bg-amber-50 dark:hover:bg-amber-900/20 disabled:opacity-30`}>
              <Lightbulb className="w-4 h-4" strokeWidth={2.5} /> {T.hint}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * The task. `savedData` is { [id]: score } — 1 solved, ½ solved after "Show me" —
 * and it reports out of 10 (nativeMax), saving after each formula.
 */
export default function IsolateIt({ pool = [], savedData = {}, onComplete, onProgress, onQuit }) {
  const problems = useMemo(
    () => pool.map((p) => {
      try {
        const start = parseFormula(p.formula);
        return { ...p, start, par: parMoves(start, p.for) };
      } catch { return null; }
    }).filter((p) => p && p.par != null),
    [pool]
  );

  const [results, setResults] = useState(() => {
    const init = {};
    for (const [id, score] of Object.entries(savedData || {})) init[id] = Number(score) || 0;
    return init;
  });
  const [idx, setIdx] = useState(() => {
    const i = problems.findIndex((p) => savedData?.[p.id] == null);
    return i === -1 ? 0 : i;
  });
  const [hinted, setHinted] = useState(false);
  const [solvedHere, setSolvedHere] = useState(false);
  const p = problems[idx];

  const summary = (res) => {
    const total = problems.reduce((s, q) => s + (res[q.id] || 0), 0);
    const raw = problems.length ? Math.round((total / problems.length) * 10) : 0;
    const blob = Object.fromEntries(problems.filter((q) => res[q.id] != null).map((q) => [q.id, res[q.id]]));
    return { raw, blob, items: problems.map((q) => ({ itemId: q.id, correct: res[q.id] === 1 })) };
  };

  const solvedNow = () => {
    const next = { ...results, [p.id]: hinted ? 0.5 : 1 };
    setResults(next);
    setSolvedHere(true);
    const { raw, blob, items } = summary(next);
    onProgress?.(raw, blob, { items });
  };
  const finish = () => {
    const { raw, blob, items } = summary(results);
    onComplete?.(raw, blob, { items });
  };
  const quit = () => (Object.keys(results).length ? finish() : onQuit?.());
  const next = () => {
    setHinted(false);
    setSolvedHere(false);
    if (idx < problems.length - 1) setIdx((i) => i + 1);
    else finish();
  };

  if (!problems.length) {
    return (
      <div className="h-screen bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center p-6 text-center">
        <div className="w-16 h-16 bg-sky-100 dark:bg-sky-900/30 rounded-full flex items-center justify-center mb-4">
          <Construction className="w-8 h-8 text-sky-500" strokeWidth={2.5} />
        </div>
        <h2 className="text-2xl font-black text-slate-800 dark:text-slate-100 mb-2">{T.none}</h2>
        <button type="button" onClick={onQuit} className="mt-4 px-6 py-3 bg-[#1CB0F6] text-white rounded-xl font-black text-base uppercase tracking-widest border-b-[4px] border-[#1899D6] active:border-b-0 active:translate-y-[4px]">
          {T.back}
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 font-sans transition-colors duration-300">
      <TopBar onQuit={quit} modeTitle={T.title} current={idx + 1} total={problems.length} />

      <div className="flex-1 w-full max-w-3xl lg:max-w-6xl mx-auto p-4 sm:p-5 pb-10">
        <div className="mb-4 rounded-3xl overflow-hidden border-2 border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="px-4 sm:px-5 py-3 bg-[#4f46e5] text-white flex flex-wrap items-center gap-x-4 gap-y-1">
            <Target className="w-5 h-5 shrink-0" strokeWidth={2.5} />
            <div className="min-w-0">
              <div className="text-[10px] font-black uppercase tracking-[0.2em] opacity-80">{T.make}</div>
              <div className="text-2xl"><SafeInlineMath math={p.for} /></div>
            </div>
            <div className="ml-auto text-2xl sm:text-3xl text-white/95 overflow-x-auto"><SafeInlineMath math={p.tex || formulaLatex(p.start)} /></div>
          </div>
          {p.prompt && <p className="px-4 sm:px-5 py-2.5 bg-white dark:bg-slate-900 font-bold text-slate-600 dark:text-slate-300">{p.prompt}</p>}
        </div>

        <Solver
          key={p.id}
          problem={p}
          onSolved={solvedNow}
          onHint={() => setHinted(true)}
          footer={(movesTaken) => (
            <div className="w-full mt-5 pt-5 border-t-2 border-dashed border-slate-200 dark:border-slate-700 animate-in fade-in zoom-in-95 duration-300">
              <div className="bg-[#ffc800]/10 dark:bg-amber-900/15 border-l-[6px] border-[#ffc800] rounded-r-2xl p-4 sm:p-5 mb-5">
                <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400 font-black uppercase tracking-widest text-[11px] sm:text-xs mb-1.5">
                  <Pencil className="w-4 h-4 shrink-0" strokeWidth={3} />
                  {T.copyTitle}
                </div>
                <p className="text-sm sm:text-base font-bold text-amber-900 dark:text-amber-200 leading-relaxed">{T.copyBody}</p>
              </div>
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-[#58cc02] flex items-center justify-center shadow-sm shrink-0">
                    <PartyPopper className="w-6 h-6 text-white" strokeWidth={2.5} />
                  </div>
                  <div>
                    <div className="font-black text-lg text-[#3e7500] dark:text-[#7bd42f]">{T.solved(p.for)}</div>
                    <div className="text-xs font-bold text-slate-400">
                      {movesTaken} {T.moves} · {T.par} {p.par}
                      {solvedHere && hinted ? ` · ${T.hintUsed}` : ''}
                    </div>
                  </div>
                </div>
                <button type="button" onClick={next}
                  className="w-full sm:w-auto flex items-center justify-center px-6 py-4 rounded-2xl font-black text-sm sm:text-base uppercase tracking-widest bg-[#58cc02] border-b-[5px] border-[#58a700] text-white hover:bg-[#46a802] active:border-b-0 active:translate-y-[5px] transition-all">
                  <Check className="w-5 h-5 mr-2 shrink-0" strokeWidth={3} />
                  {T.copied}
                  <ArrowRight className="w-5 h-5 ml-2 shrink-0" strokeWidth={3} />
                </button>
              </div>
            </div>
          )}
        />
      </div>
    </div>
  );
}
