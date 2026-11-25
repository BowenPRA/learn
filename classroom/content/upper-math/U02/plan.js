// content/upper-math/U02/plan.js
// One-page teacher lesson plan, rendered by src/pages/Plan.jsx.
export const plan = {
  duration: '10 minutes — 14 slides. If you fall behind: skip slides 9 and 11 (they are in the notes).',
  objective:
    'Students put numbers into a formula, and change its subject with the same moves as Unit 1: ' +
    'undo + or − first, then × or ÷; a letter on the bottom is multiplied up first; what is outside a bracket is undone first.',
  materials: [
    'Projector / TV; English only. Staff only: students never see it on their home page',
    'Students follow on their Unit 2 Lesson (/unit/#/UPPER_MATH/U02/lesson) and answer its questions there',
    'Notebooks: 8 written notes, the same 8 as the notes',
  ],
  vocab: [
    { term: 'Formula', def: 'a rule written with letters' },
    { term: 'Subject', def: 'the letter on its own, on one side of the =' },
    { term: 'Substitute', def: 'put a number in place of its letter' },
    { term: 'Change the subject', def: 'get a different letter on its own' },
  ],
  timeline: [
    { time: '0–2 min', phase: 'Big idea, formula, substitute · notes 1–3', detail: 'Slide 1: read the big idea. Slides 2–3: copy notes 1 and 2; ask the question, then open the answer.' },
    { time: '2–5 min', phase: 'One move · notes 4–6', detail: 'Slide 4: point at the same moves side by side. Slide 5: copy note 3; do the move with the class, then open the working. Slide 6: notebooks, then open the answers.' },
    { time: '5–8 min', phase: 'Two moves · notes 7–11', detail: 'Slide 7: copy note 4; + or − first. Slide 8: vote, everyone at once. Slides 9–10: copy note 5; open the working.' },
    { time: '8–10 min', phase: 'Bracket, use it, method · notes 12–17', detail: 'Slide 11: copy note 6. Slide 12: copy note 7. Slide 13: read the strips. Slide 14: copy note 8; then students start Isolate It.' },
  ],
  answers: [
    { q: 'Slide 2 — subject of P = 2l + 2w', a: 'P' },
    { q: 'Slide 3 — y = mx + b, m = 4, x = 5, b = 2', a: 'y = 22' },
    { q: 'Slide 6 — a) A = lw for l; b) y = x − k for x', a: 'a) l = A/w; b) x = y + k' },
    { q: 'Slide 8 — v = u + at, first move to make t the subject', a: 'B, take u from both sides' },
    { q: 'Slide 9 — 2x + 3y = 12 for y', a: 'y = (12 − 2x)/3' },
    { q: 'Slide 12 — P = 30, w = 4, find l', a: 'l = 11' },
  ],
  notes:
    'Class slides map to the Unit 2 notes (18 slides): 1 = notes 1, 2 = 2, 3 = 3, 4 = 4, 5 = 5, 6 = 6, 7 = 7, 8 = 8, 9 = 10, 10 = 11, 11 = 12–13, 12 = 14, 13 = 16, 14 = 17. ' +
    'Not in the class deck: the notes’ typed sets on slides 6, 9 and 14 and the square challenge (slide 15). ' +
    'Votes are left hand A, right hand B, all at once.',
}
