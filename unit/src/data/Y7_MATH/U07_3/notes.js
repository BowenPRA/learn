// unit/src/data/Y7_MATH/U07_3/notes.js
// Maths 7.3 Lesson, Multiplying Fractions — the self-study notes from the classroom deck
// (classroom/content/y7-math/U07_3), cut down (Bowen, 30 November 2026: "a notes activity,
// but it's not based off my full classroom slides … shrink this down a little bit, cut the
// fat, take the questions and go ahead and make them actual problems for them to do … it
// should cover all of the topics").
//
// From 30 slides to 19:
// - Gone: the goals and the checklist slides (the title card and slide 18 say it once), the
//   four steppers (Half of a Slice, Cut and Take, Cross It Out, Share a Factor: the
//   Cross-cancel task does the moving now), Mr Bowen's cake strip (its sum stays, as a
//   question under the picture of the cake), True or False?, the table and its drawing, the
//   Workbook's words slide (its "not" is a tip on the pizza problem), the party, the
//   pattern and the exit slide.
// - Questions now: the starter, the three votes (1/4 × 1/6; can you cancel 6/7 × 2/9;
//   which is bigger), a new one before cross-cancelling (which numbers cross out?), the
//   pizza. The four whiteboard sets and the cat's bed are typed (`fill`, utils/fracFill.js,
//   which reads × and "of" since this lesson). Every question comes before the slide that
//   answers it.
// - Kept: the five "Write this down" panels (of means ×, tops and bottoms, cancel,
//   cross-cancel, proper fraction) and the deck's pictures, imported from its own
//   diagrams.js and images (one source; the diagrams stay in English, as on the deck).
// The numbers are the deck's own; the tasks use new ones.
//
// English and French (the deck is EN / FR).
import { DIAGRAMS } from '../../../../../classroom/content/y7-math/U07_3/diagrams.js';
import pizza from '../../../../../classroom/content/y7-math/U07_3/images/pizza.jpg';
import cat from '../../../../../classroom/content/y7-math/U07_3/images/cat.jpg';

const TEAL = '#0087a8';
const PURPLE = '#5c2483';
const ORANGE = '#c25e12';
const GREEN = '#4a8b23';

const f = (n, d) => `\\dfrac{${n}}{${d}}`;
const PROMPT = 'Fill every box. Then press Check.';
const PROMPT_FR = 'Remplis chaque case. Puis appuie sur Vérifier.';

const slides = [
  // 1 ─ Title ──────────────────────────────────────────────────────────────
  {
    layout: 'hero',
    color: PURPLE,
    icon: 'Calculator',
    brand: 'Year 7 Mathematics',
    brandFr: 'Maths 7e année',
    eyebrow: 'Unit 7 · 7.3',
    eyebrowFr: 'Unité 7 · 7.3',
    title: 'Multiplying Fractions',
    titleFr: 'Multiplier des fractions',
    compact: true,
    objective: 'Find a part of a part, multiply two fractions, and cancel: at the end, or before you multiply.',
    objectiveFr: 'Trouver une partie d’une partie, multiplier deux fractions, et simplifier\u00a0: à la fin, ou avant de multiplier.',
    card: {
      icon: 'Lightbulb',
      badge: 'The big idea',
      badgeFr: 'L’idée clé',
      text: '**Of** means **×**. Multiply the tops and the bottoms. Then make the numbers **small**.',
      textFr: '**De (of)** veut dire **×**. Multiplie les hauts et les bas. Puis rends les nombres **petits**.',
    },
  },

  // 2 ─ The starter, as a question ────────────────────────────────────────
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Circle',
    eyebrow: 'Think first',
    eyebrowFr: 'Réfléchis d’abord',
    title: 'The Last Slice',
    titleFr: 'La dernière part',
    ratio: 50,
    inlineSvg: DIAGRAMS.PIC_PART,
    content: `There is $${f(1, 8)}$ of a pizza left. Mr Bowen’s cat eats **half** of it.`,
    contentFr: `Il reste $${f(1, 8)}$ de pizza. Le chat de M. Bowen en mange **la moitié**.`,
    check: {
      id: 'chk_slice',
      q: 'What fraction of the **whole** pizza does the cat eat?',
      qFr: 'Quelle fraction de **toute** la pizza le chat mange-t-il\u00a0?',
      options: [
        { val: 'A', text: `$${f(1, 4)}$` },
        { val: 'B', text: `$${f(1, 16)}$` },
        { val: 'C', text: `$${f(1, 10)}$` },
      ],
      correct: 'B',
      expEn: 'Cut every slice in half: **16** pieces make the whole pizza. The cat eats **1** of them: $\\dfrac{1}{16}$. A halves the bottom, and that makes the piece **bigger**.',
      expFr: 'Coupe chaque part en deux\u00a0: **16** morceaux font toute la pizza. Le chat en mange **1**\u00a0: $\\dfrac{1}{16}$. A divise le bas par deux, et le morceau devient **plus grand**.',
    },
  },

  // 3 ─ Of means × (write) ────────────────────────────────────────────────────
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Calculator',
    eyebrow: 'Key word',
    eyebrowFr: 'Mot clé',
    title: 'Of Means Times',
    titleFr: '« Of » veut dire « fois »',
    ratio: 50,
    inlineSvg: DIAGRAMS.PIC_PART,
    content: `The cat ate $${f(1, 16)}$ of the pizza.`,
    contentFr: `Le chat a mangé $${f(1, 16)}$ de la pizza.`,
    notes: [
      {
        tone: 'write',
        text: '**Of** means **×**.\n$\\dfrac{1}{2}$ of $\\dfrac{1}{8} = \\dfrac{1}{2} \\times \\dfrac{1}{8} = \\dfrac{1}{16}$',
        textFr: '**De (of)** veut dire **×**.\n$\\dfrac{1}{2}$ de $\\dfrac{1}{8} = \\dfrac{1}{2} \\times \\dfrac{1}{8} = \\dfrac{1}{16}$',
      },
      {
        tone: 'info',
        badge: false,
        text: '$\\dfrac{1}{2}$ of $10 = \\dfrac{1}{2} \\times 10 = 5$',
        textFr: '$\\dfrac{1}{2}$ de $10 = \\dfrac{1}{2} \\times 10 = 5$',
      },
    ],
  },

  // 4 ─ The vote, as a question: 1/4 × 1/6 ────────────────────────────────────
  {
    layout: 'split',
    accent: PURPLE,
    icon: 'HelpCircle',
    eyebrow: 'Think first',
    eyebrowFr: 'Réfléchis d’abord',
    title: 'A Quarter of a Sixth',
    titleFr: 'Un quart d’un sixième',
    ratio: 45,
    content: `$${f(1, 4)} \\times ${f(1, 6)}$`,
    contentFr: `$${f(1, 4)} \\times ${f(1, 6)}$`,
    check: {
      id: 'chk_quarter_sixth',
      q: 'Which is right?',
      qFr: 'Laquelle est juste\u00a0?',
      options: [
        { val: 'A', text: `$${f(1, 10)}$` },
        { val: 'B', text: `$${f(1, 24)}$` },
        { val: 'C', text: `$${f(2, 10)}$` },
      ],
      correct: 'B',
      expEn: 'Multiply the bottoms: $4 \\times 6 = 24$. A quarter of a sixth is a tiny piece: **24** of them make one whole. A and C **add**.',
      expFr: 'Multiplie les bas\u00a0: $4 \\times 6 = 24$. Un quart d’un sixième, c’est un tout petit morceau\u00a0: il en faut **24** pour faire un entier. A et C **additionnent**.',
    },
  },

  // 5 ─ Tops and bottoms (write) ──────────────────────────────────────────────
  {
    layout: 'split',
    accent: GREEN,
    icon: 'Calculator',
    eyebrow: 'The method',
    eyebrowFr: 'La méthode',
    title: 'Tops and Bottoms',
    titleFr: 'En haut et en bas',
    ratio: 45,
    inlineSvg: DIAGRAMS.MULTIPLY_RULE,
    content: `$${f(2, 3)}$ of $${f(4, 5)}$ of a cake is **8** pieces of **15**.`,
    contentFr: `$${f(2, 3)}$ de $${f(4, 5)}$ d’un gâteau, c’est **8** morceaux sur **15**.`,
    notes: [
      {
        tone: 'write',
        text: '**Multiplying fractions:** multiply the tops. Multiply the bottoms.',
        textFr: '**Multiplier des fractions (multiplying fractions)\u00a0:** multiplie les numérateurs. Multiplie les dénominateurs.',
      },
      {
        tone: 'info',
        badge: false,
        text: 'Top = numerator. Bottom = denominator.',
        textFr: 'En haut\u00a0: le numérateur. En bas\u00a0: le dénominateur.',
      },
    ],
  },

  // 6 ─ Whiteboards → typed: multiply ───────────────────────────────────────────
  {
    layout: 'split',
    accent: GREEN,
    icon: 'Pencil',
    eyebrow: 'Your turn',
    eyebrowFr: 'À toi',
    title: 'Multiply These',
    titleFr: 'Multiplie',
    ratio: 40,
    content: 'Tops × tops. Bottoms × bottoms.',
    contentFr: 'Hauts × hauts. Bas × bas.',
    activity: {
      id: 'act_multiply',
      type: 'fill',
      prompt: PROMPT,
      promptFr: PROMPT_FR,
      lines: ['1/3 × 4/7 = [4]/[21]', '2/5 × 2/3 = [4]/[15]', '3/8 × 1/2 = [3]/[16]', '1/2 of 1/9 = [1]/[18]'],
      split: 2,
      explain: 'None of these cancels. **d**: of means ×, so $1 \\times 1 = 1$ and $2 \\times 9 = 18$.',
      explainFr: 'Aucune ne se simplifie. **d**\u00a0: de (of) veut dire ×, donc $1 \\times 1 = 1$ et $2 \\times 9 = 18$.',
    },
  },

  // 7 ─ Cancel (write) ───────────────────────────────────────────────────────
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'Divide',
    eyebrow: 'Key word',
    eyebrowFr: 'Mot clé',
    title: 'Cancel',
    titleFr: 'Simplifier (cancel)',
    ratio: 45,
    inlineSvg: DIAGRAMS.CANCEL,
    content: `$${f(3, 24)}$ is not finished.`,
    contentFr: `$${f(3, 24)}$, ce n’est pas fini.`,
    notes: [
      {
        tone: 'write',
        text: '**Cancel:** divide the top and the bottom by the same number. Stop when you cannot.',
        textFr: '**Simplifier (cancel)\u00a0:** divise le numérateur et le dénominateur par le même nombre. Arrête quand c’est impossible.',
      },
      {
        tone: 'info',
        badge: false,
        text: 'Cancel = write it in its **simplest form**, as in 7.2.',
        textFr: 'Simplifier = l’écrire sous sa **forme la plus simple**, comme en 7.2.',
      },
    ],
  },

  // 8 ─ Whiteboards → typed: multiply, then cancel (the last is the cat's share) ──
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'Pencil',
    eyebrow: 'Your turn',
    eyebrowFr: 'À toi',
    title: 'Multiply, Then Cancel',
    titleFr: 'Multiplie, puis simplifie',
    ratio: 45,
    inlineSvg: DIAGRAMS.CAKE_LEFT,
    content: `Mr Bowen ate $${f(1, 5)}$ of his cake. The cat eats $${f(3, 4)}$ of the rest: that is **c**.`,
    contentFr: `M. Bowen a mangé $${f(1, 5)}$ de son gâteau. Le chat mange $${f(3, 4)}$ du reste\u00a0: c’est le **c**.`,
    activity: {
      id: 'act_cancel',
      type: 'fill',
      prompt: 'Multiply. Then cancel to the simplest form.',
      promptFr: 'Multiplie. Puis simplifie jusqu’à la forme la plus simple.',
      lines: [
        '2/3 × 3/8 = [6]/[24] = [1]/[4]',
        '4/7 × 1/2 = [4]/[14] = [2]/[7]',
        { q: '3/4 × 4/5 = [12]/[20] = [3]/[5]', hint: 'Multiply first: 3 × 4 and 4 × 5. Then divide the top and the bottom by 4.', hintFr: 'Multiplie d’abord\u00a0: 3 × 4 et 4 × 5. Puis divise le haut et le bas par 4.' },
      ],
      split: 3,
      explain: '**a** ÷ 6, **b** ÷ 2, **c** ÷ 4: the cat ate $\\dfrac{3}{5}$ of the cake, and Mr Bowen $\\dfrac{1}{5}$.',
      explainFr: '**a** ÷ 6, **b** ÷ 2, **c** ÷ 4\u00a0: le chat a mangé $\\dfrac{3}{5}$ du gâteau, et M. Bowen $\\dfrac{1}{5}$.',
    },
  },

  // 9 ─ Think first: a short cut ─────────────────────────────────────────────────
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'HelpCircle',
    eyebrow: 'Think first',
    eyebrowFr: 'Réfléchis d’abord',
    title: 'A Short Cut',
    titleFr: 'Un raccourci',
    ratio: 45,
    content: `$${f(2, 3)} \\times ${f(1, 2)} = ${f(2, 6)} = ${f(1, 3)}$\n\nThat is the long way.`,
    contentFr: `$${f(2, 3)} \\times ${f(1, 2)} = ${f(2, 6)} = ${f(1, 3)}$\n\nC’est la méthode longue.`,
    check: {
      id: 'chk_short_cut',
      q: 'Which two numbers can you cross out **before** you multiply?',
      qFr: 'Quels deux nombres peux-tu barrer **avant** de multiplier\u00a0?',
      options: [
        { val: 'A', text: 'The two 2s', textFr: 'Les deux 2' },
        { val: 'B', text: 'The 3 and the 1', textFr: 'Le 3 et le 1' },
        { val: 'C', text: 'The 1 and the 2', textFr: 'Le 1 et le 2' },
      ],
      correct: 'A',
      expEn: 'A top and the bottom of the **other** fraction are both 2. Divide both by 2: each becomes **1**. Then $\\dfrac{1 \\times 1}{3 \\times 1} = \\dfrac{1}{3}$: the same answer, with smaller numbers.',
      expFr: 'Un haut et le bas de l’**autre** fraction valent tous les deux 2. Divise les deux par 2\u00a0: chacun devient **1**. Puis $\\dfrac{1 \\times 1}{3 \\times 1} = \\dfrac{1}{3}$\u00a0: la même réponse, avec de plus petits nombres.',
    },
  },

  // 10 ─ Cross-cancel (write) ─────────────────────────────────────────────────────
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'Scissors',
    eyebrow: 'Key word',
    eyebrowFr: 'Mot clé',
    title: 'Cross-Cancel',
    titleFr: 'Simplifier en croix',
    ratio: 45,
    inlineSvg: DIAGRAMS.CROSS_RULE,
    content: 'Cancel first, and the numbers stay small.',
    contentFr: 'Simplifie d’abord\u00a0: les nombres restent petits.',
    notes: [
      {
        tone: 'write',
        text: '**Cross-cancel:** divide a top and a bottom by the same number. Then multiply.',
        textFr: '**Simplifier en croix (cross-cancel)\u00a0:** divise un numérateur et un dénominateur par le même nombre. Puis multiplie.',
      },
      {
        tone: 'info',
        badge: false,
        text: 'A number ÷ itself = **1**, not 0.',
        textFr: 'Un nombre ÷ lui-même = **1**, pas 0.',
      },
    ],
  },

  // 11 ─ Whiteboards → typed: the same number cancels ────────────────────────────
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'Pencil',
    eyebrow: 'Your turn',
    eyebrowFr: 'À toi',
    title: 'Cross Out, Then Multiply',
    titleFr: 'Barre, puis multiplie',
    ratio: 40,
    content: 'Each one has a top and a bottom that are the same.',
    contentFr: 'Chacune a un numérateur et un dénominateur égaux.',
    activity: {
      id: 'act_cross_same',
      type: 'fill',
      prompt: 'Cross out first. Then multiply.',
      promptFr: 'Barre d’abord. Puis multiplie.',
      lines: ['5/6 × 1/5 = [1]/[6]', '2/9 × 9/11 = [2]/[11]', '6/11 × 1/6 = [1]/[11]', '5/8 × 8/9 = [5]/[9]'],
      split: 2,
      explain: '**a** the 5s, **b** the 9s, **c** the 6s, **d** the 8s: each becomes 1.',
      explainFr: '**a** les 5, **b** les 9, **c** les 6, **d** les 8\u00a0: chacun devient 1.',
    },
  },

  // 12 ─ The vote, as a question: can you cancel 6/7 × 2/9? ────────────────────────
  {
    layout: 'split',
    accent: PURPLE,
    icon: 'HelpCircle',
    eyebrow: 'Think first',
    eyebrowFr: 'Réfléchis d’abord',
    title: 'Cancel First?',
    titleFr: 'Simplifier d’abord\u00a0?',
    ratio: 45,
    content: `$${f(6, 7)} \\times ${f(2, 9)}$\n\nNo top is the same as a bottom.`,
    contentFr: `$${f(6, 7)} \\times ${f(2, 9)}$\n\nAucun haut n’est égal à un bas.`,
    check: {
      id: 'chk_factor',
      q: 'Can you still cancel before you multiply?',
      qFr: 'Peut-on quand même simplifier avant de multiplier\u00a0?',
      options: [
        { val: 'A', text: 'No', textFr: 'Non' },
        { val: 'B', text: 'Yes: 6 and 9, ÷ 3', textFr: 'Oui\u00a0: 6 et 9, ÷ 3' },
        { val: 'C', text: 'Yes: 6 and 2, ÷ 2', textFr: 'Oui\u00a0: 6 et 2, ÷ 2' },
      ],
      correct: 'B',
      expEn: '6 and 9 are both in the 3 times table: 6 → 2 and 9 → 3. $\\dfrac{2}{7} \\times \\dfrac{2}{3} = \\dfrac{4}{21}$. C cancels two **tops**: a top cancels only with a bottom.',
      expFr: '6 et 9 sont tous les deux dans la table de 3\u00a0: 6 → 2 et 9 → 3. $\\dfrac{2}{7} \\times \\dfrac{2}{3} = \\dfrac{4}{21}$. C simplifie deux **hauts**\u00a0: un haut se simplifie seulement avec un bas.',
    },
  },

  // 13 ─ Typed: a common factor ─────────────────────────────────────────────────
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'Divide',
    eyebrow: 'Your turn',
    eyebrowFr: 'À toi',
    title: 'Share a Factor',
    titleFr: 'Un facteur commun',
    ratio: 40,
    content: 'Find a number that goes into a top **and** the bottom across the ×. **b** and **c** have two pairs.',
    contentFr: 'Trouve un nombre qui va dans un haut **et** dans le bas de l’autre côté du ×. **b** et **c** ont deux paires.',
    activity: {
      id: 'act_cross_factor',
      type: 'fill',
      prompt: 'Cancel first. Then multiply.',
      promptFr: 'Simplifie d’abord. Puis multiplie.',
      lines: [
        { q: '3/10 × 5/7 = [3]/[14]', hint: 'Does 5 go into 10? Divide both by 5.', hintFr: '5 va-t-il dans 10\u00a0? Divise les deux par 5.' },
        { q: '8/9 × 3/10 = [4]/[15]', hint: '8 and 10 are both even: ÷ 2. Then 3 and 9: ÷ 3.', hintFr: '8 et 10 sont pairs\u00a0: ÷ 2. Puis 3 et 9\u00a0: ÷ 3.' },
        { q: '4/9 × 3/8 = [1]/[6]', hint: '4 goes into 8. 3 goes into 9.', hintFr: '4 va dans 8. 3 va dans 9.' },
      ],
      split: 3,
      explain: '**a** 5 and 10 ÷ 5. **b** 8 and 10 ÷ 2, 3 and 9 ÷ 3. **c** 4 and 8 ÷ 4, 3 and 9 ÷ 3. The long way gives the same: **c** $\\dfrac{12}{72} = \\dfrac{1}{6}$.',
      explainFr: '**a** 5 et 10 ÷ 5. **b** 8 et 10 ÷ 2, 3 et 9 ÷ 3. **c** 4 et 8 ÷ 4, 3 et 9 ÷ 3. La méthode longue donne la même chose\u00a0: **c** $\\dfrac{12}{72} = \\dfrac{1}{6}$.',
    },
  },

  // 14 ─ The vote, as a question: which is bigger? ───────────────────────────────
  {
    layout: 'split',
    accent: PURPLE,
    icon: 'HelpCircle',
    eyebrow: 'Think first',
    eyebrowFr: 'Réfléchis d’abord',
    title: 'Which Is Bigger?',
    titleFr: 'Lequel est le plus grand\u00a0?',
    ratio: 45,
    content: 'Answer before you work anything out.',
    contentFr: 'Réponds avant de calculer.',
    check: {
      id: 'chk_bigger',
      q: 'Which is **bigger**?',
      qFr: 'Lequel est **le plus grand**\u00a0?',
      options: [
        { val: 'A', text: `$${f(5, 6)}$` },
        { val: 'B', text: `$${f(5, 6)} \\times ${f(3, 4)}$` },
        { val: 'C', text: 'They are the same', textFr: 'Ils sont égaux' },
      ],
      correct: 'A',
      expEn: '$\\dfrac{3}{4}$ of something is **less** than all of it. $\\dfrac{5}{6} \\times \\dfrac{3}{4} = \\dfrac{5}{8}$, and $\\dfrac{5}{8}$ is less than $\\dfrac{5}{6}$.',
      expFr: '$\\dfrac{3}{4}$ de quelque chose, c’est **moins** que le tout. $\\dfrac{5}{6} \\times \\dfrac{3}{4} = \\dfrac{5}{8}$, et $\\dfrac{5}{8}$ est plus petit que $\\dfrac{5}{6}$.',
    },
  },

  // 15 ─ Proper fractions (write) ──────────────────────────────────────────────────
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Minimize2',
    eyebrow: 'Key word',
    eyebrowFr: 'Mot clé',
    title: 'Proper Fractions',
    titleFr: 'Les fractions propres',
    ratio: 45,
    inlineSvg: DIAGRAMS.SMALLER,
    content: `$${f(3, 4)}$ of the teal bar is shorter than the bar.`,
    contentFr: `$${f(3, 4)}$ de la barre bleue est plus court que la barre.`,
    notes: [
      {
        tone: 'write',
        text: '**Proper fraction:** the top is smaller than the bottom.\n× a proper fraction: the answer gets **smaller**.',
        textFr: '**Fraction propre (proper fraction)\u00a0:** le numérateur est plus petit que le dénominateur.\n× une fraction propre\u00a0: la réponse devient **plus petite**.',
      },
    ],
  },

  // 16 ─ The cat's bed: area, typed ─────────────────────────────────────────────────
  {
    layout: 'split',
    accent: GREEN,
    icon: 'Square',
    eyebrow: 'Word problem',
    eyebrowFr: 'Problème',
    title: 'The Cat’s New Bed',
    titleFr: 'Le nouveau lit du chat',
    ratio: 50,
    image: cat,
    content: `Mr Bowen buys the cat a bed. It is $${f(5, 6)}$ m long and $${f(3, 5)}$ m wide. What is its **area**?`,
    contentFr: `M. Bowen achète un lit pour le chat. Il mesure $${f(5, 6)}$ m de long et $${f(3, 5)}$ m de large. Quelle est son **aire**\u00a0?`,
    notes: [
      { tone: 'tip', badge: false, text: '**Area** = length × width, in m².', textFr: '**Aire** (area) = longueur × largeur, en m².' },
    ],
    activity: {
      id: 'act_bed',
      type: 'fill',
      prompt: 'In its simplest form. Cancel first if you can.',
      promptFr: 'Sous sa forme la plus simple. Simplifie d’abord si tu peux.',
      lines: [{ q: '5/6 × 3/5 = [1]/[2]', hint: 'The two 5s cancel. Does 3 go into 6?', hintFr: 'Les deux 5 se simplifient. 3 va-t-il dans 6\u00a0?' }],
      explain: 'The 5s cancel, and 3 goes into 6: $\\dfrac{1 \\times 1}{2 \\times 1} = \\dfrac{1}{2}$ m². The long way: $\\dfrac{15}{30} = \\dfrac{1}{2}$. The cat sleeps on the sofa.',
      explainFr: 'Les 5 se simplifient, et 3 va dans 6\u00a0: $\\dfrac{1 \\times 1}{2 \\times 1} = \\dfrac{1}{2}$ m². La méthode longue\u00a0: $\\dfrac{15}{30} = \\dfrac{1}{2}$. Le chat dort sur le canapé.',
    },
  },

  // 17 ─ The rest of the pizza, as a question ────────────────────────────────────────
  {
    layout: 'split',
    accent: GREEN,
    icon: 'Circle',
    eyebrow: 'Word problem',
    eyebrowFr: 'Problème',
    title: 'The Rest of the Pizza',
    titleFr: 'Le reste de la pizza',
    ratio: 50,
    image: pizza,
    content: `Mr Bowen eats $${f(1, 3)}$ of a pizza. The cat eats $${f(1, 2)}$ of **the rest**.`,
    contentFr: `M. Bowen mange $${f(1, 3)}$ d’une pizza. Le chat mange $${f(1, 2)}$ du **reste** (the rest).`,
    notes: [
      {
        tone: 'tip',
        badge: 'Workbook words',
        badgeFr: 'Les mots du cahier',
        text: '**The rest** = what is left. **Not**: 1 − the fraction. If $\\dfrac{3}{8}$ are children, $\\dfrac{5}{8}$ are **not**.',
        textFr: '**The rest** = ce qui reste. **Not** (pas)\u00a0: 1 − la fraction. Si $\\dfrac{3}{8}$ sont des enfants, $\\dfrac{5}{8}$ ne le sont **pas**.',
      },
    ],
    check: {
      id: 'chk_rest',
      q: 'What fraction of the **whole** pizza does the cat eat?',
      qFr: 'Quelle fraction de **toute** la pizza le chat mange-t-il\u00a0?',
      options: [
        { val: 'A', text: `$${f(1, 6)}$` },
        { val: 'B', text: `$${f(1, 3)}$` },
        { val: 'C', text: `$${f(1, 2)}$` },
      ],
      correct: 'B',
      expEn: 'The rest is $1 - \\dfrac{1}{3} = \\dfrac{2}{3}$. Then $\\dfrac{1}{2} \\times \\dfrac{2}{3} = \\dfrac{1}{3}$: the 2s cancel. A takes half of what Mr Bowen ate, not half of the rest. They each get a third. That was the cat’s plan.',
      expFr: 'Le reste, c’est $1 - \\dfrac{1}{3} = \\dfrac{2}{3}$. Puis $\\dfrac{1}{2} \\times \\dfrac{2}{3} = \\dfrac{1}{3}$\u00a0: les 2 se simplifient. A prend la moitié de ce que M. Bowen a mangé, pas la moitié du reste. Chacun a un tiers. C’était le plan du chat.',
    },
  },

  // 18 ─ Before you finish ──────────────────────────────────────────────────────
  {
    layout: 'stack',
    accent: TEAL,
    icon: 'ListChecks',
    eyebrow: 'Before you finish',
    eyebrowFr: 'Avant de finir',
    title: 'Can You Do These?',
    titleFr: 'Sais-tu faire ceci\u00a0?',
    items: [
      { text: '**Of** means ×: a part of a part.', textFr: '**De** (of) veut dire ×\u00a0: une partie d’une partie.' },
      { text: '**Multiply:** tops × tops, bottoms × bottoms. The answer is the **product**.', textFr: '**Multiplier\u00a0:** hauts × hauts, bas × bas. La réponse est le **produit** (product).' },
      { text: '**Cancel** the answer, or **cross-cancel** before you multiply.', textFr: '**Simplifier** la réponse, ou **simplifier en croix** avant de multiplier.' },
      { text: '× a **proper fraction** makes it smaller.', textFr: '× une **fraction propre** rend plus petit.' },
    ],
    notes: [
      { tone: 'homework', text: 'The two traps: adding the bottoms, and writing 0 for a crossed-out number. It is **1**.', textFr: 'Les deux pièges\u00a0: additionner les bas, et écrire 0 pour un nombre barré. C’est **1**.' },
    ],
  },

  // 19 ─ Done ────────────────────────────────────────────────────────────────
  {
    layout: 'hero',
    color: TEAL,
    icon: 'CheckCircle2',
    title: 'Lesson Complete!',
    titleFr: 'Leçon terminée\u00a0!',
    subtitle: 'Now practise: **Cross-cancel**, then **Multiply**. Then the quiz.',
    subtitleFr: 'Maintenant, entraîne-toi\u00a0: **Simplifier en croix**, puis **Multiplier**. Ensuite le quiz.',
  },
];

// Number the "Write this down" boxes and put the counts on the title slide (as 7.1 and 7.2).
export function numbered(deck) {
  const writes = deck.flatMap((s) => [...(s.notes || []), ...(Array.isArray(s.columns) ? s.columns : []).flatMap((c) => c.notes || [])])
    .filter((n) => n.tone === 'write');
  writes.forEach((n, i) => {
    n.badge = `Write this down · ${i + 1} of ${writes.length}`;
    n.badgeFr = `Écris ceci · ${i + 1} sur ${writes.length}`;
  });
  const questions = deck.filter((s) => s.check || s.activity).length;
  deck[0].chips = [
    { icon: 'Pencil', text: `${writes.length} things to write down`, textFr: `${writes.length} choses à écrire` },
    { icon: 'HelpCircle', text: `${questions} questions to answer`, textFr: `${questions} questions` },
  ];
  return deck;
}

export const notes = numbered(slides);
