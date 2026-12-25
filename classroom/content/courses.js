// The courses whose lessons live in PRA Learn (content/<id>/), in display order.
// Only Year 7 Maths and Science moved from BowenPRA/classroom (10 Nov 2026).
// `id` must match the folder name under content/<id>/ and each lesson's meta.course.
// `units` names the textbook units: the course page lists lessons newest first
// under a heading per unit, and a unit missing here is headed by its number.
// `teacher` (optional) names the class teacher for a PRA teacher's course
// ('Mr. David'): the deck's blank screen says "Eyes on Mr. David" and the plan's
// header names him. Leave it out on Mr Bowen's courses; the decks then say
// Mr Bowen, as before. The registry passes every course field through.
export const COURSES = [
  {
    id: 'y7-math',
    title: 'Year 7 Mathematics',
    subtitle: 'Cambridge Lower Secondary',
    color: '#1cb0f6',
    icon: 'Calculator',
    bilingual: true, // lessons offer an EN/VN toggle
    units: {
      1: 'Integers',
      2: 'Expressions, formulae and equations',
      3: 'Place value and rounding',
      4: 'Decimals',
      5: 'Angles and constructions',
      6: 'Collecting data',
      7: 'Fractions',
      8: 'Shapes and symmetry',
    },
  },
  {
    id: 'y7-science',
    title: 'Year 7 Science',
    subtitle: 'Cambridge Lower Secondary',
    color: '#14b8a6',
    icon: 'FlaskConical',
    bilingual: true,
    units: {
      1: 'Cells',
      2: 'Materials and their structure',
      3: 'Forces and energy',
      4: 'Grouping and identifying organisms',
      5: 'Properties of materials',
      6: 'Earth physics',
      7: 'Microorganisms in the environment',
    },
  },
  // Upper Secondary English (class english:Upper Secondary): Mr Bowen's class decks
  // for the freshman English track, from 20 November 2026. English only, so no
  // language switch. Each unit's self-study side is /unit/#/UPPER_ENG/<unit>.
  {
    id: 'upper-english',
    title: 'Upper Secondary English',
    subtitle: 'Grammar and writing',
    color: '#e11d48',
    icon: 'PenLine',
    bilingual: false,
    units: {
      1: 'Complete Sentences',
    },
  },
  // Upper Secondary Maths (class math:Upper Secondary): Mr Bowen's class decks for
  // the freshman algebra track, from 25 November 2026. English only. Each unit's
  // self-study side is /unit/#/UPPER_MATH/<unit>.
  {
    id: 'upper-math',
    title: 'Upper Secondary Maths',
    subtitle: 'Freshman algebra',
    color: '#c2410c',
    icon: 'Sigma',
    bilingual: false,
    units: {
      2: 'Formulas',
    },
  },
  // Games the teacher runs on the projector. Staff only: a game holds its own
  // answers, so it is listed in CLASSROOM_GAMES (src/data/classroomLessons.js), not
  // with the lessons, and classroom/main.jsx turns students away from it. Moved from
  // BowenPRA/classroom: Jeopardy on 13 Nov 2026, Guess Who on 16 Nov 2026 (the
  // other games stayed there).
  {
    id: 'games',
    title: 'Classroom Games',
    subtitle: 'Play-to-learn · Kindergarten to Year 7',
    color: '#f59e0b',
    icon: 'Gamepad2',
    bilingual: true,
  },
]
