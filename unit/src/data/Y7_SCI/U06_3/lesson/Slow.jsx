// SCREEN 12. How fast? About 4 cm a year, as fast as fingernails grow. First a sum to type, 12 × 4,
// then 100 million years of it: the student says how far that is, and the Atlantic opens in front of
// them (the real plate model, from 100 million years ago to today).
import { useMemo, useRef, useState } from 'react'
import { Check, RotateCcw } from 'lucide-react'
import { useGlide } from '../../../../../../classroom/content/y7-science/U06_3/glide.js'
import { Frame, Go, Tile, Told } from '../../../../components/scenes/kit.jsx'
import { pick3, t, unitsFor, useLater } from '../../../../components/scenes/kit.js'
import { numberMark, worth } from '../../../../utils/earthMarks.js'
import Earth from '../earth/Earth.jsx'
import { ortho, spot, turn, turnsAt } from '../earth/turns.js'
import { Arrow, Tag } from '../earth/bits.jsx'

const BALL = [-22, -4]
const FAR = [
  { id: 'pitch', words: ['a football pitch', 'un terrain de foot', 'מגרש כדורגל'], far: ['100 m', '100 m', '100 מטר'] },
  { id: 'hue', words: ['from Hội An to Huế', 'de Hội An à Huế', 'מהוי אן להואה'], far: ['about 100 km', 'environ 100 km', 'בערך 100 ק"מ'] },
  { id: 'ocean', words: ['as wide as an ocean', 'la largeur d’un océan', 'רוחב של אוקיינוס'], far: ['4000 km', '4000 km', '4000 ק"מ'], right: true },
]

export function Slow({ lang, done, onDone }) {
  const [phase, setPhase] = useState(done ? 'told' : 'sum') // sum → year → far → open → far … → told
  const [typed, setTyped] = useState('')
  const [note, setNote] = useState(null)
  const [pick, setPick] = useState(null)
  const [tried, setTried] = useState([])
  const [time, send] = useGlide(done ? 0 : 100)
  const misses = useRef(0)
  const got = useRef(0)
  const { later } = useLater()
  const check = (e) => {
    e?.preventDefault()
    const how = numberMark(typed, 48)
    if (how === 'none') return
    if (how === 'right') { got.current += worth(misses.current); misses.current = 0; setNote(null); setPhase('year'); return }
    misses.current += 1
    setNote(misses.current > 1 ? t(lang, '10 × 4 = 40 and 2 × 4 = 8. Add them.', '10 × 4 = 40 et 2 × 4 = 8. Additionne.', '10 × 4 = 40 וגם 2 × 4 = 8. חברו אותם.') : t(lang, 'Not yet. It moves 4 cm every year, for 12 years.', 'Pas encore. Elle bouge de 4 cm chaque année, pendant 12 ans.', 'עוד לא. הוא זז 4 ס"מ בכל שנה, במשך 12 שנה.'))
  }
  const choose = (c) => {
    setPick(c.id); setNote(null); setPhase('open')
    send(100, 0); later(500, () => send(0, 4))
    later(4900, () => {
      if (c.right) { got.current += worth(misses.current); setPhase('told'); onDone(got.current); return }
      misses.current += 1
      setTried((l) => [...l, c.id]); setPhase('far')
      setNote(t(lang, 'Much more than that! Look how wide the sea is now.', 'Bien plus que ça ! Regarde la largeur de la mer maintenant.', 'הרבה יותר מזה! תראו כמה רחב הים עכשיו.'))
    })
  }
  const told = phase === 'told'
  return (
    <Frame lang={lang} photo done={done || told}
      ask={told ? t(lang, 'Very slow, for a very long time: that made an ocean.', 'Très lentement, pendant très longtemps : cela a fait un océan.', 'לאט מאוד, במשך זמן רב מאוד: כך נוצר אוקיינוס.')
        : phase === 'sum' || phase === 'year' ? t(lang, 'Plates move about 4 cm a year. How far in 12 years?', 'Les plaques bougent d’environ 4 cm par an. Et en 12 ans ?', 'הלוחות זזים בערך 4 ס"מ בשנה. כמה ב-12 שנים?')
          : t(lang, 'And in 100 million years? How far is that?', 'Et en 100 millions d’années ? Quelle distance ?', 'וב-100 מיליון שנה? כמה זה רחוק?')}
      sub={phase === 'sum' ? t(lang, 'Your fingernails grow just as fast.', 'Tes ongles poussent à la même vitesse.', 'הציפורניים שלכם גדלות באותה מהירות.') : null}
      say={told ? { kind: 'good', text: t(lang, '40 km in 1 million years, so 4000 km in 100 million years. It is still moving.', '40 km en 1 million d’années, donc 4000 km en 100 millions d’années. Et ça bouge encore.', '40 ק"מ במיליון שנה, אז 4000 ק"מ ב-100 מיליון שנה. והיבשה עדיין זזה.') }
        : note ? { kind: 'miss', text: note }
          : phase === 'year' ? { kind: 'good', text: t(lang, 'Show 48 cm with your two hands: the land moved that far. Then press Go on.', 'Montre 48 cm avec tes deux mains : les terres ont bougé de ça. Puis appuie sur La suite.', 'הראו 48 ס"מ עם שתי הידיים: היבשה זזה כל כך הרבה. אחר כך לחצו על הלאה.') }
            : { kind: 'hint', text: phase === 'sum' ? t(lang, 'Type the number, then press Check.', 'Écris le nombre, puis appuie sur Vérifier.', 'כתבו את המספר, ואז לחצו על בדיקה.') : phase === 'open' ? t(lang, 'Watch the sea between South America and Africa.', 'Regarde la mer entre l’Amérique du Sud et l’Afrique.', 'הסתכלו על הים בין דרום אמריקה לאפריקה.') : t(lang, 'Tap what you think. Then watch.', 'Touche ton idée. Puis regarde.', 'לחצו על מה שאתם חושבים. ואז הסתכלו.') }}
      actions={phase === 'sum' ? <Go icon={Check} disabled={!typed.trim()} onClick={check}>{t(lang, 'Check', 'Vérifier', 'בדיקה')}</Go>
        : phase === 'year' ? <Go onClick={() => setPhase('far')}>{t(lang, 'Go on', 'La suite', 'הלאה')}</Go>
          : told ? <Go tone="plain" icon={RotateCcw} onClick={() => { send(100, 0); later(400, () => send(0, 4)) }}>{t(lang, 'Again', 'Encore', 'שוב')}</Go> : null}
      under={(box) => <Atlantic box={box} time={time} told={told} open={phase === 'open' || told} sum={phase === 'sum' || phase === 'year'} lang={lang} />}>
      {(box) => {
        const upright = box.w < box.h * 1.05
        return (
          <div dir={lang === 'he' ? 'rtl' : undefined} className="flex h-full flex-col justify-end px-3 pb-3 sm:px-8 sm:pb-6 short:!pb-1.5">
            {(phase === 'sum' || phase === 'year') && (
              <div className="flex flex-1 items-center justify-center">
                {phase === 'sum' ? (
                  <form onSubmit={check} dir="ltr" className="flex items-center gap-3 rounded-3xl bg-white/95 px-5 py-4 text-2xl font-black text-slate-900 shadow-2xl sm:gap-4 sm:px-8 sm:py-6 sm:text-5xl short:!py-2 short:!text-2xl">
                    <span className="whitespace-nowrap">12 × 4 =</span>
                    <input autoFocus inputMode="numeric" value={typed} onChange={(e) => setTyped(e.target.value.replace(/[^\d.,\s]/g, '').slice(0, 5))} aria-label={t(lang, 'How many centimetres', 'Combien de centimètres', 'כמה סנטימטרים')}
                      className="h-16 w-24 rounded-2xl border-4 border-[#c25e12] bg-white text-center text-3xl font-black tabular-nums outline-none focus:ring-4 focus:ring-orange-200 sm:h-20 sm:w-40 sm:text-5xl short:!h-11 short:!w-24 short:!text-2xl" />
                    <span>{t(lang, 'cm', 'cm', 'ס"מ')}</span>
                  </form>
                ) : <Told size={Math.max(30, Math.min(64, box.w * 0.05))}><span dir="ltr">12 × 4 = 48 {t(lang, 'cm', 'cm', 'ס"מ')}</span></Told>}
              </div>
            )}
            {!(phase === 'sum' || phase === 'year') && (
              <div className={`mx-auto grid w-full max-w-5xl gap-2 sm:gap-4 ${upright ? '' : 'grid-cols-3'}`}>
                {FAR.map((c) => {
                  const state = told ? (c.right ? 'right' : 'faded') : phase === 'open' ? (pick === c.id ? 'picked' : 'faded') : tried.includes(c.id) ? 'wrong' : 'idle'
                  return <Tile key={c.id} state={state} onClick={() => choose(c)}><span>{pick3(lang, c.words)}<span className="block text-[0.8em] font-bold opacity-80">{pick3(lang, c.far)}</span></span></Tile>
                })}
              </div>
            )}
          </div>
        )
      }}
    </Frame>
  )
}

function Atlantic({ box, time, told, open, sum, lang }) {
  const g = useMemo(() => {
    const { W, H, upright } = unitsFor(box, { tall: 720, wide: 720 })
    return { W, H, upright, cx: W / 2, cy: upright ? H * 0.44 : H * 0.53, r: upright ? W * 0.62 : H * 0.62 }
  }, [box.w, box.h]) // eslint-disable-line react-hooks/exhaustive-deps
  const map = ortho(g.cx, g.cy, g.r, ...BALL)
  const turns = turnsAt(time, { from: 'AFR' })
  const a = map.dot(turn(turns.SAM, spot(-36, -9)))
  const b = map.dot(spot(11, -9))
  const y = (a[1] + b[1]) / 2
  const mid = (a[0] + b[0]) / 2
  const long = g.r * 0.14
  const years = Math.round(time / 5) * 5
  return (
    <Earth box={[g.W, g.H]} cx={g.cx} cy={g.cy} r={g.r} ball={BALL} turns={turns} lit={0.7} sea="#1f75aa" deep="#0d3b63" out="#070d18" label={t(lang, 'The Atlantic Ocean from space, between America and Africa', 'L’océan Atlantique vu de l’espace, entre l’Amérique et l’Afrique', 'האוקיינוס האטלנטי מהחלל, בין אמריקה לאפריקה')}>
      {!sum && !told && <><Arrow x={a[0] - 20} y={y} dx={-long} dy={0} /><Arrow x={b[0] + 20} y={y} dx={long} dy={0} /></>}
      {open && !told && <text x={g.upright ? g.W / 2 : g.W * 0.045} y={g.upright ? g.H * 0.155 : g.H * 0.34} textAnchor={g.upright ? 'middle' : 'start'} fontSize={g.upright ? 40 : 54} fontWeight="900" fill="#ffab3d" stroke="#070d18" strokeWidth="10" paintOrder="stroke">{years ? t(lang, `${years} million years ago`, `il y a ${years} millions d’années`, `לפני ${years} מיליון שנה`) : t(lang, 'today', 'aujourd’hui', 'היום')}</text>}
      {told && time < 1 && (
        <g>
          <path d={`M${a[0] + 8} ${y}H${b[0] - 8}M${a[0] + 30} ${y - 18}l-22 18l22 18M${b[0] - 30} ${y - 18}l22 18l-22 18`} fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
          <Tag x={mid} y={y - 56} lang={lang} size={34} width={(b[0] - a[0]) * 0.98}>{t(lang, 'about 4000 km', 'environ 4000 km', 'בערך 4000 ק"מ')}</Tag>
        </g>
      )}
    </Earth>
  )
}
