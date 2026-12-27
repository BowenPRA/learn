// "BUILD A PLANET", 5. Your planet: free play, nothing marked. Every press adds to the last one, up to
// twelve; things can be put on the ground and ride along; the whole history plays as a film. Saved: only
// the list of what was done, the name and the sky.
import { useMemo, useRef, useState } from 'react'
import { Check, Clapperboard, Palette, RotateCcw, Shuffle } from 'lucide-react'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { pick3, t } from '../../../../components/scenes/kit.js'
import Thanks from '../../../../components/scenes/Thanks.jsx'
import Block, { Clock, Hands, Moves } from './Block.jsx'
import { layout, newId } from './controls.js'
import { block, farApart, press, shellUp, twoRanges } from './planet.js'
import { SKIES } from './paint.js'
import { ART } from './sprites.js'

const MOST = 12
const NAMES = [['Planet Mango', 'Planète Mangue', 'כוכב הלכת מנגו'], ['Planet Bruno', 'Planète Bruno', 'כוכב הלכת ברונו'], ['Planet Phở', 'Planète Phở', 'כוכב הלכת פה'], ['Planet Seven', 'Planète Sept', 'כוכב הלכת שבע'], ['Planet Coconut', 'Planète Coco', 'כוכב הלכת קוקוס'], ['Planet Socks', 'Planète Chaussette', 'כוכב הלכת גרב']]
const THINGS = { shell: ['shell', 'coquillage', 'צדף'], tree: ['tree', 'arbre', 'עץ'], flag: ['flag', 'drapeau', 'דגל'], bruno: ['Bruno', 'Bruno', 'ברונו'], bone: ['bone', 'os', 'עצם'] }
const CAN = [
  { id: 'two', ok: twoRanges, words: ['a sea between two mountains', 'une mer entre deux montagnes', 'ים בין שני הרים'] },
  { id: 'up', ok: shellUp, words: ['a shell on top of a mountain', 'un coquillage au sommet d’une montagne', 'צדף על פסגה של הר'] },
  { id: 'far', ok: (s) => farApart(s), words: ['Bruno on one side of the sea, his bone on the other', 'Bruno d’un côté de la mer, son os de l’autre', 'ברונו בצד אחד של הים, והעצם שלו בצד השני'] },
]
const SAID = {
  sea: ['A new sea.', 'Une nouvelle mer.', 'ים חדש.'], wider: ['The sea gets wider.', 'La mer s’élargit.', 'הים מתרחב.'], split: ['The mountains broke in two, and a sea came between them.', 'Les montagnes se sont coupées en deux, et une mer est venue entre elles.', 'ההרים נקרעו לשניים, וים נכנס ביניהם.'],
  closing: ['The sea floor goes under the land: a volcano grows.', 'Le fond de la mer passe sous la terre : un volcan grandit.', 'קרקעית הים נכנסת מתחת ליבשה: צומח הר געש.'], mountains: ['The rock folds: new mountains.', 'La roche se plie : de nouvelles montagnes.', 'הסלע מתקמט: הרים חדשים.'], higher: ['The mountains grow higher.', 'Les montagnes grandissent.', 'ההרים גדלים.'],
  broken: ['The plates slid past each other. The river broke.', 'Les plaques ont glissé. La rivière est cassée.', 'הלוחות החליקו זה לצד זה. הנהר נשבר.'],
  full: ['The sea is 600 km wide. That fills the picture.', 'La mer fait 600 km. Elle remplit l’image.', 'רוחב הים 600 ק"מ. הוא ממלא את התמונה.'], top: ['As high as it goes: about 8 km.', 'C’est le plus haut possible : environ 8 km.', 'זה הכי גבוה שאפשר: בערך 8 ק"מ.'], end: ['The plates do not slide any further in this picture.', 'Les plaques ne glissent pas plus loin dans cette image.', 'הלוחות לא מחליקים יותר בתמונה הזאת.'],
  wet: ['It cannot stand in the sea. Tap the land.', 'Ça ne tient pas dans la mer. Touche la terre.', 'זה לא יכול לעמוד בים. לחצו על היבשה.'], dry: ['A shell lives in the sea. First make a sea, then tap it.', 'Un coquillage vit dans la mer. Fais d’abord une mer, puis touche‑la.', 'צדף חי בים. קודם צרו ים, ואז לחצו עליו.'],
  put: ['It will ride along with the land.', 'Il va voyager avec la terre.', 'הוא ייסע יחד עם היבשה.'], last: ['120 million years! Press Watch the film.', '120 millions d’années ! Appuie sur Voir le film.', '120 מיליון שנה! לחצו על לראות את הסרט.'],
}
const add = (s, r) => ({ ...s, riders: [...s.riders.filter((q) => q.id !== r.id), r] })
const after = (s, e) => (typeof e === 'string' ? press(s, e).state : add(s, e))

export function Studio({ scene, lang, done, data, onDone }) {
  const [log, setLog] = useState(data?.log || []) // moves, and things put on the ground
  const [sky, setSky] = useState(data?.sky ?? 3)
  const [name, setName] = useState(data?.name ?? 0)
  const [found, setFound] = useState(data?.found || [])
  const [shot, setShot] = useState(null)
  const [hand, setHand] = useState(null) // the thing that waits for a place
  const [said, setSaid] = useState(null)
  const [film, setFilm] = useState(null) // { k, state }: the event that plays now
  const clockRef = useRef(null)
  const state = useMemo(() => log.reduce(after, block()), [log])
  const moves = log.filter((e) => typeof e === 'string')
  const busy = !!shot || !!film
  const rtl = lang === 'he' ? 'rtl' : undefined
  const save = (more) => { const s = { log, sky, name, found, ...more }; if (done || s.log.filter((e) => typeof e === 'string').length >= 3) onDone(0, s) }
  const look = (s, l) => { const more = CAN.filter((c) => !found.includes(c.id) && c.ok(s)).map((c) => c.id), f = more.length ? [...found, ...more] : found; setFound(f); save({ log: l, found: f }) }
  const go = (move) => {
    if (moves.length >= MOST) { setSaid('last'); return }
    const r = press(state, move)
    setHand(null)
    if (!r.moved) { setSaid(r.how); return }
    setSaid(null); setShot({ id: newId(), from: state, to: r.state, move, how: r.how, ms: 2400 })
  }
  // the film: every event from the flat land, one second a press
  const roll = (k, s) => {
    if (k >= log.length) { setFilm(null); return }
    const next = after(s, log[k])
    if (typeof log[k] !== 'string') { roll(k + 1, next); return }
    setFilm({ k, state: s }); setShot({ id: newId(), from: s, to: next, move: log[k], ms: 1100, film: k, quiet: true })
  }
  const end = (s) => {
    setShot(null)
    if (s.film != null) { roll(s.film + 1, s.to); return }
    const l = [...log, s.move]
    setLog(l); setSaid(moves.length + 1 >= MOST ? 'last' : s.how); look(s.to, l)
  }
  const drop = (at) => {
    if (!hand || busy || !at) return
    if (hand === 'shell' ? !at.wet : at.wet) { setSaid(hand === 'shell' ? 'dry' : 'wet'); setHand(null); return }
    const n = hand === 'tree' ? `tree${log.length}` : hand
    const l = [...log.filter((e) => typeof e === 'string' || e.id !== n), { id: n, kind: hand, plate: at.wet ? 'S' : at.side, m: at.wet ? at.m : Math.max(at.m, 6), z: hand === 'shell' ? 0.08 : at.z }]
    setLog(l); setHand(null); setSaid('put'); look(l.reduce(after, block()), l)
  }
  const restart = () => { setLog([]); setSaid(null); setHand(null); save({ log: [] }) }
  const chip = 'flex items-center justify-center gap-1.5 rounded-xl border-2 border-white/40 bg-black/45 px-3 font-black text-white backdrop-blur-sm transition-colors hover:bg-black/65 disabled:opacity-40'
  return (
    <Frame lang={lang} photo done={done || moves.length >= 3} ask={t(lang, 'Your planet. Make it as you like.', 'Ta planète, comme tu veux.', 'כוכב הלכת שלכם. בנו אותו איך שאתם רוצים.')}
      say={{ kind: 'hint', text: film ? t(lang, 'Your film…', 'Ton film…', 'הסרט שלכם…') : hand ? (hand === 'shell' ? t(lang, 'Now tap the sea.', 'Maintenant, touche la mer.', 'עכשיו לחצו על הים.') : t(lang, 'Now tap the land.', 'Maintenant, touche la terre.', 'עכשיו לחצו על היבשה.')) : said ? pick3(lang, SAID[said]) : t(lang, 'Tap Together, Apart or Past, then do it again.', 'Touche Ensemble, S’écarter ou Glisser, et recommence.', 'לחצו על "זה אל זה", "זה מזה" או "זה לצד זה", ושוב.') }}
      actions={<>
        {moves.length > 0 && <Go tone="plain" icon={RotateCcw} disabled={busy} onClick={restart} label={t(lang, 'Start again', 'Recommencer', 'להתחיל מחדש')} />}
        <Go icon={Clapperboard} disabled={busy || moves.length < 2} onClick={() => roll(0, block())}>{t(lang, 'Watch the film', 'Voir le film', 'לראות את הסרט')}</Go>
      </>}
      under={(box) => {
        const L = layout(box)
        const top = L.flat ? 36 : L.upright ? 60 : 78
        const things = Object.entries(THINGS).map(([k, w]) => (
          <button key={k} type="button" data-thing={k} disabled={busy} onClick={() => { setHand(hand === k ? null : k); setSaid(null) }} aria-pressed={hand === k} aria-label={pick3(lang, w)}
            className={`flex items-center justify-center rounded-2xl border-[3px] bg-white/90 shadow-lg transition-all disabled:opacity-50 ${hand === k ? 'scale-110 border-[#099adf] ring-4 ring-[#7fd4ff]' : 'border-slate-300'}`} style={{ width: L.flat ? 44 : L.upright ? 54 : 62, height: L.flat ? 44 : L.upright ? 54 : 62 }}>
            <svg viewBox="-4 -4 108 108" className="h-[84%] w-[84%]" aria-hidden="true" dangerouslySetInnerHTML={{ __html: ART[k] }} />
          </button>
        ))
        const todo = CAN.find((c) => !found.includes(c.id))
        const goals = L.flat ? (todo ? <p dir={rtl} className="rounded-xl bg-black/50 px-3 py-1 text-[13px] font-bold leading-tight text-white">{t(lang, 'Can you make…', 'Peux‑tu faire…', 'תצליחו ליצור…')} {pick3(lang, todo.words)}</p> : null) : (
          <ul dir={rtl} className={`rounded-2xl bg-black/50 px-3 py-2 ${L.upright ? 'text-[13px]' : 'text-[15px]'} font-bold leading-tight text-white`}>
            <li className="mb-1 font-black">{t(lang, 'Can you make…', 'Peux‑tu faire…', 'תצליחו ליצור…')}</li>
            {CAN.map((c) => <li key={c.id} className="mb-1 flex items-start gap-2"><span className={`mt-[0.05em] flex h-[1.25em] w-[1.25em] shrink-0 items-center justify-center rounded-full border-2 ${found.includes(c.id) ? 'border-white bg-[#3d7a1c]' : 'border-white/80'}`}>{found.includes(c.id) && <Check className="h-[80%] w-[80%]" strokeWidth={5} />}</span>{pick3(lang, c.words)}</li>)}
          </ul>
        )
        return (
          <>
            <Block box={box} state={film ? film.state : state} shot={shot} onEnd={end} onTap={hand ? drop : undefined} clockRef={clockRef} look={{ upright: L.upright, low: L.low + (L.upright ? 62 : 0), head: L.upright ? 176 : L.head, right: L.right, sky, slides: 3, bodies: L.upright ? {} : L.flat ? {} : { moon: [0.42, 0.2], ring: [0.56, 0.18] } }}
              label={t(lang, 'Your planet: a block of land, cut open at the front', 'Ta planète : un bloc de terre coupé devant', 'כוכב הלכת שלכם: גוש של יבשה, חתוך מלפנים')} />
            <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/45 to-transparent" />
            <div className="absolute flex flex-col items-start gap-1.5" style={{ left: L.flat ? 10 : L.upright ? 12 : 26, top }}>
              <button type="button" disabled={busy} onClick={() => { const n = (name + 1) % NAMES.length; setName(n); save({ name: n }) }} dir={rtl} className={`${chip} h-11 text-base sm:text-xl short:!h-9 short:!text-sm`} aria-label={`${pick3(lang, NAMES[name])}. ${t(lang, 'New name', 'Nouveau nom', 'שם חדש')}`}>{pick3(lang, NAMES[name])}<Shuffle className="h-4 w-4 opacity-80" strokeWidth={3} /></button>
              <div className="relative h-10 w-56 sm:h-14"><Clock lang={lang} clockRef={clockRef} className="left-1 top-0" /></div>
              {!L.flat && <div dir="ltr" className="flex flex-wrap gap-1" style={{ width: L.upright ? 176 : 250 }}>{moves.map((m, i) => <Hands key={i} kind={m} className={`h-6 w-10 rounded-md p-0.5 ${film && moves.length - log.slice(film.k).filter((e) => typeof e === 'string').length === i ? 'bg-[#ffd400]' : 'bg-white/85'}`} />)}</div>}
            </div>
            <div className="absolute" style={L.flat ? { right: 172, top: 38, width: 330 } : L.upright ? { right: 10, top: top + 52, width: box.w * 0.46 } : { right: 18, top: top - 8, width: 316 }}>
              {goals}
              {L.upright && <Thanks lang={lang} credits={scene.credits} className="mt-1 !px-1 !text-white/80" label={['Who made the photos?', 'Qui a fait les photos ?', 'מי צילם את התמונות?']} />}
            </div>
            <div className={`absolute z-10 flex ${L.flat ? 'bottom-1.5 left-2 gap-1.5' : L.upright ? 'inset-x-0 justify-center gap-2' : 'left-6 gap-2'}`} style={L.flat ? undefined : { bottom: L.upright ? L.low + 6 : 26 }}>{things}</div>
            <button type="button" disabled={busy} onClick={() => { const n = (sky + 1) % SKIES.length; setSky(n); save({ sky: n }) }} className={`${chip} absolute z-10 h-11 short:!h-9`} style={L.flat ? { left: 262, bottom: 8 } : L.upright ? { right: 10, top } : { right: 24, bottom: 46, height: 48 }}><Palette className="h-5 w-5" strokeWidth={2.5} /><span dir={rtl} className={L.flat || L.upright ? 'text-sm' : ''}>{t(lang, 'Sky', 'Ciel', 'שמיים')}</span></button>
            {!L.flat && !L.upright && <div className="absolute bottom-2 right-5 z-10"><Thanks lang={lang} credits={scene.credits} className="!p-0 !text-slate-700" label={['Who made the photos?', 'Qui a fait les photos ?', 'מי צילם את התמונות?']} /></div>}
            <div className={`absolute z-10 ${L.flat ? 'bottom-1.5 right-2' : 'bottom-3'}`} style={L.flat ? undefined : L.upright ? { left: 0, right: 0 } : { left: 390, right: 150 }}><Moves lang={lang} onMove={go} busy={busy || !!hand} size={L.upright || L.flat ? L.size : { ...L.size, w: Math.min(190, (box.w - 590) / 3) }} column={L.flat} /></div>
          </>
        )
      }} />
  )
}
