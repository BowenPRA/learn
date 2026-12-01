// content/y7-math/U07_3/slides.js
// Year 7 Mathematics · 7.3 Multiplying fractions. One 50-minute period, 27
// slides. It keeps 7.1's pizzas and 7.2's simplest form and cat. Source:
// Workbook Unit 7, Section 7.3 (pp. 88–92) and the Teacher Resource's 7.3
// ideas; there is no Learner's Book for this unit. Every number used in class
// is original, so Exercise 7.3 is unspent. No homework slide.
//
// ENGLISH, FRENCH AND HEBREW (Hebrew added 1 December 2026, Mr Bowen, as on
// 7.1 and 7.2). Every string has an …Fr and an …He twin and no …Vn twin; the
// diagrams stay in English. Hebrew is right to left and its maths stays left
// to right (the player does both); plain-text maths in a Hebrew line is held
// left to right with Unicode isolates (U+2066 … U+2069). Hebrew conventions as
// on 7.2: the plural imperative (כתבו, כפלו, צמצמו); Mr Bowen = מר בואן; the
// English words a slide teaches stay beside the Hebrew, as in the French;
// answer letters are joined with ו-. The votes (5, 17, 19) set `vote: true`,
// so A stays on the left in Hebrew. No Hebrew speaker has checked the Hebrew.
//
// CANCELLING (Mr Bowen, 30 November): the Workbook's way first. Multiply, then
// cancel the answer to its simplest form (10–13). Then, at his later request the
// same day, cross-cancelling (14–18): the same number on a top and a bottom
// first (2/3 × 1/2, both 2s become 1), then a common factor (6/7 × 2/9, ÷ 3).
// Either way is right; the answer is the same.
//
// 27 SLIDES (Mr Bowen, 1 December 2026): The Workbook's Words, Mr Bowen's Party
// and Predict the Answer came out. "Product" moved to slide 9 and "not" to the
// pizza problem (24); the party, the bus question and the pattern are extra
// problems in plan.js.
//
// THE ARC (the shape of Coffee, Carbon and Stars, 3.4 Tides, 5.2, 7.2):
//   Of = ×       The cat eats half of the last slice (a guess, kept). Half of a
//                Slice: cut it, count the pieces, 1/16. Of means × (write). A
//                vote (1/4 × 1/6: 1/10 or 1/24?) and its answer on a grid.
//   Multiply     Cut and Take: 2/3 of 4/5 on a square cake, one cut a press.
//                Multiply the tops and the bottoms (write). Whiteboards: the
//                answer to × is the product.
//   Cancel       Cancel (write). What happens next? Mr Bowen's cake and the cat.
//                The cat's share (3/4 × 4/5 = 12/20 = 3/5). Whiteboards.
//   Cross-cancel Cross It Out: the same number on a top and a bottom, one move
//                a press. Cross-cancel (write). Whiteboards. A vote (can you
//                cancel 6/7 × 2/9?) and its answer: Share a Factor.
//   Smaller      A vote (5/6 or 5/6 × 3/4: which is bigger?). Proper fractions
//                (write). True or False?, standing.
//   The book     The table's area, asked first, then drawn on a 1 m square.
//                Two deadpan word problems: the pizza (the rest, not), the
//                cat's bed.
//
// The goals slide (2) and the checklist (26) say the same things.
//
// COPY-DOWN: 5 written panels — of means × (4), multiplying fractions (8),
// cancel (10), cross-cancel (15), proper fraction (20) — and 1 drawing: the
// table on a 1 m square (23). Each panel is the fact only; a line under it is
// read, not copied.
//
// WRITING RULE (the 2.5 density): one hook line, short sentences, and the body
// never repeats the write note, a label or the caption.
import { DIAGRAMS } from './diagrams.js'
import { HalfSlice } from './slice.jsx'
import { CutAndTake } from './cut.jsx'
import { CakeStory } from './story.jsx'
import { CrossItOut, ShareAFactor } from './cancel.jsx'
import { TrueOrFalse } from './game.jsx'
import pizza from './images/pizza.jpg'
import cat from './images/cat.jpg'

const TEAL = '#0087a8'
const PURPLE = '#5c2483'
const ORANGE = '#c25e12'
const GREEN = '#4a8b23'
const BLUE = '#1a5fa8'

export const slides = [
  // ════════════════════════════════════════════════════════════════════════
  // OF MEANS TIMES — a part of a part
  // ════════════════════════════════════════════════════════════════════════

  // 1. Hero + starter: the cat and the last slice
  {
    layout: 'hero',
    color: PURPLE,
    icon: 'X',
    brand: 'Year 7 Mathematics',
    brandFr: 'Maths 7e année',
    brandHe: 'מתמטיקה · Year 7',
    eyebrow: 'Unit 7 · 7.3',
    eyebrowFr: 'Unité 7 · 7.3',
    eyebrowHe: 'יחידה 7 · 7.3',
    title: 'Multiplying Fractions',
    titleFr: 'Multiplier des fractions',
    titleHe: 'כפל שברים',
    card: {
      icon: 'Pencil',
      badge: 'Starter',
      badgeFr: 'Pour commencer',
      badgeHe: 'משימת פתיחה',
      text: 'There is $\\frac{1}{8}$ of a pizza left. Mr Bowen’s cat eats **half** of it. What fraction of the **whole** pizza does the cat eat? **Guess** and write it down.',
      textFr: 'Il reste $\\frac{1}{8}$ de pizza. Le chat de M. Bowen en mange **la moitié**. Quelle fraction de **toute** la pizza le chat mange-t-il\u00a0? **Devine** et écris-le.',
      textHe: 'נשאר $\\frac{1}{8}$ של פיצה. החתול של מר בואן אוכל **חצי** ממנו. איזה חלק מ**כל** הפיצה אוכל החתול? **נחשו** וכתבו את הניחוש.',
    },
  },

  // 2. Today's goals (the checklist on slide 26 ticks off the same things)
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
    text: 'Multiply two fractions.',
    textFr: 'Multiplier deux fractions.',
    textHe: 'לכפול שני שברים.',
    columns: [
      {
        heading: 'A part of a part',
        headingFr: 'Une partie d’une partie',
        headingHe: 'חלק של חלק',
        accent: TEAL,
        icon: 'Circle',
        inlineSvg: DIAGRAMS.PIC_PART,
        caption: 'Find half of a slice.',
        captionFr: 'Trouver la moitié d’une part.',
        captionHe: 'למצוא חצי של חתיכה.',
      },
      {
        heading: 'Multiply',
        headingFr: 'Multiplier',
        headingHe: 'כפל',
        accent: GREEN,
        icon: 'Grid3x3',
        inlineSvg: DIAGRAMS.PIC_GRID,
        caption: 'Multiply the tops and the bottoms.',
        captionFr: 'Le haut × le haut, le bas × le bas.',
        captionHe: 'לכפול את המונים ואת המכנים.',
      },
      {
        heading: 'Make it simple',
        headingFr: 'Simplifier',
        headingHe: 'לפשט',
        accent: ORANGE,
        icon: 'Divide',
        inlineSvg: DIAGRAMS.PIC_SIMPLE,
        caption: 'Write the answer with small numbers.',
        captionFr: 'Écrire la réponse avec de petits nombres.',
        captionHe: 'לכתוב את התשובה במספרים קטנים.',
      },
    ],
  },

  // 3. The stepper: say each move first (sum 1 is the starter)
  {
    layout: 'showcase',
    accent: TEAL,
    icon: 'Circle',
    eyebrow: 'Say it first',
    eyebrowFr: 'Dis-le d’abord',
    eyebrowHe: 'אמרו קודם',
    title: 'Half of a Slice',
    titleFr: 'La moitié d’une part',
    titleHe: 'חצי של חתיכה',
    widget: HalfSlice,
    caption: 'Before each press, say what happens next. Then check your guess.',
    captionFr: 'Avant chaque clic, dis ce qui va se passer. Puis vérifie ta réponse.',
    captionHe: 'לפני כל לחיצה, אמרו מה יקרה. אחר כך בדקו את הניחוש.',
  },

  // 4. Of means × (write)
  {
    layout: 'split',
    accent: TEAL,
    icon: 'X',
    eyebrow: 'Key word',
    eyebrowFr: 'Mot clé',
    eyebrowHe: 'מילת מפתח',
    title: 'Of Means Times',
    titleFr: '« Of » veut dire « fois »',
    titleHe: '"Of" פירושו "כפול"',
    ratio: 50,
    inlineSvg: DIAGRAMS.PIC_PART,
    content: 'The cat ate $\\dfrac{1}{16}$ of the pizza.',
    contentFr: 'Le chat a mangé $\\dfrac{1}{16}$ de la pizza.',
    contentHe: 'החתול אכל $\\dfrac{1}{16}$ מהפיצה.',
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

  // 5. Vote: 1/4 × 1/6
  {
    layout: 'compare',
    accent: PURPLE,
    icon: 'Hand',
    vote: true,
    eyebrow: 'Vote with one hand',
    eyebrowFr: 'Vote avec une main',
    eyebrowHe: 'הצביעו ביד אחת',
    title: 'Which Is Right?',
    titleFr: 'Laquelle est juste\u00a0?',
    titleHe: 'איזו תשובה נכונה?',
    text: 'Multiply: $\\dfrac{1}{4} \\times \\dfrac{1}{6}$',
    textFr: 'Calcule\u00a0: $\\dfrac{1}{4} \\times \\dfrac{1}{6}$',
    textHe: 'כפלו: $\\dfrac{1}{4} \\times \\dfrac{1}{6}$',
    columns: [
      { heading: 'A · left hand up', headingFr: 'A · main gauche levée', headingHe: 'A · יד שמאל למעלה', accent: BLUE, icon: 'Hand', inlineSvg: DIAGRAMS.ANS_10 },
      { heading: 'B · right hand up', headingFr: 'B · main droite levée', headingHe: 'B · יד ימין למעלה', accent: ORANGE, icon: 'Hand', inlineSvg: DIAGRAMS.ANS_24 },
    ],
  },

  // 6. Answer B, on a grid
  {
    layout: 'split',
    accent: TEAL,
    icon: 'CheckCircle2',
    eyebrow: 'Answer: B',
    eyebrowFr: 'Réponse\u00a0: B',
    eyebrowHe: 'תשובה: B',
    title: 'Multiply the Bottoms',
    titleFr: 'Multiplie les dénominateurs',
    titleHe: 'כפלו את המכנים',
    ratio: 40,
    inlineSvg: DIAGRAMS.QUARTER_SIXTH,
    content: '**A** added the bottoms: $4 + 6 = 10$.\n\nMultiply them: $4 \\times 6 = 24$.\n\nA quarter of a sixth is a tiny piece.',
    contentFr: '**A** a additionné les dénominateurs\u00a0: $4 + 6 = 10$.\n\nMultiplie-les\u00a0: $4 \\times 6 = 24$.\n\nUn quart d’un sixième, c’est un tout petit morceau.',
    contentHe: 'בתשובה **A** חיברו את המכנים: $4 + 6 = 10$.\n\nכפלו אותם: $4 \\times 6 = 24$.\n\nרבע של שישית זו חתיכה קטנטנה.',
  },

  // ════════════════════════════════════════════════════════════════════════
  // MULTIPLY — the tops and the bottoms
  // ════════════════════════════════════════════════════════════════════════

  // 7. The stepper: a fraction of a fraction on a square cake
  {
    layout: 'showcase',
    accent: GREEN,
    icon: 'Grid3x3',
    eyebrow: 'Say it first',
    eyebrowFr: 'Dis-le d’abord',
    eyebrowHe: 'אמרו קודם',
    title: 'Cut and Take',
    titleFr: 'Couper et prendre',
    titleHe: 'חתכו וקחו',
    widget: CutAndTake,
    caption: 'A square cake. Before each press: how many pieces now?',
    captionFr: 'Un gâteau carré. Avant chaque clic\u00a0: combien de morceaux maintenant\u00a0?',
    captionHe: 'עוגה מרובעת. לפני כל לחיצה: כמה חתיכות יש עכשיו?',
  },

  // 8. Multiplying fractions (write)
  {
    layout: 'split',
    accent: GREEN,
    icon: 'X',
    eyebrow: 'The method',
    eyebrowFr: 'La méthode',
    eyebrowHe: 'השיטה',
    title: 'Tops and Bottoms',
    titleFr: 'En haut et en bas',
    titleHe: 'מונים ומכנים',
    ratio: 45,
    inlineSvg: DIAGRAMS.MULTIPLY_RULE,
    content: 'The tops make the green pieces. The bottoms make all the pieces.',
    contentFr: 'Les numérateurs donnent les morceaux verts. Les dénominateurs donnent tous les morceaux.',
    contentHe: 'המונים נותנים את החתיכות הירוקות. המכנים נותנים את כל החתיכות.',
    notes: [
      {
        tone: 'write',
        text: '**Multiplying fractions:** multiply the tops. Multiply the bottoms.',
        textFr: '**Multiplier des fractions (multiplying fractions)\u00a0:** multiplie les numérateurs. Multiplie les dénominateurs.',
        textHe: '**כפל שברים (multiplying\u00a0fractions):** כפלו את המונים. כפלו את המכנים.',
      },
      {
        tone: 'info',
        badge: false,
        text: 'Top = numerator. Bottom = denominator.',
        textFr: 'En haut\u00a0: le numérateur. En bas\u00a0: le dénominateur.',
        textHe: 'למעלה: המונה. למטה: המכנה.',
      },
    ],
  },

  // 9. Whiteboards: four products, no cancelling; the word "product"
  {
    layout: 'split',
    accent: GREEN,
    icon: 'PenLine',
    eyebrow: 'Whiteboards',
    eyebrowFr: 'Ardoises',
    eyebrowHe: 'לוחות מחיקים',
    title: 'Multiply These',
    titleFr: 'Multiplie',
    titleHe: 'כפלו את התרגילים',
    ratio: 40,
    inlineSvg: DIAGRAMS.SUMS_A,
    content: '**Product** = the answer to ×.',
    contentFr: '**Produit** (product) = la réponse d’un ×.',
    contentHe: '**מכפלה** (product) = התוצאה של ×.',
    reveal: {
      label: 'Check your answers',
      labelFr: 'Vérifie tes réponses',
      labelHe: 'בדקו את התשובות',
      answer: '**a** $\\dfrac{4}{21}$, **b** $\\dfrac{4}{15}$, **c** $\\dfrac{3}{16}$, **d** $\\dfrac{25}{42}$',
      answerFr: '**a** $\\dfrac{4}{21}$, **b** $\\dfrac{4}{15}$, **c** $\\dfrac{3}{16}$, **d** $\\dfrac{25}{42}$',
      answerHe: '**a** $\\dfrac{4}{21}$ ו-**b** $\\dfrac{4}{15}$\n**c** $\\dfrac{3}{16}$ ו-**d** $\\dfrac{25}{42}$',
    },
  },

  // ════════════════════════════════════════════════════════════════════════
  // CANCEL — the answer in its simplest form
  // ════════════════════════════════════════════════════════════════════════

  // 10. Cancel (write)
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'Divide',
    eyebrow: 'Key word',
    eyebrowFr: 'Mot clé',
    eyebrowHe: 'מילת מפתח',
    title: 'Cancel',
    titleFr: 'Simplifier (cancel)',
    titleHe: 'צמצום (cancel)',
    ratio: 45,
    inlineSvg: DIAGRAMS.CANCEL,
    content: '$\\dfrac{3}{24}$ is not finished.',
    contentFr: '$\\dfrac{3}{24}$, ce n’est pas fini.',
    contentHe: 'עם $\\dfrac{3}{24}$ עוד לא סיימנו.',
    notes: [
      {
        tone: 'write',
        text: '**Cancel:** divide the top and the bottom by the same number. Stop when you cannot.',
        textFr: '**Simplifier (cancel)\u00a0:** divise le numérateur et le dénominateur par le même nombre. Arrête quand c’est impossible.',
        textHe: '**צמצום (cancel):** חלקו את המונה ואת המכנה באותו מספר. עצרו כשאי אפשר יותר.',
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

  // 11. What happens next? Mr Bowen's cake, one panel per press (deadpan)
  {
    layout: 'showcase',
    accent: BLUE,
    icon: 'Sparkles',
    eyebrow: 'What happens next?',
    eyebrowFr: 'Que se passe-t-il ensuite\u00a0?',
    eyebrowHe: 'מה יקרה אחר כך?',
    title: 'Mr Bowen’s Cake',
    titleFr: 'Le gâteau de M. Bowen',
    titleHe: 'העוגה של מר בואן',
    widget: CakeStory,
    caption: 'Before each step, **predict**: what happens next?',
    captionFr: 'Avant chaque étape, **prédis** (predict)\u00a0: que se passe-t-il ensuite\u00a0?',
    captionHe: 'לפני כל שלב, **נחשו מראש** (predict): מה יקרה אחר כך?',
  },

  // 12. The cat's share: 3/4 of 4/5
  {
    layout: 'split',
    accent: BLUE,
    icon: 'HelpCircle',
    eyebrow: 'Whiteboards',
    eyebrowFr: 'Ardoises',
    eyebrowHe: 'לוחות מחיקים',
    title: 'The Cat’s Share',
    titleFr: 'La part du chat',
    titleHe: 'החלק של החתול',
    ratio: 45,
    inlineSvg: DIAGRAMS.CAKE_LEFT,
    content: 'The cat eats $\\dfrac{3}{4}$ of what is left.\n\nWhat fraction of the **whole** cake is that? Multiply, then **cancel**.',
    contentFr: 'Le chat mange $\\dfrac{3}{4}$ de ce qui reste.\n\nQuelle fraction du gâteau **entier** est-ce\u00a0? Multiplie, puis **simplifie**.',
    contentHe: 'החתול אוכל $\\dfrac{3}{4}$ ממה שנשאר.\n\nאיזה חלק מהעוגה ה**שלמה** זה? כפלו, ואז **צמצמו**.',
    reveal: {
      label: 'Answer',
      labelFr: 'Réponse',
      labelHe: 'תשובה',
      answer: '$\\dfrac{3}{4} \\times \\dfrac{4}{5} = \\dfrac{12}{20} = \\dfrac{3}{5}$ (÷ 4)\nThe cat ate $\\dfrac{3}{5}$ of the cake. Mr Bowen ate $\\dfrac{1}{5}$.',
      answerFr: '$\\dfrac{3}{4} \\times \\dfrac{4}{5} = \\dfrac{12}{20} = \\dfrac{3}{5}$ (÷ 4)\nLe chat a mangé $\\dfrac{3}{5}$ du gâteau. M. Bowen en a mangé $\\dfrac{1}{5}$.',
      answerHe: '$\\dfrac{3}{4} \\times \\dfrac{4}{5} = \\dfrac{12}{20} = \\dfrac{3}{5}$ \u2066(÷ 4)\u2069\nהחתול אכל $\\dfrac{3}{5}$ מהעוגה. מר בואן אכל $\\dfrac{1}{5}$.',
    },
  },

  // 13. Whiteboards: multiply, then cancel
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'CheckCircle2',
    eyebrow: 'Whiteboards',
    eyebrowFr: 'Ardoises',
    eyebrowHe: 'לוחות מחיקים',
    title: 'Multiply, Then Cancel',
    titleFr: 'Multiplie, puis simplifie',
    titleHe: 'כפלו, ואז צמצמו',
    ratio: 40,
    inlineSvg: DIAGRAMS.SUMS_B,
    content: 'Write each answer in its **simplest form**.',
    contentFr: 'Écris chaque réponse sous sa **forme la plus simple**.',
    contentHe: 'כתבו כל תשובה **בצורה המצומצמת**.',
    reveal: {
      label: 'Check your answers',
      labelFr: 'Vérifie tes réponses',
      labelHe: 'בדקו את התשובות',
      answer: '**a** $\\dfrac{6}{24} = \\dfrac{1}{4}$, **b** $\\dfrac{4}{14} = \\dfrac{2}{7}$\n**c** $\\dfrac{15}{60} = \\dfrac{1}{4}$, **d** $\\dfrac{12}{36} = \\dfrac{1}{3}$',
      answerFr: '**a** $\\dfrac{6}{24} = \\dfrac{1}{4}$, **b** $\\dfrac{4}{14} = \\dfrac{2}{7}$\n**c** $\\dfrac{15}{60} = \\dfrac{1}{4}$, **d** $\\dfrac{12}{36} = \\dfrac{1}{3}$',
      answerHe: '**a** $\\dfrac{6}{24} = \\dfrac{1}{4}$ ו-**b** $\\dfrac{4}{14} = \\dfrac{2}{7}$\n**c** $\\dfrac{15}{60} = \\dfrac{1}{4}$ ו-**d** $\\dfrac{12}{36} = \\dfrac{1}{3}$',
    },
  },

  // ════════════════════════════════════════════════════════════════════════
  // CROSS-CANCEL — cancel before you multiply (Mr Bowen, 30 November 2026)
  // ════════════════════════════════════════════════════════════════════════

  // 14. The stepper: the same number on a top and a bottom
  {
    layout: 'showcase',
    accent: ORANGE,
    icon: 'X',
    eyebrow: 'A short cut · say it first',
    eyebrowFr: 'Un raccourci · dis-le d’abord',
    eyebrowHe: 'קיצור דרך · אמרו קודם',
    title: 'Cross It Out',
    titleFr: 'Barre-les',
    titleHe: 'מחקו אותם',
    widget: CrossItOut,
    caption: 'Cancel **before** you multiply. Before each press, say what happens next.',
    captionFr: 'Simplifie **avant** de multiplier. Avant chaque clic, dis ce qui va se passer.',
    captionHe: 'צמצמו **לפני** שכופלים. לפני כל לחיצה, אמרו מה יקרה.',
  },

  // 15. Cross-cancel (write)
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'X',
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
    contentHe: 'צמצמו קודם, והמספרים נשארים קטנים.',
    notes: [
      {
        tone: 'write',
        text: '**Cross-cancel:** divide a top and a bottom by the same number. Then multiply.',
        textFr: '**Simplifier en croix (cross-cancel)\u00a0:** divise un numérateur et un dénominateur par le même nombre. Puis multiplie.',
        textHe: '**צמצום בהצלבה (cross-cancel):** חלקו מונה ומכנה באותו מספר. אחר כך כפלו.',
      },
      {
        tone: 'info',
        badge: false,
        text: 'A number ÷ itself = **1**, not 0.',
        textFr: 'Un nombre ÷ lui-même = **1**, pas 0.',
        textHe: 'מספר ÷ עצמו = **1**, לא 0.',
      },
    ],
  },

  // 16. Whiteboards: the same number cancels
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'PenLine',
    eyebrow: 'Whiteboards',
    eyebrowFr: 'Ardoises',
    eyebrowHe: 'לוחות מחיקים',
    title: 'Cross Out, Then Multiply',
    titleFr: 'Barre, puis multiplie',
    titleHe: 'מחקו, ואז כפלו',
    ratio: 40,
    inlineSvg: DIAGRAMS.SUMS_C,
    content: 'Cross out a top and a bottom that are the same.\n\nThen multiply.',
    contentFr: 'Barre un numérateur et un dénominateur égaux.\n\nPuis multiplie.',
    contentHe: 'מחקו מונה ומכנה שהם אותו מספר.\n\nאחר כך כפלו.',
    reveal: {
      label: 'Check your answers',
      labelFr: 'Vérifie tes réponses',
      labelHe: 'בדקו את התשובות',
      answer: '**a** $\\dfrac{1}{6}$, **b** $\\dfrac{2}{11}$, **c** $\\dfrac{1}{11}$, **d** $\\dfrac{5}{9}$',
      answerFr: '**a** $\\dfrac{1}{6}$, **b** $\\dfrac{2}{11}$, **c** $\\dfrac{1}{11}$, **d** $\\dfrac{5}{9}$',
      answerHe: '**a** $\\dfrac{1}{6}$ ו-**b** $\\dfrac{2}{11}$\n**c** $\\dfrac{1}{11}$ ו-**d** $\\dfrac{5}{9}$',
    },
  },

  // 17. Vote: can you cancel 6/7 × 2/9? (the sum is the big part)
  {
    layout: 'compare',
    accent: PURPLE,
    icon: 'Hand',
    vote: true,
    eyebrow: 'Vote with one hand',
    eyebrowFr: 'Vote avec une main',
    eyebrowHe: 'הצביעו ביד אחת',
    title: 'Cancel First?',
    titleFr: 'Simplifier d’abord\u00a0?',
    titleHe: 'לצמצם קודם?',
    text: 'Can you cancel? $\\dfrac{6}{7} \\times \\dfrac{2}{9}$',
    textFr: 'Peut-on simplifier\u00a0? $\\dfrac{6}{7} \\times \\dfrac{2}{9}$',
    textHe: 'אפשר לצמצם? $\\dfrac{6}{7} \\times \\dfrac{2}{9}$',
    columns: [
      { heading: 'A · left hand up', headingFr: 'A · main gauche levée', headingHe: 'A · יד שמאל למעלה', accent: BLUE, icon: 'Hand', inlineSvg: DIAGRAMS.ANS_NO },
      { heading: 'B · right hand up', headingFr: 'B · main droite levée', headingHe: 'B · יד ימין למעלה', accent: ORANGE, icon: 'Hand', inlineSvg: DIAGRAMS.ANS_YES },
    ],
  },

  // 18. Answer B: the stepper again, with a common factor
  {
    layout: 'showcase',
    accent: ORANGE,
    icon: 'Divide',
    eyebrow: 'Answer: B · say it first',
    eyebrowFr: 'Réponse\u00a0: B · dis-le d’abord',
    eyebrowHe: 'תשובה: B · אמרו קודם',
    title: 'Share a Factor',
    titleFr: 'Un facteur commun',
    titleHe: 'גורם משותף',
    widget: ShareAFactor,
    caption: 'Not the same number? Divide both by a number that goes into both.',
    captionFr: 'Pas le même nombre\u00a0? Divise les deux par un nombre qui va dans les deux.',
    captionHe: 'לא אותו מספר? חלקו את שניהם במספר שמחלק את שניהם.',
  },

  // ════════════════════════════════════════════════════════════════════════
  // SMALLER — proper fractions
  // ════════════════════════════════════════════════════════════════════════

  // 19. Vote: which is bigger?
  {
    layout: 'compare',
    accent: PURPLE,
    icon: 'Hand',
    vote: true,
    eyebrow: 'Vote with one hand',
    eyebrowFr: 'Vote avec une main',
    eyebrowHe: 'הצביעו ביד אחת',
    title: 'Which Is Bigger?',
    titleFr: 'Lequel est le plus grand\u00a0?',
    titleHe: 'מה גדול יותר?',
    text: 'Which is **bigger**?',
    textFr: 'Lequel est **le plus grand**\u00a0?',
    textHe: 'מה **גדול יותר**?',
    columns: [
      { heading: 'A · left hand up', headingFr: 'A · main gauche levée', headingHe: 'A · יד שמאל למעלה', accent: BLUE, icon: 'Hand', inlineSvg: DIAGRAMS.ANS_56 },
      { heading: 'B · right hand up', headingFr: 'B · main droite levée', headingHe: 'B · יד ימין למעלה', accent: ORANGE, icon: 'Hand', inlineSvg: DIAGRAMS.ANS_56X34 },
    ],
  },

  // 20. Answer A: proper fractions (write)
  {
    layout: 'split',
    accent: TEAL,
    icon: 'ArrowDown',
    eyebrow: 'Answer: A',
    eyebrowFr: 'Réponse\u00a0: A',
    eyebrowHe: 'תשובה: A',
    title: 'Proper Fractions',
    titleFr: 'Les fractions propres',
    titleHe: 'שברים אמיתיים',
    ratio: 45,
    inlineSvg: DIAGRAMS.SMALLER,
    content: '$\\dfrac{3}{4}$ of something is less than all of it.',
    contentFr: '$\\dfrac{3}{4}$ de quelque chose, c’est moins que le tout.',
    contentHe: '$\\dfrac{3}{4}$ של משהו זה פחות מכולו.',
    notes: [
      {
        tone: 'write',
        text: '**Proper fraction:** the top is smaller than the bottom.\n× a proper fraction: the answer gets **smaller**.',
        textFr: '**Fraction propre (proper fraction)\u00a0:** le numérateur est plus petit que le dénominateur.\n× une fraction propre\u00a0: la réponse devient **plus petite**.',
        textHe: '**שבר אמיתי (proper\u00a0fraction):** המונה קטן מהמכנה.\n× שבר אמיתי: התשובה נעשית **קטנה יותר**.',
      },
      {
        tone: 'info',
        badge: false,
        text: '$\\dfrac{5}{6} \\times \\dfrac{3}{4} = \\dfrac{15}{24} = \\dfrac{5}{8}$, less than $\\dfrac{5}{6}$.',
        textFr: '$\\dfrac{5}{6} \\times \\dfrac{3}{4} = \\dfrac{15}{24} = \\dfrac{5}{8}$, moins que $\\dfrac{5}{6}$.',
        textHe: '$\\dfrac{5}{6} \\times \\dfrac{3}{4} = \\dfrac{15}{24} = \\dfrac{5}{8}$, פחות מ-$\\dfrac{5}{6}$.',
      },
    ],
  },

  // 21. True or False? The whole class, standing
  {
    layout: 'showcase',
    accent: GREEN,
    icon: 'Trophy',
    eyebrow: 'A game · everyone stands',
    eyebrowFr: 'Un jeu · tout le monde debout',
    eyebrowHe: 'משחק · כולם עומדים',
    title: 'True or False?',
    titleFr: 'Vrai ou faux\u00a0?',
    titleHe: 'נכון או לא נכון?',
    widget: TrueOrFalse,
    caption: '**Arms up:** true. **Arms down:** false. The last ones standing win a prize ticket!',
    captionFr: '**Bras en haut\u00a0:** vrai. **Bras en bas\u00a0:** faux. Les derniers debout gagnent un ticket\u00a0!',
    captionHe: '**ידיים למעלה:** נכון. **ידיים למטה:** לא נכון. האחרונים שנשארים לעמוד זוכים בכרטיס פרס!',
  },

  // ════════════════════════════════════════════════════════════════════════
  // THE BOOK — area, then two word problems
  // ════════════════════════════════════════════════════════════════════════

  // 22. Ask first: the table's area (no working on this slide)
  {
    layout: 'statement',
    accent: PURPLE,
    icon: 'Square',
    eyebrow: 'Think first',
    eyebrowFr: 'Réfléchis d’abord',
    eyebrowHe: 'חשבו קודם',
    title: 'The Table',
    titleFr: 'La table',
    titleHe: 'השולחן',
    label: 'Area = length × width',
    labelFr: 'Aire = longueur × largeur',
    labelHe: 'שטח = אורך × רוחב',
    text: 'A table is $\\dfrac{4}{5}$ m long and $\\dfrac{2}{3}$ m wide. What is its **area**?',
    textFr: 'Une table fait $\\dfrac{4}{5}$ m sur $\\dfrac{2}{3}$ m. Quelle est son **aire** (area)\u00a0?',
    textHe: 'אורך השולחן $\\dfrac{4}{5}$ מטר, והרוחב שלו $\\dfrac{2}{3}$ מטר. מה ה**שטח** (area) שלו?',
  },

  // 23. Put it together: draw the table on a 1 m square
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'Pencil',
    eyebrow: 'Put it together · draw this',
    eyebrowFr: 'En résumé · à dessiner',
    eyebrowHe: 'מסכמים · ציירו',
    title: 'Area on a Square Metre',
    titleFr: 'L’aire sur un mètre carré',
    titleHe: 'שטח על מטר מרובע',
    ratio: 40,
    inlineSvg: DIAGRAMS.AREA_DRAW,
    drawThis: true,
    content: 'Draw the 1 m square, cut 5 one way and 3 the other. Shade the table. Then write:\n\nArea = $\\dfrac{4}{5} \\times \\dfrac{2}{3} = \\dfrac{8}{15}$ m²',
    contentFr: 'Dessine le carré de 1 m, coupé en 5 dans un sens et en 3 dans l’autre. Colorie la table. Puis écris\u00a0:\n\nAire = $\\dfrac{4}{5} \\times \\dfrac{2}{3} = \\dfrac{8}{15}$ m²',
    contentHe: 'ציירו ריבוע של 1 מטר, חתוך ל-5 בכיוון אחד ול-3 בכיוון השני. צבעו את השולחן. אחר כך כתבו:\n\nשטח = $\\dfrac{4}{5} \\times \\dfrac{2}{3} = \\dfrac{8}{15}$ מ"ר',
  },

  // 24. The pizza: of the rest, and not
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
    content: 'Mr Bowen eats $\\dfrac{1}{3}$ of a pizza. The cat eats $\\dfrac{1}{2}$ of **the rest**.\n\n**a** What fraction of the pizza does the cat eat?\n**b** What fraction is **not** eaten?',
    contentFr: 'M. Bowen mange $\\dfrac{1}{3}$ d’une pizza. Le chat mange $\\dfrac{1}{2}$ du **reste** (the rest).\n\n**a** Quelle fraction de la pizza le chat mange-t-il\u00a0?\n**b** Quelle fraction **n’est pas** (not) mangée\u00a0?',
    contentHe: 'מר בואן אוכל $\\dfrac{1}{3}$ של פיצה. החתול אוכל $\\dfrac{1}{2}$ של **השאר** (the\u00a0rest).\n\n**a** איזה חלק מהפיצה אוכל החתול?\n**b** איזה חלק **לא** (not) נאכל?',
    reveal: {
      label: 'Check your answer',
      labelFr: 'Vérifie ta réponse',
      labelHe: 'בדקו את התשובה',
      answer: 'The rest is $\\dfrac{2}{3}$. **a** $\\dfrac{1}{2} \\times \\dfrac{2}{3} = \\dfrac{2}{6} = \\dfrac{1}{3}$, **b** $\\dfrac{1}{3}$\nThey each get the same. That was the cat’s plan.',
      answerFr: 'Le reste, c’est $\\dfrac{2}{3}$. **a** $\\dfrac{1}{2} \\times \\dfrac{2}{3} = \\dfrac{2}{6} = \\dfrac{1}{3}$, **b** $\\dfrac{1}{3}$\nChacun a la même part. C’était le plan du chat.',
      answerHe: 'השאר הוא $\\dfrac{2}{3}$. **a** $\\dfrac{1}{2} \\times \\dfrac{2}{3} = \\dfrac{2}{6} = \\dfrac{1}{3}$ ו-**b** $\\dfrac{1}{3}$\nכל אחד מקבל אותו דבר. זו הייתה התוכנית של החתול.',
    },
  },

  // 25. The cat's bed: area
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
    content: 'Mr Bowen buys the cat a bed. It is $\\dfrac{5}{6}$ m long and $\\dfrac{3}{5}$ m wide.\n\nWhat is its **area**? Write it in its **simplest form**.',
    contentFr: 'M. Bowen achète un lit pour le chat. Il mesure $\\dfrac{5}{6}$ m de long et $\\dfrac{3}{5}$ m de large.\n\nQuelle est son **aire**\u00a0? Écris-la sous sa **forme la plus simple**.',
    contentHe: 'מר בואן קונה לחתול מיטה. האורך שלה $\\dfrac{5}{6}$ מטר, והרוחב $\\dfrac{3}{5}$ מטר.\n\nמה ה**שטח** שלה? כתבו אותו **בצורה המצומצמת**.',
    reveal: {
      label: 'Check your answer',
      labelFr: 'Vérifie ta réponse',
      labelHe: 'בדקו את התשובה',
      answer: '$\\dfrac{5}{6} \\times \\dfrac{3}{5} = \\dfrac{15}{30} = \\dfrac{1}{2}$ m²\nThe cat sleeps on the sofa.',
      answerFr: '$\\dfrac{5}{6} \\times \\dfrac{3}{5} = \\dfrac{15}{30} = \\dfrac{1}{2}$ m²\nLe chat dort sur le canapé.',
      answerHe: '$\\dfrac{5}{6} \\times \\dfrac{3}{5} = \\dfrac{15}{30} = \\dfrac{1}{2}$ מ"ר\nהחתול ישן על הספה.',
    },
  },

  // ── CLOSE ─────────────────────────────────────────────────────────────────
  // 26. Checklist: slide 2's goals, with the key words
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
    content: '> Check your notebook: **5 written panels** and **1 drawing**.',
    contentFr: '> Vérifie ton cahier\u00a0: **5 encadrés recopiés** et **1 dessin**.',
    contentHe: '> בדקו את המחברת: **5 מסגרות מועתקות** ו-**ציור אחד**.',
    items: [
      { text: 'Find a part of a part: **of** means ×.', textFr: 'Trouver une partie d’une partie\u00a0: **de** (of) veut dire ×.', textHe: 'למצוא חלק של חלק: **של** (of) פירושו ×.' },
      { text: '**Multiply fractions**: the tops, then the bottoms.', textFr: '**Multiplier des fractions**\u00a0: les numérateurs, puis les dénominateurs.', textHe: '**לכפול שברים**: את המונים, ואז את המכנים.' },
      { text: '**Cancel** the answer, or **cross-cancel** before you multiply.', textFr: '**Simplifier** la réponse (cancel), ou **simplifier en croix** avant de multiplier.', textHe: '**לצמצם** את התשובה, או **לצמצם בהצלבה** לפני הכפל.' },
      { text: 'Know that × a **proper fraction** makes it smaller.', textFr: 'Savoir que × une **fraction propre** rend plus petit.', textHe: 'לדעת ש-× **שבר אמיתי** נותן תשובה קטנה יותר.' },
    ],
  },

  // 27. Exit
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
    title: 'Before You Go',
    titleFr: 'Avant de partir',
    titleHe: 'לפני שהולכים',
    subtitle: 'Work out $\\frac{3}{8} \\times \\frac{2}{5}$. Then find $\\frac{1}{3}$ of $\\frac{3}{4}$. Write each answer in its **simplest form**.',
    subtitleFr: 'Calcule $\\frac{3}{8} \\times \\frac{2}{5}$. Puis trouve $\\frac{1}{3}$ de $\\frac{3}{4}$. Écris chaque réponse sous sa **forme la plus simple**.',
    subtitleHe: 'חשבו $\\frac{3}{8} \\times \\frac{2}{5}$. אחר כך מצאו $\\frac{1}{3}$ של $\\frac{3}{4}$. כתבו כל תשובה **בצורה המצומצמת**.',
    reveal: {
      label: 'Answer',
      labelFr: 'Réponse',
      labelHe: 'תשובה',
      answer: '$\\dfrac{6}{40} = \\dfrac{3}{20}$, then $\\dfrac{3}{12} = \\dfrac{1}{4}$.',
      answerFr: '$\\dfrac{6}{40} = \\dfrac{3}{20}$, puis $\\dfrac{3}{12} = \\dfrac{1}{4}$.',
      answerHe: '$\\dfrac{6}{40} = \\dfrac{3}{20}$, ואחר כך $\\dfrac{3}{12} = \\dfrac{1}{4}$.',
    },
  },
]
