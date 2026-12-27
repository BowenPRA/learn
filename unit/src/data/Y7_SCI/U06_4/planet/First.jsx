// "BUILD A PLANET", 1. The first planet: flat dry land and three buttons, the three ways two plates
// move. A card shows a new sea, high mountains or a broken river; the student makes it. A wrong press
// really happens, stays beside the card, and goes back.
import { useRef, useState } from 'react'
import { Check, ChevronRight } from 'lucide-react'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { pick3, t, useLater } from '../../../../components/scenes/kit.js'
import { worth } from '../../../../utils/changeMarks.js'
import Block, { Clock, Moves, Small } from './Block.jsx'
import { layout, newId } from './controls.js'
import { CARDS, block, press } from './planet.js'

const FLAT = block()
const SHOWS = { sea: ['a new sea', 'une nouvelle mer', 'ים חדש'], mountains: ['high mountains', 'de hautes montagnes', 'הרים גבוהים'], river: ['a broken river', 'une rivière cassée', 'נהר שבור'] }
const MADE = {
  apart: ['A sea!', 'Une mer !', 'ים!'], together: ['Mountains!', 'Des montagnes !', 'הרים!'], past: ['The river broke.', 'La rivière est cassée.', 'הנהר נשבר.'],
}
const WHY = {
  sea: ['The land pulled apart. Molten rock came up and got hard: new crust under a new sea.', 'La terre s’est ouverte. De la roche en fusion est montée et a durci : une nouvelle croûte sous une nouvelle mer.', 'היבשה נקרעה לשניים. סלע מותך עלה והתקשה: קרום חדש מתחת לים חדש.'],
  mountains: ['The rock had less room, so it folded up.', 'La roche avait moins de place, alors elle s’est pliée vers le haut.', 'לסלע היה פחות מקום, אז הוא התקמט כלפי מעלה.'],
  river: ['Stuck, then a jump, many thousands of times. Every jump was an earthquake.', 'Bloquées, puis un saut, des milliers de fois. Chaque saut était un tremblement de terre.', 'תקועים, ואז קפיצה, אלפי פעמים. כל קפיצה הייתה רעידת אדמה.'],
}

export function First({ lang, done, onDone }) {
  const [k, setK] = useState(done ? 2 : 0)
  const [state, setState] = useState(done ? press(FLAT, 'past').state : FLAT)
  const [shot, setShot] = useState(null)
  const [say, setSay] = useState(done ? 'good' : null) // null, 'good' or the wrong move
  const [busy, setBusy] = useState(false)
  const [tried, setTried] = useState([])
  const misses = useRef(0)
  const got = useRef(0)
  const clockRef = useRef(null)
  const { later } = useLater()
  const card = CARDS[k]
  const go = (move) => { setBusy(true); setSay(null); setShot({ id: newId(), from: FLAT, to: press(FLAT, move).state, move }) }
  const end = (s) => {
    if (s.back) { setState(FLAT); setBusy(false); return }
    setState(s.to)
    if (s.move === card.move) {
      setSay('good'); got.current += worth(misses.current)
      if (k === 2) onDone(got.current)
      return
    }
    misses.current += 1
    setTried((l) => [...l, s.move]); setSay(s.move)
    later(3200, () => setShot({ id: newId(), from: FLAT, to: s.to, move: s.move, ms: 900, back: true }))
  }
  const next = () => { misses.current = 0; setTried([]); setSay(null); setState(FLAT); setBusy(false); setK(k + 1) }
  const shows = pick3(lang, SHOWS[card.id])
  return (
    <Frame lang={lang} photo done={done || (k === 2 && say === 'good')}
      ask={t(lang, 'This land is flat and dry. Make what the card shows.', 'Cette terre est plate et sèche. Fais ce que montre la carte.', 'היבשה הזאת שטוחה ויבשה. צרו את מה שמופיע בכרטיס.')}
      say={say === 'good' ? { kind: 'good', text: pick3(lang, WHY[card.id]) }
        : say ? { kind: 'miss', text: `${pick3(lang, MADE[say])} ${t(lang, `The card shows ${shows}.`, `La carte montre ${shows}.`, `בכרטיס יש ${shows}.`)}` }
          : { kind: 'hint', text: busy && shot && !shot.back ? t(lang, '10 million years go by…', '10 millions d’années passent…', '10 מיליון שנה עוברות…') : t(lang, 'Tap Together, Apart or Past.', 'Touche Ensemble, S’écarter ou Glisser.', 'לחצו על "זה אל זה", "זה מזה" או "זה לצד זה".') }}
      actions={say === 'good' && k < 2 ? <Go icon={ChevronRight} onClick={next}>{t(lang, 'Next card', 'Carte suivante', 'הכרטיס הבא')}</Go> : null}
      under={(box) => <Stage box={box} lang={lang} k={k} state={state} shot={shot} end={end} clockRef={clockRef} go={go} busy={busy || say === 'good'} tried={tried} right={say === 'good'} shows={shows} card={card} broken={!done && state.slide > 0 && say ? say === 'good' || say === 'past' : done} />} />
  )
}

function Stage({ box, lang, k, state, shot, end, clockRef, go, busy, tried, right, shows, card, broken }) {
  const L = layout(box)
  const cw = L.flat ? 128 : L.upright ? Math.min(180, box.w * 0.44) : Math.min(250, box.w * 0.2), ch = cw * 0.6
  const top = L.flat ? 42 : L.upright ? 92 : 84
  return (
    <>
      <div className="absolute inset-0">
        <Block box={box} state={state} shot={shot} onEnd={end} clockRef={clockRef} look={{ upright: L.upright, low: L.low, head: L.head, right: L.right, side: 1, bodies: L.bodies.card, ends: broken }}
          label={t(lang, 'A block of land, cut open at the front, with a river and trees', 'Un bloc de terre coupé devant, avec une rivière et des arbres', 'גוש של יבשה, חתוך מלפנים, עם נהר ועצים')} />
      </div>
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/45 to-transparent" />
      <div className={`absolute overflow-hidden rounded-2xl border-[4px] bg-white shadow-2xl ${right ? 'border-[#3d7a1c]' : 'border-white'}`} style={{ left: L.flat ? 10 : L.upright ? 12 : 28, top, width: cw + 8 }}>
        <Small state={press(FLAT, card.move).state} w={cw} h={ch} />
        <div dir={lang === 'he' ? 'rtl' : undefined} className={`flex items-center justify-center gap-1.5 px-1 py-1 text-center text-base font-black leading-tight sm:py-1.5 sm:text-xl short:!py-0.5 short:!text-sm ${right ? 'bg-[#3d7a1c] text-white' : 'text-slate-900'}`}>{right && <Check className="h-[1.1em] w-[1.1em] shrink-0" strokeWidth={4} />}{shows}</div>
        <span className="absolute end-1.5 top-1.5 rounded-full bg-black/60 px-2 py-0.5 text-xs font-black text-white" dir="ltr">{k + 1} / 3</span>
      </div>
      <Clock lang={lang} clockRef={clockRef} style={L.flat ? { right: 172, top: 44 } : L.upright ? { right: 14, top: top + 6, flexDirection: 'column', alignItems: 'flex-end', gap: 0 } : { right: 30, top: top + 4 }} />
      {!L.flat && <p dir={lang === 'he' ? 'rtl' : undefined} className="pointer-events-none absolute font-bold text-white/85" style={{ right: L.upright ? 14 : 30, top: top + (L.upright ? (box.w > 620 ? 108 : 76) : 70), maxWidth: L.upright ? box.w * 0.4 : 330, fontSize: L.upright ? 12 : 15, textAlign: 'right', textShadow: '0 1px 6px rgba(0,0,0,.9)' }}>{t(lang, 'The heights are drawn too big.', 'Les hauteurs sont dessinées trop grandes.', 'הגבהים מצוירים גדולים מדי.')}</p>}
      <div className={`absolute z-10 ${L.flat ? 'bottom-1.5 right-2' : 'inset-x-0 bottom-3'}`}><Moves lang={lang} onMove={go} busy={busy} tried={tried} size={L.size} column={L.flat} /></div>
    </>
  )
}
