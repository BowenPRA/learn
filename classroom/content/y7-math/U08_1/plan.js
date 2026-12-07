// content/y7-math/U08_1/plan.js
// One-page teacher lesson plan, rendered by src/pages/Plan.jsx.
export const plan = {
  duration: 'About 40 minutes — 16 slides, a short lesson. On Mirror Lines (6) do the square and the rectangle at least; on Tracing Paper (11) the rectangle, the arrow and the parallelogram. If time is short, the pizza (14) can open the next lesson.',
  objective:
    'Students can find every line of symmetry of a 2D shape by folding, and say whether it is vertical, horizontal or diagonal; ' +
    'and find the order of rotational symmetry with tracing paper: how many times the shape fits on itself in one full turn (a rectangle fits twice, order 2; a shape that fits only once has order 1). ' +
    'They know that a diagonal is not always a line of symmetry (rectangle, parallelogram), and that a shape can have rotational symmetry with no line of symmetry (parallelogram, Z).',
  materials: [
    'Workbook, Unit 8, Section 8.1, pages 102–107 (no Learner’s Book for this unit)',
    'Projector / TV — two slides are widgets (6, 11); they run offline. EN / FR / HE switch',
    'A square of paper for each student (slide 1), tracing paper if you have it (slide 10), small mirrors if you have them',
    'Mini whiteboards and pens (slides 5, 9, 10, 13, 14, 16); maths notebooks',
  ],
  vocab: [
    { term: 'Line of symmetry · axe de symétrie', def: 'a line that cuts a shape into two halves that match exactly; also called a mirror line (slide 3)' },
    { term: 'Vertical · vertical', def: 'up and down (slide 4)' },
    { term: 'Horizontal · horizontal', def: 'side to side (slide 4)' },
    { term: 'Diagonal · diagonale', def: 'corner to corner (slide 4)' },
    { term: 'Rotational symmetry · symétrie de rotation', def: 'the shape fits on itself when you turn it (slide 12)' },
    { term: 'Order · ordre', def: 'how many times the shape fits on itself in one full turn; fits only once = order 1 (slide 12)' },
    { term: 'Full turn, once, twice · tour complet, une fois, deux fois', def: 'the Workbook’s words for the tracing-paper method (slides 10–12)' },
    { term: 'Tracing paper · papier calque', def: 'thin paper you can see through, to copy a shape and turn the copy (slides 10–11)' },
  ],
  timeline: [
    { time: '0–4 min', phase: 'Starter and goals', detail: 'Slide 1: everyone folds a square of paper (or draws one and the fold lines). Take answers; most say 2, a few find 4. Do not settle it: Mirror Lines does. Slide 2: read the big line, point at each picture.' },
    { time: '4–8 min', phase: 'Line of symmetry', detail: 'Slide 3: copy the panel; read the mirror line under it. Slide 4: say each word with your arm (up and down, side to side, corner to corner); copy the panel.' },
    { time: '8–14 min', phase: 'A rectangle, then Mirror Lines', detail: 'Slide 5: whiteboards, no discussion yet. Expect 4 (they count the diagonals). Slide 6: before every press, the class says “fits” or “does not fit”. Square first: all four fit, so the starter is 4. Then the rectangle: vertical and horizontal fit, both diagonals do not — answer slide 5. T, E and H if there is time.' },
    { time: '14–18 min', phase: 'Vote and answer', detail: 'Slide 7: everyone at once, left hand A, right hand B. Many choose A. Slide 8: the orange copy lands somewhere else; open Any line? (none).' },
    { time: '18–22 min', phase: 'Whiteboards', detail: 'Slide 9: draw each shape and its lines; boards up after each.' },
    { time: '22–28 min', phase: 'Tracing paper', detail: 'Slide 10: whiteboards; real tracing paper if you have it. Slide 11: before each press of Turn, ask “will it fit again before one full turn?” Rectangle: fits at half a turn (once) and at the end (twice): order 2. Arrow: fits only at the end: order 1. Parallelogram: order 2, though slide 8 showed it has no line of symmetry.' },
    { time: '28–31 min', phase: 'Rotational symmetry', detail: 'Slide 12: copy the panel; read the line under it.' },
    { time: '31–35 min', phase: 'Whiteboards', detail: 'Slide 13: the shapes from slide 9 again, now the order. Boards up after each.' },
    { time: '35–38 min', phase: 'Mr Bowen’s pizza', detail: 'Slide 14, deadpan, never flagged as a joke. Whiteboards for a, then b; reveal.' },
    { time: '38–40 min', phase: 'Close', detail: 'Slide 15: thumbs up or down for each line; notebook count. Slide 16: exit question on whiteboards.' },
  ],
  answers: [
    { q: 'Slides 1 and 6 — the folded square', a: '4 ways: vertical, horizontal and both diagonals. Mirror Lines shows all four on the square.' },
    { q: 'Slides 5 and 6 — the rectangle', a: '2 lines of symmetry: vertical and horizontal. The diagonals are not lines of symmetry: the folded copy sticks out. T has 1 (vertical), E has 1 (horizontal), H has 2.' },
    { q: 'Slides 7–8 — the vote', a: 'B, the kite on its vertical line. A parallelogram has no line of symmetry: folded on a diagonal, the copy lands in a different place.' },
    { q: 'Slide 9 — count the lines', a: 'a arrow 1 (horizontal). b rhombus 2 (its two diagonals: here one is vertical and one horizontal). c equilateral triangle 3. d right-angled triangle with two different short sides 0.' },
    { q: 'Slides 10–11 — tracing paper', a: 'Rectangle order 2 (fits at a half turn and at the full turn). Arrow 1. Equilateral triangle 3. Square 4. Parallelogram 2.' },
    { q: 'Slide 13 — the order', a: 'a arrow 1. b rhombus 2. c equilateral triangle 3. d right-angled triangle 1.' },
    { q: 'Slide 14 — the pizza', a: 'a 8 equal slices: 8 lines of symmetry (4 along the cuts, 4 through the middle of the slices), order 8. b one slice gone: 1 line (through the middle of the gap), order 1.' },
    { q: 'Slide 16 — exit', a: 'Z: 0 lines of symmetry, order 2 (it fits after a half turn and after the full turn). S and N are the same.' },
    { q: 'Workbook 8.1, Focus 1–5 (pages 103–104)', a: '1 a C, b N (T: vertical), c C, d N (C: horizontal), e C, f N (D: horizontal), g N (W: vertical), h N (Y: vertical). 2 a heart vertical, b arrow horizontal, c house shape vertical, d crescent horizontal. 3 each: one vertical and one horizontal line; for d, one along the bar and one at right angles to it. 4 a rhombus 2, c square 4, d equilateral triangle 3, e oval 2, f arrow pentagon 1, g two triangles point to point 2, h isosceles triangle 1; b and i (cross and four-point star): check the arm lengths on the page, 4 if all four arms are equal, else 2. 5 A iii (given), B i, C iv, D v, E ii.' },
  ],
  notes:
    'NOTEBOOK COUNT (slide 15): 3 written panels — line of symmetry (3), vertical / horizontal / diagonal (4), rotational symmetry and order (12). No drawing. Only the panel is copied; the line under it is read aloud.\n\n' +
    'FOR THE OBSERVER. The goals are said on slide 2 and checked on slide 15. Ask before you tell: the starter (1), the rectangle (5, then 6), the vote (7) and the tracing paper (10, then 11). Every student answers at once on the vote; whiteboards on 5, 9, 10, 13, 14 and 16 show who has it. Colours: a shape is light teal, a line of symmetry or a folded copy is orange, green means it fits.\n\n' +
    'WHERE IT SITS. The first section of Unit 8; 8.2 (circles and polygons) starts on page 107. Every shape on the slides is our own, so Exercise 8.1 is unspent. Focus 1–5 fit after this lesson; Practice 6–9 use the same two ideas on more shapes; 10–11 (shading squares to make a pattern symmetrical) need squared paper.\n\n' +
    'SHORT LESSON. Mr Bowen asked on 7 December for few slides, clear, with widgets for line symmetry and rotational symmetry: two widgets, one vote, three panels, no drawing and no story strip.\n\n' +
    'LANGUAGES: English, French and Hebrew (as on 7.1–7.5); no Vietnamese. Both widgets’ buttons and labels follow the EN / FR / HE switch; diagrams stay in English. The French and Hebrew keep the English key words beside the translation. French: axe de symétrie, vertical, horizontal, diagonale, symétrie de rotation, ordre, tour complet, papier calque.\n\n' +
    'HEBREW. Right to left: the slide mirrors (text on the right, the picture on the left), while the diagrams and the widgets’ stages stay as drawn. On the vote (7) A stays on the left, because it is the left hand. The plural imperative throughout (קפלו, סובבו, כתבו); Mr Bowen is מר בואן. Terms: ציר סימטריה (line of symmetry), אנכי / אופקי / אלכסוני (vertical / horizontal / diagonal), סימטריה סיבובית (rotational symmetry), סדר (order), סיבוב שלם (full turn), נייר שקוף (tracing paper). No Hebrew speaker has checked the Hebrew yet: ask one to read the three written panels (slides 3, 4, 12) first.\n\n' +
    'MIRROR LINES (6). Each shape shows four dashed lines it might fold on: vertical, horizontal and its two diagonals (corner to corner). Press a line (a button, or tap the line itself) and the shape folds on it like paper: one half lifts, turns over (orange is the back of the paper) and lands on the other half. If it covers the other half exactly, the line turns green and is counted; if a piece sticks out, the line turns red. The next press unfolds the paper first, then folds on the new line. Ask before every press: fits or does not fit? The counter shows the lines found; after all four are tested it says how many there are. Shapes: square (4, the starter), rectangle (2: the diagonal trap), T (1), E (1), H (2).\n\n' +
    'TRACING PAPER (11). The Workbook’s method on screen: the shape is grey on the page, the tracing is blue on a sheet held at the centre by a pencil point, as in the Workbook’s picture. Each press of Turn turns the sheet clockwise until the tracing next fits exactly (its outline glows green), or until it is back at the start. The red corner shows how far it has turned; the dial on the right shows the turn so far, with a green dot for every fit. Fits are counted in the Workbook’s words: once, twice, 3 times. The order appears only after one full turn. Shapes: rectangle (2, the Workbook’s example), arrow (1), equilateral triangle (3), square (4), parallelogram (2).\n\n' +
    'MR BOWEN’S PIZZA (14). Deadpan. The last line of the answer is the joke; read it straight.',
}
