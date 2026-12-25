// content/y7-science/U06_1/slides.js
// Year 7 Science · 6.1 Sound waves. TWO 50-minute periods, the first topic of
// Unit 6 (Earth physics). Source: Learner's Book pages 192–199.
//
// ENGLISH, FRENCH AND HEBREW: every string has an …Fr and an …He twin and no …Vn
// twin. Hebrew runs right to left; the widgets carry theirs through words.js.
// The diagrams stay in English.
//
// ONE QUESTION (Mr Bowen, 24 December 2026): why is sound called a "wave"? What
// exactly is a sound wave? The answer, in order, one idea a slide:
//   something vibrates (3–4) · it pushes the air, the push travels, the air stays
//   (5–10) · a bigger wave is louder (11–12) · more waves in the same time is
//   higher (13–16) · no air, no sound (17–20). No story holds it together.
//
// The look and density of 3.4 Tides: one hook line, the write note, a picture
// that fills its space. Copy-down: 6 written panels (4, 7, 12, 14, 18, 20) and 1
// drawing (7).
//
// SOUND: plug in the classroom speakers. The tones on 11, 13 and 15 come from the
// computer (sound.js); the title's drum hit and the thunder on 10 are real
// recordings; the slow-motion films on 3 play silent and the jar film on 19 with
// its own sound; both need the internet. The Listen sounds on 3 are real recordings.

import { DIAGRAMS } from './diagrams.js'
import { Cover } from './cover.jsx'
import { WhatIsMoving } from './clips.jsx'
import { SoundToYourEar } from './travel.jsx'
import { LoudOrQuiet, HighOrLow, WhichWave } from './waves.jsx'
import { KaraokeStory } from './story.jsx'
import { TakeTheAirAway } from './jar.jsx'
import { StormCount, Boom } from './photos.jsx'

const TEAL = '#0087a8'
const PURPLE = '#5c2483'
const ORANGE = '#c25e12'
const GREEN = '#4a8b23'
const BLUE = '#1a5fa8'

export const slides = [
  // ════════════════════════════════════════════════════════════════════════
  // PERIOD 1 — something vibrates; the push travels and the air stays
  // ════════════════════════════════════════════════════════════════════════

  // 1. Title and starter: the drummer and the real wave of one drum hit
  {
    // ['game'], not 'game': the full-page layout, with the clicker still working.
    layout: ['game'],
    title: 'Sound Waves',
    titleFr: 'Les ondes sonores',
    titleHe: 'גלי קול',
    widget: Cover,
  },

  // 2. Today (the checklist on slide 22 ticks off the same three)
  {
    layout: 'compare',
    accent: TEAL,
    icon: 'Target',
    eyebrow: 'Today and next lesson',
    eyebrowFr: 'Aujourd’hui et la prochaine fois',
    eyebrowHe: 'היום ובשיעור הבא',
    title: 'Today You Will…',
    titleFr: 'Aujourd’hui, tu vas…',
    titleHe: 'היום תלמדו…',
    text: 'Find out what a **sound wave** is.',
    textFr: 'Découvrir ce qu’est une **onde sonore**.',
    textHe: 'לגלות מהו **גל קול**.',
    columns: [
      {
        heading: 'Where it comes from',
        headingFr: 'D’où il vient',
        headingHe: 'מאיפה הוא בא',
        accent: ORANGE,
        icon: 'Hand',
        inlineSvg: DIAGRAMS.PIC_SOURCE,
        caption: 'Find what every sound comes from.',
        captionFr: 'Trouver d’où vient chaque son.',
        captionHe: 'למצוא מאיפה בא כל קול.',
      },
      {
        heading: 'How it gets to you',
        headingFr: 'Comment il arrive',
        headingHe: 'איך הוא מגיע',
        accent: BLUE,
        icon: 'Waves',
        inlineSvg: DIAGRAMS.PIC_TRAVEL,
        caption: 'See how sound gets to your ear.',
        captionFr: 'Voir comment le son arrive à ton oreille.',
        captionHe: 'לראות איך הקול מגיע לאוזן.',
      },
      {
        heading: 'Loud, quiet, high, low',
        headingFr: 'Fort, faible, aigu, grave',
        headingHe: 'חזק, שקט, גבוה, נמוך',
        accent: PURPLE,
        icon: 'Gauge',
        inlineSvg: DIAGRAMS.PIC_CHANGE,
        caption: 'Hear them, and see their waves.',
        captionFr: 'Les entendre, et voir leurs ondes.',
        captionHe: 'לשמוע אותם, ולראות את הגלים שלהם.',
      },
    ],
  },

  // 3. What Is Moving? A real sound first, then a silent slow-motion loop; four buttons that stay put
  {
    layout: 'showcase',
    accent: ORANGE,
    icon: 'ScanEye',
    eyebrow: 'Listen first · then look in slow motion',
    eyebrowFr: 'Écoute d’abord · puis regarde au ralenti',
    eyebrowHe: 'קודם מקשיבים · אחר כך צופים בהילוך איטי',
    title: 'What Is Moving?',
    titleFr: 'Qu’est-ce qui bouge ?',
    titleHe: 'מה זז?',
    widget: WhatIsMoving,
  },

  // 4. Vibrate (write): one string, swinging slowly
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Waves',
    eyebrow: 'Key word · page 193',
    eyebrowFr: 'Mot clé · page 193',
    eyebrowHe: 'מילת מפתח · עמוד 193',
    title: 'Vibrate',
    titleFr: 'Vibrer (vibrate)',
    titleHe: 'לרטוט (vibrate)',
    ratio: 45,
    inlineSvg: DIAGRAMS.STRING,
    content: 'Try it: hold a **ruler** on your desk and flick it.',
    contentFr: 'Essaie : tiens une **règle** au bord de ta table et fais-la vibrer.',
    contentHe: 'נסו: החזיקו **סרגל** על קצה השולחן והקישו עליו.',
    notes: [
      {
        tone: 'write',
        text: '**Vibrate:** move **backwards and forwards** very quickly. Every sound comes from something that vibrates.',
        textFr: '**Vibrer (vibrate) :** bouger **d’avant en arrière** (backwards and forwards) très vite. Tout son vient d’une chose qui vibre.',
        textHe: '**לרטוט (vibrate):** לזוז **קדימה ואחורה** (backwards and forwards) מהר מאוד. כל קול מגיע ממשהו שרוטט.',
      },
    ],
  },

  // 5. How does sound get to your ear? Speaker, air, ear; then one red dot
  {
    layout: 'showcase',
    accent: BLUE,
    icon: 'Waves',
    eyebrow: 'Slow motion · say it first',
    eyebrowFr: 'Au ralenti · dis-le d’abord',
    eyebrowHe: 'הילוך איטי · אמרו קודם',
    title: 'How Does Sound Get to Your Ear?',
    titleFr: 'Comment le son arrive-t-il à ton oreille ?',
    titleHe: 'איך הקול מגיע לאוזן?',
    widget: SoundToYourEar,
    caption: 'Each dot is a **particle** of air. Before each press, say what will happen.',
    captionFr: 'Chaque point est une **particule** d’air. Avant chaque clic, dis ce qui va se passer.',
    captionHe: 'כל נקודה היא **חלקיק** של אוויר. לפני כל לחיצה, אמרו מה יקרה.',
  },

  // 6. Be the air: the class passes a push along
  {
    layout: 'split',
    accent: PURPLE,
    icon: 'Users',
    eyebrow: 'Everyone · try it',
    eyebrowFr: 'Tout le monde · essaie',
    eyebrowHe: 'כולם · נסו',
    title: 'Be the Air',
    titleFr: 'Sois l’air',
    titleHe: 'היו האוויר',
    ratio: 40,
    inlineSvg: DIAGRAMS.ROW,
    content: 'You are the **air particles**.',
    contentFr: 'Vous êtes les **particules d’air**.',
    contentHe: 'אתם **חלקיקי האוויר**.',
    notes: [
      {
        tone: 'task',
        badge: 'Try it',
        badgeFr: 'Essaie',
        badgeHe: 'נסו',
        text: 'Stand in a row, hands on the shoulders in front. The first one **pushes**, gently. Pass the push along. **Nobody walks!**',
        textFr: 'Mettez-vous en file, les mains sur les épaules de devant. Le premier **pousse**, doucement. Passez la poussée. **Personne ne marche !**',
        textHe: 'עמדו בשורה, ידיים על הכתפיים של מי שלפניכם. הראשון **דוחף**, בעדינות. העבירו את הדחיפה הלאה. **אף אחד לא הולך!**',
      },
    ],
    reveal: {
      prompt: 'What got to the end of the row?',
      promptFr: 'Qu’est-ce qui est arrivé au bout de la file ?',
      promptHe: 'מה הגיע לסוף השורה?',
      label: 'Answer',
      labelFr: 'Réponse',
      labelHe: 'תשובה',
      answer: 'The **push**. Every person stayed in their place.',
      answerFr: 'La **poussée**. Chacun est resté à sa place.',
      answerHe: '**הדחיפה**. כל אחד נשאר במקום שלו.',
    },
  },

  // 7. Sound wave (write + draw this): the book's figure on page 194
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'Pencil',
    eyebrow: 'Draw this · page 194',
    eyebrowFr: 'À dessiner · page 194',
    eyebrowHe: 'ציירו · עמוד 194',
    title: 'Sound Wave',
    titleFr: 'L’onde sonore (sound wave)',
    titleHe: 'גל קול (sound wave)',
    ratio: 45,
    inlineSvg: DIAGRAMS.SOUND_WAVE,
    drawThis: true,
    content: 'Draw the **speaker**, the **dots**, the **ear** and both **arrows**.',
    contentFr: 'Dessine le **haut-parleur**, les **points**, l’**oreille** et les deux **flèches**.',
    contentHe: 'ציירו את **הרמקול**, את **הנקודות**, את **האוזן** ואת שני **החצים**.',
    notes: [
      {
        tone: 'write',
        text: '**Sound wave:** a vibration passed on from **particle** to particle.',
        textFr: '**Onde sonore (sound wave) :** une vibration qui passe de **particule** en particule.',
        textHe: '**גל קול (sound wave):** רטט שעובר מ**חלקיק** לחלקיק.',
      },
    ],
  },

  // 8. Back to the starter
  {
    layout: 'statement',
    accent: PURPLE,
    eyebrow: 'Back to the starter',
    eyebrowFr: 'Retour au début',
    eyebrowHe: 'חזרה לשאלת הפתיחה',
    title: 'Why “Wave”?',
    titleFr: 'Pourquoi « onde » ?',
    titleHe: 'למה "גל"?',
    text: 'Why is sound called a **wave**?',
    textFr: 'Pourquoi appelle-t-on le son une **onde** ?',
    textHe: 'למה קוראים לקול **גל**?',
    reveal: {
      label: 'Answer',
      labelFr: 'Réponse',
      labelHe: 'תשובה',
      answer: 'The **push** travels to your ear. The **air stays**: each particle goes backwards and forwards and stays at home. A push that travels while the stuff stays is a **wave**.',
      answerFr: 'La **poussée** voyage jusqu’à ton oreille. L’**air reste** : chaque particule va d’avant en arrière et reste chez elle. Une poussée qui voyage pendant que la matière reste, c’est une **onde**.',
      answerHe: '**הדחיפה** נעה עד האוזן. **האוויר נשאר**: כל חלקיק זז קדימה ואחורה ונשאר בבית. דחיפה שנעה בזמן שהחומר נשאר במקום היא **גל**.',
    },
  },

  // 9. Which arrow? (like the book's Question 5, page 196)
  {
    layout: 'split',
    accent: PURPLE,
    icon: 'HelpCircle',
    eyebrow: 'Whiteboards · like question 5, page 196',
    eyebrowFr: 'Ardoises · comme la question 5, page 196',
    eyebrowHe: 'לוחות מחיקים · כמו שאלה 5, עמוד 196',
    title: 'Which Arrow?',
    titleFr: 'Quelle flèche ?',
    titleHe: 'איזה חץ?',
    ratio: 45,
    inlineSvg: DIAGRAMS.ARROWS,
    content: 'The radio is on. How do the **air particles** move? Write **A**, **B**, **C** or **D**.',
    contentFr: 'La radio est allumée. Comment bougent les **particules d’air** ? Écris **A**, **B**, **C** ou **D**.',
    contentHe: 'הרדיו דולק. איך זזים **חלקיקי האוויר**? כתבו **A**, **B**, **C** או **D**.',
    reveal: {
      label: 'Answer',
      labelFr: 'Réponse',
      labelHe: 'תשובה',
      answer: '**D**: backwards and forwards, the same way the sound goes.',
      answerFr: '**D** : d’avant en arrière, dans le sens du son.',
      answerHe: 'התשובה היא **D**: קדימה ואחורה, באותו כיוון שהקול נע.',
    },
  },

  // 10. How far is the storm? A flash, a count, real thunder
  {
    layout: ['game'],
    title: 'How Far Is the Storm?',
    titleFr: 'À quelle distance est l’orage ?',
    titleHe: 'כמה רחוקה הסערה?',
    widget: StormCount,
  },

  // ════════════════════════════════════════════════════════════════════════
  // PERIOD 2 — louder is bigger; higher is more waves; no air, no sound
  // ════════════════════════════════════════════════════════════════════════

  // 11. Loud or quiet? Two waves side by side, on one scale
  {
    layout: 'showcase',
    accent: TEAL,
    icon: 'Gauge',
    eyebrow: 'Real sounds · speakers on',
    eyebrowFr: 'Vrais sons · haut-parleurs allumés',
    eyebrowHe: 'צלילים אמיתיים · רמקולים דולקים',
    title: 'Loud or Quiet?',
    titleFr: 'Fort ou faible ?',
    titleHe: 'חזק או שקט?',
    widget: LoudOrQuiet,
  },

  // 12. Loudness (write)
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Ruler',
    eyebrow: 'Key word · page 193',
    eyebrowFr: 'Mot clé · page 193',
    eyebrowHe: 'מילת מפתח · עמוד 193',
    title: 'Loudness',
    titleFr: 'L’intensité (loudness)',
    titleHe: 'עוצמה (loudness)',
    ratio: 45,
    inlineSvg: DIAGRAMS.LOUD2,
    content: 'Measure from the **middle line** to the **top**.',
    contentFr: 'On mesure de la **ligne du milieu** jusqu’au **sommet**.',
    contentHe: 'מודדים מ**הקו האמצעי** עד **הפסגה**.',
    notes: [
      {
        tone: 'write',
        text: '**Loudness:** how loud or quiet a sound is. A louder sound has a bigger **amplitude**: a taller wave.',
        textFr: '**Intensité (loudness) :** si un son est fort ou faible. Un son plus fort a une plus grande **amplitude** : une onde plus haute.',
        textHe: '**עוצמה (loudness):** כמה הקול חזק או שקט. לקול חזק יותר יש **משרעת** (amplitude) גדולה יותר: גל גבוה יותר.',
      },
    ],
  },

  // 13. High or low? The same two panels: 3 waves and 9
  {
    layout: 'showcase',
    accent: PURPLE,
    icon: 'Gauge',
    eyebrow: 'Real sounds · speakers on',
    eyebrowFr: 'Vrais sons · haut-parleurs allumés',
    eyebrowHe: 'צלילים אמיתיים · רמקולים דולקים',
    title: 'High or Low?',
    titleFr: 'Aigu ou grave ?',
    titleHe: 'גבוה או נמוך?',
    widget: HighOrLow,
  },

  // 14. Pitch (write)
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
    inlineSvg: DIAGRAMS.PITCH2,
    content: 'The same time, the same height. Count the waves.',
    contentFr: 'Le même temps, la même hauteur. Compte les ondes.',
    contentHe: 'אותו זמן, אותו גובה. ספרו את הגלים.',
    notes: [
      {
        tone: 'write',
        text: '**Pitch:** how high or low a sound is. A higher sound has **more waves** in the same time: faster vibrations.',
        textFr: '**Hauteur (pitch) :** si un son est aigu (high) ou grave (low). Un son plus aigu a **plus d’ondes** dans le même temps : des vibrations plus rapides.',
        textHe: '**גובה (pitch):** כמה הצליל גבוה או נמוך. לצליל גבוה יותר יש **יותר גלים** באותו זמן: רטט מהיר יותר.',
      },
    ],
  },

  // 15. Which wave? The computer plays one of four
  {
    layout: 'showcase',
    accent: GREEN,
    icon: 'Trophy',
    eyebrow: 'A game · everyone stands',
    eyebrowFr: 'Un jeu · tout le monde debout',
    eyebrowHe: 'משחק · כולם עומדים',
    title: 'Which Wave?',
    titleFr: 'Quelle onde ?',
    titleHe: 'איזה גל?',
    widget: WhichWave,
    caption: 'Write the **letter** and hold it up. Wrong? Sit down. The last ones standing win a prize ticket!',
    captionFr: 'Écris la **lettre** et lève-la. Faux ? Assieds-toi. Les derniers debout gagnent un ticket !',
    captionHe: 'כתבו את **האות** והרימו אותה. טעיתם? שבו. מי שנשאר עומד אחרון זוכה בכרטיס פרס!',
  },

  // 16. Mr Bowen's karaoke: one light slide
  {
    layout: 'showcase',
    accent: BLUE,
    icon: 'MessageSquare',
    eyebrow: 'What happens next? · page 195',
    eyebrowFr: 'Que se passe-t-il ensuite ? · page 195',
    eyebrowHe: 'מה יקרה עכשיו? · עמוד 195',
    title: 'Mr Bowen’s Karaoke',
    titleFr: 'Le karaoké de M. Bowen',
    titleHe: 'הקריוקי של מר בואן',
    widget: KaraokeStory,
    caption: 'Before each press, say the next **wave**: taller, or more waves?',
    captionFr: 'Avant chaque clic, dis la prochaine **onde** : plus haute, ou plus d’ondes ?',
    captionHe: 'לפני כל לחיצה, אמרו מה יהיה **הגל** הבא: גבוה יותר, או יותר גלים?',
  },

  // 17. Ear on the desk (pairs, page 196)
  {
    layout: 'split',
    accent: PURPLE,
    icon: 'Users',
    eyebrow: 'Pairs · 2 minutes · page 196',
    eyebrowFr: 'En binôme · 2 minutes · page 196',
    eyebrowHe: 'בזוגות · 2 דקות · עמוד 196',
    title: 'Ear on the Desk',
    titleFr: 'L’oreille sur la table',
    titleHe: 'אוזן על השולחן',
    ratio: 40,
    inlineSvg: DIAGRAMS.DESK,
    content: 'Which is **louder**?',
    contentFr: 'Lequel est **plus fort** ?',
    contentHe: 'מה **חזק יותר**?',
    notes: [
      {
        tone: 'task',
        badge: 'Try it',
        badgeFr: 'Essaie',
        badgeHe: 'נסו',
        text: 'Tap the desk **softly**. Your partner listens in the **air**. Then they put an **ear on the desk** and listen again.',
        textFr: 'Tapote la table **doucement**. Ton binôme écoute dans l’**air**. Puis il pose son **oreille sur la table** et écoute encore.',
        textHe: 'הקישו על השולחן **בעדינות**. בן הזוג מקשיב דרך **האוויר**. אחר כך הוא שם **אוזן על השולחן** ומקשיב שוב.',
      },
    ],
    reveal: {
      label: 'Answer',
      labelFr: 'Réponse',
      labelHe: 'תשובה',
      answer: 'The ear on the desk: **louder**. Sound goes through a **solid** too.',
      answerFr: 'L’oreille sur la table : **plus fort**. Le son traverse aussi un **solide**.',
      answerHe: 'האוזן על השולחן: **חזק יותר**. קול עובר גם דרך **מוצק**.',
    },
  },

  // 18. Medium (write): the dolphin
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Waves',
    eyebrow: 'Key word · page 196',
    eyebrowFr: 'Mot clé · page 196',
    eyebrowHe: 'מילת מפתח · עמוד 196',
    title: 'Medium',
    titleFr: 'Le milieu (medium)',
    titleHe: 'תווך (medium)',
    ratio: 40,
    inlineSvg: DIAGRAMS.MEDIUM,
    content: 'Dolphins call to each other through **water**.',
    contentFr: 'Les dauphins s’appellent à travers l’**eau**.',
    contentHe: 'דולפינים קוראים זה לזה דרך **המים**.',
    notes: [
      {
        tone: 'write',
        text: '**Medium:** the substance a sound wave moves through. It can be a **solid**, a **liquid** or a **gas**.',
        textFr: '**Milieu (medium) :** la substance que l’onde sonore traverse. Un **solide**, un **liquide** ou un **gaz**.',
        textHe: '**תווך (medium):** החומר שגל הקול עובר דרכו. הוא יכול להיות **מוצק**, **נוזל** או **גז**.',
      },
    ],
  },

  // 19. Take the air away: a real film of an alarm in a jar
  {
    layout: 'showcase',
    accent: ORANGE,
    icon: 'CircleSlash',
    eyebrow: 'Vote first · real film · page 197',
    eyebrowFr: 'Vote d’abord · vrai film · page 197',
    eyebrowHe: 'קודם מצביעים · סרט אמיתי · עמוד 197',
    title: 'Take the Air Away',
    titleFr: 'Enlève l’air',
    titleHe: 'מוציאים את האוויר',
    widget: TakeTheAirAway,
  },

  // 20. No sound in a vacuum (write): the Moon
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Moon',
    eyebrow: 'Key word · page 197',
    eyebrowFr: 'Mot clé · page 197',
    eyebrowHe: 'מילת מפתח · עמוד 197',
    title: 'No Sound in a Vacuum',
    titleFr: 'Pas de son dans le vide',
    titleHe: 'אין קול בריק',
    ratio: 40,
    inlineSvg: DIAGRAMS.VACUUM,
    content: 'This astronaut is digging. Nobody can **hear** it.',
    contentFr: 'Cet astronaute creuse. Personne ne peut l’**entendre**.',
    contentHe: 'האסטרונאוט הזה חופר. אף אחד לא יכול **לשמוע** את זה.',
    notes: [
      {
        tone: 'write',
        text: '**Vacuum:** a space with no particles. Sound cannot travel in a vacuum: there is nothing to vibrate.',
        textFr: '**Vide (vacuum) :** un espace sans particules. Le son ne voyage pas dans le vide : il n’y a rien pour vibrer.',
        textHe: '**ריק (vacuum):** מקום בלי חלקיקים. קול לא יכול לעבור בריק: אין מה שירטוט.',
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════════════
  // CLOSE
  // ════════════════════════════════════════════════════════════════════════

  // 21. Four quick questions
  {
    layout: 'callout',
    accent: PURPLE,
    icon: 'HelpCircle',
    eyebrow: 'Whiteboards',
    eyebrowFr: 'Ardoises',
    eyebrowHe: 'לוחות מחיקים',
    title: 'Four Quick Questions',
    titleFr: 'Quatre questions rapides',
    titleHe: 'ארבע שאלות מהירות',
    content: '**1** A bee buzzes. What is vibrating?\n**2** How do you make a guitar string sound **louder**?\n**3** Draw a wave. Under it, draw a **higher** sound.\n**4** Which can sound **not** go through: wood, water, air or space?',
    contentFr: '**1** Une abeille bourdonne. Qu’est-ce qui vibre ?\n**2** Comment rendre le son d’une corde de guitare **plus fort** ?\n**3** Dessine une onde. En dessous, dessine un son plus **aigu**.\n**4** Qu’est-ce que le son **ne** traverse **pas** : le bois, l’eau, l’air ou l’espace ?',
    contentHe: '**1** דבורה מזמזמת. מה רוטט?\n**2** איך עושים שמיתר של גיטרה יישמע **חזק יותר**?\n**3** ציירו גל. מתחתיו, ציירו צליל **גבוה** יותר.\n**4** דרך מה הקול **לא** יכול לעבור: עץ, מים, אוויר או חלל?',
    reveal: {
      label: 'Answers',
      labelFr: 'Réponses',
      labelHe: 'תשובות',
      answer: '**1** Its wings. **2** Pull it harder: a bigger vibration, a bigger amplitude. **3** More waves, the same height. **4** Space: it is a vacuum.',
      answerFr: '**1** Ses ailes. **2** Pince-la plus fort : une vibration plus grande, une plus grande amplitude. **3** Plus d’ondes, la même hauteur. **4** L’espace : c’est le vide.',
      answerHe: '**1** הכנפיים שלה. **2** פורטים חזק יותר: רטט גדול יותר, משרעת גדולה יותר. **3** יותר גלים, באותו גובה. **4** חלל: זה ריק.',
    },
  },

  // 22. Checklist: slide 2's goals, ticked off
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
    titleFr: 'Sais-tu faire ceci ?',
    titleHe: 'אתם יודעים לעשות את זה?',
    content: '> Check your notebook: **6 written panels** and **1 drawing**.',
    contentFr: '> Vérifie ton cahier : **6 encadrés recopiés** et **1 dessin**.',
    contentHe: '> בדקו את המחברת: **6 מסגרות מועתקות** ו**ציור אחד**.',
    items: [
      { text: 'Say what **vibrates** to make a sound.', textFr: 'Dire ce qui **vibre** pour faire un son.', textHe: 'להגיד מה **רוטט** כדי ליצור קול.' },
      { text: 'Explain how a **sound wave** gets to your ear, and why the air stays.', textFr: 'Expliquer comment une **onde sonore** arrive à ton oreille, et pourquoi l’air reste.', textHe: 'להסביר איך **גל קול** מגיע לאוזן, ולמה האוויר נשאר.' },
      { text: 'Draw a **louder** wave and a **higher** wave.', textFr: 'Dessiner une onde plus **forte** et une onde plus **aiguë**.', textHe: 'לצייר גל **חזק** יותר וגל **גבוה** יותר.' },
      { text: 'Explain why sound needs a **medium**, and why a **vacuum** is silent.', textFr: 'Expliquer pourquoi le son a besoin d’un **milieu**, et pourquoi le **vide** est silencieux.', textHe: 'להסביר למה קול צריך **תווך**, ולמה ב**ריק** יש שקט.' },
    ],
  },

  // 23. Exit: a star that really exploded (the Crab Nebula)
  {
    layout: ['game'],
    title: 'BOOM?',
    titleFr: 'BOUM ?',
    titleHe: 'בום?',
    widget: Boom,
  },
]
