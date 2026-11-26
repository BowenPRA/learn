// content/y7-math/U07_2/slides.js
// Year 7 Mathematics · 7.2 Part 2, Adding mixed numbers. One 50-minute period,
// Friday 27 November, the day after 7.2 Part 1 (Adding Fractions, U07_2a). It
// keeps using 7.1 Part 1's pizzas, equivalent fractions and improper fractions. Source: Workbook Unit 7, Section 7.2
// (pp. 83–87) and the Teacher Resource's 7.2 ideas; there is no Learner's Book
// for this unit. Every number used in class is original, so Exercise 7.2 is
// unspent. No homework slide (Homework 14, pages 5–8, practises this lesson).
//
// ENGLISH, FRENCH AND HEBREW (Mr Bowen, 25 November: Hebrew for his Hebrew-
// speaking students). Every string has an …Fr and an …He twin and no …Vn twin;
// the diagrams stay in English. Hebrew is right to left and its maths stays
// left to right (the player does both). Hebrew conventions: the plural
// imperative throughout (כתבו, חברו, הביאו למכנה משותף); Mr Bowen = מר בואן;
// the English words a slide teaches stay beside the Hebrew, as in the French.
// The two votes (12, 15) set `vote: true`, so A stays on the left in Hebrew.
// No Hebrew speaker has checked the Hebrew yet.
//
// DIFFERENT DENOMINATORS, THE EASY ONES (Mr Bowen, 25 November): one bottom is
// a multiple of the other (1/2 + 1/4, 1/3 + 4/9, 3/4 + 3/8), plus one where both
// change (1/2 + 1/3, into sixths). The lowest common multiple of any pair waits.
//
// THE ARC (the shape of Coffee, Carbon and Stars, 3.4 Tides, 5.2, 7.1):
//   Split it     Mr Bowen eats 1¾ pizzas on Friday and 2¾ on Saturday (a
//                guess, kept for later). Add Them Up: whole pizzas to one side,
//                part pizzas to the other, one move a press. Collecting like
//                terms (the Workbook's key word, and 2.3's). Estimate first,
//                "between 5 and 6". Whiteboards. Simplest form on bars.
//   A new whole  What happens next? Mr Bowen's leftovers: two lots of 1¾. Add
//                Them Up again: the slices fill a new box. More than one whole.
//                Back to the starter (4½, not 3 6/8). A vote (3⅔ + 1⅔: 4 4/6 or
//                5⅓?) and its answer. Whiteboards.
//   Same bottoms A vote (1/2 + 1/4: 2/6 or 3/4?) settled on bars. Different
//                denominators. Add Them Up a third time: the slices are cut to
//                the same size. Whiteboards. Right or Wrong?, standing.
//   The book     The Workbook's question words ("Is he correct? Explain your
//                answer."). Draw the split boxes with a new whole. Three deadpan
//                word problems, each sillier: phở, the cat's sleep, the cat's
//                garden.
//
// The goals slide (2) and the checklist (25) say the same three things; the
// starter comes back on slide 11 and the leftovers on slide 9.
//
// COPY-DOWN: 4 written panels — adding mixed numbers (4), simplest form (7),
// more than one whole (10), different denominators (16) — and 1 drawing: the
// split boxes for 5⅗ + 2⅘ (21). Each panel is the fact only; a line under it is
// read, not copied.
//
// WRITING RULE (the 2.5 density): one hook line, short sentences, and the body
// never repeats the write note, a label or the caption.
import { DIAGRAMS } from './diagrams.js'
import { AddPlain, AddCarry, AddDifferent } from './add.jsx'
import { LeftoversStory } from './story.jsx'
import { RightOrWrong } from './game.jsx'
import pho from './images/pho.jpg'
import cat from './images/cat.jpg'

const TEAL = '#0087a8'
const PURPLE = '#5c2483'
const ORANGE = '#c25e12'
const GREEN = '#4a8b23'
const BLUE = '#1a5fa8'

export const slides = [
  // ════════════════════════════════════════════════════════════════════════
  // SPLIT IT — wholes with wholes, fractions with fractions
  // ════════════════════════════════════════════════════════════════════════

  // 1. Hero + starter: Friday and Saturday
  {
    layout: 'hero',
    color: PURPLE,
    icon: 'Plus',
    brand: 'Year 7 Mathematics',
    brandFr: 'Maths 7e année',
    brandHe: 'מתמטיקה · Year 7',
    date: '27 Nov 2026',
    dateFr: '27 nov. 2026',
    dateHe: '27 בנובמבר 2026',
    eyebrow: 'Unit 7 · 7.2 · Part 2',
    eyebrowFr: 'Unité 7 · 7.2 · Partie 2',
    eyebrowHe: 'יחידה 7 · 7.2 · חלק 2',
    title: 'Adding Mixed Numbers',
    titleFr: 'Additionner des nombres mixtes',
    titleHe: 'חיבור מספרים מעורבים',
    card: {
      icon: 'Pencil',
      badge: 'Starter',
      badgeFr: 'Pour commencer',
      badgeHe: 'משימת פתיחה',
      text: 'Mr Bowen eats $1\\frac{3}{4}$ pizzas on Friday and $2\\frac{3}{4}$ pizzas on Saturday. How many pizzas is that? **Guess** and write it down.',
      textFr: 'M. Bowen mange $1\\frac{3}{4}$ pizza vendredi et $2\\frac{3}{4}$ pizzas samedi. Combien de pizzas en tout ? **Devine** et écris-le.',
      textHe: 'מר בואן אוכל $1\\frac{3}{4}$ פיצות ביום שישי ו-$2\\frac{3}{4}$ פיצות בשבת. כמה פיצות זה? **נחשו** וכתבו את הניחוש.',
    },
  },

  // 2. Today's goals (the checklist on slide 25 ticks off the same three)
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
    text: 'Add mixed numbers, step by step.',
    textFr: 'Additionner des nombres mixtes, étape par étape.',
    textHe: 'לחבר מספרים מעורבים, צעד אחר צעד.',
    columns: [
      {
        heading: 'Split it',
        headingFr: 'Séparer',
        headingHe: 'הפרידו',
        accent: TEAL,
        icon: 'Layers',
        inlineSvg: DIAGRAMS.PIC_SPLIT,
        caption: 'Add the wholes, then the parts.',
        captionFr: 'Les entiers, puis les parts.',
        captionHe: 'חברו את השלמים, ואז את החלקים.',
      },
      {
        heading: 'A new whole',
        headingFr: 'Un nouvel entier',
        headingHe: 'שלם חדש',
        accent: ORANGE,
        icon: 'Circle',
        inlineSvg: DIAGRAMS.PIC_NEWWHOLE,
        caption: 'Turn extra parts into a whole.',
        captionFr: 'Des parts en trop font un entier.',
        captionHe: 'הפכו חלקים עודפים לשלם.',
      },
      {
        heading: 'Same size pieces',
        headingFr: 'Des parts égales',
        headingHe: 'חלקים באותו גודל',
        accent: BLUE,
        icon: 'Equal',
        inlineSvg: DIAGRAMS.PIC_SAMEBOTTOM,
        caption: 'Make the bottoms the same first.',
        captionFr: 'D’abord, les mêmes dénominateurs.',
        captionHe: 'קודם הביאו למכנה משותף.',
      },
    ],
  },

  // 3. The stepper: say each move first
  {
    layout: 'showcase',
    accent: TEAL,
    icon: 'Layers',
    eyebrow: 'Say it first',
    eyebrowFr: 'Dis-le d’abord',
    eyebrowHe: 'אמרו קודם',
    title: 'Add Them Up',
    titleFr: 'Additionne-les',
    titleHe: 'חברו אותם',
    widget: AddPlain,
    caption: 'Before each press, say the next move: how many wholes? Which fraction?',
    captionFr: 'Avant chaque clic, dis l’étape suivante : combien d’entiers ? Quelle fraction ?',
    captionHe: 'לפני כל לחיצה, אמרו את הצעד הבא: כמה שלמים? איזה שבר?',
  },

  // 4. Collecting like terms (write): the Workbook's split boxes
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Layers',
    eyebrow: 'Key words',
    eyebrowFr: 'Mots clés',
    eyebrowHe: 'מילות מפתח',
    title: 'Collecting Like Terms',
    titleFr: 'Regrouper les termes semblables',
    titleHe: 'כינוס איברים דומים',
    ratio: 45,
    inlineSvg: DIAGRAMS.SPLIT_METHOD,
    content: 'Wholes with wholes. Fractions with fractions.',
    contentFr: 'Les entiers avec les entiers. Les fractions avec les fractions.',
    contentHe: 'שלמים עם שלמים. שברים עם שברים.',
    notes: [
      {
        tone: 'write',
        text: '**Adding mixed numbers:**\n1 Add the whole numbers.\n2 Add the fractions.\n3 Put them together.',
        textFr: '**Additionner des nombres mixtes (adding mixed numbers) :**\n1 Ajoute les nombres entiers.\n2 Ajoute les fractions.\n3 Assemble-les.',
        textHe: '**חיבור מספרים מעורבים (adding mixed numbers):**\n1 חברו את המספרים השלמים.\n2 חברו את השברים.\n3 צרפו אותם יחד.',
      },
      {
        tone: 'info',
        badge: false,
        text: 'This is **collecting like terms**, like $2x + 3y + x = 3x + 3y$ in Unit 2.',
        textFr: 'C’est **regrouper les termes semblables (collecting like terms)**, comme $2x + 3y + x = 3x + 3y$ dans l’unité 2.',
        textHe: 'זה **כינוס איברים דומים (collecting like terms)**, כמו $2x + 3y + x = 3x + 3y$ ביחידה 2.',
      },
    ],
  },

  // 5. English check: estimate, and "between"
  {
    layout: 'showcase',
    accent: PURPLE,
    icon: 'MessageSquare',
    eyebrow: 'English check',
    eyebrowFr: 'Point d’anglais',
    eyebrowHe: 'רגע של אנגלית',
    title: 'Estimate First',
    titleFr: 'Estime d’abord',
    titleHe: 'קודם אומדן',
    inlineSvg: DIAGRAMS.ESTIMATE,
    caption: '**Estimate** = a quick answer. **Between 5 and 6** = more than 5, less than 6.',
    captionFr: '**Estimate** = une réponse rapide (estimer). **Between 5 and 6** = plus que 5, moins que 6.',
    captionHe: '**Estimate** = תשובה מהירה (אומדן). **Between 5 and 6** = יותר מ-5, פחות מ-6.',
  },

  // 6. Whiteboards: four sums with the same denominator, estimate first
  {
    layout: 'split',
    accent: GREEN,
    icon: 'PenLine',
    eyebrow: 'Whiteboards',
    eyebrowFr: 'Ardoises',
    eyebrowHe: 'לוחות מחיקים',
    title: 'Estimate, Then Add',
    titleFr: 'Estime, puis additionne',
    titleHe: 'אומדן, ואז חיבור',
    ratio: 40,
    inlineSvg: DIAGRAMS.PLAIN_SUMS,
    content: 'First: **between** which two whole numbers?\n\nThen add.',
    contentFr: 'D’abord : **entre** quels nombres entiers ?\n\nPuis additionne.',
    contentHe: 'קודם: **בין** אילו שני מספרים שלמים?\n\nאחר כך חברו.',
    reveal: {
      label: 'Check your answers',
      labelFr: 'Vérifie tes réponses',
      labelHe: 'בדקו את התשובות',
      answer: '**a** $5\\dfrac{5}{7}$ and **b** $5\\dfrac{2}{3}$: between 5 and 6\n**c** $7\\dfrac{7}{10}$ and **d** $7\\dfrac{7}{9}$: between 7 and 8',
      answerFr: '**a** $5\\dfrac{5}{7}$ et **b** $5\\dfrac{2}{3}$ : entre 5 et 6\n**c** $7\\dfrac{7}{10}$ et **d** $7\\dfrac{7}{9}$ : entre 7 et 8',
      answerHe: '**a** $5\\dfrac{5}{7}$ ו-**b** $5\\dfrac{2}{3}$: בין 5 ל-6\n**c** $7\\dfrac{7}{10}$ ו-**d** $7\\dfrac{7}{9}$: בין 7 ל-8',
    },
  },

  // 7. Simplest form (write), on bars
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Divide',
    eyebrow: 'Key words',
    eyebrowFr: 'Mots clés',
    eyebrowHe: 'מילות מפתח',
    title: 'Simplest Form',
    titleFr: 'La forme la plus simple',
    titleHe: 'הצורה המצומצמת',
    ratio: 45,
    inlineSvg: DIAGRAMS.SIMPLEST,
    content: 'The same amount, with the smallest numbers.',
    contentFr: 'La même quantité, avec les plus petits nombres.',
    contentHe: 'אותה כמות, עם המספרים הכי קטנים.',
    notes: [
      {
        tone: 'write',
        text: '**Simplest form:** divide the top and the bottom by the same number, until you cannot.',
        textFr: '**La forme la plus simple (simplest form) :** divise le haut et le bas par le même nombre, jusqu’à ce que ce soit impossible.',
        textHe: '**הצורה המצומצמת (simplest form):** חלקו את המונה ואת המכנה באותו מספר, עד שאי אפשר יותר.',
      },
      {
        tone: 'info',
        badge: false,
        text: '$2\\dfrac{6}{10} = 2\\dfrac{3}{5}$. The whole number does not change.',
        textFr: '$2\\dfrac{6}{10} = 2\\dfrac{3}{5}$. Le nombre entier ne change pas.',
        textHe: '$2\\dfrac{6}{10} = 2\\dfrac{3}{5}$. המספר השלם לא משתנה.',
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════════════
  // A NEW WHOLE — when the fractions make more than 1
  // ════════════════════════════════════════════════════════════════════════

  // 8. What happens next? Mr Bowen's leftovers, one panel per press (deadpan)
  {
    layout: 'showcase',
    accent: BLUE,
    icon: 'Sparkles',
    eyebrow: 'What happens next?',
    eyebrowFr: 'Que se passe-t-il ensuite ?',
    eyebrowHe: 'מה יקרה אחר כך?',
    title: 'Mr Bowen’s Leftovers',
    titleFr: 'Les restes de M. Bowen',
    titleHe: 'השאריות של מר בואן',
    widget: LeftoversStory,
    caption: 'Before each step, **predict**: what happens next?',
    captionFr: 'Avant chaque étape, **prédis** : que se passe-t-il ensuite ?',
    captionHe: 'לפני כל שלב, **נחשו מראש**: מה יקרה אחר כך?',
  },

  // 9. The stepper again: the slices fill a new box
  {
    layout: 'showcase',
    accent: ORANGE,
    icon: 'Circle',
    eyebrow: 'Say it first',
    eyebrowFr: 'Dis-le d’abord',
    eyebrowHe: 'אמרו קודם',
    title: 'A New Whole',
    titleFr: 'Un nouvel entier',
    titleHe: 'שלם חדש',
    widget: AddCarry,
    caption: 'Watch the slices. When do they make **a new whole**?',
    captionFr: 'Regarde les parts. Quand font-elles **un nouvel entier** ?',
    captionHe: 'הסתכלו על החתיכות. מתי הן יוצרות **שלם חדש**?',
  },

  // 10. More than one whole (write)
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'Circle',
    eyebrow: 'The method',
    eyebrowFr: 'La méthode',
    eyebrowHe: 'השיטה',
    title: 'More Than One Whole',
    titleFr: 'Plus d’un entier',
    titleHe: 'יותר משלם אחד',
    ratio: 45,
    inlineSvg: DIAGRAMS.MORE_THAN_ONE,
    content: 'Both fractions are **more than a half**, so they make **more than 1**.',
    contentFr: 'Les deux fractions sont **plus grandes qu’un demi**, donc elles font **plus de 1**.',
    contentHe: 'שני השברים **גדולים מחצי**, ולכן יחד הם **יותר מ-1**.',
    notes: [
      {
        tone: 'write',
        text: '**More than one whole:** change the fraction to a mixed number. Then add it to the wholes.',
        textFr: '**Plus d’un entier (more than one whole) :** transforme la fraction en nombre mixte. Puis ajoute-la aux entiers.',
        textHe: '**יותר משלם אחד (more than one whole):** הפכו את השבר למספר מעורב. אחר כך חברו אותו לשלמים.',
      },
      {
        tone: 'info',
        badge: false,
        text: '$2\\dfrac{4}{5} + 3\\dfrac{4}{5} = 5 + 1\\dfrac{3}{5} = 6\\dfrac{3}{5}$',
        textFr: '$2\\dfrac{4}{5} + 3\\dfrac{4}{5} = 5 + 1\\dfrac{3}{5} = 6\\dfrac{3}{5}$',
        textHe: '$2\\dfrac{4}{5} + 3\\dfrac{4}{5} = 5 + 1\\dfrac{3}{5} = 6\\dfrac{3}{5}$',
      },
    ],
  },

  // 11. Back to the starter
  {
    layout: 'split',
    accent: PURPLE,
    icon: 'Target',
    eyebrow: 'Back to the starter',
    eyebrowFr: 'Retour au début',
    eyebrowHe: 'חזרה לפתיחה',
    title: 'Friday and Saturday',
    titleFr: 'Vendredi et samedi',
    titleHe: 'שישי ושבת',
    ratio: 45,
    inlineSvg: DIAGRAMS.STARTER_PIZZAS,
    content: 'Look at your guess. Now add it, step by step.',
    contentFr: 'Regarde ta réponse. Maintenant, calcule étape par étape.',
    contentHe: 'הסתכלו על הניחוש שלכם. עכשיו חברו, צעד אחר צעד.',
    reveal: {
      label: 'Answer',
      labelFr: 'Réponse',
      labelHe: 'תשובה',
      answer: '$1 + 2 = 3$, and $\\dfrac{3}{4} + \\dfrac{3}{4} = \\dfrac{6}{4} = 1\\dfrac{1}{2}$\nSo $4\\dfrac{1}{2}$ pizzas. Not $3\\dfrac{6}{8}$!',
      answerFr: '$1 + 2 = 3$, et $\\dfrac{3}{4} + \\dfrac{3}{4} = \\dfrac{6}{4} = 1\\dfrac{1}{2}$\nDonc $4\\dfrac{1}{2}$ pizzas. Pas $3\\dfrac{6}{8}$ !',
      answerHe: '$1 + 2 = 3$, ו-$\\dfrac{3}{4} + \\dfrac{3}{4} = \\dfrac{6}{4} = 1\\dfrac{1}{2}$\nאז $4\\dfrac{1}{2}$ פיצות. לא $3\\dfrac{6}{8}$!',
    },
  },

  // 12. Vote: 3⅔ + 1⅔
  {
    layout: 'compare',
    accent: PURPLE,
    icon: 'Hand',
    vote: true,
    eyebrow: 'Vote with one hand',
    eyebrowFr: 'Vote avec une main',
    eyebrowHe: 'הצביעו ביד אחת',
    title: 'Which Is Right?',
    titleFr: 'Laquelle est juste ?',
    titleHe: 'איזו תשובה נכונה?',
    text: 'Add: $3\\dfrac{2}{3} + 1\\dfrac{2}{3}$',
    textFr: 'Calcule : $3\\dfrac{2}{3} + 1\\dfrac{2}{3}$',
    textHe: 'חברו: $3\\dfrac{2}{3} + 1\\dfrac{2}{3}$',
    columns: [
      { heading: 'A · left hand up', headingFr: 'A · main gauche levée', headingHe: 'A · יד שמאל למעלה', accent: BLUE, icon: 'Hand', inlineSvg: DIAGRAMS.ANS_446 },
      { heading: 'B · right hand up', headingFr: 'B · main droite levée', headingHe: 'B · יד ימין למעלה', accent: ORANGE, icon: 'Hand', inlineSvg: DIAGRAMS.ANS_513 },
    ],
  },

  // 13. Answer B
  {
    layout: 'split',
    accent: TEAL,
    icon: 'CheckCircle2',
    eyebrow: 'Answer: B',
    eyebrowFr: 'Réponse : B',
    eyebrowHe: 'תשובה: B',
    title: 'Three Thirds Make a Whole',
    titleFr: 'Trois tiers font un entier',
    titleHe: 'שלושה שלישים הם שלם',
    ratio: 40,
    inlineSvg: DIAGRAMS.THIRDS_WORKING,
    content: '**A** added the bottoms: $3 + 3 = 6$.\n\nNever add the bottoms.',
    contentFr: '**A** a ajouté les dénominateurs : $3 + 3 = 6$.\n\nNe les ajoute jamais.',
    contentHe: 'בתשובה **A** חיברו את המכנים: $3 + 3 = 6$.\n\nאף פעם אל תחברו את המכנים.',
  },

  // 14. Whiteboards: the fractions make more than 1, or simplify
  {
    layout: 'split',
    accent: GREEN,
    icon: 'CheckCircle2',
    eyebrow: 'Whiteboards',
    eyebrowFr: 'Ardoises',
    eyebrowHe: 'לוחות מחיקים',
    title: 'Add These',
    titleFr: 'Additionne',
    titleHe: 'חברו את התרגילים',
    ratio: 40,
    inlineSvg: DIAGRAMS.CARRY_SUMS,
    content: 'Write each answer in its **simplest form**.',
    contentFr: 'Écris chaque réponse sous sa **forme la plus simple**.',
    contentHe: 'כתבו כל תשובה **בצורה המצומצמת**.',
    reveal: {
      label: 'Check your answers',
      labelFr: 'Vérifie tes réponses',
      labelHe: 'בדקו את התשובות',
      answer: '**a** $5\\dfrac{6}{8} = 5\\dfrac{3}{4}$, **b** $5 + 1\\dfrac{1}{5} = 6\\dfrac{1}{5}$\n**c** $5 + 1\\dfrac{4}{6} = 6\\dfrac{2}{3}$, **d** $7 + 1\\dfrac{6}{10} = 8\\dfrac{3}{5}$',
      answerFr: '**a** $5\\dfrac{6}{8} = 5\\dfrac{3}{4}$, **b** $5 + 1\\dfrac{1}{5} = 6\\dfrac{1}{5}$\n**c** $5 + 1\\dfrac{4}{6} = 6\\dfrac{2}{3}$, **d** $7 + 1\\dfrac{6}{10} = 8\\dfrac{3}{5}$',
      answerHe: '**a** $5\\dfrac{6}{8} = 5\\dfrac{3}{4}$ ו-**b** $5 + 1\\dfrac{1}{5} = 6\\dfrac{1}{5}$\n**c** $5 + 1\\dfrac{4}{6} = 6\\dfrac{2}{3}$ ו-**d** $7 + 1\\dfrac{6}{10} = 8\\dfrac{3}{5}$',
    },
  },

  // ════════════════════════════════════════════════════════════════════════
  // SAME SIZE PIECES — different denominators
  // ════════════════════════════════════════════════════════════════════════

  // 15. Vote: 1/2 + 1/4
  {
    layout: 'compare',
    accent: PURPLE,
    icon: 'Hand',
    vote: true,
    eyebrow: 'Vote with one hand',
    eyebrowFr: 'Vote avec une main',
    eyebrowHe: 'הצביעו ביד אחת',
    title: 'Halves and Quarters',
    titleFr: 'Demis et quarts',
    titleHe: 'חצאים ורבעים',
    text: 'Add: $\\dfrac{1}{2} + \\dfrac{1}{4}$',
    textFr: 'Calcule : $\\dfrac{1}{2} + \\dfrac{1}{4}$',
    textHe: 'חברו: $\\dfrac{1}{2} + \\dfrac{1}{4}$',
    columns: [
      { heading: 'A · left hand up', headingFr: 'A · main gauche levée', headingHe: 'A · יד שמאל למעלה', accent: BLUE, icon: 'Hand', inlineSvg: DIAGRAMS.ANS_26 },
      { heading: 'B · right hand up', headingFr: 'B · main droite levée', headingHe: 'B · יד ימין למעלה', accent: ORANGE, icon: 'Hand', inlineSvg: DIAGRAMS.ANS_34 },
    ],
  },

  // 16. Answer B, on bars: different denominators (write)
  {
    layout: 'split',
    accent: BLUE,
    icon: 'Equal',
    eyebrow: 'Answer: B',
    eyebrowFr: 'Réponse : B',
    eyebrowHe: 'תשובה: B',
    title: 'Different Denominators',
    titleFr: 'Dénominateurs différents',
    titleHe: 'מכנים שונים',
    ratio: 45,
    inlineSvg: DIAGRAMS.SAME_BOTTOM,
    content: 'Add only pieces of **the same size**.',
    contentFr: 'On n’additionne que des parts de **même taille**.',
    contentHe: 'חברו רק חלקים **באותו גודל**.',
    notes: [
      {
        tone: 'write',
        text: '**Different denominators:** make the bottoms the same first. Then add the tops.',
        textFr: '**Dénominateurs différents (different denominators) :** d’abord, rends les dénominateurs égaux. Puis ajoute les numérateurs.',
        textHe: '**מכנים שונים (different denominators):** קודם הביאו את השברים למכנה משותף. אחר כך חברו את המונים.',
      },
      {
        tone: 'info',
        badge: false,
        text: '$\\dfrac{1}{2} + \\dfrac{1}{4} = \\dfrac{2}{4} + \\dfrac{1}{4} = \\dfrac{3}{4}$. Never add the bottoms.',
        textFr: '$\\dfrac{1}{2} + \\dfrac{1}{4} = \\dfrac{2}{4} + \\dfrac{1}{4} = \\dfrac{3}{4}$. N’ajoute jamais les dénominateurs.',
        textHe: '$\\dfrac{1}{2} + \\dfrac{1}{4} = \\dfrac{2}{4} + \\dfrac{1}{4} = \\dfrac{3}{4}$. אף פעם אל תחברו את המכנים.',
      },
    ],
  },

  // 17. The stepper a third time: cut to the same size
  {
    layout: 'showcase',
    accent: BLUE,
    icon: 'Grid3x3',
    eyebrow: 'Say it first',
    eyebrowFr: 'Dis-le d’abord',
    eyebrowHe: 'אמרו קודם',
    title: 'Same Size Slices',
    titleFr: 'Des parts de même taille',
    titleHe: 'חתיכות באותו גודל',
    widget: AddDifferent,
    caption: 'Before the cut: how many slices will each pizza have?',
    captionFr: 'Avant la coupe : combien de parts aura chaque pizza ?',
    captionHe: 'לפני החיתוך: לכמה חתיכות תחולק כל פיצה?',
  },

  // 18. Whiteboards: different denominators
  {
    layout: 'split',
    accent: GREEN,
    icon: 'CheckCircle2',
    eyebrow: 'Whiteboards',
    eyebrowFr: 'Ardoises',
    eyebrowHe: 'לוחות מחיקים',
    title: 'Make Them the Same',
    titleFr: 'Rends-les égaux',
    titleHe: 'מכנה משותף',
    ratio: 40,
    inlineSvg: DIAGRAMS.DIFF_SUMS,
    content: 'Make the bottoms the same first. Then add.',
    contentFr: 'D’abord, rends les dénominateurs égaux. Puis additionne.\n\n**d** : sixths = sixièmes.',
    contentHe: 'קודם הביאו למכנה משותף. אחר כך חברו.\n\n**d**: sixths = שישיות.',
    reveal: {
      label: 'Check your answers',
      labelFr: 'Vérifie tes réponses',
      labelHe: 'בדקו את התשובות',
      answer: '**a** $5\\dfrac{7}{8}$, **b** $5\\dfrac{7}{9}$\n**c** $5 + \\dfrac{9}{8} = 6\\dfrac{1}{8}$, **d** $3 + \\dfrac{7}{6} = 4\\dfrac{1}{6}$',
      answerFr: '**a** $5\\dfrac{7}{8}$, **b** $5\\dfrac{7}{9}$\n**c** $5 + \\dfrac{9}{8} = 6\\dfrac{1}{8}$, **d** $3 + \\dfrac{7}{6} = 4\\dfrac{1}{6}$',
      answerHe: '**a** $5\\dfrac{7}{8}$ ו-**b** $5\\dfrac{7}{9}$\n**c** $5 + \\dfrac{9}{8} = 6\\dfrac{1}{8}$ ו-**d** $3 + \\dfrac{7}{6} = 4\\dfrac{1}{6}$',
    },
  },

  // 19. Right or Wrong? The whole class, standing
  {
    layout: 'showcase',
    accent: GREEN,
    icon: 'Trophy',
    eyebrow: 'A game · everyone stands',
    eyebrowFr: 'Un jeu · tout le monde debout',
    eyebrowHe: 'משחק · כולם עומדים',
    title: 'Right or Wrong?',
    titleFr: 'Juste ou faux ?',
    titleHe: 'נכון או לא נכון?',
    widget: RightOrWrong,
    caption: '**Arms up:** right. **Arms down:** wrong. The last ones standing win a prize ticket!',
    captionFr: '**Bras en haut :** juste. **Bras en bas :** faux. Les derniers debout gagnent un ticket !',
    captionHe: '**ידיים למעלה:** נכון. **ידיים למטה:** לא נכון. האחרונים שנשארים לעמוד זוכים בכרטיס פרס!',
  },

  // ════════════════════════════════════════════════════════════════════════
  // THE BOOK — its question words, a drawing, and three word problems
  // ════════════════════════════════════════════════════════════════════════

  // 20. English check: the Workbook's question words
  {
    layout: 'split',
    accent: PURPLE,
    icon: 'MessageSquare',
    eyebrow: 'English check',
    eyebrowFr: 'Point d’anglais',
    eyebrowHe: 'רגע של אנגלית',
    title: 'The Workbook’s Questions',
    titleFr: 'Les questions du cahier',
    titleHe: 'השאלות בחוברת',
    ratio: 40,
    inlineSvg: DIAGRAMS.BOOK_WORDS,
    content: 'Mr Bowen says: $2\\dfrac{1}{2} + 1\\dfrac{1}{2} = 3$\n\nIs he correct? Explain your answer.',
    contentFr: 'M. Bowen dit : $2\\dfrac{1}{2} + 1\\dfrac{1}{2} = 3$\n\nA-t-il raison ? Explique ta réponse.',
    contentHe: 'מר בואן אומר: $2\\dfrac{1}{2} + 1\\dfrac{1}{2} = 3$\n\nהאם הוא צודק? הסבירו את התשובה.',
    reveal: {
      label: 'Answer',
      labelFr: 'Réponse',
      labelHe: 'תשובה',
      answer: 'No, because $\\dfrac{1}{2} + \\dfrac{1}{2} = 1$. So the answer is $2 + 1 + 1 = 4$.',
      answerFr: 'No, because… (Non, parce que) $\\dfrac{1}{2} + \\dfrac{1}{2} = 1$. Donc la réponse est $2 + 1 + 1 = 4$.',
      answerHe: 'לא, כי (No, because) $\\dfrac{1}{2} + \\dfrac{1}{2} = 1$. אז התשובה היא $2 + 1 + 1 = 4$.',
    },
  },

  // 21. Put it together: draw the split boxes with a new whole
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'Pencil',
    eyebrow: 'Put it together · draw this',
    eyebrowFr: 'En résumé · à dessiner',
    eyebrowHe: 'מסכמים · ציירו',
    title: 'Split, Add, Put Together',
    titleFr: 'Sépare, ajoute, assemble',
    titleHe: 'הפרידו, חברו, צרפו',
    ratio: 40,
    inlineSvg: DIAGRAMS.DRAW_THIS,
    drawThis: true,
    content: 'Copy every box: the split, the two rows and the answer.',
    contentFr: 'Recopie toutes les cases : la séparation, les deux lignes et la réponse.',
    contentHe: 'העתיקו את כל התיבות: ההפרדה, שתי השורות והתשובה.',
  },

  // 22. Phở: the fractions make exactly 1
  {
    layout: 'split',
    accent: GREEN,
    icon: 'Soup',
    eyebrow: 'Word problem',
    eyebrowFr: 'Problème',
    eyebrowHe: 'בעיה מילולית',
    title: 'Mr Bowen’s Phở',
    titleFr: 'Le phở de M. Bowen',
    titleHe: 'מרק הפו של מר בואן',
    ratio: 50,
    image: pho,
    content: 'Mr Bowen eats $2\\dfrac{3}{8}$ bowls of phở for breakfast and $1\\dfrac{5}{8}$ bowls for lunch.\n\nHow many bowls is that **altogether**?',
    contentFr: 'M. Bowen mange $2\\dfrac{3}{8}$ bols de phở au petit-déjeuner et $1\\dfrac{5}{8}$ bol au déjeuner.\n\nCombien de bols **en tout** (altogether) ?',
    contentHe: 'מר בואן אוכל $2\\dfrac{3}{8}$ קערות פו לארוחת בוקר ו-$1\\dfrac{5}{8}$ קערות לארוחת צהריים.\n\nכמה קערות זה **בסך הכול** (altogether)?',
    reveal: {
      label: 'Check your answer',
      labelFr: 'Vérifie ta réponse',
      labelHe: 'בדקו את התשובה',
      answer: '$2 + 1 = 3$, and $\\dfrac{3}{8} + \\dfrac{5}{8} = \\dfrac{8}{8} = 1$. So **4** bowls.\n\nHe does not eat dinner.',
      answerFr: '$2 + 1 = 3$, et $\\dfrac{3}{8} + \\dfrac{5}{8} = \\dfrac{8}{8} = 1$. Donc **4** bols.\n\nIl ne dîne pas.',
      answerHe: '$2 + 1 = 3$, ו-$\\dfrac{3}{8} + \\dfrac{5}{8} = \\dfrac{8}{8} = 1$. אז **4** קערות.\n\nהוא לא אוכל ארוחת ערב.',
    },
  },

  // 23. The cat's sleep: halves and quarters, "Is he correct?"
  {
    layout: 'split',
    accent: GREEN,
    icon: 'Hourglass',
    eyebrow: 'Word problem',
    eyebrowFr: 'Problème',
    eyebrowHe: 'בעיה מילולית',
    title: 'Mr Bowen’s Cat',
    titleFr: 'Le chat de M. Bowen',
    titleHe: 'החתול של מר בואן',
    ratio: 50,
    image: cat,
    content: 'Mr Bowen’s cat sleeps $7\\dfrac{1}{2}$ hours in the morning and $8\\dfrac{3}{4}$ hours in the afternoon.\n\nHe says: “My cat sleeps **more than** 16 hours.” Is he correct? Explain your answer.',
    contentFr: 'Le chat de M. Bowen dort $7\\dfrac{1}{2}$ heures le matin et $8\\dfrac{3}{4}$ heures l’après-midi.\n\nIl dit : « Mon chat dort **plus de** 16 heures. » A-t-il raison ? Explique.',
    contentHe: 'החתול של מר בואן ישן $7\\dfrac{1}{2}$ שעות בבוקר ו-$8\\dfrac{3}{4}$ שעות אחר הצהריים.\n\nמר בואן אומר: "החתול שלי ישן **יותר מ-16** שעות." האם הוא צודק? הסבירו.',
    reveal: {
      label: 'Check your answer',
      labelFr: 'Vérifie ta réponse',
      labelHe: 'בדקו את התשובה',
      answer: '$7 + 8 = 15$, and $\\dfrac{2}{4} + \\dfrac{3}{4} = \\dfrac{5}{4} = 1\\dfrac{1}{4}$. So $16\\dfrac{1}{4}$ hours.\n\nYes, because $16\\dfrac{1}{4}$ is more than 16. Then it sleeps at night.',
      answerFr: '$7 + 8 = 15$, et $\\dfrac{2}{4} + \\dfrac{3}{4} = \\dfrac{5}{4} = 1\\dfrac{1}{4}$. Donc $16\\dfrac{1}{4}$ heures.\n\nOui, parce que $16\\dfrac{1}{4}$ est plus que 16. Ensuite, il dort la nuit.',
      answerHe: '$7 + 8 = 15$, ו-$\\dfrac{2}{4} + \\dfrac{3}{4} = \\dfrac{5}{4} = 1\\dfrac{1}{4}$. אז $16\\dfrac{1}{4}$ שעות.\n\nכן, כי $16\\dfrac{1}{4}$ זה יותר מ-16. אחר כך הוא ישן בלילה.',
    },
  },

  // 24. The cat's garden: three mixed numbers, not enough fence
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
    ratio: 45,
    inlineSvg: DIAGRAMS.FENCE,
    content: 'The cat wants a triangle garden with a fence **all the way round**.\n\nMr Bowen has **6 m** of fence. Is that **enough**?',
    contentFr: 'Le chat veut un jardin en triangle, avec une clôture **tout autour**.\n\nM. Bowen a **6 m** de clôture. Est-ce **assez** (enough) ?',
    contentHe: 'החתול רוצה גינה בצורת משולש, עם גדר **מסביב לכל הגינה**.\n\nלמר בואן יש **6 מטר** של גדר. האם זה **מספיק** (enough)?',
    reveal: {
      label: 'Check your answer',
      labelFr: 'Vérifie ta réponse',
      labelHe: 'בדקו את התשובה',
      answer: '$2 + 2 + 1 = 5$, and $\\dfrac{1}{3} + \\dfrac{1}{3} + \\dfrac{2}{3} = \\dfrac{4}{3} = 1\\dfrac{1}{3}$. So $6\\dfrac{1}{3}$ m.\n\nNo. He needs $\\dfrac{1}{3}$ m more. The cat is waiting.',
      answerFr: '$2 + 2 + 1 = 5$, et $\\dfrac{1}{3} + \\dfrac{1}{3} + \\dfrac{2}{3} = \\dfrac{4}{3} = 1\\dfrac{1}{3}$. Donc $6\\dfrac{1}{3}$ m.\n\nNon. Il lui manque $\\dfrac{1}{3}$ m. Le chat attend.',
      answerHe: '$2 + 2 + 1 = 5$, ו-$\\dfrac{1}{3} + \\dfrac{1}{3} + \\dfrac{2}{3} = \\dfrac{4}{3} = 1\\dfrac{1}{3}$. אז $6\\dfrac{1}{3}$ מטר.\n\nלא. חסר לו עוד $\\dfrac{1}{3}$ מטר. החתול מחכה.',
    },
  },

  // ── CLOSE ─────────────────────────────────────────────────────────────────
  // 25. Checklist: slide 2's goals, with the key words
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
    titleFr: 'Sais-tu faire ceci ?',
    titleHe: 'אתם יודעים לעשות את זה?',
    content: '> Check your notebook: **4 written panels** and **1 drawing**.',
    contentFr: '> Vérifie ton cahier : **4 encadrés recopiés** et **1 dessin**.',
    contentHe: '> בדקו את המחברת: **4 מסגרות מועתקות** ו-**ציור אחד**.',
    items: [
      { text: 'Add mixed numbers by **collecting like terms**: wholes, then fractions.', textFr: 'Additionner des nombres mixtes en **regroupant les termes semblables** : les entiers, puis les fractions.', textHe: 'לחבר מספרים מעורבים ב**כינוס איברים דומים**: קודם השלמים, אחר כך השברים.' },
      { text: 'Write the answer in its **simplest form**.', textFr: 'Écrire la réponse sous sa **forme la plus simple**.', textHe: 'לכתוב את התשובה **בצורה המצומצמת**.' },
      { text: 'Turn fractions that make **more than 1** into a new whole.', textFr: 'Transformer des fractions qui font **plus de 1** en un nouvel entier.', textHe: 'להפוך שברים שיוצרים **יותר מ-1** לשלם חדש.' },
      { text: 'Add **different denominators**: make the bottoms the same first.', textFr: 'Additionner des **dénominateurs différents** : d’abord les rendre égaux.', textHe: 'לחבר שברים עם **מכנים שונים**: קודם מכנה משותף.' },
    ],
  },

  // 26. Exit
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
    title: 'Two More Sums',
    titleFr: 'Encore deux calculs',
    titleHe: 'עוד שני תרגילים',
    subtitle: 'Add $3\\frac{2}{5} + 2\\frac{4}{5}$. Then add $1\\frac{1}{2} + 2\\frac{1}{4}$. Write each answer in its **simplest form**.',
    subtitleFr: 'Calcule $3\\frac{2}{5} + 2\\frac{4}{5}$. Puis calcule $1\\frac{1}{2} + 2\\frac{1}{4}$. Écris chaque réponse sous sa **forme la plus simple**.',
    subtitleHe: 'חברו $3\\frac{2}{5} + 2\\frac{4}{5}$. אחר כך חברו $1\\frac{1}{2} + 2\\frac{1}{4}$. כתבו כל תשובה **בצורה המצומצמת**.',
    reveal: {
      label: 'Answer',
      labelFr: 'Réponse',
      labelHe: 'תשובה',
      answer: '$5 + \\dfrac{6}{5} = 5 + 1\\dfrac{1}{5} = 6\\dfrac{1}{5}$, then $3 + \\dfrac{2}{4} + \\dfrac{1}{4} = 3\\dfrac{3}{4}$.',
      answerFr: '$5 + \\dfrac{6}{5} = 5 + 1\\dfrac{1}{5} = 6\\dfrac{1}{5}$, puis $3 + \\dfrac{2}{4} + \\dfrac{1}{4} = 3\\dfrac{3}{4}$.',
      answerHe: '$5 + \\dfrac{6}{5} = 5 + 1\\dfrac{1}{5} = 6\\dfrac{1}{5}$, ואחר כך $3 + \\dfrac{2}{4} + \\dfrac{1}{4} = 3\\dfrac{3}{4}$.',
    },
  },
]
