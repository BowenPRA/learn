// content/y7-science/U06_3/slides.js
// Year 7 Science · 6.3 Structure of the Earth. One 50-minute period, the third topic
// of Unit 6 (Earth physics). Source: Learner's Book pages 211–215.
//
// ENGLISH, FRENCH AND HEBREW, like 5.4–6.2: every string has an …Fr and an …He
// twin and no …Vn twin. The diagrams stay in English.
//
// THE ARC (plan.js has the timings). Three goals in everyday words, the same three
// on the checklist:
//   Go inside       The starter: draw the Earth cut in half. Journey to the Centre (true
//                   scale). Crust and mantle. Core. Fix your drawing. The pie, Questions 1–4.
//   Find the clues  Three Clues. Continental drift. 225 Million Years, with Hội An on it.
//                   Wegener's evidence. Vote: did they believe him?
//   Watch it move   Drifting Plates. Tectonic plates. Which plate? Mr Bowen watches Vietnam
//                   move. A crack in Iceland. Crust, Mantle or Core? Questions 5, 6, 8. Exit.
//
// COPY-DOWN: 5 written panels — crust and mantle (4), core (5), continental drift (9),
// evidence (11), tectonic plates (14) — and 1 drawing (6).
//
// THE MANTLE. The book calls it molten. Nearly all of it is solid rock that flows very
// slowly; slide 4 gives both and plan.js tells the teacher what a test wants.

import { DIAGRAMS } from './diagrams.js'
import { Journey } from './journey.jsx'
import { ThreeClues } from './clues.jsx'
import { DriftMap } from './drift.jsx'
import { DriftingPlates } from './plates.jsx'
import { LandStory } from './story.jsx'
import { LayerGame } from './game.jsx'

const TEAL = '#0087a8'
const PURPLE = '#5c2483'
const ORANGE = '#c25e12'
const GREEN = '#4a8b23'
const BLUE = '#1a5fa8'

export const slides = [
  // ════════════════════════════════════════════════════════════════════════
  // GO INSIDE
  // ════════════════════════════════════════════════════════════════════════

  // 1. Hero + starter: draw the Earth cut in half (the book's Getting started)
  {
    layout: 'hero',
    color: GREEN,
    icon: 'Globe',
    brand: 'Year 7 Science',
    brandFr: 'Sciences 7e année',
    brandHe: 'מדעים · Year 7',
    eyebrow: '6.3 · Earth physics',
    eyebrowFr: '6.3 · Physique de la Terre',
    eyebrowHe: '6.3 · פיזיקה של כדור הארץ',
    title: 'Structure of the Earth',
    titleFr: 'La structure de la Terre',
    titleHe: 'המבנה של כדור הארץ',
    card: {
      icon: 'Pencil',
      badge: 'Starter · draw it',
      badgeFr: 'Pour commencer · dessine',
      badgeHe: 'משימת פתיחה · ציירו',
      text: 'You cut the Earth **in half**, like an orange. What is **inside**? Draw it and label it.',
      textFr: 'Tu coupes la Terre **en deux**, comme une orange. Qu’y a-t-il **dedans** ? Dessine et écris les noms.',
      textHe: 'אתם חותכים את כדור הארץ **לשניים**, כמו תפוז. מה יש **בפנים**? ציירו וכתבו שמות.',
    },
  },

  // 2. The goals (the checklist on slide 20 ticks off the same three)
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
    text: 'Find out what is **under your feet**, and why it **moves**.',
    textFr: 'Découvrir ce qu’il y a **sous tes pieds**, et pourquoi ça **bouge**.',
    textHe: 'לגלות מה יש **מתחת לרגליים**, ולמה זה **זז**.',
    columns: [
      { heading: 'Go inside', headingFr: 'Aller dedans', headingHe: 'להיכנס פנימה', accent: ORANGE, icon: 'Layers', inlineSvg: DIAGRAMS.PIC_IN, caption: 'Name what is inside the Earth.', captionFr: 'Nommer ce qu’il y a dans la Terre.', captionHe: 'לתת שם למה שבתוך כדור הארץ.' },
      { heading: 'Find the clues', headingFr: 'Trouver les indices', headingHe: 'למצוא רמזים', accent: PURPLE, icon: 'Search', inlineSvg: DIAGRAMS.PIC_CLUES, caption: 'Find out where the land was.', captionFr: 'Savoir où étaient les terres.', captionHe: 'לגלות איפה הייתה היבשה.' },
      { heading: 'Watch it move', headingFr: 'La voir bouger', headingHe: 'לראות איך היא זזה', accent: BLUE, icon: 'Repeat', inlineSvg: DIAGRAMS.PIC_MOVE, caption: 'Say why the land moves.', captionFr: 'Dire pourquoi les terres bougent.', captionHe: 'להגיד למה היבשה זזה.' },
    ],
  },

  // 3. Journey to the Centre, at true scale
  {
    layout: 'showcase',
    accent: ORANGE,
    icon: 'Layers',
    eyebrow: 'Say it first · true scale',
    eyebrowFr: 'Dis-le d’abord · à l’échelle',
    eyebrowHe: 'אמרו קודם · בקנה מידה אמיתי',
    title: 'Journey to the Centre',
    titleFr: 'Voyage au centre',
    titleHe: 'מסע אל המרכז',
    widget: Journey,
    caption: 'Before each press, say **solid** or **liquid**.',
    captionFr: 'Avant chaque clic, dis **solide** ou **liquide**.',
    captionHe: 'לפני כל לחיצה, אמרו **מוצק** או **נוזל**.',
  },

  // 4. Crust and mantle (write)
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Layers',
    eyebrow: 'Key words · page 212',
    eyebrowFr: 'Mots clés · page 212',
    eyebrowHe: 'מילות מפתח · עמוד 212',
    title: 'Crust and Mantle',
    titleFr: 'La croûte et le manteau (crust, mantle)',
    titleHe: 'קרום ומעטפת (crust, mantle)',
    ratio: 42,
    inlineSvg: DIAGRAMS.CRUST_MANTLE,
    notes: [
      {
        tone: 'write',
        text: '**Crust:** the thin outside layer of the Earth. It is solid rock. **Mantle:** the thick layer under it. It is very hot rock that can flow.',
        textFr: '**Croûte (crust) :** la fine couche du dehors. C’est de la roche solide. **Manteau (mantle) :** la couche épaisse en dessous. C’est de la roche très chaude qui peut couler.',
        textHe: '**קרום (crust):** השכבה הדקה החיצונית. סלע מוצק. **מעטפת (mantle):** השכבה העבה שמתחת. סלע חם מאוד שיכול לזרום.',
      },
      {
        tone: 'info',
        badge: false,
        text: 'Your book says the mantle is **molten** (hot and liquid). Most of it is solid rock that flows very, very slowly.',
        textFr: 'Ton livre dit que le manteau est **en fusion** (molten : chaud et liquide). En fait, presque tout est solide et coule très, très lentement.',
        textHe: 'בספר כתוב שהמעטפת **מותכת** (molten: חמה ונוזלית). בעצם רובה סלע מוצק שזורם לאט מאוד.',
      },
    ],
  },

  // 5. Core (write): iron and nickel, with a meteorite
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Target',
    eyebrow: 'Key words · page 212',
    eyebrowFr: 'Mots clés · page 212',
    eyebrowHe: 'מילות מפתח · עמוד 212',
    title: 'Core',
    titleFr: 'Le noyau (core)',
    titleHe: 'ליבה (core)',
    ratio: 42,
    inlineSvg: DIAGRAMS.CORE,
    content: 'Nobody has ever seen the core. This **meteorite** is made of the same metals.',
    contentFr: 'Personne n’a jamais vu le noyau. Cette **météorite** est faite des mêmes métaux.',
    contentHe: 'אף אחד לא ראה את הליבה. ה**מטאוריט** הזה עשוי מאותן מתכות.',
    notes: [
      {
        tone: 'write',
        text: '**Core:** the centre of the Earth. It is iron and nickel. The outer core is **molten** (hot and liquid). The inner core is solid.',
        textFr: '**Noyau (core) :** le centre de la Terre, en fer et en nickel. Le noyau externe est **en fusion** (molten). Le noyau interne est solide.',
        textHe: '**ליבה (core):** מרכז כדור הארץ. ברזל וניקל. הליבה החיצונית **מותכת** (molten: חמה ונוזלית). הליבה הפנימית מוצקה.',
      },
    ],
  },

  // 6. Back to the starter: fix your drawing (draw this)
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'Pencil',
    eyebrow: 'Back to the starter · page 212',
    eyebrowFr: 'Retour au début · page 212',
    eyebrowHe: 'בחזרה לפתיחה · עמוד 212',
    title: 'Fix Your Drawing',
    titleFr: 'Corrige ton dessin',
    titleHe: 'תקנו את הציור',
    ratio: 36,
    inlineSvg: DIAGRAMS.EARTH_CUT,
    drawThis: true,
    content: 'Draw the cut Earth. Colour the **4 parts** and write the labels.\n\nMake the crust as **thin** as you can!',
    contentFr: 'Dessine la Terre coupée. Colorie les **4 parties** et écris les noms.\n\nFais la croûte la plus **fine** possible !',
    contentHe: 'ציירו את כדור הארץ החתוך. צבעו את **4 החלקים** וכתבו שמות.\n\nעשו את הקרום **דק** ככל האפשר!',
  },

  // 7. The pie of the crust; the book's Questions 1–4
  {
    layout: 'split',
    accent: PURPLE,
    icon: 'HelpCircle',
    eyebrow: 'Whiteboards · questions 1 to 4, page 212',
    eyebrowFr: 'Ardoises · questions 1 à 4, page 212',
    eyebrowHe: 'לוחות מחיקים · שאלות 1 עד 4, עמוד 212',
    title: 'What Is It Made Of?',
    titleFr: 'De quoi est-ce fait ?',
    titleHe: 'ממה זה עשוי?',
    ratio: 45,
    inlineSvg: DIAGRAMS.PIE,
    content: 'The pie shows the **crust**.\n\n**1** What is the centre of the Earth called?\n**2** Which two metals is it made of?\n**3** Which **non-metal** is there most of in the crust?\n**4** Which **metal** is there most of in the crust?',
    contentFr: 'Le graphique montre la **croûte**.\n\n**1** Comment s’appelle le centre de la Terre ?\n**2** De quels deux métaux est-il fait ?\n**3** Quel **non-métal** est le plus présent dans la croûte ?\n**4** Quel **métal** est le plus présent dans la croûte ?',
    contentHe: 'העוגה מראה את **הקרום**.\n\n**1** איך קוראים למרכז כדור הארץ?\n**2** מאילו שתי מתכות הוא עשוי?\n**3** איזו **אל-מתכת** היא הנפוצה ביותר בקרום?\n**4** איזו **מתכת** היא הנפוצה ביותר בקרום?',
    reveal: {
      label: 'Answers',
      labelFr: 'Réponses',
      labelHe: 'תשובות',
      answer: '**1** The core. **2** Iron and nickel. **3** Oxygen. **4** Aluminium.',
      answerFr: '**1** Le noyau. **2** Le fer et le nickel. **3** L’oxygène. **4** L’aluminium.',
      answerHe: '**1** הליבה. **2** ברזל וניקל. **3** חמצן. **4** אלומיניום.',
    },
  },

  // ════════════════════════════════════════════════════════════════════════
  // FIND THE CLUES
  // ════════════════════════════════════════════════════════════════════════

  // 8. Three Clues: the class are detectives
  {
    layout: 'showcase',
    accent: PURPLE,
    icon: 'Search',
    eyebrow: 'You are the detectives · page 213',
    eyebrowFr: 'Tu es le détective · page 213',
    eyebrowHe: 'אתם הבלשים · עמוד 213',
    title: 'Three Clues',
    titleFr: 'Trois indices',
    titleHe: 'שלושה רמזים',
    widget: ThreeClues,
    caption: 'Before each press, say **what you think** we will find.',
    captionFr: 'Avant chaque clic, dis **ce que tu penses** trouver.',
    captionHe: 'לפני כל לחיצה, אמרו **מה לדעתכם** נמצא.',
  },

  // 9. Continental drift (write): Wegener
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Globe',
    eyebrow: 'Key word · page 212',
    eyebrowFr: 'Mot clé · page 212',
    eyebrowHe: 'מילת מפתח · עמוד 212',
    title: 'Continental Drift',
    titleFr: 'La dérive des continents (continental drift)',
    titleHe: 'נדידת היבשות (continental drift)',
    ratio: 42,
    inlineSvg: DIAGRAMS.WEGENER,
    content: 'A German scientist saw the same clues.',
    contentFr: 'Un scientifique allemand a vu les mêmes indices.',
    contentHe: 'מדען גרמני ראה את אותם רמזים.',
    notes: [
      {
        tone: 'write',
        text: '**Continental drift:** all the land was one large continent. It broke up, and the pieces moved apart very slowly.',
        textFr: '**Dérive des continents (continental drift) :** toutes les terres formaient un grand continent. Il s’est cassé, et les morceaux se sont écartés très lentement.',
        textHe: '**נדידת היבשות (continental drift):** כל היבשה הייתה יבשת אחת גדולה. היא נשברה, והחתיכות התרחקו לאט מאוד.',
      },
    ],
  },

  // 10. 225 Million Years: the map that moves
  {
    layout: 'showcase',
    accent: BLUE,
    icon: 'Globe',
    eyebrow: 'Predict · page 213',
    eyebrowFr: 'Prédis · page 213',
    eyebrowHe: 'נחשו · עמוד 213',
    title: '225 Million Years',
    titleFr: '225 millions d’années',
    titleHe: '225 מיליון שנה',
    widget: DriftMap,
    caption: 'Before each press, **show with your hands** where the land will go.',
    captionFr: 'Avant chaque clic, **montre avec tes mains** où vont les terres.',
    captionHe: 'לפני כל לחיצה, **הראו עם הידיים** לאן היבשה תזוז.',
  },

  // 11. Wegener's evidence (write)
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Search',
    eyebrow: 'Copy this · page 213',
    eyebrowFr: 'À recopier · page 213',
    eyebrowHe: 'להעתיק · עמוד 213',
    title: 'Wegener’s Evidence',
    titleFr: 'Les preuves de Wegener (evidence)',
    titleHe: 'הראיות של וגנר (evidence)',
    ratio: 40,
    inlineSvg: DIAGRAMS.EVIDENCE,
    notes: [
      {
        tone: 'write',
        text: 'Evidence for continental drift: **1** the shapes of the continents fit together, **2** the rocks match, **3** the fossils match.',
        textFr: 'Preuves de la dérive des continents : **1** les formes s’emboîtent (fit), **2** les roches sont les mêmes (match), **3** les fossiles sont les mêmes.',
        textHe: 'ראיות לנדידת היבשות: **1** צורות היבשות מתאימות (fit), **2** הסלעים זהים (match), **3** המאובנים זהים.',
      },
    ],
  },

  // 12. Vote: did they believe him?
  {
    layout: 'compare',
    accent: PURPLE,
    icon: 'Hand',
    vote: true,
    eyebrow: 'Vote with one hand',
    eyebrowFr: 'Vote avec une main',
    eyebrowHe: 'הצביעו ביד אחת',
    title: 'Did They Believe Him?',
    titleFr: 'L’ont-ils cru ?',
    titleHe: 'האם האמינו לו?',
    text: 'In 1912, did most scientists **believe** Wegener?',
    textFr: 'En 1912, la plupart des scientifiques ont-ils **cru** Wegener ?',
    textHe: 'בשנת 1912, האם רוב המדענים **האמינו** לווגנר?',
    columns: [
      { heading: 'A · left hand up', headingFr: 'A · main gauche levée', headingHe: 'A · יד שמאל למעלה', accent: BLUE, icon: 'Hand', inlineSvg: DIAGRAMS.ANS_YES },
      { heading: 'B · right hand up', headingFr: 'B · main droite levée', headingHe: 'B · יד ימין למעלה', accent: ORANGE, icon: 'Hand', inlineSvg: DIAGRAMS.ANS_NO },
    ],
  },

  // ════════════════════════════════════════════════════════════════════════
  // WATCH IT MOVE
  // ════════════════════════════════════════════════════════════════════════

  // 13. Drifting Plates: the book's Activity 6.3.1, and what it is a model of
  {
    layout: 'showcase',
    accent: ORANGE,
    icon: 'Flame',
    eyebrow: 'Answer: B · activity, pages 214 and 215',
    eyebrowFr: 'Réponse : B · activité, pages 214 et 215',
    eyebrowHe: 'תשובה: B · פעילות, עמודים 214 ו-215',
    title: 'Drifting Plates',
    titleFr: 'Des plaques à la dérive',
    titleHe: 'לוחות נודדים',
    widget: DriftingPlates,
    caption: 'No! Wegener could not say **how** the land moves. This model shows how.',
    captionFr: 'Non ! Wegener ne savait pas dire **comment** les terres bougent. Ce modèle le montre.',
    captionHe: 'לא! וגנר לא ידע להסביר **איך** היבשה זזה. המודל הזה מראה איך.',
  },

  // 14. Tectonic plates (write)
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Layers',
    eyebrow: 'Key words · page 213',
    eyebrowFr: 'Mots clés · page 213',
    eyebrowHe: 'מילות מפתח · עמוד 213',
    title: 'Tectonic Plates',
    titleFr: 'Les plaques tectoniques (tectonic plates)',
    titleHe: 'לוחות טקטוניים (tectonic plates)',
    ratio: 42,
    inlineSvg: DIAGRAMS.PLATES_CUT,
    notes: [
      {
        tone: 'write',
        text: '**Tectonic plates:** very large pieces of the crust. They move slowly on the hot rock under them. Hot, liquid rock under the crust is called **magma**.',
        textFr: '**Plaques tectoniques (tectonic plates) :** de très grands morceaux de croûte. Elles bougent lentement sur la roche chaude. La roche chaude et liquide sous la croûte s’appelle le **magma**.',
        textHe: '**לוחות טקטוניים (tectonic plates):** חתיכות גדולות מאוד של הקרום. הם זזים לאט על הסלע החם שמתחתם. סלע חם ונוזלי מתחת לקרום נקרא **מגמה** (magma).',
      },
    ],
  },

  // 15. Which plate do you live on? (Question 7)
  {
    layout: 'split',
    accent: PURPLE,
    icon: 'HelpCircle',
    eyebrow: 'Whiteboards · question 7, page 214',
    eyebrowFr: 'Ardoises · question 7, page 214',
    eyebrowHe: 'לוחות מחיקים · שאלה 7, עמוד 214',
    title: 'Which Plate Are We On?',
    titleFr: 'Sur quelle plaque sommes-nous ?',
    titleHe: 'על איזה לוח אנחנו?',
    ratio: 34,
    inlineSvg: DIAGRAMS.PLATE_MAP,
    content: 'Find **Vietnam** on the map. Then find the plate’s **name** on page 214.',
    contentFr: 'Trouve le **Vietnam** sur la carte. Puis trouve le **nom** de la plaque, page 214.',
    contentHe: 'מצאו את **וייטנאם** במפה. אחר כך מצאו את **שם** הלוח בעמוד 214.',
    reveal: {
      label: 'Answer',
      labelFr: 'Réponse',
      labelHe: 'תשובה',
      answer: 'The **Eurasian** plate: the same plate as China and France.',
      answerFr: 'La plaque **eurasienne** (Eurasian) : la même que la Chine et la France.',
      answerHe: 'הלוח **האירואסייתי** (Eurasian): אותו לוח של סין וצרפת.',
    },
  },

  // 16. What happens next? Mr Bowen watches Vietnam move
  {
    layout: 'showcase',
    accent: BLUE,
    icon: 'Sparkles',
    eyebrow: 'What happens next?',
    eyebrowFr: 'Que se passe-t-il ensuite ?',
    eyebrowHe: 'מה יקרה אחר כך?',
    title: 'Mr Bowen Watches the Land',
    titleFr: 'M. Bowen regarde la terre bouger',
    titleHe: 'מר בואן מסתכל על היבשה',
    widget: LandStory,
    caption: 'Before each press, **predict** what happens.',
    captionFr: 'Avant chaque clic, **prédis** la suite.',
    captionHe: 'לפני כל לחיצה, **נחשו** מה יקרה.',
  },

  // 17. How far in your life? A crack in Iceland
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'Ruler',
    eyebrow: 'Whiteboards · page 213',
    eyebrowFr: 'Ardoises · page 213',
    eyebrowHe: 'לוחות מחיקים · עמוד 213',
    title: 'How Far in Your Life?',
    titleFr: 'De combien dans ta vie ?',
    titleHe: 'כמה במשך החיים שלכם?',
    ratio: 36,
    inlineSvg: DIAGRAMS.THINGVELLIR,
    content: 'Plates move about **4 cm** each year. How far does a plate move in **12 years**?',
    contentFr: 'Les plaques bougent d’environ **4 cm** par an. De combien bouge une plaque en **12 ans** ?',
    contentHe: 'לוחות זזים בערך **4 ס"מ** בשנה. כמה זז לוח במשך **12 שנים**?',
    reveal: {
      label: 'Answer',
      labelFr: 'Réponse',
      labelHe: 'תשובה',
      answer: '4 × 12 = **48 cm**: less than one big **step**.',
      answerFr: '4 × 12 = **48 cm** : moins d’un grand **pas**.',
      answerHe: 'התשובה היא **48 ס"מ** (4 כפול 12): פחות מ**צעד** גדול אחד.',
    },
  },

  // 18. Crust, Mantle or Core? the whole class standing
  {
    layout: 'showcase',
    accent: GREEN,
    icon: 'Trophy',
    eyebrow: 'A game · everyone stands',
    eyebrowFr: 'Un jeu · tout le monde debout',
    eyebrowHe: 'משחק · כולם עומדים',
    title: 'Crust, Mantle or Core?',
    titleFr: 'Croûte, manteau ou noyau ?',
    titleHe: 'קרום, מעטפת או ליבה?',
    widget: LayerGame,
    caption: 'You are the Earth! The last ones standing win a **prize ticket**!',
    captionFr: 'Tu es la Terre ! Les derniers debout gagnent un **ticket** !',
    captionHe: 'אתם כדור הארץ! מי שנשאר עומד אחרון זוכה ב**כרטיס פרס**!',
  },

  // ════════════════════════════════════════════════════════════════════════
  // CLOSE
  // ════════════════════════════════════════════════════════════════════════

  // 19. The book's Questions 5, 6 and 8
  {
    layout: 'callout',
    accent: PURPLE,
    icon: 'BookOpen',
    eyebrow: 'Your book · page 214',
    eyebrowFr: 'Ton livre · page 214',
    eyebrowHe: 'הספר שלכם · עמוד 214',
    title: 'Questions 5, 6 and 8',
    titleFr: 'Questions 5, 6 et 8',
    titleHe: 'שאלות 5, 6 ו-8',
    content: '**5** Write **three** things.\n**6** Start with: “Because Wegener could not explain…”\n**8** Use the words **heat** and **mantle**.',
    contentFr: '**5** Écris **trois** choses.\n**6** Commence par : Because Wegener could not explain…\n**8** Utilise les mots **chaleur** (heat) et **manteau** (mantle).',
    contentHe: '**5** כתבו **שלושה** דברים.\n**6** התחילו כך: Because Wegener could not explain…\n**8** השתמשו במילים **חום** (heat) ו**מעטפת** (mantle).',
    reveal: {
      label: 'Answers',
      labelFr: 'Réponses',
      labelHe: 'תשובות',
      answer: '**5** The shapes fit, the rocks match and the fossils match. **6** Because he could not explain **how** the land moves. **8** Heat from the core makes the hot rock of the mantle move, and the plates move on it.',
      answerFr: '**5** Les formes s’emboîtent, les roches et les fossiles sont les mêmes. **6** Il ne savait pas expliquer **comment** les terres bougent. **8** La chaleur du noyau fait bouger la roche chaude du manteau, et les plaques bougent dessus.',
      answerHe: 'שאלה **5**: הצורות מתאימות, הסלעים זהים והמאובנים זהים. שאלה **6**: הוא לא ידע להסביר **איך** היבשה זזה. שאלה **8**: החום מהליבה מזיז את הסלע החם של המעטפת, והלוחות זזים עליו.',
    },
  },

  // 20. Checklist: slide 2's goals, ticked off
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
      { text: 'Name the **crust**, the **mantle**, the **outer core** and the **inner core**.', textFr: 'Nommer la **croûte**, le **manteau**, le **noyau externe** et le **noyau interne**.', textHe: 'לתת שם ל**קרום**, ל**מעטפת**, ל**ליבה החיצונית** ול**ליבה הפנימית**.' },
      { text: 'Give three pieces of evidence for **continental drift**.', textFr: 'Donner trois preuves de la **dérive des continents**.', textHe: 'לתת שלוש ראיות ל**נדידת היבשות**.' },
      { text: 'Explain why **tectonic plates** move.', textFr: 'Expliquer pourquoi les **plaques tectoniques** bougent.', textHe: 'להסביר למה **לוחות טקטוניים** זזים.' },
    ],
  },

  // 21. Exit: the same plant in India and Antarctica
  {
    layout: 'hero',
    color: GREEN,
    icon: 'Leaf',
    eyebrow: 'Exit question',
    eyebrowFr: 'Question de sortie',
    eyebrowHe: 'שאלת יציאה',
    title: 'The Same Leaf',
    titleFr: 'La même feuille',
    titleHe: 'אותו עלה',
    subtitle: 'Fossils of the **same plant** are in hot **India** and in icy **Antarctica**. How can that be?',
    subtitleFr: 'Des fossiles de la **même plante** sont en **Inde** et en **Antarctique**. Comment est-ce possible ?',
    subtitleHe: 'מאובנים של **אותו צמח** נמצאים ב**הודו** החמה וב**אנטארקטיקה** הקפואה. איך זה יכול להיות?',
    reveal: {
      label: 'Answer',
      labelFr: 'Réponse',
      labelHe: 'תשובה',
      answer: 'The plant grew when they were **one continent**. Then the plates moved them apart: **continental drift**.',
      answerFr: 'La plante a poussé quand c’était **un seul continent**. Puis les plaques les ont écartés : **dérive des continents**.',
      answerHe: 'הצמח גדל כשהן היו **יבשת אחת**. אחר כך הלוחות הרחיקו אותן: **נדידת היבשות**.',
    },
  },
]
