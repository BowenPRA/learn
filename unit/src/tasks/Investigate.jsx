import { useMemo, useState } from 'react';
import {
  Construction, CheckCircle2, XCircle, ArrowRight, Lightbulb, Trophy, Pencil, TrendingUp, ListChecks,
  Ban, Crosshair, SquareFunction, Equal, Table, Mountain, MoveHorizontal, FoldVertical, Info, ChartSpline,
} from 'lucide-react';
import TopBar from '../components/TopBar';
import { SafeInlineMath, SafeBlockMath } from '../components/notes/SafeMath.jsx';
import CurveSketch from '../components/math/CurveSketch.jsx';
import CalcBadge from '../components/CalcBadge.jsx';
import useLang from '../hooks/useLang';
import { readAsTex } from '../utils/calcExpr';
import {
  investigateModel, workingOf, signTableTex, kTex, endTex, endChoices, derivHint, TURNS,
  markDomain, markAxes, markDeriv, markZeros, markSigns, markPoints, markEnds, markK,
} from '../utils/investigate';

/* ------------------------------------------------------------------ *
 * INVESTIGATE (חקירת פונקציה) — Year 12 Maths 3, Derivatives of Exponential Functions
 * (3 December 2026). The Bagrut's study of a function, one stage at a time, in English and
 * Hebrew (the unit's `langs`; maths stays left to right):
 *
 *   domain  where f is not defined (only when it has gaps)
 *   axes    where the graph meets the axes (when the item asks)
 *   deriv   f′(x), typed; any correct form; a known slip (the chain or product rule) is named
 *   zeros   where f′(x) = 0, typed as a list
 *   signs   tap + or − on each interval of the sign table; the arrows follow
 *   points  max, min or neither for each, and its y, exactly
 *   ends    where f(x) goes at each end and beside each gap: tap 0, ∞ or −∞
 *   k       f(x) = k has exactly two solutions for … (when the item asks)
 *
 * The sketch is drawn to scale from f and inked in as stages pass. Every answer and every
 * wrong key is worked out by utils/calcExpr.js and utils/investigate.js, where the item
 * shape is. Check and Show me on each stage; a second wrong answer fills the stage in and
 * the item pays half. A finished item prints its working under "Copy this into your
 * notebook". Saved after every item; resumes on the first unfinished one.
 * ------------------------------------------------------------------ */

const INK = '#0f766e';
const DARK = '#115e59';
const GREEN = '#58cc02';
const AMBER = '#f59e0b';
// Maths inside a Hebrew sentence, kept left to right (Unicode isolates).
const iso = (s) => `⁦${s}⁩`;

const TEXT = {
  en: {
    title: 'Investigate', check: 'Check', stuck: 'Show me', cont: 'Continue', next: 'Next function', finish: 'Finish', solved: 'done',
    clean: 'Every stage right first time.', slipped: 'Done: a wrong turn or two, and you found them yourself.',
    helped: 'Done, with a stage or two shown to you.', bookCopy: 'Copy this into your notebook', soFar: 'Working so far',
    shown: 'Here it is. Read it, then continue.', fillIn: 'The answer is filled in for you.', right: 'Right.',
    level: 'Level', none: 'No functions yet', back: 'Back', sketch: 'The sketch', head: 'Investigate the function',
    stage: { domain: 'Domain', axes: 'Axes', deriv: 'f′(x)', zeros: 'f′ = 0', signs: 'Signs', points: 'Points', ends: 'Ends', k: 'f(x) = k' },
    titles: {
      domain: 'Where is f(x) not defined?',
      axes: 'Where does the graph meet the axes?',
      deriv: 'Differentiate.',
      zeros: 'Solve f′(x) = 0.',
      signs: 'The sign of f′(x) on each interval',
      points: 'Name each point and find its y.',
      ends: 'Where does f(x) go?',
      k: 'For which k does f(x) = k have exactly two solutions?',
    },
    subs: {
      domain: 'Separate values with commas.',
      axes: 'No x-intercept? Tap None.',
      deriv: 'Any correct form is fine.',
      zeros: 'Separate values with commas.',
      signs: 'Tap an interval to set + or −.',
      points: 'Exact: leave e and ln in.',
      ends: 'Tap where f(x) goes.',
      k: 'Use your sketch.',
    },
    yAxis: 'y-axis', xAxis: 'x-axis', noneBtn: 'None', readAs: 'Read as', factorised: 'Factorised:',
    turn: { max: 'Max', min: 'Min', none: 'Neither' },
    fillAll: 'Answer every part first.', empty: 'Type an answer first.',
    unread: 'That cannot be read. Type it like e^(2x)(x - 1) or -1/e.',
    decimal: 'That is a calculator value. Give it exactly: leave e, ln or the root in it.',
    why: {
      domain: 'f(x) is not defined where a bottom is 0.',
      axes: 'y-axis: put x = 0 into f(x). x-axis: solve f(x) = 0, and remember e to a power is never 0.',
      same: 'That is f(x) itself. Differentiate it.',
      chain: 'The derivative of the power is missing: (e^u)′ = u′·e^u.',
      power: 'e^x is not x to a power: the power does not come down and drop by 1.',
      product: 'Not u′ times v′: the product rule is u′v + uv′.',
      quotient: 'The top is the wrong way round: (u′v − uv′)/v².',
      square: 'The bottom is v², not v.',
      noLn: '(a^u)′ = u′·a^u·ln a: the ln a is missing.',
      divLn: 'Multiply by ln a, do not divide.',
      zeros: 'e to a power is never 0, and a fraction is 0 only where its top is 0. Set each other factor to 0.',
      missing: 'There is another value: check every factor.',
      extra: 'One of those does not make f′(x) zero.',
      signs: (tests) => `e to a power and a square are never negative: only the other factors decide the sign. Try ${tests} in f′(x).`,
      type: 'Read the arrows: ↗ then ↘ is a max, ↘ then ↗ a min, and the same way on both sides is neither.',
      fprime: 'That is f′ there, which is 0. Put x into f(x) itself.',
      value: 'Put x into f(x) itself and keep it exact: e^(…) stays as it is.',
      ends: 'e to a power beats any power of x. At this end, does the e part go to 0 or grow without limit? Then look at the sign.',
      gapEnd: 'Beside the gap the bottom goes to 0 and the top does not, so f(x) blows up. Is f(x) positive or negative on this side?',
      k: 'Move a level line y = k up and down your sketch and count where it meets the curve. The count changes at a turning point’s y and at an asymptote.',
    },
  },
  he: {
    title: 'חקירה', check: 'בדיקה', stuck: 'תראו לי', cont: 'המשך', next: 'הפונקציה הבאה', finish: 'סיום', solved: 'הושלמו',
    clean: 'כל שלב נכון בפעם הראשונה.', slipped: 'הושלם: טעות או שתיים, ומצאתם אותן בעצמכם.',
    helped: 'הושלם, עם שלב או שניים שהוראו לכם.', bookCopy: 'העתיקו את זה למחברת', soFar: 'הדרך עד עכשיו',
    shown: 'הנה זה. קראו, ואז המשיכו.', fillIn: 'התשובה מולאה בשבילכם.', right: 'נכון.',
    level: 'רמה', none: 'אין עדיין פונקציות', back: 'חזרה', sketch: 'הסקיצה', head: 'חקרו את הפונקציה',
    stage: { domain: 'תחום', axes: 'צירים', deriv: 'f′(x)', zeros: 'f′ = 0', signs: 'סימנים', points: 'נקודות', ends: 'קצוות', k: 'f(x) = k' },
    titles: {
      domain: `איפה ${iso('f(x)')} לא מוגדרת?`,
      axes: 'איפה הגרף חותך את הצירים?',
      deriv: 'גזרו.',
      zeros: `פתרו ${iso('f′(x) = 0')}.`,
      signs: `הסימן של ${iso('f′(x)')} בכל תחום`,
      points: 'קבעו את סוג כל נקודה ומצאו את ה-y שלה.',
      ends: `לאן ${iso('f(x)')} הולכת?`,
      k: `לאילו ערכי k למשוואה ${iso('f(x) = k')} יש בדיוק שני פתרונות?`,
    },
    subs: {
      domain: 'הפרידו ערכים בפסיקים.',
      axes: 'אין חיתוך עם ציר x? הקישו "אין".',
      deriv: 'כל צורה נכונה מתקבלת.',
      zeros: 'הפרידו ערכים בפסיקים.',
      signs: 'הקישו על תחום כדי לבחור + או −.',
      points: 'בדיוק: השאירו את e ואת ln.',
      ends: `הקישו לאן ${iso('f(x)')} הולכת.`,
      k: 'היעזרו בסקיצה.',
    },
    yAxis: 'ציר y', xAxis: 'ציר x', noneBtn: 'אין', readAs: 'נקרא כ-', factorised: 'בפירוק לגורמים:',
    turn: { max: 'מקסימום', min: 'מינימום', none: 'אף אחד' },
    fillAll: 'קודם ענו על כל החלקים.', empty: 'קודם הקלידו תשובה.',
    unread: `אי אפשר לקרוא את זה. הקלידו למשל ${iso('e^(2x)(x - 1)')} או ${iso('-1/e')}.`,
    decimal: 'זה ערך ממחשבון. תנו תשובה מדויקת: השאירו בה את e, את ln או את השורש.',
    why: {
      domain: `${iso('f(x)')} לא מוגדרת איפה שמכנה מתאפס.`,
      axes: `ציר y: הציבו ${iso('x = 0')} ב-${iso('f(x)')}. ציר x: פתרו ${iso('f(x) = 0')}, וזכרו שחזקה של e אף פעם לא 0.`,
      same: `זו ${iso('f(x)')} עצמה. גזרו אותה.`,
      chain: `חסרה הנגזרת של החזקה: ${iso('(e^u)′ = u′·e^u')}.`,
      power: `${iso('e^x')} היא לא x בחזקה: החזקה לא יורדת ולא קטנה ב-1.`,
      product: `לא ${iso('u′·v′')}: נגזרת של מכפלה היא ${iso('u′v + uv′')}.`,
      quotient: `המונה הפוך: ${iso('(u′v − uv′)/v²')}.`,
      square: `במכנה ${iso('v²')}, לא ${iso('v')}.`,
      noLn: `${iso('(a^u)′ = u′·a^u·ln a')}: חסר ${iso('ln a')}.`,
      divLn: `כופלים ב-${iso('ln a')}, לא מחלקים.`,
      zeros: 'חזקה של e אף פעם לא 0, ושבר מתאפס רק כשהמונה מתאפס. השוו כל גורם אחר ל-0.',
      missing: 'יש עוד ערך: בדקו כל גורם.',
      extra: `אחד הערכים האלה לא מאפס את ${iso('f′(x)')}.`,
      signs: (tests) => `חזקה של e וריבוע אף פעם לא שליליים: רק הגורמים האחרים קובעים את הסימן. נסו ${tests} ב-${iso('f′(x)')}.`,
      type: 'קראו את החצים: ↗ ואז ↘ זה מקסימום, ↘ ואז ↗ מינימום, ואותו כיוון משני הצדדים זה אף אחד.',
      fprime: `זה ${iso('f′')} בנקודה, שהוא 0. הציבו את x ב-${iso('f(x)')} עצמה.`,
      value: `הציבו את x ב-${iso('f(x)')} עצמה ושמרו על תשובה מדויקת: ${iso('e^(…)')} נשאר כמו שהוא.`,
      ends: 'חזקה של e גוברת על כל חזקה של x. בקצה הזה, החלק של e שואף ל-0 או גדל בלי גבול? אחר כך בדקו את הסימן.',
      gapEnd: `ליד החור המכנה שואף ל-0 והמונה לא, ולכן ${iso('f(x)')} מתפוצצת. האם ${iso('f(x)')} חיובית או שלילית בצד הזה?`,
      k: `הזיזו קו אופקי ${iso('y = k')} למעלה ולמטה על הסקיצה וספרו איפה הוא פוגש את העקומה. המספר משתנה ב-y של נקודת קיצון ובאסימפטוטה.`,
    },
  },
};

const STAGE_ICON = { domain: Ban, axes: Crosshair, deriv: SquareFunction, zeros: Equal, signs: Table, points: Mountain, ends: MoveHorizontal, k: FoldVertical };

const RING = {
  good: 'border-[#58a700] bg-[#d7ffb8] dark:bg-lime-900/30',
  bad: 'border-rose-400 bg-rose-50 dark:bg-rose-900/20',
  shown: 'border-amber-400 bg-amber-50 dark:bg-amber-900/20',
};
const IDLE = 'border-[#e8590c]/60 bg-[#fff8f2] dark:bg-slate-950';
const btn = 'rounded-xl font-black uppercase tracking-widest border-b-[4px] active:border-b-0 active:translate-y-[4px] transition-all disabled:opacity-40 disabled:pointer-events-none';

/* ------------------------------------------------------------------ pieces */

function StagePill({ icon: Icon, label, active, done }) {
  return (
    <div className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border-2 text-[12px] sm:text-xs font-black uppercase tracking-widest transition-all
      ${done ? 'bg-[#d7ffb8] dark:bg-lime-900/30 border-[#58a700] text-[#3e7500] dark:text-lime-300'
        : active ? 'text-white border-transparent' : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-400'}`}
      style={active && !done ? { backgroundColor: INK } : undefined}>
      {done ? <CheckCircle2 className="w-3.5 h-3.5" strokeWidth={3} /> : <Icon className="w-3.5 h-3.5" strokeWidth={3} />}
      <span dir="ltr">{label}</span>
    </div>
  );
}

function Message({ msg }) {
  if (!msg?.text) return null;
  const tone = msg.ok ? 'bg-[#58cc02]/10 border-[#58cc02]/40 text-[#3e7500] dark:text-lime-300'
    : msg.shown || msg.info ? 'bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-300'
      : 'bg-rose-50 dark:bg-rose-900/20 border-rose-200 dark:border-rose-800 text-rose-600 dark:text-rose-300';
  const Icon = msg.ok ? CheckCircle2 : msg.info ? Info : msg.shown ? Lightbulb : XCircle;
  return (
    <div role="status" className={`mt-3 flex items-start gap-2 p-3 rounded-xl border-2 font-bold text-sm leading-relaxed animate-in fade-in ${tone}`}>
      <Icon className="w-5 h-5 shrink-0" strokeWidth={3} />
      <span>{msg.text}</span>
    </div>
  );
}

/** A line of working: KaTeX (left to right), or a sentence with a piece of maths after it. */
function Line({ line, className = '' }) {
  // overflow-y-hidden: a fraction's KaTeX box hangs a few pixels low, which would otherwise
  // put a vertical scrollbar beside every line with a fraction in it.
  if (typeof line === 'string') return <div dir="ltr" className={`py-1 text-start overflow-x-auto overflow-y-hidden ${className}`}><SafeInlineMath math={line} /></div>;
  return (
    <div className={`py-0.5 text-sm sm:text-base font-bold leading-snug ${className}`}>
      {line.text}{line.tex && <> <span dir="ltr" className="inline-block"><SafeInlineMath math={line.tex} /></span></>}
    </div>
  );
}

/** A typed expression or value, with how it was read under it. */
function CalcBox({ value, onChange, onEnter, state, disabled, label, wide, list, t }) {
  const tex = /^\s*(none|אין)\s*$/i.test(String(value || '')) ? '' : readAsTex(value, { list });
  return (
    <span className="inline-flex flex-col items-start gap-0.5 align-middle">
      <input
        value={value ?? ''}
        disabled={disabled}
        inputMode="text"
        aria-label={label}
        onChange={(e) => onChange(e.target.value.slice(0, 48))}
        onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); onEnter?.(); } }}
        placeholder="?"
        spellCheck={false}
        autoComplete="off"
        autoCapitalize="off"
        autoCorrect="off"
        className={`${wide ? 'w-60 sm:w-72' : 'w-32 sm:w-36'} px-2 py-1.5 rounded-xl border-2 border-b-[4px] font-mono font-black text-lg text-center text-slate-800 dark:text-slate-100 placeholder:text-orange-300 focus:outline-none focus:border-[#e8590c] disabled:opacity-90 ${RING[state] || IDLE}`}
      />
      <span className="min-h-[1.6rem] flex items-center gap-1.5 text-xs font-bold text-slate-400">
        {tex ? <><span className="uppercase tracking-widest text-[12px]">{t.readAs}</span><span className="text-base text-slate-700 dark:text-slate-200"><SafeInlineMath math={tex} /></span></> : tex === null ? '…' : null}
      </span>
    </span>
  );
}

function Chip({ on, state, disabled, onClick, children, dataKey }) {
  let style = 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-slate-400';
  if (state === 'good' && on) style = 'bg-[#d7ffb8] dark:bg-lime-900/30 border-[#58a700] text-[#3e7500] dark:text-lime-200';
  else if (state === 'bad' && on) style = 'bg-rose-50 dark:bg-rose-900/20 border-rose-400 text-rose-600';
  else if (state === 'shown' && on) style = 'bg-amber-50 dark:bg-amber-900/20 border-amber-400 text-amber-800 dark:text-amber-200';
  else if (on) style = 'text-white border-[#0b4f4a]';
  return (
    <button type="button" data-chip={dataKey} disabled={disabled} onClick={onClick}
      className={`min-w-[3.25rem] px-3 py-1.5 rounded-xl border-2 border-b-[4px] text-sm font-black transition-all ${style}`}
      style={on && !state ? { backgroundColor: INK } : undefined}>
      {children}
    </button>
  );
}

const Row = ({ children }) => (
  <div dir="ltr" className="flex flex-wrap items-center gap-x-3 gap-y-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 border-2 border-slate-100 dark:border-slate-800 px-3 py-2 text-xl text-slate-900 dark:text-slate-100">
    {children}
  </div>
);

/** The sign table: the student taps each interval's sign; the arrows come once it is right. */
function SignTable({ m, signs, marks, locked, onTap, showArrows }) {
  const cells = [];
  m.intervals.forEach((iv, i) => {
    cells.push({ kind: 'iv', i, iv });
    if (m.cuts[i]) cells.push({ kind: 'cut', c: m.cuts[i] });
  });
  const head = 'px-2 py-1.5 text-center whitespace-nowrap';
  return (
    <div dir="ltr" className="overflow-x-auto">
      <table className="mx-auto border-collapse text-slate-900 dark:text-slate-100">
        <tbody>
          <tr className="border-b-2 border-slate-300 dark:border-slate-600">
            <th className={`${head} border-e-2 border-slate-300 dark:border-slate-600`}><SafeInlineMath math="x" /></th>
            {cells.map((c, k) => <td key={k} className={`${head} text-base`}><SafeInlineMath math={c.kind === 'iv' ? c.iv.tex : c.c.tex} /></td>)}
          </tr>
          <tr>
            <th className={`${head} border-e-2 border-slate-300 dark:border-slate-600`}><SafeInlineMath math="f'(x)" /></th>
            {cells.map((c, k) => {
              if (c.kind === 'cut') return <td key={k} className={`${head} text-lg font-black text-slate-500`}><SafeInlineMath math={c.c.cut === 'gap' ? '\\nexists' : '0'} /></td>;
              const s = signs[c.i];
              const st = marks[c.i];
              return (
                <td key={k} className={head}>
                  <button type="button" data-sign={c.i} disabled={locked || st === 'good'} onClick={() => onTap(c.i)}
                    aria-label={`${c.iv.tex}: ${s || '?'}`}
                    className={`w-12 h-11 rounded-xl border-2 border-b-[4px] text-2xl font-black transition-all ${st ? RING[st] : s ? 'bg-white dark:bg-slate-900 border-[#0f766e] text-[#0f766e] dark:text-teal-300' : IDLE + ' text-orange-300'}`}>
                    {s === '-' ? '−' : s || '?'}
                  </button>
                </td>
              );
            })}
          </tr>
          <tr>
            <th className={`${head} border-e-2 border-slate-300 dark:border-slate-600`}><SafeInlineMath math="f(x)" /></th>
            {cells.map((c, k) => {
              if (c.kind === 'cut') return <td key={k} className={head}>{c.c.cut === 'gap' ? <SafeInlineMath math="\nexists" /> : null}</td>;
              return (
                <td key={k} className={`${head} text-3xl font-black`}>
                  {showArrows ? <span className={c.iv.sign > 0 ? 'text-[#58a700]' : 'text-rose-500'}>{c.iv.sign > 0 ? '↗' : '↘'}</span> : null}
                </td>
              );
            })}
          </tr>
        </tbody>
      </table>
    </div>
  );
}

function Actions({ locked, onShow, onCheck, onContinue, t }) {
  return (
    <div className="mt-4 flex items-center justify-end gap-2">
      {!locked ? (
        <>
          <button onClick={onShow} className="flex items-center gap-1.5 px-4 py-3 rounded-xl font-bold text-xs uppercase tracking-widest text-amber-600 dark:text-amber-400 border-2 border-amber-200 dark:border-amber-800 hover:bg-amber-50 dark:hover:bg-amber-900/20">
            <Lightbulb className="w-4 h-4" strokeWidth={2.5} /> {t.stuck}
          </button>
          <button onClick={onCheck} className={`px-5 py-3 text-white text-xs ${btn}`} style={{ backgroundColor: GREEN, borderColor: '#3e7500' }}>{t.check}</button>
        </>
      ) : (
        // Focused as it appears, so the Enter that checked the answer also moves on.
        <button autoFocus onClick={onContinue} className={`px-5 py-3 text-white text-xs ${btn} flex items-center gap-1.5`} style={{ backgroundColor: GREEN, borderColor: '#3e7500' }}>
          {t.cont} <ArrowRight className="w-4 h-4 rtl:rotate-180" strokeWidth={3} />
        </button>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ the task */

export default function Investigate({ pool, onComplete, onQuit, savedData = {}, onProgress, langs, bilingual = true }) {
  const { lang, toggleLang } = useLang({ langs, bilingual });
  const he = lang === 'he';
  const t = TEXT[he ? 'he' : 'en'];
  const items = useMemo(() => (pool?.items || []).filter((it) => it?.id), [pool]);

  const [results, setResults] = useState(() => {
    const init = {};
    for (const [id, score] of Object.entries(savedData || {})) init[id] = { score: Number(score) || 0 };
    return init;
  });
  const [pos, setPos] = useState(() => {
    const i = items.findIndex((it) => savedData?.[it.id] == null);
    return i === -1 ? 0 : i;
  });
  const [stageIdx, setStageIdx] = useState(0);
  const [helped, setHelped] = useState(false);
  const [slipped, setSlipped] = useState(false);
  const [itemDone, setItemDone] = useState(false);
  const [ended, setEnded] = useState(false);
  const [locked, setLocked] = useState(false);
  const [wrongs, setWrongs] = useState(0);
  const [msg, setMsg] = useState(null);
  const [typed, setTyped] = useState({});
  const [marks, setMarks] = useState({});
  const [signs, setSigns] = useState([]);
  const [turns, setTurns] = useState([]);
  const [picks, setPicks] = useState({});

  const item = items[pos];
  const model = useMemo(() => {
    if (!item) return null;
    try { return investigateModel(item); } catch { return null; }
  }, [item]);
  const title = (he && pool?.titleHe) || pool?.title || t.title;

  if (!items.length || !model) {
    return (
      <div className="h-screen bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center p-6 text-center">
        <div className="w-16 h-16 bg-teal-100 dark:bg-teal-900/30 rounded-full flex items-center justify-center mb-4">
          <Construction className="w-8 h-8" style={{ color: INK }} strokeWidth={2.5} />
        </div>
        <h2 className="text-2xl font-black text-slate-800 dark:text-slate-100 mb-2">{t.none}</h2>
        <button onClick={onQuit} className={`mt-4 px-6 py-3 text-white text-base ${btn}`} style={{ backgroundColor: INK, borderColor: DARK }}>{t.back}</button>
      </div>
    );
  }

  const m = model;
  const stages = m.stages;
  const stage = itemDone ? null : stages[stageIdx];

  /* ---------------------------------------------------------- flow */
  const resetStage = () => {
    setLocked(false); setWrongs(0); setMsg(null); setTyped({}); setMarks({});
    setSigns([]); setTurns([]); setPicks({});
  };
  const summary = (res) => {
    const cleared = items.reduce((s, it) => s + (res[it.id]?.score || 0), 0);
    const raw = items.length ? Math.round((cleared / items.length) * 10) : 0;
    const blob = Object.fromEntries(items.filter((it) => res[it.id]).map((it) => [it.id, res[it.id].score]));
    const log = items.map((it) => ({ itemId: it.id, correct: res[it.id]?.score === 1 }));
    return { raw, blob, log };
  };
  const completeItem = () => {
    const next = { ...results, [item.id]: { score: helped ? 0.5 : 1 } };
    setResults(next);
    setItemDone(true);
    resetStage();
    const { raw, blob, log } = summary(next);
    onProgress?.(raw, blob, { items: log });
  };
  const advance = () => {
    if (stageIdx + 1 < stages.length) { setStageIdx((s) => s + 1); resetStage(); return; }
    completeItem();
  };
  const goNext = () => {
    setPos((p) => p + 1); setStageIdx(0);
    setHelped(false); setSlipped(false); setItemDone(false); resetStage();
  };
  const finish = () => {
    if (ended) return;
    setEnded(true);
    const { raw, blob, log } = summary(results);
    onComplete?.(raw, blob, { items: log });
  };
  const quit = () => (Object.keys(results).length ? finish() : onQuit?.());

  /* ---------------------------------------------------------- answering */
  const pass = () => { setLocked(true); setMsg({ ok: true, text: t.right }); };

  /** Fill the stage in with the right answers; boxes the student had right stay green. */
  const reveal = () => {
    const shownMarks = (keys) => Object.fromEntries(keys.map((k) => [k, marks[k] === 'good' ? 'good' : 'shown']));
    if (stage === 'domain') { setTyped({ domain: m.gaps.map((g) => g.src).join(', ') }); setMarks(shownMarks(['domain'])); }
    if (stage === 'axes') {
      setTyped({ y: m.axes.yInt?.src ?? '', x: m.axes.xInts.length ? m.axes.xInts.map((p) => p.src).join(', ') : t.noneBtn });
      setMarks(shownMarks([...(m.axes.yInt ? ['y'] : []), 'x']));
    }
    if (stage === 'deriv') { setTyped({ deriv: m.item.df }); setMarks(shownMarks(['deriv'])); }
    if (stage === 'zeros') { setTyped({ zeros: m.zeros.map((z) => z.src).join(', ') }); setMarks(shownMarks(['zeros'])); }
    if (stage === 'signs') { setSigns(m.intervals.map((iv) => (iv.sign > 0 ? '+' : '-'))); setMarks(shownMarks(m.intervals.map((_, i) => String(i)))); }
    if (stage === 'points') {
      setTurns(m.zeros.map((z) => z.type));
      setTyped(Object.fromEntries(m.zeros.map((z, i) => [`y${i}`, z.y.src])));
      setMarks(shownMarks(m.zeros.flatMap((_, i) => [`t${i}`, `y${i}`])));
    }
    if (stage === 'ends') { setPicks(Object.fromEntries(m.ends.map((e) => [e.id, e.answer]))); setMarks(shownMarks(m.ends.map((e) => e.id))); }
    if (stage === 'k') {
      setTyped({ lo: m.k.lo?.src ?? '', hi: m.k.hi?.src ?? '' });
      setMarks(shownMarks([...(m.k.lo ? ['lo'] : []), ...(m.k.hi ? ['hi'] : [])]));
    }
  };
  /** A wrong answer: say why; the second fills the stage in. */
  const miss = (why) => {
    const n = wrongs + 1;
    setWrongs(n);
    setSlipped(true);
    if (n >= 2) {
      reveal(); setLocked(true); setHelped(true);
      setMsg({ shown: true, text: `${why} ${t.fillIn}` });
    } else setMsg({ ok: false, text: why });
  };
  const showMe = () => { reveal(); setLocked(true); setHelped(true); setMsg({ shown: true, text: t.shown }); };
  const nudge = (n) => setMsg({ info: true, text: n === 'empty' ? t.empty : n === 'decimal' ? t.decimal : t.unread });
  const setGood = (map) => setMarks((mk) => {
    const next = { ...mk };
    for (const [k, ok] of Object.entries(map)) next[k] = ok ? 'good' : 'bad';
    return next;
  });

  const check = () => {
    if (locked || !stage) return;
    if (stage === 'domain' || stage === 'zeros') {
      const r = stage === 'domain' ? markDomain(m, typed.domain) : markZeros(m, typed.zeros);
      if (r.nudge) { nudge(r.nudge); return; }
      setGood({ [stage]: r.ok });
      if (r.ok) { pass(); return; }
      miss(stage === 'domain' ? t.why.domain : r.extra ? `${t.why.extra} ${t.why.zeros}` : r.missing ? `${t.why.missing} ${t.why.zeros}` : t.why.zeros);
      return;
    }
    if (stage === 'axes') {
      if ((m.axes.yInt && !String(typed.y || '').trim()) || !String(typed.x || '').trim()) { setMsg({ ok: false, text: t.fillAll }); return; }
      const r = markAxes(m, typed.y, typed.x === t.noneBtn ? 'none' : typed.x);
      if (r.nudge) { nudge(r.nudge); return; }
      setGood(r.marks);
      if (r.ok) { pass(); return; }
      miss(t.why.axes);
      return;
    }
    if (stage === 'deriv') {
      const r = markDeriv(m, typed.deriv);
      if (r.nudge) { nudge(r.nudge); return; }
      setGood({ deriv: r.ok });
      if (r.ok) { pass(); return; }
      const h = derivHint(m);
      miss(r.slip ? t.why[r.slip] : he ? h.he : h.en);
      return;
    }
    if (stage === 'signs') {
      const r = markSigns(m, signs);
      if (r.blank) { setMsg({ ok: false, text: t.fillAll }); return; }
      setGood(r.marks);
      if (r.ok) { pass(); return; }
      const tests = m.intervals.filter((_, i) => !r.marks[i]).map((iv) => iso(`x = ${iv.test}`)).join(he ? ', ' : ', ');
      miss(t.why.signs(tests));
      return;
    }
    if (stage === 'points') {
      const r = markPoints(m, turns, m.zeros.map((_, i) => typed[`y${i}`]));
      if (r.nudge) { nudge(r.nudge); return; }
      if (r.blank) { setMsg({ ok: false, text: t.fillAll }); return; }
      setGood(r.marks);
      if (r.ok) { pass(); return; }
      miss(t.why[r.why] || t.why.value);
      return;
    }
    if (stage === 'ends') {
      const r = markEnds(m, picks);
      if (r.blank) { setMsg({ ok: false, text: t.fillAll }); return; }
      setGood(r.marks);
      if (r.ok) { pass(); return; }
      const first = m.ends.find((e) => !r.marks[e.id]);
      miss(first?.gap ? t.why.gapEnd : t.why.ends);
      return;
    }
    if (stage === 'k') {
      if ((m.k.lo && !String(typed.lo || '').trim()) || (m.k.hi && !String(typed.hi || '').trim())) { setMsg({ ok: false, text: t.fillAll }); return; }
      const r = markK(m, typed.lo, typed.hi);
      if (r.nudge) { nudge(r.nudge); return; }
      setGood(r.marks);
      if (r.ok) { pass(); return; }
      miss(t.why.k);
    }
  };

  const type = (key, v) => {
    setTyped((x) => ({ ...x, [key]: v }));
    setMarks((mk) => (mk[key] === 'bad' ? { ...mk, [key]: undefined } : mk));
    if (msg && !msg.ok && !msg.shown) setMsg(null);
  };
  const clearMark = (key) => {
    setMarks((mk) => (mk[key] === 'bad' ? { ...mk, [key]: undefined } : mk));
    if (msg && !msg.ok && !msg.shown) setMsg(null);
  };
  const tapSign = (i) => {
    setSigns((s) => { const n = [...s]; n[i] = n[i] === '+' ? '-' : '+'; return n; });
    clearMark(String(i));
  };
  const pickTurn = (i, v) => { setTurns((s) => { const n = [...s]; n[i] = v; return n; }); clearMark(`t${i}`); };
  const pickEnd = (id, v) => { setPicks((p) => ({ ...p, [id]: v })); clearMark(id); };

  /* ---------------------------------------------------------- render helpers */
  const cleared = items.reduce((s, it) => s + (results[it.id]?.score || 0), 0);
  const isLast = pos === items.length - 1;
  const levelName = item.level !== undefined ? (he && pool?.levelsHe?.[item.level]) || pool?.levels?.[item.level] : null;
  const passedCount = itemDone ? stages.length : stageIdx + (locked ? 1 : 0);
  const passed = (s) => stages.indexOf(s) !== -1 && stages.indexOf(s) < passedCount;
  const working = workingOf(m, passedCount, lang);
  const allWorking = workingOf(m, Infinity, lang);
  const note = (he && item.noteHe) || item.note || (pos === 0 ? (he && pool?.introHe) || pool?.intro : null);
  const showSketch = passed('axes') || passed('points');
  const sketch = { axes: passed('axes'), points: passed('points'), curve: passed('ends'), k: passed('k') };
  const box = (key, extra = {}) => (
    <CalcBox key={key} value={typed[key]} state={marks[key]} disabled={locked || marks[key] === 'good'} onEnter={check}
      onChange={(v) => type(key, v)} label={key} t={t} {...extra} />
  );
  const endText = (a) => <SafeInlineMath math={endTex(a)} />;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 font-sans transition-colors duration-300">
      <TopBar onQuit={quit} modeTitle={title} current={pos + 1} total={items.length} lang={toggleLang ? lang : undefined} onLangToggle={toggleLang} />

      <div dir={he ? 'rtl' : undefined} lang={he ? 'he' : undefined} className="flex-1 w-full max-w-6xl mx-auto p-3 sm:p-5 pb-10 lg:grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-5 lg:items-start">
        {/* the question and the working so far, pinned from lg */}
        <div className="lg:sticky lg:top-4 lg:max-h-[calc(100vh-2rem)] lg:overflow-y-auto flex flex-col gap-3">
          {/* shrink-0: in the height-capped column the working box scrolls, never this card */}
          <div className="shrink-0 rounded-2xl border-2 bg-white dark:bg-slate-800 shadow-sm overflow-hidden" style={{ borderColor: INK }}>
            <div className="px-4 py-2.5 text-white flex items-center gap-3" style={{ backgroundColor: INK }}>
              <ChartSpline className="w-5 h-5 shrink-0" strokeWidth={2.5} />
              <div className="text-[12px] font-black uppercase tracking-widest opacity-90">{t.head}</div>
              <div className="ms-auto text-[12px] font-black uppercase tracking-widest opacity-80 whitespace-nowrap">{cleared} / {items.length} {t.solved}</div>
            </div>
            <div className="px-4 pt-3 flex flex-wrap items-center gap-2">
              {levelName && (
                <>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[12px] font-black uppercase tracking-widest text-white" style={{ backgroundColor: DARK }}>
                    <TrendingUp className="w-3 h-3" strokeWidth={3} /> {t.level} {item.level}
                  </span>
                  <span className="text-xs font-bold text-slate-500 dark:text-slate-400">{levelName}</span>
                </>
              )}
              <span className="ms-auto -me-2"><CalcBadge calc={m.calc} lang={lang} big /></span>
            </div>
            <div dir="ltr" className="px-4 py-3 text-center text-2xl sm:text-3xl text-slate-900 dark:text-slate-100 overflow-x-auto">
              <SafeBlockMath math={m.questionLatex} />
            </div>
            {note && <p className="px-4 pb-3 text-center text-sm font-bold text-slate-500 dark:text-slate-400">{note}</p>}
            {!itemDone && (
              <div className="px-3 pb-3 flex flex-wrap gap-1.5">
                {stages.map((s, i) => (
                  <StagePill key={s} icon={STAGE_ICON[s] || ListChecks} label={t.stage[s]}
                    active={i === stageIdx} done={i < stageIdx || (i === stageIdx && locked)} />
                ))}
              </div>
            )}
          </div>

          {!itemDone && working.length > 1 && (
            <div className="rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-3 text-slate-800 dark:text-slate-100 overflow-x-auto">
              <div className="text-[12px] font-black uppercase tracking-widest text-slate-400 mb-1">{t.soFar}</div>
              {working.map((l, i) => <Line key={i} line={l} className="text-lg" />)}
            </div>
          )}
        </div>

        {/* the stage, or the finished working, and the sketch under it */}
        <div className="lap-big mt-3 lg:mt-0 flex flex-col gap-3">
          {stage && (
            <div className="rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm p-4 sm:p-5">
              <div className="font-black text-slate-800 dark:text-slate-100 text-lg leading-snug">{t.titles[stage]}</div>
              <p className="mt-1 text-sm font-semibold text-slate-500 dark:text-slate-400">{t.subs[stage]}</p>

              <div className="mt-3 flex flex-col gap-2">
                {stage === 'domain' && <Row><SafeInlineMath math="x \neq" />{box('domain', { list: true })}</Row>}

                {stage === 'axes' && (
                  <>
                    {m.axes.yInt && <Row><span className="text-sm font-black uppercase tracking-widest text-slate-400 w-16">{t.yAxis}</span><SafeInlineMath math="(0," />{box('y')}<SafeInlineMath math=")" /></Row>}
                    <Row>
                      <span className="text-sm font-black uppercase tracking-widest text-slate-400 w-16">{t.xAxis}</span>
                      <SafeInlineMath math="x =" />
                      {box('x', { list: true })}
                      <Chip on={typed.x === t.noneBtn} state={typed.x === t.noneBtn ? marks.x : undefined} disabled={locked || marks.x === 'good'}
                        onClick={() => type('x', typed.x === t.noneBtn ? '' : t.noneBtn)} dataKey="none">{t.noneBtn}</Chip>
                    </Row>
                  </>
                )}

                {stage === 'deriv' && <Row><SafeInlineMath math="f'(x) =" />{box('deriv', { wide: true })}</Row>}

                {stage === 'zeros' && (
                  <>
                    <Row><SafeInlineMath math={`f'(x) = ${m.dfTex}`} /></Row>
                    <Row><SafeInlineMath math="f'(x) = 0:\ \ x =" />{box('zeros', { list: true })}</Row>
                  </>
                )}

                {stage === 'signs' && (
                  <>
                    <Row><SafeInlineMath math={`f'(x) = ${m.dfTex}`} /></Row>
                    <SignTable m={m} signs={signs} marks={marks} locked={locked} onTap={tapSign} showArrows={locked} />
                  </>
                )}

                {stage === 'points' && (
                  <>
                    {/* on a narrow screen the working is above, out of sight: the table again */}
                    <div dir="ltr" className="lg:hidden overflow-x-auto text-lg text-slate-900 dark:text-slate-100"><SafeBlockMath math={signTableTex(m, { turns: false })} /></div>
                    {m.zeros.map((z, i) => (
                      <Row key={z.src}>
                        <span className="min-w-[4.5rem]"><SafeInlineMath math={`x = ${z.tex}`} /></span>
                        <span className="flex gap-1.5">
                          {TURNS.map((v) => (
                            <Chip key={v} dataKey={`t${i}:${v}`} on={turns[i] === v} state={turns[i] === v ? marks[`t${i}`] : undefined}
                              disabled={locked || marks[`t${i}`] === 'good'} onClick={() => pickTurn(i, v)}>{t.turn[v]}</Chip>
                          ))}
                        </span>
                        <span className="flex items-center gap-2"><SafeInlineMath math={`y = f\\left(${z.tex}\\right) =`} />{box(`y${i}`)}</span>
                      </Row>
                    ))}
                  </>
                )}

                {stage === 'ends' && m.ends.map((e) => (
                  <Row key={e.id}>
                    <span className="min-w-[9rem]"><SafeInlineMath math={`${e.tex}:\\ \\ f(x) \\to`} /></span>
                    <span className="flex gap-1.5">
                      {endChoices(e).map((v) => (
                        <Chip key={v} dataKey={`${e.id}:${v}`} on={picks[e.id] === v} state={picks[e.id] === v ? marks[e.id] : undefined}
                          disabled={locked || marks[e.id] === 'good'} onClick={() => pickEnd(e.id, v)}>{endText(v)}</Chip>
                      ))}
                    </span>
                  </Row>
                ))}

                {stage === 'k' && (
                  <Row>
                    {m.k.lo && box('lo')}
                    {m.k.lo && <SafeInlineMath math="<" />}
                    <SafeInlineMath math="k" />
                    {m.k.hi && <SafeInlineMath math="<" />}
                    {m.k.hi && box('hi')}
                  </Row>
                )}
              </div>

              {locked && stage === 'deriv' && (
                <div className="mt-3 text-lg text-slate-800 dark:text-slate-100"><Line line={{ text: t.factorised, tex: `f'(x) = ${m.dfTex}` }} /></div>
              )}
              {locked && stage === 'k' && (
                <div className="mt-3 text-lg text-slate-800 dark:text-slate-100"><Line line={kTex(m)} /></div>
              )}
              <Message msg={msg} />
              <Actions locked={locked} onShow={showMe} onCheck={check} onContinue={advance} t={t} />
            </div>
          )}

          {itemDone && (
            <div className="rounded-2xl border-2 shadow-sm overflow-hidden animate-in fade-in zoom-in-95 duration-300" style={{ borderColor: helped ? AMBER : GREEN }}>
              <div className="px-4 py-3 flex items-center gap-3 text-white" style={{ backgroundColor: helped ? AMBER : GREEN }}>
                {helped ? <Lightbulb className="w-6 h-6 shrink-0" strokeWidth={2.5} /> : <Trophy className="w-6 h-6 shrink-0" strokeWidth={2.5} />}
                <div className="font-black">{helped ? t.helped : slipped ? t.slipped : t.clean}</div>
              </div>
              <div className="bg-white dark:bg-slate-900 p-4 sm:p-5">
                <div className="flex items-center gap-2 text-[12px] font-black uppercase tracking-widest text-slate-400 mb-2">
                  <Pencil className="w-4 h-4" strokeWidth={3} /> {t.bookCopy}
                </div>
                <div className="rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-3 sm:p-4 text-slate-800 dark:text-slate-100 text-lg overflow-x-auto">
                  {allWorking.map((l, i) => <Line key={i} line={l} />)}
                </div>
                <div className="mt-4 flex justify-end">
                  <button autoFocus onClick={isLast ? finish : goNext} className={`px-6 py-3 text-white text-sm ${btn}`} style={{ backgroundColor: INK, borderColor: DARK }}>
                    {isLast ? t.finish : t.next} <ArrowRight className="w-4 h-4 inline ms-1 -mt-0.5 rtl:rotate-180" strokeWidth={3} />
                  </button>
                </div>
              </div>
            </div>
          )}

          {showSketch && (
            <div className="rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-white shadow-sm p-3">
              <div className="text-[12px] font-black uppercase tracking-widest text-slate-400 mb-1">{t.sketch}</div>
              <CurveSketch m={m} show={sketch} lang={lang} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
