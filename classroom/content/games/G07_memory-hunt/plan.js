// content/games/G07_memory-hunt/plan.js
// How to run the Memory Photo Safari at a family event, rendered by src/pages/Plan.jsx.
export const plan = {
  duration: 'The 45 minutes of the showcase, alongside the classroom showcases: few families will find all twenty memories, and the leaderboard shows who found the most',
  objective:
    'Parents and their child walk round Palm River on one phone, read the clues and find the QR signs. Scanning a sign collects that memory: '
    + 'photos of the day from the Palm River Post and a short story. Points come from finding memories; each memory has a short bonus question for extra points.',
  materials: [
    'The signs, printed from the TV screen (Print the signs): the start poster, the small memory signs (eight to a page) and the list of where each goes',
    'A laptop on the lobby TV, signed in to PRA Learn as staff (the Office login works), with the hunt open in full screen (press F)',
    'Internet on the laptop and on the phones (Wi-Fi or mobile data)',
  ],
  vocab: [
    { term: 'Memory book', def: 'a family\'s page on the phone: a photo for every memory found, a clue for every memory still to find.' },
    { term: 'Points', def: '100 for each memory found (scanned), and 50 more for the bonus question under it if the answer is right.' },
  ],
  timeline: [
    { time: 'Before', phase: 'Open it once', detail: 'Open the hunt (Classroom games, Memory Photo Safari) on an office login (only office logins can change it). The first open saves the twenty memories and their codes, so the phones can find them.' },
    { time: 'Before', phase: 'The memories', detail: 'Press Edit memories. Each memory has a title, a tag and a date, where its sign goes (staff only), the clue families see until they find it, a two-line story, photos from the Palm River Post, a bonus question and links. Check where each sign goes, and switch off any memory you will not hide. Save: the phones read it at once.' },
    { time: 'Before', phase: 'The signs', detail: 'Print the signs from learn.pra.edu.vn, not a copy on a laptop: each QR points at the site it was printed from (A4, 100%, no margins). Cut the memory sheets on the dashed lines. Hide each sign where the staff list says (the number in the middle of its QR is its #), at a child\'s eye level; the river sign on the gate, never at the water\'s edge. Scan two or three with a phone to check them.' },
    { time: 'Before', phase: 'Try it', detail: 'Join on your own phone and find a memory: the TV shows you on the board. Then press New hunt so every phone starts again empty (the signs keep working).' },
    { time: 'Showcase', phase: 'Join', detail: 'The start poster at the gate and the QR on the TV. A family types a team name and picks an animal: no login. Their book shows a clue for every memory.' },
    { time: 'Showcase', phase: 'Hunt', detail: 'Families follow the clues and scan the signs (the phone\'s camera or the Scan button in the book). Each memory found: 100 points; its bonus question: 50 more. The TV shows each find as it happens.' },
    { time: 'End', phase: 'The leaderboard', detail: 'The TV ranks the families by points: who found the most memories. A family that finds every one gets a trophy on its phone and on the board. There is no prize.' },
  ],
  answers: [
    { q: 'A phone lost its book', a: 'The book is kept in that phone\'s browser. Opening a QR in a different app (Zalo\'s scanner, say) opens a different browser with an empty book. Scan with the phone\'s own camera, or the Scan button in the book, and go back to the first tab.' },
    { q: 'A phone will not scan', a: 'Scan a memory in the book has a box for a sign\'s six-letter code. The signs do not show it: read it out from the staff list (Code column), found by the number in the middle of the QR.' },
    { q: 'A rude team name', a: 'The phone refuses rude names in English and Vietnamese. On the TV, point at a row and press × to take a name off the board.' },
    { q: 'What the phones can see', a: 'Before a family finds a memory, its phone holds only the clue. The title, photos, story and bonus question arrive when the code is scanned. The photos are the Palm River Post\'s, already public; where the signs go never leaves the TV.' },
  ],
}
