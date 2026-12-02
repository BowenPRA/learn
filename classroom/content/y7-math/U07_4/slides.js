// content/y7-math/U07_4/slides.js
// Year 7 Mathematics · 7.4 Dividing fractions. One 50-minute period, 22
// slides, for Mr Bowen's class on 2 December 2026. It keeps 7.1's mixed
// numbers, 7.2's simplest form, 7.3's multiplying and its table, and the cat.
// Source: Workbook Unit 7, Section 7.4 (pp. 93–96) and the Teacher Resource's
// 7.4 ideas and resource sheet; there is no Learner's Book for this unit.
// Every number used in class is original, so Exercise 7.4 is unspent. No
// homework slide.
//
// ENGLISH, FRENCH AND HEBREW (Mr Bowen, 2 December 2026, as on 7.1–7.3). Every
// string has an …Fr and an …He twin and no …Vn twin; the diagrams stay in
// English. Hebrew is right to left and its maths stays left to right (the
// player does both). Hebrew conventions as on 7.2 and 7.3: the plural
// imperative (כתבו, חלקו, הפכו); Mr Bowen = מר בואן; the English words a
// slide teaches stay beside the Hebrew, as in the French; answer letters are
// joined with ו-. The votes (5, 11, 15) set `vote: true`, so A stays on the
// left in Hebrew. No Hebrew speaker has checked the Hebrew.
//
// 22 SLIDES (Mr Bowen chose the shorter of two beat sheets, 2 December): the
// reciprocal whiteboards became the reveal on slide 7; the mixed-number
// whiteboards and the coffee-glasses problem are in plan.js.
//
// THE ARC (the shape of 7.3):
//   How many fit  How many cups of 1/8 L in 3/4 L? (a guess, kept). How Many
//                 Cups?: pour one cup a press, 6. ÷ asks how many fit (write).
//                 A vote (1/3 ÷ 1/6: 1/18 or 2?) and its answer on bars.
//   Upside down   The reciprocal (write), with a quick check. Flip and
//                 Multiply: keep, change, flip, one move a press; sum 1 is the
//                 starter, 6 again. Dividing fractions (write). Whiteboards.
//                 A vote (which one turns?) and its answer: 2 2/5.
//   Bigger        What happens next? Mr Bowen's cat treats. How many days? (4).
//                 A vote (2/3 or 2/3 ÷ 5/6?). ÷ a proper fraction makes it
//                 bigger (write). × or ÷?, standing.
//   The book      7.3's table, asked first (width = area ÷ length), then drawn.
//                 A deadpan word problem: the cat's naps.
//
// The goals slide (2) and the checklist (21) say the same things.
//
// COPY-DOWN: 4 written panels — ÷ asks how many fit (4), reciprocal (7),
// dividing fractions (9), ÷ a proper fraction (16) — and 1 drawing: the table
// with its width (19). Each panel is the fact only; a line under it is read,
// not copied.
//
// WRITING RULE (the 2.5 density): one hook line, short sentences, and the body
// never repeats the write note, a label or the caption.
import { DIAGRAMS } from './diagrams.js'
import { HowManyCups } from './cups.jsx'
import { FlipAndMultiply } from './flip.jsx'
import { TreatsStory } from './story.jsx'
import { TimesOrDivide } from './game.jsx'
import coffee from './images/coffee.jpg'
import cat from './images/cat.jpg'

const TEAL = '#0087a8'
const PURPLE = '#5c2483'
const ORANGE = '#c25e12'
const GREEN = '#4a8b23'
const BLUE = '#1a5fa8'

export const slides = [
  // ════════════════════════════════════════════════════════════════════════
  // HOW MANY FIT — what ÷ asks
  // ════════════════════════════════════════════════════════════════════════

  // 1. Hero + starter: cups of coffee
  {
    layout: 'hero',
    color: PURPLE,
    icon: 'Divide',
    brand: 'Year 7 Mathematics',
    brandFr: 'Maths 7e année',
    brandHe: 'מתמטיקה · Year 7',
    eyebrow: 'Unit 7 · 7.4',
    eyebrowFr: 'Unité 7 · 7.4',
    eyebrowHe: 'יחידה 7 · 7.4',
    date: '2 Dec 2026',
    dateFr: '2 déc. 2026',
    dateHe: '2 בדצמבר 2026',
    title: 'Dividing Fractions',
    titleFr: 'Diviser des fractions',
    titleHe: 'חילוק שברים',
    card: {
      icon: 'Pencil',
      badge: 'Starter',
      badgeFr: 'Pour commencer',
      badgeHe: 'משימת פתיחה',
      text: 'Mr Bowen has $\\frac{3}{4}$ of a litre of coffee. One cup holds $\\frac{1}{8}$ of a litre. How many cups can he fill? **Guess** and write it down.',
      textFr: 'M. Bowen a $\\frac{3}{4}$ de litre de café. Une tasse contient $\\frac{1}{8}$ de litre. Combien de tasses peut-il remplir\u00a0? **Devine** et écris-le.',
      textHe: 'למר בואן יש $\\frac{3}{4}$ ליטר קפה. בכוס אחת יש $\\frac{1}{8}$ ליטר. כמה כוסות הוא יכול למלא? **נחשו** וכתבו את הניחוש.',
    },
  },

  // 2. Today's goals (the checklist on slide 21 ticks off the same things)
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
    text: 'Divide by a fraction.',
    textFr: 'Diviser par une fraction.',
    textHe: 'לחלק בשבר.',
    columns: [
      {
        heading: 'How many fit?',
        headingFr: 'Combien de fois\u00a0?',
        headingHe: 'כמה נכנסים?',
        accent: TEAL,
        icon: 'Coffee',
        inlineSvg: DIAGRAMS.PIC_FIT,
        caption: 'Count how many pieces fit.',
        captionFr: 'Compter combien de morceaux rentrent.',
        captionHe: 'לספור כמה חלקים נכנסים.',
      },
      {
        heading: 'Upside down',
        headingFr: 'À l’envers',
        headingHe: 'הפוך',
        accent: PURPLE,
        icon: 'FlipVertical',
        inlineSvg: DIAGRAMS.PIC_FLIP,
        caption: 'Turn a fraction upside down.',
        captionFr: 'Retourner une fraction.',
        captionHe: 'להפוך שבר.',
      },
      {
        heading: 'Multiply',
        headingFr: 'Multiplier',
        headingHe: 'כפל',
        accent: ORANGE,
        icon: 'X',
        inlineSvg: DIAGRAMS.PIC_TIMES,
        caption: 'Change ÷ to ×, then multiply.',
        captionFr: 'Changer ÷ en ×, puis multiplier.',
        captionHe: 'להחליף ÷ ב-×, ואז לכפול.',
      },
    ],
  },

  // 3. The stepper: say each move first (sum 1 is the starter)
  {
    layout: 'showcase',
    accent: TEAL,
    icon: 'Coffee',
    eyebrow: 'Say it first',
    eyebrowFr: 'Dis-le d’abord',
    eyebrowHe: 'אמרו קודם',
    title: 'How Many Cups?',
    titleFr: 'Combien de tasses\u00a0?',
    titleHe: 'כמה כוסות?',
    widget: HowManyCups,
    caption: 'Before each press, say what happens next. Then check your guess.',
    captionFr: 'Avant chaque clic, dis ce qui va se passer. Puis vérifie ta réponse.',
    captionHe: 'לפני כל לחיצה, אמרו מה יקרה. אחר כך בדקו את הניחוש.',
  },

  // 4. ÷ asks how many fit (write), beside a real cà phê sữa đá
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Divide',
    eyebrow: 'Key idea',
    eyebrowFr: 'L’idée clé',
    eyebrowHe: 'הרעיון המרכזי',
    title: 'Divide: How Many Fit?',
    titleFr: 'Diviser\u00a0: combien de fois\u00a0?',
    titleHe: 'חילוק: כמה נכנסים?',
    ratio: 50,
    image: coffee,
    content: '6 cups of $\\dfrac{1}{8}$ L fill $\\dfrac{3}{4}$ L.',
    contentFr: '6 tasses de $\\dfrac{1}{8}$ L remplissent $\\dfrac{3}{4}$ L.',
    contentHe: '6 כוסות של $\\dfrac{1}{8}$ ליטר ממלאות $\\dfrac{3}{4}$ ליטר.',
    notes: [
      {
        tone: 'write',
        text: '**÷** asks: how many fit?\n$\\dfrac{3}{4} \\div \\dfrac{1}{8} = 6$',
        textFr: '**÷** demande\u00a0: combien de fois ça rentre\u00a0?\n$\\dfrac{3}{4} \\div \\dfrac{1}{8} = 6$',
        textHe: '**÷** שואל: כמה פעמים זה נכנס?\n$\\dfrac{3}{4} \\div \\dfrac{1}{8} = 6$',
      },
      {
        tone: 'info',
        badge: false,
        text: '$6 \\div 2 = 3$: three 2s fit in 6.',
        textFr: '$6 \\div 2 = 3$\u00a0: 2 rentre 3 fois dans 6.',
        textHe: '$6 \\div 2 = 3$: המספר 2 נכנס 3 פעמים ב-6.',
      },
    ],
  },

  // 5. Vote: 1/3 ÷ 1/6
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
    text: 'Divide: $\\dfrac{1}{3} \\div \\dfrac{1}{6}$',
    textFr: 'Calcule\u00a0: $\\dfrac{1}{3} \\div \\dfrac{1}{6}$',
    textHe: 'חלקו: $\\dfrac{1}{3} \\div \\dfrac{1}{6}$',
    columns: [
      { heading: 'A · left hand up', headingFr: 'A · main gauche levée', headingHe: 'A · יד שמאל למעלה', accent: BLUE, icon: 'Hand', inlineSvg: DIAGRAMS.ANS_118 },
      { heading: 'B · right hand up', headingFr: 'B · main droite levée', headingHe: 'B · יד ימין למעלה', accent: ORANGE, icon: 'Hand', inlineSvg: DIAGRAMS.ANS_2 },
    ],
  },

  // 6. Answer B, on bars
  {
    layout: 'split',
    accent: TEAL,
    icon: 'CheckCircle2',
    eyebrow: 'Answer: B',
    eyebrowFr: 'Réponse\u00a0: B',
    eyebrowHe: 'תשובה: B',
    title: 'Two Sixths Fit',
    titleFr: 'Deux sixièmes rentrent',
    titleHe: 'שתי שישיות נכנסות',
    ratio: 40,
    inlineSvg: DIAGRAMS.THIRD_SIXTHS,
    content: '**A** multiplied: $\\dfrac{1}{3} \\times \\dfrac{1}{6} = \\dfrac{1}{18}$.\n\nHow many sixths fit in a third? **2**.\n\nThe answer is bigger than both fractions!',
    contentFr: '**A** a multiplié\u00a0: $\\dfrac{1}{3} \\times \\dfrac{1}{6} = \\dfrac{1}{18}$.\n\nCombien de sixièmes dans un tiers\u00a0? **2**.\n\nLa réponse est plus grande que les deux fractions\u00a0!',
    contentHe: 'בתשובה **A** כפלו: $\\dfrac{1}{3} \\times \\dfrac{1}{6} = \\dfrac{1}{18}$.\n\nכמה שישיות נכנסות בשליש? **2**.\n\nהתשובה גדולה משני השברים!',
  },

  // ════════════════════════════════════════════════════════════════════════
  // UPSIDE DOWN — the reciprocal, then keep, change, flip
  // ════════════════════════════════════════════════════════════════════════

  // 7. Reciprocal (write), with a quick check in the reveal
  {
    layout: 'split',
    accent: PURPLE,
    icon: 'FlipVertical',
    eyebrow: 'Key words',
    eyebrowFr: 'Mots clés',
    eyebrowHe: 'מילות מפתח',
    title: 'Upside Down: the Reciprocal',
    titleFr: 'À l’envers\u00a0: l’inverse',
    titleHe: 'הפוך: השבר ההופכי',
    ratio: 45,
    inlineSvg: DIAGRAMS.RECIPROCAL,
    content: 'The top and the bottom swap places.',
    contentFr: 'Le haut et le bas changent de place.',
    contentHe: 'המונה והמכנה מתחלפים.',
    notes: [
      {
        tone: 'write',
        text: '**Reciprocal:** a fraction turned **upside down**.',
        textFr: '**L’inverse (reciprocal)\u00a0:** une fraction retournée **à l’envers (upside down)**.',
        textHe: '**השבר ההופכי (reciprocal):** השבר **הפוך (upside\u00a0down)**.',
      },
      {
        tone: 'info',
        badge: false,
        text: 'The reciprocal of $\\dfrac{1}{8}$ is $\\dfrac{8}{1} = 8$.',
        textFr: 'L’inverse de $\\dfrac{1}{8}$ est $\\dfrac{8}{1} = 8$.',
        textHe: 'ההופכי של $\\dfrac{1}{8}$ הוא $\\dfrac{8}{1} = 8$.',
      },
    ],
    reveal: {
      label: 'Quick check',
      labelFr: 'Vérifie vite',
      labelHe: 'בדיקה מהירה',
      prompt: 'The reciprocal of $\\dfrac{3}{5}$? Of $\\dfrac{1}{6}$? Of $4$?',
      promptFr: 'L’inverse de $\\dfrac{3}{5}$\u00a0? De $\\dfrac{1}{6}$\u00a0? De $4$\u00a0?',
      promptHe: 'מהו ההופכי של $\\dfrac{3}{5}$? של $\\dfrac{1}{6}$? של $4$?',
      answer: '$\\dfrac{5}{3}$, then $6$, then $\\dfrac{1}{4}$',
      answerFr: '$\\dfrac{5}{3}$, puis $6$, puis $\\dfrac{1}{4}$',
      answerHe: '$\\dfrac{5}{3}$, אחר כך $6$, אחר כך $\\dfrac{1}{4}$',
    },
  },

  // 8. The stepper: keep, change, flip (sum 1 is the starter)
  {
    layout: 'showcase',
    accent: ORANGE,
    icon: 'FlipVertical',
    eyebrow: 'Say it first',
    eyebrowFr: 'Dis-le d’abord',
    eyebrowHe: 'אמרו קודם',
    title: 'Flip and Multiply',
    titleFr: 'Retourne et multiplie',
    titleHe: 'הפכו וכפלו',
    widget: FlipAndMultiply,
    caption: 'Keep, change, flip. Before each press, say what happens next.',
    captionFr: 'Garde, change, retourne. Avant chaque clic, dis ce qui va se passer.',
    captionHe: 'השאירו, החליפו, הפכו. לפני כל לחיצה, אמרו מה יקרה.',
  },

  // 9. Dividing fractions (write)
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'Divide',
    eyebrow: 'The method',
    eyebrowFr: 'La méthode',
    eyebrowHe: 'השיטה',
    title: 'Keep, Change, Flip',
    titleFr: 'Garde, change, retourne',
    titleHe: 'השאירו, החליפו, הפכו',
    ratio: 45,
    inlineSvg: DIAGRAMS.DIVIDE_RULE,
    content: 'The same answer as the cups: 6.',
    contentFr: 'La même réponse qu’avec les tasses\u00a0: 6.',
    contentHe: 'אותה תשובה כמו בכוסות: 6.',
    notes: [
      {
        tone: 'write',
        text: '**Dividing fractions:** turn the second fraction upside down. Then multiply.',
        textFr: '**Diviser des fractions (dividing fractions)\u00a0:** retourne la deuxième fraction. Puis multiplie.',
        textHe: '**חילוק שברים (dividing\u00a0fractions):** הפכו את השבר השני. אחר כך כפלו.',
      },
      {
        tone: 'info',
        badge: false,
        text: '$\\div \\dfrac{1}{8}$ is the same as $\\times 8$.',
        textFr: '$\\div \\dfrac{1}{8}$, c’est pareil que $\\times 8$.',
        textHe: '$\\div \\dfrac{1}{8}$ זה כמו $\\times 8$.',
      },
    ],
  },

  // 10. Whiteboards: four divisions, proper answers
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'PenLine',
    eyebrow: 'Whiteboards',
    eyebrowFr: 'Ardoises',
    eyebrowHe: 'לוחות מחיקים',
    title: 'Divide These',
    titleFr: 'Divise',
    titleHe: 'חלקו את התרגילים',
    ratio: 40,
    inlineSvg: DIAGRAMS.SUMS_A,
    content: 'Keep, change, flip. Then **simplify**.',
    contentFr: 'Garde, change, retourne. Puis **simplifie**.',
    contentHe: 'השאירו, החליפו, הפכו. אחר כך **צמצמו**.',
    reveal: {
      label: 'Check your answers',
      labelFr: 'Vérifie tes réponses',
      labelHe: 'בדקו את התשובות',
      answer: '**a** $\\dfrac{3}{10}$, **b** $\\dfrac{12}{24} = \\dfrac{1}{2}$\n**c** $\\dfrac{6}{9} = \\dfrac{2}{3}$, **d** $\\dfrac{24}{45} = \\dfrac{8}{15}$',
      answerFr: '**a** $\\dfrac{3}{10}$, **b** $\\dfrac{12}{24} = \\dfrac{1}{2}$\n**c** $\\dfrac{6}{9} = \\dfrac{2}{3}$, **d** $\\dfrac{24}{45} = \\dfrac{8}{15}$',
      answerHe: '**a** $\\dfrac{3}{10}$ ו-**b** $\\dfrac{12}{24} = \\dfrac{1}{2}$\n**c** $\\dfrac{6}{9} = \\dfrac{2}{3}$ ו-**d** $\\dfrac{24}{45} = \\dfrac{8}{15}$',
    },
  },

  // 11. Vote: which one turns upside down?
  {
    layout: 'compare',
    accent: PURPLE,
    icon: 'Hand',
    vote: true,
    eyebrow: 'Vote with one hand',
    eyebrowFr: 'Vote avec une main',
    eyebrowHe: 'הצביעו ביד אחת',
    title: 'Which One Turns?',
    titleFr: 'Laquelle se retourne\u00a0?',
    titleHe: 'איזה שבר הופכים?',
    text: 'What comes next? $\\dfrac{3}{5} \\div \\dfrac{1}{4} =$',
    textFr: 'Quelle est la suite\u00a0? $\\dfrac{3}{5} \\div \\dfrac{1}{4} =$',
    textHe: 'מה בא אחר כך? $\\dfrac{3}{5} \\div \\dfrac{1}{4} =$',
    columns: [
      { heading: 'A · left hand up', headingFr: 'A · main gauche levée', headingHe: 'A · יד שמאל למעלה', accent: BLUE, icon: 'Hand', inlineSvg: DIAGRAMS.ANS_FLIPFIRST },
      { heading: 'B · right hand up', headingFr: 'B · main droite levée', headingHe: 'B · יד ימין למעלה', accent: ORANGE, icon: 'Hand', inlineSvg: DIAGRAMS.ANS_FLIPSECOND },
    ],
  },

  // 12. Answer B: only the second turns; a mixed number at the end
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'CheckCircle2',
    eyebrow: 'Answer: B',
    eyebrowFr: 'Réponse\u00a0: B',
    eyebrowHe: 'תשובה: B',
    title: 'Only the Second One Turns',
    titleFr: 'Seule la deuxième se retourne',
    titleHe: 'הופכים רק את השני',
    ratio: 40,
    inlineSvg: DIAGRAMS.FLIP_WHICH,
    content: '**A** turned the first fraction.\n\n**Keep** the first. **Flip** the second.\n\nTop bigger than the bottom? Write a **mixed number**.',
    contentFr: '**A** a retourné la première fraction.\n\n**Garde** la première. **Retourne** la deuxième.\n\nLe haut plus grand que le bas\u00a0? Écris un **nombre mixte**.',
    contentHe: 'בתשובה **A** הפכו את השבר הראשון.\n\n**השאירו** את הראשון. **הפכו** את השני.\n\nהמונה גדול מהמכנה? כתבו **מספר מעורב**.',
  },

  // ════════════════════════════════════════════════════════════════════════
  // BIGGER — ÷ a proper fraction
  // ════════════════════════════════════════════════════════════════════════

  // 13. What happens next? Mr Bowen's cat treats, one panel per press (deadpan)
  {
    layout: 'showcase',
    accent: BLUE,
    icon: 'Sparkles',
    eyebrow: 'What happens next?',
    eyebrowFr: 'Que se passe-t-il ensuite\u00a0?',
    eyebrowHe: 'מה יקרה אחר כך?',
    title: 'Mr Bowen’s Cat Treats',
    titleFr: 'Les friandises du chat',
    titleHe: 'החטיפים של החתול',
    widget: TreatsStory,
    caption: 'Before each step, **predict**: what happens next?',
    captionFr: 'Avant chaque étape, **prédis** (predict)\u00a0: que se passe-t-il ensuite\u00a0?',
    captionHe: 'לפני כל שלב, **נחשו מראש** (predict): מה יקרה אחר כך?',
  },

  // 14. How many days?
  {
    layout: 'split',
    accent: BLUE,
    icon: 'HelpCircle',
    eyebrow: 'Whiteboards',
    eyebrowFr: 'Ardoises',
    eyebrowHe: 'לוחות מחיקים',
    title: 'How Many Days?',
    titleFr: 'Combien de jours\u00a0?',
    titleHe: 'כמה ימים?',
    ratio: 45,
    inlineSvg: DIAGRAMS.TREATS,
    content: 'How many days do the treats last?\n\nDivide, then **simplify**.',
    contentFr: 'Les friandises durent combien de jours\u00a0?\n\nDivise, puis **simplifie**.',
    contentHe: 'לכמה ימים יספיקו החטיפים?\n\nחלקו, ואז **צמצמו**.',
    reveal: {
      label: 'Answer',
      labelFr: 'Réponse',
      labelHe: 'תשובה',
      answer: '$\\dfrac{3}{4} \\times \\dfrac{16}{3} = \\dfrac{48}{12} = 4$\n4 days. December has 31.',
      answerFr: '$\\dfrac{3}{4} \\times \\dfrac{16}{3} = \\dfrac{48}{12} = 4$\n4 jours. Décembre en a 31.',
      answerHe: '$\\dfrac{3}{4} \\times \\dfrac{16}{3} = \\dfrac{48}{12} = 4$\n4 ימים. בדצמבר יש 31.',
    },
  },

  // 15. Vote: which is bigger?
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
      { heading: 'A · left hand up', headingFr: 'A · main gauche levée', headingHe: 'A · יד שמאל למעלה', accent: BLUE, icon: 'Hand', inlineSvg: DIAGRAMS.ANS_23 },
      { heading: 'B · right hand up', headingFr: 'B · main droite levée', headingHe: 'B · יד ימין למעלה', accent: ORANGE, icon: 'Hand', inlineSvg: DIAGRAMS.ANS_23D56 },
    ],
  },

  // 16. Answer B: ÷ a proper fraction makes it bigger (write)
  {
    layout: 'split',
    accent: TEAL,
    icon: 'ArrowUp',
    eyebrow: 'Answer: B',
    eyebrowFr: 'Réponse\u00a0: B',
    eyebrowHe: 'תשובה: B',
    title: 'Divide, and It Gets Bigger',
    titleFr: 'Diviser, et ça grandit',
    titleHe: 'מחלקים, וזה גדל',
    ratio: 45,
    inlineSvg: DIAGRAMS.BIGGER,
    content: 'In 7.3: × a proper fraction made it smaller.',
    contentFr: 'En 7.3\u00a0: × une fraction propre rendait plus petit.',
    contentHe: 'ב-7.3: × שבר אמיתי נתן תשובה קטנה יותר.',
    notes: [
      {
        tone: 'write',
        text: '÷ a **proper fraction**: the answer gets **bigger**.',
        textFr: '÷ une **fraction propre** (proper fraction)\u00a0: la réponse devient **plus grande**.',
        textHe: '÷ **שבר אמיתי** (proper\u00a0fraction): התשובה נעשית **גדולה יותר**.',
      },
      {
        tone: 'info',
        badge: false,
        text: '$\\dfrac{2}{3} \\div \\dfrac{5}{6} = \\dfrac{12}{15} = \\dfrac{4}{5}$, more than $\\dfrac{2}{3}$.',
        textFr: '$\\dfrac{2}{3} \\div \\dfrac{5}{6} = \\dfrac{12}{15} = \\dfrac{4}{5}$, plus que $\\dfrac{2}{3}$.',
        textHe: '$\\dfrac{2}{3} \\div \\dfrac{5}{6} = \\dfrac{12}{15} = \\dfrac{4}{5}$, יותר מ-$\\dfrac{2}{3}$.',
      },
    ],
  },

  // 17. × or ÷? The whole class, standing
  {
    layout: 'showcase',
    accent: GREEN,
    icon: 'Trophy',
    eyebrow: 'A game · everyone stands',
    eyebrowFr: 'Un jeu · tout le monde debout',
    eyebrowHe: 'משחק · כולם עומדים',
    title: '× or ÷?',
    titleFr: '× ou ÷\u00a0?',
    titleHe: '× או ÷?',
    widget: TimesOrDivide,
    caption: '**Arms up:** ×. **Arms down:** ÷. The last ones standing win a prize ticket!',
    captionFr: '**Bras en haut\u00a0:** ×. **Bras en bas\u00a0:** ÷. Les derniers debout gagnent un ticket\u00a0!',
    captionHe: '**ידיים למעלה:** ×. **ידיים למטה:** ÷. האחרונים שנשארים לעמוד זוכים בכרטיס פרס!',
  },

  // ════════════════════════════════════════════════════════════════════════
  // THE BOOK — the table's width, then a word problem
  // ════════════════════════════════════════════════════════════════════════

  // 18. Ask first: the table's width (no working on this slide)
  {
    layout: 'statement',
    accent: PURPLE,
    icon: 'Square',
    eyebrow: 'Think first',
    eyebrowFr: 'Réfléchis d’abord',
    eyebrowHe: 'חשבו קודם',
    title: 'The Table Again',
    titleFr: 'Encore la table',
    titleHe: 'שוב השולחן',
    label: 'Width = area ÷ length',
    labelFr: 'Largeur = aire ÷ longueur',
    labelHe: 'רוחב = שטח ÷ אורך',
    text: 'Mr Bowen’s table has an **area** of $\\dfrac{8}{15}$ m². It is $\\dfrac{4}{5}$ m long. How **wide** is it?',
    textFr: 'La table de M. Bowen a une **aire** de $\\dfrac{8}{15}$ m² et $\\dfrac{4}{5}$ m de long. Sa **largeur** (width)\u00a0?',
    textHe: 'לשולחן של מר בואן יש **שטח** של $\\dfrac{8}{15}$ מ"ר. האורך שלו $\\dfrac{4}{5}$ מטר. מה ה**רוחב** (width) שלו?',
  },

  // 19. Put it together: draw the table with its width
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'Pencil',
    eyebrow: 'Put it together · draw this',
    eyebrowFr: 'En résumé · à dessiner',
    eyebrowHe: 'מסכמים · ציירו',
    title: 'Width From the Area',
    titleFr: 'La largeur à partir de l’aire',
    titleHe: 'רוחב מתוך השטח',
    ratio: 50,
    inlineSvg: DIAGRAMS.AREA_WIDTH,
    drawThis: true,
    content: 'Draw the table and label it. Then write:\n\nWidth = $\\dfrac{8}{15} \\div \\dfrac{4}{5}$\n$= \\dfrac{8}{15} \\times \\dfrac{5}{4} = \\dfrac{40}{60} = \\dfrac{2}{3}\\text{ m}$\n\nIt is the table from 7.3!',
    contentFr: 'Dessine la table et écris ses mesures. Puis écris\u00a0:\n\nLargeur = $\\dfrac{8}{15} \\div \\dfrac{4}{5}$\n$= \\dfrac{8}{15} \\times \\dfrac{5}{4} = \\dfrac{40}{60} = \\dfrac{2}{3}\\text{ m}$\n\nC’est la table de la 7.3\u00a0!',
    contentHe: 'ציירו את השולחן וסמנו את המידות. אחר כך כתבו:\n\nרוחב = $\\dfrac{8}{15} \\div \\dfrac{4}{5}$\n$= \\dfrac{8}{15} \\times \\dfrac{5}{4} = \\dfrac{40}{60} = \\dfrac{2}{3}\\text{ m}$\n\nזה השולחן מ-7.3!',
  },

  // 20. The cat's naps
  {
    layout: 'split',
    accent: GREEN,
    icon: 'Moon',
    eyebrow: 'Word problem',
    eyebrowFr: 'Problème',
    eyebrowHe: 'בעיה מילולית',
    title: 'The Cat’s Naps',
    titleFr: 'Les siestes du chat',
    titleHe: 'התנומות של החתול',
    ratio: 50,
    image: cat,
    content: 'Mr Bowen’s cat sleeps for $\\dfrac{2}{3}$ of a day. One nap is $\\dfrac{1}{12}$ of a day.\n\nHow many naps is that?',
    contentFr: 'Le chat de M. Bowen dort $\\dfrac{2}{3}$ de la journée. Une sieste dure $\\dfrac{1}{12}$ de journée.\n\nÇa fait combien de siestes\u00a0?',
    contentHe: 'החתול של מר בואן ישן $\\dfrac{2}{3}$ מהיום. תנומה אחת היא $\\dfrac{1}{12}$ מהיום.\n\nכמה תנומות זה?',
    reveal: {
      label: 'Check your answer',
      labelFr: 'Vérifie ta réponse',
      labelHe: 'בדקו את התשובה',
      answer: '$\\dfrac{2}{3} \\times \\dfrac{12}{1} = \\dfrac{24}{3} = 8$\n8 naps. It is a busy cat.',
      answerFr: '$\\dfrac{2}{3} \\times \\dfrac{12}{1} = \\dfrac{24}{3} = 8$\n8 siestes. C’est un chat très occupé.',
      answerHe: '$\\dfrac{2}{3} \\times \\dfrac{12}{1} = \\dfrac{24}{3} = 8$\n8 תנומות. זה חתול עסוק מאוד.',
    },
  },

  // ── CLOSE ─────────────────────────────────────────────────────────────────
  // 21. Checklist: slide 2's goals, with the key words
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
      { text: 'Know what **÷** asks: how many fit?', textFr: 'Savoir ce que demande **÷**\u00a0: combien de fois ça rentre\u00a0?', textHe: 'לדעת מה **÷** שואל: כמה פעמים זה נכנס?' },
      { text: 'Turn a fraction **upside down**: its **reciprocal**.', textFr: 'Retourner une fraction **à l’envers**\u00a0: son **inverse**.', textHe: 'להפוך שבר: **השבר ההופכי**.' },
      { text: '**Divide fractions**: keep, change, flip, then multiply.', textFr: '**Diviser des fractions**\u00a0: garde, change, retourne, puis multiplie.', textHe: '**לחלק שברים**: להשאיר, להחליף, להפוך, ואז לכפול.' },
      { text: 'Know that ÷ a **proper fraction** makes it bigger.', textFr: 'Savoir que ÷ une **fraction propre** rend plus grand.', textHe: 'לדעת ש-÷ **שבר אמיתי** נותן תשובה גדולה יותר.' },
    ],
  },

  // 22. Exit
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
    titleFr: 'Avant de t’en aller',
    titleHe: 'לפני שהולכים',
    subtitle: 'Work out $\\frac{5}{6} \\div \\frac{2}{3}$ as a **mixed number**. Then write the **reciprocal** of $\\frac{4}{7}$.',
    subtitleFr: 'Calcule $\\frac{5}{6} \\div \\frac{2}{3}$ en **nombre mixte**. Puis écris l’**inverse** de $\\frac{4}{7}$.',
    subtitleHe: 'חשבו $\\frac{5}{6} \\div \\frac{2}{3}$ כ**מספר מעורב**. אחר כך כתבו את **ההופכי** של $\\frac{4}{7}$.',
    reveal: {
      label: 'Answer',
      labelFr: 'Réponse',
      labelHe: 'תשובה',
      answer: '$\\dfrac{5}{6} \\times \\dfrac{3}{2} = \\dfrac{15}{12} = \\dfrac{5}{4} = 1\\dfrac{1}{4}$, then $\\dfrac{7}{4}$.',
      answerFr: '$\\dfrac{5}{6} \\times \\dfrac{3}{2} = \\dfrac{15}{12} = \\dfrac{5}{4} = 1\\dfrac{1}{4}$, puis $\\dfrac{7}{4}$.',
      answerHe: '$\\dfrac{5}{6} \\times \\dfrac{3}{2} = \\dfrac{15}{12} = \\dfrac{5}{4} = 1\\dfrac{1}{4}$, ואחר כך $\\dfrac{7}{4}$.',
    },
  },
]
