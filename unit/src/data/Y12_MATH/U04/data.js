// unit/src/data/Y12_MATH/U04/data.js
// Year 12 Maths Unit 4: Integrals of Exponential and Log Functions (7 December 2026). Asked
// for as "the final unit on logs covering bagrut standards for integration of exponentials
// and logs"; plan shown and approved ("Yes, build it"). The 5-unit Bagrut's integrals of
// exponential and log functions: (ln x)′ (Unit 3 left it for here), ∫e^(ax+b), ∫aˣ, ∫1/x,
// ∫f′/f, ∫f′e^f, exact definite integrals, "show that F is an antiderivative", areas under
// and between curves, a tangent's area, and volumes of revolution. The last unit of the
// track's exponential and log functions.
//
// Seven tasks (src/data/units.js), 135 XP on offer, the unit stops at 100:
//   the lesson (notes.js); key words (realWords); Integrate, Volumes and Bagrut challenge
//   (step sets in unit/content/Y12_MATH/U04/); Areas (`areas` below, unit/src/tasks/Areas.jsx);
//   the quiz (assessment.js).
// Every question carries a Calculator / No calculator badge (Bowen, 30 November 2026).
// Almost all of this unit is exact, No calculator: only two volumes to 2 decimal places want one.
// English and Hebrew (meta.vietnamese: false, meta.hebrew: true): every string has a …He
// twin, every key word its Hebrew word, meaning and sentence. Worked examples use Mr Bowen.
// Every question is new: none is copied from the coursebook or a Bagrut paper.
import { notes } from './notes.js';
import { assessment } from './assessment.js';

export const U04_DATA = {
  meta: {
    id: 'U04',
    title: 'Integrals of Exponential and Log Functions',
    desc: 'Differentiate ln x, integrate eˣ, aˣ, 1/x and f′/f, and find exact areas under and between curves and volumes of revolution.',
    track: 'Y12_MATH',
    icon: 'AreaChart',
    vietnamese: false,
    hebrew: true,
    audio: false,
  },

  // The words the lesson and the questions are written in, with their Hebrew. The Key
  // words task reviews them as cards, then quizzes them in English; the Arcade asks them too.
  realWords: [
    {
      word: 'Integral', he: 'אינטגרל',
      def: 'The reverse of a derivative; a definite integral also gives an area.',
      heDef: 'הפעולה ההפוכה לנגזרת; אינטגרל מסוים נותן גם שטח.',
      sent: 'The integral of e to the x is e to the x plus C.',
      heSent: 'האינטגרל של e בחזקת x הוא e בחזקת x ועוד C.',
      isReal: true,
    },
    {
      word: 'Antiderivative', he: 'פונקציה קדומה',
      def: 'A function whose derivative is the given function.',
      heDef: 'פונקציה שהנגזרת שלה היא הפונקציה הנתונה.',
      sent: 'x ln x minus x is an antiderivative of ln x.',
      heSent: 'x ln x פחות x היא פונקציה קדומה של ln x.',
      isReal: true,
    },
    {
      word: 'Indefinite integral', he: 'אינטגרל לא מסוים',
      def: 'All the antiderivatives of a function, written with plus C.',
      heDef: 'כל הפונקציות הקדומות של פונקציה, כתובות עם ועוד C.',
      sent: 'The indefinite integral of 1 over x is ln of the absolute value of x, plus C.',
      heSent: 'האינטגרל הלא מסוים של 1 חלקי x הוא ln של הערך המוחלט של x, ועוד C.',
      isReal: true,
    },
    {
      word: 'Definite integral', he: 'אינטגרל מסוים',
      def: 'An integral between two numbers: F of the top one minus F of the bottom one.',
      heDef: 'אינטגרל בין שני מספרים: F של העליון פחות F של התחתון.',
      sent: 'The definite integral of 1 over x from 1 to e is 1.',
      heSent: 'האינטגרל המסוים של 1 חלקי x מ-1 עד e הוא 1.',
      isReal: true,
    },
    {
      word: 'Constant of integration', he: 'קבוע האינטגרציה',
      def: 'The plus C at the end of an indefinite integral: any number can be added.',
      heDef: 'ה-ועוד C בסוף אינטגרל לא מסוים: אפשר להוסיף כל מספר.',
      sent: 'Every antiderivative differs by the constant of integration.',
      heSent: 'הפונקציות הקדומות נבדלות זו מזו בקבוע האינטגרציה.',
      isReal: true,
    },
    {
      word: 'Natural logarithm', he: 'לוגריתם טבעי',
      def: 'The log to base e, written ln.',
      heDef: 'הלוג בבסיס e, שכותבים ln.',
      sent: 'The derivative of the natural logarithm of x is 1 over x.',
      heSent: 'הנגזרת של הלוגריתם הטבעי של x היא 1 חלקי x.',
      isReal: true,
    },
    {
      word: 'Absolute value', he: 'ערך מוחלט',
      def: 'A number without its sign: the absolute value of minus 3 is 3.',
      heDef: 'מספר בלי הסימן שלו: הערך המוחלט של מינוס 3 הוא 3.',
      sent: 'The absolute value keeps ln defined when x is negative.',
      heSent: 'הערך המוחלט שומר על ln מוגדר כש-x שלילי.',
      isReal: true,
    },
    {
      word: 'Limits of integration', he: 'גבולות האינטגרציה',
      def: 'The two numbers at the bottom and the top of a definite integral.',
      heDef: 'שני המספרים בתחתית ובראש של אינטגרל מסוים.',
      sent: 'The limits of integration are where the two curves meet.',
      heSent: 'גבולות האינטגרציה הם הנקודות שבהן שתי העקומות נפגשות.',
      isReal: true,
    },
    {
      word: 'Area', he: 'שטח',
      def: 'How much flat space a region covers. An area is never negative.',
      heDef: 'כמה מקום שטוח תחום מכסה. שטח אף פעם לא שלילי.',
      sent: 'The area under e to the x from 0 to ln 4 is 3.',
      heSent: 'השטח מתחת ל-e בחזקת x מ-0 עד ln 4 הוא 3.',
      isReal: true,
    },
    {
      word: 'Bounded by', he: 'מוגבל על ידי',
      def: 'Closed in on every side by the given curves and lines.',
      heDef: 'סגור מכל הצדדים על ידי העקומות והקווים הנתונים.',
      sent: 'Find the area bounded by the curve, the x-axis and the line x equals 2.',
      heSent: 'מצאו את השטח המוגבל על ידי העקומה, ציר ה-x והישר x שווה 2.',
      isReal: true,
    },
    {
      word: 'Intersection point', he: 'נקודת חיתוך',
      def: 'A point where two graphs meet.',
      heDef: 'נקודה שבה שני גרפים נפגשים.',
      sent: 'Solve f of x equals g of x to find the intersection points.',
      heSent: 'פותרים f של x שווה g של x כדי למצוא את נקודות החיתוך.',
      isReal: true,
    },
    {
      word: 'Volume of revolution', he: 'נפח גוף סיבוב',
      def: 'The volume of the solid made by turning a region around an axis.',
      heDef: 'הנפח של הגוף שנוצר כשמסובבים תחום סביב ציר.',
      sent: 'The volume of revolution is pi times the integral of y squared.',
      heSent: 'נפח גוף הסיבוב הוא פאי כפול האינטגרל של y בריבוע.',
      isReal: true,
    },
    {
      word: 'Rotate', he: 'לסובב',
      def: 'To turn something all the way around a line.',
      heDef: 'להפוך משהו סיבוב שלם סביב קו.',
      sent: 'Rotate the region around the x-axis.',
      heSent: 'סובבו את התחום סביב ציר ה-x.',
      isReal: true,
    },
    {
      word: 'Show that', he: 'הראו ש',
      def: 'Prove a result you are given, step by step.',
      heDef: 'הוכיחו תוצאה שנתונה לכם, שלב אחרי שלב.',
      sent: 'Show that the derivative of F is f.',
      heSent: 'הראו שהנגזרת של F היא f.',
      isReal: true,
    },
  ],

  // Areas (unit/src/tasks/Areas.jsx): the Bagrut's area question, one stage at a time, with
  // the region drawn as it goes. Only the curves, the ends, top minus bottom, an
  // antiderivative and the area are written here; utils/areas.js works out which side is on
  // top, checks that the sides meet where the item says and nowhere else in the view,
  // integrates numerically, and refuses an item whose written answers are wrong.
  // No calculator throughout: every answer exact.
  areas: {
    title: 'Areas',
    titleHe: 'שטחים',
    intro: 'Find each area one stage at a time, as in a Bagrut question. Each stage you finish is drawn on the sketch. No calculator: keep every answer exact.',
    introHe: 'מצאו כל שטח שלב אחרי שלב, כמו בשאלת בגרות. כל שלב שמסיימים מצויר על הסקיצה. בלי מחשבון: כל תשובה מדויקת.',
    levels: {
      1: 'Under a curve',
      2: 'Below the x-axis',
      3: 'An answer with ln',
      4: 'Between two curves',
      5: 'A curve and a line',
      6: 'A hidden quadratic',
      7: 'A curve and its tangent',
    },
    levelsHe: {
      1: 'מתחת לעקומה',
      2: 'מתחת לציר x',
      3: 'תשובה עם ln',
      4: 'בין שתי עקומות',
      5: 'עקומה וישר',
      6: 'משוואה ריבועית נסתרת',
      7: 'עקומה והמשיק שלה',
    },
    items: [
      {
        id: 'a_e2x', level: 1,
        ask: 'The region bounded by $y = e^{2x}$, the $x$-axis, the $y$-axis and the line $x = \\ln 3$.',
        askHe: 'השטח המוגבל על ידי $y = e^{2x}$, ציר ה-$x$, ציר ה-$y$ והישר $x = \\ln 3$.',
        curves: ['e^(2x)'],
        bounds: [{ src: '0', kind: 'yaxis' }, { src: 'ln 3', kind: 'line' }],
        integrand: 'e^(2x)', anti: 'e^(2x)/2', area: '4',
        view: { x: [-1, 1.6], y: [-1.2, 10.5] },
      },
      {
        id: 'a_below', level: 2,
        ask: 'The region bounded by $y = e^{x} - 4$, the $x$-axis and the $y$-axis.',
        askHe: 'השטח המוגבל על ידי $y = e^{x} - 4$, ציר ה-$x$ וציר ה-$y$.',
        curves: ['e^x - 4'],
        bounds: [{ src: '0', kind: 'yaxis' }, { src: 'ln 4', kind: 'meet' }],
        integrand: '4 - e^x', anti: '4x - e^x', area: '4 ln 4 - 3',
        view: { x: [-1.6, 2.1], y: [-4.6, 2.6] },
      },
      {
        id: 'a_recip', level: 3,
        ask: 'The region bounded by $y = \\dfrac{6}{2x + 1}$, the $x$-axis, the $y$-axis and the line $x = 4$.',
        askHe: 'השטח המוגבל על ידי $y = \\dfrac{6}{2x + 1}$, ציר ה-$x$, ציר ה-$y$ והישר $x = 4$.',
        curves: ['6/(2x + 1)'],
        bounds: [{ src: '0', kind: 'yaxis' }, { src: '4', kind: 'line' }],
        integrand: '6/(2x + 1)', anti: '3 ln(2x + 1)', area: '6 ln 3',
        view: { x: [-0.8, 5], y: [-1, 7.2] },
      },
      {
        id: 'a_two', level: 4,
        ask: 'The region bounded by $y = e^{2x}$, $y = e^{-x}$ and the line $x = \\ln 2$.',
        askHe: 'השטח המוגבל על ידי $y = e^{2x}$, $y = e^{-x}$ והישר $x = \\ln 2$.',
        curves: ['e^(2x)', 'e^(-x)'],
        bounds: [{ src: '0', kind: 'meet' }, { src: 'ln 2', kind: 'line' }],
        integrand: 'e^(2x) - e^(-x)', anti: 'e^(2x)/2 + e^(-x)', area: '1',
        view: { x: [-1.5, 1.2], y: [-0.6, 5.2] },
      },
      {
        id: 'a_line', level: 5,
        ask: 'The region bounded by $y = \\dfrac{1}{x}$ and the line $y = \\dfrac{5}{2} - x$.',
        askHe: 'השטח המוגבל על ידי $y = \\dfrac{1}{x}$ והישר $y = \\dfrac{5}{2} - x$.',
        curves: ['1/x', '5/2 - x'],
        bounds: [{ src: '1/2', kind: 'meet' }, { src: '2', kind: 'meet' }],
        integrand: '5/2 - x - 1/x', anti: '5x/2 - x^2/2 - ln x', area: '15/8 - 2 ln 2',
        view: { x: [0.05, 3.2], y: [-0.6, 3.4] },
      },
      {
        id: 'a_hidden', level: 6,
        ask: 'The region bounded by $y = e^{2x}$ and $y = 3e^{x} - 2$.',
        askHe: 'השטח המוגבל על ידי $y = e^{2x}$ ו-$y = 3e^{x} - 2$.',
        curves: ['e^(2x)', '3e^x - 2'],
        bounds: [{ src: '0', kind: 'meet' }, { src: 'ln 2', kind: 'meet' }],
        integrand: '3e^x - 2 - e^(2x)', anti: '3e^x - 2x - e^(2x)/2', area: '3/2 - 2 ln 2',
        view: { x: [-1.6, 1.1], y: [-2.4, 5.2] },
      },
      {
        id: 'a_tangent', level: 7,
        ask: 'The region bounded by $y = e^{x}$, its tangent at $x = 1$ and the $y$-axis.',
        askHe: 'השטח המוגבל על ידי $y = e^{x}$, המשיק לה ב-$x = 1$ וציר ה-$y$.',
        curves: ['e^x'],
        tangent: { at: '1', show: 'e x' },
        bounds: [{ src: '0', kind: 'yaxis' }, { src: '1', kind: 'touch' }],
        integrand: 'e^x - e x', anti: 'e^x - e x^2/2', area: 'e/2 - 1',
        view: { x: [-1.2, 2.1], y: [-1.6, 6.4] },
      },
    ],
  },

  notes: notes,
  assessment: assessment,
};
