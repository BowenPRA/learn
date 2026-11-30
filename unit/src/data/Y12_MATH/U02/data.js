// unit/src/data/Y12_MATH/U02/data.js
// Year 12 Maths Unit 2: Exponential Equations, e and ln (Bowen, 30 November 2026; the
// slide-by-slide plan, the task list and the calculator badge approved first: "Yes, build
// it"). From the Dashboard's Additional Maths 5B (Cambridge 0606, 5.5, 5.7, 5.8), made harder
// for a student who has finished Year 11 of the 5-unit Bagrut.
//
// Seven tasks (src/data/units.js), 135 XP on offer, the unit stops at 100:
//   the lesson (notes.js); key words (realWords); Take Logs and Hidden Quadratic
//   (`takeLogs`, `hiddenQuad` below, unit/src/tasks/ExpLab.jsx); two step sets in
//   unit/content/Y12_MATH/U02/ (growth.js, challenge.js); the quiz (assessment.js).
// Every question carries a Calculator / No calculator badge (Bowen, 30 November 2026:
// "identify clearly which problems require calculators"). In the two ExpLab tasks it comes
// from each item's answer (utils/expEquations.js): Take Logs is mostly calculator, its
// "in terms of ln" level and two exact items are not; Hidden Quadratic is mostly exact,
// with two calculator items.
// English and Hebrew (meta.vietnamese: false, meta.hebrew: true): every string has a …He
// twin, every key word its Hebrew word, meaning and sentence. Worked examples use Mr Bowen.
// Every question is new: none is copied from the coursebook or a Bagrut paper.
import { notes } from './notes.js';
import { assessment } from './assessment.js';

// Plain-type maths inside a Hebrew sentence, kept left to right (Unicode isolates).
const m = (s) => `⁦${s}⁩`;

export const U02_DATA = {
  meta: {
    id: 'U02',
    title: 'Exponential Equations, e and ln',
    desc: 'Take logs to bring x down from a power, spot a hidden quadratic and reject the values a power can never take, use e and ln, and model growth and decay.',
    track: 'Y12_MATH',
    icon: 'Superscript',
    vietnamese: false,
    hebrew: true,
    audio: false,
  },

  // The words the lesson and the questions are written in, with their Hebrew. The Key
  // words task reviews them as cards, then quizzes them in English; the Arcade asks them too.
  realWords: [
    {
      word: 'Exponential equation', he: 'משוואה מעריכית',
      def: 'An equation with the unknown in a power.',
      heDef: 'משוואה שהנעלם בה נמצא בחזקה.',
      sent: 'Two to the power x equals forty-five is an exponential equation.',
      heSent: '2 בחזקת x שווה 45 היא משוואה מעריכית.',
      isReal: true,
    },
    {
      word: 'Taking logs', he: 'הפעלת לוג',
      def: 'Using the same log on both sides, so that the power law brings the power down.',
      heDef: 'הפעלת אותו לוג על שני האגפים, כדי שחוק החזקה יוריד את החזקה.',
      sent: 'Taking logs turns a power into a multiplication.',
      heSent: 'הפעלת לוג הופכת חזקה לכפל.',
      isReal: true,
    },
    {
      word: 'Hidden quadratic', he: 'משוואה ריבועית נסתרת',
      def: 'An equation that is a quadratic in disguise, because one power is the square of another.',
      heDef: 'משוואה שהיא בעצם ריבועית, כי חזקה אחת היא הריבוע של חזקה אחרת.',
      sent: 'Four to the power x is the square of two to the power x, so the equation is a hidden quadratic.',
      heSent: '4 בחזקת x הוא הריבוע של 2 בחזקת x, ולכן המשוואה היא ריבועית נסתרת.',
      isReal: true,
    },
    {
      word: 'Substitution', he: 'הצבה',
      def: 'Writing one letter for an expression, to make an equation simpler.',
      heDef: 'כתיבת אות אחת במקום ביטוי, כדי לפשט משוואה.',
      sent: 'The substitution y equals e to the x gives a quadratic in y.',
      heSent: 'ההצבה y שווה e בחזקת x נותנת משוואה ריבועית ב-y.',
      isReal: true,
    },
    {
      word: 'Reject', he: 'לפסול',
      def: 'To throw out a value because it cannot be a solution of the equation.',
      heDef: 'לזרוק ערך כי הוא לא יכול להיות פתרון של המשוואה.',
      sent: 'Reject y equals minus three: a power is never negative.',
      heSent: 'פוסלים את y שווה מינוס 3: חזקה אף פעם לא שלילית.',
      isReal: true,
    },
    {
      word: 'The number e', he: 'המספר e',
      def: 'An irrational number, about 2.718, the natural base for growth and decay.',
      heDef: 'מספר אי-רציונלי, בערך 2.718, הבסיס הטבעי לגדילה ולדעיכה.',
      sent: 'The number e appears when interest is added more and more often.',
      heSent: 'המספר e מופיע כשמוסיפים ריבית שוב ושוב.',
      isReal: true,
    },
    {
      word: 'Exact form', he: 'צורה מדויקת',
      def: 'An answer left with ln, e or a fraction in it, not rounded. No calculator.',
      heDef: 'תשובה שנשאר בה ln, e או שבר, בלי עיגול. בלי מחשבון.',
      sent: 'In exact form, x equals ln 4.',
      heSent: 'בצורה מדויקת, x שווה ln 4.',
      isReal: true,
    },
    {
      word: 'Significant figures', he: 'ספרות משמעותיות',
      def: 'The digits of a number, counted from the first digit that is not zero.',
      heDef: 'הספרות של מספר, סופרים מהספרה הראשונה שאינה אפס.',
      sent: 'To three significant figures, 0.02468 is 0.0247.',
      heSent: 'בשלוש ספרות משמעותיות, 0.02468 הוא 0.0247.',
      isReal: true,
    },
    {
      word: 'Exponential growth', he: 'גדילה מעריכית',
      def: 'Growth where the amount is multiplied by the same number, more than 1, in each equal time.',
      heDef: 'גדילה שבה הכמות מוכפלת באותו מספר, גדול מ-1, בכל פרק זמן שווה.',
      sent: 'A population that doubles every year shows exponential growth.',
      heSent: 'אוכלוסייה שמכפילה את עצמה כל שנה מראה גדילה מעריכית.',
      isReal: true,
    },
    {
      word: 'Exponential decay', he: 'דעיכה מעריכית',
      def: 'Decay where the amount is multiplied by the same number, between 0 and 1, in each equal time.',
      heDef: 'דעיכה שבה הכמות מוכפלת באותו מספר, בין 0 ל-1, בכל פרק זמן שווה.',
      sent: 'The medicine in the blood falls by exponential decay.',
      heSent: 'התרופה בדם יורדת בדעיכה מעריכית.',
      isReal: true,
    },
    {
      word: 'Initial value', he: 'ערך התחלתי',
      def: 'The value at the start, when the time is 0.',
      heDef: 'הערך בהתחלה, כשהזמן הוא 0.',
      sent: 'In N equals 80 e to the minus k t, the initial value is 80.',
      heSent: 'ב-N שווה 80 e בחזקת מינוס k t, הערך ההתחלתי הוא 80.',
      isReal: true,
    },
    {
      word: 'Half-life', he: 'זמן מחצית חיים',
      def: 'The time for a decaying amount to fall to half of what it was.',
      heDef: 'הזמן שלוקח לכמות דועכת לרדת לחצי ממה שהייתה.',
      sent: 'After two half-lives, a quarter is left.',
      heSent: 'אחרי שני זמני מחצית חיים, נשאר רבע.',
      isReal: true,
    },
    {
      word: 'Doubling time', he: 'זמן הכפלה',
      def: 'The time for a growing amount to become twice as big.',
      heDef: 'הזמן שלוקח לכמות גדלה להיות פי שניים.',
      sent: 'The doubling time does not depend on the starting amount.',
      heSent: 'זמן ההכפלה לא תלוי בכמות ההתחלתית.',
      isReal: true,
    },
  ],

  // Take Logs (unit/src/tasks/ExpLab.jsx, mode 'logs'): the Dashboard's ladder with its
  // first level cut (a plain power is Year 11), all fresh numbers, a number in front added,
  // and a seventh level at Bagrut pace. Only the question is written here; every answer
  // comes from utils/expEquations.js (checkExpItems refuses a bad item).
  takeLogs: {
    title: 'Take Logs',
    titleHe: 'הפעלת לוג',
    intro: 'x is in a power, or inside a log. Each question says whether it wants 3 significant figures (calculator) or an exact answer (no calculator).',
    introHe: 'x נמצא בחזקה, או בתוך לוג. כל שאלה אומרת אם היא רוצה 3 ספרות משמעותיות (מחשבון) או תשובה מדויקת (בלי מחשבון).',
    levels: {
      1: 'More in the power',
      2: 'A number in front',
      3: 'A different base on each side',
      4: 'Powers of e, to 3 significant figures',
      5: 'Powers of e, in terms of ln',
      6: 'Undo a log',
      7: 'Bagrut pace',
    },
    levelsHe: {
      1: 'יותר בחזקה',
      2: 'מספר לפני החזקה',
      3: 'בסיס שונה בכל אגף',
      4: 'חזקות של e, ב-3 ספרות משמעותיות',
      5: 'חזקות של e, בעזרת ln',
      6: 'ביטול לוג',
      7: 'בקצב של בגרות',
    },
    items: [
      { id: 'a_3_2x1', level: 1, kind: 'exp', base: 3, power: [2, -1], rhs: 40 },
      { id: 'a_6_2mx', level: 1, kind: 'exp', base: 6, power: [-1, 2], rhs: '0.5', note: '0.5 is less than 1, so the power 2 − x is negative.', noteHe: `0.5 קטן מ-1, ולכן החזקה ${m('2 − x')} שלילית.` },

      { id: 'b_3x5', level: 2, kind: 'exp', base: 5, power: [1, 0], rhs: 60, coef: 3, note: 'Get the power on its own before you take logs.', noteHe: 'בודדו את החזקה לפני שמפעילים לוג.' },
      { id: 'b_4x2m6', level: 2, kind: 'exp', base: 2, power: [1, 2], rhs: 50, coef: 4, add: -6 },
      { id: 'b_9m2x7', level: 2, kind: 'exp', base: 7, power: [2, 0], rhs: 1, coef: -2, add: 9 },

      { id: 'c_4_7', level: 3, kind: 'exp2', left: { base: 4, power: [1, 1] }, right: { base: 7, power: [1, -1] }, note: 'Take logs of both sides at once, then collect the x terms.', noteHe: 'הפעילו לוג על שני האגפים יחד, ואז כנסו את איברי x.' },
      { id: 'c_2_5', level: 3, kind: 'exp2', left: { base: 2, power: [3, 0] }, right: { base: 5, power: [1, 1] } },

      { id: 'd_e3x2', level: 4, kind: 'exp', base: 'e', power: [3, -2], rhs: 20, note: 'ln is the log that undoes e.', noteHe: 'ln הוא הלוג שמבטל את e.' },
      { id: 'd_em2x', level: 4, kind: 'exp', base: 'e', power: [-2, 0], rhs: '0.35' },

      { id: 'e_e2x', level: 5, kind: 'exp', base: 'e', power: [2, 0], rhs: 15, give: 'exact', note: 'In terms of ln: leave ln in the answer. No calculator.', noteHe: 'בעזרת ln: השאירו ln בתשובה. בלי מחשבון.' },
      { id: 'e_2ex3', level: 5, kind: 'exp', base: 'e', power: [1, -3], rhs: 7, coef: 2, add: 1, give: 'exact' },
      { id: 'e_e2mx', level: 5, kind: 'exp', base: 'e', power: [-1, 2], rhs: 6, give: 'exact' },
      { id: 'e_8me4x1', level: 5, kind: 'exp', base: 'e', power: [4, 1], rhs: 3, coef: -1, add: 8, give: 'exact' },

      { id: 'f_ln2x1', level: 6, kind: 'ln', arg: [2, 1], rhs: '2.5', note: 'Now x is inside a log. The inverse of ln is e to the power.', noteHe: 'עכשיו x בתוך לוג. ההופכי של ln הוא e בחזקה.' },
      { id: 'f_3lnx', level: 6, kind: 'ln', arg: [1, 0], rhs: 4, coef: 3 },
      { id: 'f_ln5mx', level: 6, kind: 'ln', arg: [-1, 5], rhs: '-0.5' },
      { id: 'f_ln3x1', level: 6, kind: 'ln', arg: [3, -1], rhs: 2, give: 'exact' },

      { id: 'g_2x3_2x1', level: 7, kind: 'exp', base: 3, power: [2, 1], rhs: 100, coef: 2, add: -10 },
      { id: 'g_5_2', level: 7, kind: 'exp2', left: { base: 5, power: [2, -1] }, right: { base: 2, power: [3, 1] } },
      { id: 'g_4e2x1', level: 7, kind: 'exp', base: 'e', power: [2, -1], rhs: 11, coef: 4, add: -1, give: 'exact' },
    ],
  },

  // Hidden Quadratic (ExpLab, mode 'quad'): the Dashboard's six levels with fresh numbers,
  // and a seventh at Bagrut pace (4^(x+1) − 17·2^x + 4 = 0, 2^x + 2^(3−x) = 9). Most answers
  // are exact; 9^x − 3^(x+2) + 18 = 0 and e^x − 14e^(−x) = 5 want a calculator.
  hiddenQuad: {
    title: 'Hidden Quadratic',
    titleHe: 'משוואה ריבועית נסתרת',
    intro: 'Two powers of the same thing hide a quadratic. Substitute, solve for y, then decide which values of y a power can really take.',
    introHe: 'שתי חזקות של אותו דבר מסתירות משוואה ריבועית. הציבו, פתרו עבור y, ואז החליטו אילו ערכי y חזקה באמת יכולה לקבל.',
    levels: {
      1: 'Split the power: one term in y',
      2: 'A plain hidden quadratic',
      3: 'A shifted power',
      4: 'A disguised base',
      5: 'Powers of e',
      6: 'With e to the minus x',
      7: 'Bagrut pace',
    },
    levelsHe: {
      1: 'מפרקים את החזקה: איבר אחד ב-y',
      2: 'משוואה ריבועית נסתרת פשוטה',
      3: 'חזקה מוזזת',
      4: 'בסיס מוסווה',
      5: 'חזקות של e',
      6: 'עם e בחזקת מינוס x',
      7: 'בקצב של בגרות',
    },
    items: [
      { id: 's_2_40', level: 1, base: 2, lhs: [[1, 1, 1], [1, 1, 3]], rhs: [40], linear: true, note: 'Not a quadratic yet: split each power into a number times 2^x.', noteHe: `עוד לא משוואה ריבועית: פרקו כל חזקה למספר כפול ${m('2^x')}.` },
      { id: 's_5_24', level: 1, base: 5, lhs: [[1, 1, 1], [-1, 1, -1]], rhs: [24], linear: true },

      { id: 'q_2_1232', level: 2, base: 2, lhs: [[1, 2, 0], [-12, 1, 0], 32], rhs: [0], given: true },
      { id: 'q_3_627', level: 2, base: 3, lhs: [[1, 2, 0], [-6, 1, 0], -27], rhs: [0] },
      { id: 'q_5_none', level: 2, base: 5, lhs: [[1, 2, 0], [4, 1, 0], 3], rhs: [0], expectNone: true },

      { id: 'd_2_516', level: 3, base: 2, lhs: [[1, 2, 0], [-5, 1, 1], 16], rhs: [0], note: 'A shifted power brings a number: 2^(x+1) = 2 × 2^x.', noteHe: `חזקה מוזזת מביאה מספר: ${m('2^(x+1) = 2 × 2^x')}.` },
      { id: 'd_3_103', level: 3, base: 3, lhs: [[1, 2, 1], [-10, 1, 0], 3], rhs: [0] },
      { id: 'd_2_224', level: 3, base: 2, lhs: [[1, 2, 0], [1, 1, 1], -24], rhs: [0] },

      { id: 'g_4_98', level: 4, base: 2, lhs: [[1, 1, 0, 4], [-9, 1, 0], 8], rhs: [0], note: 'Two bases, but one is the square of the other.', noteHe: 'שני בסיסים, אבל אחד הוא הריבוע של השני.' },
      { id: 'g_9_18', level: 4, base: 3, lhs: [[1, 1, 0, 9], [-1, 1, 2], 18], rhs: [0] },
      { id: 'g_25_125', level: 4, base: 5, lhs: [[1, 1, 0, 25], [-4, 1, 1], -125], rhs: [0] },

      { id: 'e_920', level: 5, base: 'e', lhs: [[1, 2, 0], [-9, 1, 0], 20], rhs: [0], give: 'exact', note: 'The same method with e: y = e^x, and ln turns y back into x.', noteHe: `אותה שיטה עם e: ${m('y = e^x')}, ו-ln מחזיר את y ל-x.` },
      { id: 'e_43', level: 5, base: 'e', lhs: [[1, 2, 0], [-4, 1, 0], 3], rhs: [0], give: 'exact' },
      { id: 'e_112', level: 5, base: 'e', lhs: [[1, 2, 0], [1, 1, 0], -12], rhs: [0], give: 'exact' },

      { id: 'm_158', level: 6, base: 'e', lhs: [[1, 1, 0], [15, -1, 0]], rhs: [8], give: 'exact', note: 'e^(−x) = 1/e^x, so with y = e^x it is 1/y.', noteHe: `${m('e^(−x) = 1/e^x')}, ולכן עם ${m('y = e^x')} זה ${m('1/y')}.` },
      { id: 'm_145', level: 6, base: 'e', lhs: [[1, 1, 0], [-14, -1, 0]], rhs: [5] },
      { id: 'm_none', level: 6, base: 'e', lhs: [[1, 1, 0], [4, -1, 0], 5], rhs: [0], expectNone: true },

      { id: 'b_4_17', level: 7, base: 2, lhs: [[1, 1, 1, 4], [-17, 1, 0], 4], rhs: [0] },
      { id: 'b_3_28', level: 7, base: 3, lhs: [[1, 2, 1], [-28, 1, 0], 9], rhs: [0] },
      { id: 'b_2_3mx', level: 7, base: 2, lhs: [[1, 1, 0], [1, -1, 3]], rhs: [9], note: '2^(3 − x) = 8/2^x.', noteHe: m('2^(3 − x) = 8/2^x.') },
      { id: 'b_e_15', level: 7, base: 'e', lhs: [[1, 1, 0], -2], rhs: [[15, -1, 0]], give: 'exact' },
    ],
  },

  notes: notes,
  assessment: assessment,
};
