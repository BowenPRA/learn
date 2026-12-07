import { useMemo, useState } from 'react';
import { CheckCircle2, AlertTriangle, XCircle, Lightbulb } from 'lucide-react';
import { fillModel, markFill, fillHint, signChoices } from '../../utils/fracFill';
import { keepWhere } from '../../utils/activity';
import { tr } from '../../utils/lang';
import { readAsTex, markCalcBox } from '../../utils/calcExpr';

/**
 * `fill` — fraction sentences with boxes to type into (Maths 7.1). Rendered by
 * ActivityBlock; read, marked and proved by utils/fracFill.js, where the schema is.
 *
 * Every box is live at once; one Check marks them all. Right boxes turn green and
 * lock; on the first mistake the wrong ones turn red and the first wrong line gets a
 * hint, and the student has one more try. Then the answers show. Contract as for every
 * activity: `result` is the stored `{ done, correct, … }`; `onResult` is called once,
 * with done: true; `retry` (Fix my mistakes) keeps the boxes that were right.
 * English, French and Hebrew. Log lines (Year 12 Maths 1) are drawn as
 * "log₈(4√2) = [ ]", "2 log₃ 5 + log₃ 4 = log₃ [ ] = [ ]" and "lg 0.72 = [ ]".
 * Derivative lines (Year 12 Maths 3) are drawn from their `segs`, and each of their boxes
 * shows under it how the typed answer was read ("e^2x" shows as e to the 2x). A decimal
 * where an exact answer is wanted, or a box that cannot be read, is a nudge, never a try.
 */

const T = {
  en: {
    check: 'Check', fillAll: 'Fill in every box first.', tryAgain: 'One more try',
    correct: 'Correct', notQuite: 'Not quite', box: 'Answer box',
  },
  fr: {
    check: 'Vérifier', fillAll: 'Remplis d’abord toutes les cases.', tryAgain: 'Encore un essai',
    correct: 'Correct !', notQuite: 'Pas tout à fait', box: 'Case réponse',
  },
  he: {
    check: 'בדיקה', fillAll: 'מלאו קודם את כל התיבות.', tryAgain: 'עוד ניסיון',
    correct: 'נכון', notQuite: 'לא בדיוק', box: 'תיבת תשובה',
  },
};
// A calculus box that is not wrong yet: a decimal for an exact answer, or not readable.
const CALC_NUDGE = {
  decimal: { en: 'Keep it exact: leave e and ln in, no decimals.', fr: 'Réponse exacte : garde e et ln, sans décimales.', he: 'תשובה מדויקת: השאירו את e ו-ln, בלי מספרים עשרוניים.' },
  unread: { en: 'One box cannot be read yet. Check its brackets.', fr: 'Une case ne se lit pas encore. Vérifie ses parenthèses.', he: 'עדיין אי אפשר לקרוא את אחת התיבות. בדקו את הסוגריים שלה.' },
  // an antiderivative that is right but leaves out ln's absolute value (Year 12 Maths 4)
  abs: { en: 'Nearly: keep the absolute value, ln|…|. Type it with bars, like ln|x - 3|.', fr: 'Presque : garde la valeur absolue, ln|…|. Écris-la avec des barres, comme ln|x - 3|.', he: 'כמעט: השאירו את הערך המוחלט, ⁦ln|…|⁩. הקלידו אותו עם קווים, כמו ⁦ln|x - 3|⁩.' },
};
const said = (lang, m) => (m ? tr(lang, m.en, null, m.fr, m.he) : '');
const letter = (i) => String.fromCharCode(97 + i);

const primary = 'px-5 py-2.5 rounded-xl font-black uppercase tracking-widest text-xs border-b-[4px] active:border-b-0 active:translate-y-[4px] transition-all bg-[#1cb0f6] border-[#1899d6] text-white hover:bg-[#159bd9]';
// what the student is finding is orange, as in the step sets (stepPractice/inputs.jsx)
const TONE = {
  live: 'border-[#e8590c]/60 bg-[#fff8f2] dark:bg-slate-950 text-[#b4460a] dark:text-orange-300 focus:border-[#e8590c] focus:bg-white dark:focus:bg-slate-900',
  good: 'border-[#58a700] bg-[#d7ffb8] text-[#3e7500]',
  bad: 'border-[#ea2b2b] bg-[#ffdfe0] text-[#c9362a]',
  shown: 'border-amber-400 bg-amber-50 dark:bg-amber-900/30 text-amber-800 dark:text-amber-200',
};
const INK = 'text-slate-800 dark:text-slate-100';

// `free`: an equation's answer, which may be negative or a fraction (-3, 5/2).
// `expr`: a formula's new side, typed with letters ("(P - 2w)/2"; Upper Secondary Maths 2).
function NumBox({ id, uid, value, tone, locked, onEdit, onEnter, label, free, expr, wide }) {
  const clean = (v) => (expr ? v.slice(0, 40) : free ? v.replace(/[^\d\-−/.]/g, '').slice(0, 7) : v.replace(/[^\d]/g, '').slice(0, 4));
  return (
    <input id={`${uid}-${id}`} value={value ?? ''} disabled={locked}
      onChange={(e) => onEdit(id, clean(e.target.value))}
      onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); onEnter(id); } }}
      inputMode={free || expr ? 'text' : 'numeric'} autoComplete="off" autoCapitalize="off" autoCorrect="off" spellCheck={false} placeholder="?" aria-label={label}
      className={`${expr && wide ? 'w-48 sm:w-64 text-lg' : expr ? 'w-36 sm:w-44 text-lg' : free ? 'w-20 text-xl' : 'w-12 sm:w-[3.25rem] text-xl'} h-10 px-1 rounded-xl border-2 border-b-[4px] text-center font-black placeholder:text-orange-300 dark:placeholder:text-orange-400/60 focus:outline-none disabled:opacity-100 ${TONE[tone]}`} />
  );
}

function SignBox({ choices, value, tone, locked, onPick, label }) {
  return (
    <div role="radiogroup" aria-label={label} className="flex rounded-xl border-2 border-b-[4px] overflow-hidden border-[#e8590c]/60 mx-1">
      {choices.map((s) => {
        const on = value === s;
        const cls = on ? (tone === 'live' ? 'bg-[#e8590c] text-white' : TONE[tone]) : 'bg-[#fff8f2] dark:bg-slate-950 text-[#b4460a]/60 dark:text-orange-300/60';
        return (
          <button key={s} type="button" role="radio" aria-checked={on} disabled={locked} onClick={() => onPick(s)}
            className={`w-10 h-10 font-black text-2xl leading-none ${cls} ${locked ? 'cursor-default' : 'hover:bg-orange-100 dark:hover:bg-slate-800'}`}>{s}</button>
        );
      })}
    </div>
  );
}

// How a typed calculus answer was read, drawn small under its box: "e^2x" shows e^{2x}.
function ReadAs({ value, parseText }) {
  const tex = readAsTex(value);
  return <span className="h-6 min-w-[2rem] text-center text-sm font-bold text-slate-500 dark:text-slate-400">{tex ? parseText(`$${tex}$`) : tex === null ? '…' : null}</span>;
}

const TURN_WORD = { max: { en: 'max', he: 'מקסימום' }, min: { en: 'min', he: 'מינימום' }, none: { en: 'neither', he: 'אף אחד' } };

/** A number in a line: given, or a box. */
function Part({ part, big, box }) {
  if (part.box) return box(part);
  return <span className={`font-black leading-none ${INK} ${big ? 'text-4xl' : 'text-2xl'}`}>{part.value}</span>;
}

function Line({ line, label, box, sign, parseText, lang }) {
  return (
    <div className="flex items-center gap-2 py-0.5">
      {label && <span className="shrink-0 w-6 h-6 rounded-full bg-[#4a8b23] text-white text-xs font-black flex items-center justify-center">{label}</span>}
      {line.solve && (
        // An equation to solve: the equation, then "x = [ ]".
        <div className={`flex items-center gap-2 flex-wrap font-black text-xl sm:text-2xl ${INK}`}>
          <span>{parseText(`$${line.tex}$`)}</span>
          <span className="px-1 text-slate-400">→</span>
          <span>{parseText(`$${line.v} =$`)}</span>
          {box(line.boxes[0])}
        </div>
      )}
      {line.formula && (
        // A formula: make a letter the subject, or use it with numbers (Upper Secondary Maths 2).
        <div className={`flex items-center gap-x-2 gap-y-1 flex-wrap font-black text-xl sm:text-2xl ${INK}`}>
          <span>{parseText(`$${line.tex}$`)}</span>
          {line.given && <span className="text-base sm:text-lg text-slate-500 dark:text-slate-400">{parseText(`$${line.given}$`)}</span>}
          <span className="inline-flex items-center gap-2 whitespace-nowrap">
            <span className="px-1 text-slate-400">→</span>
            <span>{parseText(`$${line.v} =$`)}</span>
            {box(line.boxes[0])}
          </span>
        </div>
      )}
      {line.expKind && (
        // An exponential (Year 12 Maths 2): an equation then "x = [ ]" (or two values of x),
        // or an exact value with e and ln, "e^(−2 ln 5) = [ ]".
        <div className={`flex items-center gap-x-2 gap-y-1 flex-wrap font-black text-xl sm:text-2xl ${INK}`}>
          <span>{parseText(`$${line.tex}$`)}</span>
          <span className="inline-flex items-center gap-2 whitespace-nowrap">
            {line.v ? <><span className="px-1 text-slate-400">→</span><span>{parseText(`$${line.v} =$`)}</span></> : <span>{parseText('$=$')}</span>}
            {line.boxes.map((b, n) => (
              <span key={b.id} className="inline-flex items-center gap-2">
                {n > 0 && <span>{parseText(`$,\\ ${line.v || ''} =$`)}</span>}
                {box(b)}
              </span>
            ))}
          </span>
        </div>
      )}
      {line.calcKind && (
        // A derivative (Year 12 Maths 3): "f(x) = … → f′(x) = [ ]", "→ min ([ ], [ ])" or a tangent;
        // an integral (Year 12 Maths 4): "∫ … dx = [ ] + C" or "∫ₐᵇ … dx = [ ]".
        // Everything from the arrow on stays together, so a long line wraps at the arrow and
        // never between "f′(x) =" and its box.
        <div className={`flex items-center gap-x-2 gap-y-1 flex-wrap font-black text-xl sm:text-2xl ${INK}`}>
          {(() => {
            const seg = (g, k) => {
              if (g.arrow) return <span key={k} className="px-1 text-slate-400">→</span>;
              if (g.eq) return <span key={k}>=</span>;
              if (g.word) return <span key={k} className="text-lg sm:text-xl">{tr(lang, TURN_WORD[g.word].en, null, null, TURN_WORD[g.word].he)}</span>;
              if (g.box != null) return <span key={k}>{box(line.boxes[g.box])}</span>;
              return <span key={k}>{parseText(`$${g.tex}$`)}</span>;
            };
            // an integral (Year 12 Maths 4) has "=" where a derivative has its arrow
            const cut = line.segs.findIndex((g) => g.arrow || g.eq);
            return (
              <>
                {line.segs.slice(0, cut).map(seg)}
                <span className="inline-flex items-center gap-2 whitespace-nowrap">{line.segs.slice(cut).map((g, k) => seg(g, cut + k))}</span>
              </>
            );
          })()}
        </div>
      )}
      {line.logKind && (
        // A log (Year 12 Maths 1): its value, one log then its value, or an answer in p and q.
        // A short line stays on one row; a long sum may wrap after its question.
        <div className={`flex items-center gap-x-2 gap-y-1 ${line.logKind === 'combine' ? 'flex-wrap' : 'flex-nowrap whitespace-nowrap'} font-black text-xl sm:text-2xl ${INK}`}>
          <span>{parseText(`$${line.tex}$`)}</span>
          <span className="inline-flex items-center gap-2 whitespace-nowrap">
            <span>{parseText(line.logKind === 'combine' ? `$= ${line.name}$` : '$=$')}</span>
            {box(line.boxes[0])}
            {line.boxes[1] && <><span>{parseText('$=$')}</span>{box(line.boxes[1])}</>}
          </span>
        </div>
      )}
      <div className="flex items-center gap-1.5 flex-wrap">
        {line.terms.map((t, k) => {
          if (t.kind === 'sign') return t.box ? <span key={k}>{sign(t)}</span> : <span key={k} className={`px-1 font-black text-2xl ${INK}`}>{t.sign}</span>;
          return (
            <span key={k} className="inline-flex items-center gap-1">
              {t.whole && <Part part={t.whole} big box={box} />}
              {t.top && (
                <span className="inline-flex flex-col items-center gap-0.5">
                  <Part part={t.top} box={box} />
                  <span className="block w-full min-w-[1.75rem] h-[3px] rounded-full bg-slate-800 dark:bg-slate-100" />
                  <Part part={t.bottom} box={box} />
                </span>
              )}
            </span>
          );
        })}
      </div>
    </div>
  );
}

export function FillActivity({ activity, lang, result, onResult, parseText, retry, side = false }) {
  const t = T[lang] || T.en;
  const model = useMemo(() => fillModel(activity), [activity]);
  const uid = `fill-${activity.id}`;
  const keepGood = (map) => keepWhere(map, (id) => retry?.marks?.[id] === 'good');
  const [entries, setEntries] = useState(() => result?.entries || keepGood(retry?.entries));
  const [marks, setMarks] = useState(() => result?.marks || keepWhere(retry?.marks, (_, v) => v === 'good'));
  const [tries, setTries] = useState(result?.tries || 0);
  const [msg, setMsg] = useState(null);
  const checked = !!result?.done;
  const order = model.boxes.filter((b) => b.kind !== 'sign').map((b) => b.id);

  const edit = (id, text) => {
    setEntries((e) => ({ ...e, [id]: text }));
    if (marks[id] === 'bad') setMarks((m) => ({ ...m, [id]: undefined }));
    if (msg?.tone === 'nudge') setMsg(null);
  };
  const check = () => {
    if (checked) return;
    const { marks: mk, blank, firstBad } = markFill(model, entries);
    if (blank) { setMsg({ tone: 'nudge', en: T.en.fillAll, fr: T.fr.fillAll, he: T.he.fillAll }); return; }
    for (const b of model.boxes) {
      if (b.kind !== 'calc' || mk[b.id] === 'good') continue;
      const { nudge } = markCalcBox(b.calc, entries[b.id]);
      if (nudge === 'decimal' || nudge === 'unread' || nudge === 'abs') {
        setMsg({ tone: 'nudge', ...CALC_NUDGE[nudge] });
        document.getElementById(`${uid}-${b.id}`)?.focus();
        return;
      }
    }
    const n = tries + 1;
    if (firstBad == null) { onResult({ done: true, correct: true, entries, marks: mk, tries: n }); return; }
    const hint = fillHint(model.lines[firstBad]);
    const why = model.lines.length > 1 ? { en: `${letter(firstBad)}: ${hint.en}`, fr: `${letter(firstBad)} : ${hint.fr}`, he: `${letter(firstBad)}: ${hint.he}` } : hint;
    setTries(n);
    setMarks(mk);
    if (n >= 2) { onResult({ done: true, correct: false, entries, marks: mk, tries: n, why }); return; }
    setMsg({ tone: 'bad', ...why });
    const firstWrong = model.lines[firstBad].boxes.find((b) => mk[b.id] === 'bad');
    if (firstWrong && firstWrong.kind !== 'sign') document.getElementById(`${uid}-${firstWrong.id}`)?.focus();
  };
  // Enter moves to the next open number box; on the last one it checks.
  const onEnter = (id) => {
    const next = order.slice(order.indexOf(id) + 1).find((k) => marks[k] !== 'good');
    if (next) document.getElementById(`${uid}-${next}`)?.focus();
    else check();
  };

  const boxAnswer = (id) => model.boxes.find((b) => b.id === id)?.answer;
  const toneOf = (id) => {
    if (checked) return result.correct || result.marks?.[id] === 'good' ? 'good' : 'shown';
    return marks[id] === 'good' ? 'good' : marks[id] === 'bad' ? 'bad' : 'live';
  };
  const valueOf = (id) => (checked ? boxAnswer(id) : entries[id]);
  const box = (p) => {
    const input = (
      <NumBox key={p.id} id={p.id} uid={uid} value={valueOf(p.id)} tone={toneOf(p.id)} locked={checked || marks[p.id] === 'good'}
        onEdit={edit} onEnter={onEnter} label={t.box} free={p.kind === 'sol' || p.kind === 'value' || p.kind === 'rat' || p.kind === 'sf'}
        expr={p.kind === 'expr' || p.kind === 'calc'} wide={p.wide} />
    );
    if (p.kind !== 'calc') return input;
    // pt-6 balances the read-as line under the box, so the box sits level with the maths.
    return (
      <span key={p.id} className="inline-flex flex-col items-center pt-6">
        {input}
        <ReadAs value={valueOf(p.id)} parseText={parseText} />
      </span>
    );
  };
  const sign = (s) => (
    <SignBox choices={signChoices(s.sign)} value={valueOf(s.id)} tone={toneOf(s.id)} locked={checked || marks[s.id] === 'good'}
      onPick={(v) => edit(s.id, v)} label={t.box} />
  );

  const many = model.lines.length > 1;
  const cols = many && model.split < model.lines.length
    ? [model.lines.slice(0, model.split), model.lines.slice(model.split)]
    : [model.lines];
  const at = (line) => model.lines.indexOf(line);

  return (
    <div>
      {/* dir="ltr": the fraction sentences read left to right on a Hebrew slide too. */}
      {/* Two columns beside the slide split the strip in half; under it (the
          focus column, a footer) they sit as a pair in the middle. */}
      <div dir="ltr" className={`grid ${cols.length > 1 ? (side ? 'gap-x-6 sm:grid-cols-2' : 'gap-x-16 sm:grid-cols-[auto_auto] sm:justify-center') : 'gap-x-6'}`}>
        {cols.map((col, ci) => (
          <div key={ci} className="flex flex-col">
            {col.map((line) => <Line key={at(line)} line={line} label={many ? letter(at(line)) : null} box={box} sign={sign} parseText={parseText} lang={lang} />)}
          </div>
        ))}
      </div>

      {!checked && msg && (
        <div className={`mt-2 flex items-start gap-2 p-2.5 rounded-xl border-2 font-bold text-sm leading-relaxed ${msg.tone === 'nudge'
          ? 'bg-amber-50 dark:bg-amber-900/20 border-amber-300 dark:border-amber-700 text-amber-700 dark:text-amber-300'
          : 'bg-rose-50 dark:bg-rose-900/20 border-rose-200 dark:border-rose-800 text-rose-600 dark:text-rose-300'}`}>
          {msg.tone === 'nudge' ? <Lightbulb className="w-4 h-4 shrink-0 mt-0.5" strokeWidth={3} /> : <XCircle className="w-4 h-4 shrink-0 mt-0.5" strokeWidth={3} />}
          <span>{msg.tone === 'bad' && <span className="me-1 uppercase text-[10px] tracking-widest">{t.tryAgain} ·</span>}{said(lang, msg)}</span>
        </div>
      )}
      {!checked && <div className="mt-3 flex justify-end"><button type="button" onClick={check} className={primary}>{t.check}</button></div>}

      {checked && (
        <div className={`rounded-xl border-2 mt-3 p-3 ${result.correct ? 'bg-[#d7ffb8] border-[#58a700]' : 'bg-[#ffdfe0] border-[#ea2b2b]'}`}>
          <div className={`flex items-center font-black uppercase tracking-widest text-[10px] lg:text-xs mb-1 ${result.correct ? 'text-[#3e7500]' : 'text-[#a32d23]'}`}>
            {result.correct ? <CheckCircle2 className="w-4 h-4 me-2" strokeWidth={3} /> : <AlertTriangle className="w-4 h-4 me-2" strokeWidth={3} />}
            {result.correct ? t.correct : t.notQuite}
          </div>
          {/* The boxes now show the answers (amber where they were wrong), so the
              explanation is enough: the hint already had its turn. */}
          <div className={`font-bold leading-relaxed text-sm lg:text-base ${result.correct ? 'text-[#3e7500]' : 'text-[#a32d23]'}`}>
            {parseText(tr(lang, activity.explain, null, activity.explainFr))}
          </div>
        </div>
      )}
    </div>
  );
}
