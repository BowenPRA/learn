# Units

A unit works the way it does on Mr. Bowen's Dashboard (10 November 2026): it is a list
of tasks chosen for that unit, each worth its own XP.

The page is laid out like the Dashboard's track page and unit card. A top bar has the
class in its subject's colour (maths orange, science green) and the unit's XP. A banner
in that colour shows the unit, its XP bar and one big button for the task to do next,
with Pip the otter. Under it the tasks are coloured tiles grouped into numbered steps
(Learn, Practice, Quiz), each tile with what is in it ("8 angles") and the XP it holds
out of the XP it is worth. Coming back from a task, the XP just won pops up ("+12 XP").

- A task's XP is its best score times the XP it is worth.
- The tasks may offer more than 100 XP between them; the unit's XP stops at 100.
- A unit is finished at 100 XP, or at 80 XP with its quiz done (80 alone when it has no quiz).
  A unit with `mustFinish: ['quiz', 'writing']` is finished only at 80 XP with each of those
  tasks done, however much XP it holds (Upper Secondary English, from 20 November 2026).
- Nothing is locked. There is no bonus XP. The one thing the AI marks is timed writing (below).

The first version (6 November 2026) gave every unit the same five parts. That is gone;
Tides keeps its five as five tasks, with the same ids, so progress saved before still counts.

## The course page, gold and the Arcade

Brought over from the Dashboard on 10 November 2026:

- **Course page** (`/unit/#/<TRACK>`, `app/CourseHome.jsx`): the XP held across the
  course's units, a banner for the unit to carry on with (one button into its next
  task), the units as cards with an XP ring, and the way into the Arcade. A unit page's
  back button goes here.
- **Gold** (`app/arcade/economy.js`): every XP a student holds in their units is one
  gold coin; gold earned is never stored. A game costs 25 gold. Play is free once the
  student has finished every unit or holds 80% of all the XP on offer.
- **Arcade** (`/unit/#/arcade`, `app/Arcade.jsx`): Tower Defense and Swarm Survivor
  (`src/tasks/games/`, `src/components/towerdefense/`, `src/components/survivor/`), six
  levels, and a leaderboard for each game and level. The games quiz the student on the
  key words of the units they are working on. Saved through `../src/lib/arcade.js`:
  the gold spent and the best score a level and game. The leaderboard shows the top ten
  of the student's own year group by login-card name. The live site needs
  `supabase/learn-arcade.sql` run once (`tests/arcade.test.mjs`).
- **Fix N**: a finished lesson that is not at full marks shows how many mistakes are
  left on its tile; opening it goes to its results, where "Fix my mistakes" redoes
  only those.
- **Teachers** see a class's XP, task by task, on the class page
  (`../src/components/UnitXPTable.jsx`).

Not brought over: steps that lock until XP is earned, the daily plan, AI-marked short
answers.

## Where a task can come from

A task's `kind` in `src/data/units.js`:

| Kind | What | Lives in |
|---|---|---|
| `notes` | The self-study lesson deck, with check questions and small activities | `src/data/<TRACK>/<UNIT>/notes.js`, played by `src/tasks/Notes.jsx` |
| `words` | The unit's key words: review cards, then a vocab quiz | `realWords` in the unit's `data.js`, played by `app/Words.jsx` |
| `engine` | An interactive task with its own screen | `app/engines.js` (one entry a task) |
| `steps` | Step-by-step problems in the Workbook's question types, all new | `content/<TRACK>/<UNIT>/<set>.js`, played by `src/stepPractice/` |
| `quiz` | The end-of-unit quiz | `assessment` in the unit's `data.js`, played by `src/tasks/Assessment.jsx`. A question may be the unit's own picture or sound: `type: 'own'` with a `View` and a `right(answer)` |
| `writing` | Timed writing, AI-marked, then the corrections; kept in My Writing | `writing` in the unit's `data.js`, played by `app/writing/WritingTask.jsx` |

The classroom deck is not a task: it stays exactly as taught, and the unit page links to
it ("From the classroom").

## The pattern for a science unit: 6.1 Sound Waves

Science 6.1 (25 December 2026) is built to be the model for the next science units. Mr. Bowen
asked for it in three parts, "an adapted version of the classroom lesson with fat trimmed where
students should answer questions, some kind of interesting activity with well made widgets, and a
quiz", because "my previous units were too repetitive and monotonous … more engaging and less busy
work". What makes it different:

- **Three tasks, 100 XP**: Lesson 35, Fix the Film 40, Quiz 25. No key-word cards, no step sets, no
  copying into the notebook (the class did that with the deck). Each idea is met once in the
  lesson, used in the activity, and asked in a new place in the quiz.
- **The student answers on the picture**, never in a multiple-choice panel beside it, and **no two
  screens in a row work the same way**: tap the part that moves, plant a flag, move like a particle,
  time the thunder, pull a string, shape a wave, pump out the air.
- **One bar at the foot that never moves**: Back, one short sentence, the orange button (press this
  next), Continue. Green is the answer and nothing else, as on the 6.1 deck.
- **A first guess is kept** and comes back when the student knows (screens 1 and 6).
- **Real things**: the deck's recordings and slow-motion films, real clips in the activity, and an
  experiment away from the screen (screen 10).

**The lesson** is a list of scenes played by `src/tasks/Scenes.jsx` (engine `Scenes`, `step:
'learn'`, the unit's `scenes`): `{ title, found, list: [{ id, C, of, name }] }`. A scene is a
component that gets `{ scene, lang, done, data, onDone(got, data) }`, draws itself with `<Frame>`
and calls `onDone` once; `of: 0` is a screen with nothing marked. The pieces are in
`src/components/scenes/`: `kit.jsx` (Frame, Go, Tile, Gap, Told, SoundBar), `kit.js` (`t`,
sizes, sounds, timers), `CoverScene.jsx` (the first screen: photo, real sound wave, first guess),
`Sentences.jsx` (gaps filled with tiles), `WaveBoard.jsx` (a wave to shape), `Thanks.jsx` (who made
the photos and sounds). Marks are full at the first try and half after a mistake; at the end the student can put
a screen right for full marks ("Fix N" on the tile). Saved after every screen
(`src/utils/scenesSave.js`); it opens at the first screen not done.

**Fix the Film** (engine `FixTheFilm`, the unit's `film`, the same player): six short clips, then a
free studio (`src/data/Y7_SCI/U06_1/film/`). In three the sound is wrong and the student changes its
wave with − and + and hears it at once: more waves (the blackbird; the recording really is played
faster), a taller wave (the storm), then both (the mosquito). In three the sound is missing and one
tap plays the film with the answer: the cannon far away, the Moon, under the sea. `want` gives the
right levels as a range, since a real sound has no one right loudness. The first version had a
timeline to drag the sound along and a sum for the seconds; Mr. Bowen found that "too much" the same
day: **keep what is fun to hear, with one kind of thing to do on a screen**. The top line says what
is wrong, and the line by the buttons names the button to press next, one step at a time. Three clips
are real films from Wikimedia Commons (`media/CREDITS.json`; the studio names the makers).

**Sound** is `src/utils/soundDesk.js`; every rule for marking is in `src/utils/soundMarks.js`
(`tests/sound-unit.test.mjs`). The slow-motion films need the internet; without it the photo and
the green ring stay. French spacing and left-to-right sums in Hebrew are handled by `t` in `kit.js`.

### 6.2 Reflections of Sound, the second one

Mr. Bowen, 25 December 2026: "make 6.2 up to the same high quality … I like the 3 activity
structure". Question of the lesson: why do you hear yourself again in a cave?

- **Lesson, 11 screens** (`src/data/Y7_SCI/U06_2/lesson/`): a note in Sơn Đoòng and a first guess · the
  trumpet and the canyon, a real film: tap the part of the sound the canyon made · a ball, then a
  sound, at a wall · the two key words · one pop in two rooms (real film) · build a wall that echoes
  (large, smooth, flat) · clap at home · put the cliff where the echo takes 2 seconds, in real time ·
  the bat hunts (real film) · a picture made of echoes · furnish a recording room until the echo is gone.
- **Find It in the Dark** (engine `FindInTheDark`, the unit's `dark`): a bat (how far; how far and
  where; no echo, no moth), a boat (the shape of the sea floor; a sunken ship and its real sonar
  picture), a submarine in a black cave where each move sends a ping and the near rocks light up
  first, and an echo studio: any sound in any place.
- **The films play with their own sound** through the deck's player (`U06_2/film.jsx`, imported
  unchanged; it needs the internet, and without it the measured loudness is still there to tap).
- **Echoes are worked out from real recordings**: `inPlace()` in `soundDesk.js` returns a new
  recording, so the same one is played and drawn. Places, distances, the wall, the cave and all marking
  are in `src/utils/echoMarks.js` (`tests/echo-unit.test.mjs`). Only the canyon's 1.5 s was measured;
  the other rooms are typical times. Blue is the sound going out, orange the echo, everywhere.

### 6.3 Structure of the Earth, the third one

Mr. Bowen, 25 December 2026: "make 6.3 to the same high quality". Question of the lesson: what is
under your feet, and why does it move?

- **Lesson, 12 screens** (`src/data/Y7_SCI/U06_3/lesson/`): the NASA photo cut in half and a first guess ·
  tap how far down the 12 km hole goes, on a true-scale slice · down to the centre, each layer read
  from its particles · tap the layer that is like each of four real photos · push South America to
  Africa and find where three old rocks go on · the swimmer: an idea about a fossil, tried on the globe ·
  four maps in order, then 225 million years with Hội An on them · Wegener, three words · a real lake
  of lava: tap molten, tap solid, then the film · where to put the flame so that the foam moves apart ·
  tap Vietnam's plate, then one that is nearly all sea · 12 × 4 cm, then an ocean opens.
- **Move the World** (engine `MoveTheWorld`, the unit's `move`): drill to the mantle (the crust is thin
  only under the sea) · put four southern lands back round Africa, a fossil leaf on each · catch India:
  tap where it will be 20 million years later, then what it hits · eight cities: which two move apart,
  closer, or not at all · a time machine, free: any time from 225 million years ago to 50 million
  years from now, a globe to turn, a city to follow.
- **The moving Earth** is the unit's own (`src/data/Y7_SCI/U06_3/earth/`): `gl.js` paints NASA's satellite
  land with the graphics card, each piece with its own turn and tint; `Earth.jsx` is the React part, with
  plain shapes when there is no WebGL; `turns.js` says where each piece stood (the deck's plate model,
  Müller and others 2019; the future is today's speed carried on, a guess, and the screen says so) and
  finds the land under a tap; `FlatMap.jsx` is the map of the plates and `plates.js` their shapes
  (Bird 2003). The deck's `landgl.js` was left alone, since 6.4 and 6.5 use it.
- **Marking** is in `src/utils/earthMarks.js` (`tests/earth-unit.test.mjs`): the rocks, the tracks and
  the centimetres a year are worked out from the plate model, not typed in.
- The mantle is "hot rock that flows slowly", as on the deck: the book says molten.
- The one film (the lava lake, silent) comes from YouTube; without the internet the photo stays and the
  screen can still be finished. No sound anywhere in this unit.

### 6.4 Changes in the Earth, the fourth one

Mr. Bowen, 27 December 2026: "Build both" (6.4 and 6.5). Question of the lesson: the rock at the top of
Everest has fossils of sea animals, so how did they get up there? The deck goes Push, Erupt, Shake; this
lesson goes **Erupt, Shake, Push**, so that the answer comes last.

- **Lesson, 11 screens** (`src/data/Y7_SCI/U06_4/lesson/`): Everest, a lens on its top, a first guess · three
  rings on a map, then 332 real earthquakes and 97 volcanoes · three photos cut along their break, which move
  the way the student says · which plate goes down, and over which flag the volcano grows · press Lava! when
  the dot comes out · three real volcanoes, three signs, Mr Bowen's coffee · what only the volcano has · how far
  a stuck road jumps (years × 4 cm) · the small earthquake near Hội An · a towel and a coin, at home (0 marks) ·
  four sentences that move the rock from the sea floor to the top of Everest.
- **Build a Planet** (engine `BuildAPlanet`, the unit's `planet`): a block of land and three buttons, Together,
  Apart, Past; one press is 10 million years. Make what a card shows · choose the plates · put a sea shell on a
  mountain · a map of five plates, and Bruno's house · a planet of one's own, up to 12 presses, played as a film.
- **The block** is `planet/planet.js` (numbers only: every state, the way between two states, the height of the
  land) and `planet/paint.js`, which paints it on a canvas: a field of heights with light on it, column by
  column, then the cut front, water, trees and riders. No simulation and no WebGL; it stands still between
  presses. `Block.jsx` plays one change (`shot`); the lesson uses it on screens 4 and 11, and `Small` for cards.
  True to the science, not to scale. `planet/ground.js` paints the map of the five plates.
- **Marking** is in `src/utils/changeMarks.js` (`tests/change-unit.test.mjs` also plays every order of up to six
  presses). Kilimanjaro says "nobody has ever seen it erupt", not a number of years: the sources disagree.
- The only sound is the deck's low rumble. No film: everything works offline.

### 6.5 Solar and Lunar Eclipses

Mr. Bowen, 27 December 2026: "Build both" (6.4 and 6.5). Question of the lesson: the day went dark in
Phan Thiết on 24 October 1995; what is the black circle? No film and no sound: it all works offline.

- **Lesson, 11 screens** (`src/data/Y7_SCI/U06_5/lesson/`): the photo and a first guess · which parts of a
  wall will be dark, said before the lamp is on · a hand and a light, at home · where the Moon hides all of
  the Sun · how much must be hidden before it goes dark · from three photos to three places on the Earth ·
  what is safe for Mr Bowen's eyes · the Earth's shadow, then the colour of the Moon in it · which of four
  Moons is in a shadow · Hit!, at the right month (real dates, 2027 and 2028) · four sentences that move
  the picture.
- **Who Goes Dark?** (engine `WhoGoesDark`, the unit's `dark65`, folder and task `eclipse`): a toy Earth
  with people and animals on its edge. **The Sun is off**: the student moves the Moon, looks along a
  straight line, presses Sun on, and the light shows whose day goes dark. The hens, twice, then three
  wishes at once · a red Moon for Bruno, and who can see it · a half and a thin Moon in Bruno's evening ·
  an eclipse every month: change the tilt of the path · a studio, with posters.
- **Nothing is placed by eye.** `src/utils/eclipseMarks.js` has the shadow, what an eye sees from a place,
  every rule for marking and the Moon's real heights (`tests/eclipse-unit.test.mjs`). The Moon has 46
  stops, and each of the five day places has one right stop. `eclipse/Toy.jsx` draws the toy, `Side.jsx`
  the path from the side (its tilt drawn 5 times too big, and it says so).
- **Kept true**: only an eclipse is "between"; the day is still day when a thin piece of the Sun is left;
  hens go quiet in the dark, and the rooster crows when the light comes back; everybody who looks up at a
  partly hidden Sun wears eclipse glasses.

### Maths 9.1 Generating Sequences, the first maths one

Mr. Bowen, 26 December 2026: "a very high quality three task online module for math 9.1 like we did
with the science units". Question of the lesson, the deck's own: how many folds of a sheet of paper
reach the Moon? Rules from term to term only; the nth term is 9.3's.

- **Lesson, 12 screens** (`src/data/Y7_MATH/U09_1/lesson/`): the Moon, three folds (the paper gets thicker)
  and a first guess (42, 42 000 or 42 000 000) · say how many layers before each fold · tap the 4th term
  (8, not the number 4), the term after 16, the rule · Mr Bowen crosses three rivers: tap the stone
  that comes next, a wrong one goes under · the Years of the Goat on a wall of 70 years, on and back
  · the road to Huế: the two clean stones next to each other show the rule, then what is under the mud, on and back · 4, 8, …: 12 or
  16? Either is right; give both rules · a machine of two steps, each answer going back in · "then":
  build the machine from words, then from a sequence · NASA's countdown, finite and infinite · tap the
  last term, or the three dots · to the Moon: tap where the paper will be after one more fold.
- **Make the Beat** (engine `MakeTheBeat`, the unit's `beat`): musicians call a drum machine a sequencer.
  Tap the beats (drum: 1, add 4; clap: 5, add 8) · one wrong beat, found and mended · three marimba
  tunes copied by setting the first term and the rule · the beats where two rules meet · a studio. "For
  ever" there is the real sequence: the second bar is beats 17 to 32, multiply by 2 plays less and
  less, and a rule that subtracts reaches its last term and stops.
- **For the next maths units** (`src/components/scenes/`): `NumberRow.jsx` is the row of tiles with the rule
  on its arrows; `typed.js` is a number typed where it belongs, which lands by itself when it is
  right (a wrong one waits for Check or Enter, so a slip can be put right). A rule on an arrow is blue when given and
  green when it is the answer: orange stays "press this next". `machine.jsx` is the number machine.
  `Sentences.jsx` has `strict`: a word only goes into the orange gap.
- **Numbers and marking** are in `src/utils/sequenceMarks.js` (`tests/sequence-unit.test.mjs`): every sequence
  is worked out from its first term and rule. The quiz's words are in `quiz.js`, without pictures, so the
  test can read them. A quiz question answered on a picture (`own`) may have `full(answer)`: Next waits until
  every part is answered. No number is the Workbook's.
- **Sound**: the drum is the real floor tom of Science 6.1; clap, bell, wood block and marimba are worked out
  in `beat/voices.js`. `beat/useBeat.js` keeps time on the browser's audio clock, and runs in silence, with
  the lights, where there is no sound. Everything works offline.

### Maths 9.2 Sequences of Patterns, on the pattern of 9.1

Mr. Bowen, 26 December 2026: units for 9.2 and 9.3 "on the same pattern" as 9.1, "as easy to understand as
possible and engaging". Question of the lesson, the deck's own: 4 people sit at one table; how many sit at 10
tables pushed together? In every task a wrong answer is seen, not only told.

- **Lesson, 10 screens** (`src/data/Y7_MATH/U09_2/lesson/`): the tables and a first guess · take a handful of pens
  for one more square (one too many rolls off the pen that two squares share) · tap what is new in pattern 3 ·
  tiles round Bruno's pool, written in the table (without the corners the water runs out) · "How many dogs are in
  pattern 4?" or "Which pattern has 4 dogs?", tapped in the table · Bruno sat on pattern 3: draw it, then go
  back to pattern 1 · how many jumps to the bone (one too many: splash) · pattern 10, then 21, in three lines
  that build a star · "Is he correct?", a sentence to finish · tap the two people who lose their place, then 22.
- **Light the River** (engine `LightTheRiver`, the unit's `river`): paper lanterns on the river in Hội An at the full
  moon, seen from above, so that any shape can lie there. Tap the water to make pattern 4 · find the lantern
  that went out, then the one too many · the boat brings exactly the number written: dark places, or lanterns
  drifting away (yellow and red in one table; pattern 10 is not double pattern 5) · 2 lanterns, add 4, any
  shape · a studio: paint pattern 1 and the new ones, and grow it as far as pattern 20.
- **The river** is one canvas: `river/water.js` paints it, `river/River.jsx` has the camera and a real button over
  every place to tap, `river/camera.js` the views and the notes (Make the Beat's marimba; it works in silence).
  Each colour of lantern is painted once and copied, so hundreds stay smooth. `grow()` in the marking file makes
  a painted pattern bigger by exactly the new ones and never puts two in one place.
- **Every pattern is a list of pieces** in `src/utils/patternMarks.js`, with all marking
  (`tests/pattern-unit.test.mjs` counts them up to pattern 21). `shapes.jsx` draws them with the deck's own
  pieces, and has the table (`PatternTable`) that screens 4 and 5 and the river share. The people, tables and
  street are the deck's `tableart.js`. No sequence is the Workbook's, except the tables' 4, 6, 8, ….

### Maths 9.3 Using the nth Term, on the pattern of 9.1

Mr. Bowen, 26 December 2026: units for 9.2 and 9.3 "on the same pattern" as 9.1. Question of the lesson, the
deck's own: 100 dogs at the vet, Bruno first with ticket 24; what ticket does the last dog get? Rules of
one step only (6n, n + 9, n − 4, 10 − n), as in the Workbook.

- **Lesson, 11 screens** (`src/data/Y7_MATH/U09_3/lesson/`): a first guess, a ticket for the last dog · every dog
  says its number × 6, dog 100 too · the names position number and term, on the Workbook's table · the letter n:
  numbers hung on a dog in its place, then 6 × n closes to 6n and opens again for 8 · four sentences, four dogs
  with a rule each, always 21 · a number put in place of n (213 is the trap in 21n) · n − 4 and 4 − n tapped on a
  number line · a race to the 100th term, which Mr Bowen never wins however slowly the student reads · a rule
  runs along the table and stops where it does not fit · Mr Bowen's own dogs on his stairs, a photo: how many
  steps are above each, 15 − n · back to the vet: + 23, so 123, and all 100 dogs come in.
- **Drone Show** (engine `DroneShow`, the unit's `show`, played by `Scenes`): over the Hàn River in Đà Nẵng at night
  every drone does the rule to its own number and flies to that height. Tap the drone for a ring · the rule for
  a line of light, and a wrong rule flies past the rings · the drones that n − 3 sends under the water · the number
  where two rules meet · a studio of four groups, a marimba note for each height, and the dragon breathes fire.
  Taps only, on a drone or a rule: on a phone held sideways one height is about 17 pixels.
- **The letter n** is violet and in italics (`words.js`, `withN`): on the deck it is orange, but here orange is
  the button to press next. `nth term = 6n` stays in English in every language, as in the Workbook.
- **Nothing below zero is typed**: the number pad of an iPhone has no minus. Those answers are tapped.
- **Numbers and marking** are in `src/utils/nthMarks.js` (`tests/nth-unit.test.mjs`); a rule is the deck's own data
  (`rules.js`). The test holds the list of the Workbook's and the deck's rules, and the quiz uses none of them.
- `show/sky.jsx` and `show/geo.js` can draw any rule as heights over the river; the photo is the deck's
  (`U09_3/images/stairs.jpg`), and nothing in the unit needs the internet.

## The units so far

| Unit | Tasks (XP) |
|---|---|
| Science 3.4 Tides | Lesson 20, Key words 10, Tide Lab 30, Workbook 20, Quiz 20 |
| Maths 5.3 Drawing Lines and Quadrilaterals | Lesson 25, Protractor 30, Workbook 25, Quadrilaterals 20 |
| Science 6.1 Sound Waves | Lesson 35, Fix the Film 40, Quiz 25 (100 on offer): the pattern above |
| Science 6.2 Reflections of Sound | Lesson 35, Find It in the Dark 40, Quiz 25 (100 on offer) |
| Science 6.3 Structure of the Earth | Lesson 35, Move the World 40, Quiz 25 (100 on offer) |
| Science 6.4 Changes in the Earth | Lesson 35, Build a Planet 40, Quiz 25 (100 on offer) |
| Science 6.5 Solar and Lunar Eclipses | Lesson 35, Who Goes Dark? 40, Quiz 25 (100 on offer) |
| Maths 9.1 Generating Sequences | Lesson 35, Make the Beat 40, Quiz 25 (100 on offer) |
| Maths 9.2 Sequences of Patterns | Lesson 35, Light the River 40, Quiz 25 (100 on offer) |
| Maths 9.3 Using the nth Term | Lesson 35, Drone Show 40, Quiz 25 (100 on offer) |
| Science 5.2 Comparing Metals and Non-metals (`hidden`: no lesson yet) | Key words 20, Metal or non-metal? 20, Test it 15, Mystery substances 25, Quiz 20 |
| Upper Secondary English 1 Complete Sentences | Lesson 15, Key words 10, Grammar edit 20, Find & Fix 15, Fix it your way 15, Quiz 15, Timed writing 30; finished only with the quiz and the timed writing done |
| Maths 7.1 Ordering Fractions | Lesson 25, Mixed ↔ improper 20, Which is bigger? 20, Fractions to decimals 25, Quiz 20 (110 on offer) |
| Maths 7.2 Adding Fractions | Lesson 1 20, Lesson 2 20, Same denominator 15, Make them match 30, Mixed numbers 25, Quiz 25 (135 on offer) |
| Maths 7.3 Multiplying Fractions | Lesson 25, Cross-cancel 30, Multiply 30, Quiz 20 (105 on offer) |
| Upper Secondary English 2 The Verb in Every Sentence | Lesson 15, Key words 10, Grammar edit 20, Find & Fix 15, Fix it your way 15, Reading 10, Quiz 15, Timed writing 30 (130 on offer); finished only with the quiz and the timed writing done |
| Upper Secondary English 3 Nouns and Articles | the same tasks and XP as English 2 (130 on offer) |
| Upper Secondary Maths 1 Solving Equations | Lesson 15, Key words 10, Balance 30, Show your working 25, Find the mistake 15, Write the equation 20, Quiz 20 (135 on offer) |
| Upper Secondary Maths 2 Formulas | Lesson 15, Key words 10, Isolate It 30, Rearrange on paper 25, Find the mistake 15, Use the formula 20, Quiz 20 (135 on offer) |

Maths 7.1 (20 November 2026, built on the Workbook's Exercise 7.1 at Mr. Bowen's request;
every number is new):

- **Lesson** (`src/data/Y7_MATH/U07_1/notes.js`): 20 slides written for working alone, in
  the style of English 1's notes: 8 numbered "Write this down" boxes, red and green
  example strips for the two traps (adding to the top and the bottom; a big top read as a
  big fraction), 15 questions. Five are typed (Mr. Bowen, 20 November 2026: "some of the
  slides should be questions for the students to fill in the answers"): the `fill`
  activity (`src/components/notes/FillActivity.jsx`, `src/utils/fracFill.js`) shows
  fraction sentences with boxes, such as `23/6 = [3] [5]/6` or `5/6 {>} 7/9`, marks them
  with one Check, hints after a first mistake and then shows the answers; the validator
  proves every line true. Slide 14 is the bus stop how-to ("give instructions how to do
  the division towards the end"): his five steps on 3 ÷ 4 beside a numbered picture
  (`busstopHow.js`), then the student's own 9 ÷ 4. It covers the Part 1 classroom deck
  (`U07_1a`) and what Part 2 will teach: which is bigger, a common denominator, the
  division method, order of size. The pictures are the classroom deck's own
  `diagrams.js`, imported; Cut Every Piece and Slice by Slice are copies in the unit
  folder (`cut.jsx`, `slices.jsx`, with a plain button in `ui.jsx`), since the unit's CSS
  only sees `unit/src`.
- **Mixed ↔ improper** (`content/Y7_MATH/U07_1/mixed.js`): Workbook Q4 both ways, 10
  problems built from their numbers: divide, the remainder, then the mixed number; or
  multiply, add, then the improper fraction.
- **Which is bigger?** (`content/Y7_MATH/U07_1/bigger.js`): Q5 and Q8–10 and order of
  size, 10 problems. The student changes each improper fraction to a mixed number as a
  step of its own; the same whole number then needs a common denominator and an
  equivalent fraction for each part before the sign.
- **Fractions to decimals** (engine `BusStop`, `src/tasks/ShortDivision.jsx`, the unit's
  `shortDiv`): the Dashboard's Bus Stop task (Maths 3.2), copied 20 November 2026 and
  redesigned the same day (Mr. Bowen: "I don't like the initial intros as they will just
  do spam clicks. it looks over scaffolded"). The worked examples, the times table stage
  and the column-at-a-time guide are gone (with `shortDivExtras`). The whole bus stop is
  open from the first problem, as on paper: the student types every digit and remainder,
  presses +0 for a zero, and types the answer underneath (rounded, for a `dp` item). One
  Check marks up to the first mistake, which turns red with a hint that never states the
  digit; an empty box or a missing zero is pointed out without counting. Hint and Show
  me only on request; a second wrong Check at a box fills that column in; a problem with
  anything filled in pays half. `fraction: true` asks "Write 13/8 as a decimal", with
  13/8 = 13 ÷ 8 under it. Three levels, 10 problems: the top smaller than the bottom,
  bigger tops, and two that never stop, rounded to 3 d.p. The whole fraction is divided
  (13 ÷ 8 = 1.625), not split into a mixed number first as the Workbook does (Mr. Bowen,
  20 November 2026).
- **Quiz**: 10 questions, two typed and one put in order; the questions are in English
  (the quiz has no French question text), every explanation has its French twin.
- **Saving, redoing and the tablet look** (23 November 2026; Mr. Bowen: "better save
  students work so if they get kicked out or dc they can easily continue … easier to
  reattempt assignments focusing on the things they missed … it looks really boring,
  especially on tablet due to the blank space on the bottom"; plan and mock-up approved
  first). Every task picks up where the student stopped: the lesson as before, a step set
  at the step in hand with its working, the Bus Stop with the board as it was typed, the
  quiz with its answers and the time left. A second go goes to what was missed: the
  lesson's Fix my mistakes, an end screen for the step sets and the Bus Stop ("Redo the 2
  I needed help with"), the quiz's "Try the 3 I got wrong"; each tile shows "Fix N". The
  step sets and the Bus Stop fill the screen (unit.css `.sp-layout`). The step-set and
  quiz changes reach every unit that has them; see Saving below.

Maths 7.2 (26 November 2026; Mr. Bowen: "create a full unit 7.2 based off my decks for
7.2 and … the workbook pages and the homework … streamline them … the parts of those
classroom slides that should be questions … better integrated into questions"; task list,
XP and a mock-up of Make Them Match approved first; English, French and Hebrew):

- **Two lessons**, one per deck, both linked under "From the classroom" (a unit's
  `classroom` may list several decks). Lesson 1 (`src/data/Y7_MATH/U07_2/notes.js`, from
  `U07_2a`): 19 slides, 4 things to write down, 11 questions. Lesson 2 (`notes2.js`, from
  `U07_2`, the task's `notes: 'notes2'`): 18 slides, 2 to write down, 13 questions. Gone:
  goals and checklist slides, the steppers (the tasks do the moving), the story widgets,
  the drawing and exit slides. Every vote, starter and standing game is a question before
  the slide that answers it; every whiteboard set and most word problems are typed
  (`fill`, which reads `+` and chains of `=` since this unit). Lesson 2 recaps what Lesson
  1 taught (simplest form, different denominators) as tips, not new panels. The pictures
  are the decks' own `diagrams.js` and photos, imported.
- **Same denominator** and **Make them match** (engines `SameDenominator` and
  `MakeThemMatch`, one screen `src/tasks/MakeThemMatch.jsx`, sums from
  `src/utils/addFractions.js`, problems in `sums.js`): a bar for each fraction and stages.
  Make them match: the two times tables on one number line up to twice the LCM, so equal
  numbers stand one above the other; tapping the first number in both cuts both bars into
  that many pieces (orange dashed cuts, as on the decks); a number in one row is a mistake,
  a later common one is pointed out, not counted. Then each fraction changed: the × typed on
  the bottom is copied onto the top arrow; then the tops added, with the bottom typed too
  (adding the bottoms is the trap), the answer bar filling with each fraction's colour;
  then "Is it finished?" (Yes / it can be simpler / it is 1 or more) until it is, any
  common factor accepted, either order. Same denominator starts at adding. Hint and Show me
  on request; a second wrong Check at a stage shows it; anything shown pays half. Saved as
  it is typed (`_now`), with the Bus Stop's redo screen. 6 and 9 problems in three levels;
  every one new (`tests/add-fractions.test.mjs` checks each fits the screen).
- **Less of the same** (27 November 2026; Mr. Bowen: students found the unit long, and it
  should "feel less monotonous", without lowering anyone's XP; plan and mock-up approved
  first). Same denominator 10 → 6 and Make them match 12 → 9: the problems kept keep their
  ids, every task keeps its XP, and a task's best never goes down, so no XP is lost. Each
  level works differently: level 1 taps the common denominator, level 2 types it (Hint
  brings the number line back), level 3 is the finished answer alone, worked in the book
  ("Check your book against this" over the working), and a wrong one opens the stages at
  its slip (`soloSlip` in `addFractions.js`). One problem a level of Make them match has a
  sentence of story (a wall, cat food, a jug). The lessons, Mixed numbers and the quiz are
  unchanged: students were in them, and a lesson with a new slide count starts again.
- **Mixed numbers** (`content/Y7_MATH/U07_2/mixed.js`): 10 problems in Workbook 7.2's and
  Homework 14's question types: estimate first (between which two?), wholes then fractions,
  the simplest form, a new whole, one or both denominators changing, a word problem in km,
  "Is 4 m enough?", and Mr Bowen's working with one wrong line. Built from the numbers.
- **Quiz**: 10 questions, 3 typed; English and Hebrew question text, every explanation in
  all three languages.
- The 7.2 Part 2 deck's slide 14 showed 2 5/8 + 3 5/8 under the answer 5 3/4 (its plan
  too); on 26 November 2026, at Mr. Bowen's word, the deck's sum became 2 5/8 + 3 1/8, the
  sum that makes 5 3/4, which Lesson 2 also asks.
- **Polish** (26 November 2026; Mr. Bowen: "some sections have a lot of deadspace … the
  'Make the match' activity could be more polished and clear … the multiples … don't look
  well designed"; plan and mock-up approved first). In every unit's lessons, a question
  slide with no picture puts its text and its question in one centred column (side by
  side and centred on a laptop when that would scroll); short options sit in one row.
  Lesson 1 slide 5 keeps only the sum, since the question asks for the smallest numbers.
  Make Them Match draws the times tables as jumps on one number line (the first table
  above, the second below; the number in both lights green before the bars are cut), its
  fractions in the boxes' bold type, taller bars, and "Copy this into your book" over the
  working.

Maths 7.3 (30 November 2026; Mr. Bowen: "a notes activity, but it's not based off my full
classroom slides … cut the fat, take the questions and go ahead and make them actual
problems … a task on cross-canceling … start with … perfectly cutting out whole either
numerators or denominators, and then it'll go into factors … a general kind of like
multiplication task where they can cross-cancel or they don't have to, but they get it
right as long as they get the question right"; task list, XP and a mock-up approved first).
Rebuilt 1 December 2026 (Mr. Bowen: "very low quality compared to all of the other units
… the user interface for the cross-canceling fraction, it's very unpolished … you really
should just have them be able to click things more easily to cancel out. Saying what
you're dividing by feels redundant on the initial exercise … I want it to be in Hebrew as
well"; the findings and a mock-up of the board approved first). English, French and Hebrew:

- **Lesson** (`src/data/Y7_MATH/U07_3/notes.js`): 19 slides from the `U07_3` deck, 5 to
  write down (of means ×, tops and bottoms, cancel, cross-cancel, proper fraction), 11
  questions: the starter and the three votes as questions before the slides that answer
  them, a new "which two numbers cross out?" before cross-cancelling, the whiteboard sets,
  the cat's bed and the pizza typed or chosen. The sums the questions are about are drawn
  big (`pictures.js`) and fraction options are set large. The steppers, the cake strip, the
  game, the drawing and the exit are gone. `fill` reads × and "of" since this lesson
  (`src/utils/fracFill.js`; a side may not mix + and ×). On 1 December the slide count and
  every id stayed the same, so saved progress carried over.
- **Cross-cancel** and **Multiply** (engines `CrossCancel` and `MultiplyFractions`, one
  board `src/tasks/CrossCancel.jsx`, the arithmetic in `src/utils/multiplyFractions.js`,
  problems in `sums.js`): the sum is drawn once, big, in the question card, and worked on
  where it is. Tapping a number pairs it with the number across the × (a dashed diagonal
  behind the ×), and the pair's numbers decide the rest (`cancelKind`): the same number
  crosses out to 1 at once; one going into the other crosses the small one out to 1 and asks
  for the other's new number in one box on the sum; a common factor asks for both new
  numbers (any common factor; a smaller one leaves the pair to cancel again); no common
  factor is named. The answer is typed where the "?" was. Cross-cancel, 9 problems in three
  levels (the same number, one into the other, a common factor and two pairs): the answer
  boxes come out after the first cancel, and a right amount that can still cancel is pointed
  out, not passed, so there is no "Nothing else cancels" button. Multiply, 10 problems with
  "of", an area and a story: the boxes are out from the start, cancelling on the board is
  optional, any fraction of the right amount pays in full and the board then shows the
  cancelling ("if they type the correct answer, still show the canceling, but give them
  points"). Named slips: adding, a top times the other bottom, a 0 for a number ÷ itself,
  subtracting instead of dividing, a divisor used on one number only. Hint; Show me does the
  next step; a second slip of the same kind (a tap, a box on the sum, the answer) shows it;
  half marks after help; saved as it is typed (a problem left half done on the first screen
  starts again); the redo screen. The first fraction teal, the second purple, everything
  cancelled orange, the answer green. `tests/multiply-fractions.test.mjs` and
  `tests/cross-cancel-board.test.mjs` check every problem.
- **Quiz**: 10 questions, 3 typed in a fraction box (`fraction: true`, `src/tasks/Assessment.jsx`);
  English and Hebrew question text, every explanation in all three languages.
- **The deck** gained five cross-cancelling slides (14–18) on 30 November. On 1 December it
  went to 27 slides (the Workbook's words, the party and the pattern moved into its plan),
  its cake stopped looking like a pizza, and it gained Hebrew.

Maths 5.3:

- **Lesson**: the self-study deck (21 slides, 14 scored), not the classroom deck, which
  is written for a teacher at a projector (votes, pairs, "in your book").
- **Protractor** (`app/tasks/ProtractorTask.jsx`): the student drags the protractor onto
  each of 8 angles, turns it, reads it and types the size. It clicks into place near the
  corner and near an arm. A wrong answer is named (the other scale, the inside of a
  reflex angle, not in place) and tried once more.
- **Workbook** (`content/Y7_MATH/U05_3/workbook.js`): 7 problems in the question types of
  Workbook Exercise 5.3, with new shapes and numbers. `figures.js` works every drawing
  out from its numbers, with a ruler on the line to be measured and a close-up of the
  ruler's end, so the student reads a real length.
- **Quadrilaterals** (`src/tasks/ZeroLine.jsx`, the unit's `quads`): draw a quadrilateral
  from a sketch, measure its fourth angle, check the four add up to 360°; then a square
  and a quadrilateral on paper, which can be skipped.

English 1 (XP set by Mr. Bowen on 20 November 2026, 120 on offer):

- **Fix it your way** (`app/tasks/RewriteTask.jsx`, engine `Rewrite`, the unit's `rewrite`):
  11 faulty sentences (comma splices, run-ons, fragments, a missing verb). The box starts
  with the faulty sentence and the student changes it. The checker (`app/tasks/rewrite.js`,
  rules, no AI) judges only the join: it accepts every correct one it can name (full stop,
  semicolon, comma + FANBOYS, a subordinator, "; however,"), checks the joining word against
  the meaning and the order of the ideas ("A, so B" is "B, for A"), and names each wrong
  join. A correct but weaker word ("and" for a result) passes with a note naming the better
  one. An item's `accept` lists whole sentences that are right though the rules cannot see
  why. Right first time 1, after a hint ½, after "Show me" 0. `tests/rewrite.test.mjs`.
- **Quiz**: q8 is typed (a joining word that fits a contrast) and q9 a sort (fragment,
  run-on, comma splice; drag or tap). The other eight are multiple choice.

English 2, The Verb in Every Sentence (21 November 2026, plan approved by Mr. Bowen first;
`docs/UPPER-ENGLISH-PLAN.md`, Stage 1 item 2): "be" and leaving it out, the present and past
simple, the -s of he / she / it, does / didn't + the base verb, "there is / there are".

- **A quarter from Unit 1**: from Unit 2 on, about a quarter of each unit's practice comes
  from earlier units (5 of 20 Grammar edit blanks, 5 of 25 Find & Fix mistakes, 3 of 12
  Fix it your way sentences, 2 of 10 quiz questions). Each says so in a comment.
- **Fix it your way**: nine verb sentences (`kind: 'exact'`: the right sentence or any in
  `accept`; `ask` replaces the line over the box) and three Unit 1 joins, one of them
  "Although …, but …", which the checker names ("both join the two ideas"). In every unit a
  contraction counts as its long form (`longForm` in `app/tasks/rewrite.js`): "She's" =
  "She is", "didn't" = "did not".
- **Reading** (engine `Reading`, the unit's `reading.js`, shaped like `assessment`): one
  passage written for PRA Learn (How Bees Make Honey, about 260 words) and six questions,
  two each on what it says, its words and how it is built. Untimed (`timeLimit: 0`), 10 XP,
  not needed to finish. It runs on the quiz screen, which takes `labels` for its own words.
- **Quiz**: q7 and q8 are typed (a past form; "There are"), q9 a sort of four verb
  mistakes; q5 and q10 are from Unit 1.
- **Timed writing**: one prompt, `u2w1` "A place I know well" (description: what is
  there, a normal day, one visit).
- **Class deck**: `classroom/content/upper-english/U02/`, 16 slides, staff only like Unit 1's.

English 3, Nouns and Articles (21 November 2026, plan and content approved by Mr. Bowen
first; `docs/UPPER-ENGLISH-PLAN.md`, Stage 1 item 3): plurals and irregular plurals, things
you cannot count (information, advice), a or an by sound, a word in front of one countable
thing, a then the, and no article for things in general. Built like English 2:

- **A quarter from Units 1 and 2**: 5 of 20 Grammar edit blanks, 5 of 20 Find & Fix
  mistakes, 3 of 12 Fix it your way sentences, 2 of 10 quiz questions.
- **Fix it your way**: nine noun sentences (`kind: 'exact'`, `ask` "Fix the noun") and
  three from Units 1 and 2.
- **Reading**: Where Rain Comes From (the water cycle, about 210 words), six questions.
- **Timed writing**: one prompt, `u3w1` "A meal I can make" (explanation), with its own
  plan examples (`prompt.plan`, a cheese omelette) because the planner's own is a sandwich.
- **Class deck**: `classroom/content/upper-english/U03/`, 16 slides, staff only. A class
  deck icon must be one the deck player knows (`classroom/src/components/layouts/primitives.jsx`,
  `ICONS`): any other shows as an "i".

## Upper Secondary Maths

A freshman algebra track for the Upper Secondary class (`UPPER_MATH`, class
`math:Upper Secondary`), planned with Mr. Bowen on 21 November 2026: Unit 1 solving
equations, Unit 2 formulas (moving letters around), Unit 3 quadratics (factoring, the
vertex, graphing). Each unit offers about 135 XP and stops at 100; finished at 100, or at
80 with the quiz done. English only, like the English track (`unit/main.jsx` gives every
`UPPER_` track English alone; the course page and the key words show no language switch).
A student sees the track by their level (Upper Secondary) and saves to it at once; the
class page needs Maths for Upper Secondary on the teacher's row in The Current.

It takes the best of the Dashboard's attempts (Acellus Algebra, GED Maths 1A–1C,
Acellus Physics): the Balance task and its engine came over, and Isolate It with its
formula engine (Unit 2); Undo It (flow charts) and the inequality tasks did not.

Maths 1, Solving Equations (21 November 2026, plan approved first):

- **Lesson** (`src/data/UPPER_MATH/U01/notes.js`): 16 slides, 9 things to write down, 11
  questions. Reworked 22 November 2026 (Mr. Bowen: "the -9 under the +9 and 14
  respectively … talk about grouping with like terms, constants with constants"; plan and
  mock-up approved first): every worked example is a `work` slide
  (`src/components/notes/layouts/WorkLayout.jsx`, `src/components/math/NotebookWorking.jsx`,
  `src/utils/working.js`): the move under the term it undoes on both sides, x terms blue
  and numbers amber like the Balance chips, the words for each move in the margin, one step
  at a time, then the check. Two Kinds of Terms (coloured chips and the Year 7 `terms`
  sort), Group Like Terms (x terms and numbers collected in two boxes, then a typed
  `algebra` simplify), brackets in two slides (arrows from the number outside to each
  term and a typed expand, worded without the Year 7 grid by `grid: false`; then solving
  from the bracket), x on both sides told as grouping. Four `fill` slides with `solve`
  lines; four multiple choice where the choice is the point. The nine "Write this down"
  boxes are notebook entries (Mr. Bowen, the same day: "better for my students to put in
  their notebook"): a heading to copy, one rule and an "e.g." line, on ruled paper (a
  note's `head`, `eg`, `big`). A save made on the 14-slide
  deck starts the notes again; the best score stays. Every slide fits 1366×768 with every
  step shown.
- **Balance** (engine `Balance`, `src/tasks/EquationBalance.jsx`, the unit's `balance`): the
  Dashboard's task with English only, a save after each equation (it opens at the first
  one not solved), half marks after Show me, and `tidy` to show an equation as written
  above its first line (`3(x + 2) = 21`, then `3x + 6 = 21`), since the engine multiplies
  out brackets and collects like terms as it reads. 12 equations, one move up to a bracket
  with x on both sides; every one solves in its target moves (`tests/upper-math.test.mjs`).
- **Show your working** (`content/UPPER_MATH/U01/working.js`): 10 equations, each line typed
  (multiply out, collect, move the x term, undo + or −, undo × or ÷); every slip is worked
  out from the numbers and named, and a wrong answer at the practice and challenge levels
  opens the line it came from.
- **Find the mistake** (`mistake.js`): 6 of Mr Bowen's solutions with one wrong line, shown
  as a table: find the line, write it correctly, finish the equation.
- **Write the equation** (`story.js`): 6 short word problems: pick the equation (every
  wrong one is a real misreading), one line, the answer.
- **Quiz**: 10 questions, 3 typed.

Maths 2, Formulas (22 November 2026; plan, task list and a mock-up of the rearranging
approved first. Mr. Bowen: "make unit 2 of the same high quality especially showing the
balancing and rearranging"). One idea runs through it: the letter you want is your x, and
every other letter is treated like a number, so changing the subject is Unit 1's moves.

- **The formula engine** (`src/utils/formula.js`): a copy of the Dashboard's
  `src/utils/formula.js` (Acellus Physics, read-only there), trimmed for algebra: no units
  table, set-ups or factoring; π is a letter that is never asked for, so √(A/π) stays
  exact; a fraction in front is undone by multiplying by its bottom first (× 9, then ÷ 5,
  never ÷ 5/9). Every line, answer, Show me and slip is worked out from the formula.
  Typed answers (`markTyped`) are marked by value: any correct form is right
  ("(P - 2w)/2", "P/2 - w", "l = (p-2w)/2"), a small letter is read as its capital, and a
  whole line is right when either side is the answer. Typed answers avoid the letter r,
  which the shared marker in `src/utils/mathEquivalence.js` reads as a remainder (so the
  lesson uses d = st, not d = rt); the formula marker itself does not have that problem.
- **Lesson** (`src/data/UPPER_MATH/U02/notes.js`): 18 slides, 8 things to write down, 11
  questions (five typed `fill` slides: `use` lines for numbers, `rearrange` lines for a
  new formula). Every worked example is a `work` slide with `work: { formula, for, try }`
  (`src/components/math/FormulaWorking.jsx`): Unit 1's notebook working for letters, the
  term with the letter you want blue, the rest amber, the move under what it undoes on
  both sides, the words in the margin, "turn it round" in violet, and a check with
  numbers. Slide 4 puts 3x + 7 = 22 beside ax + b = c with one Next step (`work: [a, b]`).
  Tall workings (fractions) put their notes beside them (`aside: true`), and the question
  about the bracket has its own slide before the working that answers it. The maths is
  sized from the working's height to fit 1366×768 with every step shown, and from its
  width on a phone (`src/components/math/formulaSize.js`). Every slide fits 1366×768.
- **Isolate It** (engine `IsolateIt`, `src/tasks/IsolateIt.jsx`, the unit's `isolate`): the
  Dashboard's Isolate It with the isolate stage only, the formula on Balance's beam, the
  chosen move shown on both pans before "Do it to both sides", "Turn it round" as a button
  of its own, and the lesson's working underneath. 12 formulas, i1, i5 and i9 from Unit 1.
  Half marks after Show me; saves after each formula.
- **Rearrange on paper** (`content/UPPER_MATH/U02/rearrange.js`): 10 formulas, a typed
  line per move (the step engine's new `formula` input). Lines and slips come from
  `src/utils/formulaSteps.js`: the wrong way, dividing one term, upside down, multiplying
  instead of dividing, a forgotten root; a slip on an earlier line, carried to the
  answer, opens that line. f4 and p3 from Unit 1.
- **Find the mistake** (`mistake.js`): 6 of Mr Bowen's rearrangements, his later lines
  carried on from his slip so each follows from the wrong one. m5 from Unit 1.
- **Use the formula** (`use.js`): 7 problems (speed, perimeter, temperature, cost, area,
  one Unit 1 word problem, one with nothing to rearrange): type the new formula, then the
  number; a wrong number is traced to the wrong formula that gives it.
- **Quiz**: 10 questions, 3 typed numbers (checked against the formula engine in
  `tests/upper-math-2.test.mjs`); q5 and q10 from Unit 1.

## Timed writing and My Writing

Added 14 November 2026 for the Upper Secondary English track (`UPPER_ENG`, class
`english:Upper Secondary`), from the Dashboard's GED essay task. Every English unit ends
with two writing assignments, the same way every time (Bowen, 23 November 2026): the timed
writing on the site, marked by the AI out of 12 (task kind `writing`), and the writing on
paper in class, marked by the teacher out of 100 (task kind `paper`, below).

- **The task** (`app/writing/WritingTask.jsx`): the unit's one prompt, about 5
  minutes to plan with the questions for that kind of writing, then the writing box with
  sentence frames beside it. 30 minutes at the least (`writing.minutes`). Paste, cut, copy
  and drag are blocked and spell check is off; leaving the page, paste tries and big
  blocks of text arriving at once are counted and shown with the essay. The clock is the
  server's: it starts when the essay starts and keeps going if the student leaves; at
  0:00 the writing is handed in as it is, and a save after the deadline hands in what was
  last saved. Once the student has a mark it is the first thing on the task, opening the
  report (which goes back to the task), with "Finish your corrections" while corrections
  are left on the best piece (`correctionsLeft`); the button then reads "Write it again:
  your best mark counts".
- **The mark**: the `learn-grade-essay` Edge Function (Gemini), three parts 0-4 (ideas,
  organisation, language), 12 in all, with the code caps in its `marking.js`. Each report
  also counts the mistakes in the unit's own grammar (`writing.focus`).
- **The corrections** (`app/writing/RevisionWorkshop.jsx`): one sentence at a time, the
  student retypes it until it matches. The task's XP is 8 parts the mark and 2 parts the
  corrections.
- **My Writing** (`/unit/#/writing`, `app/writing/MyWriting.jsx`): unit by unit, newest
  first, the timed writing (best piece) and the writing on paper side by side
  (`writingByUnit` in `essays.js`), each saying where it stands when there is nothing yet;
  under a unit, a new try not finished and Fix your writing left to do; then the timed
  writing's marks as a line over time and the mistakes that keep coming back. A piece opens
  with its report and the teacher's note; the report names its unit and assignment, and Back
  goes where it was opened from (`?from=home` or `?from=<TRACK>/<UNIT>/<task>`, `main.jsx`).
  The student home page has a My Writing section (`../src/components/WritingCard.jsx`): the
  newest three units, each with its two marks, one tap from their reports; it stands in for
  the My results card, which now shows only to students with lesson packs.
- **Best piece only** (Bowen, 20 November 2026; `../src/lib/essays.js` `shownEssays`): a
  student may write a unit's task more than once, and English 1 offered three prompts
  until then. Of each student's marked writing for one task only the best piece is shown
  (the higher mark, the teacher's if they gave one; the later on a tie), on the task, in
  My Writing, on the home card and to teachers. Drafts and writing waiting to be marked
  still show, so they can be finished. Writing from a task taken off its unit (English 1's
  One paragraph) is shown to nobody. Nothing is deleted.
- **Saved** in `learn_essays` (`supabase/learn-essays.sql`), one row an attempt, through
  `../src/lib/essays.js`. Demo mode keeps essays in the browser, marks them with a
  stand-in that finds a few mistakes by rule, and starts with three sample essays.
- **Teachers** see a class's writing on the class page (`../src/components/ClassWriting.jsx`):
  a row a student, a column a writing task, each cell the student's best piece and "×n"
  for how many they handed in, flags and notes marked, "Needs a look" and "No note yet"
  filters. A cell opens the reader (`/unit/#/writing/class/<class>/<essay>`,
  `app/writing/ClassReader.jsx`): the essay and report, the teacher's own mark (0-12, or the
  AI's) and a note the student reads in My Writing, and Previous / Next through each
  student's best piece for the same task. A student's name opens their writing over time
  (`.../student/<id>`). Saved through `learn_essay_note`.
- **Writing on paper** (the printed sheet in `../handouts/upper-english-timed-writing/`):
  every English unit has a task `{ id: 'paper', kind: 'paper', xp: 0 }` after its timed
  writing (`app/writing/PaperTask.jsx`). No XP, never "next", not needed to finish, and left
  out of the XP tables and course chips. Its tile on the unit page reads Not written yet,
  Waiting for mark or the mark out of 100, with "Fix n" while fixes are left. Until the piece
  is typed up the task shows what the class does: the sheet's prompts (the unit's `paper`
  block, below) and how it is marked; then it shows the piece. Staff type it up, every mistake kept, and add it in the SQL editor as a `learn_essays`
  row with `task_id = 'paper'` (never the unit's writing task, so it never hides or
  competes with the online piece), status `submitted`, the plan box in `plan` and
  `flags.paper = { photos, nameOnSheet, note }`. The photos go in the private
  `learn-essay-photos` bucket, a folder per essay id, readable by the class's staff only
  (`../supabase/learn-paper-writing.sql`). The class page gives it an "On paper" column;
  the reader shows `app/writing/PaperEssay.jsx` (text, plan, photos). Its mark is out of
  100, set in the SQL editor in `flags.paper.score` (plan 5, answers the prompt 20,
  paragraphs 20, complete sentences 35 = 35 × the share of the student's sentences that are
  complete, so writing more costs nothing; grammar, spelling and punctuation 20 in bands),
  with a note per part (written to the student) and the sentences to fix; the reader shows it
  part by part. The student sees their own on the unit's Writing on paper task, in My
  Writing and on the home page (`PaperCard`, `PaperEssay` with `studentView`, which leaves
  out staff-only notes), and the photos of their own sheet. It never counts as unfinished writing
  (`unfinished` in `essays.js`) and gives no XP.
- **Fix your writing** (23 November 2026, `docs/FIX-YOUR-WRITING-PLAN.md`): whoever marks a
  paper piece also picks its key mistakes, 5 to 8 of them, and sets them in the SQL editor in
  `flags.paper.fixes = { items, setBy, setAt }`. An item is a Fix it your way item
  (`app/tasks/rewrite.js`) plus `original` (the student's own words) and `para`; `given` is
  their sentence with every other mistake already corrected. `{ kind: 'write', ask, minWords }`
  asks for a part they did not write. Setting items makes the task required (Bowen: "it is
  mandatory if I make it mandatory"): until every item is done the piece shows under Not
  finished in My Writing and counts on the home card (`fixesLeft`). There is no XP, and the
  mark out of 100 does not change. The student opens it from under the mark
  (`PaperEssay` with `studentView`), from its card (`PaperCard`) or from Not finished:
  `app/writing/FixWriting.jsx` at `/unit/#/writing/<id>/fix`, one item at a time, checked by
  `checkRewrite` (no AI). After three wrong tries, Show me gives one right sentence, which they
  then type. A write item is done once it reaches its word count. Answers are saved after
  every check, in the piece's `revision` column (unused on paper pieces), and only through
  `learn_essay_fix` (`../supabase/learn-essay-fixes.sql`): the student whose piece it is, on a
  paper piece that has items. Teachers see every answer, the tries and Show me in the reader;
  the class page puts a tick on the On paper cell once all are done. Before loading items, run
  each list through `checkRewriteItems`: every `model` and `also` must pass, and every `given`
  must fail. The demo student's paper piece has one item of each kind.

A unit's `writing` in its `data.js`:

```js
writing: {
  type: 'narrative',            // narrative, descriptive, explanatory, argument, letter, summary, paragraph (app/writing/frames.js)
  minutes: 30, minWords: 150, paragraphs: 3,
  focus: { label: 'Complete sentences', look: 'fragments, run-on sentences and comma splices' },
  frames: [],                   // optional extra frames { stage, text }
  prompt: { id: 'u1w1', title, task, guidelines: [], plan: {} },   // plan: example answers for the plan
}
```

One prompt a unit (Bowen, 20 November 2026: three prompts read as three assignments). A
prompt's `id` is saved with every essay: never change it once used. Writing begun on an
earlier prompt is finished from the prompt saved with it.

**A practice write** is a second writing task in the same unit: a task
`{ id: 'paragraph', kind: 'writing', writing: 'paragraph', xp, title, note }` in
`../src/data/units.js` reads `paragraph` from the unit's `data.js` instead of `writing`.
With `practice: true` it may be shorter than 30 minutes (5 at the least), plans for about 2
minutes, tells the marker it is one paragraph (`rubric.js`; live only once
`learn-grade-essay` is redeployed), and is left out of the marks-over-time line and the
home card's latest mark (`essays.js` `markedOldestFirst`); its mistakes still count in
"what keeps coming back". No unit has one since 20 November 2026 (Bowen took English 1's off;
the pieces written for it are kept and shown to nobody).

The English track is English only (15 November 2026): no `…Vn` twins, no language
switch (`unit/main.jsx` gives `UPPER_ENG` English alone), and examples that do not lean on
where the students are from. It is a freshman English class, not one adapted for
second-language learners.

Science 5.2 has no classroom deck yet, so it has no Lesson task and stays `hidden`.
Its three step-practice sets (`content/Y7_SCI/U05_2/`) follow the Workbook's 5.2
exercises with new lists, statements and substances: mark a sorted list and read a bar
chart; the circuit that tests for conducting, and true or false; six substances to
name from their properties.

## How it is built

It is its own page, `/unit/#/<TRACK>/<UNIT>[/<task>]` (`unit/index.html`, a Vite input),
with its own CSS and Tailwind theme (the Dashboard's), so the tasks look as they did there.

| Path | What |
|---|---|
| `../src/data/units.js` | The units and their tasks, the XP rules, what to do next |
| `../src/lib/unitProgress.js` | Saving: demo mode in the browser, live in `learn_unit_progress` |
| `main.jsx` | The page: sign-in, the route, handing each task its data and saving its score |
| `app/UnitHome.jsx`, `app/taskLook.js` | The unit page and each task's picture and colour |
| `app/engines.js`, `app/tasks/` | The interactive tasks and PRA Learn's own task screens |
| `app/Words.jsx`, `app/Workbook.jsx` | The key words task and the host of a step-practice set |
| `content/<TRACK>/<UNIT>/` | A unit's step-practice sets and the drawings they use |
| `src/` | The lesson deck, quiz, step engine, task engines and each unit's data |
| `SOURCE.json` | Where `src/` came from |

**All of it is PRA Learn's own.** `src/`, `tailwind.config.js` and the audio and
pictures in `public/audio` and `public/images` were copied from BowenPRA/Dashboard
(commit in `SOURCE.json`); since 10 November 2026 they are edited here and nothing is
copied any more. `npm run sync:dashboard` is gone: it emptied `unit/src` on every run,
so nothing in a task could be improved here, and Bowen is moving off the Dashboard.
Much of `src/` is code the lesson deck imports for activities no unit here uses yet;
it can be cut down later. `npm run lint` does not look at `unit/src` yet
A unit's `paper` in its `data.js`, the prompt on its printed sheet (the typed-up row's
`prompt_id` is its id):

```js
paper: {
  minutes: 35, planMinutes: 5,
  sheet: 'handouts/upper-english-timed-writing/timed-writing.pdf',   // once the sheet is made
  prompts: [{ id: 'u2w1', title, task, paragraphs: ['…', '…', '…'] }],
}
```

One prompt a paper from English 2 on (Bowen, 23 November 2026): the unit's online prompt,
as English 1's sheet used its online prompts. English 1 keeps the sheet's three prompts,
word for word, because the class wrote on them; with more than one the student circles one.

(`eslint.config.js` still leaves it out, from when it was a copy).

Pictures in `public/images/<TRACK>/<UNIT>/` are listed with their sources and licences
in the Dashboard's `docs/credits.md` (the three tool photos of 5.3: protractor CC BY-SA
4.0, set square CC BY 3.0, try square CC BY-SA 2.0 ca).

Icons come from `lucide-react-dashboard`, an alias pinned to the Dashboard's
lucide-react version (`vite.config.js`).

## Saving

`src/lib/unitProgress.js` keeps one record a task: `{ best, last, runs, saved }`, under
the task's id. Demo mode keeps it in the browser. The live site keeps it in
`learn_unit_progress`, set up by `supabase/learn-units.sql`: one file, safe to run again.
The live database ran its first version on 6 November, which allowed only five task
names (lesson, words, practice, workbook, quiz). Until the current version is run there,
a task with any other id (5.3's `protractor` and `quads`, 5.2's `sort`, `test` and
`mystery`, English 1's `edit`, `findfix`, `rewrite`, `paragraph` and `writing`) cannot be
saved on the live site, and the unit page says so.
`tests/units.test.mjs` checks the upgrade keeps what was saved.

**Nothing is lost to a dropped connection** (23 November 2026). A live save goes into the
browser first (`src/lib/unitOutbox.js`, one outbox per student in localStorage) and is
sent from there in order; one that cannot be sent (no connection, the sign-in ran out)
waits and goes on the next save, when the connection comes back, when the page is shown
again, and every 20 seconds. Loading lays what is waiting over what the server has. The
unit page says "Your work is saved on this device. It will be sent when you are online
again." (or "Sign in again to send it.") until it has gone. A save the live site itself
refuses is dropped, as before. Demo mode saves in the browser as it always did.

What each task keeps in `saved` (`tests/unit-saving.test.mjs`):

- **Lesson**: unchanged (`src/utils/notesReview.js`). A half-typed fill-in slide is still
  lost on a reload: its boxes live in `FillActivity.jsx`.
- **Step sets** (`src/stepPractice/progress.js`): `{ [itemId]: 1 }` for right without help
  (as before), `_help` for done with help, `_now` for the item in hand (the step engine's
  run). Saved after every answer. A blob saved before reads the same. An item never goes
  down. A go runs the items not done yet; its end screen offers the `_help` ones, or, all
  right, the whole set again.
- **Bus Stop**: `{ [itemId]: 1 | 0.5 }` as before, and `_now`, the board in hand, saved
  0.8 s after it changes and when the page is hidden.
- **Quiz** (`src/utils/quizSave.js`): `sitting` (a go part way: its questions, answers,
  place and time left) and `last` (the last go's right and wrong). The score is saved when
  it is handed in, with `finished`; a go part way saves with no score. The clock waits
  while the student is away. A fix go runs only `last.wrong`, 90 seconds a question for
  the 7.1 quiz (its time limit over its questions), and a question put right counts in
  full. The English reading task uses the same screen without saving, as before.

## Adding a unit

1. Make `src/data/<TRACK>/<UNIT>/data.js` exporting `<UNIT>_DATA` (`meta`, and what its
   tasks need: `notes`, `realWords`, `assessment`, an engine's pool). Set
   `meta.vietnamese: false` for an English and French unit, `meta.audio: false` when
   there are no recordings.
2. Add the unit to `UNITS` in `../src/data/units.js` with its tasks, in order, each with
   an `id`, a `kind` and its `xp`. Never change an id once students have used it.
   `hidden: true` keeps a unit off every page while it is being built.
3. A new interactive task: write its screen in `app/tasks/` and add one entry to
   `ENGINES` in `app/engines.js`. It is handed `{ pool, savedData, onProgress, onComplete,
   onQuit, langs }` and reports a score out of `nativeMax`.
4. A step-practice set: write `content/<TRACK>/<UNIT>/<set>.js` and check it:
   `checkStepPractice(set, { fr: true })` from `src/stepPractice/check.js` must report
   nothing but warnings. Fresh problems only; never a Workbook page or its numbers.
5. Open `/unit/?demo#/<TRACK>/<UNIT>` on the dev server and do every task as a student,
   at laptop and phone width, in each language.
