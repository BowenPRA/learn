// Maths 9.1's quiz: eight questions, about six minutes (ten are given). None of them is in the
// lesson or in Make the Beat: each puts one idea in a new place, with its own numbers. Five are
// answered on a picture (`own`, QuizViews.jsx), one is typed, two are chosen. `full` says when an
// answer on a picture is complete. Answers are saved under the ids, so an id never changes.
//   1 a lift, the next terms · 2 dogs that come and go, a rule from words · 3 a price that does not
//   fit · 4 going back to the first terms · 5 the 4th term is three jumps · 6 which machine, two
//   steps in order · 7 finite or infinite · 8 two terms are not enough
import { backFull, backRight, liftFull, liftRight, machineRight, sortFull, sortRight } from '../../../utils/sequenceMarks.js'
import { dog, BRUNO, FRIENDS } from '../../../../../classroom/src/lib/dogs.js'

// The 30 dogs at Bruno's house, five rows of six; Bruno is in the middle of the front row
const DOGS = Array.from({ length: 30 }, (_, i) => dog(72 + (i % 6) * 108 + (Math.floor(i / 6) % 2) * 44, 116 + Math.floor(i / 6) * 100, 0.98, i === 26 ? BRUNO : FRIENDS[(i * 3 + Math.floor(i / 6)) % FRIENDS.length], i)).join('')
const dogs = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 730 536"><rect width="730" height="536" fill="#fbf4e6"/><rect y="72" width="730" height="464" fill="#e3bd8a"/>${DOGS}</svg>`)}`

const SORTED = { finite: ['book', 'four', 'hour'], infinite: ['dots', 'down', 'even'] }

export const questions = [
  {
    id: 'q1_lift', type: 'own', right: liftRight, full: liftFull,
    title: 'The lift stops at floors 2, 6 and 10. It goes on in the same way. Tap the next three floors.',
    titleFr: 'L’ascenseur s’arrête aux étages 2, 6 et 10. Il continue de la même façon. Touche les trois étages suivants.',
    titleHe: 'המעלית עוצרת בקומות 2, 6 ו-10. היא ממשיכה באותה דרך. לחצו על שלוש הקומות הבאות.',
    expEn: 'From 2 to 6 is 4, and from 6 to 10 is 4. The rule is add 4: 14, 18, 22.',
    expFr: 'De 2 à 6, il y a 4, et de 6 à 10 aussi. La règle est : ajoute 4. Donc 14, 18, 22.',
    expHe: 'מ-2 ל-6 יש 4, וגם מ-6 ל-10 יש 4. הכלל הוא הוסיפו 4: \u206614, 18, 22\u2069.',
  },
  {
    id: 'q2_cats', /* its first name; answers are saved under it */ type: 'fill_blank', image: dogs,
    title: 'There are 30 dogs at Bruno’s house. Every week 2 new dogs come and 5 dogs go home. How many dogs are there after 4 weeks?',
    titleFr: 'Il y a 30 chiens chez Bruno. Chaque semaine, 2 nouveaux chiens arrivent et 5 chiens rentrent chez eux. Combien de chiens y a-t-il après 4 semaines ?',
    titleHe: 'בבית של ברונו יש 30 כלבים. בכל שבוע באים 2 כלבים חדשים ו-5 כלבים הולכים הביתה. כמה כלבים יש שם אחרי 4 שבועות?',
    textParts: ['', ' dogs'], textPartsFr: ['', ' chiens'], textPartsHe: ['', ' כלבים'],
    blanks: { 1: { correct: '18', accept: ['18 dogs', '18 chiens', '18 כלבים'] } },
    expEn: '2 come and 5 go: every week there are 3 fewer. Subtract 3, four times: 30, 27, 24, 21, 18.',
    expFr: '2 arrivent et 5 partent : chaque semaine, il y en a 3 de moins. Soustrais 3, quatre fois : 30, 27, 24, 21, 18.',
    expHe: '2 באים ו-5 הולכים: בכל שבוע יש 3 פחות. החסירו 3, ארבע פעמים: \u206630, 27, 24, 21, 18\u2069.',
  },
  {
    id: 'q3_board', type: 'own', right: (a) => a === 'p3',
    title: 'Every glass of juice costs the same. One price is wrong. Tap it.',
    titleFr: 'Chaque verre de jus coûte le même prix. Un prix est faux. Touche-le.',
    titleHe: 'כל כוס מיץ עולה אותו דבר. מחיר אחד לא נכון. לחצו עליו.',
    expEn: 'The rule is add 15 000. After 45 000 comes 60 000, not 65 000.',
    expFr: 'La règle est : ajoute 15 000. Après 45 000 vient 60 000, pas 65 000.',
    expHe: 'הכלל הוא הוסיפו \u206615 000\u2069. אחרי \u206645 000\u2069 בא \u206660 000\u2069, לא \u206665 000\u2069.',
  },
  {
    id: 'q4_back', type: 'own', right: backRight, full: backFull,
    title: 'Write the first two terms of this sequence.',
    titleFr: 'Écris les deux premiers termes de cette suite.',
    titleHe: 'כתבו את שני האיברים הראשונים של הסדרה הזאת.',
    expEn: 'From 37 to 43 the rule is add 6. To go back, subtract 6: 37 − 6 = 31, and 31 − 6 = 25.',
    expFr: 'De 37 à 43, la règle est : ajoute 6. Pour reculer, soustrais 6 : 37 − 6 = 31, et 31 − 6 = 25.',
    expHe: 'מ-37 ל-43 הכלל הוא הוסיפו 6. כדי לחזור, החסירו 6: \u206637 − 6 = 31\u2069, ואז \u206631 − 6 = 25\u2069.',
  },
  {
    id: 'q5_fourth', type: 'mcq',
    title: 'The first term is 50. The term-to-term rule is subtract 8. What is the 4th term?',
    titleFr: 'Le premier terme est 50. La règle terme à terme est : soustrais 8. Quel est le 4e terme ?',
    titleHe: 'האיבר הראשון הוא 50. הכלל מאיבר לאיבר הוא החסירו 8. מהו איבר מספר 4?',
    options: [
      { val: 'A', text: 'A. 18', textFr: 'A. 18', textHe: 'A. 18' },
      { val: 'B', text: 'B. 26', textFr: 'B. 26', textHe: 'B. 26' },
      { val: 'C', text: 'C. 34', textFr: 'C. 34', textHe: 'C. 34' },
      { val: 'D', text: 'D. 42', textFr: 'D. 42', textHe: 'D. 42' },
    ],
    correct: 'B',
    expEn: '50, 42, 34, 26. The first term is already there, so the 4th term is only three jumps away.',
    expFr: '50, 42, 34, 26. Le premier terme est déjà là : le 4e terme n’est qu’à trois sauts.',
    expHe: '\u206650, 42, 34, 26\u2069. האיבר הראשון כבר שם, אז עד איבר 4 יש רק שלוש קפיצות.',
  },
  {
    id: 'q6_machine', type: 'own', right: machineRight,
    title: 'The first term is 3. Which machine makes 3, 8, 18, 38?',
    titleFr: 'Le premier terme est 3. Quelle machine fait 3, 8, 18, 38 ?',
    titleHe: 'האיבר הראשון הוא 3. איזו מכונה יוצרת \u20663, 8, 18, 38\u2069?',
    expEn: 'Machine B: add 1, then multiply by 2. 3 + 1 = 4, 4 × 2 = 8. Then 8 + 1 = 9, 9 × 2 = 18. Machines C and D also make 8, but then not 18.',
    expFr: 'La machine B : ajoute 1, puis multiplie par 2. 3 + 1 = 4, 4 × 2 = 8. Puis 8 + 1 = 9, 9 × 2 = 18. Les machines C et D font aussi 8, mais ensuite pas 18.',
    expHe: 'מכונה B: הוסיפו 1, ואז כפלו ב-2. \u20663 + 1 = 4\u2069, \u20664 × 2 = 8\u2069. אחר כך \u20668 + 1 = 9\u2069, \u20669 × 2 = 18\u2069. גם מכונות C ו-D יוצרות 8, אבל אחר כך לא 18.',
  },
  {
    id: 'q7_sort', type: 'own', right: (a) => sortRight(a, SORTED), full: (a) => sortFull(a, SORTED),
    title: 'Finite or infinite? Tap one for each sequence.',
    titleFr: 'Finie ou infinie ? Choisis pour chaque suite.',
    titleHe: 'סופית או אינסופית? לחצו על תשובה אחת לכל סדרה.',
    bank: [
      { id: 'dots', val: 'dots', text: '8, 16, 24, 32, …', textFr: '8, 16, 24, 32, …', textHe: '\u20668, 16, 24, 32, …\u2069' },
      { id: 'book', val: 'book', text: 'the page numbers of a book', textFr: 'les numéros des pages d’un livre', textHe: 'מספרי העמודים של ספר' },
      { id: 'down', val: 'down', text: '40, 30, 20, …', textFr: '40, 30, 20, …', textHe: '\u206640, 30, 20, …\u2069' },
      { id: 'four', val: 'four', text: '8, 16, 24, 32', textFr: '8, 16, 24, 32', textHe: '\u20668, 16, 24, 32\u2069' },
      { id: 'even', val: 'even', text: 'all the even numbers', textFr: 'tous les nombres pairs', textHe: 'כל המספרים הזוגיים' },
      { id: 'hour', val: 'hour', text: '1, 2, 3, …, 60', textFr: '1, 2, 3, …, 60', textHe: '\u20661, 2, 3, …, 60\u2069' },
    ],
    targets: [
      { id: 'finite', title: 'Finite', titleFr: 'Finie', titleHe: 'סופית' },
      { id: 'infinite', title: 'Infinite', titleFr: 'Infinie', titleHe: 'אינסופית' },
    ],
    correctSets: SORTED,
    expEn: 'Finite: there is a last term, even when it is far away. Infinite: it never stops. 40, 30, 20, … goes on past 0: −10, −20, −30.',
    expFr: 'Finie : il y a un dernier terme, même très loin. Infinie : elle ne s’arrête jamais. 40, 30, 20, … continue après 0 : −10, −20, −30.',
    expHe: 'סופית: יש איבר אחרון, גם אם הוא רחוק. אינסופית: היא אף פעם לא נעצרת. \u206640, 30, 20, …\u2069 ממשיכה אחרי 0: \u2066−10, −20, −30\u2069.',
  },
  {
    id: 'q8_two', type: 'mcq',
    title: 'A sequence starts 5, 10, … What can the next term be?',
    titleFr: 'Une suite commence par 5, 10, … Quel peut être le terme suivant ?',
    titleHe: 'סדרה מתחילה ב-\u20665, 10, …\u2069 מה יכול להיות האיבר הבא?',
    options: [
      { val: 'A', text: 'A. Only 15', textFr: 'A. Seulement 15', textHe: 'A. רק 15' },
      { val: 'B', text: 'B. Only 20', textFr: 'B. Seulement 20', textHe: 'B. רק 20' },
      { val: 'C', text: 'C. 15 or 20: it depends on the rule', textFr: 'C. 15 ou 20 : cela dépend de la règle', textHe: 'C. 15 או 20: זה תלוי בכלל' },
      { val: 'D', text: 'D. Nothing: it stops', textFr: 'D. Rien : elle s’arrête', textHe: 'D. כלום: היא נעצרת' },
    ],
    correct: 'C',
    expEn: 'Add 5 gives 15. Multiply by 2 gives 20. Two terms are not enough to know the rule.',
    expFr: 'Ajoute 5 donne 15. Multiplie par 2 donne 20. Deux termes ne suffisent pas pour connaître la règle.',
    expHe: 'הוסיפו 5 נותן 15. כפלו ב-2 נותן 20. שני איברים לא מספיקים כדי לדעת את הכלל.',
  },
]
