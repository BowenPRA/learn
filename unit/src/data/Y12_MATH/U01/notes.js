// unit/src/data/Y12_MATH/U01/notes.js
// Year 12 Maths Unit 1 — Logarithms, the self-study lesson (Bowen, 27 November 2026:
// "i want this to be a challeneging unit taking the material we already have on the
// dashboard and making it for my israli student who has finished her year 11 ... hebrew
// too"; slide-by-slide plan approved first).
//
// From the Dashboard's Additional Maths 5A (Logarithms & the Laws of Logs, 26 slides),
// cut to 18 and made harder. Gone, as too easy after Year 11 or taught later: the power
// ladder, log scales (pH), the slide rule, change of base (Unit 3), the estimate, the
// ordering activity and the checklist. New: domains of a log of an expression and of a
// log with x in the base, the laws changing the domain, harder exact values, p and q
// with lg 5 = 1 − p, and log_a b = k questions.
//
// How it reads (Upper Secondary Maths 1 and 2's rules):
// - One orange "Write this down" box per slide at most, a notebook entry (head, text,
//   e.g.), numbered by `numbered()`.
// - A line starting ✗ or ✓ is a worked example and gets a red or green strip.
// - Typed questions are `fill` lines of the log kinds (utils/logFill.js): `log` (a value),
//   `combine` (one log, then its value), `pq` (in terms of p and q) and `rel` (given
//   log_a b = k). Worked examples are `work: { log }` (components/math/LogWorking.jsx).
//   Every answer and every working line is worked out by utils/logs.js, never typed here.
// - English and Hebrew (meta.hebrew): every string has a …He twin; maths stays as it is.
//   Worked examples use Mr Bowen, never a student's name. Every question is new.
import { TWO_FORMS_EN, TWO_FORMS_HE, LOG_GRAPH } from './diagrams.js';

const ORANGE = '#c2410c';
const TEAL = '#0087a8';
const GREEN = '#4a8b23';
const BLUE = '#1a5fa8';
const PURPLE = '#7c3aed';
const RED = '#e11d48';

const slides = [
  // 1 ─ Title ──────────────────────────────────────────────────────────────
  {
    layout: 'hero',
    color: ORANGE,
    icon: 'Superscript',
    eyebrow: 'Unit 1',
    eyebrowHe: 'יחידה 1',
    title: 'Logarithms',
    titleHe: 'לוגריתמים',
    compact: true,
    objective: 'What a log is and when it exists, exact values, domains, and the three laws: down to one log, or all the way to a number.',
    objectiveHe: 'מה זה לוג ומתי הוא קיים, ערכים מדויקים, תחומי הגדרה, ושלושת החוקים: עד לוג אחד, או עד מספר.',
    card: {
      icon: 'Superscript',
      badge: 'The big idea',
      badgeHe: 'הרעיון המרכזי',
      text: 'A log is a **power**. $\\log_2 8$ asks: 2 to what power makes 8?',
      textHe: 'לוג הוא **חזקה**. $\\log_2 8$ שואל: 2 בחזקת מה נותן 8?',
    },
  },

  // 2 ─ The question first ─────────────────────────────────────────────────
  {
    layout: 'split',
    accent: BLUE,
    icon: 'HelpCircle',
    title: 'What Is x?',
    titleHe: 'כמה זה x?',
    content: '$$2^x = 50$$',
    activity: {
      id: 'act_power',
      type: 'predict',
      prompt: 'Which is true?',
      promptHe: 'מה נכון?',
      options: [
        { val: 'between', name: '$x$ is between 5 and 6', nameHe: '$x$ נמצא בין 5 ל-6' },
        { val: 'quarter', name: '$x = 25$', nameHe: '$x = 25$' },
        { val: 'none', name: 'There is no such $x$', nameHe: 'אין $x$ כזה' },
      ],
      correct: 'between',
      explain: '$2^5 = 32$ and $2^6 = 64$, so $x$ is between 5 and 6 (about 5.64). Its name is $\\log_2 50$. 25 is $50 \\div 2$: a power is not a product.',
      explainHe: '$2^5 = 32$ ו-$2^6 = 64$, ולכן $x$ נמצא בין 5 ל-6 (בערך 5.64). השם שלו הוא $\\log_2 50$. 25 זה $50 \\div 2$: חזקה היא לא כפל.',
    },
  },

  // 3 ─ What a log is ─────────────────────────────────────────────────────
  {
    layout: 'split',
    accent: TEAL,
    icon: 'ArrowLeftRight',
    title: 'What a Log Is',
    titleHe: 'מה זה לוג',
    ratio: 42,
    inlineSvg: TWO_FORMS_EN,
    inlineSvgHe: TWO_FORMS_HE,
    notes: [
      { tone: 'write', head: 'Logarithm', headHe: 'לוגריתם', text: '$\\log_a y$ is the power $a$ must be raised to, to give $y$.', textHe: '$\\log_a y$ היא החזקה שצריך להעלות בה את $a$ כדי לקבל $y$.', eg: '$a^x = y$ means $x = \\log_a y$', egHe: '$a^x = y$ פירושו $x = \\log_a y$' },
      { tone: 'tip', badge: false, text: '$\\lg x = \\log_{10} x$ (often written $\\log x$). $\\ln x = \\log_e x$, with $e \\approx 2.718$: Unit 2.', textHe: '$\\lg x = \\log_{10} x$ (בבגרות כותבים $\\log x$). $\\ln x = \\log_e x$, כאשר $e \\approx 2.718$: יחידה 2.' },
    ],
    check: {
      id: 'chk_log_form',
      q: 'Which is $5^{-2} = \\dfrac{1}{25}$ in log form?',
      qHe: 'איך כותבים $5^{-2} = \\dfrac{1}{25}$ בצורת לוג?',
      options: [
        { val: 'A', text: '$\\log_5 \\dfrac{1}{25} = -2$' },
        { val: 'B', text: '$\\log_{-2} 5 = \\dfrac{1}{25}$' },
        { val: 'C', text: '$\\log_{\\frac{1}{25}} 5 = -2$' },
      ],
      correct: 'A',
      expEn: 'The base is 5 and the power is $-2$. The power stands alone: $\\log_5 \\dfrac{1}{25} = -2$. B uses the power as the base; C swaps the base and the number.',
      expHe: 'הבסיס הוא 5 והחזקה היא $-2$. החזקה עומדת לבד: $\\log_5 \\dfrac{1}{25} = -2$. ב-B החזקה הפכה לבסיס; ב-C הבסיס והמספר התחלפו.',
    },
  },

  // 4 ─ Exact values ───────────────────────────────────────────────────────
  {
    layout: 'split',
    accent: BLUE,
    icon: 'Hash',
    title: 'Exact Values',
    titleHe: 'ערכים מדויקים',
    ratio: 42,
    content: '$\\log_{27} 9$: $27 = 3^3$ and $9 = 3^2$\n$9 = 27^{2/3}$, so $\\log_{27} 9 = \\dfrac{2}{3}$',
    contentHe: '$\\log_{27} 9$: $27 = 3^3$ ו-$9 = 3^2$\n$9 = 27^{2/3}$, ולכן $\\log_{27} 9 = \\dfrac{2}{3}$',
    notes: [
      { tone: 'write', head: 'Exact value', headHe: 'ערך מדויק', text: 'Write the base and the number as powers of the **same** prime. Then divide the powers.', textHe: 'כתבו את הבסיס ואת המספר כחזקות של **אותו** מספר ראשוני. אחר כך חלקו את החזקות.', eg: '$\\log_4 8 = \\dfrac{3}{2}$, as $8 = 2^3$ and $4 = 2^2$', egHe: '$\\log_4 8 = \\dfrac{3}{2}$, כי $8 = 2^3$ ו-$4 = 2^2$' },
    ],
    activity: {
      id: 'act_exact',
      type: 'fill',
      prompt: 'Type each value. A fraction is fine: 5/6.',
      promptHe: 'הקלידו כל ערך. אפשר שבר: 5/6.',
      lines: [
        { log: [2, '1/32'] },
        { log: [9, 27] },
        { log: ['1/3', 81] },
        { log: [8, '4√2'] },
        { log: ['√5', 125] },
        { log: [10, '0.001'] },
      ],
      explain: '**b** $27 = 3^3$, $9 = 3^2$. **c** $81 = (\\tfrac13)^{-4}$. **d** $4\\sqrt2 = 2^{5/2}$, $8 = 2^3$. **e** $125 = (\\sqrt5)^6$.',
      explainHe: 'ב-**b**: $27 = 3^3$ ו-$9 = 3^2$. ב-**c**: $81 = (\\tfrac13)^{-4}$. ב-**d**: $4\\sqrt2 = 2^{5/2}$ ו-$8 = 2^3$. ב-**e**: $125 = (\\sqrt5)^6$.',
    },
  },

  // 5 ─ The graph ──────────────────────────────────────────────────────────
  {
    layout: 'split',
    accent: RED,
    icon: 'LineChart',
    title: 'The Graph of a Log',
    titleHe: 'הגרף של לוג',
    content: 'Red: $y = \\log_2 x$. Blue: $y = 2^x$.\nThey undo each other: mirror images in $y = x$.',
    contentHe: 'אדום: $y = \\log_2 x$. כחול: $y = 2^x$.\nהן הופכיות זו לזו: תמונות מראה ביחס ל-$y = x$.',
    notes: [
      { tone: 'write', head: 'The log graph', headHe: 'גרף הלוג', text: 'Domain $x > 0$. Range: all real numbers. Asymptote: the $y$-axis, $x = 0$.', textHe: 'תחום הגדרה $x > 0$. טווח: כל המספרים הממשיים. אסימפטוטה: ציר ה-$y$, $x = 0$.', eg: '$\\log_2(-8)$ and $\\log_2 0$ do not exist', egHe: '$\\log_2(-8)$ ו-$\\log_2 0$ לא קיימים' },
    ],
    activity: {
      id: 'act_one_zero',
      type: 'hotspot',
      prompt: 'Tap the point every log graph passes through.',
      promptHe: 'הקישו על הנקודה שכל גרף לוג עובר בה.',
      svg: LOG_GRAPH,
      viewBox: '0 0 560 400',
      targets: [
        { id: 'one', x: 300, y: 230, r: 22, name: 'the point (1, 0)', nameHe: 'הנקודה (1, 0)' },
        { id: 'yint', x: 250, y: 180, r: 22, name: 'the point (0, 1)', nameHe: 'הנקודה (0, 1)' },
        { id: 'origin', x: 250, y: 230, r: 20, name: 'the origin', nameHe: 'ראשית הצירים' },
        { id: 'mirror', x: 350, y: 180, r: 22, name: 'the point (2, 1)', nameHe: 'הנקודה (2, 1)' },
      ],
      correct: 'one',
      explain: '$(1, 0)$: $\\log_a 1 = 0$, because $a^0 = 1$.',
      explainHe: '$(1, 0)$: $\\log_a 1 = 0$, כי $a^0 = 1$.',
    },
  },

  // 6 ─ When a log exists ──────────────────────────────────────────────────
  {
    layout: 'split',
    accent: RED,
    icon: 'ShieldAlert',
    title: 'What a Log Needs',
    titleHe: 'מה לוג צריך',
    ratio: 50,
    content: '✗ $\\log_1 5$ | $1^x$ is always 1\n✗ $\\log_{-3} 9$ | a negative base\n✗ $\\log_4(-16)$ | a negative number inside\n✓ $\\log_{\\frac{1}{2}} 4 = -2$ | a fraction base is fine',
    contentHe: '✗ $\\log_1 5$ | $1^x$ תמיד 1\n✗ $\\log_{-3} 9$ | בסיס שלילי\n✗ $\\log_4(-16)$ | מספר שלילי בפנים\n✓ $\\log_{\\frac{1}{2}} 4 = -2$ | בסיס שבר זה בסדר',
    notes: [
      { tone: 'write', head: 'When a log exists', headHe: 'מתי לוג קיים', text: '$\\log_a y$ needs $a > 0$, $a \\neq 1$ and $y > 0$.', textHe: '$\\log_a y$ צריך $a > 0$, $a \\neq 1$ ו-$y > 0$.' },
    ],
    check: {
      id: 'chk_x_base',
      q: 'For which $x$ does $\\log_x(6 - x)$ exist?',
      qHe: 'לאילו ערכי $x$ קיים $\\log_x(6 - x)$?',
      options: [
        { val: 'A', text: '$x < 6$' },
        { val: 'B', text: '$0 < x < 6$' },
        { val: 'C', text: '$0 < x < 6$, $x \\neq 1$' },
      ],
      correct: 'C',
      expEn: 'The base: $x > 0$ and $x \\neq 1$. Inside: $6 - x > 0$, so $x < 6$. All three at once. A forgets the base; B lets in a base of 1.',
      expHe: 'הבסיס: $x > 0$ ו-$x \\neq 1$. בפנים: $6 - x > 0$, ולכן $x < 6$. שלושתם יחד. A שוכח את הבסיס; B מכניס בסיס 1.',
    },
  },

  // 7 ─ Domains ────────────────────────────────────────────────────────────
  {
    layout: 'split',
    accent: GREEN,
    icon: 'Target',
    title: 'The Domain of a Log',
    titleHe: 'תחום ההגדרה של לוג',
    ratio: 45,
    content: '$f(x) = \\ln(x^2 - 9)$\n$x^2 - 9 > 0$\n$(x - 3)(x + 3) > 0$\n$x < -3$ or $x > 3$',
    contentHe: '$f(x) = \\ln(x^2 - 9)$\n$x^2 - 9 > 0$\n$(x - 3)(x + 3) > 0$\n$x < -3$ או $x > 3$',
    notes: [
      { tone: 'write', head: 'Domain of a log', headHe: 'תחום הגדרה של לוג', text: 'Everything inside $> 0$. Solve the inequality.', textHe: 'כל מה שבפנים $> 0$. פותרים את אי-השוויון.', eg: '$\\lg(5 - x)$: $x < 5$', egHe: '$\\lg(5 - x)$: $x < 5$' },
    ],
    check: {
      id: 'chk_rational_domain',
      q: 'What is the domain of $g(x) = \\ln \\dfrac{x - 1}{x + 2}$?',
      qHe: 'מהו תחום ההגדרה של $g(x) = \\ln \\dfrac{x - 1}{x + 2}$?',
      options: [
        { val: 'A', text: '$x > 1$' },
        { val: 'B', text: '$x < -2$ or $x > 1$', textHe: '$x < -2$ או $x > 1$' },
        { val: 'C', text: '$-2 < x < 1$' },
      ],
      correct: 'B',
      expEn: 'The fraction must be positive: top and bottom with the same sign. Both positive: $x > 1$. Both negative: $x < -2$. C is where the fraction is negative.',
      expHe: 'השבר חייב להיות חיובי: מונה ומכנה באותו סימן. שניהם חיוביים: $x > 1$. שניהם שליליים: $x < -2$. C הוא איפה שהשבר שלילי.',
    },
  },

  // 8 ─ Four facts ─────────────────────────────────────────────────────────
  {
    layout: 'split',
    accent: TEAL,
    icon: 'Repeat',
    title: 'Four Facts',
    titleHe: 'ארבע עובדות',
    content: 'Each is the definition again: a log and a power undo each other.',
    contentHe: 'כל אחת היא שוב ההגדרה: לוג וחזקה מבטלים זה את זה.',
    notes: [
      { tone: 'write', head: 'Four facts', headHe: 'ארבע עובדות', text: '$\\log_a a = 1$, $\\log_a 1 = 0$\n$\\log_a a^x = x$, $a^{\\log_a x} = x$', eg: '$7^{\\log_7 12} = 12$' },
    ],
    check: {
      id: 'chk_undo',
      q: 'What is $10^{1 + \\lg 7}$?',
      qHe: 'כמה זה $10^{1 + \\lg 7}$?',
      options: [
        { val: 'A', text: '$8$' },
        { val: 'B', text: '$17$' },
        { val: 'C', text: '$70$' },
      ],
      correct: 'C',
      expEn: '$10^{1 + \\lg 7} = 10^1 \\times 10^{\\lg 7} = 10 \\times 7 = 70$. A adds the 1 to the 7; B adds 10 and 7.',
      expHe: '$10^{1 + \\lg 7} = 10^1 \\times 10^{\\lg 7} = 10 \\times 7 = 70$. A מוסיף את ה-1 ל-7; B מחבר 10 ו-7.',
    },
  },

  // 9 ─ The question before the laws ──────────────────────────────────────
  {
    layout: 'split',
    accent: BLUE,
    icon: 'HelpCircle',
    title: 'Spot the Pattern',
    titleHe: 'מצאו את החוקיות',
    content: '$\\lg 10 + \\lg 100 = 1 + 2 = 3 = \\lg 1000$',
    activity: {
      id: 'act_product',
      type: 'predict',
      prompt: 'So what is $\\lg 20 + \\lg 5$?',
      promptHe: 'אז כמה זה $\\lg 20 + \\lg 5$?',
      options: [
        { val: 'add', name: '$\\lg 25$' },
        { val: 'times', name: '$\\lg 100 = 2$' },
        { val: 'divide', name: '$\\lg 4$' },
      ],
      correct: 'times',
      explain: 'Adding powers is multiplying: $10^a \\times 10^b = 10^{a + b}$. So $\\lg 20 + \\lg 5 = \\lg(20 \\times 5) = \\lg 100 = 2$.',
      explainHe: 'חיבור חזקות הוא כפל: $10^a \\times 10^b = 10^{a + b}$. ולכן $\\lg 20 + \\lg 5 = \\lg(20 \\times 5) = \\lg 100 = 2$.',
    },
  },

  // 10 ─ The three laws ────────────────────────────────────────────────────
  {
    layout: 'split',
    accent: PURPLE,
    icon: 'Layers',
    title: 'The Three Laws',
    titleHe: 'שלושת החוקים',
    content: 'For $x, y > 0$. Each is an index law read through a log.',
    contentHe: 'עבור $x, y > 0$. כל אחד הוא חוק חזקות שנקרא דרך לוג.',
    notes: [
      { tone: 'write', big: true, head: 'The laws of logs', headHe: 'חוקי הלוגריתמים', text: '$\\log_a xy = \\log_a x + \\log_a y$\n$\\log_a \\dfrac{x}{y} = \\log_a x - \\log_a y$\n$\\log_a x^n = n\\log_a x$' },
    ],
    reveal: {
      label: 'Why the first law is true',
      labelHe: 'למה החוק הראשון נכון',
      answer: 'Let $p = \\log_a x$ and $q = \\log_a y$. Then $x = a^p$ and $y = a^q$, so $xy = a^{p + q}$. In log form: $\\log_a xy = p + q$.',
      answerHe: 'נסמן $p = \\log_a x$ ו-$q = \\log_a y$. אז $x = a^p$ ו-$y = a^q$, ולכן $xy = a^{p + q}$. בצורת לוג: $\\log_a xy = p + q$.',
    },
    check: {
      id: 'chk_division',
      q: 'Write $\\log_2 45 - \\log_2 5$ as one log.',
      qHe: 'כתבו את $\\log_2 45 - \\log_2 5$ כלוג אחד.',
      options: [
        { val: 'A', text: '$\\log_2 40$' },
        { val: 'B', text: '$\\log_2 9$' },
        { val: 'C', text: '$\\dfrac{\\log_2 45}{\\log_2 5}$' },
      ],
      correct: 'B',
      expEn: 'Minus divides the numbers inside: $\\log_2 \\dfrac{45}{5} = \\log_2 9$. A subtracts them; C divides the logs, which is not a law.',
      expHe: 'חיסור מחלק את המספרים שבפנים: $\\log_2 \\dfrac{45}{5} = \\log_2 9$. A מחסר אותם; C מחלק את הלוגים, וזה לא חוק.',
    },
  },

  // 11 ─ Not laws ──────────────────────────────────────────────────────────
  {
    layout: 'split',
    accent: RED,
    icon: 'AlertTriangle',
    title: 'Not Laws',
    titleHe: 'לא חוקים',
    content: '✗ $\\log_a(x + y) = \\log_a x + \\log_a y$\n✗ $\\dfrac{\\log_a x}{\\log_a y} = \\log_a \\dfrac{x}{y}$\n✗ $(\\log_a x)^2 = 2\\log_a x$',
    activity: {
      id: 'act_sort_laws',
      type: 'sort',
      prompt: 'True or false? Sort the six.',
      promptHe: 'נכון או לא נכון? מיינו את השש.',
      bins: [
        { id: 'law', name: 'True', nameHe: 'נכון' },
        { id: 'fake', name: 'False', nameHe: 'לא נכון' },
      ],
      cards: [
        { id: 'l1', name: '$\\lg 6 = \\lg 2 + \\lg 3$', bin: 'law' },
        { id: 'l2', name: '$\\lg 5 = \\lg 2 + \\lg 3$', bin: 'fake' },
        { id: 'l3', name: '$\\log_2 \\sqrt{8} = \\tfrac{3}{2}$', bin: 'law' },
        { id: 'l4', name: '$(\\log_2 8)^2 = 2\\log_2 8$', bin: 'fake' },
        { id: 'l5', name: '$\\log_3 4 = \\dfrac{\\log_3 12}{\\log_3 3}$', bin: 'fake' },
        { id: 'l6', name: '$\\ln \\tfrac{1}{x} = -\\ln x$', bin: 'law' },
      ],
      explain: '$6 = 2 \\times 3$, but $5 = 2 + 3$. $(\\log_2 8)^2 = 9$, not 6. Dividing two logs is not a law.',
      explainHe: '$6 = 2 \\times 3$, אבל $5 = 2 + 3$. $(\\log_2 8)^2 = 9$, לא 6. חילוק של שני לוגים הוא לא חוק.',
    },
  },

  // 12 ─ The laws change the domain ────────────────────────────────────────
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'Split',
    title: 'The Laws Can Change the Domain',
    titleHe: 'החוקים יכולים לשנות את תחום ההגדרה',
    content: '$f(x) = \\lg(x - 2) + \\lg(x + 3)$\n$g(x) = \\lg\\big((x - 2)(x + 3)\\big)$',
    notes: [
      { tone: 'write', head: 'Domain first', headHe: 'קודם תחום הגדרה', text: 'Find the domain from the question **before** you use a law.', textHe: 'מוצאים את תחום ההגדרה מהשאלה **לפני** שמשתמשים בחוק.' },
    ],
    check: {
      id: 'chk_domain_change',
      q: 'Do $f$ and $g$ have the same domain?',
      qHe: 'האם ל-$f$ ול-$g$ יש אותו תחום הגדרה?',
      options: [
        { val: 'A', text: 'Yes: by the first law they are equal.', textHe: 'כן: לפי החוק הראשון הן שוות.' },
        { val: 'B', text: 'No: $f$ needs $x > 2$; $g$ also allows $x < -3$.', textHe: 'לא: $f$ צריכה $x > 2$; $g$ מרשה גם $x < -3$.' },
      ],
      correct: 'B',
      expEn: 'At $x = -4$ the product is positive, so $g$ exists; $\\lg(x - 2)$ does not, so $f$ does not.',
      expHe: 'ב-$x = -4$ המכפלה חיובית, ולכן $g$ קיימת; $\\lg(x - 2)$ לא קיים, ולכן $f$ לא קיימת.',
    },
  },

  // 13 ─ One log, worked ───────────────────────────────────────────────────
  {
    layout: 'work',
    accent: BLUE,
    icon: 'PenLine',
    title: 'One Log',
    titleHe: 'לוג אחד',
    content: 'Write as one log. Press **Next step**.',
    contentHe: 'כתבו כלוג אחד. לחצו **השלב הבא**.',
    work: { log: { base: 3, terms: [[2, 5], [1, 4], [-3, 2]] } },
    aside: true,
    notes: [
      { tone: 'write', head: 'Simplifying logs', headHe: 'פישוט לוגים', text: '**1.** A number alone? Make it a log.\n**2.** Numbers in front go inside.\n**3.** Plus multiplies, minus divides.\n**4.** A power of the base? Then it is a number.', textHe: '**1.** מספר לבד? הופכים אותו ללוג.\n**2.** מקדמים נכנסים פנימה.\n**3.** חיבור כופל, חיסור מחלק.\n**4.** חזקה של הבסיס? אז זה מספר.' },
    ],
  },

  // 14 ─ Finished? ─────────────────────────────────────────────────────────
  {
    layout: 'work',
    accent: GREEN,
    icon: 'Target',
    title: 'Is It Finished?',
    titleHe: 'סיימנו?',
    content: 'A log is finished only when its number is **not** a power of the base.',
    contentHe: 'לוג גמור רק כשהמספר שלו **אינו** חזקה של הבסיס.',
    work: [
      { log: { base: 10, terms: [['1/2', 16], [1, 25]] }, label: 'Down to a number', labelHe: 'עד מספר' },
      { log: { base: 3, number: 2, terms: [[1, 5]] }, label: 'A number into a log', labelHe: 'מספר ללוג' },
    ],
    check: {
      id: 'chk_finished',
      q: 'Is $\\log_4 32$ finished?',
      qHe: 'האם $\\log_4 32$ גמור?',
      options: [
        { val: 'A', text: 'Yes: 32 is not a power of 4.', textHe: 'כן: 32 אינו חזקה של 4.' },
        { val: 'B', text: 'No: $32 = 4^{5/2}$, so it is $\\tfrac{5}{2}$.', textHe: 'לא: $32 = 4^{5/2}$, ולכן זה $\\tfrac{5}{2}$.' },
      ],
      correct: 'B',
      expEn: '$32 = 2^5$ and $4 = 2^2$, so $32 = 4^{5/2}$. A power can be a fraction.',
      expHe: '$32 = 2^5$ ו-$4 = 2^2$, ולכן $32 = 4^{5/2}$. חזקה יכולה להיות שבר.',
    },
  },

  // 15 ─ Your turn ─────────────────────────────────────────────────────────
  {
    layout: 'split',
    accent: GREEN,
    icon: 'PenLine',
    eyebrow: 'Your turn',
    eyebrowHe: 'תורכם',
    title: 'One Log, Then a Number',
    titleHe: 'לוג אחד, ואז מספר',
    // No text beside the question: the lines need the slide's width to stay one row each.
    activity: {
      id: 'act_combine',
      type: 'fill',
      prompt: 'Work each in your notebook. Type the number in the log, then its value where there is a box. A fraction: 1/2.',
      promptHe: 'פתרו כל אחד במחברת. הקלידו את המספר שבתוך הלוג, ואחר כך את הערך איפה שיש תיבה. שבר: 1/2.',
      lines: [
        { combine: { base: 8, terms: [['2/3', 27], [-1, 18]] } },
        { combine: { base: 4, terms: [[1, 2], [1, 16]] } },
        { combine: { base: 10, number: 1, terms: [[1, 3], [-1, 2]] } },
        { combine: { base: 5, terms: [[2, 10], [-1, 4], [-1, '1/5']] } },
      ],
      explain: '**a** $\\tfrac{9}{18} = \\tfrac12 = 8^{-1/3}$. **b** $32 = 4^{5/2}$. **c** $1 = \\lg 10$. **d** $\\tfrac{100 \\times 5}{4} = 125 = 5^3$.',
      explainHe: 'ב-**a**: $\\tfrac{9}{18} = \\tfrac12 = 8^{-1/3}$. ב-**b**: $32 = 4^{5/2}$. ב-**c**: $1 = \\lg 10$. ב-**d**: $\\tfrac{100 \\times 5}{4} = 125 = 5^3$.',
    },
  },

  // 16 ─ In terms of p and q ───────────────────────────────────────────────
  {
    layout: 'split',
    accent: PURPLE,
    icon: 'Variable',
    title: 'In Terms of p and q',
    titleHe: 'באמצעות p ו-q',
    ratio: 42,
    content: '$\\lg 2 = p$ and $\\lg 3 = q$.\n$\\lg 12 = \\lg(2^2 \\times 3) = 2p + q$',
    contentHe: '$\\lg 2 = p$ ו-$\\lg 3 = q$.\n$\\lg 12 = \\lg(2^2 \\times 3) = 2p + q$',
    notes: [
      { tone: 'tip', badge: false, text: 'Type with letters: **2p + q**. Remember $\\lg 10 = 1$.', textHe: 'מקלידים עם אותיות: **2p + q**. זכרו ש-$\\lg 10 = 1$.' },
    ],
    activity: {
      id: 'act_pq',
      type: 'fill',
      prompt: 'Write each in terms of p and q.',
      promptHe: 'הביעו כל אחד באמצעות p ו-q.',
      lines: [
        { pq: '1.5' },
        { pq: '5' },
        { pq: '0.72' },
        { pq: '45' },
      ],
      explain: '**a** $1.5 = \\tfrac32$. **b** $5 = \\tfrac{10}{2}$. **c** $0.72 = \\tfrac{2^3 \\times 3^2}{10^2}$. **d** $45 = 3^2 \\times \\tfrac{10}{2}$.',
      explainHe: 'ב-**a**: $1.5 = \\tfrac32$. ב-**b**: $5 = \\tfrac{10}{2}$. ב-**c**: $0.72 = \\tfrac{2^3 \\times 3^2}{10^2}$. ב-**d**: $45 = 3^2 \\times \\tfrac{10}{2}$.',
    },
  },

  // 17 ─ Challenge ─────────────────────────────────────────────────────────
  {
    layout: 'split',
    accent: ORANGE,
    icon: 'Flame',
    eyebrow: 'Challenge',
    eyebrowHe: 'אתגר',
    title: 'Given One Log',
    titleHe: 'נתון לוג אחד',
    ratio: 40,
    content: '$\\log_a b = 3$, so $b = a^3$.',
    contentHe: '$\\log_a b = 3$, ולכן $b = a^3$.',
    activity: {
      id: 'act_given',
      type: 'fill',
      prompt: 'Type each value.',
      promptHe: 'הקלידו כל ערך.',
      lines: [
        { rel: { k: 3, base: [1, 0], arg: [2, -1] } },
        { rel: { k: 3, base: [0, 1], arg: [1, 0] } },
        { rel: { k: 3, base: [2, 0], arg: [0, 1] } },
        { rel: { k: 3, base: [1, 1], arg: [0, 1] } },
      ],
      explain: '**a** $\\log_a a^2 - \\log_a b = 2 - 3 = -1$. **b** $a = b^{1/3}$: $\\tfrac13$. **c** $b = a^3 = (a^2)^{3/2}$: $\\tfrac32$. **d** $ab = a^4$ and $b = a^3 = (a^4)^{3/4}$: $\\tfrac34$.',
      explainHe: 'ב-**a**: $\\log_a a^2 - \\log_a b = 2 - 3 = -1$. ב-**b**: $a = b^{1/3}$. ב-**c**: $b = a^3 = (a^2)^{3/2}$. ב-**d**: $ab = a^4$ ו-$b = a^3 = (a^4)^{3/4}$.',
    },
  },

  // 18 ─ Done ──────────────────────────────────────────────────────────────
  {
    layout: 'hero',
    color: GREEN,
    icon: 'CheckCircle2',
    title: 'Lesson Complete!',
    titleHe: 'השיעור הסתיים!',
    subtitle: 'Now practise: **Log Simplifier**, **Domains**, **Find the mistake** and **Challenge problems**. Then the quiz.',
    subtitleHe: 'עכשיו תרגלו: **מפשט הלוגים**, **תחומי הגדרה**, **מצאו את הטעות** ו**בעיות אתגר**. אחר כך הבוחן.',
  },
];

// Number the "Write this down" boxes and put the counts on the title slide (as Maths 7.2).
function numbered(deck) {
  const writes = deck.flatMap((s) => s.notes || []).filter((n) => n.tone === 'write');
  writes.forEach((n, i) => {
    n.badge = `Write this down · ${i + 1} of ${writes.length}`;
    n.badgeHe = `העתיקו למחברת · ${i + 1} מתוך ${writes.length}`;
  });
  const questions = deck.filter((s) => s.check || s.activity).length;
  deck[0].chips = [
    { icon: 'Pencil', text: `${writes.length} things to write down`, textHe: `${writes.length} דברים להעתיק` },
    { icon: 'HelpCircle', text: `${questions} questions to answer`, textHe: `${questions} שאלות לענות עליהן` },
  ];
  return deck;
}

export const notes = numbered(slides);
