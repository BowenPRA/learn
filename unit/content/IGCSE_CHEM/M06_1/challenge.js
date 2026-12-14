// IGCSE Chemistry · 6.1 Acids, Bases and Alkalis · Exam challenge, played by the step engine
// (unit/src/stepPractice). Bowen, 14 December 2026: "now do 6.1", in the shape of 6.2.
//
// Four harder exam questions, all `challenge`: only the answer is asked first, and a wrong
// answer opens the step its slip points at.
//   bottles     three unlabelled bottles from their indicator results, put in order of pH
//               (Practice p4 and f4, taken further)
//   barium      barium hydroxide in water: the ions it gives, and its pH (Practice p2 with a
//               Group II hydroxide)
//   diluted     water added to a dilute acid: what happens to the pH, and why it stays below 7
//   lowest      four nitric and ethanoic acid solutions: which has the lowest pH (Practice c3)
//
// NOTHING GIVEN AWAY (Bowen, 30 November 2026): a step's title and sub say what to do, never
// the result; the reason is in the Hint. English only. Fresh substances: no item is the
// book's Checkup, a deck check or a quiz question. Check: checkStepPractice(set).

const opt = (id, text) => ({ id, text });
const choice = (answer, ...options) => ({ type: 'choice', options: options.map(([id, text]) => opt(id, text)), answer, shuffle: true });
const multi = (answer, ...options) => ({ type: 'multi', options: options.map(([id, text]) => opt(id, text)), answer });

const BOTTLES = [['acid', 'Dilute sulfuric acid'], ['sugar', 'Sugar solution'], ['alkali', 'Sodium hydroxide solution']];
const FOUR = [
  ['n2', '2 mol/dm³ nitric acid'],
  ['n01', '0.1 mol/dm³ nitric acid'],
  ['e2', '2 mol/dm³ ethanoic acid'],
  ['e01', '0.1 mol/dm³ ethanoic acid'],
];

const items = [
  {
    id: 'bottles', level: 'challenge',
    prompt: 'Bottles P, Q and R hold dilute sulfuric acid, sugar solution and sodium hydroxide solution, in some order. Put them in order of pH, lowest first.',
    table: { head: ['Bottle', 'Test'], rows: [['P', 'It turns blue litmus paper red.'], ['Q', 'It does not change red or blue litmus paper.'], ['R', 'It turns thymolphthalein blue.']] },
    steps: [
      {
        id: 'p',
        title: 'What is in bottle P?',
        input: choice('acid', ...BOTTLES),
        line: 'P is the dilute sulfuric acid: it turns litmus red.',
        hint: 'Which of the three turns litmus red?',
        slips: [{ value: 'alkali', key: 'alkali', msg: 'An alkali turns red litmus blue, not blue litmus red.' }],
      },
      {
        id: 'q',
        title: 'What is in bottle Q?',
        input: choice('sugar', ...BOTTLES),
        line: 'Q is the sugar solution: it is neutral, so litmus does not change.',
        hint: 'A solution that changes neither colour is neither acidic nor alkaline.',
        slips: [{ value: 'acid', key: 'acid', msg: 'An acid changes blue litmus to red. Q changes nothing.' }],
      },
      {
        id: 'r',
        title: 'What is in bottle R?',
        input: choice('alkali', ...BOTTLES),
        line: 'R is the sodium hydroxide solution: thymolphthalein turns blue in an alkali.',
        hint: 'Thymolphthalein is colourless in an acid. When does it turn blue?',
        slips: [{ value: 'acid', key: 'acid', msg: 'Thymolphthalein stays colourless in an acid.' }],
      },
      {
        id: 'order',
        title: 'Order the bottles by pH',
        sub: 'Lowest pH first.',
        input: { type: 'order', items: [opt('p', 'P'), opt('q', 'Q'), opt('r', 'R')] },
        line: 'P (acidic, below 7), then Q (neutral, 7), then R (alkaline, above 7).',
        hint: 'Acids have the lowest pH and alkalis the highest.',
        slips: [
          { value: ['r', 'q', 'p'], key: 'reversed', step: 'p', msg: 'Find the acid first: acids have the lowest pH.' },
          { value: ['p', 'r', 'q'], key: 'neutral', step: 'q', msg: 'Which bottle is neutral? A neutral solution goes between the acid and the alkali.' },
        ],
      },
    ],
  },
  {
    id: 'barium', level: 'challenge',
    prompt: 'Barium is in Group II. Barium hydroxide, Ba(OH)₂, dissolves in water. Which could be the pH of its solution?',
    steps: [
      {
        id: 'charge',
        title: 'The charge on a barium ion',
        input: choice('2plus', ['2plus', '2+'], ['1plus', '1+'], ['2minus', '2−']),
        line: 'Barium is in Group II, so its ion is Ba²⁺.',
        hint: 'Group II metals lose two electrons.',
        slips: [{ value: '2minus', key: 'minus', msg: 'Metals form positive ions.' }],
      },
      {
        id: 'ions',
        title: 'Which ions are in the solution?',
        input: choice('right', ['right', 'Ba²⁺ and OH⁻, two OH⁻ for each Ba²⁺'], ['one', 'Ba⁺ and OH⁻, one of each'], ['oxide', 'Ba²⁺, O²⁻ and H⁺']),
        line: 'Ba(OH)₂(aq) → Ba²⁺(aq) + 2OH⁻(aq)',
        hint: 'A hydroxide gives OH⁻ ions. How many balance one Ba²⁺?',
        slips: [{ value: 'oxide', key: 'oxide', msg: 'The hydroxide ion stays together as OH⁻.' }],
      },
      {
        id: 'kind',
        title: 'What kind of solution is it?',
        input: choice('alk', ['alk', 'Alkaline'], ['acid', 'Acidic'], ['neutral', 'Neutral']),
        line: 'OH⁻ ions in the solution: it is alkaline.',
        hint: 'Which ion makes a solution alkaline?',
      },
      {
        id: 'ph',
        title: 'Choose the pH',
        input: choice('13', ['13', 'pH 13'], ['7', 'pH 7'], ['5', 'pH 5'], ['1', 'pH 1']),
        line: 'An alkali has a pH above 7: pH 13.',
        hint: 'Alkaline solutions are above 7 on the scale.',
        slips: [
          { value: '1', key: 'low', step: 'kind', msg: 'pH 1 is strongly acidic. What kind of solution does a hydroxide make?' },
          { value: '5', key: 'five', step: 'kind', msg: 'pH 5 is acidic. What kind of solution does a hydroxide make?' },
          { value: '7', key: 'seven', step: 'ions', msg: 'pH 7 is neutral. What does barium hydroxide put into the water?' },
        ],
      },
    ],
  },
  {
    id: 'diluted', level: 'challenge',
    prompt: 'A student adds a lot of water to some dilute hydrochloric acid. What happens to the pH?',
    steps: [
      {
        id: 'fewer',
        title: 'The H⁺ ions in each cm³',
        input: choice('fewer', ['fewer', 'Fewer'], ['more', 'More'], ['same', 'The same']),
        line: 'The same H⁺ ions are spread through more water: fewer in each cm³.',
        hint: 'Water adds no acid. It spreads out what is there.',
        slips: [{ value: 'same', key: 'same', msg: 'The total is the same, but there is more water, so each cm³ holds fewer.' }],
      },
      {
        id: 'still',
        title: 'Is it still an acid?',
        input: choice('yes', ['yes', 'Yes: it still has H⁺ ions and no extra OH⁻'], ['no', 'No: the water makes it alkaline'], ['neutral', 'No: water makes it exactly neutral']),
        line: 'It is still acidic: water adds no OH⁻ ions.',
        hint: 'What would it take to make it alkaline?',
      },
      {
        id: 'ph',
        title: 'What happens to the pH?',
        input: choice('up', ['up', 'It goes up, but stays below 7'], ['down', 'It goes down'], ['above', 'It goes up past 7'], ['same', 'It stays the same']),
        line: 'Fewer H⁺ ions in each cm³: the pH goes up, but it stays below 7.',
        hint: 'Fewer H⁺ ions means a higher pH. Can water make an acid alkaline?',
        slips: [
          { value: 'down', key: 'down', step: 'fewer', msg: 'Think about the H⁺ ions in each cm³ once the water is added.' },
          { value: 'above', key: 'above', step: 'still', msg: 'Can water turn an acid into an alkali? Think about which ions it adds.' },
          { value: 'same', key: 'same', step: 'fewer', msg: 'Does adding water change the H⁺ ions in each cm³?' },
        ],
      },
    ],
  },
  {
    id: 'lowest', level: 'challenge',
    prompt: 'Which of these four solutions has the lowest pH?',
    table: { head: ['Solution', 'Concentration'], rows: [['nitric acid', '2 mol/dm³'], ['nitric acid', '0.1 mol/dm³'], ['ethanoic acid', '2 mol/dm³'], ['ethanoic acid', '0.1 mol/dm³']] },
    steps: [
      {
        id: 'strong',
        title: 'Which acid is strong?',
        input: choice('nitric', ['nitric', 'Nitric acid'], ['ethanoic', 'Ethanoic acid']),
        line: 'Nitric acid is strong: every molecule gives its H⁺ ion. Ethanoic acid is weak.',
        hint: 'Which one splits completely into ions?',
      },
      {
        id: 'conc',
        title: 'Which solutions are concentrated?',
        sub: 'Tap every one.',
        input: multi(['n2', 'e2'], ...FOUR),
        line: 'The two 2 mol/dm³ solutions are the concentrated ones.',
        hint: 'Concentrated means more acid in each dm³.',
      },
      {
        id: 'answer',
        title: 'Choose the solution',
        input: choice('n2', ...FOUR),
        line: '2 mol/dm³ nitric acid: strong and concentrated, so the most H⁺ ions in each cm³.',
        hint: 'You want the most H⁺ ions: a strong acid, and a lot of it.',
        slips: [
          { value: 'e2', key: 'weak', step: 'strong', msg: 'Concentrated, yes. But is ethanoic acid strong?' },
          { value: 'n01', key: 'dilute', step: 'conc', msg: 'Strong, yes. But is it concentrated?' },
          { value: 'e01', key: 'both', step: 'strong', msg: 'This one has the fewest H⁺ ions of the four. Which acid is strong?' },
        ],
      },
    ],
  },
];

// Slip keys are reported per item, so each carries its step: "s4.reversed".
const keyed = (item) => ({
  ...item,
  steps: item.steps.map((s, i) => ({ ...s, slips: (s.slips || []).map((sl) => ({ ...sl, key: `s${i + 1}.${sl.key}` })) })),
});

export default {
  title: 'Exam challenge',
  items: items.map(keyed),
};
