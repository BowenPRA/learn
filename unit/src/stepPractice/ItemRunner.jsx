import { useEffect, useRef, useState } from 'react';
import StepText from './StepText.jsx';
import CalcBadge from '../components/CalcBadge.jsx';
import StepInput from './inputs.jsx';
import { Stepper, PrevNote, Feedback, Notebook, ActionBar, ResultCard } from './parts.jsx';
import { initRun, submit, showMe, openHint, pillsOf, resultOf } from './run';
import { txt, lineOf } from './model';
import { msgText, subOf } from './say';
import { words, LEVEL_INK } from './words';

const INSTANT = (input) => input.type === 'choice' || (input.type === 'tap' && (input.answer || []).length === 1);

/**
 * One item, from its first step to its result. Keyed by the item id.
 *
 *   initial   a run saved part way (run.js state) to pick up from, or nothing
 *   onStep    (state) after every answer, Show me and hint while the item is going: the host saves it
 *   onDone    (result) once, when the last step is finished; onNext moves on
 *   left      (finished, run) => the question card (run: this state, for an item's live graph)
 *   large     a tablet or bigger: larger maths, boxes and buttons
 *
 * Laid out to fill the screen (unit.css .sp-layout, 23 November 2026): the question, the
 * step, the working with a ruled line for each step still to come, and the buttons at the
 * foot; from 1024 px the question and the working on the left, the step on the right.
 */
export default function ItemRunner({ item, lang, left, big = false, roomy = false, signed = false, large = false, isLast, initial, onStep, onDone, onNext }) {
  const t = words(lang);
  const ink = LEVEL_INK[item.level];
  const size = big || large;
  const [s, setS] = useState(() => initial || initRun(item));
  const [draft, setDraft] = useState(null);
  const [struck, setStruck] = useState([]);
  const panel = useRef(null);
  const moved = useRef(false);
  // On a phone the step sits under the question: after an answer, bring it back into view.
  useEffect(() => {
    if (!moved.current) { moved.current = true; return; }
    if (typeof window !== 'undefined' && window.innerWidth < 1024) panel.current?.scrollIntoView?.({ block: 'nearest', behavior: 'smooth' });
  }, [s.at, s.msg]);
  // A hint opens at the foot of the step, which on a small screen can be under the buttons
  // or off the page: bring it into sight (nothing moves when it is there already).
  const hintAt = useRef(null);
  useEffect(() => { if (s.hintOpen) hintAt.current?.scrollIntoView?.({ block: 'nearest', behavior: 'smooth' }); }, [s.hintOpen]);

  const apply = (next) => {
    if (next.at !== s.at) { setDraft(null); setStruck([]); }
    setS(next);
    if (next.at == null && s.at != null) onDone?.(resultOf(next));
    else if (next !== s) onStep?.(next);
  };
  const answer = (resp) => {
    const next = submit(s, item, resp);
    if (item.steps[s.at].input.type === 'choice' && next.at === s.at && next.msg?.tone === 'bad') setStruck((x) => [...x, resp]);
    apply(next);
  };

  const finished = s.at == null;
  const lines = [...s.lines].sort((a, b) => a.step - b.step)
    .map((l) => ({ key: `${l.step}`, text: lineOf(item.steps[l.step], lang), tag: l.tag, fresh: l.step === s.fresh && !finished }));
  // The steps still to come, by their pill names (else their titles), as empty lines in the working.
  const pills = pillsOf(s, item, t.answer, lang);
  const todo = finished ? [] : pills.filter((p) => p.state === 'todo' || p.state === 'now')
    .map((p) => ({ key: p.key, label: p.label || txt(item.steps[p.key], 'title', lang) }));
  const said = msgText(s.msg, item, lang);
  const prev = s.msg && (s.msg.tone === 'ok' || s.msg.tone === 'shown') ? { tone: s.msg.tone, text: said?.text } : null;
  const now = s.msg && (s.msg.tone === 'bad' || s.msg.tone === 'info') ? { tone: s.msg.tone, ...said } : null;

  const step = finished ? null : item.steps[s.at];
  const n = finished ? null : s.visible.indexOf(s.at) + 1;
  const hint = step ? txt(step, 'hint', lang) : null;
  const hintShown = now?.extra === hint;
  const empty = draft == null || draft === '' || (Array.isArray(draft) && !draft.length);

  return (
    <div className={`sp-layout ${roomy ? 'sp-roomy max-w-7xl' : 'max-w-6xl'} flex-1 w-full mx-auto p-3 sm:p-5`}>
      {/* the run goes to the question card too: a live graph (item.graph) draws what is answered */}
      <div className="sp-q flex flex-col gap-3">{left(finished, s)}</div>

      <div ref={panel} className="sp-step scroll-mt-3">
        {!finished ? (
          <div className="h-full rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm p-3 sm:p-5 flex flex-col gap-3 lg:gap-4">
            {s.visible.length > 1 && <Stepper steps={pills} ink={ink} big={size} />}
            <PrevNote note={prev} big={size} />
            <div>
              <p className={`font-black text-slate-700 dark:text-slate-200 flex items-baseline gap-2 ${size ? 'text-xl lg:text-2xl' : 'text-[15px]'}`}>
                {s.visible.length > 1 && <span className={`shrink-0 uppercase tracking-widest dark:brightness-[1.9] ${size ? 'text-xs' : 'text-[12px]'}`} style={{ color: ink }}>{t.step} {n}</span>}
                <StepText text={txt(step, 'title', lang)} />
                {/* Calculator / No calculator (Year 12 Maths 2): a step's `calc`, else its item's. */}
                <CalcBadge calc={step.calc ?? item.calc} lang={lang} big={size} />
              </p>
              {!big && <p className={`mt-0.5 font-semibold text-slate-500 dark:text-slate-400 leading-snug ${large ? 'text-base lg:text-lg' : 'text-sm'}`}><StepText text={subOf(step, lang)} /></p>}
            </div>
            {/* On a tablet the maths and its boxes are drawn a third bigger (zoom keeps every input's own layout). */}
            <div className={`flex-1 flex flex-col justify-center ${large ? 'py-2 lg:py-6' : ''}`} style={large && !roomy ? { zoom: 1.3 } : undefined}>
              <StepInput key={`${item.id}:${s.at}`} input={step.input} lang={lang} seed={`${item.id}:${s.at}`} value={draft} onChange={setDraft}
                onEnter={() => answer(draft)} onPick={answer} struck={struck} big={size} signed={signed} />
            </div>
            {now && <Feedback tone={now.tone} text={now.text} extra={now.extra} big={size} />}
            {s.hintOpen && !hintShown && <div ref={hintAt} className="scroll-mb-24 scroll-mt-3"><Feedback tone="hint" text={hint} big={size} /></div>}
          </div>
        ) : (
          <ResultCard lang={lang} result={resultOf(s)} big={size} shown={s.msg?.tone === 'shown' ? said?.text : null} />
        )}
      </div>

      <div className="sp-work">
        <Notebook lines={finished ? lines.map((l) => ({ ...l, fresh: false })) : lines} todo={todo} lang={lang} big={size} fill
          title={finished ? t.bookCopy : undefined} />
      </div>

      <div className="sp-bar">
        {!finished ? (
          <ActionBar lang={lang} large={size}
            onHint={s.hintOpen || hintShown ? null : () => { const next = openHint(s); setS(next); onStep?.(next); }}
            onShowMe={() => apply(showMe(s, item))}
            onCheck={INSTANT(step.input) ? null : () => answer(draft)} checkDisabled={empty} />
        ) : (
          <ActionBar lang={lang} large={size} next={{ label: isLast ? t.finish : t.next, ink, onClick: onNext }} />
        )}
      </div>
    </div>
  );
}
