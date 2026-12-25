// SCREEN 1. The whole Earth over Asia, a real NASA photo with Hội An on it. One button cuts it in
// half: the front half slides away and the cut face is grey, with a question mark. What is in the
// middle? A first guess, kept and not marked; screen 3 comes back to it.
import { useState } from 'react'
import { Slice } from 'lucide-react'
import earthPic from '../../../../../../classroom/content/y7-science/U06_3/images/earth-asia.jpg'
import { EARTH_VIEW } from '../../../../../../classroom/content/y7-science/U06_3/view.js'
import { Frame, Go, Tile } from '../../../../components/scenes/kit.jsx'
import { pick3, t, useScene } from '../../../../components/scenes/kit.js'
import { SKY } from '../art.js'
import { GUESSES } from './guesses.js'

const SHADOW = { textShadow: '0 4px 24px rgba(0,0,0,.9), 0 1px 3px rgba(0,0,0,.9)' }

export function Cover({ lang, onDone }) {
  const { notes, keep } = useScene()
  const [guess, setGuess] = useState(notes.guess ?? null)
  const [cut, setCut] = useState(guess != null)
  const rtl = lang === 'he' ? 'rtl' : undefined
  const pick = (g) => { setGuess(g); keep('guess', g); onDone(0, { guess: g }) }

  return (
    <Frame lang={lang} photo done={guess != null}
      say={{ kind: 'hint', text: guess != null ? t(lang, 'That is your first guess. You will check it on screen 3.', 'C’est ta première idée. Tu la vérifieras à l’écran 3.', 'זה הניחוש הראשון שלכם. תבדקו אותו במסך 3.')
        : cut ? t(lang, 'Just guess. It is not marked.', 'Devine. Ce n’est pas noté.', 'רק ניחוש. אין על זה ציון.')
          : t(lang, 'This is a real photo. Press Cut it in half.', 'C’est une vraie photo. Appuie sur La couper en deux.', 'זאת תמונה אמיתית. לחצו על לחתוך לשניים.') }}
      actions={cut ? null : <Go icon={Slice} onClick={() => setCut(true)}>{t(lang, 'Cut it in half', 'La couper en deux', 'לחתוך לשניים')}</Go>}
      under={(box) => {
        const upright = box.w < box.h * 1.05
        const d = upright ? Math.min(box.w * 1.02, box.h * 0.6) : Math.min(box.h * 1.06, box.w * 0.6)
        return (
          <div className="absolute inset-0 overflow-hidden bg-black">
            {SKY.map(([x, y, r, o], i) => <span key={i} className="absolute rounded-full bg-white" style={{ left: `${x}%`, top: `${y}%`, width: r, height: r, opacity: o }} />)}
            <div className="absolute" style={{ width: d, height: d, left: upright ? (box.w - d) / 2 : rtl ? -d * 0.02 : box.w - d * 0.98, top: upright ? Math.max(box.h * 0.1, box.h * 0.38 - d / 2) : (box.h - d) / 2 }}>
              <div className={`absolute inset-[2%] flex items-center justify-center rounded-full transition-opacity duration-500 ${cut ? 'opacity-100' : 'opacity-0'}`} style={{ background: 'radial-gradient(circle at 42% 38%, #8b96a3, #4c5763 62%, #2c3540)', boxShadow: `inset 0 0 0 ${d * 0.008}px #6fb2dc, 0 0 ${d * 0.12}px #2a6fa8` }}>
                <span className="font-black leading-none text-white/90" style={{ ...SHADOW, fontSize: d * 0.44 }}>?</span>
              </div>
              <div className="absolute inset-0 transition-transform ease-in-out" style={{ transitionDuration: '1.5s', transform: cut ? (upright ? 'translate(58%, -34%) rotate(16deg) scale(0.86)' : rtl ? 'translate(-66%, 20%) rotate(-16deg) scale(0.92)' : 'translate(66%, 20%) rotate(16deg) scale(0.92)') : 'none' }}>
                <img src={earthPic} alt={t(lang, 'The whole Earth, seen from space, over Asia', 'La Terre entière, vue de l’espace, au-dessus de l’Asie', 'כדור הארץ כולו מהחלל, מעל אסיה')} draggable={false} className="h-full w-full rounded-full object-cover" style={{ clipPath: 'circle(48.6%)' }} />
                <div className={`absolute transition-opacity duration-300 ${cut ? 'opacity-0' : 'opacity-100'}`} style={{ left: `${EARTH_VIEW.x}%`, top: `${EARTH_VIEW.y}%` }}>
                  <span className="absolute h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-white bg-[#ffd400] shadow-lg" />
                  <span dir={rtl} className="absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-black/70 px-3 py-0.5 text-sm font-black text-[#ffd400] sm:text-lg">{t(lang, 'You are here', 'Tu es ici', 'אתם כאן')}</span>
                </div>
              </div>
            </div>
            <div className={`absolute inset-0 bg-gradient-to-b ${upright ? 'from-black/70 via-transparent to-black/90' : 'from-transparent to-transparent'}`} />
          </div>
        )
      }}>
      {(box) => {
        const upright = box.w < box.h * 1.05
        const words = t(lang, 'Structure of the Earth', 'La structure de la Terre', 'המבנה של כדור הארץ')
        const size = upright ? Math.min(box.w * 0.115, box.h * 0.09) : Math.min(box.w * 0.068, box.h * 0.17)
        return (
          <div dir={rtl} className="flex h-full flex-col justify-between px-5 pb-4 pt-4 sm:px-10 sm:pb-8 sm:pt-7 short:!pb-2 short:!pt-2">
            <div style={{ ...SHADOW, maxWidth: upright ? undefined : box.w * 0.46 }}>
              <div className="text-xs font-black uppercase tracking-[0.18em] text-white/90 sm:text-base short:!text-[10px]">{t(lang, 'Year 7 Science · 6.3', 'Sciences 7e année · 6.3', 'מדעים · Year 7 · 6.3')}</div>
              <h1 className="font-black leading-[1.02] tracking-tight" style={{ fontSize: size }}>{words}</h1>
            </div>
            {cut && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-700" style={{ maxWidth: upright ? undefined : box.w * 0.43 }}>
                <h2 className="mb-3 text-balance text-xl font-black leading-tight sm:text-3xl short:!mb-1.5 short:!text-lg" style={SHADOW}>{t(lang, 'What is in the very middle of the Earth?', 'Qu’y a-t-il tout au milieu de la Terre ?', 'מה יש בדיוק באמצע של כדור הארץ?')}</h2>
                <div className="grid gap-2.5 sm:gap-3 short:!gap-1.5">
                  {GUESSES.map((g) => <Tile key={g.id} state={guess === g.id ? 'picked' : guess != null ? 'faded' : 'idle'} onClick={() => pick(g.id)}>{pick3(lang, g.words)}</Tile>)}
                </div>
              </div>
            )}
          </div>
        )
      }}
    </Frame>
  )
}
