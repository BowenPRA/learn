// content/y7-science/U06_1/slides.js
// Year 7 Science · 6.1 Sound waves. TWO 50-minute periods, the first topic of
// Unit 6 (Earth physics). Source: Learner's Book pages 192–201; Workbook
// Exercise 6.1 (kept for practice).
//
// ENGLISH, FRENCH AND HEBREW, like 5.4 and 5.5: every string has an …Fr and an
// …He twin and no …Vn twin. Hebrew runs right to left; the widgets carry theirs
// through words.js. The diagrams stay in English.
//
// BEING REBUILT (24 December 2026). Slides 1 (the title and starter), 4 (What Is
// Moving?, real films) and 6 (Loud or Quiet?) are new; the vote Hit It Harder is
// cut. The other slides are still the first version, and will be replaced once Mr
// Bowen has approved the look of the new ones.
//
// THE SOUND comes from the computer (sound.js): plug in the classroom speakers.
// Three of the films on slide 4 need the internet.

import { DIAGRAMS } from './diagrams.js'
import { Cover } from './cover.jsx'
import { WhatIsMoving } from './clips.jsx'
import { LoudOrQuiet } from './loud.jsx'
import { PitchLab, MatchWave, WhatChanged } from './lab.jsx'
import { KaraokeStory } from './story.jsx'
import { AcrossTheRoom } from './air.jsx'
import { BellJar } from './belljar.jsx'

const TEAL = '#0087a8'
const PURPLE = '#5c2483'
const ORANGE = '#c25e12'
const GREEN = '#4a8b23'
const BLUE = '#1a5fa8'

export const slides = [
  // ════════════════════════════════════════════════════════════════════════
  // MAKE IT — vibrations, loudness, pitch (period 1)
  // ════════════════════════════════════════════════════════════════════════

  // 1. Title and starter: a drummer, a sea wave, and the question
  {
    // ['game'], not 'game': the full-page layout, with the clicker still working (cover.jsx).
    layout: ['game'],
    title: 'Sound Waves',
    titleFr: 'Les ondes sonores',
    titleHe: 'גלי קול',
    widget: Cover,
  },

  // 2. The goals (the checklist on slide 23 ticks off the same three)
  {
    layout: 'compare',
    accent: TEAL,
    icon: 'Target',
    eyebrow: 'Today and next lesson',
    eyebrowFr: 'Aujourd’hui et la prochaine fois',
    eyebrowHe: 'היום ובשיעור הבא',
    title: 'You Will…',
    titleFr: 'Tu vas…',
    titleHe: 'תלמדו…',
    text: 'Find out what **sound** is.',
    textFr: 'Découvrir ce qu’est le **son**.',
    textHe: 'לגלות מהו **קול**.',
    columns: [
      { heading: 'Make it', headingFr: 'Le faire', headingHe: 'ליצור', accent: ORANGE, icon: 'Hand', inlineSvg: DIAGRAMS.PIC_MAKE, caption: 'Say where a sound comes from.', captionFr: 'Dire d’où vient un son.', captionHe: 'להגיד מאיפה מגיע קול.' },
      { heading: 'Send it', headingFr: 'L’envoyer', headingHe: 'לשלוח', accent: BLUE, icon: 'Waves', inlineSvg: DIAGRAMS.PIC_WAVE, caption: 'See how it gets to your ear.', captionFr: 'Voir comment il va à ton oreille.', captionHe: 'לראות איך הוא מגיע לאוזן.' },
      { heading: 'Stop it', headingFr: 'L’arrêter', headingHe: 'לעצור', accent: PURPLE, icon: 'Moon', inlineSvg: DIAGRAMS.PIC_SPACE, caption: 'Say where there is no sound.', captionFr: 'Dire où il n’y a pas de son.', captionHe: 'להגיד איפה אין קול.' },
    ],
  },

  // 3. A hand on your neck (page 193)
  {
    layout: 'statement',
    accent: PURPLE,
    eyebrow: 'Everyone · do it now',
    eyebrowFr: 'Tout le monde · fais-le',
    eyebrowHe: 'כולם · עשו את זה עכשיו',
    title: 'Hand on Your Neck',
    titleFr: 'La main sur ton cou',
    titleHe: 'יד על הצוואר',
    text: 'Put your hand on the front of your neck. Say **“aaaah”**. Now stop.',
    textFr: 'Mets ta main sur le devant de ton cou. Dis **« aaaah »**. Maintenant, arrête.',
    textHe: 'שימו יד על קדמת הצוואר. אמרו **"אאאה"**. עכשיו תפסיקו.',
    sub: 'What did you **feel**? When did it stop?',
    subFr: 'Qu’as-tu **senti** ? Quand est-ce que ça s’est arrêté ?',
    subHe: 'מה **הרגשתם**? מתי זה נפסק?',
  },

  // 4. What Is Moving? Four real films
  {
    layout: 'showcase',
    accent: ORANGE,
    icon: 'ScanEye',
    eyebrow: 'Real films · slow motion · say it first',
    eyebrowFr: 'Vrais films · au ralenti · dis-le d’abord',
    eyebrowHe: 'סרטים אמיתיים · הילוך איטי · אמרו קודם',
    title: 'What Is Moving?',
    titleFr: 'Qu’est-ce qui bouge ?',
    titleHe: 'מה זז?',
    widget: WhatIsMoving,
  },

  // 5. Vibrate (write): gongs, and a ruler on the desk
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Waves',
    eyebrow: 'Key words · page 193',
    eyebrowFr: 'Mots clés · page 193',
    eyebrowHe: 'מילות מפתח · עמוד 193',
    title: 'Vibrate',
    titleFr: 'Vibrer (vibrate)',
    titleHe: 'לרטוט (vibrate)',
    ratio: 45,
    inlineSvg: DIAGRAMS.VIBRATE,
    content: 'Try it: hold a **ruler** on your desk and flick it.',
    contentFr: 'Essaie : tiens une **règle** au bord de ta table et fais-la vibrer.',
    contentHe: 'נסו: החזיקו **סרגל** על קצה השולחן והקישו עליו.',
    notes: [
      {
        tone: 'write',
        text: '**Vibrate:** move **backwards and forwards** very quickly. Every sound comes from something that vibrates.',
        textFr: '**Vibrer (vibrate) :** bouger **d’avant en arrière** (backwards and forwards) très vite. Tout son vient d’une chose qui vibre.',
        textHe: '**לרטוט (vibrate):** לזוז **קדימה ואחורה** (backwards and forwards) מהר מאוד. כל קול מגיע ממשהו שרוטט.',
      },
      {
        tone: 'info',
        badge: false,
        text: 'The photo: gongs from Vietnam’s Central Highlands.',
        textFr: 'La photo : des gongs des Hauts Plateaux du Vietnam.',
        textHe: 'בתמונה: גונגים מהרמה המרכזית של וייטנאם.',
      },
    ],
  },

  // 6. Loud or quiet? A real sound, with its speaker, its air and its graph
  {
    layout: 'showcase',
    accent: TEAL,
    icon: 'Waves',
    eyebrow: 'A real sound · the picture is in slow motion',
    eyebrowFr: 'Un vrai son · l’image est au ralenti',
    eyebrowHe: 'צליל אמיתי · התמונה בהילוך איטי',
    title: 'Loud or Quiet?',
    titleFr: 'Fort ou faible ?',
    titleHe: 'חזק או שקט?',
    widget: LoudOrQuiet,
  },

  // 7. Loudness (write)
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Waves',
    eyebrow: 'Key word · page 193',
    eyebrowFr: 'Mot clé · page 193',
    eyebrowHe: 'מילת מפתח · עמוד 193',
    title: 'Loudness',
    titleFr: 'L’intensité (loudness)',
    titleHe: 'עוצמה (loudness)',
    ratio: 45,
    inlineSvg: DIAGRAMS.LOUDNESS,
    content: 'Same number of waves. One is **taller**.',
    contentFr: 'Le même nombre d’ondes. L’une est **plus haute**.',
    contentHe: 'אותו מספר גלים. אחד **גבוה יותר**.',
    notes: [
      {
        tone: 'write',
        text: '**Loudness:** how loud or quiet a sound is. A louder sound has a bigger vibration: a bigger **amplitude**.',
        textFr: '**Intensité (loudness) :** si un son est fort ou faible. Un son plus fort a une vibration plus grande : une plus grande **amplitude**.',
        textHe: '**עוצמה (loudness):** כמה הקול חזק או שקט. לקול חזק יותר יש רטט גדול יותר: **משרעת** (amplitude) גדולה יותר.',
      },
    ],
  },

  // 8. The Sound Lab 2: pitch only
  {
    layout: 'showcase',
    accent: PURPLE,
    icon: 'Waves',
    eyebrow: 'The Sound Lab',
    eyebrowFr: 'Le labo du son',
    eyebrowHe: 'מעבדת הקול',
    title: 'High or Low?',
    titleFr: 'Aigu ou grave ?',
    titleHe: 'גבוה או נמוך?',
    widget: PitchLab,
    caption: 'Now only the **pitch** changes. **Draw** the new wave in the air before each press.',
    captionFr: 'Maintenant, seule la **hauteur** (pitch) change. **Dessine** l’onde dans l’air avant chaque clic.',
    captionHe: 'עכשיו רק **הגובה** (pitch) משתנה. **ציירו** את הגל באוויר לפני כל לחיצה.',
  },

  // 9. Pitch (write)
  {
    layout: 'split',
    accent: PURPLE,
    icon: 'Waves',
    eyebrow: 'Key word · page 193',
    eyebrowFr: 'Mot clé · page 193',
    eyebrowHe: 'מילת מפתח · עמוד 193',
    title: 'Pitch',
    titleFr: 'La hauteur (pitch)',
    titleHe: 'גובה הצליל (pitch)',
    ratio: 45,
    inlineSvg: DIAGRAMS.PITCH,
    content: 'Same height. One has **more waves**.',
    contentFr: 'La même taille. L’une a **plus d’ondes**.',
    contentHe: 'אותו גובה בציור. לאחד יש **יותר גלים**.',
    notes: [
      {
        tone: 'write',
        text: '**Pitch:** how high or low a sound is. A higher sound has faster vibrations.',
        textFr: '**Hauteur (pitch) :** si un son est aigu (high) ou grave (low). Un son plus aigu a des vibrations plus rapides.',
        textHe: '**גובה (pitch):** כמה הצליל גבוה או נמוך. לצליל גבוה יותר יש רטט מהיר יותר.',
      },
    ],
  },

  // 10. Match the Wave: the class gives the orders
  {
    layout: 'showcase',
    accent: ORANGE,
    icon: 'Target',
    eyebrow: 'You give the orders',
    eyebrowFr: 'C’est toi qui commandes',
    eyebrowHe: 'אתם נותנים את ההוראות',
    title: 'Match the Wave',
    titleFr: 'Trouve la même onde',
    titleHe: 'התאימו את הגל',
    widget: MatchWave,
    caption: 'Call it out: **louder**, **quieter**, **higher** or **lower**?',
    captionFr: 'Dis-le : **plus fort**, **moins fort**, **plus aigu** ou **plus grave** ?',
    captionHe: 'קראו בקול: **חזק יותר**, **שקט יותר**, **גבוה יותר** או **נמוך יותר**?',
  },

  // 11. What Changed? A listening game, the whole class standing
  {
    layout: 'showcase',
    accent: GREEN,
    icon: 'Trophy',
    eyebrow: 'A game · everyone stands',
    eyebrowFr: 'Un jeu · tout le monde debout',
    eyebrowHe: 'משחק · כולם עומדים',
    title: 'What Changed?',
    titleFr: 'Qu’est-ce qui a changé ?',
    titleHe: 'מה השתנה?',
    widget: WhatChanged,
    caption: 'Use only your **ears**. The last ones standing win a **prize ticket**!',
    captionFr: 'Utilise seulement tes **oreilles**. Les derniers debout gagnent un **ticket** !',
    captionHe: 'רק עם **האוזניים**. מי שנשאר עומד אחרון זוכה ב**כרטיס פרס**!',
  },

  // 12. What happens next? Mr Bowen's karaoke (the end of period 1)
  {
    layout: 'showcase',
    accent: BLUE,
    icon: 'Sparkles',
    eyebrow: 'What happens next?',
    eyebrowFr: 'Que se passe-t-il ensuite ?',
    eyebrowHe: 'מה יקרה אחר כך?',
    title: 'Mr Bowen’s Karaoke',
    titleFr: 'Le karaoké de M. Bowen',
    titleHe: 'הקריוקי של מר בואן',
    widget: KaraokeStory,
    caption: 'Before each press, **predict** what happens.',
    captionFr: 'Avant chaque clic, **prédis** la suite.',
    captionHe: 'לפני כל לחיצה, **נחשו** מה יקרה.',
  },

  // ════════════════════════════════════════════════════════════════════════
  // SEND IT — the sound wave (period 2)
  // ════════════════════════════════════════════════════════════════════════

  // 13. The question (period 2 can start here)
  {
    layout: 'statement',
    accent: PURPLE,
    eyebrow: 'Part 2 · pairs · 1 minute',
    eyebrowFr: 'Partie 2 · en binôme · 1 minute',
    eyebrowHe: 'חלק 2 · בזוגות · דקה אחת',
    title: 'How Does It Get There?',
    titleFr: 'Comment ça arrive là ?',
    titleHe: 'איך זה מגיע לשם?',
    text: 'Mr Bowen sang **here**. The glass was over **there**. What carried the sound?',
    textFr: 'M. Bowen a chanté **ici**. Le verre était **là-bas**. Qu’est-ce qui a transporté le son ?',
    textHe: 'מר בואן שר **כאן**. הכוס הייתה **שם**. מה נשא את הקול?',
  },

  // 14. Across the Room: speaker, air particles, ear
  {
    layout: 'showcase',
    accent: BLUE,
    icon: 'Atom',
    eyebrow: 'A model · slow motion',
    eyebrowFr: 'Un modèle · au ralenti',
    eyebrowHe: 'מודל · הילוך איטי',
    title: 'Across the Room',
    titleFr: 'À travers la pièce',
    titleHe: 'מצד לצד בחדר',
    widget: AcrossTheRoom,
    caption: 'Each dot is a **particle** of air. Before each press, say **what happens**.',
    captionFr: 'Chaque point est une **particule** d’air. Avant chaque clic, dis **ce qui se passe**.',
    captionHe: 'כל נקודה היא **חלקיק** של אוויר. לפני כל לחיצה, אמרו **מה יקרה**.',
  },

  // 15. Sound wave (write + draw this): the book's figure on page 194
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'Pencil',
    eyebrow: 'Draw this · page 194',
    eyebrowFr: 'À dessiner · page 194',
    eyebrowHe: 'ציירו · עמוד 194',
    title: 'A Sound Wave',
    titleFr: 'L’onde sonore (sound wave)',
    titleHe: 'גל קול (sound wave)',
    ratio: 40,
    inlineSvg: DIAGRAMS.SOUND_WAVE,
    drawThis: true,
    content: 'Draw the **speaker**, the **dots**, the **ear** and both **arrows**.',
    contentFr: 'Dessine le **haut-parleur**, les **points**, l’**oreille** et les deux **flèches**.',
    contentHe: 'ציירו את **הרמקול**, את **הנקודות**, את **האוזן** ואת שני **החצים**.',
    notes: [
      {
        tone: 'write',
        text: '**Sound wave:** a vibration passed on from **particle** to particle.',
        textFr: '**Onde sonore (sound wave) :** une vibration qui passe de **particule** en particule.',
        textHe: '**גל קול (sound wave):** רטט שעובר מ**חלקיק** לחלקיק.',
      },
    ],
  },

  // 16. Which arrow? The book's Question 5, with a radio
  {
    layout: 'split',
    accent: PURPLE,
    icon: 'HelpCircle',
    eyebrow: 'Whiteboards · like question 5, page 196',
    eyebrowFr: 'Ardoises · comme la question 5, page 196',
    eyebrowHe: 'לוחות מחיקים · כמו שאלה 5, עמוד 196',
    title: 'Which Arrow?',
    titleFr: 'Quelle flèche ?',
    titleHe: 'איזה חץ?',
    ratio: 40,
    inlineSvg: DIAGRAMS.ARROWS,
    content: 'The radio is on. How do the **air particles** move? Write **A**, **B**, **C** or **D**.',
    contentFr: 'La radio est allumée. Comment bougent les **particules d’air** ? Écris **A**, **B**, **C** ou **D**.',
    contentHe: 'הרדיו דולק. איך זזים **חלקיקי האוויר**? כתבו **A**, **B**, **C** או **D**.',
    reveal: {
      label: 'Answer',
      labelFr: 'Réponse',
      labelHe: 'תשובה',
      answer: '**D**: backwards and forwards, the same way as the sound goes. The Sound Lab’s wavy line is a **graph**, not the path of a particle.',
      answerFr: '**D** : d’avant en arrière, dans le sens du son. La ligne du labo du son est un **graphique**, pas le chemin d’une particule.',
      answerHe: 'התשובה היא **D**: קדימה ואחורה, באותו כיוון שהקול נע. הקו הגלי במעבדת הקול הוא **גרף**, לא המסלול של חלקיק.',
    },
  },

  // 17. The speed of sound: thunder
  {
    layout: 'split',
    accent: BLUE,
    icon: 'Zap',
    eyebrow: 'Speed of sound · page 194 · whiteboards',
    eyebrowFr: 'Vitesse du son · page 194 · ardoises',
    eyebrowHe: 'מהירות הקול · עמוד 194 · לוחות מחיקים',
    title: 'How Far Away Is the Storm?',
    titleFr: 'À quelle distance est l’orage ?',
    titleHe: 'כמה רחוקה הסערה?',
    ratio: 45,
    inlineSvg: DIAGRAMS.THUNDER,
    content: 'You see lightning. **3 seconds** later you hear the thunder. About how far away is it?',
    contentFr: 'Tu vois un éclair. **3 secondes** après, tu entends le tonnerre. À quelle distance est-il, environ ?',
    contentHe: 'אתם רואים ברק. **3 שניות** אחר כך אתם שומעים רעם. מה המרחק, בערך?',
    reveal: {
      label: 'Answer',
      labelFr: 'Réponse',
      labelHe: 'תשובה',
      answer: '3 × 343 = 1029 metres: about **1 kilometre**. You see the light almost at once. The sound is slower.',
      answerFr: '3 × 343 = 1029 mètres : environ **1 kilomètre**. Tu vois la lumière presque tout de suite. Le son est plus lent.',
      answerHe: 'המרחק הוא 1029 מטר (3 כפול 343): בערך **קילומטר אחד**. את האור רואים כמעט מיד. הקול איטי יותר.',
    },
  },

  // 18. Ear on the desk (page 196)
  {
    layout: 'statement',
    accent: PURPLE,
    eyebrow: 'Pairs · 2 minutes · page 196',
    eyebrowFr: 'En binôme · 2 minutes · page 196',
    eyebrowHe: 'בזוגות · 2 דקות · עמוד 196',
    title: 'Ear on the Desk',
    titleFr: 'L’oreille sur la table',
    titleHe: 'אוזן על השולחן',
    text: 'Your partner **taps** the desk, softly. Listen in the **air**. Then put your **ear on the desk** and listen again.',
    textFr: 'Ton binôme **tapote** la table, doucement. Écoute dans l’**air**. Puis pose ton **oreille sur la table** et écoute encore.',
    textHe: 'בן הזוג **מקיש** על השולחן, בעדינות. הקשיבו דרך **האוויר**. אחר כך שימו **אוזן על השולחן** והקשיבו שוב.',
    sub: 'Which is **louder**? What did the sound go through each time?',
    subFr: 'Lequel est **plus fort** ? À travers quoi le son passe-t-il chaque fois ?',
    subHe: 'מה **חזק יותר**? דרך מה הקול עבר בכל פעם?',
  },

  // 19. Medium (write), with a dolphin
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Waves',
    eyebrow: 'Key word · page 197',
    eyebrowFr: 'Mot clé · page 197',
    eyebrowHe: 'מילת מפתח · עמוד 197',
    title: 'Medium',
    titleFr: 'Le milieu (medium)',
    titleHe: 'תווך (medium)',
    ratio: 45,
    inlineSvg: DIAGRAMS.MEDIUM,
    content: 'Dolphins call to each other through **water**.',
    contentFr: 'Les dauphins s’appellent à travers l’**eau**.',
    contentHe: 'דולפינים קוראים זה לזה דרך **המים**.',
    notes: [
      {
        tone: 'write',
        text: '**Medium:** the substance a sound wave moves through. It can be a **solid**, a **liquid** or a **gas**.',
        textFr: '**Milieu (medium) :** la substance que l’onde sonore traverse. Un **solide**, un **liquide** ou un **gaz**.',
        textHe: '**תווך (medium):** החומר שגל הקול עובר דרכו. הוא יכול להיות **מוצק**, **נוזל** או **גז**.',
      },
      {
        tone: 'info',
        badge: false,
        text: 'In English, **medium** can also mean “middle size”. Not here!',
        textFr: 'En anglais, **medium** veut aussi dire « taille moyenne ». Pas ici !',
        textHe: 'באנגלית, **medium** זה גם "גודל בינוני". לא כאן!',
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════════════
  // STOP IT — a vacuum
  // ════════════════════════════════════════════════════════════════════════

  // 20. The Bell in the Jar (page 197), through the speakers
  {
    layout: 'showcase',
    accent: ORANGE,
    icon: 'CircleSlash',
    eyebrow: 'Listen · page 197',
    eyebrowFr: 'Écoute · page 197',
    eyebrowHe: 'הקשיבו · עמוד 197',
    title: 'The Bell in the Jar',
    titleFr: 'La sonnette sous la cloche',
    titleHe: 'הפעמון בכלי הזכוכית',
    widget: BellJar,
    caption: 'Before each press: will it be **louder**, **quieter** or the **same**?',
    captionFr: 'Avant chaque clic : **plus fort**, **moins fort** ou **pareil** ?',
    captionHe: 'לפני כל לחיצה: **חזק יותר**, **שקט יותר** או **אותו דבר**?',
  },

  // 21. Vacuum (write): the Moon
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Moon',
    eyebrow: 'Copy this · page 197',
    eyebrowFr: 'À recopier · page 197',
    eyebrowHe: 'להעתיק · עמוד 197',
    title: 'No Sound in a Vacuum',
    titleFr: 'Pas de son dans le vide',
    titleHe: 'אין קול בריק',
    ratio: 45,
    inlineSvg: DIAGRAMS.VACUUM,
    content: 'This astronaut is digging. Nobody can **hear** it.',
    contentFr: 'Cet astronaute creuse. Personne ne peut l’**entendre**.',
    contentHe: 'האסטרונאוט הזה חופר. אף אחד לא יכול **לשמוע** את זה.',
    notes: [
      {
        tone: 'write',
        text: '**Vacuum:** a space with no particles. Sound cannot travel in a vacuum: there is nothing to vibrate.',
        textFr: '**Vide (vacuum) :** un espace sans particules. Le son ne voyage pas dans le vide : il n’y a rien pour vibrer.',
        textHe: '**ריק (vacuum):** מקום בלי חלקיקים. קול לא יכול לעבור בריק: אין מה שירטוט.',
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════════════
  // CLOSE
  // ════════════════════════════════════════════════════════════════════════

  // 22. Four quick questions, in our own words
  {
    layout: 'callout',
    accent: PURPLE,
    icon: 'HelpCircle',
    eyebrow: 'Whiteboards · pages 193–198',
    eyebrowFr: 'Ardoises · pages 193–198',
    eyebrowHe: 'לוחות מחיקים · עמודים 193–198',
    title: 'Four Quick Questions',
    titleFr: 'Quatre questions rapides',
    titleHe: 'ארבע שאלות מהירות',
    content: '**1** A bee makes a buzzing sound. What is vibrating?\n**2** How do you make a guitar string sound **louder**?\n**3** Thunder makes a window shake. Why?\n**4** Which one can sound **not** go through: wood, water, air or space?',
    contentFr: '**1** Une abeille bourdonne. Qu’est-ce qui vibre ?\n**2** Comment rendre le son d’une corde de guitare **plus fort** ?\n**3** Le tonnerre fait trembler une fenêtre. Pourquoi ?\n**4** Qu’est-ce que le son **ne** traverse **pas** : le bois, l’eau, l’air ou l’espace ?',
    contentHe: '**1** דבורה מזמזמת. מה רוטט?\n**2** איך עושים שמיתר של גיטרה יישמע **חזק יותר**?\n**3** רעם גורם לחלון לרעוד. למה?\n**4** דרך מה הקול **לא** יכול לעבור: עץ, מים, אוויר או חלל?',
    reveal: {
      label: 'Answers',
      labelFr: 'Réponses',
      labelHe: 'תשובות',
      answer: '**1** Its wings. **2** Pull it harder: a bigger vibration. **3** The sound makes the air vibrate, and the air makes the window vibrate. **4** Space: it is a vacuum.',
      answerFr: '**1** Ses ailes. **2** Pince-la plus fort : une vibration plus grande. **3** Le son fait vibrer l’air, et l’air fait vibrer la fenêtre. **4** L’espace : c’est le vide.',
      answerHe: '**1** הכנפיים שלה. **2** פורטים חזק יותר: רטט גדול יותר. **3** הקול מרטיט את האוויר, והאוויר מרטיט את החלון. **4** חלל: זה ריק.',
    },
  },

  // 23. Checklist: slide 2's goals, ticked off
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
    content: '> Check your notebook: **6 written panels** and **1 drawing**.',
    contentFr: '> Vérifie ton cahier : **6 encadrés recopiés** et **1 dessin**.',
    contentHe: '> בדקו את המחברת: **6 מסגרות מועתקות** ו**ציור אחד**.',
    items: [
      { text: 'Say what **vibrates**, and change the **loudness** or the **pitch**.', textFr: 'Dire ce qui **vibre**, et changer l’**intensité** ou la **hauteur**.', textHe: 'להגיד מה **רוטט**, ולשנות את **העוצמה** או את **הגובה**.' },
      { text: 'Explain how **particles** pass on a **sound wave**.', textFr: 'Expliquer comment les **particules** transmettent une **onde sonore**.', textHe: 'להסביר איך **חלקיקים** מעבירים **גל קול**.' },
      { text: 'Explain why sound needs a **medium**, and why a **vacuum** is silent.', textFr: 'Expliquer pourquoi le son a besoin d’un **milieu**, et pourquoi le **vide** est silencieux.', textHe: 'להסביר למה קול צריך **תווך**, ולמה ב**ריק** יש שקט.' },
    ],
  },

  // 24. Exit: BOOM in space (the book's Question 10)
  {
    layout: 'hero',
    color: BLUE,
    icon: 'Telescope',
    eyebrow: 'Exit question · use the word particles',
    eyebrowFr: 'Question de sortie · utilise le mot particules',
    eyebrowHe: 'שאלת יציאה · השתמשו במילה חלקיקים',
    title: 'BOOM!',
    titleFr: 'BOUM !',
    titleHe: 'בום!',
    subtitle: 'In a film, a spaceship explodes in **space**. You hear a loud **BOOM**. What is wrong?',
    subtitleFr: 'Un film : un vaisseau explose dans l’**espace**. On entend **BOUM**. Où est l’erreur ?',
    subtitleHe: 'בסרט, חללית מתפוצצת ב**חלל**. שומעים **בום** חזק מאוד. מה לא נכון?',
    reveal: {
      label: 'Answer',
      labelFr: 'Réponse',
      labelHe: 'תשובה',
      answer: 'Space is a vacuum: **no particles** to vibrate, so no sound wave. You would see it, but hear **nothing**.',
      answerFr: 'L’espace est vide : **pas de particules** pour vibrer, donc pas d’onde. On le verrait, sans **rien** entendre.',
      answerHe: 'החלל הוא ריק: **אין חלקיקים** שירטטו, ולכן אין גל קול. היינו רואים את זה, אבל לא שומעים **כלום**.',
    },
  },
]
