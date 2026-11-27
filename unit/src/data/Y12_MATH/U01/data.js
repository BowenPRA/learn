// unit/src/data/Y12_MATH/U01/data.js
// Year 12 Maths Unit 1: Logarithms (Bowen, 27 November 2026: "a challeneging unit taking
// the material we already have on the dashboard and making it for my israli student who
// has finished her year 11 ... hebrew too"; slide-by-slide plan approved first). From the
// Dashboard's Additional Maths 5A, Logarithms & the Laws of Logs (Cambridge 0606, 5.1-5.3),
// made harder for a student who has finished Year 11 of the 5-unit Bagrut.
//
// Seven tasks (src/data/units.js), 135 XP on offer, the unit stops at 100:
//   the lesson (notes.js); key words (realWords); the Log Simplifier (`logSimplify`
//   below, unit/src/tasks/LogSimplify.jsx); three step sets in unit/content/Y12_MATH/U01/
//   (domains.js, mistake.js, challenge.js); the quiz (assessment.js).
// English and Hebrew (meta.vietnamese: false, meta.hebrew: true): every string has a …He
// twin, every key word its Hebrew word, meaning and sentence. Worked examples use Mr Bowen.
// Every question is new: none is copied from the coursebook or a Bagrut paper.
import { notes } from './notes.js';
import { assessment } from './assessment.js';

export const U01_DATA = {
  meta: {
    id: 'U01',
    title: 'Logarithms',
    desc: 'What a log is and when it exists, exact values, domains, and the three laws of logs: down to one log, or all the way to a number.',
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
      word: 'Logarithm', he: 'לוגריתם',
      def: 'The power a base must be raised to, to give a number.',
      heDef: 'החזקה שצריך להעלות בה בסיס כדי לקבל מספר.',
      sent: 'The logarithm of 8 to base 2 is 3, because 2 cubed is 8.',
      heSent: 'הלוגריתם של 8 בבסיס 2 הוא 3, כי 2 בשלישית זה 8.',
      isReal: true,
    },
    {
      word: 'Base', he: 'בסיס',
      def: 'The number that is raised to a power. In a log it is the small number written low.',
      heDef: 'המספר שמעלים בחזקה. בלוג זה המספר הקטן שכתוב למטה.',
      sent: 'The base of a log must be positive and not 1.',
      heSent: 'הבסיס של לוג חייב להיות חיובי ושונה מ-1.',
      isReal: true,
    },
    {
      word: 'Exponential form', he: 'צורת חזקה',
      def: 'A fact written with a power, such as 2 to the power 3 equals 8.',
      heDef: 'עובדה שכתובה עם חזקה, למשל 2 בחזקת 3 שווה 8.',
      sent: 'Write log base 5 of 25 equals 2 in exponential form.',
      heSent: 'כתבו את "לוג בבסיס 5 של 25 שווה 2" בצורת חזקה.',
      isReal: true,
    },
    {
      word: 'Log form', he: 'צורת לוג',
      def: 'The same fact written with a log, such as log base 2 of 8 equals 3.',
      heDef: 'אותה עובדה שכתובה עם לוג, למשל לוג בבסיס 2 של 8 שווה 3.',
      sent: 'In log form the power stands alone.',
      heSent: 'בצורת לוג החזקה עומדת לבד.',
      isReal: true,
    },
    {
      word: 'Common logarithm', he: 'לוגריתם עשרוני',
      def: 'A log to base 10, written lg, or often just log.',
      heDef: 'לוג בבסיס 10, שכותבים lg, או פשוט log.',
      sent: 'The common logarithm of 1000 is 3.',
      heSent: 'הלוגריתם העשרוני של 1000 הוא 3.',
      isReal: true,
    },
    {
      word: 'Natural logarithm', he: 'לוגריתם טבעי',
      def: 'A log to base e, a number close to 2.718. It is written ln.',
      heDef: 'לוג בבסיס e, מספר שקרוב ל-2.718. כותבים אותו ln.',
      sent: 'The natural logarithm of e is 1.',
      heSent: 'הלוגריתם הטבעי של e הוא 1.',
      isReal: true,
    },
    {
      word: 'Domain', he: 'תחום הגדרה',
      def: 'Every input a function accepts.',
      heDef: 'כל הקלטים שפונקציה מקבלת.',
      sent: 'The domain of ln x is x greater than 0.',
      heSent: 'תחום ההגדרה של ln x הוא x גדול מ-0.',
      isReal: true,
    },
    {
      word: 'Range', he: 'טווח',
      def: 'Every output a function can give.',
      heDef: 'כל הפלטים שפונקציה יכולה לתת.',
      sent: 'The range of a log is all real numbers.',
      heSent: 'הטווח של לוג הוא כל המספרים הממשיים.',
      isReal: true,
    },
    {
      word: 'Asymptote', he: 'אסימפטוטה',
      def: 'A line a curve gets closer and closer to, but never touches.',
      heDef: 'קו שעקומה מתקרבת אליו עוד ועוד, אבל אף פעם לא נוגעת בו.',
      sent: 'The y-axis is an asymptote of the graph of log x.',
      heSent: 'ציר ה-y הוא אסימפטוטה של הגרף של log x.',
      isReal: true,
    },
    {
      word: 'Multiplication law', he: 'לוג של מכפלה',
      def: 'The log of a product is the sum of the logs.',
      heDef: 'הלוג של מכפלה הוא סכום הלוגים.',
      sent: 'By the multiplication law, lg 20 plus lg 5 is lg 100.',
      heSent: 'לפי חוק הלוג של מכפלה, lg 20 ועוד lg 5 זה lg 100.',
      isReal: true,
    },
    {
      word: 'Division law', he: 'לוג של מנה',
      def: 'The log of a quotient is the difference of the logs.',
      heDef: 'הלוג של מנה הוא הפרש הלוגים.',
      sent: 'Use the division law to write the difference as one log.',
      heSent: 'השתמשו בחוק הלוג של מנה כדי לכתוב את ההפרש כלוג אחד.',
      isReal: true,
    },
    {
      word: 'Power law', he: 'לוג של חזקה',
      def: 'The log of a number to a power is the power times the log.',
      heDef: 'הלוג של מספר בחזקה הוא החזקה כפול הלוג.',
      sent: 'By the power law, 2 log 3 is log 9.',
      heSent: 'לפי חוק הלוג של חזקה, 2 log 3 זה log 9.',
      isReal: true,
    },
  ],

  // The Log Simplifier (unit/src/tasks/LogSimplify.jsx): the Dashboard's AM_5A ladder of 17
  // items, all fresh numbers, then a seventh level at Bagrut pace. Only the question is
  // written here; every answer comes from utils/logs.js (checkLogItems refuses a bad item).
  logSimplify: {
    title: 'Log Simplifier',
    titleHe: 'מפשט הלוגים',
    intro: 'Every log asks a power question. Simplify one move at a time, then ask: is it an exact number?',
    introHe: 'כל לוג שואל שאלת חזקה. פשטו צעד אחרי צעד, ואז שאלו: האם זה מספר מדויק?',
    levels: {
      1: 'What a log asks',
      2: 'One law at a time',
      3: 'Two laws at once',
      4: 'Negatives and fractions',
      5: 'Numbers into logs',
      6: 'Fractional answers',
      7: 'Bagrut pace',
    },
    levelsHe: {
      1: 'מה לוג שואל',
      2: 'חוק אחד בכל פעם',
      3: 'שני חוקים יחד',
      4: 'שליליים ושברים',
      5: 'מספרים ללוגים',
      6: 'תשובות שהן שברים',
      7: 'בקצב של בגרות',
    },
    items: [
      { id: 'e_2_32', level: 1, kind: 'evaluate', base: 2, arg: 32 },
      { id: 'e_lg_1000', level: 1, kind: 'evaluate', base: 10, arg: 1000, note: 'lg means log base 10.', noteHe: 'lg פירושו לוג בבסיס 10.' },
      { id: 'e_7_1', level: 1, kind: 'evaluate', base: 7, arg: 1 },
      { id: 'e_3_ninth', level: 1, kind: 'evaluate', base: 3, arg: '1/9', note: 'A number smaller than 1 needs a negative power.', noteHe: 'מספר קטן מ-1 צריך חזקה שלילית.' },
      { id: 'e_4_2', level: 1, kind: 'evaluate', base: 4, arg: 2, note: 'Look at the small rungs on the ladder.', noteHe: 'הסתכלו על השלבים הקטנים בסולם.' },

      { id: 'c_6_prod', level: 2, kind: 'combine', base: 6, terms: [[1, 3], [1, 5]], note: 'Adding logs multiplies. Then ask: is it an exact number?', noteHe: 'חיבור לוגים כופל. אחר כך שאלו: האם זה מספר מדויק?' },
      { id: 'c_2_quot', level: 2, kind: 'combine', base: 2, terms: [[1, 40], [-1, 5]] },
      { id: 'c_2_pow', level: 2, kind: 'combine', base: 2, terms: [[3, 5]], note: 'The 3 in front becomes a power.', noteHe: 'ה-3 שלפני הלוג הופך לחזקה.' },

      { id: 'c_5_two', level: 3, kind: 'combine', base: 5, terms: [[2, 3], [3, 2]] },
      { id: 'c_lg_three', level: 3, kind: 'combine', base: 10, terms: [[1, 50], [1, 4], [-1, 2]] },
      { id: 'c_3_powdiv', level: 3, kind: 'combine', base: 3, terms: [[2, 6], [-1, 4]] },

      { id: 'c_2_neg', level: 4, kind: 'combine', base: 2, terms: [[1, 3], [-1, 24]], note: 'The fraction is less than 1, so what sign is its log?', noteHe: 'השבר קטן מ-1, אז מה הסימן של הלוג שלו?' },
      { id: 'c_2_half', level: 4, kind: 'combine', base: 2, terms: [['1/2', 36], [-1, 3]], note: 'A power of one half is a square root.', noteHe: 'חזקה של חצי היא שורש ריבועי.' },

      { id: 'n_3_two', level: 5, kind: 'combine', base: 3, number: 2, terms: [[1, 5]], note: 'Logs only combine with logs, so the 2 must become one.', noteHe: 'לוגים מתאחדים רק עם לוגים, ולכן ה-2 צריך להפוך ללוג.' },
      { id: 'n_lg_one', level: 5, kind: 'combine', base: 10, number: 1, terms: [[1, 3], [-1, 2]] },

      { id: 'x_4_frac', level: 6, kind: 'combine', base: 4, terms: [[1, 2], [1, 16]] },
      { id: 'x_8_cube', level: 6, kind: 'combine', base: 8, terms: [['2/3', 27], [-1, 18]], note: 'A power of two thirds: cube root first, then square.', noteHe: 'חזקה של שני שלישים: קודם שורש שלישי, אחר כך בריבוע.' },

      { id: 'b_3_zero', level: 7, kind: 'combine', base: 3, terms: [['1/2', 81], [-2, 6], [1, 4]] },
      { id: 'b_16_frac', level: 7, kind: 'combine', base: 16, terms: [[2, 6], [-1, 9], [-1, 32]] },
      { id: 'b_5_one', level: 7, kind: 'combine', base: 5, number: 1, terms: [[2, 10], [-3, 2], ['-1/2', 4]] },
    ],
  },

  notes: notes,
  assessment: assessment,
};
