// THE FIRST SCREEN OF A LESSON OF SCENES (6.1 and 6.2): a photo that fills it, the real sound wave
// of one short recording across it, and a first guess, kept and not marked. A later screen comes
// back to the guess (`notes.guess`).
//
//   photo     { src, size: { w, h }, keep: [x, y], alt }
//   words     { eyebrow, title, play, heard, question, check }   triples [en, fr, he]
//   sound     { url, trace, ms }   `trace` values −1 to 1, drawn while it plays
//   guesses   [{ id, words, right }]
import { useEffect, useMemo, useRef, useState } from 'react'
import { Volume2 } from 'lucide-react'
import { Frame, Tile } from './kit.jsx'
import { coverBox, pick3, t, useScene, useSounds } from './kit.js'
import { play } from '../../utils/soundDesk.js'

const W = 1600
const H = 300

export default function CoverScene({ lang, onDone, photo, words, sound, guesses }) {
  const { notes, keep } = useScene()
  const sounds = useSounds({ hit: sound.url })
  const [n, setN] = useState(0)
  const [guess, setGuess] = useState(notes.guess ?? null)
  const line = useRef(null)
  const trace = useMemo(() => sound.trace.map((v, i) => `${i ? 'L' : 'M'}${((i / (sound.trace.length - 1)) * W).toFixed(1)} ${(H / 2 - v * 132).toFixed(1)}`).join(''), [sound.trace])
  const hit = () => { play(sounds.hit, { loud: 1 }); setN((k) => k + 1) }
  useEffect(() => {
    if (!n || !line.current) return
    line.current.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: sound.ms })
  }, [n, sound.ms])
  const pick = (g) => { setGuess(g); keep('guess', g); onDone(0, { guess: g }) }
  const heard = n > 0 || guess != null
  const rtl = lang === 'he' ? 'rtl' : undefined

  return (
    <Frame lang={lang} photo done={guess != null}
      say={{ kind: 'hint', text: guess != null ? pick3(lang, words.check)
        : heard ? t(lang, 'Just guess. It is not marked.', 'Devine. Ce n’est pas noté.', 'רק ניחוש. אין על זה ציון.')
          : t(lang, 'Sound on! Tap the green wave.', 'Mets le son ! Touche l’onde verte.', 'הדליקו את הקול! לחצו על הגל הירוק.') }}
      under={(box) => {
        const p = coverBox(photo.size, box, ...photo.keep)
        return (
          <>
            <img src={photo.src} alt={pick3(lang, photo.alt)} draggable={false} className="absolute max-w-none" style={{ left: p.x, top: p.y, width: p.w, height: p.h }} />
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/10 to-black/80" />
          </>
        )
      }}>
      {(box) => {
        const upright = box.w < box.h * 1.05
        const big = Math.min(box.w * (upright ? 0.17 : 0.095), box.h * 0.22, (box.w * 1.62) / pick3(lang, words.title).length)
        return (
          <div className="flex h-full flex-col justify-between">
            <div dir={rtl} className="px-5 pt-3 sm:px-10 sm:pt-6 short:!pt-2" style={{ textShadow: '0 4px 24px rgba(0,0,0,.85), 0 1px 3px rgba(0,0,0,.9)' }}>
              <div className="text-xs font-black uppercase tracking-[0.18em] text-white/90 sm:text-base">{pick3(lang, words.eyebrow)}</div>
              <h1 className="font-black leading-[0.98] tracking-tight" style={{ fontSize: big }}>{pick3(lang, words.title)}</h1>
            </div>

            <button type="button" onClick={hit} disabled={!sounds.hit} aria-label={pick3(lang, words.play)}
              className="relative block w-full bg-[#06140c]/70 text-start" style={{ height: Math.max(84, box.h * (heard ? 0.24 : 0.34)), transition: 'height .5s' }}>
              <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
                <line x1="0" x2={W} y1={H / 2} y2={H / 2} stroke="#3fae6a" strokeOpacity="0.5" strokeWidth="2" vectorEffect="non-scaling-stroke" />
                <path ref={line} d={trace} fill="none" stroke="#5dff9c" strokeWidth="4" strokeLinejoin="round" vectorEffect="non-scaling-stroke" pathLength="1" strokeDasharray="1" style={{ filter: 'drop-shadow(0 0 6px #2bff7a)' }} />
              </svg>
              <span dir={rtl} className={`absolute bottom-2 end-3 flex items-center gap-2 rounded-full px-4 py-2 text-sm font-black sm:text-lg short:!py-1 short:!text-sm ${heard ? 'bg-black/60 text-[#8dffbb]' : 'scene-ready bg-[#c25e12] text-white'}`}>
                <Volume2 className="h-[1.2em] w-[1.2em]" strokeWidth={3} />
                {pick3(lang, heard ? words.heard : words.play)}
              </span>
            </button>

            <div dir={rtl} className="px-4 pb-4 pt-3 sm:px-10 sm:pb-6 short:!pb-2 short:!pt-1.5" style={{ minHeight: upright ? 250 : 150 }}>
              {heard && (
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <h2 className="mb-3 text-balance text-xl font-black leading-tight sm:text-3xl short:!mb-1.5 short:!text-lg" style={{ textShadow: '0 2px 12px rgba(0,0,0,.9)' }}>{pick3(lang, words.question)}</h2>
                  <div className={`grid gap-2.5 sm:gap-4 ${upright ? '' : 'grid-cols-3'}`}>
                    {guesses.map((g) => <Tile key={g.id} state={guess === g.id ? 'picked' : guess != null ? 'faded' : 'idle'} onClick={() => pick(g.id)}>{pick3(lang, g.words)}</Tile>)}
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
