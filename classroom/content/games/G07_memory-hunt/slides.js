// content/games/G07_memory-hunt/slides.js
// One slide, `bare`: classroom/main.jsx gives the TV screen the whole window
// without the deck's bars. The families' phones open their own page
// (phone.jsx, #/hunt), not the deck's phone remote.
import { HuntBoard } from './board.jsx'

export const slides = [
  {
    layout: 'game',
    bare: true,
    title: 'Quarter 2 Memory Hunt',
    widget: HuntBoard,
  },
]
