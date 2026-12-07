// content/y7-math/U08_1/slides.js
// Year 7 Mathematics · 8.1 Identifying the symmetry of 2D shapes. A short
// lesson, about 40 minutes, 16 slides (Mr Bowen, 7 December 2026: "don't make
// these slides too much or too many, but use widgets to help me show line
// symmetry and rotational symmetry").
// Source: Workbook Unit 8, Section 8.1 (pp. 102–107); there is no Learner's
// Book for this unit. Every shape on the slides is our own, so Exercise 8.1 is
// unspent. No homework slide.
//
// ENGLISH, FRENCH AND HEBREW (as on 7.1–7.5). Every string has an …Fr and an
// …He twin and no …Vn twin; the diagrams stay in English. Hebrew is right to
// left (the player mirrors the slide; the widgets' stages do not). Hebrew
// conventions as on 7.2–7.5: the plural imperative (כתבו, קפלו, סובבו); Mr
// Bowen = מר בואן; the English key words stay beside the Hebrew, as in the
// French. The vote (7) sets `vote: true`, so A stays on the left in Hebrew.
// No Hebrew speaker has checked the Hebrew.
//
// THE ARC:
//   Lines     Fold a square (the starter). Line of symmetry (write). Vertical,
//             horizontal, diagonal (write). A rectangle: how many lines? (asked
//             first). Mirror Lines (the square answers the starter; the
//             rectangle's diagonals are the trap). Vote: parallelogram or
//             kite? Its answer. Whiteboards: count the lines.
//   Turns     A rectangle on tracing paper: how many fits? (asked first).
//             Tracing Paper (the Workbook's method). Rotational symmetry and
//             order (write). Whiteboards: the same four shapes, now the order.
//             Mr Bowen's pizza, deadpan.
//
// The goals slide (2) and the checklist (15) say the same things.
//
// COPY-DOWN: 3 written panels — line of symmetry (3), vertical / horizontal /
// diagonal (4), rotational symmetry and order (12). No drawing.
import { DIAGRAMS } from './diagrams.js'
import { MirrorLines } from './mirror.jsx'
import { TracingPaper } from './turn.jsx'

const TEAL = '#0087a8'
const PURPLE = '#5c2483'
const ORANGE = '#c25e12'
const GREEN = '#4a8b23'
const BLUE = '#1a5fa8'

export const slides = [
  // ════════════════════════════════════════════════════════════════════════
  // LINES OF SYMMETRY
  // ════════════════════════════════════════════════════════════════════════

  // 1. Hero + starter: fold a square
  {
    layout: 'hero',
    color: BLUE,
    icon: 'Triangle',
    brand: 'Year 7 Mathematics',
    brandFr: 'Maths 7e année',
    brandHe: 'מתמטיקה · Year 7',
    eyebrow: 'Unit 8 · 8.1',
    eyebrowFr: 'Unité 8 · 8.1',
    eyebrowHe: 'יחידה 8 · 8.1',
    title: 'Symmetry of 2D Shapes',
    titleFr: 'La symétrie des formes',
    titleHe: 'סימטריה של צורות',
    card: {
      icon: 'Pencil',
      badge: 'Starter',
      badgeFr: 'Pour commencer',
      badgeHe: 'משימת פתיחה',
      text: 'Fold a square in half so the two halves match. In how many **different** ways can you do it?',
      textFr: 'Plie un carré en deux pour que les deux moitiés se superposent. De combien de façons **différentes**\u00a0?',
      textHe: 'קפלו ריבוע לשניים כך ששני החצאים מתאימים. בכמה דרכים **שונות** אפשר לעשות את זה?',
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
    text: 'Find the symmetry in shapes.',
    textFr: 'Trouver la symétrie des formes.',
    textHe: 'למצוא סימטריה בצורות.',
    columns: [
      {
        heading: 'Fold it',
        headingFr: 'Plier',
        headingHe: 'לקפל',
        accent: ORANGE,
        icon: 'ArrowLeftRight',
        inlineSvg: DIAGRAMS.PIC_LINE,
        caption: 'Find where a shape folds in half.',
        captionFr: 'Trouver où une forme se plie en deux.',
        captionHe: 'למצוא איפה צורה מתקפלת לשניים.',
      },
      {
        heading: 'Turn it',
        headingFr: 'Tourner',
        headingHe: 'לסובב',
        accent: BLUE,
        icon: 'RotateCcw',
        inlineSvg: DIAGRAMS.PIC_TURN,
        caption: 'Turn a shape on tracing paper.',
        captionFr: 'Tourner une forme sur du papier calque.',
        captionHe: 'לסובב צורה על נייר שקוף.',
      },
      {
        heading: 'Count',
        headingFr: 'Compter',
        headingHe: 'לספור',
        accent: GREEN,
        icon: 'Hash',
        inlineSvg: DIAGRAMS.PIC_ORDER,
        caption: 'Count how many times it fits.',
        captionFr: 'Compter combien de fois elle colle.',
        captionHe: 'לספור כמה פעמים היא מתאימה.',
      },
    ],
  },

  // 3. Line of symmetry (write)
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'ArrowLeftRight',
    eyebrow: 'Key word',
    eyebrowFr: 'Mot clé',
    eyebrowHe: 'מילת מפתח',
    title: 'Line of Symmetry',
    titleFr: 'Axe de symétrie',
    titleHe: 'ציר סימטריה',
    ratio: 45,
    inlineSvg: DIAGRAMS.KEY_LINE,
    notes: [
      {
        tone: 'write',
        text: '**Line of symmetry** (mirror line): it cuts a shape into two halves that match exactly.',
        textFr: '**Axe de symétrie** (line of symmetry, mirror line)\u00a0: il coupe une forme en deux moitiés qui se superposent exactement.',
        textHe: '**ציר סימטריה** (line of symmetry, mirror line): קו שמחלק צורה לשני חצאים שמתאימים בדיוק.',
      },
      {
        tone: 'info',
        badge: false,
        text: 'Put a mirror on the line: you see the whole shape again.',
        textFr: 'Pose un miroir sur la ligne\u00a0: tu revois la forme entière.',
        textHe: 'שימו מראה על הקו: רואים שוב את כל הצורה.',
      },
    ],
  },

  // 4. Vertical, horizontal, diagonal (write)
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'Ruler',
    eyebrow: 'Key words',
    eyebrowFr: 'Mots clés',
    eyebrowHe: 'מילות מפתח',
    title: 'Which Way Does It Go?',
    titleFr: 'Dans quel sens\u00a0?',
    titleHe: 'לאיזה כיוון?',
    ratio: 42,
    inlineSvg: DIAGRAMS.DIRECTIONS,
    notes: [
      {
        tone: 'write',
        text: '**vertical:** up and down\n**horizontal:** side to side\n**diagonal:** corner to corner',
        textFr: '**verticale** (vertical)\u00a0: de haut en bas\n**horizontale** (horizontal)\u00a0: de gauche à droite\n**diagonale** (diagonal)\u00a0: d’un coin à l’autre',
        textHe: '**אנכי** (vertical): למעלה ולמטה\n**אופקי** (horizontal): מצד לצד\n**אלכסוני** (diagonal): מפינה לפינה',
      },
    ],
  },

  // 5. Ask first: the rectangle (Mirror Lines answers it)
  {
    layout: 'split',
    accent: PURPLE,
    icon: 'HelpCircle',
    eyebrow: 'Think first · whiteboards',
    eyebrowFr: 'Réfléchis d’abord · ardoises',
    eyebrowHe: 'חשבו קודם · לוחות מחיקים',
    title: 'A Rectangle',
    titleFr: 'Un rectangle',
    titleHe: 'מלבן',
    ratio: 45,
    inlineSvg: DIAGRAMS.RECT_ASK,
    content: 'How many **lines of symmetry** does a rectangle have?\n\nIs a **diagonal** one of them?',
    contentFr: 'Combien d’**axes de symétrie** a un rectangle\u00a0?\n\nUne **diagonale** en est-elle un\u00a0?',
    contentHe: 'כמה **צירי סימטריה** יש למלבן?\n\nהאם **אלכסון** הוא אחד מהם?',
  },

  // 6. Mirror Lines: fold over each line, fits or not?
  {
    layout: 'showcase',
    accent: ORANGE,
    icon: 'ArrowLeftRight',
    eyebrow: 'Say it first',
    eyebrowFr: 'Dis-le d’abord',
    eyebrowHe: 'אמרו קודם',
    title: 'Mirror Lines',
    titleFr: 'Les axes de symétrie',
    titleHe: 'קווי מראה',
    widget: MirrorLines,
    caption: 'Before each press, say: **fits** or **does not fit**?',
    captionFr: 'Avant chaque clic, dis\u00a0: **ça colle** ou **ça ne colle pas**\u00a0?',
    captionHe: 'לפני כל לחיצה, אמרו: **מתאים** או **לא מתאים**?',
  },

  // 7. Vote: parallelogram or kite?
  {
    layout: 'compare',
    accent: PURPLE,
    icon: 'Hand',
    vote: true,
    eyebrow: 'Vote with one hand',
    eyebrowFr: 'Vote avec une main',
    eyebrowHe: 'הצביעו ביד אחת',
    title: 'Which Line Fits?',
    titleFr: 'Quel axe colle\u00a0?',
    titleHe: 'איזה קו מתאים?',
    text: 'Which dashed line is a **line of symmetry**?',
    textFr: 'Quelle ligne en pointillés est un **axe de symétrie**\u00a0?',
    textHe: 'איזה קו מקווקו הוא **ציר סימטריה**?',
    columns: [
      { heading: 'A · left hand up', headingFr: 'A · main gauche levée', headingHe: 'A · יד שמאל למעלה', accent: BLUE, icon: 'Hand', inlineSvg: DIAGRAMS.VOTE_A },
      { heading: 'B · right hand up', headingFr: 'B · main droite levée', headingHe: 'B · יד ימין למעלה', accent: ORANGE, icon: 'Hand', inlineSvg: DIAGRAMS.VOTE_B },
    ],
  },

  // 8. Answer B: the parallelogram does not fold on its diagonal
  {
    layout: 'split',
    accent: TEAL,
    icon: 'CheckCircle2',
    eyebrow: 'Answer: B',
    eyebrowFr: 'Réponse\u00a0: B',
    eyebrowHe: 'תשובה: B',
    title: 'The Diagonal Does Not Fit',
    titleFr: 'La diagonale ne colle pas',
    titleHe: 'האלכסון לא מתאים',
    ratio: 45,
    inlineSvg: DIAGRAMS.PARA_FOLD,
    content: 'Fold the **parallelogram** on its diagonal: the copy lands in a different place.\n\nThe **kite** folds on its line exactly.',
    contentFr: 'Plie le **parallélogramme** sur sa diagonale\u00a0: la copie tombe ailleurs.\n\nLe **cerf-volant** se plie exactement sur son axe.',
    contentHe: 'קפלו את **המקבילית** על האלכסון: העותק נוחת במקום אחר.\n\n**הדלתון** מתקפל על הקו שלו בדיוק.',
    reveal: {
      label: 'Any line?',
      labelFr: 'Un autre axe\u00a0?',
      labelHe: 'קו אחר?',
      answer: 'No. A parallelogram has **no** line of symmetry.',
      answerFr: 'Non. Un parallélogramme n’a **aucun** axe de symétrie.',
      answerHe: 'לא. למקבילית **אין** ציר סימטריה.',
    },
  },

  // 9. Whiteboards: count the lines
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'PenLine',
    eyebrow: 'Whiteboards',
    eyebrowFr: 'Ardoises',
    eyebrowHe: 'לוחות מחיקים',
    title: 'Count the Lines',
    titleFr: 'Compte les axes',
    titleHe: 'ספרו את הצירים',
    ratio: 40,
    inlineSvg: DIAGRAMS.SHAPES4,
    content: 'Draw each shape. Draw its **lines of symmetry**. How many?',
    contentFr: 'Dessine chaque forme et ses **axes de symétrie**. Combien\u00a0?',
    contentHe: 'שרטטו כל צורה ואת **צירי הסימטריה** שלה. כמה יש?',
    reveal: {
      label: 'Check your answers',
      labelFr: 'Vérifie tes réponses',
      labelHe: 'בדקו את התשובות',
      answer: '**a** 1 (horizontal)\n**b** 2\n**c** 3\n**d** 0',
      answerFr: '**a** 1 (horizontal)\n**b** 2\n**c** 3\n**d** 0',
      answerHe: '**a** 1 (אופקי)\n**b** 2\n**c** 3\n**d** 0',
    },
  },

  // ════════════════════════════════════════════════════════════════════════
  // ROTATIONAL SYMMETRY — turn the tracing paper
  // ════════════════════════════════════════════════════════════════════════

  // 10. Ask first: the rectangle on tracing paper
  {
    layout: 'split',
    accent: PURPLE,
    icon: 'HelpCircle',
    eyebrow: 'Think first · whiteboards',
    eyebrowFr: 'Réfléchis d’abord · ardoises',
    eyebrowHe: 'חשבו קודם · לוחות מחיקים',
    title: 'Turn the Rectangle',
    titleFr: 'Tourne le rectangle',
    titleHe: 'סובבו את המלבן',
    ratio: 45,
    inlineSvg: DIAGRAMS.RECT_ASK,
    content: 'Trace the rectangle. Turn the tracing paper one **full turn**.\n\nHow many times does it **fit** on the rectangle?',
    contentFr: 'Décalque le rectangle. Fais faire un **tour complet** au calque.\n\nCombien de fois **colle**-t-il sur le rectangle\u00a0?',
    contentHe: 'העתיקו את המלבן לנייר שקוף. סובבו את הנייר **סיבוב שלם**.\n\nכמה פעמים הוא **מתאים** על המלבן?',
  },

  // 11. Tracing Paper: the Workbook's method, one fit a press
  {
    layout: 'showcase',
    accent: BLUE,
    icon: 'RotateCcw',
    eyebrow: 'Say it first',
    eyebrowFr: 'Dis-le d’abord',
    eyebrowHe: 'אמרו קודם',
    title: 'Tracing Paper',
    titleFr: 'Le papier calque',
    titleHe: 'נייר שקוף',
    widget: TracingPaper,
    caption: 'Before each press, say: will it fit **again** before one full turn?',
    captionFr: 'Avant chaque clic, dis\u00a0: va-t-il coller **encore** avant un tour complet\u00a0?',
    captionHe: 'לפני כל לחיצה, אמרו: האם זה יתאים **שוב** לפני סיבוב שלם?',
  },

  // 12. Rotational symmetry and order (write)
  {
    layout: 'split',
    accent: BLUE,
    icon: 'RotateCcw',
    eyebrow: 'Key words',
    eyebrowFr: 'Mots clés',
    eyebrowHe: 'מילות מפתח',
    title: 'Rotational Symmetry',
    titleFr: 'Symétrie de rotation',
    titleHe: 'סימטריה סיבובית',
    ratio: 48,
    inlineSvg: DIAGRAMS.PIC_ORDER,
    notes: [
      {
        tone: 'write',
        text: '**Rotational symmetry:** the shape fits on itself when you turn it.\n**Order:** how many times it fits in one **full turn**.',
        textFr: '**Symétrie de rotation** (rotational symmetry)\u00a0: la forme colle sur elle-même quand on la tourne.\n**Ordre** (order)\u00a0: combien de fois elle colle en un **tour complet**.',
        textHe: '**סימטריה סיבובית** (rotational symmetry): הצורה מתאימה לעצמה כשמסובבים אותה.\n**סדר** (order): כמה פעמים היא מתאימה ב**סיבוב שלם**.',
      },
      {
        tone: 'info',
        badge: false,
        text: 'A square fits 4 times: order 4. A shape that fits only **once** has order 1.',
        textFr: 'Un carré colle 4 fois\u00a0: ordre 4. Une forme qui colle **une seule fois** a l’ordre 1.',
        textHe: 'ריבוע מתאים 4 פעמים: סדר 4. לצורה שמתאימה רק **פעם אחת** יש סדר 1.',
      },
    ],
  },

  // 13. Whiteboards: the same four shapes, now the order
  {
    layout: 'split',
    accent: BLUE,
    icon: 'PenLine',
    eyebrow: 'Whiteboards',
    eyebrowFr: 'Ardoises',
    eyebrowHe: 'לוחות מחיקים',
    title: 'What Is the Order?',
    titleFr: 'Quel est l’ordre\u00a0?',
    titleHe: 'מה הסדר?',
    ratio: 40,
    inlineSvg: DIAGRAMS.SHAPES4,
    content: 'The same four shapes. Give the **order** of rotational symmetry of each one.',
    contentFr: 'Les quatre mêmes formes. Donne l’**ordre** de symétrie de rotation de chacune.',
    contentHe: 'אותן ארבע צורות. כתבו את **הסדר** של הסימטריה הסיבובית של כל אחת.',
    reveal: {
      label: 'Check your answers',
      labelFr: 'Vérifie tes réponses',
      labelHe: 'בדקו את התשובות',
      answer: '**a** 1\n**b** 2\n**c** 3\n**d** 1',
      answerFr: '**a** 1\n**b** 2\n**c** 3\n**d** 1',
      answerHe: '**a** 1\n**b** 2\n**c** 3\n**d** 1',
    },
  },

  // 14. Word problem: Mr Bowen's pizza (deadpan)
  {
    layout: 'split',
    accent: GREEN,
    icon: 'Sparkles',
    eyebrow: 'Word problem',
    eyebrowFr: 'Problème',
    eyebrowHe: 'בעיה מילולית',
    title: 'Mr Bowen’s Pizza',
    titleFr: 'La pizza de M. Bowen',
    titleHe: 'הפיצה של מר בואן',
    ratio: 45,
    inlineSvg: DIAGRAMS.PIZZA,
    content: 'Mr Bowen cuts a pizza into 8 equal slices (**a**). Then he eats one slice (**b**).\n\nFor **a** and **b**: how many lines of symmetry? What is the order?',
    contentFr: 'M. Bowen coupe une pizza en 8 parts égales (**a**). Puis il mange une part (**b**).\n\nPour **a** et **b**\u00a0: combien d’axes de symétrie\u00a0? Quel est l’ordre\u00a0?',
    contentHe: 'מר בואן חותך פיצה ל-8 משולשים שווים (**a**). אחר כך הוא אוכל משולש אחד (**b**).\n\nעבור **a** ו-**b**: כמה צירי סימטריה? מה הסדר?',
    reveal: {
      label: 'Answers',
      labelFr: 'Réponses',
      labelHe: 'תשובות',
      answer: '**a** 8 lines, order 8. **b** 1 line, order 1. He says the symmetry tasted good.',
      answerFr: '**a** 8 axes, ordre 8. **b** 1 axe, ordre 1. Il dit que la symétrie était délicieuse.',
      answerHe: '**a** 8 צירים, סדר 8, ו-**b** ציר אחד, סדר 1. הוא אומר שהסימטריה הייתה טעימה.',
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
      { text: 'Find every **line of symmetry** of a shape.', textFr: 'Trouver tous les **axes de symétrie** d’une forme.', textHe: 'למצוא את כל **צירי הסימטריה** של צורה.' },
      { text: 'Say if a line is **vertical**, **horizontal** or **diagonal**.', textFr: 'Dire si un axe est **vertical**, **horizontal** ou en **diagonale**.', textHe: 'לומר אם קו הוא **אנכי**, **אופקי** או **אלכסוני**.' },
      { text: 'Turn a shape on tracing paper.', textFr: 'Tourner une forme sur du papier calque.', textHe: 'לסובב צורה על נייר שקוף.' },
      { text: 'Give the **order** of **rotational symmetry**.', textFr: 'Donner l’**ordre** de **symétrie de rotation**.', textHe: 'לתת את **הסדר** של **הסימטריה הסיבובית**.' },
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
    subtitle: 'Draw a capital **Z**. How many lines of symmetry? What is its order?',
    subtitleFr: 'Dessine un **Z** majuscule. Combien d’axes de symétrie\u00a0? Quel est son ordre\u00a0?',
    subtitleHe: 'ציירו **Z** גדולה. כמה צירי סימטריה? מה הסדר שלה?',
    reveal: {
      label: 'Answer',
      labelFr: 'Réponse',
      labelHe: 'תשובה',
      answer: '**0** lines of symmetry, but order **2**: turn it half a turn and it fits.',
      answerFr: '**0** axe de symétrie, mais ordre **2**\u00a0: un demi-tour, et il colle.',
      answerHe: '**0** צירי סימטריה, אבל סדר **2**: חצי סיבוב, והיא מתאימה.',
    },
  },
]
