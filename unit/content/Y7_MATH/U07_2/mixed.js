// Year 7 Maths · 7.2 · Mixed numbers, played by the step engine (unit/src/stepPractice).
//
// The question types of Workbook Exercise 7.2 and Homework 14 pages 5–8, with new
// numbers (none is on a deck, in the Workbook or in HW 14): estimate first (between
// which two whole numbers?), wholes then fractions, the simplest form, a new whole,
// different denominators (one changes; both change), a word problem, "Is it enough?",
// and Mr Bowen's working with one wrong line. Each problem is built from its numbers
// below, so every answer, line and slip is worked out, not typed.
//
// Levels: focus f1–f3 (every step), practice p1–p5 (the key steps and the answer; a
// wrong answer opens the steps), challenge c1–c2 (the answer; a slip opens its step).
// ENGLISH, FRENCH AND HEBREW: every string the student reads has an …Fr and an …He
// twin; in the Hebrew every sum and sign sits inside $…$ so it stays left to right.
// Check: checkStepPractice(set, { fr: true }) from unit/src/stepPractice/check.js.

const gcd = (a, b) => (b ? gcd(b, a % b) : a);
const lcm = (a, b) => (a * b) / gcd(a, b);
const frac = (n, d) => `\\dfrac{${n}}{${d}}`;
const mx = (w, n, d) => (n === 0 ? `${w}` : `${w ? w : ''}\\dfrac{${n}}{${d}}`);
const opt = (id, tex) => ({ id, text: `$${tex}$`, textFr: `$${tex}$`, textHe: `$${tex}$` });
// A unit: in an English, French and Hebrew sentence, then inside the maths.
const UNITS = { km: [' km', ' km', ' ק"מ', '\\text{ km}'], m: [' m', ' m', ' מ\'', '\\text{ m}'] };

/**
 * One sum of two mixed numbers, a = [w, n, d], b = [w, n, d]:
 *   estimate (o.estimate)  between which two whole numbers?
 *   wholes                 add the whole numbers
 *   common denominator     different bottoms: the LCM, then each fraction changed
 *   fractions              add the tops
 *   a new whole            the fractions make 1 or more: 1 and what is left
 *   simplest form          when what is left simplifies
 *   the answer             put the wholes and the fraction together
 *   enough? (o.enough)     a yes or no from the answer
 * o.context / contextFr / contextHe makes it a word problem; o.unit 'km' or 'm'.
 */
function addMixed(id, level, a, b, o = {}) {
  const [aw, an, ad] = a;
  const [bw, bn, bd] = b;
  const W = aw + bw;
  const L = lcm(ad, bd);
  const ta = an * (L / ad);
  const tb = bn * (L / bd);
  const S = ta + tb;
  const carry = S >= L ? 1 : 0;
  const R = S - carry * L;
  const g = gcd(R, L);
  const fw = W + carry;
  const fn = R / g;
  const fd = L / g;
  const u = UNITS[o.unit] || ['', '', '', ''];
  const A = mx(aw, an, ad);
  const B = mx(bw, bn, bd);
  const answerTex = mx(fw, fn, fd);
  const steps = [];

  if (o.estimate) {
    const lo = W + carry;
    const between = (x, y) => ({ id: `b${x}`, text: `between ${x} and ${y}`, textFr: `entre ${x} et ${y}`, textHe: `בין ${x} ל-${y}` });
    const choices = [between(lo, lo + 1), carry ? between(W, W + 1) : between(W + 1, W + 2), between(Math.min(aw, bw), Math.max(aw, bw))];
    steps.push({
      key: true,
      title: 'Estimate first', titleFr: 'Estime d’abord', titleHe: 'קודם אומדן',
      sub: 'Add the whole numbers. Do the fractions make more than 1?', subFr: 'Additionne les entiers. Les fractions font-elles plus de 1 ?', subHe: 'חברו את השלמים. האם השברים יחד יותר מ-1?',
      input: { type: 'choice', options: choices, answer: `b${lo}`, shuffle: true },
      line: `Estimate: between ${lo} and ${lo + 1}`, lineFr: `Estimation : entre ${lo} et ${lo + 1}`, lineHe: `אומדן: בין ${lo} ל-${lo + 1}`,
      hint: carry ? `${aw} + ${bw} = ${W}, and both fractions are more than a half.` : `${aw} + ${bw} = ${W}. Are the two fractions together less than 1?`,
      hintFr: carry ? `${aw} + ${bw} = ${W}, et les deux fractions font plus d’une demie.` : `${aw} + ${bw} = ${W}. Les deux fractions ensemble font-elles moins de 1 ?`,
      hintHe: carry ? `$${aw} + ${bw} = ${W}$, ושני השברים יותר מחצי.` : `$${aw} + ${bw} = ${W}$. האם שני השברים יחד פחות מ-1?`,
      slips: [
        { value: choices[1].id, key: carry ? 'missed-whole' : 'too-big', msg: carry ? `The fractions make more than 1, so the answer is more than ${W + 1}.` : `The fractions make less than 1, so the answer is less than ${W + 1}.`, msgFr: carry ? `Les fractions font plus de 1 : la réponse dépasse ${W + 1}.` : `Les fractions font moins de 1 : la réponse est moins que ${W + 1}.`, msgHe: carry ? `השברים יחד יותר מ-1, אז התשובה יותר מ-${W + 1}.` : `השברים יחד פחות מ-1, אז התשובה פחות מ-${W + 1}.` },
        { value: choices[2].id, key: 'not-added', msg: `Add the whole numbers: ${aw} + ${bw}.`, msgFr: `Additionne les nombres entiers : ${aw} + ${bw}.`, msgHe: `חברו את המספרים השלמים: $${aw} + ${bw}$.` },
      ],
    });
  }

  steps.push({
    title: 'Add the whole numbers', titleFr: 'Additionne les nombres entiers', titleHe: 'חברו את המספרים השלמים',
    sub: 'Wholes with wholes.', subFr: 'Les entiers avec les entiers.', subHe: 'שלמים עם שלמים.',
    input: { type: 'number', before: `$${aw} + ${bw} =$`, answer: String(W) },
    line: `$${aw} + ${bw} = $ @`, lineFr: `$${aw} + ${bw} = $ @`, lineHe: `$${aw} + ${bw} = $ @`,
    hint: 'Only the big numbers in front.', hintFr: 'Seulement les grands nombres devant.', hintHe: 'רק המספרים הגדולים שמלפנים.',
    slips: aw * bw !== W ? [{ value: String(aw * bw), key: 'times', msg: `That is ${aw} × ${bw}. Add them.`, msgFr: `Ça, c’est ${aw} × ${bw}. Additionne-les.`, msgHe: `זה $${aw} \\times ${bw}$. חברו אותם.` }] : [],
  });

  if (ad !== bd) {
    const others = [ad + bd, ad * bd === L ? 2 * L : ad * bd, Math.max(ad, bd) === L ? L + Math.min(ad, bd) : Math.max(ad, bd)]
      .filter((x, i, all) => x !== L && all.indexOf(x) === i).slice(0, 2);
    steps.push({
      title: 'Find the common denominator', titleFr: 'Trouve le dénominateur commun', titleHe: 'מצאו את המכנה המשותף',
      sub: `The first number in the ${ad} and the ${bd} times tables.`, subFr: `Le premier nombre dans les tables de ${ad} et de ${bd}.`, subHe: `המספר הראשון בלוח הכפל של ${ad} ושל ${bd}.`,
      input: { type: 'choice', options: [{ id: 'lcm', text: String(L), textFr: String(L), textHe: String(L) }, ...others.map((x) => ({ id: `n${x}`, text: String(x), textFr: String(x), textHe: String(x) }))], answer: 'lcm', shuffle: true },
      line: `Common denominator: ${L}`, lineFr: `Dénominateur commun : ${L}`, lineHe: `מכנה משותף: ${L}`,
      hint: `Say the ${Math.max(ad, bd)} times table. Stop at the first one in the ${Math.min(ad, bd)} times table too.`,
      hintFr: `Récite la table de ${Math.max(ad, bd)}. Arrête-toi au premier qui est aussi dans la table de ${Math.min(ad, bd)}.`,
      hintHe: `אמרו את לוח הכפל של ${Math.max(ad, bd)}. עצרו במספר הראשון שנמצא גם בלוח הכפל של ${Math.min(ad, bd)}.`,
      slips: others.map((x) => (x === ad + bd
        ? { value: `n${x}`, key: 'added-bottoms', msg: `${x} is ${ad} + ${bd}. A common denominator is in both times tables.`, msgFr: `${x}, c’est ${ad} + ${bd}. Un dénominateur commun est dans les deux tables.`, msgHe: `${x} זה $${ad} + ${bd}$. מכנה משותף נמצא בשני לוחות הכפל.` }
        : x > L
          ? { value: `n${x}`, key: 'not-lowest', msg: `${x} works, but ${L} comes first. The smallest keeps the numbers small.`, msgFr: `${x} marche, mais ${L} vient avant. Le plus petit garde de petits nombres.`, msgHe: `${x} עובד, אבל ${L} בא קודם. הקטן ביותר שומר על מספרים קטנים.` }
          : { value: `n${x}`, key: `not-both-${x}`, msg: `${x} is not in both times tables.`, msgFr: `${x} n’est pas dans les deux tables.`, msgHe: `${x} לא נמצא בשני לוחות הכפל.` })),
    });
    for (const [n, d, t, tag] of [[an, ad, ta, 'a'], [bn, bd, tb, 'b']]) {
      if (d === L) continue;
      steps.push({
        title: `Change $${frac(n, d)}$ to ${L}ths`, titleFr: `Écris $${frac(n, d)}$ sur ${L}`, titleHe: `הרחיבו את $${frac(n, d)}$ למכנה ${L}`,
        sub: `The bottom is × ${L / d}, so the top is × ${L / d} too.`, subFr: `Le bas est × ${L / d}, donc le haut aussi.`, subHe: `המכנה $\\times ${L / d}$, אז גם המונה $\\times ${L / d}$.`,
        input: { type: 'number', before: `$${frac(n, d)} = \\dfrac{\\square}{${L}}$, so $\\square =$`, beforeFr: `$${frac(n, d)} = \\dfrac{\\square}{${L}}$, donc $\\square =$`, beforeHe: `$${frac(n, d)} = \\dfrac{\\square}{${L}}$, כלומר $\\square =$`, answer: String(t) },
        line: `$${frac(n, d)} = ${frac(t, L)}$`, lineFr: `$${frac(n, d)} = ${frac(t, L)}$`, lineHe: `$${frac(n, d)} = ${frac(t, L)}$`,
        hint: `${d} × ${L / d} = ${L}. Do the same to the top: ${n} × ${L / d}.`, hintFr: `${d} × ${L / d} = ${L}. Fais pareil en haut : ${n} × ${L / d}.`, hintHe: `$${d} \\times ${L / d} = ${L}$. עשו אותו דבר למונה: $${n} \\times ${L / d}$.`,
        slips: n + (L - d) !== t ? [{ value: String(n + (L - d)), key: `added-${tag}`, msg: `You added ${L - d}. Multiply the top by ${L / d}, as you did the bottom.`, msgFr: `Tu as ajouté ${L - d}. Multiplie le haut par ${L / d}, comme le bas.`, msgHe: `הוספתם ${L - d}. כפלו את המונה ב-${L / d}, כמו את המכנה.` }] : [],
      });
    }
  }

  steps.push({
    key: true,
    title: 'Add the fractions', titleFr: 'Additionne les fractions', titleHe: 'חברו את השברים',
    sub: 'Add the tops. The bottom stays.', subFr: 'Additionne les hauts. Le bas ne change pas.', subHe: 'מחברים את המונים. המכנה נשאר.',
    input: { type: 'number', before: `$${frac(ta, L)} + ${frac(tb, L)} = \\dfrac{\\square}{${L}}$, so $\\square =$`, beforeFr: `$${frac(ta, L)} + ${frac(tb, L)} = \\dfrac{\\square}{${L}}$, donc $\\square =$`, beforeHe: `$${frac(ta, L)} + ${frac(tb, L)} = \\dfrac{\\square}{${L}}$, כלומר $\\square =$`, answer: String(S) },
    line: `$${frac(ta, L)} + ${frac(tb, L)} = ${frac(S, L)}$`, lineFr: `$${frac(ta, L)} + ${frac(tb, L)} = ${frac(S, L)}$`, lineHe: `$${frac(ta, L)} + ${frac(tb, L)} = ${frac(S, L)}$`,
    hint: `${ta} + ${tb} = ?`, hintFr: `${ta} + ${tb} = ?`, hintHe: `$${ta} + ${tb} = ?$`,
    slips: [],
  });

  if (carry) {
    steps.push({
      title: 'Make a new whole', titleFr: 'Fais un nouvel entier', titleHe: 'צרו שלם חדש',
      sub: `${L} pieces make 1 whole. What is left?`, subFr: `${L} parts font 1 entier. Que reste-t-il ?`, subHe: `${L} חתיכות הן שלם אחד. מה נשאר?`,
      input: { type: 'number', before: `$${frac(S, L)} = 1\\dfrac{\\square}{${L}}$, so $\\square =$`, beforeFr: `$${frac(S, L)} = 1\\dfrac{\\square}{${L}}$, donc $\\square =$`, beforeHe: `$${frac(S, L)} = 1\\dfrac{\\square}{${L}}$, כלומר $\\square =$`, answer: String(R) },
      line: `$${frac(S, L)} = ${mx(1, R, L)}$`, lineFr: `$${frac(S, L)} = ${mx(1, R, L)}$`, lineHe: `$${frac(S, L)} = ${mx(1, R, L)}$`,
      hint: `${S} − ${L} = ?`, hintFr: `${S} − ${L} = ?`, hintHe: `$${S} - ${L} = ?$`,
      slips: [{ value: String(S), key: 'no-whole', msg: `Take one whole out: ${S} − ${L}.`, msgFr: `Enlève un entier : ${S} − ${L}.`, msgHe: `הוציאו שלם אחד: $${S} - ${L}$.` }],
    });
  }

  if (g > 1) {
    steps.push({
      title: 'Write it in its simplest form', titleFr: 'Écris-la sous sa forme la plus simple', titleHe: 'כתבו בצורה המצומצמת',
      sub: `Divide the top and the bottom by ${g}.`, subFr: `Divise le haut et le bas par ${g}.`, subHe: `חלקו את המונה ואת המכנה ב-${g}.`,
      input: { type: 'number', before: `$${frac(R, L)} = \\dfrac{\\square}{${fd}}$, so $\\square =$`, beforeFr: `$${frac(R, L)} = \\dfrac{\\square}{${fd}}$, donc $\\square =$`, beforeHe: `$${frac(R, L)} = \\dfrac{\\square}{${fd}}$, כלומר $\\square =$`, answer: String(fn) },
      line: `$${frac(R, L)} = ${frac(fn, fd)}$`, lineFr: `$${frac(R, L)} = ${frac(fn, fd)}$`, lineHe: `$${frac(R, L)} = ${frac(fn, fd)}$`,
      hint: `${R} ÷ ${g} = ?`, hintFr: `${R} ÷ ${g} = ?`, hintHe: `$${R} \\div ${g} = ?$`,
      slips: [],
    });
  }

  // The answer, among the two slips a student makes most: the bottoms added, the new whole lost.
  const wrong = [];
  const sumBottoms = mx(W, an + bn, ad + bd);
  if (sumBottoms !== answerTex) wrong.push(['bottoms', sumBottoms]);
  if (carry) wrong.push(['lost', mx(W, fn, fd)]);
  if (g > 1 && wrong.length < 2) wrong.push(['unsimplified', mx(fw, R, L)]);
  if (wrong.length < 2) wrong.push(['wholes', `${fw}`]);
  const ans = (t) => `${t}${u[3]}`;
  // The step a slip on the answer points back at (1 = the first step).
  const stepOf = (title) => steps.findIndex((s) => s.title === title) + 1;
  const back = { bottoms: stepOf('Add the fractions'), lost: stepOf('Make a new whole'), unsimplified: stepOf('Write it in its simplest form'), wholes: stepOf('Add the fractions') };
  steps.push({
    key: true,
    title: 'Put them together', titleFr: 'Mets-les ensemble', titleHe: 'חברו הכול יחד',
    sub: carry ? `${W} wholes, the new whole, and what is left.` : `${W} wholes and the fraction.`,
    subFr: carry ? `${W} entiers, le nouvel entier, et ce qui reste.` : `${W} entiers et la fraction.`,
    subHe: carry ? `${W} שלמים, השלם החדש, ומה שנשאר.` : `${W} שלמים והשבר.`,
    input: { type: 'choice', options: [opt('right', ans(answerTex)), ...wrong.slice(0, 2).map(([k, t]) => opt(k, ans(t)))], answer: 'right', shuffle: true },
    line: `$${A} + ${B} = ${answerTex}$${u[0]}`, lineFr: `$${A} + ${B} = ${answerTex}$${u[1]}`, lineHe: `$${A} + ${B} = ${answerTex}$${u[2]}`,
    hint: carry ? `${W} + 1 = ${fw}, and the fraction left over.` : `${W} and the fraction you found.`,
    hintFr: carry ? `${W} + 1 = ${fw}, et la fraction qui reste.` : `${W} et la fraction trouvée.`,
    hintHe: carry ? `$${W} + 1 = ${fw}$, והשבר שנשאר.` : `${W} והשבר שמצאתם.`,
    why: `Check with the estimate: ${W} wholes${carry ? ' and a bit more than 1' : ' and less than 1'}, so $${answerTex}$ fits.`,
    whyFr: `Vérifie avec l’estimation : ${W} entiers${carry ? ' et un peu plus de 1' : ' et moins de 1'}, donc $${answerTex}$, c’est cohérent.`,
    whyHe: `בדיקה באומדן: ${W} שלמים${carry ? ' ועוד קצת יותר מ-1' : ' ועוד פחות מ-1'}, אז $${answerTex}$ הגיוני.`,
    slips: wrong.slice(0, 2).map(([k]) => ({ step: back[k] || undefined, ...{
      bottoms: { value: 'bottoms', key: 'answer-bottoms', msg: 'That adds the bottoms. The pieces stay the same size: keep the common bottom.', msgFr: 'Ça additionne les bas. Les parts gardent leur taille : garde le bas commun.', msgHe: 'כאן חיברו את המכנים. החתיכות נשארות באותו גודל: המכנה המשותף נשאר.' },
      lost: { value: 'lost', key: 'lost-whole', msg: `The fractions made a new whole: ${W} + 1 = ${fw}.`, msgFr: `Les fractions ont fait un nouvel entier : ${W} + 1 = ${fw}.`, msgHe: `השברים יצרו שלם חדש: $${W} + 1 = ${fw}$.` },
      unsimplified: { value: 'unsimplified', key: 'not-simplest', msg: `The same amount, but not finished: ${R} and ${L} both divide by ${g}.`, msgFr: `La même quantité, mais pas terminée : ${R} et ${L} se divisent par ${g}.`, msgHe: `אותה כמות, אבל לא גמורה: אפשר לחלק את ${R} ואת ${L} ב-${g}.` },
      wholes: { value: 'wholes', key: 'no-fraction', msg: 'Keep the fraction too.', msgFr: 'Garde aussi la fraction.', msgHe: 'גם השבר נשאר.' },
    }[k] })),
  });

  if (o.enough != null) {
    const need = o.enough;
    const over = fw * fd + fn > need * fd;
    const short = mx(0, fw * fd + fn - need * fd, fd);
    steps.push({
      key: true,
      title: `Is ${need}${u[0]} enough?`, titleFr: `Est-ce que ${need}${u[1]} suffit ?`, titleHe: `האם ${need}${u[2]} מספיק?`,
      sub: 'Compare your answer with what he has.', subFr: 'Compare ta réponse avec ce qu’il a.', subHe: 'השוו את התשובה שלכם למה שיש לו.',
      input: {
        type: 'choice', answer: over ? 'no' : 'yes',
        options: [
          { id: 'no', text: `No, because $${answerTex}$${u[0]} is more than ${need}${u[0]}.`, textFr: `Non, car $${answerTex}$${u[1]}, c’est plus que ${need}${u[1]}.`, textHe: `לא, כי $${answerTex}$${u[2]} זה יותר מ-${need}${u[2]}.` },
          { id: 'yes', text: `Yes, because $${answerTex}$ is about ${need}.`, textFr: `Oui, car $${answerTex}$, c’est à peu près ${need}.`, textHe: `כן, כי $${answerTex}$ זה בערך ${need}.` },
          { id: 'wholes', text: `Yes, because ${aw} + ${bw} = ${W}.`, textFr: `Oui, car ${aw} + ${bw} = ${W}.`, textHe: `כן, כי $${aw} + ${bw} = ${W}$.` },
        ],
      },
      line: over ? `No: $${short}$${u[0]} short.` : 'Yes.', lineFr: over ? `Non : il manque $${short}$${u[1]}.` : 'Oui.', lineHe: over ? `לא: חסרים $${short}$${u[2]}.` : 'כן.',
      hint: `Is $${answerTex}$ more or less than ${need}?`, hintFr: `$${answerTex}$, c’est plus ou moins que ${need} ?`, hintHe: `$${answerTex}$ זה יותר או פחות מ-${need}?`,
      why: over ? `He needs $${short}$${u[0]} more.` : undefined, whyFr: over ? `Il lui manque $${short}$${u[1]}.` : undefined, whyHe: over ? `חסרים לו עוד $${short}$${u[2]}.` : undefined,
      slips: [
        { value: 'yes', key: 'about', step: stepOf('Put them together'), msg: '“About” is not enough: he needs every bit.', msgFr: '« À peu près » ne suffit pas : il lui faut tout.', msgHe: '"בערך" לא מספיק: הוא צריך הכול.' },
        { value: 'wholes', key: 'wholes-only', step: stepOf('Add the fractions'), msg: 'The fractions count too. Use your whole answer.', msgFr: 'Les fractions comptent aussi. Prends toute ta réponse.', msgHe: 'גם השברים נחשבים. השתמשו בכל התשובה.' },
      ],
    });
  }

  const sum = `$${A} + ${B}$`;
  return {
    id, level,
    ...(o.context ? { context: o.context, contextFr: o.contextFr, contextHe: o.contextHe } : {}),
    prompt: o.prompt || `Add ${sum}. Write the answer in its [[simplest form]].`,
    promptFr: o.promptFr || `Additionne ${sum}. Écris la réponse sous sa [[forme la plus simple]].`,
    promptHe: o.promptHe || `חברו ${sum}. כתבו את התשובה [[בצורה המצומצמת]].`,
    steps,
  };
}

/** Mr Bowen's working with one wrong line: find it, then put it right. */
function findMistake(id, level) {
  // 3 1/2 + 2 2/3: his last line loses the new whole (5 + 7/6 written as 5 1/6).
  const lines = [
    { id: 'l1', tex: `${mx(3, 1, 2)} + ${mx(2, 2, 3)} = 5 + ${frac(1, 2)} + ${frac(2, 3)}` },
    { id: 'l2', tex: `= 5 + ${frac(3, 6)} + ${frac(4, 6)}` },
    { id: 'l3', tex: `= 5 + ${frac(7, 6)} = ${mx(5, 1, 6)}` },
  ];
  return {
    id, level,
    prompt: `Mr Bowen adds $${mx(3, 1, 2)} + ${mx(2, 2, 3)}$. **One line is wrong.**`,
    promptFr: `M. Bowen additionne $${mx(3, 1, 2)} + ${mx(2, 2, 3)}$. **Une ligne est fausse.**`,
    promptHe: `מר בואן מחבר $${mx(3, 1, 2)} + ${mx(2, 2, 3)}$. **שורה אחת לא נכונה.**`,
    steps: [
      {
        key: true,
        title: 'Which line is wrong?', titleFr: 'Quelle ligne est fausse ?', titleHe: 'איזו שורה לא נכונה?',
        sub: 'Check each line.', subFr: 'Vérifie chaque ligne.', subHe: 'בדקו כל שורה.',
        input: { type: 'choice', options: lines.map((l) => opt(l.id, l.tex)), answer: 'l3' },
        line: 'The last line is wrong.', lineFr: 'La dernière ligne est fausse.', lineHe: 'השורה האחרונה לא נכונה.',
        hint: 'Is $\\dfrac{7}{6}$ more or less than 1?', hintFr: '$\\dfrac{7}{6}$, c’est plus ou moins que 1 ?', hintHe: 'האם $\\dfrac{7}{6}$ יותר או פחות מ-1?',
        slips: [
          { value: 'l1', key: 'l1-right', msg: '3 + 2 = 5, and the fractions are kept: this line is right.', msgFr: '3 + 2 = 5, et les fractions restent : cette ligne est juste.', msgHe: '$3 + 2 = 5$, והשברים נשארים: השורה הזאת נכונה.' },
          { value: 'l2', key: 'l2-right', msg: '1/2 = 3/6 and 2/3 = 4/6: this line is right.', msgFr: '1/2 = 3/6 et 2/3 = 4/6 : cette ligne est juste.', msgHe: '$\\dfrac{1}{2} = \\dfrac{3}{6}$ ו-$\\dfrac{2}{3} = \\dfrac{4}{6}$: השורה הזאת נכונה.' },
        ],
      },
      {
        key: true,
        title: 'Write the last line correctly', titleFr: 'Écris la dernière ligne correctement', titleHe: 'כתבו נכון את השורה האחרונה',
        sub: `$${frac(7, 6)}$ is more than 1.`, subFr: `$${frac(7, 6)}$, c’est plus que 1.`, subHe: `$${frac(7, 6)}$ זה יותר מ-1.`,
        input: { type: 'choice', options: [opt('right', `5 + ${frac(7, 6)} = ${mx(6, 1, 6)}`), opt('same', `5 + ${frac(7, 6)} = ${mx(5, 7, 6)}`), opt('twelfths', `5 + ${frac(7, 6)} = ${mx(5, 7, 12)}`)], answer: 'right', shuffle: true },
        line: `$${mx(3, 1, 2)} + ${mx(2, 2, 3)} = 5 + ${mx(1, 1, 6)} = ${mx(6, 1, 6)}$`, lineFr: `$${mx(3, 1, 2)} + ${mx(2, 2, 3)} = 5 + ${mx(1, 1, 6)} = ${mx(6, 1, 6)}$`, lineHe: `$${mx(3, 1, 2)} + ${mx(2, 2, 3)} = 5 + ${mx(1, 1, 6)} = ${mx(6, 1, 6)}$`,
        hint: `$${frac(7, 6)} = ${mx(1, 1, 6)}$. Add the 1 to the 5.`, hintFr: `$${frac(7, 6)} = ${mx(1, 1, 6)}$. Ajoute le 1 au 5.`, hintHe: `$${frac(7, 6)} = ${mx(1, 1, 6)}$. הוסיפו את ה-1 ל-5.`,
        why: 'He lost the new whole: 6 sixths make 1.', whyFr: 'Il a perdu le nouvel entier : 6 sixièmes font 1.', whyHe: 'הוא איבד את השלם החדש: 6 שישיות הן 1.',
        slips: [
          { value: 'same', key: 'not-finished', step: 1, msg: 'The same amount, but not finished: the fraction is more than 1.', msgFr: 'La même quantité, mais pas terminée : la fraction fait plus de 1.', msgHe: 'אותה כמות, אבל לא גמורה: השבר יותר מ-1.' },
          { value: 'twelfths', key: 'new-bottom', msg: 'The bottom stays 6: the pieces are still sixths.', msgFr: 'Le bas reste 6 : les parts sont toujours des sixièmes.', msgHe: 'המכנה נשאר 6: החתיכות הן עדיין שישיות.' },
        ],
      },
    ],
  };
}

const items = [
  addMixed('f1', 'focus', [3, 2, 9], [4, 5, 9], { estimate: true }),
  addMixed('f2', 'focus', [2, 1, 10], [4, 3, 10]),
  addMixed('f3', 'focus', [3, 4, 7], [2, 5, 7], { estimate: true }),
  addMixed('p1', 'practice', [2, 7, 8], [3, 3, 8]),
  addMixed('p2', 'practice', [5, 2, 5], [1, 3, 10]),
  addMixed('p3', 'practice', [2, 7, 10], [3, 1, 2]),
  addMixed('p4', 'practice', [1, 1, 3], [2, 1, 4]),
  addMixed('p5', 'practice', [2, 2, 3], [1, 3, 4], {
    unit: 'km',
    context: 'Mr Bowen walks $2\\dfrac{2}{3}$ km to the market. Then he walks $1\\dfrac{3}{4}$ km to the beach.',
    contextFr: 'M. Bowen marche $2\\dfrac{2}{3}$ km jusqu’au marché. Puis il marche $1\\dfrac{3}{4}$ km jusqu’à la plage.',
    contextHe: 'מר בואן הולך $2\\dfrac{2}{3}$ ק"מ לשוק. אחר כך הוא הולך $1\\dfrac{3}{4}$ ק"מ לחוף.',
    prompt: 'How far does he walk **altogether**? Write the answer in its [[simplest form]].',
    promptFr: 'Quelle distance marche-t-il **en tout** ? Écris la réponse sous sa [[forme la plus simple]].',
    promptHe: 'כמה הוא הולך **בסך הכול**? כתבו את התשובה [[בצורה המצומצמת]].',
  }),
  addMixed('c1', 'challenge', [2, 1, 2], [1, 5, 8], {
    unit: 'm', enough: 4,
    context: 'Mr Bowen builds a shelf for his cat. He needs one piece of wood $2\\dfrac{1}{2}$ m long and one $1\\dfrac{5}{8}$ m long. He has 4 m of wood.',
    contextFr: 'M. Bowen fabrique une étagère pour son chat. Il lui faut une planche de $2\\dfrac{1}{2}$ m et une de $1\\dfrac{5}{8}$ m. Il a 4 m de bois.',
    contextHe: 'מר בואן בונה מדף לחתול שלו. הוא צריך קרש אחד באורך $2\\dfrac{1}{2}$ מ\' וקרש אחד באורך $1\\dfrac{5}{8}$ מ\'. יש לו 4 מ\' עץ.',
    prompt: 'Is that **enough**? Add, then answer.',
    promptFr: 'Est-ce **assez** ? Additionne, puis réponds.',
    promptHe: 'האם זה **מספיק**? חברו, ואז ענו.',
  }),
  findMistake('c2', 'challenge'),
];

export default {
  title: 'Mixed numbers',
  titleFr: 'Nombres mixtes',
  titleHe: 'מספרים מעורבים',
  items,
};
