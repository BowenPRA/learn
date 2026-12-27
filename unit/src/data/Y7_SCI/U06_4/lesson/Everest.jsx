// SCREEN 11. The answer to screen 1, in four sentences. Every word the student taps moves the picture:
// the shell lies under the sea, the plates come together, the rock folds, and it is Everest. A wrong
// word moves it too, the wrong way. Then the first guess comes back.
import { useState } from 'react'
import everest from '../../../../../../classroom/content/y7-science/U06_4/images/everest.jpg'
import { Frame } from '../../../../components/scenes/kit.jsx'
import { pick3, t, useLater, useScene } from '../../../../components/scenes/kit.js'
import Sentences from '../../../../components/scenes/Sentences.jsx'
import Block from '../planet/Block.jsx'
import { newId } from '../planet/controls.js'
import { block, press, withShell } from '../planet/planet.js'

const SEA = withShell(press(block(), 'apart').state)
const SHUT = { ...press(SEA, 'together').state, cone: 0, live: false } // the story of the folds only
const FOLDED = { ...press(SHUT, 'together').state, fold: 2 }
const HIGH = { ...FOLDED, fold: 4 }
const WIDER = press(SEA, 'apart').state
const CONE = { ...SHUT, cone: 2.6, live: true, slab: 1 }
const LOOK = ['Look at the picture: where is the shell?', 'Regarde l’image : où est le coquillage ?', 'הסתכלו בתמונה: איפה הצדף?'], ORDER = ['Look at the orange box again.', 'Regarde encore la case orange.', 'הסתכלו שוב במשבצת הכתומה.']
const LINES = [
  [['The rock at the top was made under the', 'La roche du sommet s’est formée sous la', 'הסלע שבפסגה נוצר מתחת ל'], { gap: 'sea', wide: 3 }, ['.', '.', '.']],
  [['Two plates pushed', 'Deux plaques se sont poussées', 'שני לוחות נדחפו'], { gap: 'together', wide: 4 }, ['.', '.', '.']],
  [['The rock had less room, so it', 'La roche avait moins de place, alors elle s’est', 'לסלע היה פחות מקום, אז הוא'], { gap: 'folded', wide: 3.5 }, ['.', '.', '.']],
  [['Now Everest is a', 'Maintenant, l’Everest est une', 'עכשיו האוורסט הוא'], { gap: 'mountain', wide: 6 }, ['.', '.', '.']],
]
const TILES = [
  { id: 'folded', gap: 'folded', words: ['folded', 'pliée', 'התקמט'], why: LOOK }, { id: 'apart', words: ['apart', 'écartées', 'זה מזה'], why: ['Then the sea only gets wider. The shell stays at the bottom.', 'Alors la mer s’élargit. Le coquillage reste au fond.', 'אז הים רק מתרחב. הצדף נשאר למטה.'] },
  { id: 'sea', gap: 'sea', words: ['sea', 'mer', 'ים'], why: ORDER }, { id: 'volcano', words: ['volcano', 'volcan', 'הר געש'], why: ['No crater and no magma on Everest.', 'Pas de cratère et pas de magma sur l’Everest.', 'באוורסט אין לוע ואין מגמה.'] },
  { id: 'together', gap: 'together', words: ['together', 'ensemble', 'זה אל זה'], why: LOOK }, { id: 'melted', words: ['melted', 'fondue', 'נמס'], why: ['Then there is no shell.', 'Alors il n’y a plus de coquillage.', 'אז אין צדף.'] },
  { id: 'mountain', gap: 'mountain', words: ['fold mountain', 'montagne plissée', 'הר קמט'], why: LOOK },
]
const NEXT = { sea: null, together: [SEA, SHUT], folded: [SHUT, FOLDED], mountain: [FOLDED, HIGH] }
const BACK = {
  push: ['Your first guess was right.', 'Ta première idée était juste.', 'הניחוש הראשון שלכם היה נכון.'],
  sea: ['There is not enough water on the Earth for that. The rock moved, not the sea.', 'Il n’y a pas assez d’eau sur la Terre pour cela. C’est la roche qui a bougé, pas la mer.', 'אין מספיק מים בכדור הארץ בשביל זה. הסלע זז, לא הים.'],
  volcano: ['It was not a volcano. Two plates did it.', 'Ce n’était pas un volcan. Ce sont deux plaques.', 'זה לא היה הר געש. שני לוחות עשו את זה.'],
}
export function Everest({ lang, done, onDone }) {
  const { notes } = useScene()
  const [state, setState] = useState(done ? HIGH : SEA)
  const [shot, setShot] = useState(null)
  const [say, setSay] = useState(null)
  const [hot, setHot] = useState(false)
  const [told, setTold] = useState(done)
  const [photo, setPhoto] = useState(done)
  const { later, clear } = useLater()
  const guess = BACK[notes.guess] || BACK.push
  const move = (from, to, ms, more) => setShot({ id: newId(), from, to, move: 'none', ms, ...more })
  const fill = (gap) => {
    clear(); setHot(false)
    setSay({ ok: true, text: { sea: ['Yes. The shell lived on the sea floor.', 'Oui. Le coquillage vivait au fond de la mer.', 'כן. הצדף חי על קרקעית הים.'], together: ['The sea closes…', 'La mer se referme…', 'הים נסגר…'], folded: ['The rock goes up, and the shell goes with it.', 'La roche monte, et le coquillage avec elle.', 'הסלע עולה, והצדף עולה איתו.'], mountain: ['Higher and higher…', 'De plus en plus haut…', 'יותר ויותר גבוה…'] }[gap] })
    if (NEXT[gap]) { setState(NEXT[gap][1]); move(...NEXT[gap], gap === 'mountain' ? 2600 : 2400) }
  }
  const miss = (text) => {
    setSay({ text })
    const id = TILES.find((x) => x.why && pick3(lang, x.why) === text && !x.gap)?.id
    clear()
    if (id === 'melted') { setHot(true); later(2600, () => setHot(false)); return }
    const to = id === 'apart' && state === SEA ? WIDER : id === 'volcano' ? { ...state, cone: CONE.cone, live: true, slab: 1, on: 'R' } : null
    if (to) { const from = state; setState(to); move(from, to, 1500); later(2700, () => { setState(from); move(from, to, 900, { back: true }) }) }
  }
  const all = (missed) => { fill('mountain'); later(3000, () => { setPhoto(true); setTold(true); onDone(Math.max(2, 4 - missed / 2)) }) }
  return (
    <Frame lang={lang} done={done || told} ask={t(lang, 'So how did sea animals get to the top of Everest?', 'Alors, comment des animaux marins sont‑ils arrivés au sommet de l’Everest ?', 'אז איך הגיעו בעלי חיים מהים לפסגת האוורסט?')}
      say={told ? { kind: 'good', text: pick3(lang, guess) } : say ? { kind: say.ok ? 'good' : 'miss', text: Array.isArray(say.text) ? pick3(lang, say.text) : say.text } : { kind: 'hint', text: t(lang, 'Tap the word that goes in the orange box.', 'Touche le mot qui va dans la case orange.', 'לחצו על המילה שמתאימה למשבצת הכתומה.') }}>
      {(box) => {
        const upright = box.w < box.h * 1.05, flat = box.h < 330
        const pic = upright ? { w: box.w - 16, h: Math.max(120, Math.min(box.h * 0.36, box.h - (lang === 'fr' ? 430 : 385))) } : { w: box.w * (flat ? 0.4 : 0.5) - 16, h: box.h - 14 }
        return (
          <div dir="ltr" className={`absolute inset-0 flex ${upright ? 'flex-col items-center gap-3 pt-1' : 'items-center gap-4 px-3'}`}>
            <div className="relative shrink-0 overflow-hidden rounded-2xl bg-[#12324f] shadow-lg" style={{ width: pic.w, height: pic.h }}>
              <Block box={pic} state={hot ? { ...state, riders: [] } : state} shot={shot} look={{ upright: !upright || flat, head: 0, low: 0, bodies: {} }} label={t(lang, 'A block of land with a shell', 'Un bloc de terre avec un coquillage', 'גוש של יבשה עם צדף')} />
              {hot && <div className="absolute inset-0 animate-in fade-in duration-500" style={{ background: 'linear-gradient(transparent 38%, rgba(238,75,34,.85) 58%, rgba(255,120,30,.92))' }} />}
              {photo && <img src={everest} alt={t(lang, 'Everest', 'Everest', 'האוורסט')} className="absolute inset-0 h-full w-full object-cover animate-in fade-in duration-1000" style={{ objectPosition: '58% 10%' }} />}
            </div>
            <div className={`flex min-w-0 flex-1 items-center ${upright ? 'w-full px-3 pb-3' : ''}`}><Sentences lang={lang} lines={LINES} tiles={TILES} full={done} strict onFill={fill} onMiss={miss} onAll={all} size={upright ? Math.max(lang === 'fr' ? 16.5 : 18, Math.min(27, box.w * 0.034)) : flat ? 15 : Math.min(27, box.w * 0.021)} columns={upright || !flat ? 'grid-cols-3 [&>button]:!px-2 [&>button]:sm:!text-lg [&>button]:!min-h-[46px] [&>button]:!py-1' : 'grid-cols-4 !gap-1.5 [&>button]:!px-1 [&>button]:!text-[13px]'} /></div>
          </div>
        )
      }}
    </Frame>
  )
}
