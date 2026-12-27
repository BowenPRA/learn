// SCREEN 7. How far is the storm? (the classroom deck's slide 10). A flash; the student starts
// counting and presses when they HEAR the thunder, a real recording. Then how far away it is,
// typed. Then one more flash with a shorter wait: nearer, or going away?
import { useRef, useState } from 'react'
import { Check, Ear, Zap } from 'lucide-react'
import stormPic from '../../../../../../classroom/content/y7-science/U06_1/images/lightning.jpg'
import thunder from '../media/thunder.mp3'
import { Frame, Go, Told } from '../../../../components/scenes/kit.jsx'
import { coverBox, t, useFrames, useLater, useSounds } from '../../../../components/scenes/kit.js'
import { audio, play, stopAll } from '../../../../utils/soundDesk.js'
import { worth } from '../../../../utils/soundMarks.js'

const SPEED = 343
const FIRST = 4 // seconds from the flash to the thunder
const SECOND = 2
const SHADOW = { textShadow: '0 4px 24px rgba(0,0,0,.9), 0 1px 3px rgba(0,0,0,.95)' }

export function Storm({ lang, done, data, onDone }) {
  const sounds = useSounds({ thunder })
  const { later, clear } = useLater()
  // ready → wait → sum → near → wait2 → which → told
  const [phase, setPhase] = useState(done ? 'told' : 'ready')
  const [flash, setFlash] = useState(0)
  const [boom, setBoom] = useState(0)
  const [heard, setHeard] = useState(null) // seconds on the student's own count
  const [typed, setTyped] = useState('')
  const [note, setNote] = useState(null)
  const misses = useRef(0)
  const marks = useRef(data?.marks || [0, 0])
  const t0 = useRef(0)
  const face = useRef(null)
  useFrames(() => { if (face.current && phase === 'wait') face.current.textContent = ((performance.now() - t0.current) / 1000).toFixed(1) })

  const strike = (seconds, next) => {
    clear(); stopAll(); audio()
    setFlash((n) => n + 1); setNote(null)
    t0.current = performance.now()
    setPhase(next)
    later(seconds * 1000, () => { play(sounds.thunder, { loud: 1 }); setBoom((n) => n + 1) })
  }
  const stop = () => {
    const s = (performance.now() - t0.current) / 1000
    if (s < FIRST) {
      clear(); stopAll()
      setPhase('ready'); setNote({ kind: 'miss', text: t(lang, 'Too early: the thunder had not come yet. Try again.', 'Trop tôt : le tonnerre n’était pas encore là. Réessaie.', 'מוקדם מדי: הרעם עוד לא הגיע. נסו שוב.') })
      return
    }
    setHeard(s); setPhase('sum'); setNote(null)
  }
  const check = (e) => {
    e?.preventDefault()
    const v = Number(typed.replace(/[\s,]/g, ''))
    if (!typed.trim() || !Number.isFinite(v)) return
    // from their own count or from the round number of seconds
    const ok = (Math.abs(v - FIRST * SPEED) <= 20) || (Math.abs(v - Number(heard?.toFixed(1)) * SPEED) <= 8)
    if (ok) {
      marks.current = [worth(misses.current), 0]
      misses.current = 0
      setPhase('near'); setNote(null)
      return
    }
    misses.current += 1
    setNote({ kind: 'miss', text: Math.abs(v - SPEED) < 1 || Math.abs(v - (SPEED + FIRST)) < 1
      ? t(lang, 'That is one second. The sound travelled for 4 seconds.', 'Ça, c’est pour une seconde. Le son a voyagé pendant 4 secondes.', 'זה לשנייה אחת. הקול נע במשך 4 שניות.')
      : misses.current > 1
        ? t(lang, '343 m in the first second, 343 m in the next, and so on, 4 times.', '343 m la première seconde, 343 m la suivante, etc., 4 fois.', '343 m בשנייה הראשונה, 343 m בשנייה הבאה, וכך הלאה, 4 פעמים.')
        : t(lang, 'Not yet. How far does sound go in 1 second? And in 4?', 'Pas encore. Quelle distance en 1 seconde ? Et en 4 ?', 'עוד לא. כמה רחוק הקול מגיע בשנייה אחת? ובארבע?') })
  }
  const choose = (nearer) => {
    if (!nearer) { misses.current += 1; setNote({ kind: 'miss', text: t(lang, 'This time you waited only 2 seconds. Did the sound travel further, or less far?', 'Cette fois, tu as attendu 2 secondes seulement. Le son a-t-il voyagé plus loin, ou moins loin ?', 'הפעם חיכיתם רק 2 שניות. הקול עבר דרך ארוכה יותר, או קצרה יותר?') }); return }
    marks.current = [marks.current[0], worth(misses.current)]
    setPhase('told'); setNote(null)
    onDone(marks.current[0] + marks.current[1], { marks: marks.current })
  }

  const ask = {
    ready: t(lang, 'How far away is the storm?', 'À quelle distance est l’orage ?', 'כמה רחוקה הסערה?'),
    wait: t(lang, 'Press the moment you hear the thunder!', 'Appuie dès que tu entends le tonnerre !', 'לחצו ברגע שאתם שומעים את הרעם!'),
    sum: t(lang, 'Sound goes 343 metres every second. How far away is the storm?', 'Le son parcourt 343 mètres chaque seconde. À quelle distance est l’orage ?', 'הקול עובר 343 מטר בכל שנייה. כמה רחוקה הסערה?'),
    near: t(lang, 'Here comes another one. Press Lightning! and count the seconds.', 'En voilà un autre. Appuie sur Éclair ! et compte les secondes.', 'הנה עוד אחד. לחצו על ברק! וספרו את השניות.'),
    wait2: t(lang, 'One… two…', 'Un… deux…', 'אחת… שתיים…'),
    which: t(lang, 'Only 2 seconds this time. The storm is…', 'Seulement 2 secondes cette fois. L’orage…', 'רק 2 שניות הפעם. הסערה…'),
    told: t(lang, 'A shorter wait means a nearer storm.', 'Une attente plus courte : l’orage est plus près.', 'המתנה קצרה יותר: הסערה קרובה יותר.'),
  }[phase]
  const say = note || {
    ready: { kind: 'hint', text: t(lang, 'Press Lightning! Press again when you hear the thunder.', 'Appuie sur Éclair ! Appuie encore quand tu entends le tonnerre.', 'לחצו על ברק! לחצו שוב כשתשמעו את הרעם.') },
    sum: { kind: 'hint', text: t(lang, 'You may use a calculator.', 'Tu peux utiliser une calculatrice.', 'מותר להשתמש במחשבון.') },
    near: { kind: 'good', text: t(lang, '4 × 343 m = 1372 m: more than 1 kilometre. Light is much faster than sound.', '4 × 343 m = 1372 m : plus d’un kilomètre. La lumière est bien plus rapide que le son.', '4 × 343 m = 1372 m: יותר מקילומטר אחד. האור מהיר הרבה יותר מהקול.') },
    told: { kind: 'good', text: t(lang, '2 × 343 m = 686 m. It is coming closer. Time to go indoors!', '2 × 343 m = 686 m. Il se rapproche. Vite, à l’intérieur !', '2 × 343 m = 686 m. היא מתקרבת. הגיע הזמן להיכנס הביתה!') },
  }[phase] || { kind: 'hint', text: '' }

  return (
    <Frame lang={lang} photo done={done} ask={ask} say={say}
      actions={phase === 'ready' ? <Go icon={Zap} disabled={!sounds.thunder} onClick={() => strike(FIRST, 'wait')}>{t(lang, 'Lightning!', 'Éclair !', 'ברק!')}</Go>
        : phase === 'wait' ? <Go icon={Ear} onClick={stop}>{t(lang, 'I hear it!', 'Je l’entends !', 'אני שומע/ת!')}</Go>
          : phase === 'sum' ? <Go icon={Check} disabled={!typed.trim()} onClick={check}>{t(lang, 'Check', 'Vérifier', 'בדיקה')}</Go>
            : phase === 'near' ? <Go icon={Zap} onClick={() => { strike(SECOND, 'wait2'); later((SECOND + 1.6) * 1000, () => setPhase('which')) }}>{t(lang, 'Lightning!', 'Éclair !', 'ברק!')}</Go> : null}
      under={(box) => {
        const p = coverBox({ w: 1200, h: 675 }, box, 0.35, 0.5)
        return (
          <>
            <img key={`p${boom}`} src={stormPic} alt={t(lang, 'Lightning over the sea at night', 'Des éclairs sur la mer, la nuit', 'ברקים מעל הים בלילה')} draggable={false} className={`absolute max-w-none ${boom ? 'scene-quake' : ''}`} style={{ left: p.x, top: p.y, width: p.w, height: p.h }} />
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/5 to-black/60" />
            {flash > 0 && <div key={flash} className="scene-flash pointer-events-none absolute inset-0 bg-white" />}
          </>
        )
      }}>
      {(box) => {
        const big = Math.min(box.w * 0.2, box.h * 0.42, 210)
        return (
          <div dir={lang === 'he' ? 'rtl' : undefined} className="flex h-full flex-col items-center justify-center gap-4 px-4 text-center">
            {phase === 'wait' && (
              <div dir="ltr" className="flex items-baseline gap-3 font-black tabular-nums leading-none text-white" style={{ ...SHADOW, fontSize: big }}><span ref={face}>0.0</span><span style={{ fontSize: big * 0.3 }}>s</span></div>
            )}
            {phase === 'wait2' && boom > 0 && <div className="font-black text-white" style={{ ...SHADOW, fontSize: big * 0.5 }}>{t(lang, '2 seconds', '2 secondes', '2 שניות')}</div>}
            {phase === 'sum' && (
              <form onSubmit={check} className="flex flex-col items-center gap-3 rounded-3xl bg-white/95 px-5 py-4 text-slate-900 shadow-2xl animate-in fade-in zoom-in-90 duration-300 sm:gap-4 sm:px-10 sm:py-7">
                <p className="text-lg font-bold sm:text-2xl">{t(lang, 'The thunder came ', 'Le tonnerre est arrivé ', 'הרעם הגיע ')}<b className="font-black">{t(lang, '4 seconds', '4 secondes', '4 שניות')}</b>{t(lang, ' after the flash.', ' après l’éclair.', ' אחרי הברק.')} <span className="text-[0.8em] text-slate-500">{t(lang, `You pressed at ${heard?.toFixed(1)} s.`, `Tu as appuyé à ${heard?.toFixed(1)} s.`, `לחצתם אחרי ${heard?.toFixed(1)} שניות.`)}</span></p>
                <label className="flex items-center gap-3 text-2xl font-black sm:text-4xl">
                  <input dir="ltr" autoFocus inputMode="numeric" value={typed} onChange={(e) => setTyped(e.target.value.replace(/[^\d.,\s]/g, '').slice(0, 7))} aria-label={t(lang, 'How far, in metres', 'La distance, en mètres', 'המרחק במטרים')}
                    className="h-16 w-44 rounded-2xl border-4 border-[#c25e12] bg-white text-center text-3xl font-black tabular-nums outline-none focus:ring-4 focus:ring-orange-200 sm:h-20 sm:w-60 sm:text-5xl short:!h-12 short:!text-2xl" />
                  {t(lang, 'metres', 'mètres', 'מטרים')}
                </label>
              </form>
            )}
            {phase === 'near' && <Told size={Math.max(30, Math.min(66, box.w * 0.06))} small={t(lang, 'to the storm', 'jusqu’à l’orage', 'עד הסערה')}><span dir="ltr">1372 m</span></Told>}
            {phase === 'which' && (
              <div className="flex flex-wrap justify-center gap-4 animate-in fade-in zoom-in-90 duration-300">
                {[[true, 'coming nearer', 'se rapproche', 'מתקרבת'], [false, 'going away', 's’éloigne', 'מתרחקת']].map(([yes, ...w]) => (
                  <button key={w[0]} type="button" onClick={() => choose(yes)} className="min-w-[12rem] rounded-3xl border-b-[7px] border-slate-300 bg-white px-7 py-5 text-2xl font-black text-slate-900 shadow-xl transition-all hover:bg-sky-50 active:translate-y-1 active:border-b-2 sm:text-4xl short:!py-2 short:!text-xl">{t(lang, ...w)}</button>
                ))}
              </div>
            )}
            {phase === 'told' && <Told size={Math.max(28, Math.min(60, box.w * 0.055))}>{t(lang, 'coming nearer', 'il se rapproche', 'מתקרבת')}</Told>}
          </div>
        )
      }}
    </Frame>
  )
}
