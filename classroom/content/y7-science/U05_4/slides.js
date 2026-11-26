// content/y7-science/U05_4/slides.js
// Year 7 Science · 5.4 Using the properties of materials to separate mixtures.
// One 50-minute period, after 5.3 (Metal mixtures). Source: Learner's Book
// pages 169–172; Workbook Exercise 5.4 (kept for practice).
//
// ENGLISH, FRENCH AND HEBREW: every string has an …Fr and an …He twin and no
// …Vn twin (Hebrew added 26 November at Bowen's request; it runs right to left,
// and the widgets carry theirs through words.js). The diagrams stay in English.
//
// THE ARC (plan.js has the timings). Three goals in everyday words, the same
// three on the checklist:
//   Spot      the starter: dry rice and peas, how would you separate them?
//             What's Different? (four mixtures, a press each: a magnet, a
//             sieve, a warm place, and sandy salty water: today). Separating a
//             mixture: use a property that is different.
//   Choose    Sandy, salty water: how do you get the sand out? (a question on
//             its own). Filter, with a real filter funnel. Draw the filter
//             funnel, filter paper and conical flask. Vote: is the clear liquid
//             pure water? No: the salt dissolved. A phin is a filter too.
//             Heating safely in an evaporating basin; salt fields in Vietnam.
//   Stay safe Good Idea or Bad Idea? with the whole class standing. Mr Bowen's
//             red soup: why is the water on the lid not red? Follow the Steam
//             (the book's condenser). Condenser. Questions 1–3. Put it
//             together: carbon and salt, three cards in order. Exit: drinking
//             water from the sea.
//
// COPY-DOWN: 5 written panels — separating a mixture (4), filter (6), dissolve
// (9), heating safely (11), condenser (16) — and 1 drawing (7). Each panel is
// the definition only; a line that goes with it sits underneath, to read.
//
// WRITING RULE (the 2.5 density): one hook line, short sentences, and the body
// never repeats the write note, a label or the caption.

import { DIAGRAMS } from './diagrams.js'
import { WhatsDifferent } from './spot.jsx'
import { GoodOrBad } from './game.jsx'
import { SoupStory } from './story.jsx'
import { FollowTheSteam } from './steam.jsx'
import phin from './images/phin.jpg'

const TEAL = '#0087a8'
const PURPLE = '#5c2483'
const ORANGE = '#c25e12'
const GREEN = '#4a8b23'
const BLUE = '#1a5fa8'

export const slides = [
  // ════════════════════════════════════════════════════════════════════════
  // SPOT — what is different
  // ════════════════════════════════════════════════════════════════════════

  // 1. Hero + starter: dry rice and peas (the book's Getting started, Question 2)
  {
    layout: 'hero',
    color: TEAL,
    icon: 'FlaskConical',
    brand: 'Year 7 Science',
    brandFr: 'Sciences 7e année',
    brandHe: 'מדעים · Year 7',
    eyebrow: '5.4 · Properties of materials',
    eyebrowFr: '5.4 · Propriétés des matériaux',
    eyebrowHe: '5.4 · תכונות של חומרים',
    title: 'Separating Mixtures',
    titleFr: 'Séparer des mélanges',
    titleHe: 'הפרדת תערובות',
    card: {
      icon: 'Pencil',
      badge: 'Starter · write your idea',
      badgeFr: 'Pour commencer · écris ton idée',
      badgeHe: 'משימת פתיחה · כתבו רעיון',
      text: 'Dry **rice** and **peas** are mixed together. How could you **separate** them? Write **one** way.',
      textFr: 'Du **riz** sec et des **petits pois** sont mélangés. Comment les **séparer** ? Écris **une** idée.',
      textHe: '**אורז** יבש ו**אפונה** מעורבבים יחד. איך אפשר **להפריד** ביניהם? כתבו דרך **אחת**.',
    },
  },

  // 2. Today's goals (the checklist on slide 19 ticks off the same three)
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
    text: 'Find out how to take a **mixture** apart, and do it **safely**.',
    textFr: 'Découvrir comment séparer un **mélange**, et le faire **sans danger**.',
    textHe: 'לגלות איך מפרידים **תערובת**, ולעשות את זה **בבטחה**.',
    columns: [
      {
        heading: 'Spot',
        headingFr: 'Repérer',
        headingHe: 'לזהות',
        accent: TEAL,
        icon: 'Search',
        inlineSvg: DIAGRAMS.PIC_SPOT,
        caption: 'Spot what is different in a mixture.',
        captionFr: 'Repérer ce qui est différent.',
        captionHe: 'לזהות מה שונה בתערובת.',
      },
      {
        heading: 'Choose',
        headingFr: 'Choisir',
        headingHe: 'לבחור',
        accent: ORANGE,
        icon: 'FlaskConical',
        inlineSvg: DIAGRAMS.PIC_CHOOSE,
        caption: 'Choose the right equipment.',
        captionFr: 'Choisir le bon matériel.',
        captionHe: 'לבחור את הציוד הנכון.',
      },
      {
        heading: 'Stay safe',
        headingFr: 'Sans danger',
        headingHe: 'בבטחה',
        accent: GREEN,
        icon: 'ShieldCheck',
        inlineSvg: DIAGRAMS.PIC_SAFE,
        caption: 'Separate a mixture safely.',
        captionFr: 'Séparer un mélange sans danger.',
        captionHe: 'להפריד תערובת בבטחה.',
      },
    ],
  },

  // 3. What's Different? Four mixtures, a press each (B is the starter)
  {
    layout: 'showcase',
    accent: TEAL,
    icon: 'Search',
    eyebrow: 'Say it first · 2.7 and page 170',
    eyebrowFr: 'Dis-le d’abord · 2.7 et page 170',
    eyebrowHe: 'אמרו קודם · 2.7 ועמוד 170',
    title: 'What’s Different?',
    titleFr: 'Quelle est la différence ?',
    titleHe: 'מה שונה?',
    widget: WhatsDifferent,
    caption: 'Before each press, say **what is different** and **how** to get them apart.',
    captionFr: 'Avant chaque clic, dis **ce qui est différent** et **comment** les séparer.',
    captionHe: 'לפני כל לחיצה, אמרו **מה שונה** ו**איך** להפריד ביניהם.',
  },

  // 4. Separating a mixture (write), with 2.7's magnet
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Atom',
    eyebrow: 'Key idea · page 170',
    eyebrowFr: 'Idée clé · page 170',
    eyebrowHe: 'רעיון מפתח · עמוד 170',
    title: 'Separating a Mixture',
    titleFr: 'Séparer un mélange',
    titleHe: 'הפרדת תערובת',
    ratio: 45,
    inlineSvg: DIAGRAMS.SEPARATE,
    content: 'In 2.7 a **magnet** pulled the iron out of the sulfur.',
    contentFr: 'En 2.7, un **aimant** a sorti le fer du soufre.',
    contentHe: 'ביחידה 2.7 **מגנט** הוציא את הברזל מהגופרית.',
    notes: [
      {
        tone: 'write',
        text: '**Separating a mixture:** use a property that is different for each substance.',
        textFr: '**Séparer un mélange :** utiliser une propriété différente pour chaque substance.',
        textHe: '**הפרדת תערובת (separating a mixture):** משתמשים בתכונה שונה לכל חומר.',
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════════════
  // CHOOSE — filter, then evaporate
  // ════════════════════════════════════════════════════════════════════════

  // 5. The question on its own (Think like a scientist, page 171)
  {
    layout: 'statement',
    accent: PURPLE,
    eyebrow: 'Pairs · 1 minute · page 171',
    eyebrowFr: 'En binôme · 1 minute · page 171',
    eyebrowHe: 'בזוגות · דקה אחת · עמוד 171',
    title: 'Sandy, Salty Water',
    titleFr: 'De l’eau avec du sable et du sel',
    titleHe: 'מים עם חול ומלח',
    text: 'Sand and salt are mixed in water. How do you get the **sand** out?',
    textFr: 'Du sable et du sel sont mélangés dans de l’eau. Comment sortir le **sable** ?',
    textHe: 'חול ומלח מעורבבים במים. איך מוציאים את ה**חול**?',
    sub: 'What is **different** about sand and water?',
    subFr: 'Qu’est-ce qui est **différent** entre le sable et l’eau ?',
    subHe: 'מה **שונה** בין החול למים?',
  },

  // 6. Filter (write), with a real filter funnel
  {
    layout: 'split',
    accent: TEAL,
    icon: 'FlaskConical',
    eyebrow: 'Key word · page 171',
    eyebrowFr: 'Mot clé · page 171',
    eyebrowHe: 'מילת מפתח · עמוד 171',
    title: 'Filter',
    titleFr: 'Filtrer (filter)',
    titleHe: 'לסנן (filter)',
    ratio: 45,
    inlineSvg: DIAGRAMS.FILTER,
    content: 'Filter paper has **tiny holes**. Water fits through them. Sand does not.',
    contentFr: 'Le papier filtre a de **minuscules trous**. L’eau passe par les trous. Le sable, non.',
    contentHe: 'בנייר סינון יש **חורים זעירים**. המים עוברים דרכם. החול לא.',
    notes: [
      {
        tone: 'write',
        text: '**Filter:** pour a mixture through filter paper. The liquid goes through. Bits of solid stay in the paper.',
        textFr: '**Filtrer (filter) :** verser un mélange à travers du papier filtre. Le liquide passe. Les morceaux de solide restent dans le papier.',
        textHe: '**לסנן (filter):** שופכים תערובת דרך נייר סינון. הנוזל עובר. חתיכות של מוצק נשארות בנייר.',
      },
    ],
  },

  // 7. Draw this: the book's three key words (page 171)
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'Pencil',
    eyebrow: 'Draw this · page 171',
    eyebrowFr: 'À dessiner · page 171',
    eyebrowHe: 'ציירו · עמוד 171',
    title: 'Filtering',
    titleFr: 'La filtration',
    titleHe: 'סינון',
    ratio: 45,
    inlineSvg: DIAGRAMS.DRAW_FILTER,
    drawThis: true,
    content: 'Copy the drawing and its **5 labels**.',
    contentFr: 'Recopie le dessin et ses **5 légendes**.',
    contentHe: 'העתיקו את הציור ואת **5 התוויות** שלו.',
    notes: [
      {
        tone: 'info',
        badge: false,
        text: 'Three book key words are in it: **filter funnel**, **filter paper** and **conical flask**.',
        textFr: 'Trois mots clés du livre y sont : **filter funnel** (l’entonnoir), **filter paper** (le papier filtre) et **conical flask** (l’erlenmeyer).',
        textHe: 'יש בו שלוש מילות מפתח מהספר: **filter funnel** (משפך), **filter paper** (נייר סינון) ו-**conical flask** (ארלנמייר).',
      },
    ],
  },

  // 8. Vote: is the clear liquid pure water?
  {
    layout: 'compare',
    accent: PURPLE,
    icon: 'Hand',
    vote: true,
    eyebrow: 'Vote with one hand',
    eyebrowFr: 'Vote avec une main',
    eyebrowHe: 'הצביעו ביד אחת',
    title: 'What Is in the Flask?',
    titleFr: 'Qu’y a-t-il dans l’erlenmeyer ?',
    titleHe: 'מה יש בארלנמייר?',
    text: 'The liquid in the flask is **clear**. Is it **pure water**?',
    textFr: 'Le liquide dans l’erlenmeyer est **clair**. Est-ce de l’**eau pure** ?',
    textHe: 'הנוזל בארלנמייר **צלול**. האם אלה **מים טהורים**?',
    columns: [
      { heading: 'A · left hand up', headingFr: 'A · main gauche levée', headingHe: 'A · יד שמאל למעלה', accent: BLUE, icon: 'Hand', inlineSvg: DIAGRAMS.ANS_PURE },
      { heading: 'B · right hand up', headingFr: 'B · main droite levée', headingHe: 'B · יד ימין למעלה', accent: ORANGE, icon: 'Hand', inlineSvg: DIAGRAMS.ANS_SALTY },
    ],
  },

  // 9. Answer B: dissolve (write)
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Droplets',
    eyebrow: 'Answer: B · still salty',
    eyebrowFr: 'Réponse : B · encore salé',
    eyebrowHe: 'תשובה: B · עדיין מלוח',
    title: 'Dissolve',
    titleFr: 'Se dissoudre (dissolve)',
    titleHe: 'להתמוסס (dissolve)',
    ratio: 45,
    inlineSvg: DIAGRAMS.DISSOLVE,
    content: 'The salt **dissolved**: its particles are tiny, so they go through the holes. Sand does **not** dissolve.',
    contentFr: 'Le sel s’est **dissous** : ses particules sont minuscules, alors elles passent par les trous. Le sable ne se dissout **pas**.',
    contentHe: 'המלח **התמוסס**: החלקיקים שלו זעירים, אז הם עוברים דרך החורים. החול **לא** מתמוסס.',
    notes: [
      {
        tone: 'write',
        text: '**Dissolve:** a solid breaks into tiny particles that spread through a liquid.',
        textFr: '**Se dissoudre (dissolve) :** un solide se casse en minuscules particules qui se répandent dans un liquide.',
        textHe: '**להתמוסס (dissolve):** מוצק מתפרק לחלקיקים זעירים שמתפזרים בתוך נוזל.',
      },
    ],
  },

  // 10. Your morning filter: a phin
  {
    layout: 'split',
    accent: GREEN,
    icon: 'Coffee',
    eyebrow: 'Look at home',
    eyebrowFr: 'Regarde à la maison',
    eyebrowHe: 'הסתכלו בבית',
    title: 'Your Morning Filter',
    titleFr: 'Ton filtre du matin',
    titleHe: 'המסנן של הבוקר',
    ratio: 45,
    image: phin,
    content: 'A **phin** is a filter. Hot water goes over the **coffee grounds**.',
    contentFr: 'Une **phin** est un filtre. L’eau chaude passe sur le **café moulu**.',
    contentHe: '**פין (phin)** הוא מסנן. מים חמים עוברים דרך **הקפה הטחון**.',
    reveal: {
      prompt: 'Which part is like the sand? Which part is like the salt?',
      promptFr: 'Quelle partie ressemble au sable ? Laquelle ressemble au sel ?',
      promptHe: 'איזה חלק דומה לחול? איזה חלק דומה למלח?',
      label: 'Answer',
      labelFr: 'Réponse',
      labelHe: 'תשובה',
      answer: 'The **grounds** stay in the phin, like the **sand**. The coffee **dissolves** in the water and goes through, like the **salt**.',
      answerFr: 'Le **café moulu** reste dans la phin, comme le **sable**. Le café se **dissout** dans l’eau et passe, comme le **sel**.',
      answerHe: '**הקפה הטחון** נשאר בפין, כמו ה**חול**. הקפה **מתמוסס** במים ועובר, כמו ה**מלח**.',
    },
  },

  // 11. Heating safely (write): the evaporating basin from 2.7
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Flame',
    eyebrow: 'Then get the salt · page 171',
    eyebrowFr: 'Puis récupère le sel · page 171',
    eyebrowHe: 'עכשיו מוציאים את המלח · עמוד 171',
    title: 'Heating Safely',
    titleFr: 'Chauffer sans danger',
    titleHe: 'חימום בבטחה',
    ratio: 45,
    inlineSvg: DIAGRAMS.HEAT,
    content: 'Heat the clear liquid in an **evaporating basin** (2.7). The water evaporates. The salt is left.',
    contentFr: 'Chauffe le liquide clair dans une **capsule d’évaporation** (2.7). L’eau s’évapore. Le sel reste.',
    contentHe: 'מחממים את הנוזל הצלול ב**קערית אידוי** (2.7). המים מתאדים. המלח נשאר.',
    notes: [
      {
        tone: 'write',
        text: '**Heating safely:** wear safety glasses. Heat gently. When it starts to **spit**, stop heating.',
        textFr: '**Chauffer sans danger :** porte des lunettes de protection. Chauffe doucement. Quand ça commence à **gicler**, arrête de chauffer.',
        textHe: '**חימום בבטחה (heating safely):** הרכיבו משקפי מגן. חממו בעדינות. כשזה מתחיל **להתיז**, הפסיקו לחמם.',
      },
      {
        tone: 'info',
        badge: false,
        text: '**Spit** here: hot drops jump out. The last water evaporates in a warm place.',
        textFr: '**Spit** (gicler) : des gouttes chaudes sautent. Le reste de l’eau s’évapore dans un endroit chaud.',
        textHe: '**Spit** (להתיז): טיפות חמות קופצות החוצה. שאר המים מתאדים במקום חמים.',
      },
    ],
  },

  // 12. Salt fields in Vietnam
  {
    layout: 'showcase',
    accent: BLUE,
    icon: 'Sun',
    eyebrow: 'Real photos · Vietnam',
    eyebrowFr: 'Vraies photos · Vietnam',
    eyebrowHe: 'תמונות אמיתיות · וייטנאם',
    title: 'The Sun Does It Too',
    titleFr: 'Le Soleil le fait aussi',
    titleHe: 'גם השמש עושה את זה',
    inlineSvg: DIAGRAMS.SALT_FIELDS,
    caption: 'Sea water fills the fields. The **Sun** evaporates the water. The **salt** is left.',
    captionFr: 'L’eau de mer remplit les champs. Le **Soleil** évapore l’eau. Le **sel** reste.',
    captionHe: 'מי ים ממלאים את השדות. ה**שמש** מאדה את המים. ה**מלח** נשאר.',
  },

  // ════════════════════════════════════════════════════════════════════════
  // STAY SAFE — and get the water back
  // ════════════════════════════════════════════════════════════════════════

  // 13. Good Idea or Bad Idea? The whole class, standing
  {
    layout: 'showcase',
    accent: GREEN,
    icon: 'Trophy',
    eyebrow: 'A game · everyone stands',
    eyebrowFr: 'Un jeu · tout le monde debout',
    eyebrowHe: 'משחק · כולם עומדים',
    title: 'Good Idea or Bad Idea?',
    titleFr: 'Bonne idée ou mauvaise idée ?',
    titleHe: 'רעיון טוב או רעיון רע?',
    widget: GoodOrBad,
    caption: 'The last ones standing win a **prize ticket**!',
    captionFr: 'Les derniers debout gagnent un **ticket** !',
    captionHe: 'מי שנשאר עומד אחרון זוכה ב**כרטיס פרס**!',
  },

  // 14. What happens next? Mr Bowen's red soup, one panel per press (deadpan)
  {
    layout: 'showcase',
    accent: BLUE,
    icon: 'Soup',
    eyebrow: 'What happens next?',
    eyebrowFr: 'Que se passe-t-il ensuite ?',
    eyebrowHe: 'מה יקרה אחר כך?',
    title: 'Mr Bowen’s Red Soup',
    titleFr: 'La soupe rouge de M. Bowen',
    titleHe: 'המרק האדום של מר בואן',
    widget: SoupStory,
    caption: 'Before each press, **predict** what happens.',
    captionFr: 'Avant chaque clic, **prédis** la suite.',
    captionHe: 'לפני כל לחיצה, **נחשו** מה יקרה.',
  },

  // 15. Follow the Steam: the book's condenser, one change a press
  {
    layout: 'showcase',
    accent: ORANGE,
    icon: 'Thermometer',
    eyebrow: 'A model · page 170',
    eyebrowFr: 'Un modèle · page 170',
    eyebrowHe: 'מודל · עמוד 170',
    title: 'Follow the Steam',
    titleFr: 'Suis la vapeur',
    titleHe: 'עקבו אחרי האדים',
    widget: FollowTheSteam,
    caption: 'Before each press, say **what happens next** to the water.',
    captionFr: 'Avant chaque clic, dis **ce qui arrive** à l’eau.',
    captionHe: 'לפני כל לחיצה, אמרו **מה יקרה** למים.',
  },

  // 16. Condenser (write), with a real one
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Droplets',
    eyebrow: 'Key word · page 170',
    eyebrowFr: 'Mot clé · page 170',
    eyebrowHe: 'מילת מפתח · עמוד 170',
    title: 'Condenser',
    titleFr: 'Le réfrigérant (condenser)',
    titleHe: 'מעבה (condenser)',
    ratio: 45,
    inlineSvg: DIAGRAMS.CONDENSER_PHOTO,
    content: 'Like Mr Bowen’s cold lid, but the water is **caught**.',
    contentFr: 'Comme le couvercle froid de M. Bowen, mais l’eau est **récupérée**.',
    contentHe: 'כמו המכסה הקר של מר בואן, אבל המים **נאספים**.',
    notes: [
      {
        tone: 'write',
        text: '**Condenser:** a tube cooled by cold water. Steam inside it condenses back into liquid water.',
        textFr: '**Réfrigérant (condenser) :** un tube refroidi par de l’eau froide. La vapeur à l’intérieur redevient de l’eau liquide.',
        textHe: '**מעבה (condenser):** צינור שמים קרים מקררים אותו. האדים בתוכו מתעבים בחזרה למים נוזליים.',
      },
    ],
  },

  // 17. Questions 1–3 (page 171), with the book's labels
  {
    layout: 'split',
    accent: PURPLE,
    icon: 'HelpCircle',
    eyebrow: 'Questions 1–3 · page 171 · pairs',
    eyebrowFr: 'Questions 1–3 · page 171 · en binôme',
    eyebrowHe: 'שאלות 1, 2, 3 · עמוד 171 · בזוגות',
    title: 'Explain the Condenser',
    titleFr: 'Explique le réfrigérant',
    titleHe: 'הסבירו את המעבה',
    ratio: 45,
    inlineSvg: DIAGRAMS.CONDENSER,
    content: '**1** How does the water in the flask change to a gas?\n**2** How does the steam change back to a liquid?\n**3** What is **different** about the water and the food dye?',
    contentFr: '**1** Comment l’eau du ballon devient-elle un gaz ?\n**2** Comment la vapeur redevient-elle liquide ?\n**3** Qu’est-ce qui est **différent** entre l’eau et le colorant ?',
    contentHe: '**1** איך המים בבקבוק הופכים לגז?\n**2** איך האדים חוזרים להיות נוזל?\n**3** מה **שונה** בין המים לצבע המאכל?',
    reveal: {
      label: 'Answers',
      labelFr: 'Réponses',
      labelHe: 'תשובות',
      answer: '**1** Heat: the water boils at 100 °C and becomes steam. **2** Cold water cools the tube: the steam condenses. **3** Their **boiling points**: only the water boils.',
      answerFr: '**1** On chauffe : l’eau bout à 100 °C et devient de la vapeur. **2** L’eau froide refroidit le tube : la vapeur se condense. **3** Leur **température d’ébullition** : seule l’eau bout.',
      answerHe: '**1** מחממים: המים רותחים ב-100 מעלות והופכים לאדים. **2** מים קרים מקררים את הצינור: האדים מתעבים. **3** **נקודת הרתיחה** שלהם: רק המים רותחים.',
    },
  },

  // ════════════════════════════════════════════════════════════════════════
  // CLOSE
  // ════════════════════════════════════════════════════════════════════════

  // 18. Put it together: carbon and salt (Think like a scientist, page 172)
  {
    layout: 'split',
    accent: PURPLE,
    icon: 'ListOrdered',
    eyebrow: 'Put it together · page 172 · whiteboards',
    eyebrowFr: 'En résumé · page 172 · ardoises',
    eyebrowHe: 'לסיכום · עמוד 172 · לוחות מחיקים',
    title: 'Carbon and Salt',
    titleFr: 'Carbone et sel',
    titleHe: 'פחמן ומלח',
    ratio: 45,
    inlineSvg: DIAGRAMS.CARBON,
    content: 'Black **carbon** powder is mixed with **salt**. Put **A**, **B** and **C** in order.',
    contentFr: 'De la poudre de **carbone** noire est mélangée avec du **sel**. Mets **A**, **B** et **C** dans l’ordre.',
    contentHe: 'אבקת **פחמן** שחורה מעורבבת עם **מלח**. סדרו את **A**, **B** ו-**C** לפי הסדר.',
    notes: [
      {
        tone: 'info',
        badge: false,
        text: 'A clue: which one **dissolves**?',
        textFr: 'A filtrer · B évaporer · C ajouter de l’eau et mélanger. Un indice : lequel se **dissout** ?',
        textHe: 'A לסנן · B לאדות · C להוסיף מים ולערבב. רמז: מי מהם **מתמוסס**?',
      },
    ],
    reveal: {
      label: 'Answer',
      labelFr: 'Réponse',
      labelHe: 'תשובה',
      answer: '**C, A, B.** Add water and stir: the salt dissolves. Filter: the carbon stays in the paper. Evaporate: the salt is left.',
      answerFr: '**C, A, B.** Ajoute de l’eau et mélange : le sel se dissout. Filtre : le carbone reste dans le papier. Évapore : le sel reste.',
      answerHe: '**הסדר: C, ואז A, ואז B.** מוסיפים מים ומערבבים: המלח מתמוסס. מסננים: הפחמן נשאר בנייר. מאדים: המלח נשאר.',
    },
  },

  // 19. Checklist: slide 2's goals, ticked off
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
      { text: 'Use a **property that is different**: magnetic, size, **dissolves**, boiling point.', textFr: 'Utiliser une **propriété différente** : magnétique, taille, se **dissout**, température d’ébullition.', textHe: 'להשתמש ב**תכונה שונה**: מגנטי, גודל, **מתמוסס**, נקודת רתיחה.' },
      { text: 'Name the equipment: **filter funnel**, **filter paper**, **conical flask**, **condenser**.', textFr: 'Nommer le matériel : l’**entonnoir**, le **papier filtre**, l’**erlenmeyer**, le **réfrigérant**.', textHe: 'לקרוא בשם לציוד: **משפך**, **נייר סינון**, **ארלנמייר**, **מעבה**.' },
      { text: 'Heat **safely**: safety glasses, heat gently, stop when it spits.', textFr: 'Chauffer **sans danger** : lunettes de protection, chauffer doucement, arrêter quand ça gicle.', textHe: 'לחמם **בבטחה**: משקפי מגן, חימום עדין, להפסיק כשזה מתיז.' },
    ],
  },

  // 20. Exit: drinking water from the sea
  {
    layout: 'hero',
    color: TEAL,
    icon: 'Waves',
    brand: 'Year 7 Science',
    brandFr: 'Sciences 7e année',
    brandHe: 'מדעים · Year 7',
    eyebrow: 'Exit question',
    eyebrowFr: 'Question de sortie',
    eyebrowHe: 'שאלת יציאה',
    title: 'Water from the Sea',
    titleFr: 'De l’eau avec la mer',
    titleHe: 'מים מהים',
    subtitle: 'Sea water is **salty**. How can you get **drinking water** from it? Name the **equipment**.',
    subtitleFr: 'L’eau de mer est **salée**. Comment en tirer de l’**eau potable** ? Nomme le **matériel**.',
    subtitleHe: 'מי ים **מלוחים**. איך מקבלים מהם **מי שתייה**? כתבו את שם **הציוד**.',
    reveal: {
      label: 'Answer',
      labelFr: 'Réponse',
      labelHe: 'תשובה',
      answer: 'Heat the sea water so the water **boils**. The steam goes into a **condenser**, cools and **condenses**: pure water. The **salt** stays behind.',
      answerFr: 'Chauffe l’eau de mer pour que l’eau **bouille**. La vapeur entre dans un **réfrigérant**, refroidit et se **condense** : de l’eau pure. Le **sel** reste.',
      answerHe: 'מחממים את מי הים עד שהמים **רותחים**. האדים נכנסים ל**מעבה**, מתקררים ו**מתעבים**: מים טהורים. ה**מלח** נשאר מאחור.',
    },
  },
]
