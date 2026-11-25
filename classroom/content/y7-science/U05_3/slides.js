// content/y7-science/U05_3/slides.js
// Year 7 Science · 5.3 Metal mixtures. One 50-minute period, after 5.2
// (Comparing metals and non-metals). Source: Learner's Book pages 161–168;
// Workbook Exercise 5.3 (kept for practice).
//
// ENGLISH AND FRENCH ONLY, like every Year 7 deck from 15 October: every
// string has an …Fr twin and no …Vn twin. The diagrams stay in English.
//
// THE ARC (plan.js has the timings). Three goals in everyday words, the same
// three on the checklist:
//   Mix       the starter: soft copper + soft tin, softer or harder? Element,
//             compound or mixture? (the book's Getting started, a box a
//             press, then box E: copper and tin atoms). Alloy. Back to the
//             starter: a vote. Bronze, with a Đông Sơn drum.
//   Explain   Why harder? (a question on its own). Hit It!: the copper's
//             layers slide, the bronze's stick. Disrupt. Draw the two. The
//             bubble model (page 163). Steel, with the Dragon Bridge.
//   Use       What happens next? Mr Bowen's 24K ring. 24K or 18K? (Questions
//             4–5). Alloys at work: a plane, a hip joint, glasses. Brass. One
//             two numbers? Pure Metal or Alloy? with the whole class
//             standing. Put it together: duralumin. Exit: Question 6.
//
// COPY-DOWN: 5 written panels — alloy (4), bronze (6), disrupt (9), steel
// (12), brass (16) — and 1 drawing (10). Each panel is the definition only; a
// line that goes with it sits underneath, to read.
//
// WRITING RULE (the 2.5 density): one hook line, short sentences, and the body
// never repeats the write note, a label or the caption.

import { DIAGRAMS } from './diagrams.js'
import { ElementOrMixture } from './mixture.jsx'
import { HitIt } from './hit.jsx'
import { RingStory } from './story.jsx'
import { PureOrAlloy } from './game.jsx'

const TEAL = '#0087a8'
const PURPLE = '#5c2483'
const ORANGE = '#c25e12'
const GREEN = '#4a8b23'
const BLUE = '#1a5fa8'

export const slides = [
  // ════════════════════════════════════════════════════════════════════════
  // MIX — what an alloy is
  // ════════════════════════════════════════════════════════════════════════

  // 1. Hero + starter: soft + soft = ?
  {
    layout: 'hero',
    color: ORANGE,
    icon: 'Hammer',
    brand: 'Year 7 Science',
    brandFr: 'Sciences 7e année',
    eyebrow: '5.3 · Properties of materials',
    eyebrowFr: '5.3 · Propriétés des matériaux',
    title: 'Metal Mixtures',
    titleFr: 'Les mélanges de métaux',
    card: {
      icon: 'Pencil',
      badge: 'Starter · write your guess',
      badgeFr: 'Pour commencer · écris ta réponse',
      text: '**Copper** is soft. **Tin** is soft. Melt them **together**. Is the new metal **softer** or **harder**?',
      textFr: 'Le **cuivre** est mou. L’**étain** est mou. On les fond **ensemble**. Le nouveau métal est-il plus **mou** ou plus **dur** ?',
    },
  },

  // 2. Today's goals (the checklist on slide 20 ticks off the same three)
  {
    layout: 'compare',
    accent: TEAL,
    icon: 'Target',
    eyebrow: 'Today',
    eyebrowFr: 'Aujourd’hui',
    title: 'Today You Will…',
    titleFr: 'Aujourd’hui, tu vas…',
    text: 'Find out what happens when we **mix metals**, and why we do it.',
    textFr: 'Découvrir ce qui se passe quand on **mélange des métaux**, et pourquoi on le fait.',
    columns: [
      {
        heading: 'Mix',
        headingFr: 'Mélanger',
        accent: TEAL,
        icon: 'Atom',
        inlineSvg: DIAGRAMS.PIC_MIX,
        caption: 'Say what a metal mixture is.',
        captionFr: 'Dire ce qu’est un mélange de métaux.',
      },
      {
        heading: 'Explain',
        headingFr: 'Expliquer',
        accent: ORANGE,
        icon: 'Hammer',
        inlineSvg: DIAGRAMS.PIC_EXPLAIN,
        caption: 'Explain the change with atoms.',
        captionFr: 'Expliquer le changement avec les atomes.',
      },
      {
        heading: 'Use',
        headingFr: 'Utiliser',
        accent: GREEN,
        icon: 'Sparkles',
        inlineSvg: DIAGRAMS.PIC_USE,
        caption: 'Choose the right metal for a job.',
        captionFr: 'Choisir le bon métal pour un usage.',
      },
    ],
  },

  // 3. Element, compound or mixture? The book's Getting started, a box a press
  {
    layout: 'showcase',
    accent: TEAL,
    icon: 'Atom',
    eyebrow: 'Say it first · 2.5 to 2.7',
    eyebrowFr: 'Dis-le d’abord · 2.5 à 2.7',
    title: 'Element, Compound or Mixture?',
    titleFr: 'Élément, composé ou mélange ?',
    widget: ElementOrMixture,
    caption: 'Before each press, say **element**, **compound** or **mixture**.',
    captionFr: 'Avant chaque clic, dis **élément**, **composé** ou **mélange**.',
  },

  // 4. Alloy (write)
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Atom',
    eyebrow: 'Key word · page 162',
    eyebrowFr: 'Mot clé · page 162',
    title: 'Alloy',
    titleFr: 'Un alliage (alloy)',
    ratio: 45,
    inlineSvg: DIAGRAMS.ALLOY,
    content: 'Box **E** has a name.',
    contentFr: 'La case **E** a un nom.',
    notes: [
      {
        tone: 'write',
        text: '**Alloy:** a mixture of a metal and other elements. The atoms are mixed, not bonded.',
        textFr: '**Alliage (alloy) :** un mélange d’un métal et d’autres éléments. Les atomes sont mélangés, pas liés.',
      },
      {
        tone: 'info',
        badge: false,
        text: 'Most alloys mix a metal with **other metals**.',
        textFr: 'La plupart des alliages mélangent un métal avec **d’autres métaux**.',
      },
    ],
  },

  // 5. Back to the starter: vote with one hand
  {
    layout: 'compare',
    accent: PURPLE,
    icon: 'Hand',
    eyebrow: 'Back to the starter · vote',
    eyebrowFr: 'Retour au début · vote',
    title: 'Copper + Tin',
    titleFr: 'Cuivre + étain',
    text: 'Soft **copper** + soft **tin**. Is the alloy **softer** or **harder**?',
    textFr: 'Du **cuivre** mou + de l’**étain** mou. L’alliage est-il plus **mou** ou plus **dur** ?',
    columns: [
      { heading: 'A · left hand up', headingFr: 'A · main gauche levée', accent: BLUE, icon: 'Hand', inlineSvg: DIAGRAMS.ANS_SOFTER },
      { heading: 'B · right hand up', headingFr: 'B · main droite levée', accent: ORANGE, icon: 'Hand', inlineSvg: DIAGRAMS.ANS_HARDER },
    ],
  },

  // 6. Answer B: bronze (write), with a Đông Sơn drum
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Sparkles',
    eyebrow: 'Answer: B · harder',
    eyebrowFr: 'Réponse : B · plus dur',
    title: 'Bronze',
    titleFr: 'Le bronze',
    ratio: 45,
    inlineSvg: DIAGRAMS.BRONZE,
    content: 'A **Đông Sơn drum**, made in Vietnam more than **2,000 years** ago.',
    contentFr: 'Un **tambour de Đông Sơn**, fabriqué au Vietnam il y a plus de **2 000 ans**.',
    notes: [
      {
        tone: 'write',
        text: '**Bronze:** an alloy of copper and tin. It is harder than copper or tin.',
        textFr: '**Bronze :** un alliage de cuivre et d’étain. Il est plus dur que le cuivre ou l’étain.',
      },
      {
        tone: 'info',
        badge: false,
        text: '**Hard** here means **not soft**: hard to scratch or bend.',
        textFr: '**Dur (hard)** veut dire ici **pas mou** : difficile à rayer ou à plier.',
      },
    ],
  },

  // ════════════════════════════════════════════════════════════════════════
  // EXPLAIN — the atoms
  // ════════════════════════════════════════════════════════════════════════

  // 7. The question on its own
  {
    layout: 'statement',
    accent: PURPLE,
    eyebrow: 'Pairs · 1 minute',
    eyebrowFr: 'En binôme · 1 minute',
    title: 'The Big Question',
    titleFr: 'La grande question',
    text: 'Bronze is **harder** than copper. **Why?**',
    textFr: 'Le bronze est plus **dur** que le cuivre. **Pourquoi ?**',
    sub: 'Think about the **atoms**.',
    subFr: 'Pense aux **atomes**.',
  },

  // 8. The model: hit the copper, add tin, hit the bronze
  {
    layout: 'showcase',
    accent: ORANGE,
    icon: 'Hammer',
    eyebrow: 'A model · say it first',
    eyebrowFr: 'Un modèle · dis-le d’abord',
    title: 'Hit It!',
    titleFr: 'Frappe !',
    widget: HitIt,
    caption: 'A **layer** is a row of atoms. Before each press, **predict** what the layers do.',
    captionFr: 'Une **couche** (layer) est une rangée d’atomes. Avant chaque clic, **prédis** ce que font les couches.',
  },

  // 9. Disrupt (write)
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Grid3x3',
    eyebrow: 'Key word · page 163',
    eyebrowFr: 'Mot clé · page 163',
    title: 'Disrupt',
    titleFr: 'Perturber (disrupt)',
    ratio: 45,
    inlineSvg: DIAGRAMS.DISRUPT,
    content: 'The big atoms **got in the way**. Scientists say they **disrupt** the pattern.',
    contentFr: 'Les gros atomes **gênaient**. Les scientifiques disent qu’ils **perturbent** (disrupt) le motif.',
    notes: [
      {
        tone: 'write',
        text: '**Disrupt:** break up a regular pattern.',
        textFr: '**Perturber (disrupt) :** casser un motif régulier.',
      },
    ],
  },

  // 10. Draw this: a pure metal and an alloy (page 163)
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'Pencil',
    eyebrow: 'Draw this · page 163',
    eyebrowFr: 'À dessiner · page 163',
    title: 'Metal and Alloy',
    titleFr: 'Métal et alliage',
    ratio: 45,
    inlineSvg: DIAGRAMS.DRAW,
    drawThis: true,
    content: 'Copy **both** drawings and all their **words**. 15 atoms each is enough.',
    contentFr: 'Recopie les **deux** dessins et tous leurs **mots**. 15 atomes chacun suffisent.',
  },

  // 11. Think like a scientist: the bubble model (page 163)
  {
    layout: 'split',
    accent: PURPLE,
    icon: 'Droplets',
    eyebrow: 'Think like a scientist · page 163',
    eyebrowFr: 'Pense en scientifique · page 163',
    title: 'A Bubble Model',
    titleFr: 'Un modèle en bulles',
    ratio: 45,
    inlineSvg: DIAGRAMS.BUBBLES,
    content: 'Blow **small bubbles**, all the **same size**, into soapy water: they make **rows**, like atoms. Then blow **one big bubble**.',
    contentFr: 'Souffle de **petites bulles**, toutes de la **même taille**, dans de l’eau savonneuse : elles forment des **rangées**, comme les atomes. Puis souffle **une grosse bulle**.',
    reveal: {
      prompt: 'Is it a good model of an alloy?',
      promptFr: 'Est-ce un bon modèle d’alliage ?',
      label: 'Answer',
      labelFr: 'Réponse',
      answer: '**Good:** same-size bubbles make rows, and a big bubble disrupts them. **Not so good:** it is flat, and bubbles pop. Atoms do not.',
      answerFr: '**Bien :** des bulles de même taille forment des rangées, et une grosse bulle les perturbe. **Moins bien :** c’est plat, et les bulles éclatent. Pas les atomes.',
    },
  },

  // 12. Steel (write), with the Dragon Bridge, Đà Nẵng
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Building2',
    eyebrow: 'Key word · page 162',
    eyebrowFr: 'Mot clé · page 162',
    title: 'Steel',
    titleFr: 'L’acier (steel)',
    ratio: 45,
    inlineSvg: DIAGRAMS.STEEL,
    content: 'The Dragon Bridge in Đà Nẵng is **steel**. Steel is an unusual alloy: carbon is a **non-metal**.',
    contentFr: 'Le pont du Dragon, à Đà Nẵng, est en **acier**. L’acier est un alliage inhabituel : le carbone est un **non-métal**.',
    notes: [
      {
        tone: 'write',
        text: '**Steel:** an alloy of iron and a little carbon. It is much harder than iron.',
        textFr: '**Acier (steel) :** un alliage de fer et d’un peu de carbone. Il est bien plus dur que le fer.',
      },
    ],
    reveal: {
      label: 'Steel can rust. Why do spoons not rust?',
      labelFr: 'L’acier peut rouiller. Pourquoi pas les cuillères ?',
      answer: 'Spoons are **stainless steel**: steel with **chromium** and **nickel** added. It does not rust.',
      answerFr: 'Les cuillères sont en **acier inoxydable** (stainless steel) : de l’acier avec du **chrome** et du **nickel**. Il ne rouille pas.',
    },
  },

  // ════════════════════════════════════════════════════════════════════════
  // USE — the right alloy for the job
  // ════════════════════════════════════════════════════════════════════════

  // 13. What happens next? Mr Bowen's 24K ring, one panel per press (deadpan)
  {
    layout: 'showcase',
    accent: BLUE,
    icon: 'Sparkles',
    eyebrow: 'What happens next?',
    eyebrowFr: 'Que se passe-t-il ensuite ?',
    title: 'Mr Bowen’s Gold Ring',
    titleFr: 'La bague en or de M. Bowen',
    widget: RingStory,
    caption: 'Before each press, **predict** what happens.',
    captionFr: 'Avant chaque clic, **prédis** la suite.',
  },

  // 14. 24K or 18K? (Questions 4 and 5)
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'Coins',
    eyebrow: 'Questions 4 and 5 · page 165',
    eyebrowFr: 'Questions 4 et 5 · page 165',
    title: '24K or 18K?',
    titleFr: '24K ou 18K ?',
    ratio: 45,
    inlineSvg: DIAGRAMS.CARAT,
    content: 'A gold shop sells **24K** and **18K** gold. **K** is a **carat**: one part out of **24**.',
    contentFr: 'Une bijouterie vend de l’or **24K** et **18K**. **K**, c’est un **carat** : une part sur **24**.',
    reveal: {
      prompt: 'What do 24K and 18K mean? Which should Mr Bowen buy?',
      promptFr: 'Que veulent dire 24K et 18K ? Lequel M. Bowen doit-il acheter ?',
      label: 'Answer',
      labelFr: 'Réponse',
      answer: '**24K** is pure gold: soft. **18K** is an alloy: 18 parts gold, 6 parts copper or silver. It is harder. Buy **18K**.',
      answerFr: 'L’or **24K** est pur : mou. L’or **18K** est un alliage : 18 parts d’or, 6 parts de cuivre ou d’argent. Il est plus dur. Achète du **18K**.',
    },
  },

  // 15. Alloys at work: a plane, a hip joint, glasses (Questions 3, 8, 9)
  {
    layout: 'showcase',
    accent: GREEN,
    icon: 'Search',
    eyebrow: 'Alloys at work · pairs',
    eyebrowFr: 'Les alliages au travail · en binôme',
    title: 'Why Not the Pure Metal?',
    titleFr: 'Pourquoi pas le métal pur ?',
    inlineSvg: DIAGRAMS.AT_WORK,
    caption: 'Pick **one**. What would go wrong with the **pure** metal? Tell your partner.',
    captionFr: 'Choisis-en **un**. Que se passerait-il avec le métal **pur** ? Dis-le à ton voisin.',
  },

  // 16. Brass (write)
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Sparkles',
    eyebrow: 'One more alloy · page 166',
    eyebrowFr: 'Encore un alliage · page 166',
    title: 'Brass',
    titleFr: 'Le laiton (brass)',
    ratio: 45,
    inlineSvg: DIAGRAMS.BRASS,
    content: 'Brass is golden, and it does not **corrode**: air and water do not eat it away.',
    contentFr: 'Le laiton est doré, et il ne se **corrode** pas : l’air et l’eau ne l’abîment pas.',
    notes: [
      {
        tone: 'write',
        text: '**Brass:** an alloy of copper and zinc.',
        textFr: '**Laiton (brass) :** un alliage de cuivre et de zinc.',
      },
    ],
  },

  // 17. Why two numbers? (the idea of Question 10, with brass)
  {
    layout: 'statement',
    accent: PURPLE,
    eyebrow: 'Whiteboards · page 166',
    eyebrowFr: 'Ardoises · page 166',
    title: 'Brass: Why Two Numbers?',
    titleFr: 'Le laiton : pourquoi deux nombres ?',
    text: 'Copper melts at **1085 °C**. Brass melts at **900–1000 °C**.',
    textFr: 'Le cuivre fond à **1085 °C**. Le laiton fond à **900–1000 °C**.',
    sub: 'Say: “nine hundred **to** one thousand degrees”.',
    subFr: 'En anglais : “nine hundred **to** one thousand degrees”.',
    reveal: {
      label: 'Answer',
      labelFr: 'Réponse',
      answer: 'There are **many brasses**, with more or less copper and zinc. Each melts at its **own** temperature.',
      answerFr: 'Il y a **beaucoup de laitons**, avec plus ou moins de cuivre et de zinc. Chacun fond à **sa** température.',
    },
  },

  // 18. Pure Metal or Alloy? The whole class, standing
  {
    layout: 'showcase',
    accent: GREEN,
    icon: 'Trophy',
    eyebrow: 'A game · everyone stands',
    eyebrowFr: 'Un jeu · tout le monde debout',
    title: 'Pure Metal or Alloy?',
    titleFr: 'Métal pur ou alliage ?',
    widget: PureOrAlloy,
    caption: 'The last ones standing win a **prize ticket**!',
    captionFr: 'Les derniers debout gagnent un **ticket** !',
  },

  // 19. Put it together: duralumin (whiteboards, with a sentence frame)
  {
    layout: 'split',
    accent: PURPLE,
    icon: 'PenLine',
    eyebrow: 'Put it together · whiteboards',
    eyebrowFr: 'En résumé · ardoises',
    title: 'Stronger Wings',
    titleFr: 'Des ailes plus solides',
    ratio: 45,
    inlineSvg: DIAGRAMS.DURAL,
    content: 'Pure aluminium is too **soft** for wings. Why is **duralumin** stronger?',
    contentFr: 'L’aluminium pur est trop **mou** pour des ailes. Pourquoi le **duralumin** est-il plus solide ?',
    notes: [
      {
        tone: 'info',
        badge: false,
        text: 'The magnesium and copper atoms are a different ___. They ___ the rows. The layers cannot ___.',
        textFr: 'Complète en anglais : The magnesium and copper atoms are a different ___. They ___ the rows. The layers cannot ___.',
      },
    ],
    reveal: {
      label: 'Answer',
      labelFr: 'Réponse',
      answer: 'The magnesium and copper atoms are a different **size**. They **disrupt** the rows. The layers cannot **slide**, so duralumin is **stronger**.',
      answerFr: 'The magnesium and copper atoms are a different **size**. They **disrupt** the rows. The layers cannot **slide**, so duralumin is **stronger**.',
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
    title: 'Can You Do These?',
    titleFr: 'Sais-tu faire ceci ?',
    content: '> Check your notebook: **5 written panels** and **1 drawing**.',
    contentFr: '> Vérifie ton cahier : **5 encadrés recopiés** et **1 dessin**.',
    items: [
      { text: 'Say what an **alloy** is, and name three: **bronze**, **steel** and **brass**.', textFr: 'Dire ce qu’est un **alliage**, et en nommer trois : le **bronze**, l’**acier** et le **laiton**.' },
      { text: 'Explain with atoms why an alloy is **harder**: different-sized atoms **disrupt** the rows.', textFr: 'Expliquer avec les atomes pourquoi un alliage est plus **dur** : des atomes de taille différente **perturbent** les rangées.' },
      { text: 'Choose an alloy for a job, and say why not the pure metal: **18K** gold, **duralumin**.', textFr: 'Choisir un alliage pour un usage, et dire pourquoi pas le métal pur : l’or **18K**, le **duralumin**.' },
    ],
  },

  // 21. Exit: Question 6
  {
    layout: 'hero',
    color: ORANGE,
    icon: 'Coins',
    brand: 'Year 7 Science',
    brandFr: 'Sciences 7e année',
    eyebrow: 'Exit question · Question 6',
    eyebrowFr: 'Question de sortie · Question 6',
    title: 'Not Pure Silver',
    titleFr: 'Pas en argent pur',
    subtitle: 'Coins are **not** made of pure **silver**. Give **two** reasons.',
    subtitleFr: 'Les pièces ne sont **pas** en **argent** pur. Donne **deux** raisons.',
    reveal: {
      label: 'Answer',
      labelFr: 'Réponse',
      answer: 'Pure silver is too **soft**: coins would wear away. And it costs far too **much**. Coins are alloys, such as copper and nickel.',
      answerFr: 'L’argent pur est trop **mou** : les pièces s’useraient. Et il coûte bien trop **cher**. Les pièces sont des alliages, comme cuivre et nickel.',
    },
  },
]
