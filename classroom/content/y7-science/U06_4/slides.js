// content/y7-science/U06_4/slides.js
// Year 7 Science · 6.4 Changes in the Earth. TWO 50-minute periods, the fourth topic of
// Unit 6 (Earth physics). Source: Learner's Book pages 216–221.
//
// ENGLISH, FRENCH AND HEBREW, like 5.4–6.3: every string has an …Fr and an …He
// twin and no …Vn twin. The diagrams stay in English.
//
// THE ARC (plan.js has the timings). Three goals in everyday words, the same three
// on the checklist:
//   PERIOD 1
//   Push    The starter: a mountain and a volcano. Where Does It Happen? (real earthquakes and
//           volcanoes). Plate boundaries. Act it out with two hands. Three Ways to Move.
//           Subduction. A sea animal on top of Everest? Push the Cloth. Fold mountains.
//           The drawing. Together, Apart or Past? (standing). India and Asia.
//   PERIOD 2
//   Burst   Inside a Volcano (a vote, then three eruptions). The drawing. Magma and lava.
//           Mr Bowen's cheap house. Active, dormant, extinct. Back to the starter.
//   Shake   Stuck, Stuck, SLIP. Earthquake and magnitude. Hội An felt one. Questions 1–4.
//           The checklist. Exit: why are there no erupting volcanoes in Vietnam?
//
// COPY-DOWN: 6 written panels — plate boundary and geological change (4), subduction (7), fold
// mountains (10), volcano, magma and lava (16), active, dormant, extinct (18), earthquake and
// magnitude (21) — and 2 drawings (11, 15).
//
// SUBDUCTION. The book says the sinking rocks melt. In fact water from the sinking plate
// makes the hot mantle above it melt; the slides say "deep down, rock melts" (plan.js).

import { DIAGRAMS } from './diagrams.js'
import { WhereMap } from './map.jsx'
import { ThreeWays } from './ways.jsx'
import { PushTheCloth } from './fold.jsx'
import { PlateGame } from './game.jsx'
import { InsideVolcano } from './volcano.jsx'
import { CheapHouse } from './story.jsx'
import { StuckSlip } from './slip.jsx'

const TEAL = '#0087a8'
const PURPLE = '#5c2483'
const ORANGE = '#c25e12'
const GREEN = '#4a8b23'
const BLUE = '#1a5fa8'
const RED = '#c0392b'

export const slides = [
  // ════════════════════════════════════════════════════════════════════════
  // PERIOD 1 · PUSH
  // ════════════════════════════════════════════════════════════════════════

  // 1. Hero + starter: a mountain and a volcano (the book's Getting started)
  {
    layout: 'hero',
    color: GREEN,
    icon: 'Triangle',
    brand: 'Year 7 Science',
    brandFr: 'Sciences 7e année',
    brandHe: 'מדעים · Year 7',
    eyebrow: '6.4 · Earth physics',
    eyebrowFr: '6.4 · Physique de la Terre',
    eyebrowHe: '6.4 · פיזיקה של כדור הארץ',
    title: 'Changes in the Earth',
    titleFr: 'Les changements de la Terre',
    titleHe: 'שינויים בכדור הארץ',
    card: {
      icon: 'Pencil',
      badge: 'Starter · with a partner',
      badgeFr: 'Pour commencer · à deux',
      badgeHe: 'משימת פתיחה · בזוגות',
      text: 'Think of a **mountain** and a **volcano**. Write **2 things** that are the same and **2 things** that are different.',
      textFr: 'Pense à une **montagne** et à un **volcan**. Écris **2 choses** qui sont pareilles et **2 choses** qui sont différentes.',
      textHe: 'חשבו על **הר** ועל **הר געש**. כתבו **2 דברים** דומים ו-**2 דברים** שונים.',
    },
  },

  // 2. The goals (the checklist on slide 24 ticks off the same three)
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
    text: 'The land moves **4 cm** a year. What changes?',
    textFr: 'Les terres bougent de **4 cm** par an. Et alors ?',
    textHe: 'היבשה זזה **4 ס"מ** בשנה. מה משתנה?',
    columns: [
      { heading: 'Push', headingFr: 'Pousser', headingHe: 'לדחוף', accent: ORANGE, icon: 'Layers', inlineSvg: DIAGRAMS.PIC_PUSH, caption: 'Say how high mountains are made.', captionFr: 'Dire comment naissent les hautes montagnes.', captionHe: 'להסביר איך נוצרים הרים גבוהים.' },
      { heading: 'Burst', headingFr: 'Exploser', headingHe: 'להתפרץ', accent: RED, icon: 'Flame', inlineSvg: DIAGRAMS.PIC_BURST, caption: 'Look inside a volcano.', captionFr: 'Regarder dans un volcan.', captionHe: 'להסתכל בתוך הר געש.' },
      { heading: 'Shake', headingFr: 'Trembler', headingHe: 'לרעוד', accent: BLUE, icon: 'Waves', inlineSvg: DIAGRAMS.PIC_SHAKE, caption: 'Say why the ground shakes.', captionFr: 'Dire pourquoi le sol tremble.', captionHe: 'להסביר למה האדמה רועדת.' },
    ],
  },

  // 3. Where Does It Happen? Real earthquakes and volcanoes on a Pacific map
  {
    layout: 'showcase',
    accent: PURPLE,
    icon: 'Globe',
    eyebrow: 'Real data · page 217',
    eyebrowFr: 'De vraies données · page 217',
    eyebrowHe: 'נתונים אמיתיים · עמוד 217',
    title: 'Where Does It Happen?',
    titleFr: 'Où cela se passe-t-il ?',
    titleHe: 'איפה זה קורה?',
    widget: WhereMap,
    caption: 'Before each press, **point** at the map.',
    captionFr: 'Avant chaque clic, **montre** sur la carte.',
    captionHe: 'לפני כל לחיצה, **הצביעו** על המפה.',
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
    inlineSvg: DIAGRAMS.EDGE_MAP,
    notes: [
      {
        tone: 'write',
        text: '**Plate boundary:** a place where two tectonic plates meet. **Geological change:** a change in the rocks of the Earth. Most of it happens at plate boundaries.',
        textFr: '**Limite de plaques (plate boundary) :** l’endroit où deux plaques se touchent. **Changement géologique (geological change) :** un changement dans les roches de la Terre, surtout aux limites des plaques.',
        textHe: '**גבול לוחות (plate boundary):** מקום שבו נפגשים שני לוחות. **שינוי גאולוגי (geological change):** שינוי בסלעים של כדור הארץ, בעיקר בגבולות הלוחות.',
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

  // 5. Act it out: two flat hands
  {
    layout: 'compare',
    accent: ORANGE,
    icon: 'Hand',
    eyebrow: 'Act it out · hands on the desk',
    eyebrowFr: 'Fais-le · mains sur la table',
    eyebrowHe: 'עשו זאת · ידיים על השולחן',
    title: 'Your Hands Are Plates',
    titleFr: 'Tes mains sont des plaques',
    titleHe: 'הידיים שלכם הן לוחות',
    text: 'Press down and move **slowly**. What happens?',
    textFr: 'Appuie et bouge **lentement**. Que se passe-t-il ?',
    textHe: 'לחצו והזיזו **לאט**. מה קורה?',
    columns: [
      { heading: 'Push together', headingFr: 'Pousse', headingHe: 'דחפו זו אל זו', accent: ORANGE, icon: 'Hand', inlineSvg: DIAGRAMS.HANDS_TOGETHER },
      { heading: 'Pull apart', headingFr: 'Écarte', headingHe: 'הרחיקו זו מזו', accent: PURPLE, icon: 'Hand', inlineSvg: DIAGRAMS.HANDS_APART },
      { heading: 'Slide past', headingFr: 'Fais glisser', headingHe: 'החליקו זו לצד זו', accent: BLUE, icon: 'Hand', inlineSvg: DIAGRAMS.HANDS_PAST },
    ],
  },

  // 6. Three Ways to Move: the book's table, moving
  {
    layout: 'showcase',
    accent: ORANGE,
    icon: 'ArrowLeftRight',
    eyebrow: 'Say it first · pages 217 and 218',
    eyebrowFr: 'Dis-le d’abord · pages 217 et 218',
    eyebrowHe: 'אמרו קודם · עמודים 217 ו-218',
    title: 'Three Ways to Move',
    titleFr: 'Trois façons de bouger',
    titleHe: 'שלוש דרכים לזוז',
    widget: ThreeWays,
    caption: 'Do it with your **hands**, then say what will happen.',
    captionFr: 'Fais-le avec tes **mains**, puis dis ce qui va se passer.',
    captionHe: 'עשו את זה עם ה**ידיים**, ואז אמרו מה יקרה.',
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
    inlineSvg: DIAGRAMS.SUBDUCTION,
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

  // 8. The question: a sea animal on top of the world (no answer here)
  {
    layout: 'split',
    accent: PURPLE,
    icon: 'HelpCircle',
    eyebrow: 'Tell your partner',
    eyebrowFr: 'Parle avec ton voisin',
    eyebrowHe: 'ספרו לחבר',
    title: 'How Did They Get There?',
    titleFr: 'Comment sont-ils arrivés là ?',
    titleHe: 'איך הם הגיעו לשם?',
    ratio: 36,
    inlineSvg: DIAGRAMS.EVEREST,
    content: 'Everest is the highest mountain in the world.\n\nIn the rock at the top there are fossils of **sea animals**.\n\nHow did they get up there?',
    contentFr: 'L’Everest est la plus haute montagne du monde.\n\nDans la roche du sommet, il y a des fossiles d’**animaux marins**.\n\nComment sont-ils arrivés là-haut ?',
    contentHe: 'האוורסט הוא ההר הגבוה בעולם.\n\nבסלע שבפסגה יש מאובנים של **בעלי חיים מהים**.\n\nאיך הם הגיעו לשם?',
  },

  // 9. Push the Cloth: the book's Model A, with rock
  {
    layout: 'showcase',
    accent: ORANGE,
    icon: 'Layers',
    eyebrow: 'Try it with a cloth · model A, page 221',
    eyebrowFr: 'Essaie avec un tissu · modèle A, page 221',
    eyebrowHe: 'נסו עם בד · מודל A, עמוד 221',
    title: 'Push the Cloth',
    titleFr: 'Pousse le tissu',
    titleHe: 'דחפו את הבד',
    widget: PushTheCloth,
    caption: 'Push a cloth or a jacket on your desk. **Rock** can do the same.',
    captionFr: 'Pousse un tissu ou une veste sur ta table. La **roche** fait pareil.',
    captionHe: 'דחפו בד או מעיל על השולחן. **סלע** יכול לעשות אותו דבר.',
  },

  // 10. Fold mountains (write)
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Layers',
    eyebrow: 'Key word · page 218',
    eyebrowFr: 'Mot clé · page 218',
    eyebrowHe: 'מילת מפתח · עמוד 218',
    title: 'Fold Mountains',
    titleFr: 'Les montagnes plissées (fold mountains)',
    titleHe: 'הרי קמט (fold mountains)',
    ratio: 40,
    inlineSvg: DIAGRAMS.FOLD_PHOTO,
    content: 'These layers of rock were **flat** once.',
    contentFr: 'Avant, ces couches de roche étaient **plates**.',
    contentHe: 'פעם שכבות הסלע האלה היו **שטוחות**.',
    notes: [
      {
        tone: 'write',
        text: '**Fold mountains:** mountains made when two plates push together and the rocks fold upwards.',
        textFr: '**Montagnes plissées (fold mountains) :** des montagnes qui se forment quand deux plaques se poussent et que les roches se plient vers le haut.',
        textHe: '**הרי קמט (fold mountains):** הרים שנוצרים כששני לוחות נדחפים זה אל זה והסלעים מתקמטים כלפי מעלה.',
      },
    ],
  },

  // 11. Draw 1: a fold mountain
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'Pencil',
    eyebrow: 'Drawing 1 · page 218',
    eyebrowFr: 'Dessin 1 · page 218',
    eyebrowHe: 'ציור 1 · עמוד 218',
    title: 'Draw the Folds',
    titleFr: 'Dessine les plis',
    titleHe: 'ציירו את הקמטים',
    ratio: 34,
    inlineSvg: DIAGRAMS.FOLD_DRAW,
    drawThis: true,
    content: 'Draw **3 layers** of rock. Keep them the **same thickness**.\n\nAdd the **2 arrows** and the label.',
    contentFr: 'Dessine **3 couches** de roche. Garde la **même épaisseur**.\n\nAjoute les **2 flèches** et le nom.',
    contentHe: 'ציירו **3 שכבות** סלע. שמרו על **אותו עובי**.\n\nהוסיפו את **2 החצים** ואת הכיתוב.',
  },

  // 12. Together, Apart or Past? the whole class standing
  {
    layout: 'showcase',
    accent: GREEN,
    icon: 'Trophy',
    eyebrow: 'A game · everyone stands',
    eyebrowFr: 'Un jeu · tout le monde debout',
    eyebrowHe: 'משחק · כולם עומדים',
    title: 'Together, Apart or Past?',
    titleFr: 'Se poussent, s’écartent ou glissent ?',
    titleHe: 'זה אל זה, זה מזה או זה לצד זה?',
    widget: PlateGame,
    caption: 'Move your hands! The last ones standing win a **prize ticket**!',
    captionFr: 'Bouge tes mains ! Les derniers debout gagnent un **ticket** !',
    captionHe: 'הזיזו את הידיים! מי שנשאר עומד אחרון זוכה ב**כרטיס פרס**!',
  },

  // 13. End of period 1: India and Asia
  {
    layout: 'split',
    accent: PURPLE,
    icon: 'HelpCircle',
    eyebrow: 'Whiteboards · end of lesson 1',
    eyebrowFr: 'Ardoises · fin de la leçon 1',
    eyebrowHe: 'לוחות מחיקים · סוף שיעור 1',
    title: 'India Hits Asia',
    titleFr: 'L’Inde heurte l’Asie',
    titleHe: 'הודו פוגעת באסיה',
    ratio: 38,
    inlineSvg: DIAGRAMS.INDIA,
    content: 'India is in red.\n\n**1** Together, apart or past?\n**2** What did it make?\n**3** Why are there sea animals on Everest?',
    contentFr: 'L’Inde est en rouge.\n\n**1** Elles se poussent, s’écartent ou glissent ?\n**2** Qu’est-ce que cela a fait ?\n**3** Pourquoi y a-t-il des animaux marins sur l’Everest ?',
    contentHe: 'הודו באדום.\n\n**1** זה אל זה, זה מזה או זה לצד זה?\n**2** מה זה יצר?\n**3** למה יש בעלי חיים מהים על האוורסט?',
    reveal: {
      label: 'Answers',
      labelFr: 'Réponses',
      labelHe: 'תשובות',
      answer: '**1** Together. **2** The Himalayas, the highest fold mountains. **3** The rock was under the sea. The plates pushed it up.',
      answerFr: '**1** Elles se poussent. **2** L’Himalaya, les plus hautes montagnes plissées. **3** La roche était sous la mer. Les plaques l’ont poussée vers le haut.',
      answerHe: 'שאלה **1**: זה אל זה. שאלה **2**: ההימלאיה, הרי הקמט הגבוהים בעולם. שאלה **3**: הסלע היה מתחת לים. הלוחות דחפו אותו למעלה.',
    },
  },

  // ════════════════════════════════════════════════════════════════════════
  // PERIOD 2 · BURST
  // ════════════════════════════════════════════════════════════════════════

  // 14. Inside a Volcano: a vote, then three eruptions
  {
    layout: 'showcase',
    accent: RED,
    icon: 'Flame',
    eyebrow: 'Lesson 2 · vote with one hand · page 219',
    eyebrowFr: 'Leçon 2 · vote avec une main · page 219',
    eyebrowHe: 'שיעור 2 · הצביעו ביד אחת · עמוד 219',
    title: 'Inside a Volcano',
    titleFr: 'Dans un volcan',
    titleHe: 'בתוך הר געש',
    widget: InsideVolcano,
    caption: 'All at once: **left** hand or **right** hand!',
    captionFr: 'Tous ensemble : main **gauche** ou main **droite** !',
    captionHe: 'כולם ביחד: יד **שמאל** או יד **ימין**!',
  },

  // 15. Draw 2: the parts of a volcano
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'Pencil',
    eyebrow: 'Drawing 2 · page 219',
    eyebrowFr: 'Dessin 2 · page 219',
    eyebrowHe: 'ציור 2 · עמוד 219',
    title: 'The Parts of a Volcano',
    titleFr: 'Les parties d’un volcan',
    titleHe: 'החלקים של הר געש',
    ratio: 34,
    inlineSvg: DIAGRAMS.PARTS,
    drawThis: true,
    content: 'Draw it **big**: half a page. Write the **7 labels**.\n\nA **vent** is a way out for the magma.',
    contentFr: 'Dessine-le en **grand** : une demi-page. Écris les **7 noms**.\n\nUne **cheminée** (vent) est une sortie pour le magma.',
    contentHe: 'ציירו אותו **גדול**: חצי עמוד. כתבו את **7 השמות**.\n\n**ארובה** (vent) היא יציאה למגמה.',
  },

  // 16. Volcano, magma, lava (write)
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
    inlineSvg: DIAGRAMS.LAVA,
    notes: [
      {
        tone: 'write',
        text: '**Volcano:** a place where magma comes up through a crack in the crust. **Magma:** liquid rock under the ground. **Lava:** liquid rock on the surface.',
        textFr: '**Volcan (volcano) :** un endroit où le magma monte par une fissure de la croûte. **Magma (magma) :** la roche liquide sous le sol. **Lave (lava) :** la roche liquide à la surface.',
        textHe: '**הר געש (volcano):** מקום שבו מגמה עולה דרך סדק בקרום. **מגמה (magma):** סלע נוזלי מתחת לאדמה. **לבה (lava):** סלע נוזלי על פני האדמה.',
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
    caption: 'Before each press, **predict** what happens.',
    captionFr: 'Avant chaque clic, **prédis** la suite.',
    captionHe: 'לפני כל לחיצה, **נחשו** מה יקרה.',
  },

  // 18. Active, dormant, extinct (write), and the answer for the sign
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
    inlineSvg: DIAGRAMS.KINDS,
    notes: [
      {
        tone: 'write',
        text: '**Active:** it may erupt at any time. **Dormant** or **inactive:** it has not erupted for a very long time. **Extinct:** it will not erupt again.',
        textFr: '**Actif (active) :** il peut entrer en éruption à tout moment. **Endormi (dormant, inactive) :** pas d’éruption depuis très longtemps. **Éteint (extinct) :** plus jamais d’éruption.',
        textHe: '**פעיל (active):** יכול להתפרץ בכל רגע. **רדום (dormant, inactive):** לא התפרץ הרבה מאוד זמן. **כבוי (extinct):** לא יתפרץ שוב.',
      },
    ],
    reveal: {
      label: 'Mr Bowen’s sign',
      labelFr: 'Le panneau de M. Bowen',
      labelHe: 'השלט של מר בואן',
      answer: '**Dormant.** It was only asleep!',
      answerFr: '**Dormant** (endormi). Il dormait, c’est tout !',
      answerHe: '**רדום** (dormant). הוא רק ישן!',
    },
  },

  // 19. Back to the starter: a fold mountain and a volcano
  {
    layout: 'split',
    accent: PURPLE,
    icon: 'HelpCircle',
    eyebrow: 'Back to the starter',
    eyebrowFr: 'Retour au début',
    eyebrowHe: 'בחזרה לפתיחה',
    title: 'Mountain and Volcano',
    titleFr: 'Montagne et volcan',
    titleHe: 'הר והר געש',
    ratio: 40,
    inlineSvg: DIAGRAMS.SAME,
    content: 'Look at your list from last lesson. Make it better.\n\nUse these words: **plates**, **folds**, **magma**, **layers**.',
    contentFr: 'Regarde ta liste de la dernière leçon. Améliore-la.\n\nUtilise ces mots : **plaques** (plates), **plis** (folds), **magma**, **couches** (layers).',
    contentHe: 'הסתכלו ברשימה מהשיעור הקודם. שפרו אותה.\n\nהשתמשו במילים: **לוחות** (plates), **קמטים** (folds), **מגמה** (magma), **שכבות** (layers).',
    reveal: {
      label: 'One answer',
      labelFr: 'Une réponse',
      labelHe: 'תשובה אפשרית',
      answer: '**Same:** both are made of rock, and plates make both. **Different:** a fold mountain is pushed up in folds. A volcano is built by magma, layer by layer.',
      answerFr: '**Pareil :** de la roche, et l’action des plaques. **Différent :** la montagne plissée est poussée vers le haut. Le volcan est construit par le magma, couche par couche.',
      answerHe: '**דומה:** שניהם מסלע, והלוחות יוצרים את שניהם. **שונה:** הר קמט נדחף למעלה בקמטים. הר געש נבנה ממגמה, שכבה אחרי שכבה.',
    },
  },

  // ════════════════════════════════════════════════════════════════════════
  // SHAKE
  // ════════════════════════════════════════════════════════════════════════

  // 20. Stuck, Stuck, SLIP
  {
    layout: 'showcase',
    accent: BLUE,
    icon: 'Waves',
    eyebrow: 'Plates sliding past · page 218',
    eyebrowFr: 'Des plaques qui glissent · page 218',
    eyebrowHe: 'לוחות זה לצד זה · עמוד 218',
    title: 'Stuck, Stuck, SLIP!',
    titleFr: 'Bloqué, bloqué, ça lâche !',
    titleHe: 'תקוע, תקוע, השתחרר!',
    widget: StuckSlip,
    caption: 'Watch the **road** and the **pressure**.',
    captionFr: 'Regarde la **route** et la **pression**.',
    captionHe: 'הסתכלו על ה**כביש** ועל ה**לחץ**.',
  },

  // 21. Earthquake, magnitude (write)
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
    inlineSvg: DIAGRAMS.ROAD,
    content: 'Here the ground moved about **1 metre** sideways.',
    contentFr: 'Ici, le sol a bougé d’environ **1 mètre** sur le côté.',
    contentHe: 'כאן האדמה זזה בערך **מטר אחד** הצידה.',
    notes: [
      {
        tone: 'write',
        text: '**Earthquake:** plates stick, pressure builds up, then they move suddenly and the ground shakes. **Magnitude:** the size of an earthquake.',
        textFr: '**Tremblement de terre (earthquake) :** les plaques se bloquent, la pression monte, puis elles bougent soudain et le sol tremble. **Magnitude (magnitude) :** la taille d’un tremblement de terre.',
        textHe: '**רעידת אדמה (earthquake):** הלוחות נתקעים, הלחץ עולה, ואז הם זזים פתאום והאדמה רועדת. **מגניטודה (magnitude):** הגודל של רעידת אדמה.',
      },
    ],
  },

  // 22. Hội An felt a small one: Kon Plông, 28 July 2024
  {
    layout: 'split',
    accent: PURPLE,
    icon: 'MapPin',
    eyebrow: 'Whiteboards · it was felt here',
    eyebrowFr: 'Ardoises · on l’a senti ici',
    eyebrowHe: 'לוחות מחיקים · הרגישו את זה כאן',
    title: 'Hội An Felt One',
    titleFr: 'Hội An l’a senti',
    titleHe: 'הרגישו בהוי אן',
    ratio: 40,
    inlineSvg: DIAGRAMS.VIETNAM,
    content: '**28 July 2024**, Kon Plông: magnitude **5.0**. Tables in Hội An shook for a few seconds.\n\n**1** Is Kon Plông on a plate boundary?\n**2** Every dot on our map was **6.5** or more. Was this one big?',
    contentFr: '**28 juillet 2024**, Kon Plông : magnitude **5.0**. À Hội An, les tables ont tremblé quelques secondes.\n\n**1** Kon Plông est-il sur une limite de plaques ?\n**2** Sur notre carte, chaque point faisait **6.5** ou plus. Celui-ci était-il grand ?',
    contentHe: '**28 ביולי 2024**, קון פלונג: מגניטודה **5.0**. בהוי אן השולחנות רעדו כמה שניות.\n\n**1** האם קון פלונג נמצא על גבול לוחות?\n**2** כל נקודה במפה שלנו הייתה **6.5** או יותר. האם זו הייתה גדולה?',
    reveal: {
      label: 'Answers',
      labelFr: 'Réponses',
      labelHe: 'תשובות',
      answer: '**1** No, it is far from one. **2** No. Small earthquakes can happen far from a boundary. The big ones are mostly at boundaries.',
      answerFr: '**1** Non, elle en est loin. **2** Non. De petits tremblements peuvent se produire loin d’une limite. Les grands sont surtout aux limites.',
      answerHe: 'שאלה **1**: לא, הוא רחוק ממנו. שאלה **2**: לא. רעידות קטנות יכולות לקרות רחוק מגבול. הגדולות הן בעיקר בגבולות.',
    },
  },

  // ════════════════════════════════════════════════════════════════════════
  // CLOSE
  // ════════════════════════════════════════════════════════════════════════

  // 23. The book's Questions 1 to 4
  {
    layout: 'callout',
    accent: PURPLE,
    icon: 'BookOpen',
    eyebrow: 'Your book · page 220',
    eyebrowFr: 'Ton livre · page 220',
    eyebrowHe: 'הספר שלכם · עמוד 220',
    title: 'Questions 1 to 4',
    titleFr: 'Questions 1 à 4',
    titleHe: 'שאלות 1 עד 4',
    content: '**1** and **3** Write only the letter.\n**2** Use the words **push** and **fold**.\n**4** Use the words **stick**, **pressure** and **suddenly**.',
    contentFr: '**1** et **3** Écris seulement la lettre.\n**2** Utilise les mots **push** (pousser) et **fold** (plier).\n**4** Utilise les mots **stick** (se bloquer), **pressure** (pression) et **suddenly** (soudain).',
    contentHe: 'שאלות **1** ו-**3**: כתבו רק את האות.\nשאלה **2**: השתמשו במילים **push** (לדחוף) ו-**fold** (להתקמט).\nשאלה **4**: השתמשו במילים **stick** (להיתקע), **pressure** (לחץ) ו-**suddenly** (פתאום).',
    reveal: {
      label: 'Answers',
      labelFr: 'Réponses',
      labelHe: 'תשובות',
      answer: '**1** B. **2** Two plates push together, so the rocks fold upwards. **3** C, magnitude. **4** Two plates stick. The pressure builds up. Then they move suddenly.',
      answerFr: '**1** B. **2** Deux plaques se poussent, alors les roches se plient vers le haut. **3** C, magnitude. **4** Deux plaques se bloquent. La pression monte. Puis elles bougent soudain.',
      answerHe: 'שאלה **1**: B. שאלה **2**: שני לוחות נדחפים זה אל זה, והסלעים מתקמטים למעלה. שאלה **3**: C, magnitude. שאלה **4**: שני לוחות נתקעים. הלחץ עולה. ואז הם זזים פתאום.',
    },
  },

  // 24. Checklist: slide 2's goals, ticked off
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
    content: '> Check your notebook: **6 written panels** and **2 drawings**.',
    contentFr: '> Vérifie ton cahier : **6 encadrés recopiés** et **2 dessins**.',
    contentHe: '> בדקו את המחברת: **6 מסגרות מועתקות** ו-**2 ציורים**.',
    items: [
      { text: 'Explain how **fold mountains** are made at a **plate boundary**.', textFr: 'Expliquer comment se forment les **montagnes plissées** à une **limite de plaques**.', textHe: 'להסביר איך נוצרים **הרי קמט** ב**גבול לוחות**.' },
      { text: 'Explain how **magma** and **lava** build a **volcano**.', textFr: 'Expliquer comment le **magma** et la **lave** construisent un **volcan**.', textHe: 'להסביר איך **מגמה** ו**לבה** בונות **הר געש**.' },
      { text: 'Explain why an **earthquake** is sudden.', textFr: 'Expliquer pourquoi un **tremblement de terre** est soudain.', textHe: 'להסביר למה **רעידת אדמה** היא פתאומית.' },
    ],
  },

  // 25. Exit: why are there no erupting volcanoes in Vietnam?
  {
    layout: 'hero',
    color: GREEN,
    icon: 'MapPin',
    eyebrow: 'Exit question',
    eyebrowFr: 'Question de sortie',
    eyebrowHe: 'שאלת יציאה',
    title: 'No Volcano Today',
    titleFr: 'Pas de volcan aujourd’hui',
    titleHe: 'אין הר געש היום',
    subtitle: '**Indonesia** has many active volcanoes. Why does no volcano erupt in **Vietnam** today?',
    subtitleFr: 'L’**Indonésie** a beaucoup de volcans actifs. Pourquoi pas le **Vietnam** ?',
    subtitleHe: 'ב**אינדונזיה** יש הרבה הרי געש פעילים. למה אף הר געש לא מתפרץ היום ב**וייטנאם**?',
    reveal: {
      label: 'Answer',
      labelFr: 'Réponse',
      labelHe: 'תשובה',
      answer: 'Vietnam is far from a **plate boundary**. Indonesia is on one: there, one plate goes under another (**subduction**).',
      answerFr: 'Le Vietnam est loin d’une **limite de plaques**. L’Indonésie est dessus : une plaque y passe sous une autre (**subduction**).',
      answerHe: 'וייטנאם רחוקה מ**גבול לוחות**. אינדונזיה נמצאת על גבול כזה: שם לוח אחד יורד מתחת לאחר (**subduction**).',
    },
  },
]
