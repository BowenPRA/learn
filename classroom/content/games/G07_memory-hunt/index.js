// content/games/G07_memory-hunt/index.js
// Memory Hunt: a scavenger hunt for families round campus, built 7 December
// 2026 for the Quarter 2 Showcase (Monday 14 December, 3:30–4:15 PM). One
// `bare` slide: the lobby TV (board.jsx), with Edit memories and the signs to
// print. The families' phones open /classroom/#/hunt (phone.jsx), no sign-in.
import { slides } from './slides.js'
import { plan } from './plan.js'

export default {
  meta: {
    course: 'games',
    unit: 'G7',
    id: 'G07',
    title: 'Memory Hunt',
    objective: 'QR codes round campus, each one a memory from this year. Families scan the start QR, follow the clues, scan each memory to open its photos and story, and do a family challenge on the spot. A live leaderboard on the TV.',
    order: 7,
    // The TV is in English; the phones carry their own Vietnamese lines.
    vietnamese: false,
  },
  slides,
  plan,
}
