// Year 12 Maths · Unit 1 · Domains, played by the step engine (unit/src/stepPractice).
// Eight functions with a log in them, Bagrut style: the domain is the first line of every
// function question. A linear inside (one with a minus x, so the sign flips), a quadratic
// inside, a fraction inside, x in the base, and a sum of two logs.
//
// The answers come from the numbers below, never typed: the root of a linear inside, the
// roots of a quadratic (they must be whole numbers), the points where a fraction's top or
// bottom is 0. Every wrong choice is a real slip: ≥ for >, the sign not flipped, between
// for outside, a base of 1 let in, one log's domain for the sum's.
// Levels: focus for five (every step), practice for two (the answer; a wrong answer opens
// the steps), challenge for one. English and Hebrew: every string has its …He twin, and
// the Hebrew keeps every inequality inside $…$. Check: checkStepPractice(set).

const sgn = (n) => (n < 0 ? '-' : '+');
/** ax + b as KaTeX, written with the x term first when a > 0, else b − |a|x. */
const linTex = (a, b) => {
  const ax = `${Math.abs(a) === 1 ? '' : Math.abs(a)}x`;
  if (a > 0) return b ? `${ax} ${sgn(b)} ${Math.abs(b)}` : ax;
  return `${b} - ${ax}`;
};
/** x - r as KaTeX: x − 3, x + 2. */
const xMinus = (r) => (r === 0 ? 'x' : `x ${r > 0 ? '-' : '+'} ${Math.abs(r)}`);
const opt = (id, tex, he) => ({ id, text: tex, textHe: he ?? tex });

const OUTSIDE = (p, q) => opt('out', `$x < ${p}$ or $x > ${q}$`, `$x < ${p}$ או $x > ${q}$`);
const BETWEEN = (p, q) => opt('in', `$${p} < x < ${q}$`);

const CONDITION = {
  title: 'What must be positive?', titleHe: 'מה חייב להיות חיובי?',
  sub: 'Everything inside the log.', subHe: 'כל מה שבתוך הלוג.',
  hint: 'A log exists only for a positive number: not 0, not negative.', hintHe: 'לוג קיים רק למספר חיובי: לא 0, לא שלילי.',
};
const geSlip = { key: 'ge', msg: 'Where the inside is 0 the log is log 0, which does not exist. Strictly greater than 0.', msgHe: 'איפה שהביטוי 0 מקבלים log 0, שלא קיים. גדול ממש מ-0.' };

/** log of ax + b. a < 0 makes the sign flip when dividing. */
function linear({ id, level, name, a, b }) {
  const r = -b / a;
  if (!Number.isInteger(r)) throw new Error(`${id}: the root must be whole`);
  const ins = linTex(a, b);
  const steps = [
    {
      ...CONDITION,
      input: { type: 'choice', options: [opt('gt', `$${ins} > 0$`), opt('ge', `$${ins} \\ge 0$`), opt('x', '$x > 0$')], answer: 'gt', shuffle: true },
      line: `$${ins} > 0$`,
      slips: [{ value: 'ge', ...geSlip }, { value: 'x', key: 'x', msg: 'The whole inside must be positive, not just x.', msgHe: 'כל הביטוי שבפנים חייב להיות חיובי, לא רק x.' }],
    },
  ];
  if (a > 0) {
    steps.push({
      key: true,
      title: 'Solve it', titleHe: 'פתרו',
      sub: b < 0 ? `Add ${-b}, then divide by ${a}.` : `Take away ${b}, then divide by ${a}.`,
      subHe: `${b < 0 ? 'הוסיפו' : 'החסירו'} ${Math.abs(b)}, ואז חלקו ב-${a}.`,
      input: { type: 'number', before: '$x >$', answer: String(r) },
      line: `$x > ${r}$`,
      hint: `$${a}x > ${-b}$`, hintHe: `$${a}x > ${-b}$`,
      slips: [{ value: String(-r), key: 'sign', msg: 'Check the sign: put your number into the inside. Is it positive?', msgHe: 'בדקו את הסימן: הציבו את המספר שלכם בביטוי. האם הוא חיובי?' }],
    });
  } else {
    steps.push({
      key: true,
      title: 'Solve it', titleHe: 'פתרו',
      sub: `Dividing by a negative number flips the sign.`, subHe: 'חילוק במספר שלילי הופך את סימן אי-השוויון.',
      input: { type: 'choice', options: [opt('lt', `$x < ${r}$`), opt('gt', `$x > ${r}$`), opt('neg', `$x < ${-r}$`)], answer: 'lt', shuffle: true },
      line: `$x < ${r}$`,
      hint: `$${-a}x < ${b}$, so divide by ${-a}.`, hintHe: `$${-a}x < ${b}$, ולכן מחלקים ב-${-a}.`,
      slips: [
        { value: 'gt', key: 'no-flip', msg: `Try $x = ${r + 1}$: the inside is negative. Dividing by $${a}$ flips the sign.`, msgHe: `נסו $x = ${r + 1}$: הביטוי שלילי. חילוק ב-$${a}$ הופך את הסימן.` },
        { value: 'neg', key: 'root-sign', msg: `The inside is 0 at $x = ${r}$, not $${-r}$.`, msgHe: `הביטוי מתאפס ב-$x = ${r}$, לא ב-$${-r}$.` },
      ],
    });
  }
  return { id, level, prompt: `Find the domain of $f(x) = ${name}(${ins})$.`, promptHe: `מצאו את תחום ההגדרה של $f(x) = ${name}(${ins})$.`, steps };
}

/** log of a quadratic with whole roots p < q; lead > 0 is positive outside the roots. */
function quadratic({ id, level, name, lead, p, q }) {
  const B = -lead * (p + q);
  const C = lead * p * q;
  const sq = `${lead === 1 ? '' : lead === -1 ? '-' : lead}x^2`;
  // 9 − x², not −x² + 9.
  const tex = lead === -1 && !B && C > 0 ? `${C} - x^2`
    : `${sq}${B ? ` ${sgn(B)} ${Math.abs(B) === 1 ? '' : Math.abs(B)}x` : ''}${C ? ` ${sgn(C)} ${Math.abs(C)}` : ''}`;
  const factored = lead > 0 ? `(${xMinus(p)})(${xMinus(q)})` : `(${xMinus(p)})(${q} - x)`;
  const wrongF = lead > 0 ? `(${xMinus(-p)})(${xMinus(-q)})` : `(${xMinus(-p)})(${-q} - x)`;
  const right = lead > 0 ? OUTSIDE(p, q) : BETWEEN(p, q);
  const wrong = lead > 0 ? BETWEEN(p, q) : OUTSIDE(p, q);
  return {
    id, level,
    prompt: `Find the domain of $f(x) = ${name}(${tex})$.`, promptHe: `מצאו את תחום ההגדרה של $f(x) = ${name}(${tex})$.`,
    steps: [
      {
        title: 'Factorise the inside', titleHe: 'פרקו את הביטוי שבפנים',
        sub: `It is 0 at two values of $x$.`, subHe: 'הוא מתאפס בשני ערכים של $x$.',
        input: { type: 'choice', options: [opt('f', `$${factored}$`), opt('w', `$${wrongF}$`)], answer: 'f', shuffle: true },
        line: `$${tex} = ${factored}$`,
        hint: `Which two numbers make it 0? Try $x = ${p}$.`, hintHe: `אילו שני מספרים מאפסים אותו? נסו $x = ${p}$.`,
        slips: [{ value: 'w', key: 'signs', msg: `Put $x = ${p}$ into that: it is not 0. The signs are the wrong way round.`, msgHe: `הציבו $x = ${p}$: זה לא 0. הסימנים הפוכים.` }],
      },
      {
        key: true,
        title: 'Where is it positive?', titleHe: 'איפה הוא חיובי?',
        sub: lead > 0 ? 'A parabola that opens up is positive outside its roots.' : 'A parabola that opens down is positive between its roots.',
        subHe: lead > 0 ? 'פרבולה שפתוחה למעלה חיובית מחוץ לשורשים.' : 'פרבולה שפתוחה למטה חיובית בין השורשים.',
        input: { type: 'choice', options: [right, wrong, opt('one', `$x > ${q}$`)], answer: right.id, shuffle: true },
        line: lead > 0 ? `$x < ${p}$ or $x > ${q}$` : `$${p} < x < ${q}$`,
        lineHe: lead > 0 ? `$x < ${p}$ או $x > ${q}$` : `$${p} < x < ${q}$`,
        hint: `Test a number: $x = ${q + 1}$. Is the inside positive there?`, hintHe: `בדקו מספר: $x = ${q + 1}$. האם הביטוי חיובי שם?`,
        slips: [
          { value: wrong.id, key: 'side', step: 1, msg: `Test $x = ${Math.round((p + q) / 2)}$, between the roots: the inside is ${lead > 0 ? 'negative' : 'positive'} there.`, msgHe: `בדקו $x = ${Math.round((p + q) / 2)}$, בין השורשים: הביטוי שם ${lead > 0 ? 'שלילי' : 'חיובי'}.` },
          { value: 'one', key: 'half', msg: lead > 0 ? `Test $x = ${p - 1}$: the inside is positive there too.` : `Test $x = ${q + 1}$: the inside is negative there.`, msgHe: lead > 0 ? `בדקו $x = ${p - 1}$: גם שם הביטוי חיובי.` : `בדקו $x = ${q + 1}$: שם הביטוי שלילי.` },
        ],
      },
    ],
  };
}

/** log of (x − p)/(x − q), p < q: positive outside. */
function fraction({ id, level, name, top, bottom }) {
  const [p, q] = [Math.min(top, bottom), Math.max(top, bottom)];
  const tex = `\\dfrac{${xMinus(top)}}{${xMinus(bottom)}}`;
  return {
    id, level,
    prompt: `Find the domain of $f(x) = ${name} ${tex}$.`, promptHe: `מצאו את תחום ההגדרה של $f(x) = ${name} ${tex}$.`,
    steps: [
      {
        title: 'When is a fraction positive?', titleHe: 'מתי שבר חיובי?',
        sub: 'Look at the signs of the top and the bottom.', subHe: 'הסתכלו על הסימנים של המונה והמכנה.',
        input: { type: 'choice', options: [opt('same', 'Top and bottom have the same sign', 'למונה ולמכנה אותו סימן'), opt('top', 'The top is positive', 'המונה חיובי'), opt('both', 'Both are positive', 'שניהם חיוביים')], answer: 'same', shuffle: true },
        line: 'Top and bottom: the same sign.', lineHe: 'מונה ומכנה: אותו סימן.',
        hint: 'A negative divided by a negative is positive.', hintHe: 'שלילי חלקי שלילי זה חיובי.',
        slips: [
          { value: 'top', key: 'top', msg: 'A positive top over a negative bottom is negative.', msgHe: 'מונה חיובי מעל מכנה שלילי זה שלילי.' },
          { value: 'both', key: 'both', msg: 'Both negative works too: a negative over a negative is positive.', msgHe: 'גם שניהם שליליים עובד: שלילי חלקי שלילי זה חיובי.' },
        ],
      },
      {
        key: true,
        title: 'Find the domain', titleHe: 'מצאו את תחום ההגדרה',
        sub: `Both positive: $x > ${q}$. Both negative: $x < ${p}$.`, subHe: `שניהם חיוביים: $x > ${q}$. שניהם שליליים: $x < ${p}$.`,
        input: { type: 'choice', options: [OUTSIDE(p, q), BETWEEN(p, q), opt('one', `$x > ${q}$`)], answer: 'out', shuffle: true },
        line: `$x < ${p}$ or $x > ${q}$`, lineHe: `$x < ${p}$ או $x > ${q}$`,
        hint: `Test $x = ${p - 1}$ and $x = ${q + 1}$.`, hintHe: `בדקו $x = ${p - 1}$ ו-$x = ${q + 1}$.`,
        slips: [
          { value: 'in', key: 'between', msg: `Between ${p} and ${q} the top and the bottom have different signs: the fraction is negative.`, msgHe: `בין ${p} ל-${q} למונה ולמכנה סימנים שונים: השבר שלילי.` },
          { value: 'one', key: 'half', msg: `Test $x = ${p - 1}$: top and bottom are both negative, so the fraction is positive.`, msgHe: `בדקו $x = ${p - 1}$: המונה והמכנה שניהם שליליים, ולכן השבר חיובי.` },
        ],
      },
    ],
  };
}

/** log base x of (c − kx): base x > 0, x ≠ 1; inside x < c/k. */
function xBase({ id, level, c, k }) {
  const r = c / k;
  if (!Number.isInteger(r) || r <= 1) throw new Error(`${id}: c/k must be a whole number above 1`);
  const ins = linTex(-k, c);
  return {
    id, level,
    prompt: `Find the domain of $f(x) = \\log_x(${ins})$.`, promptHe: `מצאו את תחום ההגדרה של $f(x) = \\log_x(${ins})$.`,
    steps: [
      {
        title: 'The base', titleHe: 'הבסיס',
        sub: 'What does a base need?', subHe: 'מה בסיס צריך?',
        input: { type: 'choice', options: [opt('ok', '$x > 0$ and $x \\neq 1$', '$x > 0$ ו-$x \\neq 1$'), opt('pos', '$x > 0$'), opt('nz', '$x \\neq 0$')], answer: 'ok', shuffle: true },
        line: 'Base: $x > 0$, $x \\neq 1$', lineHe: 'בסיס: $x > 0$, $x \\neq 1$',
        hint: 'A base is positive, and $1^y$ is always 1.', hintHe: 'בסיס חיובי, ו-$1^y$ תמיד 1.',
        slips: [
          { value: 'pos', key: 'one', msg: 'A base of 1 has no logs: $1^y = 1$ for every $y$.', msgHe: 'לבסיס 1 אין לוגים: $1^y = 1$ לכל $y$.' },
          { value: 'nz', key: 'neg', msg: 'A negative base has no logs either.', msgHe: 'גם לבסיס שלילי אין לוגים.' },
        ],
      },
      {
        title: 'The inside', titleHe: 'מה שבפנים',
        sub: `$${ins} > 0$`, subHe: `$${ins} > 0$`,
        input: { type: 'number', before: '$x <$', answer: String(r) },
        line: `Inside: $x < ${r}$`, lineHe: `בפנים: $x < ${r}$`,
        hint: `$${k}x < ${c}$`, hintHe: `$${k}x < ${c}$`,
        slips: [{ value: String(c), key: 'nodiv', msg: `Divide by ${k} as well.`, msgHe: `חלקו גם ב-${k}.` }],
      },
      {
        key: true,
        title: 'Both at once', titleHe: 'שניהם יחד',
        sub: 'The domain keeps every condition.', subHe: 'תחום ההגדרה שומר על כל התנאים.',
        input: { type: 'choice', options: [opt('all', `$0 < x < ${r}$, $x \\neq 1$`), opt('no1', `$0 < x < ${r}$`), opt('nobase', `$x < ${r}$, $x \\neq 1$`)], answer: 'all', shuffle: true },
        line: `$0 < x < ${r}$, $x \\neq 1$`,
        hint: 'Write the base conditions and the inside together.', hintHe: 'כתבו את תנאי הבסיס ואת התנאי של מה שבפנים יחד.',
        slips: [
          { value: 'no1', key: 'one', step: 1, msg: 'At $x = 1$ the base is 1.', msgHe: 'ב-$x = 1$ הבסיס הוא 1.' },
          { value: 'nobase', key: 'pos', step: 1, msg: 'The base $x$ must be positive too.', msgHe: 'גם הבסיס $x$ חייב להיות חיובי.' },
        ],
      },
    ],
  };
}

/** ln(x − p) + ln(q − x): both logs, so p < x < q. */
function sum({ id, level, p, q }) {
  return {
    id, level,
    prompt: `Find the domain of $f(x) = \\ln(${xMinus(p)}) + \\ln(${q} - x)$.`, promptHe: `מצאו את תחום ההגדרה של $f(x) = \\ln(${xMinus(p)}) + \\ln(${q} - x)$.`,
    steps: [
      {
        title: 'The first log', titleHe: 'הלוג הראשון',
        sub: `$${xMinus(p)} > 0$`,
        input: { type: 'number', before: '$x >$', answer: String(p) },
        line: `$x > ${p}$`,
        hint: `Add ${p} to both sides.`, hintHe: `הוסיפו ${p} לשני האגפים.`,
        slips: [{ value: String(-p), key: 'sign', msg: `At $x = ${-p}$ the inside is $${-2 * p}$: negative.`, msgHe: `ב-$x = ${-p}$ הביטוי הוא $${-2 * p}$: שלילי.` }],
      },
      {
        title: 'The second log', titleHe: 'הלוג השני',
        sub: `$${q} - x > 0$`,
        input: { type: 'number', before: '$x <$', answer: String(q) },
        line: `$x < ${q}$`,
        hint: `Add $x$ to both sides.`, hintHe: 'הוסיפו $x$ לשני האגפים.',
        slips: [{ value: String(-q), key: 'sign', msg: `At $x = ${-q}$ the inside is $${2 * q}$: that one is positive, but so is every $x$ below ${q}.`, msgHe: `ב-$x = ${-q}$ הביטוי הוא $${2 * q}$: הוא חיובי, אבל כך גם כל $x$ מתחת ל-${q}.` }],
      },
      {
        key: true,
        title: 'Both logs', titleHe: 'שני הלוגים',
        sub: 'A sum exists only where each log exists.', subHe: 'סכום קיים רק איפה שכל לוג קיים.',
        input: { type: 'choice', options: [BETWEEN(p, q), OUTSIDE(p, q), opt('one', `$x > ${p}$`)], answer: 'in', shuffle: true },
        line: `$${p} < x < ${q}$`,
        hint: 'Both conditions at once.', hintHe: 'שני התנאים יחד.',
        slips: [
          { value: 'out', key: 'or', msg: 'Each log needs its own condition: and, not or.', msgHe: 'כל לוג צריך את התנאי שלו: "וגם", לא "או".' },
          { value: 'one', key: 'first', msg: `At $x = ${q + 1}$ the second log does not exist.`, msgHe: `ב-$x = ${q + 1}$ הלוג השני לא קיים.` },
        ],
      },
    ],
  };
}

// Keys must differ inside an item: each is prefixed with its step's number.
const keyed = (item) => ({
  ...item,
  steps: item.steps.map((s, i) => ({ ...s, slips: (s.slips || []).map((sl) => ({ ...sl, key: `s${i + 1}.${sl.key}` })) })),
});

const items = [
  linear({ id: 'd1', level: 'focus', name: '\\log_3', a: 2, b: -8 }),
  linear({ id: 'd2', level: 'focus', name: '\\ln', a: -3, b: 6 }),
  quadratic({ id: 'd3', level: 'focus', name: '\\lg', lead: 1, p: -4, q: 4 }),
  fraction({ id: 'd4', level: 'focus', name: '\\log_2', top: -1, bottom: 5 }),
  xBase({ id: 'd5', level: 'focus', c: 8, k: 2 }),
  quadratic({ id: 'd6', level: 'practice', name: '\\ln', lead: -1, p: -3, q: 3 }),
  sum({ id: 'd7', level: 'practice', p: 1, q: 7 }),
  quadratic({ id: 'd8', level: 'challenge', name: '\\ln', lead: 1, p: 2, q: 3 }),
];

export default {
  title: 'Domains',
  titleHe: 'תחומי הגדרה',
  items: items.map(keyed),
};
