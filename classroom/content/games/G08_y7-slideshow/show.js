// content/games/G08_y7-slideshow/show.js
// What the Year 7 slideshow plays and where its photos are.
//
// The photos are children's and are not signed off for public use, so they are not in
// this (public) repo. They are in the private bucket learn-slideshow
// (supabase/learn-slideshow.sql), folder y7-q2/, with show.json beside them:
//   { title, cover: [file, …], sections: [{ title, when, photos: [{ file, w, h }] }] }
// Staff open them through signed links; office logins upload them.

export const BUCKET = 'learn-slideshow'
export const FOLDER = 'y7-q2'
export const HIDDEN_KEY = `learn:slideshow:${FOLDER}:hidden`

// How long each card stays, in milliseconds, and the crossfade between them.
export const TIMES = { welcome: 15000, section: 5000, photo: 7000, fade: 1600 }

export const WELCOME = {
  eyebrow: 'Quarter 2 Showcase',
  title: 'Welcome, Year 7 families!',
  line: 'Thank you for coming. Here is our quarter: two science labs, a Halloween murder mystery, the river tides and more.',
  vn: 'Chào mừng quý phụ huynh Year 7! Cảm ơn quý vị đã đến. Đây là những gì các bạn học viên đã làm trong quý này.',
  fr: 'Bienvenue aux familles de Year 7 ! Merci d’être venus. Voici notre trimestre en photos.',
  from: 'Mr. Bowen and Year 7',
}

// The demo (no database): coloured stand-ins, so the cycle can be checked without photos.
export const DEMO_SHOW = {
  title: 'Year 7 · Quarter 2',
  sections: [
    { title: 'The Drop It lab', when: 'October', photos: [{ file: 'demo-1', w: 4, h: 3 }, { file: 'demo-2', w: 3, h: 4 }, { file: 'demo-3', w: 4, h: 3 }] },
    { title: 'The Halloween Murder Mystery', when: 'October', photos: [{ file: 'demo-4', w: 3, h: 4 }, { file: 'demo-5', w: 4, h: 3 }] },
    { title: 'The River Tide Lab', when: 'October', photos: [{ file: 'demo-6', w: 4, h: 3 }, { file: 'demo-7', w: 3, h: 4 }] },
  ],
}
