// SCREEN 1. The question of the lesson over the photo of the black Sun: what is the black circle? A
// first guess, kept and not marked; screen 11 comes back to it. The photo is France, 1999, so the words
// say "looked like this".
import { useState } from 'react'
import { Frame, Tile } from '../../../../components/scenes/kit.jsx'
import { pick3, t, useScene } from '../../../../components/scenes/kit.js'
import { Space } from '../bits.jsx'
import { totalPic } from '../pics.js'
import { GUESSES } from './guesses.js'

const SHADOW = { textShadow: '0 4px 24px rgba(0,0,0,.95), 0 1px 3px rgba(0,0,0,.9)' }

export function Cover({ lang, onDone }) {
  const { notes, keep } = useScene()
  const [guess, setGuess] = useState(notes.guess ?? null)
  const rtl = lang === 'he' ? 'rtl' : undefined
  const pick = (g) => { setGuess(g); keep('guess', g); onDone(0, { guess: g }) }
  return (
    <Frame lang={lang} photo done={guess != null}
      say={{ kind: 'hint', text: guess != null ? t(lang, 'That is your first guess. You will check it on screen 11.', 'C’est ta première idée. Tu la vérifieras à l’écran 11.', 'זה הניחוש הראשון שלכם. תבדקו אותו במסך 11.') : t(lang, 'Just guess. It is not marked.', 'Devine. Ce n’est pas noté.', 'רק ניחוש. אין על זה ציון.') }}
      under={(box) => {
        const upright = box.w < box.h * 1.05
        const d = upright ? Math.min(box.w * 1.18, box.h * 0.66) : box.h * 1.24
        return (
          <div className="absolute inset-0 overflow-hidden bg-black">
            <Space />
            <img src={totalPic} alt={t(lang, 'A black circle in a dark sky, with white light all round it', 'Un rond noir dans un ciel sombre, avec de la lumière blanche tout autour', 'עיגול שחור בשמיים חשוכים, עם אור לבן מסביב')} draggable={false} className="absolute max-w-none"
              style={{ width: d, height: d, left: upright ? (box.w - d) / 2 : rtl ? -d * 0.1 : box.w - d * 0.9, top: upright ? box.h * 0.42 - d / 2 : (box.h - d) / 2, maskImage: 'radial-gradient(circle, #000 60%, transparent 70%)', WebkitMaskImage: 'radial-gradient(circle, #000 60%, transparent 70%)' }} />
            {upright && <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-transparent to-black/90" />}
          </div>
        )
      }}>
      {(box) => {
        const upright = box.w < box.h * 1.05
        const size = upright ? Math.min(box.w * 0.115, box.h * 0.085) : Math.min(box.w * 0.058, box.h * 0.15)
        const wide = upright ? undefined : box.w * 0.47
        return (
          <div dir={rtl} className="flex h-full flex-col justify-between px-5 pb-4 pt-4 sm:px-10 sm:pb-8 sm:pt-7 short:!pb-2 short:!pt-2">
            <div style={{ ...SHADOW, maxWidth: wide }}>
              <div className="text-xs font-black uppercase tracking-[0.18em] text-white/90 sm:text-base short:!text-[10px]">{t(lang, 'Year 7 Science · 6.5', 'Sciences 7e année · 6.5', 'מדעים · Year 7 · 6.5')}</div>
              <h1 className="text-balance font-black leading-[1.02] tracking-tight" style={{ fontSize: size }}>{t(lang, 'Solar and Lunar Eclipses', 'Éclipses de Soleil et de Lune', 'ליקויי חמה וליקויי ירח')}</h1>
              <p className="mt-2 text-balance text-[15px] font-bold leading-snug text-white/95 sm:text-xl short:!mt-1 short:!text-xs">{t(lang, 'Phan Thiết, 24 October 1995. At 11:14 in the morning the day went dark. The sky looked like this.', 'Phan Thiết, 24 octobre 1995. À 11 h 14 du matin, il a fait nuit. Le ciel ressemblait à ça.', 'פאן תייט, 24 באוקטובר 1995. בשעה 11:14 בבוקר נהיה חושך. השמיים נראו כך.')}</p>
            </div>
            <div style={{ maxWidth: wide }}>
              <h2 className="mb-3 text-balance text-2xl font-black leading-tight sm:text-4xl short:!mb-1.5 short:!text-lg" style={SHADOW}>{t(lang, 'What is the black circle?', 'Qu’est-ce que le rond noir ?', 'מה זה העיגול השחור?')}</h2>
              <div className="grid gap-2.5 sm:gap-3 short:!grid-cols-3 short:!gap-1.5">
                {GUESSES.map((g) => <Tile key={g.id} state={guess === g.id ? 'picked' : guess != null ? 'faded' : 'idle'} onClick={() => pick(g.id)}>{pick3(lang, g.words)}</Tile>)}
              </div>
            </div>
          </div>
        )
      }}
    </Frame>
  )
}
