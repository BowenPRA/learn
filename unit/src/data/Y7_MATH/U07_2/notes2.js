// unit/src/data/Y7_MATH/U07_2/notes2.js
// Maths 7.2 Lesson 2, Adding Mixed Numbers — the self-study notes from the classroom deck
// 7.2 Part 2 (classroom/content/y7-math/U07_2), streamlined like Lesson 1 (Bowen,
// 26 November 2026: "take out some of the fat … the parts … that should be questions").
//
// From 26 slides to 18:
// - Gone: the goals and checklist slides, the three Add Them Up steppers, the leftovers
//   story (the starter asks the same thing: fractions that make a new whole), the
//   drawing slide and the exit slide.
// - Recap, not taught again: simplest form and different denominators were taught in
//   Lesson 1 (as Part 1 taught them the day before Part 2), so each is a blue tip and
//   a typed sum here, not a "Write this down" panel.
// - Questions now: the starter, estimate (between which two?), both votes (3 2/3 + 1 2/3;
//   Right or Wrong? as "which answer is right"), "Is he correct? Explain your answer."
//   and the cat. The four whiteboard sets and the phở and garden problems are typed.
// - Slide 14's sum a is 2 5/8 + 3 1/8 = 5 3/4, here and on the deck (the deck showed
//   2 5/8 + 3 5/8 under that answer until 26 November 2026).
// The numbers are the deck's own; the tasks use new ones.
//
// English, French and Hebrew, as Lesson 1.
import { DIAGRAMS } from '../../../../../classroom/content/y7-math/U07_2/diagrams.js';
import pho from '../../../../../classroom/content/y7-math/U07_2/images/pho.jpg';
import cat from '../../../../../classroom/content/y7-math/U07_2/images/cat.jpg';
import { numbered } from './notes.js';

const TEAL = '#0087a8';
const PURPLE = '#5c2483';
const ORANGE = '#c25e12';
const GREEN = '#4a8b23';
const BLUE = '#1a5fa8';

const m = (w, n, d) => `${w}\\dfrac{${n}}{${d}}`;

const slides = [
  // 1 ─ Title ──────────────────────────────────────────────────────────────
  {
    layout: 'hero',
    color: BLUE,
    icon: 'Combine',
    brand: 'Year 7 Mathematics',
    brandFr: 'Maths 7e année',
    brandHe: 'מתמטיקה · Year 7',
    eyebrow: 'Unit 7 · 7.2 · Lesson 2',
    eyebrowFr: 'Unité 7 · 7.2 · Leçon 2',
    eyebrowHe: 'יחידה 7 · 7.2 · שיעור 2',
    title: 'Adding Mixed Numbers',
    titleFr: 'Additionner des nombres mixtes',
    titleHe: 'חיבור מספרים מעורבים',
    compact: true,
    objective: 'Estimate first, add mixed numbers (wholes, then fractions), make a new whole, and finish the answer.',
    objectiveFr: 'Estimer d’abord, additionner des nombres mixtes (les entiers, puis les fractions), faire un nouvel entier, et terminer la réponse.',
    objectiveHe: 'לעשות אומדן קודם, לחבר מספרים מעורבים (השלמים ואז השברים), ליצור שלם חדש, ולסיים את התשובה.',
    card: {
      icon: 'Lightbulb',
      badge: 'The big idea',
      badgeFr: 'L’idée clé',
      badgeHe: 'הרעיון המרכזי',
      text: '**Wholes** with wholes, **fractions** with fractions. Extra pieces can make a **new whole**.',
      textFr: 'Les **entiers** avec les entiers, les **fractions** avec les fractions. Des parts en trop peuvent faire un **nouvel entier**.',
      textHe: '**שלמים** עם שלמים, **שברים** עם שברים. חתיכות עודפות יכולות ליצור **שלם חדש**.',
    },
  },

  // 2 ─ The starter, as a question ────────────────────────────────────────
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'Circle',
    eyebrow: 'Think first',
    eyebrowFr: 'Réfléchis d’abord',
    eyebrowHe: 'קודם חושבים',
    title: 'Friday and Saturday',
    titleFr: 'Vendredi et samedi',
    titleHe: 'שישי ושבת',
    ratio: 50,
    inlineSvg: DIAGRAMS.STARTER_PIZZAS,
    content: `Mr Bowen eats $${m(1, 3, 4)}$ pizzas on Friday and $${m(2, 3, 4)}$ pizzas on Saturday.`,
    contentFr: `M. Bowen mange $${m(1, 3, 4)}$ pizzas le vendredi et $${m(2, 3, 4)}$ pizzas le samedi.`,
    contentHe: `מר בואן אוכל $${m(1, 3, 4)}$ פיצות ביום שישי ו-$${m(2, 3, 4)}$ פיצות בשבת.`,
    check: {
      id: 'chk_friday',
      q: 'How many pizzas is that?',
      qFr: 'Combien de pizzas en tout ?',
      qHe: 'כמה פיצות זה?',
      options: [
        { val: 'A', text: `$${m(3, 6, 8)}$` },
        { val: 'B', text: `$${m(3, 6, 4)}$` },
        { val: 'C', text: `$${m(4, 1, 2)}$` },
      ],
      correct: 'C',
      expEn: '$1 + 2 = 3$ wholes. $\\dfrac{3}{4} + \\dfrac{3}{4} = \\dfrac{6}{4}$: that is **more than one whole**, $1\\dfrac{2}{4} = 1\\dfrac{1}{2}$. So $3 + 1\\dfrac{1}{2} = 4\\dfrac{1}{2}$. A adds the bottoms. B is not finished: 6 quarters are more than a pizza.',
      expFr: '$1 + 2 = 3$ entiers. $\\dfrac{3}{4} + \\dfrac{3}{4} = \\dfrac{6}{4}$ : c’est **plus d’un entier**, $1\\dfrac{2}{4} = 1\\dfrac{1}{2}$. Donc $3 + 1\\dfrac{1}{2} = 4\\dfrac{1}{2}$. A additionne les bas. B n’est pas terminée : 6 quarts, c’est plus d’une pizza.',
      expHe: '$1 + 2 = 3$ שלמים. $\\dfrac{3}{4} + \\dfrac{3}{4} = \\dfrac{6}{4}$: זה **יותר משלם אחד**, $1\\dfrac{2}{4} = 1\\dfrac{1}{2}$. ולכן $3 + 1\\dfrac{1}{2} = 4\\dfrac{1}{2}$. A מחבר את המכנים. B לא גמור: 6 רבעים זה יותר מפיצה.',
    },
  },

  // 3 ─ Collecting like terms (write) ─────────────────────────────────────────
  {
    layout: 'split',
    accent: BLUE,
    icon: 'Combine',
    eyebrow: 'Wholes, then fractions',
    eyebrowFr: 'Les entiers, puis les fractions',
    eyebrowHe: 'שלמים, ואז שברים',
    title: 'Collecting Like Terms',
    titleFr: 'Regrouper les termes semblables',
    titleHe: 'כינוס איברים דומים',
    ratio: 50,
    inlineSvg: DIAGRAMS.SPLIT_METHOD,
    content: 'Wholes with wholes. Fractions with fractions.',
    contentFr: 'Les entiers avec les entiers. Les fractions avec les fractions.',
    contentHe: 'שלמים עם שלמים. שברים עם שברים.',
    notes: [
      {
        tone: 'write',
        text: '**Adding mixed numbers:**\n1 Add the whole numbers.\n2 Add the fractions.\n3 Put them together.',
        textFr: '**Additionner des nombres mixtes (adding mixed numbers) :**\n1 Additionne les nombres entiers.\n2 Additionne les fractions.\n3 Mets-les ensemble.',
        textHe: '**חיבור מספרים מעורבים (adding mixed numbers):**\n1 מחברים את המספרים השלמים.\n2 מחברים את השברים.\n3 מחברים את שניהם יחד.',
      },
      {
        tone: 'tip',
        badge: 'From Unit 2',
        badgeFr: 'Vu en unité 2',
        badgeHe: 'מיחידה 2',
        text: 'This is **collecting like terms**, like $2x + 3y + x = 3x + 3y$.',
        textFr: 'C’est **regrouper les termes semblables** (collecting like terms), comme $2x + 3y + x = 3x + 3y$.',
        textHe: 'זה **כינוס איברים דומים** (collecting like terms), כמו $2x + 3y + x = 3x + 3y$.',
      },
    ],
  },

  // 4 ─ Estimate first, as a question ────────────────────────────────────────
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Target',
    eyebrow: 'English check',
    eyebrowFr: 'Point d’anglais',
    eyebrowHe: 'רגע של אנגלית',
    title: 'Estimate First',
    titleFr: 'Estime d’abord',
    titleHe: 'קודם אומדן',
    ratio: 55,
    inlineSvg: DIAGRAMS.ESTIMATE,
    content: '**Estimate** = a quick answer: add the whole numbers.\n**Between 5 and 6** = more than 5, less than 6.',
    contentFr: '**Estimate** (estimer) = une réponse rapide : additionne les nombres entiers.\n**Between 5 and 6** (entre 5 et 6) = plus que 5, moins que 6.',
    contentHe: '**Estimate** (אומדן) = תשובה מהירה: מחברים את המספרים השלמים.\n**Between 5 and 6** (בין 5 ל-6) = יותר מ-5, פחות מ-6.',
    check: {
      id: 'chk_estimate',
      q: `Estimate $${m(2, 3, 10)} + ${m(5, 4, 10)}$. It is between…`,
      qFr: `Estime $${m(2, 3, 10)} + ${m(5, 4, 10)}$. C’est entre…`,
      qHe: `עשו אומדן ל-$${m(2, 3, 10)} + ${m(5, 4, 10)}$. זה בין…`,
      options: [
        { val: 'A', text: '2 and 5', textFr: '2 et 5', textHe: '2 ל-5' },
        { val: 'B', text: '7 and 8', textFr: '7 et 8', textHe: '7 ל-8' },
        { val: 'C', text: '8 and 9', textFr: '8 et 9', textHe: '8 ל-9' },
      ],
      correct: 'B',
      expEn: '$2 + 5 = 7$. Both fractions are less than a half, so they make less than 1: the answer is **between 7 and 8**. A uses the two whole numbers; it does not add them.',
      expFr: '$2 + 5 = 7$. Les deux fractions font moins d’une demie, donc moins de 1 ensemble : la réponse est **entre 7 et 8**. A prend les deux nombres entiers sans les additionner.',
      expHe: '$2 + 5 = 7$. שני השברים פחות מחצי, אז יחד הם פחות מ-1: התשובה **בין 7 ל-8**. A לוקח את שני המספרים השלמים בלי לחבר אותם.',
    },
  },

  // 5 ─ Whiteboards → typed: estimate, then add ──────────────────────────────
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Pencil',
    eyebrow: 'Your turn',
    eyebrowFr: 'À toi',
    eyebrowHe: 'תורכם',
    title: 'Estimate, Then Add',
    titleFr: 'Estime, puis additionne',
    titleHe: 'אומדן, ואז חיבור',
    ratio: 40,
    content: 'Say the estimate first: **between** which two whole numbers? Then add.',
    contentFr: 'Dis d’abord l’estimation : **entre** quels nombres entiers ? Puis additionne.',
    contentHe: 'קודם אמרו את האומדן: **בין** אילו שני מספרים שלמים? אחר כך חברו.',
    activity: {
      id: 'act_plain',
      type: 'fill',
      prompt: 'Fill every box. Then press Check.',
      promptFr: 'Remplis chaque case. Puis appuie sur Vérifier.',
      promptHe: 'מלאו כל תיבה. אחר כך לחצו על בדיקה.',
      lines: ['3 1/7 + 2 4/7 = [5] [5]/7', '4 1/3 + 1 1/3 = [5] [2]/3', '2 3/10 + 5 4/10 = [7] [7]/10', '1 2/9 + 6 5/9 = [7] [7]/9'],
      split: 2,
      explain: '**a** and **b** are between 5 and 6. **c** and **d** are between 7 and 8. In each one the fractions make less than 1, so nothing more to do.',
      explainFr: '**a** et **b** sont entre 5 et 6. **c** et **d** sont entre 7 et 8. Dans chacune, les fractions font moins de 1 : rien d’autre à faire.',
      explainHe: '**a** ו-**b** בין 5 ל-6. **c** ו-**d** בין 7 ל-8. בכל אחד מהם השברים יחד פחות מ-1, אז אין עוד מה לעשות.',
    },
  },

  // 6 ─ Simplest form, again (taught in Lesson 1) ────────────────────────────
  {
    layout: 'split',
    accent: PURPLE,
    icon: 'Scissors',
    eyebrow: 'Finish it',
    eyebrowFr: 'Termine',
    eyebrowHe: 'מסיימים',
    title: 'Simplest Form, Again',
    titleFr: 'Encore la forme la plus simple',
    titleHe: 'שוב הצורה המצומצמת',
    ratio: 50,
    inlineSvg: DIAGRAMS.SIMPLEST,
    content: `$${m(2, 6, 10)} = ${m(2, 3, 5)}$: the same amount, with the smallest numbers.`,
    contentFr: `$${m(2, 6, 10)} = ${m(2, 3, 5)}$ : la même quantité, avec les plus petits nombres.`,
    contentHe: `$${m(2, 6, 10)} = ${m(2, 3, 5)}$: אותה כמות, עם המספרים הקטנים ביותר.`,
    notes: [
      {
        tone: 'tip',
        badge: 'From Lesson 1',
        badgeFr: 'Vu en leçon 1',
        badgeHe: 'משיעור 1',
        text: 'Divide the top and the bottom by the same number. **The whole number does not change.**',
        textFr: 'Divise le haut et le bas par le même nombre. **Le nombre entier ne change pas.**',
        textHe: 'מחלקים את המונה ואת המכנה באותו מספר. **המספר השלם לא משתנה.**',
      },
    ],
    activity: {
      id: 'act_simplest',
      type: 'fill',
      prompt: 'Add. Then write it in its simplest form.',
      promptFr: 'Additionne. Puis écris-la sous sa forme la plus simple.',
      promptHe: 'חברו. אחר כך כתבו בצורה המצומצמת.',
      lines: ['1 3/8 + 2 1/8 = [3] [4]/8 = [3] [1]/[2]'],
      explain: '$1 + 2 = 3$ and $\\dfrac{3}{8} + \\dfrac{1}{8} = \\dfrac{4}{8}$. Then $\\dfrac{4}{8} = \\dfrac{1}{2}$ (÷ 4): $3\\dfrac{1}{2}$.',
      explainFr: '$1 + 2 = 3$ et $\\dfrac{3}{8} + \\dfrac{1}{8} = \\dfrac{4}{8}$. Puis $\\dfrac{4}{8} = \\dfrac{1}{2}$ (÷ 4) : $3\\dfrac{1}{2}$.',
      explainHe: '$1 + 2 = 3$ ו-$\\dfrac{3}{8} + \\dfrac{1}{8} = \\dfrac{4}{8}$. ואז $\\dfrac{4}{8} = \\dfrac{1}{2}$ $(\\div 4)$: $3\\dfrac{1}{2}$.',
    },
  },

  // 7 ─ More than one whole (write) ─────────────────────────────────────────────
  {
    layout: 'split',
    accent: GREEN,
    icon: 'Circle',
    eyebrow: 'A new whole',
    eyebrowFr: 'Un nouvel entier',
    eyebrowHe: 'שלם חדש',
    title: 'More Than One Whole',
    titleFr: 'Plus d’un entier',
    titleHe: 'יותר משלם אחד',
    ratio: 50,
    inlineSvg: DIAGRAMS.MORE_THAN_ONE,
    content: 'Both fractions are **more than a half**, so they make **more than 1**.',
    contentFr: 'Les deux fractions font **plus d’une demie**, donc elles font **plus de 1**.',
    contentHe: 'שני השברים **יותר מחצי**, אז יחד הם **יותר מ-1**.',
    notes: [
      {
        tone: 'write',
        text: `**More than one whole:** change the fraction to a mixed number. Then add it to the wholes.\n$${m(2, 4, 5)} + ${m(3, 4, 5)} = 5 + ${m(1, 3, 5)} = ${m(6, 3, 5)}$`,
        textFr: `**Plus d’un entier (more than one whole) :** écris la fraction en nombre mixte. Puis ajoute-la aux entiers.\n$${m(2, 4, 5)} + ${m(3, 4, 5)} = 5 + ${m(1, 3, 5)} = ${m(6, 3, 5)}$`,
        textHe: `**יותר משלם אחד (more than one whole):** הופכים את השבר למספר מעורב. אחר כך מוסיפים אותו לשלמים.\n$${m(2, 4, 5)} + ${m(3, 4, 5)} = 5 + ${m(1, 3, 5)} = ${m(6, 3, 5)}$`,
      },
    ],
  },

  // 8 ─ The vote, as a question: 3 2/3 + 1 2/3 ──────────────────────────────────
  {
    layout: 'split',
    accent: GREEN,
    icon: 'Scale',
    eyebrow: 'Which is right?',
    eyebrowFr: 'Laquelle est juste ?',
    eyebrowHe: 'מה נכון?',
    title: 'Three Thirds Make a Whole',
    titleFr: 'Trois tiers font un entier',
    titleHe: 'שלושה שלישים הם שלם',
    ratio: 45,
    content: `Add: $${m(3, 2, 3)} + ${m(1, 2, 3)}$`,
    contentFr: `Additionne : $${m(3, 2, 3)} + ${m(1, 2, 3)}$`,
    contentHe: `חברו: $${m(3, 2, 3)} + ${m(1, 2, 3)}$`,
    check: {
      id: 'chk_thirds',
      q: 'Which answer is right?',
      qFr: 'Quelle réponse est juste ?',
      qHe: 'איזו תשובה נכונה?',
      options: [
        { val: 'A', text: `$${m(4, 4, 6)}$` },
        { val: 'B', text: `$${m(5, 1, 3)}$` },
        { val: 'C', text: `$${m(4, 4, 3)}$` },
      ],
      correct: 'B',
      expEn: '$3 + 1 = 4$. $\\dfrac{2}{3} + \\dfrac{2}{3} = \\dfrac{4}{3} = 1\\dfrac{1}{3}$: three thirds make a whole, with one third left. $4 + 1\\dfrac{1}{3} = 5\\dfrac{1}{3}$. A added the bottoms. C is not finished.',
      expFr: '$3 + 1 = 4$. $\\dfrac{2}{3} + \\dfrac{2}{3} = \\dfrac{4}{3} = 1\\dfrac{1}{3}$ : trois tiers font un entier, et il reste un tiers. $4 + 1\\dfrac{1}{3} = 5\\dfrac{1}{3}$. A a additionné les bas. C n’est pas terminée.',
      expHe: '$3 + 1 = 4$. $\\dfrac{2}{3} + \\dfrac{2}{3} = \\dfrac{4}{3} = 1\\dfrac{1}{3}$: שלושה שלישים הם שלם, ונשאר שליש אחד. $4 + 1\\dfrac{1}{3} = 5\\dfrac{1}{3}$. A חיבר את המכנים. C לא גמור.',
    },
  },

  // 9 ─ Whiteboards → typed: add these ──────────────────────────────────────────
  {
    layout: 'split',
    accent: GREEN,
    icon: 'Pencil',
    eyebrow: 'Your turn',
    eyebrowFr: 'À toi',
    eyebrowHe: 'תורכם',
    title: 'Add These',
    titleFr: 'Additionne',
    titleHe: 'חברו',
    ratio: 35,
    content: 'Write each answer in its **simplest form**.\n**b**, **c** and **d** make a new whole.',
    contentFr: 'Écris chaque réponse sous sa **forme la plus simple**.\n**b**, **c** et **d** font un nouvel entier.',
    contentHe: 'כתבו כל תשובה **בצורה המצומצמת**.\nב-**b**, ב-**c** וב-**d** נוצר שלם חדש.',
    activity: {
      id: 'act_carry',
      type: 'fill',
      prompt: 'Fill every box. Then press Check.',
      promptFr: 'Remplis chaque case. Puis appuie sur Vérifier.',
      promptHe: 'מלאו כל תיבה. אחר כך לחצו על בדיקה.',
      lines: [
        '2 5/8 + 3 1/8 = [5] [6]/8 = [5] [3]/[4]',
        '1 4/5 + 4 2/5 = 5 + [6]/5 = [6] [1]/5',
        '3 5/6 + 2 5/6 = 5 + [10]/6 = [6] [2]/[3]',
        { q: '6 7/10 + 1 9/10 = 7 + [16]/10 = [8] [3]/[5]', hint: '16/10 = 1 6/10. Then 6/10 = 3/5. Add the 1 to the 7.', hintFr: '16/10 = 1 6/10. Puis 6/10 = 3/5. Ajoute le 1 au 7.', hintHe: '16/10 = 1 6/10. ואז 6/10 = 3/5. הוסיפו את ה-1 ל-7.' },
      ],
      split: 4,
      explain: '**a** $\\dfrac{6}{8} = \\dfrac{3}{4}$. **b** $\\dfrac{6}{5} = 1\\dfrac{1}{5}$, and $5 + 1\\dfrac{1}{5} = 6\\dfrac{1}{5}$. **c** $\\dfrac{10}{6} = 1\\dfrac{4}{6} = 1\\dfrac{2}{3}$. **d** $\\dfrac{16}{10} = 1\\dfrac{6}{10} = 1\\dfrac{3}{5}$.',
      explainFr: '**a** $\\dfrac{6}{8} = \\dfrac{3}{4}$. **b** $\\dfrac{6}{5} = 1\\dfrac{1}{5}$, et $5 + 1\\dfrac{1}{5} = 6\\dfrac{1}{5}$. **c** $\\dfrac{10}{6} = 1\\dfrac{4}{6} = 1\\dfrac{2}{3}$. **d** $\\dfrac{16}{10} = 1\\dfrac{6}{10} = 1\\dfrac{3}{5}$.',
      explainHe: '**a** $\\dfrac{6}{8} = \\dfrac{3}{4}$. **b** $\\dfrac{6}{5} = 1\\dfrac{1}{5}$, ו-$5 + 1\\dfrac{1}{5} = 6\\dfrac{1}{5}$. **c** $\\dfrac{10}{6} = 1\\dfrac{4}{6} = 1\\dfrac{2}{3}$. **d** $\\dfrac{16}{10} = 1\\dfrac{6}{10} = 1\\dfrac{3}{5}$.',
    },
  },

  // 10 ─ Different denominators, again (taught in Lesson 1) ────────────────────
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'Scissors',
    eyebrow: 'Different denominators',
    eyebrowFr: 'Dénominateurs différents',
    eyebrowHe: 'מכנים שונים',
    title: 'Same Size Slices',
    titleFr: 'Des parts de même taille',
    titleHe: 'חתיכות באותו גודל',
    ratio: 45,
    inlineSvg: DIAGRAMS.SAME_BOTTOM,
    content: 'Add only pieces of **the same size**. Change the fractions; the wholes stay as they are.',
    contentFr: 'Additionne seulement des parts de **même taille**. Transforme les fractions ; les entiers ne changent pas.',
    contentHe: 'מחברים רק חתיכות **באותו גודל**. מרחיבים את השברים; השלמים נשארים כמו שהם.',
    notes: [
      {
        tone: 'tip',
        badge: 'From Lesson 1',
        badgeFr: 'Vu en leçon 1',
        badgeHe: 'משיעור 1',
        text: 'Make the bottoms the same first: the LCM. Then add the tops. Never add the bottoms.',
        textFr: 'Mets d’abord le même bas : le PPCM. Puis additionne les hauts. N’additionne jamais les bas.',
        textHe: 'קודם מביאים לאותו מכנה: הכמק"ב. אחר כך מחברים את המונים. אף פעם לא מחברים את המכנים.',
      },
    ],
    activity: {
      id: 'act_same_size',
      type: 'fill',
      prompt: 'Change the fractions. Then add.',
      promptFr: 'Transforme les fractions. Puis additionne.',
      promptHe: 'הרחיבו את השברים. אחר כך חברו.',
      lines: ['3 1/4 + 1 5/8 = 4 + [2]/8 + 5/8 = [4] [7]/8', '2 1/2 + 1 1/3 = 3 + [3]/6 + [2]/6 = [3] [5]/6'],
      split: 2,
      explain: '**a** 8 is in the 4 times table: $\\dfrac{1}{4} = \\dfrac{2}{8}$. **b** Both change to sixths: $\\dfrac{1}{2} = \\dfrac{3}{6}$ and $\\dfrac{1}{3} = \\dfrac{2}{6}$.',
      explainFr: '**a** 8 est dans la table de 4 : $\\dfrac{1}{4} = \\dfrac{2}{8}$. **b** Les deux deviennent des sixièmes : $\\dfrac{1}{2} = \\dfrac{3}{6}$ et $\\dfrac{1}{3} = \\dfrac{2}{6}$.',
      explainHe: '**a** 8 נמצא בלוח הכפל של 4: $\\dfrac{1}{4} = \\dfrac{2}{8}$. **b** שניהם הופכים לשישיות: $\\dfrac{1}{2} = \\dfrac{3}{6}$ ו-$\\dfrac{1}{3} = \\dfrac{2}{6}$.',
    },
  },

  // 11 ─ Whiteboards → typed: make them the same ──────────────────────────────
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'Pencil',
    eyebrow: 'Your turn',
    eyebrowFr: 'À toi',
    eyebrowHe: 'תורכם',
    title: 'Make Them the Same',
    titleFr: 'Mets-les pareil',
    titleHe: 'הביאו לאותו מכנה',
    ratio: 35,
    content: '**a** to **c**: change one fraction.\n**d**: change both to sixths, then make a new whole.',
    contentFr: '**a** à **c** : transforme une fraction.\n**d** : les deux en sixièmes, puis fais un nouvel entier.',
    contentHe: '**a** עד **c**: מרחיבים שבר אחד.\n**d**: את שניהם לשישיות, ואז יוצרים שלם חדש.',
    activity: {
      id: 'act_diff_mixed',
      type: 'fill',
      prompt: 'Fill every box. Then press Check.',
      promptFr: 'Remplis chaque case. Puis appuie sur Vérifier.',
      promptHe: 'מלאו כל תיבה. אחר כך לחצו על בדיקה.',
      lines: [
        '1 1/2 + 4 3/8 = [5] [7]/8',
        '2 1/3 + 3 4/9 = [5] [7]/9',
        '4 3/4 + 1 3/8 = 5 + [9]/8 = [6] [1]/8',
        { q: '1 1/2 + 2 2/3 = 3 + [7]/6 = [4] [1]/6', hint: '1/2 = 3/6 and 2/3 = 4/6. 3/6 + 4/6 = 7/6, more than 1.', hintFr: '1/2 = 3/6 et 2/3 = 4/6. 3/6 + 4/6 = 7/6, plus de 1.', hintHe: '1/2 = 3/6 ו-2/3 = 4/6. 3/6 + 4/6 = 7/6, יותר מ-1.' },
      ],
      split: 4,
      explain: '**a** $\\dfrac{4}{8} + \\dfrac{3}{8}$. **b** $\\dfrac{3}{9} + \\dfrac{4}{9}$. **c** $\\dfrac{6}{8} + \\dfrac{3}{8} = \\dfrac{9}{8} = 1\\dfrac{1}{8}$. **d** $\\dfrac{3}{6} + \\dfrac{4}{6} = \\dfrac{7}{6} = 1\\dfrac{1}{6}$.',
      explainFr: '**a** $\\dfrac{4}{8} + \\dfrac{3}{8}$. **b** $\\dfrac{3}{9} + \\dfrac{4}{9}$. **c** $\\dfrac{6}{8} + \\dfrac{3}{8} = \\dfrac{9}{8} = 1\\dfrac{1}{8}$. **d** $\\dfrac{3}{6} + \\dfrac{4}{6} = \\dfrac{7}{6} = 1\\dfrac{1}{6}$.',
      explainHe: '**a** $\\dfrac{4}{8} + \\dfrac{3}{8}$. **b** $\\dfrac{3}{9} + \\dfrac{4}{9}$. **c** $\\dfrac{6}{8} + \\dfrac{3}{8} = \\dfrac{9}{8} = 1\\dfrac{1}{8}$. **d** $\\dfrac{3}{6} + \\dfrac{4}{6} = \\dfrac{7}{6} = 1\\dfrac{1}{6}$.',
    },
  },

  // 12 ─ Right or Wrong? (the standing game), as a question ────────────────────
  {
    layout: 'split',
    accent: PURPLE,
    icon: 'Scale',
    eyebrow: 'Right or wrong?',
    eyebrowFr: 'Juste ou faux ?',
    eyebrowHe: 'נכון או לא נכון?',
    title: 'Check Mr Bowen’s Work',
    titleFr: 'Vérifie le travail de M. Bowen',
    titleHe: 'בדקו את העבודה של מר בואן',
    ratio: 40,
    content: 'In class: **arms up** if he is right, **arms down** if he is wrong. Two of these are wrong.',
    contentFr: 'En classe : **bras en haut** s’il a raison, **bras en bas** s’il a tort. Deux sont fausses.',
    contentHe: 'בכיתה: **ידיים למעלה** אם הוא צודק, **ידיים למטה** אם הוא טועה. שניים מהם לא נכונים.',
    check: {
      id: 'chk_right_wrong',
      q: 'Which of Mr Bowen’s answers is **right**?',
      qFr: 'Quelle réponse de M. Bowen est **juste** ?',
      qHe: 'איזו תשובה של מר בואן **נכונה**?',
      options: [
        { val: 'A', text: `$${m(1, 2, 5)} + ${m(2, 2, 5)} = ${m(3, 4, 10)}$` },
        { val: 'B', text: `$${m(2, 3, 4)} + ${m(2, 3, 4)} = ${m(4, 1, 2)}$` },
        { val: 'C', text: `$${m(4, 1, 2)} + ${m(1, 1, 4)} = ${m(5, 3, 4)}$` },
      ],
      correct: 'C',
      expEn: 'C: $\\dfrac{1}{2} = \\dfrac{2}{4}$, so $5 + \\dfrac{3}{4} = 5\\dfrac{3}{4}$. A added the bottoms: it is $3\\dfrac{4}{5}$. B lost the new whole: $4 + 1\\dfrac{1}{2} = 5\\dfrac{1}{2}$.',
      expFr: 'C : $\\dfrac{1}{2} = \\dfrac{2}{4}$, donc $5 + \\dfrac{3}{4} = 5\\dfrac{3}{4}$. A a additionné les bas : c’est $3\\dfrac{4}{5}$. B a perdu le nouvel entier : $4 + 1\\dfrac{1}{2} = 5\\dfrac{1}{2}$.',
      expHe: 'C: $\\dfrac{1}{2} = \\dfrac{2}{4}$, ולכן $5 + \\dfrac{3}{4} = 5\\dfrac{3}{4}$. A חיבר את המכנים: התשובה $3\\dfrac{4}{5}$. B איבד את השלם החדש: $4 + 1\\dfrac{1}{2} = 5\\dfrac{1}{2}$.',
    },
  },

  // 13 ─ The Workbook's question words ────────────────────────────────────────────
  {
    layout: 'split',
    accent: BLUE,
    icon: 'BookOpen',
    eyebrow: 'English check',
    eyebrowFr: 'Point d’anglais',
    eyebrowHe: 'רגע של אנגלית',
    title: 'Is He Correct?',
    titleFr: 'A-t-il raison ?',
    titleHe: 'האם הוא צודק?',
    ratio: 50,
    inlineSvg: DIAGRAMS.BOOK_WORDS,
    content: `The Workbook asks: **Is he correct? Explain your answer.** Answer **Yes, because …** or **No, because …**\n\nMr Bowen says: $${m(2, 1, 2)} + ${m(1, 1, 2)} = 3$`,
    contentFr: `Le cahier demande : **Is he correct? Explain your answer.** (A-t-il raison ? Explique.) Réponds **Yes, because …** ou **No, because …**\n\nM. Bowen dit : $${m(2, 1, 2)} + ${m(1, 1, 2)} = 3$`,
    contentHe: `החוברת שואלת: **Is he correct? Explain your answer.** (האם הוא צודק? הסבירו.) עונים **Yes, because …** או **No, because …**\n\nמר בואן אומר: $${m(2, 1, 2)} + ${m(1, 1, 2)} = 3$`,
    check: {
      id: 'chk_correct',
      q: 'Is he correct? Choose the best answer.',
      qFr: 'A-t-il raison ? Choisis la meilleure réponse.',
      qHe: 'האם הוא צודק? בחרו את התשובה הטובה ביותר.',
      options: [
        { val: 'A', text: 'Yes, because 2 + 1 = 3.', textFr: 'Yes, because 2 + 1 = 3. (Oui, car 2 + 1 = 3.)', textHe: 'Yes, because 2 + 1 = 3. (כן, כי 2 + 1 = 3.)' },
        { val: 'B', text: 'No, because ½ + ½ = 1, so the answer is 4.', textFr: 'No, because ½ + ½ = 1, so the answer is 4. (Non, car ½ + ½ = 1, donc la réponse est 4.)', textHe: 'No, because ½ + ½ = 1, so the answer is 4. (לא, כי ½ + ½ = 1, אז התשובה היא 4.)' },
        { val: 'C', text: 'No, because the answer is 3 2/4.', textFr: 'No, because the answer is 3 2/4. (Non, car la réponse est 3 2/4.)', textHe: 'No, because the answer is 3 2/4. (לא, כי התשובה היא 3 2/4.)' },
      ],
      correct: 'B',
      expEn: 'He forgot the fractions: $\\dfrac{1}{2} + \\dfrac{1}{2} = 1$, a new whole. So $2 + 1 + 1 = 4$. A explains only the wholes. C is the same amount as $3\\dfrac{1}{2}$, still wrong.',
      expFr: 'Il a oublié les fractions : $\\dfrac{1}{2} + \\dfrac{1}{2} = 1$, un nouvel entier. Donc $2 + 1 + 1 = 4$. A n’explique que les entiers. C vaut $3\\dfrac{1}{2}$, toujours faux.',
      expHe: 'הוא שכח את השברים: $\\dfrac{1}{2} + \\dfrac{1}{2} = 1$, שלם חדש. ולכן $2 + 1 + 1 = 4$. A מסביר רק את השלמים. C שווה ל-$3\\dfrac{1}{2}$, וגם זה לא נכון.',
    },
  },

  // 14 ─ Word problem: phở (the fractions make exactly 1) ────────────────────
  {
    layout: 'split',
    accent: GREEN,
    icon: 'Coffee',
    eyebrow: 'Word problem',
    eyebrowFr: 'Problème',
    eyebrowHe: 'בעיה מילולית',
    title: 'Mr Bowen’s Phở',
    titleFr: 'Le phở de M. Bowen',
    titleHe: 'הפו של מר בואן',
    ratio: 50,
    image: pho,
    content: `Mr Bowen eats $${m(2, 3, 8)}$ bowls of phở for breakfast and $${m(1, 5, 8)}$ bowls for lunch. How many bowls is that **altogether**?`,
    contentFr: `M. Bowen mange $${m(2, 3, 8)}$ bols de phở au petit-déjeuner et $${m(1, 5, 8)}$ bols au déjeuner. Combien de bols **en tout** (altogether) ?`,
    contentHe: `מר בואן אוכל $${m(2, 3, 8)}$ קערות פו (מרק וייטנאמי) בארוחת הבוקר ו-$${m(1, 5, 8)}$ קערות בצהריים. כמה קערות זה **בסך הכול** (altogether)?`,
    activity: {
      id: 'act_pho',
      type: 'fill',
      prompt: 'Add the wholes, then the fractions.',
      promptFr: 'Additionne les entiers, puis les fractions.',
      promptHe: 'חברו את השלמים, ואז את השברים.',
      lines: ['2 3/8 + 1 5/8 = 3 + [8]/8 = [4]'],
      explain: '$\\dfrac{3}{8} + \\dfrac{5}{8} = \\dfrac{8}{8}$, exactly 1. $3 + 1 = 4$ bowls. He does not eat dinner.',
      explainFr: '$\\dfrac{3}{8} + \\dfrac{5}{8} = \\dfrac{8}{8}$, exactement 1. $3 + 1 = 4$ bols. Il ne dîne pas.',
      explainHe: '$\\dfrac{3}{8} + \\dfrac{5}{8} = \\dfrac{8}{8}$, בדיוק 1. $3 + 1 = 4$ קערות. הוא לא אוכל ארוחת ערב.',
    },
  },

  // 15 ─ Word problem: the cat (halves and quarters, "Is he correct?") ────────
  {
    layout: 'split',
    accent: GREEN,
    icon: 'Clock',
    eyebrow: 'Word problem',
    eyebrowFr: 'Problème',
    eyebrowHe: 'בעיה מילולית',
    title: 'Mr Bowen’s Cat',
    titleFr: 'Le chat de M. Bowen',
    titleHe: 'החתול של מר בואן',
    ratio: 50,
    image: cat,
    content: `The cat sleeps $${m(7, 1, 2)}$ hours in the morning and $${m(8, 3, 4)}$ hours in the afternoon. Mr Bowen says: “My cat sleeps **more than** 16 hours.”`,
    contentFr: `Le chat dort $${m(7, 1, 2)}$ heures le matin et $${m(8, 3, 4)}$ heures l’après-midi. M. Bowen dit : « Mon chat dort **plus de** 16 heures. »`,
    contentHe: `החתול ישן $${m(7, 1, 2)}$ שעות בבוקר ו-$${m(8, 3, 4)}$ שעות אחר הצהריים. מר בואן אומר: "החתול שלי ישן **יותר מ**-16 שעות."`,
    check: {
      id: 'chk_cat',
      q: 'Is he correct?',
      qFr: 'A-t-il raison ?',
      qHe: 'האם הוא צודק?',
      options: [
        { val: 'A', text: `Yes, because it is $${m(16, 1, 4)}$ hours.`, textFr: `Oui, car ça fait $${m(16, 1, 4)}$ heures.`, textHe: `כן, כי זה $${m(16, 1, 4)}$ שעות.` },
        { val: 'B', text: `No, because it is $${m(15, 4, 6)}$ hours.`, textFr: `Non, car ça fait $${m(15, 4, 6)}$ heures.`, textHe: `לא, כי זה $${m(15, 4, 6)}$ שעות.` },
        { val: 'C', text: 'No, because it is 15 hours.', textFr: 'Non, car ça fait 15 heures.', textHe: 'לא, כי זה 15 שעות.' },
      ],
      correct: 'A',
      expEn: '$7 + 8 = 15$. $\\dfrac{1}{2} = \\dfrac{2}{4}$, and $\\dfrac{2}{4} + \\dfrac{3}{4} = \\dfrac{5}{4} = 1\\dfrac{1}{4}$. So $16\\dfrac{1}{4}$ hours: yes, more than 16. B added the bottoms; C forgot the fractions. Then it sleeps at night.',
      expFr: '$7 + 8 = 15$. $\\dfrac{1}{2} = \\dfrac{2}{4}$, et $\\dfrac{2}{4} + \\dfrac{3}{4} = \\dfrac{5}{4} = 1\\dfrac{1}{4}$. Donc $16\\dfrac{1}{4}$ heures : oui, plus de 16. B a additionné les bas ; C a oublié les fractions. Ensuite, il dort la nuit.',
      expHe: '$7 + 8 = 15$. $\\dfrac{1}{2} = \\dfrac{2}{4}$, ו-$\\dfrac{2}{4} + \\dfrac{3}{4} = \\dfrac{5}{4} = 1\\dfrac{1}{4}$. כלומר $16\\dfrac{1}{4}$ שעות: כן, יותר מ-16. B חיבר את המכנים; C שכח את השברים. ואחר כך הוא ישן בלילה.',
    },
  },

  // 16 ─ Word problem: the cat's garden (three mixed numbers, not enough) ────
  {
    layout: 'split',
    accent: GREEN,
    icon: 'Triangle',
    eyebrow: 'Word problem',
    eyebrowFr: 'Problème',
    eyebrowHe: 'בעיה מילולית',
    title: 'The Cat’s Garden',
    titleFr: 'Le jardin du chat',
    titleHe: 'הגינה של החתול',
    ratio: 50,
    inlineSvg: DIAGRAMS.FENCE,
    content: 'The cat wants a triangle garden with a fence **all the way round**. Mr Bowen has **6 m** of fence. Is that **enough**?',
    contentFr: 'Le chat veut un jardin en triangle avec une clôture **tout autour**. M. Bowen a **6 m** de clôture. Est-ce **assez** (enough) ?',
    contentHe: 'החתול רוצה גינה משולשת עם גדר **מסביב**. למר בואן יש **6 מ\'** של גדר. האם זה **מספיק** (enough)?',
    activity: {
      id: 'act_fence',
      type: 'fill',
      prompt: 'Add the three sides.',
      promptFr: 'Additionne les trois côtés.',
      promptHe: 'חברו את שלוש הצלעות.',
      lines: ['2 1/3 + 2 1/3 + 1 2/3 = 5 + [4]/3 = [6] [1]/3'],
      explain: '$2 + 2 + 1 = 5$, and $\\dfrac{1}{3} + \\dfrac{1}{3} + \\dfrac{2}{3} = \\dfrac{4}{3} = 1\\dfrac{1}{3}$. So $6\\dfrac{1}{3}$ m. **No, because** 6 m is $\\dfrac{1}{3}$ m short. The cat is waiting.',
      explainFr: '$2 + 2 + 1 = 5$, et $\\dfrac{1}{3} + \\dfrac{1}{3} + \\dfrac{2}{3} = \\dfrac{4}{3} = 1\\dfrac{1}{3}$. Donc $6\\dfrac{1}{3}$ m. **Non, car** il manque $\\dfrac{1}{3}$ m. Le chat attend.',
      explainHe: '$2 + 2 + 1 = 5$, ו-$\\dfrac{1}{3} + \\dfrac{1}{3} + \\dfrac{2}{3} = \\dfrac{4}{3} = 1\\dfrac{1}{3}$. כלומר $6\\dfrac{1}{3}$ מ\'. **לא, כי** חסר $\\dfrac{1}{3}$ מ\'. החתול מחכה.',
    },
  },

  // 17 ─ Before you finish ──────────────────────────────────────────────────────
  {
    layout: 'stack',
    accent: BLUE,
    icon: 'ListChecks',
    eyebrow: 'Before you finish',
    eyebrowFr: 'Avant de finir',
    eyebrowHe: 'לפני שמסיימים',
    title: 'Can You Do These?',
    titleFr: 'Sais-tu faire ceci ?',
    titleHe: 'אתם יודעים לעשות את זה?',
    items: [
      { text: '**Estimate first:** add the wholes. Between which two whole numbers?', textFr: '**Estime d’abord :** additionne les entiers. Entre quels deux nombres entiers ?', textHe: '**קודם אומדן:** מחברים את השלמים. בין אילו שני מספרים שלמים?' },
      { text: '**Wholes, then fractions:** make the bottoms the same if they are different.', textFr: '**Les entiers, puis les fractions :** mets le même bas s’ils sont différents.', textHe: '**שלמים, ואז שברים:** מביאים לאותו מכנה אם המכנים שונים.' },
      { text: '**A new whole:** change the fraction to a mixed number and add it to the wholes. Then the simplest form.', textFr: '**Un nouvel entier :** écris la fraction en nombre mixte et ajoute-la aux entiers. Puis la forme la plus simple.', textHe: '**שלם חדש:** הופכים את השבר למספר מעורב ומוסיפים לשלמים. אחר כך הצורה המצומצמת.' },
    ],
    notes: [
      { tone: 'homework', text: 'Two traps: adding the **bottoms**, and **losing the new whole** ($4\\dfrac{6}{4}$ is not finished).', textFr: 'Deux pièges : additionner les **bas**, et **perdre le nouvel entier** ($4\\dfrac{6}{4}$ n’est pas terminé).', textHe: 'שתי מלכודות: לחבר את **המכנים**, ו**לאבד את השלם החדש** ($4\\dfrac{6}{4}$ לא גמור).' },
    ],
  },

  // 18 ─ Done ────────────────────────────────────────────────────────────────
  {
    layout: 'hero',
    color: TEAL,
    icon: 'CheckCircle2',
    title: 'Lesson Complete!',
    titleFr: 'Leçon terminée !',
    titleHe: 'השיעור הסתיים!',
    subtitle: 'Now practise **Mixed numbers**. Then the quiz.',
    subtitleFr: 'Maintenant, entraîne-toi : **Nombres mixtes**. Puis le quiz.',
    subtitleHe: 'עכשיו תרגלו **מספרים מעורבים**. אחר כך הבוחן.',
  },
];

export const notes2 = numbered(slides);
