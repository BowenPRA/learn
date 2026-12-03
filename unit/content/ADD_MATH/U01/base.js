// Additional Maths · Unit 1 · Change of base and log quadratics, played by the step engine
// (unit/src/stepPractice). Bowen, 3 December 2026: the Cambridge IGCSE Additional Maths
// (0606 6.2) parts Year 12 Maths 1 did not have. Eight problems:
//   b1 log₃7 × log₇81 (one log changes base and the other cancels)
//   b2 log₄x + log₂x = 6 (one base)
//   b3 1/log₄12 + 1/log₃12 (swap the base and the number, then add)
//   b4 log₂x − 6 log_x 2 = 1 (two bases: a quadratic in y = log₂x)
//   b5 (lg x)² − 5 lg x + 6 = 0, b6 2(log₅x)² + log₅x − 1 = 0 (a quadratic in a log)
//   b7 log₉x = log₃(x − 6) (one base, a quadratic in x, one root rejected)
//   b8 log_x 8 + log₂x = 7/2 (two bases, a fraction root)
// Levels: focus for five, practice for two, challenge for one.
//
// NOTHING GIVEN AWAY (Bowen, 30 November 2026): a step's title and sub say what to do, never
// the result; the method is in the Hint. Values are TYPED (input type 'calc', any equal form,
// either order) and checked by utils/calcExpr.js.
// CALCULATOR OR NOT: No calculator throughout (Paper 1): every answer is exact.
// English only. New numbers; none is copied from the coursebook or a past paper.
// Check: checkStepPractice(set).

const N = false;
const opt = (id, text) => ({ id, text });
const choice = (answer, ...options) => ({ type: 'choice', options: options.map(([id, text]) => opt(id, text)), answer, shuffle: true });
const num = (answer, before) => ({ type: 'number', answer, before });
/** Values in any order: "8, 1/4". */
const list = (answer, before, show) => ({ type: 'calc', kind: 'list', answer, before, ...(show ? { show } : {}) });

const items = [
  {
    id: 'b1', level: 'focus', calc: N,
    prompt: 'Find the exact value of $\\log_3 7 \\times \\log_7 81$.',
    steps: [
      {
        title: 'Change $\\log_7 81$ to base 3',
        input: choice('right', ['right', '$\\dfrac{\\log_3 81}{\\log_3 7}$'], ['flip', '$\\dfrac{\\log_3 7}{\\log_3 81}$'], ['minus', '$\\log_3 81 - \\log_3 7$']),
        line: '$\\log_7 81 = \\dfrac{\\log_3 81}{\\log_3 7}$',
        hint: 'The new base goes in both logs. The old base goes underneath.',
        slips: [
          { value: 'flip', key: 'flip', msg: 'Upside down: the old base, 7, goes underneath.' },
          { value: 'minus', key: 'minus', msg: 'That is the division law, $\\log_3 \\tfrac{81}{7}$. Change of base divides two logs.' },
        ],
      },
      {
        key: true,
        title: 'Multiply',
        sub: 'Something cancels.',
        input: num('4', '$\\log_3 7 \\times \\log_7 81 =$'),
        line: '$\\log_3 7 \\times \\dfrac{\\log_3 81}{\\log_3 7} = \\log_3 81 = 4$',
        hint: 'What is left once $\\log_3 7$ cancels? Then $81 = 3^{?}$',
        slips: [{ value: '81', key: 'inside', msg: 'That is the number inside the log. Its log to base 3 is the power of 3.' }],
      },
    ],
  },
  {
    id: 'b2', level: 'focus', calc: N,
    prompt: 'Solve $\\log_4 x + \\log_2 x = 6$.',
    steps: [
      {
        title: 'Write $\\log_4 x$ in base 2',
        input: choice('half', ['half', '$\\tfrac{1}{2}\\log_2 x$'], ['double', '$2\\log_2 x$'], ['minus', '$\\log_2 x - 2$']),
        line: '$\\log_4 x = \\dfrac{\\log_2 x}{\\log_2 4} = \\tfrac{1}{2}\\log_2 x$',
        hint: 'Change of base: divide by $\\log_2 4$.',
        slips: [
          { value: 'double', key: 'double', msg: 'Divide by $\\log_2 4 = 2$, do not multiply.' },
          { value: 'minus', key: 'minus', msg: 'Change of base divides by $\\log_2 4$; it does not take it away.' },
        ],
      },
      {
        title: 'Collect the logs',
        sub: 'Add them, then divide.',
        input: num('4', '$\\log_2 x =$'),
        line: '$\\tfrac{3}{2}\\log_2 x = 6$, so $\\log_2 x = 4$',
        hint: 'Half a log plus a whole log is one and a half logs.',
        slips: [{ value: '9', key: 'times', msg: 'Divide 6 by $\\tfrac32$, do not multiply.' }, { value: '3', key: 'half', msg: 'There are one and a half logs, not two.' }],
      },
      {
        key: true,
        title: 'Find x',
        input: num('16', '$x =$'),
        line: '$x = 2^4 = 16$',
        hint: '$\\log_2 x = n$ means $x = 2^n$.',
        slips: [{ value: '8', key: 'times', msg: 'That is $2 \\times 4$. Raise 2 to the power 4.' }],
      },
    ],
  },
  {
    id: 'b3', level: 'focus', calc: N,
    prompt: 'Find the exact value of $\\dfrac{1}{\\log_4 12} + \\dfrac{1}{\\log_3 12}$.',
    steps: [
      {
        title: 'The first fraction as one log',
        input: choice('swap', ['swap', '$\\log_{12} 4$'], ['inside', '$\\log_4 \\tfrac{1}{12}$'], ['minus', '$-\\log_4 12$']),
        line: '$\\dfrac{1}{\\log_4 12} = \\log_{12} 4$',
        hint: 'One over a log swaps the base and the number.',
        slips: [
          { value: 'inside', key: 'inside', msg: 'One over a log is not the log of one over the number. Swap the base and the number.' },
          { value: 'minus', key: 'minus', msg: 'That is $\\log_4 \\tfrac{1}{12}$. One over a log swaps the base and the number.' },
        ],
      },
      {
        title: 'Add the two logs',
        sub: 'Do the same to the second fraction first.',
        input: choice('right', ['right', '$\\log_{12} 12$'], ['add', '$\\log_{12} 7$'], ['base', '$\\log_{24} 12$']),
        line: '$\\log_{12} 4 + \\log_{12} 3 = \\log_{12} 12$',
        hint: 'The same base now: adding logs multiplies the numbers.',
        slips: [
          { value: 'add', key: 'add', msg: 'Adding logs MULTIPLIES the numbers inside: $4 \\times 3$.' },
          { value: 'base', key: 'base', msg: 'The base stays 12. The numbers inside multiply.' },
        ],
      },
      {
        key: true,
        title: 'Its value',
        input: num('1', '$\\dfrac{1}{\\log_4 12} + \\dfrac{1}{\\log_3 12} =$'),
        line: '$\\log_{12} 12 = 1$',
        hint: '$\\log_a a = ?$',
        slips: [{ value: '12', key: 'inside', msg: 'A log is a power: $12^{?} = 12$.' }, { value: '0', key: 'zero', msg: '$\\log_a 1 = 0$, but here the number is the base itself.' }],
      },
    ],
  },
  {
    id: 'b4', level: 'focus', calc: N,
    prompt: 'Solve $\\log_2 x - 6\\log_x 2 = 1$.',
    steps: [
      {
        title: 'Let $y = \\log_2 x$',
        sub: 'Write $\\log_x 2$ in terms of $y$.',
        input: choice('flip', ['flip', '$\\dfrac{1}{y}$'], ['neg', '$-y$'], ['half', '$\\dfrac{y}{2}$']),
        line: '$\\log_x 2 = \\dfrac{1}{\\log_2 x} = \\dfrac{1}{y}$',
        hint: 'Swap the base and the number: $\\log_a b = \\dfrac{1}{\\log_b a}$.',
        slips: [{ value: 'neg', key: 'neg', msg: 'Swapping the base and the number gives one over the log, not minus it.' }, { value: 'half', key: 'half', msg: 'Swap the base and the number: one over the log.' }],
      },
      {
        title: 'The quadratic in y',
        sub: 'Multiply every term by $y$.',
        input: choice('right', ['right', '$y^2 - y - 6 = 0$'], ['swap', '$y^2 - 6y - 1 = 0$'], ['sign', '$y^2 + y - 6 = 0$']),
        line: '$y - \\dfrac{6}{y} = 1$, so $y^2 - y - 6 = 0$',
        hint: '$y \\times y = y^2$, $\\dfrac{6}{y} \\times y = 6$, $1 \\times y = y$.',
        slips: [{ value: 'swap', key: 'swap', msg: 'The 6 is the one divided by $y$: times $y$ it becomes the number 6.' }, { value: 'sign', key: 'sign', msg: 'The $y$ on the right crosses over as $-y$.' }],
      },
      {
        title: 'Solve for y',
        sub: 'Two answers: type both.',
        input: list('3, -2', '$y =$'),
        line: '$(y - 3)(y + 2) = 0$',
        hint: 'Two numbers that multiply to $-6$ and add to $-1$.',
        slips: [{ value: '-3, 2', key: 'signs', msg: 'The bracket $(y - 3)$ is 0 when $y = 3$.' }],
      },
      {
        key: true,
        title: 'Back to x',
        sub: 'Two answers: type both.',
        input: list('8, 1/4', '$x =$', '8,\\ \\tfrac{1}{4}'),
        line: '$x = 2^3 = 8$ or $x = 2^{-2} = \\tfrac{1}{4}$',
        hint: 'x is 2 to the power y. A negative power is one over.',
        slips: [
          { value: '8', key: 'one', msg: 'The other value of $y$ gives an $x$ too: a negative power is fine.' },
          { value: '3, -2', key: 'y', msg: 'Those are the values of $y = \\log_2 x$. Now find x.' },
          { value: '8, -4', key: 'neg', msg: 'A negative power is one over: $2^{-2} = \\tfrac14$.' },
        ],
      },
    ],
  },
  {
    id: 'b5', level: 'focus', calc: N,
    prompt: 'Solve $(\\lg x)^2 - 5\\lg x + 6 = 0$.',
    steps: [
      {
        title: 'Let $y = \\lg x$',
        sub: 'Solve the quadratic in $y$. Two answers: type both.',
        input: list('2, 3', '$y =$'),
        line: '$(y - 2)(y - 3) = 0$',
        hint: 'Two numbers that multiply to 6 and add to $-5$.',
        slips: [{ value: '-2, -3', key: 'signs', msg: 'The bracket $(y - 2)$ is 0 when $y = 2$.' }],
      },
      {
        key: true,
        title: 'Back to x',
        sub: 'Two answers: type both.',
        input: list('100, 1000', '$x =$'),
        line: '$x = 10^2 = 100$ or $x = 10^3 = 1000$',
        hint: '$\\lg x = n$ means $x = 10^n$.',
        slips: [{ value: '20, 30', key: 'times', msg: 'x is 10 to the power y, not 10 times y.' }, { value: '2, 3', key: 'y', msg: 'Those are the values of $\\lg x$. Now find x.' }],
      },
    ],
  },
  {
    id: 'b6', level: 'practice', calc: N,
    prompt: 'Solve $2(\\log_5 x)^2 + \\log_5 x - 1 = 0$.',
    steps: [
      {
        title: 'Solve for $\\log_5 x$',
        sub: 'A quadratic in $\\log_5 x$. Two answers: type both.',
        input: list('1/2, -1', '$\\log_5 x =$', '\\tfrac{1}{2},\\ -1'),
        line: '$(2\\log_5 x - 1)(\\log_5 x + 1) = 0$',
        hint: 'Let $y = \\log_5 x$ and factorise $2y^2 + y - 1$.',
        slips: [{ value: '-1/2, 1', key: 'signs', msg: 'Check the signs: $2y - 1 = 0$ gives $y = \\tfrac12$.' }],
      },
      {
        title: 'Back to x',
        sub: 'Two answers: type both, exactly.',
        input: list('sqrt(5), 1/5', '$x =$', '\\sqrt{5},\\ \\tfrac{1}{5}'),
        line: '$x = 5^{1/2} = \\sqrt5$ or $x = 5^{-1} = \\tfrac{1}{5}$',
        hint: 'x is 5 to the power of each value. A power of one half is a square root.',
        slips: [{ value: '5/2, -5', key: 'times', msg: 'x is 5 to the power, not 5 times it.' }, { value: 'sqrt(5)', key: 'one', msg: 'The negative value gives an $x$ too: $5^{-1}$.' }],
      },
    ],
  },
  {
    id: 'b7', level: 'practice', calc: N,
    prompt: 'Solve $\\log_9 x = \\log_3(x - 6)$.',
    steps: [
      {
        title: 'Write $\\log_9 x$ in base 3',
        input: choice('half', ['half', '$\\tfrac{1}{2}\\log_3 x$'], ['double', '$2\\log_3 x$'], ['inside', '$\\log_3 \\tfrac{x}{2}$']),
        line: '$\\log_9 x = \\dfrac{\\log_3 x}{\\log_3 9} = \\tfrac{1}{2}\\log_3 x$',
        hint: 'Change of base: divide by $\\log_3 9$.',
        slips: [{ value: 'double', key: 'double', msg: 'Divide by $\\log_3 9 = 2$, do not multiply.' }, { value: 'inside', key: 'inside', msg: 'The half multiplies the log; it does not halve the number inside.' }],
      },
      {
        key: true,
        title: 'The equation without logs',
        sub: 'Double both sides first, then use the power law.',
        input: choice('right', ['right', '$x^2 - 13x + 36 = 0$'], ['times', '$x = 2(x - 6)$'], ['lost', '$x^2 - 12x + 36 = 0$']),
        line: '$\\log_3 x = \\log_3(x - 6)^2$, so $x = (x - 6)^2$: $x^2 - 13x + 36 = 0$',
        hint: '$2\\log_3(x - 6) = \\log_3(x - 6)^2$. Equal logs, equal numbers inside.',
        slips: [
          { value: 'times', key: 'times', msg: 'The 2 in front is a power: $(x - 6)^2$, not $2(x - 6)$.' },
          { value: 'lost', key: 'lost', msg: 'That sets $(x - 6)^2$ equal to 0. It equals $x$: move the $x$ across too.' },
        ],
      },
      {
        title: 'Every solution',
        sub: 'Check each root in the question.',
        input: choice('nine', ['nine', '$x = 9$ only'], ['both', '$x = 4$ or $x = 9$'], ['four', '$x = 4$ only']),
        line: '$(x - 4)(x - 9) = 0$; $x = 4$ is rejected, as $\\log_3(-2)$ does not exist. $x = 9$',
        hint: 'Put each root into $x - 6$. A log needs a positive number inside.',
        slips: [
          { value: 'both', key: 'both', msg: 'At $x = 4$, $x - 6 = -2$: $\\log_3(-2)$ does not exist.' },
          { value: 'four', key: 'four', msg: 'It is $x = 4$ that is rejected: $x - 6$ is negative there.' },
        ],
      },
    ],
  },
  {
    id: 'b8', level: 'challenge', calc: N,
    prompt: 'Solve $\\log_x 8 + \\log_2 x = \\tfrac{7}{2}$.',
    steps: [
      {
        title: 'Write $\\log_x 8$ with $y$',
        sub: 'Let $y = \\log_2 x$.',
        input: choice('right', ['right', '$\\dfrac{3}{y}$'], ['eight', '$\\dfrac{8}{y}$'], ['times', '$3y$']),
        line: '$\\log_x 8 = \\dfrac{\\log_2 8}{\\log_2 x} = \\dfrac{3}{y}$',
        hint: 'Change to base 2: $\\log_2 8$ over $\\log_2 x$.',
        slips: [{ value: 'eight', key: 'eight', msg: 'Change of base gives $\\log_2 8$ on top, and $\\log_2 8 = 3$.' }, { value: 'times', key: 'times', msg: 'The new base log goes underneath: divide by $y$.' }],
      },
      {
        title: 'Solve for y',
        sub: 'Two answers: type both.',
        input: list('3/2, 2', '$y =$', '\\tfrac{3}{2},\\ 2'),
        line: '$2y^2 - 7y + 6 = 0$: $(2y - 3)(y - 2) = 0$',
        hint: 'Multiply every term by $2y$.',
        slips: [{ value: '-3/2, -2', key: 'signs', msg: 'Check the signs: $2y - 3 = 0$ gives $y = \\tfrac32$.' }],
      },
      {
        key: true,
        title: 'Find x',
        sub: 'Two answers: type both, exactly.',
        input: list('2sqrt(2), 4', '$x =$', '2\\sqrt{2},\\ 4'),
        line: '$x = 2^{3/2} = 2\\sqrt2$ or $x = 2^2 = 4$',
        hint: '$x = 2^y$, and $2^{3/2} = 2 \\times 2^{1/2}$.',
        slips: [{ value: '3/2, 2', key: 'y', step: 2, msg: 'Those are the values of $y = \\log_2 x$. Now find x.' }, { value: '3, 4', key: 'times', step: 2, msg: 'x is 2 to the power y, not 2 times y.' }],
      },
    ],
  },
];

const keyed = (item) => ({
  ...item,
  steps: item.steps.map((s, i) => ({ ...s, slips: (s.slips || []).map((sl) => ({ ...sl, key: `s${i + 1}.${sl.key}` })) })),
});

export default {
  title: 'Change of base and log quadratics',
  items: items.map(keyed),
};
