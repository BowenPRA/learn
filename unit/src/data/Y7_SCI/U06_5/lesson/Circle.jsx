// SCREEN 11. So what was the black circle? Four sentences, one at a time; the word that goes in the
// orange box is tapped, and every word moves the picture: the Moon stops a ray, it comes between, its
// shadow falls on Phan Thiết, and the black circle is the Moon. Then the first guess comes back.
import { useRef, useState } from 'react'
import { Frame, Gap, Tile } from '../../../../components/scenes/kit.jsx'
import { pick3, t, useLater, useScene } from '../../../../components/scenes/kit.js'
import { worth } from '../../../../utils/eclipseMarks.js'
import { Space } from '../bits.jsx'
import { calm, useGlide } from '../move.js'
import { Beach, FromSpace, TwoPages } from './views.jsx'
import { placeFor, skyAt } from './phanThiet.js'

const LINES = [
  { gap: 'opaque', words: [['The Moon is rock. Light cannot go through it: it is ', 'La Lune est de la roche. La lumière ne la traverse pas : elle est ', 'הירח הוא סלע. אור לא עובר דרכו: הוא '], ['.', '.', '.']] },
  { gap: 'earth', words: [['On 24 October 1995 it came between the Sun and the ', 'Le 24 octobre 1995, elle est passée entre le Soleil et la ', 'ב-24 באוקטובר 1995 הוא בא בין השמש לבין '], ['.', '.', '.']] },
  { gap: 'shadow', words: [['Its ', 'Son ', 'ה'], [' fell on Phan Thiết, and the day went dark.', ' est tombée sur Phan Thiết, et il a fait nuit en plein jour.', ' שלו נפל על פאן תייט, והיום החשיך.']] },
  { gap: 'moon', words: [['The black circle was the ', 'Le rond noir, c’était la ', 'העיגול השחור היה '], ['.', '.', '.']] },
]
const TILES = [
  { id: 'shadow', words: ['shadow', 'ombre', 'צל'] }, { id: 'cloud', words: ['cloud', 'nuage', 'ענן'] }, { id: 'opaque', words: ['opaque', 'opaque', 'אטום'] }, { id: 'ray', words: ['ray', 'rayon', 'קרן'] },
  { id: 'moon', words: ['Moon', 'Lune', 'הירח'] }, { id: 'bright', words: ['bright', 'lumineuse', 'מאיר'] }, { id: 'earth', words: ['Earth', 'Terre', 'כדור הארץ'] },
]
const PLACE = [17, 17, placeFor(0.6), 0, 0] // where the Moon is after each sentence

export function Circle({ lang, done, onDone }) {
  const { notes } = useScene()
  const [n, setN] = useState(done ? 4 : 0) // sentences finished
  const [deg, move] = useGlide(done ? 0 : 17)
  const [wrong, setWrong] = useState([])
  const [miss, setMiss] = useState(null)
  const misses = useRef(0)
  const got = useRef(0)
  const { later } = useLater()
  const [busy, setBusy] = useState(false) // the word is in its box and the picture moves
  const told = n === 4
  const shown = n + (busy ? 1 : 0)
  const pick = (id) => {
    if (busy || told) return
    if (id !== LINES[n].gap) {
      misses.current += 1
      setMiss(id)
      if (['bright', 'cloud', 'ray'].includes(id)) setWrong((l) => [...l, id])
      return
    }
    got.current += worth(misses.current)
    misses.current = 0
    setMiss(null); setBusy(true)
    const k = n + 1
    if (PLACE[k] !== PLACE[n]) move(PLACE[k], 2)
    later(calm() ? 60 : PLACE[k] !== PLACE[n] ? 2700 : 1700, () => { setBusy(false); setN(k); if (k === 4) onDone(got.current) })
  }
  const guess = notes.guess
  const why = miss == null ? '' : miss === 'bright' ? t(lang, 'The Moon has no light of its own. Tap another word.', 'La Lune n’a pas de lumière à elle. Touche un autre mot.', 'לירח אין אור משלו. לחצו על מילה אחרת.')
    : miss === 'cloud' ? t(lang, 'A cloud has no round edge. Tap another word.', 'Un nuage n’a pas de bord rond. Touche un autre mot.', 'לענן אין קצה עגול. לחצו על מילה אחרת.')
      : miss === 'ray' ? t(lang, 'Rays bring light. It went dark. Tap another word.', 'Les rayons apportent la lumière. Il a fait nuit. Touche un autre mot.', 'קרניים מביאות אור. נהיה חושך. לחצו על מילה אחרת.')
        : t(lang, 'Read the sentence again. Look at the picture.', 'Relis la phrase. Regarde l’image.', 'קראו שוב את המשפט. הסתכלו על התמונה.')
  const back = guess === 'cloud' ? t(lang, 'Your first guess was a cloud. But the edge was round, and the sky was full of stars.', 'Ta première idée : un nuage. Mais le bord était rond et le ciel plein d’étoiles.', 'הניחוש הראשון שלכם: ענן. אבל הקצה היה עגול, והשמיים היו מלאים כוכבים.')
    : guess === 'shadow' ? t(lang, 'The Earth’s shadow falls on the Moon, at night. This was the Moon itself.', 'L’ombre de la Terre tombe sur la Lune, la nuit. Ici, c’était la Lune elle-même.', 'הצל של כדור הארץ נופל על הירח, בלילה. כאן זה היה הירח עצמו.')
      : guess === 'moon' ? t(lang, 'Your first guess was right.', 'Ta première idée était la bonne.', 'הניחוש הראשון שלכם היה נכון.') : t(lang, 'The Moon hid all of the Sun.', 'La Lune a caché tout le Soleil.', 'הירח הסתיר את כל השמש.')
  const line = LINES[Math.min(n, 3)]
  const v = skyAt(deg)
  return (
    <Frame lang={lang} dark done={done || told} under={() => <Space />}
      ask={told ? t(lang, 'The black circle was the Moon.', 'Le rond noir, c’était la Lune.', 'העיגול השחור היה הירח.') : t(lang, 'So what was the black circle over Phan Thiết?', 'Alors, qu’était le rond noir au-dessus de Phan Thiết ?', 'אז מה היה העיגול השחור מעל פאן תייט?')}
      say={told ? { kind: 'good', text: back } : miss != null ? { kind: 'miss', text: why } : { kind: 'hint', text: busy ? t(lang, 'Look at the picture…', 'Regarde l’image…', 'הסתכלו על התמונה…') : t(lang, `Tap the word that goes in the orange box. Sentence ${n + 1} of 4.`, `Touche le mot qui va dans la case orange. Phrase ${n + 1} sur 4.`, `לחצו על המילה שנכנסת לתיבה הכתומה. משפט ${n + 1} מתוך 4.`) }}>
      {(box) => {
        const upright = box.w < box.h * 1.15
        const size = upright ? 19 : Math.min(32, box.h * 0.056)
        return (
          <div className="flex h-full flex-col gap-2 px-2 pb-2 pt-1 sm:gap-3 sm:px-5 sm:pb-4 sm:pt-2">
            <div className="min-h-0 flex-1"><TwoPages upright={upright} lang={lang}
              left={<Beach v={v} lang={lang} cloud={miss === 'cloud'} edge={shown === 4} />}
              right={<><FromSpace lang={lang} deg={deg} ray={shown >= 1 && !told} bright={miss === 'bright' ? 1 : 0} />{miss === 'ray' && <Rays />}</>} /></div>
            {!told && (
              <div dir={lang === 'he' ? 'rtl' : undefined} className="flex shrink-0 flex-col items-center gap-2 sm:gap-3.5 short:!gap-1">
                <p key={n} className="flex min-h-[3.2em] items-center text-balance rounded-2xl bg-white px-4 py-2 text-center font-black leading-[1.4] text-slate-900 animate-in fade-in slide-in-from-bottom-2 duration-300 sm:min-h-0 sm:px-6 short:!py-0.5" style={{ fontSize: size }}><span>{pick3(lang, line.words[0])}<Gap wide={4.4} next>{busy ? pick3(lang, TILES.find((x) => x.id === line.gap).words) : null}</Gap>{pick3(lang, line.words[1])}</span></p>
                <div className="grid w-full max-w-6xl grid-cols-4 gap-1.5 sm:grid-cols-7 sm:gap-2.5 short:!grid-cols-7">
                  {TILES.map((x) => { const used = LINES.slice(0, shown).some((l) => l.gap === x.id); return <Tile key={x.id} state={used ? 'used' : wrong.includes(x.id) ? 'wrong' : 'idle'} disabled={busy} onClick={() => pick(x.id)} className="!px-1 sm:!px-2">{pick3(lang, x.words)}</Tile> })}
                </div>
              </div>
            )}
          </div>
        )
      }}
    </Frame>
  )
}

/** Rays that fall on Vietnam: they bring light. */
const Rays = () => (
  <svg viewBox="-30 0 790 500" className="pointer-events-none absolute inset-0 h-full w-full animate-in fade-in duration-300" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    {[238, 256, 274].map((y) => <g key={y} stroke="#fff6cf" strokeWidth="7" strokeLinecap="round" fill="none"><path d={`M136 ${250 + (y - 256) * 2.6}L536 ${y}`} /><path d={`M520 ${y - 12}L538 ${y}L520 ${y + 12}`} /></g>)}
  </svg>
)
