// content/games/G07_memory-hunt/signs.jsx
// Print the signs, from the TV screen: the start poster (A4, the QR that joins
// the hunt), one small sign for each memory (105 x 74 mm, eight to an A4 page,
// cut on the dashed lines: small enough to hide round campus), and a sheet for
// staff of where each sign goes. A memory's sign is only its QR, with the
// memory's number (its # on the staff sheet) in the middle, and the hunt's name
// under it (Bowen, 14 Dec 2026: no code beside the QR). A phone that will not
// scan can still type the code: staff read it out from the staff sheet. Print
// from Chrome at 100% with no margins (the page sets A4).
import { useMemo } from 'react'
import { Printer, X } from 'lucide-react'
import { encode } from 'uqr'
import { QrCode } from '../../../src/lib/remote/QrCode.jsx'
import { SHORT_ADDRESS, huntUrl, playable } from './hunt.js'

const SIGN_CSS = `
.hs { position: absolute; inset: 0; z-index: 25; display: flex; flex-direction: column; background: #DDE6F2; color: #1B2A41; font-family: Poppins, 'Be Vietnam Pro', system-ui, sans-serif }
.hs-bar { display: flex; align-items: center; gap: 12px; padding: 12px 18px; background: #fff; border-bottom: 1px solid #E3EAF2; font-size: 15px }
.hs-bar b { font-size: 19px; color: #0E2A5C }
.hs-bar .sp { flex: 1 }
.hs-bar span { color: #55657A; font-weight: 600; font-size: 13.5px }
.hs-btn { display: inline-flex; align-items: center; gap: 6px; font: inherit; font-size: 14px; font-weight: 700; border-radius: 999px; padding: 8px 16px; cursor: pointer; border: 1px solid #E3EAF2; background: #fff; color: #0E2A5C }
.hs-btn.main { background: #116DFF; color: #fff; border-color: #116DFF }
.hs-btn svg { width: 16px; height: 16px }
.hs-scroll { flex: 1; overflow-y: auto; padding: 24px; display: flex; flex-direction: column; align-items: center; gap: 24px }
.hs-page { width: 210mm; height: 297mm; background: #fff; box-shadow: 0 10px 30px rgba(14,42,92,.18); position: relative; overflow: hidden; flex: none }
.hs-vn { font-family: 'Be Vietnam Pro', Poppins, sans-serif; font-weight: 500; color: #55657A }
.hs-logo { height: 15mm; display: block }
.hs-poster { display: flex; flex-direction: column; align-items: center; text-align: center; padding: 16mm 16mm 12mm; gap: 3mm; height: 100% }
.hs-poster h1 { margin: 3mm 0 0; font-size: 17mm; line-height: 1; font-weight: 800; color: #0E2A5C; letter-spacing: -.02em }
.hs-poster .sub { font-size: 9mm; font-weight: 700; color: #116DFF }
.hs-poster .qr { width: 105mm; height: 105mm; margin: 4mm 0 2mm; padding: 4mm; border-radius: 8mm; box-shadow: 0 0 0 3mm #D3E4FF }
.hs-poster .qr svg { width: 100%; height: 100% }
.hs-poster .addr { font-size: 7mm; font-weight: 800; color: #0B4FBF; background: #EEF5FF; border-radius: 999px; padding: 1.5mm 7mm }
.hs-steps { display: grid; grid-template-columns: repeat(3, 1fr); gap: 5mm; margin-top: auto; width: 100% }
.hs-steps div { background: #EEF5FF; border-radius: 6mm; padding: 4mm; text-align: left; font-size: 4.4mm; font-weight: 700; color: #0E2A5C; line-height: 1.25 }
.hs-steps i { display: grid; place-items: center; width: 9mm; height: 9mm; border-radius: 50%; background: #116DFF; color: #fff; font-style: normal; font-weight: 800; margin-bottom: 2mm }
.hs-steps .hs-vn { display: block; font-size: 3.7mm; margin-top: 1.2mm }
.hs-tiles { display: grid; grid-template-columns: 105mm 105mm; grid-template-rows: repeat(4, 74.25mm) }
.hs-tile { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2.6mm;
  outline: .3mm dashed #9FB3CC; outline-offset: -.15mm }
.hs-tile .qr { width: 58mm; height: 58mm; display: block }
.hs-tile .qr text { font-family: Poppins, system-ui, sans-serif; font-weight: 800 }
.hs-tile .cap { font-size: 2.7mm; font-weight: 700; letter-spacing: .22em; text-transform: uppercase; color: #7A8BA3 }
.hs-page.long { height: auto; min-height: 297mm; overflow: visible }
.hs-staff { padding: 16mm; -webkit-box-decoration-break: clone; box-decoration-break: clone }
.hs-staff tr { break-inside: avoid; page-break-inside: avoid }
.hs-staff h2 { margin: 0 0 2mm; font-size: 8mm; color: #0E2A5C }
.hs-staff p { margin: 0 0 6mm; font-size: 4mm; color: #55657A; font-weight: 600 }
.hs-staff table { width: 100%; border-collapse: collapse; font-size: 4.2mm }
.hs-staff th, .hs-staff td { text-align: left; padding: 3mm 2.5mm; border-bottom: .3mm solid #E3EAF2; vertical-align: top }
.hs-staff th { font-size: 3.6mm; color: #55657A; text-transform: uppercase; letter-spacing: .05em }
.hs-staff td.code { font-family: ui-monospace, Consolas, monospace; font-weight: 800; letter-spacing: .1em; white-space: nowrap }
.hs-staff td.box { width: 8mm } .hs-staff td.box span { display: inline-block; width: 5mm; height: 5mm; border: .4mm solid #9FB3CC; border-radius: 1mm }
@page { size: A4; margin: 0 }
/* Print only the sheets. Every box that holds them (the TV screen is a 100%-high
   box with overflow hidden) becomes a plain block that grows with them, and
   everything beside them is dropped, so all the pages print, not just the first
   (14 Dec 2026: only the poster came out). */
@media print {
  *:has(.hs-print) { position: static !important; display: block !important; overflow: visible !important; height: auto !important;
    min-height: 0 !important; max-height: none !important; inset: auto !important; transform: none !important; contain: none !important;
    margin: 0 !important; padding: 0 !important; background: #fff !important }
  *:has(.hs-print) > :not(.hs-print):not(:has(.hs-print)) { display: none !important }
  .hs-scroll { position: static; padding: 0; gap: 0; display: block; overflow: visible; background: #fff }
  .hs-page { box-shadow: none; break-after: page; page-break-after: always }
  .hs-page:last-child { break-after: auto; page-break-after: auto }
  * { -webkit-print-color-adjust: exact; print-color-adjust: exact }
}
`

const INK = '#0E2A5C'
const GOLD = '#FFC857'

/**
 * A memory sign's QR: round dots, the three corner squares and the memory's
 * number in a gold ring in the middle. Error correction H (up to 30% of the
 * code can be lost) is what lets the number cover the centre (about 7%) and
 * the code still scan. The corner squares stay square: rounded ones stopped
 * a QR reader finding the code in testing (14 Dec 2026), dots and the number
 * did not.
 */
function SignQr({ text, n }) {
  const q = useMemo(() => {
    const { data, size } = encode(text, { ecc: 'H', border: 0 })
    const mid = size / 2
    const clear = size * 0.15 // radius, in modules, of the gap the number sits in
    const corner = (x, y) => (x < 7 && y < 7) || (x >= size - 7 && y < 7) || (x < 7 && y >= size - 7)
    let dots = ''
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        if (!data[y][x] || corner(x, y) || Math.hypot(x + 0.5 - mid, y + 0.5 - mid) < clear) continue
        dots += `M${x + 0.04} ${y + 0.5}a.46 .46 0 1 0 .92 0a.46 .46 0 1 0 -.92 0`
      }
    }
    return { size, mid, clear, dots, eyes: [[0, 0], [size - 7, 0], [0, size - 7]] }
  }, [text])
  const label = String(n)
  return (
    <svg className="qr" viewBox={`-2 -2 ${q.size + 4} ${q.size + 4}`} role="img" aria-label={`QR code for memory ${label}`}>
      <rect x="-2" y="-2" width={q.size + 4} height={q.size + 4} fill="#fff" />
      <path d={q.dots} fill={INK} />
      {q.eyes.map(([x, y]) => (
        <g key={`${x}-${y}`} shapeRendering="crispEdges">
          <rect x={x + 0.5} y={y + 0.5} width="6" height="6" fill="none" stroke={INK} strokeWidth="1" />
          <rect x={x + 2} y={y + 2} width="3" height="3" fill={INK} />
        </g>
      ))}
      <circle cx={q.mid} cy={q.mid} r={q.clear - 0.55} fill="#fff" stroke={GOLD} strokeWidth="0.9" />
      <text x={q.mid} y={q.mid} dy="0.36em" textAnchor="middle" fill={INK} fontSize={q.clear * (label.length > 1 ? 1.05 : 1.25)}>{label}</text>
    </svg>
  )
}

function MemorySign({ m, n, title }) {
  return (
    <div className="hs-tile">
      <SignQr text={huntUrl(m.code)} n={n} />
      <span className="cap">{title}</span>
    </div>
  )
}

const PER_PAGE = 8

export function HuntSigns({ hunt, onClose }) {
  const memories = hunt.memories.filter(playable)
  const sheets = []
  for (let i = 0; i < memories.length; i += PER_PAGE) sheets.push(memories.slice(i, i + PER_PAGE))
  const pages = 1 + sheets.length
  return (
    <div className="hs">
      <style>{SIGN_CSS}</style>
      <div className="hs-bar">
        <b>Print the signs</b>
        <span>{pages} A4 pages of signs: the start poster and {memories.length} small memory signs (eight to a page, cut on the dashed lines); then the list for staff. Print at 100%, no margins.</span>
        <span className="sp" />
        <button type="button" className="hs-btn" onClick={onClose}><X />Close</button>
        <button type="button" className="hs-btn main" onClick={() => window.print()}><Printer />Print</button>
      </div>
      <div className="hs-scroll hs-print">
        <div className="hs-page">
          <div className="hs-poster">
            <img className="hs-logo" src={`${import.meta.env.BASE_URL}logo.png`} alt="Palm River Academy" />
            <h1>{hunt.title}</h1>
            <div className="sub">{hunt.titleVn}</div>
            <div className="hs-vn" style={{ fontSize: '5.5mm' }}>How many of the {memories.length} memories round Palm River can you find? · Cả nhà tìm được bao nhiêu trong {memories.length} ký ức quanh Palm River?</div>
            <div className="qr"><QrCode text={huntUrl()} ink="#0E2A5C" /></div>
            <div className="addr">{SHORT_ADDRESS}</div>
            <div className="hs-steps">
              <div><i>1</i>Scan to join with your family.<span className="hs-vn">Quét mã để tham gia cùng gia đình.</span></div>
              <div><i>2</i>Read a clue and find its QR code.<span className="hs-vn">Đọc gợi ý và tìm mã QR.</span></div>
              <div><i>3</i>Scan it to collect the memory.<span className="hs-vn">Quét mã để nhận ký ức.</span></div>
            </div>
          </div>
        </div>
        {sheets.map((sheet, i) => (
          <div className="hs-page" key={sheet[0].id}>
            <div className="hs-tiles">
              {sheet.map((m, j) => <MemorySign key={m.id} m={m} n={i * PER_PAGE + j + 1} title={hunt.title} />)}
            </div>
          </div>
        ))}
        <div className="hs-page long">
          <div className="hs-staff">
            <h2>Where the signs go</h2>
            <p>For staff: keep this page, don’t post it. The number in the middle of each sign’s QR is its # here. If a phone won’t scan a sign, read the family its code: they type it under Scan a memory.</p>
            <table>
              <thead><tr><th /><th>#</th><th>Memory</th><th>Where the sign goes</th><th>Code</th></tr></thead>
              <tbody>
                {memories.map((m, i) => (
                  <tr key={m.id}><td className="box"><span /></td><td>{i + 1}</td><td><b>{m.title}</b><br />{m.clue}</td><td>{m.place || '—'}</td><td className="code">{m.code}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
