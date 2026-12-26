// SCREEN 1. The vet, the question of the lesson, and a first guess: a ticket for the last dog. Each
// ticket is a real way to think: 124 adds the first ticket, 2400 multiplies by it, 123 is right.
// Kept, not marked, and nothing here says right or wrong; screen 11 comes back to it.
import { useState } from 'react'
import { Frame } from '../../../../components/scenes/kit.jsx'
import { t, useScene } from '../../../../components/scenes/kit.js'
import { GUESSES } from '../../../../utils/nthMarks.js'
import { BLUE_TICKET, withN } from '../words.js'
import Room from './Room.jsx'

const SHADOW = { textShadow: '0 3px 18px rgba(0,30,35,.9), 0 1px 3px rgba(0,30,35,.9)' }

export function Cover({ lang, onDone }) {
  const { notes, keep } = useScene()
  const [guess, setGuess] = useState(notes.guess ?? null)
  const rtl = lang === 'he' ? 'rtl' : undefined
  const pick = (g) => { setGuess(g); keep('guess', g); onDone(0, { guess: g }) }
  const mine = GUESSES.find((g) => g.id === guess)
  return (
    <Frame lang={lang} photo done={guess != null}
      say={{ kind: 'hint', text: mine ? t(lang, 'That is your first guess. You will check it on screen 11.', 'C’est ta première idée. Tu la vérifieras à l’écran 11.', 'זה הניחוש הראשון שלכם. תבדקו אותו במסך 11.')
        : t(lang, 'Just guess: tap a ticket. It is not marked.', 'Devine : touche un ticket. Ce n’est pas noté.', 'רק ניחוש: לחצו על כרטיס. אין על זה ציון.') }}
      under={(box) => <Room box={box} lang={lang} last={mine ? mine.v : '?'} look={mine ? BLUE_TICKET : undefined} tall={0.57} at={box.h < 330 || (lang === 'he' && box.w > box.h * 0.95) ? null : 24 /* the Hebrew title stands where the sign hangs */} />}>
      {(box) => {
        const upright = box.w < box.h * 1.05
        const size = upright ? Math.min(box.w * 0.115, box.h * 0.075) : Math.min(box.w * 0.068, box.h * 0.125)
        return (
          <div dir={rtl} className="flex h-full flex-col px-5 pt-3 sm:px-10 sm:pt-5 short:!pt-1.5" style={{ gap: Math.min(16, box.h * 0.02) }}>
            <div style={SHADOW}>
              <div className="text-xs font-black uppercase tracking-[0.18em] text-white/90 sm:text-base short:!text-[10px]">{t(lang, 'Year 7 Maths · 9.3', 'Maths 7e année · 9.3', 'מתמטיקה · Year 7 · 9.3')}</div>
              <h1 className="text-balance font-black leading-[1.02] tracking-tight" style={{ fontSize: size }}>{withN(t(lang, 'Using the nth Term', 'Le n-ième terme', 'האיבר ה-n'), 'same')}</h1>
            </div>
            <h2 className="max-w-4xl text-balance text-[1.15rem] font-black leading-[1.18] sm:text-[1.7rem] short:!text-[15px]" style={SHADOW}>{t(lang, 'Mr Bowen takes 100 dogs to the vet. Bruno is first: he gets ticket 24. What ticket does the last dog get?', 'M. Bowen emmène 100 chiens chez le vétérinaire. Bruno est le premier : il a le ticket 24. Quel ticket a le dernier chien ?', 'מר בואן לוקח 100 כלבים לווטרינר. ברונו ראשון: הוא מקבל כרטיס 24. איזה כרטיס מקבל הכלב האחרון?')}</h2>
            <div dir="ltr" className={`flex gap-3 sm:gap-5 ${rtl ? 'justify-end' : ''}`}>
              {GUESSES.map((g) => <Ticket key={g.id} v={g.v} on={guess === g.id} off={guess != null && guess !== g.id} onClick={() => pick(g.id)} h={Math.min(88, Math.max(46, box.h * 0.13), box.w * 0.17)} />)}
            </div>
          </div>
        )
      }}
    </Frame>
  )
}

function Ticket({ v, on, off, onClick, h }) {
  return (
    <button type="button" data-ticket={v} onClick={onClick} aria-pressed={on} aria-label={`${v}`} className={`relative transition-all active:translate-y-[2px] ${off ? 'opacity-60' : 'hover:-translate-y-0.5'}`} style={{ height: h, width: h * 1.72 }}>
      <svg viewBox="-35 -24 70 48" className="absolute inset-0 h-full w-full drop-shadow-lg" preserveAspectRatio="none" aria-hidden="true">
        <path d="M-33 -22H33V-8a8 8 0 0 0 0 16V22H-33V8a8 8 0 0 0 0 -16Z" fill={on ? BLUE_TICKET.fill : '#ffffff'} stroke={on ? '#ffffff' : '#1f2937'} strokeWidth="2.4" strokeLinejoin="round" />
      </svg>
      <span className={`relative font-black tabular-nums ${on ? 'text-white' : 'text-slate-900'}`} style={{ fontSize: h * 0.44 }}>{v}</span>
    </button>
  )
}
