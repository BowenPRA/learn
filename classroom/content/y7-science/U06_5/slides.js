// content/y7-science/U06_5/slides.js
// Year 7 Science · 6.5 Solar and Lunar Eclipses. One 50-minute period, 22 slides, the fifth and
// last topic of Unit 6 (Earth physics). Source: Learner's Book pages 222–227. Rebuilt in the look
// of 6.1 to 6.3 on 27 December 2026; the science and the computed models are those of 23 December.
//
// ENGLISH, FRENCH AND HEBREW: every string has an …Fr and an …He twin and no …Vn twin.
// The one drawing to copy (slide 8) stays in English.
//
// THE ARC (plan.js has the timings). Three goals in everyday words, the same three on the
// checklist, and one question that runs through the first half: what is the black circle?
//   Make a shadow    1 the black circle over Phan Thiết. 2 goals. 3 a hand and a phone light.
//                    4 Make a Shadow. 5 opaque, ray, shadow. 6 vote: can the Moon hide the Sun?
//   Hide the Sun     7 Hide the Sun answers 1 and 6. 8 solar eclipse, and its drawing. 9 film: the
//                    light comes back (time: the Moon moves on). 10 Where Are You Standing?
//                    11 total and partial. 12 Mr Bowen's glasses. 13 film: the black spot (size: the
//                    dark shadow is small). 14 safe glasses.
//   Darken the Moon  15 Darken the Moon. 16 lunar eclipse. 17 Why Not Every Month? 18 Solar or
//                    Lunar? 19 the book. 20 solar beside lunar. 21 checklist. 22 exit, with a film.
//
// COPY-DOWN: 4 written panels: shadow (5), solar eclipse (8), total and partial (11), lunar
// eclipse (16); and 1 drawing (8).
//
// ANSWERS open in green where the question is (components/Answers.jsx); there is no `reveal`.
// NO GIVEAWAYS. Slide 2 shows only the photo of slide 1 and an ordinary full Moon.

import { DIAGRAMS } from './diagrams.js'
import { photo } from '../U06_2/look.js'
import { Cover } from './cover.jsx'
import { TwoHands, MakeShadow, RayPicture } from './shadow.jsx'
import { CanItHide } from './vote.jsx'
import { HideSun } from './hide.jsx'
import { LightComesBack, BlackSpot, RedMoon } from './films.jsx'
import { WhereStanding } from './stand.jsx'
import { EclipseStory } from './story.jsx'
import { NeverLook, BookQuestions, SolarLunar } from './asks.jsx'
import { DarkenMoon } from './darken.jsx'
import { TwoSuns, LunarPicture } from './pictures.jsx'
import { EveryMonth } from './months.jsx'
import { EclipseGame } from './game.jsx'
import planePic from './images/plane-shadow.jpg'
import sunPic from './images/total-solar.jpg'
import moonPic from './images/full-moon.jpg'

const TEAL = '#0087a8'
const PURPLE = '#5c2483'
const ORANGE = '#c25e12'
const BLUE = '#1a5fa8'

export const slides = [
  // ════════ MAKE A SHADOW ════════

  // 1. Title and starter: a real total eclipse, and one true morning in Phan Thiết
  {
    // ['game'], not 'game': the full-page layout, with the clicker still working.
    layout: ['game'],
    title: 'Solar and Lunar Eclipses',
    titleFr: 'Éclipses de Soleil et de Lune',
    titleHe: 'ליקוי חמה וליקוי ירח',
    widget: Cover,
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
    text: 'Find out how **day** can go **dark**.',
    textFr: 'Découvrir comment le **jour** peut devenir **noir**.',
    textHe: 'לגלות איך **יום** יכול להיות **חשוך**.',
    columns: [
      { heading: 'Make a shadow', headingFr: 'Faire une ombre', headingHe: 'ליצור צל', accent: ORANGE, icon: 'Hand', widget: photo({ src: planePic, at: '45% 62%', alt: ['A dark shape on green grass', 'Une forme sombre sur l’herbe verte', 'צורה כהה על דשא ירוק'] }), caption: 'Say how a shadow is made.', captionFr: 'Dire comment se fait une ombre.', captionHe: 'להגיד איך נוצר צל.' },
      { heading: 'Hide the Sun', headingFr: 'Cacher le Soleil', headingHe: 'להסתיר את השמש', accent: BLUE, icon: 'Sun', widget: photo({ src: sunPic, alt: ['The black circle of slide 1', 'Le rond noir de la diapositive 1', 'העיגול השחור משקופית 1'] }), caption: 'Say what can hide the Sun.', captionFr: 'Dire ce qui peut cacher le Soleil.', captionHe: 'להגיד מה יכול להסתיר את השמש.' },
      { heading: 'Darken the Moon', headingFr: 'Assombrir la Lune', headingHe: 'להחשיך את הירח', accent: PURPLE, icon: 'Moon', widget: photo({ src: moonPic, alt: ['The full Moon', 'La pleine Lune', 'הירח המלא'] }), caption: 'Say what can darken the Moon.', captionFr: 'Dire ce qui peut assombrir la Lune.', captionHe: 'להגיד מה יכול להחשיך את הירח.' },
    ],
  },

  // 3. Everyone: one hand, one phone light
  {
    layout: 'showcase',
    accent: ORANGE,
    icon: 'Hand',
    eyebrow: 'Everyone · lights off',
    eyebrowFr: 'Tout le monde · lumière éteinte',
    eyebrowHe: 'כולם · מכבים את האור',
    title: 'Big Shadow, Small Shadow',
    titleFr: 'Grande ombre, petite ombre',
    titleHe: 'צל גדול, צל קטן',
    widget: TwoHands,
    caption: '**Say it** first. Then **try it**.',
    captionFr: '**Dis-le** d’abord. Puis **essaie**.',
    captionHe: 'קודם **אמרו**. אחר כך **נסו**.',
  },

  // 4. Make a Shadow: the model, in a dark room
  {
    layout: ['game'],
    title: 'Make a Shadow',
    titleFr: 'Fais une ombre',
    titleHe: 'ליצור צל',
    widget: MakeShadow,
  },

  // 5. Opaque, ray, shadow (write)
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Lightbulb',
    eyebrow: 'Key words · page 223',
    eyebrowFr: 'Mots clés · page 223',
    eyebrowHe: 'מילות מפתח · עמוד 223',
    title: 'Opaque, Ray, Shadow',
    titleFr: 'Opaque, rayon, ombre',
    titleHe: 'אטום, קרן, צל',
    ratio: 42,
    widget: RayPicture,
    notes: [
      {
        tone: 'write',
        text: 'Light travels in straight lines called **rays**. An **opaque** object does not let light through. It makes a **shadow**: a dark place behind it.',
        textFr: 'La lumière va en ligne droite : ce sont des **rayons** (rays). Un objet **opaque** ne laisse pas passer la lumière. Il fait une **ombre** (shadow) : un endroit sombre derrière lui.',
        textHe: 'האור נע בקווים ישרים שנקראים **קרניים** (rays). עצם **אטום** (opaque) לא נותן לאור לעבור. הוא יוצר **צל** (shadow): מקום חשוך מאחוריו.',
      },
    ],
  },

  // 6. Vote: can the small Moon hide the big Sun? True sizes, side by side
  {
    layout: ['game'],
    title: 'Can It Hide the Sun?',
    titleFr: 'Peut-elle cacher le Soleil ?',
    titleHe: 'הוא יכול להסתיר את השמש?',
    widget: CanItHide,
  },

  // ════════ HIDE THE SUN ════════

  // 7. Hide the Sun: from the beach and from space at the same moment
  {
    layout: ['game'],
    title: 'Hide the Sun',
    titleFr: 'Cache le Soleil',
    titleHe: 'להסתיר את השמש',
    widget: HideSun,
  },

  // 8. Solar eclipse (write + draw this)
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Sun',
    eyebrow: 'Key word · page 224',
    eyebrowFr: 'Mot clé · page 224',
    eyebrowHe: 'מילת מפתח · עמוד 224',
    title: 'Solar Eclipse',
    titleFr: 'L’éclipse de Soleil (solar eclipse)',
    titleHe: 'ליקוי חמה (solar eclipse)',
    ratio: 38,
    inlineSvg: DIAGRAMS.SOLAR_LINE,
    drawThis: true,
    notes: [
      {
        tone: 'write',
        text: '**Solar eclipse:** the Moon comes between the Sun and the Earth. The Moon’s shadow falls on the Earth.',
        textFr: '**Éclipse de Soleil (solar eclipse) :** la Lune passe entre le Soleil et la Terre. L’ombre de la Lune tombe sur la Terre.',
        textHe: '**ליקוי חמה (solar eclipse):** הירח עובר בין השמש לכדור הארץ. הצל של הירח נופל על כדור הארץ.',
      },
    ],
  },

  // 9. A real film: the light comes back, because the Moon moves on
  {
    layout: ['game'],
    title: '3:26 in the Afternoon',
    titleFr: '15 h 26, l’après-midi',
    titleHe: '3:26 אחר הצהריים',
    widget: LightComesBack,
  },

  // 10. Where Are You Standing? A, B and C
  {
    layout: ['game'],
    title: 'Where Are You Standing?',
    titleFr: 'Où es-tu ?',
    titleHe: 'איפה אתם עומדים?',
    widget: WhereStanding,
  },

  // 11. Total and partial (write)
  {
    layout: 'split',
    accent: TEAL,
    icon: 'ScanEye',
    eyebrow: 'Key words · page 224',
    eyebrowFr: 'Mots clés · page 224',
    eyebrowHe: 'מילות מפתח · עמוד 224',
    title: 'Total and Partial',
    titleFr: 'Totale et partielle (total, partial)',
    titleHe: 'מלא וחלקי (total, partial)',
    ratio: 40,
    widget: TwoSuns,
    notes: [
      {
        tone: 'write',
        text: '**Total** eclipse: all of the Sun is hidden. You are in the dark middle of the shadow.\n**Partial** eclipse: a part of the Sun is hidden. You are in the pale edge.',
        textFr: 'Éclipse **totale** (total) : tout le Soleil est caché. Tu es dans le centre noir de l’ombre.\nÉclipse **partielle** (partial) : une partie du Soleil est cachée. Tu es dans le bord pâle.',
        textHe: 'ליקוי **מלא** (total): כל השמש מוסתרת. אתם באמצע הכהה של הצל.\nליקוי **חלקי** (partial): חלק מהשמש מוסתר. אתם בשוליים הבהירים.',
      },
    ],
  },

  // 12. What happens next? Mr Bowen looks for his glasses
  {
    layout: 'showcase',
    accent: ORANGE,
    icon: 'Sparkles',
    eyebrow: 'What happens next?',
    eyebrowFr: 'Que se passe-t-il ensuite ?',
    eyebrowHe: 'מה יקרה אחר כך?',
    title: 'Mr Bowen Watches the Eclipse',
    titleFr: 'M. Bowen regarde l’éclipse',
    titleHe: 'מר בואן צופה בליקוי',
    widget: EclipseStory,
  },

  // 13. A real film from space: the dark shadow is small, so one place waits long
  {
    layout: ['game'],
    title: 'The Black Spot',
    titleFr: 'La tache noire',
    titleHe: 'הכתם השחור',
    widget: BlackSpot,
  },

  // 14. Eye safety: which glasses are safe?
  {
    layout: ['game'],
    title: 'Never Look at the Sun',
    titleFr: 'Ne regarde jamais le Soleil',
    titleHe: 'לעולם אל תסתכלו על השמש',
    widget: NeverLook,
  },

  // ════════ DARKEN THE MOON ════════

  // 15. Darken the Moon: the Earth in the middle, its shadow, and why the Moon goes red
  {
    layout: ['game'],
    title: 'Darken the Moon',
    titleFr: 'Assombris la Lune',
    titleHe: 'להחשיך את הירח',
    widget: DarkenMoon,
  },

  // 16. Lunar eclipse (write)
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Moon',
    eyebrow: 'Key word · page 225',
    eyebrowFr: 'Mot clé · page 225',
    eyebrowHe: 'מילת מפתח · עמוד 225',
    title: 'Lunar Eclipse',
    titleFr: 'L’éclipse de Lune (lunar eclipse)',
    titleHe: 'ליקוי ירח (lunar eclipse)',
    ratio: 40,
    widget: LunarPicture,
    notes: [
      {
        tone: 'write',
        text: '**Lunar eclipse:** the Earth comes between the Sun and the Moon. The Earth’s shadow falls on the Moon.',
        textFr: '**Éclipse de Lune (lunar eclipse) :** la Terre passe entre le Soleil et la Lune. L’ombre de la Terre tombe sur la Lune.',
        textHe: '**ליקוי ירח (lunar eclipse):** כדור הארץ עובר בין השמש לירח. הצל של כדור הארץ נופל על הירח.',
      },
    ],
  },

  // 17. Why Not Every Month?
  {
    layout: ['game'],
    title: 'Why Not Every Month?',
    titleFr: 'Pourquoi pas chaque mois ?',
    titleHe: 'למה לא בכל חודש?',
    widget: EveryMonth,
  },

  // 18. Solar or Lunar? the whole class standing
  {
    layout: ['game'],
    title: 'Solar or Lunar?',
    titleFr: 'Solaire ou lunaire ?',
    titleHe: 'חמה או ירח?',
    widget: EclipseGame,
  },

  // ════════ CLOSE ════════

  // 19. The book's Questions 1–4
  {
    layout: 'showcase',
    accent: PURPLE,
    icon: 'BookOpen',
    eyebrow: 'Your book · page 226',
    eyebrowFr: 'Ton livre · page 226',
    eyebrowHe: 'הספר שלכם · עמוד 226',
    title: 'Questions 1 to 4',
    titleFr: 'Questions 1 à 4',
    titleHe: 'שאלות 1 עד 4',
    widget: BookQuestions,
  },

  // 20. Put it together: solar beside lunar
  {
    layout: 'showcase',
    accent: TEAL,
    icon: 'Table',
    eyebrow: 'Whiteboards · two answers a row',
    eyebrowFr: 'Ardoises · deux réponses par ligne',
    eyebrowHe: 'לוחות מחיקים · שתי תשובות בשורה',
    title: 'Solar Beside Lunar',
    titleFr: 'Solaire et lunaire',
    titleHe: 'ליקוי חמה מול ליקוי ירח',
    widget: SolarLunar,
    caption: '**Write** both answers of a row. Then press it.',
    captionFr: '**Écris** les deux réponses d’une ligne. Puis clique.',
    captionHe: '**כתבו** את שתי התשובות של השורה. אחר כך לחצו.',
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
    content: '> Check your notebook: **4 written panels** and **1 drawing**.',
    contentFr: '> Vérifie ton cahier : **4 encadrés recopiés** et **1 dessin**.',
    contentHe: '> בדקו את המחברת: **4 מסגרות מועתקות** ו**ציור אחד**.',
    items: [
      { text: 'Say how an **opaque** object makes a **shadow**.', textFr: 'Dire comment un objet **opaque** fait une **ombre**.', textHe: 'להגיד איך עצם **אטום** יוצר **צל**.' },
      { text: 'Draw a **solar eclipse** and say where it is **total** or **partial**.', textFr: 'Dessiner une **éclipse de Soleil** et dire où elle est **totale** ou **partielle**.', textHe: 'לצייר **ליקוי חמה** ולהגיד איפה הוא **מלא** ואיפה **חלקי**.' },
      { text: 'Explain a **lunar eclipse**, and why there is not one every month.', textFr: 'Expliquer une **éclipse de Lune**, et pourquoi il n’y en a pas chaque mois.', textHe: 'להסביר **ליקוי ירח**, ולמה הוא לא קורה בכל חודש.' },
    ],
  },

  // 22. Exit: New Year’s Eve 2028. A real film of a lunar eclipse
  {
    layout: ['game'],
    title: 'New Year’s Eve, 2028',
    titleFr: 'Le 31 décembre 2028',
    titleHe: 'ליל השנה החדשה, 2028',
    widget: RedMoon,
  },
]
