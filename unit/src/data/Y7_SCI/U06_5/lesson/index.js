// Science 6.5's lesson: eleven screens, one thing to do on each, no two in a row alike
// (tasks/Scenes.jsx plays them). From the classroom deck U06_5 with the copying, the goals, the films,
// the book's questions and the standing game taken out; `of` is what a screen is worth.
import { Cover } from './Cover.jsx'
import { Wall } from './Wall.jsx'
import { Hand } from './Hand.jsx'
import { Near } from './Near.jsx'
import { Dark } from './Dark.jsx'
import { Stand } from './Stand.jsx'
import { Glasses } from './Glasses.jsx'
import { Red } from './Red.jsx'
import { Bite } from './Bite.jsx'
import { Months } from './Months.jsx'
import { Circle } from './Circle.jsx'

export const scenes = {
  title: ['Solar and Lunar Eclipses', 'Éclipses de Soleil et de Lune', 'ליקויי חמה וליקויי ירח'],
  found: ['An eclipse is a shadow in a straight line.', 'Une éclipse, c’est une ombre en ligne droite.', 'ליקוי הוא צל בקו ישר.'],
  list: [
    { id: 'cover', C: Cover, of: 0, name: ['The black circle', 'Le rond noir', 'העיגול השחור'] },
    { id: 'wall', C: Wall, of: 2, name: ['Dark on the wall', 'Le noir sur le mur', 'חושך על הקיר'] },
    { id: 'hand', C: Hand, of: 0, name: ['One light, one hand', 'Une lampe, une main', 'אור אחד, יד אחת'] },
    { id: 'near', C: Near, of: 2, name: ['Hide the big one', 'Cache le grand', 'להסתיר את הגדול'] },
    { id: 'dark', C: Dark, of: 2, name: ['When does it go dark?', 'Quand fait-il nuit ?', 'מתי נהיה חושך?'] },
    { id: 'stand', C: Stand, of: 3, name: ['Three photos', 'Trois photos', 'שלוש תמונות'] },
    { id: 'glasses', C: Glasses, of: 2, name: ['Safe for the eyes', 'Bon pour les yeux', 'בטוח לעיניים'] },
    { id: 'red', C: Red, of: 3, name: ['Paint the Moon', 'Peins la Lune', 'לצבוע את הירח'] },
    { id: 'bite', C: Bite, of: 2, name: ['Which Moon?', 'Quelle Lune ?', 'איזה ירח?'] },
    { id: 'months', C: Months, of: 2, name: ['Hit!', 'Touché !', 'פגיעה!'] },
    { id: 'circle', C: Circle, of: 4, name: ['The black circle, again', 'Encore le rond noir', 'שוב העיגול השחור'] },
  ],
}
