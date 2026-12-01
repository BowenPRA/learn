// unit/src/data/Y7_MATH/U07_3/notes.js
// Maths 7.3 Lesson, Multiplying Fractions — the self-study notes from the classroom deck
// (classroom/content/y7-math/U07_3), cut down (Bowen, 30 November 2026: "a notes activity,
// but it's not based off my full classroom slides … shrink this down a little bit, cut the
// fat, take the questions and go ahead and make them actual problems for them to do … it
// should cover all of the topics").
//
// From 30 slides to 19:
// - Gone: the goals and the checklist slides (the title card and slide 18 say it once), the
//   four steppers (Half of a Slice, Cut and Take, Cross It Out, Share a Factor: the
//   Cross-cancel task does the moving now), Mr Bowen's cake strip (its sum stays, as a
//   question under the picture of the cake), True or False?, the table and its drawing, the
//   Workbook's words slide (its "not" is a tip on the pizza problem), the party, the
//   pattern and the exit slide.
// - Questions now: the starter, the three votes (1/4 × 1/6; can you cancel 6/7 × 2/9;
//   which is bigger), a new one before cross-cancelling (which numbers cross out?), the
//   pizza. The four whiteboard sets and the cat's bed are typed (`fill`, utils/fracFill.js,
//   which reads × and "of" since this lesson). Every question comes before the slide that
//   answers it.
// - Kept: the five "Write this down" panels (of means ×, tops and bottoms, cancel,
//   cross-cancel, proper fraction) and the deck's pictures, imported from its own
//   diagrams.js and images (one source; the diagrams stay in English, as on the deck).
// The numbers are the deck's own; the tasks use new ones.
//
// English, French and Hebrew (the deck is EN / FR; Hebrew since 1 December 2026, as in 7.1
// and 7.2: every sign and sum inside $…$ so it stays left to right).
//
// 1 December 2026 (Bowen judged the lesson below his 7.1 and 7.2 units and approved this
// list): slide 18 shows its four items (`variant: 'checklist'`); slides 4, 9 and 12 draw
// their sum big (pictures.js) instead of body-size text over the buttons; a fraction
// option is \LARGE (`F`; \Large on slide 14); slide 13 fits after Check; sentences that
// said again what a write panel or the title says are gone. Still 19 slides with every id
// in its place: saved progress is kept by slide number (utils/notesReview.js).
import { DIAGRAMS } from '../../../../../classroom/content/y7-math/U07_3/diagrams.js';
import pizza from '../../../../../classroom/content/y7-math/U07_3/images/pizza.jpg';
import cat from '../../../../../classroom/content/y7-math/U07_3/images/cat.jpg';
import { PICTURES } from './pictures.js';

const TEAL = '#0087a8';
const PURPLE = '#5c2483';
const ORANGE = '#c25e12';
const GREEN = '#4a8b23';

const f = (n, d) => `\\dfrac{${n}}{${d}}`;
// A fraction as a choice beside the slide, where the buttons' text is small: \LARGE, or it
// sits tiny in a big button. Under a slide with no picture (slide 14) the text is bigger
// and \Large is enough; it applies to the rest of its $…$.
const F = (n, d) => `\\LARGE\\dfrac{${n}}{${d}}`;
const PROMPT = 'Fill every box. Then press Check.';
const PROMPT_FR = 'Remplis chaque case. Puis appuie sur Vérifier.';
const PROMPT_HE = 'מלאו כל תיבה. אחר כך לחצו על בדיקה.';

const slides = [
  // 1 ─ Title ──────────────────────────────────────────────────────────────
  {
    layout: 'hero',
    color: PURPLE,
    icon: 'Calculator',
    brand: 'Year 7 Mathematics',
    brandFr: 'Maths 7e année',
    brandHe: 'מתמטיקה · Year 7',
    eyebrow: 'Unit 7 · 7.3',
    eyebrowFr: 'Unité 7 · 7.3',
    eyebrowHe: 'יחידה 7 · 7.3',
    title: 'Multiplying Fractions',
    titleFr: 'Multiplier des fractions',
    titleHe: 'כפל שברים',
    compact: true,
    objective: 'Find a part of a part, multiply two fractions, and cancel: at the end, or before you multiply.',
    objectiveFr: 'Trouver une partie d’une partie, multiplier deux fractions, et simplifier\u00a0: à la fin, ou avant de multiplier.',
    objectiveHe: 'למצוא חלק של חלק, לכפול שני שברים ולצמצם: בסוף, או לפני שכופלים.',
    card: {
      icon: 'Lightbulb',
      badge: 'The big idea',
      badgeFr: 'L’idée clé',
      badgeHe: 'הרעיון המרכזי',
      text: '**Of** means **×**. Multiply the tops and the bottoms. Then make the numbers **small**.',
      textFr: '**De (of)** veut dire **×**. Multiplie les hauts et les bas. Puis rends les nombres **petits**.',
      textHe: '**של (of)** פירושו **×**. כופלים את המונים ואת המכנים. אחר כך **מקטינים** את המספרים.',
    },
  },

  // 2 ─ The starter, as a question ────────────────────────────────────────
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Circle',
    eyebrow: 'Think first',
    eyebrowFr: 'Réfléchis d’abord',
    eyebrowHe: 'קודם חושבים',
    title: 'The Last Slice',
    titleFr: 'La dernière part',
    titleHe: 'החתיכה האחרונה',
    ratio: 50,
    inlineSvg: DIAGRAMS.PIC_PART,
    content: `There is $${f(1, 8)}$ of a pizza left. Mr Bowen’s cat eats **half** of it.`,
    contentFr: `Il reste $${f(1, 8)}$ de pizza. Le chat de M. Bowen en mange **la moitié**.`,
    contentHe: `נשארה $${f(1, 8)}$ מהפיצה. החתול של מר בואן אוכל **חצי** ממנה.`,
    check: {
      id: 'chk_slice',
      q: 'What fraction of the **whole** pizza does the cat eat?',
      qFr: 'Quelle fraction de **toute** la pizza le chat mange-t-il\u00a0?',
      qHe: 'איזה חלק מ**כל** הפיצה החתול אוכל?',
      options: [
        { val: 'A', text: `$${F(1, 4)}$` },
        { val: 'B', text: `$${F(1, 16)}$` },
        { val: 'C', text: `$${F(1, 10)}$` },
      ],
      correct: 'B',
      expEn: 'Cut every slice in half: **16** pieces make the whole pizza. The cat eats **1** of them: $\\dfrac{1}{16}$. A halves the bottom, and that makes the piece **bigger**.',
      expFr: 'Coupe chaque part en deux\u00a0: **16** morceaux font toute la pizza. Le chat en mange **1**\u00a0: $\\dfrac{1}{16}$. A divise le bas par deux, et le morceau devient **plus grand**.',
      expHe: 'חותכים כל חתיכה לחצי: **16** חתיכות יוצרות את כל הפיצה. החתול אוכל **1** מהן: $\\dfrac{1}{16}$. A מחלק את המכנה ב-2, וכך החתיכה נעשית **גדולה יותר**.',
    },
  },

  // 3 ─ Of means × (write) ────────────────────────────────────────────────────
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Calculator',
    eyebrow: 'Key word',
    eyebrowFr: 'Mot clé',
    eyebrowHe: 'מילת מפתח',
    title: 'Of Means Times',
    titleFr: '« Of » veut dire « fois »',
    titleHe: '"של" פירושו כפל',
    ratio: 50,
    inlineSvg: DIAGRAMS.PIC_PART,
    notes: [
      {
        tone: 'write',
        text: '**Of** means **×**.\n$\\dfrac{1}{2}$ of $\\dfrac{1}{8} = \\dfrac{1}{2} \\times \\dfrac{1}{8} = \\dfrac{1}{16}$',
        textFr: '**De (of)** veut dire **×**.\n$\\dfrac{1}{2}$ de $\\dfrac{1}{8} = \\dfrac{1}{2} \\times \\dfrac{1}{8} = \\dfrac{1}{16}$',
        textHe: '**של (of)** פירושו **×**.\n$\\dfrac{1}{2}$ של $\\dfrac{1}{8} = \\dfrac{1}{2} \\times \\dfrac{1}{8} = \\dfrac{1}{16}$',
      },
      {
        tone: 'info',
        badge: false,
        text: '$\\dfrac{1}{2}$ of $10 = \\dfrac{1}{2} \\times 10 = 5$',
        textFr: '$\\dfrac{1}{2}$ de $10 = \\dfrac{1}{2} \\times 10 = 5$',
        textHe: '$\\dfrac{1}{2}$ של $10 = \\dfrac{1}{2} \\times 10 = 5$',
      },
    ],
  },

  // 4 ─ The vote, as a question: 1/4 × 1/6 ────────────────────────────────────
  {
    layout: 'split',
    accent: PURPLE,
    icon: 'HelpCircle',
    eyebrow: 'Think first',
    eyebrowFr: 'Réfléchis d’abord',
    eyebrowHe: 'קודם חושבים',
    title: 'A Quarter of a Sixth',
    titleFr: 'Un quart d’un sixième',
    titleHe: 'רבע של שישית',
    ratio: 45,
    // The sum, drawn big: as body text it was smaller than the answer buttons.
    inlineSvg: PICTURES.SUM_QUARTER_SIXTH,
    check: {
      id: 'chk_quarter_sixth',
      q: 'Which is right?',
      qFr: 'Laquelle est juste\u00a0?',
      qHe: 'איזו תשובה נכונה?',
      options: [
        { val: 'A', text: `$${F(1, 10)}$` },
        { val: 'B', text: `$${F(1, 24)}$` },
        { val: 'C', text: `$${F(2, 10)}$` },
      ],
      correct: 'B',
      expEn: 'Multiply the bottoms: $4 \\times 6 = 24$. A quarter of a sixth is a tiny piece: **24** of them make one whole. A and C **add**.',
      expFr: 'Multiplie les bas\u00a0: $4 \\times 6 = 24$. Un quart d’un sixième, c’est un tout petit morceau\u00a0: il en faut **24** pour faire un entier. A et C **additionnent**.',
      expHe: 'כופלים את המכנים: $4 \\times 6 = 24$. רבע של שישית זו חתיכה קטנטנה: **24** כאלה יוצרות שלם אחד. A ו-C **מחברים**.',
    },
  },

  // 5 ─ Tops and bottoms (write) ──────────────────────────────────────────────
  {
    layout: 'split',
    accent: GREEN,
    icon: 'Calculator',
    eyebrow: 'The method',
    eyebrowFr: 'La méthode',
    eyebrowHe: 'השיטה',
    title: 'Tops and Bottoms',
    titleFr: 'En haut et en bas',
    titleHe: 'מונים ומכנים',
    ratio: 45,
    inlineSvg: DIAGRAMS.MULTIPLY_RULE,
    content: `$${f(2, 3)}$ of $${f(4, 5)}$ of a cake is **8** pieces of **15**.`,
    contentFr: `$${f(2, 3)}$ de $${f(4, 5)}$ d’un gâteau, c’est **8** morceaux sur **15**.`,
    contentHe: `$${f(2, 3)}$ של $${f(4, 5)}$ עוגה זה **8** חתיכות מתוך **15**.`,
    notes: [
      {
        tone: 'write',
        text: '**Multiplying fractions:** multiply the tops. Multiply the bottoms.',
        textFr: '**Multiplier des fractions (multiplying fractions)\u00a0:** multiplie les numérateurs. Multiplie les dénominateurs.',
        textHe: '**כפל שברים (multiplying fractions):** כופלים את המונים. כופלים את המכנים.',
      },
      {
        tone: 'info',
        badge: false,
        text: 'Top = numerator. Bottom = denominator.',
        textFr: 'En haut\u00a0: le numérateur. En bas\u00a0: le dénominateur.',
        textHe: 'המספר למעלה: המונה. המספר למטה: המכנה.',
      },
    ],
  },

  // 6 ─ Whiteboards → typed: multiply ───────────────────────────────────────────
  {
    layout: 'split',
    accent: GREEN,
    icon: 'Pencil',
    eyebrow: 'Your turn',
    eyebrowFr: 'À toi',
    eyebrowHe: 'תורכם',
    title: 'Multiply These',
    titleFr: 'Multiplie',
    titleHe: 'כפלו',
    ratio: 40,
    content: 'Tops × tops. Bottoms × bottoms.',
    contentFr: 'Hauts × hauts. Bas × bas.',
    contentHe: 'מונה כפול מונה. מכנה כפול מכנה.',
    activity: {
      id: 'act_multiply',
      type: 'fill',
      prompt: PROMPT,
      promptFr: PROMPT_FR,
      promptHe: PROMPT_HE,
      lines: ['1/3 × 4/7 = [4]/[21]', '2/5 × 2/3 = [4]/[15]', '3/8 × 1/2 = [3]/[16]', '1/2 of 1/9 = [1]/[18]'],
      split: 2,
      explain: 'None of these cancels. **d**: of means ×, so $1 \\times 1 = 1$ and $2 \\times 9 = 18$.',
      explainFr: 'Aucune ne se simplifie. **d**\u00a0: de (of) veut dire ×, donc $1 \\times 1 = 1$ et $2 \\times 9 = 18$.',
      explainHe: 'אף אחד מהם לא מצטמצם. ב-**d**: "של" פירושו $\\times$, ולכן $1 \\times 1 = 1$ ו-$2 \\times 9 = 18$.',
    },
  },

  // 7 ─ Cancel (write) ───────────────────────────────────────────────────────
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'Divide',
    eyebrow: 'Key word',
    eyebrowFr: 'Mot clé',
    eyebrowHe: 'מילת מפתח',
    title: 'Cancel',
    titleFr: 'Simplifier (cancel)',
    titleHe: 'צמצום',
    ratio: 45,
    inlineSvg: DIAGRAMS.CANCEL,
    content: `$${f(3, 24)}$ is not finished.`,
    contentFr: `$${f(3, 24)}$, ce n’est pas fini.`,
    contentHe: `$${f(3, 24)}$ עוד לא גמור.`,
    notes: [
      {
        tone: 'write',
        text: '**Cancel:** divide the top and the bottom by the same number. Stop when you cannot.',
        textFr: '**Simplifier (cancel)\u00a0:** divise le numérateur et le dénominateur par le même nombre. Arrête quand c’est impossible.',
        textHe: '**לצמצם (cancel):** מחלקים את המונה ואת המכנה באותו מספר. עוצרים כשאי אפשר יותר.',
      },
      {
        tone: 'info',
        badge: false,
        text: 'Cancel = write it in its **simplest form**, as in 7.2.',
        textFr: 'Simplifier = l’écrire sous sa **forme la plus simple**, comme en 7.2.',
        textHe: 'לצמצם = לכתוב **בצורה המצומצמת**, כמו ב-7.2.',
      },
    ],
  },

  // 8 ─ Whiteboards → typed: multiply, then cancel (the last is the cat's share) ──
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'Pencil',
    eyebrow: 'Your turn',
    eyebrowFr: 'À toi',
    eyebrowHe: 'תורכם',
    title: 'Multiply, Then Cancel',
    titleFr: 'Multiplie, puis simplifie',
    titleHe: 'כפלו, ואז צמצמו',
    ratio: 45,
    inlineSvg: DIAGRAMS.CAKE_LEFT,
    content: `Mr Bowen ate $${f(1, 5)}$ of his cake. The cat eats $${f(3, 4)}$ of the rest: that is **c**.`,
    contentFr: `M. Bowen a mangé $${f(1, 5)}$ de son gâteau. Le chat mange $${f(3, 4)}$ du reste\u00a0: c’est le **c**.`,
    contentHe: `מר בואן אכל $${f(1, 5)}$ מהעוגה שלו. החתול אוכל $${f(3, 4)}$ מהשאר: זה **c**.`,
    activity: {
      id: 'act_cancel',
      type: 'fill',
      prompt: 'End with the simplest form.',
      promptFr: 'Termine par la forme la plus simple.',
      promptHe: 'בסוף כתבו את הצורה המצומצמת.',
      lines: [
        '2/3 × 3/8 = [6]/[24] = [1]/[4]',
        '4/7 × 1/2 = [4]/[14] = [2]/[7]',
        { q: '3/4 × 4/5 = [12]/[20] = [3]/[5]', hint: 'Multiply first: 3 × 4 and 4 × 5. Then divide the top and the bottom by 4.', hintFr: 'Multiplie d’abord\u00a0: 3 × 4 et 4 × 5. Puis divise le haut et le bas par 4.', hintHe: 'קודם כפלו: \u20663 × 4\u2069 ו-\u20664 × 5\u2069. אחר כך חלקו את המונה ואת המכנה ב-4.' },
      ],
      split: 3,
      explain: '**a** ÷ 6, **b** ÷ 2, **c** ÷ 4: the cat ate $\\dfrac{3}{5}$ of the cake, and Mr Bowen $\\dfrac{1}{5}$.',
      explainFr: '**a** ÷ 6, **b** ÷ 2, **c** ÷ 4\u00a0: le chat a mangé $\\dfrac{3}{5}$ du gâteau, et M. Bowen $\\dfrac{1}{5}$.',
      explainHe: 'ב-**a** מחלקים ב-6, ב-**b** ב-2 וב-**c** ב-4: החתול אכל $\\dfrac{3}{5}$ מהעוגה, ומר בואן $\\dfrac{1}{5}$.',
    },
  },

  // 9 ─ Think first: a short cut ─────────────────────────────────────────────────
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'HelpCircle',
    eyebrow: 'Think first',
    eyebrowFr: 'Réfléchis d’abord',
    eyebrowHe: 'קודם חושבים',
    title: 'A Short Cut',
    titleFr: 'Un raccourci',
    titleHe: 'קיצור דרך',
    ratio: 45,
    // The sum drawn big, the long way under it; nothing crossed out, since the
    // question asks which two numbers can be.
    inlineSvg: PICTURES.SUM_SHORT_CUT,
    check: {
      id: 'chk_short_cut',
      q: 'Which two numbers can you cross out **before** you multiply?',
      qFr: 'Quels deux nombres peux-tu barrer **avant** de multiplier\u00a0?',
      qHe: 'אילו שני מספרים אפשר למחוק **לפני** שכופלים?',
      options: [
        { val: 'A', text: 'The two 2s', textFr: 'Les deux 2', textHe: 'שני ה-2' },
        { val: 'B', text: 'The 3 and the 1', textFr: 'Le 3 et le 1', textHe: 'ה-3 וה-1' },
        { val: 'C', text: 'The 1 and the 2', textFr: 'Le 1 et le 2', textHe: 'ה-1 וה-2' },
      ],
      correct: 'A',
      expEn: 'A top and the bottom of the **other** fraction are both 2. Divide both by 2: each becomes **1**. Then $\\dfrac{1 \\times 1}{3 \\times 1} = \\dfrac{1}{3}$: the same answer, with smaller numbers.',
      expFr: 'Un haut et le bas de l’**autre** fraction valent tous les deux 2. Divise les deux par 2\u00a0: chacun devient **1**. Puis $\\dfrac{1 \\times 1}{3 \\times 1} = \\dfrac{1}{3}$\u00a0: la même réponse, avec de plus petits nombres.',
      expHe: 'מונה אחד והמכנה של השבר **השני** הם שניהם 2. מחלקים את שניהם ב-2: כל אחד הופך ל-**1**. ואז $\\dfrac{1 \\times 1}{3 \\times 1} = \\dfrac{1}{3}$: אותה תשובה, עם מספרים קטנים יותר.',
    },
  },

  // 10 ─ Cross-cancel (write) ─────────────────────────────────────────────────────
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'Scissors',
    eyebrow: 'Key word',
    eyebrowFr: 'Mot clé',
    eyebrowHe: 'מילת מפתח',
    title: 'Cross-Cancel',
    titleFr: 'Simplifier en croix',
    titleHe: 'צמצום בהצלבה',
    ratio: 45,
    inlineSvg: DIAGRAMS.CROSS_RULE,
    content: 'Cancel first, and the numbers stay small.',
    contentFr: 'Simplifie d’abord\u00a0: les nombres restent petits.',
    contentHe: 'מצמצמים קודם, והמספרים נשארים קטנים.',
    notes: [
      {
        tone: 'write',
        text: '**Cross-cancel:** divide a top and a bottom by the same number. Then multiply.',
        textFr: '**Simplifier en croix (cross-cancel)\u00a0:** divise un numérateur et un dénominateur par le même nombre. Puis multiplie.',
        textHe: '**צמצום בהצלבה (cross-cancel):** מחלקים מונה ומכנה באותו מספר. אחר כך כופלים.',
      },
      {
        tone: 'info',
        badge: false,
        text: 'A number ÷ itself = **1**, not 0.',
        textFr: 'Un nombre ÷ lui-même = **1**, pas 0.',
        textHe: 'מספר חלקי עצמו שווה **1**, לא 0.',
      },
    ],
  },

  // 11 ─ Whiteboards → typed: the same number cancels ────────────────────────────
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'Pencil',
    eyebrow: 'Your turn',
    eyebrowFr: 'À toi',
    eyebrowHe: 'תורכם',
    title: 'Cross Out, Then Multiply',
    titleFr: 'Barre, puis multiplie',
    titleHe: 'מחקו, ואז כפלו',
    ratio: 40,
    content: 'Each one has a top and a bottom that are the same.',
    contentFr: 'Chacune a un numérateur et un dénominateur égaux.',
    contentHe: 'בכל אחד יש מונה ומכנה שווים.',
    activity: {
      id: 'act_cross_same',
      type: 'fill',
      prompt: PROMPT,
      promptFr: PROMPT_FR,
      promptHe: PROMPT_HE,
      lines: ['5/6 × 1/5 = [1]/[6]', '2/9 × 9/11 = [2]/[11]', '6/11 × 1/6 = [1]/[11]', '5/8 × 8/9 = [5]/[9]'],
      split: 2,
      explain: '**a** the 5s, **b** the 9s, **c** the 6s, **d** the 8s: each becomes 1.',
      explainFr: '**a** les 5, **b** les 9, **c** les 6, **d** les 8\u00a0: chacun devient 1.',
      explainHe: '**a** ה-5, **b** ה-9, **c** ה-6 ו-**d** ה-8: כל אחד הופך ל-1.',
    },
  },

  // 12 ─ The vote, as a question: can you cancel 6/7 × 2/9? ────────────────────────
  {
    layout: 'split',
    accent: PURPLE,
    icon: 'HelpCircle',
    eyebrow: 'Think first',
    eyebrowFr: 'Réfléchis d’abord',
    eyebrowHe: 'קודם חושבים',
    title: 'Cancel First?',
    titleFr: 'Simplifier d’abord\u00a0?',
    titleHe: 'לצמצם קודם?',
    ratio: 45,
    inlineSvg: PICTURES.SUM_CANCEL_FIRST,
    check: {
      id: 'chk_factor',
      q: 'No top is the same as a bottom. Can you still cancel before you multiply?',
      qFr: 'Aucun haut n’est égal à un bas. Peut-on quand même simplifier avant de multiplier\u00a0?',
      qHe: 'אף מונה לא שווה למכנה. אפשר בכל זאת לצמצם לפני שכופלים?',
      options: [
        { val: 'A', text: 'No', textFr: 'Non', textHe: 'לא' },
        { val: 'B', text: 'Yes: 6 and 9, ÷ 3', textFr: 'Oui\u00a0: 6 et 9, ÷ 3', textHe: 'כן: 6 ו-9, $\\div 3$' },
        { val: 'C', text: 'Yes: 6 and 2, ÷ 2', textFr: 'Oui\u00a0: 6 et 2, ÷ 2', textHe: 'כן: 6 ו-2, $\\div 2$' },
      ],
      correct: 'B',
      expEn: '6 and 9 are both in the 3 times table: 6 → 2 and 9 → 3. $\\dfrac{2}{7} \\times \\dfrac{2}{3} = \\dfrac{4}{21}$. C cancels two **tops**: a top cancels only with a bottom.',
      expFr: '6 et 9 sont tous les deux dans la table de 3\u00a0: 6 → 2 et 9 → 3. $\\dfrac{2}{7} \\times \\dfrac{2}{3} = \\dfrac{4}{21}$. C simplifie deux **hauts**\u00a0: un haut se simplifie seulement avec un bas.',
      expHe: '6 ו-9 נמצאים שניהם בלוח הכפל של 3: 6 הופך ל-2, ו-9 הופך ל-3. $\\dfrac{2}{7} \\times \\dfrac{2}{3} = \\dfrac{4}{21}$. C מצמצם שני **מונים**: מונה מצטמצם רק עם מכנה.',
    },
  },

  // 13 ─ Typed: a common factor ─────────────────────────────────────────────────
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'Divide',
    eyebrow: 'Your turn',
    eyebrowFr: 'À toi',
    eyebrowHe: 'תורכם',
    title: 'Share a Factor',
    titleFr: 'Un facteur commun',
    titleHe: 'גורם משותף',
    ratio: 40,
    content: 'Find a number that goes into a top **and** the bottom across the ×. **b** and **c** have two pairs.',
    contentFr: 'Trouve un nombre qui va dans un haut **et** dans le bas de l’autre côté du ×. **b** et **c** ont deux paires.',
    contentHe: 'מצאו מספר שמחלק מונה **וגם** את המכנה בצד השני של ה-$\\times$. ב-**b** וב-**c** יש שני זוגות.',
    activity: {
      id: 'act_cross_factor',
      type: 'fill',
      prompt: 'Cancel first. Then multiply.',
      promptFr: 'Simplifie d’abord. Puis multiplie.',
      promptHe: 'קודם צמצמו. אחר כך כפלו.',
      lines: [
        { q: '3/10 × 5/7 = [3]/[14]', hint: 'Does 5 go into 10? Divide both by 5.', hintFr: '5 va-t-il dans 10\u00a0? Divise les deux par 5.', hintHe: 'האם 5 מחלק את 10? חלקו את שניהם ב-5.' },
        { q: '8/9 × 3/10 = [4]/[15]', hint: '8 and 10 are both even: ÷ 2. Then 3 and 9: ÷ 3.', hintFr: '8 et 10 sont pairs\u00a0: ÷ 2. Puis 3 et 9\u00a0: ÷ 3.', hintHe: '8 ו-10 זוגיים: חלקו ב-2. אחר כך 3 ו-9: חלקו ב-3.' },
        { q: '4/9 × 3/8 = [1]/[6]', hint: '4 goes into 8. 3 goes into 9.', hintFr: '4 va dans 8. 3 va dans 9.', hintHe: '4 מחלק את 8. 3 מחלק את 9.' },
      ],
      // Two columns (a, b | c): one line shorter, so it fits after Check at 1366×768.
      split: 2,
      explain: '**a** 5 and 10 ÷ 5. **b** 8 and 10 ÷ 2, 3 and 9 ÷ 3. **c** 4 and 8 ÷ 4, 3 and 9 ÷ 3. The long way gives the same: **c** $\\dfrac{12}{72} = \\dfrac{1}{6}$.',
      explainFr: '**a** 5 et 10 ÷ 5. **b** 8 et 10 ÷ 2, 3 et 9 ÷ 3. **c** 4 et 8 ÷ 4, 3 et 9 ÷ 3. La méthode longue donne la même chose\u00a0: **c** $\\dfrac{12}{72} = \\dfrac{1}{6}$.',
      explainHe: 'ב-**a** מחלקים את 5 ואת 10 ב-5. ב-**b** את 8 ואת 10 ב-2, ואת 3 ואת 9 ב-3. ב-**c** את 4 ואת 8 ב-4, ואת 3 ואת 9 ב-3. הדרך הארוכה נותנת אותו דבר: ב-**c** $\\dfrac{12}{72} = \\dfrac{1}{6}$.',
    },
  },

  // 14 ─ The vote, as a question: which is bigger? ───────────────────────────────
  {
    layout: 'split',
    accent: PURPLE,
    icon: 'HelpCircle',
    eyebrow: 'Think first',
    eyebrowFr: 'Réfléchis d’abord',
    eyebrowHe: 'קודם חושבים',
    title: 'Which Is Bigger?',
    titleFr: 'Lequel est le plus grand\u00a0?',
    titleHe: 'מה גדול יותר?',
    ratio: 45,
    content: 'Answer before you work anything out.',
    contentFr: 'Réponds avant de calculer.',
    contentHe: 'ענו לפני שאתם מחשבים.',
    check: {
      id: 'chk_bigger',
      q: 'Which is **bigger**?',
      qFr: 'Lequel est **le plus grand**\u00a0?',
      qHe: 'מה **גדול יותר**?',
      options: [
        { val: 'A', text: `$\\large ${f(5, 6)}$` },
        // Braces keep the product on one line in a narrow button (KaTeX breaks only at the top level).
        { val: 'B', text: `$\\large {${f(5, 6)} \\times ${f(3, 4)}}$` },
        { val: 'C', text: 'The same', textFr: 'Égaux', textHe: 'שווים' },
      ],
      correct: 'A',
      expEn: '$\\dfrac{3}{4}$ of something is **less** than all of it. $\\dfrac{5}{6} \\times \\dfrac{3}{4} = \\dfrac{5}{8}$, and $\\dfrac{5}{8}$ is less than $\\dfrac{5}{6}$.',
      expFr: '$\\dfrac{3}{4}$ de quelque chose, c’est **moins** que le tout. $\\dfrac{5}{6} \\times \\dfrac{3}{4} = \\dfrac{5}{8}$, et $\\dfrac{5}{8}$ est plus petit que $\\dfrac{5}{6}$.',
      expHe: '$\\dfrac{3}{4}$ ממשהו זה **פחות** מכולו. $\\dfrac{5}{6} \\times \\dfrac{3}{4} = \\dfrac{5}{8}$, ו-$\\dfrac{5}{8}$ קטן מ-$\\dfrac{5}{6}$.',
    },
  },

  // 15 ─ Proper fractions (write) ──────────────────────────────────────────────────
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Minimize2',
    eyebrow: 'Key word',
    eyebrowFr: 'Mot clé',
    eyebrowHe: 'מילת מפתח',
    title: 'Proper Fractions',
    titleFr: 'Les fractions propres',
    titleHe: 'שברים אמיתיים',
    ratio: 45,
    inlineSvg: DIAGRAMS.SMALLER,
    content: `$${f(3, 4)}$ of the teal bar is shorter than the bar.`,
    contentFr: `$${f(3, 4)}$ de la barre bleue est plus court que la barre.`,
    contentHe: `$${f(3, 4)}$ מהפס הכחול קצר יותר מהפס כולו.`,
    notes: [
      {
        tone: 'write',
        text: '**Proper fraction:** the top is smaller than the bottom.\n× a proper fraction: the answer gets **smaller**.',
        textFr: '**Fraction propre (proper fraction)\u00a0:** le numérateur est plus petit que le dénominateur.\n× une fraction propre\u00a0: la réponse devient **plus petite**.',
        textHe: '**שבר אמיתי (proper fraction):** המונה קטן מהמכנה.\nכפל בשבר אמיתי: התשובה נעשית **קטנה יותר**.',
      },
    ],
  },

  // 16 ─ The cat's bed: area, typed ─────────────────────────────────────────────────
  {
    layout: 'split',
    accent: GREEN,
    icon: 'Square',
    eyebrow: 'Word problem',
    eyebrowFr: 'Problème',
    eyebrowHe: 'בעיה מילולית',
    title: 'The Cat’s New Bed',
    titleFr: 'Le nouveau lit du chat',
    titleHe: 'המיטה החדשה של החתול',
    ratio: 50,
    image: cat,
    content: `Mr Bowen buys the cat a bed. It is $${f(5, 6)}$ m long and $${f(3, 5)}$ m wide. What is its **area**?`,
    contentFr: `M. Bowen achète un lit pour le chat. Il mesure $${f(5, 6)}$ m de long et $${f(3, 5)}$ m de large. Quelle est son **aire**\u00a0?`,
    contentHe: `מר בואן קונה מיטה לחתול. אורכה $${f(5, 6)}$ מטר ורוחבה $${f(3, 5)}$ מטר. מה **השטח** שלה?`,
    notes: [
      { tone: 'tip', badge: false, text: '**Area** = length × width, in m².', textFr: '**Aire** (area) = longueur × largeur, en m².', textHe: '**שטח** (area) = אורך × רוחב, במ"ר.' },
    ],
    activity: {
      id: 'act_bed',
      type: 'fill',
      prompt: 'In its simplest form. Cancel first if you can.',
      promptFr: 'Sous sa forme la plus simple. Simplifie d’abord si tu peux.',
      promptHe: 'בצורה המצומצמת. צמצמו קודם אם אפשר.',
      lines: [{ q: '5/6 × 3/5 = [1]/[2]', hint: 'The two 5s cancel. Does 3 go into 6?', hintFr: 'Les deux 5 se simplifient. 3 va-t-il dans 6\u00a0?', hintHe: 'שני ה-5 מצטמצמים. האם 3 מחלק את 6?' }],
      explain: 'The 5s cancel, and 3 goes into 6: $\\dfrac{1 \\times 1}{2 \\times 1} = \\dfrac{1}{2}$ m². The long way: $\\dfrac{15}{30} = \\dfrac{1}{2}$. The cat sleeps on the sofa.',
      explainFr: 'Les 5 se simplifient, et 3 va dans 6\u00a0: $\\dfrac{1 \\times 1}{2 \\times 1} = \\dfrac{1}{2}$ m². La méthode longue\u00a0: $\\dfrac{15}{30} = \\dfrac{1}{2}$. Le chat dort sur le canapé.',
      explainHe: 'ה-5 מצטמצמים, ו-3 מחלק את 6: $\\dfrac{1 \\times 1}{2 \\times 1} = \\dfrac{1}{2}$ מ"ר. הדרך הארוכה: $\\dfrac{15}{30} = \\dfrac{1}{2}$. החתול ישן על הספה.',
    },
  },

  // 17 ─ The rest of the pizza, as a question ────────────────────────────────────────
  {
    layout: 'split',
    accent: GREEN,
    icon: 'Circle',
    eyebrow: 'Word problem',
    eyebrowFr: 'Problème',
    eyebrowHe: 'בעיה מילולית',
    title: 'The Rest of the Pizza',
    titleFr: 'Le reste de la pizza',
    titleHe: 'שאר הפיצה',
    ratio: 50,
    image: pizza,
    content: `Mr Bowen eats $${f(1, 3)}$ of a pizza. The cat eats $${f(1, 2)}$ of **the rest**.`,
    contentFr: `M. Bowen mange $${f(1, 3)}$ d’une pizza. Le chat mange $${f(1, 2)}$ du **reste** (the rest).`,
    contentHe: `מר בואן אוכל $${f(1, 3)}$ פיצה. החתול אוכל $${f(1, 2)}$ **מהשאר**.`,
    check: {
      id: 'chk_rest',
      q: 'What fraction of the **whole** pizza does the cat eat?',
      qFr: 'Quelle fraction de **toute** la pizza le chat mange-t-il\u00a0?',
      qHe: 'איזה חלק מ**כל** הפיצה החתול אוכל?',
      options: [
        { val: 'A', text: `$${F(1, 6)}$` },
        { val: 'B', text: `$${F(1, 3)}$` },
        { val: 'C', text: `$${F(1, 2)}$` },
      ],
      correct: 'B',
      expEn: 'The rest is $1 - \\dfrac{1}{3} = \\dfrac{2}{3}$. Then $\\dfrac{1}{2} \\times \\dfrac{2}{3} = \\dfrac{1}{3}$: the 2s cancel. A is half of what Mr Bowen ate. They each get a third: that was the cat’s plan.',
      expFr: 'Le reste, c’est $1 - \\dfrac{1}{3} = \\dfrac{2}{3}$. Puis $\\dfrac{1}{2} \\times \\dfrac{2}{3} = \\dfrac{1}{3}$\u00a0: les 2 se simplifient. A, c’est la moitié de la part de M. Bowen. Chacun a un tiers\u00a0: c’était le plan du chat.',
      expHe: 'השאר הוא $1 - \\dfrac{1}{3} = \\dfrac{2}{3}$. ואז $\\dfrac{1}{2} \\times \\dfrac{2}{3} = \\dfrac{1}{3}$: ה-2 מצטמצמים. A הוא חצי ממה שמר בואן אכל. כל אחד מקבל שליש: זו הייתה התוכנית של החתול.',
    },
  },

  // 18 ─ Before you finish ──────────────────────────────────────────────────────
  {
    layout: 'stack',
    variant: 'checklist',
    accent: TEAL,
    icon: 'ListChecks',
    eyebrow: 'Before you finish',
    eyebrowFr: 'Avant de finir',
    eyebrowHe: 'לפני שמסיימים',
    title: 'Can You Do These?',
    titleFr: 'Sais-tu faire ceci\u00a0?',
    titleHe: 'אתם יודעים לעשות את זה?',
    items: [
      { text: '**Of** means ×: a part of a part.', textFr: '**De** (of) veut dire ×\u00a0: une partie d’une partie.', textHe: '**של** (of) פירושו $\\times$: חלק של חלק.' },
      { text: '**Multiply:** tops × tops, bottoms × bottoms. The answer is the **product**.', textFr: '**Multiplier\u00a0:** hauts × hauts, bas × bas. La réponse est le **produit** (product).', textHe: '**כופלים:** מונה כפול מונה, מכנה כפול מכנה. התשובה היא **המכפלה** (product).' },
      { text: '**Cancel** the answer, or **cross-cancel** before you multiply.', textFr: '**Simplifier** la réponse, ou **simplifier en croix** avant de multiplier.', textHe: '**מצמצמים** את התשובה, או **מצמצמים בהצלבה** לפני שכופלים.' },
      { text: '× a **proper fraction** makes it smaller.', textFr: '× une **fraction propre** rend plus petit.', textHe: 'כפל ב**שבר אמיתי** נותן תשובה קטנה יותר.' },
      { text: '**The rest** = what is left. **Not** = 1 − the fraction.', textFr: '**The rest** (le reste) = ce qui reste. **Not** (pas) = 1 − la fraction.', textHe: '**The rest** (השאר) = מה שנשאר. **Not** (לא) = $1$ פחות השבר.' },
    ],
    notes: [
      { tone: 'homework', text: 'The two traps: adding the bottoms, and writing 0 for a crossed-out number. It is **1**.', textFr: 'Les deux pièges\u00a0: additionner les bas, et écrire 0 pour un nombre barré. C’est **1**.', textHe: 'שתי המלכודות: לחבר את המכנים, ולכתוב 0 במקום מספר שנמחק. זה **1**.' },
    ],
  },

  // 19 ─ Done ────────────────────────────────────────────────────────────────
  {
    layout: 'hero',
    color: TEAL,
    icon: 'CheckCircle2',
    title: 'Lesson Complete!',
    titleFr: 'Leçon terminée\u00a0!',
    titleHe: 'השיעור הסתיים!',
    subtitle: 'Now practise: **Cross-cancel**, then **Multiply**. Then the quiz.',
    subtitleFr: 'Maintenant, entraîne-toi\u00a0: **Simplifier en croix**, puis **Multiplier**. Ensuite le quiz.',
    subtitleHe: 'עכשיו תרגלו: **צמצום בהצלבה**, ואחר כך **כפל שברים**. אחר כך הבוחן.',
  },
];

// Number the "Write this down" boxes and put the counts on the title slide (as 7.1 and 7.2).
export function numbered(deck) {
  const writes = deck.flatMap((s) => [...(s.notes || []), ...(Array.isArray(s.columns) ? s.columns : []).flatMap((c) => c.notes || [])])
    .filter((n) => n.tone === 'write');
  writes.forEach((n, i) => {
    n.badge = `Write this down · ${i + 1} of ${writes.length}`;
    n.badgeFr = `Écris ceci · ${i + 1} sur ${writes.length}`;
    n.badgeHe = `העתיקו למחברת · ${i + 1} מתוך ${writes.length}`;
  });
  const questions = deck.filter((s) => s.check || s.activity).length;
  deck[0].chips = [
    { icon: 'Pencil', text: `${writes.length} things to write down`, textFr: `${writes.length} choses à écrire`, textHe: `${writes.length} דברים להעתיק` },
    { icon: 'HelpCircle', text: `${questions} questions to answer`, textFr: `${questions} questions`, textHe: `${questions} שאלות לענות עליהן` },
  ];
  return deck;
}

export const notes = numbered(slides);
