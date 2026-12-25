// SCREEN 1. The classroom deck's title: the drummer, and the real sound wave of one drum hit.
// Tap the wave to hear it. Then a first guess: what went from the drum to your ear? Screen 6
// comes back to it.
import { DRUM_HIT } from '../../../../../../classroom/content/y7-science/U06_1/drumwave.js'
import drummer from '../../../../../../classroom/content/y7-science/U06_1/images/drummer.jpg'
import drumHit from '../media/drumhit.mp3'
import CoverScene from '../../../../components/scenes/CoverScene.jsx'
import { GUESSES } from './guesses.js'

const PHOTO = { src: drummer, size: { w: 1920, h: 1278 }, keep: [0.55, 0.42], alt: ['A drummer about to hit a big drum', 'Un joueur de tambour va frapper un grand tambour', 'מתופף עומד להכות בתוף גדול'] }
const SOUND = { url: drumHit, trace: DRUM_HIT, ms: 1100 }
const WORDS = {
  eyebrow: ['Year 7 Science · 6.1', 'Sciences 7e année · 6.1', 'מדעים · Year 7 · 6.1'],
  title: ['Sound Waves', 'Les ondes sonores', 'גלי קול'],
  play: ['Tap to hear one drum hit', 'Touche pour écouter un coup', 'לחצו כדי לשמוע מכת תוף'],
  heard: ['One drum hit: its real sound wave', 'Un coup de tambour : sa vraie onde', 'מכת תוף אחת: הגל האמיתי שלה'],
  question: ['The drum is far away. What travelled from the drum to your ear?', 'Le tambour est loin. Qu’est-ce qui a voyagé du tambour à ton oreille ?', 'התוף רחוק. מה עבר מהתוף עד האוזן שלכם?'],
  check: ['That is your first guess. You will check it on screen 6.', 'C’est ta première idée. Tu la vérifieras à l’écran 6.', 'זה הניחוש הראשון שלכם. תבדקו אותו במסך 6.'],
}

export const Cover = ({ lang, onDone }) => <CoverScene lang={lang} onDone={onDone} photo={PHOTO} words={WORDS} sound={SOUND} guesses={GUESSES} />
