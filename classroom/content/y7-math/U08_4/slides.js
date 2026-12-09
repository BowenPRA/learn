// content/y7-math/U08_4/slides.js
// Year 7 Mathematics · 8.4 3D shapes. A short lesson, about 45 minutes, 12
// slides (Mr Bowen, 9 December 2026: "an at most 12 slide deck on 8.4 …
// my top priority is that this covers the questions from their review in 2
// days"), the Quarter 2 review and its study guide: faces, edges and
// vertices (curved shapes too), naming a shape from its parts, and the top,
// front and side views are all taught here. Source: Workbook Unit 8, Section 8.4 (pp. 115–119); there is no
// Learner's Book for this unit. Every shape on the slides is our own, so
// Exercise 8.4 is unspent. No homework slide.
//
// ENGLISH, FRENCH AND HEBREW (as on 7.1–8.2). Every string has an …Fr and an
// …He twin and no …Vn twin; the diagrams stay in English. Hebrew is right to
// left (the player mirrors the slide; the widgets' stages do not). Hebrew
// conventions as on 7.2–8.2: the plural imperative (כתבו, שרטטו, אמרו); Mr
// Bowen = מר בואן; the English key words stay beside the Hebrew, as in the
// French. No Hebrew speaker has checked the Hebrew.
//
// THE ARC:
//   Count     A dice: faces, edges, corners? (the starter). Count Them: a 3D
//             shape you can turn, its parts lit in groups (4 + 4 + 4 = 12),
//             cube to sphere. Face, edge, vertex (write). Prism and pyramid
//             (write). Sphere, cylinder, cone (write): a cylinder has 2 edges.
//   Views     Top, Front, Side: the shape swings round until it is flat, and
//             the view drops into its box. Top, front and side view (write),
//             then name three shapes from their views.
//   Practise  True or False?, standing. Mr Bowen's tent, hat, cake and
//             present, deadpan.
//
// The goals slide (2) and the checklist (11) say the same things.
//
// COPY-DOWN: 4 written panels — face, edge, vertex (4), prism and pyramid
// (5), sphere, cylinder, cone (6), top, front and side view (8).
import { DIAGRAMS } from './diagrams.js'
import { CountThem } from './count.jsx'
import { TopFrontSide } from './views.jsx'
import { TrueOrFalse } from './game.jsx'

const TEAL = '#0087a8'
const PURPLE = '#5c2483'
const ORANGE = '#c25e12'
const GREEN = '#4a8b23'
const BLUE = '#1a5fa8'

export const slides = [
  // ════════════════════════════════════════════════════════════════════════
  // COUNT — faces, edges and vertices; prisms, pyramids and curved shapes
  // ════════════════════════════════════════════════════════════════════════

  // 1. Hero + starter: a dice
  {
    layout: 'hero',
    color: BLUE,
    icon: 'Box',
    brand: 'Year 7 Mathematics',
    brandFr: 'Maths 7e année',
    brandHe: 'מתמטיקה · Year 7',
    eyebrow: 'Unit 8 · 8.4',
    eyebrowFr: 'Unité 8 · 8.4',
    eyebrowHe: 'יחידה 8 · 8.4',
    title: '3D Shapes',
    titleFr: 'Les formes en 3D',
    titleHe: 'צורות תלת־ממדיות',
    card: {
      icon: 'Pencil',
      badge: 'Starter',
      badgeFr: 'Pour commencer',
      badgeHe: 'משימת פתיחה',
      text: 'A dice is a **cube**. Do not look at one! Write how many **flat sides**, **edges** and **corners** it has.',
      textFr: 'Un dé est un **cube**. Ne regarde pas de dé\u00a0! Écris combien il a de **côtés plats**, d’**arêtes** et de **coins**.',
      textHe: 'קוביית משחק היא **קובייה**. אל תסתכלו על אחת! כתבו כמה **צדדים שטוחים**, **מקצועות** ו**פינות** יש לה.',
    },
  },

  // 2. Today's goals (the checklist on slide 11 ticks off the same things)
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
    text: 'Learn the words for 3D shapes.',
    textFr: 'Apprendre les mots des formes en 3D.',
    textHe: 'ללמוד את המילים של צורות תלת־ממדיות.',
    columns: [
      {
        heading: 'Count the parts',
        headingFr: 'Compter les parties',
        headingHe: 'לספור את החלקים',
        accent: ORANGE,
        icon: 'Hash',
        inlineSvg: DIAGRAMS.PIC_COUNT,
        caption: 'Count the parts, even at the back.',
        captionFr: 'Compter les parties, même derrière.',
        captionHe: 'לספור את החלקים, גם מאחור.',
      },
      {
        heading: 'Name the shape',
        headingFr: 'Nommer la forme',
        headingHe: 'לתת שם לצורה',
        accent: PURPLE,
        icon: 'Box',
        inlineSvg: DIAGRAMS.PIC_NAME,
        caption: 'Name a 3D shape from its parts.',
        captionFr: 'Nommer une forme d’après ses parties.',
        captionHe: 'לתת שם לצורה לפי החלקים שלה.',
      },
      {
        heading: 'Look from 3 sides',
        headingFr: 'Regarder de 3 côtés',
        headingHe: 'להסתכל מ־3 צדדים',
        accent: BLUE,
        icon: 'ScanEye',
        inlineSvg: DIAGRAMS.PIC_VIEWS,
        caption: 'Draw it from the top, front and side.',
        captionFr: 'La dessiner de dessus, de face, de côté.',
        captionHe: 'לשרטט אותה מלמעלה, מלפנים ומהצד.',
      },
    ],
  },

  // 3. Count Them: the cube answers the starter
  {
    layout: 'showcase',
    accent: ORANGE,
    icon: 'Hash',
    eyebrow: 'Say it first',
    eyebrowFr: 'Dis-le d’abord',
    eyebrowHe: 'אמרו קודם',
    title: 'Count Them',
    titleFr: 'Compte-les',
    titleHe: 'סופרים',
    widget: CountThem,
    caption: 'Before each press, say the **number**. The cube first: check your starter.',
    captionFr: 'Avant chaque clic, dis le **nombre**. D’abord le cube\u00a0: vérifie ta réponse du début.',
    captionHe: 'לפני כל לחיצה, אמרו את **המספר**. קודם הקובייה: בדקו את משימת הפתיחה.',
  },

  // 4. Face, edge, vertex (write)
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'Box',
    eyebrow: 'Key words',
    eyebrowFr: 'Mots clés',
    eyebrowHe: 'מילות מפתח',
    title: 'Faces, Edges and Vertices',
    titleFr: 'Faces, arêtes et sommets',
    titleHe: 'פאות, מקצועות וקודקודים',
    ratio: 45,
    inlineSvg: DIAGRAMS.KEY_FEV,
    notes: [
      {
        tone: 'write',
        text: '**Face:** a flat side of a 3D shape.\n**Edge:** a line where two faces meet.\n**Vertex:** a corner. Two or more are **vertices**.',
        textFr: '**Face** (face)\u00a0: un côté plat d’une forme en 3D.\n**Arête** (edge)\u00a0: une ligne où deux faces se touchent.\n**Sommet** (vertex, pluriel vertices)\u00a0: un coin.',
        textHe: '**פאה** (face): צד שטוח של צורה תלת־ממדית.\n**מקצוע** (edge): קו שבו שתי פאות נפגשות.\n**קודקוד** (vertex, ברבים vertices): פינה.',
      },
      {
        tone: 'info',
        badge: false,
        text: 'Dashed lines are **edges at the back**.',
        textFr: 'Les pointillés sont des **arêtes derrière**.',
        textHe: 'קווים מקווקווים הם **מקצועות מאחור**.',
      },
    ],
  },

  // 5. Prism and pyramid (write)
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'Triangle',
    eyebrow: 'Key words',
    eyebrowFr: 'Mots clés',
    eyebrowHe: 'מילות מפתח',
    title: 'Prisms and Pyramids',
    titleFr: 'Prismes et pyramides',
    titleHe: 'מנסרות ופירמידות',
    ratio: 45,
    inlineSvg: DIAGRAMS.PRISMS,
    notes: [
      {
        tone: 'write',
        text: '**Prism:** the same shape all the way through. Its two **ends** are the same.\n**Pyramid:** a **base**, and triangles that meet at one point.',
        textFr: '**Prisme** (prism)\u00a0: la même forme d’un bout à l’autre. Ses deux **bases** sont pareilles.\n**Pyramide** (pyramid)\u00a0: une **base**, et des triangles qui se rejoignent en un point.',
        textHe: '**מנסרה** (prism): אותה צורה לכל האורך. שני **הבסיסים** שלה זהים.\n**פירמידה** (pyramid): **בסיס**, ומשולשים שנפגשים בנקודה אחת.',
      },
      {
        tone: 'info',
        badge: false,
        text: 'Name a prism by its end, and a pyramid by its base: a **triangular** prism, a **square-based** pyramid.',
        textFr: 'On nomme un prisme et une pyramide d’après leur base\u00a0: un prisme **triangulaire**, une pyramide à base **carrée**.',
        textHe: 'קוראים למנסרה ולפירמידה לפי הבסיס: מנסרה **משולשת**, פירמידה **מרובעת**.',
      },
    ],
  },

  // 6. Sphere, cylinder, cone (write): curved edges count
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'Circle',
    eyebrow: 'Key words',
    eyebrowFr: 'Mots clés',
    eyebrowHe: 'מילות מפתח',
    title: 'Curved Surfaces',
    titleFr: 'Surfaces courbes',
    titleHe: 'משטחים מעוקלים',
    ratio: 50,
    inlineSvg: DIAGRAMS.CURVED,
    notes: [
      {
        tone: 'write',
        text: '**Sphere:** 1 curved surface, 0 edges, 0 vertices.\n**Cylinder:** 2 flat faces and 1 curved surface, 2 edges, 0 vertices.\n**Cone:** 1 flat face and 1 curved surface, 1 edge, 1 vertex.',
        textFr: '**Sphère** (sphere)\u00a0: 1 surface courbe, 0 arête, 0 sommet.\n**Cylindre** (cylinder)\u00a0: 2 faces planes et 1 surface courbe, 2 arêtes, 0 sommet.\n**Cône** (cone)\u00a0: 1 face plane et 1 surface courbe, 1 arête, 1 sommet.',
        textHe: '**כדור** (sphere): 1 משטח מעוקל, 0 מקצועות, 0 קודקודים.\n**גליל** (cylinder): 2 פאות שטוחות ו־1 משטח מעוקל, 2 מקצועות, 0 קודקודים.\n**חרוט** (cone): 1 פאה שטוחה ו־1 משטח מעוקל, 1 מקצוע, 1 קודקוד.',
      },
      {
        tone: 'info',
        badge: false,
        text: 'An edge can be **curved**: where a flat face meets the curved surface.',
        textFr: 'Une arête peut être **courbe**\u00a0: là où une face plane touche la surface courbe.',
        textHe: 'מקצוע יכול להיות **מעוקל**: איפה שפאה שטוחה פוגשת את המשטח המעוקל.',
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════════════
  // VIEWS — top, front and side
  // ════════════════════════════════════════════════════════════════════════

  // 7. Top, Front, Side: draw it first
  {
    layout: 'showcase',
    accent: BLUE,
    icon: 'ScanEye',
    eyebrow: 'Whiteboards · draw it first',
    eyebrowFr: 'Ardoises · dessine d’abord',
    eyebrowHe: 'לוחות מחיקים · שרטטו קודם',
    title: 'Top, Front, Side',
    titleFr: 'Dessus, face, côté',
    titleHe: 'למעלה, מלפנים, מהצד',
    widget: TopFrontSide,
    caption: 'Before each press, **draw** the view on your whiteboard.',
    captionFr: 'Avant chaque clic, **dessine** la vue sur ton ardoise.',
    captionHe: 'לפני כל לחיצה, **שרטטו** את המבט על הלוח.',
  },

  // 8. Top, front and side view (write); name three shapes from their views
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'ScanEye',
    eyebrow: 'Key words · whiteboards',
    eyebrowFr: 'Mots clés · ardoises',
    eyebrowHe: 'מילות מפתח · לוחות מחיקים',
    title: 'Name It from Its Views',
    titleFr: 'Nomme-la d’après ses vues',
    titleHe: 'מה הצורה לפי המבטים?',
    ratio: 45,
    inlineSvg: DIAGRAMS.VIEWS_Q,
    notes: [
      {
        tone: 'write',
        text: '**Top view:** a flat drawing of a 3D shape, seen from above.\n**Front view:** seen from the front.\n**Side view:** seen from the side.',
        textFr: '**Vue de dessus** (top view)\u00a0: un dessin plat d’une forme en 3D, vue d’en haut.\n**Vue de face** (front view)\u00a0: vue de devant.\n**Vue de côté** (side view)\u00a0: vue du côté.',
        textHe: '**מבט מלמעלה** (top view): שרטוט שטוח של צורה תלת־ממדית, כפי שרואים מלמעלה.\n**מבט מלפנים** (front view): כפי שרואים מלפנים.\n**מבט מהצד** (side view): כפי שרואים מהצד.',
      },
    ],
    reveal: {
      prompt: 'Name shapes **A**, **B** and **C**.',
      promptFr: 'Nomme les formes **A**, **B** et **C**.',
      promptHe: 'כתבו את השם של הצורות **A**, **B** ו-**C**.',
      label: 'Answers',
      labelFr: 'Réponses',
      labelHe: 'תשובות',
      answer: '**A** cylinder\n**B** square-based pyramid\n**C** triangular prism',
      answerFr: '**A** cylindre (cylinder)\n**B** pyramide à base carrée (square-based pyramid)\n**C** prisme triangulaire (triangular prism)',
      answerHe: '**A** גליל (cylinder)\n**B** פירמידה מרובעת (square-based pyramid)\n**C** מנסרה משולשת (triangular prism)',
    },
  },

  // ════════════════════════════════════════════════════════════════════════
  // PRACTISE — the whole class, then Mr Bowen
  // ════════════════════════════════════════════════════════════════════════

  // 9. True or False? The whole class, standing
  {
    layout: 'showcase',
    accent: GREEN,
    icon: 'Trophy',
    eyebrow: 'A game · everyone stands',
    eyebrowFr: 'Un jeu · tout le monde debout',
    eyebrowHe: 'משחק · כולם עומדים',
    title: 'True or False?',
    titleFr: 'Vrai ou faux\u00a0?',
    titleHe: 'נכון או לא נכון?',
    widget: TrueOrFalse,
    caption: '**Arms up:** true. **Arms down:** false. The last ones standing win a prize ticket!',
    captionFr: '**Bras en haut\u00a0:** vrai. **Bras en bas\u00a0:** faux. Les derniers debout gagnent un ticket\u00a0!',
    captionHe: '**ידיים למעלה:** נכון. **ידיים למטה:** לא נכון. האחרונים שנשארים לעמוד זוכים בכרטיס פרס!',
  },

  // 10. Word problems: Mr Bowen's things (deadpan)
  {
    layout: 'split',
    accent: GREEN,
    icon: 'MessageSquare',
    eyebrow: 'Word problems · whiteboards',
    eyebrowFr: 'Problèmes · ardoises',
    eyebrowHe: 'בעיות מילוליות · לוחות מחיקים',
    title: 'Mr Bowen’s Shapes',
    titleFr: 'Les formes de M. Bowen',
    titleHe: 'הצורות של מר בואן',
    ratio: 55,
    inlineSvg: DIAGRAMS.RIDDLE,
    content: 'Name each 3D shape.\n\n**a** Mr Bowen’s tent: 2 triangle faces, 3 rectangle faces.\n**b** His party hat: 1 flat face, 1 curved surface, 1 vertex.\n**c** His cake: 2 flat faces, 1 curved surface, 2 edges.\n**d** His present for you: 6 square faces. He wraps it in paper. What shape is it now?',
    contentFr: 'Nomme chaque forme en 3D.\n\n**a** La tente de M. Bowen\u00a0: 2 faces triangles, 3 faces rectangles.\n**b** Son chapeau de fête\u00a0: 1 face plane, 1 surface courbe, 1 sommet.\n**c** Son gâteau\u00a0: 2 faces planes, 1 surface courbe, 2 arêtes.\n**d** Son cadeau pour toi\u00a0: 6 faces carrées. Il l’emballe. Quelle forme est-ce maintenant\u00a0?',
    contentHe: 'כתבו את השם של כל צורה תלת־ממדית.\n\n**a** האוהל של מר בואן: 2 פאות משולשות, 3 פאות מלבניות.\n**b** כובע המסיבה שלו: 1 פאה שטוחה, 1 משטח מעוקל, 1 קודקוד.\n**c** העוגה שלו: 2 פאות שטוחות, 1 משטח מעוקל, 2 מקצועות.\n**d** המתנה שלו בשבילכם: 6 פאות ריבועיות. הוא עוטף אותה בנייר. איזו צורה זאת עכשיו?',
    reveal: {
      label: 'Answers',
      labelFr: 'Réponses',
      labelHe: 'תשובות',
      answer: '**a** triangular prism, **b** cone\n**c** cylinder, **d** still a cube',
      answerFr: '**a** prisme triangulaire, **b** cône\n**c** cylindre, **d** toujours un cube',
      answerHe: '**a** מנסרה משולשת, **b** חרוט\n**c** גליל, **d** עדיין קובייה',
    },
  },

  // ── CLOSE ─────────────────────────────────────────────────────────────────
  // 11. Checklist: slide 2's goals, with the key words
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
    content: '> Check your notebook: **4 written panels**.',
    contentFr: '> Vérifie ton cahier\u00a0: **4 encadrés recopiés**.',
    contentHe: '> בדקו את המחברת: **4 מסגרות מועתקות**.',
    items: [
      { text: 'Count the **faces**, **edges** and **vertices** of a 3D shape.', textFr: 'Compter les **faces**, les **arêtes** et les **sommets** d’une forme en 3D.', textHe: 'לספור את ה**פאות**, ה**מקצועות** וה**קודקודים** של צורה תלת־ממדית.' },
      { text: 'Tell a **prism** from a **pyramid**, and name it.', textFr: 'Distinguer un **prisme** d’une **pyramide**, et le nommer.', textHe: 'להבדיל בין **מנסרה** ל**פירמידה**, ולתת לה שם.' },
      { text: 'Describe a **sphere**, a **cylinder** and a **cone**.', textFr: 'Décrire une **sphère**, un **cylindre** et un **cône**.', textHe: 'לתאר **כדור**, **גליל** ו**חרוט**.' },
      { text: 'Draw the **top**, **front** and **side views**.', textFr: 'Dessiner les vues de **dessus**, de **face** et de **côté**.', textHe: 'לשרטט מבט **מלמעלה**, **מלפנים** ו**מהצד**.' },
    ],
  },

  // 12. Exit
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
    subtitle: 'I have **1 square face** and **4 triangle faces**. What am I? How many **edges** and **vertices** do I have?',
    subtitleFr: 'J’ai **1 face carrée** et **4 faces triangles**. Qui suis-je\u00a0? Combien d’**arêtes** et de **sommets**\u00a0?',
    subtitleHe: 'יש לי **פאה ריבועית אחת** ו**4 פאות משולשות**. מה אני? כמה **מקצועות** ו**קודקודים** יש לי?',
    reveal: {
      label: 'Answer',
      labelFr: 'Réponse',
      labelHe: 'תשובה',
      answer: 'A **square-based pyramid**: **8** edges and **5** vertices.',
      answerFr: 'Une **pyramide à base carrée**\u00a0: **8** arêtes et **5** sommets.',
      answerHe: '**פירמידה מרובעת** (square-based pyramid): **8** מקצועות ו־**5** קודקודים.',
    },
  },
]
