// content/games/G08_y7-slideshow/index.js
// The Year 7 Quarter 2 slideshow: this quarter's Year 7 photos on the classroom TV, looping,
// with a welcome card for the families. Built 14 December 2026 for the Quarter 2 Showcase.
// One `bare` slide (show.jsx). Staff only, like every classroom game: the photos are
// children's and are not signed off for public use (show.js says where they are).
import { slides } from './slides.js'
import { plan } from './plan.js'

export default {
  meta: {
    course: 'games',
    unit: 'G8',
    id: 'G08',
    title: 'Year 7 Quarter 2 slideshow',
    objective: 'This quarter’s Year 7 photos on the TV for the families: a welcome card, then each part of the quarter with its photos, crossfading round and round.',
    order: 8,
    vietnamese: false,
  },
  slides,
  plan,
}
