// "BUILD A PLANET", 3. The shell: more than one press, in the right order. Dry land and no sea. Apart
// opens a sea and a shell comes to live on its floor; Together closes it; Together once more folds it
// up. It works from every place, so there is no dead end; after six presses the line gives the plan.
import { useRef, useState } from 'react'
import { RotateCcw } from 'lucide-react'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { pick3, t } from '../../../../components/scenes/kit.js'
import Block, { Clock, Hands, Moves } from './Block.jsx'
import { layout, newId } from './controls.js'
import { block, shellPress, shellUp } from './planet.js'

const FLAT = block()
const SAID = {
  sea: ['A new sea! And a shell lives on its floor.', 'Une nouvelle mer ! Et un coquillage vit au fond.', 'ים חדש! וצדף חי על הקרקעית.'],
  wider: ['A bigger sea. The shell is still at the bottom.', 'Une mer plus grande. Le coquillage est toujours au fond.', 'ים גדול יותר. הצדף עדיין למטה.'],
  full: ['The sea is 600 km wide. That fills the picture. The shell is still at the bottom.', 'La mer fait 600 km. Elle remplit l’image. Le coquillage est toujours au fond.', 'רוחב הים 600 ק"מ. הוא ממלא את התמונה. הצדף עדיין למטה.'],
  split: ['The mountains broke in two, and a sea came between them.', 'Les montagnes se sont coupées en deux, et une mer est venue entre elles.', 'ההרים נקרעו לשניים, וים נכנס ביניהם.'],
  dry: ['High mountains, but no shell. Where do shells live?', 'De hautes montagnes, mais pas de coquillage. Où vivent les coquillages ?', 'הרים גבוהים, אבל בלי צדף. איפה חיים צדפים?'],
  broken: ['The river broke. Still no sea.', 'La rivière est cassée. Toujours pas de mer.', 'הנהר נשבר. עדיין אין ים.'],
  slid: ['The plates slid past each other. The shell did not go up.', 'Les plaques ont glissé. Le coquillage n’est pas monté.', 'הלוחות החליקו זה לצד זה. הצדף לא עלה.'],
  end: ['The plates do not slide any further in this picture.', 'Les plaques ne glissent pas plus loin dans cette image.', 'הלוחות לא מחליקים יותר בתמונה הזאת.'],
  smaller: ['The sea is smaller: its floor goes under the land.', 'La mer est plus petite : son fond passe sous la terre.', 'הים קטן יותר: הקרקעית שלו נכנסת מתחת ליבשה.'],
  closed: ['The sea has closed. The shell is on dry land now.', 'La mer s’est refermée. Le coquillage est sur la terre maintenant.', 'הים נסגר. עכשיו הצדף נמצא ביבשה.'],
}
// after six presses: the next step from where they are
const PLAN = {
  open: ['First make a sea. Tap Apart.', 'Fais d’abord une mer. Touche S’écarter.', 'קודם צרו ים. לחצו על "זה מזה".'],
  close: ['Now close the sea. Tap Together.', 'Maintenant, referme la mer. Touche Ensemble.', 'עכשיו סגרו את הים. לחצו על "זה אל זה".'],
  fold: ['The shell is on dry land. Tap Together once more.', 'Le coquillage est sur la terre. Touche encore Ensemble.', 'הצדף נמצא ביבשה. לחצו שוב על "זה אל זה".'],
}
export function Shell({ lang, done, onDone }) {
  const [state, setState] = useState(() => (done ? ['apart', 'together', 'together'].reduce((s, m) => shellPress(s, m).state, FLAT) : FLAT))
  const [shot, setShot] = useState(null)
  const [said, setSaid] = useState(null)
  const [busy, setBusy] = useState(false)
  const [moves, setMoves] = useState(done ? ['apart', 'together', 'together'] : [])
  const [n, setN] = useState(0) // presses in all: starting again does not take them away
  const clockRef = useRef(null)
  const up = shellUp(state)
  const late = n >= 6 && !up
  const go = (move) => {
    const r = shellPress(state, move)
    setN(n + 1)
    if (!r.moved) { setSaid(r.how === 'top' ? 'dry' : r.how); return }
    setBusy(true); setSaid(null); setMoves((l) => [...l, move])
    const shell = state.riders.length > 0
    setShot({ id: newId(), from: state, to: r.state, move, how: { mountains: 'dry', higher: 'dry', broken: shell ? 'slid' : 'broken', closing: r.state.sea ? 'smaller' : 'closed' }[r.how] || r.how })
  }
  const end = (s) => {
    setState(s.to); setBusy(false); setSaid(s.how)
    if (shellUp(s.to)) onDone(n <= 6 ? 3 : 1.5)
  }
  const restart = () => { setState(FLAT); setMoves([]); setSaid(null); setShot(null) }
  return (
    <Frame lang={lang} photo done={done || up}
      ask={t(lang, 'Put a sea shell on top of a mountain. There is no sea yet!', 'Mets un coquillage au sommet d’une montagne. Il n’y a pas encore de mer !', 'שימו צדף על פסגה של הר. עדיין אין ים!')}
      say={up ? { kind: 'good', text: t(lang, `${state.years} million years. That is how sea animals got to the top of Everest.`, `${state.years} millions d’années. C’est ainsi que des animaux marins sont arrivés au sommet de l’Everest.`, `${state.years} מיליון שנה. כך הגיעו בעלי חיים מהים לפסגת האוורסט.`) }
        : late && !busy ? { kind: 'miss', text: pick3(lang, PLAN[state.riders.length ? (state.sea ? 'close' : 'fold') : 'open']) }
          : said ? { kind: ['dry', 'broken', 'slid', 'wider', 'full', 'end'].includes(said) ? 'miss' : 'hint', text: pick3(lang, SAID[said]) }
            : { kind: 'hint', text: busy ? t(lang, '10 million years go by…', '10 millions d’années passent…', '10 מיליון שנה עוברות…') : t(lang, 'Tap Together, Apart or Past. You may tap more than once.', 'Touche Ensemble, S’écarter ou Glisser. Tu peux toucher plusieurs fois.', 'לחצו על "זה אל זה", "זה מזה" או "זה לצד זה". אפשר ללחוץ כמה פעמים.') }}
      actions={!up && moves.length > 0 ? <Go tone="plain" icon={RotateCcw} disabled={busy} onClick={restart} label={t(lang, 'Start again', 'Recommencer', 'להתחיל מחדש')}><span className="hidden sm:inline short:!hidden">{t(lang, 'Start again', 'Recommencer', 'להתחיל מחדש')}</span></Go> : null}
      under={(box) => {
        const L = layout(box)
        const top = L.flat ? 40 : L.upright ? 96 : 84
        return (
          <>
            <div className="absolute inset-0">
              <Block box={box} state={state} shot={shot} onEnd={end} clockRef={clockRef} look={{ upright: L.upright, low: L.low, head: L.head, right: L.right, sky: 1, slides: 3, bodies: L.bodies.clock }}
                label={t(lang, 'A block of land, cut open at the front', 'Un bloc de terre coupé devant', 'גוש של יבשה, חתוך מלפנים')} />
            </div>
            <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/45 to-transparent" />
            <Clock lang={lang} clockRef={clockRef} style={L.flat ? { left: 14, top } : L.upright ? { left: 14, top } : { left: 34, top }} />
            {moves.length > 0 && <div dir="ltr" className="absolute flex flex-wrap gap-1.5" style={{ left: L.flat ? 14 : L.upright ? 14 : 34, top: top + (L.flat ? 38 : L.upright && box.w < 640 ? 46 : 74), maxWidth: L.upright ? box.w - 28 : 300 }}>{moves.slice(-12).map((m, i) => <Hands key={i} kind={m} className="h-7 w-12 rounded-lg bg-white/90 p-0.5 sm:h-9 sm:w-16" />)}</div>}
            <div className={`absolute z-10 ${L.flat ? 'bottom-1.5 right-2' : 'inset-x-0 bottom-3'}`}><Moves lang={lang} onMove={go} busy={busy || up} size={L.size} column={L.flat} /></div>
          </>
        )
      }} />
  )
}
