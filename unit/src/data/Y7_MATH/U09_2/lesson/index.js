// Maths 9.2's lesson: ten screens, one thing to do on each, no two in a row alike (tasks/Scenes.jsx plays
// them). From the classroom deck U09_2 with the copying, the goals, the whiteboard questions and the
// standing game taken out; `of` is what a screen is worth. "Is it double?" is on the river and in the quiz.
import { Cover } from './Cover.jsx'
import { Pens } from './Pens.jsx'
import { New } from './New.jsx'
import { Pool } from './Pool.jsx'
import { Read } from './Read.jsx'
import { Sat } from './Sat.jsx'
import { Jumps } from './Jumps.jsx'
import { Far } from './Far.jsx'
import { Correct } from './Correct.jsx'
import { Tables } from './Tables.jsx'

export const scenes = {
  title: ['Sequences of Patterns', 'Suites de motifs', 'סדרות של דגמים'],
  found: ['See what is new. That is the rule, and it takes you to pattern 10.', 'Regarde ce qui est nouveau. C’est la règle, et elle mène au motif 10.', 'הסתכלו מה חדש. זה הכלל, והוא מביא אתכם לדגם 10.'],
  list: [
    { id: 'cover', C: Cover, of: 0, name: ['10 tables', '10 tables', '10 שולחנות'] },
    { id: 'pens', C: Pens, of: 2, name: ['How many new pens?', 'Combien de nouveaux stylos ?', 'כמה עטים חדשים?'] },
    { id: 'new', C: New, of: 2, name: ['What is new?', 'Quoi de nouveau ?', 'מה חדש?'] },
    { id: 'pool', C: Pool, of: 2, name: ['Bruno’s pool', 'La piscine de Bruno', 'הבריכה של ברונו'] },
    { id: 'read', C: Read, of: 3, name: ['Read the question', 'Lis la question', 'קוראים את השאלה'] },
    { id: 'sat', C: Sat, of: 2, name: ['Bruno sat on it', 'Bruno est assis dessus', 'ברונו התיישב על זה'] },
    { id: 'jumps', C: Jumps, of: 2, name: ['How many jumps?', 'Combien de sauts ?', 'כמה קפיצות?'] },
    { id: 'far', C: Far, of: 4, name: ['Pattern 10', 'Le motif 10', 'דגם 10'] },
    { id: 'correct', C: Correct, of: 2, name: ['Is he correct?', 'A-t-il raison ?', 'האם הוא צודק?'] },
    { id: 'tables', C: Tables, of: 3, name: ['Push the tables together', 'Colle les tables', 'מצמידים את השולחנות'] },
  ],
}
