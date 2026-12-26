// The teacher's lesson plan, rendered by src/pages/Plan.jsx. The answers are for the questions on
// our own slides; the Workbook's answers stay out of this public repo.
export const plan = {
  duration: 'One lesson of about 55 minutes, 21 slides. The scheme of work gives this section 1 to 1½ hours. For 50 minutes, leave out slides 12 and 15. For two shorter lessons, stop after slide 9.',
  objective:
    'Students can say what a sequence and a term are; find the term-to-term rule of a sequence and use it to write the next terms and the missing ones, going back as well as forwards; ' +
    'make a sequence from a first term and a rule of one step (add, subtract, multiply, divide) or two steps; and say whether a sequence is finite or infinite.',
  materials: [
    'A sheet of A4 paper for each student (slides 1 and 3). Scrap paper is fine',
    'THE CLASSROOM SPEAKERS for the film on slide 16, the only slide with sound. It does not need the internet',
    'Mini whiteboards and pens (slides 7, 8, 9, 11, 13, 21); notebooks (slides 4, 6, 17)',
    'Prize tickets for the last students standing (slide 18)',
    'Workbook Unit 9, section 9.1, pages 121–124. None of its numbers is on a slide',
  ],
  vocab: [
    { term: 'Sequence · la suite · סדרה', def: 'a list of numbers in order, made by a rule' },
    { term: 'Term · le terme · איבר', def: 'one number in a sequence. The class met “term” in 2.3 with another meaning: one part of an expression, like 3a' },
    { term: 'Term-to-term rule · la règle terme à terme · כלל מאיבר לאיבר', def: 'how to get from one term to the next, for example add 7' },
    { term: 'Finite sequence · la suite finie · סדרה סופית', def: 'it has a last term. Say FY-nite' },
    { term: 'Infinite sequence · la suite infinie · סדרה אינסופית', def: 'it goes on for ever. Say IN-fi-nit; the stress moves to the front' },
    { term: 'Consecutive terms · des termes consécutifs · איברים סמוכים', def: 'terms that are next to each other. The slides say “next to each other”' },
  ],
  timeline: [
    { time: '0–4 min', phase: 'Starter', detail: 'Slide 1: everyone folds a sheet in half again and again, then writes a guess: how many folds to reach the Moon? Let them feel that it gets thicker each time. Take a few guesses and leave them on the board. Slide 2: the three goals.' },
    { time: '4–8 min', phase: 'Fold it', detail: 'Slide 3: open the sheets and start again with the screen. Point to “1 layer” first: it is the new word. Before each press: “How many layers?” Press Fold it, take the answer, then press the dashed box (or just fold again: it opens by itself). After five folds: what happens to the number each time? Ask how many folds they managed: six or seven is usual.' },
    { time: '8–11 min', phase: 'Sequence and term', detail: 'Slide 4: copy both words. 1st is the short way to write first; the later slides use it. Ask: “What is the fifth term?” (16). “Term” also meant a part of an expression in 2.3.' },
    { time: '11–16 min', phase: 'What is his rule?', detail: 'Slide 5: three jumps, then the rule, then the next number before he jumps. Add 7; subtract 8; multiply by 2. The rule lands over the jumps in words: read it aloud together, because the words are what the book asks for. Ask what is different about the jumps each time.' },
    { time: '16–18 min', phase: 'Term-to-term rule', detail: 'Slide 6: copy it, with the example.' },
    { time: '18–23 min', phase: 'What comes next?', detail: 'Slide 7: whiteboards, one row at a time, the rule and the next two terms. Everyone holds up at once. Press either dashed number to open both. The rule also lands on every arrow of its row, so they can check it at each step. Row 2 goes below 0. Row 3 looks like add 3 at first: ask “Is 6 + 3 = 12?” Accept “plus 5” but say it back as “add 5”.' },
    { time: '23–25 min', phase: 'The Year of the Goat', detail: 'Slide 8: who was born in 2015, a goat year? The rule, then the next year, then the one before 1991 (go back: subtract 12). The backward arrow appears only when you press that year, and then the rule box says it in words. “How old will you be in 2039?”' },
    { time: '25–29 min', phase: 'Fill the gaps', detail: 'Slide 9: first find two terms next to each other, because only they show the rule. The second sequence has its first two terms missing: go back, subtract 7.' },
    { time: '29–31 min', phase: 'The third term', detail: 'Slide 10: vote, all at once. Many choose 11: they make three jumps. The first term is already there.' },
    { time: '31–35 min', phase: 'Line by line', detail: 'Slide 11: read the rule aloud; the colours show which words are which part of the sum. One press for each box. The answer drops down and starts the next line. The blue column is the sequence; 12, 30 and 84 are only working, so they stay pale. Let them do the fourth term alone first.' },
    { time: '35–37 min', phase: 'Which first?', detail: 'Slide 12: vote thumbs up for the same, thumbs down for different. Then one box in the top row, one box in the bottom row. The word is “then”.' },
    { time: '37–42 min', phase: 'Make the sequence', detail: 'Slide 13: whiteboards, one row at a time, with the working: that is what “Show your working” means in the book. The first term is one of the three; it was given, so it lands black.' },
    { time: '42–44 min', phase: 'Bruno’s house', detail: 'Slide 14, deadpan. Bruno is one of the 3. The number before each press. Month 2 shows + 5 − 1. Then ask for the rule before month 3: add 4. For month 10, count the jumps: nine, not ten. 9.2 begins from this.' },
    { time: '44–46 min', phase: 'Is it 6 or 8?', detail: 'Slide 15: a vote, all at once, left hand 6, right hand 8. Let them argue before the first press, which shows both rules. Then both numbers before each press. The two rules start the same and end at 14 and 128.' },
    { time: '46–49 min', phase: 'Countdown, finite and infinite', detail: 'Slide 16: speakers on, everyone counts with the film. The commentator talks about the engines instead of saying 4 and 3, so the class says them alone. Slide 17: copy both words.' },
    { time: '49–52 min', phase: 'Stop or go on?', detail: 'Slide 18: everyone stands. “3, 2, 1” and all arms at once. The traps are rounds 2, 3, 4 and 7.' },
    { time: '52–55 min', phase: 'To the Moon, and out', detail: 'Slide 19: read the first term and the rule aloud: they make everything that follows. A guess before each run. After 41 folds the paper is only a little over half way; how many more? One. Slide 20: thumbs for each line. Slide 21: the exit question on whiteboards or paper.' },
  ],
  answers: [
    { q: 'Slides 1 and 19: how many folds reach the Moon?', a: '42. The first term is 0.1 mm (one sheet of office paper) and the rule is multiply by 2. After 42 folds it is about 439 805 km; the Moon is about 384 400 km away. After 14 folds 1.6 m, after 27 folds 13 km (Everest is 8849 m), after 37 folds 13 744 km (the Earth is 12 742 km wide), after 41 folds 219 902 km. Nobody can really do it: the record for folding paper is 12 times.' },
    { q: 'Slide 3: layers', a: '1, 2, 4, 8, 16, 32. The number doubles: multiply by 2.' },
    { q: 'Slide 5: his rules', a: '4, 11, 18, 25, 32: add 7. 45, 37, 29, 21, 13: subtract 8. 3, 6, 12, 24, 48: multiply by 2.' },
    { q: 'Slide 7: what comes next?', a: '1: 26, 31, add 5. 2: −2, −6, subtract 4. 3: 48, 96, multiply by 2 (3 to 6 looks like add 3; the next step shows it is not). 4: 10, 5, divide by 2.' },
    { q: 'Slide 8: goat years', a: 'Add 12: 2039. Going back, subtract 12: 1979. The animal year begins at Tết, 6 February 2027, not on 1 January.' },
    { q: 'Slide 9: fill the gaps', a: '5, 13, 21, 29, 37, 45: add 8. 9, 16, 23, 30, 37, 44: add 7; going back, subtract 7.' },
    { q: 'Slide 10: the third term', a: 'B, 14: 20, 17, 14. 11 is the fourth term.' },
    { q: 'Slide 11: line by line', a: '4 × 3 − 2 = 12 − 2 = 10. 10 × 3 − 2 = 30 − 2 = 28. 28 × 3 − 2 = 84 − 2 = 82.' },
    { q: 'Slide 12: which first?', a: 'Add 3, then multiply by 2: 2, 10, 26. Multiply by 2, then add 3: 2, 7, 17.' },
    { q: 'Slide 13: make the sequence', a: '1: 9, 15, 21. 2: 50, 42, 34. 3: 5, 15, 45. 4: 3, 10, 24.' },
    { q: 'Slide 14: Bruno’s house', a: '3, 7, 11, 15. Five come and one goes, so add 4. Month 10 is nine jumps: 3 + 9 × 4 = 39.' },
    { q: 'Slide 15: 6 or 8?', a: 'Both. Add 2 gives 2, 4, 6, 8, 10, 12, 14. Multiply by 2 gives 2, 4, 8, 16, 32, 64, 128.' },
    { q: 'Slide 16: countdown', a: 'Subtract 1. It stops at 0, so it is finite.' },
    { q: 'Slide 18: stop or go on?', a: '1 infinite. 2 finite. 3 finite (12 months). 4 infinite: it goes on below 0. 5 finite. 6 infinite. 7 infinite: half of a number is never 0. 8 finite: the paper stops, although the numbers do not have to.' },
    { q: 'Slide 21: 3, 9, …', a: 'Add 6: 15. Multiply by 3: 27. Others are right too, for example multiply by 2 then add 3: 21, or multiply by 4 then subtract 3: 33.' },
  ],
  notes:
    'NOTEBOOK COUNT (slide 20): 3 written panels: sequence and term (4), term-to-term rule (6), finite and infinite (17). No drawing.\n\n' +
    'THE ANSWERS. Solid green is always the answer; a pale number with a green edge is working; a number the class was given stays black. Press a dashed green box to show it where it belongs; press it again to hide it. Every one is also a button on your phone. The clicker still only turns the page.\n\n' +
    'MISTAKES TO WATCH FOR. Three jumps for the third term (slide 10), ten jumps to month 10 (slide 14). Copying 12, 30 and 84 as terms (slide 11). Reading the rule from two terms with a gap between them (slide 9). Trusting the first two terms only: 3, 6 could be add 3 or multiply by 2 (slides 7 and 15).\n\n' +
    'THE WORKBOOK, section 9.1. This lesson prepares questions 1 to 11 and 16: the tenth term on slide 14, “Show your working” on slide 13, “Is either of them correct?” with row 3 of slide 7, several rules for one start on slides 15 and 21. Questions 12 to 15 (Challenge) are not prepared: going back with a rule of two steps, finding a rule of two steps, and choosing the terms between two numbers. Do one of each together, or leave them.\n\n' +
    'THE FILM on slide 16 is NASA’s own, of the last space shuttle launch, 8 July 2011, with its own commentary. The numbers on the screen come up when he says them.\n\n' +
    'WHERE IT SITS. The first lesson of Unit 9. Next: 9.2, the same rules in patterns of shapes. Going back with the opposite operation comes again in 9.4.\n\n' +
    'LANGUAGES: English, French and Hebrew (right to left); no Vietnamese. The widgets follow the EN / FR / HE switch; the still diagrams stay in English. In French and Hebrew the rule boxes also give the English words.',
}
