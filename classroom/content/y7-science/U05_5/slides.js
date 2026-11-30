// content/y7-science/U05_5/slides.js
// Year 7 Science · 5.5 Acids and alkalis. One 50-minute period, after 5.4
// (Separating mixtures). Source: Learner's Book pages 173–178; Workbook
// Exercise 5.5 (kept for practice).
//
// ENGLISH, FRENCH AND HEBREW, like 5.4: every string has an …Fr and an …He
// twin and no …Vn twin. Hebrew runs right to left; the widgets carry theirs
// through words.js. The diagrams and the hazard sign names stay in English.
//
// THE ARC (plan.js has the timings). Three goals in everyday words, the same
// three on the checklist:
//   Spot      the starter: five words for "acid". Box A or Box B? (eight
//             kitchen and bathroom things, a press each; then the boxes are
//             named: sour = acids, cleaning = alkalis). Acid. Alkali. Back to
//             the starter: sour and dangerous are both right.
//   Stay safe Corrosive (two real bottles). Vote: lots of water in a strong
//             acid, more or less dangerous? Dilute It (particles spread out;
//             a spill washed off). Mr Bowen's lime in a paper cut. Harmful
//             and irritate. Spot four mistakes at Mr Bowen's bench. Working
//             safely: the same bench done right.
//   Read the signs  What Does It Mean? (the book's eight signs, guessed one
//             at a time). Draw four signs. Right Sign or Wrong Sign? with the
//             whole class standing. Four quick questions. Put it together:
//             Mr Bowen's stomach and an antacid. Exit: strong sodium
//             hydroxide, acid or alkali, which sign?
//
// COPY-DOWN: 5 written panels — acid (4), alkali (5), corrosive (7), harmful
// (11), working safely (13) — and 1 drawing (15). Each panel is the definition
// only; a line that goes with it sits underneath, to read.
//
// WRITING RULE (the 2.5 density): one hook line, short sentences, and the body
// never repeats the write note, a label or the caption.

import { DIAGRAMS } from './diagrams.js'
import { BoxAorB } from './sort.jsx'
import { DiluteIt } from './dilute.jsx'
import { LimeStory } from './story.jsx'
import { WhatDoesItMean } from './signs.jsx'
import { RightSign } from './game.jsx'

const TEAL = '#0087a8'
const PURPLE = '#5c2483'
const ORANGE = '#c25e12'
const GREEN = '#4a8b23'
const BLUE = '#1a5fa8'
const RED = '#c8102e'

export const slides = [
  // ════════════════════════════════════════════════════════════════════════
  // SPOT — acids and alkalis are everywhere
  // ════════════════════════════════════════════════════════════════════════

  // 1. Hero + starter: five words (the book's Getting started)
  {
    layout: 'hero',
    color: GREEN,
    icon: 'FlaskConical',
    brand: 'Year 7 Science',
    brandFr: 'Sciences 7e année',
    brandHe: 'מדעים · Year 7',
    eyebrow: '5.5 · Properties of materials',
    eyebrowFr: '5.5 · Propriétés des matériaux',
    eyebrowHe: '5.5 · תכונות של חומרים',
    title: 'Acids and Alkalis',
    titleFr: 'Acides et alcalis',
    titleHe: 'חומצות ובסיסים',
    card: {
      icon: 'Pencil',
      badge: 'Starter · write five words',
      badgeFr: 'Pour commencer · écris cinq mots',
      badgeHe: 'משימת פתיחה · כתבו חמש מילים',
      text: 'What do you think of when you hear the word **acid**? Write **five words**.',
      textFr: 'À quoi penses-tu quand tu entends le mot **acide** ? Écris **cinq mots**.',
      textHe: 'על מה אתם חושבים כשאתם שומעים את המילה **חומצה**? כתבו **חמש מילים**.',
    },
  },

  // 2. Today's goals (the checklist on slide 19 ticks off the same three)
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
    text: 'Find out where **acids** and **alkalis** are, and how to use them **safely**.',
    textFr: 'Découvrir où sont les **acides** et les **alcalis**, et comment les utiliser **sans danger**.',
    textHe: 'לגלות איפה יש **חומצות** ו**בסיסים**, ואיך משתמשים בהם **בבטחה**.',
    columns: [
      {
        heading: 'Spot',
        headingFr: 'Repérer',
        headingHe: 'לזהות',
        accent: TEAL,
        icon: 'Search',
        inlineSvg: DIAGRAMS.PIC_SPOT,
        caption: 'Spot sour foods and strong cleaners.',
        captionFr: 'Repérer aliments acides et nettoyants.',
        captionHe: 'לזהות מזון חמוץ וחומרי ניקוי.',
      },
      {
        heading: 'Stay safe',
        headingFr: 'Sans danger',
        headingHe: 'בבטחה',
        accent: ORANGE,
        icon: 'ShieldCheck',
        inlineSvg: DIAGRAMS.PIC_SAFE,
        caption: 'Handle lab bottles safely.',
        captionFr: 'Manipuler les flacons sans danger.',
        captionHe: 'לטפל בבקבוקי מעבדה בבטחה.',
      },
      {
        heading: 'Read the signs',
        headingFr: 'Lire les signes',
        headingHe: 'לקרוא סימנים',
        accent: RED,
        icon: 'AlertTriangle',
        inlineSvg: DIAGRAMS.PIC_SIGNS,
        caption: 'Read the warning signs on bottles.',
        captionFr: 'Lire les signes de danger.',
        captionHe: 'לקרוא סימני אזהרה על בקבוקים.',
      },
    ],
  },

  // 3. Box A or Box B? Eight things, a press each; then the boxes are named
  {
    layout: 'showcase',
    accent: TEAL,
    icon: 'Boxes',
    eyebrow: 'Say it first',
    eyebrowFr: 'Dis-le d’abord',
    eyebrowHe: 'אמרו קודם',
    title: 'Box A or Box B?',
    titleFr: 'Boîte A ou boîte B ?',
    titleHe: 'קופסה A או קופסה B?',
    widget: BoxAorB,
    caption: 'Before each press, say **A** or **B**. What is the same in each box?',
    captionFr: 'Avant chaque clic, dis **A** ou **B**. Qu’est-ce qui est pareil dans chaque boîte ?',
    captionHe: 'לפני כל לחיצה, אמרו **A** או **B**. מה דומה בכל קופסה?',
  },

  // 4. Acid (write), with real limes
  {
    layout: 'split',
    accent: TEAL,
    icon: 'TestTube',
    eyebrow: 'Key word · page 174',
    eyebrowFr: 'Mot clé · page 174',
    eyebrowHe: 'מילת מפתח · עמוד 174',
    title: 'Acid',
    titleFr: 'L’acide (acid)',
    titleHe: 'חומצה (acid)',
    ratio: 45,
    inlineSvg: DIAGRAMS.ACID,
    content: 'Lemons and limes contain **citric acid**.',
    contentFr: 'Les citrons contiennent de l’**acide citrique**.',
    contentHe: 'בלימון ובליים יש **חומצת לימון**.',
    notes: [
      {
        tone: 'write',
        text: '**Acid:** a substance that tastes sour. Weak acids are in many foods.',
        textFr: '**Acide (acid) :** une substance qui a un goût acide (sour). Il y a des acides faibles dans beaucoup d’aliments.',
        textHe: '**חומצה (acid):** חומר שיש לו טעם חמוץ. יש חומצות חלשות בהרבה מאכלים.',
      },
      {
        tone: 'info',
        badge: false,
        text: 'Never taste anything in the lab!',
        textFr: 'Ne goûte jamais rien au labo !',
        textHe: 'אף פעם לא טועמים שום דבר במעבדה!',
      },
    ],
  },

  // 5. Alkali (write): cleaning products, and sodium hydroxide's three atoms
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Beaker',
    eyebrow: 'Key word · page 175',
    eyebrowFr: 'Mot clé · page 175',
    eyebrowHe: 'מילת מפתח · עמוד 175',
    title: 'Alkali',
    titleFr: 'L’alcali (alkali)',
    titleHe: 'בסיס (alkali)',
    ratio: 45,
    inlineSvg: DIAGRAMS.ALKALI,
    content: 'Mix an acid and an alkali: they **cancel each other out**.',
    contentFr: 'Mélange un acide et un alcali : ils **s’annulent**.',
    contentHe: 'מערבבים חומצה ובסיס: הם **מבטלים זה את זה**.',
    notes: [
      {
        tone: 'write',
        text: '**Alkali:** the chemical opposite of an acid. Many cleaning products contain alkalis.',
        textFr: '**Alcali (alkali) :** le contraire chimique d’un acide. Beaucoup de produits ménagers contiennent des alcalis.',
        textHe: '**בסיס (alkali):** ההפך הכימי של חומצה. בהרבה חומרי ניקוי יש בסיסים.',
      },
    ],
  },

  // 6. Back to the starter: sour and dangerous are both right
  {
    layout: 'statement',
    accent: PURPLE,
    eyebrow: 'Back to the starter · pairs',
    eyebrowFr: 'Retour au début · en binôme',
    eyebrowHe: 'חזרה למשימת הפתיחה · בזוגות',
    title: 'Your Five Words',
    titleFr: 'Tes cinq mots',
    titleHe: 'חמש המילים שלכם',
    text: 'Who wrote **sour** or **lemon**? Who wrote **dangerous** or **burn**?',
    textFr: 'Qui a écrit **aigre** ou **citron** ? Qui a écrit **dangereux** ou **brûlure** ?',
    textHe: 'מי כתב **חמוץ** או **לימון**? מי כתב **מסוכן** או **כוויה**?',
    sub: 'Both are right. Acids in food are **weak**. Some acids in the lab are **strong**.',
    subFr: 'Les deux ont raison. Les acides des aliments sont **faibles**. Certains acides du labo sont **forts**.',
    subHe: 'שניהם צודקים. החומצות במזון **חלשות**. חלק מהחומצות במעבדה **חזקות**.',
  },

  // ════════════════════════════════════════════════════════════════════════
  // STAY SAFE — corrosive, dilute, harmful, working safely
  // ════════════════════════════════════════════════════════════════════════

  // 7. Corrosive (write): a strong acid and a strong alkali, photographed
  {
    layout: 'split',
    accent: TEAL,
    icon: 'AlertTriangle',
    eyebrow: 'Key word · page 174',
    eyebrowFr: 'Mot clé · page 174',
    eyebrowHe: 'מילת מפתח · עמוד 174',
    title: 'Corrosive',
    titleFr: 'Corrosif (corrosive)',
    titleHe: 'מאכל (corrosive)',
    ratio: 45,
    inlineSvg: DIAGRAMS.CORROSIVE,
    content: 'In the lab: **hydrochloric**, **sulfuric** and **nitric** acid. Some are **strong**.',
    contentFr: 'Au labo : acide **chlorhydrique**, **sulfurique** et **nitrique**. Certains sont **forts**.',
    contentHe: 'במעבדה: חומצה **הידרוכלורית**, **גופריתית** ו**חנקתית**. חלק מהן **חזקות**.',
    notes: [
      {
        tone: 'write',
        text: '**Corrosive:** can destroy living tissue, like skin. Strong acids and strong alkalis are corrosive.',
        textFr: '**Corrosif (corrosive) :** peut détruire les tissus vivants, comme la peau. Les acides forts et les alcalis forts sont corrosifs.',
        textHe: '**מאכל (corrosive):** יכול להרוס רקמה חיה, כמו עור. חומצות חזקות ובסיסים חזקים הם מאכלים.',
      },
      {
        tone: 'info',
        badge: false,
        text: 'On skin: a **chemical burn**. Always wear **safety glasses**.',
        textFr: 'Sur la peau : une **brûlure chimique**. Porte toujours des **lunettes de protection**.',
        textHe: 'על העור: **כוויה כימית**. תמיד הרכיבו **משקפי מגן**.',
      },
    ],
  },

  // 8. Vote: lots of water in a strong acid
  {
    layout: 'compare',
    accent: PURPLE,
    icon: 'Hand',
    vote: true,
    eyebrow: 'Vote with one hand',
    eyebrowFr: 'Vote avec une main',
    eyebrowHe: 'הצביעו ביד אחת',
    title: 'Add Lots of Water',
    titleFr: 'Ajoute beaucoup d’eau',
    titleHe: 'מוסיפים הרבה מים',
    text: 'Mr Bowen adds **lots of water** to a strong acid. Now it is…',
    textFr: 'M. Bowen ajoute **beaucoup d’eau** à un acide fort. Maintenant, il est…',
    textHe: 'מר בואן מוסיף **הרבה מים** לחומצה חזקה. עכשיו היא…',
    columns: [
      { heading: 'A · left hand up', headingFr: 'A · main gauche levée', headingHe: 'A · יד שמאל למעלה', accent: BLUE, icon: 'Hand', inlineSvg: DIAGRAMS.ANS_MORE },
      { heading: 'B · right hand up', headingFr: 'B · main droite levée', headingHe: 'B · יד ימין למעלה', accent: ORANGE, icon: 'Hand', inlineSvg: DIAGRAMS.ANS_LESS },
    ],
  },

  // 9. Answer B: Dilute It, one change a press
  {
    layout: 'showcase',
    accent: ORANGE,
    icon: 'Droplets',
    eyebrow: 'Answer: B · a model',
    eyebrowFr: 'Réponse : B · un modèle',
    eyebrowHe: 'תשובה: B · מודל',
    title: 'Dilute It',
    titleFr: 'Diluer',
    titleHe: 'מהילה',
    widget: DiluteIt,
    caption: '**Dilute:** add water. Before each press, say **what happens**.',
    captionFr: '**Diluer (dilute) :** ajouter de l’eau. Avant chaque clic, dis **ce qui se passe**.',
    captionHe: '**למהול (dilute):** להוסיף מים. לפני כל לחיצה, אמרו **מה יקרה**.',
  },

  // 10. What happens next? Mr Bowen's lime, one panel per press (deadpan)
  {
    layout: 'showcase',
    accent: BLUE,
    icon: 'Droplet',
    eyebrow: 'What happens next?',
    eyebrowFr: 'Que se passe-t-il ensuite ?',
    eyebrowHe: 'מה יקרה אחר כך?',
    title: 'Mr Bowen’s Lime',
    titleFr: 'Le citron vert de M. Bowen',
    titleHe: 'הליים של מר בואן',
    widget: LimeStory,
    caption: 'Before each press, **predict** what happens.',
    captionFr: 'Avant chaque clic, **prédis** la suite.',
    captionHe: 'לפני כל לחיצה, **נחשו** מה יקרה.',
  },

  // 11. Harmful and irritate (write): the book's dilute bottles
  {
    layout: 'split',
    accent: TEAL,
    icon: 'AlertTriangle',
    eyebrow: 'Key words · page 174',
    eyebrowFr: 'Mots clés · page 174',
    eyebrowHe: 'מילות מפתח · עמוד 174',
    title: 'Harmful',
    titleFr: 'Nocif (harmful)',
    titleHe: 'מזיק (harmful)',
    ratio: 45,
    inlineSvg: DIAGRAMS.HARMFUL,
    content: 'Lime juice is only a **weak** acid, and it still stung.',
    contentFr: 'Le jus de citron vert n’est qu’un acide **faible**, et ça a quand même piqué.',
    contentHe: 'מיץ ליים הוא רק חומצה **חלשה**, ובכל זאת זה צרב.',
    notes: [
      {
        tone: 'write',
        text: '**Harmful:** can hurt you. Dilute acids and alkalis are harmful: they can **irritate** (make sore) your skin and eyes.',
        textFr: '**Nocif (harmful) :** peut te faire du mal. Les acides et les alcalis dilués sont nocifs : ils peuvent **irriter** (irritate) ta peau et tes yeux.',
        textHe: '**מזיק (harmful):** יכול לפגוע בכם. חומצות ובסיסים מהולים מזיקים: הם יכולים **לגרות** (irritate) את העור והעיניים.',
      },
    ],
  },

  // 12. Spot four mistakes: the book's four rules, broken (page 175)
  {
    layout: 'split',
    accent: PURPLE,
    icon: 'Search',
    eyebrow: 'Pairs · 2 minutes · page 175',
    eyebrowFr: 'En binôme · 2 minutes · page 175',
    eyebrowHe: 'בזוגות · 2 דקות · עמוד 175',
    title: 'Spot Four Mistakes',
    titleFr: 'Trouve quatre erreurs',
    titleHe: 'מצאו ארבע טעויות',
    ratio: 45,
    inlineSvg: DIAGRAMS.MISTAKES,
    content: 'Mr Bowen is using a **strong acid**. Find **4 mistakes**.',
    contentFr: 'M. Bowen utilise un **acide fort**. Trouve **4 erreurs**.',
    contentHe: 'מר בואן משתמש ב**חומצה חזקה**. מצאו **4 טעויות**.',
    reveal: {
      label: 'Answers',
      labelFr: 'Réponses',
      labelHe: 'תשובות',
      answer: '**1** He is sitting down. **2** His own glasses are not safety glasses. **3** The bottle top is not upside down: acid is on the bench. **4** He has finished with a bottle, but its top is off.',
      answerFr: '**1** Il est assis. **2** Ses lunettes ne sont pas des lunettes de protection. **3** Le bouchon n’est pas à l’envers : il y a de l’acide sur la paillasse. **4** Il a fini avec un flacon, mais le bouchon n’est pas remis.',
      answerHe: '**1** הוא יושב. **2** המשקפיים שלו הם לא משקפי מגן. **3** הפקק לא מונח הפוך: יש חומצה על השולחן. **4** הוא סיים עם בקבוק, אבל הפקק לא הוחזר.',
    },
  },

  // 13. Working safely (write): the same bench, done right
  {
    layout: 'split',
    accent: TEAL,
    icon: 'ShieldCheck',
    eyebrow: 'Copy this · page 175',
    eyebrowFr: 'À recopier · page 175',
    eyebrowHe: 'להעתיק · עמוד 175',
    title: 'Working Safely',
    titleFr: 'Travailler sans danger',
    titleHe: 'עבודה בטוחה',
    ratio: 45,
    inlineSvg: DIAGRAMS.SAFE_BENCH,
    notes: [
      {
        tone: 'write',
        text: '**Working safely:** **1** stand up, **2** wear safety glasses, **3** put the bottle top upside down, **4** put it back on when you finish.',
        textFr: '**Travailler sans danger :** **1** reste debout, **2** porte des lunettes de protection, **3** pose le bouchon à l’envers, **4** remets-le quand tu as fini.',
        textHe: '**עבודה בטוחה:** **1** עומדים, **2** מרכיבים משקפי מגן, **3** מניחים את הפקק הפוך, **4** מחזירים אותו כשמסיימים.',
      },
      {
        tone: 'info',
        badge: false,
        text: 'Spilled some? Wash it with **lots of water**: the water dilutes it.',
        textFr: 'Renversé ? Rince avec **beaucoup d’eau** : l’eau le dilue.',
        textHe: 'נשפך? שטפו ב**הרבה מים**: המים מוהלים את זה.',
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════════════
  // READ THE SIGNS — the eight hazard signs
  // ════════════════════════════════════════════════════════════════════════

  // 14. What Does It Mean? The book's eight signs, one a press (pages 176–177)
  {
    layout: 'showcase',
    accent: RED,
    icon: 'AlertTriangle',
    eyebrow: 'Guess first · pages 176–177',
    eyebrowFr: 'Devine d’abord · pages 176–177',
    eyebrowHe: 'נחשו קודם · עמודים 176–177',
    title: 'What Does It Mean?',
    titleFr: 'Qu’est-ce que ça veut dire ?',
    titleHe: 'מה זה אומר?',
    widget: WhatDoesItMean,
    caption: 'These signs are the same all over the world. **Guess** each one, then press.',
    captionFr: 'Ces signes sont les mêmes partout dans le monde. **Devine** chacun, puis clique.',
    captionHe: 'הסימנים האלה זהים בכל העולם. **נחשו** כל אחד, ואז לחצו.',
  },

  // 15. Draw this: the four signs that are book key words
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'Pencil',
    eyebrow: 'Draw this · page 176',
    eyebrowFr: 'À dessiner · page 176',
    eyebrowHe: 'ציירו · עמוד 176',
    title: 'Four Signs',
    titleFr: 'Quatre signes',
    titleHe: 'ארבעה סימנים',
    ratio: 40,
    inlineSvg: DIAGRAMS.DRAW_SIGNS,
    drawThis: true,
    content: 'Draw the **4 signs**. Write each **name** and what it means.',
    contentFr: 'Dessine les **4 signes**. Écris chaque **nom** et ce qu’il veut dire.',
    contentHe: 'ציירו את **4 הסימנים**. כתבו את **השם** של כל אחד ומה הוא אומר.',
    notes: [
      {
        tone: 'info',
        badge: false,
        text: 'Simple drawings are fine. The **names** matter most.',
        textFr: 'Un dessin simple suffit. En français : **inflammable**, **comburant**, **corrosif**, **toxique**.',
        textHe: 'מספיק ציור פשוט. בעברית: **דליק**, **מחמצן**, **מאכל**, **רעיל**.',
      },
    ],
  },

  // 16. Right Sign or Wrong Sign? The whole class, standing
  {
    layout: 'showcase',
    accent: GREEN,
    icon: 'Trophy',
    eyebrow: 'A game · everyone stands',
    eyebrowFr: 'Un jeu · tout le monde debout',
    eyebrowHe: 'משחק · כולם עומדים',
    title: 'Right Sign or Wrong Sign?',
    titleFr: 'Bon signe ou mauvais signe ?',
    titleHe: 'סימן נכון או סימן שגוי?',
    widget: RightSign,
    caption: 'The last ones standing win a **prize ticket**!',
    captionFr: 'Les derniers debout gagnent un **ticket** !',
    captionHe: 'מי שנשאר עומד אחרון זוכה ב**כרטיס פרס**!',
  },

  // ════════════════════════════════════════════════════════════════════════
  // CLOSE
  // ════════════════════════════════════════════════════════════════════════

  // 17. Questions 1–4 (page 174), in our own words, on whiteboards
  {
    layout: 'callout',
    accent: PURPLE,
    icon: 'HelpCircle',
    eyebrow: 'Questions 1–4 · page 174 · whiteboards',
    eyebrowFr: 'Questions 1–4 · page 174 · ardoises',
    eyebrowHe: 'שאלות 1–4 · עמוד 174 · לוחות מחיקים',
    title: 'Four Quick Questions',
    titleFr: 'Quatre questions rapides',
    titleHe: 'ארבע שאלות מהירות',
    content: '**1** Name a food with acid in it.\n**2** How do lemons and limes taste?\n**3** What does **corrosive** mean?\n**4** You spill acid. What do you do?',
    contentFr: '**1** Nomme un aliment qui contient de l’acide.\n**2** Quel goût ont les citrons ?\n**3** Que veut dire **corrosif** ?\n**4** Tu renverses de l’acide. Que fais-tu ?',
    contentHe: '**1** תנו דוגמה למזון שיש בו חומצה.\n**2** איזה טעם יש ללימון ולליים?\n**3** מה פירוש **מאכל** (corrosive)?\n**4** נשפכה לכם חומצה. מה עושים?',
    reveal: {
      label: 'Answers',
      labelFr: 'Réponses',
      labelHe: 'תשובות',
      answer: '**1** Lemons, limes, vinegar, tamarind, cola. **2** Sour, sharp, tangy. **3** It can destroy living tissue, like skin. **4** Wash it with lots of water.',
      answerFr: '**1** Citron, citron vert, vinaigre, tamarin, cola. **2** Acide (sour), piquant, acidulé. **3** Il peut détruire les tissus vivants, comme la peau. **4** Rince avec beaucoup d’eau.',
      answerHe: '**1** לימון, ליים, חומץ, תמרינדי, קולה. **2** חמוץ, חריף, עוקצני. **3** יכול להרוס רקמה חיה, כמו עור. **4** שוטפים בהרבה מים.',
    },
  },

  // 18. Put it together: Mr Bowen's stomach (acid + alkali cancel out)
  {
    layout: 'split',
    accent: PURPLE,
    icon: 'Soup',
    eyebrow: 'Put it together · whiteboards',
    eyebrowFr: 'En résumé · ardoises',
    eyebrowHe: 'לסיכום · לוחות מחיקים',
    title: 'Mr Bowen’s Stomach',
    titleFr: 'L’estomac de M. Bowen',
    titleHe: 'הקיבה של מר בואן',
    ratio: 45,
    inlineSvg: DIAGRAMS.STOMACH,
    content: 'Mr Bowen ate three bowls of phở. Now his stomach has too much **acid**. He takes an **antacid** tablet. Why does it help?',
    contentFr: 'M. Bowen a mangé trois bols de phở. Son estomac a trop d’**acide**. Il prend un comprimé **antiacide**. Pourquoi ça aide ?',
    contentHe: 'מר בואן אכל שלוש קערות פו. עכשיו יש בקיבה שלו יותר מדי **חומצה**. הוא לוקח כדור **נוגד חומצה**. למה זה עוזר?',
    reveal: {
      label: 'Answer',
      labelFr: 'Réponse',
      labelHe: 'תשובה',
      answer: 'The tablet is an **alkali**. Acids and alkalis are chemical opposites: the alkali **cancels out** some of the acid.',
      answerFr: 'Le comprimé est un **alcali**. Les acides et les alcalis sont des contraires chimiques : l’alcali **annule** une partie de l’acide.',
      answerHe: 'הכדור הוא **בסיס**. חומצות ובסיסים הם הפכים כימיים: הבסיס **מבטל** חלק מהחומצה.',
    },
  },

  // 19. Checklist: slide 2's goals, ticked off
  {
    layout: 'stack',
    variant: 'checklist',
    accent: TEAL,
    icon: 'CheckCircle2',
    columns: 1,
    eyebrow: 'Before you leave',
    eyebrowFr: 'Avant de partir',
    eyebrowHe: 'לפני שיוצאים',
    title: 'Can You Do These?',
    titleFr: 'Sais-tu faire ceci ?',
    titleHe: 'אתם יודעים לעשות את זה?',
    content: '> Check your notebook: **5 written panels** and **1 drawing**.',
    contentFr: '> Vérifie ton cahier : **5 encadrés recopiés** et **1 dessin**.',
    contentHe: '> בדקו את המחברת: **5 מסגרות מועתקות** ו**ציור אחד**.',
    items: [
      { text: 'Spot an **acid** (it tastes sour) and an **alkali** (in cleaning products).', textFr: 'Repérer un **acide** (goût acide) et un **alcali** (dans les produits ménagers).', textHe: 'לזהות **חומצה** (טעם חמוץ) ו**בסיס** (בחומרי ניקוי).' },
      { text: 'Say what **corrosive** and **harmful** mean, and work **safely**.', textFr: 'Dire ce que veulent dire **corrosif** et **nocif**, et travailler **sans danger**.', textHe: 'להסביר מה זה **מאכל** ו**מזיק**, ולעבוד **בבטחה**.' },
      { text: 'Read the 8 **hazard signs**: **flammable**, **oxidising**, **corrosive**, **toxic**…', textFr: 'Lire les 8 **signes de danger** : **inflammable**, **comburant**, **corrosif**, **toxique**…', textHe: 'לקרוא את 8 **סימני הסכנה**: **דליק**, **מחמצן**, **מאכל**, **רעיל**…' },
    ],
  },

  // 20. Exit: strong sodium hydroxide
  {
    layout: 'hero',
    color: GREEN,
    icon: 'FlaskConical',
    brand: 'Year 7 Science',
    brandFr: 'Sciences 7e année',
    brandHe: 'מדעים · Year 7',
    eyebrow: 'Exit question',
    eyebrowFr: 'Question de sortie',
    eyebrowHe: 'שאלת יציאה',
    title: 'Which Sign?',
    titleFr: 'Quel signe ?',
    titleHe: 'איזה סימן?',
    subtitle: 'A bottle says **strong sodium hydroxide**. Is it an **acid** or an **alkali**? Draw the **sign** it needs.',
    subtitleFr: 'Sur un flacon : **hydroxyde de sodium fort**. **Acide** ou **alcali** ? Dessine le **signe** qu’il faut.',
    subtitleHe: 'על בקבוק כתוב **נתרן הידרוקסידי חזק**. האם זו **חומצה** או **בסיס**? ציירו את **הסימן** שצריך להיות עליו.',
    reveal: {
      label: 'Answer',
      labelFr: 'Réponse',
      labelHe: 'תשובה',
      answer: 'A strong **alkali**. It needs the **corrosive** sign: drops eating into a hand and a bar of metal.',
      answerFr: 'Un **alcali** fort. Le signe **corrosif** : des gouttes qui rongent une main et du métal.',
      answerHe: '**בסיס** חזק. צריך עליו את הסימן **מאכל**: טיפות שאוכלות יד ומוט מתכת.',
    },
  },
]
