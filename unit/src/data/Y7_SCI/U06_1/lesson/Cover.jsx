// SCREEN 1. The classroom deck's title: the drummer, and the real sound wave of one drum hit.
// Tap the wave to hear it. Then a first guess, kept and not marked: what went from the drum to
// your ear? Screen 6 comes back to it.
import { useEffect, useRef, useState } from 'react'
import { Volume2 } from 'lucide-react'
import { DRUM_HIT } from '../../../../../../classroom/content/y7-science/U06_1/drumwave.js'
import drummer from '../../../../../../classroom/content/y7-science/U06_1/images/drummer.jpg'
import drumHit from '../media/drumhit.mp3'
import { Frame, Tile } from '../../../../components/scenes/kit.jsx'
import { coverBox, t, useScene, useSounds } from '../../../../components/scenes/kit.js'
import { play } from '../../../../utils/soundDesk.js'
import { GUESSES } from './guesses.js'

const W = 1600
const H = 300
const TRACE = DRUM_HIT.map((v, i) => `${i ? 'L' : 'M'}${((i / (DRUM_HIT.length - 1)) * W).toFixed(1)} ${(H / 2 - v * 132).toFixed(1)}`).join('')

export function Cover({ lang, onDone }) {
  const { notes, keep } = useScene()
  const sounds = useSounds({ hit: drumHit })
  const [n, setN] = useState(0)
  const [guess, setGuess] = useState(notes.guess ?? null)
  const line = useRef(null)
  const hit = () => { play(sounds.hit, { loud: 1 }); setN((k) => k + 1) }
  useEffect(() => {
    if (!n || !line.current) return
    line.current.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 1100 })
  }, [n])
  const pick = (g) => { setGuess(g); keep('guess', g); onDone(0, { guess: g }) }
  const heard = n > 0 || guess != null

  return (
    <Frame lang={lang} photo done={guess != null}
      say={guess != null
        ? { kind: 'hint', text: t(lang, 'That is your first guess. You will check it on screen 6.', 'C’est ta première idée. Tu la vérifieras à l’écran 6.', 'זה הניחוש הראשון שלכם. תבדקו אותו במסך 6.') }
        : { kind: 'hint', text: heard ? t(lang, 'Just guess. It is not marked.', 'Devine. Ce n’est pas noté.', 'רק ניחוש. אין על זה ציון.') : t(lang, 'Sound on! Tap the green wave.', 'Mets le son ! Touche l’onde verte.', 'הדליקו את הקול! לחצו על הגל הירוק.') }}
      under={(box) => {
        const p = coverBox({ w: 1920, h: 1278 }, box, 0.55, 0.42)
        return (
          <>
            <img src={drummer} alt={t(lang, 'A drummer about to hit a big drum', 'Un joueur de tambour va frapper un grand tambour', 'מתופף עומד להכות בתוף גדול')} draggable={false} className="absolute max-w-none" style={{ left: p.x, top: p.y, width: p.w, height: p.h }} />
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/10 to-black/80" />
          </>
        )
      }}>
      {(box) => {
        const upright = box.w < box.h * 1.05
        const big = Math.min(box.w * (upright ? 0.17 : 0.095), box.h * 0.22)
        return (
          <div className="flex h-full flex-col justify-between">
            <div dir={lang === 'he' ? 'rtl' : undefined} className="px-5 pt-3 sm:px-10 sm:pt-6 short:!pt-2" style={{ textShadow: '0 4px 24px rgba(0,0,0,.85), 0 1px 3px rgba(0,0,0,.9)' }}>
              <div className="text-xs font-black uppercase tracking-[0.18em] text-white/90 sm:text-base">{t(lang, 'Year 7 Science · 6.1', 'Sciences 7e année · 6.1', 'מדעים · Year 7 · 6.1')}</div>
              <h1 className="font-black leading-[0.98] tracking-tight" style={{ fontSize: big }}>{t(lang, 'Sound Waves', 'Les ondes sonores', 'גלי קול')}</h1>
            </div>

            <button type="button" onClick={hit} disabled={!sounds.hit} aria-label={t(lang, 'Play one drum hit', 'Jouer un coup de tambour', 'השמעת מכת תוף אחת')}
              className="relative block w-full bg-[#06140c]/70 text-start" style={{ height: Math.max(84, box.h * (heard ? 0.24 : 0.34)), transition: 'height .5s' }}>
              <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
                <line x1="0" x2={W} y1={H / 2} y2={H / 2} stroke="#3fae6a" strokeOpacity="0.5" strokeWidth="2" vectorEffect="non-scaling-stroke" />
                <path ref={line} d={TRACE} fill="none" stroke="#5dff9c" strokeWidth="4" strokeLinejoin="round" vectorEffect="non-scaling-stroke" pathLength="1" strokeDasharray="1" style={{ filter: 'drop-shadow(0 0 6px #2bff7a)' }} />
              </svg>
              <span dir={lang === 'he' ? 'rtl' : undefined} className={`absolute bottom-2 end-3 flex items-center gap-2 rounded-full px-4 py-2 text-sm font-black sm:text-lg short:!py-1 short:!text-sm ${heard ? 'bg-black/60 text-[#8dffbb]' : 'scene-ready bg-[#c25e12] text-white'}`}>
                <Volume2 className="h-[1.2em] w-[1.2em]" strokeWidth={3} />
                {heard ? t(lang, 'One drum hit: its real sound wave', 'Un coup de tambour : sa vraie onde', 'מכת תוף אחת: הגל האמיתי שלה') : t(lang, 'Tap to hear one drum hit', 'Touche pour écouter un coup', 'לחצו כדי לשמוע מכת תוף')}
              </span>
            </button>

            <div dir={lang === 'he' ? 'rtl' : undefined} className="px-4 pb-4 pt-3 sm:px-10 sm:pb-6 short:!pb-2 short:!pt-1.5" style={{ minHeight: upright ? 250 : 150 }}>
              {heard && (
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <h2 className="mb-3 text-balance text-xl font-black leading-tight sm:text-3xl short:!mb-1.5 short:!text-lg" style={{ textShadow: '0 2px 12px rgba(0,0,0,.9)' }}>
                    {t(lang, 'The drum is far away. What travelled from the drum to your ear?', 'Le tambour est loin. Qu’est-ce qui a voyagé du tambour à ton oreille ?', 'התוף רחוק. מה עבר מהתוף עד האוזן שלכם?')}
                  </h2>
                  <div className={`grid gap-2.5 sm:gap-4 ${upright ? '' : 'grid-cols-3'}`}>
                    {GUESSES.map((g) => <Tile key={g.id} state={guess === g.id ? 'picked' : guess != null ? 'faded' : 'idle'} onClick={() => pick(g.id)}>{t(lang, ...g.words)}</Tile>)}
                  </div>
                </div>
              )}
            </div>
          </div>
        )
      }}
    </Frame>
  )
}
