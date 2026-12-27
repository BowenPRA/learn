// SCREEN 1. Everest, a real photo that fills the page. A lens on its top shows the rock up there: with
// sea animals in it. How did they get up there? A first guess, kept and not marked; screen 11 comes back to it.
import { useState } from 'react'
import { Search } from 'lucide-react'
import everest from '../../../../../../classroom/content/y7-science/U06_4/images/everest.jpg'
import { Frame, Go, Tile } from '../../../../components/scenes/kit.jsx'
import { coverBox, pick3, t, useScene } from '../../../../components/scenes/kit.js'
import { GUESSES } from './guesses.js'
import { ART } from '../planet/sprites.js'

const SHADOW = { textShadow: '0 4px 24px rgba(0,0,0,.9), 0 1px 3px rgba(0,0,0,.9)' }
const TOP = [0.555, 0.1] // where the top of Everest is in the photo
/** Grey rock with the rings of sea lilies and a shell in it. */
const RINGS = [[52, 60, 15], [150, 44, 12], [84, 128, 18], [40, 150, 11], [158, 150, 15], [120, 172, 10], [104, 40, 9], [170, 96, 10], [22, 104, 9]]
export const Fossils = () => (
  <>
    <rect width="200" height="200" fill="#a7a39b" />
    <path d="M0 38 Q60 28 110 42 T200 34 M0 92 Q70 82 200 98 M0 140 Q90 128 200 146 M0 182 Q80 172 200 186" stroke="#8a867e" strokeWidth="5" fill="none" />
    <path d="M18 14 L60 24 M130 14 L176 22 M8 74 L30 70 M176 122 L196 126 M60 186 L92 192" stroke="#c6c2b9" strokeWidth="4" strokeLinecap="round" />
    {RINGS.map(([x, y, r]) => <g key={x}><circle cx={x} cy={y} r={r} fill="#ddd6c6" stroke="#5e5a52" strokeWidth="3" />{Array.from({ length: 10 }, (_, i) => { const a = (i * Math.PI) / 5; return <path key={i} d={`M${x + Math.cos(a) * r * 0.45} ${y + Math.sin(a) * r * 0.45}L${x + Math.cos(a) * r * 0.86} ${y + Math.sin(a) * r * 0.86}`} stroke="#8b8474" strokeWidth="2" /> })}<circle cx={x} cy={y} r={r * 0.26} fill="#6d685f" /></g>)}
    <g transform="translate(92 66) scale(.52) rotate(14 50 50)" style={{ filter: 'grayscale(.75)' }} dangerouslySetInnerHTML={{ __html: ART.shell }} />
  </>
)

export function Cover({ lang, onDone }) {
  const { notes, keep } = useScene()
  const [guess, setGuess] = useState(notes.guess ?? null)
  const [near, setNear] = useState(guess != null)
  const rtl = lang === 'he' ? 'rtl' : undefined
  const pick = (g) => { setGuess(g); keep('guess', g); onDone(0, { guess: g }) }
  return (
    <Frame lang={lang} photo done={guess != null}
      say={{ kind: 'hint', text: guess != null ? t(lang, 'That is your first guess. You will check it on screen 11.', 'C’est ta première idée. Tu la vérifieras à l’écran 11.', 'זה הניחוש הראשון שלכם. תבדקו אותו במסך 11.')
        : near ? t(lang, 'Just guess. It is not marked.', 'Devine. Ce n’est pas noté.', 'רק ניחוש. אין על זה ציון.')
          : t(lang, 'Everest is 8849 m high. Press Look closer.', 'L’Everest mesure 8849 m. Appuie sur Regarder de près.', 'גובה האוורסט 8849 מטר. לחצו על להסתכל מקרוב.') }}
      actions={near ? null : <Go icon={Search} onClick={() => setNear(true)}>{t(lang, 'Look closer', 'Regarder de près', 'להסתכל מקרוב')}</Go>}
      under={(box) => {
        const upright = box.w < box.h * 1.05
        const p = coverBox({ w: 1600, h: 958 }, box, upright ? 0.56 : 0.5, 0.12)
        const x = p.x + TOP[0] * p.w, y = p.y + TOP[1] * p.h
        const d = upright ? Math.min(box.w * 0.52, box.h * 0.28) : Math.min(box.h * 0.52, box.w * 0.27)
        const back = lang === 'he' // the title stands on the right, so the lens goes to the left
        const cx = upright ? box.w * (back ? 0.3 : 0.7) : back ? Math.max(d * 0.62, x - d * 0.95) : Math.min(box.w - d * 0.62, x + d * 0.95), cy = upright ? box.h * 0.36 : Math.max(d * 0.6, y + d * 0.42)
        return (
          <>
            <img src={everest} alt={t(lang, 'The top of Mount Everest', 'Le sommet de l’Everest', 'פסגת האוורסט')} draggable={false} className="absolute max-w-none" style={{ left: p.x, top: p.y, width: p.w, height: p.h }} />
            <div className={`absolute inset-0 bg-gradient-to-b ${upright ? 'from-black/55 via-transparent to-black/85' : 'from-black/40 via-transparent to-black/60'}`} />
            {near && (
              <svg className="absolute inset-0 h-full w-full" aria-label={t(lang, 'The rock at the top, close up: a drawing with small round sea animals and a shell in it', 'La roche du sommet de près : un dessin avec de petits animaux marins ronds et un coquillage', 'הסלע שבפסגה מקרוב: ציור עם בעלי חיים קטנים ועגולים מהים וצדף')} role="img">
                <path d={`M${x} ${y}L${cx - (back ? -1 : 1) * d * 0.42} ${cy - d * 0.28}M${x} ${y}L${cx - (back ? -1 : 1) * d * 0.2} ${cy + d * 0.46}`} stroke="#fff" strokeWidth="3" />
                <circle cx={x} cy={y} r="9" fill="none" stroke="#fff" strokeWidth="4" />
                <g className="animate-in zoom-in-50 fade-in duration-700" style={{ transformOrigin: `${cx}px ${cy}px` }}>
                  <clipPath id="lens64"><circle cx={cx} cy={cy} r={d / 2} /></clipPath>
                  <g clipPath="url(#lens64)"><g transform={`translate(${cx - d / 2} ${cy - d / 2}) scale(${d / 200})`}><Fossils /></g></g>
                  <circle cx={cx} cy={cy} r={d / 2} fill="none" stroke="#fff" strokeWidth="8" /><circle cx={cx} cy={cy} r={d / 2 + 5} fill="none" stroke="#07111c" strokeWidth="2" />
                  <text x={cx} y={cy + d / 2 - 14} textAnchor="middle" fontSize={d * 0.075} fontWeight="800" fill="#fff" stroke="#07111c" strokeWidth="4" paintOrder="stroke" direction={rtl}>{t(lang, 'a drawing', 'un dessin', 'ציור')}</text>
                </g>
              </svg>
            )}
          </>
        )
      }}>
      {(box) => {
        const upright = box.w < box.h * 1.05
        const words = t(lang, 'Changes in the Earth', 'Les changements de la Terre', 'שינויים בכדור הארץ')
        return (
          <div dir={rtl} className="flex h-full flex-col justify-between px-5 pb-4 pt-4 sm:px-10 sm:pb-7 sm:pt-7 short:!pb-2 short:!pt-2">
            <div style={{ ...SHADOW, maxWidth: upright ? undefined : box.w * 0.44 }}>
              <div className="text-xs font-black uppercase tracking-[0.18em] text-white/90 sm:text-base short:!text-[10px]">{t(lang, 'Year 7 Science · 6.4', 'Sciences 7e année · 6.4', 'מדעים · Year 7 · 6.4')}</div>
              <h1 className="font-black leading-[1.02] tracking-tight" style={{ fontSize: upright ? Math.min(box.w * 0.115, box.h * 0.09) : Math.min(box.w * 0.06, box.h * 0.15) }}>{words}</h1>
            </div>
            {near && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
                <h2 className="mb-3 text-balance text-xl font-black leading-tight sm:text-3xl short:!mb-1.5 short:!text-lg" style={{ ...SHADOW, maxWidth: upright ? undefined : box.w * 0.6 }}>{t(lang, 'The rock at the top of Everest has fossils of sea animals. How did they get up there?', 'La roche au sommet de l’Everest a des fossiles d’animaux marins. Comment sont‑ils arrivés là-haut ?', 'בסלע שבפסגת האוורסט יש מאובנים של בעלי חיים מהים. איך הם הגיעו לשם?')}</h2>
                <div className={`grid gap-2.5 sm:gap-4 ${upright ? '' : 'grid-cols-3'}`}>{GUESSES.map((g) => <Tile key={g.id} state={guess === g.id ? 'picked' : guess != null ? 'faded' : 'idle'} onClick={() => pick(g.id)}>{pick3(lang, g.words)}</Tile>)}</div>
              </div>
            )}
          </div>
        )
      }}
    </Frame>
  )
}
