// IGCSE Chemistry · 6.2 Reactions of Acids and Bases · Exam challenge, played by the step
// engine (unit/src/stepPractice). Bowen, 14 December 2026: the Additional Maths shape, with an
// exam challenge after the topic's own questions.
//
// Four harder exam questions, all `challenge`: only the answer is asked first, and a wrong
// answer opens the step its slip points at.
//   powders     P, Q and R are iron, iron(II) oxide and iron(II) carbonate: which is which,
//               and which reactions are neutralisations? (Practice c2, Source Analysis 1)
//   ammonium    a white solid gives ammonia and leaves sodium sulfate: name it (Practice p5)
//   lithium     lithium carbonate + sulfuric acid from the ions' charges, to the balanced
//               equation (the Equations task gives the formulae; this does not)
//   proton      calcium oxide as a proton acceptor (Questions sq4, Practice c3)
//
// NOTHING GIVEN AWAY (Bowen, 30 November 2026): a step's title and sub say what to do, never
// the result; the reason is in the Hint. English only. Fresh substances: no item is the
// book's Checkup, a deck check or a quiz question. The lithium equation is held to balance by
// tests/igcse-chem.test.mjs (`equations` below). Check: checkStepPractice(set).

const opt = (id, text) => ({ id, text });
const choice = (answer, ...options) => ({ type: 'choice', options: options.map(([id, text]) => opt(id, text)), answer, shuffle: true });
const multi = (answer, ...options) => ({ type: 'multi', options: options.map(([id, text]) => opt(id, text)), answer });

const IRON = [['fe', 'Iron'], ['feo', 'Iron(II) oxide'], ['feco3', 'Iron(II) carbonate']];

const items = [
  {
    id: 'powders', level: 'challenge',
    prompt: 'Powders P, Q and R are iron, iron(II) oxide and iron(II) carbonate, in some order. Each one is added to dilute hydrochloric acid.',
    table: { head: ['Powder', 'What happens'], rows: [['P', 'It fizzes. The gas gives a squeaky pop.'], ['Q', 'It disappears. No fizzing.'], ['R', 'It fizzes. The gas turns limewater milky.']] },
    steps: [
      {
        id: 'p',
        title: 'Which powder is P?',
        input: choice('fe', ...IRON),
        line: 'P is iron: the squeaky pop is hydrogen.',
        hint: 'Which reaction with an acid gives hydrogen?',
        slips: [{ value: 'feco3', key: 'carb', msg: 'A carbonate gives carbon dioxide, and that does not pop.' }],
      },
      {
        id: 'q',
        title: 'Which powder is Q?',
        input: choice('feo', ...IRON),
        line: 'Q is iron(II) oxide: a base gives a salt and water, and no gas.',
        hint: 'Which of the three gives no gas at all?',
        slips: [{ value: 'fe', key: 'metal', msg: 'A metal fizzes with an acid: it gives hydrogen.' }],
      },
      {
        id: 'r',
        title: 'Which powder is R?',
        input: choice('feco3', ...IRON),
        line: 'R is iron(II) carbonate: the gas is carbon dioxide.',
        hint: 'Limewater turns milky with one gas. Which powder gives it?',
        slips: [{ value: 'fe', key: 'metal', msg: 'Iron gives hydrogen. Limewater is the test for carbon dioxide.' }],
      },
      {
        id: 'neut',
        title: 'Which reactions are neutralisations?',
        sub: 'Tap every one.',
        input: multi(['q', 'r'], ['p', 'P'], ['q', 'Q'], ['r', 'R']),
        line: 'Q and R are neutralisations: both give water. P gives hydrogen and no water.',
        hint: 'A neutralisation gives water as well as a salt.',
        slips: [
          { value: ['p', 'q', 'r'], key: 'all', step: 'p', msg: 'P made hydrogen, not water, so it is not a neutralisation.' },
          { value: ['q'], key: 'q_only', step: 'r', msg: 'R gives water as well as carbon dioxide, so it is a neutralisation too.' },
          { value: ['r'], key: 'r_only', step: 'q', msg: 'Q is a base: it gives a salt and water. That is a neutralisation too.' },
          { value: ['p'], key: 'p_only', step: 'p', msg: 'P is the one that is not: it gives hydrogen and no water.' },
        ],
      },
    ],
  },
  {
    id: 'ammonium', level: 'challenge',
    prompt: 'A white solid Y is warmed with sodium hydroxide solution. A gas comes off and turns damp red litmus paper blue. Sodium sulfate is left in the tube.',
    steps: [
      {
        id: 'gas',
        title: 'Name the gas',
        input: choice('nh3', ['nh3', 'Ammonia'], ['h2', 'Hydrogen'], ['co2', 'Carbon dioxide']),
        line: 'The gas is ammonia: it turns damp red litmus blue.',
        hint: 'Which gas is alkaline?',
        slips: [{ value: 'co2', key: 'co2', msg: 'Carbon dioxide turns limewater milky. It does not turn red litmus blue.' }],
      },
      {
        id: 'kind',
        title: 'What kind of compound is Y?',
        input: choice('amm', ['amm', 'An ammonium salt'], ['carb', 'A carbonate'], ['acid', 'An acid']),
        line: 'alkali + ammonium salt → salt + water + ammonia, so Y is an ammonium salt.',
        hint: 'Which reaction of an alkali gives ammonia?',
        slips: [{ value: 'carb', key: 'carb', msg: 'A carbonate gives carbon dioxide with an acid. This gas is ammonia.' }],
      },
      {
        id: 'sulfate',
        title: 'Where did the sulfate come from?',
        input: choice('y', ['y', 'From Y'], ['naoh', 'From the sodium hydroxide'], ['air', 'From the air']),
        line: 'Sodium hydroxide has no sulfate in it, so the sulfate came from Y.',
        hint: 'Sodium hydroxide is NaOH. Is there any sulfate in it?',
        slips: [{ value: 'naoh', key: 'naoh', msg: 'Sodium hydroxide is NaOH: sodium, oxygen and hydrogen. No sulfate.' }],
      },
      {
        id: 'name',
        title: 'Name Y',
        input: choice('amso4', ['amso4', 'Ammonium sulfate'], ['amcl', 'Ammonium chloride'], ['naso4', 'Sodium sulfate'], ['amno3', 'Ammonium nitrate']),
        line: 'Y is ammonium sulfate.',
        hint: 'Y gave off ammonia, and it left a sulfate behind.',
        slips: [
          { value: 'amcl', key: 'chloride', step: 'sulfate', msg: 'Sodium sulfate was left. The sulfate came from Y, so Y is a sulfate.' },
          { value: 'amno3', key: 'nitrate', step: 'sulfate', msg: 'Sodium sulfate was left. The sulfate came from Y, so Y is a sulfate.' },
          { value: 'naso4', key: 'product', step: 'kind', msg: 'Sodium sulfate is what was left at the end. Y gave off ammonia, so Y is an ammonium salt.' },
        ],
      },
    ],
  },
  {
    id: 'lithium', level: 'challenge',
    prompt: 'Lithium carbonate reacts with dilute sulfuric acid. A lithium ion is Li⁺, a carbonate ion is CO₃²⁻ and a sulfate ion is SO₄²⁻. Choose the balanced equation.',
    steps: [
      {
        id: 'products',
        title: 'Name the products',
        sub: 'Tap every one.',
        input: multi(['salt', 'water', 'co2'], ['salt', 'lithium sulfate'], ['water', 'water'], ['co2', 'carbon dioxide'], ['h2', 'hydrogen']),
        line: 'acid + carbonate → salt + water + carbon dioxide',
        hint: 'Which of the three acid reactions is this?',
        slips: [{ value: ['salt', 'h2'], key: 'h2', msg: 'Hydrogen comes from a metal. A carbonate gives water and carbon dioxide.' }],
      },
      {
        id: 'carbonate',
        title: 'The formula of lithium carbonate',
        input: choice('li2co3', ['li2co3', 'Li₂CO₃'], ['lico3', 'LiCO₃'], ['li_co3_2', 'Li(CO₃)₂']),
        line: 'Two Li⁺ balance one CO₃²⁻: Li₂CO₃.',
        hint: 'The charges must add up to zero. Li⁺ is 1+ and CO₃²⁻ is 2−.',
        slips: [{ value: 'lico3', key: 'one', msg: 'One Li⁺ is 1+ and one CO₃²⁻ is 2−. That leaves 1− over.' }],
      },
      {
        id: 'sulfate',
        title: 'The formula of lithium sulfate',
        input: choice('li2so4', ['li2so4', 'Li₂SO₄'], ['liso4', 'LiSO₄'], ['li2s', 'Li₂S']),
        line: 'Two Li⁺ balance one SO₄²⁻: Li₂SO₄.',
        hint: 'SO₄²⁻ is 2−, like the carbonate ion.',
        slips: [
          { value: 'liso4', key: 'one', msg: 'One Li⁺ is 1+ and one SO₄²⁻ is 2−. That leaves 1− over.' },
          { value: 'li2s', key: 'sulfide', msg: 'Li₂S is lithium sulfide: no oxygen. A sulfate is SO₄.' },
        ],
      },
      {
        id: 'equation',
        title: 'Choose the balanced equation',
        input: choice('right',
          ['right', 'Li₂CO₃ + H₂SO₄ → Li₂SO₄ + H₂O + CO₂'],
          ['one', 'LiCO₃ + H₂SO₄ → LiSO₄ + H₂O + CO₂'],
          ['hyd', 'Li₂CO₃ + H₂SO₄ → Li₂SO₄ + H₂ + CO₂'],
          ['two', 'Li₂CO₃ + 2H₂SO₄ → Li₂SO₄ + H₂O + CO₂']),
        line: 'Li₂CO₃ + H₂SO₄ → Li₂SO₄ + H₂O + CO₂',
        hint: 'Get each formula right from the charges, then count every atom on each side.',
        slips: [
          { value: 'one', key: 'charges', step: 'carbonate', msg: 'LiCO₃ does not balance the charges: Li⁺ is 1+ and CO₃²⁻ is 2−.' },
          { value: 'hyd', key: 'hydrogen', step: 'products', msg: 'A carbonate gives water, not hydrogen.' },
          { value: 'two', key: 'count', msg: 'Count the S atoms: two on the left, one on the right.' },
        ],
      },
    ],
  },
  {
    id: 'proton', level: 'challenge',
    prompt: 'Calcium oxide does not dissolve in water, but it still neutralises dilute hydrochloric acid. Explain why calcium oxide is called a proton acceptor.',
    steps: [
      {
        id: 'hion',
        title: 'What is a hydrogen ion?',
        input: choice('proton', ['proton', 'A hydrogen atom that has lost its electron: just a proton'], ['gained', 'A hydrogen atom with an extra electron'], ['neutron', 'A proton and a neutron']),
        line: 'H⁺ is a hydrogen atom without its electron: just a proton.',
        hint: 'A hydrogen atom has one proton and one electron. What does the + charge tell you?',
        slips: [{ value: 'gained', key: 'gained', msg: 'An extra electron would make it negative. H⁺ is positive.' }],
      },
      {
        id: 'which',
        title: 'Which ion in calcium oxide takes them?',
        input: choice('o', ['o', 'O²⁻'], ['ca', 'Ca²⁺'], ['oh', 'OH⁻']),
        line: 'The oxide ions take the H⁺ ions: 2H⁺ + O²⁻ → H₂O.',
        hint: 'Calcium oxide is a lattice of two kinds of ion. Opposite charges attract.',
        slips: [
          { value: 'ca', key: 'ca', msg: 'Ca²⁺ is positive, like H⁺. It does not attract them.' },
          { value: 'oh', key: 'oh', msg: 'Calcium oxide has no hydroxide ions. It is made of Ca²⁺ and O²⁻.' },
        ],
      },
      {
        id: 'why',
        title: 'Choose the explanation',
        input: choice('right',
          ['right', 'Its oxide ions take protons (H⁺) from the acid and make water'],
          ['donor', 'It gives protons to the acid'],
          ['dissolves', 'It dissolves and makes OH⁻ ions'],
          ['chloride', 'Its calcium ions take the chloride ions']),
        line: 'Its oxide ions take protons from the acid, so it is a proton acceptor: a base.',
        hint: 'To accept is to take. What does it take, and which of its ions takes it?',
        slips: [
          { value: 'donor', key: 'donor', step: 'hion', msg: 'Giving protons is what an acid does. A proton acceptor takes them.' },
          { value: 'dissolves', key: 'dissolves', step: 'which', msg: 'Calcium oxide does not dissolve, and it has no OH⁻ ions.' },
          { value: 'chloride', key: 'chloride', step: 'which', msg: 'The chloride ions are spectators. It is the H⁺ ions that are taken.' },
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
  title: 'Exam challenge',
  items: items.map(keyed),
};

// The lithium question's answer as formulae, for tests/igcse-chem.test.mjs to balance.
export const equations = {
  lithium: {
    reactants: [{ formula: 'Li2CO3', coeff: 1 }, { formula: 'H2SO4', coeff: 1 }],
    products: [{ formula: 'Li2SO4', coeff: 1 }, { formula: 'H2O', coeff: 1 }, { formula: 'CO2', coeff: 1 }],
  },
};
