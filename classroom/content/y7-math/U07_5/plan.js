// content/y7-math/U07_5/plan.js
// One-page teacher lesson plan, rendered by src/pages/Plan.jsx.
export const plan = {
  duration: 'About 40 minutes — 16 slides, the short lesson. Run sum 1 only on Small Steps (3) unless the class is quick; sum 3 (1/16 × 400, halve four times) is the Workbook’s Question 9 idea. Four to six rounds of the game (12). If time is short, slide 14 (cancel first) can open the next lesson.',
  objective:
    'Students can work out a fraction of a whole number the easy way: split the bottom into factors and divide one step at a time (1/6 × 84 = 84 ÷ 2 ÷ 3); ' +
    'find one part first, then multiply by the top, or take one part away from the whole (7/8 × 480 = 480 − 60); ' +
    'make the bottom 10 or 100 with an equivalent fraction (2/5 × 70 = 4/10 × 70 = 28); and choose the easiest of these for a calculation. ' +
    'They know the key word factor, and that factors multiply (12 = 3 × 4, never 6 + 6).',
  materials: [
    'Workbook, Unit 7, Section 7.5, pages 97–100 (no Learner’s Book for this unit)',
    'Projector / TV — two slides are a model and a game (3, 12); they run offline. EN / FR / HE switch',
    'Mini whiteboards and pens (slides 1, 7, 8, 11, 13, 14, 16); maths notebooks',
    'Prize tickets for the last students standing in Right or Wrong? (slide 12)',
  ],
  vocab: [
    { term: 'Factor · facteur', def: 'a number that divides another exactly: 6 = 2 × 3, so 2 and 3 are factors of 6. The Workbook’s key word (slide 4)' },
    { term: 'Product · produit', def: 'the answer to a ×: 2 × 3 is a product. The Workbook’s Question 1 asks for “a product of two factors” (slide 4)' },
    { term: 'Split · décomposer', def: 'write the bottom as factors: 1/6 = 1/2 × 1/3, so × 1/6 is ÷ 2, then ÷ 3 (slides 3–4)' },
    { term: 'One part first · une part d’abord', def: 'find 1/8 of the number, then × the top; or take one part away from the whole (slide 9)' },
    { term: 'Equivalent fraction · fraction équivalente', def: 'from 7.1: the same amount, with a different top and bottom; 2/5 = 4/10 (slide 10)' },
    { term: 'Cross-cancel · simplifier en croix', def: 'from 7.3: divide a top and a bottom by the same factor before multiplying (slide 14)' },
    { term: 'Blurry · flou', def: 'not clear, not sharp (slide 13): name it before the problem' },
  ],
  timeline: [
    { time: '0–3 min', phase: 'Starter and goals', detail: 'Slide 1: everyone works it out in their head, then writes how. Take three methods for the board: expect 84 ÷ 6 = 14 (some will get stuck), and maybe half of 84, then a third. Slide 2: read the big line and point at each picture.' },
    { time: '3–7 min', phase: 'Small Steps', detail: 'Slide 3, sum 1 is the starter. Before every press ask: what are the factors of 6? Half of 84? A third of 42? Check: the bar cut in 6, every piece 14. Sum 2 (1/15 × 180: ÷ 3, then ÷ 5, 12) if there is time.' },
    { time: '7–9 min', phase: 'Factors', detail: 'Slide 4: copy the panel; read the line under it (product, the Workbook’s word in Question 1).' },
    { time: '9–12 min', phase: 'Vote and answer', detail: 'Slide 5: vote, everyone at once — expect many for B (6 + 6 = 12). Slide 6: walk both chains on the picture; B divided by 36. Open Another way? (2 × 6 works too).' },
    { time: '12–15 min', phase: 'Whiteboards', detail: 'Slide 7: a and b, then c and d. Boards up after each. d (÷ 2 three times) sets up slide 8.' },
    { time: '15–18 min', phase: 'Seven eighths', detail: 'Slide 8: whiteboards, half a minute, no working shown on the slide; take both ways if they come. Slide 9: point at the bar (seven 60s, and one 60 left over), then copy the panel.' },
    { time: '18–20 min', phase: 'Make the bottom 10', detail: 'Slide 10: follow the × 2 arrows, then 70 ÷ 10 and × 4. Copy the panel; read the line under it (3/20 = 15/100).' },
    { time: '20–24 min', phase: 'Whiteboards', detail: 'Slide 11: any way they like. Boards up after each; ask two students who used different ways to show them.' },
    { time: '24–30 min', phase: 'Right or Wrong?', detail: 'Slide 12: everyone stands; rules below. Four to six rounds (2, 4, 6, 8 and 10 are the traps); all ten if you are ahead.' },
    { time: '30–33 min', phase: 'The cat photos', detail: 'Slide 13, deadpan, never flagged as a joke. Name “blurry” first (point at a blurry photo if you have one). Whiteboards, then the second problem in the box; reveal after twenty seconds.' },
    { time: '33–36 min', phase: 'Cancel first', detail: 'Slide 14: walk the picture (5 and 15 share 5, 4 and 8 share 4), then the whiteboard question in the box. The Workbook’s Questions 13–14 need this.' },
    { time: '36–40 min', phase: 'Close', detail: 'Slide 15: thumbs up or down for each line; notebook count. Slide 16: exit question on whiteboards.' },
  ],
  answers: [
    { q: 'Slides 1 and 3 — the starter', a: '1/6 × 84 = 14: 6 = 2 × 3, so 84 ÷ 2 = 42, 42 ÷ 3 = 14. Check: 6 × 14 = 84. Sum 2: 1/15 × 180 = 180 ÷ 3 ÷ 5 = 60 ÷ 5 = 12. Sum 3: 1/16 × 400 = 400 ÷ 2 ÷ 2 ÷ 2 ÷ 2 = 200, 100, 50, 25.' },
    { q: 'Slides 5–6 — 1/12 × 180', a: 'A: 180 ÷ 3 = 60, 60 ÷ 4 = 15. B (÷ 6, then ÷ 6) gives 5, because 6 × 6 = 36: it is 1/36 of 180. Another way: 12 = 2 × 6, 180 ÷ 2 = 90, 90 ÷ 6 = 15.' },
    { q: 'Slide 7 — whiteboards', a: 'a 1/4 × 132: 132 ÷ 2 ÷ 2 = 66, 33. b 1/6 × 144: 144 ÷ 2 = 72, ÷ 3 = 24. c 1/15 × 240: 240 ÷ 3 = 80, ÷ 5 = 16. d 1/8 × 480: 480 ÷ 2 ÷ 2 ÷ 2 = 240, 120, 60.' },
    { q: 'Slides 8–9 — seven eighths', a: '7/8 × 480 = 420: one part is 60, so 60 × 7 = 420, or the whole minus one part, 480 − 60 = 420.' },
    { q: 'Slide 10 — make the bottom 10', a: '2/5 × 70 = 4/10 × 70: 70 ÷ 10 = 7, 7 × 4 = 28. (Or 70 ÷ 5 = 14, 14 × 2 = 28.) 3/20 = 15/100 (× 5 on top and bottom).' },
    { q: 'Slide 11 — whiteboards', a: 'a 3/5 × 120 = 6/10 × 120: 12 × 6 = 72. b 7/20 × 400 = 35/100 × 400: 4 × 35 = 140. c 9/10 × 350: 350 − 35 = 315 (or 35 × 9). d 11/12 × 240: one part is 20, 240 − 20 = 220.' },
    { q: 'Slide 12 — Right or Wrong?, rounds 1–10', a: '1 right (1/6 × 120 = 20). 2 wrong: ÷ 6 ÷ 6 is ÷ 36; 240 ÷ 3 ÷ 4 = 20. 3 right (2/5 = 4/10; 24). 4 wrong: ÷ 5 ÷ 5 is ÷ 25; 90 ÷ 2 ÷ 5 = 9. 5 right (9/10 × 500 = 500 − 50 = 450). 6 wrong: 3/5 = 6/10, so × 6, not × 3; 30. 7 right (8 = 2 × 4; 40). 8 wrong: 100 − 20 = 80 is 4/5; 3/5 is two parts away, 100 − 20 − 20 = 60. 9 right (15 = 3 × 5; 20). 10 wrong: 3/20 = 15/100, so × 15, not × 3; 60.' },
    { q: 'Slide 13 — the cat photos', a: '1/12 of the photos are not blurry: 360 ÷ 12 = 30 (360 ÷ 3 = 120, ÷ 4 = 30). 330 are blurry. Awake: 1/6 of 24 hours = 4 hours (asleep 20). The reveal’s last line is the joke: the 330 blurry photos were taken in those 4 hours.' },
    { q: 'Slide 14 — cancel first', a: 'Picture: 5/8 × 4/15 — 5 and 15 share 5 (1 and 3), 4 and 8 share 4 (1 and 2): 1/2 × 1/3 = 1/6. Box: 7/12 × 4/21 — 7 and 21 share 7 (1 and 3), 4 and 12 share 4 (1 and 3): 1/3 × 1/3 = 1/9.' },
    { q: 'Slide 16 — exit', a: '1/12 × 600 = 600 ÷ 3 ÷ 4 = 200, 50 (or ÷ 2 ÷ 6 = 300, 50). 3/20 × 800 = 15/100 × 800 = 8 × 15 = 120 (or 800 ÷ 20 = 40, 40 × 3 = 120).' },
    { q: 'Workbook 7.5, Focus 1–6 (pages 97–98)', a: '1a ii 2 × 2, iii 2 × 5, iv 3 × 3, v 3 × 5, vi 2 × 7. 1b ii 1/2 × 1/2, iii 1/2 × 1/5, iv 1/3 × 1/3, v 1/3 × 1/5, vi 1/2 × 1/7. 2 a 9, b 60 then 30, c 45 then 15, d 70 then 14, e 210 then 30. 3 (their choice; both answers) a A 32, B 48; b A 28, B 21; c A 30, B 18; d A 42, B 18. 4 a 96 ÷ 3 = 32, 32 ÷ 2 = 16; b 84 ÷ 3 = 28, 28 ÷ 4 = 7; c 90 ÷ 3 = 30, 30 ÷ 5 = 6; d 126 ÷ 3 = 42, 42 ÷ 7 = 6. 5 1/5 = 2/10, 2/5 = 4/10, 3/5 = 6/10, 4/5 = 8/10. 6 b 4/10: 8 × 4 = 32; c 6/10: 7 × 6 = 42; d 8/10: 6 × 8 = 48.' },
    { q: 'Workbook 7.5, Practice 7–14 (pages 98–100)', a: '7 a 104 ÷ 2 ÷ 2 = 26; b 162 ÷ 2 ÷ 3 = 27; c 216 ÷ 2 ÷ 2 ÷ 2 = 27; d 210 ÷ 3 ÷ 5 = 14. 8 1/12 × 408 = 408 ÷ 3 ÷ 4 = 136, 34 people. 9 a yes: 2 × 2 × 2 × 2 = 16; b 600 → 300 → 150 → 75 → 37.5. 10 a 27 × 2 = 54; b 4/10: 32 × 4 = 128; c 6/10: 22 × 6 = 132. 11 4/5 = 8/10: 820 ÷ 10 = 82, 82 × 8 = 656 girls. 12 a 7 × 15 = 105; b 45/100: 5 × 45 = 225; c 35/100: 3 × 35 = 105. 13 a 7/24; b 6/11; c 8/23. 14 not correct: 14 = 2 × 7, not 7 × 7. The right working is (9 × 7)/(25 × 2 × 7) = 9/50.' },
    { q: 'Workbook 7.5, Challenge 15–16 (page 100)', a: '15 a 270 ÷ 9 = 30, 270 − 30 = 240; b 550 ÷ 11 = 50, 550 − 50 = 500; c 600 ÷ 15 = 40, 600 − 40 = 560; d 900 ÷ 30 = 30, 900 − 30 = 870. 16 (× before + and −) a 3/5 + 28/40 = 6/10 + 7/10 = 13/10 = 1 3/10; b 8/9 − 21/36 = 32/36 − 21/36 = 11/36; c 2/5 + 11/15 = 6/15 + 11/15 = 17/15 = 1 2/15.' },
  ],
  notes:
    'NOTEBOOK COUNT (slide 15): 3 written panels — factors (4), one part first (9), make the bottom 10 (10). No drawing. Only the panel is copied; the line under it is read aloud.\n\n' +
    'FOR THE OBSERVER. The goals are said on slide 2 and checked on slide 15. Ask before you tell: the starter (1), the stepper predictions (3), the vote (5) and seven eighths (8). Every student answers at once on 5 and 12; whiteboards on 7, 8, 11, 13, 14 and 16 show who has it. One picture language from 7.1–7.4: a bar is one whole, teal is what you start with, green is the answer, orange marks what changes. The thread: Mr Bowen’s cat (7.1–7.4), now its photos and its sleep.\n\n' +
    'WHERE IT SITS. After 7.4 (dividing fractions). Every number on the slides is new, so Exercise 7.5 is unspent. Workbook Questions 1–12 and 15 fit after this lesson. 13 and 14 need cross-cancelling from 7.3 (slide 14). 16 needs the order of operations: × before + and − (3/5 + 7/8 × 4/5 is not 3/5 + 7/8 first). Say so before they start the Challenge, with a quick reminder such as 3 + 2 × 4 = 11.\n\n' +
    'SHORT LESSON. Mr Bowen chose the 16-slide version on 3 December: one stepper, one vote, one game, three panels, no drawing and no story strip. The Teacher Resource’s 7.5 starter (one quarter of a big number given, so three quarters; then sixteen seventeenths as the whole minus one part) is a good warm-up for the next lesson.\n\n' +
    'LANGUAGES: English, French and Hebrew (as on 7.1–7.4); no Vietnamese. Both models’ buttons and labels follow the EN / FR / HE switch; diagrams stay in English. Where a slide teaches English (factor, product, one part first, make the bottom 10, blurry), the French and Hebrew keep the English word beside the translation. French: facteur, produit, une part d’abord, fraction équivalente, simplifier en croix.\n\n' +
    'HEBREW. Right to left: the slide mirrors (text on the right, the picture on the left), while the maths, the diagrams and the models stay left to right. On the vote (5) A stays on the left, because it is the left hand. The plural imperative throughout (חשבו, פרקו, כתבו), as on 7.2–7.4; Mr Bowen is מר בואן. Terms: גורמים (factors), מכפלה (product), מונה ומכנה, שבר שקול (equivalent fraction), קודם חלק אחד (one part first), צמצום בהצלבה (cross-cancel). No Hebrew speaker has checked the Hebrew yet: ask one to read the three written panels (slides 4, 9, 10) first.\n\n' +
    'SMALL STEPS (3). One move a press, and the button names the move, never the number: Split the 6 (1/6 = 1/2 × 1/3 appears in orange), ÷ 2 (the bar is cut in half; the half is teal; the chain under the bar says 84 → 42), ÷ 3 (the half is cut in three; its first piece is green, 14), Check (the whole bar cut into 6 pieces of 14, 6 × 14 = 84, and the answer goes into the sum). The answer stays “?” until Check. Sum 3 halves four times; the pieces get small, which is the point.\n\n' +
    'RIGHT OR WRONG? (12). Everyone stands. Read the sum and the easy way aloud. Count “3, 2, 1” and everyone answers at once: arms UP if the easy way is right, arms DOWN if it is wrong. Then press Show the answer: the right card is ticked, the red or green line says why, and the green line is the right working. Wrong — sit down. The last students standing win a prize ticket. Five rounds are right and five wrong. The traps: factors that add instead of multiply (2, 4), tenths that keep the old top (6, 10) and one part away when it should be two (8). Ask a student to read the green line aloud each round.\n\n' +
    'THE CAT PHOTOS (13). Deadpan, never flagged as a joke. The photo is of the cat asleep. The second problem is in the reveal’s box, so open the box after the first answer is on the boards.',
}
