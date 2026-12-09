import { useEffect, useMemo, useRef, useState } from 'react';
import { Construction, History, RotateCcw } from 'lucide-react';
import ItemRunner from './ItemRunner.jsx';
import { QuestionCard, ProgressChips, EndCard } from './parts.jsx';
import { txt } from './model';
import { summaryOf, queueOf, toFix, nowOf, withNow, withResult, isClean, helpOf } from './progress';
import { words, LEVEL_INK } from './words';
import useLarge from '../hooks/useLarge';

/**
 * A whole step-practice set, with no host around it: no login, no XP, no top
 * bar. The host gives the language and what was saved, and hears back:
 *
 *   set       the unit's `stepPractice` ({ title, items, big?, signed?, roomy? });
 *             `roomy` gives the picture most of the screen (a set whose pictures are measured)
 *   lang      'en' | 'vn' | 'fr'
 *   saved     the blob saved last time (progress.js): right items, items done with help, the item in hand
 *   onSave    (summary) after every answer and every finished item — summary = { score, blob, items, done, total }
 *   onFinish  (summary) when a go ends (its last item's Next): the end screen follows
 *   onLeave   () from the end screen: back to the host
 *   onPos     (pos, total) when the item in hand changes (for a host's progress bar)
 *
 * A go runs the items not done yet, so a student picks up where they stopped, at the
 * step they were on (Bowen, 23 November 2026: "if they get kicked out or dc they can
 * easily continue"). The end screen offers to redo the items done with help ("easier to
 * reattempt assignments focusing on the things they missed"); once every item is right,
 * to practise the whole set again.
 */
export default function StepPracticeSet({ set, lang = 'en', saved = {}, onSave, onFinish, onLeave, onPos }) {
  const t = words(lang);
  const large = useLarge();
  const items = useMemo(() => (set?.items || []).filter((it) => it?.id && it.steps?.length), [set]);
  const [blob, setBlob] = useState(() => (saved && typeof saved === 'object' ? saved : {}));
  const blobRef = useRef(blob);
  const [results, setResults] = useState({});   // this sitting: { [itemId]: result }
  // The go in hand: { ids, pos, kind: 'first' | 'redo' | 'again', resumed }, or null for the end screen.
  const [go, setGo] = useState(() => {
    const now = nowOf(saved, items);
    const first = queueOf(items, saved);
    if (first.length) {
      const at = now ? first.findIndex((it) => it.id === now.id) : -1;
      return { ids: first.map((it) => it.id), pos: Math.max(at, 0), kind: 'first', resumed: at >= 0 ? now.run : null };
    }
    // A reload part way through a redo: back into the redo, at the item in hand.
    const fix = toFix(items, saved);
    const at = now ? fix.findIndex((it) => it.id === now.id) : -1;
    if (at >= 0) return { ids: fix.map((it) => it.id), pos: at, kind: 'redo', resumed: now.run };
    return null;
  });
  // The host's bar counts the go in hand.
  const goPos = go ? go.pos + 1 : items.length;
  const goLen = go ? go.ids.length : items.length;
  useEffect(() => { if (goLen) onPos?.(goPos, goLen); }, [goPos, goLen]); // eslint-disable-line react-hooks/exhaustive-deps -- onPos is the host's setter

  if (!items.length) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
        <Construction className="w-10 h-10 text-slate-400 mb-3" strokeWidth={2.5} />
        <h2 className="text-2xl font-black text-slate-800 dark:text-slate-100">{t.noItems}</h2>
      </div>
    );
  }

  const keep = (next, res = results) => {
    blobRef.current = next;
    setBlob(next);
    onSave?.(summaryOf(items, next, res));
  };
  const sum = summaryOf(items, blob, results);
  const states = (nowId) => items.map((it, i) => ({
    key: it.id, n: i + 1,
    state: it.id === nowId ? 'now' : isClean(blob, it.id) ? 'clean' : helpOf(blob)[it.id] ? 'help' : 'todo',
  }));
  const startGo = (list, kind) => {
    if (!list.length) return;
    setGo({ ids: list.map((it) => it.id), pos: 0, kind, resumed: null });
  };

  if (!go) {
    return (
      <EndCard lang={lang} large={large} states={states(null)} clean={sum.clean} helped={sum.helped} total={sum.total}
        onRedo={() => startGo(toFix(items, blob), 'redo')}
        onAgain={() => startGo(items, 'again')}
        onBack={() => onLeave?.()} />
    );
  }

  const item = items.find((it) => it.id === go.ids[go.pos]) || items[0];
  const big = !!set.big;
  const isLast = go.pos === go.ids.length - 1;
  // "Picked up where you left off" stays until the first answer.
  const settle = () => { if (go.resumed) setGo({ ...go, resumed: null }); };
  const step = (run) => { settle(); keep(withNow(blobRef.current, item, run)); };
  const done = (r) => {
    settle();
    const res = { ...results, [item.id]: r };
    setResults(res);
    keep(withResult(blobRef.current, item.id, r), res);
  };
  const goNext = () => {
    if (isLast) {
      onFinish?.(summaryOf(items, blobRef.current, results));
      setGo(null);
      return;
    }
    setGo({ ...go, pos: go.pos + 1, resumed: null });
  };
  const newLevel = go.pos === 0 || items.find((it) => it.id === go.ids[go.pos - 1])?.level !== item.level;
  const ink = LEVEL_INK[item.level];

  return (
    <div className="flex-1 flex flex-col">
      <div className="px-3 pt-3 sm:pt-4 flex flex-col items-center gap-2">
        {go.kind === 'redo' && (
          <div className="inline-flex items-center gap-2 rounded-full bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-200 px-3 py-1 text-xs font-black uppercase tracking-widest">
            <RotateCcw className="w-3.5 h-3.5" strokeWidth={3} /> {t.redoing} · {t.ofN(go.pos + 1, go.ids.length)}
          </div>
        )}
        {go.resumed && (
          <div className="inline-flex items-center gap-2 rounded-full bg-sky-100 dark:bg-sky-900/40 text-sky-800 dark:text-sky-200 px-3 py-1 text-xs font-black">
            <History className="w-3.5 h-3.5" strokeWidth={3} /> {t.resumed}
          </div>
        )}
        <ProgressChips states={states(item.id)} ink={ink} large={large} />
      </div>
      <ItemRunner key={`${go.kind}:${item.id}`} item={item} lang={lang} big={big} large={large} roomy={!!set.roomy} signed={!!set.signed}
        isLast={isLast} initial={go.resumed || undefined} onStep={step} onDone={done} onNext={goNext}
        left={(finished, run) => (
          <QuestionCard item={item} lang={lang} prompt={txt(item, 'prompt', lang)} done={finished} run={run} big={big || large} roomy={!!set.roomy}
            how={newLevel ? (big ? t.howBig : t.how)[item.level] : null}
            doneText={`${sum.done} / ${sum.total} ${t.solved}`} />
        )} />
    </div>
  );
}
