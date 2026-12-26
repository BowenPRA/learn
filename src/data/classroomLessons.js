// Mr. Bowen's classroom decks, shown in PRA Learn exactly as he teaches them (Bowen,
// 6 November 2026: "the full, high quality classroom experience", not a review pack).
//
// Each lesson is a folder in classroom/content/<course>/<slug>/ (moved from
// BowenPRA/classroom on 10 Nov 2026 and edited here since; classroom/README.md), and
// opens on PRA Learn's classroom page: /classroom/#/lesson/<course>/<slug>. This list
// is what students and staff can open and what the home pages show. Keep it in
// teaching order (oldest first); the pages show the newest first.
// `npm run check:lessons` (part of npm test) fails when it and the folders disagree.
//
//   course    the course folder (classroom/content/<course>/)
//   slug      the lesson folder (classroom/content/<course>/<slug>/)
//   classKey  the PRA Learn class it belongs to ('science:Year 7'); a student sees
//             the lessons of their year group
//   unit      the label the deck shows before the title ('3.4', '3.4 Lab')
//   title, subtitle  as in the deck's meta (the check fails when they drift);
//             titleVn / subtitleVn for the Vietnamese page, when there are any
//   teacher   who teaches it, shown on the card
//   staffOnly true: listed for staff only, never on a student's home (the class
//             follows along on the unit's own notes instead)
export const CLASSROOM_LESSONS = [
  {
    course: 'y7-math', slug: 'U01_1', classKey: 'math:Year 7', unit: '1.1', teacher: 'Mr. Bowen',
    title: 'Adding & Subtracting Integers',
  },
  {
    course: 'y7-math', slug: 'U01_2', classKey: 'math:Year 7', unit: '1.2', teacher: 'Mr. Bowen',
    title: 'Multiplying & Dividing Integers',
  },
  {
    course: 'y7-math', slug: 'U01_3', classKey: 'math:Year 7', unit: '1.3', teacher: 'Mr. Bowen',
    title: 'Lowest Common Multiples',
  },
  {
    course: 'y7-math', slug: 'U01_4', classKey: 'math:Year 7', unit: '1.4', teacher: 'Mr. Bowen',
    title: 'Highest Common Factors',
  },
  {
    course: 'y7-math', slug: 'U01_5', classKey: 'math:Year 7', unit: '1.5', teacher: 'Mr. Bowen',
    title: 'Tests for Divisibility',
  },
  {
    course: 'y7-math', slug: 'U01_6', classKey: 'math:Year 7', unit: '1.6', teacher: 'Mr. Bowen',
    title: 'Square Roots & Cube Roots',
  },
  {
    course: 'y7-math', slug: 'U02_1', classKey: 'math:Year 7', unit: '2.1', teacher: 'Mr. Bowen',
    title: 'Constructing Expressions',
  },
  {
    course: 'y7-math', slug: 'U02_2', classKey: 'math:Year 7', unit: '2.2', teacher: 'Mr. Bowen',
    title: 'Using Expressions and Formulae',
  },
  {
    course: 'y7-math', slug: 'T01_formula-machine', classKey: 'math:Year 7', unit: 'T1', teacher: 'Mr. Bowen',
    title: 'Task: The Formula Machine',
  },
  {
    course: 'y7-math', slug: 'T02_girl-math', classKey: 'math:Year 7', unit: 'T2', teacher: 'Mr. Bowen',
    title: 'Girl Math',
  },
  {
    course: 'y7-math', slug: 'U02_3', classKey: 'math:Year 7', unit: '2.3', teacher: 'Mr. Bowen',
    title: 'Collecting Like Terms',
  },
  {
    course: 'y7-math', slug: 'U02_4', classKey: 'math:Year 7', unit: '2.4', teacher: 'Mr. Bowen',
    title: 'Expanding Brackets',
  },
  {
    course: 'y7-math', slug: 'U02_5', classKey: 'math:Year 7', unit: '2.5', teacher: 'Mr. Bowen',
    title: 'Constructing & Solving Equations',
  },
  {
    course: 'y7-math', slug: 'U02_6', classKey: 'math:Year 7', unit: '2.6', teacher: 'Mr. Bowen',
    title: 'Inequalities',
  },
  {
    course: 'y7-math', slug: 'U03_1_2', classKey: 'math:Year 7', unit: '3.1–3.2', teacher: 'Mr. Bowen',
    title: 'Place Value and Rounding',
    subtitle: 'Powers of 10, and how exact an answer has to be',
  },
  {
    course: 'y7-math', slug: 'T03_poster-showcase', classKey: 'math:Year 7', unit: 'T3', teacher: 'Mr. Bowen',
    title: 'Task: The Maths Poster',
    subtitle: 'End-of-Quarter showcase · Thursday 8 October, 3:30–4:15',
  },
  {
    course: 'y7-math', slug: 'U04_1_4', classKey: 'math:Year 7', unit: '4.1–4.4', teacher: 'Mr. Bowen',
    title: 'Decimals',
    subtitle: 'Compare, add, subtract, multiply and divide — and where the point goes',
  },
  {
    course: 'y7-math', slug: 'U04_5', classKey: 'math:Year 7', unit: '4.5', teacher: 'Mr. Bowen',
    title: 'Making Calculations Easier',
    subtitle: 'Same answer, less work',
  },
  {
    course: 'y7-math', slug: 'U04_review', classKey: 'math:Year 7', unit: '4 Review', teacher: 'Mr. Bowen',
    title: 'Bigger Numbers, Real Problems',
    subtitle: 'Unit 4 consolidation — × and ÷ by 2-digit numbers, money, the mean',
  },
  {
    course: 'y7-math', slug: 'U05_1', classKey: 'math:Year 7', unit: '5.1', teacher: 'Mr. Bowen',
    title: 'A Sum of 360°',
    subtitle: 'Angles on a line, round a point and in a quadrilateral',
  },
  {
    course: 'y7-math', slug: 'U05_2', classKey: 'math:Year 7', unit: '5.2', teacher: 'Mr. Bowen',
    title: 'Intersecting Lines',
    subtitle: 'X, F and Z: vertically opposite, corresponding and alternate angles',
  },
  {
    course: 'y7-math', slug: 'U05_3', classKey: 'math:Year 7', unit: '5.3', teacher: 'Mr. Bowen',
    title: 'Drawing Lines and Quadrilaterals',
    subtitle: 'A protractor, a ruler and a set square: right angles, parallel lines and four-sided shapes, drawn and checked',
  },
  {
    course: 'y7-math', slug: 'U06_1', classKey: 'math:Year 7', unit: '6.1', teacher: 'Mr. Bowen',
    title: 'Conducting an Investigation',
    subtitle: 'Words, counts and measures: ask a good question, collect the class’s answers, and test a prediction',
  },
  {
    course: 'y7-math', slug: 'U06_2', classKey: 'math:Year 7', unit: '6.2', teacher: 'Mr. Bowen',
    title: 'Taking a Sample',
    subtitle: 'Ask some, learn about everyone: a fair sample, chosen at random, and big enough to trust',
  },
  {
    course: 'y7-math', slug: 'U07_1a', classKey: 'math:Year 7', unit: '7.1a', teacher: 'Mr. Bowen',
    title: 'Fractions and Mixed Numbers',
    subtitle: 'Say it, cut it, count the wholes: equivalent fractions, improper fractions and mixed numbers',
  },
  {
    course: 'y7-math', slug: 'U07_2a', classKey: 'math:Year 7', unit: '7.2a', teacher: 'Mr. Bowen',
    title: 'Adding Fractions',
    subtitle: 'Count the pieces: the same denominator, the simplest form, and a common denominator from the LCM',
  },
  {
    course: 'y7-math', slug: 'U07_2', classKey: 'math:Year 7', unit: '7.2b', teacher: 'Mr. Bowen',
    title: 'Adding Mixed Numbers',
    subtitle: 'Wholes, then fractions: simplest form, a new whole, and making the bottoms the same',
  },
  {
    course: 'y7-math', slug: 'U07_3', classKey: 'math:Year 7', unit: '7.3', teacher: 'Mr. Bowen',
    title: 'Multiplying Fractions',
    subtitle: 'A part of a part: of means times, tops times tops, bottoms times bottoms, then cancel',
  },
  {
    course: 'y7-math', slug: 'U07_4', classKey: 'math:Year 7', unit: '7.4', teacher: 'Mr. Bowen',
    title: 'Dividing Fractions',
    subtitle: 'How many fit? Turn the second fraction upside down, then multiply',
  },
  {
    course: 'y7-math', slug: 'U07_5', classKey: 'math:Year 7', unit: '7.5', teacher: 'Mr. Bowen',
    title: 'Easier Fraction Calculations',
    subtitle: 'A fraction of a big number: split the bottom into factors, find one part first, or make the bottom 10',
  },
  {
    course: 'y7-math', slug: 'U08_1', classKey: 'math:Year 7', unit: '8.1', teacher: 'Mr. Bowen',
    title: 'Symmetry of 2D Shapes',
    subtitle: 'Lines of symmetry by folding; rotational symmetry and its order by turning tracing paper',
  },
  {
    course: 'y7-math', slug: 'U08_2', classKey: 'math:Year 7', unit: '8.2', teacher: 'Mr. Bowen',
    title: 'Circles and Polygons',
    subtitle: 'Chords and tangents on a circle; polygon names, regular polygons and their symmetry',
  },
  {
    course: 'y7-math', slug: 'U08_showcase', classKey: 'math:Year 7', unit: '8', teacher: 'Mr. Bowen',
    title: 'Task: Make a Model',
    subtitle: 'Quarter 2 showcase · Monday 14 December, 3:30–4:15',
  },
  {
    course: 'y7-math', slug: 'U08_4', classKey: 'math:Year 7', unit: '8.4', teacher: 'Mr. Bowen',
    title: '3D Shapes',
    subtitle: 'Faces, edges and vertices; prisms, pyramids and curved shapes; top, front and side views',
  },
  {
    course: 'y7-math', slug: 'U09_1', classKey: 'math:Year 7', unit: '9.1', teacher: 'Mr. Bowen',
    title: 'Generating Sequences',
    subtitle: 'Terms and term-to-term rules; finite and infinite sequences; a sheet of paper folded to the Moon',
  },
  {
    course: 'y7-math', slug: 'U09_2', classKey: 'math:Year 7', unit: '9.2', teacher: 'Mr. Bowen',
    title: 'Sequences of Patterns',
    subtitle: 'Shapes that grow by a rule: count them, put them in a table, and find pattern 10 without drawing it',
  },
  {
    course: 'y7-math', slug: 'U09_3', classKey: 'math:Year 7', unit: '9.3', teacher: 'Mr. Bowen',
    title: 'Using the nth Term',
    subtitle: 'From the position number straight to the term: 6n, n + 9, and the 100th term in one step',
  },
  {
    course: 'y7-science', slug: 'U00_1', classKey: 'science:Year 7', unit: 'Day 1', teacher: 'Mr. Bowen', hidden: true,
    title: 'Day One: Welcome to Year 7',
    subtitle: 'Homeroom · Science — Tue 4 Aug 2026',
  },
  {
    course: 'y7-science', slug: 'U01_1', classKey: 'science:Year 7', unit: '1.1', teacher: 'Mr. Bowen',
    title: 'Cells: The Building Blocks of Life',
  },
  {
    course: 'y7-science', slug: 'U01_2', classKey: 'science:Year 7', unit: '1.2', teacher: 'Mr. Bowen',
    title: 'Animal Cells: What You Are Made Of',
  },
  {
    course: 'y7-science', slug: 'U01_3', classKey: 'science:Year 7', unit: '1.3', teacher: 'Mr. Bowen',
    title: 'Specialised Cells: Built for the Job',
  },
  {
    course: 'y7-science', slug: 'U01_4', classKey: 'science:Year 7', unit: '1.4', teacher: 'Mr. Bowen',
    title: 'Cells, Tissues and Organs',
  },
  {
    course: 'y7-science', slug: 'U00_2', classKey: 'science:Year 7', unit: 'Lab 1', teacher: 'Mr. Bowen',
    title: 'Accuracy and Precision',
    subtitle: 'Scientific Enquiry — 3 stations, 20 minutes each',
  },
  {
    course: 'y7-science', slug: 'U00_3', classKey: 'science:Year 7', unit: 'P1', teacher: 'Mr. Bowen',
    title: 'Hanging Window Planters',
    subtitle: 'A tiny recycled-cup garden for the classroom window',
  },
  {
    course: 'y7-science', slug: 'U02_1a', classKey: 'science:Year 7', unit: '2.1a', teacher: 'Mr. Bowen',
    title: 'Solids, Liquids and Gases',
  },
  {
    course: 'y7-science', slug: 'U02_1b', classKey: 'science:Year 7', unit: '2.1b', teacher: 'Mr. Bowen',
    title: 'Particle Theory',
  },
  {
    course: 'y7-science', slug: 'U02_2a', classKey: 'science:Year 7', unit: '2.2a', teacher: 'Mr. Bowen',
    title: 'Changes of State',
  },
  {
    course: 'y7-science', slug: 'U02_2b', classKey: 'science:Year 7', unit: '2.2b', teacher: 'Mr. Bowen',
    title: 'Measuring, and Heating Water',
  },
  {
    course: 'y7-science', slug: 'U02_model_states', classKey: 'science:Year 7', unit: 'Model', teacher: 'Mr. Bowen',
    title: 'Heating & Cooling: A Particle Model',
  },
  {
    course: 'y7-science', slug: 'U02_3', classKey: 'science:Year 7', unit: '2.3', teacher: 'Mr. Bowen',
    title: 'Explaining Changes of State',
  },
  {
    course: 'y7-science', slug: 'U02_4', classKey: 'science:Year 7', unit: '2.4', teacher: 'Mr. Bowen',
    title: 'The Water Cycle',
  },
  {
    course: 'y7-science', slug: 'U02_5', classKey: 'science:Year 7', unit: '2.5', teacher: 'Mr. Bowen',
    title: 'Atoms, Elements and the Periodic Table',
  },
  {
    course: 'y7-science', slug: 'U02_first20', classKey: 'science:Year 7', unit: '2.5+', teacher: 'Mr. Bowen',
    title: 'The First 20 Elements',
  },
  {
    course: 'y7-science', slug: 'U02_6', classKey: 'science:Year 7', unit: '2.6', teacher: 'Mr. Bowen',
    title: 'Compounds and Formulae',
  },
  {
    course: 'y7-science', slug: 'U02_7', classKey: 'science:Year 7', unit: '2.7', teacher: 'Mr. Bowen',
    title: 'Compounds and Mixtures',
  },
  {
    course: 'y7-science', slug: 'U02_8', classKey: 'science:Year 7', unit: '2.8', teacher: 'Mr. Bowen',
    title: 'Acids and Bases',
  },
  {
    course: 'y7-science', slug: 'U03_1', classKey: 'science:Year 7', unit: '3.1', teacher: 'Mr. Bowen',
    title: 'Gravity, Weight and Mass',
    subtitle: 'Do heavy things fall faster? Galileo, the Moon, and the newton',
  },
  {
    course: 'y7-science', slug: 'U03_lab', classKey: 'science:Year 7', unit: '3.1 Lab', teacher: 'Mr. Bowen',
    title: 'Designing a Lab',
    subtitle: 'Do heavy things fall faster? How do you time a fall?',
  },
  {
    course: 'y7-science', slug: 'U03_2', classKey: 'science:Year 7', unit: '3.2', teacher: 'Mr. Bowen',
    title: 'Formation of the Solar System',
    subtitle: 'Nobody was there — so how do we know? A cloud of dust, gravity, and one spinning disc',
  },
  {
    course: 'y7-science', slug: 'U03_models', classKey: 'science:Year 7', unit: 'Models', teacher: 'Mr. Bowen',
    title: 'Models: Space',
    subtitle: 'The Solar System to scale, and how it formed',
  },
  {
    course: 'y7-science', slug: 'U03_coffee', classKey: 'science:Year 7', unit: 'Models', teacher: 'Mr. Bowen',
    title: 'Coffee, Carbon and Stars',
    subtitle: 'Half-life, carbon dating and the Sun’s age: different speeds, the same maths',
  },
  {
    course: 'y7-science', slug: 'U03_earth', classKey: 'science:Year 7', unit: 'Models', teacher: 'Mr. Bowen',
    title: 'How Old Is the Earth?',
    subtitle: 'Longer clocks: crystals, meteorites, and three methods that agree',
  },
  {
    course: 'y7-science', slug: 'U03_3', classKey: 'science:Year 7', unit: '3.3', teacher: 'Mr. Bowen',
    title: 'Movement in Space',
    subtitle: 'Let go of the string: what keeps the planets going round, and why nothing slows them down',
  },
  {
    course: 'y7-science', slug: 'U03_4', classKey: 'science:Year 7', unit: '3.4', teacher: 'Mr. Bowen',
    title: 'Tides',
    subtitle: 'The Moon pulls, the Earth spins, the Sun helps: why the sea goes up and down twice a day',
  },
  {
    course: 'y7-science', slug: 'U03_5', classKey: 'science:Year 7', unit: '3.5', teacher: 'Mr. Bowen',
    title: 'Energy',
    subtitle: 'How much, what kind, how long: joules, the five stores and three transfers, and which stores last',
  },
  {
    course: 'y7-science', slug: 'U03_6', classKey: 'science:Year 7', unit: '3.6', teacher: 'Mr. Bowen',
    title: 'Changes in Energy',
    subtitle: 'Change it, draw it, follow it: events and processes, energy-change diagrams, and where the heat goes',
  },
  {
    course: 'y7-science', slug: 'U03_7', classKey: 'science:Year 7', unit: '3.7', teacher: 'Mr. Bowen',
    title: 'Where Does Energy Go?',
    subtitle: 'Sort it, count it, chase it: useful and wasted energy, the two lamps, and energy that spreads out for good',
  },
  {
    course: 'y7-science', slug: 'U03_tidelab', classKey: 'science:Year 7', unit: '3.4 Lab', teacher: 'Mr. Bowen',
    title: 'The River Tide Lab',
    subtitle: 'Two weeks of our river: read the pole, fill in the table, graph the tide',
  },
  {
    course: 'y7-science', slug: 'U04_1', classKey: 'science:Year 7', unit: '4.1', teacher: 'Mr. Bowen',
    title: 'Characteristics of Living Organisms',
    subtitle: 'Is it alive? Spot it, name them, test it: organisms, the seven characteristics (MRS GREN) in a polar bear and a plant, and why a car is not alive',
  },
  {
    course: 'y7-science', slug: 'U04_2', classKey: 'science:Year 7', unit: '4.2', teacher: 'Mr. Bowen',
    title: 'Viruses',
    subtitle: 'Is a virus alive? Look inside (protein coat, pegs, RNA, seen with an electron microscope), follow a flu virus into a cell (replication), and decide with the seven characteristics',
  },
  {
    course: 'y7-science', slug: 'U04_3', classKey: 'science:Year 7', unit: '4.3', teacher: 'Mr. Bowen',
    title: 'What Is a Species?',
    subtitle: 'Compare, name, test: two elephants, species and variation, and why a lion and a tiger are two species (fertile offspring)',
  },
  {
    course: 'y7-science', slug: 'U04_4', classKey: 'science:Year 7', unit: '4.4', teacher: 'Mr. Bowen',
    title: 'Using Keys',
    subtitle: 'Ask, follow, rewrite: yes-or-no questions, the dichotomous key on page 139, and the same key written as numbered pairs',
  },
  {
    course: 'y7-science', slug: 'U04_5', classKey: 'science:Year 7', unit: '4.5', teacher: 'Mr. Bowen',
    title: 'Constructing Keys',
    subtitle: 'Choose, build, test and fix: good key questions, splitting in two, and a key for four cats that a partner tests',
  },
  {
    course: 'y7-science', slug: 'U04_classkey', classKey: 'science:Year 7', unit: '4.5+', teacher: 'Mr. Bowen',
    title: 'Our Class Key',
    subtitle: 'Build, test and copy a dichotomous key for the people in our class',
  },
  {
    course: 'y7-science', slug: 'U05_1', classKey: 'science:Year 7', unit: '5.1', teacher: 'Mr. Bowen',
    title: 'Metals and Non-metals',
    subtitle: 'Test, name and use: what metals can do, how non-metals are different, and the right material for a job',
  },
  {
    course: 'y7-science', slug: 'U05_2', classKey: 'science:Year 7', unit: '5.2', teacher: 'Mr. Bowen',
    title: 'Comparing Metals and Non-metals',
    subtitle: 'Compare, test and use clues: the two sides of the table, a test circuit, the odd ones out, and melting and boiling points',
  },
  {
    course: 'y7-science', slug: 'U05_3', classKey: 'science:Year 7', unit: '5.3', teacher: 'Mr. Bowen',
    title: 'Metal Mixtures',
    subtitle: 'Mix, explain and use: what an alloy is, why its atoms make it harder, and the right alloy for a job',
  },
  {
    course: 'y7-science', slug: 'U05_4', classKey: 'science:Year 7', unit: '5.4', teacher: 'Mr. Bowen',
    title: 'Separating Mixtures',
    subtitle: 'Spot, choose and stay safe: a property that is different, filter paper, the evaporating basin and the condenser',
  },
  {
    course: 'y7-science', slug: 'U05_5', classKey: 'science:Year 7', unit: '5.5', teacher: 'Mr. Bowen',
    title: 'Acids and Alkalis',
    subtitle: 'Spot, stay safe and read the signs: sour foods and cleaners, corrosive and harmful, and the eight hazard signs',
  },
  {
    course: 'y7-science', slug: 'U06_1', classKey: 'science:Year 7', unit: '6.1', teacher: 'Mr. Bowen',
    title: 'Sound Waves',
    subtitle: 'Something vibrates, the push travels, the air stays: what a sound wave is, loud and quiet, high and low, and why space is silent',
  },
  {
    course: 'y7-science', slug: 'U06_2', classKey: 'science:Year 7', unit: '6.2', teacher: 'Mr. Bowen',
    title: 'Reflections of Sound',
    subtitle: 'Why you hear yourself again in a cave: a trumpet and a canyon, a bat in the dark, a boat on the sea, and how to stop an echo',
  },
  {
    course: 'y7-science', slug: 'U06_3', classKey: 'science:Year 7', unit: '6.3', teacher: 'Mr. Bowen',
    title: 'Structure of the Earth',
    subtitle: 'What is under your feet, and why it moves: a journey to the centre, three clues, 225 million years on one map, and a lake of lava',
  },
  {
    course: 'y7-science', slug: 'U06_4', classKey: 'science:Year 7', unit: '6.4', teacher: 'Mr. Bowen',
    title: 'Changes in the Earth',
    subtitle: 'Push, burst and shake: real earthquakes on a map, a shell on top of a mountain, a volcano that grows, and plates that stick, then slip',
  },
  {
    course: 'y7-science', slug: 'U06_5', classKey: 'science:Year 7', unit: '6.5', teacher: 'Mr. Bowen',
    title: 'Solar and Lunar Eclipses',
    subtitle: 'Make a shadow, hide the Sun and darken the Moon: why day can go dark, why the Moon goes red, and why it does not happen every month',
  },
  // Upper Secondary English: Mr Bowen's class deck for each unit's notes (20 Nov 2026).
  // Staff only (Bowen: no new task for students; they follow on the unit's notes).
  {
    course: 'upper-english', slug: 'U01', classKey: 'english:Upper Secondary', unit: '1', teacher: 'Mr. Bowen', staffOnly: true,
    title: 'Complete Sentences',
    subtitle: 'Fragments, run-ons and comma splices, and four ways to fix them',
  },
  // Staff only, like Unit 1's (Bowen, 21 November 2026). Two 30-minute decks since
  // 25 November 2026 (more agreement and tense): U02 Part 1, U02b Part 2.
  {
    course: 'upper-english', slug: 'U02', classKey: 'english:Upper Secondary', unit: '2a', teacher: 'Mr. Bowen', staffOnly: true,
    title: 'Be and Agreement',
    subtitle: 'The verb be, the -s of he / she / it, the real subject, and there is / there are',
  },
  {
    course: 'upper-english', slug: 'U02b', classKey: 'english:Upper Secondary', unit: '2b', teacher: 'Mr. Bowen', staffOnly: true,
    title: 'Tense',
    subtitle: 'Every day, right now, finished or later: the time word picks the tense',
  },
  // Staff only, like Units 1 and 2 (Bowen, 21 November 2026).
  {
    course: 'upper-english', slug: 'U03', classKey: 'english:Upper Secondary', unit: '3', teacher: 'Mr. Bowen', staffOnly: true,
    title: 'Nouns and Articles',
    subtitle: 'One or more, count it or not, and a / an / the or nothing',
  },
  // Upper Secondary Maths: class deck for Unit 2's notes, staff only like the English
  // ones (Bowen, 25 November 2026).
  {
    course: 'upper-math', slug: 'U02', classKey: 'math:Upper Secondary', unit: '2', teacher: 'Mr. Bowen', staffOnly: true,
    title: 'Formulas',
    subtitle: 'Put the numbers in, change the subject, then use it',
  },
]

// Games the teacher runs on the projector, from classroom/content/games/<slug>/.
// STAFF ONLY: a game holds every answer, so these are never in a student's list,
// and classroom/main.jsx sends anyone but staff back to the home page. The teacher
// home lists them under "Classroom games". Jeopardy moved here from
// BowenPRA/classroom on 13 Nov 2026 (Bowen: all 14 boards, staff only), Guess
// Who on 16 Nov 2026 (Bowen: an animal board from Science 4.4, a plain look, no
// student faces yet).
export const CLASSROOM_GAMES = [
  {
    course: 'games', slug: 'G02_jeopardy',
    title: 'Jeopardy',
    titleVn: 'Jeopardy',
    subtitle: '14 boards: ten Year 7 (Maths and Science units, the newest in English and French), Kindergarten & Year 1, Year 1 pictures, and two Teens boards',
    subtitleVn: '14 bảng: mười bảng Year 7 (các chương Toán và Khoa học, bảng mới nhất có tiếng Anh và tiếng Pháp), Mẫu giáo & Year 1, Year 1 bằng hình, và hai bảng cho lớp Teens',
  },
  {
    course: 'games', slug: 'G05_guess-who',
    title: 'Guess Who?',
    titleVn: 'Guess Who?',
    subtitle: 'Yes-or-no questions, one guess, Riverbucks: 36 animals (Science 4.4 Using keys and more) in a jungle, or 24 monsters under the stars. English and French; you answer on your phone',
    subtitleVn: 'Câu hỏi có-hay-không, một lần đoán, Riverbucks: 36 con vật (Science 4.4 Using keys và thêm nữa) trong rừng, hoặc 24 quái vật dưới bầu trời sao. Tiếng Anh và tiếng Pháp; giáo viên trả lời trên điện thoại',
  },
  {
    course: 'games', slug: 'G06_guess-the-teacher',
    title: 'Guess the Teacher',
    titleVn: 'Đoán giáo viên',
    subtitle: 'Five emojis, one teacher: families join on their phones with the QR code and type the name. Faster answers score more, with a live leaderboard and a podium',
    subtitleVn: 'Năm emoji, một giáo viên: phụ huynh và học viên quét mã QR, nhập tên giáo viên trên điện thoại. Trả lời càng nhanh càng nhiều điểm, có bảng xếp hạng',
  },
  {
    course: 'games', slug: 'G07_memory-hunt',
    title: 'Memory Photo Safari',
    titleVn: 'Săn ảnh kỷ niệm',
    subtitle: 'A scavenger hunt round campus for families: small QR signs for this quarter’s memories, clues, photos from the Palm River Post, points for every memory found, a bonus question at each, and a leaderboard on the TV. Edit the memories and print the signs here',
    subtitleVn: 'Trò chơi tìm kho báu quanh trung tâm cho cả gia đình: mã QR nhỏ cho những ký ức trong quý, gợi ý, ảnh từ bản tin Palm River Post, điểm cho mỗi ký ức tìm được, một câu hỏi thưởng ở mỗi điểm và bảng xếp hạng trên TV',
  },
  {
    course: 'games', slug: 'G08_y7-slideshow',
    title: 'Year 7 Quarter 2 slideshow',
    titleVn: 'Trình chiếu ảnh Year 7, Quý 2',
    subtitle: 'This quarter’s Year 7 photos for the classroom TV: a welcome for the families, then each part of the quarter, crossfading round and round. Hide any photo before the families arrive',
    subtitleVn: 'Ảnh Year 7 trong quý này trên TV lớp học: lời chào phụ huynh, rồi từng phần của quý, tự chạy lặp lại. Có thể ẩn ảnh trước khi phụ huynh đến',
  },
]

/** Where a classroom lesson opens: its own page, outside PRA Learn's hash routes.
 *  The address's ?demo travels with it, so the demo stays the demo. */
export const classroomHref = (lesson, search = '') =>
  `${import.meta.env?.BASE_URL || '/'}classroom/${search}#/lesson/${lesson.course}/${lesson.slug}`

/** The teacher's plan for a classroom lesson (staff only), on the same page. Keeps ?demo. */
export const classroomPlanHref = (lesson, search = '') =>
  `${import.meta.env?.BASE_URL || '/'}classroom/${search}#/plan/${lesson.course}/${lesson.slug}`

// ---------------------------------------------------------------------------
// How the pages list the lessons: by class (subject), then by book unit, newest
// unit first and newest lesson first inside it, as the classroom's course page did
// (BowenPRA/classroom src/lib/listing.js unitGroups).

// The book's unit names by course and unit number, [English, Vietnamese], from the
// classroom's content/courses.js. A unit not named here is headed by its number only.
export const CLASSROOM_UNIT_NAMES = {
  'y7-math': {
    1: ['Integers', 'Số nguyên'],
    2: ['Expressions, formulae and equations', 'Biểu thức, công thức và phương trình'],
    3: ['Place value and rounding', 'Giá trị theo vị trí và làm tròn số'],
    4: ['Decimals', 'Số thập phân'],
    5: ['Angles and constructions', 'Góc và dựng hình'],
    6: ['Collecting data', 'Thu thập dữ liệu'],
    7: ['Fractions', 'Phân số'],
    8: ['Shapes and symmetry', 'Hình và tính đối xứng'],
  },
  'y7-science': {
    1: ['Cells', 'Tế bào'],
    2: ['Materials and their structure', 'Vật liệu và cấu tạo của chúng'],
    3: ['Forces and energy', 'Lực và năng lượng'],
    4: ['Grouping and identifying organisms', 'Phân loại và nhận biết sinh vật'],
    5: ['Properties of materials', 'Tính chất của vật liệu'],
    6: ['Earth physics', 'Vật lý Trái Đất'],
    7: ['Microorganisms in the environment', 'Vi sinh vật trong môi trường'],
  },
  // English only: the same name on the Vietnamese page.
  'upper-english': {
    1: ['Complete Sentences', 'Complete Sentences'],
    2: ['The Verb in Every Sentence', 'The Verb in Every Sentence'],
    3: ['Nouns and Articles', 'Nouns and Articles'],
  },
  'upper-math': {
    2: ['Formulas', 'Formulas'],
  },
}

const lessonKey = (l) => `${l.course}/${l.slug}`
// Each lesson's place in teaching order (its index in the list above).
const ORDER = new Map(CLASSROOM_LESSONS.map((l, i) => [lessonKey(l), i]))

// Each lesson's unit: the leading number of its label ('3.4 Lab' -> 3, '4.1–4.4' -> 4,
// '4 Review' -> 4). A label without one ('T1', 'Models', 'Lab 1', 'P1') belongs to the
// unit of the lesson before it in its course; one before any numbered lesson, to the
// first numbered unit after it. Worked out over the whole list, hidden lessons too, so
// hiding a lesson never moves another.
const UNIT_OF = (() => {
  const out = new Map()
  const last = {}
  const waiting = {}
  for (const l of CLASSROOM_LESSONS) {
    const m = /^(\d+)/.exec(String(l.unit || '').trim())
    if (m) {
      last[l.course] = Number(m[1])
      for (const k of waiting[l.course] || []) out.set(k, last[l.course])
      waiting[l.course] = []
    }
    if (last[l.course] != null) out.set(lessonKey(l), last[l.course])
    else (waiting[l.course] ||= []).push(lessonKey(l))
  }
  return out
})()

/** A lesson's book unit number, or null when its course has no numbered labels. */
export const classroomUnitOf = (lesson) => UNIT_OF.get(lessonKey(lesson)) ?? null

/** Whether a lesson is listed on the pages. `hidden: true` keeps it off every list;
 *  its address still opens it. */
export const isListedLesson = (lesson) => !lesson?.hidden

// Classes in subject order (English, Maths, Science, Technology), then by year group.
const SUBJECT_ORDER = ['english', 'math', 'science', 'technology']
const subjectRank = (key) => {
  const i = SUBJECT_ORDER.indexOf(String(key).split(':')[0])
  return i < 0 ? SUBJECT_ORDER.length : i
}
const yearRank = (key) => {
  const m = /(\d+)/.exec(String(key).split(':')[1] || '')
  return m ? Number(m[1]) : 99
}

/**
 * Lessons grouped for a page: one group per class, in subject order, each with its
 * lessons newest first and its book units newest first:
 *   [{ classKey, course, lessons, units: [{ unit, name: [en, vn] | null, lessons }] }]
 * Takes any of the list's lessons in any order; hidden ones are left out.
 */
export function classroomGroups(lessons) {
  const byClass = new Map()
  for (const l of lessons) {
    if (!isListedLesson(l)) continue
    if (!byClass.has(l.classKey)) byClass.set(l.classKey, [])
    byClass.get(l.classKey).push(l)
  }
  const newestFirst = (a, b) => (ORDER.get(lessonKey(b)) ?? -1) - (ORDER.get(lessonKey(a)) ?? -1)
  return [...byClass.entries()]
    .sort(([a], [b]) => subjectRank(a) - subjectRank(b) || yearRank(a) - yearRank(b) || a.localeCompare(b))
    .map(([classKey, list]) => {
      const sorted = [...list].sort(newestFirst)
      const units = []
      for (const l of sorted) {
        const unit = classroomUnitOf(l)
        let group = units.find((u) => u.unit === unit)
        if (!group) {
          group = { unit, name: (unit != null && CLASSROOM_UNIT_NAMES[l.course]?.[unit]) || null, lessons: [] }
          units.push(group)
        }
        group.lessons.push(l)
      }
      return { classKey, course: sorted[0].course, lessons: sorted, units }
    })
}
