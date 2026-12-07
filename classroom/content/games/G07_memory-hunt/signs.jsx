// content/games/G07_memory-hunt/signs.jsx
// Print the signs, from the TV screen: the start poster (A4, the QR that joins
// the hunt), one small sign for each memory (105 x 74 mm, eight to an A4 page,
// cut on the dashed lines: small enough to hide round campus), and a sheet for
// staff of where each sign goes. A memory's sign gives nothing away: a QR, the
// words "You found a memory!", its code for a phone that will not scan, and a
// tiny number that matches the staff sheet. Print from Chrome at 100% with no
// margins (the page sets A4).
import { Printer, X } from 'lucide-react'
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
.hs-tile { position: relative; display: grid; grid-template-columns: 50mm 1fr; align-items: center; gap: 4mm; padding: 0 5mm 0 6mm;
  outline: .3mm dashed #9FB3CC; outline-offset: -.15mm }
.hs-tile .qr { width: 50mm; height: 50mm; padding: 1.5mm; border-radius: 3mm; box-shadow: 0 0 0 1.4mm #FFC857 }
.hs-tile .qr svg { width: 100%; height: 100% }
.hs-tile .txt { display: flex; flex-direction: column; gap: 1.4mm; min-width: 0 }
.hs-tile h2 { margin: 0; font-size: 5.6mm; line-height: 1.05; font-weight: 800; color: #0E2A5C }
.hs-tile .hs-vn { font-size: 3.2mm; line-height: 1.25 }
.hs-tile .scan { font-size: 3.8mm; font-weight: 800; color: #116DFF; line-height: 1.15 }
.hs-tile .code { font-family: ui-monospace, Consolas, monospace; font-size: 4mm; font-weight: 800; letter-spacing: .15em; color: #0E2A5C; background: #EEF5FF; border-radius: 1.5mm; padding: .8mm 2mm; align-self: flex-start }
.hs-tile .foot { display: flex; align-items: center; gap: 1.5mm; margin-top: 1mm; font-size: 2.6mm; font-weight: 700; color: #55657A }
.hs-tile .foot img { height: 5mm }
.hs-tile .n { position: absolute; right: 3mm; bottom: 2.4mm; font-size: 2.6mm; font-weight: 700; color: #B9CBE3 }
.hs-staff { padding: 16mm }
.hs-staff h2 { margin: 0 0 2mm; font-size: 8mm; color: #0E2A5C }
.hs-staff p { margin: 0 0 6mm; font-size: 4mm; color: #55657A; font-weight: 600 }
.hs-staff table { width: 100%; border-collapse: collapse; font-size: 4.2mm }
.hs-staff th, .hs-staff td { text-align: left; padding: 3mm 2.5mm; border-bottom: .3mm solid #E3EAF2; vertical-align: top }
.hs-staff th { font-size: 3.6mm; color: #55657A; text-transform: uppercase; letter-spacing: .05em }
.hs-staff td.code { font-family: ui-monospace, Consolas, monospace; font-weight: 800; letter-spacing: .1em; white-space: nowrap }
.hs-staff td.box { width: 8mm } .hs-staff td.box span { display: inline-block; width: 5mm; height: 5mm; border: .4mm solid #9FB3CC; border-radius: 1mm }
@page { size: A4; margin: 0 }
@media print {
  body * { visibility: hidden !important }
  .hs-print, .hs-print * { visibility: visible !important }
  .hs { position: static; background: none; display: block }
  .hs-bar { display: none }
  .hs-scroll { position: absolute; left: 0; top: 0; padding: 0; gap: 0; display: block; overflow: visible }
  .hs-page { box-shadow: none; break-after: page; page-break-after: always }
  html, body, #root, .app-screen { height: auto !important; overflow: visible !important; background: #fff !important }
  * { -webkit-print-color-adjust: exact; print-color-adjust: exact }
}
`

function MemorySign({ m, n, title }) {
  return (
    <div className="hs-tile">
      <div className="qr"><QrCode text={huntUrl(m.code)} ink="#0E2A5C" /></div>
      <div className="txt">
        <h2>📸 You found a memory!</h2>
        <span className="hs-vn">Bạn đã tìm thấy một ký ức!</span>
        <span className="scan">Scan me to collect it</span>
        <span className="hs-vn">Quét mã để nhận ký ức</span>
        <span className="code">{m.code}</span>
        <span className="foot"><img src={`${import.meta.env.BASE_URL}logo.png`} alt="" />{title}</span>
      </div>
      <span className="n">{n}</span>
    </div>
  )
}

const PER_PAGE = 8

export function HuntSigns({ hunt, onClose }) {
  const memories = hunt.memories.filter(playable)
  const sheets = []
  for (let i = 0; i < memories.length; i += PER_PAGE) sheets.push(memories.slice(i, i + PER_PAGE))
  const pages = 1 + sheets.length + 1
  return (
    <div className="hs">
      <style>{SIGN_CSS}</style>
      <div className="hs-bar">
        <b>Print the signs</b>
        <span>{pages} A4 pages: the start poster, {memories.length} small memory signs (eight to a page, cut on the dashed lines) and a list for staff. Print at 100%, no margins.</span>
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
        <div className="hs-page">
          <div className="hs-staff">
            <h2>Where the signs go</h2>
            <p>For staff: keep this page, don’t post it. The small number in each sign’s corner is its # here.</p>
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
