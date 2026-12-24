// content/y7-science/U06_5/slides.js
// Year 7 Science · 6.5 Solar and Lunar Eclipses. One 50-minute period, the fifth and last
// topic of Unit 6 (Earth physics). Source: Learner's Book pages 222–227.
//
// ENGLISH, FRENCH AND HEBREW, like 5.4–6.4: every string has an …Fr and an …He
// twin and no …Vn twin. The diagrams stay in English.
//
// THE ARC (plan.js has the timings). Three goals in everyday words, the same three
// on the checklist:
//   Make a shadow    The starter: Phan Thiết goes dark in the morning. A hand and a phone light.
//                    Make a Shadow. Opaque, ray, shadow. Vote: can the small Moon hide the Sun?
//   Hide the Sun     Hide the Sun (the answer, and back to the starter). Solar eclipse, and the
//                    drawing. Where Are You Standing? Total and partial. Mr Bowen's glasses. Safety.
//   Darken the Moon  The Earth in the middle. Darken the Moon. Lunar eclipse. Why Not Every
//                    Month? Solar or Lunar? Questions 1–4. Solar beside lunar. Exit.
//
// COPY-DOWN: 4 written panels — shadow (5), solar eclipse (8), total and partial (10), lunar
// eclipse (15) — and 1 drawing (8).
//
// NO GIVEAWAYS. Slide 2 shows no eclipse, or it would answer the vote (6) and the question
// about the colour of the Moon (14).

import { DIAGRAMS } from './diagrams.js'
import { MakeShadow } from './shadow.jsx'
import { HideSun } from './hide.jsx'
import { WhereStanding } from './stand.jsx'
import { DarkenMoon } from './darken.jsx'
import { EveryMonth } from './months.jsx'
import { EclipseStory } from './story.jsx'
import { EclipseGame } from './game.jsx'
import { SolarLunarTable } from './table.jsx'

const TEAL = '#0087a8'
const PURPLE = '#5c2483'
const ORANGE = '#c25e12'
const GREEN = '#4a8b23'
const BLUE = '#1a5fa8'
const RED = '#b3261e'
const NIGHT = '#22315f'

export const slides = [
  // ════════════════════════════════════════════════════════════════════════
  // MAKE A SHADOW
  // ════════════════════════════════════════════════════════════════════════

  // 1. Hero + starter: a real morning in Phan Thiết
  {
    layout: 'hero',
    color: NIGHT,
    icon: 'Sun',
    brand: 'Year 7 Science',
    brandFr: 'Sciences 7e année',
    brandHe: 'מדעים · Year 7',
    eyebrow: '6.5 · Earth physics',
    eyebrowFr: '6.5 · Physique de la Terre',
    eyebrowHe: '6.5 · פיזיקה של כדור הארץ',
    title: 'Solar and Lunar Eclipses',
    titleFr: 'Éclipses de Soleil et de Lune',
    titleHe: 'ליקוי חמה וליקוי ירח',
    card: {
      icon: 'Pencil',
      badge: 'Starter · draw it',
      badgeFr: 'Pour commencer · dessine',
      badgeHe: 'משימת פתיחה · ציירו',
      text: 'Phan Thiết, 1995. It is a **quarter past 11 in the morning**. The sky goes **dark** for almost 2 minutes. What happened? Draw it.',
      textFr: 'Phan Thiết, 1995. Il est **11 heures et quart du matin**. Il fait **noir** pendant presque 2 minutes. Que s’est-il passé ? Dessine.',
      textHe: 'העיר פאן תייט, 1995. השעה **אחת-עשרה ורבע בבוקר**. השמיים **מחשיכים** לכמעט 2 דקות. מה קרה? ציירו.',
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
    text: 'Find out how **day** can go **dark**.',
    textFr: 'Découvrir comment le **jour** peut devenir **noir**.',
    textHe: 'לגלות איך **יום** יכול להיות **חשוך**.',
    columns: [
      { heading: 'Make a shadow', headingFr: 'Faire une ombre', headingHe: 'ליצור צל', accent: ORANGE, icon: 'Hand', inlineSvg: DIAGRAMS.PIC_SHADOW, caption: 'Say how a shadow is made.', captionFr: 'Dire comment se fait une ombre.', captionHe: 'להגיד איך נוצר צל.' },
      { heading: 'Hide the Sun', headingFr: 'Cacher le Soleil', headingHe: 'להסתיר את השמש', accent: BLUE, icon: 'Sun', inlineSvg: DIAGRAMS.PIC_SUN, caption: 'Say what can hide the Sun.', captionFr: 'Dire ce qui peut cacher le Soleil.', captionHe: 'להגיד מה יכול להסתיר את השמש.' },
      { heading: 'Darken the Moon', headingFr: 'Assombrir la Lune', headingHe: 'להחשיך את הירח', accent: PURPLE, icon: 'Moon', inlineSvg: DIAGRAMS.PIC_MOON, caption: 'Say what can darken the Moon.', captionFr: 'Dire ce qui peut assombrir la Lune.', captionHe: 'להגיד מה יכול להחשיך את הירח.' },
    ],
  },

  // 3. Everyone: one hand, one phone light
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'Hand',
    eyebrow: 'Everyone · lights off',
    eyebrowFr: 'Tout le monde · lumière éteinte',
    eyebrowHe: 'כולם · מכבים את האור',
    title: 'Big Shadow, Small Shadow',
    titleFr: 'Grande ombre, petite ombre',
    titleHe: 'צל גדול, צל קטן',
    ratio: 40,
    inlineSvg: DIAGRAMS.TWO_HANDS,
    content: 'One phone light, one hand, one wall.\n\nWhen is the shadow **bigger**: **A** or **B**?\n\n**Say it** first. Then **try it**.',
    contentFr: 'La lumière d’un téléphone, une main, un mur.\n\nQuand l’ombre est-elle **plus grande** : **A** ou **B** ?\n\n**Dis-le** d’abord. Puis **essaie**.',
    contentHe: 'פנס של טלפון, יד אחת, קיר אחד.\n\nמתי הצל **גדול יותר**: **A** או **B**?\n\nקודם **אמרו**. אחר כך **נסו**.',
  },

  // 4. Make a Shadow: the model
  {
    layout: 'showcase',
    accent: ORANGE,
    icon: 'Lightbulb',
    eyebrow: 'Predict · page 223',
    eyebrowFr: 'Prédis · page 223',
    eyebrowHe: 'נחשו · עמוד 223',
    title: 'Make a Shadow',
    titleFr: 'Fais une ombre',
    titleHe: 'ליצור צל',
    widget: MakeShadow,
    caption: 'Before each press, **draw the shadow** in the air with your finger.',
    captionFr: 'Avant chaque clic, **dessine l’ombre** en l’air avec ton doigt.',
    captionHe: 'לפני כל לחיצה, **ציירו את הצל** באוויר עם האצבע.',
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
    inlineSvg: DIAGRAMS.PLANE,
    notes: [
      {
        tone: 'write',
        text: 'Light travels in straight lines called **rays**. An **opaque** object does not let light through. It makes a **shadow**: a dark place behind it.',
        textFr: 'La lumière va en ligne droite : ce sont des **rayons** (rays). Un objet **opaque** ne laisse pas passer la lumière. Il fait une **ombre** (shadow) : un endroit sombre derrière lui.',
        textHe: 'האור נע בקווים ישרים שנקראים **קרניים** (rays). עצם **אטום** (opaque) לא נותן לאור לעבור. הוא יוצר **צל** (shadow): מקום חשוך מאחוריו.',
      },
    ],
  },

  // 6. Vote: can the small Moon hide the big Sun?
  {
    layout: 'compare',
    accent: PURPLE,
    icon: 'Hand',
    vote: true,
    eyebrow: 'Vote with one hand',
    eyebrowFr: 'Vote avec une main',
    eyebrowHe: 'הצביעו ביד אחת',
    title: 'Can It Hide the Sun?',
    titleFr: 'Peut-elle cacher le Soleil ?',
    titleHe: 'הוא יכול להסתיר את השמש?',
    text: 'The Sun is about **400 times wider** than the Moon. Can the Moon hide **all** of it?',
    textFr: 'Le Soleil est environ **400 fois plus large** que la Lune. Peut-elle le cacher **tout entier** ?',
    textHe: 'השמש **רחבה בערך פי 400** מהירח. האם הירח יכול להסתיר את **כולה**?',
    columns: [
      { heading: 'A · left hand up', headingFr: 'A · main gauche levée', headingHe: 'A · יד שמאל למעלה', accent: BLUE, icon: 'Hand', inlineSvg: DIAGRAMS.ANS_YES },
      { heading: 'B · right hand up', headingFr: 'B · main droite levée', headingHe: 'B · יד ימין למעלה', accent: ORANGE, icon: 'Hand', inlineSvg: DIAGRAMS.ANS_NO },
    ],
  },

  // ════════════════════════════════════════════════════════════════════════
  // HIDE THE SUN
  // ════════════════════════════════════════════════════════════════════════

  // 7. Hide the Sun: from the beach and from space at the same moment
  {
    layout: 'showcase',
    accent: BLUE,
    icon: 'Sun',
    eyebrow: 'Phan Thiết, 24 October 1995',
    eyebrowFr: 'Phan Thiết, 24 octobre 1995',
    eyebrowHe: 'פאן תייט, 24 באוקטובר 1995',
    title: 'Hide the Sun',
    titleFr: 'Cache le Soleil',
    titleHe: 'להסתיר את השמש',
    widget: HideSun,
    caption: 'Before each press, say what happens to **the Sun** and to **the day**.',
    captionFr: 'Avant chaque clic, dis ce qui arrive **au Soleil** et **au jour**.',
    captionHe: 'לפני כל לחיצה, אמרו מה יקרה ל**שמש** ומה יקרה ל**יום**.',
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

  // 9. Where Are You Standing?
  {
    layout: 'showcase',
    accent: BLUE,
    icon: 'MapPin',
    eyebrow: 'All, a part, or none?',
    eyebrowFr: 'Tout, une partie ou rien ?',
    eyebrowHe: 'הכול, חלק או כלום?',
    title: 'Where Are You Standing?',
    titleFr: 'Où es-tu ?',
    titleHe: 'איפה אתם עומדים?',
    widget: WhereStanding,
    caption: 'Before each press, say how much of the Sun is **hidden**.',
    captionFr: 'Avant chaque clic, dis quelle part du Soleil est **cachée**.',
    captionHe: 'לפני כל לחיצה, אמרו כמה מהשמש **מוסתר**.',
  },

  // 10. Total and partial (write)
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
    inlineSvg: DIAGRAMS.TOTAL_PARTIAL,
    notes: [
      {
        tone: 'write',
        text: '**Total** eclipse: all of the Sun is hidden. You are in the dark middle of the shadow.\n**Partial** eclipse: a part of the Sun is hidden. You are in the pale edge.',
        textFr: 'Éclipse **totale** (total) : tout le Soleil est caché. Tu es dans le centre noir de l’ombre.\nÉclipse **partielle** (partial) : une partie du Soleil est cachée. Tu es dans le bord pâle.',
        textHe: 'ליקוי **מלא** (total): כל השמש מוסתרת. אתם באמצע הכהה של הצל.\nליקוי **חלקי** (partial): חלק מהשמש מוסתר. אתם בשוליים הבהירים.',
      },
    ],
  },

  // 11. What happens next? Mr Bowen looks for his glasses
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
    caption: 'Before each press, **predict** what happens.',
    captionFr: 'Avant chaque clic, **prédis** la suite.',
    captionHe: 'לפני כל לחיצה, **נחשו** מה יקרה.',
  },

  // 12. Eye safety
  {
    layout: 'split',
    accent: RED,
    icon: 'AlertTriangle',
    eyebrow: 'Safety · page 225',
    eyebrowFr: 'Sécurité · page 225',
    eyebrowHe: 'בטיחות · עמוד 225',
    title: 'Never Look at the Sun',
    titleFr: 'Ne regarde jamais le Soleil',
    titleHe: 'לעולם אל תסתכלו על השמש',
    ratio: 40,
    inlineSvg: DIAGRAMS.GLASSES,
    content: '**Not even in an eclipse.** The light can damage your eyes **for ever**.\n\nUse special **eclipse glasses**.\n\nSunglasses are **not** safe.',
    contentFr: '**Même pendant une éclipse.** La lumière peut abîmer tes yeux **pour toujours**.\n\nMets des **lunettes d’éclipse** spéciales.\n\nDes lunettes de soleil **ne suffisent pas**.',
    contentHe: '**גם לא בזמן ליקוי.** האור יכול לפגוע בעיניים **לתמיד**.\n\nהשתמשו ב**משקפי ליקוי** מיוחדים.\n\nמשקפי שמש רגילים **לא** בטוחים.',
  },

  // ════════════════════════════════════════════════════════════════════════
  // DARKEN THE MOON
  // ════════════════════════════════════════════════════════════════════════

  // 13. The question: the Earth in the middle
  {
    layout: 'showcase',
    accent: PURPLE,
    icon: 'HelpCircle',
    eyebrow: 'Whiteboards · draw the shadow',
    eyebrowFr: 'Ardoises · dessine l’ombre',
    eyebrowHe: 'לוחות מחיקים · ציירו את הצל',
    title: 'Now the Earth Is in the Middle',
    titleFr: 'Maintenant, la Terre est au milieu',
    titleHe: 'עכשיו כדור הארץ באמצע',
    inlineSvg: DIAGRAMS.SWAP,
    caption: 'Where does the Earth’s **shadow** go? What happens to the **Moon**?',
    captionFr: 'Où va l’**ombre** de la Terre ? Qu’arrive-t-il à la **Lune** ?',
    captionHe: 'לאן הולך ה**צל** של כדור הארץ? מה קורה ל**ירח**?',
  },

  // 14. Darken the Moon
  {
    layout: 'showcase',
    accent: PURPLE,
    icon: 'Moon',
    eyebrow: 'Predict · page 225',
    eyebrowFr: 'Prédis · page 225',
    eyebrowHe: 'נחשו · עמוד 225',
    title: 'Darken the Moon',
    titleFr: 'Assombris la Lune',
    titleHe: 'להחשיך את הירח',
    widget: DarkenMoon,
    caption: 'Before each press, say what **the Moon** will look like.',
    captionFr: 'Avant chaque clic, dis à quoi **la Lune** va ressembler.',
    captionHe: 'לפני כל לחיצה, אמרו איך **הירח** ייראה.',
  },

  // 15. Lunar eclipse (write)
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
    inlineSvg: DIAGRAMS.LUNAR_LINE,
    notes: [
      {
        tone: 'write',
        text: '**Lunar eclipse:** the Earth comes between the Sun and the Moon. The Earth’s shadow falls on the Moon.',
        textFr: '**Éclipse de Lune (lunar eclipse) :** la Terre passe entre le Soleil et la Lune. L’ombre de la Terre tombe sur la Lune.',
        textHe: '**ליקוי ירח (lunar eclipse):** כדור הארץ עובר בין השמש לירח. הצל של כדור הארץ נופל על הירח.',
      },
    ],
  },

  // 16. Why Not Every Month?
  {
    layout: 'showcase',
    accent: BLUE,
    icon: 'Repeat',
    eyebrow: 'Hit or miss? · page 225',
    eyebrowFr: 'Touché ou raté ? · page 225',
    eyebrowHe: 'פגיעה או פספוס? · עמוד 225',
    title: 'Why Not Every Month?',
    titleFr: 'Pourquoi pas chaque mois ?',
    titleHe: 'למה לא בכל חודש?',
    widget: EveryMonth,
    caption: 'The Moon goes round us every month. Before each press, call **hit** or **miss**!',
    captionFr: 'La Lune tourne autour de nous chaque mois. Avant chaque clic, crie **touché** ou **raté** !',
    captionHe: 'הירח מקיף אותנו בכל חודש. לפני כל לחיצה, קראו **פגיעה** או **פספוס**!',
  },

  // 17. Solar or Lunar? the whole class standing
  {
    layout: 'showcase',
    accent: GREEN,
    icon: 'Trophy',
    eyebrow: 'A game · everyone stands',
    eyebrowFr: 'Un jeu · tout le monde debout',
    eyebrowHe: 'משחק · כולם עומדים',
    title: 'Solar or Lunar?',
    titleFr: 'Solaire ou lunaire ?',
    titleHe: 'חמה או ירח?',
    widget: EclipseGame,
    caption: 'The last ones standing win a **prize ticket**!',
    captionFr: 'Les derniers debout gagnent un **ticket** !',
    captionHe: 'מי שנשאר עומד אחרון זוכה ב**כרטיס פרס**!',
  },

  // ════════════════════════════════════════════════════════════════════════
  // CLOSE
  // ════════════════════════════════════════════════════════════════════════

  // 18. The book's Questions 1–4
  {
    layout: 'callout',
    accent: PURPLE,
    icon: 'BookOpen',
    eyebrow: 'Your book · page 226',
    eyebrowFr: 'Ton livre · page 226',
    eyebrowHe: 'הספר שלכם · עמוד 226',
    title: 'Questions 1 to 4',
    titleFr: 'Questions 1 à 4',
    titleHe: 'שאלות 1 עד 4',
    content: '**1** and **2** Write the letter: which one is **in the middle**?\n**3** Start with: “Because the Moon must be between…”\n**4** Where is the **Moon** when we see it go red?',
    contentFr: '**1** et **2** Écris la lettre : qui est **au milieu** ?\n**3** Commence par : Because the Moon must be between…\n**4** Où est la **Lune** quand on la voit rouge ?',
    contentHe: 'שאלות **1** ו-**2**: כתבו את האות. מי **באמצע**?\nשאלה **3**: התחילו כך: Because the Moon must be between…\nשאלה **4**: איפה **הירח** כשרואים אותו אדום?',
    reveal: {
      label: 'Answers',
      labelFr: 'Réponses',
      labelHe: 'תשובות',
      answer: '**1** C. **2** B. **3** The Moon must be between us and the Sun, and we see the Sun only in the **day**. **4** False: the Moon is behind the Earth, on the **night** side.',
      answerFr: '**1** C. **2** B. **3** La Lune doit être entre nous et le Soleil, et on ne voit le Soleil que le **jour**. **4** Faux : la Lune est derrière la Terre, du côté de la **nuit**.',
      answerHe: 'שאלה **1**: C. שאלה **2**: B. שאלה **3**: הירח צריך להיות בינינו לבין השמש, ואת השמש רואים רק ב**יום**. שאלה **4**: לא נכון. הירח מאחורי כדור הארץ, בצד של ה**לילה**.',
    },
  },

  // 19. Put it together: solar beside lunar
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
    widget: SolarLunarTable,
    caption: '**Write** both answers. Then we show the row.',
    captionFr: '**Écris** les deux réponses. Puis on montre la ligne.',
    captionHe: '**כתבו** את שתי התשובות. אחר כך נראה את השורה.',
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
    content: '> Check your notebook: **4 written panels** and **1 drawing**.',
    contentFr: '> Vérifie ton cahier : **4 encadrés recopiés** et **1 dessin**.',
    contentHe: '> בדקו את המחברת: **4 מסגרות מועתקות** ו**ציור אחד**.',
    items: [
      { text: 'Say how an **opaque** object makes a **shadow**.', textFr: 'Dire comment un objet **opaque** fait une **ombre**.', textHe: 'להגיד איך עצם **אטום** יוצר **צל**.' },
      { text: 'Draw a **solar eclipse** and say where it is **total** or **partial**.', textFr: 'Dessiner une **éclipse de Soleil** et dire où elle est **totale** ou **partielle**.', textHe: 'לצייר **ליקוי חמה** ולהגיד איפה הוא **מלא** ואיפה **חלקי**.' },
      { text: 'Explain a **lunar eclipse**, and why there is not one every month.', textFr: 'Expliquer une **éclipse de Lune**, et pourquoi il n’y en a pas chaque mois.', textHe: 'להסביר **ליקוי ירח**, ולמה הוא לא קורה בכל חודש.' },
    ],
  },

  // 21. Exit: New Year's Eve 2028
  {
    layout: 'hero',
    color: NIGHT,
    icon: 'Moon',
    eyebrow: 'Exit question',
    eyebrowFr: 'Question de sortie',
    eyebrowHe: 'שאלת יציאה',
    title: 'New Year’s Eve, 2028',
    titleFr: 'Le 31 décembre 2028',
    titleHe: 'ליל השנה החדשה, 2028',
    subtitle: 'Just before **midnight**, the Moon over Hội An will go **red**. Draw the **Sun**, the **Earth** and the **Moon** in the right order.',
    subtitleFr: 'Juste avant **minuit**, la Lune sera **rouge** à Hội An. Dessine le **Soleil**, la **Terre** et la **Lune** dans le bon ordre.',
    subtitleHe: 'רגע לפני **חצות**, הירח מעל הוי אן יהיה **אדום**. ציירו את **השמש**, את **כדור הארץ** ואת **הירח** בסדר הנכון.',
    reveal: {
      label: 'Answer',
      labelFr: 'Réponse',
      labelHe: 'תשובה',
      answer: 'Sun, **Earth**, Moon, in a line: a total **lunar eclipse**.',
      answerFr: 'Soleil, **Terre**, Lune, en ligne : une **éclipse de Lune** totale.',
      answerHe: 'שמש, **כדור הארץ**, ירח, בקו ישר: **ליקוי ירח** מלא.',
    },
  },
]
