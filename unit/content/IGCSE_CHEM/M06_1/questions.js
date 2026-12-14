// IGCSE Chemistry · 6.1 Acids, Bases and Alkalis · Exam questions, played by the step engine
// (unit/src/stepPractice). Bowen, 14 December 2026: "now do 6.1", in the shape of 6.2.
//
// One set in place of three Dashboard tasks: Practice (12), Questions (5 written answers) and
// Source Analysis (3). Each item is one of those exam questions with its mark scheme turned
// into steps:
//   bases        zinc oxide and lithium hydroxide: both bases, one alkali (Questions sq1,
//                Practice f1, f2, p3)                                          focus
//   litmus       red litmus turns blue: the other two indicators, and what it could be,
//                read from the indicator table (Source Analysis 2, Questions sq2,
//                Practice f4, p4)                                              focus
//   ph           three solutions at pH 2, 7 and 12 on the scale (Questions sq4, Source
//                Analysis 1, Practice f3, p1)                                  focus
//   dissociate   why nitric acid is acidic, with its equation (Questions sq3, p2) practice
//   strength     nitric and methanoic acid at the same concentration (Practice c1, c2,
//                Source Analysis 3 with fresh acids)                          practice
//   not_strong   "concentrated, so it must be strong" (Questions sq5, Practice c3) challenge
// Left to other tasks: formulae (Formulae), the quiz's own questions.
//
// NOTHING GIVEN AWAY (Bowen, 30 November 2026): a step's title and sub say what to do, never
// the result; the reason is in the Hint. English only. Fresh substances: no item is the
// book's Checkup, a deck check or a quiz question. Check: checkStepPractice(set).
import { DIAGRAMS } from '../../../src/data/IGCSE_CHEM/M06_1/diagrams.js';

const opt = (id, text) => ({ id, text });
const choice = (answer, ...options) => ({ type: 'choice', options: options.map(([id, text]) => opt(id, text)), answer, shuffle: true });
const multi = (answer, ...options) => ({ type: 'multi', options: options.map(([id, text]) => opt(id, text)), answer });

const items = [
  {
    id: 'bases', level: 'focus',
    prompt: 'Zinc oxide does not dissolve in water. Lithium hydroxide dissolves in water.',
    steps: [
      {
        id: 'base',
        title: 'What is a base?',
        input: choice('metal', ['metal', 'An oxide or a hydroxide of a metal'], ['oxygen', 'Any compound with oxygen in it'], ['red', 'A substance that turns litmus red']),
        line: 'A base is an oxide or a hydroxide of a metal.',
        hint: 'Bases are one family of metal compounds.',
        slips: [
          { value: 'oxygen', key: 'oxygen', msg: 'Carbon dioxide has oxygen in it, and it is not a base. A base is a compound of a metal.' },
          { value: 'red', key: 'red', msg: 'Acids turn litmus red. Bases are the other side.' },
        ],
      },
      {
        id: 'which',
        title: 'Which of these are bases?',
        sub: 'Tap every one.',
        input: multi(['zno', 'lioh'], ['zno', 'zinc oxide'], ['lioh', 'lithium hydroxide'], ['co2', 'carbon dioxide'], ['h2so4', 'sulfuric acid']),
        line: 'Zinc oxide is a metal oxide and lithium hydroxide is a metal hydroxide: both are bases.',
        hint: 'Look for a metal joined to oxide or hydroxide.',
        slips: [
          { value: ['lioh'], key: 'one', msg: 'Zinc is a metal, and zinc oxide is its oxide. That is a base too.' },
          { value: ['zno', 'lioh', 'co2'], key: 'co2', msg: 'Carbon is not a metal, so carbon dioxide is not a base.' },
        ],
      },
      {
        id: 'alkali',
        title: 'Finish the definition',
        input: { type: 'gap', text: 'An alkali is a base that ___ in water.', answers: ['dissolves'], bank: ['dissolves', 'floats', 'sinks', 'burns'] },
        hint: 'Think of what makes an alkali solution: the base has to get into the water.',
        slips: [{ value: ['sinks'], key: 'sinks', msg: 'A base that sinks and stays solid gives no hydroxide ions in the water.' }],
      },
      {
        id: 'only',
        title: 'Which one is an alkali?',
        input: choice('lioh', ['lioh', 'Only the one that dissolves'], ['zno', 'Only the one that does not dissolve'], ['both', 'Both of them']),
        line: 'Only lithium hydroxide is an alkali. Zinc oxide is a base but not an alkali.',
        hint: 'Read the first line of the question again.',
        slips: [{ value: 'both', key: 'both', msg: 'Both are bases, but zinc oxide does not dissolve, so it is not an alkali.' }],
      },
    ],
  },
  {
    id: 'litmus', level: 'focus',
    prompt: 'A solution turns red litmus paper blue. Use the table.',
    inlineSvg: DIAGRAMS.INDICATOR_TABLE,
    alt: 'A table of three indicators. Litmus: red in an acid, blue in an alkali. Methyl orange: red in an acid, yellow in an alkali. Thymolphthalein: colourless in an acid, blue in an alkali.',
    steps: [
      {
        id: 'kind',
        title: 'What kind of solution is it?',
        input: choice('alk', ['alk', 'Alkaline'], ['acid', 'Acidic'], ['neutral', 'Neutral']),
        line: 'Blue litmus: the solution is alkaline.',
        hint: 'Find blue in the litmus row. Which column is it in?',
        slips: [{ value: 'acid', key: 'acid', msg: 'Acids turn litmus red. This one turned it blue.' }],
      },
      {
        id: 'mo',
        title: 'The colour of methyl orange',
        input: choice('yellow', ['yellow', 'Yellow'], ['red', 'Red'], ['colourless', 'Colourless']),
        line: 'Methyl orange turns yellow.',
        hint: 'Stay in the same column, and read the methyl orange row.',
        slips: [{ value: 'red', key: 'red', msg: 'Red is methyl orange in an acid. Read the alkali column.' }],
      },
      {
        id: 'thy',
        title: 'The colour of thymolphthalein',
        input: choice('blue', ['blue', 'Blue'], ['colourless', 'Colourless'], ['yellow', 'Yellow']),
        line: 'Thymolphthalein turns blue.',
        hint: 'The same column again, the last row.',
        slips: [{ value: 'colourless', key: 'colourless', msg: 'Colourless is thymolphthalein in an acid.' }],
      },
      {
        id: 'what',
        title: 'Which could the solution be?',
        input: choice('koh', ['koh', 'Potassium hydroxide solution'], ['vinegar', 'Vinegar'], ['sugar', 'Sugar solution'], ['lemon', 'Lemon juice']),
        line: 'It could be potassium hydroxide solution, an alkali.',
        hint: 'Which of these is an alkali?',
        slips: [
          { value: 'sugar', key: 'sugar', msg: 'Sugar solution is neutral: it does not change litmus at all.' },
          { value: 'vinegar', key: 'vinegar', msg: 'Vinegar is an acid. It would turn blue litmus red.' },
        ],
      },
    ],
  },
  {
    id: 'ph', level: 'focus',
    prompt: 'Solution X has pH 2, solution Y has pH 7 and solution Z has pH 12. Use the scale.',
    inlineSvg: DIAGRAMS.PH_SCALE,
    alt: 'The pH scale from 0 to 14 in universal indicator colours: red for pH 0 to 2, orange 3 to 4, yellow 5 to 6, green 7, blue 8 to 10 and violet 11 to 14. Below 7 is acidic, 7 neutral, above 7 alkaline. The more H+ ions, the lower the pH; the more OH- ions, the higher the pH.',
    steps: [
      {
        id: 'acidic',
        title: 'Which solution is acidic?',
        input: choice('x', ['x', 'X'], ['y', 'Y'], ['z', 'Z']),
        line: 'X is acidic: its pH is below 7.',
        hint: 'Acidic is below 7.',
        slips: [{ value: 'z', key: 'z', msg: 'Above 7 is alkaline. Acidic is the low end.' }],
      },
      {
        id: 'neutral',
        title: 'Which solution is neutral?',
        input: choice('y', ['y', 'Y'], ['x', 'X'], ['z', 'Z']),
        line: 'Y is neutral: its pH is exactly 7.',
        hint: 'Neutral has one pH only.',
      },
      {
        id: 'hplus',
        title: 'Which has the most H⁺ ions?',
        input: choice('x', ['x', 'X'], ['y', 'Y'], ['z', 'Z']),
        line: 'X has the most H⁺ ions: the more H⁺, the lower the pH.',
        hint: 'Read the arrow under the scale.',
        slips: [{ value: 'z', key: 'z', msg: 'The more H⁺ ions, the LOWER the pH. Z has the most OH⁻ ions.' }],
      },
      {
        id: 'colour',
        title: 'The colour of universal indicator in Z',
        input: choice('violet', ['violet', 'Violet'], ['blue', 'Blue'], ['green', 'Green'], ['red', 'Red']),
        line: 'At pH 12 universal indicator is violet.',
        hint: 'Find 12 on the scale.',
        slips: [{ value: 'blue', key: 'blue', msg: 'Blue is pH 8 to 10. Look a little further along.' }],
      },
    ],
  },
  {
    id: 'dissociate', level: 'practice',
    prompt: 'Hydrogen nitrate, HNO₃, dissolves in water to make nitric acid. Explain why the solution is acidic.',
    steps: [
      {
        id: 'water',
        title: 'What happens to its molecules in water?',
        input: choice('split', ['split', 'They split into ions'], ['whole', 'They stay whole'], ['vanish', 'They turn into water']),
        line: 'In water the HNO₃ molecules dissociate: they split into ions.',
        hint: 'All acids do the same thing when they dissolve.',
        slips: [{ value: 'whole', key: 'whole', msg: 'If they stayed whole there would be no ions to make the solution acidic.' }],
      },
      {
        id: 'equation',
        key: true,
        title: 'Choose the equation',
        input: choice('right', ['right', 'HNO₃(aq) → H⁺(aq) + NO₃⁻(aq)'], ['minus', 'HNO₃(aq) → H⁻(aq) + NO₃⁺(aq)'], ['split3', 'HNO₃(aq) → HN⁺(aq) + O₃⁻(aq)']),
        line: 'HNO₃(aq) → H⁺(aq) + NO₃⁻(aq)',
        hint: 'An acid gives a positive hydrogen ion. Nitrate keeps its three oxygens.',
        slips: [
          { value: 'minus', key: 'charges', step: 'water', msg: 'The hydrogen ion from an acid is positive. Which way round are the charges?' },
          { value: 'split3', key: 'nitrate', msg: 'Nitrate stays together as one ion, NO₃⁻.' },
        ],
      },
      {
        id: 'ion',
        title: 'Which ion makes it acidic?',
        input: choice('h', ['h', 'H⁺'], ['no3', 'NO₃⁻'], ['oh', 'OH⁻']),
        line: 'The H⁺ ions make the solution acidic. Every acid solution has them.',
        hint: 'It is the ion every acid gives.',
        slips: [
          { value: 'oh', key: 'oh', msg: 'OH⁻ ions make a solution alkaline.' },
          { value: 'no3', key: 'no3', msg: 'NO₃⁻ is only in nitric acid. The ion that makes it acidic is in every acid.' },
        ],
      },
    ],
  },
  {
    id: 'strength', level: 'practice',
    prompt: 'Solutions of nitric acid and methanoic acid have the same concentration. The nitric acid has pH 1.0 and the methanoic acid has pH 2.4.',
    steps: [
      {
        id: 'more',
        title: 'Which solution has more H⁺ ions?',
        input: choice('nitric', ['nitric', 'Nitric acid'], ['methanoic', 'Methanoic acid'], ['same', 'The same: the concentration is the same']),
        line: 'Nitric acid has more H⁺ ions: its pH is lower.',
        hint: 'The more H⁺ ions, the lower the pH.',
        slips: [{ value: 'same', key: 'same', msg: 'The same amount of acid, but not the same number of H⁺ ions: the pH is different.' }],
      },
      {
        id: 'strong',
        key: true,
        title: 'Which acid is strong?',
        input: choice('nitric', ['nitric', 'Nitric acid'], ['methanoic', 'Methanoic acid'], ['both', 'Both of them']),
        line: 'Nitric acid is strong: every molecule splits into ions.',
        hint: 'A strong acid gives all the H⁺ ions it can.',
        slips: [{ value: 'methanoic', key: 'methanoic', step: 'more', msg: 'Which acid gives more H⁺ ions? Compare the two pH values.' }],
      },
      {
        id: 'weak',
        title: 'What does methanoic acid do in water?',
        input: choice('some', ['some', 'Only some molecules split into ions'], ['all', 'Every molecule splits into ions'], ['none', 'No molecules split into ions']),
        line: 'Methanoic acid is weak: only some of its molecules split into ions.',
        hint: 'It is an acid, so it gives some H⁺ ions, but fewer.',
        slips: [{ value: 'none', key: 'none', msg: 'With no ions it would not be acidic at all. Its pH is 2.4.' }],
      },
    ],
  },
  {
    id: 'not_strong', level: 'challenge',
    prompt: 'A bottle is labelled "concentrated citric acid". A student says: "It is concentrated, so it must be a strong acid."',
    steps: [
      {
        id: 'conc',
        title: 'What does concentrated mean?',
        input: choice('lot', ['lot', 'A lot of acid in a little water'], ['ions', 'Every molecule splits into ions'], ['seven', 'The pH is exactly 7']),
        line: 'Concentrated: a lot of acid in a little water.',
        hint: 'It is about how much acid is dissolved.',
      },
      {
        id: 'strong',
        title: 'What does strong mean?',
        input: choice('ions', ['ions', 'Every molecule splits into ions'], ['lot', 'A lot of acid in a little water'], ['danger', 'It is dangerous']),
        line: 'Strong: every molecule splits into ions.',
        hint: 'It is about what the molecules do in water.',
      },
      {
        id: 'verdict',
        title: 'Is the student right?',
        input: choice('no', ['no', 'No. Citric acid is weak: only some molecules split into ions, however much is dissolved.'], ['yes', 'Yes. More acid makes it stronger.'], ['always', 'No. A concentrated acid is always weak.']),
        line: 'No: citric acid is a weak acid, even when it is concentrated.',
        hint: 'Concentrated and strong answer two different questions.',
        slips: [
          { value: 'yes', key: 'yes', step: 'strong', msg: 'Strong and concentrated mean different things. What does strong mean?' },
          { value: 'always', key: 'always', step: 'conc', msg: 'Concentration and strength are separate: a strong acid can be concentrated or dilute.' },
        ],
      },
    ],
  },
];

// Slip keys are reported per item, so each carries its step: "s2.one".
const keyed = (item) => ({
  ...item,
  steps: item.steps.map((s, i) => ({ ...s, slips: (s.slips || []).map((sl) => ({ ...sl, key: `s${i + 1}.${sl.key}` })) })),
});

export default {
  title: 'Exam questions',
  items: items.map(keyed),
};
