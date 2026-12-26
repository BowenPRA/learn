// content/y7-math/U09_1/slides.js
// Year 7 Mathematics · 9.1 Generating sequences, the first lesson of Unit 9 (Sequences and
// functions). 21 slides, about 55 minutes. Source: Workbook Unit 9, Section 9.1 (pp. 121–124);
// there is no Learner's Book for this unit. Every number on the slides is our own, so
// Exercise 9.1 is unspent. No homework slide.
//
// THE FIRST MATHS DECK AT THE STANDARD OF SCIENCE 6.1 (Mr Bowen, 26 December 2026: "we want to
// really try hard to make this new exemplar math unit"). An answer lands where the question is,
// in green, and green is used for nothing else:
//   a missing term    a dashed slot in the row; the number lands in it (Terms, terms.jsx)
//   the rule          on the arrows between the terms, and in words in a box. Always both: the
//                     arrows show why, and the English words are what the class must learn to say
//   several steps     one line for each term, one press for each box; the answer drops down and
//                     starts the next line. The terms are solid green in their own column; a number
//                     on the way is pale (Working, terms.jsx)
// A number the class was given stays black, also when it lands in a slot (slide 13).
//
// ONE QUESTION: what comes next, and how do you know? The answer, in order:
//   a sequence is numbers in order, each one a term (3–4) · a rule takes you from one term to
//   the next: find it, use it, go back with it (5–9) · one number and one rule make the whole
//   sequence (10–15) · it stops, or it goes on for ever (16–18). Slide 1 asks how many folds of
//   paper reach the Moon; slide 19 answers it with one number and one rule.
//
// ENGLISH, FRENCH AND HEBREW: every string has an …Fr and an …He twin and no …Vn twin. Hebrew
// runs right to left; sequences and sums stay left to right. The still diagrams stay in English.
//
// COPY-DOWN: 3 written panels: sequence and term (4), term-to-term rule (6), finite and
// infinite (17). SOUND: only the film on slide 16.
import { DIAGRAMS } from './diagrams.js'
import { Cover, ToTheMoon } from './moon.jsx'
import { FoldIt } from './fold.jsx'
import { Jumps } from './jumps.jsx'
import { FindTheRule, GoatYears, FillTheGaps, ThirdTerm, LineByLine, SameWords, FirstThree, TwoRules } from './asks.jsx'
import { Dogs } from './dogs.jsx'
import { SixOrEight } from './race.jsx'
import { Countdown } from './countdown.jsx'
import { StopOrGoOn } from './game.jsx'

const TEAL = '#0087a8'
const PURPLE = '#5c2483'
const ORANGE = '#c25e12'
const BLUE = '#1a5fa8'

export const slides = [
  // ════════════════════════════════════════════════════════════════════════
  // A SEQUENCE — numbers in order, and the rule that makes them
  // ════════════════════════════════════════════════════════════════════════

  // 1. Title and starter: a sheet of paper and the Moon
  {
    // ['game'], not 'game': the full-page layout, with the clicker still working.
    layout: ['game'],
    title: 'Generating Sequences',
    titleFr: 'Générer des suites',
    titleHe: 'יוצרים סדרות',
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
    text: 'Say what comes next, and how you know.',
    textFr: 'Dire ce qui vient ensuite, et comment tu le sais.',
    textHe: 'להגיד מה בא אחר כך, ואיך יודעים.',
    columns: [
      {
        heading: 'Find the rule',
        headingFr: 'Trouver la règle',
        headingHe: 'מוצאים את הכלל',
        accent: ORANGE,
        icon: 'Search',
        inlineSvg: DIAGRAMS.PIC_FIND,
        caption: 'Find how the numbers change.',
        captionFr: 'Trouver comment les nombres changent.',
        captionHe: 'למצוא איך המספרים משתנים.',
      },
      {
        heading: 'Use the rule',
        headingFr: 'Utiliser la règle',
        headingHe: 'משתמשים בכלל',
        accent: BLUE,
        icon: 'Layers',
        inlineSvg: DIAGRAMS.PIC_MAKE,
        caption: 'Make a list from one number.',
        captionFr: 'Faire une liste avec un seul nombre.',
        captionHe: 'ליצור רשימה ממספר אחד.',
      },
      {
        heading: 'Stop or go on?',
        headingFr: 'Stop ou encore ?',
        headingHe: 'עוצרים או ממשיכים?',
        accent: PURPLE,
        icon: 'Timer',
        inlineSvg: DIAGRAMS.PIC_STOP,
        caption: 'Say if the list has an end.',
        captionFr: 'Dire si la liste a une fin.',
        captionHe: 'להגיד אם לרשימה יש סוף.',
      },
    ],
  },

  // 3. Fold it: 1, 2, 4, 8, 16, 32 layers
  {
    layout: 'showcase',
    accent: ORANGE,
    icon: 'Layers',
    eyebrow: 'Fold your own paper · say the number first',
    eyebrowFr: 'Plie ta feuille · dis d’abord le nombre',
    eyebrowHe: 'קפלו את הדף שלכם · קודם אמרו את המספר',
    title: 'Fold It',
    titleFr: 'Plie la feuille',
    titleHe: 'מקפלים',
    widget: FoldIt,
  },

  // 4. Sequence and term (write)
  {
    layout: 'split',
    accent: TEAL,
    icon: 'ListOrdered',
    eyebrow: 'Key words · page 121',
    eyebrowFr: 'Mots clés · page 121',
    eyebrowHe: 'מילות מפתח · עמוד 121',
    title: 'Sequence and Term',
    titleFr: 'Suite et terme',
    titleHe: 'סדרה ואיבר',
    ratio: 43,
    inlineSvg: DIAGRAMS.SEQUENCE,
    content: 'Your paper made this **sequence**.',
    contentFr: 'Ta feuille a fait cette **suite**.',
    contentHe: 'הדף שלכם יצר את **הסדרה** הזאת.',
    notes: [
      {
        tone: 'write',
        text: '**Sequence:** a list of numbers in order, made by a rule.\n**Term:** one number in a sequence.',
        textFr: '**Suite (sequence) :** une liste de nombres dans l’ordre, faite avec une règle.\n**Terme (term) :** un nombre de la suite.',
        textHe: '**סדרה (sequence):** רשימה של מספרים לפי סדר, שנוצרת לפי כלל.\n**איבר (term):** מספר אחד בסדרה.',
      },
    ],
  },

  // 5. Jumps: Mr Bowen on a number line, three rules
  {
    layout: 'showcase',
    accent: BLUE,
    icon: 'ArrowUpRight',
    eyebrow: 'Say it first',
    eyebrowFr: 'Dis-le d’abord',
    eyebrowHe: 'אמרו קודם',
    title: 'What Is His Rule?',
    titleFr: 'Quelle est sa règle ?',
    titleHe: 'מה הכלל שלו?',
    widget: Jumps,
  },

  // 6. Term-to-term rule (write)
  {
    layout: 'split',
    accent: TEAL,
    icon: 'MoveRight',
    eyebrow: 'Key words · page 121',
    eyebrowFr: 'Mots clés · page 121',
    eyebrowHe: 'מילות מפתח · עמוד 121',
    title: 'Term-to-Term Rule',
    titleFr: 'La règle terme à terme',
    titleHe: 'כלל מאיבר לאיבר',
    ratio: 43,
    inlineSvg: DIAGRAMS.TERM_RULE,
    content: 'Mr Bowen’s first **rule**.',
    contentFr: 'La première **règle** de M. Bowen.',
    contentHe: '**הכלל** הראשון של מר בואן.',
    notes: [
      {
        tone: 'write',
        text: '**Term-to-term rule:** how to get from one term to the next.\n4, 11, 18, 25: the rule is **add 7**.',
        textFr: '**Règle terme à terme (term-to-term rule) :** comment passer d’un terme au suivant.\n4, 11, 18, 25 : la règle est **ajoute 7** (add 7).',
        textHe: '**כלל מאיבר לאיבר (term-to-term rule):** איך עוברים מאיבר אחד לאיבר הבא.\n\u20664, 11, 18, 25\u2069 הכלל הוא **הוסיפו 7** (add 7).',
      },
    ],
  },

  // 7. Four sequences on whiteboards: the rule and the next two terms
  {
    layout: 'showcase',
    accent: PURPLE,
    icon: 'HelpCircle',
    eyebrow: 'Whiteboards · one at a time',
    eyebrowFr: 'Ardoises · une à la fois',
    eyebrowHe: 'לוחות מחיקים · אחת בכל פעם',
    title: 'What Comes Next?',
    titleFr: 'Et ensuite ?',
    titleHe: 'מה בא אחר כך?',
    widget: FindTheRule,
  },

  // 8. The Year of the Goat: a real sequence, forwards and back
  {
    layout: ['game'],
    title: 'The Year of the Goat',
    titleFr: 'L’année de la chèvre',
    titleHe: 'שנת העז',
    widget: GoatYears,
  },

  // 9. Missing terms: find two neighbours first
  {
    layout: 'showcase',
    accent: ORANGE,
    icon: 'Search',
    eyebrow: 'Missing terms · step by step',
    eyebrowFr: 'Termes manquants · étape par étape',
    eyebrowHe: 'איברים חסרים · צעד אחר צעד',
    title: 'Fill the Gaps',
    titleFr: 'Complète la suite',
    titleHe: 'משלימים את החסר',
    widget: FillTheGaps,
  },

  // ════════════════════════════════════════════════════════════════════════
  // ONE NUMBER AND ONE RULE — make the sequence yourself
  // ════════════════════════════════════════════════════════════════════════

  // 10. Vote: the third term is two jumps
  {
    layout: 'showcase',
    accent: PURPLE,
    icon: 'Hand',
    eyebrow: 'Vote · left hand A, right hand B',
    eyebrowFr: 'Vote · main gauche A, main droite B',
    eyebrowHe: 'הצבעה · יד שמאל A, יד ימין B',
    title: 'The Third Term',
    titleFr: 'Le troisième terme',
    titleHe: 'האיבר השלישי',
    widget: ThirdTerm,
  },

  // 11. A rule of two steps, line by line
  {
    layout: 'showcase',
    accent: BLUE,
    icon: 'ListOrdered',
    eyebrow: 'Work it out · one box at a time',
    eyebrowFr: 'Calcule · une case à la fois',
    eyebrowHe: 'מחשבים · משבצת אחת בכל פעם',
    title: 'Line by Line',
    titleFr: 'Ligne par ligne',
    titleHe: 'שורה אחר שורה',
    widget: LineByLine,
  },

  // 12. The same words in another order
  {
    layout: 'showcase',
    accent: PURPLE,
    icon: 'Scale',
    eyebrow: 'Thumbs up: the same · thumbs down: different',
    eyebrowFr: 'Pouce en haut : les mêmes · en bas : différentes',
    eyebrowHe: 'אגודל למעלה: זהות · אגודל למטה: שונות',
    title: 'Which First?',
    titleFr: 'Quoi d’abord ?',
    titleHe: 'מה קודם?',
    widget: SameWords,
  },

  // 13. Whiteboards: the first three terms
  {
    layout: 'showcase',
    accent: PURPLE,
    icon: 'HelpCircle',
    eyebrow: 'Whiteboards · one at a time · show your working',
    eyebrowFr: 'Ardoises · une à la fois · montre ton calcul',
    eyebrowHe: 'לוחות מחיקים · אחת בכל פעם · הראו את הדרך',
    title: 'Make the Sequence',
    titleFr: 'Construis la suite',
    titleHe: 'יוצרים את הסדרה',
    widget: FirstThree,
  },

  // 14. Bruno's house: dogs that come and go
  {
    layout: 'showcase',
    accent: BLUE,
    icon: 'MessageSquare',
    eyebrow: 'Word problem · what happens next?',
    eyebrowFr: 'Problème · que se passe-t-il ensuite ?',
    eyebrowHe: 'שאלה מילולית · מה יקרה עכשיו?',
    title: 'Bruno’s House',
    titleFr: 'Chez Bruno',
    titleHe: 'הבית של ברונו',
    widget: Dogs,
  },

  // 15. 2, 4, …: a vote, 6 or 8? Then two rules side by side
  {
    layout: 'showcase',
    accent: ORANGE,
    icon: 'Scale',
    eyebrow: 'Vote · left hand A, right hand B',
    eyebrowFr: 'Vote · main gauche A, main droite B',
    eyebrowHe: 'הצבעה · יד שמאל A, יד ימין B',
    title: 'Is It 6 or 8?',
    titleFr: '6 ou 8 ?',
    titleHe: '6 או 8?',
    widget: SixOrEight,
  },

  // ════════════════════════════════════════════════════════════════════════
  // DOES IT STOP?
  // ════════════════════════════════════════════════════════════════════════

  // 16. A real countdown, with its own sound
  {
    layout: ['game'],
    title: 'Countdown',
    titleFr: 'Le compte à rebours',
    titleHe: 'ספירה לאחור',
    widget: Countdown,
  },

  // 17. Finite and infinite (write)
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Repeat',
    eyebrow: 'Key words · page 122',
    eyebrowFr: 'Mots clés · page 122',
    eyebrowHe: 'מילות מפתח · עמוד 122',
    title: 'Finite and Infinite',
    titleFr: 'Finie et infinie',
    titleHe: 'סופית ואינסופית',
    ratio: 43,
    inlineSvg: DIAGRAMS.FINITE,
    content: 'Does it have an **end**?',
    contentFr: 'A-t-elle une **fin** ?',
    contentHe: 'יש לה **סוף**?',
    notes: [
      {
        tone: 'write',
        text: '**Finite sequence:** it has a last term.\n**Infinite sequence:** it goes on for ever. We write **…** at the end.',
        textFr: '**Suite finie (finite) :** elle a un dernier terme.\n**Suite infinie (infinite) :** elle continue toujours. On écrit **…** à la fin.',
        textHe: '**סדרה סופית (finite):** יש לה איבר אחרון.\n**סדרה אינסופית (infinite):** היא נמשכת לנצח. כותבים **…** בסוף.',
      },
    ],
  },

  // 18. The standing game
  {
    layout: 'showcase',
    accent: BLUE,
    icon: 'Trophy',
    eyebrow: 'A game · everyone stands · wrong? Sit down',
    eyebrowFr: 'Un jeu · tout le monde debout · faux ? Assieds-toi',
    eyebrowHe: 'משחק · כולם עומדים · טעיתם? שבו',
    title: 'Stop or Go On?',
    titleFr: 'Stop ou encore ?',
    titleHe: 'עוצרת או ממשיכה?',
    widget: StopOrGoOn,
  },

  // ════════════════════════════════════════════════════════════════════════
  // CLOSE
  // ════════════════════════════════════════════════════════════════════════

  // 19. Back to the starter: 0.1 mm, multiply by 2
  {
    layout: ['game'],
    title: 'To the Moon',
    titleFr: 'Jusqu’à la Lune',
    titleHe: 'עד הירח',
    widget: ToTheMoon,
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
    titleFr: 'Sais-tu faire ceci ?',
    titleHe: 'אתם יודעים לעשות את זה?',
    content: '> Check your notebook: **3 written panels**.',
    contentFr: '> Vérifie ton cahier : **3 encadrés recopiés**.',
    contentHe: '> בדקו את המחברת: **3 מסגרות מועתקות**.',
    items: [
      { text: 'Find the **term-to-term rule** and write the next **terms**.', textFr: 'Trouver la **règle terme à terme** et écrire les **termes** suivants.', textHe: 'למצוא את **הכלל מאיבר לאיבר** ולכתוב את **האיברים** הבאים.' },
      { text: 'Fill in a **missing term**, forwards or back.', textFr: 'Trouver un **terme manquant**, en avant ou en arrière.', textHe: 'להשלים **איבר חסר**, קדימה או אחורה.' },
      { text: 'Make a **sequence** from a first term and a rule.', textFr: 'Construire une **suite** avec un premier terme et une règle.', textHe: 'ליצור **סדרה** מאיבר ראשון ומכלל.' },
      { text: 'Say if a sequence is **finite** or **infinite**.', textFr: 'Dire si une suite est **finie** ou **infinie**.', textHe: 'להגיד אם סדרה היא **סופית** או **אינסופית**.' },
    ],
  },

  // 21. Exit: 3, 9, … with two rules
  {
    layout: ['game'],
    title: 'Two Rules',
    titleFr: 'Deux règles',
    titleHe: 'שני כללים',
    widget: TwoRules,
  },
]
