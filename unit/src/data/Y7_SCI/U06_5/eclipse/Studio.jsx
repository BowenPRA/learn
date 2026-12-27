// "WHO GOES DARK?", 5. Your eclipse: free play, nothing marked. Put anybody anywhere on the toy Earth,
// move the Moon, switch the Sun on and see what each one does; or let one month go by. Tap somebody
// on the Earth and their own sky opens, which can become a poster. Three things to try tick
// themselves off. Who stands where and the Moon's stop are saved.
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Check, Image as Picture, Moon, RefreshCw, Sun, Trash2, X } from 'lucide-react'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { pick3, t } from '../../../../components/scenes/kit.js'
import Thanks from '../../../../components/scenes/Thanks.jsx'
import { TOY, isDay, kindOf, litPart, moonIn, placeAt, seesMoon, shadowGoes, sunFrom, wrap } from '../../../../utils/eclipseMarks.js'
import { BRUNO, FRIENDS, bowen, cat, dogOf, flower, hammock, hens, rooster } from '../art.js'
import { NotToScale, Pic, SkyWindow, Space, Word } from '../bits.jsx'
import { useKey } from '../pics.js'
import { useGlide, useRide } from '../move.js'
import Toy, { Fill, MoonKeys } from './Toy.jsx'
import { viewOf } from './view.js'

const SPOTS = [0, 28, 66, 145, 180, 215, -66, -28]
const DOGS = ['bruno', 'poodle', 'golden']
// `of`: "of …" in French, for its sky and its poster
const WHO = [
  { id: 'bowen', of: 'de M. Bowen', name: ['Mr Bowen', 'M. Bowen', 'מר בואן'], size: 1.04 }, { id: 'bruno', of: 'de Bruno', name: ['Bruno', 'Bruno', 'ברונו'], size: 1 },
  { id: 'poodle', of: 'du chien blanc', name: ['the white dog', 'le chien blanc', 'הכלב הלבן'], size: 0.94 }, { id: 'golden', of: 'du chien doré', name: ['the golden dog', 'le chien doré', 'הכלב הזהוב'], size: 0.94 },
  { id: 'hens', of: 'des poules', name: ['the hens', 'les poules', 'התרנגולות'], size: 1.04 }, { id: 'rooster', of: 'du coq', name: ['the rooster', 'le coq', 'התרנגול'], size: 0.92 },
  { id: 'cat', of: 'du chat', name: ['the cat', 'le chat', 'החתול'], size: 0.94 }, { id: 'flower', of: 'des fleurs', name: ['the flowers', 'les fleurs', 'הפרחים'], size: 0.96 },
  { id: 'hammock', of: 'du hamac', name: ['the hammock', 'le hamac', 'הערסל'], size: 0.92 },
]
const FIRST = { rooster: 0, hens: -28, bowen: 28, bruno: 180 }
const TRY = [
  { id: 'rooster', words: ['a black Sun for the rooster', 'un Soleil noir pour le coq', 'שמש שחורה לתרנגול'] },
  { id: 'howl', words: ['a red Moon and three dogs that howl', 'une Lune rouge et trois chiens qui hurlent', 'ירח אדום ושלושה כלבים שמייללים'] },
  { id: 'nobody', words: ['a solar eclipse with nobody in the dark', 'une éclipse de Soleil sans personne dans le noir', 'ליקוי חמה בלי אף אחד בחושך'] },
]
const TITLES = [
  (w, of) => [`The Great Eclipse of ${w[0]}`, `La grande éclipse ${of}`, `הליקוי הגדול של ${w[2]}`],
  () => ['The Day the Sun Went Out', 'Le jour où le Soleil s’est éteint', 'היום שבו השמש כבתה'],
  () => ['Dark Over Hội An', 'Nuit noire sur Hội An', 'חושך מעל הוי אן'],
  (w) => [`${w[0][0].toUpperCase()}${w[0].slice(1)}: One Straight Line`, `${w[1][0].toUpperCase()}${w[1].slice(1)} : une ligne droite`, `${w[2]}: קו ישר אחד`],
]
// a poster only for a sky with an eclipse in it, and only the names that are true for it
const FITS = { all: [0, 1, 2, 3], part: [0, 3], red: [0, 3] }
const VIEW = { tall: 720, drop: -26, side: 330 }

/** What somebody does now. `sky`: 'day', 'part', 'all', 'night' or 'red'; `back`: the light has just come back. */
function poseOf(id, sky, back) {
  const dark = sky === 'all' || sky === 'night' || sky === 'red'
  const asleep = sky === 'all' || sky === 'night'
  if (id === 'bowen') return bowen(sky === 'part' ? { shades: true } : sky === 'red' ? { handRight: [72, 38] } : sky === 'all' ? { handLeft: [-66, 46], handRight: [66, 46] } : {})
  if (id === 'hammock') return hammock(asleep)
  if (id === 'hens') return hens(dark)
  if (id === 'rooster') return rooster(dark ? 'sit' : back ? 'crow' : 'walk')
  if (id === 'cat') return cat(!dark)
  if (id === 'flower') return flower(!dark)
  return dogOf(id === 'bruno' ? BRUNO : FRIENDS[id === 'poodle' ? 2 : 1], sky === 'red' ? 'howl' : sky === 'part' ? 'glasses' : 'sit', id === 'poodle' ? 1 : 0)
}

export function Studio({ scene, lang, data, onDone }) {
  const [where, setWhere] = useState(data?.where || FIRST)
  const [pick, setPick] = useState(null) // a figure from the tray, to put somewhere
  const [open, setOpen] = useState(null) // whose sky is open
  const [poster, setPoster] = useState(null)
  const [found, setFound] = useState(data?.found || [])
  const [begun, setBegun] = useState(!!data)
  const [back, setBack] = useState(false) // the rooster has just seen the light come back
  const ride = useRide(data?.stop ?? 6)
  const [light, shine] = useGlide(0)
  const [on, setOn] = useState(false)
  const lit = on && light > 0.7
  const save = (more = {}) => onDone(0, { where, stop: wrap(ride.aim), found, ...more })

  const skyOf = (deg, stop = ride.at) => {
    if (!lit) return 'day'
    const day = isDay(deg)
    if (day) { const k = kindOf(sunFrom(deg, stop).cover); return k === 'none' ? 'day' : k }
    return seesMoon(deg, stop) && moonIn(stop) === 'all' ? 'red' : 'night'
  }
  const rooster0 = where.rooster != null ? skyOf(where.rooster) : null
  const was = useRef(null)
  useEffect(() => {
    const before = was.current
    was.current = rooster0
    const id = rooster0 === 'all' ? setTimeout(() => setBack(false), 0) : before === 'all' && (rooster0 === 'part' || rooster0 === 'day') ? setTimeout(() => setBack(true), 0) : 0
    return () => clearTimeout(id)
  }, [rooster0])
  // what has been made ticks itself off
  useEffect(() => {
    if (!lit) return undefined
    const here = []
    if (rooster0 === 'all') here.push('rooster')
    if (DOGS.every((d) => where[d] != null && skyOf(where[d]) === 'red')) here.push('howl')
    if (ride.still && typeof shadowGoes(ride.aim) === 'number' && !Object.values(where).some((d) => skyOf(d) === 'all')) here.push('nobody')
    const more = here.filter((x) => !found.includes(x))
    if (!more.length) return undefined
    const id = setTimeout(() => { const all = [...found, ...more]; setFound(all); save({ found: all }) }, 0)
    return () => clearTimeout(id)
  })

  const flip = () => { const n = !on; setOn(n); setBegun(true); shine(n ? 1 : 0, n ? 1.2 : 0.3); if (n) save() }
  const month = () => { if (!on) { setOn(true); shine(1, 1) } setBegun(true); setPick(null); ride.to(Math.round(ride.aim) + TOY.stops, false, 3.1); save() }
  const step = (d) => { setBegun(true); ride.step(d) }
  const put = (deg) => {
    const next = Object.fromEntries(Object.entries(where).filter(([k, d]) => d !== deg && k !== pick))
    next[pick] = deg
    setWhere(next); setPick(null); setOpen(null); setBegun(true); save({ where: next })
  }
  const away = () => { const next = { ...where }; delete next[open]; setWhere(next); setOpen(null); save({ where: next }) }

  const touch = (id) => (pick && pick !== id ? put(where[id]) : pick === id ? setPick(null) : setOpen(open === id ? null : id))

  const nameOf = (id) => pick3(lang, WHO.find((w) => w.id === id).name)
  const says = { rooster: back && rooster0 !== 'all' ? t(lang, 'cock-a-doodle-doo!', 'cocorico !', 'קוּקוּרִיקוּ!') : null }
  const figures = Object.entries(where).map(([id, deg]) => {
    const sky = skyOf(deg)
    return { id, deg, svg: poseOf(id, sky, back), size: WHO.find((w) => w.id === id).size, name: nameOf(id), mark: open === id ? '#7fd4ff' : null, can: true,
      says: lit ? says[id] || (DOGS.includes(id) && sky === 'red' ? t(lang, 'awooo!', 'aouuuh !', 'אאוווּ!') : id === 'hammock' && (sky === 'all' || sky === 'night') ? 'z z z' : id === 'hens' && sky === 'day' ? t(lang, 'cluck!', 'cot cot !', 'קוּק קוּק!') : null) : null }
  })
  const windowOf = (id, className, name, whole = false) => {
    const deg = where[id]
    const sky = skyOf(deg, ride.at)
    const s = wrap(ride.at)
    const moon = !isDay(deg) && seesMoon(deg, s) ? { lit: sky === 'red' ? 1 : litPart(s), red: sky === 'red' ? 1 : 0, turn: 20 } : null
    return <SkyWindow lang={lang} svg={poseOf(id, lit ? sky : 'day', back)} sun={isDay(deg) ? { ...sunFrom(deg, s), cover: lit ? sunFrom(deg, s).cover : 0 } : null} moon={moon} x={moon ? 58 : 0} dark={isDay(deg) ? (sky === 'all' ? 1 : 0) : 1} scale={id === 'hammock' || id === 'rooster' ? 1.08 : id === 'hens' ? 1.4 : 1.2} whole={whole} name={name} className={className} />
  }

  const hint = pick ? t(lang, `Now tap a place on the Earth for ${nameOf(pick)}.`, `Touche maintenant une place sur la Terre : ${nameOf(pick)}.`, `עכשיו לחצו על מקום בכדור הארץ: ${nameOf(pick)}.`)
    : !begun ? t(lang, 'Tap a figure, then tap a place on the Earth.', 'Touche un personnage, puis une place sur la Terre.', 'לחצו על דמות, ואז על מקום בכדור הארץ.')
      : !on ? t(lang, 'Move the Moon. Then press Sun on.', 'Bouge la Lune. Puis appuie sur Allumer le Soleil.', 'הזיזו את הירח. אחר כך לחצו על להדליק את השמש.')
        : t(lang, 'Tap somebody on the Earth to see their sky.', 'Touche quelqu’un sur la Terre pour voir son ciel.', 'לחצו על מישהו בכדור הארץ כדי לראות את השמיים שלו.')
  const rtl = lang === 'he' ? 'rtl' : undefined

  return (
    <Frame lang={lang} dark done ask={t(lang, 'Make your own eclipse.', 'Fais ta propre éclipse.', 'תעשו ליקוי משלכם.')} say={{ kind: 'hint', text: hint }} under={() => <Space />}
      actions={<>
        <Go tone="plain" icon={Moon} onClick={month} disabled={!ride.still} label={t(lang, 'One month', 'Un mois', 'חודש אחד')}><span className="max-sm:hidden">{t(lang, 'One month', 'Un mois', 'חודש אחד')}</span></Go>
        <Go icon={Sun} onClick={flip} className="whitespace-nowrap">{on ? t(lang, 'Sun off', 'Éteindre', 'לכבות') : t(lang, 'Sun on', 'Allumer', 'להדליק')}</Go>
      </>}>
      {(box) => {
        const v = viewOf(box, VIEW)
        const tray = (
          <div dir={rtl} className={v.upright ? 'relative z-10 grid shrink-0 grid-cols-9 gap-1 px-2 pb-1.5' : 'grid grid-cols-5 gap-1.5 short:!grid-cols-9 short:!gap-1'}>
            {WHO.map((w) => (
              <button key={w.id} type="button" data-pick={w.id} aria-label={pick3(lang, w.name)} aria-pressed={pick === w.id} onClick={() => { setPick(pick === w.id ? null : w.id); setOpen(null) }}
                className={`flex aspect-square items-end justify-center overflow-hidden rounded-xl border-[3px] bg-[#cfe8fb] transition-colors ${pick === w.id ? 'border-[#c25e12] ring-4 ring-[#ffb26b]' : where[w.id] != null ? 'border-white/25 opacity-55' : 'border-white'}`}>
                <svg viewBox={w.id === 'hammock' ? '-86 -132 172 142' : '-52 -104 104 110'} className="h-full w-full"><Pic svg={poseOf(w.id, w.id === 'cat' ? 'night' : 'day', false)} /></svg>
              </button>
            ))}
          </div>
        )
        const list = (
          <ul dir={rtl} className={v.upright ? 'relative z-10 flex shrink-0 justify-center gap-3 px-2 pb-1 text-xs font-bold leading-tight text-white' : 'grid gap-1 rounded-2xl bg-black/45 p-2.5 text-[15px] font-bold leading-tight text-white short:!hidden'}>
            <li className={`font-black text-white/70 ${v.upright ? 'hidden' : ''}`}>{t(lang, 'Can you make…', 'Peux-tu faire…', 'אתם יכולים לעשות…')}</li>
            {(v.upright ? [TRY.find((f) => !found.includes(f.id)) || TRY[2]] : TRY).map((f) => { const ok = found.includes(f.id); return <li key={f.id} data-try={f.id} className={`flex items-center gap-2 ${ok ? 'text-[#b9e59a]' : ''}`}><span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${ok ? 'border-[#3d7a1c] bg-[#3d7a1c] text-white' : 'border-white/50'}`}>{ok && <Check className="h-3.5 w-3.5" strokeWidth={4} />}</span>{v.upright && !ok ? t(lang, 'Can you make ', 'Peux-tu faire ', 'אתם יכולים לעשות ') : ''}{pick3(lang, f.words)}{v.upright && !ok ? '?' : ''}</li> })}
          </ul>
        )
        const panel = open && where[open] != null && (
          <div className={v.upright ? 'relative z-10 mx-auto w-[236px] shrink-0 pb-2' : 'relative w-full'}>
            {windowOf(open, v.upright ? 'h-[168px] w-full' : 'h-[244px] w-full short:!mx-auto short:!h-[128px] short:!w-[160px]', t(lang, `the sky over ${nameOf(open)}`, `le ciel ${WHO.find((w) => w.id === open).of}`, `השמיים מעל ${nameOf(open)}`))}
            <div dir={rtl} className="mt-1.5 flex items-center justify-between gap-2">
              {FITS[skyOf(where[open])]
                ? <button type="button" onClick={() => setPoster({ id: open, n: 0, fits: FITS[skyOf(where[open])] })} className="flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#c25e12] px-3 text-sm font-black text-white shadow-lg hover:bg-[#d06816]"><Picture className="h-5 w-5" strokeWidth={2.75} />{t(lang, 'Make a poster', 'Faire une affiche', 'לעשות פוסטר')}</button>
                : <span className="flex min-h-[44px] items-center px-1 text-sm font-black text-white/80">{t(lang, 'No eclipse here', 'Pas d’éclipse ici', 'אין כאן ליקוי')}</span>}
              <span className="flex gap-1.5">
                <button type="button" onClick={away} aria-label={t(lang, 'Take away', 'Enlever', 'להוריד')} className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/90 text-slate-700 shadow-lg"><Trash2 className="h-5 w-5" strokeWidth={2.5} /></button>
                <button type="button" onClick={() => setOpen(null)} aria-label={t(lang, 'Close', 'Fermer', 'לסגור')} className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/90 text-slate-700 shadow-lg"><X className="h-5 w-5" strokeWidth={3} /></button>
              </span>
            </div>
          </div>
        )
        return (
          <div className="flex h-full flex-col">
            {v.upright && list}
            <div className="relative min-h-0 flex-1">
              <Fill>{(inner) => (
                <Toy box={inner} view={{ ...VIEW, upright: v.upright }} lang={lang} stop={ride.at} light={light} figures={figures} onTap={touch} way={ride.way}>
                  {() => pick && SPOTS.filter((d) => !Object.entries(where).some(([k, q]) => q === d && k !== pick)).map((d) => <Spot key={d} deg={d} onTap={() => put(d)} label={t(lang, 'a place on the Earth', 'une place sur la Terre', 'מקום בכדור הארץ')} />)}
                </Toy>
              )}</Fill>
              {!v.upright && <MoonKeys lang={lang} ride={ride} onStep={step} className="absolute bottom-3 left-[2.5%] short:!bottom-1.5" />}
              {!v.upright && <div className="absolute right-[1.2%] top-1 flex w-[318px] max-w-[34%] flex-col gap-2 short:!w-[340px] short:!max-w-[42%]">{panel || list}{tray}</div>}
              <NotToScale lang={lang} words={t(lang, 'A toy Earth: not to scale', 'Une Terre jouet : pas à l’échelle', 'כדור ארץ צעצוע: לא בקנה מידה')} className={v.upright ? 'hidden' : 'left-[230px] bottom-2 text-left short:!hidden'} />
              {!v.upright && scene.credits && <Thanks lang={lang} credits={scene.credits} className="absolute bottom-1 right-[1%]" label={['Who made these photos?', 'Qui a fait ces photos ?', 'מי צילם את התמונות?']} />}
            </div>
            {v.upright && panel}
            {v.upright && !panel && <div className="flex shrink-0 justify-center pb-2"><MoonKeys lang={lang} ride={ride} onStep={step} /></div>}
            {v.upright && !panel && tray}
            {v.upright && scene.credits && <Thanks lang={lang} credits={scene.credits} className="!self-center" label={['Who made these photos?', 'Qui a fait ces photos ?', 'מי צילם את התמונות?']} />}
            {poster && where[poster.id] != null && createPortal(
              <div className="fixed inset-0 z-50 flex flex-col bg-black" role="dialog" aria-label={t(lang, 'Your poster', 'Ton affiche', 'הפוסטר שלכם')}>
                <div className="relative min-h-0 flex-1">
                  {windowOf(poster.id, 'absolute inset-0 !rounded-none !border-0', undefined, true)}
                  <h2 dir={rtl} className="pointer-events-none absolute inset-x-4 bottom-[4%] text-balance text-center font-black uppercase leading-[1.02] tracking-tight text-[#ffd400]" style={{ fontSize: 'clamp(1.9rem, 6.4vw, 5.4rem)', textShadow: '0 4px 0 #000, 0 6px 26px rgba(0,0,0,.9)' }}>{pick3(lang, TITLES[poster.fits[poster.n]](WHO.find((w) => w.id === poster.id).name, WHO.find((w) => w.id === poster.id).of))}</h2>
                </div>
                <div dir={rtl} className="flex shrink-0 justify-center gap-3 bg-black p-3">
                  <Go tone="plain" icon={RefreshCw} onClick={() => setPoster({ ...poster, n: (poster.n + 1) % poster.fits.length })}>{t(lang, 'Another name', 'Un autre nom', 'שם אחר')}</Go>
                  <Go tone="go" icon={X} onClick={() => setPoster(null)}>{t(lang, 'Close', 'Fermer', 'לסגור')}</Go>
                </div>
              </div>, document.body)}
          </div>
        )
      }}
    </Frame>
  )
}

/** An empty place on the Earth, waiting for the figure that was picked. */
function Spot({ deg, onTap, label }) {
  const p = placeAt(deg, 44)
  const key = useKey()
  return (
    <g data-spot={deg} role="button" tabIndex={0} aria-label={label} className="cursor-pointer outline-none" onClick={onTap} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onTap() } }}>
      <circle key={key} cx={p.x} cy={p.y} r="42" fill="#c25e12" fillOpacity="0.35" stroke="#ffb26b" strokeWidth="6" strokeDasharray="12 9" className="animate-pulse" /><Word x={p.x} y={p.y + 17} size={50}>+</Word>
    </g>
  )
}
