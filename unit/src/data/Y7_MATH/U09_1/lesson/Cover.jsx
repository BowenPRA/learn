// SCREEN 1. The full Moon and a sheet of paper. One button folds the sheet three times; then the
// question of the lesson, and a first guess: how many folds would reach the Moon? The three
// guesses have the same digits, so none of them looks right. Kept, not marked; screen 12 comes back to it.
import { useState } from 'react'
import { Layers } from 'lucide-react'
import moonPic from '../../../../../../classroom/content/y7-math/U09_1/images/moon.jpg'
import { Frame, Go, Tile } from '../../../../components/scenes/kit.jsx'
import { pick3, t, useScene } from '../../../../components/scenes/kit.js'
import { GUESSES } from '../words.js'
import { useFold } from './useFold.js'
import { Above } from './paper.jsx'

const SHADOW = { textShadow: '0 4px 24px rgba(0,0,0,.95), 0 1px 3px rgba(0,0,0,.95)' }
const NB = '\u00a0'

export function Cover({ lang, onDone }) {
  const { notes, keep } = useScene()
  const [guess, setGuess] = useState(notes.guess ?? null)
  const [asked, setAsked] = useState(guess != null)
  const [busy, setBusy] = useState(false)
  const { n, p, fold } = useFold(guess != null ? 3 : 0, 850)
  const rtl = lang === 'he' ? 'rtl' : undefined
  const pick = (g) => { setGuess(g); keep('guess', g); onDone(0, { guess: g }) }
  const three = () => { setBusy(true); fold(() => fold(() => fold(() => setAsked(true)))) }

  return (
    <Frame lang={lang} photo done={guess != null}
      say={{ kind: 'hint', text: guess != null ? t(lang, 'That is your first guess. You will check it on screen 12.', 'C’est ta première idée. Tu la vérifieras à l’écran 12.', 'זה הניחוש הראשון שלכם. תבדקו אותו במסך 12.')
        : asked ? t(lang, 'Just guess. It is not marked.', 'Devine. Ce n’est pas noté.', 'רק ניחוש. אין על זה ציון.')
          : t(lang, 'This is one sheet of paper. Press Fold it.', 'Voici une feuille de papier. Appuie sur Plier.', 'זה דף נייר אחד. לחצו על לקפל.') }}
      actions={asked ? null : <Go icon={Layers} disabled={busy} onClick={three}>{t(lang, 'Fold it', 'Plier', 'לקפל')}</Go>}
      under={(box) => {
        const upright = box.w < box.h * 1.05
        const d = upright ? Math.min(box.w * 0.7, box.h * 0.33) : Math.min(box.h * 0.6, box.w * 0.36)
        const cx = upright ? box.w * 0.62 : box.w * (rtl ? 0.22 : 0.78)
        const moonY = upright ? box.h * 0.29 : d * 0.52
        const paper = upright ? { w: Math.min(box.w * 0.42, box.h * 0.2), y: box.h * (asked ? 0.503 : 0.7) } : { w: Math.min(box.w * 0.18, box.h * 0.32), y: box.h * 0.865 }
        return (
          <div className="absolute inset-0 overflow-hidden bg-black">
            <img src={moonPic} alt={t(lang, 'The full Moon', 'La pleine Lune', 'הירח המלא')} draggable={false} className="absolute max-w-none" style={{ width: d * 1.18, left: cx - d * 0.59, top: moonY - d * 0.56 }} />
            <svg width={box.w} height={box.h} className="absolute inset-0" aria-hidden="true">
              <path d={`M${cx} ${paper.y - paper.w * 0.36}V${moonY + d * 0.34}`} stroke="#ffd966" strokeWidth={Math.max(3, box.w * 0.004)} strokeDasharray="4 13" strokeLinecap="round" />
              <Above cx={cx} cy={paper.y} w={paper.w} n={n} p={p} edge={Math.max(1.6, paper.w * 0.016)} />
            </svg>
            <span dir="ltr" className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-black/85 px-3 py-0.5 text-sm font-black text-[#ffd966] sm:text-xl short:!text-sm" style={{ left: cx, top: (paper.y - paper.w * 0.36 + moonY + d * 0.34) / 2 }}>{`384${NB}400 km`}</span>
          </div>
        )
      }}>
      {(box) => {
        const upright = box.w < box.h * 1.05
        const words = t(lang, 'Fold it in half, again and again. It gets thicker. How many folds to reach the Moon?', 'Plie-la en deux, encore et encore. Elle devient plus épaisse. Combien de plis pour atteindre la Lune ?', 'קפלו אותו לשניים, שוב ושוב. הוא נעשה עבה יותר. כמה קיפולים צריך כדי להגיע לירח?')
        const size = upright ? Math.min(box.w * 0.12, box.h * 0.085) : Math.min(box.w * 0.074, box.h * 0.18)
        return (
          <div dir={rtl} className="flex h-full flex-col justify-between px-5 pb-4 pt-4 sm:px-10 sm:pb-8 sm:pt-7 short:!pb-2 short:!pt-2">
            <div style={{ ...SHADOW, maxWidth: upright ? undefined : box.w * 0.56 }}>
              <div className="text-xs font-black uppercase tracking-[0.18em] text-white/90 sm:text-base short:!text-[10px]">{t(lang, 'Year 7 Maths · 9.1', 'Maths 7e année · 9.1', 'מתמטיקה · Year 7 · 9.1')}</div>
              <h1 className="text-balance font-black leading-[1.02] tracking-tight" style={{ fontSize: size }}>{t(lang, 'Generating Sequences', 'Générer des suites', 'יוצרים סדרות')}</h1>
            </div>
            {asked && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-700" style={{ maxWidth: upright ? undefined : box.w * (box.h < 300 ? 0.62 : 0.56) }}>
                <h2 className={`mb-3 text-balance text-xl font-black leading-tight short:!mb-1.5 short:!text-lg ${words.length > 95 ? 'sm:text-2xl' : 'sm:text-3xl'}`} style={SHADOW}>{words}</h2>
                <div className="grid gap-2.5 sm:gap-3 short:!grid-cols-3 short:!gap-1.5">
                  {GUESSES.map((g) => <Tile key={g.id} className="short:!px-2 short:!text-sm" state={guess === g.id ? 'picked' : guess != null ? 'faded' : 'idle'} onClick={() => pick(g.id)}>{pick3(lang, g.words)}</Tile>)}
                </div>
              </div>
            )}
          </div>
        )
      }}
    </Frame>
  )
}
