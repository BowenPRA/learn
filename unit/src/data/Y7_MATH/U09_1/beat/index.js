// "Make the Beat" (Maths 9.1's activity, tasks/Scenes.jsx): five screens on a drum machine. Musicians
// call it a sequencer, because it plays a sequence. Tap a rule's beats, mend a rhythm, copy three
// tunes, find where two rules meet, then a studio to play with.
import deckCredits from '../../../../../../classroom/content/y7-math/U09_1/images/CREDITS.json'
import { Play } from './Play.jsx'
import { Mend } from './Mend.jsx'
import { Tune } from './Tune.jsx'
import { Pair } from './Pair.jsx'
import { Studio } from './Studio.jsx'

// The deck's pictures and film the unit uses, from the deck's own list of who made them.
const WHAT = { 'moon.jpg': 'The full Moon, photo', 'goat.jpg': 'A goat, photo', 'everest.jpg': 'Mount Everest, photo', 'earth.jpg': 'The Earth, photo', 'rocket.mp4': 'Atlantis, the last space shuttle flight, film' }
const CREDITS = [
  { what: 'The drum, a floor tom', by: 'Clngre', licence: 'CC BY-SA 3.0' },
  { what: 'The other instruments', by: 'PRA Learn', licence: 'made in the browser', from: 'learn.pra.edu.vn' },
  ...deckCredits.filter((c) => WHAT[c.file]).map((c) => ({ what: WHAT[c.file], by: c.artist, licence: c.license, from: c.descUrl.includes('commons.wikimedia') ? undefined : new URL(c.descUrl).hostname })),
]

export const beat = {
  title: ['Make the Beat', 'Crée le rythme', 'יוצרים קצב'],
  found: ['A drum machine is called a sequencer: it plays sequences.', 'Une boîte à rythmes s’appelle un séquenceur : elle joue des suites.', 'למכונת תופים קוראים סקוונסר: היא מנגנת סדרות.'],
  list: [
    { id: 'play', C: Play, of: 2, name: ['The drum and the clap', 'Le tambour et le clap', 'התוף ומחיאת הכף'] },
    { id: 'mend', C: Mend, of: 4, name: ['One wrong beat', 'Un temps faux', 'פעימה אחת לא נכונה'] },
    { id: 'tune', C: Tune, of: 3, name: ['Copy the tune', 'Copie l’air', 'העתיקו את המנגינה'] },
    { id: 'pair', C: Pair, of: 2, name: ['Both at once', 'Les deux ensemble', 'שניהם ביחד'] },
    { id: 'studio', C: Studio, of: 0, name: ['Your studio', 'Ton studio', 'האולפן שלכם'], credits: CREDITS },
  ],
}
