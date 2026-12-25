// SCREEN 1. The classroom deck's title: Sơn Đoòng cave, and the real sound wave of one short
// flute note played in a cave. The note is the fat part; the rest is the cave.
import { NOTE } from '../../../../../../classroom/content/y7-science/U06_2/levels.js'
import cave from '../../../../../../classroom/content/y7-science/U06_2/images/cave.jpg'
import caveNote from '../../../../../../classroom/content/y7-science/U06_2/images/cave-note.mp3'
import CoverScene from '../../../../components/scenes/CoverScene.jsx'
import { GUESSES } from './guesses.js'

const PHOTO = { src: cave, size: { w: 1700, h: 1133 }, keep: [0.5, 0.4], alt: ['Inside Sơn Đoòng, a very big cave in Vietnam', 'Dans Sơn Đoòng, une très grande grotte du Vietnam', 'בתוך סון דונג, מערה ענקית בווייטנאם'] }
const SOUND = { url: caveNote, trace: NOTE, ms: 3150 }
const WORDS = {
  eyebrow: ['Year 7 Science · 6.2', 'Sciences 7e année · 6.2', 'מדעים · Year 7 · 6.2'],
  title: ['Reflections of Sound', 'Les réflexions du son', 'החזרות של קול'],
  play: ['Tap: one short note on a flute, in a cave', 'Touche : une note de flûte, dans une grotte', 'לחצו: צליל קצר אחד של חליל, במערה'],
  heard: ['One flute note: its real sound wave', 'Une note de flûte : sa vraie onde', 'צליל אחד של חליל: הגל האמיתי שלו'],
  question: ['The note was very short. Why did the sound go on?', 'La note était très courte. Pourquoi le son a-t-il continué ?', 'הצליל היה קצר מאוד. למה הקול המשיך?'],
  check: ['That is your first guess. You will check it on screen 4.', 'C’est ta première idée. Tu la vérifieras à l’écran 4.', 'זה הניחוש הראשון שלכם. תבדקו אותו במסך 4.'],
}

export const Cave = ({ lang, onDone }) => <CoverScene lang={lang} onDone={onDone} photo={PHOTO} words={WORDS} sound={SOUND} guesses={GUESSES} />
