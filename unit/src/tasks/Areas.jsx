import { useMemo, useState } from 'react';
import {
  Construction, CheckCircle2, XCircle, ArrowRight, Lightbulb, Trophy, Pencil, TrendingUp, ListChecks,
  Spline, Crosshair, MousePointerClick, Sigma, SquareFunction, Equal, Info, AreaChart,
} from 'lucide-react';
import TopBar from '../components/TopBar';
import { SafeInlineMath } from '../components/notes/SafeMath.jsx';
import AreaSketch from '../components/math/AreaSketch.jsx';
import CalcBadge from '../components/CalcBadge.jsx';
import useLang from '../hooks/useLang';
import { readAsTex } from '../utils/calcExpr';
import {
  areaModel, workingOf, sideTex, antiHint,
  markTangent, markMeets, markTop, markIntegrand, markAnti, markValue,
} from '../utils/areas';

/* ------------------------------------------------------------------ *
 * AREAS (שטחים) — Year 12 Maths 4, Integrals of Exponential and Log Functions (7 December
 * 2026). The Bagrut's area question, one stage at a time, in English and Hebrew (the unit's
 * `langs`; maths stays left to right):
 *
 *   tangent    the tangent at the given point, typed (when the region has one)
 *   meet       where the two sides meet, typed as a list (when a bound is a meeting point)
 *   top        tap the side that is on top, on the sketch or by its name
 *   integrand  the area as ∫ₐᵇ ( top − bottom ) dx: the bracket typed
 *   anti       an antiderivative of it, typed; any one is right, with or without + C
 *   value      the area, exactly
 *
 * The sketch is drawn to scale from the curves; the meeting points, the region and its S
 * are inked in as stages pass. Every answer and every wrong key is worked out by
 * utils/areas.js, where the item shape is. Check and Show me on each stage; a second wrong
 * answer fills the stage in and the item pays half. A finished item prints its working
 * under "Copy this into your notebook". Saved after every item; resumes on the first
 * unfinished one. No calculator anywhere.
 * ------------------------------------------------------------------ */

const INK = '#0f766e';
const DARK = '#115e59';
const GREEN = '#58cc02';
const AMBER = '#f59e0b';
// Maths inside a Hebrew sentence, kept left to right (Unicode isolates).
const iso = (s) => `⁦${s}⁩`;

const TEXT = {
  en: {
    title: 'Areas', check: 'Check', stuck: 'Show me', cont: 'Continue', next: 'Next area', finish: 'Finish', solved: 'done',
    clean: 'Every stage right first time.', slipped: 'Done: a wrong turn or two, and you found them yourself.',
    helped: 'Done, with a stage or two shown to you.', bookCopy: 'Copy this into your notebook', soFar: 'Working so far',
    shown: 'Here it is. Read it, then continue.', fillIn: 'The answer is filled in for you.', right: 'Right.',
    level: 'Level', none: 'No areas yet', back: 'Back', sketch: 'The sketch', head: 'Find the area',
    stage: { tangent: 'Tangent', meet: 'Meet', top: 'On top', integrand: 'Integral', anti: 'F(x)', value: 'Area' },
    titles: {
      tangent: (at) => `Find the tangent at x = ${at}.`,
      meet: 'Where do the two sides meet?',
      meetAxis: 'Where does the curve meet the x-axis?',
      top: 'Which side is on top, between the two ends?',
      integrand: 'Write the area as an integral.',
      anti: 'Find an antiderivative.',
      value: 'Find the area exactly.',
    },
    subs: {
      tangent: 'Any correct form is fine.',
      meet: 'Separate values with commas.',
      top: 'Tap it on the sketch, or tap its name.',
      integrand: 'Type the bracket.',
      anti: 'Any antiderivative is fine. An absolute value is typed with bars: ln|…|.',
      value: 'Exact: leave e and ln in.',
    },
    xAxis: 'the x-axis', readAs: 'Read as',
    empty: 'Type an answer first.', pickFirst: 'Tap a side first.',
    unread: 'That cannot be read. Type it like e^(2x) - 3 or 2 - ln 3.',
    decimal: 'That is a calculator value. Give it exactly: leave e, ln or the root in it.',
    abs: 'Nearly: keep the absolute value, ln|…|. Type it with bars, like ln|x - 3|.',
    why: {
      tangent: 'Find f(a) and the slope f′(a). Then y − f(a) = f′(a)(x − a).',
      meet: 'Set the two sides equal and solve. A hidden quadratic? Let t = e^x.',
      meetAxis: 'Solve f(x) = 0: e to a power is never 0 on its own.',
      missing: 'There is another meeting point in the sketch.',
      extra: 'One of those is not a meeting point.',
      top: (x) => `Pick an x between the ends, like x = ${x}, and compare the two heights there.`,
      flip: 'That is bottom minus top: the area would come out negative.',
      integrand: 'Top minus bottom, with the whole bottom side in brackets.',
      deriv: 'That is the derivative. Integrate.',
      fb: 'Take away F at the bottom end: S = F(b) − F(a).',
      neg: 'An area is never negative: F at the top end minus F at the bottom end.',
      value: 'F(b) − F(a), exactly: e^(ln k) = k, ln 1 = 0 and e^0 = 1.',
    },
  },
  he: {
    title: 'שטחים', check: 'בדיקה', stuck: 'תראו לי', cont: 'המשך', next: 'השטח הבא', finish: 'סיום', solved: 'הושלמו',
    clean: 'כל שלב נכון בפעם הראשונה.', slipped: 'הושלם: טעות או שתיים, ומצאתם אותן בעצמכם.',
    helped: 'הושלם, עם שלב או שניים שהוראו לכם.', bookCopy: 'העתיקו את זה למחברת', soFar: 'הדרך עד עכשיו',
    shown: 'הנה זה. קראו, ואז המשיכו.', fillIn: 'התשובה מולאה בשבילכם.', right: 'נכון.',
    level: 'רמה', none: 'אין עדיין שטחים', back: 'חזרה', sketch: 'הסקיצה', head: 'מצאו את השטח',
    stage: { tangent: 'משיק', meet: 'חיתוך', top: 'למעלה', integrand: 'אינטגרל', anti: 'F(x)', value: 'שטח' },
    titles: {
      tangent: (at) => `מצאו את המשיק ב-${iso(`x = ${at}`)}.`,
      meet: 'איפה שני הצדדים נפגשים?',
      meetAxis: `איפה העקומה חותכת את ציר ה-${iso('x')}?`,
      top: 'איזה צד נמצא למעלה, בין שני הקצוות?',
      integrand: 'כתבו את השטח כאינטגרל.',
      anti: 'מצאו פונקציה קדומה.',
      value: 'מצאו את השטח בדיוק.',
    },
    subs: {
      tangent: 'כל צורה נכונה מתקבלת.',
      meet: 'הפרידו ערכים בפסיקים.',
      top: 'הקישו עליו בסקיצה, או על השם שלו.',
      integrand: 'הקלידו את מה שבתוך הסוגריים.',
      anti: `כל פונקציה קדומה מתקבלת. ערך מוחלט מקלידים עם קווים: ${iso('ln|…|')}.`,
      value: 'בדיוק: השאירו את e ואת ln.',
    },
    xAxis: `ציר ה-${iso('x')}`, readAs: 'נקרא כ-',
    empty: 'קודם הקלידו תשובה.', pickFirst: 'קודם הקישו על צד.',
    unread: `אי אפשר לקרוא את זה. הקלידו למשל ${iso('e^(2x) - 3')} או ${iso('2 - ln 3')}.`,
    decimal: 'זה ערך ממחשבון. תנו תשובה מדויקת: השאירו בה את e, את ln או את השורש.',
    abs: `כמעט: השאירו את הערך המוחלט, ${iso('ln|…|')}. הקלידו אותו עם קווים, כמו ${iso('ln|x - 3|')}.`,
    why: {
      tangent: `מצאו את ${iso('f(a)')} ואת השיפוע ${iso('f′(a)')}. אחר כך ${iso('y − f(a) = f′(a)(x − a)')}.`,
      meet: `השוו את שני הצדדים ופתרו. משוואה ריבועית נסתרת? סמנו ${iso('t = e^x')}.`,
      meetAxis: `פתרו ${iso('f(x) = 0')}: חזקה של e לבדה אף פעם לא 0.`,
      missing: 'יש עוד נקודת מפגש בסקיצה.',
      extra: 'אחד הערכים האלה הוא לא נקודת מפגש.',
      top: (x) => `בחרו x בין הקצוות, למשל ${iso(`x = ${x}`)}, והשוו את שני הגבהים שם.`,
      flip: 'זה תחתון פחות עליון: השטח היה יוצא שלילי.',
      integrand: 'עליון פחות תחתון, עם כל הצד התחתון בסוגריים.',
      deriv: 'זו הנגזרת. מצאו אינטגרל.',
      fb: `חסרו את F בקצה התחתון: ${iso('S = F(b) − F(a)')}.`,
      neg: 'שטח אף פעם לא שלילי: F בקצה העליון פחות F בקצה התחתון.',
      value: `${iso('F(b) − F(a)')}, בדיוק: ${iso('e^(ln k) = k')}, ${iso('ln 1 = 0')} ו-${iso('e^0 = 1')}.`,
    },
  },
};

const STAGE_ICON = { tangent: Spline, meet: Crosshair, top: MousePointerClick, integrand: Sigma, anti: SquareFunction, value: Equal };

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

/** A sentence with maths in $…$, the maths kept left to right. */
function Said({ text, className = '' }) {
  const parts = String(text || '').split(/\$([^$]+)\$/);
  return (
    <span className={className}>
      {parts.map((p, i) => (i % 2 ? <span key={i} dir="ltr" className="inline-block"><SafeInlineMath math={p} /></span> : <span key={i}>{p}</span>))}
    </span>
  );
}

/** A line of working: KaTeX (left to right), or a sentence with a piece of maths after it. */
function Line({ line, className = '' }) {
  if (typeof line === 'string') return <div dir="ltr" className={`py-1 text-start overflow-x-auto overflow-y-hidden ${className}`}><SafeInlineMath math={line} /></div>;
  return (
    <div className={`py-0.5 text-sm sm:text-base font-bold leading-snug ${className}`}>
      {line.text}{line.tex && <> <span dir="ltr" className="inline-block"><SafeInlineMath math={line.tex} /></span></>}
    </div>
  );
}

/** A typed expression or value, with how it was read under it. */
function CalcBox({ value, onChange, onEnter, state, disabled, label, wide, list, t }) {
  const tex = readAsTex(value, { list });
  return (
    <span className="inline-flex flex-col items-start gap-0.5 align-middle">
      <input
        value={value ?? ''}
        disabled={disabled}
        inputMode="text"
        aria-label={label}
        onChange={(e) => onChange(e.target.value.slice(0, 56))}
        onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); onEnter?.(); } }}
        placeholder="?"
        spellCheck={false}
        autoComplete="off"
        autoCapitalize="off"
        autoCorrect="off"
        className={`${wide ? 'w-60 sm:w-72' : 'w-32 sm:w-40'} px-2 py-1.5 rounded-xl border-2 border-b-[4px] font-mono font-black text-lg text-center text-slate-800 dark:text-slate-100 placeholder:text-orange-300 focus:outline-none focus:border-[#e8590c] disabled:opacity-90 ${RING[state] || IDLE}`}
      />
      <span className="min-h-[1.6rem] flex items-center gap-1.5 text-xs font-bold text-slate-400">
        {tex ? <><span className="uppercase tracking-widest text-[12px]">{t.readAs}</span><span className="text-base text-slate-700 dark:text-slate-200"><SafeInlineMath math={tex} /></span></> : tex === null ? '…' : null}
      </span>
    </span>
  );
}

function Chip({ on, state, disabled, onClick, children, dataKey, color }) {
  let style = 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-slate-400';
  if (state === 'good' && on) style = 'bg-[#d7ffb8] dark:bg-lime-900/30 border-[#58a700] text-[#3e7500] dark:text-lime-200';
  else if (state === 'bad' && on) style = 'bg-rose-50 dark:bg-rose-900/20 border-rose-400 text-rose-600';
  else if (state === 'shown' && on) style = 'bg-amber-50 dark:bg-amber-900/20 border-amber-400 text-amber-800 dark:text-amber-200';
  else if (on) style = 'text-white border-[#0b4f4a]';
  return (
    <button type="button" data-chip={dataKey} disabled={disabled} onClick={onClick}
      className={`min-w-[3.25rem] px-3 py-1.5 rounded-xl border-2 border-b-[4px] text-base font-black transition-all ${style}`}
      style={on && !state ? { backgroundColor: color || INK } : !on && color ? { borderInlineStartColor: color, borderInlineStartWidth: 6 } : undefined}>
      {children}
    </button>
  );
}

const Row = ({ children }) => (
  <div dir="ltr" className="flex flex-wrap items-center gap-x-3 gap-y-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 border-2 border-slate-100 dark:border-slate-800 px-3 py-2 text-xl text-slate-900 dark:text-slate-100">
    {children}
  </div>
);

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

const SIDE_COLOR = { f: '#0f766e', g: '#1d4ed8', axis: '#1e293b' };

/* ------------------------------------------------------------------ the task */

export default function Areas({ pool, onComplete, onQuit, savedData = {}, onProgress, langs, bilingual = true }) {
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
  const [pick, setPick] = useState(null);

  const item = items[pos];
  const model = useMemo(() => {
    if (!item) return null;
    try { return areaModel(item); } catch { return null; }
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
  const [s0, s1] = m.sides;
  const vsAxis = s1.axis;

  /* ---------------------------------------------------------- flow */
  const resetStage = () => { setLocked(false); setWrongs(0); setMsg(null); setTyped({}); setMarks({}); };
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
    setPos((p) => p + 1); setStageIdx(0); setPick(null);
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
  const shownMark = (k) => (marks[k] === 'good' ? 'good' : 'shown');

  /** Fill the stage in with the right answer. */
  const reveal = () => {
    if (stage === 'tangent') { setTyped({ tangent: m.tangent.show }); setMarks({ tangent: shownMark('tangent') }); }
    if (stage === 'meet') { setTyped({ meet: m.meets.map((b) => b.src).join(', ') }); setMarks({ meet: shownMark('meet') }); }
    if (stage === 'top') { setPick(m.top.id); setMarks({ top: shownMark('top') }); }
    if (stage === 'integrand') { setTyped({ integrand: m.integrand.src }); setMarks({ integrand: shownMark('integrand') }); }
    if (stage === 'anti') { setTyped({ anti: m.anti.src }); setMarks({ anti: shownMark('anti') }); }
    if (stage === 'value') { setTyped({ value: m.area.src }); setMarks({ value: shownMark('value') }); }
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
  const nudge = (n) => setMsg({ info: true, text: n === 'empty' ? t.empty : n === 'decimal' ? t.decimal : n === 'abs' ? t.abs : t.unread });
  const setGood = (k, ok) => setMarks((mk) => ({ ...mk, [k]: ok ? 'good' : 'bad' }));
  const mid = Number(((m.lo.x + m.hi.x) / 2).toFixed(2));

  const check = () => {
    if (locked || !stage) return;
    if (stage === 'top') {
      if (!pick) { setMsg({ info: true, text: t.pickFirst }); return; }
      const r = markTop(m, pick);
      setGood('top', r.ok);
      if (r.ok) { pass(); return; }
      miss(t.why.top(mid));
      return;
    }
    const mark = { tangent: markTangent, meet: markMeets, integrand: markIntegrand, anti: markAnti, value: markValue }[stage];
    const r = mark(m, typed[stage]);
    if (r.nudge) { nudge(r.nudge); return; }
    setGood(stage, r.ok);
    if (r.ok) { pass(); return; }
    if (stage === 'tangent') miss(t.why.tangent);
    else if (stage === 'meet') miss(r.missing ? `${t.why.missing} ${vsAxis ? t.why.meetAxis : t.why.meet}` : r.extra ? `${t.why.extra} ${vsAxis ? t.why.meetAxis : t.why.meet}` : vsAxis ? t.why.meetAxis : t.why.meet);
    else if (stage === 'integrand') miss(r.slip === 'flip' ? t.why.flip : t.why.integrand);
    else if (stage === 'anti') { const h = antiHint(m); miss(r.slip === 'deriv' ? t.why.deriv : he ? h.he : h.en); }
    else if (stage === 'value') miss(r.slip === 'fb' ? t.why.fb : r.slip === 'neg' ? t.why.neg : t.why.value);
  };

  const type = (key, v) => {
    setTyped((x) => ({ ...x, [key]: v }));
    setMarks((mk) => (mk[key] === 'bad' ? { ...mk, [key]: undefined } : mk));
    if (msg && !msg.ok && !msg.shown) setMsg(null);
  };
  const pickSide = (id) => {
    if (locked || stage !== 'top') return;
    setPick(id);
    setMarks((mk) => (mk.top === 'bad' ? { ...mk, top: undefined } : mk));
    if (msg && !msg.ok && !msg.shown) setMsg(null);
  };

  /* ---------------------------------------------------------- render helpers */
  const cleared = items.reduce((s, it) => s + (results[it.id]?.score || 0), 0);
  const isLast = pos === items.length - 1;
  const levelName = item.level !== undefined ? (he && pool?.levelsHe?.[item.level]) || pool?.levels?.[item.level] : null;
  const passedCount = itemDone ? stages.length : stageIdx + (locked ? 1 : 0);
  const passed = (s) => stages.indexOf(s) !== -1 && stages.indexOf(s) < passedCount;
  const working = workingOf(m, passedCount, lang);
  const allWorking = workingOf(m, Infinity, lang);
  const note = (he && item.noteHe) || item.note || (pos === 0 ? (he && pool?.introHe) || pool?.intro : null);
  const sketch = { tangent: passed('tangent'), meets: passed('meet'), region: passed('top'), area: passed('value') };
  const box = (key, extra = {}) => (
    <CalcBox key={key} value={typed[key]} state={marks[key]} disabled={locked || marks[key] === 'good'} onEnter={check}
      onChange={(v) => type(key, v)} label={key} t={t} {...extra} />
  );
  const limits = `\\displaystyle\\int_{${m.lo.tex}}^{${m.hi.tex}}`;
  const sideName = (s) => (s.axis ? t.xAxis : <span dir="ltr" className="inline-block"><SafeInlineMath math={sideTex(s)} /></span>);
  const pickable = m.sides.filter((s) => !s.tangent || passed('tangent'));
  const stageTitle = stage === 'tangent' ? t.titles.tangent(m.tangent.at) : stage === 'meet' && vsAxis ? t.titles.meetAxis : t.titles[stage];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 font-sans transition-colors duration-300">
      <TopBar onQuit={quit} modeTitle={title} current={pos + 1} total={items.length} lang={toggleLang ? lang : undefined} onLangToggle={toggleLang} />

      <div dir={he ? 'rtl' : undefined} lang={he ? 'he' : undefined} className="flex-1 w-full max-w-6xl mx-auto p-3 sm:p-5 pb-10 lg:grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-5 lg:items-start">
        {/* the question, the sketch and the working so far, pinned from lg */}
        <div className="lg:sticky lg:top-4 lg:max-h-[calc(100vh-2rem)] lg:overflow-y-auto flex flex-col gap-3">
          <div className="shrink-0 rounded-2xl border-2 bg-white dark:bg-slate-800 shadow-sm overflow-hidden" style={{ borderColor: INK }}>
            <div className="px-4 py-2.5 text-white flex items-center gap-3" style={{ backgroundColor: INK }}>
              <AreaChart className="w-5 h-5 shrink-0" strokeWidth={2.5} />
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
            <p className="px-4 py-3 text-lg sm:text-xl font-bold leading-relaxed text-slate-900 dark:text-slate-100">
              <Said text={(he && item.askHe) || item.ask} />
            </p>
            {note && <p className="px-4 pb-3 text-sm font-bold text-slate-500 dark:text-slate-400">{note}</p>}
            {!itemDone && (
              <div className="px-3 pb-3 flex flex-wrap gap-1.5">
                {stages.map((s, i) => (
                  <StagePill key={s} icon={STAGE_ICON[s] || ListChecks} label={t.stage[s]}
                    active={i === stageIdx} done={i < stageIdx || (i === stageIdx && locked)} />
                ))}
              </div>
            )}
          </div>

          <div className="shrink-0 rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-white shadow-sm p-3">
            <div className="text-[12px] font-black uppercase tracking-widest text-slate-400 mb-1">{t.sketch}</div>
            <AreaSketch m={m} show={sketch} pick={stage === 'top' || passed('top') ? (passed('top') ? m.top.id : pick) : null}
              onPick={pickSide} picking={stage === 'top' && !locked} lang={lang} />
          </div>

          {!itemDone && working.length > 0 && (
            <div className="rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-3 text-slate-800 dark:text-slate-100 overflow-x-auto">
              <div className="text-[12px] font-black uppercase tracking-widest text-slate-400 mb-1">{t.soFar}</div>
              {working.map((l, i) => <Line key={i} line={l} className="text-lg" />)}
            </div>
          )}
        </div>

        {/* the stage, or the finished working */}
        <div className="mt-3 lg:mt-0 flex flex-col gap-3">
          {stage && (
            <div className="rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm p-4 sm:p-5">
              <div className="font-black text-slate-800 dark:text-slate-100 text-lg leading-snug">{stageTitle}</div>
              <p className="mt-1 text-sm font-semibold text-slate-500 dark:text-slate-400">{t.subs[stage]}</p>

              <div className="mt-3 flex flex-col gap-2">
                {stage === 'tangent' && <Row><SafeInlineMath math="y =" />{box('tangent', { wide: true })}</Row>}

                {stage === 'meet' && (
                  <>
                    <Row><SafeInlineMath math={`${s0.tex} = ${s1.tex}`} /></Row>
                    <Row><SafeInlineMath math="x =" />{box('meet', { list: true })}</Row>
                  </>
                )}

                {stage === 'top' && (
                  <div className="flex flex-wrap gap-2">
                    {pickable.map((s) => (
                      <Chip key={s.id} dataKey={`side:${s.id}`} on={pick === s.id} state={pick === s.id ? marks.top : undefined}
                        disabled={locked || marks.top === 'good'} onClick={() => pickSide(s.id)} color={s.tangent ? '#be185d' : SIDE_COLOR[s.id]}>
                        {sideName(s)}
                      </Chip>
                    ))}
                  </div>
                )}

                {stage === 'integrand' && (
                  <Row>
                    <SafeInlineMath math={`S = ${limits}\\Big(`} />
                    {box('integrand', { wide: true })}
                    <SafeInlineMath math="\Big)\,dx" />
                  </Row>
                )}

                {stage === 'anti' && (
                  <>
                    <Row><SafeInlineMath math={`\\displaystyle\\int \\left(${m.integrand.tex}\\right)dx`} /></Row>
                    <Row><SafeInlineMath math="F(x) =" />{box('anti', { wide: true })}<SafeInlineMath math="+\ C" /></Row>
                  </>
                )}

                {stage === 'value' && (
                  <Row>
                    <SafeInlineMath math={`S = \\Big[${m.anti.tex}\\Big]_{${m.lo.tex}}^{${m.hi.tex}} =`} />
                    {box('value')}
                  </Row>
                )}
              </div>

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
        </div>
      </div>
    </div>
  );
}
