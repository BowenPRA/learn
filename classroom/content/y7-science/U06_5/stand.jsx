// content/y7-science/U06_5/stand.jsx
// WHERE ARE YOU STANDING? (slide 10), a full page: one solar eclipse, one moment, three places on
// the Earth. One question, three answers: press A, B or C and the walker goes there; beside him the
// sky changes as he walks, and when he arrives the answer opens.
//   A  outside the shadow: none of the Sun is hidden     B  in the pale edge: a part
//   C  in the dark middle: all of it
// The words TOTAL and PARTIAL come on the next slide, after the class has said it in their own
// words. The shadows and the bite are worked out in sky.js.
import { useState } from 'react'
import { Answer } from '../../../src/components/Answers.jsx'
import { Page, Heading, Card, Again } from '../U06_2/page.jsx'
import { Pic } from '../U06_3/parts.jsx'
import { usePhone } from '../U06_3/phone.js'
import { FONT, INK, KEY, stars } from './art.js'
import { t } from './words.js'
import { shadowOf, shadowOn, seen } from './sky.js'
import { useSteps, useKey, along, part } from './glide.js'
import { FromVietnam, NotToScale, Sight, Tag, Word } from './parts.jsx'
import { Earth, Moon, Sun, Sunbeam } from './space.jsx'

const SUNB = { x: 66, y: 205, r: 88 }, MOON = { x: 576, y: 205, r: 34 }, EARTH = { x: 986, y: 205, r: 190 }
const PLACES = [['A', 50], ['B', 17], ['C', 0]]
const edge = (deg, r = EARTH.r) => [EARTH.x - r * Math.cos((deg * Math.PI) / 180), EARTH.y + r * Math.sin((deg * Math.PI) / 180)]
const SH = shadowOf(SUNB, MOON), ON = shadowOn(EARTH, SUNB, MOON), PALE = SH.palePath(270), DARK = SH.darkPath(230)
const STARS = stars(0, 0, 1090, 410, 60)

export function WhereStanding({ lang = 'en' }) {
  const id = useKey(), phone = usePhone()
  const { k, s, still, go } = useSteps([0, 0.9, 3.2, 2.6])
  const [open, setOpen] = useState([])
  const press = (i) => {
    if (open.includes(i) && k === i + 1) { setOpen(open.filter((n) => n !== i)); return }
    if (!open.includes(i)) setOpen([...open, i])
    go(i + 1)
  }
  const deg = along([50, 50, 17, 0], s), on = part(s, 0, 0.8), [wx, wy] = edge(deg)
  const answers = [
    [t(lang, 'none', 'rien', 'כלום'), t(lang, 'outside the shadow', 'hors de l’ombre', 'מחוץ לצל')],
    [t(lang, 'a part', 'une partie', 'חלק'), t(lang, 'in the pale edge', 'dans le bord pâle', 'בשוליים הבהירים')],
    [t(lang, 'all of it', 'tout', 'הכול'), t(lang, 'in the dark middle', 'dans le centre noir', 'באמצע הכהה')],
  ]
  const letter = PLACES[Math.max(0, k - 1)][0]
  return (
    <Page className="bg-black">
      <div className="absolute inset-x-[3.4%] bottom-[34%] top-[18.5%] grid grid-cols-[minmax(0,2.55fr)_minmax(0,1fr)] gap-[1.6%] max-sm:inset-x-2 max-sm:bottom-[54%] max-sm:top-[17%] max-sm:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <div className="relative min-h-0">
          <svg viewBox={phone ? '520 -20 560 450' : '0 0 1090 410'} className="absolute inset-0 h-full w-full overflow-visible" preserveAspectRatio="xMidYMid meet" role="img" aria-label={t(lang, 'The Moon’s shadow on the Earth. A is outside it, B in its pale edge, C in its dark middle', 'L’ombre de la Lune sur la Terre. A est dehors, B dans le bord pâle, C dans le centre noir', 'הצל של הירח על כדור הארץ. A מחוצה לו, B בשוליים הבהירים, C באמצע הכהה')}>
            <defs><filter id={id} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4" /></filter></defs>
            <Pic svg={STARS} />
            <Sunbeam sun={SUNB} wide={420} far={1090}><path d={PALE} opacity="0.55" /><path d={DARK} /></Sunbeam>
            <Sun {...SUNB} glow={1.5} lang={lang} name={t(lang, 'Sun', 'Soleil', 'שמש')} />
            <Earth {...EARTH}><g filter={`url(#${id})`} fill="none" stroke="#000000"><path d={ON.pale} strokeWidth="60" opacity="0.55" /><path d={ON.dark} strokeWidth="62" /></g></Earth>
            <Moon {...MOON} />
            {on > 0 && <Sight from={{ x: wx, y: wy }} lamp={SUNB} ball={MOON} color="#ffffff" opacity={on} />}
            <Word lang={lang} x={MOON.x} y={148} edge="#0a0a0a">{t(lang, 'Moon', 'Lune', 'ירח')}</Word>
            <Word lang={lang} x={990} y={86} size={32} edge="#0a0a0a">{t(lang, 'Earth', 'Terre', 'כדור הארץ')}</Word>
            {PLACES.map(([c, d], i) => {
              const [x, y] = edge(d, EARTH.r - 34), here = k === i + 1
              return (
                <g key={c}>
                  <path d={`M ${edge(d, EARTH.r - 14).join(' ')} L ${edge(d, EARTH.r + 3).join(' ')}`} stroke="#ffffff" strokeWidth="5" />
                  <circle cx={x} cy={y} r="21" fill={here ? KEY : '#ffffff'} stroke={INK} strokeWidth="3" />
                  <text x={x} y={y + 10.5} fontFamily={FONT} fontSize="30" fontWeight="900" fill={here ? '#ffffff' : INK} textAnchor="middle">{c}</text>
                </g>
              )
            })}
            {on > 0 && (
              <g transform={`translate(${wx} ${wy}) rotate(${-90 - deg})`} opacity={on} strokeLinecap="round">
                {[['#ffffff', 15, 15.5], ['#e0352b', 8, 12]].map(([c, w, r]) => <g key={c} stroke={c} fill="none" strokeWidth={w}><circle cy="-62" r={r} fill={c} stroke="none" /><path d="M 0 -46 V -22 M 0 -22 L -9 -3 M 0 -22 L 9 -3 M 0 -41 L -14 -26 M 0 -41 L 14 -26" /></g>)}
              </g>
            )}
          </svg>
          <NotToScale lang={lang} className="absolute bottom-0 left-[12%] max-sm:hidden" />
        </div>
        <div className="relative min-h-0 overflow-hidden rounded-2xl border-4 border-white">
          {on > 0.3 ? <FromVietnam lang={lang} R={170} name={false} v={seen({ x: wx, y: wy }, SUNB, MOON)} />
            : <div className="flex h-full items-center justify-center bg-[#101a33] font-black text-white/40 text-[clamp(4rem,13vw,16rem)]">?</div>}
          <Tag lang={lang} className="absolute bottom-[4%] left-1/2 -translate-x-1/2 whitespace-nowrap">{on > 0.3 && still ? t(lang, `what ${letter} sees`, `ce que voit ${letter}`, `מה רואים ב-${letter}`) : t(lang, 'the sky', 'le ciel', 'השמיים')}</Tag>
        </div>
      </div>
      <Heading lang={lang} eyebrow={t(lang, 'Say it first · page 224', 'Dis-le d’abord · page 224', 'אמרו קודם · עמוד 224')} title={t(lang, 'Where Are You Standing?', 'Où es-tu ?', 'איפה אתם עומדים?')} />
      <div className="absolute inset-x-[3.4%] bottom-[3.6%] flex flex-col gap-[clamp(0.3rem,1.2vh,0.8rem)] short:!bottom-2">
        <Card lang={lang}>{t(lang, 'Three people look at the Sun. How much of it is hidden: none, a part, or all of it?', 'Trois personnes regardent le Soleil. Quelle part est cachée : rien, une partie ou tout ?', 'שלושה אנשים מסתכלים על השמש. כמה ממנה מוסתר: כלום, חלק או הכול?')}</Card>
        <div className="flex items-center gap-3">
          <div className="grid min-w-0 flex-1 grid-cols-3 gap-[1.2%] max-sm:grid-cols-1 max-sm:gap-1.5">
            {answers.map(([a, why], i) => <Answer key={i} open={open.includes(i) && !(k === i + 1 && !still)} onToggle={() => press(i)} label={'ABC'[i]} phone={'ABC'[i]} lang={lang} big small why={why}>{`${'ABC'[i]}: `}{a}</Answer>)}
          </div>
          <Again lang={lang} dark onClick={() => { setOpen([]); go(0) }} disabled={k === 0} />
        </div>
      </div>
    </Page>
  )
}
