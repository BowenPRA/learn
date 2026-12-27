// content/y7-science/U06_4/slides.js
// Year 7 Science · 6.4 Changes in the Earth. TWO 50-minute periods, 26 slides, the fourth topic of
// Unit 6 (Earth physics). Source: Learner's Book pages 216–221.
//
// ENGLISH, FRENCH AND HEBREW: every string has an …Fr and an …He twin and no …Vn twin. The two
// still drawings (10, 15) stay in English; the widgets carry their words through words.js.
//
// THE ARC (plan.js has the timings). Three goals in everyday words, the same three on the checklist:
//   PERIOD 1
//   Push    A mountain and a volcano. Where Does It Happen? (real earthquakes and volcanoes on a
//           satellite map). Plate boundaries. Two hands. Three Ways to Move. Subduction. Sea animals
//           on top of Everest? Push the Cloth, which answers it. Fold mountains, with the drawing.
//           Together, Apart or Past? (standing). India and Asia.
//   PERIOD 2
//   Erupt   A real eruption. Inside a Volcano (a vote, then three eruptions). The drawing. Magma and
//           lava. Mr Bowen's cheap house. Active, dormant, extinct. Back to the starter.
//   Shake   Stuck, Stuck, SLIP. A real one, filmed. Earthquake and magnitude. Hội An felt one.
//           Questions 1–4. The checklist. Exit: why does no volcano erupt in Vietnam today?
//
// Brought up to the standard of 6.1 on 27 December 2026: photos, satellite land, two real films and
// moving pictures that fill the slide. ANSWERS appear where the question is, in green, with the reason
// under it; green is the answer and nothing else; orange is the button to press next, always in one
// place, with Again in the corner. Pieces: src/components/Answers.jsx, U06_2/page.jsx, U06_3/bits.jsx.
//
// COPY-DOWN: 6 written panels — plate boundary and geological change (4), subduction (7), fold
// mountains (10), volcano, magma and lava (16), active, dormant, extinct (18), earthquake and
// magnitude (22) — and 2 drawings (10, 15).
//
// FILMS on 13 and 21 come from YouTube, silent and replaying: they need the internet. Slide 21 (Myanmar,
// 2025) may be taken out: nothing else speaks of it (plan.js says what to change).
//
// SUBDUCTION. The book says the sinking rocks melt. In fact water from the sinking plate
// makes the hot mantle above it melt; the slides say "deep down, rock melts" (plan.js).

import { DIAGRAMS } from './diagrams.js'
import { photo } from '../U06_2/look.js'
import { Cover } from './cover.jsx'
import { WhereMap, AsiaMap, FeltMap } from './map.jsx'
import { HandPlates } from './hands.jsx'
import { ThreeWays, Subduction } from './ways.jsx'
import { PushTheCloth } from './fold.jsx'
import { PlateGame } from './game.jsx'
import { IndiaMap } from './india.jsx'
import { Eruption, RealSlip } from './films.jsx'
import { InsideVolcano } from './volcano.jsx'
import { CheapHouse } from './story.jsx'
import { SeaAnimals, MagmaLava, Kinds, MountainVolcano, BrokenRoad, NoVolcano } from './photos.jsx'
import { StuckSlip } from './slip.jsx'
import { BookQuestions } from './asks.jsx'
import foldsPic from './images/folds.jpg'
import lavaPic from './images/lava.jpg'
import roadPic from './images/road.jpg'

const TEAL = '#0087a8'
const PURPLE = '#5c2483'
const ORANGE = '#c25e12'
const BLUE = '#1a5fa8'
const RED = '#c0392b'

export const slides = [
  // ════════════════════════════════════════════════════════════════════════
  // PERIOD 1 · PUSH
  // ════════════════════════════════════════════════════════════════════════

  // 1. Title and starter: a real mountain and a real volcano side by side (the book's Getting started)
  {
    // ['game'], not 'game': the full-page layout, with the clicker still working.
    layout: ['game'],
    title: 'Changes in the Earth',
    titleFr: 'Les changements de la Terre',
    titleHe: 'שינויים בכדור הארץ',
    widget: Cover,
  },

  // 2. The goals (the checklist on slide 25 ticks off the same three)
  {
    layout: 'compare',
    accent: TEAL,
    icon: 'Target',
    eyebrow: 'This lesson and the next',
    eyebrowFr: 'Cette leçon et la prochaine',
    eyebrowHe: 'בשיעור הזה ובשיעור הבא',
    title: 'You Will…',
    titleFr: 'Tu vas…',
    titleHe: 'תלמדו…',
    text: 'Find out how the land changes.',
    textFr: 'Découvrir comment la terre change.',
    textHe: 'לגלות איך היבשה משתנה.',
    columns: [
      {
        heading: 'Push',
        headingFr: 'Pousser',
        headingHe: 'לדחוף',
        accent: ORANGE,
        icon: 'Layers',
        widget: photo({ src: foldsPic, alt: ['Layers of rock, bent into folds', 'Des couches de roche pliées', 'שכבות סלע מקומטות'] }),
        caption: 'Say how high mountains are made.',
        captionFr: 'Dire comment naissent les hautes montagnes.',
        captionHe: 'להסביר איך נוצרים הרים גבוהים.',
      },
      {
        heading: 'Erupt',
        headingFr: 'Entrer en éruption',
        headingHe: 'להתפרץ',
        accent: RED,
        icon: 'Flame',
        widget: photo({ src: lavaPic, alt: ['Red lava shoots out of the ground', 'De la lave rouge jaillit du sol', 'לבה אדומה פורצת מהאדמה'] }),
        caption: 'Look inside a volcano.',
        captionFr: 'Regarder dans un volcan.',
        captionHe: 'להסתכל בתוך הר געש.',
      },
      {
        heading: 'Shake',
        headingFr: 'Trembler',
        headingHe: 'לרעוד',
        accent: BLUE,
        icon: 'Waves',
        widget: photo({ src: roadPic, at: '46% 50%', alt: ['A broken road, from above', 'Une route cassée, vue d’en haut', 'כביש שבור, מלמעלה'] }),
        caption: 'Say why the ground shakes.',
        captionFr: 'Dire pourquoi le sol tremble.',
        captionHe: 'להסביר למה האדמה רועדת.',
      },
    ],
  },

  // 3. Where Does It Happen? Real earthquakes and volcanoes on a satellite map
  {
    layout: ['game'],
    title: 'Where Does It Happen?',
    titleFr: 'Où cela se passe-t-il ?',
    titleHe: 'איפה זה קורה?',
    widget: WhereMap,
  },

  // 4. Plate boundary, geological change (write)
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Globe',
    eyebrow: 'Key words · page 217',
    eyebrowFr: 'Mots clés · page 217',
    eyebrowHe: 'מילות מפתח · עמוד 217',
    title: 'Plate Boundaries',
    titleFr: 'Les limites des plaques (plate boundaries)',
    titleHe: 'גבולות הלוחות (plate boundaries)',
    ratio: 42,
    widget: AsiaMap,
    notes: [
      {
        tone: 'write',
        text: '**Plate boundary:** a place where two tectonic plates meet.\n\n**Geological change:** a change in the rocks of the Earth. Most of it happens at plate boundaries.',
        textFr: '**Limite de plaques (plate boundary) :** l’endroit où deux plaques se touchent.\n\n**Changement géologique (geological change) :** un changement dans les roches de la Terre, surtout aux limites des plaques.',
        textHe: '**גבול לוחות (plate boundary):** מקום שבו נפגשים שני לוחות.\n\n**שינוי גאולוגי (geological change):** שינוי בסלעים של כדור הארץ, בעיקר בגבולות הלוחות.',
      },
      {
        tone: 'info',
        badge: false,
        text: 'Some changes take **millions of years**. Some take a few **seconds**.',
        textFr: 'Certains changements prennent des **millions d’années**. D’autres prennent quelques **secondes**.',
        textHe: 'יש שינויים שלוקחים **מיליוני שנים**. יש שינויים שלוקחים כמה **שניות**.',
      },
    ],
  },

  // 5. Act it out: two flat hands, three ways, and what each one does
  {
    layout: 'showcase',
    accent: ORANGE,
    icon: 'Hand',
    eyebrow: 'Act it out · hands on the desk',
    eyebrowFr: 'Fais-le · mains sur la table',
    eyebrowHe: 'עשו זאת · ידיים על השולחן',
    title: 'Your Hands Are Plates',
    titleFr: 'Tes mains sont des plaques',
    titleHe: 'הידיים שלכם הן לוחות',
    widget: HandPlates,
  },

  // 6. Three Ways to Move: the book's table, moving
  {
    layout: ['game'],
    title: 'Three Ways to Move',
    titleFr: 'Trois façons de bouger',
    titleHe: 'שלוש דרכים לזוז',
    widget: ThreeWays,
  },

  // 7. Subduction (write)
  {
    layout: 'split',
    accent: TEAL,
    icon: 'ArrowDown',
    eyebrow: 'Key word · page 217',
    eyebrowFr: 'Mot clé · page 217',
    eyebrowHe: 'מילת מפתח · עמוד 217',
    title: 'Subduction',
    titleFr: 'La subduction (subduction)',
    titleHe: 'הפחתה (subduction)',
    ratio: 40,
    widget: Subduction,
    notes: [
      {
        tone: 'write',
        text: '**Subduction:** one plate slides under another plate and goes down into the mantle.',
        textFr: '**Subduction (subduction) :** une plaque glisse sous une autre et descend dans le manteau.',
        textHe: '**הפחתה (subduction):** לוח אחד מחליק מתחת ללוח אחר ויורד לתוך המעטפת.',
      },
      {
        tone: 'info',
        badge: false,
        text: 'Deep down, rock **melts**. It can come up again and make a **volcano**.',
        textFr: 'En bas, la roche **fond**. Elle peut remonter et faire un **volcan**.',
        textHe: 'עמוק למטה הסלע **נמס**. הוא יכול לעלות שוב וליצור **הר געש**.',
      },
    ],
  },

  // 8. The question: a sea animal on top of the world (slide 9 answers it)
  {
    layout: ['game'],
    title: 'How Did They Get There?',
    titleFr: 'Comment sont-ils arrivés là ?',
    titleHe: 'איך הם הגיעו לשם?',
    widget: SeaAnimals,
  },

  // 9. Push the Cloth: the book's Model A, with rock; then slide 8's answer and real folded rock
  {
    layout: ['game'],
    title: 'Push the Cloth',
    titleFr: 'Pousse le tissu',
    titleHe: 'דחפו את הבד',
    widget: PushTheCloth,
  },

  // 10. Fold mountains: draw them, and copy the words (as 6.1 slide 7)
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'Pencil',
    eyebrow: 'Drawing 1 · page 218',
    eyebrowFr: 'Dessin 1 · page 218',
    eyebrowHe: 'ציור 1 · עמוד 218',
    title: 'Fold Mountains',
    titleFr: 'Les montagnes plissées (fold mountains)',
    titleHe: 'הרי קמט (fold mountains)',
    ratio: 40,
    inlineSvg: DIAGRAMS.FOLD_DRAW,
    drawThis: true,
    content: 'Draw **3 layers** of rock, the **2 arrows** and the label.',
    contentFr: 'Dessine **3 couches** de roche, les **2 flèches** et le nom.',
    contentHe: 'ציירו **3 שכבות** סלע, את **2 החצים** ואת הכיתוב.',
    notes: [
      {
        tone: 'write',
        text: '**Fold mountains:** mountains made when two plates push together and the rocks fold upwards.',
        textFr: '**Montagnes plissées (fold mountains) :** des montagnes qui se forment quand deux plaques se poussent et que les roches se plient vers le haut.',
        textHe: '**הרי קמט (fold mountains):** הרים שנוצרים כששני לוחות נדחפים זה אל זה והסלעים מתקמטים כלפי מעלה.',
      },
    ],
  },

  // 11. Together, Apart or Past? the whole class standing
  {
    layout: ['game'],
    title: 'Together, Apart or Past?',
    titleFr: 'Se poussent, s’écartent ou glissent ?',
    titleHe: 'זה אל זה, זה מזה או זה לצד זה?',
    widget: PlateGame,
  },

  // 12. End of period 1: India and Asia, on land that really moves
  {
    layout: ['game'],
    title: 'India Hits Asia',
    titleFr: 'L’Inde heurte l’Asie',
    titleHe: 'הודו פוגעת באסיה',
    widget: IndiaMap,
  },

  // ════════════════════════════════════════════════════════════════════════
  // PERIOD 2 · ERUPT
  // ════════════════════════════════════════════════════════════════════════

  // 13. A real eruption: what comes out by day? Ash
  {
    layout: ['game'],
    title: 'Eruption!',
    titleFr: 'Éruption !',
    titleHe: 'התפרצות!',
    widget: Eruption,
  },

  // 14. Inside a Volcano: a vote, then three eruptions
  {
    layout: ['game'],
    title: 'Inside a Volcano',
    titleFr: 'Dans un volcan',
    titleHe: 'בתוך הר געש',
    widget: InsideVolcano,
  },

  // 15. Draw 2: the parts of a volcano
  {
    layout: 'showcase',
    accent: ORANGE,
    icon: 'Pencil',
    eyebrow: 'Drawing 2 · page 219',
    eyebrowFr: 'Dessin 2 · page 219',
    eyebrowHe: 'ציור 2 · עמוד 219',
    title: 'The Parts of a Volcano',
    titleFr: 'Les parties d’un volcan',
    titleHe: 'החלקים של הר געש',
    inlineSvg: DIAGRAMS.PARTS,
    drawThis: true,
    caption: 'Draw it **big**, with the **7 labels**. A **vent** is a way out for the magma.',
    captionFr: 'Dessine-le en **grand**, avec les **7 noms**. Une **cheminée** (vent) est une sortie pour le magma.',
    captionHe: 'ציירו אותו **גדול**, עם **7 השמות**. **ארובה** (vent) היא יציאה למגמה.',
  },

  // 16. Volcano, magma, lava (write). The same words as 6.3: magma, molten rock under the ground
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Flame',
    eyebrow: 'Key words · page 219',
    eyebrowFr: 'Mots clés · page 219',
    eyebrowHe: 'מילות מפתח · עמוד 219',
    title: 'Magma or Lava?',
    titleFr: 'Magma ou lave (lava) ?',
    titleHe: 'מגמה או לבה (lava)?',
    ratio: 42,
    widget: MagmaLava,
    notes: [
      {
        tone: 'write',
        text: '**Volcano:** a place where magma comes up through a crack in the crust.\n\n**Magma:** molten rock under the ground.\n\n**Lava:** molten rock on the surface.',
        textFr: '**Volcan (volcano) :** un endroit où le magma monte par une fissure de la croûte.\n\n**Magma :** de la roche en fusion sous le sol.\n\n**Lave (lava) :** de la roche en fusion à la surface.',
        textHe: '**הר געש (volcano):** מקום שבו מגמה עולה דרך סדק בקרום.\n\n**מגמה (magma):** סלע מותך מתחת לאדמה.\n\n**לבה (lava):** סלע מותך על פני האדמה.',
      },
      {
        tone: 'info',
        badge: false,
        text: 'The same rock! Only the **place** is different.',
        textFr: 'La même roche ! Seul l’**endroit** change.',
        textHe: 'אותו סלע! רק ה**מקום** שונה.',
      },
    ],
  },

  // 17. What happens next? Mr Bowen's cheap house
  {
    layout: 'showcase',
    accent: BLUE,
    icon: 'Home',
    eyebrow: 'What happens next?',
    eyebrowFr: 'Que se passe-t-il ensuite ?',
    eyebrowHe: 'מה יקרה אחר כך?',
    title: 'Mr Bowen’s Cheap House',
    titleFr: 'La maison pas chère de M. Bowen',
    titleHe: 'הבית הזול של מר בואן',
    widget: CheapHouse,
  },

  // 18. Active, dormant, extinct (write), and the slot for Mr Bowen’s sign
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Flame',
    eyebrow: 'Key words · page 219',
    eyebrowFr: 'Mots clés · page 219',
    eyebrowHe: 'מילות מפתח · עמוד 219',
    title: 'Will It Erupt?',
    titleFr: 'Va-t-il entrer en éruption ?',
    titleHe: 'האם הוא יתפרץ?',
    ratio: 42,
    widget: Kinds,
    notes: [
      {
        tone: 'write',
        text: '**Active:** it may erupt at any time.\n\n**Dormant** or **inactive:** it has not erupted for a very long time.\n\n**Extinct:** it will not erupt again.',
        textFr: '**Actif (active) :** il peut entrer en éruption à tout moment.\n\n**Endormi (dormant, inactive) :** pas d’éruption depuis très longtemps.\n\n**Éteint (extinct) :** plus jamais d’éruption.',
        textHe: '**פעיל (active):** יכול להתפרץ בכל רגע.\n\n**רדום (dormant, inactive):** לא התפרץ הרבה מאוד זמן.\n\n**כבוי (extinct):** לא יתפרץ שוב.',
      },
    ],
  },

  // 19. Back to the starter: a fold mountain and a volcano, three blanks
  {
    layout: ['game'],
    title: 'Same or Different?',
    titleFr: 'Pareil ou différent ?',
    titleHe: 'דומה או שונה?',
    widget: MountainVolcano,
  },

  // ════════════════════════════════════════════════════════════════════════
  // SHAKE
  // ════════════════════════════════════════════════════════════════════════

  // 20. Stuck, Stuck, SLIP: 200 years of pushing, then 8 metres in a few seconds
  {
    layout: ['game'],
    title: 'Stuck, Stuck, SLIP!',
    titleFr: 'Bloqué, bloqué, ça lâche !',
    titleHe: 'תקוע, תקוע, השתחרר!',
    widget: StuckSlip,
  },

  // 21. A real one: two plates slip past each other in front of a camera. It may be taken out
  {
    layout: ['game'],
    title: 'The Land Really Slips',
    titleFr: 'Le sol glisse vraiment',
    titleHe: 'האדמה באמת מחליקה',
    widget: RealSlip,
  },

  // 22. Earthquake, magnitude (write)
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Waves',
    eyebrow: 'Key words · pages 218 and 220',
    eyebrowFr: 'Mots clés · pages 218 et 220',
    eyebrowHe: 'מילות מפתח · עמודים 218 ו-220',
    title: 'Earthquake and Magnitude',
    titleFr: 'Tremblement de terre et magnitude',
    titleHe: 'רעידת אדמה ומגניטודה',
    ratio: 42,
    widget: BrokenRoad,
    notes: [
      {
        tone: 'write',
        text: '**Earthquake:** plates stick, pressure builds up, then they move suddenly and the ground shakes.\n\n**Magnitude:** the size of an earthquake.',
        textFr: '**Tremblement de terre (earthquake) :** les plaques se bloquent, la pression monte, puis elles bougent soudain et le sol tremble.\n\n**Magnitude (magnitude) :** la taille d’un tremblement de terre.',
        textHe: '**רעידת אדמה (earthquake):** הלוחות נתקעים, הלחץ עולה, ואז הם זזים פתאום והאדמה רועדת.\n\n**מגניטודה (magnitude):** הגודל של רעידת אדמה.',
      },
    ],
  },

  // 23. Hội An felt a small one: Kon Plông, 28 July 2024
  {
    layout: ['game'],
    title: 'Hội An Felt One',
    titleFr: 'Hội An l’a senti',
    titleHe: 'הרגישו בהוי אן',
    widget: FeltMap,
  },

  // ════════════════════════════════════════════════════════════════════════
  // CLOSE
  // ════════════════════════════════════════════════════════════════════════

  // 24. The book's Questions 1 to 4, each answer beside its own
  {
    layout: 'showcase',
    accent: PURPLE,
    icon: 'BookOpen',
    eyebrow: 'Your book · page 220',
    eyebrowFr: 'Ton livre · page 220',
    eyebrowHe: 'הספר שלכם · עמוד 220',
    title: 'Questions 1 to 4',
    titleFr: 'Questions 1 à 4',
    titleHe: 'שאלות 1 עד 4',
    widget: BookQuestions,
  },

  // 25. Checklist: slide 2's goals, ticked off
  {
    layout: 'stack',
    variant: 'checklist',
    accent: TEAL,
    icon: 'CheckCircle2',
    eyebrow: 'Before you leave',
    eyebrowFr: 'Avant de partir',
    eyebrowHe: 'לפני שיוצאים',
    title: 'Can You Do These?',
    titleFr: 'Sais-tu faire ceci ?',
    titleHe: 'אתם יודעים לעשות את זה?',
    content: '> Check your notebook: **6 written panels** and **2 drawings**.',
    contentFr: '> Vérifie ton cahier : **6 encadrés recopiés** et **2 dessins**.',
    contentHe: '> בדקו את המחברת: **6 מסגרות מועתקות** ו-**2 ציורים**.',
    items: [
      { text: 'Explain how **fold mountains** are made at a **plate boundary**.', textFr: 'Expliquer comment se forment les **montagnes plissées** à une **limite de plaques**.', textHe: 'להסביר איך נוצרים **הרי קמט** ב**גבול לוחות**.' },
      { text: 'Explain how **magma** and **lava** build a **volcano**.', textFr: 'Expliquer comment le **magma** et la **lave** construisent un **volcan**.', textHe: 'להסביר איך **מגמה** ו**לבה** בונות **הר געש**.' },
      { text: 'Explain why an **earthquake** is sudden.', textFr: 'Expliquer pourquoi un **tremblement de terre** est soudain.', textHe: 'להסביר למה **רעידת אדמה** היא פתאומית.' },
    ],
  },

  // 26. Exit: why does no volcano erupt in Vietnam today?
  {
    layout: ['game'],
    title: 'No Volcano Today',
    titleFr: 'Pas de volcan aujourd’hui',
    titleHe: 'אין הר געש היום',
    widget: NoVolcano,
  },
]
