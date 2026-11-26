// content/y7-math/U07_2a/slides.js
// Year 7 Mathematics · 7.2 Part 1, Adding fractions. One 50-minute period,
// Thursday 26 November 2026, the day before 7.2 Part 2 (Adding Mixed Numbers,
// U07_2). Mr Bowen, 25 November: "just on adding fractions … review adding
// fractions just to make sure that we're going over the fundamentals." It uses
// 7.1 Part 1 (numerator, denominator, equivalent fractions, improper fractions
// and mixed numbers), 1.3 (the LCM) and 1.4 (the HCF). Source: Workbook Unit 7
// (pp. 80–87) and the Teacher Resource's 7.1 and 7.2 ideas; there is no
// Learner's Book for this unit. Every number is new: none is in 7.2 Part 2,
// Exercises 7.1–7.2 or Homework 14. No homework slide.
//
// ENGLISH, FRENCH AND HEBREW (Hebrew added 26 November for Mr Bowen's Hebrew-
// speaking students, as in 7.2 Part 2). Every string has an …Fr and an …He twin
// and no …Vn twin; the diagrams stay in English. Hebrew is right to left and its
// maths stays left to right (the player does both). Hebrew conventions: the
// plural imperative throughout (כתבו, חברו); Mr Bowen = מר בואן; HCF = ממג"ב
// and LCM = כמק"ב, with the English beside them in the written panels; the
// English words a slide teaches stay beside the Hebrew, as in the French. An
// answer line joins its parts with ו- rather than a comma, so a line that ends
// in maths after a Latin letter is not reordered. The two votes (8, 13) set
// `vote: true`, so A stays on the left in Hebrew. No Hebrew speaker has checked
// the Hebrew yet.
//
// THE ARC (the shape of Coffee, Carbon and Stars, 3.4 Tides, 5.2, 7.1, 7.2):
//   Count       3/8 + 2/8 of a pizza (a guess, kept for later). Count the
//               Pieces: say it, put the slices together, count, name the piece.
//               5/8, not 5/16. "Eighths" names the piece the way "apples"
//               does. Same denominator; whiteboards, said in English.
//   Finish      A vote (8/12 with the smallest numbers: 4/6 or 2/3). Simplest
//               form by the HCF. Six fifths = 1 1/5 (7.1's divide). Whiteboards.
//   Match       What happens next? Mr Bowen tests two pizza shops for Friday's
//               party. A vote (1/4 + 1/8: 2/12 or 3/8). Common denominator.
//               Thirds and quarters: what piece fits both? Find the Bottom (the
//               times tables meet at the LCM). The method; whiteboards. More
//               Than 1?, standing. Draw 1/2 + 1/6. Three deadpan word problems:
//               coffee, petrol for one bánh mì, and more pizza testing ("The
//               party is tomorrow", where 7.2 Part 2 starts).
//
// The goals slide (2) and the checklist (24) say the same three things; the
// starter comes back on slide 4 and the pizza test on slides 13 and 23.
//
// COPY-DOWN: 4 written panels — same denominator (6), simplest form (9),
// common denominator (14), different denominators (17) — and 1 drawing:
// 1/2 + 1/6 on bars (20). Each panel is the fact only; a line under it is read,
// not copied.
//
// WRITING RULE (the 2.5 density): one hook line, short sentences, and the body
// never repeats the write note, a label or the caption.
import { DIAGRAMS } from './diagrams.js'
import { CountPieces } from './count.jsx'
import { PizzaTest } from './story.jsx'
import { FindBottom } from './bottom.jsx'
import { MoreThanOne } from './game.jsx'
import coffee from './images/coffee.jpg'
import banhmi from './images/banhmi.jpg'

const TEAL = '#0087a8'
const PURPLE = '#5c2483'
const ORANGE = '#c25e12'
const GREEN = '#4a8b23'
const BLUE = '#1a5fa8'

export const slides = [
  // ════════════════════════════════════════════════════════════════════════
  // COUNT THE PIECES — the same denominator
  // ════════════════════════════════════════════════════════════════════════

  // 1. Hero + starter: lunch and dinner
  {
    layout: 'hero',
    color: PURPLE,
    icon: 'Plus',
    brand: 'Year 7 Mathematics',
    brandFr: 'Maths 7e année',
    brandHe: 'מתמטיקה · Year 7',
    eyebrow: 'Unit 7 · 7.2 · Part 1',
    eyebrowFr: 'Unité 7 · 7.2 · Partie 1',
    eyebrowHe: 'יחידה 7 · 7.2 · חלק 1',
    date: '26 Nov 2026',
    dateHe: '26 בנובמבר 2026',
    title: 'Adding Fractions',
    titleFr: 'Additionner des fractions',
    titleHe: 'חיבור שברים',
    card: {
      icon: 'Pencil',
      badge: 'Starter',
      badgeFr: 'Pour commencer',
      badgeHe: 'משימת פתיחה',
      text: 'Mr Bowen eats $\\frac{3}{8}$ of a pizza for lunch and $\\frac{2}{8}$ for dinner. How much of the pizza is that? **Guess** and write it down.',
      textFr: 'M. Bowen mange $\\frac{3}{8}$ d’une pizza au déjeuner et $\\frac{2}{8}$ au dîner. Combien de pizza en tout\u00a0? **Devine** et écris-le.',
      textHe: 'מר בואן אוכל $\\frac{3}{8}$ פיצה לארוחת צהריים ו-$\\frac{2}{8}$ לארוחת ערב. כמה פיצה זה? **נחשו** וכתבו את הניחוש.',
    },
  },

  // 2. Today's goals (the checklist on slide 24 ticks off the same three)
  {
    layout: 'compare',
    accent: TEAL,
    icon: 'Target',
    eyebrow: 'Today',
    eyebrowFr: 'Aujourd’hui',
    eyebrowHe: 'היום',
    title: 'Today You Will…',
    titleFr: 'Aujourd’hui, tu vas…',
    titleHe: 'היום תלמדו…',
    text: 'Add two fractions. Then finish the answer.',
    textFr: 'Additionner deux fractions. Puis finir la réponse.',
    textHe: 'לחבר שני שברים. ואז לסיים את התשובה.',
    columns: [
      {
        heading: 'Count the pieces',
        headingFr: 'Compter les parts',
        headingHe: 'ספרו את החתיכות',
        accent: TEAL,
        icon: 'Grid3x3',
        inlineSvg: DIAGRAMS.PIC_COUNT,
        caption: 'Add fractions with the same bottom.',
        captionFr: 'Additionner, même dénominateur.',
        captionHe: 'חברו שברים עם אותו מכנה.',
      },
      {
        heading: 'Finish it',
        headingFr: 'Finir',
        headingHe: 'סיימו את התשובה',
        accent: ORANGE,
        icon: 'Divide',
        inlineSvg: DIAGRAMS.PIC_FINISH,
        caption: 'Write the answer the simplest way.',
        captionFr: 'Écrire la réponse au plus simple.',
        captionHe: 'כתבו את התשובה בצורה המצומצמת.',
      },
      {
        heading: 'Make them match',
        headingFr: 'Mêmes parts',
        headingHe: 'חתיכות באותו גודל',
        accent: BLUE,
        icon: 'Equal',
        inlineSvg: DIAGRAMS.PIC_MATCH,
        caption: 'Add fractions with different bottoms.',
        captionFr: 'Additionner, dénominateurs différents.',
        captionHe: 'חברו שברים עם מכנים שונים.',
      },
    ],
  },

  // 3. The stepper: say each move first
  {
    layout: 'showcase',
    accent: TEAL,
    icon: 'Grid3x3',
    eyebrow: 'Say it first',
    eyebrowFr: 'Dis-le d’abord',
    eyebrowHe: 'אמרו קודם',
    title: 'Count the Pieces',
    titleFr: 'Compte les parts',
    titleHe: 'ספרו את החתיכות',
    widget: CountPieces,
    caption: 'Before each press, say the next step out loud.',
    captionFr: 'Avant chaque clic, dis l’étape suivante à voix haute.',
    captionHe: 'לפני כל לחיצה, אמרו בקול את הצעד הבא.',
  },

  // 4. Back to the starter: 5/8 or 5/16, on the real pizza
  {
    layout: 'split',
    accent: PURPLE,
    icon: 'Target',
    eyebrow: 'Back to the starter',
    eyebrowFr: 'Retour au début',
    eyebrowHe: 'חזרה לפתיחה',
    title: 'Lunch and Dinner',
    titleFr: 'Déjeuner et dîner',
    titleHe: 'ארוחת צהריים וארוחת ערב',
    ratio: 45,
    inlineSvg: DIAGRAMS.STARTER,
    content: 'Look at your guess. Which answer **can** be right?',
    contentFr: 'Regarde ta réponse. Laquelle **peut** être juste\u00a0?',
    contentHe: 'הסתכלו על הניחוש שלכם. איזו תשובה **יכולה** להיות נכונה?',
    reveal: {
      label: 'Answer',
      labelFr: 'Réponse',
      labelHe: 'תשובה',
      answer: '$\\dfrac{5}{8}$: 3 eighths + 2 eighths = 5 eighths.\n$\\dfrac{5}{16}$ is **less** than his lunch!',
      answerFr: '$\\dfrac{5}{8}$\u00a0: 3 huitièmes + 2 huitièmes = 5 huitièmes.\n$\\dfrac{5}{16}$, c’est **moins** que son déjeuner\u00a0!',
      answerHe: '$\\dfrac{5}{8}$: 3 שמיניות + 2 שמיניות = 5 שמיניות.\n$\\dfrac{5}{16}$ זה **פחות** מארוחת הצהריים שלו!',
    },
  },

  // 5. English check: "eighths" names the piece, like "apples"
  {
    layout: 'showcase',
    accent: PURPLE,
    icon: 'MessageSquare',
    eyebrow: 'English check',
    eyebrowFr: 'Point d’anglais',
    eyebrowHe: 'רגע של אנגלית',
    title: 'Eighths Is a Name',
    titleFr: 'Eighths, c’est un nom',
    titleHe: 'Eighths הוא שם',
    inlineSvg: DIAGRAMS.APPLES,
    caption: 'The **numerator** counts. The **denominator** names the piece, like **apples**.',
    captionFr: 'Le **numérateur** compte. Le **dénominateur** nomme la part, comme **apples** (pommes). **Eighths** = huitièmes.',
    captionHe: '**המונה** סופר. **המכנה** נותן שם לחתיכה, כמו **apples** (תפוחים). **Eighths** = שמיניות.',
  },

  // 6. The same denominator (write)
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Grid3x3',
    eyebrow: 'The method',
    eyebrowFr: 'La méthode',
    eyebrowHe: 'השיטה',
    title: 'The Same Denominator',
    titleFr: 'Le même dénominateur',
    titleHe: 'אותו מכנה',
    ratio: 45,
    inlineSvg: DIAGRAMS.SAME_DEN,
    content: 'The pieces are the same size, so just count them.',
    contentFr: 'Les parts ont la même taille\u00a0: il suffit de les compter.',
    contentHe: 'החתיכות באותו גודל, אז פשוט ספרו אותן.',
    notes: [
      {
        tone: 'write',
        text: '**Same denominator:** add the numerators. The denominator stays the same.',
        textFr: '**Même dénominateur (same denominator)\u00a0:** ajoute les numérateurs. Le dénominateur ne change pas.',
        textHe: '**אותו מכנה (same denominator):** חברו את המונים. המכנה נשאר אותו דבר.',
      },
      {
        tone: 'info',
        badge: false,
        text: 'Never add the denominators: the pieces do not get smaller.',
        textFr: 'N’ajoute jamais les dénominateurs\u00a0: les parts ne rapetissent pas.',
        textHe: 'אף פעם אל תחברו את המכנים: החתיכות לא נעשות קטנות יותר.',
      },
    ],
  },

  // 7. Whiteboards: add, then say it in English
  {
    layout: 'split',
    accent: GREEN,
    icon: 'PenLine',
    eyebrow: 'Whiteboards',
    eyebrowFr: 'Ardoises',
    eyebrowHe: 'לוחות מחיקים',
    title: 'Add and Say It',
    titleFr: 'Additionne et dis-le',
    titleHe: 'חברו ואמרו',
    ratio: 40,
    inlineSvg: DIAGRAMS.SUMS_SAME,
    content: 'Add. Then **say** each answer in English.',
    contentFr: 'Additionne. Puis **dis** chaque réponse en anglais.',
    contentHe: 'חברו. אחר כך **אמרו** כל תשובה באנגלית.',
    reveal: {
      label: 'Check your answers',
      labelFr: 'Vérifie tes réponses',
      labelHe: 'בדקו את התשובות',
      answer: '**a** $\\dfrac{4}{5}$ four fifths\n**b** $\\dfrac{8}{9}$ eight ninths\n**c** $\\dfrac{9}{10}$ nine tenths\n**d** $\\dfrac{10}{11}$ ten elevenths',
      answerFr: '**a** $\\dfrac{4}{5}$ four fifths\n**b** $\\dfrac{8}{9}$ eight ninths\n**c** $\\dfrac{9}{10}$ nine tenths\n**d** $\\dfrac{10}{11}$ ten elevenths',
      answerHe: '**a** $\\dfrac{4}{5}$ four fifths\n**b** $\\dfrac{8}{9}$ eight ninths\n**c** $\\dfrac{9}{10}$ nine tenths\n**d** $\\dfrac{10}{11}$ ten elevenths',
    },
  },

  // ════════════════════════════════════════════════════════════════════════
  // FINISH IT — the simplest form, and more than 1
  // ════════════════════════════════════════════════════════════════════════

  // 8. Vote: 8/12 with the smallest numbers
  {
    layout: 'compare',
    accent: PURPLE,
    icon: 'Hand',
    vote: true,
    eyebrow: 'Vote with one hand',
    eyebrowFr: 'Vote avec une main',
    eyebrowHe: 'הצביעו ביד אחת',
    title: 'The Smallest Numbers',
    titleFr: 'Les plus petits nombres',
    titleHe: 'המספרים הכי קטנים',
    text: '$\\dfrac{7}{12} + \\dfrac{1}{12} = \\dfrac{8}{12}$. Write it with the **smallest** numbers.',
    textFr: '$\\dfrac{7}{12} + \\dfrac{1}{12} = \\dfrac{8}{12}$. Écris-le avec les **plus petits** nombres.',
    textHe: '$\\dfrac{7}{12} + \\dfrac{1}{12} = \\dfrac{8}{12}$. כתבו את זה עם המספרים **הכי קטנים**.',
    columns: [
      { heading: 'A · left hand up', headingFr: 'A · main gauche levée', headingHe: 'A · יד שמאל למעלה', accent: BLUE, icon: 'Hand', inlineSvg: DIAGRAMS.ANS_46 },
      { heading: 'B · right hand up', headingFr: 'B · main droite levée', headingHe: 'B · יד ימין למעלה', accent: ORANGE, icon: 'Hand', inlineSvg: DIAGRAMS.ANS_23 },
    ],
  },

  // 9. Answer B: simplest form by the HCF (write)
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Divide',
    eyebrow: 'Answer: B',
    eyebrowFr: 'Réponse\u00a0: B',
    eyebrowHe: 'תשובה: B',
    title: 'Divide by the HCF',
    titleFr: 'Divise par le PGCD',
    titleHe: 'חלקו בממג"ב',
    ratio: 45,
    inlineSvg: DIAGRAMS.SIMPLEST,
    content: '**A** is the same amount, but not finished.',
    contentFr: '**A** est la même quantité, mais pas finie.',
    contentHe: 'תשובה **A** היא אותה כמות, אבל היא עוד לא גמורה.',
    notes: [
      {
        tone: 'write',
        text: '**Simplest form:** divide the numerator and the denominator by their **HCF**.',
        textFr: '**Forme la plus simple (simplest form)\u00a0:** divise le numérateur et le dénominateur par leur **PGCD** (HCF).',
        textHe: '**הצורה המצומצמת (simplest form):** חלקו את המונה ואת המכנה ב**ממג"ב** שלהם (HCF).',
      },
      {
        tone: 'info',
        badge: false,
        text: 'The HCF of 8 and 12 is 4: $\\dfrac{8 ÷ 4}{12 ÷ 4} = \\dfrac{2}{3}$',
        textFr: 'Le PGCD de 8 et 12 est 4\u00a0: $\\dfrac{8 ÷ 4}{12 ÷ 4} = \\dfrac{2}{3}$',
        textHe: 'הממג"ב של 8 ו-12 הוא 4: $\\dfrac{8 ÷ 4}{12 ÷ 4} = \\dfrac{2}{3}$',
      },
    ],
  },

  // 10. More than 1: six fifths
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'Circle',
    eyebrow: 'More than 1',
    eyebrowFr: 'Plus de 1',
    eyebrowHe: 'יותר מ-1',
    title: 'Six Fifths',
    titleFr: 'Six cinquièmes',
    titleHe: 'שש חמישיות',
    ratio: 45,
    inlineSvg: DIAGRAMS.SIX_FIFTHS,
    content: 'One pizza has only **5** fifths. Write the answer as a **mixed number**.',
    contentFr: 'Une pizza n’a que **5** cinquièmes. Écris la réponse en **nombre mixte**.',
    contentHe: 'בפיצה אחת יש רק **5** חמישיות. כתבו את התשובה **כמספר מעורב**.',
    notes: [
      {
        tone: 'info',
        badge: 'From 7.1',
        badgeFr: 'Vu en 7.1',
        badgeHe: 'למדנו ב-7.1',
        text: '**Improper → mixed:** divide. $6 ÷ 5 = 1$ remainder $1$, so $\\dfrac{6}{5} = 1\\dfrac{1}{5}$',
        textFr: '**Impropre → mixte\u00a0:** divise. $6 ÷ 5 = 1$ reste $1$, donc $\\dfrac{6}{5} = 1\\dfrac{1}{5}$',
        textHe: '**שבר מדומה ← מספר מעורב:** חלקו. $6 ÷ 5 = 1$ שארית $1$, אז $\\dfrac{6}{5} = 1\\dfrac{1}{5}$',
      },
    ],
  },

  // 11. Whiteboards: simplify, or a mixed number (d is both)
  {
    layout: 'split',
    accent: GREEN,
    icon: 'CheckCircle2',
    eyebrow: 'Whiteboards',
    eyebrowFr: 'Ardoises',
    eyebrowHe: 'לוחות מחיקים',
    title: 'Finish Them',
    titleFr: 'Finis-les',
    titleHe: 'סיימו את התרגילים',
    ratio: 40,
    inlineSvg: DIAGRAMS.SUMS_FINISH,
    content: 'Write each answer in its **simplest form**, or as a **mixed number**.',
    contentFr: 'Écris chaque réponse sous sa **forme la plus simple**, ou en **nombre mixte**.',
    contentHe: 'כתבו כל תשובה **בצורה המצומצמת**, או **כמספר מעורב**.',
    reveal: {
      label: 'Check your answers',
      labelFr: 'Vérifie tes réponses',
      labelHe: 'בדקו את התשובות',
      answer: '**a** $\\dfrac{2}{6} = \\dfrac{1}{3}$, **b** $\\dfrac{10}{12} = \\dfrac{5}{6}$\n**c** $\\dfrac{11}{9} = 1\\dfrac{2}{9}$, **d** $\\dfrac{18}{12} = 1\\dfrac{6}{12} = 1\\dfrac{1}{2}$',
      answerFr: '**a** $\\dfrac{2}{6} = \\dfrac{1}{3}$, **b** $\\dfrac{10}{12} = \\dfrac{5}{6}$\n**c** $\\dfrac{11}{9} = 1\\dfrac{2}{9}$, **d** $\\dfrac{18}{12} = 1\\dfrac{6}{12} = 1\\dfrac{1}{2}$',
      answerHe: '**a** $\\dfrac{2}{6} = \\dfrac{1}{3}$ ו-**b** $\\dfrac{10}{12} = \\dfrac{5}{6}$\n**c** $\\dfrac{11}{9} = 1\\dfrac{2}{9}$ ו-**d** $\\dfrac{18}{12} = 1\\dfrac{6}{12} = 1\\dfrac{1}{2}$',
    },
  },

  // ════════════════════════════════════════════════════════════════════════
  // MAKE THEM MATCH — different denominators
  // ════════════════════════════════════════════════════════════════════════

  // 12. What happens next? Mr Bowen's pizza test, one panel per press (deadpan)
  {
    layout: 'showcase',
    accent: BLUE,
    icon: 'Sparkles',
    eyebrow: 'What happens next?',
    eyebrowFr: 'Que se passe-t-il ensuite\u00a0?',
    eyebrowHe: 'מה יקרה אחר כך?',
    title: 'Mr Bowen’s Pizza Test',
    titleFr: 'Le test de pizza de M. Bowen',
    titleHe: 'מבחן הפיצה של מר בואן',
    widget: PizzaTest,
    caption: 'Before each step, **predict**: what happens next?',
    captionFr: 'Avant chaque étape, **prédis**\u00a0: que se passe-t-il ensuite\u00a0?',
    captionHe: 'לפני כל שלב, **נחשו מראש**: מה יקרה אחר כך?',
  },

  // 13. Vote: 1/4 + 1/8
  {
    layout: 'compare',
    accent: PURPLE,
    icon: 'Hand',
    vote: true,
    eyebrow: 'Vote with one hand',
    eyebrowFr: 'Vote avec une main',
    eyebrowHe: 'הצביעו ביד אחת',
    title: 'A Quarter and an Eighth',
    titleFr: 'Un quart et un huitième',
    titleHe: 'רבע ושמינית',
    text: 'Add: $\\dfrac{1}{4} + \\dfrac{1}{8}$',
    textFr: 'Calcule\u00a0: $\\dfrac{1}{4} + \\dfrac{1}{8}$',
    textHe: 'חברו: $\\dfrac{1}{4} + \\dfrac{1}{8}$',
    columns: [
      { heading: 'A · left hand up', headingFr: 'A · main gauche levée', headingHe: 'A · יד שמאל למעלה', accent: BLUE, icon: 'Hand', inlineSvg: DIAGRAMS.ANS_212 },
      { heading: 'B · right hand up', headingFr: 'B · main droite levée', headingHe: 'B · יד ימין למעלה', accent: ORANGE, icon: 'Hand', inlineSvg: DIAGRAMS.ANS_38 },
    ],
  },

  // 14. Answer B, on bars: a common denominator (write)
  {
    layout: 'split',
    accent: BLUE,
    icon: 'Equal',
    eyebrow: 'Answer: B',
    eyebrowFr: 'Réponse\u00a0: B',
    eyebrowHe: 'תשובה: B',
    title: 'Common Denominator',
    titleFr: 'Dénominateur commun',
    titleHe: 'מכנה משותף',
    ratio: 45,
    inlineSvg: DIAGRAMS.QUARTER_EIGHTH,
    content: '**A** added the bottoms. Cut the big slice first.',
    contentFr: '**A** a ajouté les dénominateurs. Coupe d’abord la grande part.',
    contentHe: 'בתשובה **A** חיברו את המכנים. קודם חתכו את החתיכה הגדולה.',
    notes: [
      {
        tone: 'write',
        text: '**Common denominator:** the same denominator for both fractions. It is in **both** times tables.',
        textFr: '**Dénominateur commun (common denominator)\u00a0:** le même dénominateur pour les deux fractions. Il est dans les **deux** tables de multiplication.',
        textHe: '**מכנה משותף (common denominator):** אותו מכנה לשני השברים. הוא נמצא בכפולות של **שני** המכנים.',
      },
      {
        tone: 'info',
        badge: false,
        text: 'Change a fraction with **equivalent fractions** (7.1): multiply the top and the bottom.',
        textFr: 'On change une fraction avec les **fractions équivalentes** (7.1)\u00a0: multiplie le haut et le bas.',
        textHe: 'משנים שבר בעזרת **שברים שקולים** (7.1): כפלו את המונה ואת המכנה.',
      },
    ],
  },

  // 15. Ask before you tell: thirds and quarters (no numbers)
  {
    layout: 'split',
    accent: PURPLE,
    icon: 'Users',
    eyebrow: 'Pairs · think first',
    eyebrowFr: 'À deux · réfléchis',
    eyebrowHe: 'בזוגות · חשבו קודם',
    title: 'Thirds and Quarters',
    titleFr: 'Tiers et quarts',
    titleHe: 'שלישים ורבעים',
    ratio: 45,
    inlineSvg: DIAGRAMS.THIRDS_QUARTERS,
    content: 'Mr Bowen wants to add **a third** and **a quarter**.\n\nWhat size pieces can he cut **both** into?',
    contentFr: 'M. Bowen veut ajouter **un tiers** et **un quart**.\n\nEn quelles parts peut-il couper les **deux**\u00a0?',
    contentHe: 'מר בואן רוצה לחבר **שליש** ו**רבע**.\n\nלחתיכות באיזה גודל הוא יכול לחתוך את **שניהם**?',
  },

  // 16. The model: the times tables meet at the LCM
  {
    layout: 'showcase',
    accent: BLUE,
    icon: 'Grid3x3',
    eyebrow: 'Say it first',
    eyebrowFr: 'Dis-le d’abord',
    eyebrowHe: 'אמרו קודם',
    title: 'Find the Bottom',
    titleFr: 'Trouve le dénominateur',
    titleHe: 'מצאו את המכנה',
    widget: FindBottom,
    caption: 'Before each press, say the next multiple. Where do the two tables **meet**?',
    captionFr: 'Avant chaque clic, dis le multiple suivant. Où les deux tables se **rejoignent**-elles\u00a0?',
    captionHe: 'לפני כל לחיצה, אמרו את הכפולה הבאה. איפה שתי השורות **נפגשות**?',
  },

  // 17. Different denominators: the method (write)
  {
    layout: 'split',
    accent: BLUE,
    icon: 'ListOrdered',
    eyebrow: 'The method',
    eyebrowFr: 'La méthode',
    eyebrowHe: 'השיטה',
    title: 'Adding With the LCM',
    titleFr: 'Additionner avec le PPCM',
    titleHe: 'חיבור בעזרת הכמק"ב',
    ratio: 45,
    inlineSvg: DIAGRAMS.DIFF_METHOD,
    content: 'The **LCM** keeps the numbers small (1.3).',
    contentFr: 'Le **PPCM** (LCM) garde les nombres petits (1.3).',
    contentHe: '**הכמק"ב** (LCM) שומר על מספרים קטנים (1.3).',
    notes: [
      {
        tone: 'write',
        text: '**Different denominators:**\n1 Find the **LCM** of the denominators.\n2 Change both fractions to that denominator.\n3 Add the numerators.',
        textFr: '**Dénominateurs différents (different denominators)\u00a0:**\n1 Trouve le **PPCM** (LCM) des dénominateurs.\n2 Change les deux fractions avec ce dénominateur.\n3 Ajoute les numérateurs.',
        textHe: '**מכנים שונים (different denominators):**\n1 מצאו את **הכמק"ב** (LCM) של המכנים.\n2 הביאו את שני השברים למכנה הזה.\n3 חברו את המונים.',
      },
    ],
  },

  // 18. Whiteboards: one changes (a, b), both change (c, d)
  {
    layout: 'split',
    accent: GREEN,
    icon: 'CheckCircle2',
    eyebrow: 'Whiteboards',
    eyebrowFr: 'Ardoises',
    eyebrowHe: 'לוחות מחיקים',
    title: 'Change, Then Add',
    titleFr: 'Change, puis additionne',
    titleHe: 'שנו, ואז חברו',
    ratio: 40,
    inlineSvg: DIAGRAMS.SUMS_DIFF,
    content: '**a** and **b**: change **one** fraction.\n\n**c** and **d**: change **both**.',
    contentFr: '**a** et **b**\u00a0: change **une** fraction.\n\n**c** et **d**\u00a0: change les **deux**.',
    contentHe: '**a** ו-**b**: שנו שבר **אחד**.\n\n**c** ו-**d**: שנו את **שניהם**.',
    reveal: {
      label: 'Check your answers',
      labelFr: 'Vérifie tes réponses',
      labelHe: 'בדקו את התשובות',
      answer: '**a** $\\dfrac{5}{9}$, **b** $\\dfrac{5}{10} = \\dfrac{1}{2}$\n**c** $\\dfrac{11}{12}$, **d** $\\dfrac{19}{12} = 1\\dfrac{7}{12}$',
      answerFr: '**a** $\\dfrac{5}{9}$, **b** $\\dfrac{5}{10} = \\dfrac{1}{2}$\n**c** $\\dfrac{11}{12}$, **d** $\\dfrac{19}{12} = 1\\dfrac{7}{12}$',
      answerHe: '**a** $\\dfrac{5}{9}$ ו-**b** $\\dfrac{5}{10} = \\dfrac{1}{2}$\n**c** $\\dfrac{11}{12}$ ו-**d** $\\dfrac{19}{12} = 1\\dfrac{7}{12}$',
    },
  },

  // 19. More Than 1? The whole class, standing
  {
    layout: 'showcase',
    accent: GREEN,
    icon: 'Trophy',
    eyebrow: 'A game · everyone stands',
    eyebrowFr: 'Un jeu · tout le monde debout',
    eyebrowHe: 'משחק · כולם עומדים',
    title: 'More Than 1?',
    titleFr: 'Plus de 1\u00a0?',
    titleHe: 'יותר מ-1?',
    widget: MoreThanOne,
    caption: '**Arms up:** more than 1. **Arms down:** less than 1. The last ones standing win a prize ticket!',
    captionFr: '**Bras en haut\u00a0:** plus de 1. **Bras en bas\u00a0:** moins de 1. Les derniers debout gagnent un ticket\u00a0!',
    captionHe: '**ידיים למעלה:** יותר מ-1. **ידיים למטה:** פחות מ-1. האחרונים שנשארים לעמוד זוכים בכרטיס פרס!',
  },

  // 20. Put it together: draw 1/2 + 1/6 on bars
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'Pencil',
    eyebrow: 'Put it together · draw this',
    eyebrowFr: 'En résumé · à dessiner',
    eyebrowHe: 'מסכמים · ציירו',
    title: 'A Half and a Sixth',
    titleFr: 'Un demi et un sixième',
    titleHe: 'חצי ושישית',
    ratio: 40,
    inlineSvg: DIAGRAMS.DRAW_THIS,
    drawThis: true,
    content: 'Copy all three bars and the fractions beside them.',
    contentFr: 'Recopie les trois barres et les fractions à côté.',
    contentHe: 'העתיקו את שלושת המלבנים ואת השברים שלידם.',
  },

  // ════════════════════════════════════════════════════════════════════════
  // WORD PROBLEMS — deadpan, and each one sillier
  // ════════════════════════════════════════════════════════════════════════

  // 21. Coffee: one denominator changes, then the simplest form
  {
    layout: 'split',
    accent: GREEN,
    icon: 'Coffee',
    eyebrow: 'Word problem',
    eyebrowFr: 'Problème',
    eyebrowHe: 'בעיה מילולית',
    title: 'Mr Bowen’s Coffee',
    titleFr: 'Le café de M. Bowen',
    titleHe: 'הקפה של מר בואן',
    ratio: 50,
    image: coffee,
    content: 'Mr Bowen drinks $\\dfrac{3}{10}$ of a litre of cà phê sữa đá in the morning and $\\dfrac{1}{2}$ a litre after lunch.\n\nHow much coffee is that? Write it in its **simplest form**.',
    contentFr: 'M. Bowen boit $\\dfrac{3}{10}$ de litre de cà phê sữa đá le matin et $\\dfrac{1}{2}$ litre après le déjeuner.\n\nCombien de café en tout\u00a0? Écris-le sous sa **forme la plus simple**.',
    contentHe: 'מר בואן שותה $\\dfrac{3}{10}$ ליטר cà phê sữa đá בבוקר ו-$\\dfrac{1}{2}$ ליטר אחרי ארוחת הצהריים.\n\nכמה קפה זה? כתבו את התשובה **בצורה המצומצמת**.',
    reveal: {
      label: 'Check your answer',
      labelFr: 'Vérifie ta réponse',
      labelHe: 'בדקו את התשובה',
      answer: '$\\dfrac{3}{10} + \\dfrac{5}{10} = \\dfrac{8}{10} = \\dfrac{4}{5}$ of a litre.\n\nHe is very awake.',
      answerFr: '$\\dfrac{3}{10} + \\dfrac{5}{10} = \\dfrac{8}{10} = \\dfrac{4}{5}$ de litre.\n\nIl est très réveillé.',
      answerHe: '$\\dfrac{3}{10} + \\dfrac{5}{10} = \\dfrac{8}{10} = \\dfrac{4}{5}$ ליטר.\n\nהוא ער מאוד.',
    },
  },

  // 22. Petrol for one bánh mì: both denominators change
  {
    layout: 'split',
    accent: GREEN,
    icon: 'Gauge',
    eyebrow: 'Word problem',
    eyebrowFr: 'Problème',
    eyebrowHe: 'בעיה מילולית',
    title: 'One Bánh Mì',
    titleFr: 'Un seul bánh mì',
    titleHe: 'bánh mì אחד',
    ratio: 50,
    image: banhmi,
    content: 'Mr Bowen rides his motorbike across Hội An for **one** bánh mì. The ride there uses $\\dfrac{1}{4}$ of a tank of petrol. The ride home uses $\\dfrac{1}{6}$.\n\nHow much petrol is that?',
    contentFr: 'M. Bowen traverse Hội An à moto pour **un seul** bánh mì. L’aller utilise $\\dfrac{1}{4}$ d’un réservoir d’essence. Le retour utilise $\\dfrac{1}{6}$.\n\nCombien d’essence en tout\u00a0?',
    contentHe: 'מר בואן חוצה את Hội An באופנוע בשביל bánh mì **אחד**. הנסיעה לשם צורכת $\\dfrac{1}{4}$ ממיכל הדלק. הנסיעה הביתה צורכת $\\dfrac{1}{6}$.\n\nכמה דלק זה?',
    reveal: {
      label: 'Check your answer',
      labelFr: 'Vérifie ta réponse',
      labelHe: 'בדקו את התשובה',
      answer: 'The LCM of 4 and 6 is 12. $\\dfrac{3}{12} + \\dfrac{2}{12} = \\dfrac{5}{12}$ of a tank.\n\nThe petrol cost more than the bánh mì.',
      answerFr: 'Le PPCM de 4 et 6 est 12. $\\dfrac{3}{12} + \\dfrac{2}{12} = \\dfrac{5}{12}$ d’un réservoir.\n\nL’essence a coûté plus cher que le bánh mì.',
      answerHe: 'הכמק"ב של 4 ו-6 הוא 12. $\\dfrac{3}{12} + \\dfrac{2}{12} = \\dfrac{5}{12}$ מיכל.\n\nהדלק עלה יותר מה-bánh mì.',
    },
  },

  // 23. The pizza test goes on: more than 1, into tomorrow's party
  {
    layout: 'split',
    accent: GREEN,
    icon: 'Circle',
    eyebrow: 'Word problem',
    eyebrowFr: 'Problème',
    eyebrowHe: 'בעיה מילולית',
    title: 'The Pizza Test, Again',
    titleFr: 'Encore le test de pizza',
    titleHe: 'שוב מבחן הפיצה',
    ratio: 45,
    inlineSvg: DIAGRAMS.PIZZA_TEST,
    content: 'Mr Bowen is still testing. He eats $\\dfrac{3}{4}$ of a Shop A pizza and $\\dfrac{5}{8}$ of a Shop B pizza.\n\nHow many pizzas is that? Write it as a **mixed number**.',
    contentFr: 'M. Bowen teste encore. Il mange $\\dfrac{3}{4}$ d’une pizza A et $\\dfrac{5}{8}$ d’une pizza B.\n\nCombien de pizzas en tout\u00a0? Écris-le en **nombre mixte**.',
    contentHe: 'מר בואן עדיין בודק. הוא אוכל $\\dfrac{3}{4}$ פיצה מפיצרייה A ו-$\\dfrac{5}{8}$ פיצה מפיצרייה B.\n\nכמה פיצות זה? כתבו את התשובה **כמספר מעורב**.',
    reveal: {
      label: 'Check your answer',
      labelFr: 'Vérifie ta réponse',
      labelHe: 'בדקו את התשובה',
      answer: '$\\dfrac{6}{8} + \\dfrac{5}{8} = \\dfrac{11}{8} = 1\\dfrac{3}{8}$ pizzas.\n\nThe party is tomorrow.',
      answerFr: '$\\dfrac{6}{8} + \\dfrac{5}{8} = \\dfrac{11}{8} = 1\\dfrac{3}{8}$ pizza.\n\nLa fête, c’est demain.',
      answerHe: '$\\dfrac{6}{8} + \\dfrac{5}{8} = \\dfrac{11}{8} = 1\\dfrac{3}{8}$ פיצות.\n\nהמסיבה מחר.',
    },
  },

  // ── CLOSE ─────────────────────────────────────────────────────────────────
  // 24. Checklist: slide 2's goals, with the key words
  {
    layout: 'stack',
    variant: 'checklist',
    accent: TEAL,
    icon: 'CheckCircle2',
    columns: 2,
    eyebrow: 'Before you leave',
    eyebrowFr: 'Avant de partir',
    eyebrowHe: 'לפני שיוצאים',
    title: 'Can You Do These?',
    titleFr: 'Sais-tu faire ceci\u00a0?',
    titleHe: 'אתם יודעים לעשות את זה?',
    content: '> Check your notebook: **4 written panels** and **1 drawing**.',
    contentFr: '> Vérifie ton cahier\u00a0: **4 encadrés recopiés** et **1 dessin**.',
    contentHe: '> בדקו את המחברת: **4 מסגרות מועתקות** ו-**ציור אחד**.',
    items: [
      { text: 'Add fractions with the **same denominator**: add the numerators.', textFr: 'Additionner des fractions de **même dénominateur**\u00a0: ajouter les numérateurs.', textHe: 'לחבר שברים עם **אותו מכנה**: לחבר את המונים.' },
      { text: 'Write the answer in its **simplest form**: divide by the **HCF**.', textFr: 'Écrire la réponse sous sa **forme la plus simple**\u00a0: diviser par le **PGCD**.', textHe: 'לכתוב את התשובה **בצורה המצומצמת**: לחלק **בממג"ב**.' },
      { text: 'Write an answer more than 1 as a **mixed number**.', textFr: 'Écrire une réponse plus grande que 1 en **nombre mixte**.', textHe: 'לכתוב תשובה גדולה מ-1 **כמספר מעורב**.' },
      { text: 'Add **different denominators**: find a **common denominator** with the **LCM**.', textFr: 'Additionner des **dénominateurs différents**\u00a0: trouver un **dénominateur commun** avec le **PPCM**.', textHe: 'לחבר שברים עם **מכנים שונים**: למצוא **מכנה משותף** בעזרת **הכמק"ב**.' },
    ],
  },

  // 25. Exit
  {
    layout: 'hero',
    color: PURPLE,
    icon: 'Target',
    brand: 'Year 7 Mathematics',
    brandFr: 'Maths 7e année',
    brandHe: 'מתמטיקה · Year 7',
    eyebrow: 'Exit question',
    eyebrowFr: 'Question de sortie',
    eyebrowHe: 'שאלת יציאה',
    title: 'Last Two Sums',
    titleFr: 'Deux derniers calculs',
    titleHe: 'שני תרגילים אחרונים',
    subtitle: 'Add $\\frac{1}{12} + \\frac{3}{12}$. Then add $\\frac{1}{2} + \\frac{3}{5}$. **Finish** both answers.',
    subtitleFr: 'Calcule $\\frac{1}{12} + \\frac{3}{12}$. Puis calcule $\\frac{1}{2} + \\frac{3}{5}$. **Finis** les deux réponses.',
    subtitleHe: 'חברו $\\frac{1}{12} + \\frac{3}{12}$. אחר כך חברו $\\frac{1}{2} + \\frac{3}{5}$. **סיימו** את שתי התשובות.',
    reveal: {
      label: 'Answer',
      labelFr: 'Réponse',
      labelHe: 'תשובה',
      answer: '$\\dfrac{4}{12} = \\dfrac{1}{3}$, then $\\dfrac{5}{10} + \\dfrac{6}{10} = \\dfrac{11}{10} = 1\\dfrac{1}{10}$.',
      answerFr: '$\\dfrac{4}{12} = \\dfrac{1}{3}$, puis $\\dfrac{5}{10} + \\dfrac{6}{10} = \\dfrac{11}{10} = 1\\dfrac{1}{10}$.',
      answerHe: '$\\dfrac{4}{12} = \\dfrac{1}{3}$, ואחר כך $\\dfrac{5}{10} + \\dfrac{6}{10} = \\dfrac{11}{10} = 1\\dfrac{1}{10}$.',
    },
  },
]
