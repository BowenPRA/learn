// The teacher's lesson plan, rendered by src/pages/Plan.jsx. The answers are for the questions on
// our own slides; the Workbook's answers stay out of this public repo.
export const plan = {
  duration: 'One lesson of about 55 minutes, 22 slides. The scheme of work gives this section ½ to 1 hour. When time is short, leave out the storm first (slide 17). For 45 minutes, leave out slides 11, 17 and 18. For two shorter lessons, stop after slide 12.',
  objective:
    'Students can say what a position number is; read and write an nth term rule of one step (6n, n + 9, n − 4, 10 − n); put a position number in place of n to find any term; ' +
    'find the nth term rule of a sequence by looking at what is done to every position number; go back from a term to its position; and explain why add 22 can be 22n and not n + 22.',
  materials: [
    'SPACE for everyone to stand in one line (slide 3)',
    'Mini whiteboards and pens (slides 7, 8, 10, 13, 14, 15, 16, 22); notebooks (slides 4, 6, 12, 13)',
    'SOUND ON for the thunder (slide 17)',
    'Nothing to bring for slide 16: the photo of the dogs on the stairs is on the slide',
    'Prize tickets for the last students standing (slide 19)',
    'Workbook Unit 9, section 9.3, pages 129–133. None of its sequences or rules is on a slide',
  ],
  vocab: [
    { term: 'Position number · le numéro de position · מספר המקום', def: 'the place of a term in the sequence: 1, 2, 3, …' },
    { term: 'nth term · le n-ième terme · האיבר ה-n', def: 'say “enth”, like “tenth”. The term at position n, where n is any position number' },
    { term: 'nth term rule · la règle du n-ième terme · כלל האיבר ה-n', def: 'from the position to the term: 6n, n + 9. The term-to-term rule of 9.1 goes from one term to the next' },
    { term: 'Term to term · terme à terme · מאיבר לאיבר', def: 'the rule of 9.1: from one term to the next, + 22. On slide 14 it meets the nth term, from the position to the term, × 22. Say both names in full; “the rule” alone could be either' },
    { term: 'Substitute · remplacer · להציב', def: 'put a number in place of a letter (2.2). The Workbook’s Tip for question 10 uses it' },
    { term: 'Subtract … from … · soustrais … de … · החסירו … מ-…', def: 'the number after “from” comes first: subtract 3 from n is n − 3; subtract n from 10 is 10 − n' },
    { term: 'Copy and complete · recopie et complète · העתיקו והשלימו', def: 'the Workbook’s instruction for the tables in questions 1 to 4' },
    { term: 'Fewest · le moins · הכי מעט', def: 'the smallest number of. It is in the Workbook’s last question; not on a slide' },
  ],
  timeline: [
    { time: '0–3 min', phase: 'Starter', detail: 'Slide 1: read it aloud. Everyone writes a number. Most write 124. Say nothing; leave the guesses on the board. Slide 2: the three goals.' },
    { time: '3–9 min', phase: 'You are the sequence', detail: 'Slide 3: everyone stands in one line and counts off. Rule 1: each says their own number × 6, in order. Then press Show the line. “What would student 100 say?” Press the last box: 6 × 100. Then + 9, and − 4 (the first three are under zero, the fourth is 0). Fewer than 12 students: go round again from 1.' },
    { time: '9–11 min', phase: 'Position number', detail: 'Slide 4: copy it.' },
    { time: '11–14 min', phase: 'Meet n', detail: 'Slide 5: read the middle row aloud from 1 to 4: what changes? Only the orange number. Position 50? 6 × 50. Position 100? 6 × 100. Then: what goes under n? Press 6 × n, then 6n. Then the same with + 9: n + 9 cannot be shorter.' },
    { time: '14–16 min', phase: 'The nth term', detail: 'Slide 6: say “enth” together, then “nth term”. Copy it.' },
    { time: '16–20 min', phase: 'Write it with n', detail: 'Slide 7: whiteboards, one sentence at a time, boards up. Sentence 4 is the trap: “from 10” means 10 comes first.' },
    { time: '20–21 min', phase: '73 or 21?', detail: 'Slide 8: vote, all at once.' },
    { time: '21–25 min', phase: 'A number in place of n', detail: 'Slide 9: the orange button drops the next number into both n’s: nth term = n + 12, 2nd term = 2 + 12. Read the whole line aloud. The class says the answer, then press the green box, or just press the button again: it opens by itself. With 15n the × comes back. At 10 and 100 they see that nobody needs the terms in between.' },
    { time: '25–29 min', phase: 'Make the sequence', detail: 'Slide 10: whiteboards, one row at a time: four terms, then the 50th. Press any number to open all four. Rows 3 and 4: what do you notice? n − 6 and 6 − n make the same numbers with the other sign.' },
    { time: '29–31 min', phase: 'The race', detail: 'Slide 11: who gets there first? Press Go! He needs about 11 seconds. Both get 1300.' },
    { time: '31–33 min', phase: 'Find any term', detail: 'Slide 12: copy it.' },
    { time: '33–37 min', phase: 'From position to term', detail: 'Slide 13: they copy the first table. What do you do to 1 to get 20? To 2 to get 40? It must be the same thing every time. Read the sentence on the left aloud, as in the Workbook: “Term = 20 × position number”. Then the rule with n. The other two are done aloud.' },
    { time: '37–39 min', phase: 'Plus or times?', detail: 'Slide 14: vote. This is the mistake of the lesson. The blue arrows go from term to term, + 22; n is the position number, and from there it is × 22. When the answer opens, compare each row with the one on top.' },
    { time: '39–42 min', phase: 'Find the nth term rule', detail: 'Slide 15: whiteboards. They write 1, 2, 3, 4 under the terms first. Each rule is checked on the fourth term: n + 13 also makes 14 at position 1. Row 4 goes down: 50 − n. If nobody gets it, ask what 1 and 49 make, then 2 and 48.' },
    { time: '42–45 min', phase: 'Bruno’s stairs', detail: 'Slide 16: your three dogs. The number of the step is the position; how far it is above the floor is the term. Question 3 goes the other way, from the term back to the position. Let them guess the step from the photo first. When it opens, the numbers climb the stairs: count aloud, 1 to 15.' },
    { time: '45–47 min', phase: 'The storm', detail: 'Slide 17: press Lightning! and count aloud. The number they stop on is n. Two storms, then the rule. The first slide to leave out when time is short.' },
    { time: '47–49 min', phase: 'Is he correct?', detail: 'Slide 18: thumbs up or down, then the whole sentence aloud with the missing words.' },
    { time: '49–51 min', phase: 'Times, plus or minus?', detail: 'Slide 19: everyone stands. “3, 2, 1” and all arms at once: an × for times, both out for +, one out for −. The traps are rounds 2, 5, 7 and 8.' },
    { time: '51–55 min', phase: 'The last dog, and out', detail: 'Slide 20: back to the guesses from slide 1. Three boxes, then Call the dogs: the sign counts to 123. One more, if there is time: which dog has ticket 50? (27.) Slide 21: thumbs for each line. Slide 22: the exit question on whiteboards or paper.' },
  ],
  answers: [
    { q: 'Slides 1 and 20: the last dog’s ticket', a: '123. Every ticket is the dog’s number + 23 (1 + 23 = 24), so the nth term is n + 23 and dog 100 gets 100 + 23 = 123. 124 comes from adding 24.' },
    { q: 'Slide 3: you are the sequence', a: '× 6: 6, 12, 18, … 72; student 100 says 600. + 9: 10, 11, 12, … 21; 109. − 4: −3, −2, −1, 0, 1, … 8; 96.' },
    { q: 'Slide 5: meet n', a: '6 × n = 6n. n + 9 stays n + 9.' },
    { q: 'Slide 7: write it with n', a: '1: 11n. 2: n + 5. 3: n − 3. 4: 10 − n.' },
    { q: 'Slide 8: 73 or 21?', a: 'B, 21: 7n means 7 × n, and 7 × 3 = 21.' },
    { q: 'Slide 9: put it in', a: 'For positions 1, 2, 3, 4, 10, 100. n + 12: 13, 14, 15, 16, 22, 112. 15n: 15, 30, 45, 60, 150, 1500. 20 − n: 19, 18, 17, 16, 10, −80.' },
    { q: 'Slide 10: make the sequence', a: 'n + 20: 21, 22, 23, 24; 50th term 70. 25n: 25, 50, 75, 100; 1250. n − 6: −5, −4, −3, −2; 44. 6 − n: 5, 4, 3, 2; −44.' },
    { q: 'Slide 11: the race', a: '13 × 100 = 1300. His way: 13 + 99 × 13 = 1300.' },
    { q: 'Slide 13: from position to term', a: '× 20, so 20n. + 40, so n + 40. − 2, so n − 2.' },
    { q: 'Slide 14: plus or times?', a: 'B, 22n. n + 22 makes 23, 24, 25, 26.' },
    { q: 'Slide 15: find the rule', a: '1: 14n; 20th term 280. 2: n + 15; 35. 3: n − 1; 19. 4: 50 − n; 30.' },
    { q: 'Slide 16: Bruno’s stairs', a: 'Step 5: 18 × 5 = 90 cm. Step n: 18n cm. 270 ÷ 18 = 15, so step 15. The dog in the middle is on step 11: 198 cm.' },
    { q: 'Slide 17: the storm', a: '2 seconds: 343 × 2 = 686 m. 5 seconds: 343 × 5 = 1715 m. n seconds: 343n m.' },
    { q: 'Slide 18: is he correct?', a: '1: yes, the nth term is 7n and 7 × 20 = 140; doubling works for a times table. 2: no, the nth term is n + 20 and 10 + 20 = 30. 3: no, 1 − 5 = −4; the nth term is n − 6.' },
    { q: 'Slide 19: times, plus or minus?', a: '1: 35n. 2: n + 34. 3: n − 3. 4: 70n. 5: n + 70. 6: n − 9. 7: n + 199. 8: −3n.' },
    { q: 'Slide 22: one term, two rules', a: 'Any two rules that give 60 when n = 10. On the slide: 6n, n + 50, 70 − n.' },
  ],
  notes:
    'NOTEBOOK COUNT (slide 21): 3 written panels: position number (4), the nth term (6), any term (12). The table on slide 13 is practice.\n\n' +
    'THE ANSWERS. Green is always the answer. Press a dashed green box to show it; press it again to hide it. Orange is the letter n and the number that takes its place. Every box is also a button on your phone. The clicker still only turns the page.\n\n' +
    'MISTAKES TO WATCH FOR. Reading 7n as “seventy-something” (slide 8). Writing n + 22 because the terms go up by 22 (slide 14). Adding the first term, 24, and not 23 (slides 1 and 20). Doubling the 5th term to get the 10th when the rule is a plus (slide 18). Say “the 100th term”, never “term 100”: that is how they hear what “nth” means.\n\n' +
    'ONLY ONE STEP. In Year 7 the rule is only a times, a plus or a minus. Rules like 2n + 1 come later, so 9.2’s tables (2n + 2) are not used here.\n\n' +
    'BRUNO’S STAIRS. Your own photo, cropped, with a broom taken out. 18 cm is our number, a usual step: nobody measured these. The number of a step is written under its edge, and the count starts at the lowest step in the picture: Bruno on 5, the next dog on 11, the last on 15.\n\n' +
    'WORKBOOK. Questions 1 to 11 are prepared. Questions 12 to 14 are Challenge. Question 12 has one kind of rule that is not on a slide: −16 − n. Question 13 is n − a number beside the number − n, as rows 3 and 4 of slide 10. Question 14 goes from a term back to its position, as question 3 of slide 16; another to say aloud: in n + 12, which position has 60? (48.)\n\n' +
    'THE STORM. The photo and the thunder are the ones from Science 6.1, slide 10, where the class counted 3 seconds and got 1029 metres.\n\n' +
    'WHERE IT SITS. The third lesson of Unit 9. Next: 9.4, simple functions: the position goes in, the term comes out.\n\n' +
    'LANGUAGES: English, French and Hebrew (right to left); no Vietnamese. The widgets follow the EN / FR / HE switch; “nth term = 6n” and the still diagrams stay in English, as in the Workbook.',
}
