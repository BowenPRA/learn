// THE SIXTEEN PADS, one for each beat of a bar: two rows of eight, or four of four on a phone.
//   looks   { [beat]: 'right' | 'wrong' | 'gone' | a colour }   a colour is a beat that plays
//   under   { [beat]: [colours] }   small lights: what else plays on that beat
//   at      the beat being heard
import { t } from '../../../../components/scenes/kit.js'

export default function Pads({ box, looks = {}, under = {}, at, onTap, lang }) {
  const upright = box.w < box.h * 1.15
  const cols = upright ? 4 : 8
  const rows = 16 / cols
  const gap = Math.max(7, Math.min(16, box.w * 0.011))
  const w = Math.min(150, (box.w - gap * (cols + 1)) / cols)
  const h = Math.min(w * 1.02, (box.h - gap * (rows - 1)) / rows)
  return (
    <div dir="ltr" className="grid shrink-0 select-none" style={{ gridTemplateColumns: `repeat(${cols}, ${w}px)`, gap }}>
      {Array.from({ length: 16 }, (_, i) => {
        const v = i + 1
        const look = looks[v]
        const now = at === v
        const colour = look && look[0] === '#' ? look : null
        const back = look === 'right' ? '#3d7a1c' : look === 'wrong' ? '#7f1d1d' : colour ? `${colour}` : '#1f2b3a'
        const edge = look === 'right' ? '#7bdc3a' : look === 'wrong' ? '#f87171' : colour || (look === 'gone' ? '#64748b' : '#334459')
        return (
          <button key={v} type="button" data-beat={v} onClick={() => onTap?.(v)} disabled={!onTap} aria-label={t(lang, `Beat ${v}`, `Temps ${v}`, `פעימה ${v}`)}
            className={`relative flex items-center justify-center font-black tabular-nums leading-none transition-[transform,background-color] duration-100 ${onTap ? 'hover:brightness-125 active:scale-95' : ''}`}
            style={{ width: w, height: h, borderRadius: w * 0.17, border: `${Math.max(3, w * 0.028)}px ${look === 'gone' ? 'dashed' : 'solid'} ${now ? '#ffffff' : edge}`, background: back, color: colour ? '#0b151d' : look ? '#ffffff' : '#a9bacb', fontSize: Math.min(w, h) * 0.38, boxShadow: now ? `0 0 ${w * 0.3}px ${look ? edge : '#7fd4ff88'}` : 'none', transform: now && look && look !== 'gone' ? 'scale(1.06)' : undefined }}>
            {v}
            {under[v]?.length > 0 && <span className="absolute inset-x-0 flex justify-center" style={{ bottom: h * 0.1, gap: w * 0.05 }}>{under[v].map((c) => <span key={c} className="rounded-full" style={{ width: w * 0.1, height: w * 0.1, background: c }} />)}</span>}
          </button>
        )
      })}
    </div>
  )
}
