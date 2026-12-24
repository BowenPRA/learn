// content/y7-science/U06_2/slides.js
// Year 7 Science · 6.2 Reflections of sound. One 50-minute period, 23 slides.
// Source: Learner's Book pages 202–207.
//
// ENGLISH, FRENCH AND HEBREW: every string has an …Fr and an …He twin and no …Vn
// twin. Hebrew runs right to left; the widgets carry theirs through words.js.
// The two drawings stay in English.
//
// ONE QUESTION: why do you hear yourself again in a cave? The answer, in order, one
// idea a slide:
//   sound bounces off a surface, like a ball (3–5) · the bounce is an echo (6) ·
//   large, smooth, flat surfaces bounce it best (7–9) · an echo goes there and back,
//   so its time tells you how far: canyons, bats, boats, babies (10–17) · echoes can
//   be unwanted, and soft surfaces stop them (18–20). No story holds it together.
//
// Built 24 December 2026 on the look of 3.4 Tides and the new 6.1: a photo or a film
// that fills the slide, few words, real sounds. Out is blue and thin, back is orange
// and wide, everywhere. Copy-down: 5 written panels (5, 6, 9, 11, 19) and 1 drawing (15).
//
// SOUND: plug in the classroom speakers. The flute note on 1 and the sonar ping on 16
// are real recordings in images/. The films on 3, 7, 13 and 18 play with their own
// sound, from YouTube: they need the internet. No sound is made by the computer.

import { DIAGRAMS } from './diagrams.js'
import { photo, photos } from './look.js'
import { Cover } from './cover.jsx'
import { WhoIsAnswering, HearTheBat } from './watch.jsx'
import { LikeABall } from './bounce.jsx'
import { OnePop, OneSax } from './rooms.jsx'
import { NearFar } from './race.jsx'
import { FindTheMoth } from './moth.jsx'
import { HowDeep } from './sea.jsx'
import { BestEcho, CanyonWall, Pictures, TwoMoths } from './photos.jsx'
import { EchoOrNot } from './game.jsx'
import canyonPic from './images/canyon.jpg'
import batPic from './images/bat.jpg'
import foamPic from './images/foam.jpg'
import ninhBinhPic from './images/ninh-binh.jpg'
import cavePersonPic from './images/cave-person.jpg'
import glassPic from './images/glass.jpg'
import tilesPic from './images/tiles.jpg'
import metalPic from './images/metal.jpg'
import concretePic from './images/concrete.jpg'
import operaPic from './images/opera.jpg'

const TEAL = '#0087a8'
const PURPLE = '#5c2483'
const ORANGE = '#c25e12'
const BLUE = '#1a5fa8'

export const slides = [
  // 1. Title and starter: Sơn Đoòng, and one real flute note ringing in a cave
  {
    // ['game'], not 'game': the full-page layout, with the clicker still working.
    layout: ['game'],
    title: 'Reflections of Sound',
    titleFr: 'Les réflexions du son',
    titleHe: 'החזרות של קול',
    widget: Cover,
  },

  // 2. Today (the checklist on slide 22 ticks off the same three)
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
    text: 'Find out why you hear yourself again in a cave.',
    textFr: 'Découvrir pourquoi tu t’entends encore dans une grotte.',
    textHe: 'לגלות למה שומעים את עצמנו שוב במערה.',
    columns: [
      {
        heading: 'Hear it',
        headingFr: 'L’entendre',
        headingHe: 'לשמוע',
        accent: BLUE,
        icon: 'Waves',
        widget: photo({ src: canyonPic, at: '62% 70%', alt: ['A canyon', 'Un canyon', 'קניון'] }),
        caption: 'Hear a sound come back.',
        captionFr: 'Entendre un son revenir.',
        captionHe: 'לשמוע צליל שחוזר.',
      },
      {
        heading: 'Use it',
        headingFr: 'L’utiliser',
        headingHe: 'להשתמש',
        accent: ORANGE,
        icon: 'Search',
        widget: photo({ src: batPic, at: '50% 20%', alt: ['A bat flying at night', 'Une chauve-souris qui vole la nuit', 'עטלף עף בלילה'] }),
        caption: 'Find things in the dark.',
        captionFr: 'Trouver des choses dans le noir.',
        captionHe: 'למצוא דברים בחושך.',
      },
      {
        heading: 'Stop it',
        headingFr: 'L’arrêter',
        headingHe: 'לעצור',
        accent: PURPLE,
        icon: 'Hand',
        widget: photo({ src: foamPic, alt: ['Soft grey foam', 'De la mousse grise', 'ספוג אפור רך'] }),
        caption: 'Stop a sound coming back.',
        captionFr: 'Empêcher un son de revenir.',
        captionHe: 'למנוע מצליל לחזור.',
      },
    ],
  },

  // 3. Who is answering? A trumpet and a canyon, a real film with its own sound
  {
    layout: ['game'],
    title: 'Who Is Answering?',
    titleFr: 'Qui répond ?',
    titleHe: 'מי עונה?',
    widget: WhoIsAnswering,
  },

  // 4. Like a ball: a ball and a sound at one wall (page 203)
  {
    layout: 'showcase',
    accent: BLUE,
    icon: 'Repeat',
    eyebrow: 'Say it first · page 203',
    eyebrowFr: 'Dis-le d’abord · page 203',
    eyebrowHe: 'אמרו קודם · עמוד 203',
    title: 'Like a Ball',
    titleFr: 'Comme une balle',
    titleHe: 'כמו כדור',
    widget: LikeABall,
  },

  // 5. Reflected (write): Ninh Bình in the water
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Repeat',
    eyebrow: 'Key word · page 203',
    eyebrowFr: 'Mot clé · page 203',
    eyebrowHe: 'מילת מפתח · עמוד 203',
    title: 'Reflected',
    titleFr: 'Réfléchi (reflected)',
    titleHe: 'מוחזר (reflected)',
    ratio: 40,
    widget: photo({
      src: ninhBinhPic,
      alt: ['Hills and clouds reflected in still water', 'Des collines et des nuages réfléchis dans l’eau', 'גבעות ועננים משתקפים במים'],
      label: ['Ninh Bình: the water reflects the light', 'Ninh Bình : l’eau réfléchit la lumière', 'נין בין: המים מחזירים את האור'],
    }),
    notes: [
      {
        tone: 'write',
        text: '**Reflected:** a wave is reflected when it hits a surface and comes back.',
        textFr: '**Réfléchi (reflected) :** une onde est réfléchie quand elle touche une surface et revient.',
        textHe: '**מוחזר (reflected):** גל מוחזר כשהוא פוגע במשטח וחוזר.',
      },
      {
        tone: 'info',
        badge: false,
        text: 'All waves have this **property**: light, water and sound.',
        textFr: 'Toutes les ondes ont cette **propriété** (property) : la lumière, l’eau et le son.',
        textHe: 'לכל הגלים יש **תכונה** (property) זו: אור, מים וקול.',
      },
    ],
  },

  // 6. Echo (write), and back to the starter: a person in Sơn Đoòng
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Waves',
    eyebrow: 'Key word · page 203 · back to the starter',
    eyebrowFr: 'Mot clé · page 203 · retour au début',
    eyebrowHe: 'מילת מפתח · עמוד 203 · חזרה לפתיחה',
    title: 'Echo',
    titleFr: 'L’écho (echo)',
    titleHe: 'הד (echo)',
    ratio: 40,
    widget: photo({
      src: cavePersonPic,
      at: '58% 60%',
      alt: ['A tiny person on a rock in a huge cave', 'Une personne minuscule sur un rocher dans une grotte immense', 'אדם קטנטן על סלע במערה ענקית'],
      label: ['Sơn Đoòng, Vietnam. Can you see the person?', 'Sơn Đoòng, Vietnam. Vois-tu la personne ?', 'סון דונג, וייטנאם. רואים את האדם?'],
    }),
    notes: [
      {
        tone: 'write',
        text: '**Echo:** the reflection of a sound wave.',
        textFr: '**Écho (echo) :** la réflexion d’une onde sonore.',
        textHe: '**הד (echo):** ההחזרה של גל קול.',
      },
    ],
    reveal: {
      prompt: 'You shout in a cave. Why do you hear your voice again?',
      promptFr: 'Tu cries dans une grotte. Pourquoi entends-tu encore ta voix ?',
      promptHe: 'צעקתם במערה. למה אתם שומעים שוב את הקול שלכם?',
      label: 'Answer',
      labelFr: 'Réponse',
      labelHe: 'תשובה',
      answer: 'The sound of your voice is **reflected** from the rock. You hear the **echo**.',
      answerFr: 'Le son de ta voix est **réfléchi** par la roche. Tu entends l’**écho**.',
      answerHe: 'הקול שלכם **מוחזר** מהסלע. אתם שומעים את **ההד**.',
    },
  },

  // 7. One pop, two rooms: a real film, and how loud it is
  {
    layout: 'showcase',
    accent: ORANGE,
    icon: 'Waves',
    eyebrow: 'Real film · speakers on',
    eyebrowFr: 'Vrai film · haut-parleurs allumés',
    eyebrowHe: 'סרט אמיתי · רמקולים דולקים',
    title: 'One Pop, Two Rooms',
    titleFr: 'Un ballon, deux salles',
    titleHe: 'בלון אחד, שני חדרים',
    widget: OnePop,
  },

  // 8. Which gives the best echo? (like question 2, page 206)
  {
    layout: ['game'],
    title: 'Which Gives the Best Echo?',
    titleFr: 'Quel est le meilleur écho ?',
    titleHe: 'מה נותן את ההד הכי טוב?',
    widget: BestEcho,
  },

  // 9. Best for echoes (write)
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Layers',
    eyebrow: 'Copy this · page 203',
    eyebrowFr: 'À recopier · page 203',
    eyebrowHe: 'להעתיק · עמוד 203',
    title: 'Best for Echoes',
    titleFr: 'Les meilleures surfaces',
    titleHe: 'הכי טוב להדים',
    ratio: 40,
    widget: photos([
      { src: glassPic, label: ['glass', 'le verre', 'זכוכית'] },
      { src: tilesPic, label: ['tiles', 'le carrelage', 'אריחים'] },
      { src: metalPic, at: '60% 40%', label: ['flat metal', 'le métal plat', 'מתכת שטוחה'] },
      { src: concretePic, label: ['smooth concrete', 'le béton lisse', 'בטון חלק'] },
    ]),
    content: 'Look round this room. Point to a surface that gives a good echo.',
    contentFr: 'Regarde cette salle. Montre une surface qui donne un bon écho.',
    contentHe: 'הסתכלו סביב. הצביעו על משטח שנותן הד טוב.',
    notes: [
      {
        tone: 'write',
        text: 'Sound is reflected best from surfaces that are **large**, **smooth** and **flat**.',
        textFr: 'Le son est mieux réfléchi par les surfaces **grandes** (large), **lisses** (smooth) et **plates** (flat).',
        textHe: 'קול מוחזר הכי טוב ממשטחים **גדולים** (large), **חלקים** (smooth) ו**שטוחים** (flat).',
      },
    ],
  },

  // 10. Near cliff, far cliff, in real time
  {
    layout: 'showcase',
    accent: BLUE,
    icon: 'Timer',
    eyebrow: 'Real speed · vote first',
    eyebrowFr: 'Vitesse réelle · vote d’abord',
    eyebrowHe: 'מהירות אמיתית · קודם מצביעים',
    title: 'Near Cliff, Far Cliff',
    titleFr: 'Falaise proche, falaise lointaine',
    titleHe: 'צוק קרוב, צוק רחוק',
    widget: NearFar,
  },

  // 11. There and back (write)
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Repeat',
    eyebrow: 'Copy this · page 204',
    eyebrowFr: 'À recopier · page 204',
    eyebrowHe: 'להעתיק · עמוד 204',
    title: 'There and Back',
    titleFr: 'Aller et retour (there and back)',
    titleHe: 'הלוך וחזור (there and back)',
    ratio: 40,
    inlineSvg: DIAGRAMS.THERE_BACK,
    notes: [
      {
        tone: 'write',
        text: 'An echo goes **there and back**: **double** the distance. A longer time means the surface is further away.',
        textFr: 'Un écho fait **l’aller et le retour** (there and back) : **deux fois** la distance. Un temps plus long veut dire que la surface est plus loin.',
        textHe: 'הד עושה **הלוך וחזור** (there and back): **פי שניים** מהמרחק. זמן ארוך יותר אומר שהמשטח רחוק יותר.',
      },
    ],
  },

  // 12. How far is the canyon wall? The trumpet's real echo
  {
    layout: ['game'],
    title: 'How Far Is the Canyon Wall?',
    titleFr: 'À quelle distance est la paroi ?',
    titleHe: 'כמה רחוק קיר הקניון?',
    widget: CanyonWall,
  },

  // 13. Hear the bat hunt: a real film and its real, slowed-down calls
  {
    layout: ['game'],
    title: 'Hear the Bat Hunt',
    titleFr: 'Écoute la chasse',
    titleHe: 'הקשיבו לעטלף צד',
    widget: HearTheBat,
  },

  // 14. Find the moth, from the time and the direction of the echo
  {
    layout: ['game'],
    title: 'Find the Moth',
    titleFr: 'Trouve le papillon',
    titleHe: 'מצאו את העש',
    widget: FindTheMoth,
  },

  // 15. Draw this: the bat and the moth (page 204)
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'Pencil',
    eyebrow: 'Draw this · page 204',
    eyebrowFr: 'À dessiner · page 204',
    eyebrowHe: 'ציירו · עמוד 204',
    title: 'How a Bat Finds Food',
    titleFr: 'Comment la chauve-souris trouve à manger',
    titleHe: 'איך עטלף מוצא אוכל',
    ratio: 40,
    inlineSvg: DIAGRAMS.BAT_DRAW,
    drawThis: true,
    content: 'Draw the **bat**, the **moth** and the two waves.\n\n**Thin** lines go out. **Wide** lines come back. A simple bat is fine!',
    contentFr: 'Dessine la **chauve-souris** (bat), le **papillon de nuit** (moth) et les deux ondes.\n\nLes lignes **fines** partent. Les lignes **larges** reviennent.',
    contentHe: 'ציירו את **העטלף** (bat), את **העש** (moth) ואת שני הגלים.\n\nקווים **דקים** יוצאים. קווים **רחבים** חוזרים.',
    notes: [
      {
        tone: 'info',
        badge: false,
        text: 'The **time** says how far. The **direction** says where.',
        textFr: 'Le **temps** dit la distance. La **direction** dit où.',
        textHe: '**הזמן** אומר כמה רחוק. **הכיוון** אומר איפה.',
      },
    ],
  },

  // 16. How deep is the sea? Real sonar ping, five echoes, a hidden mountain
  {
    layout: ['game'],
    title: 'How Deep Is the Sea?',
    titleFr: 'Quelle est la profondeur ?',
    titleHe: 'כמה עמוק הים?',
    widget: HowDeep,
  },

  // 17. Pictures made with echoes: a ship and a baby
  {
    layout: ['game'],
    title: 'Pictures Made with Echoes',
    titleFr: 'Des images faites d’échos',
    titleHe: 'תמונות שנעשו מהדים',
    widget: Pictures,
  },

  // 18. One saxophone, two rooms: which one would you record in?
  {
    layout: 'showcase',
    accent: PURPLE,
    icon: 'Waves',
    eyebrow: 'Real film · speakers on · page 205',
    eyebrowFr: 'Vrai film · haut-parleurs allumés · page 205',
    eyebrowHe: 'סרט אמיתי · רמקולים דולקים · עמוד 205',
    title: 'One Saxophone, Two Rooms',
    titleFr: 'Un saxophone, deux salles',
    titleHe: 'סקסופון אחד, שני חדרים',
    widget: OneSax,
  },

  // 19. Unwanted echoes (write)
  {
    layout: 'split',
    accent: TEAL,
    icon: 'CircleSlash',
    eyebrow: 'Key word · page 205',
    eyebrowFr: 'Mot clé · page 205',
    eyebrowHe: 'מילת מפתח · עמוד 205',
    title: 'Unwanted Echoes',
    titleFr: 'Les échos indésirables (unwanted)',
    titleHe: 'הדים לא רצויים (unwanted)',
    ratio: 40,
    widget: photos([
      { src: foamPic, label: ['foam on a studio wall', 'la mousse d’un studio', 'ספוג על קיר של אולפן'] },
      { src: operaPic, at: '50% 35%', label: ['the Hanoi Opera House', 'l’Opéra de Hanoï', 'בית האופרה של האנוי'] },
    ], { columns: 1 }),
    content: 'Can you see a large, flat wall in these two places?',
    contentFr: 'Vois-tu un grand mur plat dans ces deux endroits ?',
    contentHe: 'רואים קיר גדול ושטוח בשני המקומות האלה?',
    notes: [
      {
        tone: 'write',
        text: '**Unwanted:** we do not want it. Echoes are unwanted when we record music or sit in a theatre. **Soft** or **uneven** surfaces stop them.',
        textFr: '**Indésirable (unwanted) :** on n’en veut pas. Les échos sont indésirables quand on enregistre de la musique ou au théâtre. Les surfaces **molles** ou **irrégulières** les arrêtent.',
        textHe: '**לא רצוי (unwanted):** אנחנו לא רוצים את זה. הדים לא רצויים כשמקליטים מוזיקה או בתיאטרון. משטחים **רכים** או **לא ישרים** עוצרים אותם.',
      },
    ],
  },

  // 20. Echo or no echo? The standing game
  {
    layout: ['game'],
    title: 'Echo or No Echo?',
    titleFr: 'Écho ou pas d’écho ?',
    titleHe: 'הד או לא הד?',
    widget: EchoOrNot,
  },

  // 21. The book's questions 1 to 4 (pages 205 and 206)
  {
    layout: 'callout',
    accent: PURPLE,
    icon: 'BookOpen',
    eyebrow: 'Your book · pages 205 and 206',
    eyebrowFr: 'Ton livre · pages 205 et 206',
    eyebrowHe: 'הספר שלכם · עמודים 205 ו-206',
    title: 'Questions 1 to 4',
    titleFr: 'Questions 1 à 4',
    titleHe: 'שאלות 1 עד 4',
    content: 'Questions **1**, **2** and **4**: write the letter.\nQuestion **3**: write one sentence. Look at the **walls** in the two pictures.\nFinished? Try question **5**, page 207.',
    contentFr: 'Questions **1**, **2** et **4** : écris la lettre.\nQuestion **3** : écris une phrase. Regarde les **murs** des deux images.\nTu as fini ? Essaie la question **5**, page 207.',
    contentHe: 'שאלות **1**, **2** ו-**4**: כתבו את האות.\nשאלה **3**: כתבו משפט אחד. הסתכלו על **הקירות** בשתי התמונות.\nסיימתם? נסו את שאלה **5**, עמוד 207.',
    reveal: {
      label: 'Answers',
      labelFr: 'Réponses',
      labelHe: 'תשובות',
      answer: '**1** C. **2** B. **3** Theatre A has large, flat walls, so there are echoes. Theatre B does not. **4** C. **5** 150 metres.',
      answerFr: '**1** C. **2** B. **3** Le théâtre A a de grands murs plats, donc des échos. Pas le théâtre B. **4** C. **5** 150 mètres.',
      answerHe: 'שאלה 1: תשובה C. שאלה 2: תשובה B. שאלה 3: באולם A יש קירות גדולים ושטוחים, ולכן יש הדים. באולם B אין. שאלה 4: תשובה C. שאלה 5: המרחק הוא 150 מטר.',
    },
  },

  // 22. Checklist: slide 2's goals, ticked off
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
      { text: '**Hear it:** say why there is an **echo** in a cave. Use the word **reflected**.', textFr: '**L’entendre :** dire pourquoi il y a un **écho** dans une grotte. Utilise le mot **réfléchi**.', textHe: '**לשמוע:** להגיד למה יש **הד** במערה. השתמשו במילה **מוחזר**.' },
      { text: '**Use it:** say how a **bat** or a **boat** uses the time of an echo.', textFr: '**L’utiliser :** dire comment une **chauve-souris** ou un **bateau** utilise le temps d’un écho.', textHe: '**להשתמש:** להגיד איך **עטלף** או **סירה** משתמשים בזמן של הד.' },
      { text: '**Stop it:** choose a surface that stops **unwanted** echoes.', textFr: '**L’arrêter :** choisir une surface qui arrête les échos **indésirables**.', textHe: '**לעצור:** לבחור משטח שעוצר הדים **לא רצויים**.' },
    ],
  },

  // 23. Exit: two moths
  {
    layout: ['game'],
    title: 'Two Moths',
    titleFr: 'Deux papillons de nuit',
    titleHe: 'שני עשים',
    widget: TwoMoths,
  },
]
