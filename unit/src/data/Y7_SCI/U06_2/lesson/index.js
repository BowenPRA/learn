// Science 6.2's lesson: eleven screens, one thing to do on each, no two in a row alike
// (tasks/Scenes.jsx plays them). From the classroom deck U06_2 with the copying, the goals, the
// book's questions and the standing game taken out; `of` is what a screen is worth.
import { Cave } from './Cave.jsx'
import { Hunt, Trumpet } from './films.jsx'
import { Wall } from './Wall.jsx'
import { Echo } from './Echo.jsx'
import { Rooms } from './Rooms.jsx'
import { Build } from './Build.jsx'
import { Home } from './Home.jsx'
import { Cliff } from './Cliff.jsx'
import { Scan } from './Scan.jsx'
import { Record } from './Record.jsx'

export const scenes = {
  title: ['Reflections of Sound', 'Les réflexions du son', 'החזרות של קול'],
  found: ['An echo is a sound that comes back.', 'Un écho est un son qui revient.', 'הד הוא קול שחוזר.'],
  list: [
    { id: 'cave', C: Cave, of: 0, name: ['One note in a cave', 'Une note dans une grotte', 'צליל אחד במערה'] },
    { id: 'trumpet', C: Trumpet, of: 1, name: ['The trumpet and the canyon', 'La trompette et le canyon', 'החצוצרה והקניון'] },
    { id: 'wall', C: Wall, of: 1, name: ['A sound at a wall', 'Un son contre un mur', 'קול מול קיר'] },
    { id: 'echo', C: Echo, of: 2, name: ['Back to the cave', 'Retour à la grotte', 'חזרה למערה'] },
    { id: 'rooms', C: Rooms, of: 1, name: ['One pop, two rooms', 'Un ballon, deux salles', 'בלון אחד, שני חדרים'] },
    { id: 'build', C: Build, of: 1, name: ['Build an echo wall', 'Construis un mur à écho', 'בנו קיר להדים'] },
    { id: 'home', C: Home, of: 0, name: ['Clap at home', 'Tape dans tes mains', 'מחיאת כף בבית'] },
    { id: 'cliff', C: Cliff, of: 2, name: ['Where is the cliff?', 'Où est la falaise ?', 'איפה הצוק?'] },
    { id: 'hunt', C: Hunt, of: 1, name: ['The bat hunts', 'La chauve-souris chasse', 'העטלף צד'] },
    { id: 'scan', C: Scan, of: 1, name: ['A picture made of echoes', 'Une image faite d’échos', 'תמונה מהדים'] },
    { id: 'record', C: Record, of: 2, name: ['Stop the echo', 'Arrête l’écho', 'עצרו את ההד'] },
  ],
}
