// Maths 9.3's quiz: eight questions, about six minutes (ten are given). Each puts one idea of the
// lesson in a new place, with a rule that is not in the lesson, on the deck or in the Workbook. Three
// are answered on a picture (`own`, QuizViews.jsx), four are typed, one is chosen.
//   1 position number or term · 2 "subtract … from", and the first four terms · 3 31n is not "three
//   hundred and thirteen" · 4 from a term back to n · 5 doubling the 5th term · 6 plus or times ·
//   7 four rules that all start with 27 · 8 the first term is not what you add
import { matchFull, matchRight, pileRight, signRight } from '../../../utils/nthMarks.js'
import { BRUNO, dog } from '../../../../../classroom/src/lib/dogs.js'

// Bruno and exactly 36 balls: a heap of 8 rows, 1 to 8 in a row
const HUES = ['#e4572e', '#f3b61f', '#2e86ab', '#8e5bb5', '#d95d8a']
const HEAP = Array.from({ length: 8 }, (_, r) => Array.from({ length: r + 1 }, (_, i) => [500 - r * 23 + i * 46, 106 + r * 40, HUES[(r * 2 + i * 3) % HUES.length]])).flat()
export const BALLS = HEAP.length
const bruno = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 730 440"><rect width="730" height="440" fill="#dff0f7"/><rect y="352" width="730" height="88" fill="#9cc66b"/>${HEAP.map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="22" fill="${c}" stroke="#2b2b2b" stroke-width="3"/><path d="M ${x - 12} ${y - 9} q 6 -8 14 -8" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/>`).join('')}${dog(170, 408, 2.75, BRUNO, 1)}</svg>`)}`

// numbers inside a Hebrew sentence: left to right, and on one line
const seq = (s) => `\u2066${s.replace(/ /g, '\u00a0')}\u2069`
export const questions = [
  {
    id: 'q1_position', type: 'fill_blank',
    title: 'Look at this sequence: 24, 48, 72, 96, 120, …  What is the position number of 96?',
    titleFr: 'Regarde cette suite : 24, 48, 72, 96, 120, …  Quel est le numéro de position de 96 ?',
    titleHe: `הסתכלו על הסדרה הזאת: ${seq('24, 48, 72, 96, 120, …')}  מהו מספר המקום של 96?`,
    textParts: ['Position number: ', ''], textPartsFr: ['Numéro de position : ', ''], textPartsHe: ['\u2067מספר המקום:\u2069 ', ''],
    blanks: { 1: { correct: '4', accept: ['4th', '4e', 'four'] } },
    expEn: '96 is the 4th number, so its position number is 4. The number 96 is the term.',
    expFr: '96 est le 4e nombre, donc son numéro de position est 4. Le nombre 96 est le terme.',
    expHe: '96 הוא המספר הרביעי, לכן מספר המקום שלו הוא 4. המספר 96 הוא האיבר.',
  },
  {
    id: 'q2_from', type: 'mcq',
    title: 'The rule: subtract the position number from 45. What are the first four terms?',
    titleFr: 'La règle : soustrais le numéro de position de 45. Quels sont les quatre premiers termes ?',
    titleHe: 'הכלל: החסירו את מספר המקום מ-45. מהם ארבעת האיברים הראשונים?',
    options: [
      { val: 'A', text: 'A. 45, 44, 43, 42', textFr: 'A. 45, 44, 43, 42', textHe: seq('A. 45, 44, 43, 42') },
      { val: 'B', text: 'B. 44, 43, 42, 41', textFr: 'B. 44, 43, 42, 41', textHe: seq('B. 44, 43, 42, 41') },
      { val: 'C', text: 'C. −44, −43, −42, −41', textFr: 'C. −44, −43, −42, −41', textHe: seq('C. −44, −43, −42, −41') },
      { val: 'D', text: 'D. 45, 90, 135, 180', textFr: 'D. 45, 90, 135, 180', textHe: seq('D. 45, 90, 135, 180') },
    ],
    correct: 'B',
    expEn: '“From 45” means 45 comes first: 45 − n. Start with n = 1: 45 − 1 = 44. Then 43, 42, 41.',
    expFr: '« De 45 » veut dire que 45 vient en premier : 45 − n. Commence avec n = 1 : 45 − 1 = 44. Puis 43, 42, 41.',
    expHe: `הפירוש של "מ-45" הוא ש-45 בא ראשון: ${seq('45 − n')}. מתחילים עם ${seq('n = 1')}: ${seq('45 − 1 = 44')}. אחר כך ${seq('43, 42, 41')}.`,
  },
  {
    id: 'q3_times', type: 'fill_blank',
    title: 'nth term = 31n. What is the 3rd term?',
    titleFr: 'nth term = 31n. Quel est le 3e terme ?',
    titleHe: `${seq('nth term = 31n')}. מהו האיבר ה-3?`,
    textParts: ['3rd term = ', ''], textPartsFr: ['3e terme = ', ''], textPartsHe: ['האיבר ה-3 = ', ''],
    blanks: { 1: { correct: '93', accept: [] } },
    expEn: '31n means 31 × n. Put 3 in place of n: 31 × 3 = 93. It is not 313.',
    expFr: '31n veut dire 31 × n. Mets 3 à la place de n : 31 × 3 = 93. Ce n’est pas 313.',
    expHe: `הפירוש של ${seq('31n')} הוא ${seq('31 × n')}. שימו 3 במקום n: ${seq('31 × 3 = 93')}. זה לא 313.`,
  },
  {
    id: 'q4_comics', type: 'own', right: pileRight,
    title: 'One comic has 32 pages, so n comics have 32n pages. Tap the pile with 160 pages.',
    titleFr: 'Une BD a 32 pages, donc n BD ont 32n pages. Touche la pile qui a 160 pages.',
    titleHe: `בחוברת קומיקס אחת יש 32 עמודים, לכן ב-n חוברות יש ${seq('32n')} עמודים. לחצו על הערימה שיש בה 160 עמודים.`,
    expEn: '32 × 5 = 160, so n is 5: the pile of 5 comics. The other piles have 96, 128 and 192 pages.',
    expFr: '32 × 5 = 160, donc n est 5 : la pile de 5 BD. Les autres piles ont 96, 128 et 192 pages.',
    expHe: `${seq('32 × 5 = 160')}, לכן n הוא 5: הערימה עם 5 חוברות. בערימות האחרות יש 96, 128 ו-192 עמודים.`,
  },
  {
    id: 'q5_double', type: 'fill_blank',
    title: 'nth term = n + 55. The 5th term is 60. Mr Bowen says: “So the 10th term is 120.” He is not right. What is the 10th term?',
    titleFr: 'nth term = n + 55. Le 5e terme est 60. M. Bowen dit : « Alors, le 10e terme est 120. » Il n’a pas raison. Quel est le 10e terme ?',
    titleHe: `${seq('nth term = n + 55')}. האיבר ה-5 הוא 60. מר בואן אומר: "אז האיבר ה-10 הוא 120." הוא לא צודק. מהו האיבר ה-10?`,
    textParts: ['10th term = ', ''], textPartsFr: ['10e terme = ', ''], textPartsHe: ['האיבר ה-10 = ', ''],
    blanks: { 1: { correct: '65', accept: [] } },
    expEn: 'Put 10 in place of n: 10 + 55 = 65. You can double a term when the rule is a times, like 12 × n, but not with a plus.',
    expFr: 'Mets 10 à la place de n : 10 + 55 = 65. On peut doubler un terme quand la règle est une multiplication, mais pas avec un plus.',
    expHe: `שימו 10 במקום n: ${seq('10 + 55 = 65')}. אפשר להכפיל איבר ב-2 כשהכלל הוא כפל, אבל לא כשיש פלוס.`,
  },
  {
    id: 'q6_signs', type: 'own', right: signRight,
    title: 'The sequence is 37, 74, 111, 148, …  Tap the dog with the right rule.',
    titleFr: 'La suite est 37, 74, 111, 148, …  Touche le chien qui a la bonne règle.',
    titleHe: `הסדרה היא ${seq('37, 74, 111, 148, …')}  לחצו על הכלב עם הכלל הנכון.`,
    expEn: '37 × 1 = 37, 37 × 2 = 74, 37 × 3 = 111, so nth term = 37n. “Add 37” goes from one term to the next. n + 36 starts with 37 too, but then comes 38.',
    expFr: '37 × 1 = 37, 37 × 2 = 74, 37 × 3 = 111, donc nth term = 37n. « Ajoute 37 », c’est d’un terme au suivant. n + 36 commence aussi par 37, mais ensuite vient 38.',
    expHe: `${seq('37 × 1 = 37')}, ${seq('37 × 2 = 74')}, ${seq('37 × 3 = 111')}, לכן ${seq('nth term = 37n')}. "הוסיפו 37" מעביר מאיבר לאיבר. גם ${seq('n + 36')} מתחיל ב-37, אבל אחר כך בא 38.`,
  },
  {
    id: 'q7_match', type: 'own', right: matchRight, full: matchFull,
    title: 'Put each sequence with its nth term.',
    titleFr: 'Mets chaque suite avec son n-ième terme (nth term).',
    titleHe: 'שימו כל סדרה ליד האיבר ה-n שלה.',
    expEn: 'Test each rule with n = 1, then n = 2. 27n: 27, 54. n + 26: 27, 28. 28 − n: 27, 26. n − 28: −27, −26.',
    expFr: 'Teste chaque règle avec n = 1, puis n = 2. 27n : 27, 54. n + 26 : 27, 28. 28 − n : 27, 26. n − 28 : −27, −26.',
    expHe: `בדקו כל כלל עם ${seq('n = 1')}, ואז ${seq('n = 2')}. ${seq('27n: 27, 54')}. ${seq('n + 26: 27, 28')}. ${seq('28 − n: 27, 26')}. ${seq('n − 28: −27, −26')}.`,
  },
  {
    id: 'q8_balls', type: 'fill_blank', image: bruno,
    title: 'Bruno has 36 balls on day 1. Every day he finds 1 more. How many balls does he have on day 60?',
    titleFr: 'Bruno a 36 balles le jour 1. Chaque jour, il en trouve 1 de plus. Combien de balles a-t-il le jour 60 ?',
    titleHe: 'לברונו יש 36 כדורים ביום 1. בכל יום הוא מוצא עוד כדור אחד. כמה כדורים יש לו ביום 60?',
    textParts: ['', ' balls'], textPartsFr: ['', ' balles'], textPartsHe: ['', ' כדורים'],
    blanks: { 1: { correct: '95', accept: ['95 balls', '95 balles', '95 כדורים'] } },
    expEn: 'Day 1 is 1 + 35 = 36, so day n is n + 35. Day 60 is 60 + 35 = 95. Adding 36 gives 96: one too many.',
    expFr: 'Le jour 1, c’est 1 + 35 = 36, donc le jour n, c’est n + 35. Le jour 60 : 60 + 35 = 95. Ajouter 36 donne 96 : une de trop.',
    expHe: `יום 1 הוא ${seq('1 + 35 = 36')}, לכן יום n הוא ${seq('n + 35')}. יום 60 הוא ${seq('60 + 35 = 95')}. אם מוסיפים 36 מקבלים 96: אחד יותר מדי.`,
  },
]
