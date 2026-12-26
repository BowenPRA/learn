// SCREEN 5. A real sequence: the Years of the Goat, on a wall of 70 years. Two are lit; the student
// finds the four others, forwards and back. A wrong year says how far it is from a year that is
// known, so the 12 is worked out, never told.
import { useRef, useState } from 'react'
import goatPic from '../../../../../../classroom/content/y7-math/U09_1/images/goat.jpg'
import { Frame } from '../../../../components/scenes/kit.jsx'
import { t } from '../../../../components/scenes/kit.js'
import { GOATS, GOATS_GIVEN, WALL, isGoat, worth, yearMiss } from '../../../../utils/sequenceMarks.js'

const YEARS = Array.from({ length: WALL.to - WALL.from + 1 }, (_, i) => WALL.from + i)

export function Goat({ lang, done, onDone }) {
  const [found, setFound] = useState(done ? GOATS.filter((y) => !GOATS_GIVEN.includes(y)) : [])
  const [miss, setMiss] = useState(null)
  const misses = useRef({ on: 0, back: 0 })
  const known = [...GOATS_GIVEN, ...found]
  const all = known.length === GOATS.length
  const tap = (y) => {
    if (all || known.includes(y)) return
    if (!isGoat(y)) { misses.current[y > 2015 ? 'on' : 'back'] += 1; setMiss({ y, ...yearMiss(y, known), n: misses.current.on + misses.current.back }); return }
    const now = [...found, y]
    setMiss(null); setFound(now)
    if (now.length === 4) onDone(worth(misses.current.on) + worth(misses.current.back))
  }
  const left = 4 - found.length
  const gap = miss && Math.abs(miss.by)
  return (
    <Frame lang={lang} done={done || all}
      ask={all ? t(lang, 'Add 12 to go forwards. Subtract 12 to go back.', 'Ajoute 12 pour avancer. Soustrais 12 pour reculer.', 'הוסיפו 12 כדי להתקדם. החסירו 12 כדי לחזור.')
        : t(lang, '2003 and 2015 were Years of the Goat. Find the other four.', '2003 et 2015 étaient des années de la Chèvre. Trouve les quatre autres.', '2003 ו-2015 היו שנות העז. מצאו את ארבע השנים האחרות.')}
      say={all ? { kind: 'good', text: t(lang, 'The next one is very near: it begins at Tết, on 6 February 2027.', 'La prochaine est toute proche : elle commence au Tết, le 6 février 2027.', 'הבאה קרובה מאוד: היא מתחילה בטט, ב-6 בפברואר 2027.') }
        : miss ? { kind: 'miss', text: miss.n > 2 ? t(lang, 'Count the years from 2003 to 2015. Every jump is that big, forwards and back.', 'Compte les années de 2003 à 2015. Chaque saut est aussi grand, en avant et en arrière.', 'ספרו את השנים מ-2003 עד 2015. כל קפיצה באותו גודל, קדימה ואחורה.')
          : miss.by > 0 ? t(lang, `${miss.y} is ${gap} ${gap === 1 ? 'year' : 'years'} after ${miss.from}. How many years from 2003 to 2015?`, `${miss.y}, c’est ${gap} an${gap === 1 ? '' : 's'} après ${miss.from}. Combien d’années de 2003 à 2015 ?`, `${miss.y} היא ${gap === 1 ? 'שנה אחת' : `${gap} שנים`} אחרי ${miss.from}. כמה שנים יש מ-2003 עד 2015?`)
            : t(lang, `${miss.y} is ${gap} ${gap === 1 ? 'year' : 'years'} before ${miss.from}. How many years from 2003 to 2015?`, `${miss.y}, c’est ${gap} an${gap === 1 ? '' : 's'} avant ${miss.from}. Combien d’années de 2003 à 2015 ?`, `${miss.y} היא ${gap === 1 ? 'שנה אחת' : `${gap} שנים`} לפני ${miss.from}. כמה שנים יש מ-2003 עד 2015?`) }
          : { kind: 'hint', text: found.length ? t(lang, left === 1 ? 'Yes! One more.' : `Yes! ${left} more.`, left === 1 ? 'Oui ! Encore une.' : `Oui ! Encore ${left}.`, left === 1 ? 'כן! עוד אחת.' : `כן! עוד ${left}.`) : t(lang, 'Tap a year. Some are later, some are earlier.', 'Touche une année. Certaines sont après, d’autres avant.', 'לחצו על שנה. חלק מאוחרות יותר, חלק מוקדמות יותר.') }}>
      {(box) => {
        const upright = box.w < box.h * 1.05
        const pad = box.w < 640 ? 8 : 20
        const photo = upright ? { w: box.w - pad * 2, h: Math.max(0, box.h - (box.w - pad * 2) * 0.86 - pad * 2.4) } : { w: Math.min(box.w * 0.28, box.h * 0.72), h: box.h - pad * 1.5 }
        const wall = upright ? { w: box.w - pad * 2, h: Math.min(box.h - pad * 2, (box.w - pad * 2) * 0.86) } : { w: Math.min(box.w - photo.w - pad * 3, 1000), h: box.h - pad * 1.5 }
        const cell = wall.w / 10
        const font = Math.min(cell * 0.35, (wall.h / 7) * 0.42, 30)
        return (
          <div className={`flex h-full items-center justify-center ${upright ? 'flex-col' : ''}`} style={{ gap: pad }}>
            {photo.h > 70 && (
              <div className="relative shrink-0 overflow-hidden rounded-2xl" style={{ width: photo.w, height: photo.h }}>
                <img src={goatPic} alt={t(lang, 'A goat in a field', 'Une chèvre dans un champ', 'עז בשדה')} draggable={false} className="h-full w-full object-cover" style={{ objectPosition: '42% 30%' }} />
              </div>
            )}
            <div dir="ltr" className="grid shrink-0 grid-cols-10 overflow-hidden rounded-2xl border-[3px] border-slate-300 bg-slate-300 dark:border-slate-600 dark:bg-slate-600" style={{ width: wall.w, height: wall.h, gap: 2 }}>
              {YEARS.map((y) => {
                const given = GOATS_GIVEN.includes(y)
                const hit = found.includes(y)
                const bad = miss?.y === y
                return (
                  <button key={y} type="button" data-year={y} onClick={() => tap(y)} disabled={given || hit || all} aria-pressed={given || hit}
                    className={`relative flex items-center justify-center font-black tabular-nums leading-none transition-colors ${given ? 'z-10 bg-[#ffd966] text-slate-900' : hit ? 'z-10 bg-[#3d7a1c] text-white animate-in zoom-in-75 duration-300' : bad ? 'bg-[#fdeae5] text-[#a5300f]' : 'bg-white text-slate-600 hover:bg-[#e3f5fe] dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'}`} style={{ fontSize: given || hit ? font * 1.06 : font }}>
                    {y}
                  </button>
                )
              })}
            </div>
          </div>
        )
      }}
    </Frame>
  )
}
