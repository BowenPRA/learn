// SCREEN 3. How did they move? Three real photos, one after another, and three cards. The photo obeys:
// it is cut along the break and its pieces move the way the student said.
import { useRef, useState } from 'react'
import { ChevronRight } from 'lucide-react'
import road from '../../../../../../classroom/content/y7-science/U06_4/images/road.jpg'
import folded from '../../../../../../classroom/content/y7-science/U06_4/images/folds.jpg'
import iceland from '../../../../../../classroom/content/y7-science/U06_3/images/iceland-crack.jpg'
import { folds } from '../../../../../../classroom/content/y7-science/U06_4/cuts.js'
import { useRun, ease } from '../../../../../../classroom/content/y7-science/U06_4/run.js'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { pick3, t, useLater } from '../../../../components/scenes/kit.js'
import { PHOTOS, worth } from '../../../../utils/changeMarks.js'
import { Full, HandCard } from '../bits.jsx'
import { cardState } from '../tools.js'
import { MOVE_WORDS } from '../planet/controls.js'

// each photo cut along its break: corners as shares of its width and height
const ROAD = [[0, 0.735], [0.05, 0.742], [0.185, 0.775], [0.3, 0.82], [0.46, 0.872], [0.56, 0.9], [1, 1.04]]
const WALL_L = [[0, 0], [0.245, 0], [0.238, 0.22], [0.246, 0.46], [0.3, 0.68], [0.335, 0.78], [0.33, 1], [0, 1]], WALL_R = [[1, 0], [0.83, 0], [0.795, 0.12], [0.79, 0.36], [0.725, 0.52], [0.72, 0.7], [0.64, 0.84], [0.62, 1], [1, 1]]
const poly = (l) => `polygon(${l.map(([x, y]) => `${(x * 100).toFixed(1)}% ${(y * 100).toFixed(1)}%`).join(',')})`
const WORK = {
  road: { src: road, size: [973, 566], ask: ['This road was straight. How did the two plates move?', 'Cette route était droite. Comment les deux plaques ont‑elles bougé ?', 'הכביש הזה היה ישר. איך זזו שני הלוחות?'], where: ['California, 2019', 'Californie, 2019', 'קליפורניה, 2019'],
    under: '#3a2c22', pieces: [{ clip: [[0, 0], [1, 0], ...[...ROAD].reverse()], at: { together: [0, 0.05], apart: [0, -0.02] } }, { clip: [...ROAD, [1, 1.2], [0, 1.2]], at: { together: [0, -0.05], apart: [0, 0.14], past: [0.082, 0.028] } }],
    say: { past: ['The two sides slid past each other.', 'Les deux côtés ont glissé l’un contre l’autre.', 'שני הצדדים החליקו זה לצד זה.'], apart: ['This road has no gap.', 'Cette route n’a pas de trou.', 'בכביש הזה אין פער.'], together: ['This road is flat. Nothing went up.', 'Cette route est plate. Rien n’est monté.', 'הכביש הזה שטוח. שום דבר לא עלה.'] } },
  iceland: { src: iceland, size: [1600, 900], ask: ['Divers swim in a crack between two plates. How did the plates move?', 'Des plongeurs nagent dans une fissure entre deux plaques. Comment ont‑elles bougé ?', 'צוללנים שוחים בסדק בין שני לוחות. איך זזו הלוחות?'], where: ['Iceland', 'Islande', 'איסלנד'],
    whole: true, pieces: [{ clip: WALL_L, at: { together: [0.2, 0], apart: [0.2, 0], past: [0.2, 0.12] } }, { clip: WALL_R, at: { together: [-0.24, 0], apart: [-0.24, 0], past: [-0.24, -0.12] } }],
    say: { apart: ['A gap opened. Deep under it, molten rock comes up and gets hard: new crust.', 'Un trou s’est ouvert. Loin dessous, de la roche en fusion monte et durcit : une nouvelle croûte.', 'נפתח פער. עמוק מתחתיו עולה סלע מותך ומתקשה: קרום חדש.'], together: ['Now there is no room for the divers.', 'Il n’y a plus de place pour les plongeurs.', 'עכשיו אין מקום לצוללנים.'], past: ['They slide, but no gap opens.', 'Elles glissent, mais aucun trou ne s’ouvre.', 'הם מחליקים, אבל לא נפתח פער.'] } },
  folds: { src: folded, size: [1101, 640], ask: ['These layers of rock were flat. How did the plates move?', 'Ces couches de roche étaient plates. Comment les plaques ont‑elles bougé ?', 'שכבות הסלע האלה היו שטוחות. איך זזו הלוחות?'], where: ['England', 'Angleterre', 'אנגליה'],
    under: '#1b2a36', pieces: [{ clip: [[0, 0], [0.5, 0], [0.47, 0.3], [0.52, 0.6], [0.48, 1], [0, 1]], at: { apart: [-0.07, 0], past: [0, 0.1] } }, { clip: [[1, 0], [0.5, 0], [0.47, 0.3], [0.52, 0.6], [0.48, 1], [1, 1]], at: { apart: [0.07, 0], past: [0, -0.1] } }],
    say: { together: ['The rock had less room, so it folded.', 'La roche avait moins de place, alors elle s’est pliée.', 'לסלע היה פחות מקום, אז הוא התקמט.'], apart: ['This rock is not broken. It is bent.', 'Cette roche n’est pas cassée. Elle est pliée.', 'הסלע הזה לא שבור. הוא מקומט.'], past: ['The layers do not stop. They bend.', 'Les couches ne s’arrêtent pas. Elles se plient.', 'השכבות לא נעצרות. הן מתקמטות.'] } },
}

export function How({ lang, done, onDone }) {
  const [k, setK] = useState(done ? 2 : 0)
  const [move, setMove] = useState(null)
  const [tried, setTried] = useState([])
  const [right, setRight] = useState(done)
  const [s, run, jump] = useRun()
  const misses = useRef(0)
  const got = useRef(0)
  const { later } = useLater()
  const { id, move: want } = PHOTOS[k]
  const w = WORK[id]
  const pick = (m) => {
    setMove(m); run(m === want && id === 'folds' ? 4 : 3)
    if (m === want) { got.current += worth(misses.current); setRight(true); if (k === 2) onDone(got.current); return }
    misses.current += 1; setTried((l) => [...l, m])
    later(3000, () => { setMove((v) => (v === m ? null : v)) })
  }
  const next = () => { misses.current = 0; setK(k + 1); setMove(null); setTried([]); setRight(false); jump(0) }
  // there and back again; the walls of Iceland start closed and end where they are in the photo
  const push = id === 'iceland' && move === 'apart' ? 1 - ease(s, 0.5, 2.6) : id === 'iceland' && move ? ease(s, 0, 0.9) * (1 - ease(s, 2.3, 3)) : ease(s, 0.1, 1.1) * (1 - ease(s, 2.1, 2.9))
  const bend = right && id === 'folds' && move ? s : null
  return (
    <Frame lang={lang} done={done || (k === 2 && right)} ask={pick3(lang, w.ask)}
      say={move || right ? { kind: right ? 'good' : 'miss', text: pick3(lang, w.say[right ? want : move]) } : { kind: 'hint', text: t(lang, 'Tap a card. The photo will move.', 'Touche une carte. La photo va bouger.', 'לחצו על כרטיס. התמונה תזוז.') }}
      actions={right && k < 2 ? <Go icon={ChevronRight} onClick={next}>{t(lang, 'Next photo', 'Photo suivante', 'התמונה הבאה')}</Go> : null}>
      {(box) => {
        const upright = box.w < box.h * 1.05, pad = box.h < 330 ? 6 : 14
        const side = upright ? 0 : box.h < 330 ? 168 : Math.min(280, box.w * 0.23), ch = upright ? 112 : Math.min(128, (box.h - 2 * pad - 24) / 3)
        const pw = Math.min(box.w - 2 * pad - side - (upright ? 0 : 20), ((upright ? box.h - ch - 40 : box.h - 2 * pad) * w.size[0]) / w.size[1]), ph = (pw * w.size[1]) / w.size[0]
        const all = pw + (upright ? 0 : side + 20)
        return (
          <div dir="ltr" className={`absolute flex ${upright ? 'inset-x-0 flex-col items-center gap-4' : 'items-center gap-5'}`} style={{ left: upright ? 0 : (box.w - all) / 2, top: upright ? Math.max(6, (box.h - ph - ch - 16) * 0.35) : (box.h - ph) / 2 }}>
            <div className={`relative shrink-0 overflow-hidden rounded-2xl shadow-xl ${right ? 'ring-[5px] ring-[#3d7a1c]' : ''}`} style={{ width: pw, height: ph, background: w.under }}>
              {w.whole && <img src={w.src} alt="" draggable={false} className="absolute inset-0 h-full w-full" style={{ transform: 'scale(1)' }} />}
              {w.whole && push > 0 && <div className="absolute inset-0 bg-[#0637c9]" style={{ opacity: 0.35 * push }} />}
              {w.pieces.map((p, i) => { const to = (move && p.at[move]) || [0, 0]; return <img key={`${id}${i}`} src={w.src} alt={i ? '' : pick3(lang, w.where)} draggable={false} className="absolute inset-0 h-full w-full" style={{ clipPath: poly(p.clip), transform: w.whole ? `translateY(${to[1] * push * 100}%) scale(${1 + Math.abs(to[0]) * push * 3.1}, ${1 + Math.abs(to[1]) * push * 2.4})` : `translate(${to[0] * push * 100}%, ${to[1] * push * 100}%)`, transformOrigin: w.whole ? (i ? '100% 50%' : '0 50%') : undefined, zIndex: move === 'together' && i ? 2 : 1, filter: move === 'together' && i && id === 'road' && push > 0.05 ? 'drop-shadow(0 -6px 5px rgba(0,0,0,.55))' : undefined }} /> })}
              {bend != null && bend < 4 && <div className="absolute inset-0 z-10 bg-[#cfe7f5]" style={{ opacity: 1 - ease(bend, 2.9, 3.9) }}><Full svg={folds(ease(bend, 0.4, 2.5) * 0.9, { sea: 0, snow: 0 })} view={[330, 40, 792, 460]} /></div>}
              <span className="absolute bottom-2 left-2 z-20 rounded-full bg-black/60 px-3 py-0.5 text-xs font-bold text-white sm:text-sm" dir={lang === 'he' ? 'rtl' : undefined}>{pick3(lang, w.where)}</span>
              <span className="absolute right-2 top-2 z-20 rounded-full bg-black/60 px-2.5 py-0.5 text-sm font-black text-white">{k + 1} / 3</span>
            </div>
            <div className={`flex shrink-0 ${upright ? 'w-full justify-center gap-2 px-2.5' : 'flex-col gap-3 short:!gap-1.5'}`} style={{ width: upright ? undefined : side }}>
              {['together', 'apart', 'past'].map((m) => <HandCard key={m} kind={m} words={t(lang, ...MOVE_WORDS[m])} side={!upright} state={cardState(m, { right: right ? want : null, tried, open: !move && !right })} onClick={() => pick(m)} disabled={!!move || right} style={{ height: ch, width: upright ? '33%' : '100%' }} />)}
            </div>
          </div>
        )
      }}
    </Frame>
  )
}
