// SCREEN 5. One balloon, two rooms: a real film (the classroom deck's). The student says in which
// room the pop lasts longer, then both are played, one after the other, and how loud each one is
// draws itself on one time scale.
import { useRef, useState } from 'react'
import { Check, RotateCcw, X } from 'lucide-react'
import { Films, Trace } from '../../../../../../classroom/content/y7-science/U06_2/film.jsx'
import { POP_HARD, POP_SOFT } from '../../../../../../classroom/content/y7-science/U06_2/levels.js'
import hardPic from '../../../../../../classroom/content/y7-science/U06_2/images/hard-room.jpg'
import softPic from '../../../../../../classroom/content/y7-science/U06_2/images/soft-room.jpg'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { t } from '../../../../components/scenes/kit.js'
import { BACK, OUT } from './guesses.js'

const ROOMS = [
  { id: 'hard', pic: hardPic, clip: { from: 6.5, to: 12.4 }, levels: POP_HARD, name: ['hard walls', 'des murs durs', 'קירות קשים'], long: ['more than 4 seconds', 'plus de 4 secondes', 'יותר מ-4 שניות'], right: true },
  { id: 'soft', pic: softPic, clip: { from: 14.54, to: 16.05 }, levels: POP_SOFT, name: ['soft foam on the walls', 'de la mousse sur les murs', 'ספוג רך על הקירות'], long: ['0.1 second', '0,1 seconde', '0.1 שנייה'] },
]
const SPAN = 6 // seconds the strips show
const POP = 0.72 // seconds into a strip: the pop itself is over, the rest is echoes

export function Rooms({ lang, done, onDone }) {
  const [pick, setPick] = useState(done ? 0 : null)
  const [on, setOn] = useState(null) // the room whose film is playing
  const [run, setRun] = useState(0)
  const [times, setTimes] = useState(done ? ROOMS.map((r) => r.clip.to) : [null, null])
  const [told, setTold] = useState(done)
  const queue = useRef([])
  const rtl = lang === 'he' ? 'rtl' : undefined

  const start = (list) => { queue.current = list.slice(1); setTimes((l) => l.map((v, i) => (list.includes(i) ? null : v))); setOn(list[0]); setRun((n) => n + 1) }
  const choose = (k) => { if (pick == null) { setPick(k); start([0, 1]) } else if (told && on == null) start([k]) }
  const end = (k) => {
    setTimes((l) => l.map((v, i) => (i === k ? ROOMS[k].clip.to : v)))
    const [n, ...rest] = queue.current
    queue.current = rest
    if (n != null) { setOn(n); setRun((r) => r + 1); return }
    setOn(null)
    if (!told) { setTold(true); onDone(ROOMS[pick].right ? 1 : 0.5) }
  }
  return (
    <Frame lang={lang} dark done={done || told}
      ask={told ? t(lang, 'Hard walls reflect the sound again and again.', 'Les murs durs réfléchissent le son encore et encore.', 'קירות קשים מחזירים את הקול שוב ושוב.')
        : pick == null ? t(lang, 'A balloon pops in two rooms. In which room does the sound last longer?', 'Un ballon éclate dans deux salles. Dans laquelle le son dure-t-il plus longtemps ?', 'בלון מתפוצץ בשני חדרים. באיזה חדר הקול נמשך יותר זמן?')
          : on === 1 ? t(lang, 'Now the room with soft foam…', 'Maintenant, la salle avec la mousse…', 'עכשיו, החדר עם הספוג הרך…') : t(lang, 'First, the room with hard walls…', 'D’abord, la salle aux murs durs…', 'קודם, החדר עם הקירות הקשים…')}
      say={told ? { kind: 'good', text: pick === 0
        ? t(lang, 'You were right. Soft foam stops the sound, so nothing comes back.', 'Tu avais raison. La mousse arrête le son : rien ne revient.', 'צדקתם. ספוג רך עוצר את הקול, ולכן שום דבר לא חוזר.')
        : t(lang, 'Soft foam stops the sound, so nothing comes back. Hard walls send it back many times.', 'La mousse arrête le son : rien ne revient. Les murs durs le renvoient beaucoup de fois.', 'ספוג רך עוצר את הקול, ולכן שום דבר לא חוזר. קירות קשים מחזירים אותו הרבה פעמים.') }
        : { kind: 'hint', text: pick == null ? t(lang, 'Tap a room. Then you hear both.', 'Touche une salle. Puis tu entends les deux.', 'לחצו על חדר. אחר כך תשמעו את שניהם.') : t(lang, 'Sound on! It is a loud pop. Listen until it is quiet.', 'Mets le son ! C’est un grand bruit. Écoute jusqu’au silence.', 'הדליקו את הקול! זה פיצוץ חזק. הקשיבו עד שנהיה שקט.') }}
      actions={told ? <Go tone="plain" icon={RotateCcw} disabled={on != null} onClick={() => start([0, 1])}>{t(lang, 'Hear both again', 'Réécouter', 'לשמוע שוב')}</Go> : null}>
      {(box) => {
        const upright = box.w < box.h * 1.05
        const pad = box.w < 700 ? 10 : 22
        const cw = upright ? box.w - 2 * pad : (box.w - 3 * pad) / 2
        const ch = upright ? (box.h - 3 * pad) / 2 : box.h - 2 * pad
        const head = box.h < 330 ? 30 : 42
        const strip = Math.max(40, ch * 0.26)
        const pic = ch - head - strip
        const place = (k) => ({ left: pad + (upright ? 0 : k * (cw + pad)), top: pad + (upright ? k * (ch + pad) : 0) })
        const filmW = Math.min(cw * 0.6, pic * 0.92)
        const boxes = ROOMS.map((_, k) => ({ left: place(k).left + 4, top: place(k).top + head, width: filmW, height: pic }))
        return (
          <>
            {ROOMS.map((r, k) => {
              const state = told ? (r.right ? 'right' : 'faded') : pick === k ? 'picked' : 'idle'
              return (
                <button key={r.id} type="button" onClick={() => choose(k)} disabled={on != null} dir="ltr"
                  className={`absolute overflow-hidden rounded-2xl border-4 bg-[#07111c] text-start transition-all ${state === 'right' ? 'border-[#7bdc3a]' : state === 'picked' ? 'border-[#1cb0f6]' : 'border-slate-500 hover:border-[#1cb0f6]'}`} style={{ ...place(k), width: cw, height: ch }}>
                  <span dir={rtl} className={`absolute inset-x-0 top-0 flex items-center gap-2 px-3 font-black text-white ${state === 'right' ? 'bg-[#3d7a1c]' : 'bg-slate-700'}`} style={{ height: head - 4, fontSize: Math.min(24, head * 0.52) }}>
                    {state === 'right' && <Check className="h-[1.2em] w-[1.2em]" strokeWidth={4} aria-hidden="true" />}{told && !r.right && pick === k && <X className="h-[1.2em] w-[1.2em]" strokeWidth={4} aria-hidden="true" />}
                    {t(lang, ...r.name)}
                  </span>
                  <img src={r.pic} alt="" draggable={false} className="absolute w-full object-cover" style={{ top: head - 4, height: pic, left: 0 }} />
                  {told && <span dir={rtl} className="absolute end-2 rounded-xl bg-black/75 px-3 py-1 font-black text-[#ffd54a]" style={{ top: head + pic - 56, fontSize: Math.max(17, Math.min(30, cw * 0.05)) }}>{t(lang, ...r.long)}</span>}
                  <span className="absolute inset-x-0 bottom-0 block border-t-2 border-white/25 bg-[#07111c]" style={{ height: strip - 4 }}>
                    <Trace id={`unit-pop-${k}`} levels={r.levels} time={times[k]} span={SPAN} zones={told && r.right ? [[r.levels[0], OUT], [r.levels[0] + POP, BACK]] : [[r.levels[0], OUT]]} />
                    {told && r.right && <span dir={rtl} className="absolute right-5 top-1 text-sm font-black leading-none animate-in fade-in duration-500 sm:text-xl short:!text-xs" style={{ color: BACK }}>{t(lang, 'echoes', 'les échos', 'הדים')}</span>}
                    {[1, 2, 3, 4, 5].map((s) => <span key={s} className="absolute bottom-0 -translate-x-1/2 text-[11px] font-black text-white/80 sm:text-sm" style={{ left: `${((s + 0.6) / SPAN) * 100}%` }}>{s} s</span>)}
                  </span>
                </button>
              )
            })}
            <Films id="zq07ZFMvo-c" clips={ROOMS.map((r) => r.clip)} on={on} run={run} next={on === 0 ? 1 : 0} boxes={boxes} lang={lang} zoom={1.27} top={57}
              title={t(lang, 'A balloon pops', 'Un ballon éclate', 'בלון מתפוצץ')} onTime={(s, k) => setTimes((l) => l.map((v, i) => (i === k ? s : v)))} onEnd={end} />
          </>
        )
      }}
    </Frame>
  )
}
