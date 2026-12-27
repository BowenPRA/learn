// "BUILD A PLANET", 2. Choose the plates. Now the move is fixed (together) and the two plates are the
// choice: a tap turns a plate from land to ocean and back. A volcano needs an ocean plate that goes
// under; high mountains with no volcano need two land plates. Whatever is chosen really happens.
import { useRef, useState } from 'react'
import { ArrowLeftRight, ArrowRightLeft, ChevronRight } from 'lucide-react'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { t, useLater } from '../../../../components/scenes/kit.js'
import { worth } from '../../../../utils/changeMarks.js'
import Block from './Block.jsx'
import { layout, newId } from './controls.js'
import { block, press } from './planet.js'

const ASK = [['Make a volcano on the land.', 'Fais un volcan sur la terre.', 'צרו הר געש על היבשה.'], ['Make high mountains with no volcano.', 'Fais de hautes montagnes, sans volcan.', 'צרו הרים גבוהים בלי הר געש.']]
const NAME = { land: ['land plate', 'plaque de terre', 'לוח יבשה'], ocean: ['ocean plate', 'plaque océanique', 'לוח ים'] }
const SAID = {
  fold: ['Two land plates: the rock folded. No magma came up.', 'Deux plaques de terre : la roche s’est pliée. Pas de magma.', 'שני לוחות יבשה: הסלע התקמט. מגמה לא עלתה.'],
  island: ['An island! Now make one on the land.', 'Une île ! Maintenant, fais‑en un sur la terre.', 'אי! עכשיו צרו הר געש על היבשה.'],
  under: ['The ocean plate went under and made a volcano. We want no volcano.', 'La plaque océanique est passée dessous et a fait un volcan. On ne veut pas de volcan.', 'לוח הים ירד מתחת ויצר הר געש. אנחנו רוצים בלי הר געש.'],
  volcano: ['The ocean plate went under: subduction. Deep down, rock melted.', 'La plaque océanique est passée dessous : c’est la subduction. En bas, la roche a fondu.', 'לוח הים ירד מתחת: זאת הפחתה. עמוק למטה הסלע נמס.'],
  folded: ['Two land plates: no plate went under, so no magma. The rock folded.', 'Deux plaques de terre : aucune n’est passée dessous, donc pas de magma. La roche s’est pliée.', 'שני לוחות יבשה: אף לוח לא ירד, ולכן אין מגמה. הסלע התקמט.'],
}

export function Plates({ lang, done, onDone }) {
  const [k, setK] = useState(done ? 1 : 0)
  const [kinds, setKinds] = useState(['land', 'land'])
  const [state, setState] = useState(done ? press(block(), 'together').state : block())
  const [shot, setShot] = useState(null)
  const [said, setSaid] = useState(done ? 'folded' : null)
  const [busy, setBusy] = useState(false)
  const misses = useRef(0)
  const got = useRef(0)
  const { later } = useLater()
  const right = said === 'volcano' || said === 'folded'
  const turn = (i) => {
    if (busy || right) return
    const next = kinds.map((v, j) => (j === i ? (v === 'land' ? 'ocean' : 'land') : v))
    setKinds(next); setState(block(...next)); setSaid(null)
  }
  const go = () => { setBusy(true); setSaid(null); const from = block(...kinds); setShot({ id: newId(), from, to: press(from, 'together').state, move: 'together' }) }
  const end = (s) => {
    if (s.back) { setState(s.from); setBusy(false); return }
    setState(s.to)
    const n = kinds.filter((v) => v === 'ocean').length
    if (k === 0 ? n === 1 : n === 0) {
      setSaid(k ? 'folded' : 'volcano'); setBusy(false); got.current += worth(misses.current)
      if (k) onDone(got.current)
      return
    }
    if (k || n === 0) misses.current += 1 // an island is a volcano too: no mark lost
    setSaid(k ? 'under' : n ? 'island' : 'fold')
    later(3200, () => setShot({ id: newId(), from: s.from, to: s.to, move: 'together', ms: 800, back: true }))
  }
  const next = () => { setK(1); misses.current = 0; setKinds(['ocean', 'land']); setState(block('ocean', 'land')); setSaid(null) }
  return (
    <Frame lang={lang} photo done={done || (k === 1 && right)} ask={t(lang, ...ASK[k])}
      say={right ? { kind: 'good', text: t(lang, ...SAID[said]) } : said ? { kind: 'miss', text: t(lang, ...SAID[said]) }
        : { kind: 'hint', text: busy ? t(lang, 'The two plates push together…', 'Les deux plaques se poussent…', 'שני הלוחות נדחפים זה אל זה…') : t(lang, 'Tap a plate to change it. Then press Push together.', 'Touche une plaque pour la changer. Puis appuie sur Pousser.', 'לחצו על לוח כדי להחליף אותו. אחר כך לחצו על לדחוף.') }}
      actions={right ? (k ? null : <Go icon={ChevronRight} onClick={next}>{t(lang, 'Next', 'Suivant', 'הבא')}</Go>)
        : <Go icon={ArrowRightLeft} disabled={busy} onClick={go}>{t(lang, 'Push together', 'Pousser', 'לדחוף')}</Go>}
      under={(box) => {
        const L = layout(box)
        return (
          <>
            <Block box={box} state={state} shot={shot} onEnd={end} onTap={busy || right ? undefined : (at) => at && turn(at.side === 'L' ? 0 : 1)} look={{ upright: L.upright, low: L.flat ? 56 : 84, head: L.head, sky: 2 }}
              label={t(lang, 'Two plates side by side, cut open at the front', 'Deux plaques côte à côte, coupées devant', 'שני לוחות זה ליד זה, חתוכים מלפנים')} />
            <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/45 to-transparent" />
            <div dir="ltr" className="absolute inset-x-0 z-10 flex justify-center gap-[4%] px-3" style={{ bottom: L.flat ? 6 : 14 }}>
              {kinds.map((v, i) => (
                <button key={i} type="button" data-plate={i} disabled={busy || right} onClick={() => turn(i)} dir={lang === 'he' ? 'rtl' : undefined}
                  className={`flex items-center justify-center gap-2 rounded-2xl border-[3px] border-b-[6px] px-3 font-black leading-tight shadow-xl transition-all active:translate-y-[2px] disabled:pointer-events-none ${v === 'ocean' ? 'border-[#0d5a86] bg-[#d5eefb] text-[#0b466a]' : 'border-[#7a5a3a] bg-[#f3e8d2] text-[#5a3d20]'} ${busy ? 'opacity-60' : ''}`}
                  style={{ width: L.flat ? 220 : L.upright ? '48%' : 290, height: L.flat ? 46 : 62, fontSize: L.flat ? 16 : L.upright ? 17 : 23 }}>
                  <ArrowLeftRight className="h-[1.1em] w-[1.1em] shrink-0" strokeWidth={3} aria-hidden="true" />{t(lang, ...NAME[v])}
                </button>
              ))}
            </div>
          </>
        )
      }} />
  )
}
