// unit/src/components/math/FormulaWorking.jsx
//
// Changing the subject of a formula, written the way it goes in a notebook (Upper
// Secondary Maths 2, Formulas, 22 November 2026). Bowen: "make unit 2 of the same high
// quality especially showing the balancing and rearranging". It is Unit 1's notebook
// working (NotebookWorking.jsx) for letters: the term with the letter you want is blue,
// as x was, and every other letter and number is amber, as the numbers were. Each move
// is written under what it undoes on BOTH sides (− 2w under the + 2w and under the P;
// ÷ 2 under each whole side) and the words for it sit in the margin. Turning the
// formula round, so the letter you want is on the left, is said in violet in the margin
// of the line it turns. It steps: Next step brings in each move and its result; the last
// step shows the check with numbers.
//
// The rows come from utils/working.js (formulaWorkingModel, formulaRows), which works
// every line out from the formula; the Isolate It task draws its own rows with
// FormulaRows as the student makes each move.
import { useMemo, useState } from 'react';
import { ArrowDown, ArrowRight, CheckCircle2, ChevronsDown, RotateCcw, Repeat } from 'lucide-react';
import { formulaWorkingModel } from '../../utils/working';
import { SafeInlineMath } from '../notes/SafeMath';
import { sizeFor, rowTall } from './formulaSize.js';

const T_INK = 'text-[#1677c4] dark:text-[#5cc4f7]';
const O_INK = 'text-[#b45309] dark:text-amber-300';
const MOVE_INK = 'text-[#db2777] dark:text-pink-300';
const fade = 'animate-in fade-in slide-in-from-top-1 duration-300';

/** KaTeX in a colour. */
export function K({ tex, className = '', style }) {
  if (!tex) return <span className={className} style={style} />;
  return <span className={`whitespace-nowrap ${className}`} style={style}><SafeInlineMath math={tex} /></span>;
}

const pill = 'hidden sm:inline-flex items-center gap-1 justify-self-start ml-4 rounded-lg px-2 py-0.5 font-bold whitespace-nowrap';
const PINK = 'bg-pink-50 text-pink-700 dark:bg-pink-900/30 dark:text-pink-200';
const VIOLET = 'bg-violet-50 text-violet-700 dark:bg-violet-900/30 dark:text-violet-200';

/**
 * The working grid: the formula as written (if any), then each row, and under each row
 * that has a move, the move on both sides and a rule. `shown` is how many moves are in.
 * `margin: false` leaves the words out of the grid (two workings side by side).
 */
export function FormulaRows({ rows, written, shown = Infinity, size, margin = true }) {
  const { big, mid, small } = size;
  const pad = 'px-1 sm:px-1.5';
  const cells = [];
  // The margin cell is always there, so the grid keeps its six columns on a phone,
  // where the words themselves are hidden (they show under the working instead).
  const say = (key, text, tone, Icon) => (margin
    ? <span key={key} className="justify-self-start"><span className={`${pill} ${tone} ${small} ${fade}`}>{Icon && <Icon className="w-4 h-4" strokeWidth={3} />}{text}</span></span>
    : <span key={key} />);

  if (written) {
    const [l, r] = splitAtEquals(written.latex);
    cells.push(
      <K key="wl" tex={l} style={big} className={`text-slate-500 dark:text-slate-400 justify-self-end col-span-2 ${pad}`} />,
      <K key="weq" tex="=" style={big} className="text-slate-400 dark:text-slate-500 justify-self-center px-1.5 sm:px-2.5" />,
      <K key="wr" tex={r} style={big} className={`text-slate-500 dark:text-slate-400 justify-self-start col-span-2 ${pad}`} />,
      say('wsay', written.say, VIOLET, ArrowDown),
    );
  }

  rows.forEach((row, i) => {
    if (i > shown) return;
    const f = i > 0 ? fade : '';
    const { left: L, right: R } = row.cells;
    const turning = row.move && row.at === 'across' && i < shown;
    // A working that starts turned round, with the formula as written left to the hook line.
    const turned = i === 0 && row.turned;
    cells.push(
      <K key={`${i}lt`} tex={L.t} style={big} className={`${T_INK} justify-self-end ${pad} ${f}`} />,
      <K key={`${i}lo`} tex={L.o} style={big} className={`${O_INK} justify-self-start ${pad} ${f}`} />,
      <K key={`${i}eq`} tex="=" style={big} className={`text-slate-400 dark:text-slate-500 justify-self-center px-1.5 sm:px-2.5 ${f}`} />,
      <K key={`${i}rt`} tex={R.t} style={big} className={`${T_INK} justify-self-end ${pad} ${f}`} />,
      <K key={`${i}ro`} tex={R.o} style={big} className={`${O_INK} justify-self-start ${pad} ${f}`} />,
      turning ? say(`${i}sw`, row.say, VIOLET, Repeat) : turned ? say(`${i}tu`, row.turned, VIOLET, Repeat) : <span key={`${i}sp`} />,
    );
    if (!row.move || i >= shown || row.at === 'across') return;
    const mv = (k, extra) => <K key={k} tex={row.moveLatex} style={mid} className={`${MOVE_INK} font-semibold ${extra} ${fade}`} />;
    if (row.at === 'whole') {
      cells.push(mv(`${i}ml`, 'justify-self-center col-span-2'), <span key={`${i}mg`} />, mv(`${i}mr`, 'justify-self-center col-span-2'));
    } else {
      cells.push(<span key={`${i}m1`} />, mv(`${i}ml`, `justify-self-start ${pad}`), <span key={`${i}mg`} />, <span key={`${i}m3`} />, mv(`${i}mr`, `justify-self-start ${pad}`));
    }
    cells.push(say(`${i}say`, row.say, PINK));
    cells.push(<div key={`${i}rule`} className="col-span-5 h-[2px] rounded-full bg-slate-300 dark:bg-slate-600 my-0.5" />, <span key={`${i}rs`} />);
  });

  return (
    <div className="max-w-full overflow-x-auto overflow-y-hidden custom-scrollbar">
      <div className="inline-grid items-center" style={{ gridTemplateColumns: 'auto auto auto auto auto auto' }}>
        {cells}
      </div>
    </div>
  );
}

/** "a = b" in KaTeX → ["a", "b"], at the top-level equals sign. */
function splitAtEquals(tex) {
  let depth = 0;
  for (let i = 0; i < tex.length; i++) {
    const c = tex[i];
    if (c === '{') depth++;
    else if (c === '}') depth--;
    else if (c === '=' && depth === 0) return [tex.slice(0, i).trim(), tex.slice(i + 1).trim()];
  }
  return [tex, ''];
}

/** The check with numbers, as a green line. */
export function CheckLine({ check, small }) {
  if (!check) return null;
  return (
    <span className={`inline-flex flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5 rounded-xl px-3 py-1 font-bold bg-[#d7ffb8] text-[#3e7500] dark:bg-lime-900/30 dark:text-lime-300 ${small} ${fade}`}>
      <CheckCircle2 className="w-4 h-4 shrink-0" strokeWidth={3} />
      Check:
      {check.given && <><K tex={check.given} /> give</>}
      <K tex={check.gives} />
      {check.given ? 'and' : ':'}
      <K tex={check.back} /> ✓
    </span>
  );
}

const btn = 'inline-flex items-center gap-1.5 rounded-xl font-black uppercase tracking-widest transition-all';

/** Next step / Show all, or Again once every step is in. */
function Stepper({ shown, steps, setShown, small, done, children }) {
  return (
    <div className={`mt-1.5 flex flex-wrap items-center justify-center gap-2 ${small}`}>
      {done ? (
        <>
          {children}
          {steps > 0 && (
            <button type="button" onClick={() => setShown(0)} className={`${btn} px-3 py-1.5 text-[11px] text-slate-500 dark:text-slate-400 border-2 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800`}>
              <RotateCcw className="w-3.5 h-3.5" strokeWidth={3} /> Again
            </button>
          )}
        </>
      ) : (
        <>
          <button type="button" onClick={() => setShown((n) => n + 1)} className={`${btn} px-4 py-2 text-xs bg-[#1cb0f6] border-b-[4px] border-[#1899d6] text-white hover:bg-[#159bd9] active:border-b-0 active:translate-y-[4px]`}>
            Next step <ArrowRight className="w-4 h-4" strokeWidth={3} />
          </button>
          <button type="button" onClick={() => setShown(steps)} className={`${btn} px-3 py-2 text-[11px] text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800`}>
            <ChevronsDown className="w-3.5 h-3.5" strokeWidth={3} /> Show all
          </button>
          <span className="text-slate-400 dark:text-slate-500 font-bold">Step {shown} of {steps}</span>
        </>
      )}
    </div>
  );
}

/** One formula worked on a lesson slide (layout `work`, `work: { formula, for, … }`). */
export default function FormulaWorking({ spec, isDisplayMode = false, room }) {
  const model = useMemo(() => formulaWorkingModel(spec), [spec]);
  const steps = model.rows.length - 1;
  const [shown, setShown] = useState(0);
  const done = shown >= steps;
  const size = sizeFor(model.rows, model.written, { isDisplayMode, room });
  const latest = shown > 0 ? model.rows[shown - 1] : null;
  return (
    <div className="w-full flex flex-col items-center">
      <FormulaRows rows={model.rows} written={model.written} shown={shown} size={size} />
      {latest && (
        <p key={shown} className={`sm:hidden mt-1 rounded-lg px-2 py-0.5 font-bold ${latest.at === 'across' ? VIOLET : PINK} ${size.small} ${fade}`}>{latest.say}</p>
      )}
      <Stepper shown={shown} steps={steps} setShown={setShown} small={size.small} done={done}>
        <CheckLine check={model.check} small={size.small} />
      </Stepper>
    </div>
  );
}

/**
 * Two workings side by side with one Next step (`work: [specA, specB]`): Unit 1's
 * 3x + 7 = 22 beside ax + b = c, so the same moves are seen on numbers and on letters.
 * Each spec may carry a `label`.
 */
export function FormulaPair({ specs, isDisplayMode = false, room = 300 }) {
  const models = useMemo(() => specs.map((s) => formulaWorkingModel(s)), [specs]);
  const steps = Math.max(...models.map((m) => m.rows.length - 1));
  const [shown, setShown] = useState(0);
  const done = shown >= steps;
  const tallest = models.reduce((a, m) => (m.rows.filter(rowTall).length > a.rows.filter(rowTall).length ? m : a), models[0]);
  const size = sizeFor(tallest.rows, tallest.written, { isDisplayMode, room, extra: 50 });
  const sayAt = (m) => m.rows[Math.min(shown, m.rows.length - 1) - 1]?.say;
  return (
    <div className="w-full flex flex-col items-center">
      <div className="grid w-full grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
        {models.map((m, k) => (
          <div key={k} className="flex flex-col items-center min-w-0">
            {specs[k].label && <div className="mb-0.5 text-[11px] font-black uppercase tracking-widest text-slate-400">{specs[k].label}</div>}
            <FormulaRows rows={m.rows} written={m.written} shown={shown} size={size} margin={false} />
            {shown > 0 && <p key={shown} className={`mt-1 rounded-lg px-2 py-0.5 font-bold text-center ${PINK} ${size.small} ${fade}`}>{sayAt(m)}</p>}
          </div>
        ))}
      </div>
      <Stepper shown={shown} steps={steps} setShown={setShown} small={size.small} done={done} />
    </div>
  );
}
