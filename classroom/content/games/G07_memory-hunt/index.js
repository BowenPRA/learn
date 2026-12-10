// content/games/G07_memory-hunt/index.js
// Memory Photo Safari (called the Quarter 2 Memory Hunt until 10 December 2026): a
// scavenger hunt for families round campus, built 7 December 2026 for the Quarter 2
// Showcase (Monday 14 December, 3:30–4:15 PM). Anyone with the link sees every memory
// at learn.pra.edu.vn/memories (gallery.jsx). One
// `bare` slide: the lobby TV (board.jsx), with Edit memories and the signs to
// print. The families' phones open /classroom/#/hunt (phone.jsx), no sign-in.
import { slides } from './slides.js'
import { plan } from './plan.js'

export default {
  meta: {
    course: 'games',
    unit: 'G7',
    id: 'G07',
    title: 'Memory Photo Safari',
    objective: 'QR signs hidden round campus, each one a memory from this quarter. Families scan the start QR, follow the clues and scan each sign to collect its memory: 100 points a memory, 50 more for a short bonus question. A live leaderboard on the TV.',
    order: 7,
    // The TV is in English; the phones carry their own Vietnamese lines.
    vietnamese: false,
  },
  slides,
  plan,
}
