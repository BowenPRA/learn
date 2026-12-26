// Maths 9.2's quiz: eight questions, about six minutes (ten are given). None of them is in the lesson or on
// the river: each puts one idea in a new place, with its own numbers. Four are answered on a picture
// (`own`, QuizViews.jsx), two are typed, two are chosen. `full` says when every part is answered.
// Answers are saved under the ids, so an id never changes.
//   1 the next pattern · 2 shapes that share a stick · 3 how many, or which pattern · 4 is it in the
//   sequence · 5 ten jumps to pattern 11 · 6 pattern 10 is not double pattern 5 · 7 shirts share a
//   peg · 8 say how a pattern grows
import { antsFull, antsRight, pegs, pieces, tableFull, tableRight } from '../../../utils/patternMarks.js'

const picture = (w, h, inside) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" rx="18" fill="#ffffff"/>${inside}</svg>`)}`
const badge = (x, y, n) => `<circle cx="${x}" cy="${y}" r="19" fill="#334155"/><text x="${x}" y="${y + 9}" font-family="Segoe UI, sans-serif" font-size="25" font-weight="900" fill="#fff" text-anchor="middle">${n}</text>`

// eight-sided shapes in a row: two that touch have one stick between them
const A = 62 // one side
const C = A / Math.SQRT2
const WIDE = A + 2 * C
const stick = ([a, b], [c, d]) => { const k = 5 / Math.hypot(c - a, d - b); return `<path d="M${a + (c - a) * k} ${b + (d - b) * k}L${c - (c - a) * k} ${d - (d - b) * k}" stroke="#1a5fa8" stroke-width="9" stroke-linecap="round"/>` }
const eight = (x, y, first) => {
  const p = [[x, y + C + A], [x, y + C], [x + C, y], [x + C + A, y], [x + WIDE, y + C], [x + WIDE, y + C + A], [x + C + A, y + WIDE], [x + C, y + WIDE]]
  return p.map((a, i) => (i === 0 && !first ? '' : stick(a, p[(i + 1) % 8]))).join('')
}
const EIGHTS = picture(620, 250, `${badge(38, 38, 1)}${eight(50, 66, true)}${badge(268, 38, 2)}${eight(290, 66, true)}${eight(290 + WIDE, 66, false)}`)

const square = (p, x, y, s) => `<rect x="${x + p.x * s + 1}" y="${y + p.y * s + 1}" width="${s - 2}" height="${s - 2}" rx="3" fill="#7fb2e0" stroke="#1a4f8a" stroke-width="2.4"/>`
const TOWERS = picture(620, 270, [1, 2, 3].map((n, i) => badge([92, 292, 512][i] - 62, 40, n) + pieces('tower', n).map((p) => square(p, [92, 292, 512][i] - 15, 222, 30)).join('')).join(''))

const H = (s) => `\u2066${s.replace(/ /g, '\u00a0')}\u2069` // numbers stay left to right, on one line
// French keeps its ? : ; ! on the line of the word before
const french = (v) => (typeof v === 'string' ? v.replace(/ ([?!:;])/g, '\u00a0$1') : Array.isArray(v) ? v.map((x) => (x.textFr ? { ...x, textFr: french(x.textFr) } : x)) : v)

const LIST = [
  {
    id: 'q1_dog', type: 'own', right: (a) => a === 'C',
    title: 'This dog gets longer. Tap pattern 4.',
    titleFr: 'Ce chien s’allonge. Touche le motif 4.',
    titleHe: 'הכלב הזה מתארך. לחצו על דגם 4.',
    expEn: 'The body gets 2 squares longer each time: 11, 13, 15, 17. The legs, the head and the tail stay the same. Dog B has 17 squares too, but its legs grew.',
    expFr: 'Le corps gagne 2 carrés à chaque fois : 11, 13, 15, 17. Les pattes, la tête et la queue ne changent pas. Le chien B a aussi 17 carrés, mais ce sont ses pattes qui ont grandi.',
    expHe: `הגוף מתארך ב-2 ריבועים בכל פעם: ${H('11, 13, 15, 17')}. הרגליים, הראש והזנב לא משתנים. גם בכלב B יש 17 ריבועים, אבל אצלו הרגליים גדלו.`,
  },
  {
    id: 'q2_sticks', type: 'fill_blank', image: EIGHTS,
    title: 'Pattern 1 has 8 sticks. Look at pattern 2. How many sticks are in pattern 3?',
    titleFr: 'Le motif 1 a 8 bâtons. Regarde le motif 2. Combien de bâtons dans le motif 3 ?',
    titleHe: 'בדגם 1 יש 8 מקלות. הסתכלו על דגם 2. כמה מקלות יש בדגם 3?',
    textParts: ['', ' sticks'], textPartsFr: ['', ' bâtons'], textPartsHe: ['', ' מקלות'],
    blanks: { 1: { correct: '22', accept: ['22 sticks', '22 bâtons', '22 מקלות'] } },
    expEn: 'Two shapes that touch share a stick, so each new shape needs only 7: 8, 15, 22. Not 8, 16, 24.',
    expFr: 'Deux formes qui se touchent partagent un bâton. Chaque nouvelle forme n’en demande que 7 : 8, 15, 22. Pas 8, 16, 24.',
    expHe: `לשתי צורות צמודות יש מקל משותף, ולכן כל צורה חדשה צריכה רק 7: ${H('8, 15, 22')}. לא ${H('8, 16, 24')}.`,
  },
  {
    id: 'q3_table', type: 'own', right: tableRight, full: tableFull,
    title: 'Read the table and fill in the two boxes.',
    titleFr: 'Lis le tableau et complète les deux cases.',
    titleHe: 'קראו את הטבלה והשלימו את שתי המשבצות.',
    expEn: 'The rule is add 5: 2, 7, 12, 17, 22. The first box asks how many dots. The second box asks which pattern.',
    expFr: 'La règle est : ajoute 5. Donc 2, 7, 12, 17, 22. La première case demande combien de points. La deuxième demande quel motif.',
    expHe: `הכלל הוא הוסיפו 5: ${H('2, 7, 12, 17, 22')}. המשבצת הראשונה שואלת כמה נקודות. השנייה שואלת איזה דגם.`,
  },
  {
    id: 'q4_ants', type: 'own', right: antsRight, full: antsFull,
    title: 'Count the legs: 6, 12, 18, … Which numbers are in this sequence?',
    titleFr: 'Compte les pattes : 6, 12, 18, … Quels nombres sont dans cette suite ?',
    titleHe: `ספרו את הרגליים: ${H('6, 12, 18, …')} אילו מספרים נמצאים בסדרה הזאת?`,
    expEn: 'Ants do not share legs, so every number is in the 6 times table: 30 = 5 × 6, 48 = 8 × 6, 60 = 10 × 6.',
    expFr: 'Les fourmis ne partagent pas leurs pattes : tous les nombres sont dans la table de 6. 30 = 5 × 6, 48 = 8 × 6, 60 = 10 × 6.',
    expHe: `לנמלים אין רגליים משותפות, ולכן כל המספרים נמצאים בלוח הכפל של 6: ${H('30 = 5 × 6')}, ${H('48 = 8 × 6')}, ${H('60 = 10 × 6')}.`,
  },
  {
    id: 'q5_far', type: 'mcq',
    title: 'Pattern 1 has 9 dots. The term-to-term rule is add 4. How many dots are in pattern 11?',
    titleFr: 'Le motif 1 a 9 points. La règle terme à terme est : ajoute 4. Combien de points dans le motif 11 ?',
    titleHe: 'בדגם 1 יש 9 נקודות. הכלל מאיבר לאיבר הוא הוסיפו 4. כמה נקודות יש בדגם 11?',
    options: [15, 44, 49, 53].map((v, i) => ({ val: 'ABCD'[i], text: `${'ABCD'[i]}. ${v}`, textFr: `${'ABCD'[i]}. ${v}`, textHe: `${'ABCD'[i]}. ${v}` })),
    correct: 'C',
    expEn: 'From pattern 1 to pattern 11 there are 10 jumps: 9 + 10 × 4 = 49. 53 is one jump too many. 44 forgets the 9 dots of pattern 1.',
    expFr: 'Du motif 1 au motif 11, il y a 10 sauts : 9 + 10 × 4 = 49. 53, c’est un saut de trop. 44 oublie les 9 points du motif 1.',
    expHe: `מדגם 1 עד דגם 11 יש 10 קפיצות: ${H('9 + 10 × 4 = 49')}. ב-53 יש קפיצה אחת יותר מדי. ב-44 שכחו את 9 הנקודות של דגם 1.`,
  },
  {
    id: 'q6_double', type: 'fill_blank',
    title: 'The term-to-term rule is add 5. Pattern 5 has 30 dots. How many dots are in pattern 10?',
    titleFr: 'La règle terme à terme est : ajoute 5. Le motif 5 a 30 points. Combien de points dans le motif 10 ?',
    titleHe: 'הכלל מאיבר לאיבר הוא הוסיפו 5. בדגם 5 יש 30 נקודות. כמה נקודות יש בדגם 10?',
    textParts: ['', ' dots'], textPartsFr: ['', ' points'], textPartsHe: ['', ' נקודות'],
    blanks: { 1: { correct: '55', accept: ['55 dots', '55 points', '55 נקודות'] } },
    expEn: 'From pattern 5 to pattern 10 there are 5 jumps of 5: 30 + 25 = 55. Pattern 10 is not double pattern 5.',
    expFr: 'Du motif 5 au motif 10, il y a 5 sauts de 5 : 30 + 25 = 55. Le motif 10 n’est pas le double du motif 5.',
    expHe: `מדגם 5 עד דגם 10 יש 5 קפיצות של 5: ${H('30 + 25 = 55')}. דגם 10 הוא לא כפול מדגם 5.`,
  },
  {
    id: 'q7_pegs', type: 'own', right: (a) => a === pegs(12),
    title: 'Look at the pegs on the 3 shirts. How many pegs do 12 shirts need? Tap a bag.',
    titleFr: 'Regarde les pinces des 3 tee-shirts. Combien de pinces pour 12 tee-shirts ? Touche un sac.',
    titleHe: 'הסתכלו על האטבים של 3 החולצות. כמה אטבים צריך ל-12 חולצות? לחצו על שקית.',
    expEn: 'The first shirt needs 2 pegs. Each new shirt needs only 1 more, because two shirts share a peg: 2 + 11 = 13.',
    expFr: 'Le premier tee-shirt demande 2 pinces. Chaque nouveau n’en demande qu’une de plus, car deux tee-shirts partagent une pince : 2 + 11 = 13.',
    expHe: `החולצה הראשונה צריכה 2 אטבים. כל חולצה חדשה צריכה רק עוד 1, כי לשתי חולצות יש אטב משותף: ${H('2 + 11 = 13')}.`,
  },
  {
    id: 'q8_explain', type: 'mcq', image: TOWERS,
    title: 'Explain how the pattern grows. Which answer is best?',
    titleFr: 'Explique comment le motif grandit. Quelle est la meilleure réponse ?',
    titleHe: 'הסבירו איך הדגם גדל. איזו תשובה היא הטובה ביותר?',
    options: [
      { val: 'A', text: 'A. It gets bigger.', textFr: 'A. Il devient plus grand.', textHe: 'A. הוא נעשה גדול יותר.' },
      { val: 'B', text: 'B. Add 3 squares each time: one on the left, one on the right, one on top.', textFr: 'B. On ajoute 3 carrés à chaque fois : un à gauche, un à droite, un en haut.', textHe: 'B. מוסיפים 3 ריבועים בכל פעם: אחד משמאל, אחד מימין ואחד למעלה.' },
      { val: 'C', text: 'C. Add 3 squares each time, all on top.', textFr: 'C. On ajoute 3 carrés à chaque fois, tous en haut.', textHe: 'C. מוסיפים 3 ריבועים בכל פעם, כולם למעלה.' },
      { val: 'D', text: 'D. It doubles each time.', textFr: 'D. Il double à chaque fois.', textHe: 'D. הוא מוכפל בכל פעם.' },
    ],
    correct: 'B',
    expEn: 'Say how many are new, and where they go. Answer A is true, but it does not say how many.',
    expFr: 'Dis combien de carrés sont nouveaux, et où ils vont. La réponse A est vraie, mais elle ne dit pas combien.',
    expHe: 'אמרו כמה חדשים יש, ואיפה שמים אותם. תשובה A נכונה, אבל היא לא אומרת כמה.',
  },
]

export const questions = LIST.map((q) => Object.fromEntries(Object.entries(q).map(([k, v]) => [k, /Fr$|^options$/.test(k) ? french(v) : v])))
