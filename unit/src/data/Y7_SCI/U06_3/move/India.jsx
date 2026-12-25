// "MOVE THE WORLD", 3. Catch India. 80 million years ago India was an island, going north faster than
// any land today. It moves for 20 million years, leaves its track, and stops: where will it be after
// 20 million more? The student taps the sea, then India goes there. Then: what will it hit?
import { useMemo, useRef, useState } from 'react'
import { Play } from 'lucide-react'
import { useGlide } from '../../../../../../classroom/content/y7-science/U06_3/glide.js'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { t, unitsFor, useLater } from '../../../../components/scenes/kit.js'
import { indiaAt, indiaMark, worth } from '../../../../utils/earthMarks.js'
import Earth from '../earth/Earth.jsx'
import { kmBetween, landAt, ortho, rode, turnsAt, underBall } from '../earth/turns.js'
import { Arrow, Tag, Words } from '../earth/bits.jsx'

const BALL = [70, -3]
const ASIA = ['SIB', 'NCH', 'SCH', 'INC', 'IRN', 'EUR', 'ARA']
const MISS = {
  back: ['India is going north. Tap in front of it, not behind it.', 'L’Inde va vers le nord. Touche devant elle, pas derrière.', 'הודו נעה צפונה. לחצו לפניה, לא מאחוריה.'],
  short: ['It goes further: as far again as it has just gone.', 'Elle va plus loin : encore autant que ce qu’elle vient de faire.', 'היא נעה רחוק יותר: שוב אותו מרחק שעברה עכשיו.'],
  far: ['Too far, or too much to one side. Follow the line of its track.', 'Trop loin, ou trop sur le côté. Suis la ligne de sa trace.', 'רחוק מדי, או יותר מדי הצידה. עקבו אחרי קו המסלול.'],
}

export function India({ lang, done, onDone }) {
  const [phase, setPhase] = useState(done ? 'told' : 'start') // start → run → tap → go → there → hit → crash → told
  const [time, send] = useGlide(done ? 0 : 80)
  const [pin, setPin] = useState(null)
  const [miss, setMiss] = useState(null)
  const misses = useRef(0)
  const got = useRef(0)
  const { later } = useLater()
  const run = () => { setPhase('run'); send(60, 3); later(3300, () => setPhase('tap')) }
  const tap = (v, on) => {
    if (phase === 'tap') {
      const how = indiaMark(v, 40, 60)
      setPin({ v, how })
      if (how !== 'right') { misses.current += 1; setMiss(MISS[how]); return }
      got.current += worth(misses.current)
      misses.current = 0
      setMiss(null); setPhase('go'); send(40, 2.8); later(3100, () => setPhase('there'))
      return
    }
    if (phase !== 'hit') return
    if (!ASIA.includes(on)) { misses.current += 1; setPin({ v }); setMiss(on === 'IND' ? ['That is India. What land is in front of it?', 'Ça, c’est l’Inde. Quelle terre est devant elle ?', 'זאת הודו. איזו יבשה נמצאת לפניה?'] : ['India goes north. What land is there?', 'L’Inde va vers le nord. Quelle terre y a-t-il là ?', 'הודו נעה צפונה. איזו יבשה יש שם?']); return }
    got.current += worth(misses.current)
    setMiss(null); setPin(null); setPhase('crash'); send(0, 3.6)
    later(4000, () => { setPhase('told'); onDone(got.current) })
  }
  const told = phase === 'told'
  const km = Math.round(kmBetween(indiaAt(60), indiaAt(40)) / 100) * 100
  return (
    <Frame lang={lang} photo done={done || told}
      ask={told ? t(lang, 'India hit Asia, and the crash pushed up the Himalayas.', 'L’Inde a heurté l’Asie, et le choc a soulevé l’Himalaya.', 'הודו פגעה באסיה, וההתנגשות הרימה את הרי ההימלאיה.')
        : phase === 'crash' ? t(lang, 'Watch…', 'Regarde…', 'הסתכלו…')
          : phase === 'hit' ? t(lang, 'India still goes north. What will it hit? Tap that land.', 'L’Inde va toujours vers le nord. Que va-t-elle heurter ? Touche cette terre.', 'הודו ממשיכה צפונה. במה היא תפגע? לחצו על היבשה הזאת.')
            : phase === 'go' || phase === 'there' ? t(lang, 'You caught it!', 'Tu l’as attrapée !', 'תפסתם אותה!')
              : phase === 'tap' ? t(lang, 'Where will India be after 20 million more years? Tap the sea.', 'Où sera l’Inde 20 millions d’années plus tard ? Touche la mer.', 'איפה תהיה הודו אחרי עוד 20 מיליון שנה? לחצו על הים.')
                : t(lang, '80 million years ago, India was an island. It was on the move.', 'Il y a 80 millions d’années, l’Inde était une île. Elle avançait.', 'לפני 80 מיליון שנה הודו הייתה אי. היא הייתה בתנועה.')}
      say={told ? { kind: 'good', text: t(lang, 'The Himalayas are the highest mountains in the world. They still grow a little every year.', 'L’Himalaya a les plus hautes montagnes du monde. Elles grandissent encore un peu chaque année.', 'הרי ההימלאיה הם הגבוהים בעולם. הם עדיין גדלים קצת בכל שנה.') }
        : miss ? { kind: 'miss', text: t(lang, ...miss) }
          : phase === 'go' || phase === 'there' ? { kind: 'good', text: t(lang, `${km} km in 20 million years: about 10 cm every year. That is fast for a plate!`, `${km} km en 20 millions d’années : environ 10 cm par an. C’est rapide pour une plaque !`, `${km} ק"מ ב-20 מיליון שנה: בערך 10 ס"מ בשנה. זה מהיר ללוח!`) }
            : { kind: 'hint', text: phase === 'start' ? t(lang, 'Press Go and watch India.', 'Appuie sur Partez et regarde l’Inde.', 'לחצו על קדימה והסתכלו על הודו.') : phase === 'run' ? t(lang, '20 million years…', '20 millions d’années…', '20 מיליון שנה…') : phase === 'tap' ? t(lang, 'The dots show how far it went in 20 million years.', 'Les points montrent son chemin en 20 millions d’années.', 'הנקודות מראות כמה היא עברה ב-20 מיליון שנה.') : phase === 'hit' ? t(lang, 'Look at the land in front of India.', 'Regarde la terre devant l’Inde.', 'הסתכלו על היבשה שלפני הודו.') : t(lang, '40 million years, up to today…', '40 millions d’années, jusqu’à aujourd’hui…', '40 מיליון שנה, עד היום…') }}
      actions={phase === 'start' || phase === 'run' ? <Go icon={Play} disabled={phase === 'run'} onClick={run}>{t(lang, 'Go', 'Partez', 'קדימה')}</Go>
        : phase === 'there' ? <Go onClick={() => { setPin(null); setPhase('hit') }}>{t(lang, 'What next?', 'Et après ?', 'ומה עכשיו?')}</Go> : null}
      under={(box) => <Sea box={box} time={time} phase={phase} pin={pin} onTap={phase === 'tap' || phase === 'hit' ? tap : null} lang={lang} />} />
  )
}

function Sea({ box, time, phase, pin, onTap, lang }) {
  const g = useMemo(() => {
    const { W, H, upright } = unitsFor(box, { tall: 720, wide: 720 })
    return { W, H, upright, cx: W / 2, cy: upright ? H * 0.5 : H * 0.6, r: upright ? W * 0.62 : H * 0.54, ball: BALL }
  }, [box.w, box.h]) // eslint-disable-line react-hooks/exhaustive-deps
  const map = ortho(g.cx, g.cy, g.r, ...BALL)
  const turns = turnsAt(time)
  const press = (e) => {
    if (!onTap) return
    const q = e.currentTarget.getScreenCTM().inverse()
    const v = underBall(q.a * e.clientX + q.e, q.d * e.clientY + q.f, g)
    if (v) onTap(v, landAt(v, turns, undefined, 2))
  }
  const track = []
  for (let k = 80; k >= Math.max(time, 0) - 0.01; k -= 2.5) track.push(map.dot(indiaAt(k)))
  const [x, y] = map.dot(indiaAt(time))
  const [fx, fy] = map.dot(indiaAt(80))
  const [ax, ay] = map.dot(rode('SIB', 88, 47, time))
  const years = Math.round(time / 5) * 5
  const p = pin && map.dot(pin.v)
  const told = phase === 'told'
  return (
    <Earth box={[g.W, g.H]} cx={g.cx} cy={g.cy} r={g.r} ball={BALL} turns={turns} lit={0.7} tint={{ IND: [1, 0.62, 0.15, told ? 0.18 : 0.42] }} sea="#1f75aa" deep="#0d3b63" out="#070d18"
      label={t(lang, 'The Indian Ocean from space, with India moving north', 'L’océan Indien vu de l’espace, avec l’Inde qui va vers le nord', 'האוקיינוס ההודי מהחלל, והודו נעה צפונה')} svgProps={{ onClick: press, className: `absolute inset-0 h-full w-full overflow-visible ${onTap ? 'cursor-crosshair' : ''}` }}>
      <g className="pointer-events-none">
        {track.map(([a, b], i) => <circle key={i} cx={a} cy={b} r={i % 4 ? 5 : 8} fill="#ffd400" stroke="#07111c" strokeWidth="3" />)}
        {phase === 'tap' && <Arrow x={fx + g.r * 0.17} y={fy} dx={x - fx} dy={y - fy} color="#ffd400" w={8} head={24} />}
      </g>
      {!told && <Words x={ax} y={ay} size={30} lang={lang}>{t(lang, 'Asia', 'Asie', 'אסיה')}</Words>}
      <Words x={x} y={y + 10} size={g.upright ? 27 : 30} lang={lang}>{t(lang, 'India', 'Inde', 'הודו')}</Words>
      {told && <Tag x={map.dot(rode('IND', 84, 33, 0))[0]} y={map.dot(rode('IND', 84, 33, 0))[1] - 26} lang={lang} size={30}>{t(lang, 'the Himalayas', 'l’Himalaya', 'הרי ההימלאיה')}</Tag>}
      {p && (pin.how === 'right'
        ? <g className="pointer-events-none"><circle cx={p[0]} cy={p[1]} r="24" fill="none" stroke="#fff" strokeWidth="11" /><circle cx={p[0]} cy={p[1]} r="24" fill="none" stroke="#3d7a1c" strokeWidth="6" /></g>
        : <g className="pointer-events-none" stroke="#fff" strokeWidth="13" strokeLinecap="round"><path d={`M${p[0] - 14} ${p[1] - 14}l28 28m0 -28l-28 28`} /><path d={`M${p[0] - 14} ${p[1] - 14}l28 28m0 -28l-28 28`} stroke="#c2391b" strokeWidth="7" /></g>)}
      <text x={g.upright ? 26 : 36} y={g.H - (years ? 62 : 34)} fontSize={years ? 82 : 58} fontWeight="900" fill="#ffab3d" stroke="#070d18" strokeWidth="12" paintOrder="stroke" className="pointer-events-none tabular-nums">{years || t(lang, 'today', 'aujourd’hui', 'היום')}</text>
      {years > 0 && <Words x={g.upright ? 28 : 38} y={g.H - 24} size={28} anchor="start" lang={lang}>{t(lang, 'million years ago', 'millions d’années avant nous', 'מיליון שנה לפני זמננו')}</Words>}
    </Earth>
  )
}
