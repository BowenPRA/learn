// content/y7-science/U06_2/slides.js
// Year 7 Science · 6.2 Reflections of sound. One 50-minute period, the second
// topic of Unit 6 (Earth physics). Source: Learner's Book pages 202–208.
//
// ENGLISH, FRENCH AND HEBREW, like 5.4–6.1: every string has an …Fr and an …He
// twin and no …Vn twin. The diagrams stay in English.
//
// THE ARC (plan.js has the timings). Three goals in everyday words, the same
// three on the checklist:
//   Hear it   The starter: who says Hello in the cave? One Clap (real time, through
//             the speakers). Reflected. Echo. Back to the cave. Vote: near wall or
//             far wall? The race. There and back.
//   Use it    The Bat in the Dark. Draw it. What Is Down There? (sonar). Pictures
//             made with echoes.
//   Stop it   Mr Bowen's empty room. Tiles, then curtains. Best surfaces. Unwanted.
//             Echo or No Echo? The book's questions. The cave wall. Checklist. Exit.
//
// COPY-DOWN: 5 written panels — reflected (4), echo (5), there and back (9), best
// surfaces (16), unwanted (17) — and 1 drawing (11).
//
// THE SOUND comes from the computer (sound.js): plug in the classroom speakers.

import { DIAGRAMS } from './diagrams.js'
import { ClapAtTheCliff, BallAndSound } from './cliff.jsx'
import { NearFar } from './walls.jsx'
import { BatInTheDark } from './bat.jsx'
import { WhatIsDownThere } from './sonar.jsx'
import { EmptyRoomStory } from './story.jsx'
import { TilesThenCurtains } from './room.jsx'
import { EchoGame } from './game.jsx'

const TEAL = '#0087a8'
const PURPLE = '#5c2483'
const ORANGE = '#c25e12'
const GREEN = '#4a8b23'
const BLUE = '#1a5fa8'

export const slides = [
  // ════════════════════════════════════════════════════════════════════════
  // HEAR IT
  // ════════════════════════════════════════════════════════════════════════

  // 1. Hero + starter: the voice in the cave
  {
    layout: 'hero',
    color: PURPLE,
    icon: 'Waves',
    brand: 'Year 7 Science',
    brandFr: 'Sciences 7e année',
    brandHe: 'מדעים · Year 7',
    eyebrow: '6.2 · Earth physics',
    eyebrowFr: '6.2 · Physique de la Terre',
    eyebrowHe: '6.2 · פיזיקה של כדור הארץ',
    title: 'Reflections of Sound',
    titleFr: 'Les réflexions du son',
    titleHe: 'החזרות של קול',
    card: {
      icon: 'Pencil',
      badge: 'Starter · write your idea',
      badgeFr: 'Pour commencer · écris ton idée',
      badgeHe: 'משימת פתיחה · כתבו את הרעיון שלכם',
      text: 'You are **alone** in a big cave. You shout “Hello!” One second later, a voice says “Hello!” **Who is it?**',
      textFr: 'Tu es **seul** dans une grande grotte. Tu cries « Bonjour ! » Une seconde après, une voix dit « Bonjour ! » **Qui est-ce ?**',
      textHe: 'אתם **לבד** במערה גדולה. אתם צועקים "שלום!". שנייה אחת אחר כך קול אומר "שלום!". **מי זה?**',
    },
  },

  // 2. The goals (the checklist on slide 21 ticks off the same three)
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
    text: 'Find out what happens when sound hits a **wall**.',
    textFr: 'Découvrir ce qui arrive quand le son touche un **mur**.',
    textHe: 'לגלות מה קורה כשקול פוגע ב**קיר**.',
    columns: [
      { heading: 'Hear it', headingFr: 'L’entendre', headingHe: 'לשמוע', accent: BLUE, icon: 'Waves', inlineSvg: DIAGRAMS.PIC_HEAR, caption: 'Say why a sound comes back.', captionFr: 'Dire pourquoi un son revient.', captionHe: 'להגיד למה קול חוזר.' },
      { heading: 'Use it', headingFr: 'L’utiliser', headingHe: 'להשתמש', accent: ORANGE, icon: 'Search', inlineSvg: DIAGRAMS.PIC_USE, caption: 'Find things in the dark.', captionFr: 'Trouver des choses dans le noir.', captionHe: 'למצוא דברים בחושך.' },
      { heading: 'Stop it', headingFr: 'L’arrêter', headingHe: 'לעצור', accent: PURPLE, icon: 'Hand', inlineSvg: DIAGRAMS.PIC_STOP, caption: 'Stop a sound from coming back.', captionFr: 'Empêcher un son de revenir.', captionHe: 'למנוע מקול לחזור.' },
    ],
  },

  // 3. One Clap: real time through the speakers, then slow motion
  {
    layout: 'showcase',
    accent: ORANGE,
    icon: 'Hand',
    eyebrow: 'Listen first',
    eyebrowFr: 'Écoute d’abord',
    eyebrowHe: 'קודם הקשיבו',
    title: 'One Clap',
    titleFr: 'Un seul clap',
    titleHe: 'מחיאה אחת',
    widget: ClapAtTheCliff,
    caption: 'The cliff is about **170 metres** away.',
    captionFr: 'La falaise est à environ **170 mètres**.',
    captionHe: 'הצוק נמצא במרחק של בערך **170 מטרים**.',
  },

  // 4. Reflected (write): the ball and the sound (page 203)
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
    widget: BallAndSound,
    content: 'A ball, then a clap. What is the **same**? What is **different**?',
    contentFr: 'Une balle, puis un clap. Qu’est-ce qui est **pareil** ? **Différent** ?',
    contentHe: 'כדור, ואחר כך מחיאת כף. מה **אותו דבר**? מה **שונה**?',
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
        text: 'All waves have this **property**. Light does it in a mirror.',
        textFr: 'Toutes les ondes ont cette **propriété** (property). La lumière aussi, dans un miroir.',
        textHe: 'לכל הגלים יש **תכונה** (property) זו. גם לאור, במראה.',
      },
    ],
  },

  // 5. Echo (write): Sơn Đoòng
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Waves',
    eyebrow: 'Key word · page 203',
    eyebrowFr: 'Mot clé · page 203',
    eyebrowHe: 'מילת מפתח · עמוד 203',
    title: 'Echo',
    titleFr: 'L’écho (echo)',
    titleHe: 'הד (echo)',
    ratio: 40,
    inlineSvg: DIAGRAMS.CAVE,
    content: 'This is the **biggest cave** in the world. Shout here, and you hear yourself again.',
    contentFr: 'C’est la **plus grande grotte** du monde. Crie ici, et tu t’entends encore une fois.',
    contentHe: 'זו **המערה הגדולה** בעולם. צעקו כאן, ותשמעו את עצמכם שוב.',
    notes: [
      {
        tone: 'write',
        text: '**Echo:** the reflection of a sound wave.',
        textFr: '**Écho (echo) :** la réflexion d’une onde sonore.',
        textHe: '**הד (echo):** ההחזרה של גל קול.',
      },
    ],
  },

  // 6. Back to the starter
  {
    layout: 'statement',
    accent: PURPLE,
    eyebrow: 'Back to the starter · whiteboards',
    eyebrowFr: 'Retour au début · ardoises',
    eyebrowHe: 'בחזרה לפתיחה · לוחות מחיקים',
    title: 'The Voice in the Cave',
    titleFr: 'La voix dans la grotte',
    titleHe: 'הקול במערה',
    text: 'Who said “Hello!”? Use the words **reflected** and **echo**.',
    textFr: 'Qui a dit « Bonjour ! » ? Utilise les mots **réfléchi** et **écho**.',
    textHe: 'מי אמר "שלום!"? השתמשו במילים **מוחזר** ו**הד**.',
    reveal: {
      label: 'Answer',
      labelFr: 'Réponse',
      labelHe: 'תשובה',
      answer: '**You!** The sound of your voice hit the rock and was **reflected**. You heard an **echo**.',
      answerFr: '**Toi !** Le son de ta voix a touché la roche et a été **réfléchi**. Tu as entendu un **écho**.',
      answerHe: '**אתם!** הקול שלכם פגע בסלע ו**הוחזר**. שמעתם **הד**.',
    },
  },

  // 7. Vote: near wall, far wall
  {
    layout: 'compare',
    accent: PURPLE,
    icon: 'Hand',
    vote: true,
    eyebrow: 'Vote with one hand',
    eyebrowFr: 'Vote avec une main',
    eyebrowHe: 'הצביעו ביד אחת',
    title: 'Two Walls',
    titleFr: 'Deux murs',
    titleHe: 'שני קירות',
    text: 'Same clap. Which **echo** comes back **first**?',
    textFr: 'Le même clap. Quel **écho** revient en **premier** ?',
    textHe: 'אותה מחיאה. איזה **הד** חוזר **ראשון**?',
    columns: [
      { heading: 'A · left hand up', headingFr: 'A · main gauche levée', headingHe: 'A · יד שמאל למעלה', accent: BLUE, icon: 'Hand', inlineSvg: DIAGRAMS.ANS_NEAR },
      { heading: 'B · right hand up', headingFr: 'B · main droite levée', headingHe: 'B · יד ימין למעלה', accent: ORANGE, icon: 'Hand', inlineSvg: DIAGRAMS.ANS_FAR },
    ],
  },

  // 8. The race, in real time
  {
    layout: 'showcase',
    accent: BLUE,
    icon: 'Timer',
    eyebrow: 'Real speed · with sound',
    eyebrowFr: 'Vitesse réelle · avec le son',
    eyebrowHe: 'מהירות אמיתית · עם צליל',
    title: 'Near Wall, Far Wall',
    titleFr: 'Mur proche, mur lointain',
    titleHe: 'קיר קרוב, קיר רחוק',
    widget: NearFar,
    caption: 'Blue: the sound going **out**. Orange: the sound coming **back**.',
    captionFr: 'En bleu : le son qui **part**. En orange : le son qui **revient**.',
    captionHe: 'כחול: הקול **יוצא**. כתום: הקול **חוזר**.',
  },

  // 9. There and back (write)
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Target',
    eyebrow: 'Copy this · page 204',
    eyebrowFr: 'À recopier · page 204',
    eyebrowHe: 'להעתיק · עמוד 204',
    title: 'There and Back',
    titleFr: 'Aller et retour',
    titleHe: 'הלוך וחזור',
    ratio: 40,
    inlineSvg: DIAGRAMS.THERE_BACK,
    content: 'Sound goes about **343 metres** in 1 second. Why does this echo take **2** seconds?',
    contentFr: 'Le son fait environ **343 mètres** en 1 seconde. Pourquoi cet écho met-il **2** secondes ?',
    contentHe: 'קול עובר בערך **343 מטרים** בשנייה. למה ההד הזה לוקח **2** שניות?',
    notes: [
      {
        tone: 'write',
        text: 'An echo travels **there and back**: **double** the distance. A longer time means the surface is further away.',
        textFr: 'Un écho fait **l’aller et le retour** (there and back) : **deux fois** la distance. Plus le temps est long, plus la surface est loin.',
        textHe: 'הד נע **הלוך וחזור** (there and back): **פי שניים** מהמרחק. זמן ארוך יותר אומר שהמשטח רחוק יותר.',
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════════════
  // USE IT
  // ════════════════════════════════════════════════════════════════════════

  // 10. The bat in the dark
  {
    layout: 'showcase',
    accent: PURPLE,
    icon: 'Moon',
    eyebrow: 'Useful echoes · page 204',
    eyebrowFr: 'Des échos utiles · page 204',
    eyebrowHe: 'הדים שימושיים · עמוד 204',
    title: 'The Bat in the Dark',
    titleFr: 'La chauve-souris dans le noir',
    titleHe: 'העטלף בחושך',
    widget: BatInTheDark,
    caption: 'You are the bat. Use the **time** and the **direction** of the echo.',
    captionFr: 'Tu es la chauve-souris. Utilise le **temps** et la **direction** de l’écho.',
    captionHe: 'אתם העטלף. השתמשו ב**זמן** וב**כיוון** של ההד.',
  },

  // 11. Draw this: the bat and the moth (page 204)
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
    contentHe: 'ציירו את **העטלף** (bat), את **העש** (moth) ואת שני הגלים.\n\nקווים **דקים** יוצאים. קווים **רחבים** חוזרים. עטלף פשוט זה בסדר!',
  },

  // 12. Sonar
  {
    layout: 'showcase',
    accent: BLUE,
    icon: 'Search',
    eyebrow: 'Useful echoes · page 204',
    eyebrowFr: 'Des échos utiles · page 204',
    eyebrowHe: 'הדים שימושיים · עמוד 204',
    title: 'What Is Down There?',
    titleFr: 'Qu’y a-t-il en bas ?',
    titleHe: 'מה יש שם למטה?',
    widget: WhatIsDownThere,
    caption: 'Before each ping: a **longer** time, a **shorter** time or the **same**?',
    captionFr: 'Avant chaque ping : un temps plus **long**, plus **court** ou **pareil** ?',
    captionHe: 'לפני כל פינג: זמן **ארוך יותר**, **קצר יותר** או **אותו דבר**?',
  },

  // 13. Pictures made with echoes
  {
    layout: 'split',
    accent: PURPLE,
    icon: 'ScanEye',
    eyebrow: 'Pairs · page 204',
    eyebrowFr: 'En binôme · page 204',
    eyebrowHe: 'בזוגות · עמוד 204',
    title: 'Pictures Made with Echoes',
    titleFr: 'Des images faites avec des échos',
    titleHe: 'תמונות שנעשו עם הדים',
    ratio: 40,
    inlineSvg: DIAGRAMS.PICTURES,
    content: 'Nobody used a camera. These pictures are made with **sound**. What is in **A**? What is in **B**?',
    contentFr: 'Il n’y a pas d’appareil photo. Ces images sont faites avec du **son**. Que vois-tu sur **A** ? Et sur **B** ?',
    contentHe: 'אף אחד לא השתמש במצלמה. התמונות האלה נעשו עם **קול**. מה רואים ב-**A**? ומה רואים ב-**B**?',
    reveal: {
      label: 'Answer',
      labelFr: 'Réponse',
      labelHe: 'תשובה',
      answer: '**A** is a sunken ship and its shadow. **B** is a baby **before it is born**: its head is on the right.',
      answerFr: '**A** : un bateau coulé et son ombre. **B** : un bébé **avant sa naissance**. Sa tête est à droite.',
      answerHe: 'בתמונה **A** רואים ספינה טבועה והצל שלה. בתמונה **B** רואים תינוק **לפני הלידה**: הראש שלו מימין.',
    },
  },

  // ════════════════════════════════════════════════════════════════════════
  // STOP IT
  // ════════════════════════════════════════════════════════════════════════

  // 14. What happens next? Mr Bowen's empty room
  {
    layout: 'showcase',
    accent: BLUE,
    icon: 'Sparkles',
    eyebrow: 'What happens next?',
    eyebrowFr: 'Que se passe-t-il ensuite ?',
    eyebrowHe: 'מה יקרה אחר כך?',
    title: 'Mr Bowen’s Empty Room',
    titleFr: 'La pièce vide de M. Bowen',
    titleHe: 'החדר הריק של מר בואן',
    widget: EmptyRoomStory,
    caption: 'Before each press, **predict** what happens.',
    captionFr: 'Avant chaque clic, **prédis** la suite.',
    captionHe: 'לפני כל לחיצה, **נחשו** מה יקרה.',
  },

  // 15. Tiles, then curtains
  {
    layout: 'showcase',
    accent: ORANGE,
    icon: 'Waves',
    eyebrow: 'Listen · pages 203 and 205',
    eyebrowFr: 'Écoute · pages 203 et 205',
    eyebrowHe: 'הקשיבו · עמודים 203 ו-205',
    title: 'Tiles, Then Curtains',
    titleFr: 'Du carrelage, puis des rideaux',
    titleHe: 'אריחים, ואחר כך וילונות',
    widget: TilesThenCurtains,
    caption: 'Listen for the **effect on the sound**: how do the walls change it?',
    captionFr: 'Écoute l’**effet sur le son** (effect on the sound) : comment les murs le changent-ils ?',
    captionHe: 'הקשיבו ל**השפעה על הצליל** (effect on the sound): איך הקירות משנים אותו?',
  },

  // 16. The best surfaces (write)
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Layers',
    eyebrow: 'Copy this · page 203',
    eyebrowFr: 'À recopier · page 203',
    eyebrowHe: 'להעתיק · עמוד 203',
    title: 'The Best Surfaces',
    titleFr: 'Les meilleures surfaces',
    titleHe: 'המשטחים הטובים ביותר',
    ratio: 40,
    inlineSvg: DIAGRAMS.SURFACES,
    content: 'Look at **this room**. Point to a good surface. Point to a bad one.',
    contentFr: 'Regarde **cette salle**. Montre une bonne surface. Montre une mauvaise.',
    contentHe: 'הסתכלו על **החדר הזה**. הצביעו על משטח טוב. הצביעו על משטח לא טוב.',
    notes: [
      {
        tone: 'write',
        text: 'Sound is reflected best from surfaces that are **large**, **smooth** and **flat**.',
        textFr: 'Le son est mieux réfléchi par des surfaces **grandes** (large), **lisses** (smooth) et **plates** (flat).',
        textHe: 'קול מוחזר הכי טוב ממשטחים **גדולים** (large), **חלקים** (smooth) ו**שטוחים** (flat).',
      },
    ],
  },

  // 17. Unwanted (write)
  {
    layout: 'split',
    accent: TEAL,
    icon: 'CircleSlash',
    eyebrow: 'Key word · page 205',
    eyebrowFr: 'Mot clé · page 205',
    eyebrowHe: 'מילת מפתח · עמוד 205',
    title: 'Unwanted Echoes',
    titleFr: 'Les échos indésirables',
    titleHe: 'הדים לא רצויים',
    ratio: 40,
    inlineSvg: DIAGRAMS.QUIET,
    content: 'Where are the big, flat walls in these two places?',
    contentFr: 'Où sont les grands murs plats dans ces deux endroits ?',
    contentHe: 'איפה הקירות הגדולים והשטוחים בשני המקומות האלה?',
    notes: [
      {
        tone: 'write',
        text: '**Unwanted:** we do not want it. Echoes are unwanted when we **record music** or sit in a **theatre**.',
        textFr: '**Indésirable (unwanted) :** on n’en veut pas. Les échos sont indésirables quand on **enregistre de la musique**, ou au **théâtre**.',
        textHe: '**לא רצוי (unwanted):** אנחנו לא רוצים אותו. הדים לא רצויים כש**מקליטים מוזיקה** או כשיושבים ב**תיאטרון**.',
      },
    ],
  },

  // 18. Echo or No Echo? the whole class standing
  {
    layout: 'showcase',
    accent: GREEN,
    icon: 'Trophy',
    eyebrow: 'A game · everyone stands',
    eyebrowFr: 'Un jeu · tout le monde debout',
    eyebrowHe: 'משחק · כולם עומדים',
    title: 'Echo or No Echo?',
    titleFr: 'Écho ou pas d’écho ?',
    titleHe: 'יש הד או אין הד?',
    widget: EchoGame,
    caption: 'Wrong? Sit down. The last ones standing win a **prize ticket**!',
    captionFr: 'Tu t’es trompé ? Assieds-toi. Les derniers debout gagnent un **ticket** !',
    captionHe: 'טעיתם? שבו. מי שנשאר עומד אחרון זוכה ב**כרטיס פרס**!',
  },

  // ════════════════════════════════════════════════════════════════════════
  // CLOSE
  // ════════════════════════════════════════════════════════════════════════

  // 19. The book's questions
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
    content: 'Questions **1**, **2** and **4**: write the **letter**.\n\nQuestion **3**: write **one sentence**. Look at the **walls** in the two pictures.',
    contentFr: 'Questions **1**, **2** et **4** : écris la **lettre**.\n\nQuestion **3** : écris **une phrase**. Regarde les **murs** sur les deux photos.',
    contentHe: 'שאלות **1**, **2** ו-**4**: כתבו את **האות**.\n\nשאלה **3**: כתבו **משפט אחד**. הסתכלו על **הקירות** בשתי התמונות.',
    reveal: {
      label: 'Answers',
      labelFr: 'Réponses',
      labelHe: 'תשובות',
      answer: '**1** C, the sound is reflected. **2** B, glass is large, smooth and flat. **3** Theatre A has flat walls, so there are echoes. Theatre B has many shapes. **4** C, soft thick curtains.',
      answerFr: '**1** C, le son est réfléchi. **2** B, le verre est grand, lisse et plat. **3** Le théâtre A a des murs plats : il y a des échos. Le théâtre B a beaucoup de formes. **4** C, des rideaux épais.',
      answerHe: 'שאלה **1**: C, הקול מוחזר. שאלה **2**: B, זכוכית היא גדולה, חלקה ושטוחה. שאלה **3**: בתיאטרון A יש קירות שטוחים, ולכן יש הדים. בתיאטרון B יש הרבה צורות. שאלה **4**: C, וילונות עבים.',
    },
  },

  // 20. Put it together: how far is the cave wall?
  {
    layout: 'split',
    accent: BLUE,
    icon: 'Target',
    eyebrow: 'Put it together · whiteboards',
    eyebrowFr: 'On rassemble tout · ardoises',
    eyebrowHe: 'מחברים הכול · לוחות מחיקים',
    title: 'How Far Is the Cave Wall?',
    titleFr: 'À quelle distance est la paroi ?',
    titleHe: 'כמה רחוק קיר המערה?',
    ratio: 40,
    inlineSvg: DIAGRAMS.CAVE_WALL,
    content: 'You shout. The echo comes back after **1 second**. Sound goes about **340 metres** in 1 second.',
    contentFr: 'Tu cries. L’écho revient après **1 seconde**. Le son fait environ **340 mètres** en 1 seconde.',
    contentHe: 'אתם צועקים. ההד חוזר אחרי **שנייה אחת**. קול עובר בערך **340 מטרים** בשנייה.',
    reveal: {
      label: 'Answer',
      labelFr: 'Réponse',
      labelHe: 'תשובה',
      answer: 'About **170 metres**. 340 metres is there **and back**, so 340 ÷ 2 = 170.',
      answerFr: 'Environ **170 mètres**. 340 mètres, c’est l’aller **et le retour** : 340 ÷ 2 = 170.',
      answerHe: 'בערך **170 מטרים**. 340 מטרים זה הלוך **וחזור**, ולכן חצי מזה הוא 170.',
    },
  },

  // 21. Checklist: slide 2's goals, ticked off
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
      { text: 'Explain an **echo** with the word **reflected**.', textFr: 'Expliquer un **écho** avec le mot **réfléchi**.', textHe: 'להסביר מהו **הד** עם המילה **מוחזר**.' },
      { text: 'Say how **bats** and **boats** use the time of an echo.', textFr: 'Dire comment les **chauves-souris** et les **bateaux** utilisent le temps d’un écho.', textHe: 'להגיד איך **עטלפים** ו**סירות** משתמשים בזמן של ההד.' },
      { text: 'Stop **unwanted** echoes: choose a **surface**.', textFr: 'Arrêter les échos **indésirables** : choisir une **surface**.', textHe: 'לעצור הדים **לא רצויים**: לבחור **משטח**.' },
    ],
  },

  // 22. Exit: two moths
  {
    layout: 'hero',
    color: PURPLE,
    icon: 'Moon',
    eyebrow: 'Exit question',
    eyebrowFr: 'Question de sortie',
    eyebrowHe: 'שאלת יציאה',
    title: 'Two Moths',
    titleFr: 'Deux papillons de nuit',
    titleHe: 'שני עשים',
    subtitle: 'The echo from moth A takes **0.01** seconds. From moth B, **0.02** seconds. Which moth is **nearer**? Why?',
    subtitleFr: 'L’écho du papillon A met **0.01** seconde. Celui de B, **0.02** seconde. Lequel est **plus près** ? Pourquoi ?',
    subtitleHe: 'ההד מעש A לוקח **0.01** שניות. מעש B הוא לוקח **0.02** שניות. איזה עש **קרוב יותר**? למה?',
    reveal: {
      label: 'Answer',
      labelFr: 'Réponse',
      labelHe: 'תשובה',
      answer: 'Moth **A**. A shorter time means a shorter way **there and back**.',
      answerFr: 'Le papillon **A**. Moins de temps, donc un **aller-retour** plus court.',
      answerHe: 'עש **A**. זמן קצר יותר אומר דרך קצרה יותר **הלוך וחזור**.',
    },
  },
]
