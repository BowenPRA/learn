// content/y7-math/U07_5/slides.js
// Year 7 Mathematics · 7.5 Making fraction calculations easier. A short
// lesson, about 40 minutes, 16 slides (Mr Bowen chose the shorter of two beat
// sheets, 3 December 2026). It keeps 7.1's equivalent fractions, 7.3's "of
// means ×" and cross-cancelling, and the cat.
// Source: Workbook Unit 7, Section 7.5 (pp. 97–100) and the Teacher Resource's
// 7.5 ideas; there is no Learner's Book for this unit. Every number used in
// class is original, so Exercise 7.5 is unspent. No homework slide.
//
// ENGLISH, FRENCH AND HEBREW (Mr Bowen, 3 December 2026, as on 7.1–7.4). Every
// string has an …Fr and an …He twin and no …Vn twin; the diagrams stay in
// English. Hebrew is right to left and its maths stays left to right (the
// player does both; maths in a Hebrew string is always KaTeX). Hebrew
// conventions as on 7.2–7.4: the plural imperative (כתבו, חשבו, פרקו); Mr
// Bowen = מר בואן; the English words a slide teaches stay beside the Hebrew,
// as in the French; answer letters are joined with ו-. The vote (5) sets
// `vote: true`, so A stays on the left in Hebrew. No Hebrew speaker has
// checked the Hebrew.
//
// THE ARC:
//   Factors       1/6 × 84 in your head (the starter). Small Steps: split the
//                 6, halve, a third (14). Factors (write). A vote (1/12 × 180:
//                 ÷ 3 ÷ 4 or ÷ 6 ÷ 6?) and its answer: factors multiply.
//                 Whiteboards.
//   One part      1/8 of 480 is 60, so 7/8? (asked first). One part first, or
//                 take one part away (write).
//   Tenths        Make the bottom 10 with an equivalent fraction (write).
//                 Whiteboards, any way. Right or Wrong?, standing. A deadpan
//                 word problem: Mr Bowen's cat photos. 7.3's cross-cancel, the
//                 Workbook's Questions 13–14.
//
// The goals slide (2) and the checklist (15) say the same things.
//
// COPY-DOWN: 3 written panels — factors (4), one part first (9), make the
// bottom 10 (10). No drawing. Each panel is the fact only; a line under it is
// read, not copied.
//
// WRITING RULE (the 2.5 density): one hook line, short sentences, and the body
// never repeats the write note, a label or the caption.
import { DIAGRAMS } from './diagrams.js'
import { SmallSteps } from './steps.jsx'
import { RightOrWrong } from './game.jsx'
import cat from './images/cat.jpg'

const TEAL = '#0087a8'
const PURPLE = '#5c2483'
const ORANGE = '#c25e12'
const GREEN = '#4a8b23'
const BLUE = '#1a5fa8'

export const slides = [
  // ════════════════════════════════════════════════════════════════════════
  // FACTORS — split the bottom
  // ════════════════════════════════════════════════════════════════════════

  // 1. Hero + starter: 1/6 × 84 in your head
  {
    layout: 'hero',
    color: BLUE,
    icon: 'Calculator',
    brand: 'Year 7 Mathematics',
    brandFr: 'Maths 7e année',
    brandHe: 'מתמטיקה · Year 7',
    eyebrow: 'Unit 7 · 7.5',
    eyebrowFr: 'Unité 7 · 7.5',
    eyebrowHe: 'יחידה 7 · 7.5',
    title: 'Easier Fraction Calculations',
    titleFr: 'Calculs de fractions plus faciles',
    titleHe: 'חישובי שברים בקלות',
    card: {
      icon: 'Pencil',
      badge: 'Starter',
      badgeFr: 'Pour commencer',
      badgeHe: 'משימת פתיחה',
      text: 'Work out $\\frac{1}{6} \\times 84$ in your head. Then write down **how** you did it.',
      textFr: 'Calcule $\\frac{1}{6} \\times 84$ de tête. Puis écris **comment** tu as fait.',
      textHe: 'חשבו $\\frac{1}{6} \\times 84$ בראש. אחר כך כתבו **איך** עשיתם את זה.',
    },
  },

  // 2. Today's goals (the checklist on slide 15 ticks off the same things)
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
    text: 'Make fraction calculations easy.',
    textFr: 'Rendre les calculs de fractions faciles.',
    textHe: 'לחשב שברים בקלות.',
    columns: [
      {
        heading: 'Split the bottom',
        headingFr: 'Décomposer le bas',
        headingHe: 'לפרק את המכנה',
        accent: ORANGE,
        icon: 'X',
        inlineSvg: DIAGRAMS.PIC_SPLIT,
        caption: 'Write 6 as $2 \\times 3$.',
        captionFr: 'Écrire 6 comme $2 \\times 3$.',
        captionHe: 'לכתוב 6 כ-$2 \\times 3$.',
      },
      {
        heading: 'One part first',
        headingFr: 'Une part d’abord',
        headingHe: 'קודם חלק אחד',
        accent: TEAL,
        icon: 'Layers',
        inlineSvg: DIAGRAMS.PIC_PART,
        caption: 'Find one part. Then multiply.',
        captionFr: 'Trouver une part. Puis multiplier.',
        captionHe: 'למצוא חלק אחד. ואז לכפול.',
      },
      {
        heading: 'Make the bottom 10',
        headingFr: 'Un 10 en bas',
        headingHe: 'מכנה 10',
        accent: GREEN,
        icon: 'Hash',
        inlineSvg: DIAGRAMS.PIC_TEN,
        caption: 'Change it to tenths.',
        captionFr: 'La changer en dixièmes.',
        captionHe: 'להפוך לעשיריות.',
      },
    ],
  },

  // 3. The stepper: say each number first (sum 1 is the starter)
  {
    layout: 'showcase',
    accent: ORANGE,
    icon: 'ListOrdered',
    eyebrow: 'Say it first',
    eyebrowFr: 'Dis-le d’abord',
    eyebrowHe: 'אמרו קודם',
    title: 'Small Steps',
    titleFr: 'Petites étapes',
    titleHe: 'צעדים קטנים',
    widget: SmallSteps,
    caption: 'Before each press, say what comes next.',
    captionFr: 'Avant chaque clic, dis ce qui vient ensuite.',
    captionHe: 'לפני כל לחיצה, אמרו מה בא אחר כך.',
  },

  // 4. Factors (write)
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'X',
    eyebrow: 'Key word',
    eyebrowFr: 'Mot clé',
    eyebrowHe: 'מילת מפתח',
    title: 'Split It Into Factors',
    titleFr: 'Décompose en facteurs',
    titleHe: 'פרקו לגורמים',
    ratio: 45,
    inlineSvg: DIAGRAMS.FACTORS,
    content: '$84 \\div 6$ is hard. $84 \\div 2$ is easy.',
    contentFr: '$84 \\div 6$, c’est dur. $84 \\div 2$, c’est facile.',
    contentHe: '$84 \\div 6$ זה קשה. $84 \\div 2$ זה קל.',
    notes: [
      {
        tone: 'write',
        text: '**Factors:** $6 = 2 \\times 3$, so 2 and 3 are factors of 6.\n$\\times \\dfrac{1}{6}$ is $\\div 2$, then $\\div 3$.',
        textFr: '**Facteurs (factors)\u00a0:** $6 = 2 \\times 3$, donc 2 et 3 sont des facteurs de 6.\n$\\times \\dfrac{1}{6}$, c’est $\\div 2$, puis $\\div 3$.',
        textHe: '**גורמים (factors):** $6 = 2 \\times 3$, לכן 2 ו-3 הם גורמים של 6.\n$\\times \\dfrac{1}{6}$ זה $\\div 2$, ואז $\\div 3$.',
      },
      {
        tone: 'info',
        badge: false,
        text: 'A **product** is the answer to a ×: $2 \\times 3$ is a product.',
        textFr: 'Un **produit** (product), c’est le résultat d’un ×\u00a0: $2 \\times 3$ est un produit.',
        textHe: '**מכפלה** (product) היא התוצאה של כפל: $2 \\times 3$ היא מכפלה.',
      },
    ],
  },

  // 5. Vote: 1/12 × 180, which steps?
  {
    layout: 'compare',
    accent: PURPLE,
    icon: 'Hand',
    vote: true,
    eyebrow: 'Vote with one hand',
    eyebrowFr: 'Vote avec une main',
    eyebrowHe: 'הצביעו ביד אחת',
    title: 'Which Steps?',
    titleFr: 'Quelles étapes\u00a0?',
    titleHe: 'אילו צעדים?',
    text: '$\\dfrac{1}{12} \\times 180$: which steps are right?',
    textFr: '$\\dfrac{1}{12} \\times 180$\u00a0: quelles étapes sont justes\u00a0?',
    textHe: '$\\dfrac{1}{12} \\times 180$: אילו צעדים נכונים?',
    columns: [
      { heading: 'A · left hand up', headingFr: 'A · main gauche levée', headingHe: 'A · יד שמאל למעלה', accent: BLUE, icon: 'Hand', inlineSvg: DIAGRAMS.ANS_34 },
      { heading: 'B · right hand up', headingFr: 'B · main droite levée', headingHe: 'B · יד ימין למעלה', accent: ORANGE, icon: 'Hand', inlineSvg: DIAGRAMS.ANS_66 },
    ],
  },

  // 6. Answer A: factors multiply
  {
    layout: 'split',
    accent: TEAL,
    icon: 'CheckCircle2',
    eyebrow: 'Answer: A',
    eyebrowFr: 'Réponse\u00a0: A',
    eyebrowHe: 'תשובה: A',
    title: 'Multiply, Don’t Add',
    titleFr: 'Multiplie, n’additionne pas',
    titleHe: 'כופלים, לא מחברים',
    ratio: 45,
    inlineSvg: DIAGRAMS.SPLIT_12,
    content: '**B** used $6 + 6 = 12$. Factors **multiply** to make 12: $3 \\times 4 = 12$.\n\n$6 \\times 6 = 36$, so B worked out $\\dfrac{1}{36}$ of 180.',
    contentFr: '**B** a utilisé $6 + 6 = 12$. Les facteurs se **multiplient** pour faire 12\u00a0: $3 \\times 4 = 12$.\n\n$6 \\times 6 = 36$, donc B a calculé $\\dfrac{1}{36}$ de 180.',
    contentHe: 'בתשובה **B** השתמשו ב-$6 + 6 = 12$. גורמים **נכפלים** ל-12: $3 \\times 4 = 12$.\n\n$6 \\times 6 = 36$, אז בתשובה B חישבו $\\dfrac{1}{36}$ מ-180.',
    reveal: {
      label: 'Another way?',
      labelFr: 'Une autre façon\u00a0?',
      labelHe: 'דרך אחרת?',
      answer: '$12 = 2 \\times 6$: ${180 \\div 2 \\div 6 = 15}$.',
      answerFr: '$12 = 2 \\times 6$\u00a0: ${180 \\div 2 \\div 6 = 15}$.',
      answerHe: '$12 = 2 \\times 6$: ${180 \\div 2 \\div 6 = 15}$.',
    },
  },

  // 7. Whiteboards: one part of a number
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'PenLine',
    eyebrow: 'Whiteboards',
    eyebrowFr: 'Ardoises',
    eyebrowHe: 'לוחות מחיקים',
    title: 'Split and Divide',
    titleFr: 'Décompose et divise',
    titleHe: 'פרקו וחלקו',
    ratio: 40,
    inlineSvg: DIAGRAMS.SUMS_A,
    content: 'Split the bottom into **factors**. Then divide, one step at a time.',
    contentFr: 'Décompose le dénominateur en **facteurs**. Puis divise, une étape à la fois.',
    contentHe: 'פרקו את המכנה ל**גורמים**. אחר כך חלקו, צעד אחרי צעד.',
    reveal: {
      label: 'Check your answers',
      labelFr: 'Vérifie tes réponses',
      labelHe: 'בדקו את התשובות',
      answer: '**a** ${132 \\div 2 \\div 2 = 33}$\n**b** ${144 \\div 2 \\div 3 = 24}$\n**c** ${240 \\div 3 \\div 5 = 16}$\n**d** ${480 \\div 2 \\div 2 \\div 2 = 60}$',
      answerFr: '**a** ${132 \\div 2 \\div 2 = 33}$\n**b** ${144 \\div 2 \\div 3 = 24}$\n**c** ${240 \\div 3 \\div 5 = 16}$\n**d** ${480 \\div 2 \\div 2 \\div 2 = 60}$',
      answerHe: '**a** ${132 \\div 2 \\div 2 = 33}$\n**b** ${144 \\div 2 \\div 3 = 24}$\n**c** ${240 \\div 3 \\div 5 = 16}$\n**d** ${480 \\div 2 \\div 2 \\div 2 = 60}$',
    },
  },

  // ════════════════════════════════════════════════════════════════════════
  // ONE PART — find one part first, or take one part away
  // ════════════════════════════════════════════════════════════════════════

  // 8. Ask first: 7/8 of 480 (no working on this slide)
  {
    layout: 'statement',
    accent: PURPLE,
    icon: 'HelpCircle',
    eyebrow: 'Think first',
    eyebrowFr: 'Réfléchis d’abord',
    eyebrowHe: 'חשבו קודם',
    title: 'Seven Eighths',
    titleFr: 'Sept huitièmes',
    titleHe: 'שבע שמיניות',
    label: 'Whiteboards',
    labelFr: 'Ardoises',
    labelHe: 'לוחות מחיקים',
    text: '${\\frac{1}{8} \\times 480 = 60}$, so ${\\frac{7}{8} \\times 480 = {?}}$',
    textFr: '${\\frac{1}{8} \\times 480 = 60}$, donc ${\\frac{7}{8} \\times 480 = {?}}$',
    textHe: '${\\frac{1}{8} \\times 480 = 60}$, אז ${\\frac{7}{8} \\times 480 = {?}}$',
    sub: 'Find **two** ways.',
    subFr: 'Trouve **deux** façons.',
    subHe: 'מצאו **שתי** דרכים.',
  },

  // 9. One part first (write)
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Layers',
    eyebrow: 'Key idea',
    eyebrowFr: 'L’idée clé',
    eyebrowHe: 'הרעיון המרכזי',
    title: 'One Part First',
    titleFr: 'Une part d’abord',
    titleHe: 'קודם חלק אחד',
    ratio: 45,
    inlineSvg: DIAGRAMS.SEVEN_EIGHTHS,
    notes: [
      {
        tone: 'write',
        text: '**One part first:** find one part, then × the top number.\nOr take one part away from the whole.',
        textFr: '**Une part d’abord (one part first)\u00a0:** trouve une part, puis × le numérateur.\nOu enlève une part au tout.',
        textHe: '**קודם חלק אחד (one part first):** מצאו חלק אחד, ואז כפלו במונה.\nאו החסירו חלק אחד מהשלם.',
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════════════
  // TENTHS — make the bottom 10, then choose the easy way
  // ════════════════════════════════════════════════════════════════════════

  // 10. Make the bottom 10 (write)
  {
    layout: 'split',
    accent: GREEN,
    icon: 'Hash',
    eyebrow: 'Another way',
    eyebrowFr: 'Une autre façon',
    eyebrowHe: 'דרך נוספת',
    title: 'Make the Bottom 10',
    titleFr: 'Mets 10 en bas',
    titleHe: 'מכנה 10',
    ratio: 45,
    inlineSvg: DIAGRAMS.TENTHS,
    content: '$\\div 10$ is the easiest division.',
    contentFr: '$\\div 10$, c’est la division la plus facile.',
    contentHe: '$\\div 10$ הוא החילוק הכי קל.',
    notes: [
      {
        tone: 'write',
        text: '**Make the bottom 10:** use an **equivalent fraction**. $\\dfrac{2}{5} = \\dfrac{4}{10}$',
        textFr: '**Mets 10 en bas (make the bottom 10)\u00a0:** prends une **fraction équivalente**. $\\dfrac{2}{5} = \\dfrac{4}{10}$',
        textHe: '**מכנה 10 (make the bottom 10):** השתמשו ב**שבר שקול**. $\\dfrac{2}{5} = \\dfrac{4}{10}$',
      },
      {
        tone: 'info',
        badge: false,
        text: 'Or 100: $\\dfrac{3}{20} = \\dfrac{15}{100}$.',
        textFr: 'Ou 100\u00a0: $\\dfrac{3}{20} = \\dfrac{15}{100}$.',
        textHe: 'או 100: $\\dfrac{3}{20} = \\dfrac{15}{100}$.',
      },
    ],
  },

  // 11. Whiteboards: any fraction, the easy way
  {
    layout: 'split',
    accent: GREEN,
    icon: 'PenLine',
    eyebrow: 'Whiteboards',
    eyebrowFr: 'Ardoises',
    eyebrowHe: 'לוחות מחיקים',
    title: 'Choose the Easy Way',
    titleFr: 'Choisis la façon facile',
    titleHe: 'בחרו את הדרך הקלה',
    ratio: 40,
    inlineSvg: DIAGRAMS.SUMS_B,
    content: 'Factors, one part first, or tenths: choose the easiest.',
    contentFr: 'Facteurs, une part d’abord, ou dixièmes\u00a0: choisis le plus facile.',
    contentHe: 'גורמים, קודם חלק אחד, או עשיריות: בחרו את הכי קל.',
    reveal: {
      label: 'Check your answers',
      labelFr: 'Vérifie tes réponses',
      labelHe: 'בדקו את התשובות',
      answer: '**a** $\\dfrac{6}{10}$: ${12 \\times 6 = 72}$\n**b** $\\dfrac{35}{100}$: ${4 \\times 35 = 140}$\n**c** ${350 - 35 = 315}$\n**d** ${240 - 20 = 220}$',
      answerFr: '**a** $\\dfrac{6}{10}$\u00a0: ${12 \\times 6 = 72}$\n**b** $\\dfrac{35}{100}$\u00a0: ${4 \\times 35 = 140}$\n**c** ${350 - 35 = 315}$\n**d** ${240 - 20 = 220}$',
      answerHe: '**a** $\\dfrac{6}{10}$: ${12 \\times 6 = 72}$\n**b** $\\dfrac{35}{100}$: ${4 \\times 35 = 140}$\n**c** ${350 - 35 = 315}$\n**d** ${240 - 20 = 220}$',
    },
  },

  // 12. Right or Wrong? The whole class, standing
  {
    layout: 'showcase',
    accent: GREEN,
    icon: 'Trophy',
    eyebrow: 'A game · everyone stands',
    eyebrowFr: 'Un jeu · tout le monde debout',
    eyebrowHe: 'משחק · כולם עומדים',
    title: 'Right or Wrong?',
    titleFr: 'Juste ou faux\u00a0?',
    titleHe: 'נכון או לא נכון?',
    widget: RightOrWrong,
    caption: '**Arms up:** right. **Arms down:** wrong. The last ones standing win a prize ticket!',
    captionFr: '**Bras en haut\u00a0:** juste. **Bras en bas\u00a0:** faux. Les derniers debout gagnent un ticket\u00a0!',
    captionHe: '**ידיים למעלה:** נכון. **ידיים למטה:** לא נכון. האחרונים שנשארים לעמוד זוכים בכרטיס פרס!',
  },

  // 13. Word problems: the cat photos (deadpan)
  {
    layout: 'split',
    accent: BLUE,
    icon: 'Sparkles',
    eyebrow: 'Word problems',
    eyebrowFr: 'Problèmes',
    eyebrowHe: 'בעיות מילוליות',
    title: 'Mr Bowen’s Cat Photos',
    titleFr: 'Les photos du chat',
    titleHe: 'התמונות של החתול',
    ratio: 50,
    image: cat,
    content: 'Mr Bowen has 360 photos of his cat. $\\dfrac{11}{12}$ of them are **blurry** (not clear).\n\nHow many are **not** blurry?',
    contentFr: 'M. Bowen a 360 photos de son chat. $\\dfrac{11}{12}$ sont **floues** (pas nettes).\n\nCombien ne sont **pas** floues\u00a0?',
    contentHe: 'למר בואן יש 360 תמונות של החתול שלו. $\\dfrac{11}{12}$ מהן **מטושטשות** (לא חדות).\n\nכמה תמונות **לא** מטושטשות?',
    reveal: {
      label: 'Answers',
      labelFr: 'Réponses',
      labelHe: 'תשובות',
      prompt: 'And: the cat sleeps for $\\dfrac{5}{6}$ of a day (24 hours). How many hours is it awake?',
      promptFr: 'Et\u00a0: le chat dort $\\dfrac{5}{6}$ de la journée (24 heures). Combien d’heures est-il réveillé\u00a0?',
      promptHe: 'ועוד: החתול ישן $\\dfrac{5}{6}$ מהיממה (24 שעות). כמה שעות הוא ער?',
      answer: '**1** $360 \\div 12 = 30$ photos. **2** $24 \\div 6 = 4$ hours. He took the 330 blurry photos in those 4 hours.',
      answerFr: '**1** $360 \\div 12 = 30$ photos. **2** $24 \\div 6 = 4$ heures. Les 330 photos floues datent de ces 4 heures.',
      answerHe: '**1** $360 \\div 12 = 30$ תמונות ו-**2** $24 \\div 6 = 4$ שעות. את 330 התמונות המטושטשות הוא צילם בארבע השעות האלה.',
    },
  },

  // 14. Remember 7.3: cross-cancel first (the Workbook's Questions 13–14)
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'X',
    eyebrow: 'Remember 7.3',
    eyebrowFr: 'Rappel de la 7.3',
    eyebrowHe: 'זוכרים מ-7.3',
    title: 'Cancel First',
    titleFr: 'Simplifie d’abord',
    titleHe: 'קודם מצמצמים',
    ratio: 45,
    inlineSvg: DIAGRAMS.CANCEL,
    content: 'Factors again! **Cross-cancel** first, and the numbers stay small.',
    contentFr: 'Encore des facteurs\u00a0! **Simplifie en croix** d’abord\u00a0: les nombres restent petits.',
    contentHe: 'שוב גורמים! קודם **צמצום בהצלבה**, והמספרים נשארים קטנים.',
    reveal: {
      label: 'Whiteboards',
      labelFr: 'Ardoises',
      labelHe: 'לוחות מחיקים',
      prompt: 'Cancel first: $\\dfrac{7}{12} \\times \\dfrac{4}{21}$',
      promptFr: 'Simplifie d’abord\u00a0: $\\dfrac{7}{12} \\times \\dfrac{4}{21}$',
      promptHe: 'צמצמו קודם: $\\dfrac{7}{12} \\times \\dfrac{4}{21}$',
      answer: '$\\dfrac{1}{3} \\times \\dfrac{1}{3} = \\dfrac{1}{9}$',
      answerFr: '$\\dfrac{1}{3} \\times \\dfrac{1}{3} = \\dfrac{1}{9}$',
      answerHe: '$\\dfrac{1}{3} \\times \\dfrac{1}{3} = \\dfrac{1}{9}$',
    },
  },

  // ── CLOSE ─────────────────────────────────────────────────────────────────
  // 15. Checklist: slide 2's goals, with the key words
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
    content: '> Check your notebook: **3 written panels**.',
    contentFr: '> Vérifie ton cahier\u00a0: **3 encadrés recopiés**.',
    contentHe: '> בדקו את המחברת: **3 מסגרות מועתקות**.',
    items: [
      { text: 'Split the bottom into **factors**: $\\times \\dfrac{1}{6}$ is $\\div 2$, then $\\div 3$.', textFr: 'Décomposer le dénominateur en **facteurs**\u00a0: $\\times \\dfrac{1}{6}$, c’est $\\div 2$, puis $\\div 3$.', textHe: 'לפרק את המכנה ל**גורמים**: $\\times \\dfrac{1}{6}$ זה $\\div 2$, ואז $\\div 3$.' },
      { text: 'Find **one part first**, then × the top number.', textFr: 'Trouver **une part d’abord**, puis × le numérateur.', textHe: 'למצוא **קודם חלק אחד**, ואז לכפול במונה.' },
      { text: 'Take one part away from the whole.', textFr: 'Enlever une part au tout.', textHe: 'להחסיר חלק אחד מהשלם.' },
      { text: 'Make the bottom 10 with an **equivalent fraction**.', textFr: 'Mettre 10 en bas avec une **fraction équivalente**.', textHe: 'להגיע למכנה 10 עם **שבר שקול**.' },
    ],
  },

  // 16. Exit
  {
    layout: 'hero',
    color: BLUE,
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
    subtitle: 'Work out $\\frac{1}{12} \\times 600$ and $\\frac{3}{20} \\times 800$. Show your **easy** steps.',
    subtitleFr: 'Calcule $\\frac{1}{12} \\times 600$ et $\\frac{3}{20} \\times 800$. Montre tes étapes **faciles**.',
    subtitleHe: 'חשבו $\\frac{1}{12} \\times 600$ ו-$\\frac{3}{20} \\times 800$. הראו את הצעדים **הקלים**.',
    reveal: {
      label: 'Answer',
      labelFr: 'Réponse',
      labelHe: 'תשובה',
      answer: '$600 \\div 3 \\div 4 = 50$, and $\\dfrac{15}{100}$: $8 \\times 15 = 120$',
      answerFr: '$600 \\div 3 \\div 4 = 50$, et $\\dfrac{15}{100}$\u00a0: $8 \\times 15 = 120$',
      answerHe: '$600 \\div 3 \\div 4 = 50$, ו-$\\dfrac{15}{100}$: $8 \\times 15 = 120$',
    },
  },
]
