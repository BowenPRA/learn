// content/games/G07_memory-hunt/signs.jsx
// Print the signs, from the TV screen: the start poster (A4, the QR that joins
// the hunt), one sign for each memory (A5, two to an A4 page, cut in half), and
// a sheet for staff of where each sign goes. A memory's sign gives nothing away:
// a QR, the words "You found a memory!" and its code for a phone that will not
// scan. Print from Chrome at 100% with no margins (the page sets A4).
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
.hs-poster h1 { margin: 4mm 0 0; font-size: 26mm; line-height: .95; font-weight: 800; color: #0E2A5C; letter-spacing: -.02em }
.hs-poster .sub { font-size: 9mm; font-weight: 700; color: #116DFF }
.hs-poster .qr { width: 118mm; height: 118mm; margin: 5mm 0 2mm; padding: 4mm; border-radius: 8mm; box-shadow: 0 0 0 3mm #D3E4FF }
.hs-poster .qr svg { width: 100%; height: 100% }
.hs-poster .addr { font-size: 7mm; font-weight: 800; color: #0B4FBF; background: #EEF5FF; border-radius: 999px; padding: 1.5mm 7mm }
.hs-steps { display: grid; grid-template-columns: repeat(3, 1fr); gap: 5mm; margin-top: auto; width: 100% }
.hs-steps div { background: #EEF5FF; border-radius: 6mm; padding: 4mm; text-align: left; font-size: 4.4mm; font-weight: 700; color: #0E2A5C; line-height: 1.25 }
.hs-steps i { display: grid; place-items: center; width: 9mm; height: 9mm; border-radius: 50%; background: #116DFF; color: #fff; font-style: normal; font-weight: 800; margin-bottom: 2mm }
.hs-steps .hs-vn { display: block; font-size: 3.7mm; margin-top: 1.2mm }
.hs-half { position: absolute; left: 0; right: 0; height: 148.5mm; display: grid; grid-template-columns: 98mm 1fr; align-items: center; gap: 8mm; padding: 0 14mm 0 12mm }
.hs-half.top { top: 0 } .hs-half.bottom { bottom: 0 }
.hs-cut { position: absolute; left: 0; right: 0; top: 148.5mm; border-top: .4mm dashed #9FB3CC }
.hs-cut::after { content: '✂'; position: absolute; left: 6mm; top: -3.4mm; font-size: 5mm; color: #9FB3CC; background: #fff; padding: 0 1mm }
.hs-half .qr { width: 98mm; height: 98mm; padding: 3mm; border-radius: 6mm; box-shadow: 0 0 0 2.5mm #FFC857 }
.hs-half .qr svg { width: 100%; height: 100% }
.hs-half .txt { display: flex; flex-direction: column; gap: 3mm }
.hs-half .cam { font-size: 15mm; line-height: 1 }
.hs-half h2 { margin: 0; font-size: 12mm; line-height: 1; font-weight: 800; color: #0E2A5C }
.hs-half .hs-vn { font-size: 5.6mm; line-height: 1.25 }
.hs-half .scan { font-size: 6mm; font-weight: 800; color: #116DFF }
.hs-half .code { font-family: ui-monospace, Consolas, monospace; font-size: 6mm; font-weight: 800; letter-spacing: .2em; color: #0E2A5C; background: #EEF5FF; border-radius: 3mm; padding: 1.5mm 3mm; align-self: flex-start }
.hs-half .foot { display: flex; align-items: center; gap: 3mm; margin-top: 3mm; font-size: 3.8mm; font-weight: 700; color: #55657A }
.hs-half .foot img { height: 8mm }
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

function MemorySign({ m, side }) {
  return (
    <div className={`hs-half ${side}`}>
      <div className="qr"><QrCode text={huntUrl(m.code)} ink="#0E2A5C" /></div>
      <div className="txt">
        <span className="cam">📸</span>
        <h2>You found a memory!</h2>
        <span className="hs-vn">Bạn đã tìm thấy một ký ức!</span>
        <span className="scan">Scan me with your phone</span>
        <span className="hs-vn">Quét mã này bằng điện thoại</span>
        <span className="code">{m.code}</span>
        <span className="foot"><img src={`${import.meta.env.BASE_URL}logo.png`} alt="" />Memory Hunt · Săn ký ức</span>
      </div>
    </div>
  )
}

export function HuntSigns({ hunt, onClose }) {
  const memories = hunt.memories.filter(playable)
  const pairs = []
  for (let i = 0; i < memories.length; i += 2) pairs.push(memories.slice(i, i + 2))
  const pages = 1 + pairs.length + 1
  return (
    <div className="hs">
      <style>{SIGN_CSS}</style>
      <div className="hs-bar">
        <b>Print the signs</b>
        <span>{pages} A4 pages: the start poster, {memories.length} memory signs (two to a page, cut on the line) and a list for staff. Print at 100%, no margins.</span>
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
            <div className="hs-vn" style={{ fontSize: '5.5mm' }}>Find all {memories.length} memories around Palm River! · Tìm cả {memories.length} ký ức quanh Palm River!</div>
            <div className="qr"><QrCode text={huntUrl()} ink="#0E2A5C" /></div>
            <div className="addr">{SHORT_ADDRESS}</div>
            <div className="hs-steps">
              <div><i>1</i>Scan to join with your family.<span className="hs-vn">Quét mã để tham gia cùng gia đình.</span></div>
              <div><i>2</i>Read a clue and find its QR code.<span className="hs-vn">Đọc gợi ý và tìm mã QR.</span></div>
              <div><i>3</i>Scan it and do the family challenge.<span className="hs-vn">Quét mã và làm thử thách gia đình.</span></div>
            </div>
          </div>
        </div>
        {pairs.map((pair, i) => (
          <div className="hs-page" key={pair[0].id}>
            <MemorySign m={pair[0]} side="top" />
            {pair[1] && <><span className="hs-cut" /><MemorySign m={pair[1]} side="bottom" /></>}
            <span style={{ position: 'absolute', right: '6mm', bottom: '4mm', fontSize: '3mm', color: '#9FB3CC' }}>{i * 2 + 1}{pair[1] ? `–${i * 2 + 2}` : ''}</span>
          </div>
        ))}
        <div className="hs-page">
          <div className="hs-staff">
            <h2>Where the signs go</h2>
            <p>For staff: keep this page, don’t post it. The memory signs are in this order.</p>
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
