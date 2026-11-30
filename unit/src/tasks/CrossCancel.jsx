import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Construction, History, Lightbulb, RotateCcw, Trophy, Pencil, X as XIcon } from 'lucide-react';
import TopBar from '../components/TopBar';
import useLang from '../hooks/useLang';
import useLarge from '../hooks/useLarge';
import { tr } from '../utils/lang';
import { SafeInlineMath } from '../components/notes/SafeMath.jsx';
import { QuestionCard, StepPanel } from '../components/math/StepKit.jsx';
import { ProgressChips, ActionBar, EndCard } from '../stepPractice/parts.jsx';
import StepText from '../stepPractice/StepText.jsx';
import {
  crossModel, openPairs, judgePair, divided, judgeAnswer, workingTex, longWayTex, sumTex, fracTex, isTop, gcd, PLACES,
} from '../utils/multiplyFractions';

/* ------------------------------------------------------------------ *
 * CROSS-CANCEL and MULTIPLY — multiplying two fractions (Maths 7.3, 30 November 2026).
 * Mr. Bowen: "a task on cross-canceling … start with, again, perfectly cutting out whole
 * either numerators or denominators, and then it'll go into factors … really well
 * designed and clean looking … And then … a general kind of multiplication task where
 * they can cross-cancel or they don't have to, but they get it right as long as they get
 * the question right." The plan and a mock-up were approved first.
 *
 * Reads a pool { title, titleFr, mode: 'cross' | 'any', levels, items } (the unit's
 * `cancel` and `multiply`); an item is its two fractions (utils/multiplyFractions.js).
 *
 * The sum is drawn big, as on the deck (classroom U07_3 cancel.jsx): two stacked
 * fractions, × (or "of"), = and the answer. The stages, kept on the picture:
 *   pair      tap a top and the other fraction's bottom that share a factor: ringed in
 *             orange, joined by a dashed diagonal. Two tops, two bottoms, one fraction's
 *             own top and bottom, or numbers with no common factor are named, not passed.
 *   divide    "÷ ▢", then what each number becomes; any common factor is fine (a smaller
 *             one leaves a pair to do again). Both are struck through with the new numbers
 *             written small in orange. A 0 for a number ÷ itself is named: it is 1.
 *   (back to pair: "Can anything else cancel?" — another pair, or Nothing else cancels)
 *   multiply  top × top, bottom × bottom of what is left: the answer, already simplest.
 *
 * Cross-cancel (mode 'cross') runs the stages from the start. Multiply (mode 'any') asks
 * for the answer alone, worked in the book: any fraction of the right amount is right and
 * pays in full, and the picture then shows the cancelling ("still show the canceling, but
 * give them points"). A wrong answer opens the stages, with a word on the slip (added,
 * divided, a 0 for a 1).
 *
 * Help as on Make Them Match: Hint says what to do and marks nothing; Show me does the
 * stage in hand; a second wrong at a stage does it too. A problem with anything shown pays
 * half; fixed alone it pays in full. Saved after every change:
 *   blob = { [itemId]: 1 | 0.5, _now: { id, sig, s } }
 * The end screen offers to redo the ones paid half. Score out of 10. English and French.
 * ------------------------------------------------------------------ */

const INK = '#c25e12';
const INK_DARK = '#9a4a0e';
const UID = 'xc';
const KEY = '#c25e12';
const GREEN = '#2f6b12';
const GREY = '#9aa5b1';
const SKY = '#0284c7';
const ROSE = '#e11d48';

const T = {
  en: {
    headCross: 'Cancel first, then multiply', headAny: 'Multiply two fractions',
    questionCross: 'Cancel first. Then multiply.', questionAny: 'Multiply. You can cancel first.',
    stage: { solo: 'Answer', pair: 'Find a pair', divide: 'Divide both', multiply: 'Multiply' },
    soloTitle: 'Work it out in your book. Then type the answer.',
    soloSub: 'Cancel first, or cancel at the end: both are fine.',
    pairTitle: 'Find a top and a bottom that cancel.', pairTitleMore: 'Can anything else cancel?',
    pairSubSame: 'Tap a top, then a bottom across the × that is the same number.',
    pairSub: 'Tap a top, then a bottom across the ×.',
    pairSubMore: 'Tap another pair, or press Nothing else cancels.',
    picked: (x) => `${x}: now tap its partner across the ×.`,
    nothing: 'Nothing else cancels',
    twoTops: 'Those are two tops. A top cancels with a bottom.',
    twoBottoms: 'Those are two bottoms. A bottom cancels with a top.',
    sameFrac: 'Cross over the ×: a top cancels with the bottom of the OTHER fraction.',
    noCommon: (x, y) => `Only 1 goes into both ${x} and ${y}.`,
    paired: (x, y) => `Right: ${x} and ${y}.`,
    divideTitle: (x, y) => `Divide ${x} and ${y} by the same number.`,
    divideSub: 'Then write what each one becomes.',
    divBy: 'Divide both by',
    one: '÷ 1 changes nothing. Use a number bigger than 1.',
    notInto: (g, x) => `${g} does not go into ${x}.`,
    divWrong: (x, g) => `${x} ÷ ${g}: look again.`,
    zero: 'A number ÷ itself is 1, not 0.',
    fillAll: 'Fill every box first.',
    more: 'Look again: a top and a bottom can still be divided by the same number.',
    dividedOk: (x, y, g) => `Right: ${x} ÷ ${g} = ${x / g} and ${y} ÷ ${g} = ${y / g}.`,
    noneLeft: 'Right: nothing else cancels.',
    nothingAtAll: 'Nothing cancels here: no top and bottom share a number. Multiply.',
    multiplyTitle: 'Multiply what is left.', multiplySub: 'Top × top. Bottom × bottom.',
    addedNotMult: 'You added. Multiply the tops, and multiply the bottoms.',
    usedOld: 'Use the new numbers: the crossed-out ones are gone.',
    multWrong: 'Multiply again: top × top, bottom × bottom.',
    soloAdded: 'You added. Do it a step at a time.',
    soloDivided: 'You multiplied a top by a bottom. Do it a step at a time.',
    soloZero: 'A crossed-out number becomes 1, not 0. Do it a step at a time.',
    soloOther: 'Not quite. Do it a step at a time.',
    soloSteps: 'Here are the steps. Do them one at a time.',
    hintSolo: 'Look across the × for a top and a bottom that share a number. Cancel them. Then multiply the tops and the bottoms.',
    hintPairSame: 'Look for the same number on a top and on the bottom of the other fraction.',
    hintPair: 'Say the times tables of a top and of the bottom across the ×. Is a number in both?',
    hintPairMore: 'Check both crosses: the first top with the second bottom, and the second top with the first bottom.',
    hintDivide: (x, y) => `Which number goes into both ${x} and ${y}? The biggest is quickest. A number ÷ itself is 1.`,
    hintMultiply: 'Use only the numbers that are not crossed out.',
    shownPair: (x, y) => `Shown: ${x} and ${y} can both be divided by the same number.`,
    shownDivide: (g) => `Shown: both ÷ ${g}.`,
    shownNone: 'Shown: nothing else cancels.',
    shownMultiply: 'Shown: top × top, bottom × bottom.',
    rightNotSimplest: (n, d, N, D) => `Right: ${n}/${d} is ${N}/${D}. Here it is, cancelled first.`,
    rightSolo: 'Right. Here is the cancelling.',
    clean: 'Every step right first time.', slipped: 'Done: a wrong turn, and you found it yourself.', helped: 'Done, with a step or two shown to you.',
    bookCopy: 'Copy this into your book', bookCheck: 'Check your book against this', longWay: 'The long way:',
    top: 'top', bottom: 'bottom',
    check: 'Check', next: 'Next question', finish: 'Finish', solved: 'done', level: 'Level',
    yourAnswers: 'Your answers', resumed: 'Picked up where you left off.', redoing: 'Redo', ofN: (i, n) => `${i} of ${n}`,
    noItems: 'No questions yet', back: 'Back',
  },
  fr: {
    headCross: 'Simplifie, puis multiplie', headAny: 'Multiplier deux fractions',
    questionCross: 'Simplifie d’abord. Puis multiplie.', questionAny: 'Multiplie. Tu peux simplifier d’abord.',
    stage: { solo: 'Réponse', pair: 'Une paire', divide: 'Diviser', multiply: 'Multiplier' },
    soloTitle: 'Calcule dans ton cahier. Puis écris la réponse.',
    soloSub: 'Simplifie avant, ou à la fin\u00a0: les deux sont justes.',
    pairTitle: 'Trouve un haut et un bas qui se simplifient.', pairTitleMore: 'Peut-on encore simplifier\u00a0?',
    pairSubSame: 'Touche un haut, puis un bas de l’autre côté du × qui est le même nombre.',
    pairSub: 'Touche un haut, puis un bas de l’autre côté du ×.',
    pairSubMore: 'Touche une autre paire, ou appuie sur Rien d’autre ne se simplifie.',
    picked: (x) => `${x}\u00a0: touche maintenant son partenaire de l’autre côté du ×.`,
    nothing: 'Rien d’autre ne se simplifie',
    twoTops: 'Ce sont deux hauts. Un haut se simplifie avec un bas.',
    twoBottoms: 'Ce sont deux bas. Un bas se simplifie avec un haut.',
    sameFrac: 'Passe de l’autre côté du ×\u00a0: un haut se simplifie avec le bas de l’AUTRE fraction.',
    noCommon: (x, y) => `Seul 1 va dans ${x} et dans ${y}.`,
    paired: (x, y) => `Juste\u00a0: ${x} et ${y}.`,
    divideTitle: (x, y) => `Divise ${x} et ${y} par le même nombre.`,
    divideSub: 'Puis écris ce que chacun devient.',
    divBy: 'Divise les deux par',
    one: '÷ 1 ne change rien. Prends un nombre plus grand que 1.',
    notInto: (g, x) => `${g} ne va pas dans ${x}.`,
    divWrong: (x, g) => `${x} ÷ ${g}\u00a0: regarde encore.`,
    zero: 'Un nombre ÷ lui-même = 1, pas 0.',
    fillAll: 'Remplis d’abord chaque case.',
    more: 'Regarde encore\u00a0: on peut encore diviser un haut et un bas par le même nombre.',
    dividedOk: (x, y, g) => `Juste\u00a0: ${x} ÷ ${g} = ${x / g} et ${y} ÷ ${g} = ${y / g}.`,
    noneLeft: 'Juste\u00a0: rien d’autre ne se simplifie.',
    nothingAtAll: 'Rien ne se simplifie ici\u00a0: aucun haut et aucun bas n’ont de nombre en commun. Multiplie.',
    multiplyTitle: 'Multiplie ce qui reste.', multiplySub: 'Haut × haut. Bas × bas.',
    addedNotMult: 'Tu as additionné. Multiplie les hauts, et multiplie les bas.',
    usedOld: 'Utilise les nouveaux nombres\u00a0: ceux qui sont barrés ont disparu.',
    multWrong: 'Multiplie encore\u00a0: haut × haut, bas × bas.',
    soloAdded: 'Tu as additionné. Fais-le étape par étape.',
    soloDivided: 'Tu as multiplié un haut par un bas. Fais-le étape par étape.',
    soloZero: 'Un nombre barré devient 1, pas 0. Fais-le étape par étape.',
    soloOther: 'Pas tout à fait. Fais-le étape par étape.',
    soloSteps: 'Voici les étapes. Fais-les une par une.',
    hintSolo: 'Cherche de part et d’autre du × un haut et un bas qui ont un nombre en commun. Simplifie-les. Puis multiplie les hauts et les bas.',
    hintPairSame: 'Cherche le même nombre en haut d’une fraction et en bas de l’autre.',
    hintPair: 'Dis la table d’un haut et du bas de l’autre côté du ×. Un nombre est-il dans les deux\u00a0?',
    hintPairMore: 'Vérifie les deux croix\u00a0: le premier haut avec le second bas, et le second haut avec le premier bas.',
    hintDivide: (x, y) => `Quel nombre va dans ${x} et dans ${y}\u00a0? Le plus grand est le plus rapide. Un nombre ÷ lui-même = 1.`,
    hintMultiply: 'Utilise seulement les nombres qui ne sont pas barrés.',
    shownPair: (x, y) => `Montré\u00a0: ${x} et ${y} se divisent par le même nombre.`,
    shownDivide: (g) => `Montré\u00a0: les deux ÷ ${g}.`,
    shownNone: 'Montré\u00a0: rien d’autre ne se simplifie.',
    shownMultiply: 'Montré\u00a0: haut × haut, bas × bas.',
    rightNotSimplest: (n, d, N, D) => `Juste\u00a0: ${n}/${d}, c’est ${N}/${D}. La voici, simplifiée d’abord.`,
    rightSolo: 'Juste. Voici la simplification.',
    clean: 'Chaque étape juste du premier coup.', slipped: 'Fini\u00a0: une erreur, et tu l’as trouvée toi-même.', helped: 'Fini, avec une ou deux étapes montrées.',
    bookCopy: 'Recopie ceci dans ton cahier', bookCheck: 'Compare ton cahier avec ceci', longWay: 'La méthode longue\u00a0:',
    top: 'haut', bottom: 'bas',
    check: 'Vérifier', next: 'Question suivante', finish: 'Terminer', solved: 'faits', level: 'Niveau',
    yourAnswers: 'Tes réponses', resumed: 'On reprend où tu t’étais arrêté.', redoing: 'À refaire', ofN: (i, n) => `${i} sur ${n}`,
    noItems: 'Pas encore de questions', back: 'Retour',
  },
};

/** A T entry in both languages: `{ en, fr }`. */
const inAll = (key, ...args) => {
  const one = (l) => { const v = T[l][key]; return typeof v === 'function' ? v(...args) : v; };
  return { en: one('en'), fr: one('fr') };
};

const btn = 'rounded-xl font-black uppercase tracking-widest border-b-[4px] active:border-b-0 active:translate-y-[4px] transition-all disabled:opacity-40 disabled:pointer-events-none';
const num = (s) => { const t = String(s ?? '').trim(); return /^\d{1,4}$/.test(t) ? Number(t) : null; };
const obj = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
const safeModel = (item) => { try { return crossModel(item); } catch { return null; } };
const sigOf = (item) => JSON.stringify([item.a, item.b, !!item.of]);
const scoresOf = (saved) => Object.fromEntries(Object.entries(obj(saved))
  .filter(([id, v]) => !id.startsWith('_') && Number(v) > 0).map(([id, v]) => [id, Math.min(1, Number(v))]));
const firstGuided = (model) => (model.pairs.length ? 'pair' : 'multiply');
const blankState = (model, solo) => ({
  stage: solo ? 'solo' : firstGuided(model), nums: { ...model.nums }, crossed: [], sel: null, pair: null, bad: [],
  entries: {}, marks: {}, wrongs: {}, helped: false, slipped: false, solo: false, typed: null, msg: null,
});
const validNums = (nums, model) => PLACES.every((p) => Number.isInteger(nums?.[p]) && nums[p] > 0 && model.nums[p] % nums[p] === 0);
const validPair = (p) => p && PLACES.includes(p.top) && PLACES.includes(p.bottom) && isTop(p.top) && !isTop(p.bottom) && p.top[0] !== p.bottom[0];

/** The saved stage, if it is for this item as written now. */
function stateOf(now, item, model, solo) {
  if (!now || !item || !model || now.id !== item.id || now.sig !== sigOf(item)) return null;
  const s = obj(now.s);
  const stages = solo ? ['solo', 'pair', 'divide', 'multiply'] : ['pair', 'divide', 'multiply'];
  if (!stages.includes(s.stage) || !validNums(s.nums, model)) return null;
  if (s.stage === 'divide' && !validPair(s.pair)) return null;
  const crossed = Array.isArray(s.crossed) ? s.crossed.filter((c) => validPair(c) && Number.isInteger(c.g) && c.g > 1) : [];
  return {
    stage: s.stage, nums: s.nums, crossed, sel: null, pair: s.stage === 'divide' ? s.pair : null, bad: [],
    entries: obj(s.entries), marks: obj(s.marks), wrongs: obj(s.wrongs), helped: !!s.helped, slipped: !!s.slipped,
    solo: false, typed: Array.isArray(s.typed) ? s.typed : null, msg: s.msg || null,
  };
}

/* ---------------------------------------------------------- the picture */

const S_ = 66; // digit size
const BAR = 128;
const XS = { a: 165, b: 405 };
const X_OP = 285;
const X_EQ = 505;
const X_ANS = 580;
const TOP_BASE = BAR - S_ * 0.22;
const BOT_BASE = BAR + S_ * 0.86;
const TOP_MID = TOP_BASE - S_ * 0.36;
const BOT_MID = BOT_BASE - S_ * 0.36;
const digitsW = (v, size) => String(v).length * size * 0.62;
const fracW = (top, bottom, size) => Math.max(String(top).length, String(bottom).length) * size * 0.62 + size * 0.25;
const placeXY = (p) => ({ x: XS[p[0]], y: isTop(p) ? TOP_MID : BOT_MID });

/**
 * The sum, big: each number a button in the pair stage; a pair in hand ringed in orange;
 * crossed numbers grey, struck through, the new number small in orange; the dashed
 * diagonals of every cross; the answer in green once it is known.
 */
function SumPicture({ item, start, nums, crossed, sel, pair, bad, answer, unit, tappable, onTap, t }) {
  const struck = new Set(crossed.flatMap((c) => [c.top, c.bottom]));
  const lines = [...crossed, ...(pair ? [pair] : [])];
  const ringOf = (p) => (bad.includes(p) ? ROSE : pair && (pair.top === p || pair.bottom === p) ? KEY : sel === p ? SKY : null);
  const ansW = answer ? fracW(answer[0], answer[1], 56) : 0;
  return (
    <svg viewBox="0 0 640 250" className="w-full h-auto max-h-[19rem] select-none rounded-2xl border-2 border-slate-100 dark:border-slate-700" role="img"
      aria-label={`${start['a.n']}/${start['a.d']} ${item.of ? 'of' : '×'} ${start['b.n']}/${start['b.d']}`}>
      <rect x="0" y="0" width="640" height="250" rx="16" fill="#ffffff" />
      {lines.map((c) => {
        const A = placeXY(c.top);
        const B = placeXY(c.bottom);
        const dx = B.x - A.x;
        const dy = B.y - A.y;
        const len = Math.hypot(dx, dy);
        const cut = 46;
        return <line key={`${c.top}-${c.bottom}`} x1={A.x + (dx / len) * cut} y1={A.y + (dy / len) * cut} x2={B.x - (dx / len) * cut} y2={B.y - (dy / len) * cut}
          stroke={KEY} strokeWidth="4" strokeDasharray="9 7" strokeLinecap="round" />;
      })}
      {['a', 'b'].map((f) => {
        const w = fracW(start[`${f}.n`], start[`${f}.d`], S_);
        return <line key={f} x1={XS[f] - w / 2} y1={BAR} x2={XS[f] + w / 2} y2={BAR} stroke="#2b2b2b" strokeWidth="5" strokeLinecap="round" />;
      })}
      {PLACES.map((p) => {
        const { x, y: mid } = placeXY(p);
        const top = isTop(p);
        const v = start[p];
        const w = digitsW(v, S_);
        const ring = ringOf(p);
        const isStruck = struck.has(p);
        const label = `${v}, ${top ? t.top : t.bottom}`;
        return (
          <g key={p} role={tappable ? 'button' : undefined} tabIndex={tappable ? 0 : undefined} aria-label={tappable ? label : undefined}
            onClick={tappable ? () => onTap(p) : undefined}
            onKeyDown={tappable ? (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onTap(p); } } : undefined}
            className={tappable ? 'cursor-pointer focus:outline-none [&:focus-visible>ellipse.hit]:stroke-sky-500' : undefined}>
            <ellipse className="hit" cx={x} cy={mid} rx={Math.max(w / 2 + 20, 38)} ry="38" fill={ring ? `${ring}1a` : tappable ? '#f1f5f9' : 'transparent'}
              stroke={ring || (tappable ? '#cbd5e1' : 'none')} strokeWidth={ring ? 4 : 2} strokeDasharray={ring ? undefined : '5 5'} />
            <text x={x} y={top ? TOP_BASE : BOT_BASE} fontFamily="Inter, 'Segoe UI', system-ui, sans-serif" fontSize={S_} fontWeight="900"
              fill={isStruck ? GREY : '#2b2b2b'} textAnchor="middle">{v}</text>
            {isStruck && (
              <g>
                <line x1={x - w / 2 - 6} y1={mid + 26} x2={x + w / 2 + 6} y2={mid - 26} stroke={KEY} strokeWidth="5" strokeLinecap="round" />
                <text x={x + w / 2 + 6} y={top ? mid - 40 : mid + 66} fontFamily="Inter, 'Segoe UI', system-ui, sans-serif" fontSize="38" fontWeight="900"
                  fill={KEY} textAnchor="start">{nums[p]}</text>
              </g>
            )}
          </g>
        );
      })}
      {item.of
        ? <text x={X_OP} y={BAR + 14} fontFamily="Inter, 'Segoe UI', system-ui, sans-serif" fontSize="44" fontWeight="900" fill="#2b2b2b" textAnchor="middle">of</text>
        : <text x={X_OP} y={BAR + 20} fontFamily="Inter, 'Segoe UI', system-ui, sans-serif" fontSize="60" fontWeight="900" fill="#2b2b2b" textAnchor="middle">×</text>}
      <text x={X_EQ} y={BAR + 20} fontFamily="Inter, 'Segoe UI', system-ui, sans-serif" fontSize="60" fontWeight="900" fill="#2b2b2b" textAnchor="middle">=</text>
      {answer ? (
        <g>
          <rect x={X_ANS - ansW / 2 - 14} y={BAR - 70} width={ansW + 28} height="140" rx="14" fill="#e4f1da" stroke={GREEN} strokeWidth="4" />
          <text x={X_ANS} y={BAR - 12} fontFamily="Inter, 'Segoe UI', system-ui, sans-serif" fontSize="56" fontWeight="900" fill={GREEN} textAnchor="middle">{answer[0]}</text>
          <line x1={X_ANS - ansW / 2} y1={BAR} x2={X_ANS + ansW / 2} y2={BAR} stroke={GREEN} strokeWidth="4.5" strokeLinecap="round" />
          <text x={X_ANS} y={BAR + 48} fontFamily="Inter, 'Segoe UI', system-ui, sans-serif" fontSize="56" fontWeight="900" fill={GREEN} textAnchor="middle">{answer[1]}</text>
          {unit && <text x={X_ANS} y={BAR + 98} fontFamily="Inter, 'Segoe UI', system-ui, sans-serif" fontSize="30" fontWeight="900" fill={GREEN} textAnchor="middle">{unit}</text>}
        </g>
      ) : (
        <text x={X_ANS} y={BAR + 30} fontFamily="Inter, 'Segoe UI', system-ui, sans-serif" fontSize="84" fontWeight="900" fill="#cbd5e1" textAnchor="middle">?</text>
      )}
    </svg>
  );
}

/** A typed box. */
function NumBox({ id, value, mark, onChange, onEnter, label }) {
  const tone = mark === 'good' ? 'border-[#58a700] bg-[#d7ffb8] dark:bg-lime-900/30 text-[#3e7500] dark:text-lime-200'
    : mark === 'shown' ? 'border-amber-400 bg-amber-50 dark:bg-amber-900/20 text-amber-800 dark:text-amber-200'
      : mark === 'bad' ? 'border-rose-400 bg-rose-50 dark:bg-rose-900/20 text-rose-700 dark:text-rose-300'
        : 'border-orange-300 dark:border-orange-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100';
  return (
    <input id={`${UID}-${id}`} value={value ?? ''}
      onChange={(e) => onChange(e.target.value.replace(/[^\d]/g, '').slice(0, 4))}
      onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); onEnter?.(); } }}
      inputMode="numeric" autoComplete="off" spellCheck={false} aria-label={label} placeholder="?"
      className={`w-16 h-12 sm:h-14 rounded-xl border-2 border-b-[4px] text-center font-black text-2xl sm:text-3xl tabular-nums placeholder:text-slate-300 dark:placeholder:text-slate-600 focus:outline-none focus:border-orange-600 ${tone}`} />
  );
}

/** A fraction written with boxes: top over bottom. */
function StackBox({ top, bottom }) {
  return (
    <div className="inline-flex flex-col items-center gap-1">
      {top}
      <div className="h-[3px] w-16 rounded bg-slate-800 dark:bg-slate-200" />
      {bottom}
    </div>
  );
}

/** A fraction in bold type, top over bottom. */
function Frac({ n, d, color, struck }) {
  return (
    <span dir="ltr" className={`inline-flex flex-col items-center font-black tabular-nums leading-none text-3xl sm:text-4xl ${color ? '' : 'text-slate-900 dark:text-slate-100'}`} style={{ color }}>
      <span className={`px-0.5 ${struck?.n ? 'text-orange-700 dark:text-orange-300' : ''}`}>{n}</span>
      <span className="block h-[3px] w-full min-w-[1.1em] rounded-full my-[0.18em] bg-current" />
      <span className={`px-0.5 ${struck?.d ? 'text-orange-700 dark:text-orange-300' : ''}`}>{d}</span>
    </span>
  );
}
const Sign = ({ children }) => <span className="font-black text-slate-500 dark:text-slate-300 text-2xl sm:text-3xl">{children}</span>;

/* ---------------------------------------------------------- the task */

export default function CrossCancel({ pool, savedData = {}, onComplete, onProgress, onQuit, bilingual = true, langs }) {
  const solo = pool?.mode === 'any';
  const items = useMemo(() => (pool?.items || []).filter((it) => it?.id && safeModel(it)), [pool]);
  const large = useLarge();
  const { lang, toggleLang } = useLang({ langs, bilingual });
  const t = T[lang] || T.en;
  const pick = (en, fr) => tr(lang, en, en, fr || en, en);
  const say = (m) => (m ? pick(m.en, m.fr) : '');

  const [results, setResults] = useState(() => Object.fromEntries(Object.entries(scoresOf(savedData)).map(([id, score]) => [id, { score }])));
  const [openedWith] = useState(results);
  const [go, setGo] = useState(() => {
    const scores = scoresOf(savedData);
    const now = obj(savedData)._now;
    const atIn = (list) => (now ? list.findIndex((it) => !!stateOf(now, it, safeModel(it), solo)) : -1);
    const first = items.filter((it) => scores[it.id] == null);
    if (first.length) {
      const at = atIn(first);
      return { ids: first.map((it) => it.id), pos: Math.max(at, 0), kind: 'first', resumed: at >= 0 };
    }
    const fix = items.filter((it) => scores[it.id] < 1);
    const at = atIn(fix);
    return at >= 0 ? { ids: fix.map((it) => it.id), pos: at, kind: 'redo', resumed: true } : null;
  });
  const item = go ? items.find((it) => it.id === go.ids[go.pos]) : null;
  const model = useMemo(() => (item ? safeModel(item) : null), [item]);
  const [S, setS] = useState(() => (item && model ? (go?.resumed && stateOf(obj(savedData)._now, item, model, solo)) || blankState(model, solo) : null));
  const [ended, setEnded] = useState(false);
  const set = (patch) => setS((s) => ({ ...s, ...(typeof patch === 'function' ? patch(s) : patch) }));

  /* ---------------------------------------------------------- saving */
  const summary = (res) => {
    const cleared = items.reduce((sum, it) => sum + (res[it.id]?.score || 0), 0);
    const raw = items.length ? Math.round((cleared / items.length) * 10) : 0;
    const blob = Object.fromEntries(items.filter((it) => res[it.id]).map((it) => [it.id, res[it.id].score]));
    const log = items.map((it) => ({ itemId: it.id, correct: res[it.id]?.score === 1 }));
    return { raw, blob, log };
  };
  const started = S && model && (S.stage !== (solo ? 'solo' : firstGuided(model)) || S.crossed.length > 0
    || Object.values(S.entries).some((v) => String(v ?? '').trim()) || S.slipped);
  const blobNow = () => {
    const { raw, blob, log } = summary(results);
    if (!item || !S || S.stage === 'done' || !started) return { raw, blob, log };
    const keep = { ...S };
    delete keep.sel; delete keep.bad; delete keep.solo;
    return { raw, log, blob: { ...blob, _now: { id: item.id, sig: sigOf(item), s: keep } } };
  };
  const latest = useRef(null);
  useEffect(() => { latest.current = () => { const { raw, blob, log } = blobNow(); onProgress?.(raw, blob, { items: log }); }; });
  const pending = useRef(null);
  const flush = () => { if (pending.current) { clearTimeout(pending.current); pending.current = null; latest.current?.(); } };
  useEffect(() => {
    if (!go || !S || S.stage === 'done' || !started) return undefined;
    pending.current = setTimeout(() => { pending.current = null; latest.current?.(); }, 800);
    return () => { clearTimeout(pending.current); };
  }, [go, S, started]);
  useEffect(() => {
    const hide = () => { if (document.visibilityState === 'hidden') flush(); };
    window.addEventListener('pagehide', flush);
    document.addEventListener('visibilitychange', hide);
    return () => { window.removeEventListener('pagehide', flush); document.removeEventListener('visibilitychange', hide); };
  }, []);

  const focus = (id) => setTimeout(() => document.getElementById(`${UID}-${id}`)?.focus(), 30);
  const focusNow = (id) => document.getElementById(`${UID}-${id}`)?.focus();

  if (!items.length || (go && (!model || !S))) {
    return (
      <div className="h-screen bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center p-6 text-center">
        <div className="w-16 h-16 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center mb-4">
          <Construction className="w-8 h-8" style={{ color: INK }} strokeWidth={2.5} />
        </div>
        <h2 className="text-2xl font-black text-slate-800 dark:text-slate-100 mb-2">{t.noItems}</h2>
        <button type="button" onClick={onQuit} className={`mt-4 px-6 py-3 text-white text-base ${btn}`} style={{ backgroundColor: INK, borderColor: INK_DARK }}>{t.back}</button>
      </div>
    );
  }

  const completeItem = (wasHelped) => {
    const next = { ...results, [item.id]: { score: Math.max(results[item.id]?.score || 0, wasHelped ? 0.5 : 1) } };
    setResults(next);
    const { raw, blob, log } = summary(next);
    onProgress?.(raw, blob, { items: log });
  };
  const finish = () => {
    if (ended) return;
    setEnded(true);
    const { raw, blob, log } = blobNow();
    onComplete?.(raw, blob, { items: log });
  };
  const answered = results !== openedWith && Object.keys(results).length;
  const quit = () => { if (answered) { finish(); return; } flush(); onQuit?.(); };
  const firstBox = (m) => (solo ? 'an' : firstGuided(m) === 'multiply' ? 'n' : null);
  const begin = (list, kind) => {
    if (!list.length) return;
    const m = safeModel(list[0]);
    setS(blankState(m, solo));
    setGo({ ids: list.map((it) => it.id), pos: 0, kind, resumed: false });
    if (firstBox(m)) focus(firstBox(m));
  };
  const goNext = () => {
    if (go.pos >= go.ids.length - 1) { setGo(null); return; }
    const nextItem = items.find((it) => it.id === go.ids[go.pos + 1]);
    const m = safeModel(nextItem);
    setS(blankState(m, solo));
    setGo({ ...go, pos: go.pos + 1, resumed: false });
    if (firstBox(m)) focus(firstBox(m));
  };

  const chipStates = (nowId) => items.map((it, i) => ({
    key: it.id, n: i + 1,
    state: it.id === nowId ? 'now' : results[it.id]?.score === 1 ? 'clean' : results[it.id] ? 'help' : 'todo',
  }));
  const title = pick(pool?.title, pool?.titleFr) || t.headCross;

  /* ---------------------------------------------------------- the end of a go */
  if (!go) {
    const clean = items.filter((it) => results[it.id]?.score === 1).length;
    const half = items.filter((it) => results[it.id] && results[it.id].score < 1).length;
    return (
      <div className="h-screen supports-[height:100dvh]:h-[100dvh] flex flex-col bg-slate-50 dark:bg-slate-950 font-sans">
        <TopBar onQuit={quit} modeTitle={title} current={items.length} total={items.length} lang={toggleLang ? lang : undefined} onLangToggle={toggleLang} />
        <main className="flex-1 min-h-0 overflow-y-auto flex flex-col">
          <EndCard lang={lang} large={large} states={chipStates(null)} clean={clean} helped={half} total={items.length}
            onRedo={() => begin(items.filter((it) => results[it.id] && results[it.id].score < 1), 'redo')}
            onAgain={() => begin(items, 'again')}
            onBack={() => (answered ? finish() : onQuit?.())} />
        </main>
      </div>
    );
  }

  /* ---------------------------------------------------------- one problem */
  const done = S.stage === 'done';
  const N = S.nums;
  const settle = () => { if (go.resumed) setGo({ ...go, resumed: false }); };
  const edit = (key, v) => {
    settle();
    set((s) => ({
      entries: { ...s.entries, [key]: v },
      marks: s.marks[key] === 'bad' ? { ...s.marks, [key]: undefined } : s.marks,
      msg: s.msg && (s.msg.tone === 'bad' || s.msg.tone === 'info') ? null : s.msg,
    }));
  };
  const end = (patch = {}) => {
    const helped = patch.helped ?? S.helped;
    set({ ...patch, stage: 'done', sel: null, pair: null, bad: [] });
    completeItem(helped);
  };
  const toMultiply = (patch) => { set({ stage: 'multiply', sel: null, pair: null, bad: [], ...patch }); focus('n'); };

  // A wrong answer at a stage: named, counted; the second at the same stage is shown.
  const wrong = (key, msg, patch = {}) => {
    const n = (S.wrongs[key] || 0) + 1;
    if (n >= 2) { showMe({ wrongs: { ...S.wrongs, [key]: n }, slipped: true }); return; }
    set({ ...patch, msg: { tone: 'bad', ...msg }, wrongs: { ...S.wrongs, [key]: n }, slipped: true });
  };

  const dividedNow = (g, pair, extra = {}) => {
    const nums = divided(N, pair, g);
    const crossed = [...S.crossed, { ...pair, g }];
    set({ ...extra, stage: 'pair', nums, crossed, pair: null, sel: null, bad: [], entries: {}, marks: {} });
  };

  // Multiply, level 3 of the general task: the answer alone; a slip opens the stages.
  const openSteps = (kind) => {
    const key = { added: 'soloAdded', divided: 'soloDivided', zero: 'soloZero', other: 'soloOther', steps: 'soloSteps' }[kind];
    const first = firstGuided(model);
    const msg = { tone: 'shown', ...(first === 'multiply' && kind === 'steps' ? inAll('nothingAtAll') : inAll(key)) };
    set({ stage: first, msg, slipped: kind !== 'steps' || S.slipped, entries: {}, marks: {}, sel: null, pair: null, bad: [] });
    if (first === 'multiply') focus('n');
  };

  const tap = (p) => {
    if (S.stage !== 'pair') return;
    settle();
    if (!S.sel) { set({ sel: p, bad: [], msg: { tone: 'info', ...inAll('picked', N[p]) } }); return; }
    const v = judgePair(N, S.sel, p);
    if (v === 'again') { set({ sel: null, msg: null }); return; }
    if (v === 'ok') {
      const top = isTop(S.sel) ? S.sel : p;
      const bottom = top === S.sel ? p : S.sel;
      set({ stage: 'divide', pair: { top, bottom }, sel: null, bad: [], entries: {}, marks: {}, msg: { tone: 'ok', ...inAll('paired', N[top], N[bottom]) } });
      focus('g');
      return;
    }
    const msg = v === 'noCommon' ? inAll('noCommon', N[S.sel], N[p]) : inAll(v);
    wrong('pair', msg, { sel: null, bad: [S.sel, p] });
  };

  const nothingElse = () => {
    settle();
    if (openPairs(N).length) { wrong('pair', inAll('more'), { sel: null, bad: [] }); return; }
    toMultiply({ msg: { tone: 'ok', ...inAll('noneLeft') } });
  };

  const showMe = (extra = {}) => {
    settle();
    if (S.stage === 'solo') { openSteps('steps'); return; }
    if (S.stage === 'pair') {
      const p = openPairs(N)[0];
      if (!p) { toMultiply({ ...extra, helped: true, msg: { tone: 'shown', ...inAll('shownNone') } }); return; }
      set({ ...extra, stage: 'divide', pair: { top: p.top, bottom: p.bottom }, sel: null, bad: [], entries: {}, marks: {}, helped: true,
        msg: { tone: 'shown', ...inAll('shownPair', N[p.top], N[p.bottom]) } });
      focus('g');
      return;
    }
    if (S.stage === 'divide') {
      const g = gcd(N[S.pair.top], N[S.pair.bottom]);
      dividedNow(g, S.pair, { ...extra, helped: true, msg: { tone: 'shown', ...inAll('shownDivide', g) } });
      return;
    }
    if (S.stage === 'multiply') {
      const n = N['a.n'] * N['b.n'];
      const d = N['a.d'] * N['b.d'];
      end({ ...extra, helped: true, entries: { ...S.entries, n: String(n), d: String(d) }, marks: { n: 'shown', d: 'shown' }, msg: { tone: 'shown', ...inAll('shownMultiply') } });
    }
  };

  const hint = () => {
    settle();
    const key = S.stage === 'solo' ? inAll('hintSolo')
      : S.stage === 'pair' ? (S.crossed.length ? inAll('hintPairMore') : Number(item.level) === 1 && !solo ? inAll('hintPairSame') : inAll('hintPair'))
        : S.stage === 'divide' ? inAll('hintDivide', N[S.pair.top], N[S.pair.bottom])
          : inAll('hintMultiply');
    set({ msg: { tone: 'info', ...key } });
  };

  const check = () => {
    settle();
    const E = S.entries;
    if (S.stage === 'solo') {
      const n = num(E.an);
      const d = num(E.ad);
      if (n == null || d == null) { set({ msg: { tone: 'info', ...inAll('fillAll') } }); return; }
      const j = judgeAnswer(model, [n, d]);
      if (j.verdict === 'right') {
        // Right pays in full; the picture then shows the cancelling (Mr. Bowen, 30 November 2026).
        const [N2, D2] = model.answer;
        const msg = !j.simplest ? inAll('rightNotSimplest', n, d, N2, D2) : model.pairs.length ? inAll('rightSolo') : null;
        end({ solo: true, typed: [n, d], nums: { ...model.after }, crossed: model.pairs.map(({ top, bottom, g }) => ({ top, bottom, g })),
          marks: { an: 'good', ad: 'good' }, msg: msg ? { tone: 'ok', ...msg } : null });
        return;
      }
      openSteps(j.verdict);
      return;
    }
    if (S.stage === 'divide') {
      const g = num(E.g);
      const a = num(E.t);
      const b = num(E.b);
      if (g == null || a == null || b == null) { set({ msg: { tone: 'info', ...inAll('fillAll') } }); return; }
      const x = N[S.pair.top];
      const y = N[S.pair.bottom];
      if (g <= 1) { wrong('divide', inAll('one'), { marks: { g: 'bad' } }); return; }
      if (x % g || y % g) { wrong('divide', inAll('notInto', g, x % g ? x : y), { marks: { g: 'bad' } }); return; }
      const marks = { g: 'good', t: a === x / g ? 'good' : 'bad', b: b === y / g ? 'good' : 'bad' };
      if (marks.t === 'bad' || marks.b === 'bad') {
        const zero = (marks.t === 'bad' && a === 0) || (marks.b === 'bad' && b === 0);
        wrong('divide', zero ? inAll('zero') : inAll('divWrong', marks.t === 'bad' ? x : y, g), { marks });
        return;
      }
      dividedNow(g, S.pair, { msg: { tone: 'ok', ...inAll('dividedOk', x, y, g) } });
      return;
    }
    if (S.stage === 'multiply') {
      const n = num(E.n);
      const d = num(E.d);
      if (n == null || d == null) { set({ msg: { tone: 'info', ...inAll('fillAll') } }); return; }
      const wantN = N['a.n'] * N['b.n'];
      const wantD = N['a.d'] * N['b.d'];
      const marks = { n: n === wantN ? 'good' : 'bad', d: d === wantD ? 'good' : 'bad' };
      if (marks.n === 'good' && marks.d === 'good') { end({ marks }); return; }
      const st = model.nums;
      const msg = (n === N['a.n'] + N['b.n'] || d === N['a.d'] + N['b.d']) ? inAll('addedNotMult')
        : S.crossed.length && n === st['a.n'] * st['b.n'] && d === st['a.d'] * st['b.d'] ? inAll('usedOld')
          : inAll('multWrong');
      wrong('multiply', msg, { marks });
    }
  };

  /* ---------------------------------------------------------- what the screen shows */
  const kitMsg = S.msg && say(S.msg) ? { tone: S.msg.tone, en: say(S.msg), vn: say(S.msg), fr: say(S.msg) } : null;
  const guided = firstGuided(model) === 'pair' ? ['pair', 'divide', 'multiply'] : ['multiply'];
  const pills = S.stage === 'solo' ? ['solo'] : guided;
  const pillAt = pills.indexOf(S.stage);
  const stepPills = pills.map((k, i) => ({ key: k, label: t.stage[k], state: done || i < pillAt ? 'done' : i === pillAt ? 'now' : 'todo' }));
  const story = pick(item.context, item.contextFr);
  const levelInfo = (pool?.levels || []).find((l) => l.level === item.level);
  const levelName = levelInfo ? pick(levelInfo.name, levelInfo.nameFr) : null;
  const cleared = items.reduce((sum, it) => sum + (results[it.id]?.score || 0), 0);
  const isLast = go.pos >= go.ids.length - 1;
  const unitTex = item.unit ? `\\text{ ${item.unit === 'm²' ? 'm}^2' : `${item.unit}}`}` : '';
  const answerShown = done ? model.answer : null;
  const doneColour = S.helped ? '#f59e0b' : '#58cc02';
  const lineOf = (it) => {
    const m = safeModel(it);
    const small = (tex) => tex.replace(/\\dfrac/g, '\\tfrac');
    return small(results[it.id] ? `${sumTex(it)} = ${fracTex(m.answer)}` : `${sumTex(it)} = \\;?`);
  };

  let stageTitle = '';
  let stageSub = '';
  let body = null;
  if (S.stage === 'solo') {
    stageTitle = t.soloTitle;
    stageSub = t.soloSub;
    body = (
      <div dir="ltr" className="flex items-center justify-center gap-3">
        <Sign>=</Sign>
        <StackBox top={<NumBox id="an" value={S.entries.an} mark={S.marks.an} onChange={(v) => edit('an', v)} onEnter={() => focusNow('ad')} label={t.top} />}
          bottom={<NumBox id="ad" value={S.entries.ad} mark={S.marks.ad} onChange={(v) => edit('ad', v)} onEnter={check} label={t.bottom} />} />
        {item.unit && <span className="text-2xl font-black text-slate-500 dark:text-slate-300">{item.unit}</span>}
      </div>
    );
  } else if (S.stage === 'pair') {
    stageTitle = S.crossed.length ? t.pairTitleMore : t.pairTitle;
    stageSub = S.crossed.length ? t.pairSubMore : Number(item.level) === 1 && !solo ? t.pairSubSame : t.pairSub;
    body = S.crossed.length ? (
      <div className="flex justify-center">
        <button type="button" onClick={nothingElse}
          className={`inline-flex items-center gap-2 px-4 py-3 text-sm ${btn} border-2 border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200`}>
          <XIcon className="w-4 h-4" strokeWidth={3} /> {t.nothing}
        </button>
      </div>
    ) : null;
  } else if (S.stage === 'divide') {
    const x = N[S.pair.top];
    const y = N[S.pair.bottom];
    const gShown = num(S.entries.g) ?? '?';
    stageTitle = t.divideTitle(x, y);
    stageSub = t.divideSub;
    body = (
      <div dir="ltr" className="flex flex-col items-center gap-3">
        <div className="flex items-center gap-3">
          <span className="text-base sm:text-lg font-black text-slate-600 dark:text-slate-300">{t.divBy}</span>
          <NumBox id="g" value={S.entries.g} mark={S.marks.g} onChange={(v) => edit('g', v)} onEnter={() => focusNow('t')} label={t.divBy} />
        </div>
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-2xl sm:text-3xl font-black text-slate-800 dark:text-slate-100 tabular-nums">
          <span className="inline-flex items-center gap-2">{x} <Sign>÷</Sign> <span className="text-orange-700 dark:text-orange-300">{gShown}</span> <Sign>=</Sign>
            <NumBox id="t" value={S.entries.t} mark={S.marks.t} onChange={(v) => edit('t', v)} onEnter={() => focusNow('b')} label={`${x} ÷ ${gShown}`} /></span>
          <span className="inline-flex items-center gap-2">{y} <Sign>÷</Sign> <span className="text-orange-700 dark:text-orange-300">{gShown}</span> <Sign>=</Sign>
            <NumBox id="b" value={S.entries.b} mark={S.marks.b} onChange={(v) => edit('b', v)} onEnter={check} label={`${y} ÷ ${gShown}`} /></span>
        </div>
      </div>
    );
  } else if (S.stage === 'multiply') {
    const was = (p) => N[p] !== model.nums[p];
    stageTitle = t.multiplyTitle;
    stageSub = t.multiplySub;
    body = (
      <div dir="ltr" className="flex flex-wrap items-center justify-center gap-3">
        <Frac n={N['a.n']} d={N['a.d']} struck={{ n: was('a.n'), d: was('a.d') }} />
        <Sign>×</Sign>
        <Frac n={N['b.n']} d={N['b.d']} struck={{ n: was('b.n'), d: was('b.d') }} />
        <Sign>=</Sign>
        <StackBox top={<NumBox id="n" value={S.entries.n} mark={S.marks.n} onChange={(v) => edit('n', v)} onEnter={() => focusNow('d')} label={t.top} />}
          bottom={<NumBox id="d" value={S.entries.d} mark={S.marks.d} onChange={(v) => edit('d', v)} onEnter={check} label={t.bottom} />} />
        {item.unit && <span className="text-2xl font-black text-slate-500 dark:text-slate-300">{item.unit}</span>}
      </div>
    );
  }

  const working = `${workingTex(item, model)}${unitTex}`;
  // The sum, big, in the step's place: tapped in the pair stage, crossed out as it goes.
  const picture = (
    <div dir="ltr" className="flex justify-center">
      <SumPicture item={item} start={model.nums} nums={N} crossed={S.crossed} sel={S.sel} pair={S.stage === 'divide' ? S.pair : null}
        bad={S.bad || []} answer={answerShown} unit={item.unit} tappable={S.stage === 'pair'} onTap={tap} t={t} />
    </div>
  );
  // Only the answer typed alone keeps its note on the finished card ("Right: 12/63 is 4/21 …").
  const doneNote = done && S.solo && S.msg && say(S.msg) ? say(S.msg) : null;

  return (
    <div className="h-screen supports-[height:100dvh]:h-[100dvh] flex flex-col bg-slate-50 dark:bg-slate-950 font-sans transition-colors duration-300">
      <TopBar onQuit={quit} modeTitle={title} current={go.pos + 1} total={go.ids.length} lang={toggleLang ? lang : undefined} onLangToggle={toggleLang} />
      <main className="flex-1 min-h-0 overflow-y-auto flex flex-col">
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
          <ProgressChips states={chipStates(item.id)} ink={INK} large={large} />
        </div>
        <div className="sp-layout sp-board max-w-6xl flex-1 w-full mx-auto p-3 sm:p-5">
          <div className="sp-q flex flex-col gap-3">
            <QuestionCard ink={INK} icon={XIcon} head={solo ? t.headAny : t.headCross}
              doneText={`${cleared % 1 === 0 ? cleared : cleared.toFixed(1)} / ${items.length} ${t.solved}`}
              levelWord={t.level} level={item.level || null} levelName={levelName}
              context={story ? <StepText text={story} /> : null}
              question={solo ? t.questionAny : t.questionCross}
              big={<div dir="ltr"><SafeInlineMath math={`${sumTex(item)} = ${done ? fracTex(model.answer) : '\\;?'}`} /></div>} />
          </div>
          <div className="sp-step">
            {!done ? (
              <div className="h-full rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm p-3 sm:p-5 flex flex-col gap-3">
                <StepPanel plain ink={INK} lang={lang} steps={stepPills} n={pillAt + 1} title={stageTitle} sub={stageSub} msg={kitMsg}>
                  {picture}
                  {body && <div className="py-2 lg:py-4">{body}</div>}
                </StepPanel>
              </div>
            ) : (
              <div className="h-full rounded-2xl border-2 shadow-sm overflow-hidden animate-in fade-in zoom-in-95 duration-300 bg-white dark:bg-slate-900 flex flex-col" style={{ borderColor: doneColour }}>
                <div className="px-4 py-3 flex items-center gap-3 text-white" style={{ backgroundColor: doneColour }}>
                  {S.helped ? <Lightbulb className="w-6 h-6 shrink-0" strokeWidth={2.5} /> : <Trophy className="w-6 h-6 shrink-0" strokeWidth={2.5} />}
                  <div className={`font-black ${large ? 'text-xl' : ''}`}>{S.helped ? t.helped : S.slipped ? t.slipped : t.clean}</div>
                </div>
                <div className="flex-1 p-3 sm:p-5 flex flex-col justify-center gap-4">
                  {picture}
                  {doneNote && (
                    <div className="flex items-start gap-2 rounded-xl px-3 py-2 text-sm font-bold leading-snug border bg-[#effbe5] border-[#c7e9a8] text-[#2f5d00] dark:bg-lime-950/30 dark:border-lime-900 dark:text-lime-200">
                      <Check className="w-4 h-4 shrink-0 mt-0.5" strokeWidth={3} /><span>{doneNote}</span>
                    </div>
                  )}
                  <div>
                    <div className="mb-1.5 flex items-center gap-2 text-[11px] font-black uppercase tracking-widest" style={{ color: INK }}><Pencil className="w-4 h-4" strokeWidth={3} /> {S.solo ? t.bookCheck : t.bookCopy}</div>
                    <div className="flex items-center justify-center rounded-xl border-2 p-3 min-w-0" style={{ borderColor: INK, backgroundColor: 'rgba(194,94,18,0.07)' }}>
                      <div dir="ltr" className="text-xl sm:text-2xl text-slate-900 dark:text-slate-100 overflow-x-auto overflow-y-hidden py-1"><SafeInlineMath math={working} /></div>
                    </div>
                  </div>
                  {model.pairs.length > 0 && (
                    <div dir="ltr" className="flex flex-wrap items-center justify-center gap-2 text-sm font-bold text-slate-500 dark:text-slate-400">
                      <span>{t.longWay}</span>
                      <span className="text-base"><SafeInlineMath math={`${sumTex({ ...item, of: false })} = ${longWayTex(model)}`} /></span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
          <div className="sp-work">
            <div className="h-full rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm p-2.5 sm:p-3">
              <div className="px-2 pb-1 text-[11px] font-black uppercase tracking-widest text-slate-400">{t.yourAnswers}</div>
              <ol className="grid grid-cols-2 gap-x-3">
                {items.map((it, i) => {
                  const r = results[it.id];
                  return (
                    <li key={it.id} className={`flex items-center gap-2 px-2 py-0.5 rounded-lg border-b border-slate-100 dark:border-slate-800 ${it.id === item.id ? 'bg-orange-50 dark:bg-orange-900/20' : ''}`}>
                      <span className="w-5 text-end text-xs font-black text-slate-300 dark:text-slate-600 tabular-nums">{i + 1}</span>
                      <span dir="ltr" className={`min-w-0 flex-1 overflow-x-auto overflow-y-hidden ${large ? 'text-lg' : 'text-base'} ${r ? 'text-slate-800 dark:text-slate-100' : 'text-slate-300 dark:text-slate-600'}`}><SafeInlineMath math={lineOf(it)} /></span>
                      {r?.score === 1 && <Check className="w-4 h-4 shrink-0 text-[#58a700]" strokeWidth={4} />}
                      {r && r.score < 1 && <Lightbulb className="w-4 h-4 shrink-0 text-amber-500" strokeWidth={2.5} />}
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
          <div className="sp-bar">
            {!done ? (
              <ActionBar lang={lang} large={large} onHint={hint} onShowMe={() => showMe()}
                onCheck={S.stage === 'pair' ? undefined : check} checkLabel={t.check} />
            ) : (
              <ActionBar lang={lang} large={large} next={{ label: isLast ? t.finish : t.next, ink: INK, onClick: goNext }} />
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
