// content/y7-math/U08_2/slides.js
// Year 7 Mathematics · 8.2 Circles and polygons. A short lesson, about 45
// minutes, 19 slides (Mr Bowen, 8 December 2026: like 8.1, "a shorter number
// of slides, 20 at most, with good high-quality widgets … very clear and
// understandable"; he chose 19 slides without the Workbook's angle Challenge).
// Source: Workbook Unit 8, Section 8.2 (pp. 107–111); there is no Learner's
// Book for this unit. Every circle and shape on the slides is our own, so
// Exercise 8.2 is unspent. No homework slide.
//
// ENGLISH, FRENCH AND HEBREW (as on 7.1–8.1). Every string has an …Fr and an
// …He twin and no …Vn twin; the diagrams stay in English. Hebrew is right to
// left (the player mirrors the slide; the widgets' stages do not). Hebrew
// conventions as on 7.2–8.1: the plural imperative (שרטטו, כתבו, אמרו); Mr
// Bowen = מר בואן; the English key words stay beside the Hebrew, as in the
// French. Both votes set `vote: true`, so A stays on the left in Hebrew. Sums
// in a Hebrew sentence are KaTeX, which stays left to right. No Hebrew speaker
// has checked the Hebrew.
//
// THE ARC:
//   Circles   A line and a circle: at how many points can they meet? (the
//             starter). The parts the class knows (a–d). Slide the Line: 0, 1,
//             2 points; tangent, chord, diameter. Chord and tangent (write).
//             Vote: which line is a tangent? A tangent meets the radius at 90°
//             (write). Mr Bowen's diagram: what is incorrect? Six parts of a
//             circle (Draw This).
//   Polygons  One More Side: a regular polygon in a circle gains a side a
//             press; say the name, then its lines of symmetry and order.
//             Polygon and the names (write). Vote: which one is a hexagon?
//             Regular polygon (write). Regular or Not?, standing. Sketch and
//             describe an octagon (write: sketch). Mr Bowen's octagon (is he
//             correct?) and his "round" table, deadpan.
//
// The goals slide (2) and the checklist (18) say the same things.
//
// COPY-DOWN: 5 written panels — chord and tangent (5), tangent and radius at
// 90° (7), polygon and the names (11), regular polygon (13), sketch (15) —
// and 1 drawing: a circle with its six parts (9).
import { DIAGRAMS } from './diagrams.js'
import { SlideTheLine } from './line.jsx'
import { OneMoreSide } from './sides.jsx'
import { RegularOrNot } from './game.jsx'

const TEAL = '#0087a8'
const PURPLE = '#5c2483'
const ORANGE = '#c25e12'
const GREEN = '#4a8b23'
const BLUE = '#1a5fa8'

export const slides = [
  // ════════════════════════════════════════════════════════════════════════
  // CIRCLES — chords and tangents
  // ════════════════════════════════════════════════════════════════════════

  // 1. Hero + starter: a circle and a line
  {
    layout: 'hero',
    color: BLUE,
    icon: 'Circle',
    brand: 'Year 7 Mathematics',
    brandFr: 'Maths 7e année',
    brandHe: 'מתמטיקה · Year 7',
    eyebrow: 'Unit 8 · 8.2',
    eyebrowFr: 'Unité 8 · 8.2',
    eyebrowHe: 'יחידה 8 · 8.2',
    title: 'Circles and Polygons',
    titleFr: 'Cercles et polygones',
    titleHe: 'מעגלים ומצולעים',
    card: {
      icon: 'Pencil',
      badge: 'Starter',
      badgeFr: 'Pour commencer',
      badgeHe: 'משימת פתיחה',
      text: 'Draw a circle and one straight line. At how many points can they **meet**? Find **every** answer.',
      textFr: 'Dessine un cercle et une droite. En combien de points peuvent-ils se **toucher**\u00a0? Trouve **toutes** les réponses.',
      textHe: 'שרטטו מעגל וקו ישר אחד. בכמה נקודות הם יכולים **להיפגש**? מצאו את **כל** התשובות.',
    },
  },

  // 2. Today's goals (the checklist on slide 18 ticks off the same things)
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
    text: 'Learn the names of lines and shapes.',
    textFr: 'Apprendre les noms des lignes et des formes.',
    textHe: 'ללמוד את השמות של קווים וצורות.',
    columns: [
      {
        heading: 'Lines on a circle',
        headingFr: 'Lignes et cercle',
        headingHe: 'קווים על מעגל',
        accent: PURPLE,
        icon: 'Circle',
        inlineSvg: DIAGRAMS.PIC_CIRCLE,
        caption: 'Name the lines that meet a circle.',
        captionFr: 'Nommer les lignes qui touchent un cercle.',
        captionHe: 'לתת שם לקווים שפוגשים מעגל.',
      },
      {
        heading: 'Count the sides',
        headingFr: 'Compter les côtés',
        headingHe: 'לספור צלעות',
        accent: ORANGE,
        icon: 'Hash',
        inlineSvg: DIAGRAMS.PIC_SIDES,
        caption: 'Name a shape from its sides.',
        captionFr: 'Nommer une forme par ses côtés.',
        captionHe: 'לתת שם לצורה לפי הצלעות שלה.',
      },
      {
        heading: 'All sides equal',
        headingFr: 'Côtés tous égaux',
        headingHe: 'כל הצלעות שוות',
        accent: GREEN,
        icon: 'Sparkles',
        inlineSvg: DIAGRAMS.PIC_REGULAR,
        caption: 'Find the symmetry of these shapes.',
        captionFr: 'Trouver la symétrie de ces formes.',
        captionHe: 'למצוא את הסימטריה של הצורות האלה.',
      },
    ],
  },

  // 3. Remember? The parts of a circle the class already knows
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Circle',
    eyebrow: 'Remember? · whiteboards',
    eyebrowFr: 'Tu te souviens\u00a0? · ardoises',
    eyebrowHe: 'זוכרים? · לוחות מחיקים',
    title: 'Parts of a Circle',
    titleFr: 'Les parties d’un cercle',
    titleHe: 'חלקי המעגל',
    ratio: 45,
    inlineSvg: DIAGRAMS.PARTS,
    content: 'Name **a**, **b**, **c** and **d**.',
    contentFr: 'Nomme **a**, **b**, **c** et **d**.',
    contentHe: 'כתבו את השם של **a**, **b**, **c** ו-**d**.',
    reveal: {
      label: 'Check your answers',
      labelFr: 'Vérifie tes réponses',
      labelHe: 'בדקו את התשובות',
      answer: '**a** centre\n**b** radius\n**c** diameter (2 × the radius)\n**d** circumference',
      answerFr: '**a** le centre (centre)\n**b** le rayon (radius)\n**c** le diamètre (diameter)\u00a0: 2 × le rayon\n**d** la circonférence (circumference)',
      answerHe: '**a** מרכז (centre)\n**b** רדיוס (radius)\n**c** קוטר (diameter): פי 2 מהרדיוס\n**d** היקף המעגל (circumference)',
    },
  },

  // 4. Slide the Line: 0, 1 or 2 points (answers the starter)
  {
    layout: 'showcase',
    accent: PURPLE,
    icon: 'MoveRight',
    eyebrow: 'Say it first',
    eyebrowFr: 'Dis-le d’abord',
    eyebrowHe: 'אמרו קודם',
    title: 'Slide the Line',
    titleFr: 'Fais glisser la droite',
    titleHe: 'מזיזים את הקו',
    widget: SlideTheLine,
    caption: 'Before each press, say: how many **points** on the circle?',
    captionFr: 'Avant chaque clic, dis\u00a0: combien de **points** sur le cercle\u00a0?',
    captionHe: 'לפני כל לחיצה, אמרו: כמה **נקודות** על המעגל?',
  },

  // 5. Chord and tangent (write)
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'Circle',
    eyebrow: 'Key words',
    eyebrowFr: 'Mots clés',
    eyebrowHe: 'מילות מפתח',
    title: 'Chord and Tangent',
    titleFr: 'Corde et tangente',
    titleHe: 'מיתר ומשיק',
    ratio: 45,
    inlineSvg: DIAGRAMS.KEY_CT,
    notes: [
      {
        tone: 'write',
        text: '**Chord:** a straight line from one point on the circumference to another.\n**Tangent:** a straight line that touches the circle at one point only.',
        textFr: '**Corde** (chord)\u00a0: une ligne droite d’un point du cercle à un autre.\n**Tangente** (tangent)\u00a0: une droite qui touche le cercle en un seul point.',
        textHe: '**מיתר** (chord): קו ישר מנקודה אחת על היקף המעגל לנקודה אחרת.\n**משיק** (tangent): קו ישר שנוגע במעגל בנקודה אחת בלבד.',
      },
      {
        tone: 'info',
        badge: false,
        text: 'A **diameter** is the longest chord.',
        textFr: 'Le **diamètre** est la plus longue corde.',
        textHe: '**קוטר** הוא המיתר הארוך ביותר.',
      },
    ],
  },

  // 6. Vote: which line is a tangent?
  {
    layout: 'compare',
    accent: PURPLE,
    icon: 'Hand',
    vote: true,
    eyebrow: 'Vote with one hand',
    eyebrowFr: 'Vote avec une main',
    eyebrowHe: 'הצביעו ביד אחת',
    title: 'Which One Is a Tangent?',
    titleFr: 'Laquelle est une tangente\u00a0?',
    titleHe: 'איזה מהם משיק?',
    text: 'A **radius**, and a line through its end. Which line is a **tangent**?',
    textFr: 'Un **rayon**, et une droite qui passe par son bout. Quelle droite est une **tangente**\u00a0?',
    textHe: '**רדיוס**, וקו שעובר דרך הקצה שלו. איזה קו הוא **משיק**?',
    columns: [
      { heading: 'A · left hand up', headingFr: 'A · main gauche levée', headingHe: 'A · יד שמאל למעלה', accent: BLUE, icon: 'Hand', inlineSvg: DIAGRAMS.VOTE_A },
      { heading: 'B · right hand up', headingFr: 'B · main droite levée', headingHe: 'B · יד ימין למעלה', accent: ORANGE, icon: 'Hand', inlineSvg: DIAGRAMS.VOTE_B },
    ],
  },

  // 7. Answer B: a tangent meets the radius at 90° (write)
  {
    layout: 'split',
    accent: TEAL,
    icon: 'CheckCircle2',
    eyebrow: 'Answer: B',
    eyebrowFr: 'Réponse\u00a0: B',
    eyebrowHe: 'תשובה: B',
    title: 'Always 90°',
    titleFr: 'Toujours 90°',
    titleHe: 'תמיד 90°',
    ratio: 45,
    inlineSvg: DIAGRAMS.TANGENT_90,
    content: 'Line **A** goes into the circle: it meets it at **2** points.',
    contentFr: 'La droite **A** entre dans le cercle\u00a0: elle le touche en **2** points.',
    contentHe: 'קו **A** נכנס לתוך המעגל: הוא פוגש אותו ב-**2** נקודות.',
    notes: [
      {
        tone: 'write',
        text: 'A **tangent** and the **radius** always meet at **90°**.',
        textFr: 'Une **tangente** et le **rayon** forment toujours un angle de **90°**.',
        textHe: '**משיק** ו**רדיוס** תמיד נפגשים בזווית של **90°**.',
      },
    ],
  },

  // 8. Mr Bowen's diagram: what is incorrect? (the Workbook's question)
  {
    layout: 'split',
    accent: PURPLE,
    icon: 'HelpCircle',
    eyebrow: 'Whiteboards · Workbook words',
    eyebrowFr: 'Ardoises · mots du cahier',
    eyebrowHe: 'לוחות מחיקים · מילים מהחוברת',
    title: 'What Is Incorrect?',
    titleFr: 'Qu’est-ce qui est faux\u00a0?',
    titleHe: 'מה לא נכון?',
    ratio: 45,
    inlineSvg: DIAGRAMS.MISTAKE,
    content: 'Mr Bowen labels a **chord**, a **diameter** and a **tangent**.\n\n**What is incorrect about Mr Bowen’s diagram?** (incorrect = wrong)',
    contentFr: 'M. Bowen nomme une **corde**, un **diamètre** et une **tangente**.\n\n**What is incorrect about Mr Bowen’s diagram?** (Qu’est-ce qui est faux sur son dessin\u00a0?)',
    contentHe: 'מר בואן סימן **מיתר**, **קוטר** ו**משיק**.\n\n\u2066**What is incorrect about Mr Bowen’s diagram?**\u2069 (מה לא נכון בשרטוט שלו?)',
    reveal: {
      label: 'Answer',
      labelFr: 'Réponse',
      labelHe: 'תשובה',
      answer: 'The **diameter** is incorrect: it does not go through the centre.\nThe **tangent** is incorrect: it meets the circle at 2 points.\nThe **chord** is correct.',
      answerFr: 'Le **diamètre** est faux\u00a0: il ne passe pas par le centre.\nLa **tangente** est fausse\u00a0: elle touche le cercle en 2 points.\nLa **corde** est juste.',
      answerHe: '**הקוטר** לא נכון: הוא לא עובר דרך המרכז.\n**המשיק** לא נכון: הוא פוגש את המעגל ב-2 נקודות.\n**המיתר** נכון.',
    },
  },

  // 9. Put it together: six parts of a circle (Draw This)
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'Pencil',
    eyebrow: 'Put it together · draw this',
    eyebrowFr: 'En résumé · à dessiner',
    eyebrowHe: 'מסכמים · שרטטו',
    title: 'Six Parts of a Circle',
    titleFr: 'Six parties du cercle',
    titleHe: 'שישה חלקים של המעגל',
    ratio: 40,
    inlineSvg: DIAGRAMS.DRAW,
    drawThis: true,
    content: 'Draw a circle. Draw and label all **six** parts.',
    contentFr: 'Trace un cercle. Dessine et nomme les **six** parties.',
    contentHe: 'שרטטו מעגל. שרטטו וכתבו את השמות של כל **ששת** החלקים.',
    notes: [
      {
        tone: 'info',
        badge: false,
        text: 'Mark the **90°** between the tangent and the radius.',
        textFr: 'Marque l’angle de **90°** entre la tangente et le rayon.',
        textHe: 'סמנו את הזווית של **90°** בין המשיק לרדיוס.',
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════════════
  // POLYGONS — names, regular polygons and their symmetry
  // ════════════════════════════════════════════════════════════════════════

  // 10. One More Side: say the name first
  {
    layout: 'showcase',
    accent: BLUE,
    icon: 'Plus',
    eyebrow: 'Say it first',
    eyebrowFr: 'Dis-le d’abord',
    eyebrowHe: 'אמרו קודם',
    title: 'One More Side',
    titleFr: 'Un côté de plus',
    titleHe: 'עוד צלע',
    widget: OneMoreSide,
    caption: 'Before each press, say the **name**. Then: how many **lines of symmetry**? What **order**?',
    captionFr: 'Avant chaque clic, dis le **nom**. Puis\u00a0: combien d’**axes de symétrie**\u00a0? Quel **ordre**\u00a0?',
    captionHe: 'לפני כל לחיצה, אמרו את **השם**. אחר כך: כמה **צירי סימטריה**? מה **הסדר**?',
  },

  // 11. Polygon and the names (write); the book's English names in every language
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'Hash',
    eyebrow: 'Key word',
    eyebrowFr: 'Mot clé',
    eyebrowHe: 'מילת מפתח',
    title: 'Polygons',
    titleFr: 'Les polygones',
    titleHe: 'מצולעים',
    ratio: 50,
    inlineSvg: DIAGRAMS.NAMES,
    notes: [
      {
        tone: 'write',
        text: '**Polygon:** a 2D shape with straight sides.\n**pentagon** 5, **hexagon** 6, **heptagon** 7, **octagon** 8\n**nonagon** 9, **decagon** 10, **dodecagon** 12',
        textFr: '**Polygone** (polygon)\u00a0: une forme plane à côtés droits.\n**pentagon** 5, **hexagon** 6, **heptagon** 7, **octagon** 8\n**nonagon** 9, **decagon** 10, **dodecagon** 12',
        textHe: '**מצולע** (polygon): צורה דו־ממדית עם צלעות ישרות.\n**pentagon** 5, **hexagon** 6, **heptagon** 7, **octagon** 8\n**nonagon** 9, **decagon** 10, **dodecagon** 12',
      },
      {
        tone: 'info',
        badge: false,
        text: 'A circle is **not** a polygon: it has no straight sides.',
        textFr: 'En français\u00a0: pentagone, hexagone, heptagone, octogone, ennéagone, décagone, dodécagone. Un cercle n’est **pas** un polygone.',
        textHe: 'בעברית: מחומש, משושה, משובע, מתומן, מתושע, מעושר, מצולע בן 12 צלעות. מעגל הוא **לא** מצולע.',
      },
    ],
  },

  // 12. Vote: which one is a hexagon? (B looks neat and has 7 sides)
  {
    layout: 'compare',
    accent: PURPLE,
    icon: 'Hand',
    vote: true,
    eyebrow: 'Vote with one hand',
    eyebrowFr: 'Vote avec une main',
    eyebrowHe: 'הצביעו ביד אחת',
    title: 'Find the Hexagon',
    titleFr: 'Trouve l’hexagone',
    titleHe: 'מצאו את המשושה',
    text: 'Which shape is a **hexagon**?',
    textFr: 'Quelle forme est un **hexagone**\u00a0?',
    textHe: 'איזו צורה היא **משושה**?',
    columns: [
      { heading: 'A · left hand up', headingFr: 'A · main gauche levée', headingHe: 'A · יד שמאל למעלה', accent: BLUE, icon: 'Hand', inlineSvg: DIAGRAMS.HEX_A },
      { heading: 'B · right hand up', headingFr: 'B · main droite levée', headingHe: 'B · יד ימין למעלה', accent: ORANGE, icon: 'Hand', inlineSvg: DIAGRAMS.HEX_B },
    ],
  },

  // 13. Answer A: regular polygon (write)
  {
    layout: 'split',
    accent: TEAL,
    icon: 'CheckCircle2',
    eyebrow: 'Answer: A',
    eyebrowFr: 'Réponse\u00a0: A',
    eyebrowHe: 'תשובה: A',
    title: 'Regular Polygons',
    titleFr: 'Polygones réguliers',
    titleHe: 'מצולעים משוכללים',
    ratio: 45,
    inlineSvg: DIAGRAMS.HEXAGONS,
    content: '**A** has 6 sides: it is a hexagon. **B** has 7.',
    contentFr: '**A** a 6 côtés\u00a0: c’est un hexagone. **B** en a 7.',
    contentHe: 'ל-**A** יש 6 צלעות: זה משושה. ל-**B** יש 7.',
    notes: [
      {
        tone: 'write',
        text: '**Regular polygon:** all its sides are the same length and all its angles are the same size.',
        textFr: '**Polygone régulier** (regular polygon)\u00a0: tous ses côtés ont la même longueur et tous ses angles la même taille.',
        textHe: '**מצולע משוכלל** (regular polygon): כל הצלעות שלו באותו אורך וכל הזוויות שלו באותו גודל.',
      },
      {
        tone: 'info',
        badge: false,
        text: 'A regular polygon with **6** sides has **6** lines of symmetry and order **6**.',
        textFr: 'Un polygone régulier à **6** côtés a **6** axes de symétrie et l’ordre **6**.',
        textHe: 'למצולע משוכלל עם **6** צלעות יש **6** צירי סימטריה וסדר **6**.',
      },
    ],
  },

  // 14. Regular or Not? The whole class, standing
  {
    layout: 'showcase',
    accent: GREEN,
    icon: 'Trophy',
    eyebrow: 'A game · everyone stands',
    eyebrowFr: 'Un jeu · tout le monde debout',
    eyebrowHe: 'משחק · כולם עומדים',
    title: 'Regular or Not?',
    titleFr: 'Régulier ou pas\u00a0?',
    titleHe: 'משוכלל או לא?',
    widget: RegularOrNot,
    caption: '**Arms up:** regular. **Arms down:** not regular. The last ones standing win a prize ticket!',
    captionFr: '**Bras en haut\u00a0:** régulier. **Bras en bas\u00a0:** pas régulier. Les derniers debout gagnent un ticket\u00a0!',
    captionHe: '**ידיים למעלה:** משוכלל. **ידיים למטה:** לא משוכלל. האחרונים שנשארים לעמוד זוכים בכרטיס פרס!',
  },

  // 15. Sketch (write), then describe an octagon in the Workbook's words
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'PenLine',
    eyebrow: 'Key word · whiteboards',
    eyebrowFr: 'Mot clé · ardoises',
    eyebrowHe: 'מילת מפתח · לוחות מחיקים',
    title: 'Sketch and Describe',
    titleFr: 'Croquis et description',
    titleHe: 'סקיצה ותיאור',
    ratio: 45,
    inlineSvg: DIAGRAMS.SKETCH,
    content: '**Sketch** a regular octagon. Then **describe** its **properties**: complete the sentences.',
    contentFr: 'Fais un **croquis** (sketch) d’un octogone régulier. Puis **décris** ses **propriétés** (describe its properties)\u00a0: complète les phrases.',
    contentHe: 'שרטטו **סקיצה** (sketch) של מתומן משוכלל. אחר כך **תארו** את **התכונות** שלו (describe its properties): השלימו את המשפטים.',
    notes: [
      {
        tone: 'write',
        text: '**Sketch:** a quick drawing that shows the shape. You do not measure.',
        textFr: '**Croquis** (sketch)\u00a0: un dessin rapide qui montre la forme. On ne mesure pas.',
        textHe: '**סקיצה** (sketch): ציור מהיר שמראה את הצורה. לא מודדים.',
      },
    ],
    reveal: {
      label: 'Answer',
      labelFr: 'Réponse',
      labelHe: 'תשובה',
      answer: 'A regular octagon has **8** sides the same length, **8** angles the same size, **8** lines of symmetry and rotational symmetry of order **8**.',
      answerFr: 'A regular octagon has **8** sides the same length, **8** angles the same size, **8** lines of symmetry and rotational symmetry of order **8**.',
      answerHe: '\u2066A regular octagon has **8** sides the same length, **8** angles the same size, **8** lines of symmetry and rotational symmetry of order **8**.\u2069',
    },
  },

  // 16. Word problem: Mr Bowen's octagon (is he correct? explain)
  {
    layout: 'split',
    accent: GREEN,
    icon: 'MessageSquare',
    eyebrow: 'Word problem · explain',
    eyebrowFr: 'Problème · explique',
    eyebrowHe: 'בעיה מילולית · הסבירו',
    title: 'Mr Bowen’s Octagon',
    titleFr: 'L’octogone de M. Bowen',
    titleHe: 'המתומן של מר בואן',
    ratio: 45,
    inlineSvg: DIAGRAMS.OCT_CLAIM,
    content: 'Every side of this **regular octagon** is 4\u00a0cm. Mr Bowen says the **perimeter** is 28\u00a0cm.\n\n**Is Mr Bowen correct? Explain your answer.**',
    contentFr: 'Chaque côté de cet **octogone régulier** mesure 4\u00a0cm. M. Bowen dit que le **périmètre** est 28\u00a0cm.\n\n**Is Mr Bowen correct? Explain your answer.** (A-t-il raison\u00a0? Explique.)',
    contentHe: 'כל צלע של **המתומן המשוכלל** הזה היא 4\u00a0ס״מ. מר בואן אומר ש**ההיקף** הוא 28\u00a0ס״מ.\n\n\u2066**Is Mr Bowen correct? Explain your answer.**\u2069 (האם הוא צודק? הסבירו.)',
    reveal: {
      label: 'Check your answer',
      labelFr: 'Vérifie ta réponse',
      labelHe: 'בדקו את התשובה',
      answer: 'No. An octagon has **8** sides: $8 \\times 4 = 32 \\text{ cm}$. He counted 7 sides.',
      answerFr: 'Non. Un octogone a **8** côtés\u00a0: $8 \\times 4 = 32 \\text{ cm}$. Il a compté 7 côtés.',
      answerHe: 'לא. למתומן יש **8** צלעות: $8 \\times 4 = 32 \\text{ cm}$. הוא ספר 7 צלעות.',
    },
  },

  // 17. Word problem: Mr Bowen's round table (deadpan)
  {
    layout: 'split',
    accent: GREEN,
    icon: 'Sparkles',
    eyebrow: 'Word problem',
    eyebrowFr: 'Problème',
    eyebrowHe: 'בעיה מילולית',
    title: 'Mr Bowen’s Round Table',
    titleFr: 'La table ronde de M. Bowen',
    titleHe: 'השולחן העגול של מר בואן',
    ratio: 45,
    inlineSvg: DIAGRAMS.TABLE,
    content: 'Mr Bowen wants a round table. He has **12** straight planks, each **50\u00a0cm**. He makes a **regular dodecagon**.\n\n**a** What is its perimeter? **b** How many lines of symmetry? What order? **c** Is it a circle?',
    contentFr: 'M. Bowen veut une table ronde. Il a **12** planches droites de **50\u00a0cm**. Il fait un **dodécagone régulier**.\n\n**a** Quel est son périmètre\u00a0? **b** Combien d’axes de symétrie\u00a0? Quel ordre\u00a0? **c** Est-ce un cercle\u00a0?',
    contentHe: 'מר בואן רוצה שולחן עגול. יש לו **12** קרשים ישרים, כל אחד **50\u00a0ס״מ**. הוא בונה **מצולע משוכלל בן 12 צלעות** (dodecagon).\n\n**a** מה ההיקף שלו? **b** כמה צירי סימטריה? מה הסדר? **c** האם זה מעגל?',
    reveal: {
      label: 'Answers',
      labelFr: 'Réponses',
      labelHe: 'תשובות',
      answer: '**a** $12 \\times 50 = 600 \\text{ cm} = 6 \\text{ m}$\n**b** 12 lines of symmetry, order 12\n**c** No: a circle has no straight sides. He calls it round anyway.',
      answerFr: '**a** $12 \\times 50 = 600 \\text{ cm} = 6 \\text{ m}$\n**b** 12 axes de symétrie, ordre 12\n**c** Non\u00a0: un cercle n’a pas de côtés droits. Il dit quand même qu’elle est ronde.',
      answerHe: '**a** $12 \\times 50 = 600 \\text{ cm} = 6 \\text{ m}$\n**b** צירי סימטריה: 12, סדר: 12\n**c** לא: למעגל אין צלעות ישרות. הוא קורא לו עגול בכל זאת.',
    },
  },

  // ── CLOSE ─────────────────────────────────────────────────────────────────
  // 18. Checklist: slide 2's goals, with the key words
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
    content: '> Check your notebook: **5 written panels** and **1 drawing**.',
    contentFr: '> Vérifie ton cahier\u00a0: **5 encadrés recopiés** et **1 dessin**.',
    contentHe: '> בדקו את המחברת: **5 מסגרות מועתקות** ו**שרטוט אחד**.',
    items: [
      { text: 'Spot a **chord** and a **tangent** on a circle.', textFr: 'Repérer une **corde** et une **tangente** sur un cercle.', textHe: 'לזהות **מיתר** ו**משיק** על מעגל.' },
      { text: 'Say the angle between a tangent and the radius: **90°**.', textFr: 'Dire l’angle entre une tangente et le rayon\u00a0: **90°**.', textHe: 'לומר מה הזווית בין משיק לרדיוס: **90°**.' },
      { text: 'Name a **polygon** from its number of sides.', textFr: 'Nommer un **polygone** d’après son nombre de côtés.', textHe: 'לתת שם ל**מצולע** לפי מספר הצלעות שלו.' },
      { text: 'Say if a polygon is **regular**, and give its symmetry.', textFr: 'Dire si un polygone est **régulier**, et donner sa symétrie.', textHe: 'לומר אם מצולע הוא **משוכלל**, ולתת את הסימטריה שלו.' },
    ],
  },

  // 19. Exit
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
    subtitle: 'A **regular** polygon has **9** sides. What is its name? How many lines of symmetry? What order?',
    subtitleFr: 'Un polygone **régulier** a **9** côtés. Quel est son nom\u00a0? Combien d’axes de symétrie\u00a0? Quel ordre\u00a0?',
    subtitleHe: 'למצולע **משוכלל** יש **9** צלעות. מה השם שלו? כמה צירי סימטריה? מה הסדר?',
    reveal: {
      label: 'Answer',
      labelFr: 'Réponse',
      labelHe: 'תשובה',
      answer: 'A **nonagon**: **9** lines of symmetry, order **9**.',
      answerFr: 'Un **ennéagone** (nonagon)\u00a0: **9** axes de symétrie, ordre **9**.',
      answerHe: '**מתושע** (nonagon): **9** צירי סימטריה, סדר **9**.',
    },
  },
]
