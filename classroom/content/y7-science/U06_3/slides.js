// content/y7-science/U06_3/slides.js
// Year 7 Science · 6.3 Structure of the Earth. One 50-minute period, 24 slides.
// Source: Learner's Book pages 211–215.
//
// ENGLISH, FRENCH AND HEBREW: every string has an …Fr and an …He twin and no …Vn
// twin. Hebrew runs right to left; the widgets carry theirs through words.js.
// The one drawing (17) stays in English.
//
// ONE QUESTION: what is under your feet, and why does it move? The answer, in order,
// one idea a slide:
//   the Earth has layers: crust, mantle, core (3–8) · the land was once joined: three
//   clues, Wegener, and the map that moves (9–14) · the crust is broken into plates that
//   ride on hot, moving rock (15–19) · slowly, but for a very long time (19–20).
//
// Rebuilt 25 December 2026 to the standard of 6.1: photos and real films that fill the
// slide, few words, land cut from satellite pictures. Copy-down: 5 written panels
// (4, 6, 11, 13, 17) and 1 drawing (7).
//
// ANSWERS: an answer appears where the question is, in green, with the reason smaller under
// it. Green is the answer and nothing else; orange is the button to press next, always in one
// place, with Again in the corner. Pieces: src/components/Answers.jsx, U06_2/page.jsx.
//
// FILMS on 5, 15 and 24 come from YouTube, silent and replaying: they need the internet.
// Without it their photos stay and the questions still work.

import { DIAGRAMS } from './diagrams.js'
import { photo, photos } from '../U06_2/look.js'
import { Cover } from './cover.jsx'
import { Journey } from './journey.jsx'
import { MoltenRiver, LavaLake, IcelandCrack } from './films.jsx'
import { FixDrawing, CrustQuestions, BookQuestions } from './asks.jsx'
import { DoTheyFit } from './clues.jsx'
import { Swimmer, BelieveHim, WhichPlate, HowFar, Evidence } from './photos.jsx'
import { DriftMap } from './drift.jsx'
import { DriftingPlates } from './plates.jsx'
import { LandStory } from './story.jsx'
import { LayerGame } from './game.jsx'
import moltenPic from './images/molten-iron.jpg'
import ironPic from './images/iron-meteorite.jpg'
import rockPic from './images/ganh-da-dia.jpg'
import mantlePic from './images/mantle-rock.jpg'
import fossilPic from './images/mesosaurus.jpg'
import crackPic from './images/thingvellir.jpg'
import wegenerPic from './images/wegener.jpg'

const TEAL = '#0087a8'
const PURPLE = '#5c2483'
const ORANGE = '#c25e12'
const BLUE = '#1a5fa8'

export const slides = [
  // 1. Title and starter: the whole Earth, and a button that cuts it in half
  {
    // ['game'], not 'game': the full-page layout, with the clicker still working.
    layout: ['game'],
    title: 'Structure of the Earth',
    titleFr: 'La structure de la Terre',
    titleHe: 'המבנה של כדור הארץ',
    widget: Cover,
  },

  // 2. Today (the checklist on slide 23 ticks off the same three)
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
    text: 'Find out what is under your feet, and why it moves.',
    textFr: 'Découvrir ce qu’il y a sous tes pieds, et pourquoi ça bouge.',
    textHe: 'לגלות מה יש מתחת לרגליים, ולמה זה זז.',
    columns: [
      {
        heading: 'Go inside',
        headingFr: 'Aller dedans',
        headingHe: 'להיכנס פנימה',
        accent: ORANGE,
        icon: 'Layers',
        widget: photo({ src: moltenPic, alt: ['Something orange and very hot', 'Quelque chose d’orange et de très chaud', 'משהו כתום וחם מאוד'] }),
        caption: 'Name what is inside the Earth.',
        captionFr: 'Nommer ce qu’il y a dans la Terre.',
        captionHe: 'לתת שם למה שבתוך כדור הארץ.',
      },
      {
        heading: 'Find the clues',
        headingFr: 'Trouver les indices',
        headingHe: 'למצוא רמזים',
        accent: PURPLE,
        icon: 'Search',
        widget: photo({ src: fossilPic, at: '30% 50%', alt: ['A fossil in rock', 'Un fossile dans la roche', 'מאובן בסלע'] }),
        caption: 'Find out where the land was.',
        captionFr: 'Savoir où étaient les terres.',
        captionHe: 'לגלות איפה הייתה היבשה.',
      },
      {
        heading: 'Watch it move',
        headingFr: 'La voir bouger',
        headingHe: 'לראות איך היא זזה',
        accent: BLUE,
        icon: 'Repeat',
        widget: photo({ src: crackPic, at: '40% 60%', alt: ['A long crack in the ground', 'Une longue fissure dans le sol', 'סדק ארוך באדמה'] }),
        caption: 'Say why the land moves.',
        captionFr: 'Dire pourquoi la terre bouge.',
        captionHe: 'להגיד למה היבשה זזה.',
      },
    ],
  },

  // 3. Journey to the Centre: the deepest hole, then a true-scale slice of the Earth
  {
    layout: ['game'],
    title: 'Journey to the Centre',
    titleFr: 'Voyage au centre',
    titleHe: 'מסע אל המרכז',
    widget: Journey,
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
    ratio: 40,
    widget: photos([
      { src: rockPic, at: '50% 55%', label: ['crust: Gành Đá Đĩa, Phú Yên', 'la croûte : Gành Đá Đĩa, Phú Yên', 'קרום: גאן דה דיה, וייטנאם'] },
      { src: mantlePic, label: ['mantle: the green rock came up in a volcano', 'le manteau : la roche verte est sortie d’un volcan', 'מעטפת: הסלע הירוק עלה בהר געש'] },
    ], { columns: 1 }),
    notes: [
      {
        tone: 'write',
        text: '**Crust:** the thin outside layer of the Earth. It is solid rock.\n\n**Mantle:** the thick layer under it. It is very hot rock that can flow.',
        textFr: '**Croûte (crust) :** la fine couche du dehors. C’est de la roche solide.\n\n**Manteau (mantle) :** la couche épaisse en dessous. C’est de la roche très chaude qui peut couler.',
        textHe: '**קרום (crust):** השכבה הדקה החיצונית. סלע מוצק.\n\n**מעטפת (mantle):** השכבה העבה שמתחת. סלע חם מאוד שיכול לזרום.',
      },
      {
        tone: 'info',
        badge: false,
        text: 'Your book says **molten rock**. The mantle flows, but it is not a liquid like water.',
        textFr: 'Ton livre dit **molten rock** (roche en fusion). Le manteau coule, mais ce n’est pas un liquide comme l’eau.',
        textHe: 'בספר כתוב **molten rock** (סלע מותך). המעטפת זורמת, אבל היא לא נוזל כמו מים.',
      },
    ],
  },

  // 5. A strange river: a real river of lava. Molten = so hot that it is liquid
  {
    layout: ['game'],
    title: 'A Strange River',
    titleFr: 'Une drôle de rivière',
    titleHe: 'נהר מוזר',
    widget: MoltenRiver,
  },

  // 6. Core (write): molten iron, and an iron meteorite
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
    ratio: 40,
    widget: photos([
      { src: moltenPic, label: ['outer core: like this molten iron', 'noyau externe : comme ce fer en fusion', 'ליבה חיצונית: כמו הברזל המותך הזה'] },
      { src: ironPic, label: ['inner core: like this meteorite, iron and nickel', 'noyau interne : comme cette météorite, fer et nickel', 'ליבה פנימית: כמו המטאוריט הזה, ברזל וניקל'] },
    ], { columns: 1 }),
    notes: [
      {
        tone: 'write',
        text: '**Core:** the centre of the Earth. It is made of iron and nickel. The outer core is **molten** (hot and liquid). The inner core is solid.',
        textFr: '**Noyau (core) :** le centre de la Terre. Il est fait de fer et de nickel. Le noyau externe est **en fusion** (molten : chaud et liquide). Le noyau interne est solide.',
        textHe: '**ליבה (core):** מרכז כדור הארץ. היא עשויה מברזל ומניקל. הליבה החיצונית **מותכת** (molten: חמה ונוזלית). הליבה הפנימית מוצקה.',
      },
    ],
  },

  // 7. Back to the starter: fix your drawing (draw this)
  {
    layout: 'showcase',
    accent: ORANGE,
    icon: 'Pencil',
    eyebrow: 'Back to the starter · page 212',
    eyebrowFr: 'Retour au début · page 212',
    eyebrowHe: 'בחזרה לפתיחה · עמוד 212',
    title: 'Fix Your Drawing',
    titleFr: 'Corrige ton dessin',
    titleHe: 'תקנו את הציור',
    widget: FixDrawing,
    drawThis: true,
    caption: 'Say each name first. Then draw it: the crust is as **thin** as your pencil line!',
    captionFr: 'Dis chaque nom d’abord. Puis dessine : la croûte est aussi **fine** que ton trait de crayon !',
    captionHe: 'קודם אמרו כל שם. אחר כך ציירו: הקרום **דק** כמו הקו של העיפרון!',
  },

  // 8. The book's questions 1 to 4, in two steps: the centre of the Earth, then the pie of the crust
  {
    layout: 'showcase',
    accent: PURPLE,
    icon: 'HelpCircle',
    eyebrow: 'Whiteboards · questions 1 to 4, page 212',
    eyebrowFr: 'Ardoises · questions 1 à 4, page 212',
    eyebrowHe: 'לוחות מחיקים · שאלות 1 עד 4, עמוד 212',
    title: 'What Is It Made Of?',
    titleFr: 'De quoi est-ce fait ?',
    titleHe: 'ממה זה עשוי?',
    widget: CrustQuestions,
  },

  // 9. Do they fit? The shapes and the rocks
  {
    layout: ['game'],
    title: 'Do They Fit?',
    titleFr: 'S’emboîtent-ils ?',
    titleHe: 'האם הם מתאימים?',
    widget: DoTheyFit,
  },

  // 10. The swimmer: Mesosaurus, a vote, with a small globe whose sea closes
  {
    layout: ['game'],
    title: 'The Swimmer',
    titleFr: 'Le nageur',
    titleHe: 'השחיין',
    widget: Swimmer,
  },

  // 11. Continental drift (write): Wegener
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
    ratio: 40,
    widget: photo({
      src: wegenerPic,
      at: '50% 22%',
      alt: ['Alfred Wegener', 'Alfred Wegener', 'אלפרד וגנר'],
      label: ['Alfred Wegener, a German scientist, 1912', 'Alfred Wegener, scientifique allemand, 1912', 'אלפרד וגנר, מדען גרמני, 1912'],
    }),
    content: 'He saw the same clues.',
    contentFr: 'Il a vu les mêmes indices.',
    contentHe: 'הוא ראה את אותם רמזים.',
    notes: [
      {
        tone: 'write',
        text: '**Continental drift:** all the land was one large continent. It broke up, and the pieces moved apart very slowly.',
        textFr: '**Dérive des continents (continental drift) :** toutes les terres formaient un grand continent. Il s’est cassé, et les morceaux se sont écartés très lentement.',
        textHe: '**נדידת היבשות (continental drift):** כל היבשה הייתה יבשת אחת גדולה. היא נשברה, והחתיכות התרחקו לאט מאוד.',
      },
    ],
  },

  // 12. 225 million years: the map that moves, with Hội An on it
  {
    layout: ['game'],
    title: '225 Million Years',
    titleFr: '225 millions d’années',
    titleHe: '225 מיליון שנה',
    widget: DriftMap,
  },

  // 13. Wegener's evidence (write)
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
    widget: Evidence,
    notes: [
      {
        tone: 'write',
        text: '**Evidence** (clues) for continental drift:\n\n**1** The shapes of the continents fit together.\n\n**2** The rocks match.\n\n**3** The fossils match.',
        textFr: '**Preuves (evidence)**, ou indices, de la dérive des continents :\n\n**1** Les formes des continents s’emboîtent (fit).\n\n**2** Les roches sont les mêmes (match).\n\n**3** Les fossiles sont les mêmes.',
        textHe: '**ראיות (evidence)**, או רמזים, לנדידת היבשות:\n\n**1** צורות היבשות מתאימות (fit).\n\n**2** הסלעים זהים (match).\n\n**3** המאובנים זהים.',
      },
    ],
  },

  // 14. Vote: did they believe him?
  {
    layout: ['game'],
    title: 'Did They Believe Him?',
    titleFr: 'L’ont-ils cru ?',
    titleHe: 'האם האמינו לו?',
    widget: BelieveHim,
  },

  // 15. What moves the land? A real lava lake, its crust in moving pieces
  {
    layout: ['game'],
    title: 'What Moves the Land?',
    titleFr: 'Qu’est-ce qui fait bouger la terre ?',
    titleHe: 'מה מזיז את היבשה?',
    widget: LavaLake,
  },

  // 16. Foam on hot water: the book's Activity 6.3.1, what each part stands for, and what is different
  {
    layout: 'showcase',
    accent: ORANGE,
    icon: 'Flame',
    eyebrow: 'Say it first · activity, pages 214 and 215',
    eyebrowFr: 'Dis-le d’abord · activité, pages 214 et 215',
    eyebrowHe: 'אמרו קודם · פעילות, עמודים 214 ו-215',
    title: 'Foam on Hot Water',
    titleFr: 'De la mousse sur l’eau chaude',
    titleHe: 'קלקר על מים חמים',
    widget: DriftingPlates,
  },

  // 17. Tectonic plates and magma (write). 6.4 uses the same words: magma, molten rock under the ground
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
    ratio: 40,
    inlineSvg: DIAGRAMS.PLATES_CUT,
    notes: [
      {
        tone: 'write',
        text: '**Tectonic plates:** very large pieces of the crust. They move slowly on the hot rock of the mantle.\n\n**Magma:** molten rock under the ground.',
        textFr: '**Plaques tectoniques (tectonic plates) :** de très grands morceaux de croûte. Elles bougent lentement sur la roche chaude du manteau.\n\n**Magma :** de la roche en fusion sous le sol.',
        textHe: '**לוחות טקטוניים (tectonic plates):** חתיכות גדולות מאוד של הקרום. הם זזים לאט על הסלע החם של המעטפת.\n\n**מגמה (magma):** סלע מותך מתחת לאדמה.',
      },
    ],
  },

  // 18. Which plate are we on? (question 7)
  {
    layout: ['game'],
    title: 'Which Plate Are We On?',
    titleFr: 'Sur quelle plaque sommes-nous ?',
    titleHe: 'על איזה לוח אנחנו?',
    widget: WhichPlate,
  },

  // 19. What happens next? Mr Bowen watches Vietnam move, and the class reads his ruler
  {
    layout: 'showcase',
    accent: BLUE,
    icon: 'Sparkles',
    eyebrow: 'What happens next? · page 213',
    eyebrowFr: 'Que se passe-t-il ensuite ? · page 213',
    eyebrowHe: 'מה יקרה אחר כך? · עמוד 213',
    title: 'Mr Bowen Watches the Land',
    titleFr: 'M. Bowen regarde la terre',
    titleHe: 'מר בואן מסתכל על היבשה',
    widget: LandStory,
  },

  // 20. How far in your life? And in 100 million years?
  {
    layout: ['game'],
    title: 'How Far in Your Life?',
    titleFr: 'Quelle distance dans ta vie ?',
    titleHe: 'כמה רחוק בחיים שלכם?',
    widget: HowFar,
  },

  // 21. Crust, mantle or core? The standing game
  {
    layout: ['game'],
    title: 'Crust, Mantle or Core?',
    titleFr: 'Croûte, manteau ou noyau ?',
    titleHe: 'קרום, מעטפת או ליבה?',
    widget: LayerGame,
  },

  // 22. The book's questions 5, 6 and 8, each answer beside its own
  {
    layout: 'showcase',
    accent: PURPLE,
    icon: 'BookOpen',
    eyebrow: 'Your book · page 214',
    eyebrowFr: 'Ton livre · page 214',
    eyebrowHe: 'הספר שלכם · עמוד 214',
    title: 'Questions 5, 6 and 8',
    titleFr: 'Questions 5, 6 et 8',
    titleHe: 'שאלות 5, 6 ו-8',
    widget: BookQuestions,
  },

  // 23. Checklist: slide 2's goals, ticked off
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
    content: '> Check your notebook: **5 written panels** and **1 drawing**.',
    contentFr: '> Vérifie ton cahier : **5 encadrés recopiés** et **1 dessin**.',
    contentHe: '> בדקו את המחברת: **5 מסגרות מועתקות** ו**ציור אחד**.',
    items: [
      { text: '**Go inside:** name the **crust**, the **mantle**, the **outer core** and the **inner core**.', textFr: '**Aller dedans :** nommer la **croûte**, le **manteau**, le **noyau externe** et le **noyau interne**.', textHe: '**להיכנס פנימה:** לתת שם ל**קרום**, ל**מעטפת**, ל**ליבה החיצונית** ול**ליבה הפנימית**.' },
      { text: '**Find the clues:** give three pieces of evidence for **continental drift**.', textFr: '**Trouver les indices :** donner trois preuves de la **dérive des continents**.', textHe: '**למצוא רמזים:** לתת שלוש ראיות ל**נדידת היבשות**.' },
      { text: '**Watch it move:** say why **tectonic plates** move, and how fast.', textFr: '**La voir bouger :** dire pourquoi les **plaques tectoniques** bougent, et à quelle vitesse.', textHe: '**לראות איך היא זזה:** להגיד למה **לוחות טקטוניים** זזים, ובאיזו מהירות.' },
    ],
  },

  // 24. Exit: the crack that grows
  {
    layout: ['game'],
    title: 'The Crack That Grows',
    titleFr: 'La fissure qui grandit',
    titleHe: 'הסדק שגדל',
    widget: IcelandCrack,
  },
]
