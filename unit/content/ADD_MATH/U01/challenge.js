// Additional Maths · Unit 1 · Exam challenge, played by the step engine (unit/src/stepPractice).
// Year 12 Maths 1's Challenge problems (unit/content/Y12_MATH/U01/challenge.js) in English.
// Eight short problems, each in two or three steps: logs in terms of p and q (typed with
// letters), a log equation with x in the base, a log of a log, given lg x, given log_a b, a
// power of a log, a function value, and where a law holds. New numbers; none is copied
// from a past paper.
//
// Answers that follow from a given log come from one rule, written once (`given` below):
// with log_a b = k, log_{a^p b^q}(a^m b^n) = (m + nk) / (p + qk). The rest are short
// enough to check by eye; each step's hint shows the move.
// NOTHING GIVEN AWAY (Bowen, 30 November 2026): a step's sub says what to do, never the
// result; facts and moves are in the Hint. CALCULATOR OR NOT: No calculator throughout
// (Paper 1). Levels: focus for five, practice for two, challenge for one. English only.
// Check: checkStepPractice(set).
import { rat, rAdd, rMul, rDiv, ratText } from '../../../src/utils/logs.js';

/** log_{a^p b^q}(a^m b^n) given log_a b = k, as text ("1/2"). p, m may be fractions [n, d]. */
const given = (k, [p, q], [m, n]) => {
  const r = (v) => (Array.isArray(v) ? rat(v[0], v[1]) : rat(v, 1));
  const K = r(k);
  return ratText(rDiv(rAdd(r(m), rMul(r(n), K)), rAdd(r(p), rMul(r(q), K)))).replace('−', '-');
};

const opt = (id, text) => ({ id, text });
const PQ = { type: 'formula', letters: ['p', 'q'] };

const items = [
  {
    calc: false, id: 'c1', level: 'focus',
    prompt: '$\\log_a 2 = p$ and $\\log_a 3 = q$. Write each in terms of $p$ and $q$.',
    steps: [
      {
        title: '$\\log_a 72$',
        sub: 'Write 72 with 2s and 3s.',
        input: { ...PQ, before: '$\\log_a 72 =$', answer: '3p + 2q', show: '3p + 2q' },
        line: '$\\log_a 72 = \\log_a(2^3 \\times 3^2) = 3p + 2q$',
        hint: '$72 = 2^3 \\times 3^2$',
        slips: [{ value: '6pq', key: 'times', msg: 'Logs of a product ADD: $3\\log_a 2 + 2\\log_a 3$.' }],
      },
      {
        key: true,
        title: '$\\log_a \\dfrac{\\sqrt{6}}{4}$',
        sub: 'A root is a power of one half.',
        input: { ...PQ, before: '$\\log_a \\dfrac{\\sqrt{6}}{4} =$', answer: '(q - 3p)/2', show: '(q - 3p)/2' },
        line: '$\\tfrac{1}{2}(p + q) - 2p = \\dfrac{q - 3p}{2}$',
        hint: '$\\sqrt{6} = (2 \\times 3)^{1/2}$ and $4 = 2^2$',
        slips: [{ value: '(p + q)/2 + 2p', key: 'minus', msg: 'The 4 is underneath: subtract $\\log_a 4 = 2p$.' }],
      },
      {
        title: '$\\log_a \\dfrac{a^2}{9}$',
        sub: 'What is $\\log_a a$?',
        input: { ...PQ, before: '$\\log_a \\dfrac{a^2}{9} =$', answer: '2 - 2q', show: '2 - 2q' },
        line: '$2\\log_a a - 2\\log_a 3 = 2 - 2q$',
        hint: '$\\log_a a = 1$, so $\\log_a a^2 = 2$. And $9 = 3^2$.',
        slips: [{ value: '2 + 2q', key: 'sign', msg: 'The 9 is underneath: subtract.' }],
      },
    ],
  },
  {
    calc: false, id: 'c2', level: 'focus',
    prompt: 'Solve $\\log_x 81 = 4$.',
    steps: [
      {
        title: 'Exponential form',
        sub: 'The base is $x$ and the power is 4.',
        input: { type: 'choice', options: [opt('right', '$x^4 = 81$'), opt('swap', '$4^x = 81$'), opt('num', '$81^4 = x$')], answer: 'right', shuffle: true },
        line: '$x^4 = 81$',
        hint: '$\\log_a y = n$ means $a^n = y$.',
        slips: [{ value: 'swap', key: 'swap', msg: 'In $\\log_x 81$ the base is $x$.' }, { value: 'num', key: 'num', msg: 'The power stands alone in log form: it is 4.' }],
      },
      {
        key: true,
        title: 'Which solutions?',
        sub: 'Solve, then check each value as a base.',
        input: { type: 'choice', options: [opt('pos', '$x = 3$ only'), opt('both', '$x = 3$ or $x = -3$'), opt('neg', '$x = -3$ only')], answer: 'pos', shuffle: true },
        line: '$x = 3$ (a base is positive)',
        hint: 'What does a base need?',
        slips: [{ value: 'both', key: 'both', msg: 'A base must be positive: $-3$ cannot be a base.' }, { value: 'neg', key: 'neg', msg: 'A negative base has no logs.' }],
      },
    ],
  },
  {
    calc: false, id: 'c3', level: 'focus',
    prompt: 'Solve $\\log_2(\\log_3 x) = 1$.',
    steps: [
      {
        title: 'The outer log first',
        sub: 'Undo the outer log.',
        input: { type: 'number', before: '$\\log_3 x =$', answer: '2' },
        line: '$\\log_3 x = 2^1 = 2$',
        hint: '$\\log_2 y = 1$ means $y = 2^1$.',
        slips: [{ value: '1', key: 'same', msg: 'The 1 is the power of 2: what is inside is $2^1$.' }],
      },
      {
        key: true,
        title: 'Then the inner log',
        sub: 'Undo the inner log.',
        input: { type: 'number', before: '$x =$', answer: '9' },
        line: '$x = 3^2 = 9$',
        hint: '$\\log_3 x = 2$ means $x = 3^2$.',
        slips: [{ value: '8', key: 'base2', msg: 'That is $2^3$. Here the base is 3: $3^2$.' }, { value: '6', key: 'times', msg: 'That is $3 \\times 2$. Raise 3 to the power 2.' }],
      },
    ],
  },
  {
    calc: false, id: 'c4', level: 'practice',
    prompt: '$\\lg x = 0.7$. Find each value.',
    steps: [
      {
        key: true,
        title: '$\\lg(100x)$',
        sub: 'Split the product.',
        input: { type: 'number', before: '$\\lg(100x) =$', answer: '2.7' },
        line: '$\\lg 100 + \\lg x = 2 + 0.7 = 2.7$',
        hint: 'A product: add the logs. $\\lg 100 = 2$.',
        slips: [{ value: '70', key: 'times', msg: '$\\lg(100x)$ is $\\lg 100 + \\lg x$, not $100 \\lg x$.' }],
      },
      {
        title: '$\\lg \\sqrt{x}$',
        sub: 'A root is a power of one half.',
        input: { type: 'number', before: '$\\lg \\sqrt{x} =$', answer: '0.35' },
        line: '$\\tfrac{1}{2}\\lg x = 0.35$',
        hint: '$\\lg x^{1/2} = \\tfrac{1}{2}\\lg x$',
        slips: [{ value: '0.837', key: 'root', msg: 'That is $\\sqrt{0.7}$. Halve the log instead.' }],
      },
      {
        title: '$\\lg \\dfrac{1}{x^2}$',
        sub: 'Write it as a power of $x$ first.',
        input: { type: 'number', before: '$\\lg \\dfrac{1}{x^2} =$', answer: '-1.4' },
        line: '$-2\\lg x = -1.4$',
        hint: '$\\dfrac{1}{x^2} = x^{-2}$. The power comes down in front.',
        slips: [{ value: '1.4', key: 'sign', step: 2, msg: 'Check the sign: $\\dfrac{1}{x^2}$ is a negative power.' }],
      },
    ],
  },
  {
    calc: false, id: 'c5', level: 'practice',
    prompt: '$\\log_a b = 4$. Find each value.',
    steps: [
      {
        title: '$\\log_b a^2$',
        sub: 'Write $a$ as a power of $b$ first.',
        input: { type: 'number', before: '$\\log_b a^2 =$', answer: given(4, [0, 1], [2, 0]) },
        line: `$a^2 = b^{1/2}$, so $\\log_b a^2 = ${given(4, [0, 1], [2, 0]).replace('1/2', '\\tfrac{1}{2}')}$`,
        hint: '$b = a^4$, so $a = b^{1/4}$. Then write $a^2$ as a power of $b$.',
        slips: [{ value: '8', key: 'times', msg: 'That is $\\log_a b^2$. Here the base is $b$.' }],
      },
      {
        title: '$\\log_{\\sqrt{a}} b$',
        sub: 'A root is a power of one half.',
        input: { type: 'number', before: '$\\log_{\\sqrt{a}} b =$', answer: given(4, [[1, 2], 0], [0, 1]) },
        line: `$b = a^4 = (a^{1/2})^8$, so $\\log_{\\sqrt{a}} b = ${given(4, [[1, 2], 0], [0, 1])}$`,
        hint: '$a^4 = (a^{1/2})^{?}$',
        slips: [{ value: '2', key: 'half', step: 1, msg: 'A smaller base needs a BIGGER power: $(a^{1/2})^2 = a$, not $a^4$.' }],
      },
    ],
  },
  {
    calc: false, id: 'c6', level: 'focus',
    prompt: 'Find the exact value of $3^{2\\log_3 5 - 1}$.',
    steps: [
      {
        title: 'The power law first',
        sub: 'The number in front goes inside as a power.',
        input: { type: 'number', before: '$2\\log_3 5 = \\log_3$', answer: '25' },
        line: '$3^{\\log_3 25 - 1}$',
        hint: '$5^2$',
        slips: [{ value: '10', key: 'times', msg: 'The 2 is a power: $5^2$.' }],
      },
      {
        key: true,
        title: 'Split the power',
        sub: 'Split the power, then undo the log.',
        input: { type: 'number', before: '$3^{\\log_3 25 - 1} =$', answer: '25/3' },
        line: '$= \\dfrac{25}{3}$',
        hint: '$3^{m - 1} = 3^m \\div 3$. A power and a log of the same base undo each other.',
        slips: [{ value: '24', key: 'minus', msg: 'The $-1$ is in the power: divide by $3^1$, do not take 1 away.' }],
      },
    ],
  },
  {
    calc: false, id: 'c7', level: 'challenge',
    prompt: '$f(x) = \\ln(x^2 - 4x)$. Find $f(5) - f(-1)$.',
    steps: [
      {
        title: '$f(5)$',
        sub: 'Put 5 into the inside.',
        input: { type: 'number', before: '$f(5) = \\ln$', answer: '5' },
        line: '$f(5) = \\ln(25 - 20) = \\ln 5$',
        hint: '$5^2 - 4 \\times 5$',
        slips: [{ value: '45', key: 'plus', msg: 'It is $25 - 20$.' }],
      },
      {
        title: '$f(-1)$',
        sub: 'Careful with the signs.',
        input: { type: 'number', before: '$f(-1) = \\ln$', answer: '5' },
        line: '$f(-1) = \\ln(1 + 4) = \\ln 5$',
        hint: '$(-1)^2 = 1$ and $-4 \\times (-1) = 4$',
        slips: [{ value: '-3', key: 'sign', msg: '$-4 \\times (-1) = +4$, so the inside is $1 + 4$.' }],
      },
      {
        title: 'Subtract',
        sub: 'Both are the same log.',
        input: { type: 'number', before: '$f(5) - f(-1) =$', answer: '0' },
        line: '$\\ln 5 - \\ln 5 = 0$',
        hint: '$\\ln 5 - \\ln 5$',
        slips: [{ value: '1', key: 'divided', step: 2, msg: 'That is $\\ln 5 \\div \\ln 5$. Work out $f(-1)$ again, then subtract.' }],
      },
    ],
  },
  {
    calc: false, id: 'c8', level: 'focus',
    prompt: 'For which $x$ is $\\lg(x - 2) + \\lg(x - 5) = \\lg(x^2 - 7x + 10)$ true?',
    steps: [
      {
        title: 'Factorise the right side',
        sub: 'Which two numbers multiply to 10 and add to $-7$?',
        input: { type: 'choice', options: [opt('f', '$(x - 2)(x - 5)$'), opt('w', '$(x + 2)(x + 5)$')], answer: 'f', shuffle: true },
        line: '$x^2 - 7x + 10 = (x - 2)(x - 5)$',
        hint: 'Try $x = 2$: is the right side 0?',
        slips: [{ value: 'w', key: 'signs', msg: 'That gives $+7x$. The signs are the wrong way.' }],
      },
      {
        key: true,
        title: 'Where both sides exist',
        sub: 'The left side needs each log.',
        input: { type: 'choice', options: [opt('right', '$x > 5$'), opt('right2', '$x < 2$ or $x > 5$'), opt('all', 'Every $x$')], answer: 'right', shuffle: true },
        line: '$x > 5$',
        hint: '$x - 2 > 0$ and $x - 5 > 0$',
        slips: [
          { value: 'right2', key: 'rhs', msg: 'That is where the right side exists. At $x = 0$ the left side does not.' },
          { value: 'all', key: 'all', msg: 'At $x = 3$ the inside of $\\lg(x - 5)$ is negative.' },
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
  title: 'Exam challenge',
  items: items.map(keyed),
};
