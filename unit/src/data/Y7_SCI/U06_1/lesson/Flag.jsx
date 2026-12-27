// SCREEN 4. How does sound get to your ear? Push the speaker once: squashed air travels to the
// ear. Then one red particle: the student plants a flag where it will be when the sound has
// stopped, plays the sound, and watches where it really ends up.
import { useRef, useState } from 'react'
import { Hand, Play, RotateCcw } from 'lucide-react'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { FONT, GREEN, fit, svgText, t, useLater } from '../../../../components/scenes/kit.js'
import { VIBRATE, flagMark, worth } from '../../../../utils/soundMarks.js'
import AirStage from './AirStage.jsx'
import { clock } from './clock.js'

const RED = '#d8331f'
const SWINGS = 4

export function Flag({ lang, done, data, onDone }) {
  const [phase, setPhase] = useState(done ? 'told' : 'push') // push → going → flag → run → told
  const [flag, setFlag] = useState(data?.flag ?? null) // a part of the air's width
  const events = useRef([])
  const { later, clear } = useLater()
  const verdict = useRef(data?.verdict || 'home')

  const push = () => {
    events.current = [...events.current.filter((e) => clock() - e.t0 < 12), { kind: 'push', t0: clock() }]
    if (phase === 'push') { setPhase('going'); later(4300, () => setPhase('flag')) }
  }
  const run = (marked = true) => {
    clear()
    const t0 = clock()
    events.current = [{ kind: 'vib', t0, t1: t0 + SWINGS * VIBRATE.long }]
    if (marked) setPhase('run')
    if (marked) later((SWINGS * VIBRATE.long + 2.2) * 1000, () => { setPhase('told'); onDone(verdict.current === 'home' ? 1 : worth(1), { flag, verdict: verdict.current }) })
  }
  const plant = (x, g, home) => {
    if (phase !== 'flag') return
    setFlag((x - g.x0) / (g.x1 - g.x0))
    verdict.current = flagMark(x, home.x, g.x1 - g.x0)
  }

  const ask = {
    push: t(lang, 'How does sound get to your ear? Push the speaker.', 'Comment le son arrive-t-il à ton oreille ? Pousse le haut-parleur.', 'איך הקול מגיע לאוזן? דחפו את הרמקול.'),
    going: t(lang, 'Watch the air…', 'Regarde l’air…', 'הסתכלו על האוויר…'),
    flag: t(lang, 'Now a longer sound. Where will the red dot be at the end?', 'Maintenant, un son plus long. Où sera le point rouge à la fin ?', 'עכשיו קול ארוך יותר. איפה תהיה הנקודה האדומה בסוף?'),
    run: t(lang, 'Keep your eyes on the red dot.', 'Ne quitte pas le point rouge des yeux.', 'אל תורידו את העיניים מהנקודה האדומה.'),
    told: t(lang, 'The push reached the ear. The dot stayed in its place.', 'La poussée est arrivée à l’oreille. Le point est resté à sa place.', 'הדחיפה הגיעה לאוזן. הנקודה נשארה במקום שלה.'),
  }[phase]
  const say = {
    push: { kind: 'hint', text: t(lang, 'Each dot is a particle of air. This is slow motion.', 'Chaque point est une particule d’air. C’est au ralenti.', 'כל נקודה היא חלקיק של אוויר. זה הילוך איטי.') },
    going: { kind: 'hint', text: t(lang, 'The orange band is the push.', 'La bande orange, c’est la poussée.', 'הפס הכתום הוא הדחיפה.') },
    flag: { kind: 'hint', text: flag == null ? t(lang, 'Tap the air to put your flag there.', 'Touche l’air pour planter ton drapeau.', 'לחצו על האוויר כדי לשים שם את הדגל.') : t(lang, 'You can still move your flag. Then play the sound.', 'Tu peux encore bouger ton drapeau. Puis lance le son.', 'אפשר עוד להזיז את הדגל. אחר כך הפעילו את הקול.') },
    run: { kind: 'hint', text: '' },
    told: verdict.current === 'home' // eslint-disable-line react-hooks/refs -- set by the tap before the phase that reads it
      ? { kind: 'good', text: t(lang, 'You were right. The push travels; each particle comes back to its place.', 'Tu avais raison. La poussée voyage ; chaque particule revient à sa place.', 'צדקתם. הדחיפה נעה; כל חלקיק חוזר למקום שלו.') }
      : { kind: 'miss', text: t(lang, 'It came back! Only the push goes all the way to the ear.', 'Il est revenu ! Seule la poussée va jusqu’à l’oreille.', 'היא חזרה! רק הדחיפה מגיעה עד האוזן.') },
  }[phase]
  const red = phase !== 'push' && phase !== 'going'
  const words = t(lang, 'back in its place', 'revenu à sa place', 'חזרה למקום שלה')

  return (
    <Frame lang={lang} done={done} ask={ask} say={say}
      actions={phase === 'push' ? <Go icon={Hand} onClick={push}>{t(lang, 'Push', 'Pousser', 'לדחוף')}</Go>
        : phase === 'flag' ? <Go icon={Play} onClick={() => run()} disabled={flag == null}>{t(lang, 'Play the sound', 'Lancer le son', 'להפעיל את הקול')}</Go>
          : phase === 'told' ? <Go tone="plain" icon={RotateCcw} onClick={() => run(false)}>{t(lang, 'Again', 'Encore', 'שוב')}</Go> : null}>
      {(box) => (
        <AirStage box={box} lang={lang} events={events} onAir={plant} label={t(lang, 'A speaker, the air and an ear', 'Un haut-parleur, l’air et une oreille', 'רמקול, אוויר ואוזן')}
          dot={() => <>{red && phase !== 'told' && <circle r="25" fill="none" stroke={RED} strokeWidth="6" />}<circle r={red ? 14 : 7} fill={!red ? '#5f7f96' : phase === 'told' ? GREEN : RED} stroke={red ? '#1f2937' : 'none'} strokeWidth="3" /></>}
          over={{
            under: (g, home) => (
              <>
                {phase === 'told' && (
                  <g className="animate-in fade-in duration-500">
                    <rect x={home.x - VIBRATE.far - 40} y={home.y - 32} width={2 * VIBRATE.far + 80} height="64" rx="32" fill="#fff" stroke={GREEN} strokeWidth="5" />
                    <path d={`M ${home.x - VIBRATE.far - 26} ${home.y} l 22 -14 v 28 z M ${home.x + VIBRATE.far + 26} ${home.y} l -22 -14 v 28 z`} fill={GREEN} />
                  </g>
                )}
              </>
            ),
            top: (g, home) => {
              const fx = flag == null ? null : g.x0 + flag * (g.x1 - g.x0)
              const w = Math.min(g.x1 - g.x0, g.upright ? 330 : 380)
              const lx = Math.min(g.x1 - w / 2, Math.max(g.x0 + w / 2, home.x))
              return (
                <>
                  {fx != null && (
                    <g key={flag} className="animate-in fade-in slide-in-from-top-4 duration-200" opacity={phase === 'told' ? 0.75 : 1}>
                      <path d={`M ${fx} ${home.y + 4} V ${home.y - 104}`} stroke="#1f2937" strokeWidth="7" strokeLinecap="round" />
                      <path d={`M ${fx + 3} ${home.y - 104} L ${fx + (fx > g.x1 - 80 ? -62 : 62)} ${home.y - 82} L ${fx + 3} ${home.y - 58} Z`} fill="#099adf" stroke="#1f2937" strokeWidth="4" strokeLinejoin="round" />
                    </g>
                  )}
                  {phase === 'told' && (
                    <g className="animate-in fade-in zoom-in-90 duration-300">
                      <rect x={lx - w / 2} y={home.y + 48} width={w} height="62" rx="18" fill={GREEN} />
                      <text x={lx} y={home.y + 90} fontFamily={FONT} fontSize={fit(words, w - 30, 34)} fontWeight="800" fill="#fff" {...svgText(lang, 'middle')}>{words}</text>
                    </g>
                  )}
                </>
              )
            },
          }} />
      )}
    </Frame>
  )
}
