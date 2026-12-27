// content/y7-science/U06_5/game.jsx
// SOLAR OR LUNAR? (slide 18), a full page: the whole class standing, the game of 6.2 and 6.3. Arms
// UP = solar eclipse, arms OUT = lunar eclipse, arms DOWN = no eclipse. A sentence; everyone answers
// at once. Wrong? Sit down. With the answer come the Sun, the Moon and the Earth in their places.
//   1 the Moon is in the middle        solar     2 it happens at night                lunar
//   3 the Moon's shadow misses us      NONE      4 the Moon goes red                  lunar
//   5 you need special glasses         solar     6 not in a straight line             NONE
//   7 the Earth's shadow is on the Moon LUNAR    8 the Moon's shadow is on the Earth  SOLAR
// Round 3 is a trap ("shadow" does not mean an eclipse); 7 and 8 differ by two words.
import { useState } from 'react'
import { Check, ChevronRight } from 'lucide-react'
import { Btn } from '../U03_models/ui.jsx'
import { Page, Heading, Foot, Ask, Again } from '../U06_2/page.jsx'
import { Pic } from '../U06_3/parts.jsx'
import { stars } from './art.js'
import { t, pick3, say } from './words.js'
import { shadowOf } from './sky.js'
import { NotToScale, Word } from './parts.jsx'
import { Earth, Moon, Sun, Sunbeam } from './space.jsx'

const ROUNDS = [
  { a: 'solar', name: ['The Moon is in the middle.', 'La Lune est au milieu.', 'הירח באמצע.'], why: ['Sun, Moon, Earth: the Moon hides the Sun.', 'Soleil, Lune, Terre : la Lune cache le Soleil.', 'שמש, ירח, כדור הארץ: הירח מסתיר את השמש.'] },
  { a: 'lunar', name: ['It happens at night.', 'Elle a lieu la nuit.', 'הוא קורה בלילה.'], why: ['We see the full Moon at night.', 'On voit la pleine Lune la nuit.', 'רואים את הירח המלא בלילה.'] },
  { a: 'none', name: ['The Moon’s shadow misses the Earth.', 'L’ombre de la Lune rate la Terre.', 'הצל של הירח מפספס את כדור הארץ.'], why: ['No shadow on the Earth, no eclipse.', 'Pas d’ombre sur la Terre, pas d’éclipse.', 'אין צל על כדור הארץ, אין ליקוי.'] },
  { a: 'lunar', name: ['The Moon goes red.', 'La Lune devient rouge.', 'הירח נעשה אדום.'], why: ['It is in the Earth’s shadow.', 'Elle est dans l’ombre de la Terre.', 'הוא בתוך הצל של כדור הארץ.'] },
  { a: 'solar', name: ['You need special glasses.', 'Il faut des lunettes spéciales.', 'צריך משקפיים מיוחדים.'], why: ['Never look at the Sun without eclipse glasses.', 'Ne regarde jamais le Soleil sans lunettes d’éclipse.', 'לעולם אל תסתכלו על השמש בלי משקפי ליקוי.'] },
  { a: 'none', name: ['The three are not in a line.', 'Les trois ne sont pas alignés.', 'השלושה לא בקו ישר.'], why: ['Most months there is no eclipse.', 'La plupart des mois, il n’y a pas d’éclipse.', 'ברוב החודשים אין ליקוי.'] },
  { a: 'lunar', name: ['The Earth’s shadow is on the Moon.', 'L’ombre de la Terre est sur la Lune.', 'הצל של כדור הארץ על הירח.'], why: ['The Earth is in the middle.', 'La Terre est au milieu.', 'כדור הארץ באמצע.'] },
  { a: 'solar', name: ['The Moon’s shadow is on the Earth.', 'L’ombre de la Lune est sur la Terre.', 'הצל של הירח על כדור הארץ.'], why: ['The Moon is in the middle.', 'La Lune est au milieu.', 'הירח באמצע.'] },
]
const POSES = [
  { id: 'solar', bg: '#a65a08', name: ['Solar', 'Solaire', 'ליקוי חמה'], how: ['arms up', 'bras en l’air', 'ידיים למעלה'], body: 'M30 32V52M30 34L14 20L8 4M30 34L46 20L52 4M30 52L20 76M30 52L40 76' },
  { id: 'lunar', bg: '#b8351f', name: ['Lunar', 'Lunaire', 'ליקוי ירח'], how: ['arms out', 'bras écartés', 'ידיים לצדדים'], body: 'M30 32V52M2 35H58M30 52L20 76M30 52L40 76' },
  { id: 'none', bg: '#1a5fa8', name: ['None', 'Aucune', 'אין ליקוי'], how: ['arms down', 'bras en bas', 'ידיים למטה'], body: 'M30 32V52M30 34L20 46L18 60M30 34L40 46L42 60M30 52L20 76M30 52L40 76' },
]
const ANSWERS = { solar: ['A solar eclipse', 'Une éclipse de Soleil', 'ליקוי חמה'], lunar: ['A lunar eclipse', 'Une éclipse de Lune', 'ליקוי ירח'], none: ['No eclipse', 'Pas d’éclipse', 'אין ליקוי'] }
const SUNB = { x: 20, y: 170, r: 120 }, STARS = stars(0, 0, 1366, 768, 120)
const PLACE = { solar: [{ x: 700, y: 170, r: 84 }, { x: 478, y: 170, r: 23 }], lunar: [{ x: 440, y: 170, r: 84 }, { x: 740, y: 170, r: 23 }], none: [{ x: 700, y: 170, r: 84 }, { x: 490, y: 50, r: 23 }] }

function LineUp({ kind, lang }) {
  const [earth, moon] = PLACE[kind]
  return (
    <svg viewBox="0 0 860 340" className="absolute inset-0 h-full w-full animate-in overflow-visible fade-in duration-500" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <Sunbeam sun={SUNB} wide={260} far={860}><path d={shadowOf(SUNB, moon).darkPath(4000)} /><path d={shadowOf(SUNB, earth).darkPath(4000)} /></Sunbeam>
      <Sun {...SUNB} glow={1.4} tx={54} lang={lang} name={t(lang, 'Sun', 'Soleil', 'שמש')} />
      <Earth {...earth} turn={kind === 'lunar' ? 180 : 0}>{kind === 'solar' && <ellipse cx={earth.x - earth.r + 5} cy={earth.y} rx="10" ry="15" />}</Earth>
      <Moon {...moon} red={kind === 'lunar' ? 1 : 0} />
      <Word lang={lang} x={earth.x} y={earth.y + 124} edge="#0a0a0a">{t(lang, 'Earth', 'Terre', 'כדור הארץ')}</Word>
      <Word lang={lang} x={moon.x} y={moon.y + 62} edge="#0a0a0a">{t(lang, 'Moon', 'Lune', 'ירח')}</Word>
    </svg>
  )
}

export function EclipseGame({ lang = 'en' }) {
  const rtl = lang === 'he' ? 'rtl' : undefined
  const [n, setN] = useState(0)
  const [told, setTold] = useState(false)
  const r = ROUNDS[n], last = n === ROUNDS.length - 1
  return (
    <Page className="bg-black">
      <svg viewBox="0 0 1366 768" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><Pic svg={STARS} /></svg>
      <div className="absolute left-[3.4%] top-[19%] h-[43%] w-[59%] overflow-hidden rounded-3xl max-sm:hidden">
        {told ? <><LineUp kind={r.a} lang={lang} /><NotToScale lang={lang} className="absolute bottom-1 right-3" /></>
          : <div className="flex h-full items-center justify-center font-black text-white/25 text-[clamp(8rem,20vw,26rem)]">?</div>}
      </div>
      <Heading lang={lang} eyebrow={t(lang, `A game · everyone stands · ${n + 1} of ${ROUNDS.length}`, `Un jeu · tout le monde debout · ${n + 1} sur ${ROUNDS.length}`, `משחק · כולם עומדים · ${n + 1} מתוך ${ROUNDS.length}`)} title={t(lang, 'Solar or Lunar?', 'Solaire ou lunaire ?', 'חמה או ירח?')} />
      <div dir="ltr" className="absolute right-[3.4%] top-[21%] flex w-[29%] flex-col gap-[1.6vh] max-sm:top-[20%] max-sm:w-[62%]">
        {POSES.map((p) => {
          const right = told && p.id === r.a
          return (
            <div key={p.id} className={`flex items-center gap-[0.6em] rounded-2xl px-[0.8em] py-[0.25em] font-black text-white shadow-2xl transition-all text-[clamp(1.1rem,min(2.4vw,4.2vh),3rem)] short:!text-base ${told && !right ? 'opacity-25' : ''} ${right ? 'scale-105 ring-[5px] ring-white' : ''}`} style={{ background: right ? '#3d7a1c' : p.bg }}>
              <svg viewBox="0 0 60 80" className="h-[2.2em] w-auto shrink-0" aria-hidden="true"><g fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"><circle cx="30" cy="17" r="8" fill="#fff" stroke="none" /><path d={p.body} /></g></svg>
              <span dir={rtl} className="min-w-0 flex-1 leading-[1.05]"><span className="block">{pick3(lang, p.name)}</span><span className="block text-[0.56em] font-bold leading-[1.15]">{pick3(lang, p.how)}</span></span>
              {right && <Check className="h-[1.1em] w-[1.1em] shrink-0" strokeWidth={4} aria-hidden="true" />}
            </div>
          )
        })}
      </div>
      <Foot
        button={told && !last && <Btn big tone="orange" icon={ChevronRight} onClick={() => { setN(n + 1); setTold(false) }}>{say(lang, t(lang, 'Next round', 'Manche suivante', 'לסיבוב הבא'))}</Btn>}
        again={<Again lang={lang} dark onClick={() => { setN(0); setTold(false) }} disabled={n === 0 && !told} />}>
        <Ask lang={lang} open={told} onToggle={() => setTold((v) => !v)} question={<span className="text-[1.25em]">{pick3(lang, r.name)}</span>} why={pick3(lang, r.why)}>{pick3(lang, ANSWERS[r.a])}</Ask>
      </Foot>
    </Page>
  )
}
