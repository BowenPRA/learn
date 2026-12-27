// SCREEN 8. Alfred Wegener in his hut in Greenland, 1912: he had the same three clues. Three words
// go into three sentences: drift, evidence, and the question he could not answer: how?
import { useState } from 'react'
import hut from '../../../../../../classroom/content/y7-science/U06_3/images/wegener-1912.jpg'
import { Frame } from '../../../../components/scenes/kit.jsx'
import { coverBox, t } from '../../../../components/scenes/kit.js'
import Sentences from '../../../../components/scenes/Sentences.jsx'
import { worth } from '../../../../utils/earthMarks.js'

const LINES = [
  [['The land moved apart. He called it continental ', 'Les terres se sont écartées. C’est la ', 'היבשות התרחקו. זה נקרא '], { gap: 'drift', wide: 4 }, ['.', ' des continents.', ' היבשות.']],
  [['The shapes, the rocks and the fossils are his ', 'Les formes, les roches et les fossiles sont ses ', 'הצורות, הסלעים והמאובנים הם '], { gap: 'evidence', wide: 6 }, [' (clues).', ' (indices).', ' (רמזים).']],
  [['Most scientists said no: he could not say ', 'La plupart ont dit non : il ne savait pas dire ', 'רוב המדענים אמרו לא: הוא לא ידע להגיד '], { gap: 'how', wide: 4 }, [' the land moves.', ' les terres bougent.', ' היבשה זזה.']],
]
const TILES = [
  { id: 'evidence', gap: 'evidence', words: ['evidence', 'preuves', 'ראיות'] },
  { id: 'when', words: ['when', 'quand', 'מתי'], why: ['He did say when: hundreds of millions of years ago.', 'Il a dit quand : il y a des centaines de millions d’années.', 'הוא כן אמר מתי: לפני מאות מיליוני שנים.'] },
  { id: 'drift', gap: 'drift', words: ['drift', 'dérive', 'נדידת'] },
  { id: 'mantle', words: ['mantle', 'manteau', 'מעטפת'], why: ['The mantle is the hot rock under the crust.', 'Le manteau est la roche chaude sous la croûte.', 'המעטפת היא הסלע החם שמתחת לקרום.'] },
  { id: 'how', gap: 'how', words: ['how', 'comment', 'איך'] },
]

export function Wegener({ lang, done, onDone }) {
  const [told, setTold] = useState(done)
  const [miss, setMiss] = useState('')
  const [filled, setFilled] = useState(0)
  return (
    <Frame lang={lang} photo done={done || told}
      ask={told ? t(lang, 'He was right about the land. But how does it move?', 'Il avait raison. Mais comment les terres bougent-elles ?', 'הוא צדק לגבי היבשה. אבל איך היא זזה?')
        : t(lang, 'In 1912, Alfred Wegener had the same three clues.', 'En 1912, Alfred Wegener avait les mêmes trois indices.', 'בשנת 1912 היו לאלפרד וגנר אותם שלושה רמזים.')}
      say={told ? { kind: 'good', text: t(lang, 'Scientists agreed about 50 years later. The next screens show how.', 'Les scientifiques ont été d’accord environ 50 ans plus tard. Les écrans suivants montrent comment.', 'המדענים הסכימו בערך 50 שנה אחר כך. המסכים הבאים מראים איך.') }
        : miss ? { kind: 'miss', text: miss }
          : { kind: 'hint', text: filled ? t(lang, 'Good. Now the next orange box.', 'Bien. Maintenant, la case orange suivante.', 'יפה. עכשיו התיבה הכתומה הבאה.') : t(lang, 'Tap the word that goes in the orange box.', 'Touche le mot qui va dans la case orange.', 'לחצו על המילה שמתאימה לתיבה הכתומה.') }}
      under={(box) => {
        const upright = box.w < box.h * 1.05
        const room = upright ? { x: 0, y: 0, w: box.w, h: box.h * 0.42 } : { x: box.w * 0.52, y: 0, w: box.w * 0.48, h: box.h }
        const p = coverBox({ w: 1600, h: 1000 }, room, 0.62, 0.35)
        return (
          <>
            <div className="absolute overflow-hidden" style={{ left: room.x, top: room.y, width: room.w, height: room.h }}>
              <img src={hut} alt={t(lang, 'Alfred Wegener at his desk in a wooden hut in Greenland, 1912', 'Alfred Wegener à son bureau, dans une cabane au Groenland, 1912', 'אלפרד וגנר ליד השולחן בבקתת עץ בגרינלנד, 1912')} draggable={false} className="absolute max-w-none" style={{ left: p.x, top: p.y, width: p.w, height: p.h }} />
              <div className={`absolute inset-0 ${upright ? 'bg-gradient-to-b from-black/60 via-black/20 to-[#0b151d]' : 'bg-gradient-to-r from-[#0b151d] via-transparent to-transparent'}`} />
            </div>
            <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/70 to-transparent" />
          </>
        )
      }}>
      {(box) => {
        const upright = box.w < box.h * 1.05
        const wide = upright ? box.w : box.w * (box.h < 300 ? 0.76 : 0.62)
        const size = Math.max(14, Math.min(36, wide * 0.03 + 9, box.h * 0.085))
        return (
          <div className={`flex h-full items-center px-3 sm:px-8 ${upright ? 'items-end pb-3 sm:pb-8' : ''}`}>
            <div style={{ width: upright ? '100%' : wide }}>
              <Sentences lang={lang} lines={LINES} tiles={TILES} full={told} size={size} columns="grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 short:!grid-cols-5"
                onMiss={setMiss} onFill={() => { setMiss(''); setFilled((k) => k + 1) }} onAll={(m) => { setMiss(''); setTold(true); onDone(2 * worth(m)) }} />
            </div>
          </div>
        )
      }}
    </Frame>
  )
}
