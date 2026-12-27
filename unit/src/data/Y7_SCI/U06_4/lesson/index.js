// Science 6.4's lesson: eleven screens, one thing to do on each, no two in a row alike
// (tasks/Scenes.jsx plays them). From the classroom deck U06_4 with the copying, the drawings, the
// goals and the standing game taken out; `of` is what a screen is worth. The deck goes Push, Erupt,
// Shake; here the order is Erupt, Shake, Push, so that the question of screen 1 is answered last.
import { Cover } from './Cover.jsx'
import { Where } from './Where.jsx'
import { How } from './How.jsx'
import { Under } from './Under.jsx'
import { Name } from './Name.jsx'
import { Signs } from './Signs.jsx'
import { Only } from './Only.jsx'
import { Jump } from './Jump.jsx'
import { Felt } from './Felt.jsx'
import { Towel } from './Towel.jsx'
import { Everest } from './Everest.jsx'

export const scenes = {
  title: ['Changes in the Earth', 'Les changements de la Terre', 'שינויים בכדור הארץ'],
  found: ['The top of Everest was once under the sea.', 'Le sommet de l’Everest était autrefois sous la mer.', 'פסגת האוורסט הייתה פעם מתחת לים.'],
  list: [
    { id: 'cover', C: Cover, of: 0, name: ['The top of the world', 'Le toit du monde', 'פסגת העולם'] },
    { id: 'where', C: Where, of: 3, name: ['Where does it happen?', 'Où cela se passe-t-il ?', 'איפה זה קורה?'] },
    { id: 'how', C: How, of: 3, name: ['How did they move?', 'Comment ont‑elles bougé ?', 'איך הם זזו?'] },
    { id: 'under', C: Under, of: 2, name: ['Which one goes down?', 'Laquelle descend ?', 'איזה לוח יורד?'] },
    { id: 'name', C: Name, of: 2, name: ['Magma or lava?', 'Magma ou lave ?', 'מגמה או לבה?'] },
    { id: 'signs', C: Signs, of: 3, name: ['Three signs', 'Trois panneaux', 'שלושה שלטים'] },
    { id: 'only', C: Only, of: 3, name: ['Only the volcano', 'Seulement le volcan', 'רק הר הגעש'] },
    { id: 'jump', C: Jump, of: 2, name: ['How far will it jump?', 'De combien va-t-elle sauter ?', 'כמה רחוק זה יקפוץ?'] },
    { id: 'felt', C: Felt, of: 2, name: ['The small one', 'Le petit', 'הקטנה'] },
    { id: 'towel', C: Towel, of: 0, name: ['A towel and a coin', 'Une serviette et une pièce', 'מגבת ומטבע'] },
    { id: 'everest', C: Everest, of: 4, name: ['Everest', 'L’Everest', 'האוורסט'] },
  ],
}
