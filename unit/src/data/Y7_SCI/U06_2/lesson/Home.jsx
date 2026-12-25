// SCREEN 7. Away from the screen: clap once in the bathroom, once in the bedroom. Tap the place
// where the clap lasted longer. Nothing is marked, since bathrooms are not all the same; after
// that each photo plays a drum hit as it would sound there (worked out, not recorded there).
import { useState } from 'react'
import { Check, Volume2 } from 'lucide-react'
import bathroom from '../../../../../../classroom/content/y7-science/U06_2/images/bathroom.jpg'
import bedroom from '../../../../../../classroom/content/y7-science/U06_2/images/bedroom.jpg'
import drumHit from '../../U06_1/media/drumhit.mp3'
import { Frame, Tile } from '../../../../components/scenes/kit.jsx'
import { t, useSounds } from '../../../../components/scenes/kit.js'
import { inPlace, play, stopAll } from '../../../../utils/soundDesk.js'
import { PLACES } from '../../../../utils/echoMarks.js'

const ROOMS = [
  { id: 'bathroom', pic: bathroom, words: ['the bathroom', 'la salle de bains', 'חדר האמבטיה'] },
  { id: 'bedroom', pic: bedroom, words: ['the bedroom', 'la chambre', 'חדר השינה'] },
]

export function Home({ lang, done, data, onDone }) {
  const sounds = useSounds({ hit: drumHit })
  const [pick, setPick] = useState(data?.pick ?? (done ? 'bathroom' : null))
  const choose = (id) => { setPick(id); onDone(0, { pick: id }) }
  const hear = async (id) => { stopAll(); play(await inPlace(sounds.hit, PLACES[id]), { loud: 1 }) }
  return (
    <Frame lang={lang} done={done || pick != null}
      ask={pick == null ? t(lang, 'Clap once in your bathroom. Clap once in your bedroom. Where does it last longer?', 'Tape une fois dans tes mains dans ta salle de bains, puis dans ta chambre. Où le son dure-t-il plus longtemps ?', 'מחאו כף פעם אחת בחדר האמבטיה, ופעם אחת בחדר השינה. איפה זה נמשך יותר זמן?')
        : t(lang, 'Hard tiles reflect a sound. Beds and curtains stop it.', 'Le carrelage dur réfléchit le son. Les lits et les rideaux l’arrêtent.', 'אריחים קשים מחזירים קול. מיטות ווילונות עוצרים אותו.')}
      say={pick == null ? { kind: 'hint', text: t(lang, 'Really do it now. Shut the door each time. Then tap a photo.', 'Fais-le vraiment, maintenant. Ferme la porte à chaque fois. Puis touche une photo.', 'באמת עשו את זה עכשיו. סגרו את הדלת בכל פעם. ואז לחצו על תמונה.') }
        : { kind: 'good', text: pick === 'bathroom' ? t(lang, 'Yes, most bathrooms do that. Tap a photo to hear a drum hit there.', 'Oui, c’est le cas de la plupart des salles de bains. Touche une photo pour y entendre un tambour.', 'כן, ככה ברוב חדרי האמבטיה. לחצו על תמונה כדי לשמוע שם מכת תוף.')
          : pick === 'bedroom' ? t(lang, 'A nearly empty bedroom can do that. Tap a photo to hear a drum hit there.', 'Une chambre presque vide peut faire ça. Touche une photo pour y entendre un tambour.', 'חדר שינה כמעט ריק יכול לעשות את זה. לחצו על תמונה כדי לשמוע שם מכת תוף.')
            : t(lang, 'Try it later. For now, tap each photo and hear a drum hit there.', 'Essaie plus tard. Pour l’instant, touche chaque photo pour y entendre un tambour.', 'נסו אחר כך. בינתיים, לחצו על כל תמונה ושמעו שם מכת תוף.') }}>
      {(box) => {
        const upright = box.w < box.h * 1.05
        return (
          <div dir={lang === 'he' ? 'rtl' : undefined} className="mx-auto flex h-full max-w-6xl flex-col gap-3 px-3 py-3 sm:gap-4 sm:px-8 sm:py-4 short:!flex-row short:!items-center short:!py-1.5">
            <div className={`grid min-h-0 flex-1 gap-3 sm:gap-6 short:!h-full ${upright ? 'grid-rows-2' : 'grid-cols-2'}`}>
              {ROOMS.map((r) => (
                <button key={r.id} type="button" onClick={() => (pick == null ? choose(r.id) : hear(r.id))}
                  className={`relative min-h-0 overflow-hidden rounded-3xl border-[4px] border-b-[8px] transition-all active:translate-y-1 ${pick === r.id ? 'border-[#099adf]' : 'border-slate-300 hover:border-[#1cb0f6]'}`}>
                  <img src={r.pic} alt={t(lang, ...r.words)} draggable={false} className="absolute inset-0 h-full w-full object-cover" />
                  <span className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-2 bg-gradient-to-t from-black/90 to-transparent px-3 pb-3 pt-12 text-xl font-black text-white sm:text-3xl short:!pb-1.5 short:!text-lg">
                    {pick === r.id && <Check className="h-[1.1em] w-[1.1em]" strokeWidth={4} aria-hidden="true" />}{pick != null && <Volume2 className="h-[1.1em] w-[1.1em]" strokeWidth={3} aria-hidden="true" />}{t(lang, ...r.words)}
                  </span>
                </button>
              ))}
            </div>
            {pick == null && <Tile className="mx-auto shrink-0" onClick={() => choose('later')}>{t(lang, 'I cannot try it now', 'Je ne peux pas essayer maintenant', 'אני לא יכול/ה לנסות עכשיו')}</Tile>}
          </div>
        )
      }}
    </Frame>
  )
}
