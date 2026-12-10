// unit/src/data/Y12_MATH/U06/data.js
// Year 12 Maths Unit 6: Trigonometric Functions (started 10 December 2026). Bowen, after Unit
// 5: "move on to a new unit in the [Bagrut] curriculum focusing on the trig functions to get
// started". The 5-unit Bagrut's calculus of trig functions: radians and exact values, the
// graphs of sin, cos and tan, trig equations in an interval, derivatives (the chain, product
// and quotient rules with sin, cos and tan), extreme points on a closed interval (the ends
// count), integrals of sin, cos and 1/cos², areas and a volume.
//
// Built hidden, then listed for the student on Bowen's "Ship Unit 6" (10 December 2026).
//
// Five tasks, 115 XP on offer, the unit stops at 100: the lesson (notes.js), key words
// (realWords), Differentiate and Bagrut questions on trig (step sets in
// unit/content/Y12_MATH/U06/, with live graphs in multiples of π), the quiz (assessment.js).
// The expression engine reads sin, cos and tan for this unit (utils/calcExpr.js).
// Every question carries a Calculator / No calculator badge: all No calculator but one quiz
// question. English and Hebrew. Worked examples use Mr Bowen. Every question is new.
import { notes } from './notes.js';
import { assessment } from './assessment.js';

export const U06_DATA = {
  meta: {
    id: 'U06',
    title: 'Trigonometric Functions',
    desc: 'Radians, the graphs of sin, cos and tan, trig equations in an interval, derivatives, integrals, and Bagrut questions on an interval.',
    track: 'Y12_MATH',
    icon: 'Waves',
    vietnamese: false,
    hebrew: true,
    audio: false,
  },

  realWords: [
    {
      word: 'Radian', he: 'רדיאן',
      def: 'A unit for angles: π radians is 180 degrees.',
      heDef: 'יחידה למדידת זוויות: פאי רדיאנים הם 180 מעלות.',
      sent: 'Pi over six radians is thirty degrees.',
      heSent: 'פאי חלקי שש רדיאנים הם שלושים מעלות.',
      isReal: true,
    },
    {
      word: 'Sine', he: 'סינוס',
      def: 'The trig function sin; its graph is a wave between −1 and 1.',
      heDef: 'הפונקציה הטריגונומטרית sin; הגרף שלה הוא גל בין מינוס 1 ל-1.',
      sent: 'The sine of pi over six is one half.',
      heSent: 'הסינוס של פאי חלקי שש הוא חצי.',
      isReal: true,
    },
    {
      word: 'Cosine', he: 'קוסינוס',
      def: 'The trig function cos; its derivative is minus sine.',
      heDef: 'הפונקציה הטריגונומטרית cos; הנגזרת שלה היא מינוס סינוס.',
      sent: 'The cosine of pi over two is zero.',
      heSent: 'הקוסינוס של פאי חלקי שתיים הוא אפס.',
      isReal: true,
    },
    {
      word: 'Tangent function', he: 'טנגנס',
      def: 'tan x, which is sin x divided by cos x.',
      heDef: 'tan x, שהוא sin x חלקי cos x.',
      sent: 'The tangent function does not exist where cos x is zero.',
      heSent: 'הטנגנס לא קיים איפה ש-cos x שווה לאפס.',
      isReal: true,
    },
    {
      word: 'Period', he: 'מחזור',
      def: 'The length after which a graph repeats itself.',
      heDef: 'האורך שאחריו גרף חוזר על עצמו.',
      sent: 'The period of sine of two x is pi.',
      heSent: 'המחזור של סינוס של שתיים x הוא פאי.',
      isReal: true,
    },
    {
      word: 'Periodic', he: 'מחזורית',
      def: 'Repeating again and again after the same length.',
      heDef: 'חוזרת שוב ושוב אחרי אותו אורך.',
      sent: 'Sine and cosine are periodic functions.',
      heSent: 'סינוס וקוסינוס הן פונקציות מחזוריות.',
      isReal: true,
    },
    {
      word: 'Amplitude', he: 'משרעת',
      def: 'How far a wave goes above and below its middle.',
      heDef: 'כמה גל עולה מעל האמצע שלו ויורד מתחתיו.',
      sent: 'Three sine x has an amplitude of three.',
      heSent: 'לשלוש סינוס x יש משרעת שלוש.',
      isReal: true,
    },
    {
      word: 'Trig equation', he: 'משוואה טריגונומטרית',
      def: 'An equation with sin, cos or tan of the unknown.',
      heDef: 'משוואה עם sin, cos או tan של הנעלם.',
      sent: 'A trig equation can have two solutions in one period.',
      heSent: 'למשוואה טריגונומטרית יכולים להיות שני פתרונות במחזור אחד.',
      isReal: true,
    },
    {
      word: 'General solution', he: 'פתרון כללי',
      def: 'Every solution of a trig equation, written with plus 2πk.',
      heDef: 'כל הפתרונות של משוואה טריגונומטרית, כתובים עם ועוד 2πk.',
      sent: 'Write the general solution, then keep the ones in the interval.',
      heSent: 'כתבו את הפתרון הכללי, ואז השאירו את אלה שבתחום.',
      isReal: true,
    },
    {
      word: 'Interval', he: 'תחום',
      def: 'All the numbers between two ends, like 0 to 2π.',
      heDef: 'כל המספרים בין שני קצוות, למשל מ-0 עד 2π.',
      sent: 'Find the extreme points in the interval.',
      heSent: 'מצאו את נקודות הקיצון בתחום.',
      isReal: true,
    },
    {
      word: 'End point', he: 'נקודת קצה',
      def: 'A point at an end of a closed interval; it can be an extreme point.',
      heDef: 'נקודה בקצה של תחום סגור; היא יכולה להיות נקודת קיצון.',
      sent: 'The end point at x equals zero is a minimum.',
      heSent: 'נקודת הקצה ב-x שווה לאפס היא מינימום.',
      isReal: true,
    },
    {
      word: 'Exact value', he: 'ערך מדויק',
      def: 'A value written with roots and π, not rounded.',
      heDef: 'ערך שכתוב עם שורשים ו-π, לא מעוגל.',
      sent: 'The exact value of cos of pi over six is root three over two.',
      heSent: 'הערך המדויק של קוסינוס פאי חלקי שש הוא שורש שלוש חלקי שתיים.',
      isReal: true,
    },
  ],

  notes: notes,
  assessment: assessment,
};
