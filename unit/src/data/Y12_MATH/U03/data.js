// unit/src/data/Y12_MATH/U03/data.js
// Year 12 Maths Unit 3: Derivatives of Exponential Functions (3 December 2026). Asked for as
// "the next unit introducing calculus on exponentials (derivatives to start) ... fully up
// to standard for the bagrut", built while Bowen taught, on his "carry on with your best
// judgment". The 5-unit Bagrut's exponential functions: differentiate eˣ and aˣ, then the
// whole investigation of a function (חקירת פונקציה), tangents and rates. ln x and integrals
// wait for Unit 4.
//
// Seven tasks (src/data/units.js), 135 XP on offer, the unit stops at 100:
//   the lesson (notes.js); key words (realWords); Differentiate, Tangents and Bagrut
//   challenge (step sets in unit/content/Y12_MATH/U03/); Investigate (`investigate` below,
//   unit/src/tasks/Investigate.jsx); the quiz (assessment.js).
// Every question carries a Calculator / No calculator badge (Bowen, 30 November 2026).
// Almost all of this unit is exact, No calculator: only a rate in a real setting wants one.
// English and Hebrew (meta.vietnamese: false, meta.hebrew: true): every string has a …He
// twin, every key word its Hebrew word, meaning and sentence. Worked examples use Mr Bowen.
// Every question is new: none is copied from the coursebook or a Bagrut paper.
import { notes } from './notes.js';
import { assessment } from './assessment.js';

export const U03_DATA = {
  meta: {
    id: 'U03',
    title: 'Derivatives of Exponential Functions',
    desc: 'Differentiate eˣ and aˣ, find extreme points and asymptotes, investigate a function and sketch it, and find tangents and rates of change.',
    track: 'Y12_MATH',
    icon: 'TrendingUp',
    vietnamese: false,
    hebrew: true,
    audio: false,
  },

  // The words the lesson and the questions are written in, with their Hebrew. The Key
  // words task reviews them as cards, then quizzes them in English; the Arcade asks them too.
  realWords: [
    {
      word: 'Derivative', he: 'נגזרת',
      def: 'A function that gives the slope of a curve at each point.',
      heDef: 'פונקציה שנותנת את השיפוע של עקומה בכל נקודה.',
      sent: 'The derivative of e to the x is e to the x.',
      heSent: 'הנגזרת של e בחזקת x היא e בחזקת x.',
      isReal: true,
    },
    {
      word: 'Slope', he: 'שיפוע',
      def: 'How steep a line or a curve is: how much y changes for each 1 that x changes.',
      heDef: 'כמה קו או עקומה תלולים: בכמה y משתנה על כל 1 ש-x משתנה.',
      sent: 'On y equals e to the x, the slope at each point equals the height.',
      heSent: 'על y שווה e בחזקת x, השיפוע בכל נקודה שווה לגובה.',
      isReal: true,
    },
    {
      word: 'Tangent', he: 'משיק',
      def: 'A straight line that touches a curve at one point and has the same slope there.',
      heDef: 'קו ישר שנוגע בעקומה בנקודה אחת ויש לו שם אותו שיפוע.',
      sent: 'The tangent to y equals e to the 2x at x equals 0 is y equals 2x plus 1.',
      heSent: 'המשיק ל-y שווה e בחזקת 2x ב-x שווה 0 הוא y שווה 2x ועוד 1.',
      isReal: true,
    },
    {
      word: 'Chain rule', he: 'כלל השרשרת',
      def: 'The rule for a function inside a function: multiply by the derivative of the inside.',
      heDef: 'הכלל לפונקציה בתוך פונקציה: כופלים בנגזרת של הפנימית.',
      sent: 'By the chain rule, the derivative of e to the 3x is 3 times e to the 3x.',
      heSent: 'לפי כלל השרשרת, הנגזרת של e בחזקת 3x היא 3 כפול e בחזקת 3x.',
      isReal: true,
    },
    {
      word: 'Product rule', he: 'נגזרת של מכפלה',
      def: 'The rule for differentiating two functions multiplied together.',
      heDef: 'הכלל לגזירה של שתי פונקציות שמוכפלות זו בזו.',
      sent: 'To differentiate x times e to the x, use the product rule.',
      heSent: 'כדי לגזור את x כפול e בחזקת x, משתמשים בנגזרת של מכפלה.',
      isReal: true,
    },
    {
      word: 'Quotient rule', he: 'נגזרת של מנה',
      def: 'The rule for differentiating one function divided by another.',
      heDef: 'הכלל לגזירה של פונקציה אחת חלקי פונקציה אחרת.',
      sent: 'To differentiate e to the x over x, use the quotient rule.',
      heSent: 'כדי לגזור את e בחזקת x חלקי x, משתמשים בנגזרת של מנה.',
      isReal: true,
    },
    {
      word: 'Extreme point', he: 'נקודת קיצון',
      def: 'A point where the curve turns: a maximum or a minimum.',
      heDef: 'נקודה שבה העקומה משנה כיוון: מקסימום או מינימום.',
      sent: 'At an extreme point the derivative is 0.',
      heSent: 'בנקודת קיצון הנגזרת היא 0.',
      isReal: true,
    },
    {
      word: 'Maximum', he: 'מקסימום',
      def: 'An extreme point where the curve goes up, then down.',
      heDef: 'נקודת קיצון שבה העקומה עולה ואז יורדת.',
      sent: 'x times e to the minus x has a maximum at x equals 1.',
      heSent: 'ל-x כפול e בחזקת מינוס x יש מקסימום ב-x שווה 1.',
      isReal: true,
    },
    {
      word: 'Minimum', he: 'מינימום',
      def: 'An extreme point where the curve goes down, then up.',
      heDef: 'נקודת קיצון שבה העקומה יורדת ואז עולה.',
      sent: 'x times e to the x has a minimum at x equals minus 1.',
      heSent: 'ל-x כפול e בחזקת x יש מינימום ב-x שווה מינוס 1.',
      isReal: true,
    },
    {
      word: 'Increasing', he: 'עולה',
      def: 'Going up from left to right: the derivative is positive.',
      heDef: 'עולה משמאל לימין: הנגזרת חיובית.',
      sent: 'e to the x is increasing everywhere.',
      heSent: 'e בחזקת x עולה בכל מקום.',
      isReal: true,
    },
    {
      word: 'Decreasing', he: 'יורדת',
      def: 'Going down from left to right: the derivative is negative.',
      heDef: 'יורדת משמאל לימין: הנגזרת שלילית.',
      sent: 'e to the minus x is decreasing everywhere.',
      heSent: 'e בחזקת מינוס x יורדת בכל מקום.',
      isReal: true,
    },
    {
      word: 'Sign table', he: 'טבלת סימנים',
      def: 'A table of where the derivative is positive and where it is negative.',
      heDef: 'טבלה שמראה איפה הנגזרת חיובית ואיפה היא שלילית.',
      sent: 'The sign table shows where the function goes up and where it goes down.',
      heSent: 'טבלת הסימנים מראה איפה הפונקציה עולה ואיפה היא יורדת.',
      isReal: true,
    },
    {
      word: 'Asymptote', he: 'אסימפטוטה',
      def: 'A line that a curve gets closer and closer to without reaching it.',
      heDef: 'קו שעקומה מתקרבת אליו עוד ועוד בלי להגיע אליו.',
      sent: 'y equals 0 is an asymptote of e to the x.',
      heSent: 'y שווה 0 היא אסימפטוטה של e בחזקת x.',
      isReal: true,
    },
    {
      word: 'Investigating a function', he: 'חקירת פונקציה',
      def: 'Finding the domain, the points on the axes, the extreme points and the asymptotes of a function, then sketching it.',
      heDef: 'מציאת תחום ההגדרה, נקודות החיתוך עם הצירים, נקודות הקיצון והאסימפטוטות של פונקציה, ואז שרטוט שלה.',
      sent: 'Investigating a function ends with a sketch.',
      heSent: 'חקירת פונקציה נגמרת בסקיצה.',
      isReal: true,
    },
    {
      word: 'Rate of change', he: 'קצב שינוי',
      def: 'How fast a quantity changes: its derivative.',
      heDef: 'כמה מהר כמות משתנה: הנגזרת שלה.',
      sent: 'The rate of change of the medicine is negative, so the amount is falling.',
      heSent: 'קצב השינוי של התרופה שלילי, ולכן הכמות יורדת.',
      isReal: true,
    },
  ],

  // Investigate (unit/src/tasks/Investigate.jsx): the Bagrut's study of a function, one
  // stage at a time, with a sketch drawn as it goes. Only the function, f′ as it should be
  // shown, the zeros of f′ and the y at each are written here; the sign table, the type of
  // each point, the ends, the asymptotes and the f(x) = k range are worked out by
  // utils/investigate.js, which also refuses an item whose written answers are wrong.
  // No calculator throughout: every answer exact.
  investigate: {
    title: 'Investigate',
    titleHe: 'חקירת פונקציה',
    intro: 'Investigate each function one stage at a time, as in a Bagrut question. Each stage you finish is drawn on the sketch. No calculator: keep every answer exact.',
    introHe: 'חקרו כל פונקציה שלב אחרי שלב, כמו בשאלת בגרות. כל שלב שמסיימים מצויר על הסקיצה. בלי מחשבון: כל תשובה מדויקת.',
    levels: {
      1: 'One factor times e to a power',
      2: 'Two extreme points',
      3: 'e to a quadratic',
      4: 'A gap in the domain',
      5: 'A point that is not a turn',
      6: 'Bagrut pace',
    },
    levelsHe: {
      1: 'גורם אחד כפול חזקה של e',
      2: 'שתי נקודות קיצון',
      3: 'e בחזקת ביטוי ריבועי',
      4: 'חור בתחום ההגדרה',
      5: 'נקודה שאינה קיצון',
      6: 'בקצב של בגרות',
    },
    items: [
      { id: 'v_x3ex', level: 1, f: '(x - 3)e^x', df: 'e^x(x - 2)', zeros: ['2'], ys: ['-e^2'], axes: true, xInts: ['3'], view: { x: [-5, 3.6], y: [-9, 4] } },
      { id: 'v_xemx', level: 1, f: 'x e^(-x)', df: 'e^(-x)(1 - x)', zeros: ['1'], ys: ['1/e'], view: { x: [-1.5, 6], y: [-3, 1.2] } },
      { id: 'v_x2m3ex', level: 2, f: '(x^2 - 3)e^x', df: 'e^x(x + 3)(x - 1)', zeros: ['-3', '1'], ys: ['6/e^3', '-2e'], axes: true, xInts: ['-sqrt3', 'sqrt3'], view: { x: [-6.5, 2.2], y: [-6.5, 3] } },
      { id: 'v_ex2m2x', level: 3, f: 'e^(x^2 - 2x)', df: '(2x - 2)e^(x^2 - 2x)', zeros: ['1'], ys: ['1/e'], k: { lo: '1/e', hi: null }, view: { x: [-1.5, 3.5], y: [-1, 5] } },
      { id: 'v_exx', level: 4, f: 'e^x/x', df: 'e^x(x - 1)/x^2', zeros: ['1'], ys: ['e'], gaps: ['0'], view: { x: [-5, 4], y: [-6, 10] } },
      { id: 'v_x3ex3', level: 5, f: 'x^3 e^x', df: 'x^2 e^x(x + 3)', zeros: ['-3', '0'], ys: ['-27/e^3', '0'], axes: true, xInts: ['0'], view: { x: [-7, 1.2], y: [-2, 3] } },
      { id: 'v_e2xm4ex', level: 6, f: 'e^(2x) - 4e^x', df: '2e^x(e^x - 2)', zeros: ['ln 2'], ys: ['-4'], axes: true, xInts: ['ln 4'], k: { lo: '-4', hi: '0' }, view: { x: [-4, 2], y: [-5, 4] } },
    ],
  },

  notes: notes,
  assessment: assessment,
};
