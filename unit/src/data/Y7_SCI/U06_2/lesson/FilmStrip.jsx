// A REAL FILM WITH ITS OWN SOUND, and how loud it is drawn under it as it plays (the deck's film
// player and measured loudness, film.jsx and levels.js, used as they are). When it ends the
// student answers on the strip: tap the part that …
//
//   film    { id, from, to, levels, zoom, top, filter, title }
//   photo   { src, size, keep, alt }   before and after the film
//   right   [first second, last second] of the part to tap
//   zones   its colours once it is told, [[from second, colour], …]
//   words   triples: ready, listen, label, ask, early, late, help, answer, told, why
//   mark    { at, words }   a line on the strip, there from the first miss (or if no film came)
import { useRef, useState } from 'react'
import { Play, RotateCcw } from 'lucide-react'
import { Films, Trace } from '../../../../../../classroom/content/y7-science/U06_2/film.jsx'
import { Frame, Go, Told } from '../../../../components/scenes/kit.jsx'
import { coverBox, pick3, t } from '../../../../components/scenes/kit.js'
import { worth } from '../../../../utils/soundMarks.js'
import { tapMark } from '../../../../utils/echoMarks.js'

/** The part of a film's measured loudness from second `from` to `to`. */
function part([a, b, v], from, to) {
  const at = (s) => Math.round(((s - a) / (b - a)) * (v.length - 1))
  return [from, to, v.slice(at(from), at(to) + 1)]
}

export default function FilmStrip({ lang, done, onDone, film, photo, right, zones, words, mark }) {
  const [phase, setPhase] = useState(done ? 'told' : 'ready') // ready → film → ask → told
  const [run, setRun] = useState(0)
  const [time, setTime] = useState(null)
  const [came, setCame] = useState(done) // false while no picture has come: no internet
  const [miss, setMiss] = useState(null) // { at, how }
  const misses = useRef(0)
  const after = useRef(done ? 'told' : 'ask') // where the film goes when it ends
  const [levels] = useState(() => part(film.levels, film.from, film.to))
  const rtl = lang === 'he' ? 'rtl' : undefined
  const share = (s) => ((s - film.from) / (film.to - film.from)) * 100

  const start = () => { after.current = phase === 'told' ? 'told' : 'ask'; setTime(null); setMiss(null); setRun((n) => n + 1); setPhase('film') }
  const tap = (e) => {
    if (phase !== 'ask') return
    const r = e.currentTarget.getBoundingClientRect()
    const s = film.from + ((e.clientX - r.left) / r.width) * (film.to - film.from)
    const how = tapMark(s, right)
    if (how === 'right') { setPhase('told'); setMiss(null); if (!done) onDone(worth(misses.current)); return }
    misses.current += 1
    setMiss({ at: s, how })
  }
  const told = phase === 'told'
  const playing = phase === 'film'
  const strip = told || phase === 'ask' || time != null
  return (
    <Frame lang={lang} photo done={done || told}
      ask={pick3(lang, told ? words.told : phase === 'ask' ? words.ask : playing ? words.listen : words.ready)}
      say={told ? { kind: 'good', text: pick3(lang, words.why) }
        : miss ? { kind: 'miss', text: pick3(lang, words[miss.how]) }
          : { kind: 'hint', text: playing ? t(lang, 'Listen to the end.', 'Écoute jusqu’à la fin.', 'הקשיבו עד הסוף.') : phase === 'ask' ? pick3(lang, words.help) : t(lang, 'Sound on! Press Play the film.', 'Mets le son ! Appuie sur Voir le film.', 'הדליקו את הקול! לחצו על הפעלת הסרט.') }}
      actions={phase === 'ready' || playing
        ? <Go icon={Play} disabled={playing} onClick={start}>{t(lang, 'Play the film', 'Voir le film', 'הפעלת הסרט')}</Go>
        : <Go tone="plain" icon={RotateCcw} onClick={start}>{t(lang, 'Film again', 'Revoir le film', 'שוב את הסרט')}</Go>}
      under={(box) => {
        const p = coverBox(photo.size, box, ...photo.keep)
        const f = coverBox({ w: 1600, h: 900 }, box, 0.5, film.keep ?? 0.4) // the film fills the screen, whatever its shape
        return (
          <>
            <img src={photo.src} alt={pick3(lang, photo.alt)} draggable={false} className="absolute max-w-none" style={{ left: p.x, top: p.y, width: p.w, height: p.h }} />
            <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/10 to-black/60" />
            <div className="absolute" style={{ left: f.x, top: f.y, width: f.w, height: f.h }}><Films id={film.id} clips={[{ from: film.from, to: film.to }]} on={playing ? 0 : null} run={run} lang={lang} title={pick3(lang, film.title)} zoom={film.zoom} top={film.top} filter={film.filter}
              onTime={(s) => { setCame(true); setTime(s) }} onEnd={() => { setTime(film.to); setPhase(after.current) }} /></div>
            {playing && <div className="absolute inset-x-0 top-0 z-[4] h-1/4 bg-gradient-to-b from-black/80 to-transparent" />}
          </>
        )
      }}>
      {(box) => {
        const h = Math.max(74, Math.min(190, box.h * 0.27))
        const size = Math.max(18, Math.min(34, box.w * 0.026))
        return strip && (
          <button type="button" onClick={tap} disabled={phase !== 'ask'} aria-label={pick3(lang, words.ask)} dir="ltr"
            className={`absolute inset-x-0 block bg-[#07111c]/85 ${phase === 'ask' ? 'scene-ready cursor-pointer' : ''}`} style={{ height: h, bottom: Math.max(8, box.h * 0.05) }}>
            <Trace id={`unit-${film.id}`} levels={levels} time={told || phase === 'ask' ? film.to : time} zones={told ? zones : [[film.from, '#cfe3f3']]} />
            <span dir={rtl} className="absolute bottom-full start-2 mb-1.5 rounded-full bg-black/70 px-3 py-0.5 text-sm font-black text-white sm:text-base" style={{ opacity: told ? 0 : 1 }}>{pick3(lang, words.label)}</span>
            {miss && !told && <span className="absolute inset-y-0 w-[5px] -translate-x-1/2 bg-[#ff7a6b]" style={{ left: `${share(miss.at)}%` }} />}
            {mark && (miss || told || (!came && phase === 'ask')) && (
              <span className="absolute inset-y-0 border-l-[4px] border-dashed border-white" style={{ left: `${share(mark.at)}%` }}>
                {!told && <span dir={rtl} className="absolute bottom-full left-0 mb-1.5 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-3 py-0.5 text-sm font-black text-slate-900 sm:text-lg">{pick3(lang, mark.words)}</span>}
              </span>
            )}
            {told && (
              <span className="absolute bottom-full mb-2 flex -translate-x-1/2 whitespace-nowrap" style={{ left: `${Math.min(80, Math.max(20, share((right[0] + right[1]) / 2)))}%` }}>
                <Told size={size}><span dir={rtl}>{pick3(lang, words.answer)}</span></Told>
              </span>
            )}
          </button>
        )
      }}
    </Frame>
  )
}
