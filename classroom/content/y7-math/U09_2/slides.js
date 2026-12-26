// content/y7-math/U09_2/slides.js
// Year 7 Mathematics · 9.2 Generating sequences (2): sequences of patterns, the second lesson of
// Unit 9. 21 slides, about 55 minutes. Source: Workbook Unit 9, Section 9.2 (pp. 124–129) and
// the Teacher Resource's ideas for 9.2; there is no Learner's Book for this unit. Every drawing
// on the slides is our own, so Exercise 9.2 is unspent. No homework slide.
//
// BUILT LIKE 9.1, the maths exemplar (Mr Bowen, 26 December 2026: "next make 9.2 to this same
// level of quality"): every answer lands where the question is, in green, and green is used for
// nothing else; what is new in a pattern is orange; a picture shows its answer only when pressed.
//
// ONE QUESTION: how many in pattern 10, without drawing it? The answer, in order:
//   a pattern that grows makes a sequence (3–4) · look at what is new: that is the rule, and it
//   goes in a table (5–8) · pattern 10 is 9 jumps after pattern 1 (9–14) · say why (15–17).
// Slide 1 asks how many people sit at 10 tables in a row; slide 18 answers it.
// The idea under all of it: shapes that touch share something, a pen or a place at the table,
// so pattern 10 is not ten times pattern 1, and pattern 8 is not double pattern 4.
//
// ENGLISH, FRENCH AND HEBREW: every string has an …Fr and an …He twin and no …Vn twin. Hebrew
// runs right to left; patterns, tables and sums stay left to right. The still diagrams stay in English.
//
// COPY-DOWN: 3 written panels: sequence of patterns (4), the table and the rule (7), a far
// pattern (11). No sound, no film.
import { DIAGRAMS } from './diagrams.js'
import { Cover, PushTogether, DinnerFor40 } from './tables.jsx'
import { BuildIt, Double } from './build.jsx'
import { WhatIsNew, ToTable, FourPatterns, FarOnes, IsHeCorrect, DrawYourOwn } from './asks.jsx'
import { JumpsVote, FarAway } from './far.jsx'
import { ChairStack, DogOnIt } from './real.jsx'
import { RealOrFake } from './game.jsx'

const TEAL = '#0087a8'
const PURPLE = '#5c2483'
const ORANGE = '#c25e12'
const BLUE = '#1a5fa8'

export const slides = [
  // ════════════════════════════════════════════════════════════════════════
  // A PATTERN THAT GROWS IS A SEQUENCE
  // ════════════════════════════════════════════════════════════════════════

  // 1. Title and starter: 10 tables in a row
  {
    // ['game'], not 'game': the full-page layout, with the clicker still working.
    layout: ['game'],
    title: 'Sequences of Patterns',
    titleFr: 'Suites de motifs',
    titleHe: 'סדרות של דגמים',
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
    text: 'Say how many in pattern 10, without drawing it.',
    textFr: 'Dire combien dans le motif 10, sans le dessiner.',
    textHe: 'להגיד כמה יש בדגם 10, בלי לצייר אותו.',
    columns: [
      {
        heading: 'What is new?',
        headingFr: 'Quoi de nouveau ?',
        headingHe: 'מה חדש?',
        accent: ORANGE,
        icon: 'Search',
        inlineSvg: DIAGRAMS.PIC_NEW,
        caption: 'See what is added each time.',
        captionFr: 'Voir ce qu’on ajoute à chaque fois.',
        captionHe: 'לראות מה מוסיפים בכל פעם.',
      },
      {
        heading: 'Make a table',
        headingFr: 'Faire un tableau',
        headingHe: 'עושים טבלה',
        accent: BLUE,
        icon: 'Table',
        inlineSvg: DIAGRAMS.PIC_TABLE,
        caption: 'Turn pictures into numbers.',
        captionFr: 'Changer les dessins en nombres.',
        captionHe: 'להפוך ציורים למספרים.',
      },
      {
        heading: 'Go far',
        headingFr: 'Aller loin',
        headingHe: 'מתקדמים רחוק',
        accent: PURPLE,
        icon: 'ArrowRight',
        inlineSvg: DIAGRAMS.PIC_FAR,
        caption: 'Jump from pattern 1 to pattern 10.',
        captionFr: 'Sauter du motif 1 au motif 10.',
        captionHe: 'לקפוץ מדגם 1 לדגם 10.',
      },
    ],
  },

  // 3. Build it: 4, 7, 10, 13, 16 pens
  {
    layout: 'showcase',
    accent: ORANGE,
    icon: 'Pencil',
    eyebrow: 'Do it with your own pens · say it first',
    eyebrowFr: 'Fais-le avec tes stylos · dis-le d’abord',
    eyebrowHe: 'עשו את זה עם העטים שלכם · אמרו קודם',
    title: 'Build It',
    titleFr: 'Construis-le',
    titleHe: 'בונים',
    widget: BuildIt,
  },

  // 4. Sequence of patterns (write)
  {
    layout: 'split',
    accent: TEAL,
    icon: 'ListOrdered',
    eyebrow: 'Key words · page 124',
    eyebrowFr: 'Mots clés · page 124',
    eyebrowHe: 'מילות מפתח · עמוד 124',
    title: 'Sequence of Patterns',
    titleFr: 'Suite de motifs',
    titleHe: 'סדרה של דגמים',
    ratio: 43,
    inlineSvg: DIAGRAMS.PATTERNS,
    content: 'Your pens made this **sequence of patterns**.',
    contentFr: 'Tes stylos ont fait cette **suite de motifs**.',
    contentHe: 'העטים שלכם יצרו את **סדרת הדגמים** הזאת.',
    notes: [
      {
        tone: 'write',
        text: '**Sequence of patterns:** shapes that change by a rule.\nCount each pattern. The numbers make a sequence.',
        textFr: '**Suite de motifs (sequence of patterns) :** des formes qui changent avec une règle.\nCompte chaque motif. Les nombres font une suite.',
        textHe: '**סדרה של דגמים (sequence of patterns):** צורות שמשתנות לפי כלל.\nסופרים כל דגם. המספרים יוצרים סדרה.',
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════════════
  // LOOK AT WHAT IS NEW — the rule, and the table
  // ════════════════════════════════════════════════════════════════════════

  // 5. Three patterns: the new part, the rule, pattern 4
  {
    layout: 'showcase',
    accent: ORANGE,
    icon: 'Search',
    eyebrow: 'Say it first · then draw',
    eyebrowFr: 'Dis-le d’abord · puis dessine',
    eyebrowHe: 'אמרו קודם · אחר כך ציירו',
    title: 'What Is New?',
    titleFr: 'Quoi de nouveau ?',
    titleHe: 'מה חדש?',
    widget: WhatIsNew,
  },

  // 6. Tiles round a fish pond, and the table under them
  {
    layout: 'showcase',
    accent: BLUE,
    icon: 'Table',
    // the Workbook's own words for it
    eyebrow: 'Copy and complete the table · fill it in',
    eyebrowFr: 'Recopie et complète · « Copy and complete the table »',
    eyebrowHe: 'העתיקו והשלימו · "Copy and complete the table"',
    title: 'From Picture to Table',
    titleFr: 'Du dessin au tableau',
    titleHe: 'מהציור לטבלה',
    widget: ToTable,
  },

  // 7. The table and the rule (write)
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Table',
    eyebrow: 'Key words · page 124',
    eyebrowFr: 'Mots clés · page 124',
    eyebrowHe: 'מילות מפתח · עמוד 124',
    title: 'The Table and the Rule',
    titleFr: 'Le tableau et la règle',
    titleHe: 'הטבלה והכלל',
    ratio: 43,
    inlineSvg: DIAGRAMS.TABLE,
    content: 'The **orange** tiles are new.',
    contentFr: 'Les carreaux **orange** sont nouveaux.',
    contentHe: 'האריחים **הכתומים** חדשים.',
    notes: [
      {
        tone: 'write',
        // the definition is word for word the one on slide 6 of 9.1
        text: '**Table:** the pattern number on top, the number of tiles under it.\n**Term-to-term rule:** how to get from one term to the next. Here: **add 4**.',
        textFr: '**Tableau (table) :** le numéro du motif en haut, le nombre de carreaux en dessous.\n**Règle terme à terme (term-to-term rule) :** comment passer d’un terme au suivant. Ici : **ajoute 4** (add 4).',
        textHe: '**טבלה (table):** מספר הדגם למעלה, ומספר האריחים מתחתיו.\n**כלל מאיבר לאיבר (term-to-term rule):** איך עוברים מאיבר אחד לאיבר הבא. כאן: **הוסיפו 4** (add 4).',
      },
    ],
  },

  // 8. Whiteboards: four patterns
  {
    layout: 'showcase',
    accent: PURPLE,
    icon: 'HelpCircle',
    eyebrow: 'Whiteboards · one at a time',
    eyebrowFr: 'Ardoises · un motif à la fois',
    eyebrowHe: 'לוחות מחיקים · דגם אחד בכל פעם',
    title: 'Four Patterns',
    titleFr: 'Quatre motifs',
    titleHe: 'ארבעה דגמים',
    widget: FourPatterns,
  },

  // ════════════════════════════════════════════════════════════════════════
  // GO FAR — pattern 10 without drawing it
  // ════════════════════════════════════════════════════════════════════════

  // 9. Vote: 10 jumps or 9?
  {
    layout: 'showcase',
    accent: PURPLE,
    icon: 'Hand',
    eyebrow: 'Vote · left hand A, right hand B',
    eyebrowFr: 'Vote · main gauche A, main droite B',
    eyebrowHe: 'הצבעה · יד שמאל A, יד ימין B',
    title: 'How Many Jumps?',
    titleFr: 'Combien de sauts ?',
    titleHe: 'כמה קפיצות?',
    widget: JumpsVote,
  },

  // 10. Pattern 10 in three lines, then built to check (4 blue and 27 orange pens); then pattern 20
  {
    layout: 'showcase',
    accent: BLUE,
    icon: 'ListOrdered',
    eyebrow: 'Work it out · one box at a time',
    eyebrowFr: 'Calcule · une case à la fois',
    eyebrowHe: 'מחשבים · משבצת אחת בכל פעם',
    title: 'Far Away',
    titleFr: 'Très loin',
    titleHe: 'רחוק מאוד',
    widget: FarAway,
  },

  // 11. A far pattern (write)
  {
    layout: 'split',
    accent: TEAL,
    icon: 'ArrowRight',
    eyebrow: 'Write this down',
    eyebrowFr: 'Recopie',
    eyebrowHe: 'העתיקו למחברת',
    title: 'Without Drawing',
    titleFr: 'Sans dessiner',
    titleHe: 'בלי לצייר',
    ratio: 43,
    inlineSvg: DIAGRAMS.FAR,
    content: 'The pens again: **add 3**.',
    contentFr: 'Encore les stylos : **ajoute 3**.',
    contentHe: 'שוב העטים: **הוסיפו 3**.',
    notes: [
      {
        tone: 'write',
        text: '**Jumps:** the pattern number − 1. Pattern 10 is **9 jumps** after pattern 1.\npattern 1 + jumps × rule\n4 + 9 × 3 = 31',
        textFr: '**Sauts (jumps) :** le numéro du motif − 1. Le motif 10 est **9 sauts** après le motif 1.\nmotif 1 + sauts × règle\n4 + 9 × 3 = 31',
        textHe: '**קפיצות (jumps):** מספר הדגם פחות 1. דגם 10 נמצא **9 קפיצות** אחרי דגם 1.\nדגם 1 + קפיצות × כלל\n\u20664 + 9 × 3 = 31\u2069',
      },
    ],
  },

  // 12. Is it double? Two pattern 4s pushed together
  {
    layout: 'showcase',
    accent: PURPLE,
    icon: 'Hand',
    eyebrow: 'Vote · left hand A, right hand B',
    eyebrowFr: 'Vote · main gauche A, main droite B',
    eyebrowHe: 'הצבעה · יד שמאל A, יד ימין B',
    title: 'Is It Double?',
    titleFr: 'Est-ce le double ?',
    titleHe: 'האם זה כפול?',
    widget: Double,
  },

  // 13. Whiteboards: far patterns
  {
    layout: 'showcase',
    accent: PURPLE,
    icon: 'HelpCircle',
    // the Workbook: "Show how you worked out your answers."
    eyebrow: 'Whiteboards · show how you worked it out',
    eyebrowFr: 'Ardoises · montre ton calcul',
    eyebrowHe: 'לוחות מחיקים · הראו איך חישבתם',
    title: 'Find the Far Pattern',
    titleFr: 'Trouve le motif lointain',
    titleHe: 'מוצאים את הדגם הרחוק',
    widget: FarOnes,
  },

  // 14. A real stack of chairs
  {
    layout: ['game'],
    title: 'The Stack',
    titleFr: 'La pile',
    titleHe: 'הערימה',
    widget: ChairStack,
  },

  // ════════════════════════════════════════════════════════════════════════
  // SAY WHY
  // ════════════════════════════════════════════════════════════════════════

  // 15. Two patterns are under the dogs
  {
    layout: 'showcase',
    accent: ORANGE,
    icon: 'Search',
    eyebrow: 'Missing patterns · step by step',
    eyebrowFr: 'Motifs manquants · étape par étape',
    eyebrowHe: 'דגמים חסרים · צעד אחר צעד',
    title: 'The Dogs Sat on It',
    titleFr: 'Les chiens sont assis dessus',
    titleHe: 'הכלבים התיישבו על זה',
    widget: DogOnIt,
  },

  // 16. "Is he correct? Explain your answer."
  {
    layout: 'showcase',
    accent: BLUE,
    icon: 'MessageSquare',
    eyebrow: 'English check · “Explain your answer”',
    eyebrowFr: 'Point d’anglais · « Explain your answer »',
    eyebrowHe: 'בודקים אנגלית · "Explain your answer"',
    title: 'Is He Correct?',
    titleFr: 'A-t-il raison ?',
    titleHe: 'האם הוא צודק?',
    widget: IsHeCorrect,
  },

  // 17. The standing game
  {
    layout: 'showcase',
    accent: BLUE,
    icon: 'Trophy',
    eyebrow: 'A game · everyone stands · wrong? Sit down',
    eyebrowFr: 'Un jeu · tout le monde debout · faux ? Assieds-toi',
    eyebrowHe: 'משחק · כולם עומדים · טעיתם? שבו',
    title: 'Real or Fake?',
    titleFr: 'Vrai ou faux ?',
    titleHe: 'אמיתי או מזויף?',
    widget: RealOrFake,
  },

  // ════════════════════════════════════════════════════════════════════════
  // CLOSE
  // ════════════════════════════════════════════════════════════════════════

  // 18. Back to the starter: 22, not 40
  {
    layout: ['game'],
    title: 'Push the Tables Together',
    titleFr: 'Colle les tables',
    titleHe: 'מצמידים את השולחנות',
    widget: PushTogether,
  },

  // 19. The same rule the other way: 40 at dinner
  {
    layout: ['game'],
    title: 'Dinner for 40',
    titleFr: 'Dîner pour 40',
    titleHe: 'ארוחת ערב ל-40',
    widget: DinnerFor40,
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
      { text: 'See what is **new** and say the **term-to-term rule**.', textFr: 'Voir ce qui est **nouveau** et dire la **règle terme à terme**.', textHe: 'לראות מה **חדש** ולהגיד את **הכלל מאיבר לאיבר**.' },
      { text: 'Put a **sequence of patterns** in a **table**.', textFr: 'Mettre une **suite de motifs** dans un **tableau**.', textHe: 'לשים **סדרה של דגמים** ב**טבלה**.' },
      { text: 'Work out **pattern 10** without drawing it.', textFr: 'Calculer le **motif 10** sans le dessiner.', textHe: 'לחשב את **דגם 10** בלי לצייר אותו.' },
      { text: '**Explain** why a number is in the sequence, or not.', textFr: '**Expliquer** pourquoi un nombre est dans la suite, ou non.', textHe: '**להסביר** למה מספר נמצא בסדרה, או לא.' },
    ],
  },

  // 21. Exit: draw your own 2, 5, 8
  {
    layout: ['game'],
    title: 'Draw Your Own',
    titleFr: 'Dessine le tien',
    titleHe: 'ציירו דגם משלכם',
    widget: DrawYourOwn,
  },
]
