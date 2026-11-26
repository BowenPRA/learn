// Year 7 Maths · 7.1 · Which is bigger?, played by the step engine (unit/src/stepPractice).
//
// The Workbook's Exercise 7.1 Questions 5, 8, 9 and 10 (< or > between an improper
// fraction and a mixed number, or two improper fractions) and the order-of-size
// questions, with new numbers. Bowen, 20 November 2026: the student changes every
// improper fraction to a mixed number as a step of its own before comparing. Then:
//   different whole numbers  the bigger whole number wins
//   the same whole number    a common denominator, an equivalent fraction for each
//                            fractional part, then compare the tops
// Every step, answer and slip is worked out from the numbers below.
//
// Levels: focus f1–f3 (every step), practice p1–p5 (the changing steps and the answer;
// a wrong answer opens the rest), challenge c1–c2 (the answer only).
// ENGLISH, FRENCH AND HEBREW: every string the student reads has an …Fr twin, and an
// …He twin (26 November 2026, for Mr. Bowen's Hebrew-speaking student; the screen is
// right to left). In the Hebrew every sum and sign sits inside $…$ so it stays left to
// right.
// Check: checkStepPractice(set, { fr: true }) from unit/src/stepPractice/check.js.

const frac = (n, d) => `\\dfrac{${n}}{${d}}`;
const mixedTex = (w, n, d) => `${w}\\dfrac{${n}}{${d}}`;
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
const lcm = (a, b) => (a * b) / gcd(a, b);

// A side is { n, d } (an improper fraction) or { w, n, d } (a mixed number).
const tex = (s) => (s.w != null ? mixedTex(s.w, s.n, s.d) : frac(s.n, s.d));
const parts = (s) => (s.w != null ? { w: s.w, r: s.n, d: s.d } : { w: Math.floor(s.n / s.d), r: s.n % s.d, d: s.d });
const tops = (s) => (s.w != null ? s.w * s.d + s.n : s.n);   // as an improper fraction's top
const SYM = { lt: '<', gt: '>', eq: '=' };
const symOf = (a, b) => { const x = tops(a) * b.d; const y = tops(b) * a.d; return x < y ? 'lt' : x > y ? 'gt' : 'eq'; };
const choice = (id, t) => ({ id, text: `$${t}$`, textFr: `$${t}$` });

/** The two steps that change an improper fraction to a mixed number (both always asked). */
function changeSteps(s) {
  const { w, r, d } = parts(s);
  const n = s.n;
  return [
    {
      key: true,
      title: 'Change it to a mixed number', titleFr: 'Transforme-la en nombre mixte', titleHe: 'שנו למספר מעורב',
      sub: `First divide: ${n} ÷ ${d}.`, subFr: `D’abord, divise : ${n} ÷ ${d}.`, subHe: `קודם חלקו: $${n} \\div ${d}$.`,
      input: { type: 'number', before: `$${n} \\div ${d} =$`, after: 'remainder …', afterFr: 'reste …', afterHe: 'שארית', answer: String(w) },
      line: `$${n} \\div ${d} = $ @`, lineFr: `$${n} \\div ${d} = $ @`,
      hint: `How many ${d}s fit in ${n} without going over?`, hintFr: `Combien de ${d} tiennent dans ${n} sans dépasser ?`, hintHe: `כמה פעמים ${d} נכנס ב-${n} בלי לעבור?`,
      slips: r > 0 ? [{ value: String(w + 1), key: `over-${n}-${d}`, msg: `${w + 1} × ${d} = ${(w + 1) * d}: more than ${n}. Take one less.`, msgFr: `${w + 1} × ${d} = ${(w + 1) * d} : plus que ${n}. Prends-en un de moins.`, msgHe: `$${w + 1} \\times ${d} = ${(w + 1) * d}$: יותר מ-${n}. קחו אחד פחות.` }] : [],
    },
    {
      title: 'What is left over?', titleFr: 'Que reste-t-il ?', titleHe: 'מה נשאר?',
      sub: `${w} × ${d} = ${w * d}. Take it from ${n}.`, subFr: `${w} × ${d} = ${w * d}. Enlève-le de ${n}.`, subHe: `$${w} \\times ${d} = ${w * d}$. הורידו את זה מ-${n}.`,
      input: { type: 'number', before: `$${n} \\div ${d} = ${w}$ remainder`, beforeFr: `$${n} \\div ${d} = ${w}$ reste`, beforeHe: `$${n} \\div ${d} = ${w}$ שארית`, answer: String(r) },
      line: `$${frac(n, d)} = ${mixedTex(w, r, d)}$`, lineFr: `$${frac(n, d)} = ${mixedTex(w, r, d)}$`,
      hint: `${n} − ${w * d} = ?`, hintFr: `${n} − ${w * d} = ?`, hintHe: `$${n} - ${w * d} = ?$`,
      slips: w !== r ? [{ value: String(w), key: `whole-${n}-${d}`, msg: `${w} is the whole number. The remainder is ${n} − ${w * d}.`, msgFr: `${w} est le nombre entier. Le reste, c’est ${n} − ${w * d}.`, msgHe: `${w} הוא המספר השלם. השארית היא $${n} - ${w * d}$.` }] : [],
    },
  ];
}

/** "Which is bigger?" between a and b: change, then compare (and a common denominator when needed). */
function compare(id, level, a, b) {
  const A = parts(a);
  const B = parts(b);
  const steps = [...(a.w == null ? changeSteps(a) : []), ...(b.w == null ? changeSteps(b) : [])];
  const right = symOf(a, b);
  const sentence = (k) => `${tex(a)} ${SYM[k]} ${tex(b)}`;
  let why;
  let whyFr;
  let whyHe;
  let wrongMsg;
  let wrongMsgFr;
  let wrongMsgHe;
  if (A.w !== B.w) {
    why = `${A.w} wholes ${A.w < B.w ? 'is less than' : 'is more than'} ${B.w} wholes, so the fractions do not matter.`;
    whyFr = `${A.w} entiers, c’est ${A.w < B.w ? 'moins' : 'plus'} que ${B.w} entiers, donc les fractions ne comptent pas.`;
    wrongMsg = `Look at the whole numbers: ${A.w} and ${B.w}. The bigger whole number wins.`;
    wrongMsgFr = `Regarde les nombres entiers : ${A.w} et ${B.w}. Le plus grand nombre entier gagne.`;
    whyHe = `${A.w} שלמים הם ${A.w < B.w ? 'פחות' : 'יותר'} מ-${B.w} שלמים, ולכן השברים לא משנים.`;
    wrongMsgHe = `הסתכלו על המספרים השלמים: ${A.w} ו-${B.w}. המספר השלם הגדול יותר מנצח.`;
  } else if (A.d === B.d) {
    why = `The same whole number and the same bottom: compare the tops, ${A.r} and ${B.r}.`;
    whyFr = `Même nombre entier et même bas : compare les hauts, ${A.r} et ${B.r}.`;
    wrongMsg = `Both are ${A.w} and some pieces out of ${A.d}: compare ${A.r} and ${B.r}.`;
    wrongMsgFr = `Les deux font ${A.w} et des parts sur ${A.d} : compare ${A.r} et ${B.r}.`;
    whyHe = `אותו מספר שלם ואותו מכנה: השוו את המונים, ${A.r} ו-${B.r}.`;
    wrongMsgHe = `בשניהם יש ${A.w} ועוד חתיכות מתוך ${A.d}: השוו את ${A.r} ו-${B.r}.`;
  } else {
    const L = lcm(A.d, B.d);
    const ta = (A.r * L) / A.d;
    const tb = (B.r * L) / B.d;
    const others = [A.d + B.d, A.d * B.d === L ? L * 2 : A.d * B.d, Math.max(A.d, B.d) === L ? L + A.d + B.d : Math.max(A.d, B.d)]
      .filter((x, i, all) => x !== L && all.indexOf(x) === i).slice(0, 2);
    steps.push({
      title: 'Find a common denominator', titleFr: 'Trouve un dénominateur commun', titleHe: 'מצאו מכנה משותף',
      sub: `Both whole numbers are ${A.w}. Compare $${frac(A.r, A.d)}$ and $${frac(B.r, B.d)}$.`,
      subFr: `Les deux nombres entiers sont ${A.w}. Compare $${frac(A.r, A.d)}$ et $${frac(B.r, B.d)}$.`,
      subHe: `שני המספרים השלמים הם ${A.w}. השוו את $${frac(A.r, A.d)}$ ו-$${frac(B.r, B.d)}$.`,
      input: { type: 'choice', options: [{ id: 'lcm', text: String(L), textFr: String(L) }, ...others.map((x) => ({ id: `n${x}`, text: String(x), textFr: String(x) }))], answer: 'lcm', shuffle: true },
      line: `Common denominator: ${L}`, lineFr: `Dénominateur commun : ${L}`, lineHe: `מכנה משותף: ${L}`,
      hint: `Say the ${Math.max(A.d, B.d)} times table. Which is the first number that is in the ${Math.min(A.d, B.d)} times table too?`,
      hintFr: `Récite la table de ${Math.max(A.d, B.d)}. Quel est le premier nombre qui est aussi dans la table de ${Math.min(A.d, B.d)} ?`,
      hintHe: `אמרו את לוח הכפל של ${Math.max(A.d, B.d)}. מה המספר הראשון שנמצא גם בלוח הכפל של ${Math.min(A.d, B.d)}?`,
      slips: others.includes(A.d + B.d) ? [{ value: `n${A.d + B.d}`, key: 'added-bottoms', msg: `${A.d + B.d} is ${A.d} + ${B.d}. A common denominator is in both times tables.`, msgFr: `${A.d + B.d}, c’est ${A.d} + ${B.d}. Un dénominateur commun est dans les deux tables.`, msgHe: `${A.d + B.d} זה $${A.d} + ${B.d}$. מכנה משותף נמצא בשני לוחות הכפל.` }] : [],
    });
    const equiv = (r, d, t, tag) => ({
      title: `Make $${frac(r, d)}$ out of ${L}`, titleFr: `Écris $${frac(r, d)}$ sur ${L}`, titleHe: `כתבו את $${frac(r, d)}$ מתוך ${L}`,
      sub: `The bottom is × ${L / d}, so the top is × ${L / d} too.`, subFr: `Le bas est × ${L / d}, donc le haut aussi.`, subHe: `המכנה כפול ${L / d}, אז גם המונה כפול ${L / d}.`,
      input: { type: 'number', before: `$${frac(r, d)} = \\dfrac{\\square}{${L}}$, so $\\square =$`, beforeFr: `$${frac(r, d)} = \\dfrac{\\square}{${L}}$, donc $\\square =$`, beforeHe: `$${frac(r, d)} = \\dfrac{\\square}{${L}}$, ולכן $\\square =$`, answer: String(t) },
      line: `$${frac(r, d)} = ${frac(t, L)}$`, lineFr: `$${frac(r, d)} = ${frac(t, L)}$`,
      hint: `${d} × ${L / d} = ${L}. Do the same to the top: ${r} × ${L / d}.`, hintFr: `${d} × ${L / d} = ${L}. Fais pareil en haut : ${r} × ${L / d}.`, hintHe: `$${d} \\times ${L / d} = ${L}$. עשו אותו דבר למונה: $${r} \\times ${L / d}$.`,
      slips: r + (L - d) !== t ? [{ value: String(r + (L - d)), key: `added-${tag}`, msg: `You added ${L - d}. Equivalent fractions multiply: the top × ${L / d}.`, msgFr: `Tu as ajouté ${L - d}. Les fractions équivalentes multiplient : le haut × ${L / d}.`, msgHe: `הוספתם ${L - d}. בשברים שקולים כופלים: המונה כפול ${L / d}.` }] : [],
    });
    steps.push(equiv(A.r, A.d, ta, 'a'), equiv(B.r, B.d, tb, 'b'));
    why = `${ta} ${SYM[ta < tb ? 'lt' : ta > tb ? 'gt' : 'eq']} ${tb}, so $${frac(A.r, A.d)} ${SYM[ta < tb ? 'lt' : ta > tb ? 'gt' : 'eq']} ${frac(B.r, B.d)}$.`;
    whyFr = why.replace(', so ', ', donc ');
    const s2 = SYM[ta < tb ? 'lt' : ta > tb ? 'gt' : 'eq'];
    whyHe = `$${ta} ${s2} ${tb}$, ולכן $${frac(A.r, A.d)} ${s2} ${frac(B.r, B.d)}$.`;
    wrongMsg = `Compare the tops out of ${L}: ${ta} and ${tb}.`;
    wrongMsgFr = `Compare les hauts sur ${L} : ${ta} et ${tb}.`;
    wrongMsgHe = `השוו את המונים מתוך ${L}: ${ta} ו-${tb}.`;
  }
  const firstStep = a.w == null || b.w == null ? 1 : null;
  steps.push({
    title: 'Which sign is right?', titleFr: 'Quel signe est juste ?', titleHe: 'איזה סימן נכון?',
    sub: '< is less than. > is greater than.', subFr: '< plus petit que. > plus grand que.', subHe: '$<$ זה קטן מ. $>$ זה גדול מ.',
    input: { type: 'choice', options: ['lt', 'gt', 'eq'].map((k) => choice(k, sentence(k))), answer: right },
    line: `$${sentence(right)}$`, lineFr: `$${sentence(right)}$`,
    hint: A.w !== B.w ? 'Compare the whole numbers first.' : 'Same whole number: compare the fractions.',
    hintFr: A.w !== B.w ? 'Compare d’abord les nombres entiers.' : 'Même nombre entier : compare les fractions.',
    hintHe: A.w !== B.w ? 'קודם השוו את המספרים השלמים.' : 'אותו מספר שלם: השוו את השברים.',
    why, whyFr, whyHe,
    slips: ['lt', 'gt', 'eq'].filter((k) => k !== right).map((k) => ({
      value: k, key: `sign-${k}`, ...(firstStep ? { step: firstStep } : {}), msg: wrongMsg, msgFr: wrongMsgFr, msgHe: wrongMsgHe,
    })),
  });
  return {
    id, level,
    prompt: `Write [[<, > or =]]: $${tex(a)} \\;\\square\\; ${tex(b)}$`,
    promptFr: `Écris [[<, > ou =]] : $${tex(a)} \\;\\square\\; ${tex(b)}$`,
    promptHe: `בחרו $<$, $>$ או $=$: $${tex(a)} \\;\\square\\; ${tex(b)}$`,
    steps,
  };
}

/** Order of size: change each improper fraction, then put them in order, smallest first. */
function order(id, level, list, hint, hintFr, hintHe) {
  const steps = list.map((s) => {
    const { w, r, d } = parts(s);
    const wrongW = w + 1;
    return {
      key: true,
      title: `Change $${frac(s.n, s.d)}$ to a mixed number`, titleFr: `Transforme $${frac(s.n, s.d)}$ en nombre mixte`, titleHe: `שנו את $${frac(s.n, s.d)}$ למספר מעורב`,
      sub: `${s.n} ÷ ${d} = ? remainder ?`, subFr: `${s.n} ÷ ${d} = ? reste ?`, subHe: `$${s.n} \\div ${d} = ?$ שארית ?`,
      input: { type: 'choice', options: [choice('right', mixedTex(w, r, d)), choice('swap', mixedTex(r, w, d)), choice('over', mixedTex(wrongW, r, d))], answer: 'right', shuffle: true },
      line: `$${frac(s.n, s.d)} = ${mixedTex(w, r, d)}$`, lineFr: `$${frac(s.n, s.d)} = ${mixedTex(w, r, d)}$`,
      hint: `${s.n} ÷ ${d} = ${w} remainder ${r}.`, hintFr: `${s.n} ÷ ${d} = ${w} reste ${r}.`, hintHe: `$${s.n} \\div ${d} = ${w}$ שארית ${r}.`,
      slips: [
        { value: 'swap', key: `swap-${s.n}`, msg: `The answer to ${s.n} ÷ ${d} is the whole number; the remainder goes on top.`, msgFr: `La réponse de ${s.n} ÷ ${d} est le nombre entier ; le reste va en haut.`, msgHe: `התוצאה של $${s.n} \\div ${d}$ היא המספר השלם; השארית נכתבת במונה.` },
        { value: 'over', key: `over-${s.n}`, msg: `${wrongW} × ${d} = ${wrongW * d}: more than ${s.n}.`, msgFr: `${wrongW} × ${d} = ${wrongW * d} : plus que ${s.n}.`, msgHe: `$${wrongW} \\times ${d} = ${wrongW * d}$: יותר מ-${s.n}.` },
      ],
    };
  });
  const sorted = [...list].sort((x, y) => x.n * y.d - y.n * x.d);
  steps.push({
    title: 'Put them in order, smallest first', titleFr: 'Range-les, la plus petite d’abord', titleHe: 'סדרו אותם, מהקטן ביותר',
    sub: 'The same whole number? Compare the fractions.', subFr: 'Le même nombre entier ? Compare les fractions.', subHe: 'אותו מספר שלם? השוו את השברים.',
    input: { type: 'order', items: sorted.map((s) => ({ id: `f${s.n}_${s.d}`, text: `$${frac(s.n, s.d)}$`, textFr: `$${frac(s.n, s.d)}$` })) },
    line: `$${sorted.map((s) => frac(s.n, s.d)).join(',\\; ')}$`, lineFr: `$${sorted.map((s) => frac(s.n, s.d)).join(',\\; ')}$`,
    hint, hintFr, hintHe,
    // Largest first is also the order of the top numbers here: the "big numbers, big
    // fraction" slip. It opens the first changing step.
    slips: [{
      value: [...sorted].reverse().map((s) => `f${s.n}_${s.d}`), step: 1, key: 'largest-first',
      msg: `That is largest first. Change each one to a mixed number, then start with the smallest: ${sorted.map((s) => { const p = parts(s); return `${p.w} ${p.r}/${p.d}`; }).join(', ')}.`,
      msgFr: `Ça, c’est la plus grande d’abord. Transforme chacune en nombre mixte, puis commence par la plus petite : ${sorted.map((s) => { const p = parts(s); return `${p.w} ${p.r}/${p.d}`; }).join(', ')}.`,
      msgHe: `זה מהגדול לקטן. שנו כל אחד למספר מעורב, ואז התחילו מהקטן ביותר: $${sorted.map((s) => { const p = parts(s); return mixedTex(p.w, p.r, p.d); }).join(',\\; ')}$.`,
    }],
  });
  return {
    id, level,
    prompt: `Write $${list.map((s) => frac(s.n, s.d)).join(',\\; ')}$ in [[order of size]], starting with the smallest.`,
    promptFr: `Range $${list.map((s) => frac(s.n, s.d)).join(',\\; ')}$ par [[ordre de grandeur]], en commençant par la plus petite.`,
    promptHe: `סדרו את $${list.map((s) => frac(s.n, s.d)).join(',\\; ')}$ [[לפי גודל]], מהקטן ביותר.`,
    steps,
  };
}

const items = [
  compare('f1', 'focus', { n: 11, d: 3 }, { w: 4, n: 1, d: 5 }),
  compare('f2', 'focus', { n: 23, d: 5 }, { w: 4, n: 1, d: 2 }),
  compare('f3', 'focus', { w: 3, n: 3, d: 4 }, { n: 19, d: 6 }),
  order('f4', 'focus', [{ n: 9, d: 4 }, { n: 11, d: 5 }, { n: 7, d: 3 }],
    'All three are 2 and a bit. Out of the same whole, a fifth is smaller than a quarter, and a quarter is smaller than a third.',
    'Les trois font 2 et un peu. Dans un même entier, un cinquième est plus petit qu’un quart, et un quart plus petit qu’un tiers.',
    'שלושתם הם 2 ועוד קצת. באותו שלם, חמישית קטנה מרבע, ורבע קטן משליש.'),
  compare('p1', 'practice', { n: 25, d: 6 }, { w: 3, n: 5, d: 6 }),
  compare('p2', 'practice', { w: 2, n: 4, d: 5 }, { n: 17, d: 6 }),
  compare('p3', 'practice', { n: 15, d: 2 }, { n: 22, d: 3 }),
  compare('p4', 'practice', { n: 31, d: 7 }, { w: 4, n: 3, d: 7 }),
  compare('c1', 'challenge', { n: 33, d: 8 }, { n: 29, d: 7 }),
  order('c2', 'challenge', [{ n: 13, d: 4 }, { n: 7, d: 2 }, { n: 10, d: 3 }],
    'All three are 3 and a bit: compare a quarter, a half and a third.',
    'Les trois font 3 et un peu : compare un quart, un demi et un tiers.',
    'שלושתם הם 3 ועוד קצת: השוו רבע, חצי ושליש.'),
];

export default {
  title: 'Which is bigger?',
  titleFr: 'Laquelle est la plus grande ?',
  titleHe: 'מה גדול יותר?',
  items,
};
