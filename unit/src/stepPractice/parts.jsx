import { lazy, Suspense } from 'react';
import { ArrowRight, Check, CheckCircle2, Eye, Info, Lightbulb, Pencil, Sparkles, Trophy, XCircle, Target, Dumbbell, Mountain } from 'lucide-react';
import StepText from './StepText.jsx';
import { words, LEVEL_INK } from './words';
import { txt } from './model';
import { answeredIds } from './run';

// Year 12 Maths 5 (10 December 2026): an item's live graph, loaded only by a set that has one.
const LiveGraph = lazy(() => import('../components/math/LiveGraph.jsx'));

/*
 * The pieces of the step-practice screen. The look is the Year 7 step kit's
 * (StepKit.jsx / AngleKit.jsx on the Dashboard), redrawn here so this folder
 * needs nothing from the Dashboard: numbered step pills, a green note about the
 * step just finished ABOVE the new step, feedback on this step UNDER the work,
 * Show me + Check at the foot, and the working written down as steps finish.
 */

const LEVEL_ICON = { focus: Target, practice: Dumbbell, challenge: Mountain };

/** A 1-2-3 strip: how an item of this level goes, in three short phrases. */
export function HowItWorks({ steps, ink, big = false }) {
  return (
    <ol className={`flex flex-wrap gap-x-4 gap-y-1.5 font-bold text-slate-600 dark:text-slate-300 ${big ? 'text-base' : 'text-[13px]'}`}>
      {steps.map((h, n) => (
        <li key={h} className="flex items-center gap-1.5">
          <span className={`inline-grid place-items-center rounded-full text-white font-black shrink-0 ${big ? 'w-6 h-6 text-sm' : 'w-5 h-5 text-[12px]'}`} style={{ backgroundColor: ink }}>{n + 1}</span>{h}
        </li>
      ))}
    </ol>
  );
}

/** steps: [{ key, label, state: 'todo' | 'now' | 'done' | 'shown' | 'look' }] */
export function Stepper({ steps, ink, big = false }) {
  return (
    <ol className="flex flex-wrap items-center gap-1" aria-label="steps">
      {steps.map((s, i) => {
        const done = s.state === 'done' || s.state === 'shown' || s.state === 'look';
        const now = s.state === 'now';
        const pill = s.state === 'look'
          ? 'bg-amber-100 text-amber-900 border-amber-400 ring-2 ring-amber-300 animate-pulse dark:bg-amber-900/40 dark:text-amber-100'
          : s.state === 'shown' ? 'bg-amber-50 text-amber-700 border-amber-300 dark:bg-amber-900/30 dark:text-amber-200 dark:border-amber-700'
            : done ? 'bg-[#effbe5] text-[#2f5d00] border-[#9bd36b] dark:bg-lime-900/30 dark:text-lime-200 dark:border-lime-700'
              : now ? 'text-white' : 'bg-white text-slate-500 border-slate-200 dark:bg-slate-900 dark:text-slate-400 dark:border-slate-700';
        return (
          <li key={s.key} className="flex items-center gap-1" aria-current={now ? 'step' : undefined}>
            {i > 0 && <span className={`w-3 h-0.5 rounded ${done || now ? 'bg-slate-300 dark:bg-slate-600' : 'bg-slate-200 dark:bg-slate-800'}`} />}
            <span className={`inline-flex items-center gap-1.5 ps-1 pe-2.5 py-0.5 rounded-full border-2 font-black ${big ? 'text-sm' : 'text-xs'} ${pill}`}
              style={now ? { backgroundColor: ink, borderColor: ink } : undefined}>
              <span className={`inline-grid place-items-center w-5 h-5 rounded-full text-[12px] ${done ? 'bg-white/70 dark:bg-black/20' : now ? 'bg-white' : 'bg-slate-100 dark:bg-slate-800'}`} style={now ? { color: ink } : undefined}>
                {done && s.state !== 'look' ? <Check className="w-3 h-3" strokeWidth={4} /> : i + 1}
              </span>
              {s.label}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

/** The note about the step just finished: green when it was answered, amber when it was shown. */
export function PrevNote({ note, big = false }) {
  if (!note?.text) return null;
  const good = note.tone === 'ok';
  return (
    <div className={`flex items-start gap-2 rounded-xl px-3 py-1.5 font-bold leading-snug border animate-in fade-in slide-in-from-top-1 duration-200 ${big ? 'text-base' : 'text-[13px]'}
      ${good ? 'bg-[#effbe5] border-[#c7e9a8] text-[#2f5d00] dark:bg-lime-950/30 dark:border-lime-900 dark:text-lime-200'
        : 'bg-amber-50 border-amber-200 text-amber-900 dark:bg-amber-950/30 dark:border-amber-900 dark:text-amber-200'}`}>
      {good ? <CheckCircle2 className="w-4 h-4 shrink-0 mt-px" strokeWidth={2.5} /> : <Lightbulb className="w-4 h-4 shrink-0 mt-px" strokeWidth={2.5} />}
      <StepText text={note.text} />
    </div>
  );
}

const TONE = {
  bad: ['bg-rose-50 border-rose-300 text-rose-800 dark:bg-rose-950/30 dark:border-rose-800 dark:text-rose-200', XCircle],
  info: ['bg-sky-50 border-sky-300 text-sky-900 dark:bg-sky-950/30 dark:border-sky-800 dark:text-sky-200', Info],
  hint: ['bg-sky-50 border-sky-300 text-sky-900 dark:bg-sky-950/30 dark:border-sky-800 dark:text-sky-200', Lightbulb],
};
/** Feedback on the step in hand, under the work. */
export function Feedback({ tone = 'info', text, extra, big = false }) {
  if (!text) return null;
  const [cls, Icon] = TONE[tone] || TONE.info;
  return (
    <div role="status" className={`flex items-start gap-2 rounded-xl border-2 px-3 py-2 font-bold leading-snug animate-in fade-in slide-in-from-top-1 duration-200 ${big ? 'text-base' : 'text-sm'} ${cls}`}>
      <Icon className="w-5 h-5 shrink-0 mt-px" strokeWidth={2.5} />
      <span><StepText text={text} />{extra && <span className="block mt-1 font-semibold opacity-90"><StepText text={extra} /></span>}</span>
    </div>
  );
}

const pillBtn = 'inline-flex min-h-[44px] items-center gap-1.5 px-3 rounded-xl font-black text-[12px] uppercase tracking-widest border-2 transition-colors';
export function HelpRow({ lang, onHint, onShowMe }) {
  const t = words(lang);
  return (
    <div className="flex flex-wrap gap-2 justify-end">
      {onHint && <button type="button" onClick={onHint} className={`${pillBtn} text-sky-700 dark:text-sky-300 border-sky-200 dark:border-sky-800 hover:bg-sky-50 dark:hover:bg-sky-900/20`}><Lightbulb className="w-4 h-4" strokeWidth={2.5} /> {t.hint}</button>}
      {onShowMe && <button type="button" onClick={onShowMe} className={`${pillBtn} text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-800 hover:bg-amber-50 dark:hover:bg-amber-900/20`}><Eye className="w-4 h-4" strokeWidth={2.5} /> {t.showMe}</button>}
    </div>
  );
}

export function CheckButton({ onClick, disabled, lang, big = false }) {
  return (
    <button type="button" onClick={onClick} disabled={disabled}
      className={`inline-flex items-center gap-1.5 rounded-xl text-white font-black uppercase tracking-widest bg-[#58cc02] border-b-[4px] border-[#46a302] active:border-b-0 active:translate-y-[4px] transition-all disabled:opacity-40 disabled:pointer-events-none ${big ? 'px-5 py-3 text-base' : 'min-h-[44px] px-4 py-2 text-sm'}`}>
      <Check className="w-4 h-4" strokeWidth={3} /> {words(lang).check}
    </button>
  );
}

/** The figure of an item: an inline SVG, a picture, or a small table. */
export function Figure({ item, lang, big = false, roomy = false }) {
  const t = item.table;
  return (
    <>
      {item.inlineSvg && <div className={`w-full flex justify-center text-slate-800 rounded-xl dark:bg-white dark:p-2 [&>svg]:max-w-full [&>svg]:h-auto ${roomy ? '[&>svg]:w-full [&>svg]:max-h-[70vh]' : '[&>svg]:max-h-[38vh]'}`} dangerouslySetInnerHTML={{ __html: txt(item, 'inlineSvg', lang) }} />}
      {item.image && <img src={item.image} alt={item.alt || ''} className="max-h-[38vh] mx-auto rounded-xl" />}
      {t && (
        <div className="overflow-x-auto">
          <table className={`mx-auto border-collapse font-bold text-slate-800 dark:text-slate-100 ${big ? 'text-lg' : 'text-[15px]'}`}>
            {(t.caption || t.captionVn) && <caption className="pb-1 text-xs font-black uppercase tracking-widest text-slate-500"><StepText text={lang === 'vn' ? t.captionVn || t.caption : lang === 'fr' ? t.captionFr || t.caption : t.caption} /></caption>}
            {t.head && (
              <thead><tr>{(lang === 'vn' && t.headVn ? t.headVn : lang === 'fr' && t.headFr ? t.headFr : lang === 'he' && t.headHe ? t.headHe : t.head).map((h, i) => (
                <th key={i} className="px-3 py-1.5 border-2 border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-start"><StepText text={h} /></th>
              ))}</tr></thead>
            )}
            {/* rowsHe (Year 12 Maths 1): a table whose cells have words reads them in Hebrew. */}
            <tbody>{(lang === 'he' && t.rowsHe ? t.rowsHe : t.rows).map((r, i) => (
              <tr key={i}>{r.map((c, j) => <td key={j} className="px-3 py-1.5 border-2 border-slate-200 dark:border-slate-700 tabular-nums"><StepText text={String(c)} /></td>)}</tr>
            ))}</tbody>
          </table>
        </div>
      )}
    </>
  );
}

/** The left card: level, question, figure, and the 1-2-3 strip when this level is new. */
export function QuestionCard({ item, lang, prompt, how, done, doneText, run = null, big = false, roomy = false }) {
  const t = words(lang);
  const ink = LEVEL_INK[item.level];
  const Icon = LEVEL_ICON[item.level];
  return (
    <div className="rounded-2xl border-2 bg-white dark:bg-slate-800 shadow-sm overflow-hidden" style={{ borderColor: ink }}>
      <div className="px-4 py-2.5 text-white flex items-center gap-2.5" style={{ backgroundColor: ink }}>
        <Icon className="w-5 h-5 shrink-0" strokeWidth={2.5} />
        <div className={`font-black uppercase tracking-widest ${big ? 'text-sm' : 'text-[12px]'}`}>{t.levels[item.level]}</div>
        {doneText && <div className="ms-auto text-[12px] font-black uppercase tracking-widest opacity-85 whitespace-nowrap">{doneText}</div>}
      </div>
      <div className="px-4 py-3 flex flex-col gap-3">
        <p className={`font-bold text-slate-800 dark:text-slate-100 leading-snug ${big ? 'text-2xl sm:text-3xl' : 'text-lg sm:text-xl'}`}><StepText text={prompt} done={done} /></p>
        {(item.inlineSvg || item.image || item.table) && <Figure item={item} lang={lang} big={big} roomy={roomy} />}
        {item.graph && (
          <Suspense fallback={<div className="aspect-[520/340] rounded-xl bg-slate-50" />}>
            <LiveGraph graph={item.graph} done={answeredIds(item, run, done)} lang={lang} />
          </Suspense>
        )}
        {how && <div className="pt-2 border-t border-slate-100 dark:border-slate-700"><HowItWorks steps={how} ink={ink} big={big} /></div>}
      </div>
    </div>
  );
}

/**
 * The working: lines = [{ key, text, tag?: 'head' | 'shown', fresh? }]. `todo` = the steps
 * still to come ([{ key, label }]), as empty ruled lines with their names faint, so the page
 * shows what is left. `fill` stretches the card to the space it is given (the full-height
 * layout); `title` replaces "Your working" ("Copy this into your book" once it is done).
 */
export function Notebook({ lines, lang, bare = false, big = false, todo = [], title, fill = false }) {
  const t = words(lang);
  if (!lines.length && !todo.length) return null;
  const body = (
    <ol className="flex flex-col gap-1">
      {lines.map((l, i) => (
        <li key={l.key} className={`flex items-start gap-2.5 rounded-xl px-2 py-1 ${l.fresh ? 'bg-[#effbe5] dark:bg-lime-950/30 animate-in fade-in slide-in-from-left-2 duration-300' : ''}`}>
          <span className="shrink-0 w-6 text-end font-black text-slate-500 dark:text-slate-400 tabular-nums">{i + 1}</span>
          {/* dir="auto" in Hebrew: a line of working that starts with maths reads left to right. */}
          <span dir={lang === 'he' ? 'auto' : undefined} className={`min-w-0 flex-1 text-slate-800 dark:text-slate-100 font-bold leading-snug ${big ? 'text-xl' : 'text-base sm:text-lg'} ${l.tag === 'head' ? 'opacity-70' : ''}`}><StepText text={l.text} /></span>
          {l.tag === 'head' && <span className="shrink-0 text-[12px] font-black uppercase tracking-widest text-slate-500 bg-slate-100 dark:bg-slate-800 rounded px-1.5 py-0.5 mt-1">{t.inHead}</span>}
          {l.tag === 'shown' && <Lightbulb className="shrink-0 w-4 h-4 text-amber-500 mt-1" strokeWidth={2.5} />}
          {l.fresh && <Sparkles className="shrink-0 w-4 h-4 text-[#58a700] mt-1" strokeWidth={2.5} />}
        </li>
      ))}
      {todo.map((d, i) => (
        <li key={`todo-${d.key}`} className="flex items-start gap-2.5 px-2 py-1.5 border-b-2 border-dashed border-slate-200 dark:border-slate-700">
          <span className="shrink-0 w-6 text-end font-black text-slate-200 dark:text-slate-700 tabular-nums">{lines.length + i + 1}</span>
          <span className={`min-w-0 flex-1 font-bold leading-snug text-slate-500 dark:text-slate-400 ${big ? 'text-lg' : 'text-sm sm:text-base'}`}><StepText text={d.label || ''} /></span>
        </li>
      ))}
    </ol>
  );
  if (bare) return body;
  return (
    <div className={`rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm p-2.5 sm:p-3 ${fill ? 'h-full' : ''}`}>
      <div className="px-2 pb-1 flex items-center gap-2 text-[12px] font-black uppercase tracking-widest text-slate-500 dark:text-slate-400">{title || t.working}</div>
      {body}
    </div>
  );
}

/**
 * One chip a problem in the set, under the top bar: green right first time, amber with
 * help, the one in hand in its level's colour, grey still to come.
 * states = [{ key, n, state: 'clean' | 'help' | 'now' | 'todo' }]
 */
export function ProgressChips({ states, ink, large = false }) {
  if (states.length < 2) return null;
  return (
    <ol className="flex flex-wrap justify-center gap-1.5" aria-label="problems">
      {states.map((c) => (
        <li key={c.key} aria-current={c.state === 'now' ? 'step' : undefined}
          className={`grid place-items-center rounded-full font-black tabular-nums border-2 transition-colors ${large ? 'w-9 h-9 text-sm' : 'w-7 h-7 text-xs'} ${
            c.state === 'clean' ? 'bg-[#d7ffb8] border-[#58cc02] text-[#2f5d00] dark:bg-lime-900/40 dark:text-lime-200'
              : c.state === 'help' ? 'bg-amber-100 border-amber-400 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200'
                : c.state === 'now' ? 'text-white scale-110 shadow' : 'bg-white border-slate-200 text-slate-500 dark:bg-slate-900 dark:border-slate-700 dark:text-slate-400'}`}
          style={c.state === 'now' ? { backgroundColor: ink, borderColor: ink } : undefined}>
          {c.state === 'clean' ? <Check className={large ? 'w-4 h-4' : 'w-3.5 h-3.5'} strokeWidth={4} /> : c.n}
        </li>
      ))}
    </ol>
  );
}

const barBtn = (large) => `inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl font-black uppercase tracking-widest border-2 border-b-[4px] active:border-b-2 active:translate-y-[2px] transition-all ${large ? 'px-4 py-3 text-sm' : 'px-3 py-2 text-xs'}`;

/**
 * The buttons at the foot of a problem: Hint and Show me, then Check (or Next) taking the
 * rest. `onHint` null shows Hint greyed (already open); undefined leaves it out.
 */
export function ActionBar({ lang, onHint, onShowMe, onCheck, checkDisabled, checkLabel, next, large = false }) {
  const t = words(lang);
  return (
    <div className="rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-white/95 dark:bg-slate-900/95 backdrop-blur shadow-sm p-2 flex items-stretch gap-2">
      {onHint !== undefined && (
        <button type="button" onClick={onHint || undefined} disabled={!onHint}
          className={`${barBtn(large)} text-sky-700 dark:text-sky-300 border-sky-200 dark:border-sky-800 bg-white dark:bg-slate-900 hover:bg-sky-50 dark:hover:bg-sky-900/20 disabled:opacity-40 disabled:pointer-events-none`}>
          <Lightbulb className="w-4 h-4" strokeWidth={2.5} /> {t.hint}
        </button>
      )}
      {onShowMe && (
        <button type="button" onClick={onShowMe}
          className={`${barBtn(large)} text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-800 bg-white dark:bg-slate-900 hover:bg-amber-50 dark:hover:bg-amber-900/20`}>
          <Eye className="w-4 h-4" strokeWidth={2.5} /> {t.showMe}
        </button>
      )}
      {onCheck && (
        <button type="button" onClick={onCheck} disabled={checkDisabled}
          className={`${barBtn(large)} flex-1 text-white bg-[#58cc02] border-[#46a302] disabled:opacity-40 disabled:pointer-events-none`}>
          <Check className="w-4 h-4" strokeWidth={3} /> {checkLabel || t.check}
        </button>
      )}
      {next && (
        <button type="button" onClick={next.onClick} autoFocus
          className={`${barBtn(large)} flex-1 text-white`} style={{ backgroundColor: next.ink, borderColor: 'rgba(0,0,0,0.25)' }}>
          {next.label} <ArrowRight className="w-4 h-4 rtl:-scale-x-100" strokeWidth={3} />
        </button>
      )}
    </div>
  );
}

/** How a finished problem went, in the step's place; the working to copy sits beside or under it. */
export function ResultCard({ lang, result, shown, big = false }) {
  const t = words(lang);
  const colour = result.helped ? '#f59e0b' : '#58cc02';
  const Icon = result.helped ? Lightbulb : Trophy;
  return (
    <div className="rounded-2xl border-2 shadow-sm overflow-hidden animate-in fade-in zoom-in-95 duration-300 bg-white dark:bg-slate-900 h-full flex flex-col" style={{ borderColor: colour }}>
      <div className="px-4 py-3 flex items-center gap-3 text-white" style={{ backgroundColor: colour }}>
        <Icon className="w-6 h-6 shrink-0" strokeWidth={2.5} />
        <div className={`font-black ${big ? 'text-xl' : ''}`}>{result.helped ? t.helped : result.slipped ? t.slipped : t.clean}</div>
      </div>
      <div className="flex-1 p-3 sm:p-5 flex flex-col items-center justify-center gap-3 text-center">
        {shown && <div className="self-stretch text-start"><PrevNote note={{ tone: 'shown', text: shown }} big={big} /></div>}
        <div className={`grid place-items-center rounded-full ${big ? 'w-20 h-20' : 'w-14 h-14'}`} style={{ backgroundColor: `${colour}22`, color: colour }}>
          <Icon className={big ? 'w-10 h-10' : 'w-7 h-7'} strokeWidth={2.5} />
        </div>
        <div className={`flex items-center gap-2 font-black uppercase tracking-widest text-slate-500 ${big ? 'text-sm' : 'text-[12px]'}`}><Pencil className="w-4 h-4" strokeWidth={3} /> {t.bookCopy}</div>
      </div>
    </div>
  );
}

/**
 * The end of a go: how it went, a chip a problem, and the way on. With problems done with
 * help, "Redo the 2 I needed help with" comes first; all right, back to the unit or practise
 * again. The Bus Stop uses it too.
 */
export function EndCard({ lang, states, clean, helped, total, onRedo, onAgain, onBack, large = false }) {
  const t = words(lang);
  const fix = states.filter((c) => c.state === 'help').length;
  return (
    <div className="flex-1 w-full max-w-xl mx-auto p-4 sm:p-6 flex flex-col items-center justify-center gap-5 text-center">
      <div className={`grid place-items-center rounded-full ${fix ? 'bg-amber-100 text-amber-600 dark:bg-amber-900/40' : 'bg-[#d7ffb8] text-[#46a302] dark:bg-lime-900/40'} ${large ? 'w-24 h-24' : 'w-20 h-20'}`}>
        <Trophy className={large ? 'w-12 h-12' : 'w-10 h-10'} strokeWidth={2.5} />
      </div>
      <div>
        <h2 className={`font-black text-slate-800 dark:text-slate-100 ${large ? 'text-4xl' : 'text-3xl'}`}>{t.setDone}</h2>
        <p className={`mt-2 font-bold text-slate-500 dark:text-slate-400 ${large ? 'text-xl' : 'text-lg'}`}>{helped ? t.endSub(clean, helped) : t.allClean(total)}</p>
      </div>
      <ProgressChips states={states} ink="#1c6ed6" large={large} />
      <div className="w-full flex flex-col gap-3">
        {fix > 0 && (
          <button type="button" onClick={onRedo} autoFocus className={`${barBtn(true)} w-full text-white bg-amber-500 border-amber-600 normal-case tracking-normal !text-base`}>{t.redo(fix)}</button>
        )}
        <button type="button" onClick={onBack} autoFocus={!fix}
          className={`${barBtn(true)} w-full ${fix ? 'text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900' : 'text-white bg-[#1cb0f6] border-[#1899d6]'}`}>{t.back}</button>
        {!fix && onAgain && (
          <button type="button" onClick={onAgain} className={`${barBtn(true)} w-full text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900`}>{t.again}</button>
        )}
      </div>
    </div>
  );
}
