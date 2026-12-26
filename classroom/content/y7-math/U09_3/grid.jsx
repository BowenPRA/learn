// content/y7-math/U09_3/grid.jsx
// THE TABLE OF 9.3, as the Workbook draws it: position numbers on top, what is done to them, the
// terms underneath. A cell is plain, orange (the letter n, or the position in use) or a green slot.
//
//   <Table>   `head` the names of the rows; `rows` one list of cells for each row:
//             { v, lit, slot, open, onToggle, phone }. `v` may be words or numbers
//   <Line>    a line of maths, with <In> for a number or a slot in it
import { Tile, Stage } from '../U09_1/terms.jsx'

const SIDE = 'border-slate-400'
export function Table({ head, rows, lang, big, tall, wide = 1.5, fs = [30, 46] }) {
  const n = rows[0].length
  const rtl = lang === 'he' ? 'rtl' : undefined
  return (
    <div dir="ltr" className="grid h-full min-h-0 w-full rounded-xl" style={{ gridTemplateColumns: `minmax(0, ${wide}fr) repeat(${n}, minmax(0, 1fr))`, gridTemplateRows: (tall ?? rows.map(() => 1)).map((v) => `minmax(0, ${v}fr)`).join(' ') }}>
      {rows.map((cells, r) => [
        <div key={`h${r}`} dir={rtl} className={`flex items-center justify-center border-[3px] ${SIDE} bg-slate-200 px-[4%] text-center font-black leading-[1.1] text-slate-900 ${r ? '-mt-[3px]' : 'rounded-tl-xl'} ${r === rows.length - 1 ? 'rounded-bl-xl' : ''} ${big ? 'text-[clamp(0.95rem,min(2vw,3.5vh),2.5rem)]' : 'text-[clamp(0.75rem,min(1.6vw,2.4vh),1.4rem)]'} short:!text-xs`}><span>{head[r]}</span></div>,
        ...cells.map((c, i) => (
          <div key={`${r}-${i}`} className={`relative -ms-[3px] min-h-0 min-w-0 border-[3px] ${SIDE} ${c.lit ? 'bg-[#fdf1e6]' : r ? 'bg-white' : 'bg-slate-200'} ${r ? '-mt-[3px]' : ''}`} style={{ containerType: 'size' }}>
            <span className="absolute inset-0 flex items-center justify-center whitespace-nowrap font-black leading-none tabular-nums" style={{ fontSize: `min(${fs[0]}cqw, ${fs[1]}cqh)`, color: c.lit ? '#a8490a' : c.colour ?? '#0f172a' }}>
              {c.slot ? <Tile slot v={c.v} open={c.open} onToggle={c.onToggle} phone={c.phone} lang={lang} style={{ left: '5%', right: '5%', top: '7%', bottom: '7%' }} /> : c.v}
            </span>
          </div>
        )),
      ])}
    </div>
  )
}

/** A line of maths: words, numbers and slots side by side. `size` from size.js. */
export function Line({ children, style, flex = 1 }) {
  return <Stage flex={flex}><div dir="ltr" className="flex items-center gap-[0.28em] whitespace-nowrap font-black leading-none tabular-nums text-slate-900" style={style}>{children}</div></Stage>
}
/** A tile inside a Line, `w` em wide. */
export const In = ({ w = 2, ...rest }) => <span className="relative inline-block h-[1.36em] shrink-0" style={{ width: `${w}em` }}><Tile {...rest} style={{ inset: 0 }} /></span>
