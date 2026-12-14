// content/games/G08_y7-slideshow/slides.js
// One slide, `bare`: classroom/main.jsx gives the slideshow the whole window without the
// deck's bars; it carries its own controls and Exit.
import { Slideshow } from './show.jsx'

export const slides = [
  {
    layout: 'game',
    bare: true,
    title: 'Year 7 Quarter 2 slideshow',
    widget: Slideshow,
  },
]
