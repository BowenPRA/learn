// Text + media panel, with knobs the old fixed `concept` never had: which side
// the media sits on, the text/media ratio, media = widget/svg/image, an optional
// worked-example box, typed notes, and Draw This. Generalizes concept + warmup.
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Note, Media, HeaderBar, Ic, Reveal } from './primitives.jsx';
import { renderContent, toHex } from './helpers.jsx';

// The focus body: the slide's text, then its question card, in one centred column,
// the pair centred top to bottom (my-auto: centring a scroll box with justify-center
// clips its top once it overflows). On a laptop, when the column would need a
// scrollbar (worked examples, a note, a long question), the text and the card sit
// side by side instead, still centred. It is measured once a slide, a language and a
// window size, before an answer opens its explanation, so it never jumps mid-question;
// ROOM is kept for that explanation. Phones and tablets always stack and scroll.
const ROOM = 48;
const LG = '(min-width: 1024px)';
function FocusBody({ s, ctx, content, accent }) {
  const { lang, isDisplayMode } = ctx;
  const scroller = useRef(null);
  const measure = useRef(true);
  const firstLang = useRef(true);
  const [wide, setWide] = useState(false);
  const [tick, setTick] = useState(0);
  // Stack again and measure afresh: another language, another window size. Not a
  // remount, so a half-typed answer survives the language switch.
  const again = () => { measure.current = true; setWide(false); setTick((n) => n + 1); };
  useLayoutEffect(() => {
    if (firstLang.current) { firstLang.current = false; return; }
    again();
  }, [lang]);
  useLayoutEffect(() => {
    if (!measure.current) return;
    measure.current = false;
    const box = scroller.current;
    const col = box?.firstElementChild;
    if (!col || !window.matchMedia(LG).matches) return;
    // Side by side only with text to put beside the question: a slide that is only a
    // question would get an empty left half and a squeezed question (Year 12 Maths 4,
    // slide 4, 7 December 2026). It stays one column and scrolls if it must.
    if (!content && !(s.notes?.length > 0) && !s.reveal) return;
    // The column's own height: the box's scrollHeight is never less than the box.
    if (col.offsetHeight > box.clientHeight - ROOM) setWide(true);
  }, [tick]);
  useEffect(() => {
    let t;
    const onResize = () => { clearTimeout(t); t = setTimeout(again, 200); };
    window.addEventListener('resize', onResize);
    return () => { window.removeEventListener('resize', onResize); clearTimeout(t); };
  }, []);

  const text = (
    <>
      {content && <div className="[&>p:last-child]:mb-0">{renderContent(content, { isDisplayMode, lead: !wide })}</div>}
      {s.notes?.length > 0 && (
        <div className="space-y-3">
          {s.notes.map((note, i) => <Note key={i} note={note} lang={lang} isDisplayMode={isDisplayMode} />)}
        </div>
      )}
      {s.reveal && <Reveal reveal={s.reveal} lang={lang} accent={accent} isDisplayMode={isDisplayMode} />}
    </>
  );
  const pad = isDisplayMode ? 'p-[clamp(1.5rem,3vw,3rem)]' : 'p-4 sm:p-6 lg:px-8 lg:py-6 short:!p-3';
  const gap = isDisplayMode ? 'gap-[clamp(1rem,2vh,2rem)]' : 'gap-4 lg:gap-5';
  return (
    <div ref={scroller} className="flex-1 min-h-0 overflow-y-auto custom-scrollbar flex flex-col">
      {wide ? (
        <div className={`w-full max-w-6xl mx-auto my-auto grid grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] items-center ${isDisplayMode ? 'gap-[clamp(1.5rem,3vw,3rem)]' : 'gap-6 xl:gap-8'} ${pad}`}>
          <div className={`flex flex-col min-w-0 ${gap}`}>{text}</div>
          <div className="min-w-0">{ctx.focus}</div>
        </div>
      ) : (
        <div className={`w-full max-w-4xl mx-auto my-auto flex flex-col ${gap} ${pad}`}>
          {text}
          {ctx.focus}
        </div>
      )}
    </div>
  );
}

// `ratio` is the text column's % width from lg; the media column takes the
// rest. Any value in 30–70 is honoured (the validator holds authors to that
// range). The widths ride on CSS variables so Tailwind needs only one static
// class per column — a class built from the number would never be generated.
const DEFAULT_RATIO = 45;
function textPercent(ratio) {
  const n = Number(ratio);
  if (ratio == null || !Number.isFinite(n)) return DEFAULT_RATIO;
  return Math.min(70, Math.max(30, n));
}

export default function SplitLayout({ slide: s, ctx }) {
  const { pick, lang, isDisplayMode } = ctx;
  const accent = toHex(s.accent || s.color, '#1cb0f6');
  const title = pick(s.title, s.titleVn, s.titleFr);
  const content = pick(s.content, s.contentVn, s.contentFr);
  const example = pick(s.example, s.exampleVn, s.exampleFr);
  // With no label authored, French gets its own word rather than "Example".
  const exampleLabel = pick(s.exampleLabel || 'Example', s.exampleLabelVn, s.exampleLabelFr ?? (s.exampleLabel ? undefined : 'Exemple'));

  const hasMedia = !!s.widget || !!s.inlineSvg || !!s.image;
  const hasExample = !!example;
  const hasText = !!content || (s.notes?.length > 0);
  const mediaLeft = s.side === 'left';
  const textPct = textPercent(s.ratio);
  const textW = 'lg:w-[var(--split-text)] short:!w-[var(--split-text)]';
  const mediaW = 'lg:w-[var(--split-media)] short:!w-[var(--split-media)]';
  const twoPane = hasMedia || hasExample;

  // `ctx.focus` (Notes.jsx): a slide with no picture and a question.
  if (ctx.focus && !twoPane) {
    return (
      <>
        <HeaderBar title={title || 'Concept'} icon={s.icon || 'BookOpen'} accent={accent} eyebrow={pick(s.eyebrow, s.eyebrowVn, s.eyebrowFr)} isDisplayMode={isDisplayMode} />
        <FocusBody s={s} ctx={ctx} content={content} accent={accent} />
      </>
    );
  }

  const TextCol = (
    <div className={`${twoPane ? 'flex-none max-h-[50%] lg:max-h-none short:!max-h-none border-b-2 lg:border-b-0 short:!border-b-0' : 'flex-1 min-h-0'} flex flex-col overflow-y-auto custom-scrollbar border-slate-100 dark:border-slate-800 ${isDisplayMode ? 'p-[clamp(1.5rem,3vw,3rem)]' : 'p-4 sm:p-5 lg:p-6'} short:!p-3 ${twoPane ? `${textW} ${mediaLeft ? 'lg:border-s-2' : 'lg:border-e-2'}` : 'w-full max-w-4xl mx-auto'}`}>
      {content && <div className={hasExample && hasMedia ? 'pb-4 lg:pb-6' : ''}>{renderContent(content, { isDisplayMode })}</div>}
      {s.notes?.length > 0 && (
        <div className="space-y-3 mt-2">
          {s.notes.map((note, i) => <Note key={i} note={note} lang={lang} isDisplayMode={isDisplayMode} />)}
        </div>
      )}
      {s.reveal && <div className="mt-4"><Reveal reveal={s.reveal} lang={lang} accent={accent} isDisplayMode={isDisplayMode} /></div>}
      {hasExample && hasMedia && (
        <div className={`bg-slate-50 dark:bg-slate-800/50 border-2 border-slate-200 dark:border-slate-700 rounded-2xl lg:rounded-3xl relative shadow-sm shrink-0 ${isDisplayMode ? 'mt-6 p-[clamp(1.25rem,2vw,2rem)]' : 'mt-6 lg:mt-8 p-4 lg:p-6'}`}>
          <div className={`absolute -top-3.5 lg:-top-4 start-4 lg:start-6 text-white font-black uppercase tracking-widest rounded-lg lg:rounded-xl shadow-sm ${isDisplayMode ? 'text-[clamp(0.75rem,1.1vw,1.1rem)] px-5 py-2' : 'text-[12px] lg:text-xs px-3 lg:px-4 py-1'}`} style={{ backgroundColor: accent }}>{exampleLabel}</div>
          <div className={`font-bold text-slate-800 dark:text-slate-200 mt-1 lg:mt-2 leading-relaxed ${isDisplayMode ? 'text-[clamp(1.1rem,1.8vw,1.5rem)]' : 'text-sm sm:text-base lg:text-xl'}`}>{renderContent(example, { isDisplayMode, isExample: true })}</div>
        </div>
      )}
    </div>
  );

  const MediaCol = twoPane && (
    <div className={`flex-1 w-full ${hasText ? mediaW : 'lg:w-full'} bg-slate-50/50 dark:bg-slate-900/50 flex flex-col items-center justify-center flex-shrink-0 min-h-0 ${isDisplayMode ? 'p-[clamp(1.5rem,3vw,3rem)]' : 'p-3 sm:p-4 lg:p-5'} short:!p-2`}>
      {hasMedia ? (
        <Media slide={s} ctx={ctx} />
      ) : (
        <div className="w-full h-full bg-slate-50 dark:bg-slate-800/80 border-2 border-slate-200 dark:border-slate-700 rounded-2xl lg:rounded-[2rem] relative shadow-inner flex flex-col overflow-hidden">
          <div className={`w-full text-white font-black uppercase tracking-widest flex items-center shadow-md ${isDisplayMode ? 'text-[clamp(0.9rem,1.3vw,1.3rem)] px-8 py-5' : 'text-xs px-6 py-4'}`} style={{ backgroundColor: accent }}>
            <Ic name="Target" className="w-5 h-5 me-3 opacity-80" />{exampleLabel}
          </div>
          <div className={`flex-1 overflow-y-auto custom-scrollbar p-6 lg:p-10 font-bold text-slate-800 dark:text-slate-200 leading-relaxed ${isDisplayMode ? 'text-[clamp(1.1rem,1.8vw,1.5rem)]' : 'text-base lg:text-xl'}`}>{renderContent(example, { isDisplayMode, isExample: true })}</div>
        </div>
      )}
    </div>
  );

  return (
    <>
      <HeaderBar title={title || 'Concept'} icon={s.icon || 'BookOpen'} accent={accent} eyebrow={pick(s.eyebrow, s.eyebrowVn, s.eyebrowFr)} isDisplayMode={isDisplayMode} />
      <div
        className={`flex flex-col lg:flex-row flex-1 min-h-0 overflow-hidden ${mediaLeft ? 'lg:flex-row-reverse short:!flex-row-reverse' : 'short:!flex-row'}`}
        style={{ '--split-text': `${textPct}%`, '--split-media': `${100 - textPct}%` }}
      >
        {hasText || !twoPane ? TextCol : null}
        {MediaCol}
      </div>
    </>
  );
}
