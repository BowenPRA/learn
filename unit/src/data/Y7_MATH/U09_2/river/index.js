// "Light the River" (Maths 9.2's activity, tasks/Scenes.jsx): five screens of paper lanterns on the river in Hội An on the
// night of the full moon. The maths is the control: what is added each time is the rule. Put the new
// lanterns in, find the wrong one, send the boat with the right number, make a pattern, then a studio.
import { Put } from './Put.jsx'
import { Wrong } from './Wrong.jsx'
import { Boat } from './Boat.jsx'
import { Own } from './Own.jsx'
import { Studio } from './Studio.jsx'

export const river = {
  title: ['Light the River', 'Illumine la rivière', 'מאירים את הנהר'],
  found: ['What you add each time is the rule. The rule lights the whole river.', 'Ce que tu ajoutes à chaque fois, c’est la règle. Elle illumine toute la rivière.', 'מה שמוסיפים בכל פעם הוא הכלל. הכלל מאיר את כל הנהר.'],
  list: [
    { id: 'put', C: Put, of: 2, name: ['Put them on the water', 'Mets-les sur l’eau', 'שמים אותן על המים'] },
    { id: 'wrong', C: Wrong, of: 4, name: ['The wrong lantern', 'La mauvaise lanterne', 'העששית הלא נכונה'] },
    { id: 'boat', C: Boat, of: 3, name: ['The boat', 'Le bateau', 'הסירה'] },
    { id: 'own', C: Own, of: 2, name: ['Your own pattern', 'Ton propre motif', 'דגם משלכם'] },
    { id: 'studio', C: Studio, of: 0, name: ['Your river', 'Ta rivière', 'הנהר שלכם'] },
  ],
}
