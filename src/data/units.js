// PRA Learn units, the way Mr. Bowen's Dashboard does them (Bowen, 10 November 2026):
// a unit is a list of tasks chosen for that unit, each worth its own XP. The XP on
// offer may add up to more than 100; a unit's XP stops at 100. Nothing is locked, except
// a task that names `after` (a task id): it opens once that task is handed in (the Science
// Quarter 2 Review's answers, after the review).
// A unit is finished at 100 XP, or at 80 XP with its quiz done (when it has one). A unit
// that lists `mustFinish` (task ids) is finished only at 80 XP with every one of those done,
// however much XP it holds (Upper Secondary English: the quiz and the timed writing). A
// unit with `finishAll` is finished once every task is done, whatever the XP.
//
// A task comes from one of these places (`kind`):
//   notes   the self-study lesson deck with check questions (the unit's notes.js)
//   words   the unit's key words: review cards, then a vocab quiz
//   engine  an interactive task (`engine` = its name in unit/app/engines.js)
//   steps   step-by-step problems in the style of the Workbook, all new
//           (unit/content/<TRACK>/<UNIT>/<set>.js)
//   quiz    the end-of-unit quiz
//   writing timed writing on the site, marked by the AI (unit/app/writing/WritingTask.jsx)
//   paper   writing done in class on the printed sheet, typed up and marked out of 100 by
//           the teacher (unit/app/writing/PaperTask.jsx): no XP, never "next", and
//           left out of the XP tables; its id must be 'paper' (src/lib/essays.js PAPER_TASK)
//
// A task's `id` is what its progress is saved under (learn_unit_progress.part): lower-case
// letters, digits and underscores. Never change one once students have used it.
// Its name, picture and colour come from its kind unless it gives its own (`title`,
// `icon`, `tone`): see unit/app/taskLook.js. `note` is the few words under its name on
// its tile ("8 angles"); most kinds count their own. The page groups tasks under the
// steps Learn, Practice and Quiz by kind; `step` puts a task under another one. A unit opens at /unit/#/<TRACK>/<UNIT>.

export const UNIT_XP = 100
/** A unit is finished at this much XP with the quiz done (the Dashboard's rule). */
export const UNIT_DONE_XP = 80

// What a kind is called when the task has no title of its own.
const KIND_TITLES = {
  notes: ['Lesson', 'Bài học', 'Leçon', 'שיעור'],
  words: ['Key words', 'Từ vựng', 'Mots clés', 'מילות מפתח'],
  engine: ['Practice', 'Luyện tập', 'Entraînement', 'תרגול'],
  steps: ['Workbook', 'Bài tập', 'Cahier', 'חוברת עבודה'],
  quiz: ['Quiz', 'Kiểm tra', 'Quiz', 'בוחן'],
  writing: ['Timed writing', 'Viết có giờ', 'Écriture chronométrée', 'כתיבה בזמן'],
  paper: ['Writing on paper', 'Viết trên giấy', 'Écriture sur papier', 'כתיבה על דף'],
}

/** A task's name in a language (`en`, `vn`, `fr`); its own title first, then its kind's. */
export function taskTitle(task, lang = 'en') {
  const [en, vn, fr, he] = KIND_TITLES[task.kind] || [task.id, task.id, task.id, task.id]
  if (lang === 'fr') return task.titleFr || task.title || fr
  if (lang === 'he') return task.titleHe || task.title || he
  if (lang === 'vn') return task.titleVn || task.title || vn
  return task.title || en
}

// The units, in teaching order (oldest first).
//   track, unit  the unit's folder (unit/src/data/<track>/<unit>/data.js)
//   classKey     the PRA Learn class it belongs to; a student sees their year group's units
//   classroom    the classroom deck it was taught from (src/data/classroomLessons.js), if any
//   hidden       true while a unit is being built: not listed on any page, opens by its address
//   tasks        the unit's tasks, in the order to do them
export const UNITS = [
  {
    track: 'Y7_SCI', unit: 'U03_4', classKey: 'science:Year 7', label: '3.4', teacher: 'Mr. Bowen',
    title: 'Tides', titleFr: 'Les marées',
    subtitle: 'Why the sea goes up and down twice a day, then our river: read the pole, graph a day, test two predictions.',
    classroom: { course: 'y7-science', slug: 'U03_4' },
    tasks: [
      { id: 'lesson', kind: 'notes', xp: 20 },
      { id: 'words', kind: 'words', xp: 10 },
      { id: 'practice', kind: 'engine', engine: 'TideLab', xp: 30, title: 'Tide Lab', titleFr: 'Labo des marées', icon: 'Waves', tone: 'navy', note: 'Our river', noteFr: 'Notre rivière' },
      { id: 'workbook', kind: 'steps', set: 'workbook', xp: 20 },
      { id: 'quiz', kind: 'quiz', xp: 20 },
    ],
  },
  {
    track: 'Y7_MATH', unit: 'U05_3', classKey: 'math:Year 7', label: '5.3', teacher: 'Mr. Bowen',
    title: 'Drawing Lines and Quadrilaterals', titleFr: 'Tracer des droites et des quadrilatères',
    subtitle: 'Measure and draw angles with a protractor, then draw a quadrilateral from a sketch and check it.',
    subtitleFr: 'Mesure et trace des angles au rapporteur, puis trace un quadrilatère d’après un croquis et vérifie-le.',
    classroom: { course: 'y7-math', slug: 'U05_3' },
    tasks: [
      { id: 'lesson', kind: 'notes', xp: 25 },
      { id: 'protractor', kind: 'engine', engine: 'Protractor', xp: 30, title: 'Protractor', titleFr: 'Rapporteur', icon: 'DraftingCompass', tone: 'sky', note: '8 angles', noteFr: '8 angles' },
      { id: 'workbook', kind: 'steps', set: 'workbook', xp: 25, note: '7 problems', noteFr: '7 problèmes' },
      { id: 'quads', kind: 'engine', engine: 'QuadCheck', xp: 20, title: 'Quadrilaterals', titleFr: 'Quadrilatères', icon: 'Diamond', tone: 'violet', note: '6 questions', noteFr: '6 questions' },
    ],
  },
  {
    // No lesson yet (the 5.2 classroom deck is not built), so it is not listed anywhere
    // (`hidden`). It opens by its address, /unit/#/Y7_SCI/U05_2.
    track: 'Y7_SCI', unit: 'U05_2', classKey: 'science:Year 7', label: '5.2', teacher: 'Mr. Bowen', hidden: true,
    title: 'Comparing Metals and Non-metals', titleFr: 'Comparer les métaux et les non-métaux',
    subtitle: 'Tell a metal from a non-metal by its properties.',
    subtitleFr: 'Distingue un métal d’un non-métal par ses propriétés.',
    tasks: [
      { id: 'words', kind: 'words', xp: 20 },
      { id: 'sort', kind: 'steps', set: 'sort', xp: 20, title: 'Metal or non-metal?', titleFr: 'Métal ou non-métal ?', icon: 'Shapes', tone: 'teal' },
      { id: 'test', kind: 'steps', set: 'test', xp: 15, title: 'Test it', titleFr: 'Teste-le', icon: 'Lightbulb', tone: 'rose' },
      { id: 'mystery', kind: 'steps', set: 'mystery', xp: 25, title: 'Mystery substances', titleFr: 'Substances mystère', icon: 'FlaskConical', tone: 'violet' },
      { id: 'quiz', kind: 'quiz', xp: 20 },
    ],
  },
  {
    // Maths 7.1, built on the Workbook's Exercise 7.1 (Bowen, 20 November 2026): the
    // lesson notes, then one task for each kind of Workbook question, then the quiz.
    // 110 XP on offer (Bowen, the same day: 5 more each for the notes and the quiz); the
    // unit's XP still stops at 100.
    track: 'Y7_MATH', unit: 'U07_1', classKey: 'math:Year 7', label: '7.1', teacher: 'Mr. Bowen',
    title: 'Ordering Fractions', titleFr: 'Ordonner des fractions', titleHe: 'סידור שברים',
    subtitle: 'Mixed numbers and improper fractions, which fraction is bigger, and fractions as decimals by bus stop division.',
    subtitleFr: 'Nombres mixtes et fractions impropres, quelle fraction est la plus grande, et les fractions en nombres décimaux par la division en bus stop.',
    // Hebrew too (26 November 2026, for Mr. Bowen's Hebrew-speaking student): the data's meta.hebrew.
    subtitleHe: 'מספרים מעורבים ושברים מדומים, איזה שבר גדול יותר, ושברים כמספרים עשרוניים בחילוק bus stop.',
    classroom: { course: 'y7-math', slug: 'U07_1a' },
    tasks: [
      { id: 'lesson', kind: 'notes', xp: 25 },
      { id: 'mixed', kind: 'steps', set: 'mixed', xp: 20, title: 'Mixed ↔ improper', titleFr: 'Mixte ↔ impropre', titleHe: 'מעורב ↔ מדומה', icon: 'ArrowLeftRight', tone: 'orange', note: '10 problems', noteFr: '10 problèmes', noteHe: '10 תרגילים' },
      { id: 'bigger', kind: 'steps', set: 'bigger', xp: 20, title: 'Which is bigger?', titleFr: 'Laquelle est la plus grande ?', titleHe: 'מה גדול יותר?', icon: 'Scale', tone: 'violet', note: '10 problems', noteFr: '10 problèmes', noteHe: '10 תרגילים' },
      { id: 'decimals', kind: 'engine', engine: 'BusStop', xp: 25, title: 'Fractions to decimals', titleFr: 'Fractions en décimaux', titleHe: 'משברים לעשרוניים', icon: 'Divide', tone: 'sky', note: 'Bus stop', noteFr: 'Bus stop', noteHe: 'Bus stop' },
      { id: 'quiz', kind: 'quiz', xp: 20 },
    ],
  },
  {
    // Maths 7.2 (Bowen, 26 November 2026; task list and XP approved first): two lessons
    // from the two 7.2 decks, Same Denominator and Make Them Match on bars, Mixed Numbers
    // in the Workbook's and Homework 14's question types, the quiz. 135 XP on offer; the
    // unit stops at 100. English, French and Hebrew. Lesson 2 reads the data's `notes2`.
    track: 'Y7_MATH', unit: 'U07_2', classKey: 'math:Year 7', label: '7.2', teacher: 'Mr. Bowen',
    title: 'Adding Fractions', titleFr: 'Additionner des fractions', titleHe: 'חיבור שברים',
    subtitle: 'The same denominator, a common denominator from the LCM, the simplest form, and adding mixed numbers.',
    subtitleFr: 'Le même dénominateur, un dénominateur commun avec le PPCM, la forme la plus simple, et l’addition de nombres mixtes.',
    subtitleHe: 'אותו מכנה, מכנה משותף מהכמק"ב, הצורה המצומצמת, וחיבור מספרים מעורבים.',
    classroom: [{ course: 'y7-math', slug: 'U07_2a' }, { course: 'y7-math', slug: 'U07_2' }],
    tasks: [
      { id: 'lesson', kind: 'notes', xp: 20, title: 'Lesson 1 · Fractions', titleFr: 'Leçon 1 · Fractions', titleHe: 'שיעור 1 · שברים' },
      { id: 'lesson2', kind: 'notes', notes: 'notes2', xp: 20, title: 'Lesson 2 · Mixed numbers', titleFr: 'Leçon 2 · Nombres mixtes', titleHe: 'שיעור 2 · מספרים מעורבים', icon: 'BookOpen' },
      { id: 'same', kind: 'engine', engine: 'SameDenominator', xp: 15, title: 'Same denominator', titleFr: 'Même dénominateur', titleHe: 'אותו מכנה', icon: 'Plus', tone: 'teal', note: '6 sums', noteFr: '6 additions', noteHe: '6 תרגילים' },
      { id: 'match', kind: 'engine', engine: 'MakeThemMatch', xp: 30, title: 'Make them match', titleFr: 'Même taille', titleHe: 'מכנה משותף', icon: 'Scissors', tone: 'orange', note: '9 sums', noteFr: '9 additions', noteHe: '9 תרגילים' },
      { id: 'mixed', kind: 'steps', set: 'mixed', xp: 25, title: 'Mixed numbers', titleFr: 'Nombres mixtes', titleHe: 'מספרים מעורבים', icon: 'NotebookPen', tone: 'violet' },
      { id: 'quiz', kind: 'quiz', xp: 25 },
    ],
  },
  {
    // Maths 7.3 (Bowen, 30 November 2026; plan, XP and a mock-up of the Cross-cancel screen
    // approved first): the lesson notes from the 7.3 deck, cut down, with its questions as
    // problems; Cross-cancel (the same number, one into the other, a common factor); Multiply
    // (any way, any right amount counts); the quiz. 105 XP on offer; the unit stops at 100.
    // English and French, as the deck is; Hebrew too since 1 December 2026, as 7.1 and 7.2
    // (the data's meta.hebrew).
    track: 'Y7_MATH', unit: 'U07_3', classKey: 'math:Year 7', label: '7.3', teacher: 'Mr. Bowen',
    title: 'Multiplying Fractions', titleFr: 'Multiplier des fractions', titleHe: 'כפל שברים',
    subtitle: 'Of means times, the tops and the bottoms, cancelling the answer or cross-cancelling first, and why the answer gets smaller.',
    subtitleFr: 'De (of) veut dire fois, les numérateurs et les dénominateurs, simplifier la réponse ou simplifier en croix d’abord, et pourquoi la réponse devient plus petite.',
    subtitleHe: '"של" פירושו כפל, המונים והמכנים, צמצום התשובה או צמצום בהצלבה קודם, ולמה התשובה נעשית קטנה יותר.',
    classroom: { course: 'y7-math', slug: 'U07_3' },
    tasks: [
      { id: 'lesson', kind: 'notes', xp: 25 },
      { id: 'cancel', kind: 'engine', engine: 'CrossCancel', xp: 30, title: 'Cross-cancel', titleFr: 'Simplifier en croix', titleHe: 'צמצום בהצלבה', icon: 'Scissors', tone: 'orange', note: '9 problems', noteFr: '9 problèmes', noteHe: '9 תרגילים' },
      { id: 'multiply', kind: 'engine', engine: 'MultiplyFractions', xp: 30, title: 'Multiply', titleFr: 'Multiplier', titleHe: 'כפל שברים', icon: 'Calculator', tone: 'violet', note: '10 problems', noteFr: '10 problèmes', noteHe: '10 תרגילים' },
      { id: 'quiz', kind: 'quiz', xp: 20 },
    ],
  },
  {
    // Science Quarter 2 Review (Bowen, 10 December 2026: "Look at my year 7 science quarter 2
    // test. create a slide deck that has students attempt to answer the questions then work
    // through the questions and explain the results ... 100xp total unit. 50 for doing the
    // review. 50 for going thru the answers"; the paper's own questions and wording, at his
    // word, as the repo is to go private). The review is the paper's 18 questions, marked out
    // of its 50 marks with its part marks, one go, no help: 1 mark = 1 XP. Then the answers
    // walk-through (the other 50 XP): one slide a question, opened only once the review is
    // handed in (`after`), and reached from the review's results (`then`). The unit is
    // finished when both are done, whatever the mark (`finishAll`): with the usual 80 XP,
    // a review under 30 could never finish it. `breakdown`: the class page links to every
    // student's marks and answers, part by part (src/pages/QuizAnswers.jsx). English, French
    // and Hebrew.
    track: 'Y7_SCI', unit: 'Q2', classKey: 'science:Year 7', label: 'Q2', teacher: 'Mr. Bowen', finishAll: true,
    title: 'Quarter 2 Review', titleFr: 'Révision du 2e trimestre', titleHe: 'חזרה לרבעון השני',
    subtitle: 'The 18 questions on forces and energy, living things and materials. On your own: it counts once.',
    subtitleFr: 'Les 18 questions sur les forces et l’énergie, les êtres vivants et les matériaux. Seul : elle compte une seule fois.',
    subtitleHe: '18 השאלות על כוחות ואנרגיה, יצורים חיים וחומרים. לבד: זה נספר פעם אחת.',
    tasks: [
      { id: 'review', kind: 'quiz', xp: 50, step: 'alone', breakdown: true, then: 'answers', oneGo: true, title: 'Take the review', titleFr: 'Faire la révision', titleHe: 'לעשות את החזרה', icon: 'ClipboardCheck', tone: 'blue', note: '50 marks · one go, no help', noteFr: '50 points · une seule fois, sans aide', noteHe: '50 נקודות · פעם אחת, בלי עזרה' },
      { id: 'answers', kind: 'notes', xp: 50, step: 'answers', after: 'review', locked: 'Opens once you hand in the review', lockedFr: 'S’ouvre quand tu as rendu la révision', lockedHe: 'נפתח אחרי שמגישים את החזרה', title: 'Go through the answers', titleFr: 'Revoir les réponses', titleHe: 'לעבור על התשובות', icon: 'Lightbulb', tone: 'teal', note: '18 questions explained', noteFr: '18 questions expliquées', noteHe: '18 שאלות מוסברות' },
    ],
  },
  {
    // Science 6.1 (Bowen, 25 December 2026: "a full unit for my student to do online ... 3
    // parts (an adapted version of the classroom lesson with fat trimmed where students should
    // answer questions, some kind of interesting activity with well made widgets, and a quiz)
    // ... my previous units were too repetitive and monotonous ... more engaging and less busy
    // work ... my exemplar for science online units"). Three tasks, 100 XP: a lesson of
    // scenes (unit/src/tasks/Scenes.jsx), Fix the Film, and a quiz. English, French, Hebrew.
    track: 'Y7_SCI', unit: 'U06_1', classKey: 'science:Year 7', label: '6.1', teacher: 'Mr. Bowen',
    title: 'Sound Waves', titleFr: 'Les ondes sonores', titleHe: 'גלי קול',
    subtitle: 'What sound is, how it gets to your ear, and how to change it. Turn your sound on.',
    subtitleFr: 'Ce qu’est le son, comment il arrive à ton oreille, et comment le changer. Mets le son.',
    subtitleHe: 'מהו קול, איך הוא מגיע לאוזן ואיך משנים אותו. הדליקו את הקול.',
    classroom: { course: 'y7-science', slug: 'U06_1' },
    tasks: [
      { id: 'lesson', kind: 'engine', engine: 'Scenes', step: 'learn', xp: 35, title: 'Lesson', titleFr: 'Leçon', titleHe: 'שיעור', icon: 'Waves', tone: 'navy', note: '12 screens', noteFr: '12 écrans', noteHe: '12 מסכים' },
      { id: 'film', kind: 'engine', engine: 'FixTheFilm', xp: 40, title: 'Fix the Film', titleFr: 'Répare le film', titleHe: 'תקנו את הסרט', icon: 'Clapperboard', tone: 'violet', note: 'The sound is wrong', noteFr: 'Le son est faux', noteHe: 'הקול לא נכון' },
      { id: 'quiz', kind: 'quiz', xp: 25 },
    ],
  },
  {
    // Science 6.2 (Bowen, 25 December 2026: "make 6.2 up to the same high quality ... I like the
    // 3 activity structure"). The pattern of 6.1: a lesson of scenes, an activity (a bat, a boat
    // and a submarine that find things with echoes, then an echo studio) and a quiz. 100 XP.
    track: 'Y7_SCI', unit: 'U06_2', classKey: 'science:Year 7', label: '6.2', teacher: 'Mr. Bowen',
    title: 'Reflections of Sound', titleFr: 'Les réflexions du son', titleHe: 'החזרות של קול',
    subtitle: 'Why you hear your voice again in a cave, and how to find things in the dark. Turn your sound on.',
    subtitleFr: 'Pourquoi tu t’entends encore dans une grotte, et comment trouver des choses dans le noir. Mets le son.',
    subtitleHe: 'למה שומעים את עצמנו שוב במערה, ואיך מוצאים דברים בחושך. הדליקו את הקול.',
    classroom: { course: 'y7-science', slug: 'U06_2' },
    tasks: [
      { id: 'lesson', kind: 'engine', engine: 'Scenes', step: 'learn', xp: 35, title: 'Lesson', titleFr: 'Leçon', titleHe: 'שיעור', icon: 'Waves', tone: 'navy', note: '11 screens', noteFr: '11 écrans', noteHe: '11 מסכים' },
      { id: 'dark', kind: 'engine', engine: 'FindInTheDark', xp: 40, title: 'Find It in the Dark', titleFr: 'Trouve-le dans le noir', titleHe: 'מוצאים בחושך', icon: 'Radar', tone: 'violet', note: 'With echoes', noteFr: 'Avec des échos', noteHe: 'בעזרת הדים' },
      { id: 'quiz', kind: 'quiz', xp: 25 },
    ],
  },
  {
    // Science 6.3 (Bowen, 25 December 2026: "make 6.3 to the same high quality"). The pattern of
    // 6.1: a lesson of scenes, an activity (a drill, a jigsaw of the southern lands, India on the
    // move, eight cities, then a time machine) and a quiz. 100 XP. English, French, Hebrew.
    track: 'Y7_SCI', unit: 'U06_3', classKey: 'science:Year 7', label: '6.3', teacher: 'Mr. Bowen',
    title: 'Structure of the Earth', titleFr: 'La structure de la Terre', titleHe: 'המבנה של כדור הארץ',
    subtitle: 'What is under your feet, and why it moves: down to the centre, and through 225 million years.',
    subtitleFr: 'Ce qu’il y a sous tes pieds, et pourquoi ça bouge : jusqu’au centre, et à travers 225 millions d’années.',
    subtitleHe: 'מה יש מתחת לרגליים, ולמה זה זז: עד המרכז, ודרך 225 מיליון שנה.',
    classroom: { course: 'y7-science', slug: 'U06_3' },
    tasks: [
      { id: 'lesson', kind: 'engine', engine: 'Scenes', step: 'learn', xp: 35, title: 'Lesson', titleFr: 'Leçon', titleHe: 'שיעור', icon: 'Layers', tone: 'navy', note: '12 screens', noteFr: '12 écrans', noteHe: '12 מסכים' },
      { id: 'move', kind: 'engine', engine: 'MoveTheWorld', xp: 40, title: 'Move the World', titleFr: 'Fais bouger le monde', titleHe: 'מזיזים את העולם', icon: 'Globe', tone: 'violet', note: '200 million years', noteFr: '200 millions d’années', noteHe: '200 מיליון שנה' },
      { id: 'quiz', kind: 'quiz', xp: 25 },
    ],
  },
  {
    // Science 6.4 (Bowen, 27 December 2026: "Build both", 6.4 and 6.5). The pattern of 6.1: a lesson of
    // scenes (the deck's question: how did sea animals get to the top of Everest?), Build a Planet (a
    // block of land and three buttons: Together, Apart, Past) and a quiz. 100 XP. English, French,
    // Hebrew. No film: it all works offline.
    track: 'Y7_SCI', unit: 'U06_4', classKey: 'science:Year 7', label: '6.4', teacher: 'Mr. Bowen',
    title: 'Changes in the Earth', titleFr: 'Les changements de la Terre', titleHe: 'שינויים בכדור הארץ',
    subtitle: 'Volcanoes, earthquakes, and sea animals on top of Everest. Then build a planet of your own.',
    subtitleFr: 'Des volcans, des tremblements de terre et des animaux marins au sommet de l’Everest. Puis construis ta planète.',
    subtitleHe: 'הרי געש, רעידות אדמה, ובעלי חיים מהים על פסגת האוורסט. ואז תבנו כוכב לכת משלכם.',
    classroom: { course: 'y7-science', slug: 'U06_4' },
    tasks: [
      { id: 'lesson', kind: 'engine', engine: 'Scenes', step: 'learn', xp: 35, title: 'Lesson', titleFr: 'Leçon', titleHe: 'שיעור', icon: 'Layers', tone: 'navy', note: '11 screens', noteFr: '11 écrans', noteHe: '11 מסכים' },
      { id: 'planet', kind: 'engine', engine: 'BuildAPlanet', xp: 40, title: 'Build a Planet', titleFr: 'Construis une planète', titleHe: 'בונים כוכב לכת', icon: 'Mountain', tone: 'violet', note: '10 million years a tap', noteFr: '10 millions d’années par touche', noteHe: '10 מיליון שנה בכל לחיצה' },
      { id: 'quiz', kind: 'quiz', xp: 25 },
    ],
  },
  {
    // Science 6.5 (Bowen, 27 December 2026: "Build both", 6.4 and 6.5). The pattern of 6.1: a lesson of
    // scenes (the deck's question: what is the black circle?), Who Goes Dark? (a toy Earth: move the
    // Moon, switch the Sun on, and somebody's day goes dark) and a quiz. 100 XP. English, French,
    // Hebrew. No film and no sound: it all works offline.
    track: 'Y7_SCI', unit: 'U06_5', classKey: 'science:Year 7', label: '6.5', teacher: 'Mr. Bowen',
    title: 'Solar and Lunar Eclipses', titleFr: 'Éclipses de Soleil et de Lune', titleHe: 'ליקויי חמה וליקויי ירח',
    subtitle: 'Why the day went dark in Phan Thiết, and why the Moon can turn red. Then make an eclipse for the hens.',
    subtitleFr: 'Pourquoi il a fait nuit en plein jour à Phan Thiết, et pourquoi la Lune devient rouge. Puis fais une éclipse pour les poules.',
    subtitleHe: 'למה היום החשיך בפאן תייט, ולמה הירח יכול להיות אדום. ואז תעשו ליקוי לתרנגולות.',
    classroom: { course: 'y7-science', slug: 'U06_5' },
    tasks: [
      { id: 'lesson', kind: 'engine', engine: 'Scenes', step: 'learn', xp: 35, title: 'Lesson', titleFr: 'Leçon', titleHe: 'שיעור', icon: 'Layers', tone: 'navy', note: '11 screens', noteFr: '11 écrans', noteHe: '11 מסכים' },
      { id: 'eclipse', kind: 'engine', engine: 'WhoGoesDark', xp: 40, title: 'Who Goes Dark?', titleFr: 'Qui sera dans le noir ?', titleHe: 'למי יהיה חושך?', icon: 'Moon', tone: 'violet', note: 'Move the Moon', noteFr: 'Bouge la Lune', noteHe: 'מזיזים את הירח' },
      { id: 'quiz', kind: 'quiz', xp: 25 },
    ],
  },
  {
    // Maths 9.1 (Bowen, 26 December 2026: "a very high quality three task online module for math
    // 9.1 like we did with the science units"). The first maths unit in the pattern of Science
    // 6.1: a lesson of scenes (the deck's question, how many folds of paper reach the Moon),
    // Make the Beat (a drum machine played by sequences) and a quiz. 100 XP. English, French,
    // Hebrew. Rules from term to term only: the nth term is 9.3.
    track: 'Y7_MATH', unit: 'U09_1', classKey: 'math:Year 7', label: '9.1', teacher: 'Mr. Bowen',
    title: 'Generating Sequences', titleFr: 'Générer des suites', titleHe: 'יוצרים סדרות',
    subtitle: 'One number and one rule: from a sheet of paper to the Moon, and then to your own music. Turn your sound on.',
    subtitleFr: 'Un nombre et une règle : d’une feuille de papier à la Lune, puis à ta propre musique. Mets le son.',
    subtitleHe: 'מספר אחד וכלל אחד: מדף נייר ועד הירח, ואז למוזיקה שלכם. הדליקו את הקול.',
    classroom: { course: 'y7-math', slug: 'U09_1' },
    tasks: [
      { id: 'lesson', kind: 'engine', engine: 'Scenes', step: 'learn', xp: 35, title: 'Lesson', titleFr: 'Leçon', titleHe: 'שיעור', icon: 'Layers', tone: 'navy', note: '12 screens', noteFr: '12 écrans', noteHe: '12 מסכים' },
      { id: 'beat', kind: 'engine', engine: 'MakeTheBeat', xp: 40, title: 'Make the Beat', titleFr: 'Crée le rythme', titleHe: 'יוצרים קצב', icon: 'Drum', tone: 'violet', note: 'Music from numbers', noteFr: 'De la musique avec des nombres', noteHe: 'מוזיקה ממספרים' },
      { id: 'quiz', kind: 'quiz', xp: 25 },
    ],
  },
  {
    // Maths 9.2 (Bowen, 26 December 2026: units for 9.2 and 9.3 "on the same pattern" as 9.1). A
    // lesson of scenes (the deck's question: 10 tables pushed together, how many people?), Light the
    // River (paper lanterns on the water in Hội An, in patterns that grow by their rule) and a quiz.
    // 100 XP. English, French, Hebrew.
    track: 'Y7_MATH', unit: 'U09_2', classKey: 'math:Year 7', label: '9.2', teacher: 'Mr. Bowen',
    title: 'Sequences of Patterns', titleFr: 'Suites de motifs', titleHe: 'סדרות של דגמים',
    subtitle: 'See what is new, find the rule, and light a river of lanterns with it. Pattern 10, without drawing it.',
    subtitleFr: 'Vois ce qui est nouveau, trouve la règle, et illumine une rivière de lanternes. Le motif 10, sans le dessiner.',
    subtitleHe: 'רואים מה חדש, מוצאים את הכלל, ומאירים איתו נהר של עששיות. דגם 10, בלי לצייר אותו.',
    classroom: { course: 'y7-math', slug: 'U09_2' },
    tasks: [
      { id: 'lesson', kind: 'engine', engine: 'Scenes', step: 'learn', xp: 35, title: 'Lesson', titleFr: 'Leçon', titleHe: 'שיעור', icon: 'Layers', tone: 'navy', note: '10 screens', noteFr: '10 écrans', noteHe: '10 מסכים' },
      { id: 'river', kind: 'engine', engine: 'LightTheRiver', xp: 40, title: 'Light the River', titleFr: 'Illumine la rivière', titleHe: 'מאירים את הנהר', icon: 'Flame', tone: 'violet', note: 'Lanterns that grow by a rule', noteFr: 'Des lanternes qui suivent une règle', noteHe: 'עששיות שגדלות לפי כלל' },
      { id: 'quiz', kind: 'quiz', xp: 25 },
    ],
  },
  {
    // Maths 9.3 (Bowen, 26 December 2026: units for 9.2 and 9.3 "on the same pattern" as 9.1). A
    // lesson of scenes (the deck's question: 100 dogs at the vet, which ticket does the last one
    // get), the Drone Show (each drone does the rule to its own number and flies to that height)
    // and a quiz. 100 XP. English, French, Hebrew. Rules of one step only, as in the Workbook.
    track: 'Y7_MATH', unit: 'U09_3', classKey: 'math:Year 7', label: '9.3', teacher: 'Mr. Bowen',
    title: 'Using the nth Term', titleFr: 'Le n-ième terme', titleHe: 'האיבר ה-n',
    subtitle: 'From the position number to the term in one step: 100 dogs at the vet, then a drone show of your own.',
    subtitleFr: 'Du numéro de position au terme en une étape : 100 chiens chez le vétérinaire, puis ton propre spectacle de drones.',
    subtitleHe: 'ממספר המקום אל האיבר בצעד אחד: 100 כלבים אצל הווטרינר, ואז מופע רחפנים משלכם.',
    classroom: { course: 'y7-math', slug: 'U09_3' },
    tasks: [
      { id: 'lesson', kind: 'engine', engine: 'Scenes', step: 'learn', xp: 35, title: 'Lesson', titleFr: 'Leçon', titleHe: 'שיעור', icon: 'Layers', tone: 'navy', note: '11 screens', noteFr: '11 écrans', noteHe: '11 מסכים' },
      { id: 'show', kind: 'engine', engine: 'DroneShow', xp: 40, title: 'Drone Show', titleFr: 'Spectacle de drones', titleHe: 'מופע רחפנים', icon: 'Sparkles', tone: 'violet', note: 'Lines of light from rules', noteFr: 'Des lignes de lumière avec des règles', noteHe: 'קווים של אור מכללים' },
      { id: 'quiz', kind: 'quiz', xp: 25 },
    ],
  },
  {
    // Upper Secondary English (freshman English): grammar and writing, in English only.
    // Every unit ends with two writing assignments (Bowen, 23 November 2026): timed writing on
    // the site, marked by the AI out of 12, and writing on paper in class, marked by the
    // teacher out of 100 (no XP, not needed to finish). Both are kept in My Writing (/unit/#/writing).
    track: 'UPPER_ENG', unit: 'U01', classKey: 'english:Upper Secondary', label: '1', teacher: 'Mr. Bowen',
    title: 'Complete Sentences',
    subtitle: 'Fragments, run-ons and comma splices, and four ways to fix them. Then a 30-minute story.',
    // 120 XP on offer (Bowen, 20 November 2026: the first XP for the original six tasks,
    // more than 100 on offer is fine; One paragraph taken off). A unit's XP still stops at
    // 100, and it is not finished until the quiz and the timed writing are both done.
    mustFinish: ['quiz', 'writing'],
    tasks: [
      { id: 'lesson', kind: 'notes', xp: 15 },
      { id: 'words', kind: 'words', xp: 10 },
      { id: 'edit', kind: 'engine', engine: 'GrammarEdit', xp: 20, title: 'Grammar edit', icon: 'PenLine', tone: 'sky' },
      { id: 'findfix', kind: 'engine', engine: 'FindFix', xp: 15, title: 'Find & Fix', icon: 'Search', tone: 'orange' },
      { id: 'rewrite', kind: 'engine', engine: 'Rewrite', xp: 15, title: 'Fix it your way', icon: 'Wrench', tone: 'rose', note: '11 sentences' },
      { id: 'quiz', kind: 'quiz', xp: 15 },
      { id: 'writing', kind: 'writing', xp: 30, note: '30 minutes' },
      { id: 'paper', kind: 'paper', xp: 0, icon: 'NotebookPen', tone: 'violet', note: 'In class' },
    ],
  },
  {
    // Upper Secondary English Unit 2 (Bowen, 21 November 2026, plan approved first): the
    // verb in every sentence. Unit 1's tasks and XP, and the first reading passage (10 XP,
    // not needed to finish): 130 XP on offer. A quarter of the practice is from Unit 1.
    track: 'UPPER_ENG', unit: 'U02', classKey: 'english:Upper Secondary', label: '2', teacher: 'Mr. Bowen',
    title: 'The Verb in Every Sentence',
    subtitle: 'Be, present and past simple, the -s of he / she / it, and there is / there are. Then a 30-minute description.',
    mustFinish: ['quiz', 'writing'],
    tasks: [
      { id: 'lesson', kind: 'notes', xp: 15 },
      { id: 'words', kind: 'words', xp: 10 },
      { id: 'edit', kind: 'engine', engine: 'GrammarEdit', xp: 20, title: 'Grammar edit', icon: 'PenLine', tone: 'sky' },
      { id: 'findfix', kind: 'engine', engine: 'FindFix', xp: 15, title: 'Find & Fix', icon: 'Search', tone: 'orange' },
      { id: 'rewrite', kind: 'engine', engine: 'Rewrite', xp: 15, title: 'Fix it your way', icon: 'Wrench', tone: 'rose', note: '12 sentences' },
      { id: 'reading', kind: 'engine', engine: 'Reading', xp: 10, title: 'Reading', icon: 'BookOpen', tone: 'teal', note: '6 questions' },
      { id: 'quiz', kind: 'quiz', xp: 15 },
      { id: 'writing', kind: 'writing', xp: 30, note: '30 minutes' },
      { id: 'paper', kind: 'paper', xp: 0, icon: 'NotebookPen', tone: 'violet', note: 'In class' },
    ],
  },
  {
    // Upper Secondary English Unit 3 (Bowen, 21 November 2026, plan and content approved
    // first): nouns and articles. Unit 2's tasks and XP, 130 on offer. A quarter of the
    // practice is from Units 1 and 2.
    track: 'UPPER_ENG', unit: 'U03', classKey: 'english:Upper Secondary', label: '3', teacher: 'Mr. Bowen',
    title: 'Nouns and Articles',
    subtitle: 'One or more, count it or not, and a / an / the or nothing. Then a 30-minute explanation.',
    mustFinish: ['quiz', 'writing'],
    tasks: [
      { id: 'lesson', kind: 'notes', xp: 15 },
      { id: 'words', kind: 'words', xp: 10 },
      { id: 'edit', kind: 'engine', engine: 'GrammarEdit', xp: 20, title: 'Grammar edit', icon: 'PenLine', tone: 'sky' },
      { id: 'findfix', kind: 'engine', engine: 'FindFix', xp: 15, title: 'Find & Fix', icon: 'Search', tone: 'orange' },
      { id: 'rewrite', kind: 'engine', engine: 'Rewrite', xp: 15, title: 'Fix it your way', icon: 'Wrench', tone: 'rose', note: '12 sentences' },
      { id: 'reading', kind: 'engine', engine: 'Reading', xp: 10, title: 'Reading', icon: 'BookOpen', tone: 'teal', note: '6 questions' },
      { id: 'quiz', kind: 'quiz', xp: 15 },
      { id: 'writing', kind: 'writing', xp: 30, note: '30 minutes' },
      { id: 'paper', kind: 'paper', xp: 0, icon: 'NotebookPen', tone: 'violet', note: 'In class' },
    ],
  },
  {
    // Upper Secondary Maths (freshman algebra), in English only (Bowen, 21 November 2026,
    // plan approved first): solving equations, then formulas (Unit 2), then quadratics
    // (Unit 3). 135 XP on offer; the unit stops at 100 and is finished at 100, or at 80
    // with the quiz done.
    track: 'UPPER_MATH', unit: 'U01', classKey: 'math:Upper Secondary', label: '1', teacher: 'Mr. Bowen',
    title: 'Solving Equations',
    subtitle: 'Do the same to both sides: one and two steps, brackets, like terms and x on both sides. Then check the answer.',
    tasks: [
      { id: 'lesson', kind: 'notes', xp: 15 },
      { id: 'words', kind: 'words', xp: 10 },
      { id: 'balance', kind: 'engine', engine: 'Balance', xp: 30, title: 'Balance', icon: 'Scale', tone: 'sky', note: '12 equations' },
      { id: 'working', kind: 'steps', set: 'working', xp: 25, title: 'Show your working', icon: 'NotebookPen', tone: 'orange', note: '10 equations' },
      { id: 'mistake', kind: 'steps', set: 'mistake', xp: 15, title: 'Find the mistake', icon: 'Search', tone: 'rose', note: '6 solutions' },
      { id: 'story', kind: 'steps', set: 'story', xp: 20, title: 'Write the equation', icon: 'FileText', tone: 'violet', note: '6 problems' },
      { id: 'quiz', kind: 'quiz', xp: 20 },
    ],
  },
  {
    // Upper Secondary Maths Unit 2 (Bowen, 22 November 2026, plan and mock-up approved
    // first): formulas, changing the subject. Unit 1's tasks and XP, 135 on offer. A
    // quarter of the practice is from Unit 1.
    track: 'UPPER_MATH', unit: 'U02', classKey: 'math:Upper Secondary', label: '2', teacher: 'Mr. Bowen',
    title: 'Formulas',
    subtitle: 'Put the numbers in, change the subject with the same moves on both sides, then use the formula.',
    tasks: [
      { id: 'lesson', kind: 'notes', xp: 15 },
      { id: 'words', kind: 'words', xp: 10 },
      { id: 'isolate', kind: 'engine', engine: 'IsolateIt', xp: 30, title: 'Isolate It', icon: 'Target', tone: 'sky', note: '12 formulas' },
      { id: 'rearrange', kind: 'steps', set: 'rearrange', xp: 25, title: 'Rearrange on paper', icon: 'NotebookPen', tone: 'orange', note: '10 formulas' },
      { id: 'mistake', kind: 'steps', set: 'mistake', xp: 15, title: 'Find the mistake', icon: 'Search', tone: 'rose', note: '6 rearrangements' },
      { id: 'use', kind: 'steps', set: 'use', xp: 20, title: 'Use the formula', icon: 'Calculator', tone: 'violet', note: '7 problems' },
      { id: 'quiz', kind: 'quiz', xp: 20 },
    ],
  },
  {
    // Year 12 Maths 1 (Bowen, 27 November 2026: "a challeneging unit taking the material we
    // already have on the dashboard and making it for my israli student who has finished her
    // year 11 ... hebrew too"; plan approved first). The Dashboard's Additional Maths 5A, made
    // harder, in English and Hebrew. A student sees it once The Current puts her in Year 12;
    // until then it opens by its address. 135 XP on offer; the unit stops at 100.
    track: 'Y12_MATH', unit: 'U01', classKey: 'math:Year 12', label: '1', teacher: 'Mr. Bowen',
    title: 'Logarithms', titleHe: 'לוגריתמים',
    subtitle: 'What a log is and when it exists, exact values, domains, and the three laws of logs.',
    subtitleHe: 'מה זה לוג ומתי הוא קיים, ערכים מדויקים, תחומי הגדרה, ושלושת חוקי הלוגריתמים.',
    tasks: [
      { id: 'lesson', kind: 'notes', xp: 15 },
      { id: 'words', kind: 'words', xp: 10 },
      { id: 'simplify', kind: 'engine', engine: 'LogSimplify', xp: 30, title: 'Log Simplifier', titleHe: 'מפשט הלוגים', icon: 'Superscript', tone: 'sky', note: '20 questions', noteHe: '20 שאלות' },
      { id: 'domains', kind: 'steps', set: 'domains', xp: 20, title: 'Domains', titleHe: 'תחומי הגדרה', icon: 'Target', tone: 'teal' },
      { id: 'mistake', kind: 'steps', set: 'mistake', xp: 15, title: 'Find the mistake', titleHe: 'מצאו את הטעות', icon: 'Search', tone: 'rose' },
      { id: 'challenge', kind: 'steps', set: 'challenge', xp: 25, title: 'Challenge problems', titleHe: 'בעיות אתגר', icon: 'Flame', tone: 'violet' },
      { id: 'quiz', kind: 'quiz', xp: 20 },
    ],
  },
  {
    // Year 12 Maths 2 (Bowen, 30 November 2026: plan, tasks and the calculator badge approved
    // first, "Yes, build it"). The Dashboard's Additional Maths 5B, made harder, in English and
    // Hebrew. Every question is marked Calculator or No calculator ("identify clearly which
    // problems require calculators"); each task's note says which it mostly is. 135 XP on offer.
    track: 'Y12_MATH', unit: 'U02', classKey: 'math:Year 12', label: '2', teacher: 'Mr. Bowen',
    title: 'Exponential Equations, e and ln', titleHe: 'משוואות מעריכיות, e ו-ln',
    subtitle: 'Take logs, hidden quadratics, e and ln, growth and decay. Every question says whether it needs a calculator.',
    subtitleHe: 'הפעלת לוג, משוואות ריבועיות נסתרות, e ו-ln, גדילה ודעיכה. כל שאלה אומרת אם צריך מחשבון.',
    tasks: [
      { id: 'lesson', kind: 'notes', xp: 15 },
      { id: 'words', kind: 'words', xp: 10 },
      { id: 'logs', kind: 'engine', engine: 'TakeLogs', xp: 25, title: 'Take Logs', titleHe: 'הפעלת לוג', icon: 'Superscript', tone: 'violet', note: '20 questions · mostly calculator', noteHe: '20 שאלות · רובן עם מחשבון' },
      { id: 'hidden', kind: 'engine', engine: 'HiddenQuad', xp: 25, title: 'Hidden Quadratic', titleHe: 'משוואה ריבועית נסתרת', icon: 'Puzzle', tone: 'rose', note: '21 questions · mostly no calculator', noteHe: '21 שאלות · רובן בלי מחשבון' },
      { id: 'growth', kind: 'steps', set: 'growth', xp: 20, title: 'Growth and decay', titleHe: 'גדילה ודעיכה', icon: 'Calculator', tone: 'teal', note: '6 problems · calculator', noteHe: '6 בעיות · מחשבון' },
      { id: 'challenge', kind: 'steps', set: 'challenge', xp: 20, title: 'Challenge problems', titleHe: 'בעיות אתגר', icon: 'Flame', tone: 'orange', note: '7 problems · both', noteHe: '7 בעיות · שני הסוגים' },
      { id: 'quiz', kind: 'quiz', xp: 20 },
    ],
  },
  {
    // Year 12 Maths 3 (Bowen, 3 December 2026: "make the next unit introducing calculus on
    // exponentials (derivatives to start) ... fully up to standard for the bagrut", built on
    // his "carry on with your best judgment" while he taught). Derivatives of eˣ and aˣ, the
    // investigation of a function, tangents and rates; the challenge is six Bagrut-style
    // questions. Almost all No calculator. ln x and integrals wait for Unit 4. 135 XP on offer.
    track: 'Y12_MATH', unit: 'U03', classKey: 'math:Year 12', label: '3', teacher: 'Mr. Bowen',
    title: 'Derivatives of Exponential Functions', titleHe: 'נגזרות של פונקציות מעריכיות',
    subtitle: 'Differentiate eˣ and aˣ, find extreme points and asymptotes, investigate a function, tangents and rates.',
    subtitleHe: 'גזירת eˣ ו-aˣ, נקודות קיצון ואסימפטוטות, חקירת פונקציה, משיקים וקצב שינוי.',
    tasks: [
      { id: 'lesson', kind: 'notes', xp: 15 },
      { id: 'words', kind: 'words', xp: 10 },
      { id: 'differentiate', kind: 'steps', set: 'differentiate', xp: 20, title: 'Differentiate', titleHe: 'גזירה', icon: 'Superscript', tone: 'sky', note: '10 functions · no calculator', noteHe: '10 פונקציות · בלי מחשבון' },
      { id: 'investigate', kind: 'engine', engine: 'Investigate', xp: 25, title: 'Investigate', titleHe: 'חקירת פונקציה', icon: 'Spline', tone: 'teal', note: '7 functions · no calculator', noteHe: '7 פונקציות · בלי מחשבון' },
      { id: 'tangents', kind: 'steps', set: 'tangents', xp: 20, title: 'Tangents', titleHe: 'משיקים', icon: 'TrendingUp', tone: 'violet', note: '6 problems · no calculator', noteHe: '6 בעיות · בלי מחשבון' },
      { id: 'challenge', kind: 'steps', set: 'challenge', xp: 25, title: 'Bagrut challenge', titleHe: 'אתגר בגרות', icon: 'Flame', tone: 'orange', note: '6 questions · mostly no calculator', noteHe: '6 שאלות · רובן בלי מחשבון' },
      { id: 'quiz', kind: 'quiz', xp: 20 },
    ],
  },
  {
    // Year 12 Maths 4 (Bowen, 7 December 2026: "the final unit on logs covering bagrut
    // standards for integration of exponentials and logs"; plan approved, "Yes, build it").
    // (ln x)′, the integrals of eˣ, aˣ, 1/x, f′/f and f′e^f, exact definite integrals, areas
    // under and between curves (the Areas engine), volumes of revolution, and six
    // Bagrut-style questions. Almost all No calculator. The last exp/log unit. 135 XP on offer.
    track: 'Y12_MATH', unit: 'U04', classKey: 'math:Year 12', label: '4', teacher: 'Mr. Bowen',
    title: 'Integrals of Exponential and Log Functions', titleHe: 'אינטגרלים של פונקציות מעריכיות ולוגריתמיות',
    subtitle: 'Differentiate ln x, integrate eˣ, aˣ, 1/x and f′/f, exact areas and volumes of revolution.',
    subtitleHe: 'גזירת ln x, אינטגרלים של eˣ, aˣ, 1/x ו-f′/f, שטחים מדויקים ונפחי גופי סיבוב.',
    tasks: [
      { id: 'lesson', kind: 'notes', xp: 15 },
      { id: 'words', kind: 'words', xp: 10 },
      { id: 'integrate', kind: 'steps', set: 'integrate', xp: 20, title: 'Integrate', titleHe: 'אינטגרלים', icon: 'Sigma', tone: 'sky', note: '10 integrals · no calculator', noteHe: '10 אינטגרלים · בלי מחשבון' },
      { id: 'areas', kind: 'engine', engine: 'Areas', xp: 25, title: 'Areas', titleHe: 'שטחים', icon: 'AreaChart', tone: 'teal', note: '7 regions · no calculator', noteHe: '7 תחומים · בלי מחשבון' },
      { id: 'volumes', kind: 'steps', set: 'volumes', xp: 20, title: 'Volumes', titleHe: 'נפחים', icon: 'Cylinder', tone: 'violet', note: '6 problems · mostly no calculator', noteHe: '6 בעיות · רובן בלי מחשבון' },
      { id: 'challenge', kind: 'steps', set: 'challenge', xp: 25, title: 'Bagrut challenge', titleHe: 'אתגר בגרות', icon: 'Flame', tone: 'orange', note: '6 questions · no calculator', noteHe: '6 שאלות · בלי מחשבון' },
      { id: 'quiz', kind: 'quiz', xp: 20 },
    ],
  },
  {
    // Year 12 Maths 5 (Bowen, 10 December 2026: "create a 5th unit. cover any topics from the
    // bagrut year 12 curricumlm that i am missin ... i really want more challenge questions
    // based on bagrut exam questions ... more graphs ... very high quality widgets"; built on
    // his "work on this autonomously with your best judgment"). Power functions, areas that
    // cross, volumes between two curves, the graph of f′, |f|; nine whole Bagrut questions,
    // every part in order, each with a live graph that fills in as it is answered, and each
    // volume turned in 3D. All No calculator but one quiz question. 135 XP on offer.
    track: 'Y12_MATH', unit: 'U05', classKey: 'math:Year 12', label: '5', teacher: 'Mr. Bowen',
    title: 'Bagrut Practice: Powers, Areas and Volumes', titleHe: 'תרגול בגרות: חזקות, שטחים ונפחים',
    subtitle: 'Powers with fraction exponents, areas that cross, volumes between two curves, and whole Bagrut questions with graphs.',
    subtitleHe: 'חזקות עם מעריך שבר, שטחים שנחתכים, נפחים בין שתי עקומות, ושאלות בגרות שלמות עם גרפים.',
    tasks: [
      { id: 'lesson', kind: 'notes', xp: 15 },
      { id: 'words', kind: 'words', xp: 10 },
      { id: 'bagrut1', kind: 'steps', set: 'bagrut1', xp: 35, title: 'Bagrut questions 1', titleHe: 'שאלות בגרות 1', icon: 'Flame', tone: 'orange', note: '5 questions with graphs · no calculator', noteHe: '5 שאלות עם גרפים · בלי מחשבון' },
      { id: 'volumes', kind: 'steps', set: 'volumes', xp: 25, title: 'Volumes', titleHe: 'נפחים', icon: 'Cylinder', tone: 'violet', note: '6 solids in 3D · no calculator', noteHe: '6 גופים בתלת-ממד · בלי מחשבון' },
      { id: 'bagrut2', kind: 'steps', set: 'bagrut2', xp: 30, title: 'Bagrut questions 2', titleHe: 'שאלות בגרות 2', icon: 'Target', tone: 'teal', note: '4 questions: powers and volumes · no calculator', noteHe: '4 שאלות: חזקות ונפחים · בלי מחשבון' },
      { id: 'quiz', kind: 'quiz', xp: 20 },
    ],
  },
  {
    // Year 12 Maths 6 (Bowen, 10 December 2026: "move on to a new unit in the [Bagrut]
    // curriculum focusing on the trig functions to get started"). Radians, the graphs of sin,
    // cos and tan, trig equations in an interval, derivatives, extreme points with the ends,
    // integrals, areas and a volume. Shipped to the student on his "Ship Unit 6" the same day.
    // 115 XP on offer.
    track: 'Y12_MATH', unit: 'U06', classKey: 'math:Year 12', label: '6', teacher: 'Mr. Bowen',
    title: 'Trigonometric Functions', titleHe: 'פונקציות טריגונומטריות',
    subtitle: 'Radians, the graphs of sin, cos and tan, trig equations, derivatives and integrals, and Bagrut questions on an interval.',
    subtitleHe: 'רדיאנים, הגרפים של sin, cos ו-tan, משוואות טריגונומטריות, נגזרות ואינטגרלים, ושאלות בגרות בתחום.',
    tasks: [
      { id: 'lesson', kind: 'notes', xp: 15 },
      { id: 'words', kind: 'words', xp: 10 },
      { id: 'differentiate', kind: 'steps', set: 'differentiate', xp: 30, title: 'Differentiate', titleHe: 'גזירה', icon: 'Superscript', tone: 'sky', note: '8 functions · no calculator', noteHe: '8 פונקציות · בלי מחשבון' },
      { id: 'bagrut', kind: 'steps', set: 'bagrut', xp: 40, title: 'Bagrut questions on trig', titleHe: 'שאלות בגרות בטריגונומטריה', icon: 'Waves', tone: 'orange', note: '5 questions with graphs · no calculator', noteHe: '5 שאלות עם גרפים · בלי מחשבון' },
      { id: 'quiz', kind: 'quiz', xp: 20 },
    ],
  },
]

// ---------------------------------------------------------------- tutoring courses
// Additional Maths (Bowen, 3 December 2026: "an add math course with the first units
// being exponentials 1-3 based on the modified version we made my y12 girl (we do not
// need hebrew for this)"). A tutoring course (`tutoring: true`): only the students their
// tutor gives it to see it, and only a tutor among staff (src/lib/unitsSeen.js,
// supabase/learn-tutoring.sql). English only (`englishOnly`). Not the Dashboard's own
// ADD_MATH track.
//
// Units 1 and 2 are its own (Bowen, 3 December 2026: "make the changes to fill in the gaps
// per the previous plan", then "Rework into 3 units"): Year 12's units copied without the
// Hebrew or the Bagrut, with the Cambridge IGCSE Additional Maths (0606) parts Year 12 did
// not have. Unit 1 adds change of base and log quadratics; Unit 2 adds the graphs of
// keⁿˣ + a and k ln(ax + b) and straight-line form, and leaves out exponential
// inequalities. Every question is marked Calculator (Paper 2) or No calculator (Paper 1).
// 135 XP on offer each; a unit stops at 100.
UNITS.push(
  {
    track: 'ADD_MATH', unit: 'U01', classKey: 'math:Additional', label: '1', teacher: 'Mr. Bowen',
    tutoring: true, englishOnly: true,
    title: 'Logarithms',
    subtitle: 'What a log is, exact values, the three laws, change of base, and equations with logs.',
    tasks: [
      { id: 'lesson', kind: 'notes', xp: 15 },
      { id: 'words', kind: 'words', xp: 10 },
      { id: 'simplify', kind: 'engine', engine: 'LogSimplify', xp: 30, title: 'Log Simplifier', icon: 'Superscript', tone: 'sky', note: '20 questions · no calculator' },
      { id: 'base', kind: 'steps', set: 'base', xp: 20, title: 'Change of base and log quadratics', icon: 'ArrowLeftRight', tone: 'teal', note: '8 problems · no calculator' },
      { id: 'mistake', kind: 'steps', set: 'mistake', xp: 15, title: 'Find the mistake', icon: 'Search', tone: 'rose', note: '7 workings · no calculator' },
      { id: 'challenge', kind: 'steps', set: 'challenge', xp: 25, title: 'Exam challenge', icon: 'Flame', tone: 'violet', note: '8 problems · no calculator' },
      { id: 'quiz', kind: 'quiz', xp: 20 },
    ],
  },
  {
    track: 'ADD_MATH', unit: 'U02', classKey: 'math:Additional', label: '2', teacher: 'Mr. Bowen',
    tutoring: true, englishOnly: true,
    title: 'Exponential Equations, Graphs and Straight Lines',
    subtitle: 'Take logs, hidden quadratics, e and ln, the graphs of eˣ and ln x, growth and decay, and straight-line form.',
    tasks: [
      { id: 'lesson', kind: 'notes', xp: 15 },
      { id: 'words', kind: 'words', xp: 10 },
      { id: 'logs', kind: 'engine', engine: 'TakeLogs', xp: 20, title: 'Take Logs', icon: 'Superscript', tone: 'violet', note: '20 questions · mostly calculator' },
      { id: 'hidden', kind: 'engine', engine: 'HiddenQuad', xp: 20, title: 'Hidden Quadratic', icon: 'Puzzle', tone: 'rose', note: '21 questions · mostly no calculator' },
      { id: 'graphs', kind: 'steps', set: 'graphs', xp: 15, title: 'Graphs of eˣ and ln', icon: 'Spline', tone: 'teal', note: '6 graphs · no calculator' },
      { id: 'lines', kind: 'steps', set: 'lines', xp: 20, title: 'Straight-line form', icon: 'TrendingUp', tone: 'sky', note: '6 problems · mostly calculator' },
      { id: 'challenge', kind: 'steps', set: 'challenge', xp: 15, title: 'Exam challenge', icon: 'Flame', tone: 'orange', note: '8 problems · both' },
      { id: 'quiz', kind: 'quiz', xp: 20 },
    ],
  },
)

// IGCSE Chemistry (Bowen, 14 December 2026: "look for the chemistry units ... carefully port
// them over to learn in the new style ... crop some of the busy work, because I feel like those
// units were a little monotonous", then "Yes, pilot 6.2"). The Dashboard's IGCSE_CHEM track,
// Cambridge IGCSE Chemistry 0620 taken through Wolsey Hall: one Wolsey topic is one unit, with
// the Dashboard's ids (M06_2 = Module 6, topic 2). A tutoring course, English only, in the
// shape of Additional Maths 2: lesson, key words, the topic's own tasks, two step sets, quiz.
// The Dashboard's Practice, Questions and Source Analysis became the two step sets; Games went.
// 6.1 followed the pilot the same day ("now do 6.1").
UNITS.push(
  {
    track: 'IGCSE_CHEM', unit: 'M06_1', classKey: 'chemistry:IGCSE', label: '6.1', teacher: 'Mr. Bowen',
    tutoring: true, englishOnly: true,
    title: 'Acids, Bases and Alkalis',
    subtitle: 'The lab acids and alkalis, bases, indicators, the pH scale, and strong and weak acids.',
    tasks: [
      { id: 'lesson', kind: 'notes', xp: 15 },
      { id: 'words', kind: 'words', xp: 10 },
      { id: 'formulae', kind: 'engine', engine: 'Formulae', xp: 20, title: 'Formulae', icon: 'FlaskConical', tone: 'teal', note: '10 compounds' },
      { id: 'questions', kind: 'steps', set: 'questions', xp: 25, title: 'Exam questions', icon: 'NotebookPen', tone: 'orange' },
      { id: 'challenge', kind: 'steps', set: 'challenge', xp: 20, title: 'Exam challenge', icon: 'Flame', tone: 'rose' },
      { id: 'quiz', kind: 'quiz', xp: 20 },
    ],
  },
  {
    track: 'IGCSE_CHEM', unit: 'M06_2', classKey: 'chemistry:IGCSE', label: '6.2', teacher: 'Mr. Bowen',
    tutoring: true, englishOnly: true,
    title: 'Reactions of Acids and Bases',
    subtitle: 'Salts, the three acid reactions as word and symbol equations, neutralisation, and the ionic equation.',
    tasks: [
      { id: 'lesson', kind: 'notes', xp: 15 },
      { id: 'words', kind: 'words', xp: 10 },
      { id: 'equations', kind: 'engine', engine: 'Equations', xp: 20, title: 'Equations', icon: 'FlaskConical', tone: 'teal', note: '8 equations' },
      { id: 'ionic', kind: 'engine', engine: 'SpectatorStrike', xp: 20, title: 'Spectator Strike', icon: 'Scissors', tone: 'violet', note: '7 reactions' },
      { id: 'questions', kind: 'steps', set: 'questions', xp: 25, title: 'Exam questions', icon: 'NotebookPen', tone: 'orange' },
      { id: 'challenge', kind: 'steps', set: 'challenge', xp: 20, title: 'Exam challenge', icon: 'Flame', tone: 'rose' },
      { id: 'quiz', kind: 'quiz', xp: 20 },
    ],
  },
)

// Unit 3 still reads Year 12 Maths 3's files (`from`), so a fix there is a fix here
// (Bowen, 3 December 2026: "lets keep the unit 3 a bit closer to the previous"); progress
// is saved under ADD_MATH, and "Bagrut" reads "exam" (`relabel`).
const EXAM_WORDS = [['Bagrut challenge', 'Exam challenge'], ['Bagrut pace', 'Exam pace'], ['a Bagrut question', 'an exam question']]
const examWords = (text) => EXAM_WORDS.reduce((s, [a, b]) => s.split(a).join(b), text)
for (const [unit, from] of [['U03', 'Y12_MATH/U03']]) {
  const y12 = UNITS.find((u) => `${u.track}/${u.unit}` === from)
  UNITS.push({
    track: 'ADD_MATH', unit, classKey: 'math:Additional', label: y12.label, teacher: 'Mr. Bowen',
    tutoring: true, from, englishOnly: true, relabel: EXAM_WORDS,
    title: y12.title, subtitle: y12.subtitle,
    // Year 12's tasks and XP, in English: the Hebrew names are left behind.
    tasks: y12.tasks.map((t) => {
      const out = Object.fromEntries(Object.entries(t).filter(([k]) => !k.endsWith('He')))
      for (const k of ['title', 'note']) if (out[k]) out[k] = examWords(out[k])
      return out
    }),
  })
}

export const unitKey = (u) => `${u.track}/${u.unit}`
/** The folder a unit's files are in: its own, or the unit it borrows them from (`from`). */
export const unitSource = (u) => u.from || unitKey(u)
export const findUnit = (track, unit) => UNITS.find((u) => u.track === track && u.unit === unit) || null
export const findTask = (u, id) => (u?.tasks || []).find((t) => t.id === id) || null

/** A task's XP from its record: the best score (0..1) times the task's XP. */
export function taskXP(task, record) {
  const best = Math.max(0, Math.min(1, Number(record?.best) || 0))
  return Math.round(best * task.xp)
}

/** The tasks a unit must have finished before it counts as finished (`mustFinish`), in order. */
export const mustFinishOf = (unit) => (unit?.mustFinish || [])
  .map((id) => (unit?.tasks || []).find((t) => t.id === id)).filter(Boolean)

/** True once a task has been finished at least once. */
export const taskDone = (record) => (record?.runs || 0) > 0

/**
 * A unit's XP from its records ({ [taskId]: record }):
 *   xp     the XP held, at most 100
 *   offer  the XP its tasks offer together (can be more than 100)
 *   done   100 XP, or 80 with the quiz finished (80 alone when the unit has no quiz); with
 *          `unit.mustFinish`, 80 with every task it names finished, and nothing less
 */
export function unitXP(unit, records = {}) {
  const tasks = unit?.tasks || []
  const raw = tasks.reduce((s, t) => s + taskXP(t, records?.[t.id]), 0)
  const xp = Math.min(raw, UNIT_XP)
  const quiz = tasks.find((t) => t.kind === 'quiz')
  const must = mustFinishOf(unit)
  // `finishAll` (Science Quarter 2 Review): finished once every task is done, whatever the XP.
  const done = unit?.finishAll ? tasks.every((t) => taskDone(records?.[t.id]))
    : must.length
    ? xp >= UNIT_DONE_XP && must.every((t) => taskDone(records?.[t.id]))
    : xp >= UNIT_XP || (xp >= UNIT_DONE_XP && (!quiz || taskDone(records?.[quiz.id])))
  return { xp, offer: tasks.reduce((s, t) => s + t.xp, 0), done }
}

/**
 * What to do next in a unit, and why (the Dashboard's rule, without locks):
 *   a task left half done; then the first task never opened, in order; then the task
 *   with the most XP still to win. Null when every task holds its full XP (or, for a quiz
 *   that counts once, `oneGo`, has been handed in).
 * `why` is 'continue', 'start' (nothing done in the unit yet), 'next' or 'more'.
 */
export function nextTaskOf(unit, records = {}) {
  const tasks = unit?.tasks || []
  const left = (t) => t.xp - taskXP(t, records?.[t.id])
  // Not a quiz that counts once (`oneGo`) once handed in: it has no more XP to win; nor a
  // task still locked behind another (`after`).
  const todo = tasks.filter((t) => left(t) > 0 && !(t.oneGo && taskDone(records?.[t.id])) && !(t.after && !taskDone(records?.[t.after])))
  if (!todo.length) return null
  const half = todo.find((t) => records?.[t.id] && !taskDone(records[t.id]))
  if (half) return { task: half, why: 'continue' }
  const fresh = todo.find((t) => !records?.[t.id])
  if (fresh) return { task: fresh, why: tasks.some((t) => records?.[t.id]) ? 'next' : 'start' }
  return { task: [...todo].sort((a, b) => left(b) - left(a))[0], why: 'more' }
}

/** Where a unit opens: its own page. The address's ?demo travels with it. */
export const unitHref = (u, search = '', task = '') =>
  `${import.meta.env?.BASE_URL || '/'}unit/${search}#/${u.track}/${u.unit}${task ? `/${task}` : ''}`
