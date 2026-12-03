// Additional Maths · Unit 2 · Exam challenge, played by the step engine (unit/src/stepPractice).
// Eight problems in the style of a Cambridge IGCSE Additional Maths (0606) question: two
// shifted powers, x·e^(3x) = e^5·x (factorise, never divide), simultaneous powers, for which
// k a hidden quadratic has two solutions, e^x = 4e^(−x) + 3, two bases worked exactly and
// then to 3 s.f., a cooling cup of tea and a car that loses value (growth and decay, which
// has no task of its own here). From Year 12 Maths 2's Challenge problems and Growth and
// decay (unit/content/Y12_MATH/U02/), in English, without the exponential inequality
// (not in 0606). New numbers; none is copied from a paper.
//
// NOTHING GIVEN AWAY (Bowen, 30 November 2026: "you give away the answer"). A step's title
// and sub say WHAT to do, never the result of doing it. The method is in the Hint.
// CALCULATOR OR NOT: each step carries `calc`, drawn as its badge: the exact steps are No
// calculator (Paper 1), a value to 3 s.f. is Calculator (Paper 2).
// Answers come from utils/expEquations.js or from exact fractions (logs.js) below, never
// typed. Check: checkStepPractice(set).
import { quadModel, logsModel, sfString } from '../../../src/utils/expEquations.js';
import { rat, rAdd, rMul, rDiv, ratText } from '../../../src/utils/logs.js';

const sf = (v) => sfString(v);
const lg = Math.log10;
const ln = Math.log;
const num = (r) => ratText(r).replace('−', '-');
/** A fraction as KaTeX: \tfrac{5}{2}, or a whole number. */
const fracTex = (r) => (r[1] === 1 ? `${r[0]}` : `${r[0] < 0 ? '-' : ''}\\tfrac{${Math.abs(r[0])}}{${r[1]}}`);
/** A typed answer to 3 significant figures: right within half a unit of the last figure. */
const sfIn = (v, before) => ({ type: 'number', before, answer: sf(v), tol: 0.5 * 10 ** (Math.floor(Math.log10(Math.abs(v))) - 2) });
const opt = (id, text) => ({ id, text });
const C = true;
const N = false;

// ---- worked out once
// c1: 2^(x+1) + 2^(x−1) = 20 → (2 + 1/2)·2^x = 20
const c1 = quadModel({ id: 'c1', base: 2, lhs: [[1, 1, 1], [1, 1, -1]], rhs: [20], linear: true });
const c1k = rAdd(rat(2, 1), rat(1, 2));
const c1y = c1.roots[0].r;
const c1x = c1.kept[0].exact;
// c4: x + 2y = 5 and x = 2y + 2
const c4y = rDiv(rat(5 - 2, 1), rat(4, 1));
const c4x = rAdd(rMul(rat(2, 1), c4y), rat(2, 1));
// c6: e^x = 4e^(−x) + 3 → y² − 3y − 4 = 0
const c6 = quadModel({ id: 'c6', base: 'e', lhs: [[1, 1, 0]], rhs: [[4, -1, 0], 3] });
const [c6r1, c6r2] = c6.roots.map((r) => num(r.r));
const c6y = c6.kept[0].r;
const c6x = c6.kept[0].x;
// c8, c9: the tea and the car (Year 12 Maths 2's Growth and decay g2, g3)
const g2 = { to50: -ln(30 / 75) / 0.06, forgot: ln(75 / 50) / 0.06 };
const k3 = ln(18000 / 12000) / 3;
const g3 = { k: k3, at10: 18000 * Math.exp(-10 * k3), early: 18000 * Math.exp(-10 * Number(sf(k3))), line: 6000 / 18000 / 3, to6000: ln(3) / k3 };
// c7: 2^(x+1) = 3^(x−1)
const c7 = logsModel({ id: 'c7', kind: 'exp2', left: { base: 2, power: [1, 1] }, right: { base: 3, power: [1, -1] } }).x;

const items = [
  {
    id: 'c1', level: 'focus',
    prompt: 'Solve $2^{x + 1} + 2^{x - 1} = 20$.',
    steps: [
      {
        calc: N,
        title: 'One power of 2',
        sub: 'Write the left side as a number times $2^x$.',
        input: { type: 'number', before: '$2^{x + 1} + 2^{x - 1} =$', after: '$\\cdot\\, 2^x$', answer: num(c1k), accept: ['2.5'] },
        line: `$2^{x + 1} + 2^{x - 1} = 2 \\cdot 2^x + \\tfrac12 \\cdot 2^x = ${fracTex(c1k)} \\cdot 2^x$`,
        hint: 'Split each power: $2^{x + 1} = 2^x \\cdot 2^1$.',
        slips: [
          { value: '3', key: 'minus', msg: '$2^{x - 1} = 2^x \\div 2$: it is half of $2^x$, not $2^x$.' },
          { value: '2', key: 'one', msg: 'Count both terms: $2^{x - 1}$ adds half of $2^x$.' },
          { value: '1', key: 'shift', msg: 'The shifts do not cancel: each one brings its own number.' },
        ],
      },
      {
        calc: N,
        title: 'Then $2^x$',
        sub: 'Divide both sides.',
        input: { type: 'number', before: '$2^x =$', answer: num(c1y) },
        line: `$2^x = ${num(c1y)}$`,
        hint: `Dividing by $${fracTex(c1k)}$ is multiplying by $${fracTex([c1k[1], c1k[0]])}$.`,
        slips: [
          { value: '50', key: 'times', msg: `Divide by $${fracTex(c1k)}$, do not multiply.` },
          { value: '10', key: 'two', msg: `Divide by $${fracTex(c1k)}$, not by 2.` },
        ],
      },
      {
        key: true,
        calc: N,
        title: 'Find x',
        input: { type: 'number', before: '$x =$', answer: num(c1x) },
        line: `$x = ${num(c1x)}$`,
        hint: `$${num(c1y)} = 2^{?}$`,
        slips: [{ value: num(c1y), key: 'y', msg: 'That is $2^x$. x is the power.' }],
      },
    ],
  },
  {
    id: 'c3', level: 'focus',
    prompt: 'Solve $xe^{3x} = e^5 x$.',
    steps: [
      {
        calc: N,
        title: 'The first move',
        input: { type: 'choice', options: [opt('factor', 'Take everything to one side and factorise'), opt('divide', 'Divide both sides by x'), opt('ln', 'Take ln of both sides')], answer: 'factor', shuffle: true },
        line: '$x\\left(e^{3x} - e^5\\right) = 0$',
        hint: 'Never divide by something that could be 0.',
        slips: [
          { value: 'divide', key: 'divide', msg: 'Dividing by x loses the solution $x = 0$.' },
          { value: 'ln', key: 'ln', msg: '$\\ln x$ needs $x > 0$, so $x = 0$ would be lost.' },
        ],
      },
      {
        calc: N,
        title: 'The other factor',
        sub: 'Set it equal to 0.',
        input: { type: 'number', before: '$x =$', answer: num(rat(5, 3)) },
        line: '$e^{3x} = e^5$, so $3x = 5$, $x = \\tfrac{5}{3}$',
        hint: 'Two powers of $e$ are equal when their powers are equal.',
        slips: [{ value: '5', key: 'three', msg: 'The power is $3x$: $3x = 5$.' }, { value: '15', key: 'times', msg: '$3x = 5$: divide by 3.' }],
      },
      {
        key: true,
        calc: N,
        title: 'Every solution',
        input: { type: 'choice', options: [opt('both', '$x = 0$ or $x = \\tfrac53$'), opt('one', '$x = \\tfrac53$ only'), opt('zero', '$x = 0$ only')], answer: 'both', shuffle: true },
        line: '$x = 0$ or $x = \\tfrac53$',
        hint: 'A product is 0 when either factor is 0.',
        slips: [{ value: 'one', key: 'one', msg: 'The factor $x$ gives $x = 0$ as well.' }, { value: 'zero', key: 'zero', msg: 'The other factor gives a second solution.' }],
      },
    ],
  },
  {
    id: 'c4', level: 'focus',
    prompt: 'Solve the simultaneous equations $2^x \\cdot 4^y = 32$ and $3^x = 9^{y + 1}$.',
    steps: [
      {
        calc: N,
        title: 'The first equation',
        sub: 'Write both sides as powers of 2.',
        input: { type: 'choice', options: [opt('right', '$x + 2y = 5$'), opt('noSquare', '$x + y = 5$'), opt('noPower', '$x + 2y = 32$'), opt('times', '$2xy = 5$')], answer: 'right', shuffle: true },
        line: '$2^x \\cdot 2^{2y} = 2^5$, so $x + 2y = 5$',
        hint: '$4 = 2^2$. Multiplying powers of 2 adds the powers.',
        slips: [
          { value: 'noSquare', key: 'square', msg: '$4^y = (2^2)^y = 2^{2y}$.' },
          { value: 'noPower', key: 'power', msg: 'Compare powers of 2: $32 = 2^5$.' },
          { value: 'times', key: 'times', msg: 'Multiplying powers ADDS them: $2^x \\cdot 2^{2y} = 2^{x + 2y}$.' },
        ],
      },
      {
        calc: N,
        title: 'The second equation',
        sub: 'Write both sides as powers of 3.',
        input: { type: 'choice', options: [opt('right', '$x = 2y + 2$'), opt('bracket', '$x = 2y + 1$'), opt('noSquare', '$x = y + 1$')], answer: 'right', shuffle: true },
        line: '$3^x = 3^{2(y + 1)}$, so $x = 2y + 2$',
        hint: '$9 = 3^2$',
        slips: [
          { value: 'bracket', key: 'bracket', msg: '$9^{y + 1} = 3^{2(y + 1)}$: the 2 multiplies the 1 too.' },
          { value: 'noSquare', key: 'square', msg: '$9 = 3^2$, so the power doubles.' },
        ],
      },
      {
        calc: N,
        title: 'Solve for y',
        sub: 'Use both equations together.',
        input: { type: 'number', before: '$y =$', answer: num(c4y) },
        line: `$(2y + 2) + 2y = 5$, $y = ${fracTex(c4y)}$`,
        hint: 'Put $x = 2y + 2$ into $x + 2y = 5$.',
        slips: [{ value: '3', key: 'four', msg: '$4y = 3$: divide by 4.' }],
      },
      {
        key: true,
        calc: N,
        title: 'Then x',
        input: { type: 'number', before: '$x =$', answer: num(c4x) },
        line: `$x = 2 \\cdot ${fracTex(c4y)} + 2 = ${fracTex(c4x)}$`,
        hint: 'Use either equation.',
        slips: [{ value: num(rAdd(c4y, rat(2, 1))), key: 'double', msg: `$x = 2y + 2$: double $y$ first.` }],
      },
    ],
  },
  {
    id: 'c5', level: 'practice',
    prompt: 'For which $k$ does $4^x - k \\cdot 2^x + 9 = 0$ have two solutions?',
    steps: [
      {
        calc: N,
        title: 'The equation in y',
        sub: 'Let $y = 2^x$.',
        input: { type: 'choice', options: [opt('right', '$y^2 - ky + 9 = 0$'), opt('twoK', '$y^2 - 2ky + 9 = 0$'), opt('twoY', '$2y - ky + 9 = 0$')], answer: 'right', shuffle: true },
        line: '$y^2 - ky + 9 = 0$',
        hint: '$4^x = (2^x)^2$',
        slips: [{ value: 'twoK', key: 'twoK', msg: '$k \\cdot 2^x$ is $ky$: there is no shift here.' }, { value: 'twoY', key: 'twoY', msg: '$4^x = (2^x)^2 = y^2$, not $2y$.' }],
      },
      {
        key: true,
        calc: N,
        title: 'What do two solutions need?',
        input: { type: 'choice', options: [opt('right', 'Two different positive values of y'), opt('any', 'Two different values of y'), opt('one', 'One positive value of y')], answer: 'right', shuffle: true },
        line: 'Two different positive roots in $y$',
        hint: 'Which values of $y = 2^x$ give an x?',
        slips: [{ value: 'any', key: 'any', msg: 'A negative y gives no x: $2^x$ is never negative.' }, { value: 'one', key: 'one', msg: 'One value of y gives one x.' }],
      },
      {
        calc: N,
        title: 'The values of k',
        input: { type: 'choice', options: [opt('right', '$k > 6$'), opt('both', '$k > 6$ or $k < -6$'), opt('equal', '$k \\ge 6$'), opt('inside', '$-6 < k < 6$')], answer: 'right', shuffle: true },
        line: '$k^2 - 36 > 0$ and $k > 0$: $k > 6$',
        hint: 'Two different roots: the discriminant is positive. Both positive: their sum, $k$, is positive.',
        slips: [
          { value: 'both', key: 'neg', msg: 'For $k < -6$ both roots are negative: no x at all.' },
          { value: 'equal', key: 'equal', msg: 'At $k = 6$ the root is repeated: one value of y, one x.' },
          { value: 'inside', key: 'inside', msg: 'For $-6 < k < 6$ the discriminant is negative: no roots.' },
        ],
      },
    ],
  },
  {
    id: 'c6', level: 'focus',
    prompt: 'Solve $e^x = 4e^{-x} + 3$, giving $x$ to 3 significant figures.',
    steps: [
      {
        calc: N,
        title: 'The quadratic in y',
        sub: 'Let $y = e^x$.',
        input: { type: 'choice', options: [opt('right', '$y^2 - 3y - 4 = 0$'), opt('sign', '$y^2 - 3y + 4 = 0$'), opt('flip', '$y^2 + 3y - 4 = 0$')], answer: 'right', shuffle: true },
        line: '$y = \\dfrac{4}{y} + 3$, so $y^2 - 3y - 4 = 0$',
        hint: '$e^{-x} = \\dfrac{1}{y}$. Then multiply every term by $y$.',
        slips: [{ value: 'sign', key: 'sign', msg: 'Move $4 + 3y$ to the left: both change sign.' }, { value: 'flip', key: 'flip', msg: '$3y$ crosses to the left as $-3y$.' }],
      },
      {
        calc: N,
        title: 'Solve for y',
        input: { type: 'choice', options: [opt('right', `$y = ${c6r1}$ or $y = ${c6r2}$`), opt('signs', `$y = ${-c6r1}$ or $y = ${-c6r2}$`), opt('plus', '$y = 1$ or $y = 4$')], answer: 'right', shuffle: true },
        line: '$(y - 4)(y + 1) = 0$',
        hint: 'Two numbers that multiply to $-4$ and add to $3$.',
        slips: [{ value: 'signs', key: 'signs', msg: 'The bracket $(y - 4)$ is 0 when $y = 4$, not $-4$.' }, { value: 'plus', key: 'plus', msg: '$1 \\times 4 = 4$, but the product must be $-4$.' }],
      },
      {
        calc: N,
        title: 'Keep or reject',
        sub: 'y stands for $e^x$.',
        input: { type: 'choice', options: [opt('right', `$y = ${num(c6y)}$ only`), opt('both', `$y = ${num(c6y)}$ and $y = -1$`), opt('neg', '$y = -1$ only')], answer: 'right', shuffle: true },
        line: `$e^x = -1$ is rejected; $e^x = ${num(c6y)}$`,
        hint: 'Can $e^x$ be negative?',
        slips: [{ value: 'both', key: 'both', msg: '$e^x$ is never negative: reject $-1$.' }, { value: 'neg', key: 'neg', msg: 'It is the negative value that is rejected.' }],
      },
      {
        key: true,
        calc: C,
        title: 'Find x',
        sub: 'To 3 significant figures.',
        input: sfIn(c6x, '$x =$'),
        line: `$x = \\ln ${num(c6y)} = ${sf(c6x)}$`,
        hint: 'Take ln of both sides.',
        slips: [{ value: sf(lg(Number(num(c6y)))), key: 'lg', msg: 'That is lg 4. Base $e$ needs ln.' }],
      },
    ],
  },
  {
    id: 'c7', level: 'challenge',
    prompt: 'Solve $2^{x + 1} = 3^{x - 1}$: first exactly, then to 3 significant figures.',
    steps: [
      {
        calc: N,
        title: 'Take lg of both sides',
        input: { type: 'choice', options: [opt('right', '$(x + 1)\\lg 2 = (x - 1)\\lg 3$'), opt('crossed', '$(x + 1)\\lg 3 = (x - 1)\\lg 2$'), opt('noBracket', '$x + 1\\lg 2 = x - 1\\lg 3$')], answer: 'right', shuffle: true },
        line: '$(x + 1)\\lg 2 = (x - 1)\\lg 3$',
        hint: 'Each power comes down in front of the log of its own base.',
        slips: [{ value: 'crossed', key: 'crossed', msg: 'Each power stays with its own base: $x + 1$ with $\\lg 2$.' }, { value: 'noBracket', key: 'bracket', msg: 'The whole power comes down, in a bracket.' }],
      },
      {
        calc: N,
        title: 'Collect the x terms',
        input: { type: 'choice', options: [opt('right', '$x(\\lg 3 - \\lg 2) = \\lg 3 + \\lg 2$'), opt('sign', '$x(\\lg 3 - \\lg 2) = \\lg 3 - \\lg 2$'), opt('plus', '$x(\\lg 3 + \\lg 2) = \\lg 3 + \\lg 2$')], answer: 'right', shuffle: true },
        line: '$x(\\lg 3 - \\lg 2) = \\lg 3 + \\lg 2$',
        hint: 'Multiply out both brackets first.',
        slips: [{ value: 'sign', key: 'sign', msg: '$-\\lg 3$ crosses to the right as $+\\lg 3$.' }, { value: 'plus', key: 'plus', msg: '$x\\lg 2$ crosses to the right-hand side and changes sign.' }],
      },
      {
        calc: N,
        title: 'The exact answer',
        input: { type: 'choice', options: [opt('right', '$x = \\dfrac{\\lg 6}{\\lg 1.5}$'), opt('inside', '$x = \\lg \\dfrac{6}{1.5}$'), opt('minus', '$x = \\lg 6 - \\lg 1.5$')], answer: 'right', shuffle: true },
        line: '$x = \\dfrac{\\lg 6}{\\lg 1.5}$',
        hint: 'Write the top as one log and the bottom as one log.',
        slips: [{ value: 'inside', key: 'inside', msg: 'One log divided by another is not one log.' }, { value: 'minus', key: 'minus', msg: 'Dividing two logs is not subtracting them.' }],
      },
      {
        calc: C,
        title: 'To 3 significant figures',
        input: sfIn(c7, '$x =$'),
        line: `$x = ${sf(c7)}$`,
        hint: 'Key in the division as it stands.',
        slips: [
          { value: sf(lg(6 / 1.5)), key: 'inside', step: 3, msg: 'That is $\\lg \\dfrac{6}{1.5}$. Divide the two logs instead.' },
          { value: sf(lg(1.5) / lg(6)), key: 'flip', step: 3, msg: 'Upside down: $\\lg 6$ goes on top.' },
        ],
      },
    ],
  },
  {
    id: 'c8', level: 'focus',
    prompt: 'A cup of tea cools: $T = 75e^{-0.06t} + 20$ degrees, $t$ minutes after it is made.',
    steps: [
      {
        calc: N,
        title: 'At the start',
        sub: '$t = 0$',
        input: { type: 'number', before: '$T =$', answer: '95' },
        line: '$T = 75 + 20 = 95$ degrees',
        hint: '$75e^0 + 20$',
        slips: [{ value: '75', key: 'plus', msg: 'Add the 20 as well.' }],
      },
      {
        key: true,
        calc: C,
        title: 'When is it 50 degrees?',
        sub: 'To 3 significant figures.',
        input: sfIn(g2.to50, '$t =$'),
        line: `$75e^{-0.06t} = 30$, $e^{-0.06t} = 0.4$, $t = ${sf(g2.to50)}$ min`,
        hint: 'Take the 20 away first, then divide by 75 and take ln.',
        slips: [{ value: sf(g2.forgot), key: 'twenty', msg: 'That solves $75e^{-0.06t} = 50$. Take the 20 away first: $75e^{-0.06t} = 30$.' }],
      },
      {
        calc: N,
        title: 'In the long run',
        sub: 'What happens as $t$ gets very large?',
        input: { type: 'choice', options: [opt('room', '20 degrees'), opt('zero', '0 degrees'), opt('start', '95 degrees')], answer: 'room', shuffle: true },
        line: '$T \\to 20$: the temperature of the room',
        hint: 'As $t$ grows, what happens to $e^{-0.06t}$?',
        slips: [{ value: 'zero', key: 'zero', msg: 'The exponential part goes to 0, but the $+20$ stays.' }],
      },
    ],
  },
  {
    id: 'c9', level: 'practice',
    prompt: 'A car is worth $V = 18\\,000e^{-kt}$ dollars after $t$ years. After 3 years it is worth 12 000 dollars.',
    steps: [
      {
        key: true,
        calc: C,
        title: 'Find k',
        sub: 'Keep 4 significant figures.',
        input: sfIn(g3.k, '$k =$'),
        line: `$e^{-3k} = \\tfrac{2}{3}$, so $k = \\dfrac{\\ln 1.5}{3} = ${g3.k.toPrecision(4)}$`,
        hint: 'Put in $t = 3$ and $V = 12\\,000$, divide by 18 000, then take ln.',
        slips: [{ value: sf(g3.line), key: 'line', msg: 'That is a straight line: 6000 lost in 3 years. The value falls by a FACTOR, so use ln.' }],
      },
      {
        calc: C,
        title: 'The value after 10 years',
        sub: 'To 3 significant figures.',
        input: sfIn(g3.at10, '$V =$'),
        line: `$V = 18\\,000e^{-10k} = ${sf(g3.at10)}$ dollars`,
        hint: 'Use $k$ as the calculator has it, not rounded.',
        slips: [{ value: sf(g3.early), key: 'early', msg: `You used $k = ${sf(g3.k)}$. Rounding $k$ first moves the third figure: keep it unrounded.` }],
      },
      {
        calc: C,
        title: 'When is it worth 6000 dollars?',
        sub: 'To 3 significant figures.',
        input: sfIn(g3.to6000, '$t =$'),
        line: `$kt = \\ln 3$, $t = ${sf(g3.to6000)}$ years`,
        hint: 'Put in $V = 6000$, divide by 18 000, then take ln.',
        slips: [{ value: sf(lg(3) / g3.k), key: 'lg', msg: 'That uses lg. Base $e$ needs ln.' }],
      },
    ],
  },
];

const keyed = (item) => ({
  ...item,
  steps: item.steps.map((s, i) => ({ ...s, slips: (s.slips || []).map((sl) => ({ ...sl, key: `s${i + 1}.${sl.key}` })) })),
});

export default {
  title: 'Exam challenge',
  items: items.map(keyed),
};

// The answers above, for tests/add-math.test.mjs.
export const answers = { c1x: num(c1x), c4x: num(c4x), c4y: num(c4y), c6x: sf(c6x), c7: sf(c7), ln4: sf(ln(4)) };
