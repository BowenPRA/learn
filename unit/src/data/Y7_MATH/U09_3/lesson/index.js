// Maths 9.3's lesson: eleven screens, one thing to do on each (tasks/Scenes.jsx plays them). From the
// classroom deck U09_3, without the copying, the goals, the whiteboards, the storm and the standing
// game; Bruno's stairs are the unit's own. `of` is what a screen is worth.
import { Cover } from './Cover.jsx'
import { Line } from './Line.jsx'
import { Names } from './Names.jsx'
import { Meet } from './Meet.jsx'
import { Signs } from './Signs.jsx'
import { Put } from './Put.jsx'
import { Make } from './Make.jsx'
import { Race } from './Race.jsx'
import { Find } from './Find.jsx'
import { Stairs } from './Stairs.jsx'
import { Last } from './Last.jsx'

export const scenes = {
  title: ['Using the nth Term', 'Le n-ième terme', 'האיבר ה-n'],
  found: ['One rule takes you from any position number to its term.', 'Une règle mène de n’importe quel numéro de position à son terme.', 'כלל אחד מוביל מכל מספר מקום אל האיבר שלו.'],
  list: [
    { id: 'cover', C: Cover, of: 0, name: ['The vet', 'Chez le vétérinaire', 'אצל הווטרינר'] },
    { id: 'line', C: Line, of: 4, name: ['Every dog × 6', 'Chaque chien × 6', 'כל כלב כפול 6'] },
    { id: 'names', C: Names, of: 2, name: ['Position number or term?', 'Numéro de position ou terme ?', 'מספר מקום או איבר?'] },
    { id: 'meet', C: Meet, of: 2, name: ['The letter n', 'La lettre n', 'האות n'] },
    { id: 'signs', C: Signs, of: 4, name: ['From words to a rule', 'Des mots à la règle', 'ממילים לכלל'] },
    { id: 'put', C: Put, of: 3, name: ['Put it in', 'Mets-le dedans', 'שמים אותו בפנים'] },
    { id: 'make', C: Make, of: 4, name: ['The first four terms', 'Les quatre premiers termes', 'ארבעת האיברים הראשונים'] },
    { id: 'race', C: Race, of: 2, name: ['The race', 'La course', 'המרוץ'] },
    { id: 'find', C: Find, of: 3, name: ['Find the rule', 'Trouve la règle', 'מוצאים את הכלל'] },
    { id: 'stairs', C: Stairs, of: 3, name: ['Bruno’s stairs', 'L’escalier de Bruno', 'המדרגות של ברונו'] },
    { id: 'last', C: Last, of: 3, name: ['The last dog', 'Le dernier chien', 'הכלב האחרון'] },
  ],
}
