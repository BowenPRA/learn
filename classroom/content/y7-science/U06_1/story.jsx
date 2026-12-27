// content/y7-science/U06_1/story.jsx
// WHAT HAPPENS NEXT? — Mr Bowen's karaoke. A four-panel strip, one panel per
// press (the shape of 5.5's lime). Deadpan, never flagged as a joke.
//   1  Mr Bowen sings karaoke.             a short wave, few waves
//   2  He sings louder.                    the same waves, taller
//   3  He sings higher. The glass shakes.  more waves, still tall
//   4  The glass breaks. He bows.
//   then the question (what broke the glass?), a clue, and the answer in green beside it: the
//   sound made the glass vibrate. This is the book's broken glass (page 195).
// Each press plays the note through the speakers; the waves in the panels are the
// Sound Lab's, so the class can read them.
import { useEffect, useState } from 'react'
import { ChevronRight, Undo2, RotateCcw } from 'lucide-react'
import { Btn } from '../U03_models/ui.jsx'
import { Answer } from '../../../src/components/Answers.jsx'
import { MrBowen } from '../U03_coffee/dating.jsx'
import { INK, BLUE, RULE, FONT, WOOD, WOOD_DARK, micro, glass, wave, shakes } from './art.js'
import { t, pick3, svgText, say, fit } from './words.js'
import { beep, smash, silence } from './sound.js'

const W = 380
const H = 400
const TOP = 20
const px = (i) => 30 + i * (W + 20)
const FLOOR = TOP + H - 40
const S = 0.82
const BY = FLOOR - 268 * S
const LAST = 4
const Pic = ({ svg }) => <g dangerouslySetInnerHTML={{ __html: svg }} />

const CAPTIONS = [
  [['Mr Bowen sings', 'M. Bowen chante', 'מר בואן שר'], ['karaoke.', 'au karaoké.', 'קריוקי.']],
  [['He sings', 'Il chante', 'הוא שר'], ['louder.', 'plus fort.', 'חזק יותר.']],
  [['He sings higher.', 'Il chante plus aigu.', 'הוא שר גבוה יותר.'], ['The glass shakes.', 'Le verre tremble.', 'הכוס רועדת.']],
  [['The glass breaks.', 'Le verre se casse.', 'הכוס נשברת.'], ['He bows.', 'Il salue.', 'הוא קד קידה.']],
]
// [height, number of waves] of what comes out of him in each panel
const SUNG = [[13, 1.5], [38, 1.5], [38, 4], null]

function Panel({ i, x }) {
  const bx = x + 96
  const singing = i < 3
  return (
    <g>
      <line x1={x} y1={FLOOR} x2={x + W} y2={FLOOR} stroke="#c9d3dc" strokeWidth="3" />
      <path d={`M ${x + 262} ${FLOOR - 88} V ${FLOOR} M ${x + 344} ${FLOOR - 88} V ${FLOOR}`} stroke={WOOD_DARK} strokeWidth="9" />
      <rect x={x + 244} y={FLOOR - 104} width="118" height="16" rx="4" fill={WOOD} stroke={INK} strokeWidth="3.5" />
      <Pic svg={glass(x + 303, FLOOR - 104, i === 3 ? 0.85 : 0.78, i === 3)} />
      {i === 2 && <Pic svg={shakes(x + 303, FLOOR - 142, 34)} />}
      {singing
        ? <MrBowen x={bx} y={BY} scale={S} handRight={[34, 92]} />
        : (
          // a bow from the waist: his legs stay straight, the rest of him tips over
          <g>
            <clipPath id="bow-legs"><rect x={bx - 80} y={BY + 170 * S} width="160" height="120" /></clipPath>
            <clipPath id="bow-top"><rect x={bx - 110} y={BY - 60} width="220" height={60 + 174 * S} /></clipPath>
            <g clipPath="url(#bow-legs)"><MrBowen x={bx} y={BY} scale={S} handLeft={[-10, 140]} handRight={[10, 140]} /></g>
            <g transform={`rotate(48 ${bx} ${BY + 172 * S})`}><g clipPath="url(#bow-top)"><MrBowen x={bx} y={BY} scale={S} handLeft={[-14, 146]} handRight={[14, 146]} /></g></g>
          </g>
        )}
      {singing && <Pic svg={micro(bx + 31, BY + 66 * S, 0.62, 18)} />}
      {SUNG[i] && <Pic svg={wave(x + 146, BY + 50, 84, SUNG[i][0], SUNG[i][1], BLUE, 6)} />}
    </g>
  )
}

const NOTES = [() => beep({ hz: 330, amp: 0.3, ms: 800 }), () => beep({ hz: 330, amp: 0.95, ms: 800 }), () => beep({ hz: 880, amp: 0.95, ms: 900 }), smash]

export function KaraokeStory({ lang = 'en', isDisplayMode: big = false }) {
  const [k, setK] = useState(0)
  const [told, setTold] = useState(false)
  const rtl = lang === 'he' ? 'rtl' : undefined
  useEffect(() => silence, [])
  const L = (three) => pick3(lang, three)
  const go = () => { const n = Math.min(LAST, k + 1); if (n < 4) NOTES[n](); setK(n) }
  const question = t(lang, 'Nobody touched the glass. What broke it?', 'Personne n’a touché le verre. Qu’est-ce qui l’a cassé ?', 'אף אחד לא נגע בכוס. מה שבר אותה?')
  const clue = t(lang, 'A clue: put your hand on your neck and sing.', 'Un indice : mets ta main sur ton cou et chante.', 'רמז: שימו יד על הצוואר ושירו.')
  return (
    <div className="w-full h-full flex flex-col gap-3 select-none">
      <div className="flex-1 min-h-0 w-full">
        <svg viewBox="0 0 1640 508" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <rect x="0" y="0" width="1640" height="508" rx="16" fill="#ffffff" />
          <defs>{CAPTIONS.map((_, i) => <clipPath key={i} id={`karaoke-p${i}`}><rect x={px(i)} y={TOP} width={W} height={H} rx="20" /></clipPath>)}</defs>
          {CAPTIONS.map((c, i) => {
            const x = px(i)
            const shown = i <= k
            const [l1, l2] = c.map(L)
            return (
              <g key={i}>
                <rect x={x} y={TOP} width={W} height={H} rx="20" fill={shown ? '#fbfdff' : '#f4f6f8'} />
                {shown
                  ? <g clipPath={`url(#karaoke-p${i})`}><Panel i={i} x={x} /></g>
                  : <text x={x + W / 2} y={TOP + 250} fontFamily={FONT} fontSize="150" fontWeight="900" fill={RULE} textAnchor="middle">?</text>}
                <rect x={x} y={TOP} width={W} height={H} rx="20" fill="none" stroke={shown ? '#c9d3dc' : RULE} strokeWidth="3" strokeDasharray={shown ? undefined : '10 8'} />
                <circle cx={x + 32} cy={TOP + 32} r="24" fill={shown ? BLUE : RULE} />
                <text x={x + 32} y={TOP + 42} fontFamily={FONT} fontSize="28" fontWeight="900" fill="#ffffff" textAnchor="middle">{i + 1}</text>
                {shown && <text x={x + W / 2} y={TOP + H + 40} fontFamily={FONT} fontSize={fit(l1, W - 10, 31)} fontWeight="900" fill={INK} {...svgText(lang, 'middle')}>{l1}</text>}
                {shown && <text x={x + W / 2} y={TOP + H + 77} fontFamily={FONT} fontSize={fit(l2, W - 10, 31)} fontWeight="700" fill={INK} {...svgText(lang, 'middle')}>{l2}</text>}
              </g>
            )
          })}
        </svg>
      </div>
      {/* the question, and its answer beside it: the room is there from the start, so nothing moves */}
      <div dir={rtl} className={`mx-auto grid w-[96%] shrink-0 grid-cols-1 items-center gap-x-[2%] gap-y-2 sm:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] ${k >= 3 ? 'animate-in fade-in duration-500' : 'invisible'}`}>
        <div className={`font-black leading-tight text-slate-900 dark:text-white ${big ? 'text-[clamp(1.1rem,min(2.1vw,3.8vh),2.7rem)]' : 'text-[clamp(1rem,1.8vw,1.5rem)]'}`}>
          <div className="text-balance">{question}</div>
          <div className={`mt-[0.2em] text-[0.78em] text-[#00697f] dark:text-[#7fd4e8] ${k >= LAST ? '' : 'invisible'}`}>{clue}</div>
        </div>
        <Answer open={told} onToggle={() => setTold((v) => !v)} lang={lang} big={big} small why={t(lang, 'It made the glass vibrate.', 'Il a fait vibrer le verre.', 'הוא גרם לכוס לרטוט.')}>
          {t(lang, 'The sound', 'Le son', 'הקול')}
        </Answer>
      </div>
      <div className="shrink-0 flex items-center justify-center gap-3 flex-wrap">
        <Btn big={big} tone="slate" icon={Undo2} disabled={k === 0} onClick={() => { setTold(false); setK(k - 1) }}>{say(lang, t(lang, 'Back', 'Retour', 'אחורה'))}</Btn>
        <Btn big={big} tone="orange" icon={ChevronRight} disabled={k === LAST} onClick={go}>{say(lang, k >= LAST - 1 ? t(lang, 'A clue', 'Un indice', 'רמז') : t(lang, 'What happens next?', 'Et ensuite ?', 'מה יקרה אחר כך?'))}</Btn>
        <Btn big={big} tone="teal" icon={RotateCcw} disabled={k === 0} onClick={() => { setTold(false); setK(0) }}>{say(lang, t(lang, 'Start again', 'Recommencer', 'מההתחלה'))}</Btn>
      </div>
    </div>
  )
}
