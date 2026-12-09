// unit/src/data/Y12_MATH/U05/data.js
// Year 12 Maths Unit 5: Bagrut Practice: Powers, Areas and Volumes (10 December 2026).
// Bowen: "look at my four bagrut lessons. create a 5th unit. cover any topics from the bagrut
// year 12 curricumlm that i am missin in another notes slide, but i really want more
// challenge questions based on bagrut exam questions. My student has struggled with the
// challenge questions from Units 3 and 4. I think we should also include more graphs to show
// a lot of these problems, how they work, especially so they could understand how the volume
// of revolutions work or finding the area between graphs ... very high quality widgets ...
// that don't tip and give away the answer." Built on his "work on this autonomously with your
// best judgment".
//
// What it adds to Units 1-4: power functions with fraction exponents (the chapter's name on
// questionnaire 035582 is "growth and decay, power functions, exponential and log
// functions"), areas whose sides cross, volumes between two curves, the graph of f′, h from
// h′ and a point, |f(x)|; and nine whole Bagrut-shaped questions, every part asked in order
// (Units 3-4's challenge items asked only the last part first), each with a live graph
// (utils/liveGraph.js, components/math/LiveGraph.jsx) that fills in as the parts are
// answered, and each volume's solid turned in 3D (components/math/SpinSolid.jsx).
//
// Six tasks (src/data/units.js), 135 XP on offer, the unit stops at 100:
//   the lesson (notes.js); key words (realWords); Bagrut questions 1, Volumes and Bagrut
//   questions 2 (step sets in unit/content/Y12_MATH/U05/); the quiz (assessment.js).
// Every question carries a Calculator / No calculator badge (Bowen, 30 November 2026): all
// No calculator but one quiz question.
// English and Hebrew (meta.vietnamese: false, meta.hebrew: true). Worked examples use Mr
// Bowen. Every question is new: none is copied from the coursebook or a Bagrut paper.
import { notes } from './notes.js';
import { assessment } from './assessment.js';

export const U05_DATA = {
  meta: {
    id: 'U05',
    title: 'Bagrut Practice: Powers, Areas and Volumes',
    desc: 'Powers with fraction exponents, areas that cross the axis, volumes between two curves, and whole Bagrut questions with graphs.',
    track: 'Y12_MATH',
    icon: 'Flame',
    vietnamese: false,
    hebrew: true,
    audio: false,
  },

  // The words of the lesson and of a Bagrut question, with their Hebrew. The Key words task
  // reviews them as cards, then quizzes them in English; the Arcade asks them too.
  realWords: [
    {
      word: 'Power function', he: 'פונקציית חזקה',
      def: 'A function like x to the power r, where r can be a fraction.',
      heDef: 'פונקציה כמו x בחזקת r, כאשר r יכול להיות שבר.',
      sent: 'The cube root of x is the power function x to the one third.',
      heSent: 'השורש השלישי של x הוא פונקציית החזקה x בחזקת שליש.',
      isReal: true,
    },
    {
      word: 'Exponent', he: 'מעריך',
      def: 'The power a number or a letter is raised to.',
      heDef: 'החזקה שמעלים אליה מספר או אות.',
      sent: 'To integrate, add 1 to the exponent and divide by the new exponent.',
      heSent: 'כדי למצוא אינטגרל, מוסיפים 1 למעריך ומחלקים במעריך החדש.',
      isReal: true,
    },
    {
      word: 'Cube root', he: 'שורש שלישי',
      def: 'The number that, multiplied by itself three times, gives the number.',
      heDef: 'המספר שכפול עצמו שלוש פעמים נותן את המספר.',
      sent: 'The cube root of 8 is 2.',
      heSent: 'השורש השלישי של 8 הוא 2.',
      isReal: true,
    },
    {
      word: 'Vertical tangent', he: 'משיק אנכי',
      def: 'A tangent that goes straight up, where the derivative grows without limit.',
      heDef: 'משיק שעולה ישר למעלה, איפה שהנגזרת גדלה בלי גבול.',
      sent: 'The graph of the cube root of x has a vertical tangent at the origin.',
      heSent: 'לגרף של השורש השלישי של x יש משיק אנכי בראשית הצירים.',
      isReal: true,
    },
    {
      word: 'Solid of revolution', he: 'גוף סיבוב',
      def: 'The solid made by turning a region all the way around an axis.',
      heDef: 'הגוף שנוצר כשמסובבים תחום סיבוב שלם סביב ציר.',
      sent: 'Turning the region around the x-axis makes a solid of revolution.',
      heSent: 'סיבוב התחום סביב ציר ה-x יוצר גוף סיבוב.',
      isReal: true,
    },
    {
      word: 'Disc', he: 'דיסקה',
      def: 'A flat circle. A slice of a solid of revolution with no hole is a disc.',
      heDef: 'עיגול שטוח. חתך של גוף סיבוב בלי חור הוא דיסקה.',
      sent: 'A disc of radius y has area pi y squared.',
      heSent: 'לדיסקה ברדיוס y יש שטח פאי y בריבוע.',
      isReal: true,
    },
    {
      word: 'Ring', he: 'טבעת',
      def: 'A disc with a smaller disc cut out of its middle.',
      heDef: 'דיסקה שמהאמצע שלה חתכו דיסקה קטנה יותר.',
      sent: 'Between two curves, a slice of the solid is a ring.',
      heSent: 'בין שתי עקומות, חתך של הגוף הוא טבעת.',
      isReal: true,
    },
    {
      word: 'Parameter', he: 'פרמטר',
      def: 'A letter that stands for a fixed number you may have to find.',
      heDef: 'אות שמייצגת מספר קבוע שאולי צריך למצוא.',
      sent: 'Find the parameter a from the extreme point.',
      heSent: 'מצאו את הפרמטר a מתוך נקודת הקיצון.',
      isReal: true,
    },
    {
      word: 'In terms of', he: 'באמצעות',
      def: 'Written with the given letter left in the answer.',
      heDef: 'כתוב כך שהאות הנתונה נשארת בתשובה.',
      sent: 'Find the area in terms of b.',
      heSent: 'מצאו את השטח באמצעות b.',
      isReal: true,
    },
    {
      word: 'Justify', he: 'נמקו',
      def: 'Give the reason for your answer.',
      heDef: 'תנו את הסיבה לתשובה שלכם.',
      sent: 'Does the graph meet the x-axis? Justify your answer.',
      heSent: 'האם הגרף חותך את ציר ה-x? נמקו את תשובתכם.',
      isReal: true,
    },
    {
      word: 'Sketch', he: 'סקיצה',
      def: 'A drawing of a graph that shows its shape and its key points, not to scale.',
      heDef: 'ציור של גרף שמראה את הצורה שלו ואת הנקודות החשובות, לא בקנה מידה.',
      sent: 'Sketch the graph of f using the asymptotes and the extreme point.',
      heSent: 'סרטטו סקיצה של הגרף של f בעזרת האסימפטוטות ונקודת הקיצון.',
      isReal: true,
    },
    {
      word: 'Graph of the derivative', he: 'גרף הנגזרת',
      def: 'The graph of f prime: above the x-axis f goes up, below it f goes down.',
      heDef: 'הגרף של f תג: מעל ציר ה-x הפונקציה f עולה, מתחתיו היא יורדת.',
      sent: 'Use the graph of the derivative to find where f has a minimum.',
      heSent: 'היעזרו בגרף הנגזרת כדי למצוא איפה יש ל-f מינימום.',
      isReal: true,
    },
  ],

  notes: notes,
  assessment: assessment,
};
