// IGCSE Chemistry · 6.2 Reactions of Acids and Bases · Exam questions, played by the step
// engine (unit/src/stepPractice). Bowen, 14 December 2026: "crop some of the busy work".
//
// One set in place of three Dashboard tasks: Practice (12 questions), Questions (5 written
// answers, marked by how close the letters came to a model answer) and Source Analysis
// (3 questions on the unit's drawings). Each item here is one of those exam questions with
// its mark scheme turned into steps, so every mark is a step that is marked:
//   carbonate     copper(II) carbonate + nitric acid: the reaction, what you see, the gas,
//                 its test, the salt (Questions sq1, Practice f1, f3)          focus
//   gases         three gases from their tests, and where ammonia comes from
//                 (Practice f3, p5)                                             focus
//   not_neutral   the three zinc beakers: why zinc + acid is not a neutralisation
//                 (Source Analysis 1, Questions sq2, Practice p3)              practice
//   ions          nitric acid + lithium hydroxide in terms of ions, and why the
//                 solution is neutral (Questions sq3, Source Analysis 3)        focus
//   indigestion   a calcium carbonate tablet in the stomach (Questions sq5, f4) practice
//   make_salt     zinc chloride and water only: which pair? (Practice p1)      challenge
// Left to other tasks: balancing (Equations), writing an ionic equation (Spectator Strike),
// donors and acceptors (Exam challenge, the quiz).
//
// NOTHING GIVEN AWAY (Bowen, 30 November 2026): a step's title and sub say what to do, never
// the result; the reason is in the Hint. English only. Fresh substances: no item is the
// book's Checkup, a deck check or a quiz question. Check: checkStepPractice(set).
import { DIAGRAMS } from '../../../src/data/IGCSE_CHEM/M06_2/diagrams.js';

const opt = (id, text) => ({ id, text });
const choice = (answer, ...options) => ({ type: 'choice', options: options.map(([id, text]) => opt(id, text)), answer, shuffle: true });
const multi = (answer, ...options) => ({ type: 'multi', options: options.map(([id, text]) => opt(id, text)), answer });

const GASES = [['h2', 'Hydrogen'], ['co2', 'Carbon dioxide'], ['o2', 'Oxygen'], ['nh3', 'Ammonia']];
const IONS = [['h', 'H⁺'], ['no3', 'NO₃⁻'], ['li', 'Li⁺'], ['oh', 'OH⁻']];

const items = [
  {
    id: 'carbonate', level: 'focus',
    prompt: 'Copper(II) carbonate is a green powder. A student adds some to dilute nitric acid.',
    steps: [
      {
        id: 'type',
        title: 'Name the type of reaction',
        input: choice('carbonate', ['metal', 'acid + metal'], ['base', 'acid + base'], ['carbonate', 'acid + carbonate']),
        line: 'It is acid + carbonate.',
        hint: 'Read the last word of the substance added to the acid.',
        slips: [{ value: 'base', key: 'base', msg: 'A base is an oxide or a hydroxide. Copper(II) carbonate is a carbonate.' }],
      },
      {
        id: 'see',
        title: 'What would the student see?',
        sub: 'Tap every one.',
        input: multi(['fizz', 'gone', 'blue'], ['fizz', 'Fizzing'], ['gone', 'The green powder disappears'], ['blue', 'The solution turns blue'], ['white', 'A white solid appears']),
        line: 'Fizzing; the green powder disappears; the solution turns blue.',
        hint: 'A carbonate gives a gas. The powder is used up. Copper(II) salts make blue solutions.',
        slips: [
          { value: ['fizz', 'gone'], key: 'colour', msg: 'Right so far. The salt is a copper(II) salt: what colour are their solutions?' },
          { value: ['gone', 'blue'], key: 'nogas', msg: 'A carbonate gives off a gas. What do you see when a gas forms in a liquid?' },
        ],
      },
      {
        id: 'gas',
        title: 'Name the gas',
        input: choice('co2', ...GASES.slice(0, 3)),
        line: 'The gas is carbon dioxide.',
        hint: 'A carbonate contains carbon and oxygen.',
        slips: [{ value: 'h2', key: 'h2', msg: 'Hydrogen comes from an acid and a metal. This gas comes from the carbonate.' }],
      },
      {
        id: 'test',
        title: 'Give the test for this gas',
        input: choice('lime', ['lime', 'It turns limewater milky'], ['pop', 'A lighted splint gives a squeaky pop'], ['relight', 'It relights a glowing splint'], ['litmus', 'It turns damp red litmus paper blue']),
        line: 'Carbon dioxide turns limewater milky.',
        hint: 'Each gas has its own test. Which one is for carbon dioxide?',
        slips: [
          { value: 'pop', key: 'pop', msg: 'That is the test for hydrogen.' },
          { value: 'relight', key: 'relight', msg: 'That is the test for oxygen.' },
          { value: 'litmus', key: 'litmus', msg: 'That is the test for ammonia.' },
        ],
      },
      {
        id: 'salt',
        title: 'Name the salt',
        input: choice('nitrate', ['nitrate', 'Copper(II) nitrate'], ['carbnit', 'Copper(II) carbonate nitrate'], ['sulfate', 'Copper(II) sulfate'], ['nitride', 'Copper(II) nitride']),
        line: 'The salt is copper(II) nitrate.',
        hint: 'First word: the metal. Second word: from the acid.',
        slips: [
          { value: 'carbnit', key: 'carbnit', msg: 'The carbonate is used up: it becomes water and carbon dioxide. It is not in the name.' },
          { value: 'sulfate', key: 'sulfate', msg: 'Sulfates come from sulfuric acid. This acid is nitric acid.' },
          { value: 'nitride', key: 'nitride', msg: 'A nitride has no oxygen in it. Nitric acid gives nitrates.' },
        ],
      },
    ],
  },
  {
    id: 'gases', level: 'focus',
    prompt: 'A student tests the gas from three reactions.',
    table: { head: ['Tube', 'What the gas does'], rows: [['A', 'A lighted splint gives a squeaky pop'], ['B', 'It turns limewater milky'], ['C', 'It turns damp red litmus paper blue']] },
    steps: [
      {
        id: 'a',
        title: 'Name gas A',
        input: choice('h2', ...GASES),
        line: 'Gas A is hydrogen.',
        hint: 'Which gas burns with a squeaky pop?',
        slips: [{ value: 'o2', key: 'o2', msg: 'Oxygen relights a glowing splint. It does not pop.' }],
      },
      {
        id: 'b',
        title: 'Name gas B',
        input: choice('co2', ...GASES),
        line: 'Gas B is carbon dioxide.',
        hint: 'Which gas turns limewater milky?',
        slips: [{ value: 'h2', key: 'h2', msg: 'Hydrogen gives the squeaky pop. Limewater is the test for another gas.' }],
      },
      {
        id: 'c',
        title: 'Name gas C',
        input: choice('nh3', ...GASES),
        line: 'Gas C is ammonia.',
        hint: 'Red litmus turns blue in an alkali. Which of these gases is alkaline?',
        slips: [{ value: 'co2', key: 'co2', msg: 'Carbon dioxide is slightly acidic. It would not turn red litmus blue.' }],
      },
      {
        id: 'from',
        title: 'Which reaction made gas C?',
        input: choice('amm', ['amm', 'An alkali warmed with an ammonium salt'], ['metal', 'An acid and a metal'], ['carb', 'An acid and a carbonate']),
        line: 'alkali + ammonium salt → salt + water + ammonia',
        hint: 'Ammonia has nitrogen in it. Which reactants bring nitrogen?',
        slips: [
          { value: 'metal', key: 'metal', msg: 'An acid and a metal give hydrogen: that was tube A.' },
          { value: 'carb', key: 'carb', msg: 'An acid and a carbonate give carbon dioxide: that was tube B.' },
        ],
      },
    ],
  },
  {
    id: 'not_neutral', level: 'practice',
    prompt: 'Each beaker has dilute sulfuric acid in it, and all three make zinc sulfate. A student says: "The first beaker is a neutralisation too, because the acid gets used up."',
    inlineSvg: DIAGRAMS.THREE_REACTIONS,
    alt: 'Three beakers of dilute sulfuric acid. The first has zinc, fizzing; products zinc sulfate and hydrogen. The second has zinc oxide, no gas; products zinc sulfate and water. The third has zinc carbonate, fizzing; products zinc sulfate, water and carbon dioxide.',
    steps: [
      {
        id: 'define',
        title: 'Finish the definition',
        input: { type: 'gap', text: 'A neutralisation is a reaction with an acid that gives ___ as well as a salt.', answers: ['water'], bank: ['water', 'hydrogen', 'a gas', 'heat'] },
        hint: 'Read the products: which one do the second and third beakers both make?',
        slips: [
          { value: ['hydrogen'], key: 'h2', msg: 'Hydrogen comes only from acid + metal, and that is not a neutralisation.' },
          { value: ['a gas'], key: 'gas', msg: 'The second beaker gives no gas, and it is a neutralisation.' },
        ],
      },
      {
        id: 'water',
        key: true,
        title: 'Which beakers make water?',
        sub: 'Read the products under each beaker.',
        input: multi(['b', 'c'], ['a', 'The first: zinc'], ['b', 'The second: zinc oxide'], ['c', 'The third: zinc carbonate']),
        line: 'The second and the third beakers make water. The first does not.',
        hint: 'Look for the word water under each beaker.',
        slips: [
          { value: ['b'], key: 'third', msg: 'The third makes water too, as well as carbon dioxide.' },
          { value: ['a', 'b', 'c'], key: 'all', msg: 'Read the first beaker again: zinc sulfate and hydrogen.' },
        ],
      },
      {
        id: 'verdict',
        title: 'Is the student right?',
        input: choice('no', ['no', 'No. Zinc gives hydrogen and no water, so it is not a neutralisation.'], ['yes', 'Yes. The acid is used up, so it is a neutralisation.'], ['gas', 'No. It gives off a gas, so it cannot be a neutralisation.']),
        line: 'No: zinc + sulfuric acid gives zinc sulfate and hydrogen. No water forms, so it is not a neutralisation.',
        hint: 'Using up the acid is not the test. What is?',
        slips: [
          { value: 'yes', key: 'used', msg: 'Every reaction here uses up acid. The test for a neutralisation is whether water forms.' },
          { value: 'gas', key: 'gas', msg: 'The third beaker gives off a gas too, and it is a neutralisation. The test is water.' },
        ],
      },
    ],
  },
  {
    id: 'ions', level: 'focus',
    prompt: 'Dilute nitric acid is neutralised by lithium hydroxide solution. Explain it in terms of ions.',
    steps: [
      {
        id: 'acid',
        title: 'Which ions are in the acid?',
        sub: 'Nitric acid is HNO₃. Tap every one.',
        input: multi(['h', 'no3'], ...IONS),
        line: 'The acid has H⁺ and NO₃⁻ ions.',
        hint: 'Every acid gives H⁺ ions. What is left of HNO₃ after the H?',
        slips: [{ value: ['h'], key: 'one', msg: 'H⁺ is one. HNO₃ splits into two ions: what is left after the H?' }],
      },
      {
        id: 'alkali',
        title: 'Which ions are in the alkali?',
        sub: 'Lithium hydroxide is LiOH. Tap every one.',
        input: multi(['li', 'oh'], ...IONS),
        line: 'The alkali has Li⁺ and OH⁻ ions.',
        hint: 'Every alkali gives OH⁻ ions. The metal makes the other ion.',
        slips: [{ value: ['oh'], key: 'one', msg: 'OH⁻ is one. The lithium is an ion too.' }],
      },
      {
        id: 'water',
        title: 'Which two ions make the water?',
        input: multi(['h', 'oh'], ...IONS),
        line: 'H⁺ + OH⁻ → H₂O',
        hint: 'Water is H₂O: one H and one OH.',
        slips: [{ value: ['li', 'no3'], key: 'salt', msg: 'Li⁺ and NO₃⁻ are the salt, lithium nitrate. Which two make H₂O?' }],
      },
      {
        id: 'rest',
        title: 'What happens to the other two ions?',
        input: choice('stay', ['stay', 'They stay in the solution, unchanged'], ['solid', 'They join to make a solid'], ['water', 'They turn into water too'], ['gas', 'They leave as a gas']),
        line: 'Li⁺ and NO₃⁻ stay in the solution, unchanged: they are spectator ions.',
        hint: 'Lithium nitrate is (aq): dissolved in the water.',
        slips: [{ value: 'solid', key: 'solid', msg: 'Lithium nitrate is dissolved, (aq). Nothing comes out of the solution.' }],
      },
      {
        id: 'litmus',
        title: 'Why does the solution not change litmus?',
        input: choice('none', ['none', 'No H⁺ or OH⁻ ions are left over'], ['all', 'Every ion has turned into water'], ['alkali', 'Lithium nitrate is an alkali']),
        line: 'All the H⁺ and OH⁻ ions are used up, so the solution is neutral.',
        hint: 'Acidic means H⁺ ions; alkaline means OH⁻ ions. Are any of those left?',
        slips: [{ value: 'all', key: 'all', msg: 'Li⁺ and NO₃⁻ are still there. Only the H⁺ and OH⁻ ions were used up.' }],
      },
    ],
  },
  {
    id: 'indigestion', level: 'practice',
    prompt: 'Too much hydrochloric acid in the stomach causes indigestion. Mr Bowen chews a tablet of calcium carbonate.',
    steps: [
      {
        id: 'does',
        title: 'What does the tablet do?',
        input: choice('neut', ['neut', 'It neutralises the extra acid'], ['more', 'It adds more acid'], ['alkali', 'It makes the stomach alkaline']),
        line: 'The calcium carbonate neutralises the extra acid.',
        hint: 'An acid and a carbonate react. What happens to the acid?',
        slips: [{ value: 'alkali', key: 'alkali', msg: 'It uses up the extra acid. The stomach stays acidic, just less so.' }],
      },
      {
        id: 'products',
        key: true,
        title: 'Name the products',
        sub: 'Tap every one.',
        input: multi(['cacl2', 'h2o', 'co2'], ['cacl2', 'calcium chloride'], ['h2o', 'water'], ['co2', 'carbon dioxide'], ['h2', 'hydrogen'], ['caso4', 'calcium sulfate']),
        line: 'calcium carbonate + hydrochloric acid → calcium chloride + water + carbon dioxide',
        hint: 'acid + carbonate → salt + water + carbon dioxide. Hydrochloric acid gives chlorides.',
        slips: [
          { value: ['cacl2', 'h2o'], key: 'nogas', msg: 'A carbonate gives one more product: a gas.' },
          { value: ['cacl2', 'h2o', 'h2'], key: 'h2', msg: 'The gas from a carbonate is carbon dioxide. Hydrogen comes from a metal.' },
          { value: ['caso4', 'h2o', 'co2'], key: 'sulfate', msg: 'Sulfates come from sulfuric acid. Stomach acid is hydrochloric acid.' },
        ],
      },
      {
        id: 'burp',
        title: 'Why might he burp afterwards?',
        input: choice('co2', ['co2', 'Carbon dioxide gas forms in his stomach'], ['h2', 'Hydrogen gas forms in his stomach'], ['acid', 'The acid turns into a gas']),
        line: 'Carbon dioxide gas forms in his stomach.',
        hint: 'One of the products is a gas.',
        slips: [{ value: 'h2', key: 'h2', msg: 'A carbonate gives carbon dioxide, not hydrogen.' }],
      },
    ],
  },
  {
    id: 'make_salt', level: 'challenge',
    prompt: 'You want to make zinc chloride and water, and nothing else.',
    steps: [
      {
        id: 'acid',
        title: 'Choose the acid',
        input: choice('hcl', ['hcl', 'Hydrochloric acid'], ['h2so4', 'Sulfuric acid'], ['hno3', 'Nitric acid']),
        line: 'A chloride comes from hydrochloric acid.',
        hint: 'The second word of the salt comes from the acid.',
        slips: [
          { value: 'h2so4', key: 'sulfuric', msg: 'Sulfuric acid makes sulfates.' },
          { value: 'hno3', key: 'nitric', msg: 'Nitric acid makes nitrates.' },
        ],
      },
      {
        id: 'kind',
        title: 'What must react with the acid?',
        sub: 'For a salt and water, and nothing else.',
        input: choice('base', ['base', 'A base: an oxide or a hydroxide'], ['metal', 'A metal'], ['carb', 'A carbonate']),
        line: 'acid + base → salt + water, and nothing else.',
        hint: 'Which of the three reactions gives no gas?',
        slips: [
          { value: 'metal', key: 'metal', msg: 'A metal gives hydrogen, not water.' },
          { value: 'carb', key: 'carb', msg: 'A carbonate gives carbon dioxide as well.' },
        ],
      },
      {
        id: 'pair',
        title: 'Choose the pair',
        input: choice('right', ['right', 'Zinc oxide and hydrochloric acid'], ['metal', 'Zinc and hydrochloric acid'], ['carb', 'Zinc carbonate and hydrochloric acid'], ['sulf', 'Zinc oxide and sulfuric acid']),
        line: 'zinc oxide + hydrochloric acid → zinc chloride + water',
        hint: 'You need the right acid and the right kind of substance.',
        slips: [
          { value: 'metal', key: 'metal', step: 'kind', msg: 'Zinc and hydrochloric acid give off a gas. What kind of substance gives a salt and water only?' },
          { value: 'carb', key: 'carb', step: 'kind', msg: 'Zinc carbonate gives carbon dioxide too. What kind of substance gives nothing else?' },
          { value: 'sulf', key: 'sulf', step: 'acid', msg: 'Zinc oxide and sulfuric acid make zinc sulfate. Which acid makes chlorides?' },
        ],
      },
    ],
  },
];

// Slip keys are reported per item, so each carries its step: "s2.gas" (as Additional Maths does).
const keyed = (item) => ({
  ...item,
  steps: item.steps.map((s, i) => ({ ...s, slips: (s.slips || []).map((sl) => ({ ...sl, key: `s${i + 1}.${sl.key}` })) })),
});

export default {
  title: 'Exam questions',
  intro: 'Exam questions on this topic, one part at a time.',
  items: items.map(keyed),
};
