// Additional Maths · Unit 2 · Graphs of eˣ and ln, played by the step engine
// (unit/src/stepPractice). Bowen, 3 December 2026: the Cambridge IGCSE Additional Maths
// (0606 6.1) graphs y = keⁿˣ + a and y = k ln(ax + b), which Year 12 Maths 2 did not have.
// Six functions: the asymptote, where the graph meets each axis (exactly, with ln), then
// the right sketch out of three drawn to scale (figures.js).
//   r1 3e^(2x) − 12   r2 5 − 2e^(−x)   r3 2 ln(x − 1)   r4 3 ln(2x + 4)
//   r5 4 − 2e^(3x) (practice)   r6 −ln(3 − x) (challenge: the sketch first)
// The wrong sketches are real slips: the power's sign flipped (the mirror image), the curve
// on the wrong side of its asymptote, a log curve on the wrong side of its asymptote.
//
// NOTHING GIVEN AWAY (Bowen, 30 November 2026): a step's title and sub say what to do, never
// the result; the method is in the Hint. Exact values with ln are TYPED (input type 'calc')
// and checked by utils/calcExpr.js in any equal form ("ln 2" or "1/2 ln 4").
// CALCULATOR OR NOT: No calculator throughout (Paper 1): every answer is exact.
// English only. New functions; none is copied from the coursebook or a past paper.
// Check: checkStepPractice(set).
import { sketch } from './figures.js';

const N = false;
const { exp, log: ln } = Math;
const num = (answer, before) => ({ type: 'number', answer, before });
const val = (answer, before, show) => ({ type: 'calc', kind: 'value', answer, before, ...(show ? { show } : {}) });
/** Three sketches to choose from: [id, alt, sketch options], the right one first. */
const pick = (...options) => ({
  type: 'choice',
  options: options.map(([id, alt, s]) => ({ id, svg: sketch(s), alt })),
  answer: options[0][0],
  shuffle: true,
});

// ---- the six functions, drawn to scale
const V1 = { x: [-2.5, 1.5], y: [-15, 8] };
const r1 = (x) => 3 * exp(2 * x) - 12;
const V2 = { x: [-2.5, 3], y: [-6, 8] };
const r2 = (x) => 5 - 2 * exp(-x);
const V3 = { x: [-2, 6], y: [-5, 5] };
const r3 = (x) => 2 * ln(x - 1);
const V5 = { x: [-2.5, 1.2], y: [-5, 7] };
const r5 = (x) => 4 - 2 * exp(3 * x);
const V6 = { x: [-6, 5], y: [-4, 4] };
const r6 = (x) => -ln(3 - x);

const items = [
  {
    id: 'r1', level: 'focus', calc: N,
    prompt: 'Sketch $y = 3e^{2x} - 12$.',
    steps: [
      {
        title: 'The asymptote',
        sub: 'What happens to $e^{2x}$ as $x$ gets very negative?',
        input: num('-12', '$y =$'),
        line: 'Asymptote $y = -12$',
        hint: '$e^{2x}$ gets closer and closer to 0, so $y$ gets close to the number added on.',
        slips: [{ value: '-9', key: 'yint', msg: 'That is where it meets the $y$-axis. The asymptote is the level it never reaches.' }, { value: '12', key: 'sign', msg: 'Check the sign: the number added on is $-12$.' }],
      },
      {
        title: 'Where it meets the $y$-axis',
        sub: 'Put in $x = 0$.',
        input: num('-9', '$y =$'),
        line: '$y = 3e^0 - 12 = -9$',
        hint: '$e^0 = 1$',
        slips: [{ value: '-12', key: 'zero', msg: '$e^0 = 1$, not 0: $3 \\times 1 - 12$.' }],
      },
      {
        title: 'Where it meets the $x$-axis',
        sub: 'Exactly, with ln.',
        input: val('ln 2', '$x =$', '\\ln 2'),
        line: '$3e^{2x} = 12$, $e^{2x} = 4$, $x = \\tfrac12 \\ln 4 = \\ln 2$',
        hint: 'Put $y = 0$. Get $e^{2x}$ on its own, then take ln.',
        slips: [{ value: 'ln 4', key: 'half', msg: 'That is $2x$. Divide by 2: $\\tfrac12 \\ln 4$.' }, { value: 'ln 12', key: 'three', msg: 'Divide by 3 first: $e^{2x} = 4$.' }],
      },
      {
        key: true,
        title: 'Which sketch?',
        input: pick(
          ['right', 'Rising curve above y = −12, through (0, −9) and (ln 2, 0)', { f: r1, view: V1, asym: { y: -12 }, label: 'y = −12', dots: [[0, -9], [ln(2), 0]] }],
          ['mirror', 'Falling curve above y = −12, through (0, −9)', { f: (x) => 3 * exp(-2 * x) - 12, view: V1, asym: { y: -12 }, label: 'y = −12', dots: [[0, -9], [-ln(2), 0]] }],
          ['below', 'Falling curve below y = −12', { f: (x) => -3 * exp(2 * x) - 12, view: V1, asym: { y: -12 }, label: 'y = −12', dots: [[0, -15]] }],
        ),
        line: 'Above $y = -12$, rising, through $(0, -9)$ and $(\\ln 2, 0)$',
        hint: '$3e^{2x}$ is positive and grows as $x$ grows.',
        slips: [
          { value: 'mirror', key: 'mirror', msg: 'That is $y = 3e^{-2x} - 12$. With $+2x$ in the power the curve rises to the right.' },
          { value: 'below', key: 'below', msg: '$3e^{2x}$ is positive, so the curve is above the asymptote.' },
        ],
      },
    ],
  },
  {
    id: 'r2', level: 'focus', calc: N,
    prompt: 'Sketch $y = 5 - 2e^{-x}$.',
    steps: [
      {
        title: 'The asymptote',
        sub: 'What happens to $e^{-x}$ as $x$ gets very large?',
        input: num('5', '$y =$'),
        line: 'Asymptote $y = 5$',
        hint: '$e^{-x}$ gets closer and closer to 0.',
        slips: [{ value: '3', key: 'yint', msg: 'That is where it meets the $y$-axis. The asymptote is the level it never reaches.' }, { value: '-2', key: 'coef', msg: '$-2$ multiplies $e^{-x}$, which goes to 0. What is left?' }],
      },
      {
        title: 'Where it meets the $y$-axis',
        sub: 'Put in $x = 0$.',
        input: num('3', '$y =$'),
        line: '$y = 5 - 2e^0 = 3$',
        hint: '$e^0 = 1$',
        slips: [{ value: '5', key: 'zero', msg: '$e^0 = 1$, not 0: $5 - 2 \\times 1$.' }],
      },
      {
        title: 'Where it meets the $x$-axis',
        sub: 'Exactly, with ln.',
        input: val('ln(2/5)', '$x =$', '\\ln \\tfrac{2}{5}'),
        line: '$2e^{-x} = 5$, $e^{-x} = \\tfrac52$, $x = -\\ln \\tfrac52 = \\ln \\tfrac25$',
        hint: 'Put $y = 0$. Get $e^{-x}$ on its own, take ln, then mind the minus.',
        slips: [{ value: 'ln(5/2)', key: 'sign', msg: 'That is $-x$. Then $x = -\\ln \\tfrac52$.' }],
      },
      {
        key: true,
        title: 'Which sketch?',
        input: pick(
          ['right', 'Rising curve below y = 5, through (0, 3), crossing the x-axis left of the origin', { f: r2, view: V2, asym: { y: 5 }, label: 'y = 5', dots: [[0, 3], [ln(0.4), 0]] }],
          ['above', 'Falling curve above y = 5', { f: (x) => 5 + 2 * exp(-x), view: V2, asym: { y: 5 }, label: 'y = 5', dots: [[0, 7]] }],
          ['mirror', 'Falling curve below y = 5, through (0, 3)', { f: (x) => 5 - 2 * exp(x), view: V2, asym: { y: 5 }, label: 'y = 5', dots: [[0, 3], [ln(2.5), 0]] }],
        ),
        line: 'Below $y = 5$, rising, through $(0, 3)$ and $(\\ln \\tfrac25, 0)$',
        hint: '$-2e^{-x}$ is negative, and it shrinks towards 0 as $x$ grows.',
        slips: [
          { value: 'above', key: 'above', msg: 'That is $y = 5 + 2e^{-x}$. Here $2e^{-x}$ is taken away, so the curve is below $y = 5$.' },
          { value: 'mirror', key: 'mirror', msg: 'That is $y = 5 - 2e^{x}$. With $-x$ in the power the curve levels off to the right.' },
        ],
      },
    ],
  },
  {
    id: 'r3', level: 'focus', calc: N,
    prompt: 'Sketch $y = 2\\ln(x - 1)$.',
    steps: [
      {
        title: 'The asymptote',
        sub: 'Where is the inside of the log 0?',
        input: num('1', '$x =$'),
        line: 'Asymptote $x = 1$',
        hint: 'The log needs $x - 1 > 0$. The curve plunges down where $x - 1$ reaches 0.',
        slips: [{ value: '-1', key: 'sign', msg: '$x - 1 = 0$ when $x = 1$.' }, { value: '2', key: 'xint', msg: 'That is where it meets the $x$-axis. The asymptote is where the inside is 0.' }],
      },
      {
        title: 'Where it meets the $x$-axis',
        sub: 'Put $y = 0$.',
        input: num('2', '$x =$'),
        line: '$\\ln(x - 1) = 0$, so $x - 1 = 1$: $x = 2$',
        hint: '$\\ln 1 = 0$: the inside must be 1.',
        slips: [{ value: '1', key: 'zero', msg: 'The inside must be 1, not 0: $\\ln 0$ does not exist.' }],
      },
      {
        title: 'Does it meet the $y$-axis?',
        input: {
          type: 'choice',
          options: [{ id: 'no', text: 'No: $\\ln(-1)$ does not exist' }, { id: 'origin', text: 'Yes, at the origin' }, { id: 'two', text: 'Yes, at $y = 2$' }],
          answer: 'no',
          shuffle: true,
        },
        line: 'No $y$-intercept: $x = 0$ is left of the asymptote',
        hint: 'Put in $x = 0$. Is the inside positive?',
        slips: [{ value: 'origin', key: 'origin', msg: 'At $x = 0$ the inside is $-1$: no log.' }, { value: 'two', key: 'two', msg: 'At $x = 0$ the inside is $-1$, and $\\ln(-1)$ does not exist.' }],
      },
      {
        key: true,
        title: 'Which sketch?',
        input: pick(
          ['right', 'Rising curve right of x = 1, crossing the x-axis at 2', { f: r3, view: V3, asym: { x: 1 }, label: 'x = 1', dots: [[2, 0]] }],
          ['left', 'Falling curve left of x = 1', { f: (x) => 2 * ln(1 - x), view: V3, asym: { x: 1 }, label: 'x = 1', dots: [[0, 0]] }],
          ['down', 'Falling curve right of x = 1, crossing the x-axis at 2', { f: (x) => -2 * ln(x - 1), view: V3, asym: { x: 1 }, label: 'x = 1', dots: [[2, 0]] }],
        ),
        line: 'Right of $x = 1$, rising slowly, through $(2, 0)$',
        hint: 'The log exists only for $x > 1$, and $2\\ln$ grows as $x$ grows.',
        slips: [
          { value: 'left', key: 'left', msg: 'The log needs $x - 1 > 0$: the curve is to the right of $x = 1$.' },
          { value: 'down', key: 'down', msg: 'That is $y = -2\\ln(x - 1)$. With $+2$ in front the curve rises.' },
        ],
      },
    ],
  },
  {
    id: 'r4', level: 'focus', calc: N,
    prompt: 'For $y = 3\\ln(2x + 4)$, find the asymptote and where the graph meets each axis.',
    steps: [
      {
        title: 'The asymptote',
        sub: 'Where is the inside of the log 0?',
        input: num('-2', '$x =$'),
        line: '$2x + 4 = 0$: asymptote $x = -2$',
        hint: 'Solve $2x + 4 = 0$.',
        slips: [{ value: '-4', key: 'two', msg: 'Divide by 2 as well: $2x = -4$.' }, { value: '2', key: 'sign', msg: 'Check the sign: $2x = -4$.' }],
      },
      {
        title: 'Where it meets the $x$-axis',
        sub: 'Put $y = 0$.',
        input: num('-3/2', '$x =$'),
        line: '$2x + 4 = 1$: $x = -\\tfrac32$',
        hint: '$\\ln 1 = 0$: the inside must be 1.',
        slips: [{ value: '-2', key: 'zero', msg: 'The inside must be 1, not 0.' }],
      },
      {
        key: true,
        title: 'Where it meets the $y$-axis',
        sub: 'Put in $x = 0$. Exactly, with ln.',
        input: val('3 ln 4', '$y =$', '3\\ln 4'),
        line: '$y = 3\\ln 4$ (or $\\ln 64$)',
        hint: 'At $x = 0$ the inside is 4.',
        slips: [{ value: 'ln 12', key: 'times', msg: 'The 3 multiplies the log, so it is $3\\ln 4 = \\ln 4^3$, not $\\ln 12$.' }],
      },
    ],
  },
  {
    id: 'r5', level: 'practice', calc: N,
    prompt: 'Sketch $y = 4 - 2e^{3x}$.',
    steps: [
      {
        title: 'The asymptote',
        sub: 'What happens to $e^{3x}$ as $x$ gets very negative?',
        input: num('4', '$y =$'),
        line: 'Asymptote $y = 4$',
        hint: '$e^{3x}$ gets close to 0 for very negative $x$.',
        slips: [{ value: '2', key: 'yint', msg: 'That is where it meets the $y$-axis.' }],
      },
      {
        title: 'Where it meets the $y$-axis',
        sub: 'Put in $x = 0$.',
        input: num('2', '$y =$'),
        line: '$y = 4 - 2 = 2$',
        hint: '$e^0 = 1$',
        slips: [{ value: '4', key: 'zero', msg: '$e^0 = 1$: $4 - 2 \\times 1$.' }],
      },
      {
        key: true,
        title: 'Where it meets the $x$-axis',
        sub: 'Exactly, with ln.',
        input: val('ln(2)/3', '$x =$', '\\tfrac13 \\ln 2'),
        line: '$e^{3x} = 2$, $x = \\tfrac13 \\ln 2$',
        hint: 'Put $y = 0$, get $e^{3x}$ on its own, take ln, divide by 3.',
        slips: [{ value: 'ln 2', key: 'three', msg: 'That is $3x$. Divide by 3.' }, { value: 'ln(2/3)', key: 'inside', msg: 'Divide $\\ln 2$ by 3, not the 2 inside.' }],
      },
      {
        title: 'Which sketch?',
        input: pick(
          ['right', 'Falling curve below y = 4, through (0, 2), crossing the x-axis right of the origin', { f: r5, view: V5, asym: { y: 4 }, label: 'y = 4', dots: [[0, 2], [ln(2) / 3, 0]] }],
          ['mirror', 'Rising curve below y = 4, through (0, 2)', { f: (x) => 4 - 2 * exp(-3 * x), view: V5, asym: { y: 4 }, label: 'y = 4', dots: [[0, 2], [-ln(2) / 3, 0]] }],
          ['above', 'Rising curve above y = 4', { f: (x) => 4 + 2 * exp(3 * x), view: V5, asym: { y: 4 }, label: 'y = 4', dots: [[0, 6]] }],
        ),
        line: 'Below $y = 4$, falling, through $(0, 2)$ and $(\\tfrac13 \\ln 2, 0)$',
        hint: '$-2e^{3x}$ is negative, and grows bigger as $x$ grows.',
        slips: [
          { value: 'mirror', key: 'mirror', msg: 'That is $y = 4 - 2e^{-3x}$. With $+3x$ the curve leaves the asymptote to the right.' },
          { value: 'above', key: 'above', msg: '$2e^{3x}$ is taken away: the curve is below $y = 4$.' },
        ],
      },
    ],
  },
  {
    id: 'r6', level: 'challenge', calc: N,
    prompt: 'Sketch $y = -\\ln(3 - x)$.',
    steps: [
      {
        title: 'The asymptote',
        sub: 'Where is the inside of the log 0?',
        input: num('3', '$x =$'),
        line: 'Asymptote $x = 3$',
        hint: 'Solve $3 - x = 0$.',
        slips: [{ value: '-3', key: 'sign', msg: '$3 - x = 0$ when $x = 3$.' }],
      },
      {
        title: 'Where it meets the $x$-axis',
        sub: 'Put $y = 0$.',
        input: num('2', '$x =$'),
        line: '$3 - x = 1$: $x = 2$',
        hint: 'The inside must be 1.',
        slips: [{ value: '4', key: 'sign', msg: '$3 - x = 1$ gives $x = 2$.' }],
      },
      {
        title: 'Where it meets the $y$-axis',
        sub: 'Exactly, with ln.',
        input: val('-ln 3', '$y =$', '-\\ln 3'),
        line: '$y = -\\ln 3$',
        hint: 'Put in $x = 0$.',
        slips: [{ value: 'ln 3', key: 'sign', msg: 'Keep the minus in front of the log.' }],
      },
      {
        key: true,
        title: 'Which sketch?',
        input: pick(
          ['right', 'Rising curve left of x = 3, through (0, −ln 3) and (2, 0)', { f: r6, view: V6, asym: { x: 3 }, label: 'x = 3', dots: [[0, -ln(3)], [2, 0]] }],
          ['plain', 'Falling curve left of x = 3, through (0, ln 3) and (2, 0)', { f: (x) => ln(3 - x), view: V6, asym: { x: 3 }, label: 'x = 3', dots: [[0, ln(3)], [2, 0]] }],
          ['right_side', 'Falling curve right of x = 3, through (4, 0)', { f: (x) => -ln(x - 3), view: V6, asym: { x: 3 }, label: 'x = 3', dots: [[4, 0]] }],
        ),
        line: 'Left of $x = 3$, rising to $+\\infty$ near $x = 3$, through $(0, -\\ln 3)$ and $(2, 0)$',
        hint: 'The log needs $3 - x > 0$. Near $x = 3$, $\\ln(3 - x)$ plunges down, so $-\\ln(3 - x)$ shoots up.',
        slips: [
          { value: 'plain', key: 'plain', step: 3, msg: 'That is $y = \\ln(3 - x)$: the minus in front turns it upside down.' },
          { value: 'right_side', key: 'side', step: 1, msg: 'The log needs $3 - x > 0$, so $x < 3$: the curve is on the left.' },
        ],
      },
    ],
  },
];

const keyed = (item) => ({
  ...item,
  steps: item.steps.map((s, i) => ({ ...s, slips: (s.slips || []).map((sl) => ({ ...sl, key: `s${i + 1}.${sl.key}` })) })),
});

export default {
  title: 'Graphs of eˣ and ln',
  items: items.map(keyed),
};
