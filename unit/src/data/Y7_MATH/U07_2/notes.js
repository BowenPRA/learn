// unit/src/data/Y7_MATH/U07_2/notes.js
// Maths 7.2 Lesson 1, Adding Fractions — the self-study notes from the classroom deck
// 7.2 Part 1 (classroom/content/y7-math/U07_2a), streamlined (Bowen, 26 November 2026:
// "take out some of the fat and also the parts of those classroom slides that should be
// questions … better integrated into questions for my students to answer").
//
// From 25 slides to 19:
// - Gone: the goals and the checklist slides (the title card and slide 18 say it once),
//   Count the Pieces and Find the Bottom (the steppers are for the projector; the Same
//   Denominator and Make Them Match tasks do the moving now), the drawing slide, and the
//   exit slide (its sums are in the tasks).
// - Questions now: the starter, both votes (7/12 + 1/12 = 8/12; the pizza test), thirds
//   and quarters, the LCM of 4 and 6, More Than 1? (which sum is more than 1). The three
//   whiteboard sets and two word problems are typed (`fill`, utils/fracFill.js, which
//   reads + since this lesson). Every question comes before the slide that answers it.
// - Kept: the four "Write this down" panels (same denominator, simplest form, common
//   denominator, different denominators) and the decks' pictures, imported from the
//   deck's own diagrams.js (one source; the diagrams stay in English, as on the deck).
// The numbers are the deck's own; the tasks use new ones.
//
// English, French and Hebrew (the deck is EN / FR / HE). Hebrew: every sign and sum
// inside $…$ so it stays left to right; HCF = ממג"ב, LCM = כמק"ב, as on the deck.
import { DIAGRAMS } from '../../../../../classroom/content/y7-math/U07_2a/diagrams.js';
import coffee from '../../../../../classroom/content/y7-math/U07_2a/images/coffee.jpg';
import banhmi from '../../../../../classroom/content/y7-math/U07_2a/images/banhmi.jpg';

const TEAL = '#0087a8';
const PURPLE = '#5c2483';
const ORANGE = '#c25e12';
const GREEN = '#4a8b23';

const f = (n, d) => `\\dfrac{${n}}{${d}}`;

const slides = [
  // 1 ─ Title ──────────────────────────────────────────────────────────────
  {
    layout: 'hero',
    color: ORANGE,
    icon: 'Combine',
    brand: 'Year 7 Mathematics',
    brandFr: 'Maths 7e année',
    brandHe: 'מתמטיקה · Year 7',
    eyebrow: 'Unit 7 · 7.2 · Lesson 1',
    eyebrowFr: 'Unité 7 · 7.2 · Leçon 1',
    eyebrowHe: 'יחידה 7 · 7.2 · שיעור 1',
    title: 'Adding Fractions',
    titleFr: 'Additionner des fractions',
    titleHe: 'חיבור שברים',
    compact: true,
    objective: 'Add fractions with the same denominator, finish the answer, and add fractions with different denominators.',
    objectiveFr: 'Additionner des fractions de même dénominateur, terminer la réponse, et additionner des fractions de dénominateurs différents.',
    objectiveHe: 'לחבר שברים עם אותו מכנה, לסיים את התשובה, ולחבר שברים עם מכנים שונים.',
    card: {
      icon: 'Lightbulb',
      badge: 'The big idea',
      badgeFr: 'L’idée clé',
      badgeHe: 'הרעיון המרכזי',
      text: 'You can only add pieces of the **same size**. If they are different, **cut them** to the same size first.',
      textFr: 'On additionne seulement des parts de **même taille**. Si elles sont différentes, **coupe-les** d’abord à la même taille.',
      textHe: 'אפשר לחבר רק חתיכות **באותו גודל**. אם הן שונות, קודם **חותכים אותן** לאותו גודל.',
    },
  },

  // 2 ─ The starter, as a question ────────────────────────────────────────
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'Circle',
    eyebrow: 'Think first',
    eyebrowFr: 'Réfléchis d’abord',
    eyebrowHe: 'קודם חושבים',
    title: 'Lunch and Dinner',
    titleFr: 'Déjeuner et dîner',
    titleHe: 'צהריים וערב',
    ratio: 50,
    inlineSvg: DIAGRAMS.STARTER,
    content: `Mr Bowen eats $${f(3, 8)}$ of a pizza for lunch and $${f(2, 8)}$ for dinner.`,
    contentFr: `M. Bowen mange $${f(3, 8)}$ d’une pizza au déjeuner et $${f(2, 8)}$ au dîner.`,
    contentHe: `מר בואן אוכל $${f(3, 8)}$ פיצה בצהריים ו-$${f(2, 8)}$ בערב.`,
    check: {
      id: 'chk_lunch',
      q: 'How much of the pizza did he eat?',
      qFr: 'Quelle part de la pizza a-t-il mangée ?',
      qHe: 'כמה מהפיצה הוא אכל?',
      options: [
        { val: 'A', text: `$${f(5, 16)}$` },
        { val: 'B', text: `$${f(5, 8)}$` },
        { val: 'C', text: `$${f(6, 16)}$` },
      ],
      correct: 'B',
      expEn: '3 eighths + 2 eighths = **5 eighths**. The pieces stay eighths. A adds the bottoms too, and $\\dfrac{5}{16}$ is **less** than his lunch on its own.',
      expFr: '3 huitièmes + 2 huitièmes = **5 huitièmes**. Les parts restent des huitièmes. A additionne aussi les bas, et $\\dfrac{5}{16}$, c’est **moins** que son déjeuner tout seul.',
      expHe: '3 שמיניות + 2 שמיניות = **5 שמיניות**. החתיכות נשארות שמיניות. A מחבר גם את המכנים, ו-$\\dfrac{5}{16}$ זה **פחות** מארוחת הצהריים לבד.',
    },
  },

  // 3 ─ The same denominator (write) ─────────────────────────────────────────
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Combine',
    eyebrow: 'The same denominator',
    eyebrowFr: 'Le même dénominateur',
    eyebrowHe: 'אותו מכנה',
    title: 'Eighths Is a Name',
    titleFr: '« Huitièmes » est un nom',
    titleHe: '"שמיניות" זה שם',
    ratio: 45,
    inlineSvg: DIAGRAMS.APPLES,
    content: 'The **numerator** counts. The **denominator** names the piece, like **apples**.',
    contentFr: 'Le **numérateur** compte. Le **dénominateur** donne le nom de la part, comme **pommes**.',
    contentHe: '**המונה** סופר. **המכנה** נותן שם לחתיכה, כמו **תפוחים**.',
    notes: [
      {
        tone: 'write',
        text: '**Same denominator:** add the numerators. The denominator stays the same.\n$\\dfrac{3}{8} + \\dfrac{2}{8} = \\dfrac{5}{8}$',
        textFr: '**Même dénominateur (same denominator) :** additionne les numérateurs. Le dénominateur ne change pas.\n$\\dfrac{3}{8} + \\dfrac{2}{8} = \\dfrac{5}{8}$',
        textHe: '**אותו מכנה (same denominator):** מחברים את המונים. המכנה נשאר אותו דבר.\n$\\dfrac{3}{8} + \\dfrac{2}{8} = \\dfrac{5}{8}$',
      },
      {
        tone: 'homework',
        text: 'Never add the denominators: the pieces do not get smaller.',
        textFr: 'N’additionne jamais les dénominateurs : les parts ne deviennent pas plus petites.',
        textHe: 'אף פעם לא מחברים את המכנים: החתיכות לא נעשות קטנות יותר.',
      },
    ],
  },

  // 4 ─ Whiteboards → typed: add, then say it ────────────────────────────────
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Pencil',
    eyebrow: 'Your turn',
    eyebrowFr: 'À toi',
    eyebrowHe: 'תורכם',
    title: 'Add and Say It',
    titleFr: 'Additionne et dis-le',
    titleHe: 'חברו ואמרו',
    ratio: 45,
    content: 'Type each top. Then **say** each answer in English: **four fifths**.',
    contentFr: 'Écris chaque haut. Puis **dis** chaque réponse en anglais : **four fifths**.',
    contentHe: 'כתבו כל מונה. אחר כך **אמרו** כל תשובה באנגלית: **four fifths**.',
    activity: {
      id: 'act_same',
      type: 'fill',
      prompt: 'Fill every box. Then press Check.',
      promptFr: 'Remplis chaque case. Puis appuie sur Vérifier.',
      promptHe: 'מלאו כל תיבה. אחר כך לחצו על בדיקה.',
      lines: ['1/5 + 3/5 = [4]/5', '4/9 + 4/9 = [8]/9', '3/10 + 6/10 = [9]/10', '3/11 + 2/11 + 5/11 = [10]/11'],
      split: 2,
      explain: '**a** four fifths, **b** eight ninths, **c** nine tenths, **d** ten elevenths. Three fractions add the same way: 3 + 2 + 5 = 10.',
      explainFr: '**a** four fifths (quatre cinquièmes), **b** eight ninths, **c** nine tenths, **d** ten elevenths. Trois fractions s’additionnent pareil : 3 + 2 + 5 = 10.',
      explainHe: '**a** four fifths (ארבע חמישיות), **b** eight ninths, **c** nine tenths, **d** ten elevenths. שלושה שברים מחברים באותה דרך: $3 + 2 + 5 = 10$.',
    },
  },

  // 5 ─ The vote, as a question: the smallest numbers ─────────────────────────
  {
    layout: 'split',
    accent: PURPLE,
    icon: 'Scissors',
    eyebrow: 'Finish it',
    eyebrowFr: 'Termine',
    eyebrowHe: 'מסיימים',
    title: 'The Smallest Numbers',
    titleFr: 'Les plus petits nombres',
    titleHe: 'המספרים הקטנים ביותר',
    ratio: 45,
    content: `$${f(7, 12)} + ${f(1, 12)} = ${f(8, 12)}$\n\nWrite it with the **smallest** numbers.`,
    contentFr: `$${f(7, 12)} + ${f(1, 12)} = ${f(8, 12)}$\n\nÉcris-la avec les **plus petits** nombres.`,
    contentHe: `$${f(7, 12)} + ${f(1, 12)} = ${f(8, 12)}$\n\nכתבו אותו עם המספרים **הקטנים ביותר**.`,
    check: {
      id: 'chk_smallest',
      q: `Which is $${f(8, 12)}$ with the smallest numbers?`,
      qFr: `Quelle est $${f(8, 12)}$ avec les plus petits nombres ?`,
      qHe: `מהו $${f(8, 12)}$ עם המספרים הקטנים ביותר?`,
      options: [
        { val: 'A', text: `$${f(4, 6)}$` },
        { val: 'B', text: `$${f(2, 3)}$` },
        { val: 'C', text: `$${f(7, 11)}$` },
      ],
      correct: 'B',
      expEn: 'A is the same amount, but **not finished**: 4 and 6 can still be divided by 2. The biggest number that divides 8 and 12 is **4**: $\\dfrac{8}{12} = \\dfrac{2}{3}$ in one step. C takes 1 away from both, which changes the amount.',
      expFr: 'A, c’est la même quantité, mais **pas terminée** : 4 et 6 se divisent encore par 2. Le plus grand nombre qui divise 8 et 12, c’est **4** : $\\dfrac{8}{12} = \\dfrac{2}{3}$ en une étape. C enlève 1 aux deux, ce qui change la quantité.',
      expHe: 'A זו אותה כמות, אבל **לא גמורה**: אפשר עוד לחלק את 4 ואת 6 ב-2. המספר הגדול ביותר שמחלק את 8 ואת 12 הוא **4**: $\\dfrac{8}{12} = \\dfrac{2}{3}$ בצעד אחד. C מוריד 1 משניהם, וזה משנה את הכמות.',
    },
  },

  // 6 ─ Simplest form by the HCF (write) ─────────────────────────────────────
  {
    layout: 'split',
    accent: PURPLE,
    icon: 'Scissors',
    eyebrow: 'Key words',
    eyebrowFr: 'Mots clés',
    eyebrowHe: 'מילות מפתח',
    title: 'Divide by the HCF',
    titleFr: 'Divise par le PGCD',
    titleHe: 'מחלקים בממג"ב',
    ratio: 50,
    inlineSvg: DIAGRAMS.SIMPLEST,
    content: 'All three are the same amount. Only $\\dfrac{2}{3}$ is finished.',
    contentFr: 'Les trois sont la même quantité. Seule $\\dfrac{2}{3}$ est terminée.',
    contentHe: 'שלושתם אותה כמות. רק $\\dfrac{2}{3}$ גמור.',
    notes: [
      {
        tone: 'write',
        text: '**Simplest form:** divide the numerator and the denominator by their **HCF**.\n$\\dfrac{8 \\div 4}{12 \\div 4} = \\dfrac{2}{3}$',
        textFr: '**Forme la plus simple (simplest form) :** divise le numérateur et le dénominateur par leur **PGCD**.\n$\\dfrac{8 \\div 4}{12 \\div 4} = \\dfrac{2}{3}$',
        textHe: '**הצורה המצומצמת (simplest form):** מחלקים את המונה ואת המכנה **בממג"ב** שלהם (HCF).\n$\\dfrac{8 \\div 4}{12 \\div 4} = \\dfrac{2}{3}$',
      },
    ],
  },

  // 7 ─ More than 1: six fifths ───────────────────────────────────────────────
  {
    layout: 'split',
    accent: PURPLE,
    icon: 'Circle',
    eyebrow: 'Finish it',
    eyebrowFr: 'Termine',
    eyebrowHe: 'מסיימים',
    title: 'Six Fifths',
    titleFr: 'Six cinquièmes',
    titleHe: 'שש חמישיות',
    ratio: 50,
    inlineSvg: DIAGRAMS.SIX_FIFTHS,
    content: `$${f(3, 5)} + ${f(3, 5)} = ${f(6, 5)}$. One pizza has only **5** fifths, so the sixth slice starts a new pizza.`,
    contentFr: `$${f(3, 5)} + ${f(3, 5)} = ${f(6, 5)}$. Une pizza n’a que **5** cinquièmes : la sixième part commence une nouvelle pizza.`,
    contentHe: `$${f(3, 5)} + ${f(3, 5)} = ${f(6, 5)}$. בפיצה אחת יש רק **5** חמישיות, אז החתיכה השישית מתחילה פיצה חדשה.`,
    notes: [
      {
        tone: 'tip',
        badge: 'From 7.1',
        badgeFr: 'Vu en 7.1',
        badgeHe: 'מ-7.1',
        text: '**Improper → mixed:** divide. $6 \\div 5 = 1$ remainder $1$, so $\\dfrac{6}{5} = 1\\dfrac{1}{5}$',
        textFr: '**Impropre → mixte :** divise. $6 \\div 5 = 1$ reste $1$, donc $\\dfrac{6}{5} = 1\\dfrac{1}{5}$',
        textHe: '**מדומה ← מעורב:** מחלקים. $6 \\div 5 = 1$ שארית $1$, ולכן $\\dfrac{6}{5} = 1\\dfrac{1}{5}$',
      },
    ],
  },

  // 8 ─ Whiteboards → typed: finish them ──────────────────────────────────────
  {
    layout: 'split',
    accent: PURPLE,
    icon: 'Pencil',
    eyebrow: 'Your turn',
    eyebrowFr: 'À toi',
    eyebrowHe: 'תורכם',
    title: 'Finish Them',
    titleFr: 'Termine-les',
    titleHe: 'סיימו אותם',
    ratio: 40,
    content: 'Add. Then write each answer in its **simplest form**, or as a **mixed number**.',
    contentFr: 'Additionne. Puis écris chaque réponse sous sa **forme la plus simple**, ou en **nombre mixte**.',
    contentHe: 'חברו. אחר כך כתבו כל תשובה **בצורה המצומצמת**, או **כמספר מעורב**.',
    notes: [
      {
        tone: 'tip',
        badge: false,
        text: '**d** needs both: a mixed number, then the simplest form.',
        textFr: '**d** demande les deux : un nombre mixte, puis la forme la plus simple.',
        textHe: 'ב-**d** צריך את שניהם: מספר מעורב, ואז הצורה המצומצמת.',
      },
    ],
    activity: {
      id: 'act_finish',
      type: 'fill',
      prompt: 'Fill every box. Then press Check.',
      promptFr: 'Remplis chaque case. Puis appuie sur Vérifier.',
      promptHe: 'מלאו כל תיבה. אחר כך לחצו על בדיקה.',
      lines: [
        '1/6 + 1/6 = [2]/6 = [1]/[3]',
        '5/12 + 5/12 = [10]/12 = [5]/[6]',
        '7/9 + 4/9 = [11]/9 = [1] [2]/9',
        { q: '7/12 + 11/12 = [18]/12 = [1] [1]/[2]', hint: '18 ÷ 12 = 1 remainder 6, so 1 6/12. Then divide 6 and 12 by 6.', hintFr: '18 ÷ 12 = 1 reste 6, donc 1 6/12. Puis divise 6 et 12 par 6.', hintHe: '18 ÷ 12 = 1 שארית 6, כלומר 1 6/12. אחר כך חלקו את 6 ואת 12 ב-6.' },
      ],
      split: 4,
      explain: '**a** ÷ 2, **b** ÷ 2. **c** $11 \\div 9 = 1$ remainder 2. **d** $\\dfrac{18}{12} = 1\\dfrac{6}{12} = 1\\dfrac{1}{2}$: the whole number stays, the fraction ÷ 6.',
      explainFr: '**a** ÷ 2, **b** ÷ 2. **c** $11 \\div 9 = 1$ reste 2. **d** $\\dfrac{18}{12} = 1\\dfrac{6}{12} = 1\\dfrac{1}{2}$ : le nombre entier reste, la fraction ÷ 6.',
      explainHe: '**a** $\\div 2$ ו-**b** $\\div 2$. **c** $11 \\div 9 = 1$ שארית 2. **d** $\\dfrac{18}{12} = 1\\dfrac{6}{12} = 1\\dfrac{1}{2}$: המספר השלם נשאר, והשבר $\\div 6$.',
    },
  },

  // 9 ─ The pizza test, as a question ───────────────────────────────────────────
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'Circle',
    eyebrow: 'Think first',
    eyebrowFr: 'Réfléchis d’abord',
    eyebrowHe: 'קודם חושבים',
    title: 'Mr Bowen’s Pizza Test',
    titleFr: 'Le test pizza de M. Bowen',
    titleHe: 'מבחן הפיצה של מר בואן',
    ratio: 50,
    inlineSvg: DIAGRAMS.PIZZA_TEST,
    content: 'Mr Bowen tests two pizza shops for his party. **Shop A** cuts its pizza into **4**. **Shop B** cuts into **8**. He eats one slice from each.',
    contentFr: 'M. Bowen teste deux pizzerias pour sa fête. La **pizzeria A** coupe sa pizza en **4**. La **pizzeria B** en **8**. Il mange une part de chaque.',
    contentHe: 'מר בואן בודק שתי פיצריות למסיבה שלו. **פיצרייה A** חותכת את הפיצה ל-**4**. **פיצרייה B** חותכת ל-**8**. הוא אוכל חתיכה אחת מכל אחת.',
    check: {
      id: 'chk_pizza_test',
      q: `How much pizza did he eat? $${f(1, 4)} + ${f(1, 8)} = \\;?$`,
      qFr: `Combien de pizza a-t-il mangé ? $${f(1, 4)} + ${f(1, 8)} = \\;?$`,
      qHe: `כמה פיצה הוא אכל? $${f(1, 4)} + ${f(1, 8)} = \\;?$`,
      options: [
        { val: 'A', text: `$${f(2, 12)}$` },
        { val: 'B', text: `$${f(3, 8)}$` },
        { val: 'C', text: `$${f(2, 8)}$` },
      ],
      correct: 'B',
      expEn: 'Cut Shop A’s big slice in two: $\\dfrac{1}{4} = \\dfrac{2}{8}$. Now both are eighths: $\\dfrac{2}{8} + \\dfrac{1}{8} = \\dfrac{3}{8}$. A adds the tops and the bottoms: $\\dfrac{2}{12}$ is less than the quarter slice on its own.',
      expFr: 'Coupe la grande part de la pizzeria A en deux : $\\dfrac{1}{4} = \\dfrac{2}{8}$. Maintenant, ce sont deux fois des huitièmes : $\\dfrac{2}{8} + \\dfrac{1}{8} = \\dfrac{3}{8}$. A additionne les hauts et les bas : $\\dfrac{2}{12}$, c’est moins que le quart tout seul.',
      expHe: 'חותכים את החתיכה הגדולה של פיצרייה A לשתיים: $\\dfrac{1}{4} = \\dfrac{2}{8}$. עכשיו שתיהן שמיניות: $\\dfrac{2}{8} + \\dfrac{1}{8} = \\dfrac{3}{8}$. A מחבר את המונים ואת המכנים: $\\dfrac{2}{12}$ זה פחות מחתיכת הרבע לבד.',
    },
  },

  // 10 ─ A common denominator (write) ────────────────────────────────────────────
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'Scissors',
    eyebrow: 'Key words',
    eyebrowFr: 'Mots clés',
    eyebrowHe: 'מילות מפתח',
    title: 'Common Denominator',
    titleFr: 'Dénominateur commun',
    titleHe: 'מכנה משותף',
    ratio: 50,
    inlineSvg: DIAGRAMS.QUARTER_EIGHTH,
    content: 'Cut the big slice first. Then add.',
    contentFr: 'Coupe d’abord la grande part. Puis additionne.',
    contentHe: 'קודם חותכים את החתיכה הגדולה. אחר כך מחברים.',
    notes: [
      {
        tone: 'write',
        text: '**Common denominator:** the same denominator for both fractions. It is in **both** times tables.',
        textFr: '**Dénominateur commun (common denominator) :** le même dénominateur pour les deux fractions. Il est dans les **deux** tables de multiplication.',
        textHe: '**מכנה משותף (common denominator):** אותו מכנה לשני השברים. הוא נמצא **בשני** לוחות הכפל.',
      },
      {
        tone: 'tip',
        badge: 'From 7.1',
        badgeFr: 'Vu en 7.1',
        badgeHe: 'מ-7.1',
        text: 'Change a fraction with **equivalent fractions**: multiply the top and the bottom by the same number.',
        textFr: 'Transforme une fraction avec les **fractions équivalentes** : multiplie le haut et le bas par le même nombre.',
        textHe: 'משנים שבר בעזרת **שברים שקולים**: כופלים את המונה ואת המכנה באותו מספר.',
      },
    ],
  },

  // 11 ─ Ask before you tell: thirds and quarters ──────────────────────────────
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'Scissors',
    eyebrow: 'Think first',
    eyebrowFr: 'Réfléchis d’abord',
    eyebrowHe: 'קודם חושבים',
    title: 'Thirds and Quarters',
    titleFr: 'Tiers et quarts',
    titleHe: 'שלישים ורבעים',
    ratio: 50,
    inlineSvg: DIAGRAMS.THIRDS_QUARTERS,
    content: 'Mr Bowen wants to add **a third** and **a quarter**. Neither one is a multiple of the other.',
    contentFr: 'M. Bowen veut additionner **un tiers** et **un quart**. Aucun n’est un multiple de l’autre.',
    contentHe: 'מר בואן רוצה לחבר **שליש** ו**רבע**. אף אחד מהם לא כפולה של השני.',
    check: {
      id: 'chk_thirds_quarters',
      q: 'What size pieces can he cut **both** into?',
      qFr: 'En quelles parts peut-il couper les **deux** ?',
      qHe: 'לאיזה גודל חתיכות אפשר לחתוך את **שניהם**?',
      options: [
        { val: 'A', text: 'sevenths', textFr: 'des septièmes', textHe: 'שביעיות' },
        { val: 'B', text: 'twelfths', textFr: 'des douzièmes', textHe: 'שנים-עשר חלקים' },
        { val: 'C', text: 'quarters', textFr: 'des quarts', textHe: 'רבעים' },
      ],
      correct: 'B',
      expEn: '**12** is in the 3 times table and the 4 times table. Cut each third into 4 and each quarter into 3: both are twelfths. 7 is 3 + 4, and it is in neither times table.',
      expFr: '**12** est dans la table de 3 et dans la table de 4. Coupe chaque tiers en 4 et chaque quart en 3 : ce sont des douzièmes. 7, c’est 3 + 4, et il n’est dans aucune des deux tables.',
      expHe: '**12** נמצא בלוח הכפל של 3 ובלוח הכפל של 4. חותכים כל שליש ל-4 וכל רבע ל-3: שניהם חלקים של 12. 7 זה $3 + 4$, והוא לא נמצא באף אחד מלוחות הכפל.',
    },
  },

  // 12 ─ The LCM, as a question (was the Find the Bottom stepper) ─────────────
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'Search',
    eyebrow: 'Find the bottom',
    eyebrowFr: 'Trouve le bas',
    eyebrowHe: 'מוצאים את המכנה',
    title: 'Where the Tables Meet',
    titleFr: 'Là où les tables se rencontrent',
    titleHe: 'איפה לוחות הכפל נפגשים',
    ratio: 45,
    content: `Add $${f(3, 4)} + ${f(1, 6)}$.\n\n**4** times table: 4, 8, 12, 16, 20, 24\n**6** times table: 6, 12, 18, 24`,
    contentFr: `Additionne $${f(3, 4)} + ${f(1, 6)}$.\n\nTable de **4** : 4, 8, 12, 16, 20, 24\nTable de **6** : 6, 12, 18, 24`,
    contentHe: `חברו $${f(3, 4)} + ${f(1, 6)}$.\n\nלוח הכפל של **4**: $4, 8, 12, 16, 20, 24$\nלוח הכפל של **6**: $6, 12, 18, 24$`,
    check: {
      id: 'chk_lcm',
      q: 'Which common denominator keeps the numbers smallest?',
      qFr: 'Quel dénominateur commun garde les plus petits nombres ?',
      qHe: 'איזה מכנה משותף שומר על המספרים הכי קטנים?',
      options: [
        { val: 'A', text: '24 (4 × 6)' },
        { val: 'B', text: '12' },
        { val: 'C', text: '10 (4 + 6)' },
      ],
      correct: 'B',
      expEn: '**12** is the first number in both times tables: the **lowest common multiple** (LCM). $\\dfrac{9}{12} + \\dfrac{2}{12} = \\dfrac{11}{12}$. 24 works too, but the numbers are bigger and you must simplify at the end. 10 is not in either times table.',
      expFr: '**12** est le premier nombre dans les deux tables : le **plus petit commun multiple** (PPCM). $\\dfrac{9}{12} + \\dfrac{2}{12} = \\dfrac{11}{12}$. 24 marche aussi, mais les nombres sont plus grands et il faut simplifier à la fin. 10 n’est dans aucune des deux tables.',
      expHe: '**12** הוא המספר הראשון בשני לוחות הכפל: **הכפולה המשותפת הקטנה ביותר** (כמק"ב, LCM). $\\dfrac{9}{12} + \\dfrac{2}{12} = \\dfrac{11}{12}$. גם 24 עובד, אבל המספרים גדולים יותר וצריך לצמצם בסוף. 10 לא נמצא באף אחד מלוחות הכפל.',
    },
  },

  // 13 ─ Adding with the LCM (write) ────────────────────────────────────────────
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'Scissors',
    eyebrow: 'Different denominators',
    eyebrowFr: 'Dénominateurs différents',
    eyebrowHe: 'מכנים שונים',
    title: 'Adding With the LCM',
    titleFr: 'Additionner avec le PPCM',
    titleHe: 'מחברים בעזרת הכמק"ב',
    ratio: 50,
    inlineSvg: DIAGRAMS.DIFF_METHOD,
    content: 'Follow the arrows: the same × on the top and the bottom.',
    contentFr: 'Suis les flèches : le même × en haut et en bas.',
    contentHe: 'עקבו אחרי החצים: אותו כפל במונה ובמכנה.',
    notes: [
      {
        tone: 'write',
        text: '**Different denominators:**\n1 Find the **LCM** of the denominators.\n2 Change both fractions to that denominator.\n3 Add the numerators.',
        textFr: '**Dénominateurs différents (different denominators) :**\n1 Trouve le **PPCM** des dénominateurs.\n2 Transforme les deux fractions avec ce dénominateur.\n3 Additionne les numérateurs.',
        textHe: '**מכנים שונים (different denominators):**\n1 מוצאים את **הכמק"ב** (LCM) של המכנים.\n2 מרחיבים את שני השברים למכנה הזה.\n3 מחברים את המונים.',
      },
    ],
  },

  // 14 ─ Whiteboards → typed: change, then add ─────────────────────────────────
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'Pencil',
    eyebrow: 'Your turn',
    eyebrowFr: 'À toi',
    eyebrowHe: 'תורכם',
    title: 'Change, Then Add',
    titleFr: 'Transforme, puis additionne',
    titleHe: 'מרחיבים, ואז מחברים',
    ratio: 35,
    content: '**a** and **b**: change **one** fraction.\n**c** and **d**: change **both**.',
    contentFr: '**a** et **b** : transforme **une** fraction.\n**c** et **d** : transforme les **deux**.',
    contentHe: '**a** ו-**b**: מרחיבים שבר **אחד**.\n**c** ו-**d**: מרחיבים את **שניהם**.',
    activity: {
      id: 'act_diff',
      type: 'fill',
      prompt: 'Fill every box. Then press Check.',
      promptFr: 'Remplis chaque case. Puis appuie sur Vérifier.',
      promptHe: 'מלאו כל תיבה. אחר כך לחצו על בדיקה.',
      lines: [
        '1/3 + 2/9 = [3]/9 + 2/9 = [5]/9',
        '1/5 + 3/10 = [2]/10 + 3/10 = [1]/[2]',
        '2/3 + 1/4 = [8]/12 + [3]/12 = [11]/12',
        { q: '3/4 + 5/6 = [9]/12 + [10]/12 = [1] [7]/12', hint: 'The LCM of 4 and 6 is 12. 4 × 3 = 12 and 6 × 2 = 12: do the same to each top.', hintFr: 'Le PPCM de 4 et 6 est 12. 4 × 3 = 12 et 6 × 2 = 12 : fais pareil à chaque haut.', hintHe: 'הכמק"ב של 4 ו-6 הוא 12. 4 × 3 = 12 ו-6 × 2 = 12: עשו אותו דבר לכל מונה.' },
      ],
      split: 4,
      explain: '**a** $1 \\times 3$, **b** $1 \\times 2$, then $\\dfrac{5}{10} = \\dfrac{1}{2}$. **c** $\\times 4$ and $\\times 3$. **d** $\\times 3$ and $\\times 2$, then $19 \\div 12 = 1$ remainder 7.',
      explainFr: '**a** $1 \\times 3$, **b** $1 \\times 2$, puis $\\dfrac{5}{10} = \\dfrac{1}{2}$. **c** $\\times 4$ et $\\times 3$. **d** $\\times 3$ et $\\times 2$, puis $19 \\div 12 = 1$ reste 7.',
      explainHe: '**a** $1 \\times 3$ ו-**b** $1 \\times 2$, ואז $\\dfrac{5}{10} = \\dfrac{1}{2}$. **c** $\\times 4$ ו-$\\times 3$. **d** $\\times 3$ ו-$\\times 2$, ואז $19 \\div 12 = 1$ שארית 7.',
    },
  },

  // 15 ─ More Than 1? (the standing game), as a question ──────────────────────
  {
    layout: 'split',
    accent: GREEN,
    icon: 'Scale',
    eyebrow: 'More than 1?',
    eyebrowFr: 'Plus de 1 ?',
    eyebrowHe: 'יותר מ-1?',
    title: 'Arms Up or Arms Down',
    titleFr: 'Bras en haut ou en bas',
    titleHe: 'ידיים למעלה או למטה',
    ratio: 45,
    content: 'In class: **arms up** if the sum is more than 1, **arms down** if it is less. Look before you work it out.',
    contentFr: 'En classe : **bras en haut** si la somme fait plus de 1, **bras en bas** si elle fait moins. Regarde avant de calculer.',
    contentHe: 'בכיתה: **ידיים למעלה** אם הסכום יותר מ-1, **ידיים למטה** אם פחות. הסתכלו לפני שאתם מחשבים.',
    notes: [
      {
        tone: 'tip',
        badge: false,
        text: 'Both **more than a half**: more than 1. Both **less than a half**: less than 1.',
        textFr: 'Les deux **plus d’une demie** : plus de 1. Les deux **moins d’une demie** : moins de 1.',
        textHe: 'שניהם **יותר מחצי**: יותר מ-1. שניהם **פחות מחצי**: פחות מ-1.',
      },
    ],
    check: {
      id: 'chk_more_than_one',
      q: 'Which sum is **more than 1**?',
      qFr: 'Quelle somme fait **plus de 1** ?',
      qHe: 'איזה סכום הוא **יותר מ-1**?',
      options: [
        { val: 'A', text: `$${f(2, 5)} + ${f(3, 10)}$` },
        { val: 'B', text: `$${f(5, 9)} + ${f(5, 9)}$` },
        { val: 'C', text: `$${f(5, 11)} + ${f(4, 11)}$` },
      ],
      correct: 'B',
      expEn: '$\\dfrac{5}{9}$ is more than a half, so two of them make more than 1: $\\dfrac{10}{9} = 1\\dfrac{1}{9}$. In A and C both fractions are less than a half. Big numbers do not make a big fraction.',
      expFr: '$\\dfrac{5}{9}$, c’est plus d’une demie, donc deux font plus de 1 : $\\dfrac{10}{9} = 1\\dfrac{1}{9}$. Dans A et C, les deux fractions font moins d’une demie. De grands nombres ne font pas une grande fraction.',
      expHe: '$\\dfrac{5}{9}$ זה יותר מחצי, אז שניים כאלה הם יותר מ-1: $\\dfrac{10}{9} = 1\\dfrac{1}{9}$. ב-A וב-C שני השברים פחות מחצי. מספרים גדולים לא עושים שבר גדול.',
    },
  },

  // 16 ─ Word problem: coffee (one changes, then the simplest form) ───────────
  {
    layout: 'split',
    accent: GREEN,
    icon: 'Coffee',
    eyebrow: 'Word problem',
    eyebrowFr: 'Problème',
    eyebrowHe: 'בעיה מילולית',
    title: 'Mr Bowen’s Coffee',
    titleFr: 'Le café de M. Bowen',
    titleHe: 'הקפה של מר בואן',
    ratio: 50,
    image: coffee,
    content: `Mr Bowen drinks $${f(3, 10)}$ of a litre of cà phê sữa đá in the morning and $${f(1, 2)}$ a litre after lunch. How much coffee is that?`,
    contentFr: `M. Bowen boit $${f(3, 10)}$ de litre de cà phê sữa đá le matin et $${f(1, 2)}$ litre après le déjeuner. Combien de café en tout ?`,
    contentHe: `מר בואן שותה $${f(3, 10)}$ ליטר קפה קר וייטנאמי (cà phê sữa đá) בבוקר ו-$${f(1, 2)}$ ליטר אחרי הצהריים. כמה קפה זה?`,
    activity: {
      id: 'act_coffee',
      type: 'fill',
      prompt: 'Write it in its simplest form.',
      promptFr: 'Écris-la sous sa forme la plus simple.',
      promptHe: 'כתבו בצורה המצומצמת.',
      lines: ['3/10 + 1/2 = 3/10 + [5]/10 = [8]/10 = [4]/[5]'],
      explain: '10 is in the 2 times table, so only the half changes: $\\dfrac{1}{2} = \\dfrac{5}{10}$. Then $\\dfrac{8}{10} = \\dfrac{4}{5}$ of a litre (÷ 2). He is very awake.',
      explainFr: '10 est dans la table de 2, donc seule la demie change : $\\dfrac{1}{2} = \\dfrac{5}{10}$. Puis $\\dfrac{8}{10} = \\dfrac{4}{5}$ de litre (÷ 2). Il est très réveillé.',
      explainHe: '10 נמצא בלוח הכפל של 2, אז רק החצי משתנה: $\\dfrac{1}{2} = \\dfrac{5}{10}$. ואז $\\dfrac{8}{10} = \\dfrac{4}{5}$ ליטר $(\\div 2)$. הוא ער מאוד.',
    },
  },

  // 17 ─ Word problem: petrol for one bánh mì (both change) ─────────────────
  {
    layout: 'split',
    accent: GREEN,
    icon: 'Route',
    eyebrow: 'Word problem',
    eyebrowFr: 'Problème',
    eyebrowHe: 'בעיה מילולית',
    title: 'One Bánh Mì',
    titleFr: 'Un seul bánh mì',
    titleHe: 'באן מי אחד',
    ratio: 50,
    image: banhmi,
    content: `Mr Bowen rides across Hội An for **one** bánh mì. The ride there uses $${f(1, 4)}$ of a tank of petrol. The ride home uses $${f(1, 6)}$. How much petrol is that?`,
    contentFr: `M. Bowen traverse Hội An à moto pour **un seul** bánh mì. L’aller utilise $${f(1, 4)}$ d’un réservoir d’essence. Le retour, $${f(1, 6)}$. Combien d’essence en tout ?`,
    contentHe: `מר בואן נוסע על האופנוע לאורך כל הוי אן בשביל באן מי **אחד**. הנסיעה לשם צורכת $${f(1, 4)}$ מיכל דלק. הנסיעה הביתה צורכת $${f(1, 6)}$. כמה דלק זה?`,
    activity: {
      id: 'act_banhmi',
      type: 'fill',
      prompt: 'Use the LCM of 4 and 6.',
      promptFr: 'Utilise le PPCM de 4 et 6.',
      promptHe: 'השתמשו בכמק"ב של 4 ו-6.',
      lines: ['1/4 + 1/6 = [3]/12 + [2]/12 = [5]/12'],
      explain: 'The LCM of 4 and 6 is 12: $\\times 3$ and $\\times 2$. $\\dfrac{5}{12}$ of a tank. The petrol cost more than the bánh mì.',
      explainFr: 'Le PPCM de 4 et 6 est 12 : $\\times 3$ et $\\times 2$. $\\dfrac{5}{12}$ du réservoir. L’essence a coûté plus cher que le bánh mì.',
      explainHe: 'הכמק"ב של 4 ו-6 הוא 12: $\\times 3$ ו-$\\times 2$. $\\dfrac{5}{12}$ מיכל. הדלק עלה יותר מהבאן מי.',
    },
  },

  // 18 ─ Before you finish ──────────────────────────────────────────────────────
  {
    layout: 'stack',
    accent: TEAL,
    icon: 'ListChecks',
    eyebrow: 'Before you finish',
    eyebrowFr: 'Avant de finir',
    eyebrowHe: 'לפני שמסיימים',
    title: 'Can You Do These?',
    titleFr: 'Sais-tu faire ceci ?',
    titleHe: 'אתם יודעים לעשות את זה?',
    items: [
      { text: '**Same denominator:** add the tops, keep the bottom.', textFr: '**Même dénominateur :** additionne les hauts, garde le bas.', textHe: '**אותו מכנה:** מחברים את המונים, המכנה נשאר.' },
      { text: '**Finish it:** the simplest form (÷ the HCF), or a mixed number when it is 1 or more.', textFr: '**Termine :** la forme la plus simple (÷ le PGCD), ou un nombre mixte quand ça fait 1 ou plus.', textHe: '**מסיימים:** הצורה המצומצמת (חילוק בממג"ב), או מספר מעורב כשזה 1 או יותר.' },
      { text: '**Different denominators:** the LCM, change both, then add the tops.', textFr: '**Dénominateurs différents :** le PPCM, transforme les deux, puis additionne les hauts.', textHe: '**מכנים שונים:** הכמק"ב, מרחיבים את שניהם, ואז מחברים את המונים.' },
    ],
    notes: [
      { tone: 'homework', text: 'The one trap: adding the **bottoms**. The pieces never get smaller when you add.', textFr: 'Le seul piège : additionner les **bas**. Les parts ne deviennent jamais plus petites quand on additionne.', textHe: 'המלכודת היחידה: לחבר את **המכנים**. החתיכות אף פעם לא נעשות קטנות יותר כשמחברים.' },
    ],
  },

  // 19 ─ Done ────────────────────────────────────────────────────────────────
  {
    layout: 'hero',
    color: TEAL,
    icon: 'CheckCircle2',
    title: 'Lesson Complete!',
    titleFr: 'Leçon terminée !',
    titleHe: 'השיעור הסתיים!',
    subtitle: 'Now practise: **Same denominator**, then **Make them match**. Then Lesson 2, mixed numbers.',
    subtitleFr: 'Maintenant, entraîne-toi : **Même dénominateur**, puis **Même taille**. Ensuite la leçon 2, les nombres mixtes.',
    subtitleHe: 'עכשיו תרגלו: **אותו מכנה**, ואחר כך **מכנה משותף**. אחר כך שיעור 2, מספרים מעורבים.',
  },
];

// Number the "Write this down" boxes and put the counts on the title slide (as 7.1).
export function numbered(deck) {
  const writes = deck.flatMap((s) => [...(s.notes || []), ...(Array.isArray(s.columns) ? s.columns : []).flatMap((c) => c.notes || [])])
    .filter((n) => n.tone === 'write');
  writes.forEach((n, i) => {
    n.badge = `Write this down · ${i + 1} of ${writes.length}`;
    n.badgeFr = `Écris ceci · ${i + 1} sur ${writes.length}`;
    n.badgeHe = `העתיקו למחברת · ${i + 1} מתוך ${writes.length}`;
  });
  const questions = deck.filter((s) => s.check || s.activity).length;
  deck[0].chips = [
    { icon: 'Pencil', text: `${writes.length} things to write down`, textFr: `${writes.length} choses à écrire`, textHe: `${writes.length} דברים להעתיק` },
    { icon: 'HelpCircle', text: `${questions} questions to answer`, textFr: `${questions} questions`, textHe: `${questions} שאלות לענות עליהן` },
  ];
  return deck;
}

export const notes = numbered(slides);
