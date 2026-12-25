// Science 6.1's lesson: twelve screens, one thing to do on each, no two in a row alike
// (tasks/Scenes.jsx plays them). From the classroom deck U06_1 with the copying, the goals and
// the class games taken out; `of` is what a screen is worth.
import { Cover } from './Cover.jsx'
import { Movers } from './Movers.jsx'
import { Same } from './Same.jsx'
import { Flag } from './Flag.jsx'
import { BeTheDot } from './BeTheDot.jsx'
import { Crowd } from './Crowd.jsx'
import { Storm } from './Storm.jsx'
import { Strum } from './Strum.jsx'
import { Shape } from './Shape.jsx'
import { Desk } from './Desk.jsx'
import { Vacuum } from './Vacuum.jsx'
import { Boom } from './Boom.jsx'

export const scenes = {
  title: ['Sound Waves', 'Les ondes sonores', 'גלי קול'],
  found: ['Sound is a push that travels.', 'Le son est une poussée qui voyage.', 'קול הוא דחיפה שנעה.'],
  list: [
    { id: 'cover', C: Cover, of: 0, name: ['One drum hit', 'Un coup de tambour', 'מכת תוף אחת'] },
    { id: 'movers', C: Movers, of: 4, name: ['What moves?', 'Qu’est-ce qui bouge ?', 'מה זז?'] },
    { id: 'same', C: Same, of: 1, name: ['Vibrate', 'Vibrer', 'לרטוט'] },
    { id: 'flag', C: Flag, of: 1, name: ['The red dot', 'Le point rouge', 'הנקודה האדומה'] },
    { id: 'dot', C: BeTheDot, of: 1, name: ['Be the air', 'Sois l’air', 'היו האוויר'] },
    { id: 'crowd', C: Crowd, of: 2, name: ['Why “wave”?', 'Pourquoi « onde » ?', 'למה "גל"?'] },
    { id: 'storm', C: Storm, of: 2, name: ['How far is the storm?', 'À quelle distance est l’orage ?', 'כמה רחוקה הסערה?'] },
    { id: 'strum', C: Strum, of: 0, name: ['Pull the string', 'Tire la corde', 'משכו את המיתר'] },
    { id: 'shape', C: Shape, of: 2, name: ['Shape the wave', 'Dessine l’onde', 'עצבו את הגל'] },
    { id: 'desk', C: Desk, of: 1, name: ['Ear on the desk', 'L’oreille sur la table', 'אוזן על השולחן'] },
    { id: 'vacuum', C: Vacuum, of: 1, name: ['Take the air away', 'Enlève l’air', 'מוציאים את האוויר'] },
    { id: 'boom', C: Boom, of: 2, name: ['Boom?', 'Boum ?', 'בום?'] },
  ],
}
