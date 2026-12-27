// SCREEN 9. A real lake of molten rock (Erta Ale, Ethiopia). The student taps some molten rock and then a
// solid piece, on the photo: the picture's own colour at that point decides. Then the real film,
// silent and speeded up: the black pieces ride on the molten rock, as the plates do.
// The film is the classroom deck's, shown from YouTube; without the internet the photo stays.
import { useEffect, useRef, useState } from 'react'
import { Check, Film, LoaderCircle, Play, WifiOff } from 'lucide-react'
import lake from '../../../../../../classroom/content/y7-science/U06_3/images/lava-lake.jpg'
import { FilmLoop } from '../../../../../../classroom/content/y7-science/U06_1/filmloop.jsx'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { coverBox, t, useLater } from '../../../../components/scenes/kit.js'
import { glows, inLake, worth } from '../../../../utils/earthMarks.js'

const SIZE = { w: 1600, h: 900 }
const FILM = { yt: 'PZjPGdXMMso', from: 12, to: 24.5, zoom: 1.42, x: 0.5, y: 0.56 }

/** The photo's colours, small, to look one up: at(x, y) with x and y 0 to 1. */
function usePixels(src) {
  const ref = useRef(null)
  useEffect(() => {
    const img = new Image()
    img.onload = () => {
      const c = document.createElement('canvas')
      c.width = 400; c.height = 225
      const g = c.getContext('2d', { willReadFrequently: true })
      g.drawImage(img, 0, 0, 400, 225)
      ref.current = g.getImageData(0, 0, 400, 225).data
    }
    img.src = src
  }, [src])
  return (x, y) => { const k = 4 * (Math.min(224, Math.floor(y * 225)) * 400 + Math.min(399, Math.floor(x * 400))); return ref.current ? [...ref.current.slice(k, k + 3)] : null }
}

export function Lake({ lang, done, onDone }) {
  const [phase, setPhase] = useState(done ? 'told' : 'molten') // molten → solid → ready → film → told
  const [pins, setPins] = useState([]) // where the two right taps were, parts of the photo
  const [miss, setMiss] = useState(null)
  const [film, setFilm] = useState('loading')
  const misses = useRef(0)
  const got = useRef(0)
  const colour = usePixels(lake)
  const holder = useRef(null)
  const { later } = useLater()
  // YouTube writes its own subtitles on a silent film: turn them off
  useEffect(() => {
    const id = setInterval(() => holder.current?.querySelectorAll('iframe').forEach((f) => f.contentWindow?.postMessage(JSON.stringify({ event: 'command', func: 'unloadModule', args: ['captions'] }), 'https://www.youtube-nocookie.com')), 700)
    return () => clearInterval(id)
  }, [])
  // the film has been seen for a few seconds (or cannot come): the screen is finished
  const over = phase === 'film' && film !== 'loading'
  useEffect(() => {
    if (!over) return
    later(film === 'ready' ? 7000 : 1500, () => { setPhase('told'); onDone(got.current) })
  }, [over]) // eslint-disable-line react-hooks/exhaustive-deps

  const tap = (x, y) => {
    if (phase !== 'molten' && phase !== 'solid') return
    // a finger is wide: molten if anything just under it glows, solid if nothing right under it does
    const near = [[0, 0], [0.012, 0], [-0.012, 0], [0, 0.02], [0, -0.02]].map(([a, b]) => colour(x + a, y + b)).filter(Boolean)
    if (!near.length) return
    const hot = phase === 'molten' ? near.some(glows) : glows(near[0])
    if (!inLake(x, y)) { setMiss({ x, y, how: 'wall' }); return } // not counted
    if (hot !== (phase === 'molten')) { misses.current += 1; setMiss({ x, y, how: phase }); return }
    got.current += worth(misses.current)
    misses.current = 0
    setMiss(null); setPins((l) => [...l, { x, y, is: phase }])
    setPhase(phase === 'molten' ? 'solid' : 'ready')
  }
  const told = phase === 'told'
  const playing = phase === 'film' || told
  return (
    <Frame lang={lang} photo done={done || told}
      ask={told ? t(lang, 'The Earth’s crust is in pieces too. They ride on hot rock that flows.', 'La croûte terrestre est aussi en morceaux, portés par la roche chaude qui coule.', 'גם הקרום של כדור הארץ שבור לחתיכות. הן נעות על סלע חם שזורם.')
        : phase === 'film' ? t(lang, 'Watch one black piece.', 'Suis un morceau noir.', 'עקבו אחרי חתיכה שחורה אחת.')
          : phase === 'ready' ? t(lang, 'What will the solid pieces do?', 'Que vont faire les morceaux solides ?', 'מה יעשו החתיכות המוצקות?')
            : phase === 'solid' ? t(lang, 'Now tap a piece of solid rock on the lake.', 'Touche maintenant un morceau de roche solide sur le lac.', 'עכשיו לחצו על חתיכה של סלע מוצק באגם.')
              : t(lang, 'This lake is not water. It is rock! Tap some molten rock.', 'Ce lac n’est pas de l’eau. C’est de la roche ! Touche de la roche en fusion.', 'האגם הזה הוא לא מים. הוא סלע! לחצו על סלע מותך.')}
      say={told ? { kind: 'good', text: t(lang, 'So that is how the land moves. Wegener never knew.', 'Voilà comment les terres bougent. Wegener ne l’a jamais su.', 'אז ככה היבשה זזה. וגנר אף פעם לא ידע.') }
        : miss ? { kind: 'miss', text: miss.how === 'wall' ? t(lang, 'That is the wall round the lake. Tap on the lake.', 'Ça, c’est la paroi autour du lac. Touche le lac.', 'זה הקיר שסביב האגם. לחצו על האגם.')
          : miss.how === 'molten' ? t(lang, 'The black pieces are solid rock. Molten rock is so hot that it glows.', 'Les morceaux noirs sont de la roche solide. La roche en fusion est si chaude qu’elle brille.', 'החתיכות השחורות הן סלע מוצק. סלע מותך כל כך חם שהוא זוהר.')
            : t(lang, 'That is molten rock: it glows. The black pieces are solid rock.', 'Ça, c’est de la roche en fusion : elle brille. Les morceaux noirs sont de la roche solide.', 'זה סלע מותך: הוא זוהר. החתיכות השחורות הן סלע מוצק.') }
          : { kind: 'hint', text: phase === 'film' ? (film === 'ready' ? t(lang, 'A real film from Ethiopia, speeded up. It has no sound.', 'Un vrai film d’Éthiopie, accéléré. Il n’a pas de son.', 'סרט אמיתי מאתיופיה, מואץ. אין בו קול.') : film === 'trouble' ? t(lang, 'The film needs the internet. In it, the black pieces move.', 'Le film a besoin d’internet. Dedans, les morceaux noirs bougent.', 'הסרט צריך אינטרנט. בסרט החתיכות השחורות זזות.') : t(lang, 'The film is coming…', 'Le film arrive…', 'הסרט מגיע…'))
            : phase === 'ready' ? t(lang, 'Think first. Then press Play the film.', 'Réfléchis d’abord. Puis appuie sur Voir le film.', 'קודם תחשבו. אחר כך לחצו על הפעלת הסרט.')
              : t(lang, 'Molten means so hot that it is liquid.', 'En fusion : si chaud que c’est liquide.', 'מותך פירושו כל כך חם שהוא נוזלי.') }}
      actions={phase === 'ready' || phase === 'film' ? <Go icon={Play} disabled={phase === 'film'} onClick={() => setPhase('film')}>{t(lang, 'Play the film', 'Voir le film', 'הפעלת הסרט')}</Go> : null}
      under={(box) => {
        const p = coverBox(SIZE, box, 0.47, 0.62)
        const f = coverBox(SIZE, box, 0.5, 0.5)
        const asking = phase === 'molten' || phase === 'solid'
        return (
          <>
            <div ref={holder} className="absolute" style={{ left: f.x, top: f.y, width: f.w, height: f.h }}><FilmLoop film={FILM} title={t(lang, 'A lake of molten rock', 'Un lac de roche en fusion', 'אגם של סלע מותך')} onChange={setFilm} /></div>
            <button type="button" tabIndex={asking ? 0 : -1} aria-label={t(lang, 'A lake of molten rock at night. Its black top is broken into pieces', 'Un lac de roche en fusion la nuit. Sa surface noire est cassée en morceaux', 'אגם של סלע מותך בלילה. פני האגם השחורים שבורים לחתיכות')}
              onClick={(e) => { const r = e.currentTarget.getBoundingClientRect(); tap((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height) }}
              className={`absolute max-w-none transition-opacity duration-700 ${asking ? 'cursor-crosshair' : 'pointer-events-none'}`} style={{ left: p.x, top: p.y, width: p.w, height: p.h, opacity: playing && film === 'ready' ? 0 : 1 }}>
              <img src={lake} alt="" draggable={false} className="absolute inset-0 h-full w-full" />
              {pins.map((q) => (
                <span key={q.is} dir={lang === 'he' ? 'rtl' : undefined} className="absolute flex -translate-x-1/2 -translate-y-[1.15em] flex-col items-center animate-in zoom-in-50 duration-300" style={{ left: `${q.x * 100}%`, top: `${q.y * 100}%` }}>
                  <span className="flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#3d7a1c] px-3 py-1 text-base font-black text-white shadow-xl sm:text-2xl short:!text-sm"><Check className="h-[1em] w-[1em]" strokeWidth={4} aria-hidden="true" />{q.is === 'molten' ? t(lang, 'molten', 'en fusion', 'מותך') : t(lang, 'solid', 'solide', 'מוצק')}</span>
                </span>
              ))}
              {miss && asking && <span className="absolute h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border-[5px] border-[#ff7a6b] animate-in zoom-in duration-200" style={{ left: `${miss.x * 100}%`, top: `${miss.y * 100}%` }} />}
            </button>
            <div className="pointer-events-none absolute inset-x-0 top-0 h-2/5 bg-gradient-to-b from-black/85 to-transparent" />
          </>
        )
      }}>
      {() => playing && (
        <span dir={lang === 'he' ? 'rtl' : undefined} className="absolute bottom-3 start-3 flex items-center gap-2 rounded-full bg-black/75 px-4 py-1.5 text-sm font-black text-white sm:text-lg short:!py-1 short:!text-xs">
          {film === 'ready' ? <Film className="h-[1.1em] w-[1.1em] text-[#ffc800]" /> : film === 'trouble' ? <WifiOff className="h-[1.1em] w-[1.1em] text-[#ffc800]" /> : <LoaderCircle className="h-[1.1em] w-[1.1em] animate-spin text-[#ffc800]" />}
          {film === 'trouble' ? t(lang, 'This film needs the internet', 'Ce film a besoin d’internet', 'הסרט הזה צריך אינטרנט') : t(lang, 'Erta Ale, Ethiopia · real film', 'Erta Ale, Éthiopie · vrai film', 'ארטה אלה, אתיופיה · סרט אמיתי')}
        </span>
      )}
    </Frame>
  )
}
