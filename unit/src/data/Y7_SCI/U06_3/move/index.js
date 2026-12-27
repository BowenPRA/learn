// "Move the World" (Science 6.3's activity, tasks/Scenes.jsx): five screens on the real Earth. Drill
// to the mantle, put the southern lands back together, catch India, find out which cities move apart,
// and a time machine to play with.
import deckCredits from '../../../../../../classroom/content/y7-science/U06_3/images/CREDITS.json'
import { Drill } from './Drill.jsx'
import { Puzzle } from './Puzzle.jsx'
import { India } from './India.jsx'
import { Cities } from './Cities.jsx'
import { Machine } from './Machine.jsx'

// The deck's photos, maps and films the unit uses, from the deck's own list of who made them.
const WHAT = {
  'earth-asia.jpg': 'The Earth over Asia, photo', 'earth.jpg': 'The land on every map, satellite pictures', '../world.js (movement)': 'How the land moved', '../world.js (plate edges)': 'The edges of the plates',
  'kola.jpg': 'The lid of the deepest hole, photo', 'ganh-da-dia.jpg': 'Gành Đá Đĩa, photo', 'mantle-rock.jpg': 'Rock from the mantle, photo', 'molten-iron.jpg': 'Molten iron, photo', 'iron-meteorite.jpg': 'Iron meteorite, photo',
  'mesosaurus.jpg': 'Mesosaurus, photo', 'wegener-1912.jpg': 'Alfred Wegener in Greenland, photo', 'lava-lake.jpg': 'Lake of molten rock, photo', 'lava-river.jpg': 'River of molten rock, photo', 'iceland-crack.jpg': 'Crack in Iceland, photo',
}
const CREDITS = [
  ...deckCredits.filter((c) => WHAT[c.name]).map((c) => ({ what: WHAT[c.name], by: c.artist, licence: c.license, from: c.descUrl.includes('commons.wikimedia') ? undefined : new URL(c.descUrl).hostname })),
  { what: 'Lake of molten rock, film', by: 'Chris Rowan', licence: 'shown from YouTube', from: 'youtube.com' },
]

export const move = {
  title: ['Move the World', 'Fais bouger le monde', 'מזיזים את העולם'],
  found: ['The land has never stopped moving.', 'Les terres n’ont jamais cessé de bouger.', 'היבשה אף פעם לא הפסיקה לזוז.'],
  list: [
    { id: 'drill', C: Drill, of: 1, name: ['Reach the mantle', 'Atteins le manteau', 'הגיעו למעטפת'] },
    { id: 'puzzle', C: Puzzle, of: 4, name: ['Put the land back', 'Remets les terres en place', 'החזירו את היבשה'] },
    { id: 'india', C: India, of: 2, name: ['Catch India', 'Attrape l’Inde', 'תפסו את הודו'] },
    { id: 'cities', C: Cities, of: 3, name: ['Closer or further?', 'Plus près ou plus loin ?', 'קרוב יותר או רחוק יותר?'] },
    { id: 'machine', C: Machine, of: 0, name: ['Time machine', 'La machine à temps', 'מכונת הזמן'], credits: CREDITS },
  ],
}
