// SCREEN 10. Away from the screen for a minute: tap the desk, listen through the air, then with
// an ear on the desk. Tap the picture that was louder. Then: what did the sound go through?
import { useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Frame, Go } from '../../../../components/scenes/kit.jsx'
import { FONT, GREEN, INK, fit, svgText, t } from '../../../../components/scenes/kit.js'
import dolphin from '../../../../../../classroom/content/y7-science/U06_1/images/dolphin.jpg'
import { worth } from '../../../../utils/soundMarks.js'
import { SKIN, WOOD, WOOD_DARK, student } from '../art.js'

const TABLE = `<line x1="0" y1="480" x2="600" y2="480" stroke="#c9d3dc" stroke-width="5"/>
  <path d="M 150 348 V 480 M 420 348 V 480" stroke="${WOOD_DARK}" stroke-width="16"/>
  <rect x="118" y="318" width="334" height="30" rx="6" fill="${WOOD}" stroke="${INK}" stroke-width="4"/>
  ${student(64, 480, '#0087a8')}<path d="M 74 294 Q 114 286 146 314" fill="none" stroke="${SKIN}" stroke-width="13" stroke-linecap="round"/>`
const STANDS = `<g transform="translate(1036 0) scale(-1 1)">${student(500, 480, '#c25e12')}</g>`
const LEANS = `<g transform="translate(-230 0)"><path d="M 764 392 L 756 480 M 778 392 L 792 480" stroke="#334155" stroke-width="16" stroke-linecap="round"/>
  <path d="M 772 392 L 698 316" stroke="${INK}" stroke-width="60" stroke-linecap="round"/><path d="M 772 392 L 698 316" stroke="#c25e12" stroke-width="52" stroke-linecap="round"/>
  <circle cx="644" cy="288" r="29" fill="${SKIN}" stroke="${INK}" stroke-width="4"/><path d="M 630 260 Q 670 252 674 288 Q 664 300 654 296 Q 660 272 630 268 Z" fill="#2d2a26"/></g>`

function Scene({ lang, desk, right, onClick, faded }) {
  const name = desk ? t(lang, 'ear on the desk', 'l’oreille sur la table', 'אוזן על השולחן') : t(lang, 'through the air', 'dans l’air', 'דרך האוויר')
  return (
    <button type="button" onClick={onClick} disabled={!onClick} className={`relative min-h-0 rounded-3xl border-[4px] border-b-[8px] bg-white transition-all duration-300 ${right ? 'border-[#3d7a1c] bg-[#eaf5e1]' : faded ? 'border-slate-200 opacity-40' : 'border-slate-300 hover:border-[#1cb0f6] active:translate-y-1'}`}>
      <svg viewBox="0 190 600 360" className="absolute inset-0 h-full w-full p-2" role="img" aria-label={name}>
        <g dangerouslySetInnerHTML={{ __html: TABLE + (desk ? LEANS : STANDS) }} />
        {right && [165, 220, 275, 330, 385].map((x, i) => <path key={x} d={`M ${x} 304 q 18 29 0 58`} fill="none" stroke={GREEN} strokeWidth="10" strokeLinecap="round" className="animate-pulse" style={{ animationDelay: `${i * 0.12}s` }} />)}
        <text x="300" y="534" fontFamily={FONT} fontSize={fit(name, 560, 42)} fontWeight="800" fill={right ? GREEN : INK} {...svgText(lang, 'middle')}>{name}</text>
      </svg>
    </button>
  )
}

const KINDS = [
  { id: 'solid', at: 'desk', words: ['a solid: the desk', 'un solide : la table', 'מוצק: השולחן'] },
  { id: 'liquid', at: 'sea', words: ['a liquid: the sea', 'un liquide : la mer', 'נוזל: הים'] },
  { id: 'gas', at: 'air', words: ['a gas: the air', 'un gaz : l’air', 'גז: האוויר'] },
]

export function Desk({ lang, done, onDone }) {
  const [phase, setPhase] = useState(done ? 'told' : 'try') // try → right → told (what sound goes through)
  const [note, setNote] = useState(null)
  const misses = useRef(0)
  const pick = (desk) => {
    if (desk) { setPhase('right'); setNote(null); return }
    misses.current += 1
    setNote({ kind: 'miss', text: t(lang, 'Try again in a quiet place: tap very softly, and press your ear flat on the desk.', 'Réessaie dans un endroit calme : tapote très doucement, l’oreille bien à plat sur la table.', 'נסו שוב במקום שקט: הקישו ממש בעדינות, והצמידו את האוזן לשולחן.') })
  }
  return (
    <Frame lang={lang} done={done || phase === 'told'}
      ask={phase === 'told' ? t(lang, 'Sound needs something to go through.', 'Le son a besoin de traverser quelque chose.', 'קול צריך משהו לעבור דרכו.')
        : t(lang, 'Do it now: tap your desk softly. Listen both ways. Which is louder?', 'Fais-le : tapote ta table doucement. Écoute des deux façons. Laquelle est plus forte ?', 'עשו את זה עכשיו: הקישו על השולחן בעדינות. הקשיבו בשתי הדרכים. מה חזק יותר?')}
      say={note || (phase === 'try' ? { kind: 'hint', text: t(lang, 'Really try it, then tap the picture.', 'Essaie vraiment, puis touche l’image.', 'באמת תנסו, ואז לחצו על התמונה.') }
        : phase === 'right' ? { kind: 'good', text: t(lang, 'The sound went through the wood. Particles in a solid are close together, so they pass the push on well.', 'Le son a traversé le bois. Dans un solide, les particules sont serrées : elles se passent bien la poussée.', 'הקול עבר דרך העץ. במוצק החלקיקים קרובים זה לזה, ולכן הם מעבירים את הדחיפה היטב.') }
          : { kind: 'good', text: t(lang, 'What sound goes through is called a medium: a solid, a liquid or a gas.', 'Ce que le son traverse s’appelle un milieu (medium) : un solide, un liquide ou un gaz.', 'מה שהקול עובר דרכו נקרא תווך (medium): מוצק, נוזל או גז.') })}
      actions={phase === 'right' ? <Go icon={ArrowRight} onClick={() => { setPhase('told'); if (!done) onDone(worth(misses.current)) }}>{t(lang, 'Only through wood?', 'Seulement le bois ?', 'רק דרך עץ?')}</Go> : null}>
      {(box) => {
        const wide = box.w > box.h * 1.25
        if (phase !== 'told') {
          return (
            <div className={`mx-auto grid h-full max-w-6xl gap-3 px-3 py-3 sm:gap-6 sm:px-8 sm:py-5 ${wide ? 'grid-cols-2' : 'grid-rows-2'}`}>
              <Scene lang={lang} onClick={phase === 'try' ? () => pick(false) : null} faded={phase === 'right'} />
              <Scene lang={lang} desk onClick={phase === 'try' ? () => pick(true) : null} right={phase === 'right'} />
            </div>
          )
        }
        return (
          <div className={`mx-auto grid h-full max-w-6xl gap-3 px-3 py-3 animate-in fade-in duration-500 sm:gap-5 sm:px-8 sm:py-5 ${wide ? 'grid-cols-3' : 'grid-rows-3'}`}>
            {KINDS.map((x) => (
              <div key={x.id} className={`relative min-h-0 overflow-hidden rounded-3xl ${x.id === 'solid' ? 'bg-[#c98a4b]' : x.id === 'gas' ? 'bg-gradient-to-b from-sky-300 to-sky-100' : 'bg-[#0a7ec2]'}`}>
                {x.id === 'liquid' && <img src={dolphin} alt="" draggable={false} className="absolute inset-0 h-full w-full object-cover" />}
                <Particles kind={x.id} />
                <div dir={lang === 'he' ? 'rtl' : undefined} className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-3 pb-3 pt-10 text-center text-xl font-black text-white sm:text-2xl short:!text-base">{t(lang, ...x.words)}</div>
              </div>
            ))}
          </div>
        )
      }}
    </Frame>
  )
}

/** The particles of each, passing a push on: packed, close but not in rows, far apart. */
function Particles({ kind }) {
  const gap = { solid: 27, liquid: 29, gas: 62 }[kind]
  const dots = []
  const shift = kind === 'solid' ? 0 : kind === 'liquid' ? 0.55 : gap / 26
  for (let y = 14; y < 300; y += gap) for (let x = 14; x < 400; x += gap) dots.push([x + (((x * 7 + y * 13) % 11) - 5) * shift, y + (((x * 3 + y * 5) % 9) - 4) * shift])
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <style>{'@keyframes u061-pass { 0%, 100% { transform: translateX(0) } 12% { transform: translateX(9px) } 24% { transform: translateX(-3px) } 34% { transform: translateX(0) } }'}</style>
      {dots.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={kind === 'solid' ? 11 : 10} fill={kind === 'solid' ? '#8a5a2b' : '#fff'} fillOpacity={kind === 'liquid' ? 0.42 : kind === 'gas' ? 0.85 : 0.75} style={{ animation: `u061-pass 2.4s ${(x / 400) * (kind === 'solid' ? 0.35 : kind === 'liquid' ? 0.75 : 1.3)}s linear infinite` }} />)}
    </svg>
  )
}
