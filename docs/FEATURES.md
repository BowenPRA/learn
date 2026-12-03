# PRA Learn: feature map

What PRA Learn already has, one line a feature: the name the page or the code uses,
what it does, its main files and its address. Written 13 November 2026 from the code
at commit f0d3ddf.

**Before building or saying something is missing:** search this file, then grep the
repo, then read `docs/NOT-MOVED.md` (what stayed in the old classroom repo). Add a line
here in the same change as any new feature, and run `npm run check:features`.

Paths in backticks are from the repo root; `<x>` stands for any folder. Addresses start
with `/`: `/` is PRA Learn itself, `/classroom/` the decks, `/unit/` the units. All three
are hash routes (`/#/...`), because GitHub Pages has no server rewrites.

## 1. Student pages

- **Sign-in**: two boxes, name and secret code; Pip waves; EN/VI switch. `src/pages/SignIn.jsx` · `/`
- **This is a shared computer**: sign-in kept for the open tab only (sessionStorage). `src/lib/supabase.js`
- **Student home**: welcome card with one Start button, XP card, then every list below. `src/pages/StudentHome.jsx` · `/`
- **Late / This week / Coming up / Done**: lesson packs sorted by due date. `src/pages/StudentHome.jsx`
- **My courses**: the student's units as cards with XP and "n of N done". `src/components/UnitCards.jsx`
- **Arcade banner**: the way into the Arcade from the home page. `src/pages/StudentHome.jsx`
- **My Writing (home page)**: a row a unit, newest three, with its two writing assignments side by side: Online (the best mark /12, or Start it, Not finished, Waiting for mark) and On paper (the mark /100 with "Fix your writing" while fixes are left, or Waiting for mark, Not written yet); each opens its report (Back comes home) or its task; "See all my writing" opens My Writing. High on the page, shown when a unit has timed writing. `src/components/WritingCard.jsx`, `src/lib/essays.js` (`writingByUnit`)
- **Lessons from class**: the year group's classroom decks, newest 3 per subject, then all by unit. `src/components/ClassroomLessons.jsx`
- **Lesson page**: one card per part (Review, Practice) with progress and the next part marked. `src/pages/PackPage.jsx` · `/p/:slug`
- **Guided review**: back through the lesson's slides, a check question to go on. `src/pages/ReviewPlayer.jsx`, `src/pack/Slide.jsx`, `src/pack/Check.jsx` · `/p/:slug/review`
- **Step-by-step practice**: practice items on the step engine, hints, Show me, slips. `src/pages/PracticePlayer.jsx`, `src/stepPractice/` · `/p/:slug/practice`
- **Done screen**: Pip cheering, stars for first-try answers, the next thing to do. `src/components/DoneScreen.jsx`
- **Listen**: reads slide and question text aloud with the browser's own voices. `src/components/Listen.jsx`
- **My results**: the student's own stars per part, no class ranking; its card on the home page shows only to students with lesson packs. `src/pages/MyResults.jsx` · `/me`
- **Language switch (EN/VI)**: the portal's own words; content carries its own `…Vn` twins. `src/lib/i18n.jsx`, `src/components/ui.jsx`
- **Pip the otter**: mascot with moods (happy, calm, sad, surprised, dizzy, asleep). `src/components/Pip.jsx`, `src/components/pip/storyCharacter.js`
- **Demo mode**: sample Year 5 class and four packs in the browser, and an Upper Secondary English class with made-up writing; no .env, or `?demo`. `src/lib/api.js`, `src/lib/demo/backend.js`, `src/lib/demo/packY5Negatives.js`
- **Demo band**: strip on every page in demo mode, with a reset. `src/components/ui.jsx`
- **Classes PRA Learn is for**: English, Maths, Science, Technology, Year 1 up; others hidden. `src/data/subjects.js`

## 2. Teacher / staff pages

- **Staff sign-in**: The Current login, email + password (a short name maps to the old Dashboard form). `src/pages/SignIn.jsx`, `src/lib/live.js`
- **Who is signed in**: student, staff with classes, or neither (turned away). `src/lib/auth.jsx`, `src/App.jsx`
- **My classes (teacher home)**: classes by year group, with students, logins, packs, decks. `src/pages/TeacherHome.jsx` · `/`
- **Units (teacher home)**: every unit, for staff to open. `src/pages/TeacherHome.jsx`, `src/components/UnitCards.jsx`
- **Lessons from class (staff)**: every deck with its class, folded by unit, with Plan links. `src/components/ClassroomLessons.jsx`
- **Classroom games**: staff-only list of games (Jeopardy, Guess Who, Guess the Teacher), with a shortcut down to it under the staff home's title (office logins see every class above it). `src/components/ClassroomLessons.jsx`, `src/data/classroomLessons.js`, `src/pages/TeacherHome.jsx`
- **Class page**: one class's packs, results, logins, unit XP and decks. `src/pages/ClassView.jsx` · `/t/:classKey`
- **Open / Hide / Due date**: staff publish, hide and date a pack for the class. `src/pages/ClassView.jsx`, `src/lib/live.js`
- **Most missed + Common slips**: the questions most of the class got wrong, slips and who hit them. `src/pages/ClassView.jsx`, `src/stepPractice/model.js`
- **Who did what**: per student first score, runs, stars, started. `src/pages/ClassView.jsx`
- **Logins on the class page**: make logins, Reset code, Block / Unblock, last seen. `src/pages/ClassView.jsx`
- **Login cards**: print name, login name, secret code and address; Done forgets them. `src/pages/LoginCards.jsx`, `src/lib/cards.js` · `/t/:classKey/cards`
- **Unit XP table**: a class's XP task by task, one table a unit. `src/components/UnitXPTable.jsx`
- **Writing (class page)**: a class's timed writing, a row a student and a column a writing task, each cell the student's best piece (×n for how many they wrote), with flags, notes, averages and filters (needs a look, no note yet). `src/components/ClassWriting.jsx`
- **Writing reader (teacher)**: one essay with the AI's report, the teacher's own mark and note, Previous and Next through each student's best piece for the same task; one student's writing over time. `unit/app/writing/ClassReader.jsx` · `/unit/#/writing/class/<class>/<essay>`, `/unit/#/writing/class/<class>/student/<id>`
- **Writing on paper (teacher)**: timed writing done on the printed sheet, typed up with every mistake kept and added by staff in the SQL editor (task `paper`), with photos of the sheet in a private bucket; marked out of 100 in the SQL editor (plan 5, answers the prompt 20, paragraphs 20, complete sentences 35 as the share of sentences complete, grammar 20); an "On paper" column on the class page for every unit with a Writing on paper task, and the reader shows the mark part by part with the sentences to fix, the text, the plan and the photos. Students see their own, written to them, on the unit's Writing on paper task, in My Writing and on the home page (never as unfinished writing, no XP). `supabase/learn-paper-writing.sql`, `unit/app/writing/PaperEssay.jsx`, `src/lib/essays.js`
- **Class gate**: a class page for a non-PRA Learn class goes home. `src/App.jsx`
- **Teacher's plan**: staff-only printable plan of a deck (one A4 page). `classroom/src/pages/Plan.jsx` · `/classroom/#/plan/<course>/<slug>`

## 3. Classroom decks and the player

- **Classroom page**: plays Mr Bowen's decks exactly as taught, to anyone with the link: no sign-in needed (games, plans and the Phone remote button need one). `classroom/main.jsx`, `classroom/index.html` · `/classroom/#/lesson/<course>/<slug>`
- **Lesson list**: what can be opened and where it is listed, in teaching order. `src/data/classroomLessons.js`
- **Hidden lesson**: `hidden: true` keeps a deck off every list; its address still opens it. `src/data/classroomLessons.js`
- **Staff-only lesson**: `staffOnly: true` lists a deck for staff and never on a student's home. `src/data/classroomLessons.js`, `src/components/ClassroomLessons.jsx`
- **Courses**: `y7-math`, `y7-science`, `upper-english` and `upper-math` (English only), `games`, with colours and unit names. `classroom/content/courses.js`
- **Upper Secondary English class decks**: Unit 1 Complete Sentences, Unit 2 in two parts (2a Be and Agreement, 2b Tense) and Unit 3 Nouns and Articles, 15 or 16 slides each for about 30 minutes, staff only; the class follows on the unit's notes, and the plan says which notes slide goes with each part. `classroom/content/upper-english/U01/`, `classroom/content/upper-english/U02/`, `classroom/content/upper-english/U02b/`, `classroom/content/upper-english/U03/` · `/classroom/#/lesson/upper-english/U01`, `/classroom/#/lesson/upper-english/U02`, `/classroom/#/lesson/upper-english/U02b`, `/classroom/#/lesson/upper-english/U03`
- **Upper Secondary Maths class deck**: Unit 2 Formulas, 14 slides for about 10 minutes, staff only; worked examples sit behind a Working reveal, and the plan maps each slide to the notes. `classroom/content/upper-math/U02/` · `/classroom/#/lesson/upper-math/U02`
- **Lesson folder**: an index.js exporting meta, slides, plan, plus its files. `classroom/content/<course>/<slug>/`
- **One lesson at a time**: lazy registry, each deck its own download. `classroom/content/registry.js`
- **Viewer**: out, student, staff or other; only staff get plans and games, and out gets no Phone remote button. `classroom/viewer.js`
- **Deck player**: slides, reveals, arrow keys, toolbars, zoom. `classroom/src/components/Deck.jsx`, `classroom/src/components/DeckChrome.jsx`
- **Slide layouts**: callout, compare, gallery, game, hero, showcase, split, stack, statement, steps. `classroom/src/components/layouts/`
- **Widgets**: a slide's interactive React component, given `lang`. `classroom/src/components/WidgetRenderer.jsx`
- **Project mode (display mode)**: full screen, no toolbars, type about 40% larger. `classroom/src/lib/useDisplayMode.js`
- **Dark mode**: light/dark switch, kept in localStorage. `classroom/src/lib/useDarkMode.js`
- **Languages EN / VN / FR / HE / EN+FR**: twin fields `…Vn`, `…Fr`, `…He`; `tr()` and `field()`; HE when a lesson sets `meta.hebrew` (Maths 7.1 Part 1, `U07_1a`; Maths 7.2 Parts 1 and 2, `U07_2a` and `U07_2`; Science 5.4, `U05_4`). `classroom/src/lib/lang.js`
- **Hebrew, right to left**: a Hebrew slide gets `dir="rtl"` and mirrors (text right, picture left); KaTeX, diagrams and widget stages stay left to right, and a vote slide (`vote: true`) keeps A on the left. `classroom/src/components/Deck.jsx`, `classroom/src/components/layouts/primitives.jsx`, `classroom/src/index.css`
- **Phone remote**: QR + 4-character room code; the phone turns slides, opens answers, presses buttons; the deck's button only for someone signed in. `classroom/src/remote/DeckRemote.jsx`, `classroom/src/components/RemotePanel.jsx` · `/classroom/#/remote/<room>`
- **Remote transport**: BroadcastChannel on one laptop, Supabase realtime broadcast to a phone. `classroom/src/lib/remote/bus.js`, `classroom/src/lib/remote/room.js`, `classroom/src/lib/remote/client.js`
- **Slide buttons on the phone**: answer box and widget buttons reachable from the remote. `classroom/src/lib/deckControls.js`
- **Plan notes on the phone**: the plan cut up slide by slide; staff only. `classroom/src/remote/planNotes.js`
- **Blank screen and countdown**: the phone remote can call them up on the projector. `classroom/src/components/DeckChrome.jsx`
- **Random student (Pick)**: draws a name; roster kept on this device only. `classroom/src/components/RandomStudent.jsx`, `classroom/src/lib/useStudentPicker.js`
- **Maths in slides**: `$…$` drawn with KaTeX. `classroom/src/lib/SafeMath.jsx`
- **Mr Bowen cartoon**: one SVG for story strips, widgets and diagrams. `classroom/src/lib/mrBowen.js`
- **Jeopardy**: 15 boards, staff only, EN+FR setting, phone screen, sounds and pictures. `classroom/content/games/G02_jeopardy/` · `/classroom/#/lesson/games/G02_jeopardy`
- **Jeopardy boards**: the boards' categories, clues and answers. `classroom/content/games/G02_jeopardy/boards.js`
- **Guess Who**: yes-or-no questions and one guess, staff only, EN/FR; Animals (36, 24 a round: Science 4.4 and more, a fact on each reveal) or Monsters, in a jungle or a night-sky scene, with cards that deal in and flip; the secret and the answers on the phone; ideas under the box; Riverbucks by question count. `classroom/content/games/G05_guess-who/` · `/classroom/#/lesson/games/G05_guess-who`
- **Guess the Teacher**: an emoji quiz for families on the TV, on its own full-window page (no deck bars): teams join on their phones by QR code with no sign-in (the QR stays on screen all game), rounds of 35 s by default with a smooth clock (Round time in Edit teachers; the emojis and points scale with it), a teacher's emojis flip up one by one until all are up at 6/7 of the round, once every team has locked in the hidden cards flip and the answer follows, each team locks in one typed guess (forgiving: accents, titles, a typo) and learns right or wrong only at the reveal, 1000 points falling to 300 with one second left (a ticking counter on the TV and phones) with the last teacher double, a live leaderboard with padlocks, one Next button (Space, Enter, →), Skip teacher, a progress bar of teachers, final leaderboard, podium; the website's look (pra.edu.vn colours, Poppins, dotted band, fronds, logo); staff only for the TV. `classroom/content/games/G06_guess-the-teacher/` · `/classroom/#/lesson/games/G06_guess-the-teacher`
- **Guess the Teacher's photo reveal**: a drumroll over the teacher's silhouette, then their cut-out portrait, name and role, and every photo of them at work dealt out as a collage, all read from the staff list on pra.edu.vn/about when the game opens (kept in the browser for next time, preloaded, nothing copied into the repo); matched by name or picked in Edit teachers; the phones get the portrait. `classroom/content/games/G06_guess-the-teacher/staff.js`, `classroom/content/games/G06_guess-the-teacher/widgets.jsx`
- **Guess the Teacher's list**: Edit teachers on the start screen (photo from pra.edu.vn, emojis, name, other names, on/off, order, shuffle), saved for every staff login in `learn_game_sets`, else on that laptop; teachers.js is the starting list. `classroom/content/games/G06_guess-the-teacher/editor.jsx`, `classroom/content/games/G06_guess-the-teacher/list.js`, `classroom/content/games/G06_guess-the-teacher/teachers.js`
- **Guess the Teacher phone**: the players' screen, English with Vietnamese lines, no answers in it. Rude team names (English and Vietnamese, through look-alike spellings) cannot join, on the phone or the TV. `classroom/content/games/G06_guess-the-teacher/phone.jsx`, `classroom/content/games/G06_guess-the-teacher/words.js` · `/classroom/#/play/<room>`, short address `/play` (`public/play/index.html`)
- **Guess Who boards and ideas**: the cards (animal photos with what a key asks about, emoji monsters) and the model questions. `classroom/content/games/G05_guess-who/boards.js`, `classroom/content/games/G05_guess-who/questions.js`
- **Game phone screen**: shared pieces for a game's remote screen. `classroom/src/remote/GamePanel.jsx`, `classroom/content/games/G02_jeopardy/remote.jsx`, `classroom/content/games/G05_guess-who/remote.jsx`
- **Games inside a deck**: a slide with `layout: 'game'`. `classroom/src/components/layouts/GameLayout.jsx`
- **Image credits**: a CREDITS.json beside each lesson's pictures, with source and licence. `classroom/content/y7-math/U01_1/images/CREDITS.json`
- **Dashboard link (unused)**: kept in the player; the page always passes no link. `classroom/src/lib/dashboardLink.js`
- **Lesson-writing kit**: method, traps, field reference. `CLAUDE.md`, `docs/LESSON-PLAYBOOK.md`, `docs/TRAPS.md`, `docs/DECK-REFERENCE.md`
- **teacher-lessons skill**: works teachers' requests from The Current's Lessons tab (written 5 Nov 2026, waiting for a redo; see `docs/THE-CURRENT.md`). `.claude/skills/teacher-lessons/SKILL.md`
- **new-lesson skill**: step-by-step run for a new deck, the quality bar, check scripts. `.claude/skills/new-lesson/SKILL.md`, `.claude/skills/new-lesson/STANDARD.md`
- **Classroom page notes**: how the page is built, adding a lesson, plan rules. `classroom/README.md`

## 4. Units, XP, gold and the Arcade

- **Units list and XP rules**: UNITS, task XP, 100 cap, done at 100 or 80 with quiz; a unit's `mustFinish` tasks (English: quiz and timed writing) must all be done. `src/data/units.js`
- **What to do next**: half-done task, then first unopened, then most XP left. `src/data/units.js`
- **Unit page**: subject banner, XP bar, Next button, task tiles under Learn / Practice / Quiz; the language picked there is remembered on the device and the tasks open in it. `unit/app/UnitHome.jsx`, `unit/main.jsx` · `/unit/#/<TRACK>/<UNIT>`
- **Hebrew in a unit (right to left)**: a unit whose data sets `meta.hebrew` adds HE to the switch (EN → FR → HE); every task screen reads `…He` twins (the notes and quiz through `heView`, the step sets through `txt`, interface words as `tr()`'s fifth argument) and turns right to left, while maths, diagrams, answer boxes and the bus stop stay left to right. Maths 7.1, 7.2 and 7.3, Year 12 Maths. `unit/src/utils/lang.js`, `unit/unit.css`
- **A task**: opens one task of a unit. `unit/main.jsx` · `/unit/#/<TRACK>/<UNIT>/<task>`
- **Course page**: XP across a course's units, carry-on banner, unit cards, Arcade banner; an EN/FR switch except on the Upper Secondary tracks (English only). `unit/app/CourseHome.jsx` · `/unit/#/<TRACK>`
- **Task look**: each task's name, icon and colour from its kind. `unit/app/taskLook.js`, `unit/app/theme.js`
- **Task kind notes (Lesson)**: self-study deck with scored checks. `unit/src/tasks/Notes.jsx`, `unit/src/components/notes/`
- **Question slides with no picture (notes layout `split`)**: the slide's text, a size up, then its question or activity in one centred column; short answer options (a fraction, a word) in one row. On a laptop, when that column would need a scrollbar, the text and the question sit side by side, centred, measured once a slide, a language and a window size. Slides with a picture keep the question beside them; `focus: false` keeps it there on any slide. `unit/src/components/notes/layouts/SplitLayout.jsx` (`FocusBody`), `unit/src/tasks/Notes.jsx` (`focusSlide`)
- **Notebook entry (Write this down)**: a write note with a `head` is drawn as a notebook entry on ruled paper with a margin: the heading to copy as a title, the rule, and an "e.g." line (`eg`); `big: true` for a method slide. Notes without a head look as before. Upper Secondary Maths 1. `unit/src/components/notes/layouts/primitives.jsx` (`Note`)
- **Notebook working (notes layout `work`)**: a worked example written like a notebook page: each move under the term it undoes on both sides (the −9 under the +9 and under the 14), x terms blue and numbers amber (the Balance chips' colours), the words for each move in the margin (under the working on a phone), one step at a time with Next step / Show all, then the check line; the maths is bigger when there are fewer lines. Also on the layout: an expression's terms sorted into x terms and numbers (`groups`), and arrows from the number outside a bracket to each term inside (`expand`). Every line is worked out from the equation and the moves; the checker refuses moves that do not end with x on its own. `unit/src/components/notes/layouts/WorkLayout.jsx`, `unit/src/components/math/NotebookWorking.jsx`, `unit/src/utils/working.js`
- **Fill-in question (notes)**: fraction sentences with boxes to type into (23/6 = ☐ ☐/6) or a sign to tap (= ≠ < >), with sums and chains since Maths 7.2 (1/4 + 3/8 = ☐/8 = …) and products since Maths 7.3 (2/3 × 3/8 = ☐/☐, 1/2 of 1/8 = ☐/☐); one Check, a hint on the first mistake, then the answers. Every line is proved true when checked. A line can also be an equation to solve (`{ solve: '3x + 7 = 22' }` shows "x = ☐"): its answer, a negative or a fraction too, is worked out from the equation, and the hint names the move for its shape (Upper Secondary Maths 1). Or a formula (Upper Secondary Maths 2): `{ rearrange: 'd = st', for: 't' }` shows "t = ☐" for the new formula typed with letters, any correct form right ("d/s", "t = d ÷ s", p for P); `{ use: 'P = 2l + 2w', find: 'l', with: { P: 40, w: 6 } }` asks for the number, rearranging first when the letter is not the subject; the hint names the first move. Or a log (Year 12 Maths 1): `{ log: [8, '4√2'] }` "log₈(4√2) = ☐" (a negative or a fraction too; a base or number may be a fraction, a decimal or a root); `{ combine: { base, terms, number } }` "2 log₃ 5 + log₃ 4 = log₃ ☐", then "= ☐" when the one log is an exact number; `{ pq: '0.72' }` "lg 0.72 = ☐" typed with p = lg 2 and q = lg 3; `{ rel: { k, base, arg } }` given log_a b = k; every answer worked out exactly, the hint naming the move with the line's own numbers. Or an exponential (Year 12 Maths 2): `{ sf: item }` an equation, "x = ☐" to 3 significant figures (any Take Logs item); `{ hidden: item }` a hidden quadratic, every x exact, typed in either order; `{ undo: { terms } }` "e^(−2 ln 5) = ☐"; `{ lnE: [3, '1/2'] }` "ln(e³√e) = ☐"; `{ meet: { a, b } }` when two exponentials are equal, to 3 s.f.; a right value with more figures is accepted, two figures or a cut-off value is not. `unit/src/components/notes/FillActivity.jsx`, `unit/src/utils/fracFill.js`, `unit/src/utils/logFill.js`, `unit/src/utils/expFill.js`
- **Formula working (notes layout `work`)**: Unit 1's notebook working for a formula (`work: { formula, for, try }`): the term with the letter you want blue (as x was), every other letter and number amber, each move under what it undoes on both sides, the words in the margin, turning the formula round said in violet, then a check with numbers (the `try` values give the letter, which is put back into the formula). The moves are the taught strategy, worked out from the formula. `work: [a, b]` shows two workings side by side with one Next step (3x + 7 = 22 beside ax + b = c); `aside: true` puts the notes beside a tall working; the maths is sized to fit the slide at 1366×768 and the screen width on a phone. Upper Secondary Maths 2. `unit/src/components/math/FormulaWorking.jsx`, `unit/src/components/math/formulaSize.js`, `unit/src/utils/working.js`, `unit/src/utils/formula.js`
- **Log working (notes layout `work`)**: simplifying logs to one log written a line a move, with the move in the margin (a number written as a log, the numbers in front moved inside, plus multiplies and minus divides, the number worked out, a power of the base or finished); Next step / Show all in English, French or Hebrew; `work: [{ log }, { log }]` two side by side. Every line from the Log Simplifier's model. Year 12 Maths 1. `unit/src/components/math/LogWorking.jsx`, `unit/src/utils/logs.js`
- **Task kind words (Key words)**: word cards with audio, then a vocab quiz; the EN/FR switch and "and French" only when the words have French, or EN/HE with the Hebrew word, meaning and sentence on each card when they have Hebrew (Year 12 Maths 1). `unit/app/Words.jsx`
- **Task kind engine**: interactive screens listed in ENGINES. `unit/app/engines.js`
- **Tide Lab**: Science 3.4 river tide task. `unit/src/tasks/TideLab.jsx`
- **Protractor**: drag and turn a protractor onto 8 angles, read and type the size. `unit/app/tasks/ProtractorTask.jsx`
- **Quadrilaterals (QuadCheck)**: draw from a sketch, fourth angle, 360° check. `unit/src/tasks/ZeroLine.jsx`
- **Bus Stop (short division)**: the whole bus stop open from the first problem, as on paper: every digit and remainder typed, +0 to add a zero, the answer typed underneath (rounded for a `dp` item). One Check marks up to the first mistake, which gets a hint; Hint and Show me only on request; a problem filled in pays half. Items may be fractions ("Write 13/8 as a decimal"). The board in hand is saved as it is typed and reopens as it was; the end of a go offers to redo the problems paid half; the answers so far beside the board from 1024 px. Maths 7.1's Fractions to decimals (engine BusStop). `unit/src/tasks/ShortDivision.jsx`, `unit/src/utils/shortDivision.js`
- **Balance (solving equations)**: the Dashboard's Balance task: the equation on a beam, one move (+ − × ÷ a number or an x term) done to both sides at a time, the written working building up beside it; Undo, Reset, Show me (half marks); an item's `tidy` shows the equation as written (a bracket, like terms) above its first line. Saves after each equation and opens at the first one not solved. No answer key: the moves, target and hint come from the equation. Upper Secondary Maths 1 (engine Balance). `unit/src/tasks/EquationBalance.jsx`, `unit/src/components/math/LinearMath.jsx`, `unit/src/utils/linearEquation.js`
- **Upper Secondary Maths 1 Solving Equations**: English only; lesson notes (16 slides: notebook working on every worked example, two kinds of terms with a sort, grouping like terms, brackets in two slides; seven typed questions), Balance, Show your working (each line typed), Find the mistake (Mr Bowen's worked solutions), Write the equation (word problems), quiz. `unit/src/data/UPPER_MATH/U01/`, `unit/content/UPPER_MATH/U01/` · `/unit/#/UPPER_MATH/U01`
- **Isolate It (changing the subject)**: the Dashboard's Acellus Physics task, isolate stage only: the formula on Balance's beam, one side on each pan, the term with the wanted letter blue; pick + − × ÷ √ and a term, letter or number, and the move shows on both pans before "Do it to both sides"; "Turn it round" when the letter is on the right; the lesson's formula working grows underneath. Undo, Reset, Show me (half marks); saves after each formula. No answer key: moves, target and Show me come from the formula. Upper Secondary Maths 2 (engine IsolateIt). `unit/src/tasks/IsolateIt.jsx`, `unit/src/utils/formula.js`
- **Typed formula step (step engine `formula` input)**: a step whose answer is a side of a formula typed with letters ("(P - 2w)/2"); any form with the same value is right, a small letter is read as its capital, a whole line ("t = d/s") is fine, and a slip is matched the same way. `unit/src/stepPractice/model.js`, `unit/src/utils/formula.js`; lines and slips for changing the subject built by `unit/src/utils/formulaSteps.js`
- **Upper Secondary Maths 2 Formulas**: English only; lesson notes (18 slides: what a formula is, putting numbers in, the same moves as Unit 1 side by side, one move, two moves, making y the subject, a letter on the bottom, a fraction and a bracket, rearrange then use it, a square root; eleven questions, five typed), Isolate It, Rearrange on paper (each line typed), Find the mistake (Mr Bowen's rearrangements), Use the formula (speed, perimeter, temperature, cost, area), quiz; a quarter of the practice from Unit 1. `unit/src/data/UPPER_MATH/U02/`, `unit/content/UPPER_MATH/U02/` · `/unit/#/UPPER_MATH/U02`
- **Make Them Match / Same Denominator (adding fractions on bars)**: one screen for both. Different denominators: tap the first number in both times tables (jumps on one number line from 0, the first table above it and the second below, so a number in both is where the jumps meet; it lights green in both rows) and both bars are cut into that many pieces; change each fraction with the × typed on the bottom and copied onto the top arrow; add the tops (the bottom typed too: adding the bottoms is the trap); then "Is it finished?" until it is (a mixed number, the simplest form, either road). The same denominator skips the first two stages. Each level works differently: level 1 taps the common denominator, level 2 types it (Hint brings the number line back), level 3 is the finished answer alone, worked in the book, and a wrong one opens the stages at its slip (not finished, the whole lost, the bottoms added). A problem may carry one sentence of story. The fractions beside the bars and in each stage are drawn in the same bold type as the boxes. Each mistake named; Hint and Show me on request; half marks after help; saved as it is typed; redo the ones paid half. Maths 7.2 (engines SameDenominator, MakeThemMatch). `unit/src/tasks/MakeThemMatch.jsx`, `unit/src/utils/addFractions.js`
- **Cross-cancel / Multiply (multiplying two fractions)**: one board for both (rebuilt 1 December 2026). The sum is drawn once, big, and worked on where it is: tap a number and it pairs with the number across the × (a dashed diagonal). The same number on both: both cross out to 1, nothing to type. One goes into the other: the small one crosses out to 1 and one box on the sum takes what the other becomes. A common factor: a box beside each for what it becomes, any common factor counted. No common factor, a 0 for a number ÷ itself, subtracting instead of dividing and a mismatched divisor are each named. The answer is typed where the "?" was: Cross-cancel shows the boxes after the first cancel and points out a right amount that can still cancel (no "Nothing else cancels" button); Multiply shows them at once, tapping to cancel is optional, any fraction of the right amount pays in full and the board then shows the cancelling. Hint and Show me (the next step) on request; a second slip of the same kind shows it; half marks after help; saved as it is typed; redo the ones paid half. English, French and Hebrew. Maths 7.3 (engines CrossCancel, MultiplyFractions). `unit/src/tasks/CrossCancel.jsx`, `unit/src/utils/multiplyFractions.js`
- **Two lessons and two decks in one unit**: a notes task with `notes: 'notes2'` reads that field of the unit's data; a unit's `classroom` may list several decks, each linked by its title. Maths 7.2. `unit/main.jsx`, `unit/app/UnitHome.jsx`
- **Maths 7.2 Adding fractions**: Lesson 1 (from the 7.2 Part 1 deck, 19 slides) and Lesson 2 (from Part 2, 18 slides), streamlined with the decks' votes, whiteboards and word problems as questions; Same denominator, Make them match, Mixed numbers (a step set in the Workbook's and Homework 14's question types), quiz; 135 XP on offer; English, French and Hebrew. `unit/src/data/Y7_MATH/U07_2/`, `unit/content/Y7_MATH/U07_2/` · `/unit/#/Y7_MATH/U07_2`
- **Maths 7.3 Multiplying fractions**: a lesson cut down from the 7.3 deck (19 slides: 5 to write down, 11 questions, its votes, whiteboards and word problems as questions, the sums asked about drawn big), Cross-cancel, Multiply, quiz (typed answers in a fraction box); 105 XP on offer; English, French and Hebrew. `unit/src/data/Y7_MATH/U07_3/` · `/unit/#/Y7_MATH/U07_3`
- **Calculator / No calculator badge**: a chip beside a question saying whether it needs a calculator (an answer to 3 significant figures) or not (an exact answer), in English, Vietnamese, French and Hebrew; shown only where a question sets `calc: true` or `calc: false`, so no other unit changes. On a lesson check (`check.calc`) and activity (`activity.calc`, or for a fill with exponential lines worked out from the lines), a step (`step.calc`, else `item.calc`), a quiz question (`calc`), and every Take Logs / Hidden Quadratic item (from the item's answer). Year 12 Maths 2 (Bowen, 30 November 2026). `unit/src/components/CalcBadge.jsx`
- **Take Logs / Hidden Quadratic (Exp Lab)**: the Dashboard's Additional Maths 5B task on one screen, two modes. Take Logs: name the first move (isolate, lg, ln, a power of e), bring the power down or undo the log, then work it out to 3 s.f. (the working value to 4) or pick the exact form; a number in front, a different base on each side, e^(…) = k, ln(…) = k. Hidden Quadratic: choose the substitution, clear 1/y, type the quadratic, find y, keep or reject each value with the curve y = aˣ drawn to scale, then back to x (2^(3−x) = 8/y handled). Every option says what is wrong with it; a second wrong answer or Show me pays half; the working to copy at the end and a check by substitution; seven levels each, the last at Bagrut pace; the Calculator / No calculator badge on every item from its answer; saves after each item; English and Hebrew. Year 12 Maths 2 (engines TakeLogs, HiddenQuad). `unit/src/tasks/ExpLab.jsx`, `unit/src/utils/expEquations.js`, `unit/src/components/math/ExpCurve.jsx`
- **Log Simplifier**: the Dashboard's Additional Maths 5A task: the laws of logs one move at a time (the power question, numbers into logs, the power law, one log typed as one number, "is it an exact number?", the power), the power ladder beside it, the working so far, the working to copy at the end; a second wrong answer or Show me pays half; seven levels, the last at Bagrut pace; saves after each item and opens at the first not done; English and Hebrew. Year 12 Maths 1 (engine LogSimplify). `unit/src/tasks/LogSimplify.jsx`, `unit/src/utils/logs.js`
- **Year 12 Maths 1 Logarithms**: for a student who has finished Year 11 of the 5-unit Bagrut, from the Dashboard's Additional Maths 5A made harder; English and Hebrew. Lesson notes (18 slides: what a log is, exact values with fraction and root bases, the graph, when a log exists, domains of an expression and with x in the base, four facts, the three laws with the proof in a reveal, false laws, the laws changing the domain, log working, typed one-log, p and q and log_a b = k questions; fifteen questions), Key words (12, with Hebrew), Log Simplifier, Domains, Find the mistake (Mr Bowen's workings), Challenge problems (Bagrut-style, new numbers), quiz; 135 XP on offer. Class `math:Year 12`: listed for a student once The Current puts her in Year 12. `unit/src/data/Y12_MATH/U01/`, `unit/content/Y12_MATH/U01/` · `/unit/#/Y12_MATH/U01`
- **Year 12 Maths 2 Exponential Equations, e and ln**: from the Dashboard's Additional Maths 5B made harder, for the same student; English and Hebrew; every question marked Calculator or No calculator. Lesson notes (18 slides: take logs, the whole power in a bracket, a different base on each side, inequalities where the sign turns, hidden quadratics and rejecting y ≤ 0, e from interest, e and ln, solving with e, e to the minus x, growth and decay, finding the constant from a half-life, two towns that meet; sixteen questions, typed answers worked out in code), Key words (13, with Hebrew), Take Logs (20, mostly calculator), Hidden Quadratic (21, mostly no calculator), Growth and decay (6 problems), Challenge problems (7, Bagrut-style: for which k, factorise never divide, simultaneous powers), quiz (10, five of each kind); 135 XP on offer. `unit/src/data/Y12_MATH/U02/`, `unit/content/Y12_MATH/U02/` · `/unit/#/Y12_MATH/U02`
- **Maths 7.1 Ordering fractions**: lesson notes for working alone (five typed fill-in questions, a how-to for bus stop division), Mixed ↔ improper and Which is bigger? (Workbook-style step sets), Fractions to decimals, quiz; English, French and Hebrew. `unit/src/data/Y7_MATH/U07_1/`, `unit/content/Y7_MATH/U07_1/` · `/unit/#/Y7_MATH/U07_1`
- **Task kind steps (Workbook)**: fresh Workbook-style problems on the step engine, as tall as the screen (a chip a problem, the working with a ruled line a step to come, the buttons at the foot, bigger maths on a tablet); saves after every answer and reopens at the step the student was on; the end of a go offers "Redo the 2 I needed help with". `unit/app/Workbook.jsx`, `unit/src/stepPractice/progress.js`, `unit/content/<TRACK>/<UNIT>/`
- **Task kind quiz**: end-of-unit quiz; a chip a question to go back to; a typed question with `fraction: true` takes its two answers in a stacked fraction box, top over bottom (Maths 7.3); the go saved as it is answered (a reload carries on with the time left), the score saved when it is handed in, then "Try the 3 I got wrong" (only those, a fix counts in full). `unit/src/tasks/Assessment.jsx`, `unit/src/utils/quizSave.js`
- **Task kind writing (Timed writing)**: one prompt a unit, 5-minute plan, 30+ minutes against the server's clock, paste blocked, leaving the page counted, AI mark /12, then the corrections; once written, the student's best mark is the first thing on the task (its report goes back to the task), with Finish your corrections while some are left, and the button reads "Write it again: your best mark counts". `unit/app/writing/WritingTask.jsx` · `/unit/#/<TRACK>/<UNIT>/writing`
- **Task kind paper (Writing on paper)**: every English unit's second writing assignment, done in class on the printed sheet and marked out of 100 by the teacher. No XP, never "next", not needed to finish, left out of the XP tables and course chips. Its tile reads Not written yet, Waiting for mark or the mark, with "Fix n" while fixes are left. The task shows the sheet's prompts (the unit's data, `paper`) and how it is marked until the piece is typed up, then the piece itself. `unit/app/writing/PaperTask.jsx`, `src/data/units.js` · `/unit/#/<TRACK>/<UNIT>/paper`
- **No writing add-ons**: the essay, plan and correction boxes ask Grammarly, LanguageTool, spell check, autocorrect and Chrome's writing suggestions to stay out; one that works in the essay box anyway brings up a warning and a line on the report. `unit/app/writing/noAddOns.js`, `unit/app/writing/useAddOnWatch.js`
- **Practice write (One paragraph)**: a shorter timed write on the same screen (`practice: true`, 10 minutes, 2-minute plan), marked and corrected the same way, left out of the marks-over-time line; no unit uses it since 20 November 2026, and the pieces written for English 1's are kept but shown to nobody. `unit/app/writing/WritingTask.jsx`
- **Revision workshop (corrections)**: the student retypes each sentence the marker corrected. `unit/app/writing/RevisionWorkshop.jsx`, `unit/app/writing/revision.js`
- **Fix your writing (on paper)**: on a marked paper piece, the key mistakes the teacher set in the SQL editor (`flags.paper.fixes`), one at a time: the student's own sentence, what is wrong, and a box holding the sentence with every other mistake already corrected. The student fixes it their own way and it is checked like Fix it your way (no AI); after three wrong tries, Show me gives one right sentence, which they then type. A write item asks for a part they did not write. Saved after every check; required once set (Not finished until done), no XP, and the mark does not change. Teachers see every answer, the tries and Show me in the reader, and a tick on the class page. `unit/app/writing/FixWriting.jsx`, `supabase/learn-essay-fixes.sql`, `src/lib/essays.js` (`fixesOf`, `saveFixes`) · `/unit/#/writing/<id>/fix`
- **Sentence frames and plan**: frames and plan questions by kind of writing (story, description, explanation, argument, letter, summary, one paragraph); a prompt may give its own plan examples. `unit/app/writing/frames.js`, `unit/app/writing/Planner.jsx`
- **Essay report**: mark, three parts, unit focus, next step, caps, flags, teacher note, mistakes marked in the text. `unit/app/writing/EssayReport.jsx`, `unit/app/writing/look.js`
- **Best piece only**: of a student's writing for one unit task only the best piece is shown, on the task, in My Writing, on the home card and to teachers; writing from a task taken off its unit is not shown; nothing is deleted. `src/lib/essays.js` (`shownEssays`)
- **My Writing**: unit by unit, newest first, the timed writing (best piece, /12) and the writing on paper (/100) side by side, each with where it stands when there is nothing yet; a new try not finished and Fix your writing left under the unit; then marks over time and the mistakes that keep coming back. A report names its unit and assignment, and Back goes where it was opened from (`?from=`). `unit/app/writing/MyWriting.jsx` · `/unit/#/writing`, `/unit/#/writing/<id>`
- **Essay store**: save, hand in, mark, revise; demo marker and sample history. `src/lib/essays.js`
- **Grammar edit**: choose the right word inside a passage (engine GrammarEdit). `unit/src/tasks/GrammarEdit.jsx`
- **Find & Fix**: click the mistakes in a passage and type the fixes (engine FindFix); fixing 3/4 of the mistakes earns full XP, with a running XP total and a Finish button once it is full; with one mistake left in a passage, "Show me the last one" appears after 60 seconds. `unit/src/tasks/Proofread.jsx`, `unit/src/utils/proofread.js`
- **Fix it your way**: type a new version of a faulty sentence (splice, run-on, fragment, two joining words, a missing or wrong verb, a noun or article mistake); a rule checker, no AI, names each wrong join and accepts every correct one, and a contraction counts as its long form (engine Rewrite). `unit/app/tasks/RewriteTask.jsx`, `unit/app/tasks/rewrite.js`
- **Reading**: a short non-fiction passage with questions on its meaning, words and build, on the quiz screen, untimed (engine Reading, the unit's `reading`); from English 2. `unit/app/engines.js`, `unit/src/data/UPPER_ENG/U02/reading.js`
- **Fix N / Fix my mistakes**: redo only the wrong answers of a finished lesson; the same "Fix N" on a finished step set, Bus Stop or quiz tile. `unit/src/utils/notesReview.js`, `unit/main.jsx`
- **Unit data**: a unit's meta, notes, words, quiz and engine pools. `unit/src/data/<TRACK>/<UNIT>/data.js`
- **Unit audio and pictures**: recordings and images by track and unit. `public/audio/`, `public/images/`
- **Saving unit progress**: best, last, runs and resume blob per task; live saves kept on the device first and resent after a lost connection or sign-in ("Your work is saved on this device"). `src/lib/unitProgress.js`, `src/lib/unitOutbox.js`
- **Gold**: 1 XP = 1 gold, a game costs 25, free play at all done or 80% XP. `unit/app/arcade/economy.js`
- **Arcade**: hub, level picker and leaderboard; quizzes the units' key words. `unit/app/Arcade.jsx`, `unit/src/components/arcade/ArcadeHub.jsx` · `/unit/#/arcade`
- **Tower Defense**: Arcade game. `unit/src/tasks/games/TowerDefense.jsx`, `unit/src/components/towerdefense/`
- **Swarm Survivor**: Arcade game. `unit/src/tasks/games/Survivor.jsx`, `unit/src/components/survivor/`
- **Leaderboard and gold spent**: top ten of the student's year group per game and level. `src/lib/arcade.js`
- **Unit notes**: rules, kinds, adding a unit, what was not brought over. `unit/README.md`

## 5. Lesson packs for teachers' requests

- **Pack format**: review slides + practice parts as JSON, stored as data (no deploy). `docs/DESIGN.md`, `src/pack/model.js`
- **Pack validator**: errors stop a pack; practice checked by the engine's rules. `src/pack/validate.js`
- **SVG cleaner**: strips scripts, styles and outside links from pack drawings. `src/pack/sanitizeSvg.js`
- **Slide and check renderers**: pack slide layouts, check questions, rich text. `src/pack/Slide.jsx`, `src/pack/Check.jsx`, `src/pack/Rich.jsx`
- **Step engine**: copied from the Dashboard at a fixed commit; do not edit here. `src/stepPractice/`, `src/stepPractice/SOURCE.md`
- **Step engine samples**: Year 5 Maths, Science and English practice sets. `src/stepPractice/samples/`
- **Deck-to-pack**: turns a classroom lesson folder into a pack, with a per-lesson overlay. `scripts/deck-to-pack.mjs`, `scripts/lib/load-deck.mjs`
- **Pack overlay**: the operator's checks, rewrites and practice parts for one lesson. `packs/y5-math-u5-below-zero/overlay.mjs`
- **Year 5 Maths pack "Below Zero in Words"**: the one converted pack, used in the demo. `packs/y5-math-u5-below-zero/pack.json`
- **Pack how-to**: operator steps, overlay, limits of the converter. `docs/PACKS.md`
- **Pack pictures**: private bucket learn-packs, one folder per pack. `supabase/learn-schema.sql`
- **Results on the Lessons request**: `learn_request_results` for The Current's Lessons tab. `supabase/learn-schema.sql`
- **Publishing a pack**: done by the operator's command in PRA's triage tools, outside this repo. `docs/DESIGN.md`

## 6. Logins and the learn-accounts function

- **Student login**: nickname folded to a-z0-9 (else first name) + 3-digit student number. `supabase/functions/learn-accounts/lib.js`
- **Login email and password**: `<name>@learn.pra.edu.vn`, password the code plus `-learn`. `supabase/functions/learn-accounts/lib.js`
- **learn-accounts function**: make, reset, disable, enable logins; office, heads, class teachers. `supabase/functions/learn-accounts/index.ts`, `supabase/functions/learn-accounts/README.md`
- **Make logins**: for a class, or listed students (60 at most); clashes reported. `supabase/functions/learn-accounts/index.ts`
- **Reset code**: code back to the student number, every device signed out. `supabase/functions/learn-accounts/index.ts`
- **Block / Unblock**: login blocked and signed out at once. `supabase/functions/learn-accounts/index.ts`
- **Student sign-in call**: `signInStudent`, then `learn_me` for name and year group. `src/lib/live.js`
- **Demo login**: Learner A, code 901; "Try as a student" / "Try as Mr. David". `src/lib/demo/backend.js`, `src/pages/SignIn.jsx`
- **Login cards waiting**: cards kept in sessionStorage between making and printing. `src/lib/cards.js`
- **The Current's side**: Lessons tab and Student logins live in The Current's repo, not here. `docs/DESIGN.md`

## 7. Database

All in The Current's Supabase project. A database change is a new file here that Bowen
runs; nothing in this repo runs SQL against the live database.

- **current-hardening.sql**: student logins never pass a staff check (`adm_email`, `learn_staff_login`, teachers staff-read). `supabase/current-hardening.sql`
- **learn-schema.sql**: learn_accounts, learn_packs, learn_progress, bucket learn-packs, RLS, the portal's `learn_*` functions. `supabase/learn-schema.sql`
- **learn-names-2026-11-06.sql**: login name rule `^[a-z0-9]{2,20}$` (nicknames). `supabase/learn-names-2026-11-06.sql`
- **learn-units.sql**: learn_unit_progress, `learn_unit_save`, `learn_unit_progress_class`; upgrades the 6 Nov version. `supabase/learn-units.sql`
- **learn-essays.sql**: learn_essays (every attempt kept), `learn_essay_save` (server clock, late hand-in), `learn_essay_revise`, `learn_essay_note`. `supabase/learn-essays.sql`
- **learn-grade-essay function**: the AI marker (gemini-3.8-flash); writes the mark itself; needs the GEMINI_API_KEY secret; marks a piece again when staff ask in SQL (report.remark), keeping the old mark in report.previous. `supabase/functions/learn-grade-essay/`
- **learn-arcade.sql**: learn_arcade_wallet, learn_arcade_scores, `learn_arcade_spend`, `learn_arcade_score`, `learn_arcade_board`. `supabase/learn-arcade.sql`
- **learn-games.sql**: learn_game_sets (a classroom game's edited list), `learn_game_set`, `learn_save_game_set`, `learn_game_staff` (office, head or on the Teachers page). Tested in `tests/games.test.mjs`. `supabase/learn-games.sql`
- **Test stand-ins**: fake Supabase and The Current for PGlite; first units version. `tests/sql/stubs.sql`, `tests/sql/learn-units-v1.sql`

Order: hardening, then schema, then names, then units and arcade (each after the schema).
Which files have run on the live database is not tracked in this repo; ask Bowen.

## 8. Check and build scripts

npm scripts (`package.json`):

- **dev**: Vite dev server on port 5201. `vite.config.js`
- **build**: builds the three pages (main, classroom, unit). `vite.config.js`
- **lint**: ESLint; still skips `classroom/src`, `classroom/content` and `unit/src`. `eslint.config.js`
- **preview**: serves the build on 5201.
- **test**: `node --test` on every `tests/*.test.mjs` (accounts, arcade, lessons, pack, pg, slips, units). `tests/`
- **check:pack**: validates one pack JSON before publishing. `scripts/check-pack.mjs`
- **check:env**: refuses a build without the Supabase settings; prints names only. `scripts/check-env.mjs`
- **check:lessons**: lesson list and deck folders agree (also in `npm test`). `scripts/check-lessons.mjs`
- **audit:svg**: SVG label text overflowing its box or frame. `scripts/svg-audit.mjs`
- **check:deck**: walks a deck in headless Chrome for overflow and broken pictures. `scripts/deck-check.mjs`
- **check:features**: every path named in this file exists (not in `npm test`). `scripts/check-features.mjs`
- **predeploy / deploy**: check-env + production build, then gh-pages to BowenPRA/learn. `scripts/check-env.mjs`

Other scripts:

- **deck-to-pack.mjs**: classroom lesson folder to a pack (section 5). `scripts/deck-to-pack.mjs`
- **demo-flow.mjs**: walks the demo as a child in headless Chrome, checks saves. `scripts/demo-flow.mjs`
- **pack-walk.mjs**: walks one pack as student and teacher at two sizes. `scripts/pack-walk.mjs`
- **shots.mjs**: screenshots of every page at 1280x800 and 390x844. `scripts/shots.mjs`
- **cdp.mjs / load-deck.mjs**: headless Chrome helper; loads a deck in Node as data. `scripts/lib/cdp.mjs`, `scripts/lib/load-deck.mjs`
- **project-check.mjs**: overflow check in project mode, every language. `.claude/skills/new-lesson/scripts/project-check.mjs`
- **deck-shots.mjs**: screenshot of every slide as the class sees it. `.claude/skills/new-lesson/scripts/deck-shots.mjs`
- **slides-lint.mjs**: static checks on a deck's slides.js. `.claude/skills/new-lesson/scripts/slides-lint.mjs`
- **Security review harness**: The Current's SQL in PGlite; not part of `npm test`. `tests/review/`

## 9. What exists per course

Classroom decks (`src/data/classroomLessons.js`, 13 November 2026):

- **y7-math**: 30 decks: Units 1 to 6, 7.1 Part 1 (Fractions and Mixed Numbers, `U07_1a`), 7.2 Part 1 (Adding Fractions, `U07_2a`), 7.2 Part 2 (Adding Mixed Numbers, `U07_2`), 7.3 (Multiplying Fractions, `U07_3`), 7.4 (Dividing Fractions, `U07_4`), 7.5 (Easier Fraction Calculations, `U07_5`, a short 16-slide lesson), plus tasks T1 Formula Machine, T2 Girl Math, T3 The Maths Poster. `classroom/content/y7-math/`
- **y7-science**: 34 decks: Units 1 to 4 (to 4.3), labs, models; Day 1 hidden. `classroom/content/y7-science/`
- **games**: 3, Jeopardy, Guess Who and Guess the Teacher (staff only, `CLASSROOM_GAMES`). `classroom/content/games/`
- **Unit headings**: Maths units 1–5 and Science 1–3 have names; Maths 6 and 7 and Science 4 show a number only. `src/data/classroomLessons.js`

Units (`src/data/units.js`), in order:

- **Science 3.4 Tides**: Lesson 20, Key words 10, Tide Lab 30, Workbook 20, Quiz 20. `unit/src/data/Y7_SCI/U03_4/data.js`
- **Maths 5.3 Drawing Lines and Quadrilaterals**: Lesson 25, Protractor 30, Workbook 25, Quadrilaterals 20. `unit/src/data/Y7_MATH/U05_3/data.js`
- **Science 5.2 Comparing Metals and Non-metals** (hidden): Key words 20, Metal or non-metal? 20, Test it 15, Mystery 25, Quiz 20. `unit/src/data/Y7_SCI/U05_2/data.js`
- **Upper Secondary English 1 Complete Sentences**: Lesson 15, Key words 10, Grammar edit 20, Find & Fix 15, Fix it your way 15, Quiz 15, Timed writing 30, Writing on paper (no XP; the sheet's three prompts); finished only with the quiz and the timed writing done. `unit/src/data/UPPER_ENG/U01/data.js`
- **Upper Secondary English 2 The Verb in Every Sentence**: Lesson 15, Key words 10, Grammar edit 20, Find & Fix 15, Fix it your way 15, Reading 10, Quiz 15, Timed writing 30 (130 on offer), Writing on paper (no XP; one prompt, the online one); a quarter of the practice from Unit 1; finished only with the quiz and the timed writing done. `unit/src/data/UPPER_ENG/U02/data.js`
- **Upper Secondary English 3 Nouns and Articles**: the same tasks and XP as English 2 (130 on offer; one paper prompt, the online one); a quarter of the practice from Units 1 and 2; finished only with the quiz and the timed writing done. `unit/src/data/UPPER_ENG/U03/data.js`
- **Upper Secondary Maths 1 Solving Equations** (class `math:Upper Secondary`): Lesson 15, Key words 10, Balance 30, Show your working 25, Find the mistake 15, Write the equation 20, Quiz 20 (135 on offer); finished at 100, or 80 with the quiz done. `unit/src/data/UPPER_MATH/U01/data.js`
- **Upper Secondary Maths 2 Formulas** (class `math:Upper Secondary`): Lesson 15, Key words 10, Isolate It 30, Rearrange on paper 25, Find the mistake 15, Use the formula 20, Quiz 20 (135 on offer); finished at 100, or 80 with the quiz done. `unit/src/data/UPPER_MATH/U02/data.js`

Lesson packs: one converted pack (Year 5 Maths, `packs/`) and three hand-made demo packs
on negative numbers (`src/lib/demo/packY5Negatives.js`).
