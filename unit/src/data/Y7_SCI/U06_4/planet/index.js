// "Build a Planet" (Science 6.4's activity, tasks/Scenes.jsx): a block of land between two plates and
// three buttons, Together, Apart and Past. Make what a card shows, choose the plates, put a shell on a
// mountain, read a map of five plates, then a planet of one's own.
import deckCredits from '../../../../../../classroom/content/y7-science/U06_4/images/CREDITS.json'
import iceland from '../../../../../../classroom/content/y7-science/U06_3/images/CREDITS.json'
import { First } from './First.jsx'
import { Plates } from './Plates.jsx'
import { Shell } from './Shell.jsx'
import { PlateMap } from './Map.jsx'
import { Studio } from './Studio.jsx'

// The photos and numbers of the whole unit, from the decks' own lists of who made them.
const WHAT = {
  'everest.jpg': 'Mount Everest, photo', 'folds.jpg': 'Folded rock in England, photo', 'krakatau.jpg': 'Anak Krakatau, photo', 'kilimanjaro.jpg': 'Kilimanjaro, photo', 'bien-ho.jpg': 'Biển Hồ, photo', 'road.jpg': 'The broken road, photo', 'iceland-crack.jpg': 'Crack in Iceland, photo',
  '../quakes.js (earthquakes)': 'The earthquakes on the map', '../quakes.js (volcanoes)': 'The volcanoes on the map', 'earth.jpg': 'The land on the maps, satellite pictures', '../world.js (plate edges)': 'The edges of the plates',
}
const CREDITS = [...deckCredits, ...iceland].filter((c) => WHAT[c.name]).map((c) => ({ what: WHAT[c.name], by: c.artist, licence: c.license, from: c.descUrl.includes('commons.wikimedia') ? undefined : new URL(c.descUrl).hostname }))

export const planet = {
  title: ['Build a Planet', 'Construis une planète', 'בונים כוכב לכת'],
  found: ['Three ways to move, and a whole planet changes.', 'Trois façons de bouger, et toute une planète change.', 'שלוש דרכים לזוז, וכוכב לכת שלם משתנה.'],
  list: [
    { id: 'first', C: First, of: 3, name: ['The first planet', 'La première planète', 'כוכב הלכת הראשון'] },
    { id: 'plates', C: Plates, of: 2, name: ['Choose the plates', 'Choisis les plaques', 'בחרו את הלוחות'] },
    { id: 'shell', C: Shell, of: 3, name: ['The shell', 'Le coquillage', 'הצדף'] },
    { id: 'map', C: PlateMap, of: 5, name: ['The map', 'La carte', 'המפה'] },
    { id: 'studio', C: Studio, of: 0, name: ['Your planet', 'Ta planète', 'כוכב הלכת שלכם'], credits: CREDITS },
  ],
}
