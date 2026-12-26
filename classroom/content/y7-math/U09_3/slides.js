// content/y7-math/U09_3/slides.js
// Year 7 Mathematics · 9.3 Using the nth term, the third lesson of Unit 9. 21 slides, about 55
// minutes. Source: Workbook Unit 9, Section 9.3 (pp. 129–133) and the Teacher Resource's ideas for
// 9.3; there is no Learner's Book for this unit. Every number on the slides is our own, so
// Exercise 9.3 is unspent. No homework slide.
//
// BUILT LIKE 9.1 AND 9.2: every answer lands where the question is, in green, and green is used
// for nothing else. The letter n is orange and in italics, as the book prints it.
//
// ONE QUESTION: Bruno is first at the vet and gets ticket 24; what ticket does dog 100 get? The answer, in order:
//   every term has a position number, and the same thing is done to each one (3–4) · any position
//   is n, so the rule is 6n or n + 9 (5–8) · put the position in place of n: term 100 in one step
//   (9–12) · find the rule yourself (13–18) · n + 23, so 123 and not 124 (19).
// The idea under all of it: 9.1 and 9.2 went from one term to the next; here we go from the
// position to the term. "Add 22" is not "n + 22" (14).
//
// ENGLISH, FRENCH AND HEBREW: every string has an …Fr and an …He twin and no …Vn twin. Hebrew
// runs right to left; tables, sequences and sums stay left to right. "nth term = 6n" and the still
// diagrams stay in English, as in the Workbook.
//
// COPY-DOWN: 3 written panels: position number (4), the nth term (6), any term (12).
import { DIAGRAMS } from './diagrams.js'
import { Cover, LastDog, TwoRules } from './vet.jsx'
import { BeTheSequence, Race } from './line.jsx'
import { MeetN, WriteIt, SevenN, PutItIn, MakeIt, WhatHappened, PlusOrTimes, FindRule, IsHeCorrect } from './asks.jsx'
import { Storm } from './storm.jsx'
import { TimesPlusMinus } from './game.jsx'

const TEAL = '#0087a8'
const PURPLE = '#5c2483'
const ORANGE = '#c25e12'
const BLUE = '#1a5fa8'

export const slides = [
  // ════════════════════════════════════════════════════════════════════════
  // EVERY TERM HAS A POSITION
  // ════════════════════════════════════════════════════════════════════════

  // 1. Title and starter: 100 dogs at the vet
  {
    // ['game'], not 'game': the full-page layout, with the clicker still working.
    layout: ['game'],
    title: 'Using the nth Term',
    titleFr: 'Le n-ième terme',
    titleHe: 'האיבר ה-n',
    widget: Cover,
  },

  // 2. Today (the checklist on slide 20 ticks off the same three)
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
    text: 'Find term 100 in one step.',
    textFr: 'Trouver le terme 100 en une étape.',
    textHe: 'למצוא את איבר 100 בצעד אחד.',
    columns: [
      {
        heading: 'Look at the position',
        headingFr: 'Regarder la position',
        headingHe: 'מסתכלים על המקום',
        accent: BLUE,
        icon: 'Search',
        inlineSvg: DIAGRAMS.PIC_POSITION,
        caption: 'From the position to the term.',
        captionFr: 'De la position au terme.',
        captionHe: 'מהמקום אל האיבר.',
      },
      {
        heading: 'Write it with n',
        headingFr: 'L’écrire avec n',
        headingHe: 'כותבים עם n',
        accent: ORANGE,
        icon: 'Pencil',
        inlineSvg: DIAGRAMS.PIC_N,
        caption: 'One short rule for every term.',
        captionFr: 'Une règle courte pour tous les termes.',
        captionHe: 'כלל קצר אחד לכל האיברים.',
      },
      {
        heading: 'Go to any term',
        headingFr: 'Aller à n’importe quel terme',
        headingHe: 'מגיעים לכל איבר',
        accent: PURPLE,
        icon: 'ArrowRight',
        inlineSvg: DIAGRAMS.PIC_FAR,
        caption: 'One step, not 99 jumps.',
        captionFr: 'Une étape, pas 99 sauts.',
        captionHe: 'צעד אחד, לא 99 קפיצות.',
      },
    ],
  },

  // 3. The class stands in a line: × 6, + 9, − 4
  {
    layout: 'showcase',
    accent: ORANGE,
    icon: 'Users',
    eyebrow: 'Stand in a line · count off: 1, 2, 3, …',
    eyebrowFr: 'Mettez-vous en file · comptez : 1, 2, 3, …',
    eyebrowHe: 'עמדו בשורה · ספרו: \u20661, 2, 3, …\u2069',
    title: 'You Are the Sequence',
    titleFr: 'La suite, c’est vous',
    titleHe: 'אתם הסדרה',
    widget: BeTheSequence,
  },

  // 4. Position number (write)
  {
    layout: 'split',
    accent: TEAL,
    icon: 'ListOrdered',
    eyebrow: 'Key words · page 129',
    eyebrowFr: 'Mots clés · page 129',
    eyebrowHe: 'מילות מפתח · עמוד 129',
    title: 'Position Number',
    titleFr: 'Numéro de position',
    titleHe: 'מספר המקום',
    ratio: 43,
    inlineSvg: DIAGRAMS.POSITION,
    content: 'Your place in the line was your **position number**.',
    contentFr: 'Ta place dans la file était ton **numéro de position**.',
    contentHe: 'המקום שלכם בשורה היה **מספר המקום** שלכם.',
    notes: [
      {
        tone: 'write',
        text: '**Position number:** the place of a term: 1,\u00a02,\u00a03,\u00a0…\nDo the **same thing** to every position number to get the terms.',
        textFr: '**Numéro de position (position number) :** la place d’un terme\u00a0: 1,\u00a02,\u00a03,\u00a0…\nFais la **même chose** à chaque numéro pour trouver les termes.',
        textHe: '**מספר המקום (position number):** המקום של האיבר: \u20661, 2, 3, …\u2069\nעושים **אותו דבר** לכל מספר מקום כדי למצוא את האיברים.',
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════════════
  // ANY POSITION IS n
  // ════════════════════════════════════════════════════════════════════════

  // 5. 6 × 1, 6 × 2, 6 × 3, … 6 × n
  {
    layout: 'showcase',
    accent: ORANGE,
    icon: 'MessageSquare',
    eyebrow: 'English check · nth: say “enth”, like “tenth”',
    eyebrowFr: 'Point d’anglais · nth : dis « enth », comme « tenth »',
    eyebrowHe: 'בודקים אנגלית · nth: אומרים "enth", כמו "tenth"',
    title: 'Meet n',
    titleFr: 'Voici n',
    titleHe: 'תכירו: n',
    widget: MeetN,
  },

  // 6. The nth term (write)
  {
    layout: 'split',
    accent: TEAL,
    icon: 'ListOrdered',
    eyebrow: 'Key words · page 129',
    eyebrowFr: 'Mots clés · page 129',
    eyebrowHe: 'מילות מפתח · עמוד 129',
    title: 'The nth Term',
    titleFr: 'Le n-ième terme',
    titleHe: 'האיבר ה-n',
    ratio: 43,
    inlineSvg: DIAGRAMS.NTH,
    content: 'One short rule for the **whole sequence**.',
    contentFr: 'Une règle courte pour **toute la suite**.',
    contentHe: 'כלל קצר אחד ל**כל הסדרה**.',
    notes: [
      {
        tone: 'write',
        text: '**nth term:** the term at position *n*. *n* can be any position number.\nnth term = 6n   (6 × n)',
        textFr: '**n-ième terme (nth term) :** le terme à la position *n*. *n* est n’importe quel numéro.\nnth term = 6n   (6 × n)',
        textHe: '**האיבר ה-\u2066n\u2069 (\u2066nth term\u2069):** האיבר במקום *n*. ה-*n* הוא כל מספר מקום.\n\u2066nth term = 6n   (6 × n)\u2069',
      },
    ],
  },

  // 7. Whiteboards: English sentences to rules
  {
    layout: 'showcase',
    accent: PURPLE,
    icon: 'HelpCircle',
    eyebrow: 'Whiteboards · one at a time',
    eyebrowFr: 'Ardoises · une à la fois',
    eyebrowHe: 'לוחות מחיקים · אחת בכל פעם',
    title: 'Write It with n',
    titleFr: 'Écris-le avec n',
    titleHe: 'כתבו את זה עם n',
    widget: WriteIt,
  },

  // 8. Vote: is term 3 of 7n equal to 73 or 21?
  {
    layout: 'showcase',
    accent: PURPLE,
    icon: 'Hand',
    eyebrow: 'Vote · left hand A, right hand B',
    eyebrowFr: 'Vote · main gauche A, main droite B',
    eyebrowHe: 'הצבעה · יד שמאל A, יד ימין B',
    title: '73 or 21?',
    titleFr: '73 ou 21 ?',
    titleHe: '73 או 21?',
    widget: SevenN,
  },

  // ════════════════════════════════════════════════════════════════════════
  // USE THE RULE — any term, in one step
  // ════════════════════════════════════════════════════════════════════════

  // 9. The position takes the place of n
  {
    layout: 'showcase',
    accent: BLUE,
    icon: 'ArrowDown',
    eyebrow: 'Work it out · one term at a time',
    eyebrowFr: 'Calcule · un terme à la fois',
    eyebrowHe: 'מחשבים · איבר אחד בכל פעם',
    title: 'Put It In',
    titleFr: 'Mets-le dedans',
    titleHe: 'שמים אותו בפנים',
    widget: PutItIn,
  },

  // 10. Whiteboards: from the rule to the sequence
  {
    layout: 'showcase',
    accent: PURPLE,
    icon: 'HelpCircle',
    eyebrow: 'Whiteboards · one at a time',
    eyebrowFr: 'Ardoises · une à la fois',
    eyebrowHe: 'לוחות מחיקים · אחת בכל פעם',
    title: 'Make the Sequence',
    titleFr: 'Fais la suite',
    titleHe: 'בונים את הסדרה',
    widget: MakeIt,
  },

  // 11. 99 jumps against one step
  {
    layout: 'showcase',
    accent: ORANGE,
    icon: 'Trophy',
    eyebrow: 'The rule is add 13 · the nth term is 13n',
    eyebrowFr: 'La règle est ajoute 13 · le n-ième terme est 13n',
    eyebrowHe: 'הכלל הוא הוסיפו 13 · האיבר ה-n הוא \u206613n\u2069',
    title: 'The Race to Term 100',
    titleFr: 'La course au terme 100',
    titleHe: 'המרוץ לאיבר 100',
    widget: Race,
  },

  // 12. Any term (write)
  {
    layout: 'split',
    accent: TEAL,
    icon: 'ArrowRight',
    eyebrow: 'Write this down',
    eyebrowFr: 'Recopie',
    eyebrowHe: 'העתיקו למחברת',
    title: 'Find Any Term',
    titleFr: 'Trouver n’importe quel terme',
    titleHe: 'מוצאים כל איבר',
    ratio: 43,
    inlineSvg: DIAGRAMS.ANY,
    content: 'You do not need the terms before it.',
    contentFr: 'Tu n’as pas besoin des termes d’avant.',
    contentHe: 'לא צריך את האיברים שלפניו.',
    notes: [
      {
        tone: 'write',
        text: '**Any term:** put its position number in place of *n*.\nnth term = n + 12\n100th term = 100 + 12 = 112',
        textFr: '**N’importe quel terme :** mets son numéro à la place de *n*.\nnth term = n + 12\n100th term = 100 + 12 = 112',
        textHe: '**כל איבר:** שמים את מספר המקום שלו במקום *n*.\n\u2066nth term = n + 12\u2069\n\u2066100th term = 100 + 12 = 112\u2069',
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════════════
  // FIND THE RULE
  // ════════════════════════════════════════════════════════════════════════

  // 13. What is done to every position number?
  {
    layout: 'showcase',
    accent: BLUE,
    icon: 'Table',
    eyebrow: 'Copy the first table · fill it in',
    eyebrowFr: 'Recopie le premier tableau · complète-le',
    eyebrowHe: 'העתיקו את הטבלה הראשונה · השלימו אותה',
    title: 'From Position to Term',
    titleFr: 'De la position au terme',
    titleHe: 'מהמקום אל האיבר',
    widget: WhatHappened,
  },

  // 14. Vote: n + 22 or 22n?
  {
    layout: 'showcase',
    accent: PURPLE,
    icon: 'Hand',
    eyebrow: 'Vote · left hand A, right hand B',
    eyebrowFr: 'Vote · main gauche A, main droite B',
    eyebrowHe: 'הצבעה · יד שמאל A, יד ימין B',
    title: 'Plus or Times?',
    titleFr: 'Plus ou fois ?',
    titleHe: 'ועוד או כפול?',
    widget: PlusOrTimes,
  },

  // 15. Whiteboards: from the sequence to the rule
  {
    layout: 'showcase',
    accent: PURPLE,
    icon: 'HelpCircle',
    eyebrow: 'Whiteboards · the last one is hard',
    eyebrowFr: 'Ardoises · la dernière est difficile',
    eyebrowHe: 'לוחות מחיקים · האחרונה קשה',
    title: 'Find the Rule',
    titleFr: 'Trouve la règle',
    titleHe: 'מוצאים את הכלל',
    widget: FindRule,
  },

  // 16. A real rule: 343n metres
  {
    layout: ['game'],
    title: 'How Far Is the Storm?',
    titleFr: 'À quelle distance est l’orage ?',
    titleHe: 'כמה רחוקה הסערה?',
    widget: Storm,
  },

  // 17. "Is he correct? Explain your answer."
  {
    layout: 'showcase',
    accent: BLUE,
    icon: 'MessageSquare',
    eyebrow: 'English check · “Explain your answer”',
    eyebrowFr: 'Point d’anglais · « Explain your answer »',
    eyebrowHe: 'בודקים אנגלית · "Explain your answer"',
    title: 'Is He Correct?',
    titleFr: 'A-t-il raison ?',
    titleHe: 'האם הוא צודק?',
    widget: IsHeCorrect,
  },

  // 18. The standing game
  {
    layout: 'showcase',
    accent: BLUE,
    icon: 'Trophy',
    eyebrow: 'A game · what is done to the position? · wrong? Sit down',
    eyebrowFr: 'Un jeu · que fait-on à la position ? · faux ? Assieds-toi',
    eyebrowHe: 'משחק · מה עושים למספר המקום? · טעיתם? שבו',
    title: 'Times, Plus or Minus?',
    titleFr: 'Fois, plus ou moins ?',
    titleHe: 'כפול, ועוד או פחות?',
    widget: TimesPlusMinus,
  },

  // ════════════════════════════════════════════════════════════════════════
  // CLOSE
  // ════════════════════════════════════════════════════════════════════════

  // 19. Back to the starter: 123, not 124
  {
    layout: ['game'],
    title: 'The Last Dog',
    titleFr: 'Le dernier chien',
    titleHe: 'הכלב האחרון',
    widget: LastDog,
  },

  // 20. Checklist: slide 2's goals, ticked off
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
    titleFr: 'Sais-tu faire ceci ?',
    titleHe: 'אתם יודעים לעשות את זה?',
    content: '> Check your notebook: **3 written panels**.',
    contentFr: '> Vérifie ton cahier : **3 encadrés recopiés**.',
    contentHe: '> בדקו את המחברת: **3 מסגרות מועתקות**.',
    items: [
      { text: 'Go from the **position number** to the **term**.', textFr: 'Aller du **numéro de position** au **terme**.', textHe: 'להגיע מ**מספר המקום** אל **האיבר**.' },
      { text: 'Write an **nth term** rule, like **6n** or **n + 9**.', textFr: 'Écrire une règle avec **n** (**nth term**), comme **6n** ou **n + 9**.', textHe: 'לכתוב כלל עם **\u2066n\u2069** (**\u2066nth term\u2069**), כמו **\u20666n\u2069** או **\u2066n + 9\u2069**.' },
      { text: 'Find the **100th term** in one step.', textFr: 'Trouver le **100e terme** en une étape.', textHe: 'למצוא את **איבר 100** בצעד אחד.' },
      { text: 'Find the rule of a sequence, and **check** it with 1, 2 and 3.', textFr: 'Trouver la règle d’une suite et la **vérifier** avec 1, 2 et 3.', textHe: 'למצוא את הכלל של סדרה, ו**לבדוק** אותו עם 1, 2 ו-3.' },
    ],
  },

  // 21. Exit: the 10th term is 60
  {
    layout: ['game'],
    title: 'One Term, Two Rules',
    titleFr: 'Un terme, deux règles',
    titleHe: 'איבר אחד, שני כללים',
    widget: TwoRules,
  },
]
