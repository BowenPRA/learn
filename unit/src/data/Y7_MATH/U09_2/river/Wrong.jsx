// THE RIVER, SCREEN 2. Four patterns on the water, and one is wrong: a lantern went out, then a lantern too
// many. First the student taps the pattern; the camera comes close; then the place. Two taps, one at
// a time. A right pattern tapped by mistake shows how many lanterns each pattern has.
import { useMemo, useRef, useState } from 'react'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { t, useLater } from '../../../../components/scenes/kit.js'
import { SHAPES, WRONGS, around, pieces, same, worth } from '../../../../utils/patternMarks.js'
import { onward } from '../looks.js'
import { patternName } from '../words.js'
import { fitView, note, spotAt } from './camera.js'
import River from './River.jsx'

const HUE = ['pink', 'blue']
const boxes = WRONGS.map((r) => [1, 2, 3, 4].map((n) => around(pieces(r.kind, n))))
/** Where each pattern lies: four in a row, or two and two on a phone. Each gets its own middle. */
function lay(r, upright) {
  const all = boxes[r]
  const [W, H] = [all[3].w, all[3].h]
  const gap = 2.4
  let x = 0
  return all.map((a, i) => {
    const mid = upright ? { x: (i % 2) * (W + gap), y: Math.floor(i / 2) * (H + gap + 1) } : { x: x + a.w / 2, y: 0 }
    x += a.w + gap
    return { dx: Math.round(mid.x - (a.x0 + a.x1) / 2), dy: Math.round(mid.y - (a.y0 + a.y1) / 2), a }
  })
}

export function Wrong({ lang, done, onDone }) {
  const [go, setGo] = useState(done ? 1 : 0)
  const [step, setStep] = useState(done ? 2 : 0) // 0 which pattern · 1 which place · 2 mended
  const [miss, setMiss] = useState(null)
  const misses = useRef(0)
  const got = useRef(0)
  const { later } = useLater()
  const r = WRONGS[go]
  const { by } = SHAPES[r.kind]
  const tap = (s) => {
    if (step === 0) {
      if (s.n !== r.at) { misses.current += 1; setMiss({ kind: 'pattern', n: misses.current }); return }
      got.current += worth(misses.current); misses.current = 0; setMiss(null); setStep(1); return
    }
    if (step !== 1) return
    if (same(s.p, r.spot)) {
      got.current += worth(misses.current); misses.current = 0; setMiss(null); setStep(2); note(7); later(140, () => note(11)); if (go) onDone(got.current)
      return
    }
    misses.current += 1
    setMiss({ kind: r.lie[r.at - 1].some((q) => same(q, s.p)) ? 'lit' : 'dark', n: misses.current })
  }
  const WHY = miss && (step === 0
    ? t(lang, `The numbers are under the patterns. Where is it not add ${by}?`, `Les nombres sont sous les motifs. Où n’est-ce pas ajoute ${by} ?`, `המספרים מתחת לדגמים. איפה זה לא הוסיפו ${by}?`)
    : r.out ? (miss.kind === 'lit' ? t(lang, 'That one is lit. Tap the dark place.', 'Celle-là est allumée. Touche la place sombre.', 'זאת דולקת. לחצו על המקום החשוך.') : t(lang, 'One arm is shorter than the others. Tap its end.', 'Un bras est plus court que les autres. Touche son bout.', 'זרוע אחת קצרה מהאחרות. לחצו על הקצה שלה.'))
      : miss.kind === 'lit' ? t(lang, 'That one is right. The two sides must look the same.', 'Celle-là est juste. Les deux côtés doivent être pareils.', 'זאת במקום. שני הצדדים צריכים להיראות אותו דבר.') : t(lang, 'There is no lantern there. Tap a lantern.', 'Il n’y a pas de lanterne ici. Touche une lanterne.', 'אין שם עששית. לחצו על עששית.'))
  const numbers = (miss?.kind === 'pattern' || step > 0) && true
  const counts = r.counts.map((v, i) => (step === 2 && i === r.at - 1 ? pieces(r.kind, r.at).length : v))
  return (
    <Frame lang={lang} dark done={done || (step === 2 && go === 1)}
      ask={step === 2 ? t(lang, `${counts.join(', ')}: add ${by} each time.`, `${counts.join(', ')} : ajoute ${by} à chaque fois.`, `\u2066${counts.join(', ')}\u2069: הוסיפו ${by} בכל פעם.`)
        : r.out ? (step ? t(lang, `One lantern went out in pattern ${r.at}.`, `Une lanterne s’est éteinte dans le motif ${r.at}.`, `עששית אחת כבתה בדגם ${r.at}.`) : t(lang, 'One lantern went out. Which pattern is wrong?', 'Une lanterne s’est éteinte. Quel motif est faux ?', 'עששית אחת כבתה. איזה דגם לא נכון?'))
          : step ? t(lang, `One lantern does not belong in pattern ${r.at}.`, `Une lanterne est en trop dans le motif ${r.at}.`, `עששית אחת מיותרת בדגם ${r.at}.`) : t(lang, 'Now there is one lantern too many. Which pattern is wrong?', 'Maintenant, il y a une lanterne en trop. Quel motif est faux ?', 'עכשיו יש עששית אחת יותר מדי. איזה דגם לא נכון?')}
      say={step === 2 ? { kind: 'good', text: r.out ? t(lang, 'It is lit again.', 'Elle est rallumée.', 'היא שוב דולקת.') : t(lang, 'It floats away.', 'Elle s’en va.', 'היא שטה משם.') }
        : miss ? { kind: 'miss', text: WHY }
          : { kind: 'hint', text: step ? (r.out ? t(lang, 'Now tap the dark place.', 'Maintenant, touche la place sombre.', 'עכשיו לחצו על המקום החשוך.') : t(lang, 'Now tap that lantern.', 'Maintenant, touche cette lanterne.', 'עכשיו לחצו על העששית הזאת.')) : t(lang, 'Tap the wrong pattern.', 'Touche le motif faux.', 'לחצו על הדגם הלא נכון.') }}
      actions={step === 2 && !go ? <Go icon={onward(lang)} onClick={() => { setGo(1); setStep(0); setMiss(null) }}>{t(lang, 'Next river', 'La suite', 'הלאה')}</Go> : null}>
      {(box) => <Water box={box} go={go} step={step} counts={counts} numbers={numbers} onTap={tap} lang={lang} />}
    </Frame>
  )
}

function Water({ box, go, step, counts, numbers, onTap, lang }) {
  const upright = box.w < box.h * 1.05
  const low = box.h < 280
  const r = WRONGS[go]
  const spread = useMemo(() => lay(go, upright), [go, upright])
  const put = (i, p) => ({ x: p.x + spread[i].dx, y: p.y + spread[i].dy })
  const lanterns = useMemo(() => r.lie.flatMap((l, i) => l.filter((p) => !(step === 2 && r.extra && i === r.at - 1 && same(p, r.spot))).map((p) => ({ ...put(i, p), id: `${go}${i}:${p.x},${p.y}`, hue: HUE[go], delay: i * 110 })).concat(step === 2 && r.out && i === r.at - 1 ? [{ ...put(i, r.spot), id: `${go}mend`, hue: HUE[go] }] : [])), [go, step, spread]) // eslint-disable-line react-hooks/exhaustive-deps
  const ext = spread.map(({ a, dx, dy }) => ({ x0: a.x0 + dx, x1: a.x1 + dx, y0: a.y0 + dy, y1: a.y1 + dy }))
  const whole = { x0: Math.min(...ext.map((e) => e.x0)), x1: Math.max(...ext.map((e) => e.x1)), y0: Math.min(...ext.map((e) => e.y0)), y1: Math.max(...ext.map((e) => e.y1)) }
  const foot = low ? 44 : 74
  const wide = fitView(whole, { l: 6, t: 6, r: box.w - 6, b: box.h - (upright ? 60 : foot) }, box, { max: 64, pad: upright ? 1 : 1.6 })
  const near = ext[r.at - 1]
  const close = fitView({ x0: near.x0, x1: near.x1, y0: near.y0, y1: near.y1 }, { l: 6, t: 4, r: box.w - 6, b: box.h - 6 }, box, { max: 88, pad: 0.6 })
  const view = step === 1 ? close : wide
  const spots = useMemo(() => {
    if (step === 0) return ext.map((e, i) => ({ id: `n${i + 1}`, n: i + 1, x: (e.x0 + e.x1) / 2, y: (e.y0 + e.y1) / 2, w: Math.max(2.2, e.x1 - e.x0 + 2), h: Math.max(3, whole.y1 - whole.y0 + 1.6) / (upright ? 2.1 : 1), name: patternName(lang, i + 1) }))
    if (step === 2) return []
    const l = []
    const a = spread[r.at - 1].a
    for (let y = a.y0; y <= a.y1; y++) for (let x = a.x0; x <= a.x1; x++) l.push({ ...put(r.at - 1, { x, y }), id: `${x},${y}`, p: { x, y }, name: t(lang, 'a place on the water', 'une place sur l’eau', 'מקום על המים') })
    return l
  }, [go, step, spread, lang]) // eslint-disable-line react-hooks/exhaustive-deps
  const { by } = SHAPES[r.kind]
  return (
    <River box={box} view={view} lanterns={lanterns} spots={spots} onTap={onTap} drift={step === 2 && r.extra ? [{ ...put(r.at - 1, r.spot), id: `${go}x`, hue: HUE[go] }] : []} label={t(lang, 'Four patterns of lanterns', 'Quatre motifs de lanternes', 'ארבעה דגמים של עששיות')}>
      {step !== 1 && ext.map((e, i) => {
        const at = spotAt(view, (e.x0 + e.x1) / 2, (upright ? e.y1 : whole.y1) + 0.5)
        const right = step === 2
        const next = i < 3 ? spotAt(view, (ext[i + 1].x0 + ext[i + 1].x1) / 2, 0) : null
        return (
          <div key={`${go}${step}${i}`} className="pointer-events-none">
            <div className={`absolute flex w-28 -translate-x-1/2 flex-col items-center font-black leading-none text-white animate-in fade-in duration-500 ${low ? 'text-xs' : 'text-base sm:text-lg'}`} style={{ left: at.left, top: at.top + (low ? 2 : 6) }}>
              <span dir={lang === 'he' ? 'rtl' : undefined}>{patternName(lang, i + 1)}</span>
              {numbers && <span className={`mt-1 rounded-lg px-2 py-0.5 tabular-nums ${low ? 'text-base' : 'text-xl sm:text-2xl'} ${right && i === r.at - 1 ? 'bg-[#3d7a1c]' : 'bg-black/55'}`}>{counts[i]}</span>}
            </div>
            {numbers && next && !upright && <span className={`absolute -translate-x-1/2 font-black tabular-nums ${low ? 'text-sm' : 'text-xl'} ${right ? 'text-[#a5dc7a]' : counts[i + 1] - counts[i] === by ? 'text-[#8cc4ff]' : 'text-[#ff9d8f]'}`} style={{ left: (at.left + next.left) / 2, top: at.top + (low ? 18 : 32) }}>{`+ ${counts[i + 1] - counts[i]}`}</span>}
          </div>
        )
      })}
    </River>
  )
}
