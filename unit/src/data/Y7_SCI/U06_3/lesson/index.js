// Science 6.3's lesson: twelve screens, one thing to do on each, no two in a row alike
// (tasks/Scenes.jsx plays them). From the classroom deck U06_3 with the copying, the goals, the
// book's questions and the standing game taken out; `of` is what a screen is worth.
import { Cover } from './Cover.jsx'
import { Hole } from './Hole.jsx'
import { Journey } from './Journey.jsx'
import { Layers } from './Layers.jsx'
import { Fit } from './Fit.jsx'
import { Swimmer } from './Swimmer.jsx'
import { Order } from './Order.jsx'
import { Wegener } from './Wegener.jsx'
import { Lake } from './Lake.jsx'
import { Foam } from './Foam.jsx'
import { Plates } from './Plates.jsx'
import { Slow } from './Slow.jsx'

export const scenes = {
  title: ['Structure of the Earth', 'La structure de la Terre', 'המבנה של כדור הארץ'],
  found: ['The ground under your feet is moving.', 'Le sol sous tes pieds bouge.', 'האדמה שמתחת לרגליים שלכם זזה.'],
  list: [
    { id: 'cover', C: Cover, of: 0, name: ['Cut the Earth in half', 'Coupe la Terre en deux', 'חתכו את כדור הארץ'] },
    { id: 'hole', C: Hole, of: 1, name: ['The deepest hole', 'Le trou le plus profond', 'הבור העמוק ביותר'] },
    { id: 'journey', C: Journey, of: 4, name: ['Down to the centre', 'Jusqu’au centre', 'עד המרכז'] },
    { id: 'layers', C: Layers, of: 4, name: ['Which layer?', 'Quelle couche ?', 'איזו שכבה?'] },
    { id: 'fit', C: Fit, of: 3, name: ['Do they fit?', 'S’emboîtent-ils ?', 'האם הן מתאימות?'] },
    { id: 'swimmer', C: Swimmer, of: 1, name: ['The swimmer', 'Le nageur', 'השחיין'] },
    { id: 'order', C: Order, of: 2, name: ['Four maps', 'Quatre cartes', 'ארבע מפות'] },
    { id: 'wegener', C: Wegener, of: 2, name: ['Alfred Wegener', 'Alfred Wegener', 'אלפרד וגנר'] },
    { id: 'lake', C: Lake, of: 2, name: ['A lake of molten rock', 'Un lac de roche en fusion', 'אגם של סלע מותך'] },
    { id: 'foam', C: Foam, of: 2, name: ['Foam on hot water', 'De la mousse sur l’eau chaude', 'קלקר על מים חמים'] },
    { id: 'plates', C: Plates, of: 2, name: ['Which plate are we on?', 'Sur quelle plaque sommes-nous ?', 'על איזה לוח אנחנו?'] },
    { id: 'slow', C: Slow, of: 2, name: ['4 cm a year', '4 cm par an', '4 ס"מ בשנה'] },
  ],
}
