// "Who Goes Dark?" (Science 6.5's activity, tasks/Scenes.jsx): five screens on a toy Earth.
import { Hens } from './Hens.jsx'
import { Howl } from './Howl.jsx'
import { Evening } from './Evening.jsx'
import { Year } from './Year.jsx'
import { Studio } from './Studio.jsx'
import { CREDITS } from '../credits.js'

export const dark65 = {
  title: ['Who Goes Dark?', 'Qui sera dans le noir ?', 'למי יהיה חושך?'],
  found: ['The light tells you: one straight line.', 'La lumière te le dit : une ligne droite.', 'האור מספר לכם: קו ישר אחד.'],
  list: [
    { id: 'hens', C: Hens, of: 3, name: ['The noisy hens', 'Les poules bruyantes', 'התרנגולות הרועשות'] },
    { id: 'howl', C: Howl, of: 3, name: ['Bruno’s red Moon', 'La Lune rouge de Bruno', 'הירח האדום של ברונו'] },
    { id: 'evening', C: Evening, of: 2, name: ['Bruno’s evening', 'Le soir de Bruno', 'הערב של ברונו'] },
    { id: 'year', C: Year, of: 2, name: ['An eclipse every month', 'Une éclipse chaque mois', 'ליקוי בכל חודש'] },
    { id: 'studio', C: Studio, of: 0, name: ['Your eclipse', 'Ton éclipse', 'הליקוי שלכם'], credits: CREDITS },
  ],
}
