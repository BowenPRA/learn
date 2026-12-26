// SCREEN 1. Dinner in the street in Hội An: one table, 4 people. One button brings ten tables, pushed
// together, and the question of the lesson. The first guess is kept, not marked; the last screen comes back to it.
import { useState } from 'react'
import { ChevronsRightLeft } from 'lucide-react'
import { STREET, T, SEAT, table, person } from '../../../../../../classroom/content/y7-math/U09_2/tableart.js'
import { Frame, Go, Tile } from '../../../../components/scenes/kit.jsx'
import { pick3, t, useScene } from '../../../../components/scenes/kit.js'
import { GUESSES } from '../words.js'

const SHADOW = { textShadow: '0 4px 24px rgba(0,0,0,.95), 0 1px 3px rgba(0,0,0,.95)' }
const ONE = `${table(0, 0)}${person(0, -SEAT, 0, 0)}${person(SEAT, 0, 90, 1)}${person(0, SEAT, 180, 2)}${person(-SEAT, 0, -90, 3)}`
const TEN = Array.from({ length: 10 }, (_, i) => table((i + 0.5) * T, T / 2)).join('')

export function Cover({ lang, onDone }) {
  const { notes, keep } = useScene()
  const [guess, setGuess] = useState(notes.guess ?? null)
  const [asked, setAsked] = useState(guess != null)
  const rtl = lang === 'he' ? 'rtl' : undefined
  const pick = (g) => { setGuess(g); keep('guess', g); onDone(0, { guess: g }) }
  return (
    <Frame lang={lang} photo done={guess != null}
      say={{ kind: 'hint', text: guess != null ? t(lang, 'That is your first guess. You will check it on screen 10.', 'C’est ta première idée. Tu la vérifieras à l’écran 10.', 'זה הניחוש הראשון שלכם. תבדקו אותו במסך 10.')
        : asked ? t(lang, 'Just guess. It is not marked.', 'Devine. Ce n’est pas noté.', 'רק ניחוש. אין על זה ציון.')
          : t(lang, '4 people sit at one table. Press 10 tables.', '4 personnes à une table. Appuie sur 10 tables.', 'ליד שולחן אחד יושבים 4 אנשים. לחצו על 10 שולחנות.') }}
      actions={asked ? null : <Go icon={ChevronsRightLeft} onClick={() => setAsked(true)}>{t(lang, '10 tables', '10 tables', '10 שולחנות')}</Go>}
      under={() => <div className="absolute inset-0" style={STREET} />}>
      {(box) => {
        const upright = box.w < box.h * 1.05
        const low = box.h < 330
        const size = upright ? Math.min(box.w * 0.115, box.h * 0.075) : Math.min(box.w * 0.064, box.h * 0.15)
        const rowW = Math.min(box.w - (upright ? 24 : 80), 1180, low ? box.h * 2.2 : box.h * 2.1)
        return (
          <div className="flex h-full flex-col gap-3 px-3 pb-3 pt-4 sm:px-10 sm:pb-7 sm:pt-6 short:!gap-1.5 short:!px-6 short:!pb-2 short:!pt-2">
            <div dir={rtl} className={`flex min-h-0 flex-1 ${upright ? 'flex-col' : 'items-start justify-between'}`}>
              <div style={SHADOW}>
                <div className="text-xs font-black uppercase tracking-[0.18em] text-white/90 sm:text-base short:!text-[10px]">{t(lang, 'Year 7 Maths · 9.2', 'Maths 7e année · 9.2', 'מתמטיקה · Year 7 · 9.2')}</div>
                <h1 className="text-balance font-black leading-[1.02] tracking-tight" style={{ fontSize: size, maxWidth: upright ? undefined : box.w * 0.55 }}>{t(lang, 'Sequences of Patterns', 'Suites de motifs', 'סדרות של דגמים')}</h1>
              </div>
              <div className={`relative min-h-0 ${upright ? 'w-full flex-1' : 'h-full w-[36%]'}`}>
                <svg viewBox="-112 -112 224 224" className="absolute inset-0 h-full w-full" role="img" aria-label={t(lang, 'A table from above, with four people round it', 'Une table vue de dessus, avec quatre personnes', 'שולחן במבט מלמעלה, עם ארבעה אנשים')} dangerouslySetInnerHTML={{ __html: ONE }} />
              </div>
            </div>
            <div className="shrink-0 overflow-hidden" style={{ height: rowW / 10 }}>
              {asked && <svg viewBox={`-3 -3 ${10 * T + 6} ${T + 6}`} className="mx-auto block animate-in slide-in-from-right duration-1000" style={{ width: rowW, height: rowW / 10 }} role="img" aria-label={t(lang, 'Ten empty tables in a row', 'Dix tables vides à la suite', 'עשרה שולחנות ריקים בשורה')} dangerouslySetInnerHTML={{ __html: TEN }} />}
            </div>
            <div dir={rtl} className={`mx-auto w-full max-w-5xl shrink-0 text-center transition-opacity duration-700 ${asked ? 'opacity-100' : 'pointer-events-none opacity-0'}`} aria-hidden={!asked}>
              <h2 className="mb-3 text-balance text-xl font-black leading-tight sm:text-3xl short:!mb-1.5 short:!text-lg" style={SHADOW}>{t(lang, 'How many people sit at 10 tables pushed together?', 'Combien de personnes à 10 tables collées ensemble ?', 'כמה אנשים יושבים ליד 10 שולחנות צמודים?')}</h2>
              <div className="grid grid-cols-3 gap-2 sm:gap-3">
                {GUESSES.map((g) => <Tile key={g.id} className="!px-2 short:!text-base" disabled={!asked} state={guess === g.id ? 'picked' : guess != null ? 'faded' : 'idle'} onClick={() => pick(g.id)}>{pick3(lang, g.words)}</Tile>)}
              </div>
            </div>
          </div>
        )
      }}
    </Frame>
  )
}
