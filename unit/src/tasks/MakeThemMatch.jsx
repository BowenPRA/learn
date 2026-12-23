import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Check, Construction, History, Lightbulb, RotateCcw, Trophy, ListChecks, Scissors, Pencil } from 'lucide-react';
import TopBar from '../components/TopBar';
import useLang from '../hooks/useLang';
import useLarge from '../hooks/useLarge';
import { tr } from '../utils/lang';
import { SafeInlineMath } from '../components/notes/SafeMath.jsx';
import { QuestionCard, StepPanel } from '../components/math/StepKit.jsx';
import { ProgressChips, ActionBar, EndCard } from '../stepPractice/parts.jsx';
import StepText from '../stepPractice/StepText.jsx';
import {
  addModel, finishOptions, formOf, toMixed, simplest, simplifyOk, mixedOk, hcfOf, texOf, soloSlip,
} from '../utils/addFractions';

/* ------------------------------------------------------------------ *
 * MAKE THEM MATCH and SAME DENOMINATOR — adding fractions on bars
 * (Maths 7.2, 26 November 2026). Mr. Bowen: "a very nice UI for them going ahead and
 * converting the fractions to common denominators … as intuitive and meaningful as
 * possible". The plan and a mock-up were approved before it was built.
 *
 * Reads a pool { title, titleFr, titleHe, mode: 'same' | 'different', levels, items }
 * (the unit's `same` and `match`), an item being only its fractions:
 *   { id, level, a: [2, 3], b: [1, 4] }   (a third, c, with the same bottom)
 * utils/addFractions.js works out everything else.
 *
 * One problem, a stage at a time, each kept in the working line under the sum:
 *   1 Common denominator (different bottoms only): the two times tables on one number
 *     line, so equal numbers stand one above the other. Tapping the first number in
 *     both cuts both bars into that many pieces (orange dashed cuts, as on the decks).
 *     A number in one row only is a mistake; a later number in both is pointed out,
 *     not counted.
 *   2 Change: n/d → [ ]/L with the × on the bottom typed and copied onto the top arrow
 *     ("whatever you do to the bottom, do to the top"). A fraction already over L says so.
 *   3 Add: the tops, and the bottom typed too, since adding the bottoms is the trap.
 *     The answer bar fills with each fraction's pieces in its own colour.
 *   4 Finish: "Is it finished?" until it is: 1 or more → a mixed number; a common
 *     factor → divide both (any common factor: 18/12 → 9/6 → 3/2 is fine); else Yes.
 *
 * Each level works differently (27 November 2026; Mr. Bowen: the unit should "feel less
 * monotonous"; plan and mock-up approved first):
 *   level 1  as above: tap the common denominator on the number line.
 *   level 2  type it ("Common denominator ▢"); Hint brings the number line back.
 *   level 3  on your own: the student works it out in the book and types the finished
 *            answer (▢ ▢/▢). Right first time ends the problem; a wrong answer opens the
 *            stages at its slip (utils/addFractions.js soloSlip): not finished → Finish,
 *            the whole lost → Finish, the bottoms added or anything else → the first
 *            stage. Show me opens the stages from the start. Fixed alone, it pays in full.
 * An item may carry one sentence of story (`context`, `contextFr`, `contextHe`).
 *
 * Help as on the Bus Stop: Hint says what to do and marks nothing; Show me does the
 * stage in hand; a second wrong Check at a stage does it too. A problem with anything
 * shown pays half; fixed alone it pays in full. Saved after every change:
 *   blob = { [itemId]: 1 | 0.5, _now: { id, sig, s } }   (s: the stage in hand)
 * The end screen offers to redo the ones paid half. Score out of 10.
 *
 * Colours as on the 7.2 decks: the first fraction teal, the second orange, a third
 * purple; new cuts orange and dashed; the answer green.
 * English, French and Hebrew (Hebrew right to left; the maths and bars stay left to right).
 * ------------------------------------------------------------------ */

const iso = (s) => `⁦${s}⁩`;
const INK = '#0e7490';
const INK_DARK = '#155e75';
const UID = 'match';
const INKS = ['#0087a8', '#c25e12', '#7b3fa8'];
const FILLS = ['#62c3d8', '#f2a766', '#c39ae3'];
const CUT = '#c25e12';

const T = {
  en: {
    title: 'Make Them Match', headSame: 'Same denominator', headDiff: 'Different denominators',
    question: 'Add. Then finish the answer.',
    stage: { solo: 'Answer', find: 'Common bottom', change: 'Change', add: 'Add', finish: 'Finish' },
    findTitle: 'Find the common denominator.', findSub: 'Tap the first number that is in both times tables.',
    findSubTyped: 'Type the first number that is in both times tables.', lcmLabel: 'Common denominator',
    lcmAddedBottoms: (v, a, b) => `${v} is ${a} + ${b}. A common denominator is in both times tables.`,
    soloTitle: 'On your own.', soloSub: 'Work it out in your book. Then type the answer.',
    hintSoloDiff: (a, b) => `Start with the common denominator: the first number in the ${a} and the ${b} times tables.`,
    hintSoloSame: 'Add the tops and keep the bottom. Then finish it: a mixed number, in its simplest form.',
    soloUnfinished: 'The right amount, but not finished. Finish it here.',
    soloWhole: 'The fractions make more than 1. Where did the whole go? Finish it here.',
    soloBottoms: 'You added the bottoms. First make the pieces the same size. Do it a step at a time.',
    soloOther: 'Not quite. Do it a step at a time.',
    soloSteps: 'Here are the steps. Do them one at a time.',
    bookCheck: 'Check your book against this',
    changeTitle: 'Change each fraction.', changeSub: 'Whatever you do to the bottom, do to the top.',
    addTitle: 'Add the tops.', addSubSame: 'The pieces are the same size.', addSubDiff: 'Now the pieces are all the same size.',
    finishTitle: 'Is it finished?', finishSub: 'Less than 1, and in its simplest form?',
    choice: { done: 'Yes, it is finished', simplify: 'No, it can be simpler', mixed: 'No, it is 1 or more' },
    mixedTitle: 'Change it to a mixed number.', mixedSub: (n, d) => `Divide: ${n} ÷ ${d}.`,
    simplifyTitle: 'Make it simpler.', simplifySub: 'Divide the top and the bottom by the same number.',
    already: (L) => `The bottom is already ${L}.`,
    table: (d) => `${d} times table`,
    pieces: (k, L) => `${k} of ${L} pieces`,
    found: (L) => `${L} is in both times tables: both bars are cut into ${L} equal pieces.`,
    notBoth: (v, d) => `${v} is not in the ${d} times table.`,
    notLowest: (v, L) => `${v} is in both, but ${L} comes first. Use the smallest: the numbers stay small.`,
    tapFirst: 'Tap a number that is in both rows.',
    findHint: (big, small) => `Say the ${big} times table: ${big}, ${2 * big}, ${3 * big} … Stop at the first one that is in the ${small} times table too.`,
    multWrong: (d, m, L) => `${d} × ${m} = ${d * m}, not ${L}.`,
    topAdded: (k, m) => `You added ${k}. Multiply the top by ${m}, the same as the bottom.`,
    topSame: (n, m) => `The bottom changed, so the top changes too: ${n} × ${m}.`,
    topWrong: (n, m) => `Multiply the top by the same number: ${n} × ${m}.`,
    changeHint: (d, L) => `The bottom: ${d} × ? = ${L}. Then do the same to the top.`,
    changed: 'Right: the same amount, in smaller pieces.',
    fillAll: 'Fill every box first.',
    bottomAdded: (L) => `Do not add the bottoms. The pieces stay the same size, so the bottom stays ${L}.`,
    bottomWrong: 'The bottom does not change: the pieces stay the same size.',
    topSum: (s) => `Add the tops: ${s}.`,
    addHint: (s) => `Add the tops: ${s}. Keep the bottom.`,
    added: 'Right. Now check that the answer is finished.',
    notDoneMixed: 'The top is not smaller than the bottom: it is 1 or more.',
    notDoneSimplify: (n, d, g) => `${n} and ${d} can both be divided by ${g}.`,
    notMixed: (n, d) => `${n} is less than ${d}, so it is less than 1.`,
    notSimplify: (n, d) => `Only 1 divides into both ${n} and ${d}. It is as simple as it gets.`,
    mixedWrong: (n, d) => `${n} ÷ ${d}: the answer is the whole number, and the remainder goes on top.`,
    simplifyWrong: (n, d, g) => `Divide the top and the bottom by the same number. ${g} divides into ${n} and ${d}.`,
    hintMixed: 'Look at the top and the bottom. Which is bigger?',
    hintSimplify: (n, d) => `Is there a number that divides into ${n} and ${d}?`,
    hintDone: 'Is the top smaller than the bottom? Does any number but 1 divide into both?',
    simpler: 'Right: the same amount, with smaller numbers.',
    mixedRight: 'Right: wholes, then what is left.',
    shownFind: (L) => `Shown: ${L} is the first number in both times tables.`,
    shownChange: 'Shown: the top and the bottom times the same number.',
    shownAdd: 'Shown: add the tops, keep the bottom.',
    shownPick: { mixed: 'Shown: the top is bigger, so it is more than 1.', simplify: 'Shown: the top and the bottom share a factor.' },
    shownMixed: (n, d) => `Shown: ${n} ÷ ${d}.`,
    shownSimplify: (g) => `Shown: the top and the bottom ÷ ${g}.`,
    clean: 'Every step right first time.', slipped: 'Done: a wrong turn, and you found it yourself.', helped: 'Done, with a step or two shown to you.',
    bookCopy: 'Copy this into your book', answer: 'Answer', working: 'Your working',
    check: 'Check', next: 'Next question', finish: 'Finish', solved: 'done', level: 'Level',
    yourAnswers: 'Your answers', resumed: 'Picked up where you left off.', redoing: 'Redo', ofN: (i, n) => `${i} of ${n}`,
    noItems: 'No questions yet', back: 'Back',
  },
  fr: {
    title: 'Même taille', headSame: 'Même dénominateur', headDiff: 'Dénominateurs différents',
    question: 'Additionne. Puis termine la réponse.',
    stage: { solo: 'Réponse', find: 'Bas commun', change: 'Transformer', add: 'Additionner', finish: 'Terminer' },
    findTitle: 'Trouve le dénominateur commun.', findSub: 'Touche le premier nombre qui est dans les deux tables.',
    findSubTyped: 'Écris le premier nombre qui est dans les deux tables.', lcmLabel: 'Dénominateur commun',
    lcmAddedBottoms: (v, a, b) => `${v}, c’est ${a} + ${b}. Un dénominateur commun est dans les deux tables.`,
    soloTitle: 'À toi de jouer.', soloSub: 'Fais le calcul dans ton cahier. Puis écris la réponse.',
    hintSoloDiff: (a, b) => `Commence par le dénominateur commun : le premier nombre dans les tables de ${a} et de ${b}.`,
    hintSoloSame: 'Additionne les hauts et garde le bas. Puis termine : un nombre mixte, sous sa forme la plus simple.',
    soloUnfinished: 'La bonne quantité, mais pas terminée. Termine ici.',
    soloWhole: 'Les fractions font plus de 1. Où est passé l’entier ? Termine ici.',
    soloBottoms: 'Tu as additionné les bas. D’abord, des parts de même taille. Fais-le étape par étape.',
    soloOther: 'Pas tout à fait. Fais-le étape par étape.',
    soloSteps: 'Voici les étapes. Fais-les une par une.',
    bookCheck: 'Compare avec ton cahier',
    changeTitle: 'Transforme chaque fraction.', changeSub: 'Ce que tu fais en bas, fais-le en haut.',
    addTitle: 'Additionne les hauts.', addSubSame: 'Les parts ont la même taille.', addSubDiff: 'Maintenant, toutes les parts ont la même taille.',
    finishTitle: 'Est-ce terminé ?', finishSub: 'Moins de 1, et sous sa forme la plus simple ?',
    choice: { done: 'Oui, c’est terminé', simplify: 'Non, on peut simplifier', mixed: 'Non, ça fait 1 ou plus' },
    mixedTitle: 'Écris-la en nombre mixte.', mixedSub: (n, d) => `Divise : ${n} ÷ ${d}.`,
    simplifyTitle: 'Simplifie.', simplifySub: 'Divise le haut et le bas par le même nombre.',
    already: (L) => `Le bas est déjà ${L}.`,
    table: (d) => `table de ${d}`,
    pieces: (k, L) => `${k} parts sur ${L}`,
    found: (L) => `${L} est dans les deux tables : les deux barres sont coupées en ${L} parts égales.`,
    notBoth: (v, d) => `${v} n’est pas dans la table de ${d}.`,
    notLowest: (v, L) => `${v} est dans les deux, mais ${L} vient avant. Prends le plus petit : les nombres restent petits.`,
    tapFirst: 'Touche un nombre qui est dans les deux lignes.',
    findHint: (big, small) => `Récite la table de ${big} : ${big}, ${2 * big}, ${3 * big} … Arrête-toi au premier qui est aussi dans la table de ${small}.`,
    multWrong: (d, m, L) => `${d} × ${m} = ${d * m}, pas ${L}.`,
    topAdded: (k, m) => `Tu as ajouté ${k}. Multiplie le haut par ${m}, comme le bas.`,
    topSame: (n, m) => `Le bas a changé, donc le haut change aussi : ${n} × ${m}.`,
    topWrong: (n, m) => `Multiplie le haut par le même nombre : ${n} × ${m}.`,
    changeHint: (d, L) => `En bas : ${d} × ? = ${L}. Puis fais pareil en haut.`,
    changed: 'Juste : la même quantité, en plus petites parts.',
    fillAll: 'Remplis d’abord toutes les cases.',
    bottomAdded: (L) => `N’additionne pas les bas. Les parts gardent la même taille, donc le bas reste ${L}.`,
    bottomWrong: 'Le bas ne change pas : les parts gardent la même taille.',
    topSum: (s) => `Additionne les hauts : ${s}.`,
    addHint: (s) => `Additionne les hauts : ${s}. Garde le bas.`,
    added: 'Juste. Vérifie maintenant que la réponse est terminée.',
    notDoneMixed: 'Le haut n’est pas plus petit que le bas : ça fait 1 ou plus.',
    notDoneSimplify: (n, d, g) => `${n} et ${d} se divisent tous les deux par ${g}.`,
    notMixed: (n, d) => `${n} est plus petit que ${d}, donc c’est moins de 1.`,
    notSimplify: (n, d) => `Seul 1 divise ${n} et ${d}. On ne peut pas simplifier.`,
    mixedWrong: (n, d) => `${n} ÷ ${d} : la réponse est le nombre entier, et le reste va en haut.`,
    simplifyWrong: (n, d, g) => `Divise le haut et le bas par le même nombre. ${g} divise ${n} et ${d}.`,
    hintMixed: 'Regarde le haut et le bas. Lequel est le plus grand ?',
    hintSimplify: (n, d) => `Y a-t-il un nombre qui divise ${n} et ${d} ?`,
    hintDone: 'Le haut est-il plus petit que le bas ? Un nombre autre que 1 divise-t-il les deux ?',
    simpler: 'Juste : la même quantité, avec de plus petits nombres.',
    mixedRight: 'Juste : les entiers, puis ce qui reste.',
    shownFind: (L) => `Montré : ${L} est le premier nombre dans les deux tables.`,
    shownChange: 'Montré : le haut et le bas fois le même nombre.',
    shownAdd: 'Montré : additionne les hauts, garde le bas.',
    shownPick: { mixed: 'Montré : le haut est plus grand, donc c’est plus de 1.', simplify: 'Montré : le haut et le bas ont un diviseur commun.' },
    shownMixed: (n, d) => `Montré : ${n} ÷ ${d}.`,
    shownSimplify: (g) => `Montré : le haut et le bas ÷ ${g}.`,
    clean: 'Toutes les étapes justes du premier coup.', slipped: 'Fini : une erreur, et tu l’as trouvée toi-même.', helped: 'Fini, avec une ou deux étapes montrées.',
    bookCopy: 'Recopie ceci dans ton cahier', answer: 'Réponse', working: 'Tes calculs',
    check: 'Vérifier', next: 'Suivant', finish: 'Terminer', solved: 'faites', level: 'Niveau',
    yourAnswers: 'Tes réponses', resumed: 'Tu reprends où tu en étais.', redoing: 'À refaire', ofN: (i, n) => `${i} sur ${n}`,
    noItems: 'Pas encore de questions', back: 'Retour',
  },
  he: {
    title: 'מכנה משותף', headSame: 'אותו מכנה', headDiff: 'מכנים שונים',
    question: 'חברו. אחר כך סיימו את התשובה.',
    stage: { solo: 'תשובה', find: 'מכנה משותף', change: 'הרחבה', add: 'חיבור', finish: 'סיום' },
    findTitle: 'מצאו את המכנה המשותף.', findSub: 'לחצו על המספר הראשון שנמצא בשני לוחות הכפל.',
    findSubTyped: 'כתבו את המספר הראשון שנמצא בשני לוחות הכפל.', lcmLabel: 'מכנה משותף',
    lcmAddedBottoms: (v, a, b) => `${v} זה ${iso(`${a} + ${b}`)}. מכנה משותף נמצא בשני לוחות הכפל.`,
    soloTitle: 'פותרים לבד.', soloSub: 'פתרו במחברת. אחר כך כתבו את התשובה.',
    hintSoloDiff: (a, b) => `התחילו במכנה המשותף: המספר הראשון בלוח הכפל של ${a} ושל ${b}.`,
    hintSoloSame: 'חברו את המונים, המכנה נשאר. אחר כך סיימו: מספר מעורב, בצורה המצומצמת.',
    soloUnfinished: 'הכמות נכונה, אבל התשובה לא גמורה. סיימו כאן.',
    soloWhole: 'השברים יחד יותר מ-1. לאן נעלם השלם? סיימו כאן.',
    soloBottoms: 'חיברתם את המכנים. קודם צריך חתיכות באותו גודל. עשו את זה שלב אחרי שלב.',
    soloOther: 'לא בדיוק. עשו את זה שלב אחרי שלב.',
    soloSteps: 'הנה השלבים. עשו אותם אחד אחד.',
    bookCheck: 'השוו למחברת שלכם',
    changeTitle: 'הרחיבו כל שבר.', changeSub: 'מה שעושים למכנה, עושים גם למונה.',
    addTitle: 'חברו את המונים.', addSubSame: 'החתיכות באותו גודל.', addSubDiff: 'עכשיו כל החתיכות באותו גודל.',
    finishTitle: 'סיימתם?', finishSub: 'פחות מ-1, ובצורה המצומצמת?',
    choice: { done: 'כן, סיימנו', simplify: 'לא, אפשר לצמצם', mixed: 'לא, זה 1 או יותר' },
    mixedTitle: 'הפכו למספר מעורב.', mixedSub: (n, d) => `חלקו: ${iso(`${n} ÷ ${d}`)}.`,
    simplifyTitle: 'צמצמו.', simplifySub: 'חלקו את המונה ואת המכנה באותו מספר.',
    already: (L) => `המכנה כבר ${L}.`,
    table: (d) => `לוח הכפל של ${d}`,
    pieces: (k, L) => `${k} מתוך ${L} חתיכות`,
    found: (L) => `${L} נמצא בשני לוחות הכפל: שני הפסים נחתכים ל-${L} חתיכות שוות.`,
    notBoth: (v, d) => `${v} לא נמצא בלוח הכפל של ${d}.`,
    notLowest: (v, L) => `${v} נמצא בשניהם, אבל ${L} בא קודם. קחו את הקטן ביותר: המספרים נשארים קטנים.`,
    tapFirst: 'לחצו על מספר שנמצא בשתי השורות.',
    findHint: (big, small) => `אמרו את לוח הכפל של ${big}: ${iso(`${big}, ${2 * big}, ${3 * big} …`)} עצרו במספר הראשון שנמצא גם בלוח הכפל של ${small}.`,
    multWrong: (d, m, L) => `${iso(`${d} × ${m} = ${d * m}`)}, לא ${L}.`,
    topAdded: (k, m) => `הוספתם ${k}. כפלו את המונה ב-${m}, כמו את המכנה.`,
    topSame: (n, m) => `המכנה השתנה, אז גם המונה משתנה: ${iso(`${n} × ${m}`)}.`,
    topWrong: (n, m) => `כפלו את המונה באותו מספר: ${iso(`${n} × ${m}`)}.`,
    changeHint: (d, L) => `המכנה: ${iso(`${d} × ? = ${L}`)}. אחר כך עשו אותו דבר למונה.`,
    changed: 'נכון: אותה כמות, בחתיכות קטנות יותר.',
    fillAll: 'קודם מלאו את כל התיבות.',
    bottomAdded: (L) => `אל תחברו את המכנים. החתיכות נשארות באותו גודל, אז המכנה נשאר ${L}.`,
    bottomWrong: 'המכנה לא משתנה: החתיכות נשארות באותו גודל.',
    topSum: (s) => `חברו את המונים: ${iso(s)}.`,
    addHint: (s) => `חברו את המונים: ${iso(s)}. המכנה נשאר.`,
    added: 'נכון. עכשיו בדקו שהתשובה גמורה.',
    notDoneMixed: 'המונה לא קטן מהמכנה: זה 1 או יותר.',
    notDoneSimplify: (n, d, g) => `אפשר לחלק גם את ${n} וגם את ${d} ב-${g}.`,
    notMixed: (n, d) => `${n} קטן מ-${d}, אז זה פחות מ-1.`,
    notSimplify: (n, d) => `רק 1 מחלק גם את ${n} וגם את ${d}. אי אפשר לצמצם יותר.`,
    mixedWrong: (n, d) => `${iso(`${n} ÷ ${d}`)}: התוצאה היא המספר השלם, והשארית נכתבת במונה.`,
    simplifyWrong: (n, d, g) => `חלקו את המונה ואת המכנה באותו מספר. ${g} מחלק גם את ${n} וגם את ${d}.`,
    hintMixed: 'הסתכלו על המונה ועל המכנה. מי גדול יותר?',
    hintSimplify: (n, d) => `יש מספר שמחלק גם את ${n} וגם את ${d}?`,
    hintDone: 'המונה קטן מהמכנה? יש מספר חוץ מ-1 שמחלק את שניהם?',
    simpler: 'נכון: אותה כמות, עם מספרים קטנים יותר.',
    mixedRight: 'נכון: השלמים, ואחר כך מה שנשאר.',
    shownFind: (L) => `הוצג: ${L} הוא המספר הראשון בשני לוחות הכפל.`,
    shownChange: 'הוצג: כופלים את המונה ואת המכנה באותו מספר.',
    shownAdd: 'הוצג: מחברים את המונים, המכנה נשאר.',
    shownPick: { mixed: 'הוצג: המונה גדול יותר, אז זה יותר מ-1.', simplify: 'הוצג: למונה ולמכנה יש מחלק משותף.' },
    shownMixed: (n, d) => `הוצג: ${iso(`${n} ÷ ${d}`)}.`,
    shownSimplify: (g) => `הוצג: המונה והמכנה חולקו ב-${g}.`,
    clean: 'כל השלבים נכונים כבר בפעם הראשונה.', slipped: 'סיימתם: טעות אחת, ומצאתם אותה בעצמכם.', helped: 'סיימתם, עם שלב או שניים שהוצגו לכם.',
    bookCopy: 'העתיקו את זה למחברת', answer: 'תשובה', working: 'הדרך שלכם',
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
const shownPick = (k) => ({ en: T.en.shownPick[k], fr: T.fr.shownPick[k], he: T.he.shownPick[k] });

const btn = 'rounded-xl font-black uppercase tracking-widest border-b-[4px] active:border-b-0 active:translate-y-[4px] transition-all disabled:opacity-40 disabled:pointer-events-none';
const num = (s) => { const t = String(s ?? '').trim(); return /^\d{1,4}$/.test(t) ? Number(t) : null; };
const obj = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
const safeModel = (item) => { try { return addModel(item); } catch { return null; } };
const sigOf = (item) => JSON.stringify([item.a, item.b, item.c || null]);
/** The level's way of working: level 3 answers on its own first; from level 2 the common denominator is typed. */
const soloOf = (item) => Number(item?.level) >= 3;
const typedFindOf = (model, item) => !model.same && Number(item?.level) >= 2;
const guidedOf = (model) => (model.same ? ['add', 'finish'] : ['find', 'change', 'add', 'finish']);
const stagesOf = (model, item) => (soloOf(item) ? ['solo', ...guidedOf(model)] : guidedOf(model));
const blankState = (model, item) => ({ stage: stagesOf(model, item)[0], entries: {}, marks: {}, wrongs: {}, chain: [], pick: null, tapped: null, helped: false, slipped: false, line: false, solo: false, msg: null });
const scoresOf = (saved) => Object.fromEntries(Object.entries(obj(saved))
  .filter(([id, v]) => !id.startsWith('_') && Number(v) > 0).map(([id, v]) => [id, Math.min(1, Number(v))]));
const validForm = (f) => f && Number.isInteger(f.n) && Number.isInteger(f.d) && f.d > 0 && Number.isInteger(f.w);
/** The saved stage, if it is for this item as written now. */
function stateOf(now, item, model) {
  if (!now || !item || !model || now.id !== item.id || now.sig !== sigOf(item)) return null;
  const s = obj(now.s);
  // A problem saved part way before 27 November 2026 is still in one of these stages.
  const stages = stagesOf(model, item);
  if (!stages.includes(s.stage)) return null;
  const chain = Array.isArray(s.chain) ? s.chain.filter(validForm) : [];
  if ((s.stage === 'finish') !== (chain.length > 0)) return null;
  return {
    stage: s.stage, entries: obj(s.entries), marks: obj(s.marks), wrongs: obj(s.wrongs), chain,
    pick: s.pick === 'mixed' || s.pick === 'simplify' ? s.pick : null, tapped: Number.isInteger(s.tapped) ? s.tapped : null,
    helped: !!s.helped, slipped: !!s.slipped, line: !!s.line, solo: false, msg: s.msg || null,
  };
}

/* ---------------------------------------------------------- pictures */

/**
 * One whole as a bar of `pieces` equal pieces: solid lines every `solidEvery` pieces
 * (the fraction's own denominator), orange dashed cuts between when `cuts`, and thick
 * lines every `thickEvery` pieces (a simpler fraction drawn over the answer).
 */
function Bar({ pieces, solidEvery = 1, cuts = false, fill, thickEvery = 0, h = 30, label }) {
  const W = 300;
  const pw = W / pieces;
  return (
    <svg viewBox={`0 0 ${W} ${h}`} preserveAspectRatio="none" className="block w-full" style={{ height: h }} role="img" aria-label={label}>
      <rect x="0" y="0" width={W} height={h} className="fill-white dark:fill-slate-800" />
      {Array.from({ length: pieces }, (_, i) => (fill?.(i) ? <rect key={`f${i}`} x={i * pw} y="0" width={pw + 0.4} height={h} fill={fill(i)} /> : null))}
      {Array.from({ length: pieces - 1 }, (_, k) => {
        const i = k + 1;
        const thick = thickEvery && i % thickEvery === 0;
        const solid = i % solidEvery === 0;
        if (!thick && !solid && !cuts) return null;
        return (
          <line key={`l${i}`} x1={i * pw} x2={i * pw} y1="0" y2={h} vectorEffect="non-scaling-stroke"
            className={thick || solid ? 'stroke-slate-700 dark:stroke-slate-200' : undefined}
            stroke={thick || solid ? undefined : CUT} strokeWidth={thick ? 3.2 : solid ? 1.6 : 1.3} strokeDasharray={thick || solid ? undefined : '4 3'} />
        );
      })}
      <rect x="0" y="0" width={W} height={h} fill="none" vectorEffect="non-scaling-stroke" strokeWidth="2.2" className="stroke-slate-700 dark:stroke-slate-200" />
    </svg>
  );
}

/** A fraction in its colour, as KaTeX. */
const fracTex = (n, d, i) => `\\textcolor{${INKS[i] || '#334155'}}{\\dfrac{${n}}{${d}}}`;

/** A typed box. */
function NumBox({ id, value, mark, locked, onChange, onEnter, label, wide = false }) {
  const tone = mark === 'good' ? 'border-[#58a700] bg-[#d7ffb8] dark:bg-lime-900/30 text-[#3e7500] dark:text-lime-200'
    : mark === 'shown' ? 'border-amber-400 bg-amber-50 dark:bg-amber-900/20 text-amber-800 dark:text-amber-200'
      : mark === 'bad' ? 'border-rose-400 bg-rose-50 dark:bg-rose-900/20 text-rose-700 dark:text-rose-300'
        : 'border-cyan-300 dark:border-cyan-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100';
  return (
    <input id={`${UID}-${id}`} value={value ?? ''} readOnly={locked}
      onChange={(e) => onChange(e.target.value.replace(/[^\d]/g, '').slice(0, 3))}
      onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); onEnter?.(); } }}
      inputMode="numeric" autoComplete="off" spellCheck={false} aria-label={label} placeholder="?"
      className={`${wide ? 'w-16' : 'w-14'} h-12 sm:h-14 rounded-xl border-2 border-b-[4px] text-center font-black text-2xl sm:text-3xl tabular-nums placeholder:text-slate-300 dark:placeholder:text-slate-600 focus:outline-none focus:border-cyan-600 ${tone}`} />
  );
}

/** A fraction written with boxes: top over bottom, either may be fixed. */
function StackBox({ top, bottom }) {
  return (
    <div className="inline-flex flex-col items-center gap-1">
      {top}
      <div className="h-[3px] w-16 rounded bg-slate-800 dark:bg-slate-200" />
      {bottom}
    </div>
  );
}
const Fixed = ({ children, color }) => <div className={`h-12 sm:h-14 min-w-[3.5rem] grid place-items-center text-3xl sm:text-4xl font-black tabular-nums ${color ? '' : 'text-slate-900 dark:text-slate-100'}`} style={{ color }}>{children}</div>;

/**
 * A fraction in bold type, top over bottom, the same type as the boxes beside it (KaTeX's
 * serif next to a bold box read as two different things). `whole` writes a mixed number.
 */
const FRAC_SIZE = { sm: 'text-lg sm:text-xl', md: 'text-2xl sm:text-3xl', lg: 'text-3xl sm:text-4xl' };
function Frac({ n, d, whole = 0, color, size = 'md' }) {
  return (
    <span dir="ltr" className={`inline-flex items-center gap-1.5 font-black tabular-nums leading-none ${FRAC_SIZE[size]} ${color ? '' : 'text-slate-900 dark:text-slate-100'}`} style={{ color }}>
      {whole > 0 && <span className="text-[1.25em]">{whole}</span>}
      {n !== 0 && <span className="inline-flex flex-col items-center">
        <span className="px-0.5">{n}</span>
        <span className="block h-[3px] w-full min-w-[1.1em] rounded-full my-[0.18em] bg-current" />
        <span className="px-0.5">{d}</span>
      </span>}
    </span>
  );
}
/** A form { w, n, d } from addFractions (a whole number when n is 0). */
const FormFrac = ({ f, size = 'lg', color }) => <Frac whole={f.w || 0} n={f.n} d={f.d} size={size} color={color} />;
const Sign = ({ children, size = 'md' }) => <span className={`font-black text-slate-500 dark:text-slate-300 ${size === 'lg' ? 'text-3xl sm:text-4xl' : 'text-2xl sm:text-3xl'}`}>{children}</span>;

/**
 * The two times tables as jumps on one number line from 0 to M (twice the LCM): the first
 * fraction's table hops along the top, the second's along the bottom, so a number in both
 * is where the jumps meet. Tapping a number answers; the right one lights both rows and a
 * green band through the line. Mr. Bowen, 26 November 2026: "the multiples … don't look
 * well designed" — the rows used to be loose buttons in two empty strips.
 */
const NL = { chip: 40, gap: 26, h: 0 };
NL.line = NL.chip + NL.gap;
NL.h = NL.line * 2;
function NumberLine({ model, tapped, tappedBad, found, onTap, t }) {
  const { rows, fracs, M } = model;
  const marks = [...new Set(rows.flat())].sort((a, b) => a - b);
  const x = (v) => `${(v / M) * 100}%`;
  const rowY = (r) => (r === 0 ? 0 : NL.line + NL.gap);
  return (
    <div dir="ltr" className="flex items-stretch select-none">
      {/* The labels, level with their row of numbers; 0 level with the line. */}
      <div className="relative w-[5.5rem] sm:w-[6.5rem] shrink-0" style={{ height: NL.h }}>
        {rows.slice(0, 2).map((_, r) => (
          <div key={r} className="absolute inset-x-0 flex items-center pe-2 text-xs sm:text-sm font-black leading-tight" style={{ top: rowY(r), height: NL.chip, color: INKS[r] }}>
            {t.table(fracs[r].d)}
          </div>
        ))}
        <div className="absolute end-1 text-sm font-black text-slate-500 dark:text-slate-400" style={{ top: NL.line - 10 }}>0</div>
      </div>
      <div className="relative flex-1 me-6" style={{ height: NL.h }}>
        <svg className="absolute inset-0 w-full h-full overflow-visible" viewBox={`0 0 ${M} ${NL.h}`} preserveAspectRatio="none" aria-hidden="true">
          {rows.slice(0, 2).map((row, r) => {
            const up = r === 0;
            const peak = up ? NL.line - 22 : NL.line + 22;
            const ctrl = 2 * peak - NL.line;
            return (
              <g key={r}>
                {row.map((v, k) => {
                  const from = k === 0 ? 0 : row[k - 1];
                  return <path key={v} d={`M ${from} ${NL.line} Q ${(from + v) / 2} ${ctrl} ${v} ${NL.line}`} fill="none" stroke={INKS[r]} strokeWidth="2" strokeOpacity="0.75" vectorEffect="non-scaling-stroke" />;
                })}
                {row.map((v) => (
                  <line key={`s${v}`} x1={v} x2={v} y1={up ? NL.chip : NL.line} y2={up ? NL.line : NL.line + NL.gap} stroke={INKS[r]} strokeWidth="1.5" strokeOpacity="0.35" strokeDasharray="3 3" vectorEffect="non-scaling-stroke" />
                ))}
              </g>
            );
          })}
          <line x1="0" x2={M} y1={NL.line} y2={NL.line} strokeWidth="2.5" vectorEffect="non-scaling-stroke" className="stroke-slate-500 dark:stroke-slate-400" />
          {[0, ...marks].map((v) => <line key={`t${v}`} x1={v} x2={v} y1={NL.line - 6} y2={NL.line + 6} strokeWidth="2" vectorEffect="non-scaling-stroke" className="stroke-slate-500 dark:stroke-slate-400" />)}
        </svg>
        {found && (
          <div className="absolute -translate-x-1/2 rounded-2xl border-2 border-[#58a700] bg-[#58cc02]/15 animate-in fade-in zoom-in-95 duration-300"
            style={{ left: x(found), top: -6, bottom: -6, width: `calc(min(3rem, calc(100% * ${Math.max(...fracs.slice(0, 2).map((f) => f.d)) / M} - 4px)) + 14px)` }} />
        )}
        {rows.slice(0, 2).map((row, r) => {
          const d = fracs[r].d;
          return row.map((v) => {
            const good = found === v;
            const bad = tappedBad && v === tapped;
            const soft = !tappedBad && !found && v === tapped;
            return (
              <button key={`${r}-${v}`} type="button" onClick={() => onTap(v)} aria-label={`${v}`} disabled={!!found}
                className={`absolute -translate-x-1/2 rounded-xl border-2 border-b-[4px] font-black tabular-nums text-base sm:text-lg transition-all disabled:cursor-default
                  ${good ? 'bg-[#d7ffb8] border-[#58a700] text-[#3e7500] scale-110'
                    : bad ? 'bg-rose-50 border-rose-400 text-rose-700'
                      : soft ? 'bg-sky-50 border-sky-400 text-sky-800'
                        : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:-translate-y-0.5 active:translate-y-[1px] active:border-b-2'}`}
                style={{ left: x(v), top: rowY(r), height: NL.chip, width: `min(3rem, calc(100% * ${d / M} - 4px))`, ...(good || bad || soft ? {} : { borderColor: `${INKS[r]}55` }) }}>
                {v}
              </button>
            );
          });
        })}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------- the task */

export default function MakeThemMatch({ pool, savedData = {}, onComplete, onProgress, onQuit, bilingual = true, langs }) {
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
    const atIn = (list) => (now ? list.findIndex((it) => !!stateOf(now, it, safeModel(it))) : -1);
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
  const [S, setS] = useState(() => (item && model ? (go?.resumed && stateOf(obj(savedData)._now, item, model)) || blankState(model, item) : null));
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
  const started = S && (S.stage !== stagesOf(model || { same: true }, item)[0] || Object.values(S.entries).some((v) => String(v ?? '').trim()) || S.tapped != null || S.slipped);
  const blobNow = () => {
    const { raw, blob, log } = summary(results);
    if (!item || !S || S.stage === 'done' || !started) return { raw, blob, log };
    return { raw, log, blob: { ...blob, _now: { id: item.id, sig: sigOf(item), s: S } } };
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

  // What a hint or a check says can open under the buttons on a small screen: bring it into
  // sight (nothing moves when it is there already).
  const stepBox = useRef(null);
  useEffect(() => {
    if (S?.msg) stepBox.current?.querySelector('[role="status"]')?.scrollIntoView?.({ block: 'nearest', behavior: 'smooth' });
  }, [S?.msg]);

  const focus = (id) => setTimeout(() => document.getElementById(`${UID}-${id}`)?.focus(), 30);
  // Enter from one answer box to the next: the box is already there, so at once.
  const focusNow = (id) => document.getElementById(`${UID}-${id}`)?.focus();

  if (!items.length || (go && (!model || !S))) {
    return (
      <div className="h-screen bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center p-6 text-center">
        <div className="w-16 h-16 bg-cyan-100 dark:bg-cyan-900/30 rounded-full flex items-center justify-center mb-4">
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
  const firstBox = (m, it) => (soloOf(it) ? 'aw' : m.same ? 'st' : typedFindOf(m, it) ? 'lcm' : null);
  const begin = (list, kind) => {
    if (!list.length) return;
    const m = safeModel(list[0]);
    setS(blankState(m, list[0]));
    setGo({ ids: list.map((it) => it.id), pos: 0, kind, resumed: false });
    if (firstBox(m, list[0])) focus(firstBox(m, list[0]));
  };
  const goNext = () => {
    if (go.pos >= go.ids.length - 1) { setGo(null); return; }
    const nextItem = items.find((it) => it.id === go.ids[go.pos + 1]);
    const m = safeModel(nextItem);
    setS(blankState(m, nextItem));
    setGo({ ...go, pos: go.pos + 1, resumed: false });
    if (firstBox(m, nextItem)) focus(firstBox(m, nextItem));
  };

  const chipStates = (nowId) => items.map((it, i) => ({
    key: it.id, n: i + 1,
    state: it.id === nowId ? 'now' : results[it.id]?.score === 1 ? 'clean' : results[it.id] ? 'help' : 'todo',
  }));
  const title = pick(pool?.title, pool?.titleFr, pool?.titleHe) || t.title;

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
  const { fracs, L, mults, tops, sumTop, same } = model;
  const stages = stagesOf(model, item);
  const at = stages.indexOf(S.stage);
  const typedFind = typedFindOf(model, item);
  const done = S.stage === 'done';
  const reached = (k) => done || at > stages.indexOf(k);
  const cur = S.chain[S.chain.length - 1] || null;
  const toChange = fracs.map((_, i) => i).filter((i) => mults[i] !== 1);
  const settle = () => { if (go.resumed) setGo({ ...go, resumed: false }); };
  const edit = (key, v) => {
    settle();
    set((s) => ({
      entries: { ...s.entries, [key]: v },
      marks: s.marks[key] === 'bad' ? { ...s.marks, [key]: undefined } : s.marks,
      msg: s.msg && (s.msg.tone === 'bad' || s.msg.tone === 'info') ? null : s.msg,
    }));
  };
  const plusText = (list) => list.join(' + ');
  const bump = (k) => (S.wrongs[k] || 0) + 1;
  const toStage = (stage, patch = {}) => set((s) => ({ stage, pick: null, ...patch, marks: { ...s.marks, ...(patch.marks || {}) } }));
  const end = (patch = {}) => { const helped = patch.helped ?? S.helped; set({ ...patch, stage: 'done', pick: null }); completeItem(helped); };

  // Level 3: the answer on its own. Right ends the problem; a slip opens the stages.
  const openSteps = (k) => {
    const key = { unfinished: 'soloUnfinished', whole: 'soloWhole', bottoms: 'soloBottoms', other: 'soloOther', steps: 'soloSteps' }[k];
    // Above the stage (the 'shown' place), so it is in view however tall the bars are.
    const msg = { tone: 'shown', ...(k === 'bottoms' && same ? inAll('bottomAdded', L) : inAll(key)) };
    const slipped = k !== 'steps' || S.slipped;
    if (k === 'unfinished' || k === 'whole') {
      // Everything before Finish was right: the working shows it, and Finish starts from the sum.
      const entries = { ...S.entries, st: String(sumTop), sb: String(L), lcm: String(L) };
      for (const i of toChange) { entries[`m${i}`] = String(mults[i]); entries[`t${i}`] = String(tops[i]); }
      toStage('finish', { entries, chain: [model.sum], tapped: same ? null : L, slipped, msg });
      return;
    }
    const first = guidedOf(model)[0];
    toStage(first, { slipped, msg });
    focus(first === 'add' ? 'st' : 'lcm');
  };
  const checkSolo = () => {
    const blankWhole = String(S.entries.aw ?? '').trim() === '';
    const w = blankWhole ? 0 : num(S.entries.aw);
    const n = num(S.entries.an);
    const d = num(S.entries.ad);
    if (w == null || n == null || d == null) { set({ msg: { tone: 'info', ...inAll('fillAll') } }); return; }
    const k = soloSlip(model, w, n, d);
    if (k === 'right') { end({ chain: model.chain, entries: { ...S.entries, st: String(sumTop), sb: String(L) }, tapped: same ? null : L, solo: true, msg: null }); return; }
    openSteps(k);
  };

  // Stage 1: the common denominator (tapped at level 1, typed from level 2).
  const showFind = (extra = {}) => { toStage('change', { msg: { tone: 'shown', ...inAll('shownFind', L) }, helped: true, slipped: true, tapped: L, entries: { ...S.entries, lcm: String(L) }, marks: { lcm: 'shown' }, ...extra }); focus(`m${toChange[0]}`); };
  const checkFind = () => {
    const v = num(S.entries.lcm);
    if (v == null) { set({ msg: { tone: 'info', ...inAll('fillAll') } }); return; }
    const missing = fracs.find((f) => v === 0 || v % f.d !== 0);
    if (!missing) {
      if (v === L) { toStage('change', { marks: { lcm: 'good' }, tapped: L, msg: { tone: 'ok', ...inAll('found', L) } }); focus(`m${toChange[0]}`); return; }
      // A later number in both is pointed out, not counted.
      set({ msg: { tone: 'info', ...inAll('notLowest', v, L) } });
      return;
    }
    const n = bump('find');
    if (n >= 2) { showFind({ wrongs: { ...S.wrongs, find: n } }); return; }
    const [a, b] = fracs.map((f) => f.d);
    const why = v === a + b ? inAll('lcmAddedBottoms', v, a, b) : inAll('notBoth', v, missing.d);
    set({ marks: { ...S.marks, lcm: 'bad' }, slipped: true, wrongs: { ...S.wrongs, find: n }, msg: { tone: 'bad', ...why } });
    focus('lcm');
  };
  const tap = (v) => {
    if (S.stage !== 'find') return;
    settle();
    const inRows = model.rows.map((r) => r.includes(v));
    if (inRows.every(Boolean)) {
      if (v === L) {
        // The meeting point lights up in both rows first; then the bars are cut.
        if (S.found) return;
        set({ tapped: v, found: v, msg: { tone: 'ok', ...inAll('found', L) } });
        setTimeout(() => {
          setS((s) => (s && s.stage === 'find' && s.found === v ? { ...s, stage: 'change', pick: null, found: null } : s));
          focus(`m${toChange[0]}`);
        }, 900);
        return;
      }
      set({ tapped: v, msg: { tone: 'info', ...inAll('notLowest', v, L) } });
      return;
    }
    const missing = fracs[inRows.findIndex((x) => !x)].d;
    const n = bump('find');
    if (n >= 2) { showFind({ wrongs: { ...S.wrongs, find: n } }); return; }
    set({ tapped: v, slipped: true, wrongs: { ...S.wrongs, find: n }, msg: { tone: 'bad', ...inAll('notBoth', v, missing) } });
  };

  // Stage 2: change each fraction.
  const showChange = (extra = {}) => {
    const entries = { ...S.entries };
    const marks = {};
    for (const i of toChange) {
      entries[`m${i}`] = String(mults[i]); entries[`t${i}`] = String(tops[i]);
      for (const k of [`m${i}`, `t${i}`]) marks[k] = S.marks[k] === 'good' && num(S.entries[k]) === num(entries[k]) ? 'good' : 'shown';
    }
    toStage('add', { entries, marks, helped: true, slipped: true, msg: { tone: 'shown', ...inAll('shownChange') }, ...extra });
    focus('st');
  };
  const checkChange = () => {
    let blank = false;
    let first = null;
    const marks = {};
    for (const i of toChange) {
      const f = fracs[i];
      const m = num(S.entries[`m${i}`]);
      const tt = num(S.entries[`t${i}`]);
      if (m == null || tt == null) { blank = true; if (m != null) marks[`m${i}`] = m === mults[i] ? 'good' : 'bad'; if (tt != null) marks[`t${i}`] = tt === tops[i] ? 'good' : 'bad'; }
      else { marks[`m${i}`] = m === mults[i] ? 'good' : 'bad'; marks[`t${i}`] = tt === tops[i] ? 'good' : 'bad'; }
      if (first) continue;
      if (m != null && m !== mults[i]) first = inAll('multWrong', f.d, m, L);
      else if (m != null && tt != null && tt !== tops[i]) {
        first = tt === f.n + (L - f.d) ? inAll('topAdded', L - f.d, mults[i]) : tt === f.n ? inAll('topSame', f.n, mults[i]) : inAll('topWrong', f.n, mults[i]);
      }
    }
    if (first) {
      const n = bump('change');
      if (n >= 2) { showChange({ wrongs: { ...S.wrongs, change: n } }); return; }
      set({ marks: { ...S.marks, ...marks }, slipped: true, wrongs: { ...S.wrongs, change: n }, msg: { tone: 'bad', ...first } });
      return;
    }
    if (blank) { set({ marks: { ...S.marks, ...marks }, msg: { tone: 'info', ...inAll('fillAll') } }); return; }
    toStage('add', { marks, msg: { tone: 'ok', ...inAll('changed') } });
    focus('st');
  };

  // Stage 3: add the tops.
  const addedTops = same ? fracs.map((f) => f.n) : tops;
  const showAdd = (extra = {}) => {
    const right = (k, v) => (S.marks[k] === 'good' && num(S.entries[k]) === v ? 'good' : 'shown');
    toStage('finish', { entries: { ...S.entries, st: String(sumTop), sb: String(L) }, marks: { st: right('st', sumTop), sb: right('sb', L) }, chain: [model.sum], helped: true, slipped: true, msg: { tone: 'shown', ...inAll('shownAdd') }, ...extra });
  };
  const checkAdd = () => {
    const st = num(S.entries.st);
    const sb = num(S.entries.sb);
    const marks = { ...(st != null ? { st: st === sumTop ? 'good' : 'bad' } : {}), ...(sb != null ? { sb: sb === L ? 'good' : 'bad' } : {}) };
    let wrong = null;
    if (sb != null && sb !== L) wrong = sb === L * fracs.length ? inAll('bottomAdded', L) : inAll('bottomWrong');
    else if (st != null && st !== sumTop) wrong = inAll('topSum', plusText(addedTops));
    if (wrong) {
      const n = bump('add');
      if (n >= 2) { showAdd({ wrongs: { ...S.wrongs, add: n } }); return; }
      set({ marks: { ...S.marks, ...marks }, slipped: true, wrongs: { ...S.wrongs, add: n }, msg: { tone: 'bad', ...wrong } });
      if (sb != null && sb !== L) focus('sb'); else focus('st');
      return;
    }
    if (st == null || sb == null) { set({ marks: { ...S.marks, ...marks }, msg: { tone: 'info', ...inAll('fillAll') } }); return; }
    toStage('finish', { marks, chain: [model.sum], msg: { tone: 'ok', ...inAll('added') } });
  };

  // Stage 4: is it finished?
  const opts = cur ? finishOptions(cur) : null;
  const curFrac = cur ? formOf(cur.n, cur.d) : null;
  const choose = (k) => {
    if (S.stage !== 'finish' || S.pick) return;
    settle();
    const ok = k === 'done' ? opts.done : opts[k];
    if (ok) {
      if (k === 'done') { end({ msg: null }); return; }
      set({ pick: k, msg: null, entries: { ...S.entries, fw: '', fn: '', fd: '' }, marks: { ...S.marks, fw: undefined, fn: undefined, fd: undefined } });
      focus(k === 'mixed' ? 'fw' : 'fn');
      return;
    }
    const g = hcfOf(cur);
    const why = k === 'done' ? (opts.mixed ? inAll('notDoneMixed') : inAll('notDoneSimplify', cur.n, cur.d, g))
      : k === 'mixed' ? inAll('notMixed', cur.n, cur.d) : inAll('notSimplify', cur.n, cur.d);
    const n = bump('pick');
    if (n >= 2) { showPick({ wrongs: { ...S.wrongs, pick: n } }); return; }
    set({ slipped: true, wrongs: { ...S.wrongs, pick: n }, msg: { tone: 'bad', ...why } });
  };
  const rightPick = () => (opts.mixed ? 'mixed' : opts.simplify ? 'simplify' : 'done');
  function showPick(extra = {}) {
    const k = rightPick();
    if (k === 'done') { end({ helped: true, slipped: true, msg: null, ...extra }); return; }
    set({ pick: k, helped: true, slipped: true, msg: { tone: 'shown', ...shownPick(k) }, entries: { ...S.entries, fw: '', fn: '', fd: '' }, ...extra });
    focus(k === 'mixed' ? 'fw' : 'fn');
  }
  const pushForm = (f, msg, extra = {}) => set((s) => ({ chain: [...s.chain, f], pick: null, entries: { ...s.entries, fw: '', fn: '', fd: '' }, marks: { ...s.marks, fw: undefined, fn: undefined, fd: undefined }, msg, ...extra }));
  const showForm = (extra = {}) => {
    if (S.pick === 'mixed') pushForm(toMixed(cur), { tone: 'shown', ...inAll('shownMixed', cur.n, cur.d) }, { helped: true, slipped: true, ...extra });
    else pushForm(simplest(cur), { tone: 'shown', ...inAll('shownSimplify', hcfOf(cur)) }, { helped: true, slipped: true, ...extra });
  };
  const checkForm = () => {
    const fn = num(S.entries.fn);
    if (S.pick === 'mixed') {
      const fw = num(S.entries.fw);
      if (fw == null || fn == null) { set({ msg: { tone: 'info', ...inAll('fillAll') } }); return; }
      if (mixedOk(cur, fw, fn)) { pushForm(toMixed(cur), { tone: 'ok', ...inAll('mixedRight') }); return; }
      const n = bump('form');
      if (n >= 2) { showForm({ wrongs: { ...S.wrongs, form: n } }); return; }
      const m = toMixed(cur);
      set({ slipped: true, wrongs: { ...S.wrongs, form: n }, marks: { ...S.marks, fw: fw === m.w ? 'good' : 'bad', fn: fn === m.n ? 'good' : 'bad' }, msg: { tone: 'bad', ...inAll('mixedWrong', cur.n, cur.d) } });
      return;
    }
    const fd = num(S.entries.fd);
    if (fn == null || fd == null) { set({ msg: { tone: 'info', ...inAll('fillAll') } }); return; }
    if (simplifyOk(curFrac, fn, fd)) { pushForm(formOf(fn, fd, cur.w), { tone: 'ok', ...inAll('simpler') }); return; }
    const n = bump('form');
    if (n >= 2) { showForm({ wrongs: { ...S.wrongs, form: n } }); return; }
    set({ slipped: true, wrongs: { ...S.wrongs, form: n }, marks: { ...S.marks, fn: 'bad', fd: 'bad' }, msg: { tone: 'bad', ...inAll('simplifyWrong', cur.n, cur.d, hcfOf(cur)) } });
  };

  const check = () => {
    if (done) return;
    settle();
    if (S.stage === 'solo') { checkSolo(); return; }
    if (S.stage === 'find') { if (typedFind) checkFind(); else set({ msg: { tone: 'info', ...inAll('tapFirst') } }); return; }
    if (S.stage === 'change') { checkChange(); return; }
    if (S.stage === 'add') { checkAdd(); return; }
    if (S.stage === 'finish' && S.pick) checkForm();
  };
  const hint = () => {
    if (done) return;
    settle();
    let h;
    if (S.stage === 'solo') {
      const [a, b] = fracs.map((f) => f.d);
      h = same ? inAll('hintSoloSame') : inAll('hintSoloDiff', a, b);
    } else if (S.stage === 'find') {
      const [a, b] = fracs.map((f) => f.d);
      h = inAll('findHint', Math.max(a, b), Math.min(a, b));
      // Typed from level 2: the hint brings the number line back, to tap or to read.
      if (typedFind) { set({ line: true, msg: { tone: 'info', ...h } }); return; }
    } else if (S.stage === 'change') {
      const i = toChange.find((k) => S.marks[`m${k}`] !== 'good' || S.marks[`t${k}`] !== 'good') ?? toChange[0];
      h = inAll('changeHint', fracs[i].d, L);
    } else if (S.stage === 'add') h = inAll('addHint', plusText(addedTops));
    else if (S.pick === 'mixed') h = inAll('mixedSub', cur.n, cur.d);
    else if (S.pick === 'simplify') h = inAll('simplifyWrong', cur.n, cur.d, hcfOf(cur));
    else h = opts.mixed ? inAll('hintMixed') : opts.simplify ? inAll('hintSimplify', cur.n, cur.d) : inAll('hintDone');
    set({ msg: { tone: 'info', ...h } });
  };
  const showMe = () => {
    if (done) return;
    settle();
    if (S.stage === 'solo') openSteps('steps');
    else if (S.stage === 'find') showFind();
    else if (S.stage === 'change') showChange();
    else if (S.stage === 'add') showAdd();
    else if (S.pick) showForm();
    else showPick();
  };

  /* ---------------------------------------------------------- render */
  const cleared = items.reduce((sum, it) => sum + (results[it.id]?.score || 0), 0);
  const isLast = go.pos === go.ids.length - 1;
  const levelRaw = item.level ? pool?.levels?.[item.level] : null;
  const levelName = typeof levelRaw === 'string' ? levelRaw : pick(levelRaw?.en, levelRaw?.fr, levelRaw?.he);
  const bigSum = `${fracs.map((f, i) => fracTex(f.n, f.d, i)).join(' + ')}`;

  // The working so far: the sum, then each finished stage.
  const segs = [];
  if (reached('change') && !same) segs.push(tops.map((x) => `\\dfrac{${x}}{${L}}`).join(' + '));
  for (const f of S.chain) segs.push(texOf(f));
  const workingLine = (
    <div dir="ltr" className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xl sm:text-2xl text-slate-900 dark:text-slate-100">
      <SafeInlineMath math={bigSum} />
      {segs.map((s, k) => <span key={k} className="inline-flex items-center gap-2"><SafeInlineMath math={`= ${s}`} /></span>)}
      {!done && <SafeInlineMath math="= \;?" />}
    </div>
  );

  // The bars: each fraction (cut once the bottom is found), then the answer.
  const cutNow = !same && reached('find');
  const fracBar = (f, i) => {
    const m = mults[i];
    const counted = cutNow && (reached('change') || (S.stage === 'change' && S.marks[`t${i}`] === 'good'));
    return (
      <div key={i} className="grid grid-cols-[3.5rem_minmax(0,1fr)] items-center gap-2">
        <div className="text-center"><Frac n={f.n} d={f.d} color={INKS[i]} size="sm" /></div>
        <div>
          <Bar pieces={cutNow ? L : f.d} solidEvery={cutNow ? m : 1} cuts={cutNow} fill={(k) => (k < (cutNow ? f.n * m : f.n) ? FILLS[i] : null)}
            label={`${f.n}/${f.d}`} h={large ? 40 : 34} />
          {counted && <div className="mt-1 text-xs sm:text-[13px] font-black" style={{ color: INKS[i] }}>{t.pieces(f.n * m, L)}</div>}
        </div>
      </div>
    );
  };
  const filledAnswer = reached('add');
  const wholes = Math.max(1, Math.ceil(sumTop / L));
  const pieceColour = (g) => {
    let acc = 0;
    for (let i = 0; i < addedTops.length; i += 1) { acc += addedTops[i]; if (g < acc) return FILLS[i]; }
    return null;
  };
  const thick = cur && L % cur.d === 0 && cur.d !== L ? L / cur.d : 0;
  const answerBars = (
    <div className="grid grid-cols-[3.5rem_minmax(0,1fr)] items-center gap-2">
      <div className="text-center text-2xl font-black text-[#4a8b23]">=</div>
      <div className="flex flex-col gap-1.5">
        {Array.from({ length: wholes }, (_, w) => (
          <Bar key={w} pieces={L} solidEvery={1} fill={filledAnswer ? (k) => pieceColour(w * L + k) : null} thickEvery={filledAnswer ? thick : 0}
            label={filledAnswer ? `${sumTop}/${L}` : '?'} h={large ? 40 : 34} />
        ))}
      </div>
    </div>
  );
  // On your own, the answer bar would give its pieces away.
  const showAnswerBar = !(S.stage === 'find' || S.stage === 'change' || S.stage === 'solo');

  const changeRow = (i) => {
    const f = fracs[i];
    const m = num(S.entries[`m${i}`]);
    const lockedRow = S.marks[`m${i}`] === 'good' && S.marks[`t${i}`] === 'good';
    return (
      <div key={i} dir="ltr" className="grid grid-cols-[auto_auto_auto] grid-rows-[auto_auto_auto] items-center justify-center gap-x-2 sm:gap-x-3">
        <Fixed color={INKS[i]}>{f.n}</Fixed>
        <div className="flex items-center gap-1 text-lg sm:text-xl font-black text-slate-500 dark:text-slate-300">× {m ?? '?'} <ArrowRight className="w-5 h-5" strokeWidth={3} /></div>
        <NumBox id={`t${i}`} value={S.entries[`t${i}`]} mark={S.marks[`t${i}`]} locked={lockedRow} onChange={(v) => edit(`t${i}`, v)} onEnter={check} label={`top of ${f.n}/${f.d} over ${L}`} />
        <div className="h-[3px] w-14 rounded justify-self-center" style={{ backgroundColor: INKS[i] }} />
        <div />
        <div className="h-[3px] w-16 rounded bg-slate-800 dark:bg-slate-200 justify-self-center" />
        <Fixed color={INKS[i]}>{f.d}</Fixed>
        <div className="flex items-center gap-1 text-lg sm:text-xl font-black text-slate-500 dark:text-slate-300">×
          <NumBox id={`m${i}`} value={S.entries[`m${i}`]} mark={S.marks[`m${i}`]} locked={lockedRow} onChange={(v) => edit(`m${i}`, v)} onEnter={check} label={`times ${f.d} makes ${L}`} />
          <ArrowRight className="w-5 h-5" strokeWidth={3} /></div>
        <Fixed>{L}</Fixed>
      </div>
    );
  };

  let stageTitle = '';
  let stageSub = null;
  let body = null;
  if (S.stage === 'solo') {
    stageTitle = t.soloTitle; stageSub = t.soloSub;
    body = (
      <div dir="ltr" className="flex flex-wrap items-center justify-center gap-3 text-3xl sm:text-4xl text-slate-900 dark:text-slate-100">
        {fracs.map((f, i) => (
          <span key={i} className="inline-flex items-center gap-3">
            {i > 0 && <Sign size="lg">+</Sign>}
            <Frac n={f.n} d={f.d} color={INKS[i]} size="lg" />
          </span>
        ))}
        <Sign size="lg">=</Sign>
        <NumBox id="aw" value={S.entries.aw} mark={S.marks.aw} onChange={(v) => edit('aw', v)} onEnter={() => focusNow('an')} label="whole number" />
        <StackBox
          top={<NumBox id="an" value={S.entries.an} mark={S.marks.an} onChange={(v) => edit('an', v)} onEnter={() => focusNow('ad')} label="top" />}
          bottom={<NumBox id="ad" value={S.entries.ad} mark={S.marks.ad} onChange={(v) => edit('ad', v)} onEnter={check} label="bottom" />} />
      </div>
    );
  } else if (S.stage === 'find' && typedFind) {
    stageTitle = t.findTitle; stageSub = t.findSubTyped;
    body = (
      <div className="flex flex-col items-stretch gap-4">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <span className="text-xl sm:text-2xl font-black text-slate-700 dark:text-slate-200">{t.lcmLabel}</span>
          <NumBox id="lcm" value={S.entries.lcm} mark={S.marks.lcm} onChange={(v) => edit('lcm', v)} onEnter={check} label="common denominator" wide />
        </div>
        {S.line && <NumberLine model={model} tapped={S.tapped} tappedBad={false} found={S.found || null} onTap={tap} t={t} />}
      </div>
    );
  } else if (S.stage === 'find') {
    stageTitle = t.findTitle; stageSub = t.findSub;
    body = <NumberLine model={model} tapped={S.tapped} tappedBad={S.msg?.tone === 'bad'} found={S.found || null} onTap={tap} t={t} />;
  } else if (S.stage === 'change') {
    stageTitle = t.changeTitle; stageSub = t.changeSub;
    body = (
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-start justify-center gap-x-8 gap-y-4">
          {fracs.map((f, i) => (mults[i] === 1
            ? <div key={i} className="flex flex-col items-center gap-2 py-2"><Frac n={f.n} d={f.d} color={INKS[i]} size="lg" /><span className="inline-flex items-center gap-1 text-sm font-black text-[#3e7500]"><Check className="w-4 h-4" strokeWidth={3} /> {t.already(L)}</span></div>
            : changeRow(i)))}
        </div>
      </div>
    );
  } else if (S.stage === 'add') {
    stageTitle = t.addTitle; stageSub = same ? t.addSubSame : t.addSubDiff;
    body = (
      <div dir="ltr" className="flex flex-wrap items-center justify-center gap-3 text-3xl sm:text-4xl text-slate-900 dark:text-slate-100">
        {addedTops.map((x, i) => (
          <span key={i} className="inline-flex items-center gap-3">
            {i > 0 && <Sign size="lg">+</Sign>}
            <Frac n={x} d={L} color={INKS[i]} size="lg" />
          </span>
        ))}
        <Sign size="lg">=</Sign>
        <StackBox
          top={<NumBox id="st" value={S.entries.st} mark={S.marks.st} onChange={(v) => edit('st', v)} onEnter={check} label="top of the answer" />}
          bottom={<NumBox id="sb" value={S.entries.sb} mark={S.marks.sb} onChange={(v) => edit('sb', v)} onEnter={check} label="bottom of the answer" />} />
      </div>
    );
  } else if (S.stage === 'finish' && !S.pick) {
    stageTitle = t.finishTitle; stageSub = t.finishSub;
    body = (
      <div className="flex flex-col items-center gap-3">
        <FormFrac f={cur} size="lg" />
        <div className="w-full grid gap-2 sm:grid-cols-3">
          {['done', 'simplify', 'mixed'].map((k) => (
            <button key={k} type="button" onClick={() => choose(k)}
              className="rounded-xl border-2 border-b-[4px] px-3 py-3 text-base font-black transition-all active:translate-y-[2px] active:border-b-2 border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-100 bg-white dark:bg-slate-800 hover:border-cyan-500">
              {t.choice[k]}
            </button>
          ))}
        </div>
      </div>
    );
  } else if (S.stage === 'finish') {
    const mixed = S.pick === 'mixed';
    stageTitle = mixed ? t.mixedTitle : t.simplifyTitle;
    stageSub = mixed ? t.mixedSub(cur.n, cur.d) : t.simplifySub;
    body = (
      <div dir="ltr" className="flex flex-wrap items-center justify-center gap-3 text-3xl sm:text-4xl text-slate-900 dark:text-slate-100">
        <FormFrac f={cur} size="lg" />
        <Sign size="lg">=</Sign>
        {mixed ? (
          <>
            <NumBox id="fw" value={S.entries.fw} mark={S.marks.fw} onChange={(v) => edit('fw', v)} onEnter={check} label="whole number" />
            <StackBox top={<NumBox id="fn" value={S.entries.fn} mark={S.marks.fn} onChange={(v) => edit('fn', v)} onEnter={check} label="top" />} bottom={<Fixed>{cur.d}</Fixed>} />
          </>
        ) : (
          <>
            {cur.w > 0 && <Fixed>{cur.w}</Fixed>}
            <StackBox top={<NumBox id="fn" value={S.entries.fn} mark={S.marks.fn} onChange={(v) => edit('fn', v)} onEnter={check} label="top" />}
              bottom={<NumBox id="fd" value={S.entries.fd} mark={S.marks.fd} onChange={(v) => edit('fd', v)} onEnter={check} label="bottom" />} />
          </>
        )}
      </div>
    );
  }

  const kitMsg = S.msg && say(S.msg) ? { tone: S.msg.tone, en: say(S.msg), vn: say(S.msg), fr: say(S.msg), he: say(S.msg) } : null;
  // On your own shows one pill; once the stages open, they show without it.
  const pills = S.stage === 'solo' ? ['solo'] : stages.filter((k) => k !== 'solo');
  const pillAt = pills.indexOf(S.stage);
  const stepPills = pills.map((k, i) => ({ key: k, label: t.stage[k], state: done || i < pillAt ? 'done' : i === pillAt ? 'now' : 'todo' }));
  const story = pick(item.context, item.contextFr, item.contextHe);
  const doneColour = S.helped ? '#d97706' : '#47a602';
  const lineOf = (it) => {
    const m = safeModel(it);
    const left = m.fracs.map((f) => `\\tfrac{${f.n}}{${f.d}}`).join(' + ');
    return results[it.id] ? `${left} = ${texOf(m.final, true)}` : `${left} = \\;?`;
  };
  const studentWorking = [bigSum, ...segs].join(' = ');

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
        <div className="sp-layout sp-board max-w-6xl flex-1 w-full mx-auto p-3 sm:p-5">
          <div className="sp-q flex flex-col gap-3">
            <QuestionCard ink={INK} icon={same ? ListChecks : Scissors} head={same ? t.headSame : t.headDiff}
              doneText={`${cleared % 1 === 0 ? cleared : cleared.toFixed(1)} / ${items.length} ${t.solved}`}
              levelWord={t.level} level={item.level || null} levelName={levelName}
              context={story ? <StepText text={story} /> : null}
              question={t.question} big={<div dir="ltr"><SafeInlineMath math={bigSum} /></div>}>
              {segs.length > 0 && (
                <div className="pt-2 border-t border-slate-100 dark:border-slate-700">
                  <div className="pb-1 text-[12px] font-black uppercase tracking-widest text-slate-500 dark:text-slate-400">{t.working}</div>
                  {workingLine}
                </div>
              )}
            </QuestionCard>
          </div>
          <div ref={stepBox} className="sp-step [&_[role=status]]:scroll-mb-24 [&_[role=status]]:scroll-mt-3">
            {!done ? (
              <div className="h-full rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm p-3 sm:p-5 flex flex-col gap-3">
                <StepPanel plain ink={INK} lang={lang} steps={stepPills} n={pillAt + 1} title={stageTitle} sub={stageSub} msg={kitMsg}>
                  <div dir="ltr" className="flex flex-col gap-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700 p-2.5 sm:p-3">
                    {fracs.map(fracBar)}
                    {showAnswerBar && answerBars}
                  </div>
                  <div className="py-2 lg:py-5">{body}</div>
                </StepPanel>
              </div>
            ) : (
              <div className="h-full rounded-2xl border-2 shadow-sm overflow-hidden animate-in fade-in zoom-in-95 duration-300 bg-white dark:bg-slate-900 flex flex-col" style={{ borderColor: doneColour }}>
                <div className="px-4 py-3 flex items-center gap-3 text-white" style={{ backgroundColor: doneColour }}>
                  {S.helped ? <Lightbulb className="w-6 h-6 shrink-0" strokeWidth={2.5} /> : <Trophy className="w-6 h-6 shrink-0" strokeWidth={2.5} />}
                  <div className={`font-black ${large ? 'text-xl' : ''}`}>{S.helped ? t.helped : S.slipped ? t.slipped : t.clean}</div>
                </div>
                <div className="flex-1 p-3 sm:p-5 flex flex-col justify-center gap-3">
                  <div dir="ltr" className="flex flex-col gap-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700 p-2.5 sm:p-3">
                    {fracs.map(fracBar)}
                    {answerBars}
                  </div>
                  {/* The label over the working it names. */}
                  <div>
                    <div className="mb-1.5 flex items-center gap-2 text-[12px] font-black uppercase tracking-widest" style={{ color: INK }}><Pencil className="w-4 h-4" strokeWidth={3} /> {S.solo ? t.bookCheck : t.bookCopy}</div>
                    <div className="flex items-center justify-center rounded-xl border-2 p-3 min-w-0" style={{ borderColor: INK, backgroundColor: 'rgba(14,116,144,0.07)' }}>
                      <div dir="ltr" className="text-xl sm:text-2xl text-slate-900 dark:text-slate-100 overflow-x-auto overflow-y-hidden py-1"><SafeInlineMath math={studentWorking} /></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
          <div className="sp-work">
            <div className="h-full rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm p-2.5 sm:p-3">
              <div className="px-2 pb-1 text-[12px] font-black uppercase tracking-widest text-slate-500 dark:text-slate-400">{t.yourAnswers}</div>
              <ol className="grid grid-cols-2 gap-x-3">
                {items.map((it, i) => {
                  const r = results[it.id];
                  return (
                    <li key={it.id} className={`flex items-center gap-2 px-2 py-0.5 rounded-lg border-b border-slate-100 dark:border-slate-800 ${it.id === item.id ? 'bg-cyan-50 dark:bg-cyan-900/20' : ''}`}>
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
              <ActionBar lang={lang} large={large} onHint={hint} onShowMe={showMe}
                onCheck={(S.stage === 'find' && !typedFind) || (S.stage === 'finish' && !S.pick) ? undefined : check} checkLabel={t.check} />
            ) : (
              <ActionBar lang={lang} large={large} next={{ label: isLast ? t.finish : t.next, ink: INK, onClick: goNext }} />
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
