// content/y7-math/U07_4/diagrams.js
// Teaching diagrams for 7.4 Dividing fractions.
//
// House rules (docs/LESSON-PLAYBOOK.md §5):
//  · every diagram opens with a white plate, so it reads on a light OR dark slide;
//  · every <text> is written out literally, so svg-audit measures all of them;
//  · `split` diagrams are about 840 wide.
//
// The picture language of 7.1–7.3: a BAR is one whole cut into equal parts,
// fractions are written stacked, teal is the fraction you start with, green is
// the answer, orange marks what changes. New in 7.4: coffee brown for the cups
// (How Many Cups?, cups.jsx), and the three moves KEEP (teal), CHANGE (orange)
// and FLIP (purple), coloured as the Flip and Multiply stepper colours them.
//
//   PIC_FIT / PIC_FLIP / PIC_TIMES   the three goals on "Today you will…"
//   ANS_118 / ANS_2       vote 1 (1/3 ÷ 1/6) — A 1/18, B 2
//   THIRD_SIXTHS          its answer: 2 sixths fit in a third
//   RECIPROCAL            a cup turned upside down; 2/3 turned upside down = 3/2
//   DIVIDE_RULE           3/4 ÷ 1/8: keep, change, flip = 3/4 × 8/1 = 24/4 = 6
//   SUMS_A                the whiteboard divisions, no words
//   ANS_FLIPFIRST / ANS_FLIPSECOND   vote 2 (3/5 ÷ 1/4: which one turns?)
//   FLIP_WHICH            its answer: A flipped the first (5/12, wrong);
//                         B keeps, flips the second: 12/5 = 2 2/5
//   TREATS                the cat treats: 3/4 kg ÷ 3/16 kg a day = ? days
//   ANS_23 / ANS_23D56    vote 3 — A 2/3, B 2/3 ÷ 5/6
//   BIGGER                2/3 of a bar, and 2/3 ÷ 5/6 = 4/5: longer
//   AREA_WIDTH            the table from 7.3: 8/15 m², 4/5 m long, 2/3 m wide
//
// Written by a generator that computes the coordinates (gen_diagrams.py, kept
// in the build session's scratchpad); edit the numbers here directly.

const FONT = "Inter, 'Segoe UI', system-ui, sans-serif"

export const DIAGRAMS = {
  PIC_FIT: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" class="w-full h-full">
    <rect x="0" y="0" width="480" height="300" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="478.5" height="298.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <rect x="40" y="150" width="50" height="70" fill="#7a4a2a"/>
    <rect x="90" y="150" width="50" height="70" fill="#7a4a2a"/>
    <rect x="140" y="150" width="50" height="70" fill="#7a4a2a"/>
    <rect x="190" y="150" width="50" height="70" fill="#7a4a2a"/>
    <rect x="240" y="150" width="50" height="70" fill="#7a4a2a"/>
    <rect x="290" y="150" width="50" height="70" fill="#7a4a2a"/>
    <rect x="340" y="150" width="50" height="70" fill="#ffffff"/>
    <rect x="390" y="150" width="50" height="70" fill="#ffffff"/>
    <line x1="90" y1="150" x2="90" y2="220" stroke="#2b2b2b" stroke-width="4"/>
    <line x1="140" y1="150" x2="140" y2="220" stroke="#2b2b2b" stroke-width="4"/>
    <line x1="190" y1="150" x2="190" y2="220" stroke="#2b2b2b" stroke-width="4"/>
    <line x1="240" y1="150" x2="240" y2="220" stroke="#2b2b2b" stroke-width="4"/>
    <line x1="290" y1="150" x2="290" y2="220" stroke="#2b2b2b" stroke-width="4"/>
    <line x1="340" y1="150" x2="340" y2="220" stroke="#2b2b2b" stroke-width="4"/>
    <line x1="390" y1="150" x2="390" y2="220" stroke="#2b2b2b" stroke-width="4"/>
    <rect x="40" y="150" width="400" height="70" fill="none" stroke="#2b2b2b" stroke-width="5"/>
    <path d="M 46 138 Q 65 96 84 138" fill="none" stroke="#c25e12" stroke-width="5" stroke-linecap="round"/>
    <path d="M 96 138 Q 115 96 134 138" fill="none" stroke="#c25e12" stroke-width="5" stroke-linecap="round"/>
    <path d="M 146 138 Q 165 96 184 138" fill="none" stroke="#c25e12" stroke-width="5" stroke-linecap="round"/>
    <path d="M 196 138 Q 215 96 234 138" fill="none" stroke="#c25e12" stroke-width="5" stroke-linecap="round"/>
    <path d="M 246 138 Q 265 96 284 138" fill="none" stroke="#c25e12" stroke-width="5" stroke-linecap="round"/>
    <path d="M 296 138 Q 315 96 334 138" fill="none" stroke="#c25e12" stroke-width="5" stroke-linecap="round"/>
  </svg>`,

  PIC_FLIP: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" class="w-full h-full">
    <rect x="0" y="0" width="480" height="300" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="478.5" height="298.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <text x="130" y="157.8" font-family="${FONT}" font-size="92" font-weight="900" fill="#5b6770" text-anchor="middle">2</text><line x1="90" y1="178" x2="170" y2="178" stroke="#5b6770" stroke-width="6.6" stroke-linecap="round"/><text x="130" y="257.1" font-family="${FONT}" font-size="92" font-weight="900" fill="#5b6770" text-anchor="middle">3</text>
    <path d="M 180 120 Q 240 24 300 120" fill="none" stroke="#c25e12" stroke-width="5" stroke-linecap="round"/><path d="M 282 106 L 300 120 L 302 98" fill="none" stroke="#c25e12" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="350" y="157.8" font-family="${FONT}" font-size="92" font-weight="900" fill="#c25e12" text-anchor="middle">3</text><line x1="310" y1="178" x2="390" y2="178" stroke="#c25e12" stroke-width="6.6" stroke-linecap="round"/><text x="350" y="257.1" font-family="${FONT}" font-size="92" font-weight="900" fill="#c25e12" text-anchor="middle">2</text>
  </svg>`,

  PIC_TIMES: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" class="w-full h-full">
    <rect x="0" y="0" width="480" height="300" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="478.5" height="298.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <text x="120" y="198" font-family="${FONT}" font-size="150" font-weight="900" fill="#5b6770" text-anchor="middle">÷</text>
    <path d="M 190 152 L 288 152" stroke="#c25e12" stroke-width="7" stroke-linecap="round"/>
    <path d="M 266 130 L 292 152 L 266 174" fill="none" stroke="#c25e12" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="360" y="196" font-family="${FONT}" font-size="150" font-weight="900" fill="#c25e12" text-anchor="middle">×</text>
  </svg>`,

  ANS_118: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 320" class="w-full h-full">
    <rect x="0" y="0" width="720" height="320" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="718.5" height="318.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <g transform="translate(192 76) scale(-7 7)" fill="none" stroke="#1a5fa8" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"/><path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></g>
    <text x="470" y="140.5" font-family="${FONT}" font-size="116" font-weight="900" fill="#1a5fa8" text-anchor="middle">1</text><line x1="383.6" y1="166" x2="556.4" y2="166" stroke="#1a5fa8" stroke-width="8.3" stroke-linecap="round"/><text x="470" y="265.8" font-family="${FONT}" font-size="116" font-weight="900" fill="#1a5fa8" text-anchor="middle">18</text>
  </svg>`,

  ANS_2: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 320" class="w-full h-full">
    <rect x="0" y="0" width="720" height="320" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="718.5" height="318.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <g transform="translate(130 76) scale(7)" fill="none" stroke="#c25e12" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"/><path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></g>
    <text x="470" y="238" font-family="${FONT}" font-size="200" font-weight="900" fill="#c25e12" text-anchor="middle">2</text>
  </svg>`,

  THIRD_SIXTHS: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    <rect x="0" y="0" width="840" height="560" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="838.5" height="558.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <rect x="70" y="70" width="200" height="76" fill="#6cbfd4"/>
    <rect x="270" y="70" width="200" height="76" fill="#ffffff"/>
    <rect x="470" y="70" width="200" height="76" fill="#ffffff"/>
    <line x1="270" y1="70" x2="270" y2="146" stroke="#2b2b2b" stroke-width="4"/>
    <line x1="470" y1="70" x2="470" y2="146" stroke="#2b2b2b" stroke-width="4"/>
    <rect x="70" y="70" width="600" height="76" fill="none" stroke="#2b2b2b" stroke-width="5"/>
    <text x="740" y="97.9" font-family="${FONT}" font-size="46" font-weight="900" fill="#0087a8" text-anchor="middle">1</text><line x1="720" y1="108" x2="760" y2="108" stroke="#0087a8" stroke-width="3.3" stroke-linecap="round"/><text x="740" y="147.6" font-family="${FONT}" font-size="46" font-weight="900" fill="#0087a8" text-anchor="middle">3</text>
    <rect x="70" y="250" width="100" height="76" fill="#f6c89f"/>
    <rect x="170" y="250" width="100" height="76" fill="#f6c89f"/>
    <rect x="270" y="250" width="100" height="76" fill="#ffffff"/>
    <rect x="370" y="250" width="100" height="76" fill="#ffffff"/>
    <rect x="470" y="250" width="100" height="76" fill="#ffffff"/>
    <rect x="570" y="250" width="100" height="76" fill="#ffffff"/>
    <line x1="170" y1="250" x2="170" y2="326" stroke="#2b2b2b" stroke-width="4"/>
    <line x1="270" y1="250" x2="270" y2="326" stroke="#2b2b2b" stroke-width="4"/>
    <line x1="370" y1="250" x2="370" y2="326" stroke="#2b2b2b" stroke-width="4"/>
    <line x1="470" y1="250" x2="470" y2="326" stroke="#2b2b2b" stroke-width="4"/>
    <line x1="570" y1="250" x2="570" y2="326" stroke="#2b2b2b" stroke-width="4"/>
    <rect x="70" y="250" width="600" height="76" fill="none" stroke="#2b2b2b" stroke-width="5"/>
    <text x="120" y="302" font-family="${FONT}" font-size="40" font-weight="900" fill="#c25e12" text-anchor="middle">1</text>
    <text x="220" y="302" font-family="${FONT}" font-size="40" font-weight="900" fill="#c25e12" text-anchor="middle">2</text>
    <text x="740" y="277.9" font-family="${FONT}" font-size="46" font-weight="900" fill="#c25e12" text-anchor="middle">1</text><line x1="720" y1="288" x2="760" y2="288" stroke="#c25e12" stroke-width="3.3" stroke-linecap="round"/><text x="740" y="327.6" font-family="${FONT}" font-size="46" font-weight="900" fill="#c25e12" text-anchor="middle">6</text>
    <line x1="270" y1="150" x2="270" y2="346" stroke="#0087a8" stroke-width="4" stroke-dasharray="10 7"/>
    <line x1="70" y1="150" x2="70" y2="346" stroke="#0087a8" stroke-width="4" stroke-dasharray="10 7"/>
    <text x="290" y="212" font-family="${FONT}" font-size="32" font-weight="900" fill="#c25e12" text-anchor="start">2 of them fit</text>
    <text x="250" y="440.6" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">1</text><line x1="227.4" y1="452" x2="272.6" y2="452" stroke="#2b2b2b" stroke-width="3.7" stroke-linecap="round"/><text x="250" y="496.7" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">3</text>
    <text x="330" y="471.2" font-family="${FONT}" font-size="48.9" font-weight="900" fill="#2b2b2b" text-anchor="middle">÷</text>
    <text x="410" y="440.6" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">1</text><line x1="387.4" y1="452" x2="432.6" y2="452" stroke="#2b2b2b" stroke-width="3.7" stroke-linecap="round"/><text x="410" y="496.7" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">6</text>
    <text x="490" y="471.2" font-family="${FONT}" font-size="48.9" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <text x="570" y="488" font-family="${FONT}" font-size="96" font-weight="900" fill="#2f6b12" text-anchor="middle">2</text>
  </svg>`,

  RECIPROCAL: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    <rect x="0" y="0" width="840" height="560" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="838.5" height="558.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <polygon points="160,60 280,60 264.4,230 175.6,230" fill="#f4f8fb"/>
    <polygon points="167.9,113 272.1,113 261.4,227 178.6,227" fill="#7a4a2a"/>
    <polygon points="176.6,208 263.4,208 261.4,227 178.6,227" fill="#f3e3c8"/>
    <polygon points="160,60 280,60 264.4,230 175.6,230" fill="none" stroke="#2b2b2b" stroke-width="4" stroke-linejoin="round"/>
    <path d="M 310 140 Q 415 44 520 140" fill="none" stroke="#c25e12" stroke-width="5" stroke-linecap="round"/><path d="M 502 126 L 520 140 L 522 118" fill="none" stroke="#c25e12" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <ellipse cx="610" cy="236" rx="112" ry="14" fill="#7a4a2a"/>
    <polygon points="565.6,60 654.4,60 670,230 550,230" fill="#f4f8fb" stroke="#2b2b2b" stroke-width="4" stroke-linejoin="round"/>
    <text x="610" y="280" font-family="${FONT}" font-size="32" font-weight="900" fill="#c25e12" text-anchor="middle">upside down</text>
    <line x1="60" y1="312" x2="780" y2="312" stroke="#e2e8f0" stroke-width="3"/>
    <text x="220" y="411.5" font-family="${FONT}" font-size="84" font-weight="900" fill="#2b2b2b" text-anchor="middle">2</text><line x1="183.5" y1="430" x2="256.5" y2="430" stroke="#2b2b2b" stroke-width="6" stroke-linecap="round"/><text x="220" y="502.2" font-family="${FONT}" font-size="84" font-weight="900" fill="#2b2b2b" text-anchor="middle">3</text>
    <path d="M 310 400 Q 415 304 520 400" fill="none" stroke="#c25e12" stroke-width="5" stroke-linecap="round"/><path d="M 502 386 L 520 400 L 522 378" fill="none" stroke="#c25e12" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="610" y="411.5" font-family="${FONT}" font-size="84" font-weight="900" fill="#c25e12" text-anchor="middle">3</text><line x1="573.5" y1="430" x2="646.5" y2="430" stroke="#c25e12" stroke-width="6" stroke-linecap="round"/><text x="610" y="502.2" font-family="${FONT}" font-size="84" font-weight="900" fill="#c25e12" text-anchor="middle">2</text>
    <text x="610" y="540" font-family="${FONT}" font-size="30" font-weight="900" fill="#c25e12" text-anchor="middle">the reciprocal</text>
  </svg>`,

  DIVIDE_RULE: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 480" class="w-full h-full">
    <rect x="0" y="0" width="840" height="480" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="838.5" height="478.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <text x="230" y="105.5" font-family="${FONT}" font-size="66" font-weight="900" fill="#0087a8" text-anchor="middle">3</text><line x1="201.3" y1="120" x2="258.7" y2="120" stroke="#0087a8" stroke-width="4.7" stroke-linecap="round"/><text x="230" y="176.8" font-family="${FONT}" font-size="66" font-weight="900" fill="#0087a8" text-anchor="middle">4</text>
    <text x="410" y="144.4" font-family="${FONT}" font-size="62" font-weight="900" fill="#c25e12" text-anchor="middle">÷</text>
    <text x="590" y="105.5" font-family="${FONT}" font-size="66" font-weight="900" fill="#5c2483" text-anchor="middle">1</text><line x1="561.3" y1="120" x2="618.7" y2="120" stroke="#5c2483" stroke-width="4.7" stroke-linecap="round"/><text x="590" y="176.8" font-family="${FONT}" font-size="66" font-weight="900" fill="#5c2483" text-anchor="middle">8</text>
    <rect x="175" y="216" width="110" height="44" rx="22" fill="#0087a8"/><text x="230" y="249" font-family="${FONT}" font-size="26" font-weight="900" fill="#ffffff" text-anchor="middle">KEEP</text>
    <rect x="336" y="216" width="148" height="44" rx="22" fill="#c25e12"/><text x="410" y="249" font-family="${FONT}" font-size="26" font-weight="900" fill="#ffffff" text-anchor="middle">CHANGE</text>
    <rect x="535" y="216" width="110" height="44" rx="22" fill="#5c2483"/><text x="590" y="249" font-family="${FONT}" font-size="26" font-weight="900" fill="#ffffff" text-anchor="middle">FLIP</text>
    <text x="90" y="393.7" font-family="${FONT}" font-size="60.2" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <text x="180" y="355.9" font-family="${FONT}" font-size="64" font-weight="900" fill="#0087a8" text-anchor="middle">3</text><line x1="152.2" y1="370" x2="207.8" y2="370" stroke="#0087a8" stroke-width="4.6" stroke-linecap="round"/><text x="180" y="425" font-family="${FONT}" font-size="64" font-weight="900" fill="#0087a8" text-anchor="middle">4</text>
    <text x="270" y="393.7" font-family="${FONT}" font-size="60.2" font-weight="900" fill="#c25e12" text-anchor="middle">×</text>
    <text x="360" y="355.9" font-family="${FONT}" font-size="64" font-weight="900" fill="#5c2483" text-anchor="middle">8</text><line x1="332.2" y1="370" x2="387.8" y2="370" stroke="#5c2483" stroke-width="4.6" stroke-linecap="round"/><text x="360" y="425" font-family="${FONT}" font-size="64" font-weight="900" fill="#5c2483" text-anchor="middle">1</text>
    <text x="450" y="393.7" font-family="${FONT}" font-size="60.2" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <text x="550" y="355.9" font-family="${FONT}" font-size="64" font-weight="900" fill="#2b2b2b" text-anchor="middle">24</text><line x1="502.3" y1="370" x2="597.7" y2="370" stroke="#2b2b2b" stroke-width="4.6" stroke-linecap="round"/><text x="550" y="425" font-family="${FONT}" font-size="64" font-weight="900" fill="#2b2b2b" text-anchor="middle">4</text>
    <text x="650" y="393.7" font-family="${FONT}" font-size="60.2" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <rect x="700" y="290" width="104" height="160" rx="16" fill="#e4f1da" stroke="#2f6b12" stroke-width="4"/>
    <text x="752" y="410" font-family="${FONT}" font-size="116" font-weight="900" fill="#2f6b12" text-anchor="middle">6</text>
  </svg>`,

  SUMS_A: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    <rect x="0" y="0" width="840" height="560" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="838.5" height="558.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <rect x="30" y="40" width="360" height="230" rx="16" fill="#f7fafc" stroke="#e2e8f0" stroke-width="2"/>
    <text x="58" y="92" font-family="${FONT}" font-size="40" font-weight="900" fill="#c25e12" text-anchor="start">a</text>
    <text x="130" y="155.9" font-family="${FONT}" font-size="64" font-weight="900" fill="#2b2b2b" text-anchor="middle">1</text><line x1="102.2" y1="170" x2="157.8" y2="170" stroke="#2b2b2b" stroke-width="4.6" stroke-linecap="round"/><text x="130" y="225" font-family="${FONT}" font-size="64" font-weight="900" fill="#2b2b2b" text-anchor="middle">5</text>
    <text x="220" y="193.7" font-family="${FONT}" font-size="60.2" font-weight="900" fill="#2b2b2b" text-anchor="middle">÷</text>
    <text x="310" y="155.9" font-family="${FONT}" font-size="64" font-weight="900" fill="#2b2b2b" text-anchor="middle">2</text><line x1="282.2" y1="170" x2="337.8" y2="170" stroke="#2b2b2b" stroke-width="4.6" stroke-linecap="round"/><text x="310" y="225" font-family="${FONT}" font-size="64" font-weight="900" fill="#2b2b2b" text-anchor="middle">3</text>
    <rect x="420" y="40" width="360" height="230" rx="16" fill="#f7fafc" stroke="#e2e8f0" stroke-width="2"/>
    <text x="448" y="92" font-family="${FONT}" font-size="40" font-weight="900" fill="#c25e12" text-anchor="start">b</text>
    <text x="520" y="155.9" font-family="${FONT}" font-size="64" font-weight="900" fill="#2b2b2b" text-anchor="middle">3</text><line x1="492.2" y1="170" x2="547.8" y2="170" stroke="#2b2b2b" stroke-width="4.6" stroke-linecap="round"/><text x="520" y="225" font-family="${FONT}" font-size="64" font-weight="900" fill="#2b2b2b" text-anchor="middle">8</text>
    <text x="610" y="193.7" font-family="${FONT}" font-size="60.2" font-weight="900" fill="#2b2b2b" text-anchor="middle">÷</text>
    <text x="700" y="155.9" font-family="${FONT}" font-size="64" font-weight="900" fill="#2b2b2b" text-anchor="middle">3</text><line x1="672.2" y1="170" x2="727.8" y2="170" stroke="#2b2b2b" stroke-width="4.6" stroke-linecap="round"/><text x="700" y="225" font-family="${FONT}" font-size="64" font-weight="900" fill="#2b2b2b" text-anchor="middle">4</text>
    <rect x="30" y="290" width="360" height="230" rx="16" fill="#f7fafc" stroke="#e2e8f0" stroke-width="2"/>
    <text x="58" y="342" font-family="${FONT}" font-size="40" font-weight="900" fill="#c25e12" text-anchor="start">c</text>
    <text x="130" y="405.9" font-family="${FONT}" font-size="64" font-weight="900" fill="#2b2b2b" text-anchor="middle">2</text><line x1="102.2" y1="420" x2="157.8" y2="420" stroke="#2b2b2b" stroke-width="4.6" stroke-linecap="round"/><text x="130" y="475" font-family="${FONT}" font-size="64" font-weight="900" fill="#2b2b2b" text-anchor="middle">9</text>
    <text x="220" y="443.7" font-family="${FONT}" font-size="60.2" font-weight="900" fill="#2b2b2b" text-anchor="middle">÷</text>
    <text x="310" y="405.9" font-family="${FONT}" font-size="64" font-weight="900" fill="#2b2b2b" text-anchor="middle">1</text><line x1="282.2" y1="420" x2="337.8" y2="420" stroke="#2b2b2b" stroke-width="4.6" stroke-linecap="round"/><text x="310" y="475" font-family="${FONT}" font-size="64" font-weight="900" fill="#2b2b2b" text-anchor="middle">3</text>
    <rect x="420" y="290" width="360" height="230" rx="16" fill="#f7fafc" stroke="#e2e8f0" stroke-width="2"/>
    <text x="448" y="342" font-family="${FONT}" font-size="40" font-weight="900" fill="#c25e12" text-anchor="start">d</text>
    <text x="520" y="405.9" font-family="${FONT}" font-size="64" font-weight="900" fill="#2b2b2b" text-anchor="middle">4</text><line x1="492.2" y1="420" x2="547.8" y2="420" stroke="#2b2b2b" stroke-width="4.6" stroke-linecap="round"/><text x="520" y="475" font-family="${FONT}" font-size="64" font-weight="900" fill="#2b2b2b" text-anchor="middle">9</text>
    <text x="610" y="443.7" font-family="${FONT}" font-size="60.2" font-weight="900" fill="#2b2b2b" text-anchor="middle">÷</text>
    <text x="700" y="405.9" font-family="${FONT}" font-size="64" font-weight="900" fill="#2b2b2b" text-anchor="middle">5</text><line x1="672.2" y1="420" x2="727.8" y2="420" stroke="#2b2b2b" stroke-width="4.6" stroke-linecap="round"/><text x="700" y="475" font-family="${FONT}" font-size="64" font-weight="900" fill="#2b2b2b" text-anchor="middle">6</text>
  </svg>`,

  ANS_FLIPFIRST: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 320" class="w-full h-full">
    <rect x="0" y="0" width="720" height="320" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="718.5" height="318.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <g transform="translate(192 76) scale(-7 7)" fill="none" stroke="#1a5fa8" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"/><path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></g>
    <text x="377.1" y="145.8" font-family="${FONT}" font-size="92" font-weight="900" fill="#1a5fa8" text-anchor="middle">5</text><line x1="337.1" y1="166" x2="417.1" y2="166" stroke="#1a5fa8" stroke-width="6.6" stroke-linecap="round"/><text x="377.1" y="245.1" font-family="${FONT}" font-size="92" font-weight="900" fill="#1a5fa8" text-anchor="middle">3</text>
    <text x="470" y="199.3" font-family="${FONT}" font-size="84.6" font-weight="900" fill="#1a5fa8" text-anchor="middle">×</text>
    <text x="562.9" y="145.8" font-family="${FONT}" font-size="92" font-weight="900" fill="#1a5fa8" text-anchor="middle">1</text><line x1="522.9" y1="166" x2="602.9" y2="166" stroke="#1a5fa8" stroke-width="6.6" stroke-linecap="round"/><text x="562.9" y="245.1" font-family="${FONT}" font-size="92" font-weight="900" fill="#1a5fa8" text-anchor="middle">4</text>
  </svg>`,

  ANS_FLIPSECOND: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 320" class="w-full h-full">
    <rect x="0" y="0" width="720" height="320" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="718.5" height="318.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <g transform="translate(130 76) scale(7)" fill="none" stroke="#c25e12" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"/><path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></g>
    <text x="377.1" y="145.8" font-family="${FONT}" font-size="92" font-weight="900" fill="#c25e12" text-anchor="middle">3</text><line x1="337.1" y1="166" x2="417.1" y2="166" stroke="#c25e12" stroke-width="6.6" stroke-linecap="round"/><text x="377.1" y="245.1" font-family="${FONT}" font-size="92" font-weight="900" fill="#c25e12" text-anchor="middle">5</text>
    <text x="470" y="199.3" font-family="${FONT}" font-size="84.6" font-weight="900" fill="#c25e12" text-anchor="middle">×</text>
    <text x="562.9" y="145.8" font-family="${FONT}" font-size="92" font-weight="900" fill="#c25e12" text-anchor="middle">4</text><line x1="522.9" y1="166" x2="602.9" y2="166" stroke="#c25e12" stroke-width="6.6" stroke-linecap="round"/><text x="562.9" y="245.1" font-family="${FONT}" font-size="92" font-weight="900" fill="#c25e12" text-anchor="middle">1</text>
  </svg>`,

  FLIP_WHICH: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    <rect x="0" y="0" width="840" height="560" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="838.5" height="558.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <rect x="30" y="30" width="780" height="200" rx="18" fill="#fdecee" stroke="#c8102e" stroke-width="3"/>
    <text x="70" y="90" font-family="${FONT}" font-size="44" font-weight="900" fill="#1a5fa8" text-anchor="start">A</text>
    <text x="200" y="126.8" font-family="${FONT}" font-size="60" font-weight="900" fill="#c8102e" text-anchor="middle">5</text><line x1="173.9" y1="140" x2="226.1" y2="140" stroke="#c8102e" stroke-width="4.3" stroke-linecap="round"/><text x="200" y="191.6" font-family="${FONT}" font-size="60" font-weight="900" fill="#c8102e" text-anchor="middle">3</text>
    <text x="310" y="162.2" font-family="${FONT}" font-size="56.4" font-weight="900" fill="#2b2b2b" text-anchor="middle">×</text>
    <text x="400" y="126.8" font-family="${FONT}" font-size="60" font-weight="900" fill="#2b2b2b" text-anchor="middle">1</text><line x1="373.9" y1="140" x2="426.1" y2="140" stroke="#2b2b2b" stroke-width="4.3" stroke-linecap="round"/><text x="400" y="191.6" font-family="${FONT}" font-size="60" font-weight="900" fill="#2b2b2b" text-anchor="middle">4</text>
    <text x="490" y="162.2" font-family="${FONT}" font-size="56.4" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <text x="580" y="126.8" font-family="${FONT}" font-size="60" font-weight="900" fill="#2b2b2b" text-anchor="middle">5</text><line x1="535.3" y1="140" x2="624.7" y2="140" stroke="#2b2b2b" stroke-width="4.3" stroke-linecap="round"/><text x="580" y="191.6" font-family="${FONT}" font-size="60" font-weight="900" fill="#2b2b2b" text-anchor="middle">12</text>
    <circle cx="200" cy="140" r="66" fill="none" stroke="#c8102e" stroke-width="4"/>
    <path d="M 700 104 L 770 174 M 770 104 L 700 174" stroke="#c8102e" stroke-width="10" stroke-linecap="round"/>
    <rect x="30" y="270" width="780" height="260" rx="18" fill="#e4f1da" stroke="#2f6b12" stroke-width="3"/>
    <text x="70" y="330" font-family="${FONT}" font-size="44" font-weight="900" fill="#c25e12" text-anchor="start">B</text>
    <text x="190" y="326" font-family="${FONT}" font-size="28" font-weight="900" fill="#0087a8" text-anchor="middle">keep</text>
    <text x="370" y="326" font-family="${FONT}" font-size="28" font-weight="900" fill="#5c2483" text-anchor="middle">flip</text>
    <text x="190" y="396.8" font-family="${FONT}" font-size="60" font-weight="900" fill="#0087a8" text-anchor="middle">3</text><line x1="163.9" y1="410" x2="216.1" y2="410" stroke="#0087a8" stroke-width="4.3" stroke-linecap="round"/><text x="190" y="461.6" font-family="${FONT}" font-size="60" font-weight="900" fill="#0087a8" text-anchor="middle">5</text>
    <text x="280" y="432.2" font-family="${FONT}" font-size="56.4" font-weight="900" fill="#c25e12" text-anchor="middle">×</text>
    <text x="370" y="396.8" font-family="${FONT}" font-size="60" font-weight="900" fill="#5c2483" text-anchor="middle">4</text><line x1="343.9" y1="410" x2="396.1" y2="410" stroke="#5c2483" stroke-width="4.3" stroke-linecap="round"/><text x="370" y="461.6" font-family="${FONT}" font-size="60" font-weight="900" fill="#5c2483" text-anchor="middle">1</text>
    <text x="455" y="432.2" font-family="${FONT}" font-size="56.4" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <text x="540" y="396.8" font-family="${FONT}" font-size="60" font-weight="900" fill="#2b2b2b" text-anchor="middle">12</text><line x1="495.3" y1="410" x2="584.7" y2="410" stroke="#2b2b2b" stroke-width="4.3" stroke-linecap="round"/><text x="540" y="461.6" font-family="${FONT}" font-size="60" font-weight="900" fill="#2b2b2b" text-anchor="middle">5</text>
    <text x="625" y="432.2" font-family="${FONT}" font-size="56.4" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <text x="660" y="441.3" font-family="${FONT}" font-size="87" font-weight="900" fill="#2f6b12" text-anchor="start">2</text><text x="730.8" y="401.8" font-family="${FONT}" font-size="37.2" font-weight="900" fill="#2f6b12" text-anchor="middle">2</text><line x1="714.6" y1="410" x2="747" y2="410" stroke="#2f6b12" stroke-width="3" stroke-linecap="round"/><text x="730.8" y="442" font-family="${FONT}" font-size="37.2" font-weight="900" fill="#2f6b12" text-anchor="middle">5</text>
  </svg>`,

  TREATS: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 500" class="w-full h-full">
    <rect x="0" y="0" width="840" height="500" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="838.5" height="498.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <path d="M 115 86 L 265 86 L 257 250 L 123 250 Z" fill="#e9c46a" stroke="#2b2b2b" stroke-width="4" stroke-linejoin="round"/>
    <path d="M 115 86 L 127 60 L 253 60 L 265 86" fill="#d9a93f" stroke="#2b2b2b" stroke-width="4" stroke-linejoin="round"/>
    <path d="M 150 170 q 34 -34 62 0 q -28 34 -62 0 z M 212 170 l 22 -18 l 0 36 z" fill="#c25e12" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="168" cy="164" r="4" fill="#2b2b2b"/>
    <text x="190" y="326.8" font-family="${FONT}" font-size="60" font-weight="900" fill="#2b2b2b" text-anchor="middle">3</text><line x1="163.9" y1="340" x2="216.1" y2="340" stroke="#2b2b2b" stroke-width="4.3" stroke-linecap="round"/><text x="190" y="391.6" font-family="${FONT}" font-size="60" font-weight="900" fill="#2b2b2b" text-anchor="middle">4</text>
    <text x="190" y="450" font-family="${FONT}" font-size="34" font-weight="900" fill="#5b6770" text-anchor="middle">kg</text>
    <text x="345" y="229.6" font-family="${FONT}" font-size="75.2" font-weight="900" fill="#2b2b2b" text-anchor="middle">÷</text>
    <circle cx="460" cy="206" r="8" fill="#8b5a3c" stroke="#5e3b24" stroke-width="2"/>
    <circle cx="476" cy="206" r="8" fill="#8b5a3c" stroke="#5e3b24" stroke-width="2"/>
    <circle cx="492" cy="206" r="8" fill="#8b5a3c" stroke="#5e3b24" stroke-width="2"/>
    <circle cx="508" cy="206" r="8" fill="#8b5a3c" stroke="#5e3b24" stroke-width="2"/>
    <circle cx="524" cy="206" r="8" fill="#8b5a3c" stroke="#5e3b24" stroke-width="2"/>
    <circle cx="540" cy="206" r="8" fill="#8b5a3c" stroke="#5e3b24" stroke-width="2"/>
    <circle cx="460" cy="196" r="8" fill="#8b5a3c" stroke="#5e3b24" stroke-width="2"/>
    <circle cx="476" cy="196" r="8" fill="#8b5a3c" stroke="#5e3b24" stroke-width="2"/>
    <circle cx="492" cy="196" r="8" fill="#8b5a3c" stroke="#5e3b24" stroke-width="2"/>
    <path d="M 415 204 L 585 204 Q 575 250 500 250 Q 425 250 415 204 Z" fill="#1a5fa8" stroke="#2b2b2b" stroke-width="4" stroke-linejoin="round"/>
    <text x="500" y="326.8" font-family="${FONT}" font-size="60" font-weight="900" fill="#2b2b2b" text-anchor="middle">3</text><line x1="455.3" y1="340" x2="544.7" y2="340" stroke="#2b2b2b" stroke-width="4.3" stroke-linecap="round"/><text x="500" y="391.6" font-family="${FONT}" font-size="60" font-weight="900" fill="#2b2b2b" text-anchor="middle">16</text>
    <text x="500" y="450" font-family="${FONT}" font-size="34" font-weight="900" fill="#5b6770" text-anchor="middle">kg a day</text>
    <text x="650" y="229.6" font-family="${FONT}" font-size="75.2" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <text x="740" y="228" font-family="${FONT}" font-size="120" font-weight="900" fill="#c25e12" text-anchor="middle">?</text>
    <text x="740" y="340" font-family="${FONT}" font-size="34" font-weight="900" fill="#5b6770" text-anchor="middle">days</text>
  </svg>`,

  ANS_23: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 320" class="w-full h-full">
    <rect x="0" y="0" width="720" height="320" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="718.5" height="318.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <g transform="translate(192 76) scale(-7 7)" fill="none" stroke="#1a5fa8" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"/><path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></g>
    <text x="470" y="140.5" font-family="${FONT}" font-size="116" font-weight="900" fill="#1a5fa8" text-anchor="middle">2</text><line x1="419.5" y1="166" x2="520.5" y2="166" stroke="#1a5fa8" stroke-width="8.3" stroke-linecap="round"/><text x="470" y="265.8" font-family="${FONT}" font-size="116" font-weight="900" fill="#1a5fa8" text-anchor="middle">3</text>
  </svg>`,

  ANS_23D56: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 320" class="w-full h-full">
    <rect x="0" y="0" width="720" height="320" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="718.5" height="318.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <g transform="translate(130 76) scale(7)" fill="none" stroke="#c25e12" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"/><path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></g>
    <text x="377.1" y="145.8" font-family="${FONT}" font-size="92" font-weight="900" fill="#c25e12" text-anchor="middle">2</text><line x1="337.1" y1="166" x2="417.1" y2="166" stroke="#c25e12" stroke-width="6.6" stroke-linecap="round"/><text x="377.1" y="245.1" font-family="${FONT}" font-size="92" font-weight="900" fill="#c25e12" text-anchor="middle">3</text>
    <text x="470" y="199.3" font-family="${FONT}" font-size="84.6" font-weight="900" fill="#c25e12" text-anchor="middle">÷</text>
    <text x="562.9" y="145.8" font-family="${FONT}" font-size="92" font-weight="900" fill="#c25e12" text-anchor="middle">5</text><line x1="522.9" y1="166" x2="602.9" y2="166" stroke="#c25e12" stroke-width="6.6" stroke-linecap="round"/><text x="562.9" y="245.1" font-family="${FONT}" font-size="92" font-weight="900" fill="#c25e12" text-anchor="middle">6</text>
  </svg>`,

  BIGGER: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 540" class="w-full h-full">
    <rect x="0" y="0" width="840" height="540" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="838.5" height="538.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <text x="60" y="52" font-family="${FONT}" font-size="30" font-weight="900" fill="#5b6770" text-anchor="start">1 whole</text>
    <rect x="60" y="90" width="540" height="60" fill="#ffffff"/>
    <rect x="60" y="90" width="540" height="60" fill="none" stroke="#2b2b2b" stroke-width="4"/>
    <rect x="60" y="200" width="180" height="76" fill="#6cbfd4"/>
    <rect x="240" y="200" width="180" height="76" fill="#6cbfd4"/>
    <rect x="420" y="200" width="180" height="76" fill="#ffffff"/>
    <line x1="240" y1="200" x2="240" y2="276" stroke="#2b2b2b" stroke-width="4"/>
    <line x1="420" y1="200" x2="420" y2="276" stroke="#2b2b2b" stroke-width="4"/>
    <rect x="60" y="200" width="540" height="76" fill="none" stroke="#2b2b2b" stroke-width="5"/>
    <text x="690" y="227" font-family="${FONT}" font-size="50" font-weight="900" fill="#0087a8" text-anchor="middle">2</text><line x1="668.2" y1="238" x2="711.8" y2="238" stroke="#0087a8" stroke-width="3.6" stroke-linecap="round"/><text x="690" y="281" font-family="${FONT}" font-size="50" font-weight="900" fill="#0087a8" text-anchor="middle">3</text>
    <rect x="60" y="330" width="108" height="76" fill="#8cc56b"/>
    <rect x="168" y="330" width="108" height="76" fill="#8cc56b"/>
    <rect x="276" y="330" width="108" height="76" fill="#8cc56b"/>
    <rect x="384" y="330" width="108" height="76" fill="#8cc56b"/>
    <rect x="492" y="330" width="108" height="76" fill="#ffffff"/>
    <line x1="168" y1="330" x2="168" y2="406" stroke="#2b2b2b" stroke-width="4"/>
    <line x1="276" y1="330" x2="276" y2="406" stroke="#2b2b2b" stroke-width="4"/>
    <line x1="384" y1="330" x2="384" y2="406" stroke="#2b2b2b" stroke-width="4"/>
    <line x1="492" y1="330" x2="492" y2="406" stroke="#2b2b2b" stroke-width="4"/>
    <rect x="60" y="330" width="540" height="76" fill="none" stroke="#2b2b2b" stroke-width="5"/>
    <text x="690" y="357" font-family="${FONT}" font-size="50" font-weight="900" fill="#2f6b12" text-anchor="middle">4</text><line x1="668.2" y1="368" x2="711.8" y2="368" stroke="#2f6b12" stroke-width="3.6" stroke-linecap="round"/><text x="690" y="411" font-family="${FONT}" font-size="50" font-weight="900" fill="#2f6b12" text-anchor="middle">5</text>
    <line x1="420" y1="160" x2="420" y2="440" stroke="#0087a8" stroke-width="4" stroke-dasharray="10 7"/>
    <line x1="492" y1="160" x2="492" y2="440" stroke="#2f6b12" stroke-width="4" stroke-dasharray="10 7"/>
    <path d="M 426 470 L 486 470" stroke="#c25e12" stroke-width="6" stroke-linecap="round"/>
    <path d="M 470 456 L 488 470 L 470 484" fill="none" stroke="#c25e12" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="456" y="520" font-family="${FONT}" font-size="32" font-weight="900" fill="#c25e12" text-anchor="middle">bigger</text>
  </svg>`,

  AREA_WIDTH: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    <rect x="0" y="0" width="840" height="560" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="838.5" height="558.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <rect x="150" y="70" width="432" height="300" fill="#e4f1da" stroke="#2b2b2b" stroke-width="5"/>
    <text x="330" y="200.8" font-family="${FONT}" font-size="60" font-weight="900" fill="#2b2b2b" text-anchor="middle">8</text><line x1="285.3" y1="214" x2="374.7" y2="214" stroke="#2b2b2b" stroke-width="4.3" stroke-linecap="round"/><text x="330" y="265.6" font-family="${FONT}" font-size="60" font-weight="900" fill="#2b2b2b" text-anchor="middle">15</text>
    <text x="408" y="238" font-family="${FONT}" font-size="44" font-weight="900" fill="#2b2b2b" text-anchor="start">m²</text>
    <text x="366" y="324" font-family="${FONT}" font-size="30" font-weight="900" fill="#5b6770" text-anchor="middle">area</text>
    <line x1="150" y1="410" x2="582" y2="410" stroke="#2b2b2b" stroke-width="3"/>
    <path d="M 166 398 L 150 410 L 166 422 M 566 398 L 582 410 L 566 422" fill="none" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="330" y="451.9" font-family="${FONT}" font-size="46" font-weight="900" fill="#2b2b2b" text-anchor="middle">4</text><line x1="310" y1="462" x2="350" y2="462" stroke="#2b2b2b" stroke-width="3.3" stroke-linecap="round"/><text x="330" y="501.6" font-family="${FONT}" font-size="46" font-weight="900" fill="#2b2b2b" text-anchor="middle">5</text>
    <text x="370" y="480" font-family="${FONT}" font-size="36" font-weight="900" fill="#2b2b2b" text-anchor="start">m</text>
    <text x="450" y="520" font-family="${FONT}" font-size="30" font-weight="900" fill="#5b6770" text-anchor="start">length</text>
    <line x1="622" y1="70" x2="622" y2="370" stroke="#2f6b12" stroke-width="3"/>
    <path d="M 610 86 L 622 70 L 634 86 M 610 354 L 622 370 L 634 354" fill="none" stroke="#2f6b12" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="684" y="203" font-family="${FONT}" font-size="50" font-weight="900" fill="#2f6b12" text-anchor="middle">2</text><line x1="662.2" y1="214" x2="705.8" y2="214" stroke="#2f6b12" stroke-width="3.6" stroke-linecap="round"/><text x="684" y="257" font-family="${FONT}" font-size="50" font-weight="900" fill="#2f6b12" text-anchor="middle">3</text>
    <text x="722" y="234" font-family="${FONT}" font-size="38" font-weight="900" fill="#2f6b12" text-anchor="start">m</text>
    <text x="700" y="300" font-family="${FONT}" font-size="30" font-weight="900" fill="#2f6b12" text-anchor="middle">width</text>
  </svg>`,

}
