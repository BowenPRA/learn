// unit/src/components/math/LogWorking.jsx
//
// Simplifying logs to one log, written the way it goes in a notebook (Year 12 Maths 1,
// Logarithms, 27 November 2026): the question, then one line a move, each with its words
// in the margin (pink, as in Units 1 and 2 of Upper Secondary Maths): a number turned
// into a log, the numbers in front moved inside, plus logs multiplied and minus logs
// divided, the number worked out, then whether it is a power of the base. It steps:
// Next step brings in each line. Layout `work`, `work: { log: { base, terms, number } }`;
// `work: [{ log }, { log }]` puts two side by side with one Next step.
//
// Every line comes from utils/logs.js (deriveLogItem), the Log Simplifier's model, so the
// working and the task can never disagree. English, French and Hebrew: the maths stays
// left to right; the margin words follow the language.
import { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, ChevronsDown, RotateCcw } from 'lucide-react';
import { deriveLogItem, logQuestionLatex, plainLatex, rawCombineLatex, logLatex, ratLatex, logText, ratText } from '../../utils/logs';
import { SafeInlineMath } from '../notes/SafeMath';
import { tr } from '../../utils/lang';

const fade = 'animate-in fade-in slide-in-from-top-1 duration-300';
const PINK = 'bg-pink-50 text-pink-700 dark:bg-pink-900/30 dark:text-pink-200';
const GREEN = 'bg-[#d7ffb8] text-[#3e7500] dark:bg-lime-900/30 dark:text-lime-300';
const btn = 'inline-flex items-center gap-1.5 rounded-xl font-black uppercase tracking-widest transition-all';

const K = ({ tex, className = '' }) => <span className={`whitespace-nowrap ${className}`}><SafeInlineMath math={tex} /></span>;

/** b^k as KaTeX: 3^{2}, 4^{\frac{5}{2}}. */
const powLatex = (b, k) => `${b}^{${ratLatex(k)}}`;

/**
 * The rows of a log working: [{ tex, say }] (say: { en, fr, he, tex? }), and the closing
 * line `end` ({ en, fr, he, tex?, done }) once every row is in.
 */
function logWorkingModel(spec) {
  const item = { kind: 'combine', base: spec.base, terms: spec.terms || [], ...(spec.number ? { number: spec.number } : {}) };
  const m = deriveLogItem(item);
  if (!m.value) throw new Error('log working: the power law leaves a root inside');
  const b = m.base;
  const rows = [{ tex: logQuestionLatex(item) }];
  if (m.numbers.length || m.powers.length) {
    const n = m.numbers[0];
    const say = n && !m.powers.length
      ? { en: 'Write the number as a log', fr: 'Écris le nombre comme un log', he: 'כותבים את המספר כלוג', tex: `${n.k} = ${logLatex(b, ratLatex(n.arg))}` }
      : n
        ? { en: 'The number as a log; numbers in front go inside', fr: 'Le nombre en log ; les coefficients entrent', he: 'המספר כלוג; המקדמים נכנסים פנימה' }
        : { en: 'Power law: the number in front goes inside', fr: 'Loi des puissances : le coefficient entre', he: 'חוק החזקה: המקדם נכנס פנימה כחזקה' };
    rows.push({ tex: `= ${plainLatex(b, m.plain)}`, say });
  }
  if (m.needsCombine) {
    rows.push({ tex: `= ${rawCombineLatex(b, m.plain)}`, say: { en: 'Plus logs multiply, minus logs divide', fr: 'Plus multiplie, moins divise', he: 'חיבור לוגים כופל, חיסור לוגים מחלק' } });
    rows.push({ tex: `= ${logLatex(b, ratLatex(m.value))}`, say: { en: 'Work out the number inside', fr: 'Calcule le nombre dedans', he: 'מחשבים את המספר שבפנים' } });
  }
  const v = ratLatex(m.value);
  if (m.evaluates) {
    rows.push({ tex: `= ${ratLatex(m.exponent)}`, say: { en: `A power of ${b}:`, fr: `Une puissance de ${b} :`, he: `חזקה של ${b}:`, tex: `${v} = ${powLatex(b, m.exponent)}` } });
  }
  const end = m.evaluates
    ? { en: 'Finished: a number', fr: 'Fini : un nombre', he: 'סיימנו: מספר', done: true }
    : { en: `${ratText(m.value)} is not a power of ${b}: finished at ${logText(b, ratText(m.value))}`, fr: `${ratText(m.value)} n’est pas une puissance de ${b} : c’est fini`, he: `⁦${ratText(m.value)}⁩ אינו חזקה של ${b}: סיימנו`, done: true };
  return { rows, end, model: m };
}

function Say({ say, lang, className = '' }) {
  if (!say) return null;
  return (
    <span dir={lang === 'he' ? 'rtl' : 'ltr'} className={`inline-flex flex-wrap items-center gap-1.5 rounded-lg px-2 py-0.5 font-bold ${className}`}>
      {tr(lang, say.en, null, say.fr, say.he)}
      {say.tex && <K tex={say.tex} />}
    </span>
  );
}

/** The rows in a grid: the maths, then (on a laptop) the words in the margin. */
function Rows({ rows, shown, size, lang, margin = true }) {
  return (
    <div className="max-w-full overflow-x-auto overflow-y-hidden custom-scrollbar">
      <div className="inline-grid items-center gap-y-1.5" style={{ gridTemplateColumns: margin ? 'auto auto' : 'auto' }}>
        {rows.map((row, i) => (i > shown ? null : (
          <div key={i} className="contents">
            <K tex={row.tex} className={`justify-self-start text-slate-800 dark:text-slate-100 ${size.big} ${i > 0 ? fade : ''}`} />
            {margin && (row.say && i <= shown
              ? <span className={`hidden sm:inline-flex justify-self-start ms-4 ${fade}`}><Say say={row.say} lang={lang} className={`${PINK} ${size.small}`} /></span>
              : <span />)}
          </div>
        )))}
      </div>
    </div>
  );
}

const T = {
  en: { next: 'Next step', all: 'Show all', step: (a, b) => `Step ${a} of ${b}`, again: 'Again' },
  fr: { next: 'Étape suivante', all: 'Tout montrer', step: (a, b) => `Étape ${a} sur ${b}`, again: 'Recommencer' },
  he: { next: 'השלב הבא', all: 'להראות הכול', step: (a, b) => `שלב ${a} מתוך ${b}`, again: 'שוב' },
};

function Stepper({ shown, steps, setShown, small, lang, children }) {
  const t = T[lang] || T.en;
  const done = shown >= steps;
  return (
    <div dir={lang === 'he' ? 'rtl' : 'ltr'} className={`mt-2 flex flex-wrap items-center justify-center gap-2 ${small}`}>
      {done ? (
        <>
          {children}
          <button type="button" onClick={() => setShown(0)} className={`${btn} px-3 py-1.5 text-[11px] text-slate-500 dark:text-slate-400 border-2 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800`}>
            <RotateCcw className="w-3.5 h-3.5" strokeWidth={3} /> {t.again}
          </button>
        </>
      ) : (
        <>
          <button type="button" onClick={() => setShown((n) => n + 1)} className={`${btn} px-4 py-2 text-xs bg-[#1cb0f6] border-b-[4px] border-[#1899d6] text-white hover:bg-[#159bd9] active:border-b-0 active:translate-y-[4px]`}>
            {t.next} <ArrowRight className="w-4 h-4 rtl:rotate-180" strokeWidth={3} />
          </button>
          <button type="button" onClick={() => setShown(steps)} className={`${btn} px-3 py-2 text-[11px] text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800`}>
            <ChevronsDown className="w-3.5 h-3.5" strokeWidth={3} /> {t.all}
          </button>
          <span className="text-slate-400 dark:text-slate-500 font-bold">{t.step(shown, steps)}</span>
        </>
      )}
    </div>
  );
}

function End({ end, lang, small }) {
  return (
    <span className={`inline-flex items-center gap-1.5 ${small} ${fade}`}>
      <CheckCircle2 className="w-4 h-4 shrink-0 text-[#3e7500] dark:text-lime-300" strokeWidth={3} />
      <Say say={end} lang={lang} className={GREEN} />
    </span>
  );
}

/** The maths is bigger when there are fewer lines and on the projector. */
const sizeOf = (n, isDisplayMode) => ({
  big: isDisplayMode ? 'text-3xl' : n <= 4 ? 'text-2xl sm:text-[1.7rem]' : 'text-xl sm:text-2xl',
  small: isDisplayMode ? 'text-base' : 'text-xs sm:text-sm',
});

/** One log working on a lesson slide. */
export default function LogWorking({ spec, lang = 'en', isDisplayMode = false }) {
  const { rows, end } = useMemo(() => logWorkingModel(spec.log), [spec]);
  const steps = rows.length - 1;
  const [shown, setShown] = useState(0);
  const size = sizeOf(rows.length, isDisplayMode);
  const latest = shown > 0 ? rows[shown] : null;
  return (
    <div dir="ltr" className="w-full flex flex-col items-center">
      <Rows rows={rows} shown={shown} size={size} lang={lang} />
      {latest?.say && <p key={shown} className={`sm:hidden mt-1 ${fade}`}><Say say={latest.say} lang={lang} className={`${PINK} ${size.small}`} /></p>}
      <Stepper shown={shown} steps={steps} setShown={setShown} small={size.small} lang={lang}>
        <End end={end} lang={lang} small={size.small} />
      </Stepper>
    </div>
  );
}

/** Two log workings side by side with one Next step (`work: [{ log }, { log }]`); each may carry `label`. */
export function LogPair({ specs, lang = 'en', isDisplayMode = false }) {
  const models = useMemo(() => specs.map((s) => logWorkingModel(s.log)), [specs]);
  const steps = Math.max(...models.map((m) => m.rows.length - 1));
  const [shown, setShown] = useState(0);
  const size = sizeOf(Math.max(...models.map((m) => m.rows.length)), isDisplayMode);
  const label = (s) => tr(lang, s.label, null, s.labelFr, s.labelHe);
  return (
    <div dir="ltr" className="w-full flex flex-col items-center">
      <div className="grid w-full grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-5">
        {models.map((m, k) => {
          const at = Math.min(shown, m.rows.length - 1);
          return (
            <div key={k} className="flex flex-col items-center min-w-0">
              {specs[k].label && <div dir={lang === 'he' ? 'rtl' : 'ltr'} className="mb-1 text-[11px] font-black uppercase tracking-widest text-slate-400">{label(specs[k])}</div>}
              <Rows rows={m.rows} shown={shown} size={size} lang={lang} margin={false} />
              {at > 0 && m.rows[at].say && <p key={at} className={`mt-1 text-center ${fade}`}><Say say={m.rows[at].say} lang={lang} className={`${PINK} ${size.small}`} /></p>}
              {shown >= steps && <p className="mt-1 text-center"><End end={m.end} lang={lang} small={size.small} /></p>}
            </div>
          );
        })}
      </div>
      <Stepper shown={shown} steps={steps} setShown={setShown} small={size.small} lang={lang} />
    </div>
  );
}
