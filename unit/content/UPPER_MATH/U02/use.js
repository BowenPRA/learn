// Upper Secondary Maths · Unit 2 · Use the formula, played by the step engine
// (unit/src/stepPractice). Seven short problems: temperature, speed, perimeter, cost,
// area. Rearrange first (type the new formula; any correct form), then put the numbers
// in. Short sentences, everyday words; "dollars", never the sign (a $ in prose starts a
// maths span). u6 is a Unit 1 word problem: pick the equation, then solve it. u7 needs
// no rearranging, because the letter asked for is already the subject.
//
// The new formula, the answer and every slip come from unit/src/utils/formulaSteps.js:
// a slip in the rearranging is worked through with the question's numbers, so a wrong
// number is named ("that comes from t = s/d") and opens the line it came from.
// Levels: focus for five (every step), practice for u3 and u5 (the answer; a wrong
// answer opens the formula). English only.
// Check: checkStepPractice(set) from unit/src/stepPractice/check.js.
import { rearrangeSteps, movesOf, texOf } from '../../../src/utils/formulaSteps.js';
import { sideLatex, evalSide, numText, asSide, sidePlain } from '../../../src/utils/formula.js';

const num = (before, answer, after) => ({ type: 'number', before, answer: String(answer), ...(after ? { after } : {}) });

/** A problem: rearrange `formula` for `target`, then put in `values`; `unit` follows the answer. */
function formulaItem({ id, level, story, formula, target, tex, values, unit }) {
  const { w, letters } = movesOf(formula, target);
  const { steps } = rearrangeSteps(formula, target);
  const last = steps[steps.length - 1];
  const value = evalSide(w.end.right, values);
  const sub = Object.fromEntries(Object.entries(values).map(([k, v]) => [k, numText(v)]));
  // Every wrong form of the formula, worked through with these numbers.
  // Here the formula is one line, so "Look at line 1" has nothing to point at.
  const formSlips = last.slips.map((sl) => ({ value: sl.value, key: sl.key, msg: sl.msg.replace(/^Look at line \d+\. /, '') }));
  const numberSlips = [];
  for (const sl of formSlips) {
    let v;
    try { v = evalSide(asSide(sl.value), values); } catch { continue; }
    if (!Number.isFinite(v) || Math.abs(v - value) < 1e-9) continue;
    const text = numText(v);
    if (numberSlips.some((x) => x.value === text) || !/^-?\d+(\.\d{1,2})?$/.test(text)) continue;
    numberSlips.push({ value: text, key: `n-${sl.key}`, step: 1, msg: `That comes from $${target} = ${sideLatex(asSide(sl.value))}$. ${sl.msg}` });
  }
  return {
    id, level,
    prompt: `${story} Use $${texOf(formula, tex)}$.`,
    steps: [
      {
        title: `Make $${target}$ the subject`,
        sub: 'Rearrange first. Put the numbers in after.',
        input: { type: 'formula', before: `$${target} =$`, answer: sidePlain(w.end.right), show: sidePlain(w.end.right), target, letters },
        line: `$${target} = ${sideLatex(w.end.right)}$`,
        hint: last.hint && steps.length > 1 ? `${steps[0].sub} Then keep going until $${target}$ is on its own.` : last.sub,
        slips: formSlips,
      },
      {
        title: 'Put the numbers in',
        input: num(`$${target} =$`, numText(value), unit),
        line: `$${target} = ${sideLatex(w.end.right, { sub })} = ${numText(value)}$${unit ? ` ${unit}` : ''}`,
        hint: Object.entries(values).map(([k, v]) => `$${k} = ${numText(v)}$`).join(', ') + '.',
        slips: numberSlips,
      },
    ],
  };
}

const opt = (id, tex) => ({ id, text: `$${tex}$` });

const items = [
  formulaItem({
    id: 'u1', level: 'focus',
    story: 'Mr Bowen drives 180 km at 60 km per hour. How many hours does it take?',
    formula: 'd = st', target: 't', values: { d: 180, s: 60 }, unit: 'hours',
  }),
  formulaItem({
    id: 'u2', level: 'focus',
    story: 'A garden is a rectangle. The fence all the way round is 46 m long. The garden is 8 m wide. How long is it?',
    formula: 'P = 2l + 2w', target: 'l', values: { P: 46, w: 8 }, unit: 'm',
  }),
  formulaItem({
    id: 'u3', level: 'practice',
    story: 'It is 35 °C today. What is that in °F?',
    formula: 'C = 5/9(F - 32)', target: 'F', tex: 'C = \\dfrac{5}{9}(F - 32)', values: { C: 35 }, unit: '°F',
  }),
  formulaItem({
    id: 'u4', level: 'focus',
    story: 'A bike costs 5 dollars to hire, plus 3 dollars for every hour. Mr Bowen pays 26 dollars. For how many hours did he hire it?',
    formula: 'C = 5 + 3h', target: 'h', values: { C: 26 }, unit: 'hours',
  }),
  formulaItem({
    id: 'u5', level: 'practice',
    story: 'A rectangle has an area of 84 cm². It is 12 cm long. How wide is it?',
    formula: 'A = lw', target: 'w', values: { A: 84, l: 12 }, unit: 'cm',
  }),
  // From Unit 1: pick the equation, then solve it.
  {
    id: 'u6', level: 'focus',
    prompt: 'From Unit 1. Mr Bowen buys 4 notebooks and one pen. The pen costs 3 dollars. He pays 23 dollars in all. How much is one notebook?',
    steps: [
      {
        title: 'Pick the equation',
        sub: 'Let $x$ be the cost of one notebook.',
        input: { type: 'choice', options: [opt('right', '4x + 3 = 23'), opt('w1', '3x + 4 = 23'), opt('w2', '4(x + 3) = 23')], answer: 'right', shuffle: true },
        line: '$4x + 3 = 23$',
        hint: 'The notebooks are 4 × x. The pen is paid once.',
        slips: [
          { value: 'w1', key: 'w1', msg: 'That is 3 notebooks and a 4-dollar pen. He buys 4 notebooks: $4x$.' },
          { value: 'w2', key: 'w2', msg: 'That adds 3 dollars to every notebook. The pen is paid once: $4x + 3$.' },
        ],
      },
      {
        title: 'Solve it',
        input: num('$x =$', 5, 'dollars'),
        line: '$x = 5$ dollars',
        hint: 'Undo the + 3 first, then the × 4.',
        why: 'Check: $4 \\times 5 + 3 = 23$ ✓',
        slips: [{ value: '6.5', key: 'wrong-way', msg: 'To undo $+ 3$, take 3 away: $4x = 20$.' }],
      },
    ],
  },
  // The letter asked for is already the subject: put the numbers in.
  {
    id: 'u7', level: 'focus',
    prompt: 'Mr Bowen cycles for 2.5 hours at 14 km per hour. How far does he go? Use $d = st$.',
    steps: [
      {
        title: 'Put the numbers in',
        sub: '$d$ is already the subject: no rearranging.',
        input: num('$d =$', 35, 'km'),
        line: '$d = 14 \\times 2.5 = 35$ km',
        hint: '$s = 14$ and $t = 2.5$. Multiply.',
        slips: [
          { value: '5.6', key: 'divided', msg: '$st$ means $s \\times t$: multiply.' },
          { value: '16.5', key: 'added', msg: '$st$ means $s \\times t$, not $s + t$.' },
        ],
      },
    ],
  },
];

// Keys must differ inside an item: each is prefixed with its step's number.
const keyed = (item) => ({
  ...item,
  steps: item.steps.map((s, i) => ({ ...s, slips: (s.slips || []).map((sl) => ({ ...sl, key: `s${i + 1}.${sl.key}` })) })),
});

export default {
  title: 'Use the formula',
  items: items.map(keyed),
};
