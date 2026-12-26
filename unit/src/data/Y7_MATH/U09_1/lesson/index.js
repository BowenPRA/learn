// Maths 9.1's lesson: twelve screens, one thing to do on each, no two in a row alike
// (tasks/Scenes.jsx plays them). From the classroom deck U09_1 with the copying, the goals, the
// whiteboard questions and the standing game taken out; `of` is what a screen is worth.
import { Cover } from './Cover.jsx'
import { Fold } from './Fold.jsx'
import { Terms } from './Terms.jsx'
import { River } from './River.jsx'
import { Goat } from './Goat.jsx'
import { Road } from './Road.jsx'
import { Both } from './Both.jsx'
import { Works } from './Works.jsx'
import { Then } from './Then.jsx'
import { Count } from './Count.jsx'
import { Ends } from './Ends.jsx'
import { Moon } from './Moon.jsx'

export const scenes = {
  title: ['Generating Sequences', 'Générer des suites', 'יוצרים סדרות'],
  found: ['One number and one rule make the whole sequence.', 'Un nombre et une règle font toute la suite.', 'מספר אחד וכלל אחד יוצרים את כל הסדרה.'],
  list: [
    { id: 'cover', C: Cover, of: 0, name: ['A sheet of paper', 'Une feuille de papier', 'דף נייר'] },
    { id: 'fold', C: Fold, of: 3, name: ['Fold it', 'Plie la feuille', 'מקפלים'] },
    { id: 'terms', C: Terms, of: 3, name: ['Tap the 4th term', 'Touche le 4e terme', 'לחצו על איבר 4'] },
    { id: 'river', C: River, of: 3, name: ['Cross the river', 'Traverse la rivière', 'חוצים את הנהר'] },
    { id: 'goat', C: Goat, of: 2, name: ['Years of the Goat', 'Les années de la Chèvre', 'שנות העז'] },
    { id: 'road', C: Road, of: 4, name: ['The road to Huế', 'La route de Huế', 'הדרך להואה'] },
    { id: 'both', C: Both, of: 2, name: ['12 or 16?', '12 ou 16 ?', '12 או 16?'] },
    { id: 'works', C: Works, of: 4, name: ['The number machine', 'La machine à nombres', 'מכונת המספרים'] },
    { id: 'then', C: Then, of: 3, name: ['The word “then”', 'Le mot « puis »', 'המילה "ואז"'] },
    { id: 'count', C: Count, of: 2, name: ['Countdown', 'Le compte à rebours', 'ספירה לאחור'] },
    { id: 'ends', C: Ends, of: 5, name: ['Does it stop?', 'S’arrête-t-elle ?', 'האם היא נעצרת?'] },
    { id: 'moon', C: Moon, of: 2, name: ['To the Moon', 'Jusqu’à la Lune', 'עד הירח'] },
  ],
}
