// SCREEN 5. The student is an air particle: drag the green dot the way air moves when sound goes
// past. The drawing they make with their finger is the answer (utils/soundMarks.js, gesture): up
// and down, round, or off to the ear is named and tried again. Right: all the air moves with them.
// The arrow keys do it too.
import { useRef, useState } from 'react'
import { Frame } from '../../../../components/scenes/kit.jsx'
import { FONT, GREEN, INK, fit, svgText, t } from '../../../../components/scenes/kit.js'
import { gesture, worth } from '../../../../utils/soundMarks.js'
import AirStage from './AirStage.jsx'
import { clock } from './clock.js'

export function BeTheDot({ lang, done, onDone }) {
  const [told, setTold] = useState(done)
  const [note, setNote] = useState(null)
  const [misses, setMisses] = useState(0)
  const [held, setHeld] = useState(false)
  const events = useRef(done ? [{ kind: 'vib', t0: clock() - 30 }] : [])
  const free = useRef(null)
  const path = useRef([])
  const from = useRef(null)
  const svg = useRef(null)

  const right = () => {
    free.current = null
    setHeld(false); setNote(null); setTold(true)
    events.current = [{ kind: 'vib', t0: clock() - 0.6 }]
    onDone(worth(misses))
  }
  const NOTE = {
    across: t(lang, 'That is up and down. Look at the arrow: which way does the sound go?', 'Ça, c’est de haut en bas. Regarde la flèche : dans quel sens va le son ?', 'זה למעלה ולמטה. הסתכלו על החץ: לאן הקול הולך?'),
    round: t(lang, 'Air does not go round. It is pushed, and it comes back.', 'L’air ne tourne pas. Il est poussé, puis il revient.', 'האוויר לא מסתובב. דוחפים אותו, והוא חוזר.'),
    away: t(lang, 'You went all the way to the ear! Remember the red dot: it stayed in its place.', 'Tu es parti jusqu’à l’oreille ! Souviens-toi du point rouge : il est resté à sa place.', 'הלכתם עד האוזן! זכרו את הנקודה האדומה: היא נשארה במקום שלה.'),
  }
  const judge = (final) => {
    const g = gesture(path.current, 26)
    if (g === 'along') { right(); return true }
    if (!final) return false
    if (NOTE[g]) { setMisses((m) => m + 1); setNote({ kind: 'miss', text: NOTE[g] }) } else setNote({ kind: 'hint', text: g === 'more' ? t(lang, 'The right way! Now keep going: once is not a vibration.', 'C’est le bon sens ! Continue : une seule fois, ce n’est pas une vibration.', 'הכיוון נכון! עכשיו תמשיכו: פעם אחת זה לא רטט.') : t(lang, 'Hold the dot and drag it. Show how it moves.', 'Tiens le point et déplace-le. Montre comment il bouge.', 'החזיקו את הנקודה וגררו אותה. הראו איך היא זזה.') })
    return false
  }
  const at = (e) => {
    const m = svg.current.ownerSVGElement.getScreenCTM().inverse()
    return { x: m.a * e.clientX + m.e, y: m.d * e.clientY + m.f }
  }
  const down = (e) => {
    if (told) return
    e.preventDefault()
    e.currentTarget.setPointerCapture?.(e.pointerId)
    from.current = at(e)
    path.current = [{ x: 0, y: 0 }]
    free.current = { x: 0, y: 0 }
    setHeld(true); setNote(null)
  }
  const drag = (e, g, home) => {
    if (!free.current || told) return
    const p = at(e)
    const x = Math.min(g.x1 - home.x, Math.max(g.x0 - home.x, p.x - from.current.x))
    const y = Math.min(g.bottom - home.y, Math.max(g.top - home.y, p.y - from.current.y))
    free.current = { x, y }
    path.current.push({ x, y })
    judge(false)
  }
  const up = () => {
    if (!free.current || told) return
    free.current = null
    setHeld(false)
    judge(true)
  }
  const key = (e) => {
    const step = { ArrowLeft: [-60, 0], ArrowRight: [60, 0], ArrowUp: [0, -60], ArrowDown: [0, 60] }[e.key]
    if (!step || told) return
    e.preventDefault()
    if (path.current.length > 7) path.current = []
    if (!path.current.length) path.current.push({ x: 0, y: 0 })
    path.current.push({ x: step[0], y: step[1] })
    if (!judge(false) && path.current.length >= 5) { judge(true); path.current = [] }
  }
  const words = t(lang, 'backwards and forwards', 'd’avant en arrière', 'קדימה ואחורה')

  return (
    <Frame lang={lang} done={done}
      ask={told ? t(lang, 'You move along the same line as the sound.', 'Tu bouges sur la même ligne que le son.', 'אתם זזים על אותו קו כמו הקול.') : t(lang, 'You are the green dot. Sound is coming! Move like an air particle.', 'Tu es le point vert. Le son arrive ! Bouge comme une particule d’air.', 'אתם הנקודה הירוקה. הקול מגיע! זוזו כמו חלקיק אוויר.')}
      say={told ? { kind: 'good', text: t(lang, 'You push the next particle, and you come back. That is how the push gets to the ear.', 'Tu pousses la particule suivante, et tu reviens. C’est ainsi que la poussée arrive à l’oreille.', 'אתם דוחפים את החלקיק הבא וחוזרים. כך הדחיפה מגיעה לאוזן.') }
        : note || { kind: 'hint', text: t(lang, 'Drag the dot and show how it moves.', 'Fais glisser le point et montre comment il bouge.', 'גררו את הנקודה והראו איך היא זזה.') }}>
      {(box) => (
        <AirStage box={box} lang={lang} events={events} free={free} label={t(lang, 'The air between a speaker and an ear. One particle is yours', 'L’air entre un haut-parleur et une oreille. Une particule est à toi', 'האוויר בין רמקול לאוזן. חלקיק אחד הוא שלכם')}
          dot={() => <><circle r="27" fill="#3d9a1c" stroke={INK} strokeWidth="4" /><circle cx="-8" cy="-6" r="4" fill="#fff" /><circle cx="9" cy="-6" r="4" fill="#fff" /><path d="M -9 7 Q 0 15 10 7" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" /></>}
          over={{
            under: (g) => {
              const way = t(lang, 'the sound goes this way', 'le son va par là', 'הקול הולך לכאן')
              const half = [...way].length * 7.6 + 16
              const mid = (g.x0 + g.x1) / 2
              return (
                <g className="text-[#1a5fa8] dark:text-[#7cc0ff]" fill="currentColor">
                  <path d={g.upright ? `M ${g.x0} ${g.top - 45} H ${g.x1 - 40}` : `M ${g.x0 + 20} ${g.top - 45} H ${mid - half} M ${mid + half} ${g.top - 45} H ${g.x1 - 40}`} stroke="currentColor" strokeWidth="7" />
                  <path d={`M ${g.x1 - 12} ${g.top - 45} l -32 -18 v 36 z`} />
                  <text x={mid} y={g.top - (g.upright ? 64 : 36)} fontFamily={FONT} fontSize="27" fontWeight="800" {...svgText(lang, 'middle')}>{way}</text>
                </g>
              )
            },
            top: (g, home) => (
              <>
                {told && (
                  <g className="animate-in fade-in zoom-in-90 duration-300">
                    <path d={`M ${home.x - 80} ${home.y + 58} H ${home.x + 80}`} stroke={GREEN} strokeWidth="12" />
                    <path d={`M ${home.x - 112} ${home.y + 58} l 38 -22 v 44 z M ${home.x + 112} ${home.y + 58} l -38 -22 v 44 z`} fill={GREEN} />
                    <rect x={home.x - 190} y={home.y + 88} width="380" height="60" rx="18" fill={GREEN} />
                    <text x={home.x} y={home.y + 129} fontFamily={FONT} fontSize={fit(words, 350, 33)} fontWeight="800" fill="#fff" {...svgText(lang, 'middle')}>{words}</text>
                  </g>
                )}
                {!told && (
                  <g ref={svg}>
                    {!held && <circle cx={home.x} cy={home.y} r="44" fill="none" stroke={GREEN} strokeWidth="5" className="scene-ping" style={{ transformOrigin: `${home.x}px ${home.y}px` }} />}
                    {/* the handle: big enough for a thumb, over the whole air while it is held */}
                    <circle cx={home.x} cy={home.y} r={held ? 900 : 74} fill="transparent" tabIndex={0} role="button" aria-label={t(lang, 'Your particle. Drag it, or use the arrow keys', 'Ta particule. Fais-la glisser, ou utilise les flèches du clavier', 'החלקיק שלכם. גררו אותו, או השתמשו במקשי החצים')}
                      className="cursor-grab outline-none active:cursor-grabbing" onPointerDown={down} onPointerMove={(e) => drag(e, g, home)} onPointerUp={up} onPointerCancel={up} onKeyDown={key} />
                  </g>
                )}
              </>
            ),
          }} />
      )}
    </Frame>
  )
}
