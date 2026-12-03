// Additional Maths · Unit 2 · Straight-line form, played by the step engine
// (unit/src/stepPractice). Bowen, 3 December 2026: Cambridge IGCSE Additional Maths 0606 7.4
// ("transform given relationships, including y = axⁿ and y = Abˣ, to straight line form"),
// which Year 12 Maths 2 did not have. Six problems, each a line drawn through two marked
// points (figures.js) or two points given:
//   s1 y = Axⁿ from lg y against lg x    s2 y = Abˣ from lg y against x
//   s3 y = Ae^(kx) from ln y against x   s4 eʸ against x², back to y (practice)
//   s5 y = Axⁿ through two points   s6 y² against 1/x, then y at x = 4 (challenge)
// Levels: focus for four, practice for one, challenge for one.
//
// NOTHING GIVEN AWAY (Bowen, 30 November 2026): a step's title and sub say what to do, never
// the result; the method is in the Hint.
// CALCULATOR OR NOT: each step carries `calc`. A gradient or an intercept read from the
// points is No calculator; a constant found with 10ˣ or eˣ, to 3 significant figures, is
// Calculator (Paper 2). Every 3 s.f. answer is worked out below (`sfIn`), never typed.
// English only. New numbers; none is copied from the coursebook or a past paper.
// Check: checkStepPractice(set).
import { sfString } from '../../../src/utils/expEquations.js';
import { linePlot } from './figures.js';

const C = true;
const N = false;
const sf = (v) => sfString(v);
/** A typed answer to 3 significant figures: right within half a unit of the last figure. */
const sfIn = (v, before) => ({ type: 'number', before, answer: sf(v), tol: 0.5 * 10 ** (Math.floor(Math.log10(Math.abs(v))) - 2) });
const num = (answer, before) => ({ type: 'number', answer, before });
const choice = (answer, ...options) => ({ type: 'choice', options: options.map(([id, text]) => ({ id, text })), answer, shuffle: true });

// ---- worked out once
const s1 = { n: 0.4, c: 1.8, A: 10 ** 1.8 };
const s2 = { lgb: 0.3, b: 10 ** 0.3, c: 1.3, A: 10 ** 1.3 };
const s3 = { k: 0.5, A: Math.exp(1.5) };
const s5 = { n: Math.log10(96 / 12) / Math.log10(8 / 2), A: 12 / 2 ** 1.5 };
const s6 = { y: Math.sqrt(4 / 4 + 5) };

const items = [
  {
    id: 's1', level: 'focus',
    prompt: '$y = Ax^n$. When $\\lg y$ is plotted against $\\lg x$, the line passes through the two points shown. Find $n$ and $A$.',
    inlineSvg: linePlot({ X: 'lg x', Y: 'lg y', p: [1, 2.2], q: [3, 3], view: { x: [0, 3.8], y: [0, 3.6] } }),
    alt: 'A straight line of lg y against lg x through (1, 2.2) and (3, 3)',
    steps: [
      {
        calc: N,
        title: 'Take lg of both sides',
        input: choice('right', ['right', '$\\lg y = n\\lg x + \\lg A$'], ['sum', '$\\lg y = \\lg A + \\lg n + \\lg x$'], ['swap', '$\\lg y = A\\lg x + n$']),
        line: '$\\lg y = n\\lg x + \\lg A$: $Y = nX + c$',
        hint: 'A product becomes a sum, and the power $n$ comes down in front.',
        slips: [{ value: 'sum', key: 'sum', msg: '$\\lg x^n = n\\lg x$: the power comes down in front; it is not a log of its own.' }, { value: 'swap', key: 'swap', msg: 'The power $n$ multiplies $\\lg x$, and $A$ becomes $\\lg A$.' }],
      },
      {
        calc: N,
        title: 'The gradient',
        sub: 'Rise over run between the two points.',
        input: num(String(s1.n), '$n =$'),
        line: '$n = \\dfrac{3 - 2.2}{3 - 1} = 0.4$',
        hint: 'The gradient of the line is the power $n$.',
        slips: [{ value: '2.5', key: 'flip', msg: 'Upside down: the change in $\\lg y$ goes on top.' }],
      },
      {
        calc: N,
        title: 'The intercept',
        sub: 'Where the line meets the vertical axis.',
        input: num(String(s1.c), '$\\lg A =$'),
        line: '$2.2 = 0.4 \\times 1 + c$, so $\\lg A = 1.8$',
        hint: 'Put one point and the gradient into $Y = nX + c$.',
        slips: [{ value: '2.2', key: 'point', msg: 'That is the height at $\\lg x = 1$. The intercept is at $\\lg x = 0$.' }],
      },
      {
        key: true,
        calc: C,
        title: 'Find A',
        sub: 'To 3 significant figures.',
        input: sfIn(s1.A, '$A =$'),
        line: `$A = 10^{1.8} = ${sf(s1.A)}$`,
        hint: '$\\lg A = c$ means $A = 10^c$.',
        slips: [{ value: sf(Math.exp(1.8)), key: 'e', msg: 'That is $e^{1.8}$. lg is base 10: $A = 10^{1.8}$.' }, { value: '1.8', key: 'lg', msg: 'That is $\\lg A$. Undo the lg.' }],
      },
    ],
  },
  {
    id: 's2', level: 'focus',
    prompt: '$y = Ab^x$. When $\\lg y$ is plotted against $x$, the line passes through the two points shown. Find $b$ and $A$.',
    inlineSvg: linePlot({ X: 'x', Y: 'lg y', p: [2, 1.9], q: [6, 3.1], view: { x: [0, 7.4], y: [0, 3.6] } }),
    alt: 'A straight line of lg y against x through (2, 1.9) and (6, 3.1)',
    steps: [
      {
        calc: N,
        title: 'Take lg of both sides',
        input: choice('right', ['right', '$\\lg y = x\\lg b + \\lg A$'], ['power', '$\\lg y = b\\lg x + \\lg A$'], ['swap', '$\\lg y = \\lg b + x\\lg A$']),
        line: '$\\lg y = (\\lg b)x + \\lg A$: $Y = mX + c$ with $X = x$',
        hint: 'The power here is $x$: it comes down in front of $\\lg b$.',
        slips: [{ value: 'power', key: 'power', msg: 'In $b^x$ the power is $x$, so $\\lg b^x = x\\lg b$.' }, { value: 'swap', key: 'swap', msg: 'The power $x$ belongs to $b$, not to $A$.' }],
      },
      {
        calc: N,
        title: 'The gradient',
        sub: 'Rise over run between the two points.',
        input: num(String(s2.lgb), '$\\lg b =$'),
        line: '$\\lg b = \\dfrac{3.1 - 1.9}{6 - 2} = 0.3$',
        hint: 'The gradient is $\\lg b$.',
        slips: [{ value: '0.6', key: 'run', msg: 'The run is $6 - 2 = 4$.' }],
      },
      {
        calc: C,
        title: 'Find b',
        sub: 'To 3 significant figures.',
        input: sfIn(s2.b, '$b =$'),
        line: `$b = 10^{0.3} = ${sf(s2.b)}$`,
        hint: '$\\lg b = m$ means $b = 10^m$.',
        slips: [{ value: sf(Math.exp(0.3)), key: 'e', msg: 'That is $e^{0.3}$. lg is base 10.' }],
      },
      {
        calc: N,
        title: 'The intercept',
        sub: 'Where the line meets the vertical axis.',
        input: num(String(s2.c), '$\\lg A =$'),
        line: '$1.9 = 0.3 \\times 2 + c$, so $\\lg A = 1.3$',
        hint: 'Put one point and the gradient into $Y = mX + c$.',
        slips: [{ value: '1.9', key: 'point', msg: 'That is the height at $x = 2$. The intercept is at $x = 0$.' }],
      },
      {
        key: true,
        calc: C,
        title: 'Find A',
        sub: 'To 3 significant figures.',
        input: sfIn(s2.A, '$A =$'),
        line: `$A = 10^{1.3} = ${sf(s2.A)}$`,
        hint: 'Undo the lg: $A = 10^c$.',
        slips: [{ value: '1.3', key: 'lg', msg: 'That is $\\lg A$. Undo the lg.' }],
      },
    ],
  },
  {
    id: 's3', level: 'focus',
    prompt: '$y = Ae^{kx}$. When $\\ln y$ is plotted against $x$, the line passes through the two points shown. Find $k$ and $A$.',
    inlineSvg: linePlot({ X: 'x', Y: 'ln y', p: [0, 1.5], q: [4, 3.5], view: { x: [0, 5], y: [0, 4.2] } }),
    alt: 'A straight line of ln y against x through (0, 1.5) and (4, 3.5)',
    steps: [
      {
        calc: N,
        title: 'Take ln of both sides',
        input: choice('right', ['right', '$\\ln y = kx + \\ln A$'], ['sum', '$\\ln y = \\ln A + \\ln k + x$'], ['times', '$\\ln y = Akx$']),
        line: '$\\ln y = kx + \\ln A$',
        hint: '$\\ln e^{kx} = kx$, and a product becomes a sum.',
        slips: [{ value: 'sum', key: 'sum', msg: '$\\ln e^{kx} = kx$: ln undoes the power of $e$.' }, { value: 'times', key: 'times', msg: 'A product becomes a SUM of logs: $\\ln A + \\ln e^{kx}$.' }],
      },
      {
        calc: N,
        title: 'The gradient',
        sub: 'Rise over run between the two points.',
        input: num(String(s3.k), '$k =$'),
        line: '$k = \\dfrac{3.5 - 1.5}{4 - 0} = 0.5$',
        hint: 'The gradient is $k$.',
        slips: [{ value: '2', key: 'flip', msg: 'Upside down: the change in $\\ln y$ goes on top.' }],
      },
      {
        key: true,
        calc: C,
        title: 'Find A',
        sub: 'To 3 significant figures.',
        input: sfIn(s3.A, '$A =$'),
        line: `$\\ln A = 1.5$, so $A = e^{1.5} = ${sf(s3.A)}$`,
        hint: 'The intercept is $\\ln A$. Undo the ln with $e$.',
        slips: [{ value: sf(10 ** 1.5), key: 'ten', msg: 'That is $10^{1.5}$. ln is base $e$: $A = e^{1.5}$.' }, { value: '1.5', key: 'ln', msg: 'That is $\\ln A$. Undo the ln.' }],
      },
    ],
  },
  {
    id: 's4', level: 'practice',
    prompt: 'When $e^y$ is plotted against $x^2$, the line passes through the two points shown. Find $y$ in terms of $x$.',
    inlineSvg: linePlot({ X: 'x²', Y: 'eʸ', p: [1, 5], q: [4, 11], view: { x: [0, 5], y: [0, 13] } }),
    alt: 'A straight line of e to the y against x squared through (1, 5) and (4, 11)',
    steps: [
      {
        calc: N,
        title: 'The gradient',
        input: num('2', 'gradient $=$'),
        line: 'gradient $= \\dfrac{11 - 5}{4 - 1} = 2$',
        hint: 'Rise over run between the two points.',
        slips: [{ value: '0.5', key: 'flip', msg: 'Upside down: the change in $e^y$ goes on top.' }],
      },
      {
        calc: N,
        title: 'The intercept',
        input: num('3', 'intercept $=$'),
        line: '$5 = 2 \\times 1 + c$, so $c = 3$',
        hint: 'Put one point and the gradient into $Y = mX + c$.',
        slips: [{ value: '5', key: 'point', msg: 'That is the height at $x^2 = 1$. The intercept is at $x^2 = 0$.' }],
      },
      {
        key: true,
        calc: N,
        title: 'y in terms of x',
        sub: 'Write the line with $e^y$ and $x^2$, then undo the $e$.',
        input: choice('right', ['right', '$y = \\ln(2x^2 + 3)$'], ['noLn', '$y = 2x^2 + 3$'], ['part', '$y = \\ln 2x^2 + 3$'], ['split', '$y = 2\\ln x^2 + 3$']),
        line: '$e^y = 2x^2 + 3$, so $y = \\ln(2x^2 + 3)$',
        hint: 'The line is $Y = 2X + 3$ with $Y = e^y$ and $X = x^2$. Take ln of the whole right side.',
        slips: [
          { value: 'noLn', key: 'noLn', msg: 'That is $e^y$. Take ln of both sides to get $y$.' },
          { value: 'part', key: 'part', msg: 'Take ln of the WHOLE right side: $\\ln(2x^2 + 3)$.' },
          { value: 'split', key: 'split', msg: 'The ln of a sum does not split up: $\\ln(2x^2 + 3)$.' },
        ],
      },
    ],
  },
  {
    id: 's5', level: 'focus',
    prompt: 'The curve $y = Ax^n$ passes through $(2, 12)$ and $(8, 96)$. Find $n$ and $A$.',
    steps: [
      {
        key: true,
        calc: C,
        title: 'Find n',
        sub: 'Take lg, then the gradient between the two points.',
        input: sfIn(s5.n, '$n =$'),
        line: `$n = \\dfrac{\\lg 96 - \\lg 12}{\\lg 8 - \\lg 2} = \\dfrac{\\lg 8}{\\lg 4} = ${sf(s5.n)}$`,
        hint: '$\\lg y = n\\lg x + \\lg A$: the points become $(\\lg 2, \\lg 12)$ and $(\\lg 8, \\lg 96)$.',
        slips: [{ value: sf(84 / 6), key: 'plain', msg: 'That is the gradient of $y$ against $x$. Use the lg of each number.' }],
      },
      {
        calc: C,
        title: 'Find A',
        sub: 'To 3 significant figures.',
        input: sfIn(s5.A, '$A =$'),
        line: `$12 = A \\times 2^{1.5}$, so $A = ${sf(s5.A)}$`,
        hint: 'Put one point and $n$ into $y = Ax^n$.',
        slips: [{ value: sf(12 / 3), key: 'times', msg: '$2^{1.5}$ is a power, not $2 \\times 1.5$.' }],
      },
    ],
  },
  {
    id: 's6', level: 'challenge',
    prompt: 'When $y^2$ is plotted against $\\dfrac{1}{x}$, the line passes through the two points shown. Find $y$ when $x = 4$, given $y > 0$.',
    inlineSvg: linePlot({ X: '1/x', Y: 'y²', p: [0.5, 7], q: [2, 13], view: { x: [0, 2.6], y: [0, 15] } }),
    alt: 'A straight line of y squared against 1 over x through (0.5, 7) and (2, 13)',
    steps: [
      {
        calc: N,
        title: 'The gradient',
        input: num('4', 'gradient $=$'),
        line: 'gradient $= \\dfrac{13 - 7}{2 - 0.5} = 4$',
        hint: 'Rise over run between the two points.',
        slips: [{ value: '0.25', key: 'flip', msg: 'Upside down: the change in $y^2$ goes on top.' }],
      },
      {
        calc: N,
        title: 'The intercept',
        input: num('5', 'intercept $=$'),
        line: '$7 = 4 \\times 0.5 + c$, so $c = 5$: $y^2 = \\dfrac{4}{x} + 5$',
        hint: 'Put one point and the gradient into $Y = mX + c$.',
        slips: [{ value: '7', key: 'point', msg: 'That is the height at $\\tfrac1x = 0.5$. The intercept is at $\\tfrac1x = 0$.' }],
      },
      {
        key: true,
        calc: C,
        title: 'Find y',
        sub: 'To 3 significant figures.',
        input: sfIn(s6.y, '$y =$'),
        line: `$y^2 = \\tfrac44 + 5 = 6$, so $y = \\sqrt6 = ${sf(s6.y)}$`,
        hint: 'The line is $y^2 = 4 \\times \\tfrac1x + 5$. Put in $\\tfrac1x = \\tfrac14$, then take the square root.',
        slips: [
          { value: sf(6), key: 'square', msg: 'That is $y^2$. Take the square root.' },
          { value: sf(Math.sqrt(4 * 4 + 5)), key: 'x', step: 2, msg: 'The line is against $\\tfrac1x$: put in $\\tfrac14$, not 4.' },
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
  title: 'Straight-line form',
  items: items.map(keyed),
};
