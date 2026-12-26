// "Drone Show" (Maths 9.3's activity, tasks/Scenes.jsx): four screens and a studio over the Hàn River in
// Đà Nẵng at night. Drones 1, 2, 3, … all do the same rule to their own number and fly to that height:
// the position goes in, the term comes out, and the rule is a line of light. Only taps, on a drone
// or on a rule: on a phone held sideways one height is about 17 pixels, too small to hit.
import { Fly } from './Fly.jsx'
import { Lines } from './Lines.jsx'
import { Splash } from './Splash.jsx'
import { Cross } from './Cross.jsx'
import { Studio } from './Studio.jsx'

const OWN = { by: 'PRA Learn', licence: 'made for this unit', from: 'learn.pra.edu.vn' }
const CREDITS = [
  { what: 'Mr Bowen’s own dogs, photo', by: 'Mr Bowen', licence: 'not openly licensed', from: 'used at his request' },
  { what: 'The city, the bridge and the drones', ...OWN },
  { what: 'The notes, a marimba', ...OWN, licence: 'made in the browser' },
]

export const show = {
  title: ['Drone Show', 'Spectacle de drones', 'מופע רחפנים'],
  found: ['One rule sends every drone to its place.', 'Une règle envoie chaque drone à sa place.', 'כלל אחד שולח כל רחפן למקום שלו.'],
  list: [
    { id: 'fly', C: Fly, of: 3, name: ['Fly to the ring', 'Vole jusqu’à l’anneau', 'טסים אל הטבעת'] },
    { id: 'lines', C: Lines, of: 6, name: ['Which rule?', 'Quelle règle ?', 'איזה כלל?'] },
    { id: 'splash', C: Splash, of: 2, name: ['Under the water', 'Sous l’eau', 'מתחת למים'] },
    { id: 'cross', C: Cross, of: 4, name: ['Two rules', 'Deux règles', 'שני כללים'] },
    { id: 'studio', C: Studio, of: 0, name: ['Your own show', 'Ton spectacle', 'המופע שלכם'], credits: CREDITS },
  ],
}
