import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Construction, History, Lightbulb, RotateCcw, Trophy, Pencil, Scissors, Calculator } from 'lucide-react';
import TopBar from '../components/TopBar';
import useLang from '../hooks/useLang';
import useLarge from '../hooks/useLarge';
import { tr } from '../utils/lang';
import { SafeInlineMath } from '../components/notes/SafeMath.jsx';
import { StepPanel } from '../components/math/StepKit.jsx';
import { ProgressChips, ActionBar, EndCard } from '../stepPractice/parts.jsx';
import StepText from '../stepPractice/StepText.jsx';
import {
  crossModel, openPairs, judgeAnswer, judgeBoard, judgeInto, judgeFactor, cancelKind, pairAt, intoPlaces, cancelAll,
  workingTex, longWayTex, sumTex, fracTex, isTop, gcd, PLACES,
} from '../utils/multiplyFractions';

/* ------------------------------------------------------------------ *
 * CROSS-CANCEL and MULTIPLY — multiplying two fractions on one board (Maths 7.3).
 *
 * Built 30 November 2026, rebuilt 1 December 2026. Mr. Bowen on the first version: "very
 * unpolished … you really should just have them be able to click things more easily to
 * cancel out. Saying what you're dividing by feels redundant on the initial exercise where
 * it's the whole numerator." The plan and a mock-up of this board were approved first.
 *
 * Reads a pool { title, titleFr, titleHe, mode: 'cross' | 'any', levels, items } (the unit's
 * `cancel` and `multiply`); an item is its two fractions (utils/multiplyFractions.js).
 *
 * The sum is drawn once, big, and the student works on it:
 *   tap a number   it pairs with the number across the × (a dashed diagonal). What the pair
 *                  asks for depends on its numbers (cancelKind):
 *                    same    3 and 3: both crossed out to 1 at once, nothing to type
 *                    into    2 and 8: the 2 crossed out to 1 at once; one box on the sum for
 *                            what 8 becomes
 *                    factor  4 and 6: a box beside each for what it becomes; any common
 *                            factor counts (a smaller one leaves the pair to cancel again)
 *                    none    5 and 1: a slip, named
 *   the answer     two boxes where the "?" was. Cross-cancel shows them after the first
 *                  cancel; a right amount that can still cancel is pointed out, not passed,
 *                  so there is no "Nothing else cancels" button. Multiply shows them from
 *                  the start: tapping to cancel is optional, any fraction of the right amount
 *                  pays in full, and the board then shows the cancelling ("if they type the
 *                  correct answer, still show the canceling, but give them points").
 *
 * Help as on Make Them Match: Hint says what to do and marks nothing; Show me does the next
 * step (a cancel, or the answer); a second wrong at the same step does it too. A problem with
 * anything shown pays half; fixed alone it pays in full. Saved after every change:
 *   blob = { [itemId]: 1 | 0.5, _now: { id, sig, s } }
 * The end screen offers to redo the ones paid half. Score out of 10.
 *
 * Colours: the first fraction teal, the second purple, everything cancelled orange (as on
 * the 7.3 deck), the answer green. English, French and Hebrew (Hebrew right to left; the
 * board stays left to right).
 * ------------------------------------------------------------------ */

const NB = String.fromCharCode(0xa0);
const LRI = String.fromCharCode(0x2066);
const PDI = String.fromCharCode(0x2069);
const iso = (s) => `${LRI}${s}${PDI}`;

const INK = '#c25e12';
const INK_DARK = '#9a4a0e';
const UID = 'xc';
const CUT = '#c25e12';
const GREEN = '#2f6b12';
const STRUCK = '#a3adb8';
const COL = { a: '#0087a8', b: '#7b3fa8' };
const TILE = { a: '#e7f5f9', b: '#f4eefa' };
const ROSE = '#e11d48';
const FONT = "Inter, 'Segoe UI', system-ui, sans-serif";

const T = {
  en: {
    headCross: 'Cancel first, then multiply', headAny: 'Multiply two fractions',
    questionCross: 'Cancel first. Then multiply.', questionAny: 'Multiply. Cancel first if you like.',
    stage: { cancel: 'Cancel', multiply: 'Multiply', solo: 'Answer' },
    tapTitle: 'Tap a number that cancels.',
    tapSubSame: 'Look for the same number on a top and a bottom, across the ×.',
    tapSub: 'It cancels with the number across the ×.',
    intoTitle: (big) => `What does ${big} become?`,
    intoSub: (small, big) => `${small} becomes 1. Divide ${big} by ${small}.`,
    factorTitle: 'Divide both by the same number.',
    factorSub: (x, y) => `Write what ${x} and ${y} become.`,
    multTitle: 'Multiply what is left.',
    multSub: 'Top × top, bottom × bottom. Or tap another pair that cancels.',
    soloTitle: 'Work it out. Then type the answer.',
    soloSub: 'Cancel first or at the end: both are fine. You can tap a number to cancel it here.',
    okSame: (x) => `Right: ${x} ÷ ${x} = 1. Both become 1.`,
    okInto: (big, small, v) => `Right: ${small} ÷ ${small} = 1 and ${big} ÷ ${small} = ${v}.`,
    okFactor: (x, y, g) => `Right: ${x} and ${y} ÷ ${g}.`,
    noCommon: (x, y) => `Only 1 goes into both ${x} and ${y}.`,
    isOne: 'That number is already 1.',
    zero: 'A number ÷ itself is 1, not 0.',
    took: (big, small) => `You took away. Divide: ${big} ÷ ${small}.`,
    intoWrong: (big, small) => `${big} ÷ ${small}: look again.`,
    factorSame: '÷ 1 changes nothing. Divide both by a number bigger than 1.',
    factorNone: (x, y) => `Divide ${x} and ${y} by a number that goes into both.`,
    factorMismatch: (x, y, g, a) => `${x} ÷ ${g} = ${a}, so divide ${y} by ${g} too.`,
    fillAll: 'Fill every box first.',
    moreCancel: 'The right amount, but it can be simpler: a top and a bottom still cancel.',
    notSimplest: 'The right amount, but not in its simplest form.',
    added: 'You added. Multiply: top × top, bottom × bottom.',
    multWrong: 'Multiply again: top × top, bottom × bottom.',
    soloDivided: 'You multiplied a top by the other bottom. Multiply top × top, bottom × bottom.',
    soloZero: 'A crossed-out number is 1, not 0.',
    soloOther: 'Not quite. Cancel on the sum, then multiply.',
    rightNotSimplest: (n, d, N, D) => `Right: ${n}/${d} is ${N}/${D}. Here it is, cancelled first.`,
    rightSolo: 'Right. Here is the cancelling.',
    rightRest: 'Right. Here is the rest of the cancelling.',
    hintSame: 'Look for the same number on a top and on the bottom across the ×.',
    hintPair: 'Say the times tables of a top and of the bottom across the ×. Is a number in both?',
    hintInto: (big, small) => `How many ${small}s make ${big}?`,
    hintFactor: (x, y) => `Which number goes into both ${x} and ${y}? Try 2, 3 and 5.`,
    hintMore: 'Check both diagonals for a pair that still cancels. Then multiply only the numbers that are not crossed out.',
    hintMultiply: 'Use only the numbers that are not crossed out: top × top, bottom × bottom.',
    hintSolo: 'Look across the × for a top and a bottom that share a number. Cancel them. Then multiply the tops and the bottoms.',
    shownCancel: (x, y, g) => `Shown: ${x} and ${y} ÷ ${g}.`,
    shownMultiply: 'Shown: top × top, bottom × bottom.',
    clean: 'Every step right first time.', slipped: 'Done: a wrong turn, and you found it yourself.', helped: 'Done, with a step or two shown to you.',
    bookCopy: 'Copy this into your book', bookCheck: 'Check your book against this', longWay: 'The long way:',
    top: 'top', bottom: 'bottom', becomes: (x) => `what ${x} becomes`, answerTop: 'top of the answer', answerBottom: 'bottom of the answer',
    check: 'Check', next: 'Next question', finish: 'Finish', solved: 'done', level: 'Level',
    yourAnswers: 'Your answers', resumed: 'Picked up where you left off.', redoing: 'Redo', ofN: (i, n) => `${i} of ${n}`,
    noItems: 'No questions yet', back: 'Back',
  },
  fr: {
    headCross: 'Simplifie, puis multiplie', headAny: 'Multiplier deux fractions',
    questionCross: 'Simplifie d’abord. Puis multiplie.', questionAny: 'Multiplie. Tu peux simplifier d’abord.',
    stage: { cancel: 'Simplifier', multiply: 'Multiplier', solo: 'Réponse' },
    tapTitle: 'Touche un nombre qui se simplifie.',
    tapSubSame: 'Cherche le même nombre en haut et en bas, de part et d’autre du ×.',
    tapSub: 'Il se simplifie avec le nombre de l’autre côté du ×.',
    intoTitle: (big) => `Que devient ${big}${NB}?`,
    intoSub: (small, big) => `${small} devient 1. Divise ${big} par ${small}.`,
    factorTitle: 'Divise les deux par le même nombre.',
    factorSub: (x, y) => `Écris ce que deviennent ${x} et ${y}.`,
    multTitle: 'Multiplie ce qui reste.',
    multSub: 'Haut × haut, bas × bas. Ou touche une autre paire qui se simplifie.',
    soloTitle: 'Calcule. Puis écris la réponse.',
    soloSub: `Simplifie avant ou à la fin${NB}: les deux sont justes. Tu peux toucher un nombre pour le simplifier ici.`,
    okSame: (x) => `Juste${NB}: ${x} ÷ ${x} = 1. Les deux deviennent 1.`,
    okInto: (big, small, v) => `Juste${NB}: ${small} ÷ ${small} = 1 et ${big} ÷ ${small} = ${v}.`,
    okFactor: (x, y, g) => `Juste${NB}: ${x} et ${y} ÷ ${g}.`,
    noCommon: (x, y) => `Seul 1 va dans ${x} et dans ${y}.`,
    isOne: 'Ce nombre vaut déjà 1.',
    zero: 'Un nombre ÷ lui-même = 1, pas 0.',
    took: (big, small) => `Tu as soustrait. Divise${NB}: ${big} ÷ ${small}.`,
    intoWrong: (big, small) => `${big} ÷ ${small}${NB}: regarde encore.`,
    factorSame: '÷ 1 ne change rien. Divise les deux par un nombre plus grand que 1.',
    factorNone: (x, y) => `Divise ${x} et ${y} par un nombre qui va dans les deux.`,
    factorMismatch: (x, y, g, a) => `${x} ÷ ${g} = ${a}, donc divise aussi ${y} par ${g}.`,
    fillAll: 'Remplis d’abord chaque case.',
    moreCancel: `La bonne quantité, mais on peut simplifier encore${NB}: un haut et un bas se simplifient encore.`,
    notSimplest: 'La bonne quantité, mais pas sous sa forme la plus simple.',
    added: `Tu as additionné. Multiplie${NB}: haut × haut, bas × bas.`,
    multWrong: `Multiplie encore${NB}: haut × haut, bas × bas.`,
    soloDivided: 'Tu as multiplié un haut par le bas de l’autre fraction. Multiplie haut × haut, bas × bas.',
    soloZero: 'Un nombre barré devient 1, pas 0.',
    soloOther: 'Pas tout à fait. Simplifie sur le calcul, puis multiplie.',
    rightNotSimplest: (n, d, N, D) => `Juste${NB}: ${n}/${d}, c’est ${N}/${D}. La voici, simplifiée d’abord.`,
    rightSolo: 'Juste. Voici la simplification.',
    rightRest: 'Juste. Voici le reste de la simplification.',
    hintSame: 'Cherche le même nombre en haut d’une fraction et en bas de l’autre.',
    hintPair: `Dis la table d’un haut et du bas de l’autre côté du ×. Un nombre est-il dans les deux${NB}?`,
    hintInto: (big, small) => `Combien de fois ${small} va dans ${big}${NB}?`,
    hintFactor: (x, y) => `Quel nombre va dans ${x} et dans ${y}${NB}? Essaie 2, 3 et 5.`,
    hintMore: `Vérifie les deux diagonales${NB}: une paire se simplifie-t-elle encore${NB}? Puis multiplie seulement les nombres qui ne sont pas barrés.`,
    hintMultiply: `Utilise seulement les nombres qui ne sont pas barrés${NB}: haut × haut, bas × bas.`,
    hintSolo: 'Cherche de part et d’autre du × un haut et un bas qui ont un nombre en commun. Simplifie-les. Puis multiplie les hauts et les bas.',
    shownCancel: (x, y, g) => `Montré${NB}: ${x} et ${y} ÷ ${g}.`,
    shownMultiply: `Montré${NB}: haut × haut, bas × bas.`,
    clean: 'Chaque étape juste du premier coup.', slipped: `Fini${NB}: une erreur, et tu l’as trouvée toi-même.`, helped: 'Fini, avec une ou deux étapes montrées.',
    bookCopy: 'Recopie ceci dans ton cahier', bookCheck: 'Compare ton cahier avec ceci', longWay: `La méthode longue${NB}:`,
    top: 'haut', bottom: 'bas', becomes: (x) => `ce que devient ${x}`, answerTop: 'haut de la réponse', answerBottom: 'bas de la réponse',
    check: 'Vérifier', next: 'Question suivante', finish: 'Terminer', solved: 'faits', level: 'Niveau',
    yourAnswers: 'Tes réponses', resumed: 'On reprend où tu t’étais arrêté.', redoing: 'À refaire', ofN: (i, n) => `${i} sur ${n}`,
    noItems: 'Pas encore de questions', back: 'Retour',
  },
  he: {
    headCross: 'קודם מצמצמים, אחר כך כופלים', headAny: 'כפל שני שברים',
    questionCross: 'צמצמו קודם. אחר כך כפלו.', questionAny: 'כפלו. אפשר לצמצם קודם.',
    stage: { cancel: 'צמצום', multiply: 'כפל', solo: 'תשובה' },
    tapTitle: 'לחצו על מספר שאפשר לצמצם.',
    tapSubSame: 'חפשו אותו מספר במונה ובמכנה, משני צדי סימן הכפל.',
    tapSub: 'הוא מצטמצם עם המספר שמעבר לסימן הכפל.',
    intoTitle: (big) => `למה הופך ${big}?`,
    intoSub: (small, big) => `${small} הופך ל-1. חלקו את ${big} ב-${small}.`,
    factorTitle: 'חלקו את שניהם באותו מספר.',
    factorSub: (x, y) => `כתבו למה הופכים ${x} ו-${y}.`,
    multTitle: 'כפלו את מה שנשאר.',
    multSub: 'מונה כפול מונה, מכנה כפול מכנה. או לחצו על עוד זוג שמצטמצם.',
    soloTitle: 'פתרו. אחר כך כתבו את התשובה.',
    soloSub: 'אפשר לצמצם קודם או בסוף: שתי הדרכים נכונות. אפשר ללחוץ על מספר כדי לצמצם אותו כאן.',
    okSame: (x) => `נכון: ${iso(`${x} ÷ ${x} = 1`)}. שניהם הופכים ל-1.`,
    okInto: (big, small, v) => `נכון: ${iso(`${small} ÷ ${small} = 1`)} ו-${iso(`${big} ÷ ${small} = ${v}`)}.`,
    okFactor: (x, y, g) => `נכון: ${x} ו-${y} חולקו ב-${g}.`,
    noCommon: (x, y) => `רק 1 מחלק גם את ${x} וגם את ${y}.`,
    isOne: 'המספר הזה כבר 1.',
    zero: 'מספר חלקי עצמו הוא 1, לא 0.',
    took: (big, small) => `החסרתם. חלקו: ${iso(`${big} ÷ ${small}`)}.`,
    intoWrong: (big, small) => `${iso(`${big} ÷ ${small}`)}: בדקו שוב.`,
    factorSame: 'חילוק ב-1 לא משנה כלום. חלקו את שניהם במספר גדול מ-1.',
    factorNone: (x, y) => `חלקו את ${x} ואת ${y} במספר שמחלק את שניהם.`,
    factorMismatch: (x, y, g, a) => `${iso(`${x} ÷ ${g} = ${a}`)}, אז חלקו גם את ${y} ב-${g}.`,
    fillAll: 'קודם מלאו את כל התיבות.',
    moreCancel: 'הכמות נכונה, אבל אפשר לצמצם עוד: מונה ומכנה עדיין מצטמצמים.',
    notSimplest: 'הכמות נכונה, אבל זו לא הצורה המצומצמת.',
    added: 'חיברתם. כפלו: מונה כפול מונה, מכנה כפול מכנה.',
    multWrong: 'כפלו שוב: מונה כפול מונה, מכנה כפול מכנה.',
    soloDivided: 'כפלתם מונה במכנה של השבר השני. כפלו מונה כפול מונה, מכנה כפול מכנה.',
    soloZero: 'מספר מחוק הופך ל-1, לא ל-0.',
    soloOther: 'לא בדיוק. צמצמו על התרגיל, אחר כך כפלו.',
    rightNotSimplest: (n, d, N, D) => `נכון: ${iso(`${n}/${d}`)} זה ${iso(`${N}/${D}`)}. הנה התרגיל, מצומצם קודם.`,
    rightSolo: 'נכון. הנה הצמצום.',
    rightRest: 'נכון. הנה שאר הצמצום.',
    hintSame: 'חפשו אותו מספר במונה ובמכנה של השבר השני.',
    hintPair: 'אמרו את לוח הכפל של מונה ושל המכנה שמעבר לסימן הכפל. יש מספר שמופיע בשניהם?',
    hintInto: (big, small) => `כמה פעמים ${small} נכנס ב-${big}?`,
    hintFactor: (x, y) => `איזה מספר מחלק גם את ${x} וגם את ${y}? נסו 2, 3 ו-5.`,
    hintMore: 'בדקו את שני האלכסונים: יש עוד זוג שמצטמצם? אחר כך כפלו רק את המספרים שלא נמחקו.',
    hintMultiply: 'השתמשו רק במספרים שלא נמחקו: מונה כפול מונה, מכנה כפול מכנה.',
    hintSolo: 'חפשו משני צדי סימן הכפל מונה ומכנה שיש להם מחלק משותף. צמצמו אותם. אחר כך כפלו את המונים ואת המכנים.',
    shownCancel: (x, y, g) => `הוצג: ${x} ו-${y} חולקו ב-${g}.`,
    shownMultiply: 'הוצג: מונה כפול מונה, מכנה כפול מכנה.',
    clean: 'כל השלבים נכונים כבר בפעם הראשונה.', slipped: 'סיימתם: טעות אחת, ומצאתם אותה בעצמכם.', helped: 'סיימתם, עם שלב או שניים שהוצגו לכם.',
    bookCopy: 'העתיקו את זה למחברת', bookCheck: 'השוו למחברת שלכם', longWay: 'הדרך הארוכה:',
    top: 'מונה', bottom: 'מכנה', becomes: (x) => `מה יוצא מ-${x}`, answerTop: 'המונה של התשובה', answerBottom: 'המכנה של התשובה',
    check: 'בדיקה', next: 'לשאלה הבאה', finish: 'סיום', solved: 'נפתרו', level: 'רמה',
    yourAnswers: 'התשובות שלכם', resumed: 'ממשיכים מאיפה שעצרתם.', redoing: 'שוב', ofN: (i, n) => `${i} מתוך ${n}`,
    noItems: 'אין עדיין שאלות', back: 'חזרה',
  },
};

/** A T entry in every language: `{ en, fr, he }`. */
const inAll = (key, ...args) => {
  const one = (l) => { const v = T[l][key]; return typeof v === 'function' ? v(...args) : v; };
  return { en: one('en'), fr: one('fr'), he: one('he') };
};

const btn = 'rounded-xl font-black uppercase tracking-widest border-b-[4px] active:border-b-0 active:translate-y-[4px] transition-all disabled:opacity-40 disabled:pointer-events-none';
const num = (s) => { const t = String(s ?? '').trim(); return /^\d{1,4}$/.test(t) ? Number(t) : null; };
const obj = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
const safeModel = (item) => { try { return crossModel(item); } catch { return null; } };
// Version 2: the board (1 December 2026). A problem left half done on the first screen starts again.
const sigOf = (item) => JSON.stringify([item.a, item.b, !!item.of, 2]);
const scoresOf = (saved) => Object.fromEntries(Object.entries(obj(saved))
  .filter(([id, v]) => !id.startsWith('_') && Number(v) > 0).map(([id, v]) => [id, Math.min(1, Number(v))]));
const startHist = (model) => Object.fromEntries(PLACES.map((p) => [p, [model.nums[p]]]));
const numsOf = (hist) => Object.fromEntries(PLACES.map((p) => [p, hist[p][hist[p].length - 1]]));
const blankState = (model, solo) => ({
  stage: solo ? 'solo' : 'cancel', hist: startHist(model), crossed: [], open: null,
  entries: {}, marks: {}, wrongs: {}, bad: [], helped: false, slipped: false, solo: false, msg: null,
});
const validPair = (p) => p && PLACES.includes(p.top) && PLACES.includes(p.bottom) && isTop(p.top) && pairAt(p.top).bottom === p.bottom;

/** The saved problem, if it is for this item as written now. */
function stateOf(now, item, model, solo) {
  if (!now || !item || !model || now.id !== item.id || now.sig !== sigOf(item)) return null;
  const s = obj(now.s);
  if (s.stage !== (solo ? 'solo' : 'cancel')) return null;
  const hist = obj(s.hist);
  const histOk = PLACES.every((p) => Array.isArray(hist[p]) && hist[p].length >= 1 && hist[p][0] === model.nums[p]
    && hist[p].every((v) => Number.isInteger(v) && v > 0 && model.nums[p] % v === 0));
  if (!histOk) return null;
  const crossed = Array.isArray(s.crossed) ? s.crossed.filter((c) => validPair(c) && Number.isInteger(c.g) && c.g > 1) : [];
  const nums = numsOf(hist);
  let open = null;
  if (validPair(s.open)) {
    const kind = cancelKind(nums[s.open.top], nums[s.open.bottom]);
    if (kind === 'into' || kind === 'factor') open = { top: s.open.top, bottom: s.open.bottom, kind };
  }
  return {
    stage: s.stage, hist, crossed, open, entries: obj(s.entries), marks: obj(s.marks), wrongs: obj(s.wrongs), bad: [],
    helped: !!s.helped, slipped: !!s.slipped, solo: false, msg: s.msg || null,
  };
}

/* ---------------------------------------------------------- the board */

const W = 620;
const H = 380;
const X = { a: 100, b: 310 };
const X_ANS = 508;
const X_UNIT = 572;
const BAR = 190;
const SZ = 84;
const TOP_BASE = BAR - 16;
const BOT_BASE = BAR + 16 + SZ * 0.72;
const MID = { top: TOP_BASE - SZ * 0.36, bottom: BOT_BASE - SZ * 0.36 };
const SLOT = { top: 58, bottom: 324 };
const BOX = { w: 80, h: 64 };
const digitsW = (v) => String(v).length * SZ * 0.6;
const placeX = (p) => X[p[0]];
const placeY = (p) => (isTop(p) ? MID.top : MID.bottom);
const pct = (v, of) => `${(v / of) * 100}%`;

/** A box typed on the board, placed over the drawing at (cx, cy) in board units. */
function BoardBox({ id, cx, cy, value, mark, onChange, onEnter, label }) {
  const tone = mark === 'good' ? 'border-[#58a700] bg-[#d7ffb8] text-[#3e7500]'
    : mark === 'shown' ? 'border-amber-400 bg-amber-50 text-amber-800'
      : mark === 'bad' ? 'border-rose-400 bg-rose-50 text-rose-700'
        : 'border-orange-300 bg-white text-slate-800';
  return (
    <input id={`${UID}-${id}`} value={value ?? ''}
      onChange={(e) => onChange(e.target.value.replace(/[^\d]/g, '').slice(0, 3))}
      onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); onEnter?.(); } }}
      inputMode="numeric" autoComplete="off" spellCheck={false} aria-label={label} placeholder="?"
      className={`absolute rounded-xl border-2 border-b-[4px] text-center font-black tabular-nums leading-none placeholder:text-slate-300 focus:outline-none focus:border-orange-600 focus:ring-4 focus:ring-orange-200 transition-colors animate-in fade-in zoom-in-90 duration-200 ${tone}`}
      style={{ left: pct(cx - BOX.w / 2, W), top: pct(cy - BOX.h / 2, H), width: pct(BOX.w, W), height: pct(BOX.h, H), fontSize: `${(34 / W) * 100}cqw`, padding: 0 }} />
  );
}

/**
 * The sum, big: each number a tile to tap; a pair joined by a dashed diagonal behind the ×;
 * a cancelled number grey, struck in orange, with its new number above a top or below a
 * bottom; boxes on the board where a number is to be typed; the answer where the "?" was.
 */
function Board({ item, model, hist, open, bad, hover, setHover, tappable, onTap, answerMode, entries, marks, edit, onEnterBox, t }) {
  const start = model.nums;
  const nums = numsOf(hist);
  const into = open?.kind === 'into' ? intoPlaces(nums, open) : null;
  const boxAt = {}; // place → entry id
  if (open?.kind === 'into') boxAt[into.big] = isTop(into.big) ? 'nt' : 'nb';
  if (open?.kind === 'factor') { boxAt[open.top] = 'nt'; boxAt[open.bottom] = 'nb'; }
  const pending = new Set(open ? [open.top, open.bottom] : []);
  const hoverPair = tappable && hover && !open ? pairAt(hover) : null;
  const ring = (p) => (bad.includes(p) ? ROSE : pending.has(p) ? CUT : null);
  const lines = [...(open ? [open] : [])];
  // One diagonal per pair cancelled (a pair cancelled twice draws once).
  // The × and the = stand half way between what is on either side: a two-digit fraction is wider.
  const half = (f) => (Math.max(digitsW(start[`${f}.n`]), digitsW(start[`${f}.d`])) + 34) / 2;
  const X_OP = (X.a + half('a') + X.b - half('b')) / 2;
  const X_EQ = (X.b + half('b') + X_ANS - 52) / 2;
  const seen = new Set();
  const doneLines = [];
  PLACES.filter(isTop).forEach((top) => {
    const pr = pairAt(top);
    if (hist[pr.top].length > 1 && !seen.has(top)) { seen.add(top); doneLines.push(pr); }
  });
  const diag = (pr, key, style) => {
    const x1 = placeX(pr.top);
    const y1 = MID.top;
    const x2 = placeX(pr.bottom);
    const y2 = MID.bottom;
    const len = Math.hypot(x2 - x1, y2 - y1);
    const cut = 46;
    return <line key={key} x1={x1 + ((x2 - x1) / len) * cut} y1={y1 + ((y2 - y1) / len) * cut} x2={x2 - ((x2 - x1) / len) * cut} y2={y2 - ((y2 - y1) / len) * cut}
      stroke={CUT} strokeLinecap="round" {...style} />;
  };
  const ansW = answerMode === 'done' ? Math.max(String(model.answer[0]).length, String(model.answer[1]).length) * 34 + 30 : 0;

  return (
    <div dir="ltr" className="relative w-full mx-auto max-w-[40rem] select-none" style={{ aspectRatio: `${W} / ${H}`, containerType: 'inline-size' }}>
      <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 w-full h-full" role="img"
        aria-label={`${start['a.n']}/${start['a.d']} ${item.of ? 'of' : '×'} ${start['b.n']}/${start['b.d']}`}>
        <style>{'@keyframes xc-draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}@keyframes xc-pop{from{opacity:0;transform:scale(.5)}to{opacity:1;transform:scale(1)}}.xc-pop{transform-box:fill-box;transform-origin:center;animation:xc-pop .28s ease-out both}.xc-draw{stroke-dasharray:1;animation:xc-draw .3s ease-out both}'}</style>
        <rect x="0" y="0" width={W} height={H} rx="18" fill="#ffffff" />
        {hoverPair && diag(hoverPair, 'hover', { strokeWidth: 3, strokeDasharray: '6 7', strokeOpacity: 0.45 })}
        {doneLines.map((pr) => diag(pr, `d-${pr.top}`, { strokeWidth: 4, strokeDasharray: '10 8', strokeOpacity: 0.8 }))}
        {lines.map((pr) => diag(pr, `o-${pr.top}`, { strokeWidth: 4.5, strokeDasharray: '10 8' }))}

        {['a', 'b'].map((f) => {
          const w = Math.max(digitsW(start[`${f}.n`]), digitsW(start[`${f}.d`])) + 34;
          return <line key={f} x1={X[f] - w / 2} y1={BAR} x2={X[f] + w / 2} y2={BAR} stroke={COL[f]} strokeWidth="6" strokeLinecap="round" />;
        })}

        {PLACES.map((p) => {
          const x = placeX(p);
          const mid = placeY(p);
          const top = isTop(p);
          const v = start[p];
          const w = digitsW(v);
          const tileW = Math.max(w + 30, 84);
          const r = ring(p);
          const isHover = hoverPair && (hoverPair.top === p || hoverPair.bottom === p);
          const values = hist[p];
          const struck = values.length > 1 || pending.has(p);
          const preview = into && into.small === p; // becomes 1 as the pair opens
          const later = preview ? [...values.slice(1), 1] : values.slice(1);
          const label = `${v}, ${top ? t.top : t.bottom}`;
          const slotY = top ? SLOT.top : SLOT.bottom;
          return (
            <g key={p}>
              <g role={tappable ? 'button' : undefined} tabIndex={tappable ? 0 : undefined} aria-label={tappable ? label : undefined}
                onClick={tappable ? () => onTap(p) : undefined}
                onMouseEnter={tappable ? () => setHover(p) : undefined} onMouseLeave={tappable ? () => setHover(null) : undefined}
                onKeyDown={tappable ? (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onTap(p); } } : undefined}
                className={tappable ? 'cursor-pointer focus:outline-none [&:focus-visible>rect]:stroke-sky-500' : undefined}>
                <rect x={x - tileW / 2} y={mid - 40} width={tileW} height="80" rx="16"
                  fill={r ? `${r}14` : isHover ? '#fdebd9' : tappable && !struck ? TILE[p[0]] : 'transparent'}
                  stroke={r || (isHover ? CUT : 'transparent')} strokeWidth={r ? 4 : 3} style={{ transition: 'fill .15s, stroke .15s' }} />
                <text x={x} y={top ? TOP_BASE : BOT_BASE} fontFamily={FONT} fontSize={SZ} fontWeight="900" fill={struck ? STRUCK : COL[p[0]]} textAnchor="middle">{v}</text>
              </g>
              {struck && (
                <line key={`s-${values.length}-${pending.has(p)}`} className="xc-draw" pathLength="1" x1={x - w / 2 - 8} y1={mid + 30} x2={x + w / 2 + 8} y2={mid - 30}
                  stroke={CUT} strokeWidth="7" strokeLinecap="round" pointerEvents="none" />
              )}
              {!boxAt[p] && later.length > 0 && (
                <g pointerEvents="none">
                  {later.slice(0, -1).map((old, k) => (
                    <g key={`old-${k}`}>
                      <text x={x - 50 + k * 4} y={slotY + 15} fontFamily={FONT} fontSize="34" fontWeight="900" fill={STRUCK} textAnchor="middle">{old}</text>
                      <line x1={x - 62} y1={slotY + 12} x2={x - 38} y2={slotY - 12} stroke={CUT} strokeWidth="4" strokeLinecap="round" />
                    </g>
                  ))}
                  <text key={`n-${later.length}`} className="xc-pop" x={x} y={slotY + 16} fontFamily={FONT} fontSize="46" fontWeight="900" fill={CUT} textAnchor="middle">{later[later.length - 1]}</text>
                </g>
              )}
              {boxAt[p] && values.length > 1 && (
                <g pointerEvents="none">
                  <text x={x - 64} y={slotY + 13} fontFamily={FONT} fontSize="30" fontWeight="900" fill={STRUCK} textAnchor="middle">{values[values.length - 1]}</text>
                  <line x1={x - 76} y1={slotY + 10} x2={x - 52} y2={slotY - 12} stroke={CUT} strokeWidth="4" strokeLinecap="round" />
                </g>
              )}
            </g>
          );
        })}

        {item.of
          ? <text x={X_OP} y={BAR + 16} fontFamily={FONT} fontSize="50" fontWeight="900" fill="#2b2b2b" textAnchor="middle" stroke="#ffffff" strokeWidth="14" paintOrder="stroke">of</text>
          : <text x={X_OP} y={BAR + 21} fontFamily={FONT} fontSize="64" fontWeight="900" fill="#2b2b2b" textAnchor="middle" stroke="#ffffff" strokeWidth="14" paintOrder="stroke">×</text>}
        <text x={X_EQ} y={BAR + 21} fontFamily={FONT} fontSize="64" fontWeight="900" fill="#2b2b2b" textAnchor="middle">=</text>

        {answerMode === 'q' && <text x={X_ANS} y={BAR + 32} fontFamily={FONT} fontSize="96" fontWeight="900" fill="#d5dbe2" textAnchor="middle">?</text>}
        {answerMode === 'boxes' && <line x1={X_ANS - 46} y1={BAR} x2={X_ANS + 46} y2={BAR} stroke="#2b2b2b" strokeWidth="6" strokeLinecap="round" />}
        {answerMode === 'done' && (
          <g className="xc-pop">
            <rect x={X_ANS - ansW / 2 - 8} y={BAR - 86} width={ansW + 16} height="172" rx="18" fill="#e4f1da" stroke={GREEN} strokeWidth="4" />
            <text x={X_ANS} y={TOP_BASE - 4} fontFamily={FONT} fontSize="66" fontWeight="900" fill={GREEN} textAnchor="middle">{model.answer[0]}</text>
            <line x1={X_ANS - ansW / 2 + 8} y1={BAR} x2={X_ANS + ansW / 2 - 8} y2={BAR} stroke={GREEN} strokeWidth="6" strokeLinecap="round" />
            <text x={X_ANS} y={BOT_BASE - 6} fontFamily={FONT} fontSize="66" fontWeight="900" fill={GREEN} textAnchor="middle">{model.answer[1]}</text>
          </g>
        )}
        {item.unit && <text x={X_UNIT} y={BAR + 12} fontFamily={FONT} fontSize="34" fontWeight="900" fill={answerMode === 'done' ? GREEN : '#5b6770'} textAnchor="start">{item.unit}</text>}
      </svg>

      {Object.entries(boxAt).map(([p, id]) => (
        <BoardBox key={id} id={id} cx={placeX(p)} cy={isTop(p) ? SLOT.top : SLOT.bottom} value={entries[id]} mark={marks[id]}
          onChange={(v) => edit(id, v)} onEnter={() => onEnterBox(id)} label={t.becomes(nums[p])} />
      ))}
      {answerMode === 'boxes' && (
        <>
          <BoardBox id="an" cx={X_ANS} cy={MID.top} value={entries.an} mark={marks.an} onChange={(v) => edit('an', v)} onEnter={() => onEnterBox('an')} label={t.answerTop} />
          <BoardBox id="ad" cx={X_ANS} cy={MID.bottom} value={entries.ad} mark={marks.ad} onChange={(v) => edit('ad', v)} onEnter={() => onEnterBox('ad')} label={t.answerBottom} />
        </>
      )}
    </div>
  );
}

/* ---------------------------------------------------------- the task */

export default function CrossCancel({ pool, savedData = {}, onComplete, onProgress, onQuit, bilingual = true, langs }) {
  const solo = pool?.mode === 'any';
  const items = useMemo(() => (pool?.items || []).filter((it) => it?.id && safeModel(it)), [pool]);
  const large = useLarge();
  const { lang, toggleLang } = useLang({ langs, bilingual });
  const t = T[lang] || T.en;
  const pick = (en, fr, he) => tr(lang, en, en, fr || en, he || en);
  const say = (m) => (m ? pick(m.en, m.fr, m.he) : '');
  const rtl = lang === 'he';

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
  const [hover, setHover] = useState(null);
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
  const started = S && (S.crossed.length > 0 || S.open || Object.values(S.entries).some((v) => String(v ?? '').trim()) || S.slipped || S.helped);
  const blobNow = () => {
    const { raw, blob, log } = summary(results);
    if (!item || !S || S.stage === 'done' || !started) return { raw, blob, log };
    const keep = { ...S };
    delete keep.bad; delete keep.solo;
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

  const focus = (id) => setTimeout(() => document.getElementById(`${UID}-${id}`)?.focus(), 40);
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
  const begin = (list, kind) => {
    if (!list.length) return;
    const m = safeModel(list[0]);
    setS(blankState(m, solo));
    setGo({ ids: list.map((it) => it.id), pos: 0, kind, resumed: false });
    if (solo) focus('an');
  };
  const goNext = () => {
    if (go.pos >= go.ids.length - 1) { setGo(null); return; }
    const nextItem = items.find((it) => it.id === go.ids[go.pos + 1]);
    setS(blankState(safeModel(nextItem), solo));
    setGo({ ...go, pos: go.pos + 1, resumed: false });
    setHover(null);
    if (solo) focus('an');
  };

  const chipStates = (nowId) => items.map((it, i) => ({
    key: it.id, n: i + 1,
    state: it.id === nowId ? 'now' : results[it.id]?.score === 1 ? 'clean' : results[it.id] ? 'help' : 'todo',
  }));
  const title = pick(pool?.title, pool?.titleFr, pool?.titleHe) || t.headCross;

  /* ---------------------------------------------------------- the end of a go */
  if (!go) {
    const clean = items.filter((it) => results[it.id]?.score === 1).length;
    const half = items.filter((it) => results[it.id] && results[it.id].score < 1).length;
    return (
      <div className="h-screen supports-[height:100dvh]:h-[100dvh] flex flex-col bg-slate-50 dark:bg-slate-950 font-sans">
        <TopBar onQuit={quit} modeTitle={title} current={items.length} total={items.length} lang={toggleLang ? lang : undefined} onLangToggle={toggleLang} />
        <main dir={rtl ? 'rtl' : undefined} lang={rtl ? 'he' : undefined} className="flex-1 min-h-0 overflow-y-auto flex flex-col">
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
  const N = numsOf(S.hist);
  const open = S.open;
  const boxesOut = !done && !open && (solo || S.crossed.length > 0);
  const settle = () => { if (go.resumed) setGo({ ...go, resumed: false }); };
  const edit = (key, v) => {
    settle();
    set((s) => ({
      entries: { ...s.entries, [key]: v },
      marks: s.marks[key] === 'bad' ? { ...s.marks, [key]: undefined } : s.marks,
      msg: s.msg && (s.msg.tone === 'bad' || s.msg.tone === 'info') ? null : s.msg,
      bad: [],
    }));
  };
  const end = (patch = {}) => {
    const helped = patch.helped ?? S.helped;
    set({ ...patch, stage: 'done', open: null, bad: [] });
    setHover(null);
    completeItem(helped);
  };

  // A cancel made: both numbers ÷ g, the pair's diagonal kept, the answer boxes out.
  const cancelled = (pair, g, patch = {}) => {
    const hist = { ...S.hist };
    hist[pair.top] = [...hist[pair.top], N[pair.top] / g];
    hist[pair.bottom] = [...hist[pair.bottom], N[pair.bottom] / g];
    const entries = { ...S.entries };
    delete entries.nt; delete entries.nb;
    set({ ...patch, hist, crossed: [...S.crossed, { top: pair.top, bottom: pair.bottom, g }], open: null, entries, marks: {}, bad: [] });
    setHover(null);
    focus('an');
  };

  // Show me: the next step, whatever it is.
  const showMe = (extra = {}) => {
    settle();
    if (done) return;
    if (open) {
      const g = gcd(N[open.top], N[open.bottom]);
      cancelled(open, g, { ...extra, helped: true, msg: { tone: 'shown', ...inAll('shownCancel', N[open.top], N[open.bottom], g) } });
      return;
    }
    const p = openPairs(N)[0];
    if (p) {
      cancelled(p, p.g, { ...extra, helped: true, msg: { tone: 'shown', ...inAll('shownCancel', N[p.top], N[p.bottom], p.g) } });
      return;
    }
    const n = N['a.n'] * N['b.n'];
    const d = N['a.d'] * N['b.d'];
    end({ ...extra, helped: true, entries: { ...S.entries, an: String(n), ad: String(d) }, marks: { an: 'shown', ad: 'shown' }, msg: { tone: 'shown', ...inAll('shownMultiply') } });
  };

  // A wrong answer at a step: named, counted; the second of the same kind (a tap, a box on
  // the sum, the answer) is shown.
  const wrong = (key, msg, patch = {}) => {
    const n = (S.wrongs[key] || 0) + 1;
    if (n >= 2) { showMe({ wrongs: { ...S.wrongs, [key]: 0 }, slipped: true }); return; }
    set({ ...patch, msg: { tone: 'bad', ...msg }, wrongs: { ...S.wrongs, [key]: n }, slipped: true });
  };

  const tap = (p) => {
    if (done) return;
    settle();
    const pair = pairAt(p);
    if (open && open.top === pair.top) return;
    const x = N[pair.top];
    const y = N[pair.bottom];
    const kind = cancelKind(x, y);
    if (kind === 'none') {
      if (N[p] === 1 && S.hist[p].length > 1) { set({ open: null, bad: [], msg: { tone: 'info', ...inAll('isOne') } }); return; }
      wrong('tap', inAll('noCommon', x, y), { open: null, bad: [pair.top, pair.bottom] });
      return;
    }
    if (kind === 'same') { cancelled(pair, x, { msg: { tone: 'ok', ...inAll('okSame', x) } }); return; }
    const entries = { ...S.entries };
    delete entries.nt; delete entries.nb;
    set({ open: { ...pair, kind }, entries, marks: {}, bad: [], msg: null });
    if (kind === 'into') { const { big } = intoPlaces(N, pair); focus(isTop(big) ? 'nt' : 'nb'); } else focus('nt');
  };

  const checkOpen = () => {
    const E = S.entries;
    const x = N[open.top];
    const y = N[open.bottom];
    if (open.kind === 'into') {
      const { small, big } = intoPlaces(N, open);
      const key = isTop(big) ? 'nt' : 'nb';
      const v = num(E[key]);
      if (v == null) { set({ msg: { tone: 'info', ...inAll('fillAll') } }); return; }
      const j = judgeInto(N[big], N[small], v);
      if (j === 'ok') { cancelled(open, N[small], { msg: { tone: 'ok', ...inAll('okInto', N[big], N[small], v) } }); return; }
      const msg = j === 'zero' ? inAll('zero') : j === 'took' ? inAll('took', N[big], N[small]) : inAll('intoWrong', N[big], N[small]);
      wrong('box', msg, { marks: { [key]: 'bad' } });
      focus(key);
      return;
    }
    const a = num(E.nt);
    const b = num(E.nb);
    if (a == null || b == null) { set({ msg: { tone: 'info', ...inAll('fillAll') } }); return; }
    const j = judgeFactor(x, y, a, b);
    if (j.verdict === 'ok') { cancelled(open, j.g, { msg: { tone: 'ok', ...inAll('okFactor', x, y, j.g) } }); return; }
    if (j.verdict === 'mismatch') {
      const topRight = j.side === 'bottom';
      const msg = topRight ? inAll('factorMismatch', x, y, j.g, a) : inAll('factorMismatch', y, x, j.g, b);
      wrong('box', msg, { marks: { nt: topRight ? 'good' : 'bad', nb: topRight ? 'bad' : 'good' } });
      return;
    }
    const msg = j.verdict === 'one' ? inAll('factorSame') : j.verdict === 'zero' ? inAll('zero') : inAll('factorNone', x, y);
    wrong('box', msg, { marks: { nt: 'bad', nb: 'bad' } });
  };

  const checkAnswer = () => {
    const n = num(S.entries.an);
    const d = num(S.entries.ad);
    if (n == null || d == null) { set({ msg: { tone: 'info', ...inAll('fillAll') } }); return; }
    const showRest = (msg, extra = {}) => {
      // The cancelling the student did not do on the board, done for them to see.
      const { made } = cancelAll(N);
      const hist = { ...S.hist };
      for (const p of made) { hist[p.top] = [...hist[p.top], hist[p.top].at(-1) / p.g]; hist[p.bottom] = [...hist[p.bottom], hist[p.bottom].at(-1) / p.g]; }
      end({ ...extra, hist, crossed: [...S.crossed, ...made], marks: { an: 'good', ad: 'good' }, msg: msg ? { tone: 'ok', ...msg } : null });
      return made.length;
    };
    if (solo) {
      const j = judgeAnswer(model, [n, d]);
      if (j.verdict === 'right') {
        // Right pays in full; the board then shows the cancelling (Mr. Bowen, 30 November 2026).
        const left = openPairs(N).length;
        const msg = !j.simplest ? inAll('rightNotSimplest', n, d, model.answer[0], model.answer[1])
          : left && S.crossed.length ? inAll('rightRest') : left ? inAll('rightSolo') : null;
        showRest(msg, { solo: true, typed: [n, d] });
        return;
      }
      const msg = { added: inAll('added'), divided: inAll('soloDivided'), zero: inAll('soloZero') }[j.verdict] || inAll('soloOther');
      wrong('answer', msg, { marks: { an: 'bad', ad: 'bad' } });
      return;
    }
    const j = judgeBoard(model, N, [n, d]);
    if (j === 'right') { showRest(openPairs(N).length ? inAll('rightRest') : null); return; }
    const msg = { more: inAll('moreCancel'), notSimplest: inAll('notSimplest'), added: inAll('added') }[j] || inAll('multWrong');
    const st = { n: n === N['a.n'] * N['b.n'], d: d === N['a.d'] * N['b.d'] };
    wrong('answer', msg, { marks: j === 'more' || j === 'notSimplest' ? { an: 'bad', ad: 'bad' } : { an: st.n ? 'good' : 'bad', ad: st.d ? 'good' : 'bad' } });
  };

  const check = () => {
    if (done) return;
    settle();
    if (open) { checkOpen(); return; }
    if (boxesOut) checkAnswer();
  };
  const onEnterBox = (id) => {
    if (id === 'nt' && open?.kind === 'factor') { focusNow('nb'); return; }
    if (id === 'an') { focusNow('ad'); return; }
    check();
  };

  const hint = () => {
    if (done) return;
    settle();
    let h;
    if (open?.kind === 'into') { const { small, big } = intoPlaces(N, open); h = inAll('hintInto', N[big], N[small]); }
    else if (open) h = inAll('hintFactor', N[open.top], N[open.bottom]);
    else if (solo && !S.crossed.length) h = inAll('hintSolo');
    else if (!S.crossed.length) h = Number(item.level) === 1 ? inAll('hintSame') : inAll('hintPair');
    else h = openPairs(N).length ? inAll('hintMore') : inAll('hintMultiply');
    set({ msg: { tone: 'info', ...h } });
  };

  /* ---------------------------------------------------------- what the screen shows */
  const kitMsg = S.msg && say(S.msg) ? { tone: S.msg.tone, en: say(S.msg), vn: say(S.msg), fr: say(S.msg), he: say(S.msg) } : null;
  const multiplying = S.crossed.length > 0 && !open;
  const stepPills = solo
    ? [{ key: 'solo', label: t.stage.solo, state: done ? 'done' : 'now' }]
    : [
      { key: 'cancel', label: t.stage.cancel, state: done || S.crossed.length ? 'done' : 'now' },
      { key: 'multiply', label: t.stage.multiply, state: done ? 'done' : multiplying || (S.crossed.length && open) ? 'now' : 'todo' },
    ];
  const pillAt = Math.max(0, stepPills.findIndex((p) => p.state === 'now'));
  let stageTitle;
  let stageSub;
  if (open?.kind === 'into') {
    const { small, big } = intoPlaces(N, open);
    stageTitle = t.intoTitle(N[big]); stageSub = t.intoSub(N[small], N[big]);
  } else if (open) {
    stageTitle = t.factorTitle; stageSub = t.factorSub(N[open.top], N[open.bottom]);
  } else if (solo) {
    stageTitle = t.soloTitle; stageSub = t.soloSub;
  } else if (!S.crossed.length) {
    stageTitle = t.tapTitle; stageSub = Number(item.level) === 1 ? t.tapSubSame : t.tapSub;
  } else {
    stageTitle = t.multTitle; stageSub = t.multSub;
  }

  const story = pick(item.context, item.contextFr, item.contextHe);
  const levelInfo = (pool?.levels || []).find((l) => l.level === item.level);
  const levelName = levelInfo ? pick(levelInfo.name, levelInfo.nameFr, levelInfo.nameHe) : null;
  const cleared = items.reduce((sum, it) => sum + (results[it.id]?.score || 0), 0);
  const isLast = go.pos >= go.ids.length - 1;
  const unitTex = item.unit ? `\\text{ ${item.unit === 'm²' ? 'm}^2' : `${item.unit}}`}` : '';
  const doneColour = S.helped ? '#d97706' : '#47a602';
  const lineOf = (it) => {
    const m = safeModel(it);
    const small = (tex) => tex.replace(/\\dfrac/g, '\\tfrac');
    return small(results[it.id] ? `${sumTex(it)} = ${fracTex(m.answer)}` : `${sumTex(it)} = \\;?`);
  };
  const working = `${workingTex(item, model)}${unitTex}`;
  const doneNote = done && S.msg && S.msg.tone === 'ok' && say(S.msg) ? say(S.msg) : null;
  const Icon = solo ? Calculator : Scissors;

  return (
    <div className="h-screen supports-[height:100dvh]:h-[100dvh] flex flex-col bg-slate-50 dark:bg-slate-950 font-sans transition-colors duration-300">
      <TopBar onQuit={quit} modeTitle={title} current={go.pos + 1} total={go.ids.length} lang={toggleLang ? lang : undefined} onLangToggle={toggleLang} />
      <main dir={rtl ? 'rtl' : undefined} lang={rtl ? 'he' : undefined} className="flex-1 min-h-0 overflow-y-auto flex flex-col">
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
        <div className="sp-layout sp-board sp-roomy max-w-6xl flex-1 w-full mx-auto p-3 sm:p-5">
          {/* The question and the board: the sum is drawn once, and worked on where it is. */}
          <div className="sp-q min-h-0">
            <div className="h-full rounded-2xl border-2 bg-white dark:bg-slate-800 shadow-sm overflow-hidden flex flex-col" style={{ borderColor: INK }}>
              <div className="px-4 py-2.5 text-white flex items-center gap-3" style={{ backgroundColor: INK }}>
                <Icon className="w-5 h-5 shrink-0" strokeWidth={2.5} />
                <div className="text-[12px] font-black uppercase tracking-wide leading-tight">{solo ? t.headAny : t.headCross}</div>
                <div className="ms-auto text-[12px] font-black uppercase tracking-widest opacity-80 whitespace-nowrap">{`${cleared % 1 === 0 ? cleared : cleared.toFixed(1)} / ${items.length} ${t.solved}`}</div>
              </div>
              <div className="px-4 pt-3 flex flex-col gap-2">
                {item.level != null && (
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[12px] font-black uppercase tracking-widest bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-200">{t.level} {item.level}</span>
                    {levelName && <span className="text-xs font-bold text-slate-500 dark:text-slate-400">{levelName}</span>}
                  </div>
                )}
                {story && <p className="text-base font-bold text-slate-700 dark:text-slate-200 leading-relaxed"><StepText text={story} /></p>}
                <p className={`font-black text-slate-900 dark:text-slate-100 leading-snug ${large ? 'text-2xl' : 'text-lg sm:text-xl'}`}>{solo ? t.questionAny : t.questionCross}</p>
              </div>
              <div className="flex-1 flex items-center justify-center p-2 sm:p-4">
                <Board item={item} model={model} hist={S.hist} open={open} bad={S.bad || []} hover={hover} setHover={setHover}
                  tappable={!done} onTap={tap} answerMode={done ? 'done' : boxesOut ? 'boxes' : 'q'}
                  entries={S.entries} marks={S.marks} edit={edit} onEnterBox={onEnterBox} t={t} />
              </div>
            </div>
          </div>
          <div className="sp-step">
            {!done ? (
              <div className="h-full rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm p-3 sm:p-5 flex flex-col gap-3">
                <StepPanel plain ink={INK} lang={lang} steps={stepPills} n={pillAt + 1} title={stageTitle} sub={stageSub} msg={kitMsg} />
              </div>
            ) : (
              <div className="h-full rounded-2xl border-2 shadow-sm overflow-hidden animate-in fade-in zoom-in-95 duration-300 bg-white dark:bg-slate-900 flex flex-col" style={{ borderColor: doneColour }}>
                <div className="px-4 py-2.5 flex items-center gap-3 text-white" style={{ backgroundColor: doneColour }}>
                  {S.helped ? <Lightbulb className="w-6 h-6 shrink-0" strokeWidth={2.5} /> : <Trophy className="w-6 h-6 shrink-0" strokeWidth={2.5} />}
                  <div className={`font-black ${large ? 'text-xl' : ''}`}>{S.helped ? t.helped : S.slipped ? t.slipped : t.clean}</div>
                </div>
                <div className="flex-1 p-3 flex flex-col justify-center gap-2.5">
                  {doneNote && (
                    <div className="flex items-start gap-2 rounded-xl px-3 py-2 text-sm font-bold leading-snug border bg-[#effbe5] border-[#c7e9a8] text-[#2f5d00] dark:bg-lime-950/30 dark:border-lime-900 dark:text-lime-200">
                      <Check className="w-4 h-4 shrink-0 mt-0.5" strokeWidth={3} /><span>{doneNote}</span>
                    </div>
                  )}
                  <div>
                    <div className="mb-1.5 flex items-center gap-2 text-[12px] font-black uppercase tracking-widest" style={{ color: INK }}><Pencil className="w-4 h-4" strokeWidth={3} /> {S.solo ? t.bookCheck : t.bookCopy}</div>
                    <div className="flex items-center justify-center rounded-xl border-2 p-3 min-w-0" style={{ borderColor: INK, backgroundColor: 'rgba(194,94,18,0.07)' }}>
                      <div dir="ltr" className="text-lg sm:text-xl text-slate-900 dark:text-slate-100 overflow-x-auto overflow-y-hidden py-1"><SafeInlineMath math={working} /></div>
                    </div>
                  </div>
                  {model.pairs.length > 0 && (
                    <div className="flex flex-wrap items-center justify-center gap-2 text-sm font-bold text-slate-500 dark:text-slate-400">
                      <span>{t.longWay}</span>
                      <span dir="ltr" className="text-base"><SafeInlineMath math={`${sumTex({ ...item, of: false })} = ${longWayTex(model)}`} /></span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
          <div className="sp-work">
            <div className="h-full rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm p-2.5 sm:p-3">
              <div className="px-2 pb-1 text-[12px] font-black uppercase tracking-widest text-slate-400">{t.yourAnswers}</div>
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
                onCheck={open || boxesOut ? check : undefined} checkLabel={t.check} />
            ) : (
              <ActionBar lang={lang} large={large} next={{ label: isLast ? t.finish : t.next, ink: INK, onClick: goNext }} />
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
