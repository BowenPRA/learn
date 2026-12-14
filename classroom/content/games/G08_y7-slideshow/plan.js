// content/games/G08_y7-slideshow/plan.js
// How to run the Year 7 slideshow at the showcase, rendered by src/pages/Plan.jsx.
export const plan = {
  duration: 'As long as the showcase: one round is about five minutes, then it starts again',
  objective:
    'Families coming into the Year 7 room see a welcome, then the quarter in photos: the Drop It lab, the Halloween murder mystery, '
    + 'the River Tide Lab, the class poster and more. It runs by itself.',
  materials: [
    'A laptop on the classroom TV, signed in to PRA Learn as staff, with the slideshow open (Classroom games, Year 7 Quarter 2 slideshow)',
    'Internet on the laptop: the photos load from PRA Learn when it opens',
  ],
  vocab: [],
  timeline: [
    { time: 'Before', phase: 'Open it', detail: 'Open the slideshow and press F for full screen. It starts on the welcome card and goes round by itself: 15 seconds of welcome, 5 for each part’s title, 7 for each photo.' },
    { time: 'Before', phase: 'Check the photos', detail: 'Press → to step through. If a child who should not be on screen is in a photo, press H (or Hide this photo): it is gone from the show on this laptop. Show hidden puts them all back.' },
    { time: 'Showcase', phase: 'Let it run', detail: 'Leave it. Move the mouse for the controls; Space pauses it while you talk about a photo.' },
  ],
  answers: [
    { q: 'Where the photos are', a: 'In PRA Learn’s private photo store, not on the public website: only staff signed in can open them. They are this quarter’s Year 7 photos from the photo library, with repeats and any photo with a readable name or screen left out.' },
    { q: 'It says the photos did not load', a: 'Check the internet and press Try again. The links last twelve hours; after that, reload the page.' },
  ],
}
