// content/y7-math/U07_5/diagrams.js
// Teaching diagrams for 7.5 Making fraction calculations easier.
//
// House rules (docs/LESSON-PLAYBOOK.md §5):
//  · every diagram opens with a white plate, so it reads on a light OR dark slide;
//  · every <text> is written out literally, so svg-audit measures all of them;
//  · `split` diagrams are 840 wide.
//
// The picture language of 7.1–7.4: a BAR is one whole cut into equal parts,
// fractions are written stacked, teal is what you start with, green is the
// answer, orange marks what changes (a split, a cancel, an arrow).
//
//   PIC_SPLIT / PIC_PART / PIC_TEN   the three goals on "Today you will…"
//   FACTORS            6 = 2 × 3 (factors), so 1/6 = 1/2 × 1/3: ÷ 2, then ÷ 3
//   ANS_34 / ANS_66    the vote (1/12 × 180) — A ÷3 then ÷4, B ÷6 then ÷6
//   SPLIT_12           its answer: A 180 → 60 → 15; B 180 → 30 → 5 (÷ 36)
//   SUMS_A             whiteboards: one part (1/n × N), no words
//   SEVEN_EIGHTHS      7/8 × 480: a bar of eight 60s; 60 × 7, or 480 − 60
//   TENTHS             2/5 × 70 = 4/10 × 70: 70 ÷ 10 = 7, 7 × 4 = 28
//   SUMS_B             whiteboards: any fraction, no words
//   CANCEL             7.3's cross-cancel: 5/8 × 4/15 = 1/6
//
// Written by a generator that computes the coordinates (gen_diagrams.py, kept
// in the build session's scratchpad); edit the numbers here directly.

const FONT = "Inter, 'Segoe UI', system-ui, sans-serif"

export const DIAGRAMS = {
  PIC_SPLIT: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" class="w-full h-full">
    <rect x="0" y="0" width="480" height="300" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="478.5" height="298.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <text x="90" y="151.5" font-family="${FONT}" font-size="84" font-weight="900" fill="#5b6770" text-anchor="middle">1</text><line x1="53.5" y1="170" x2="126.5" y2="170" stroke="#5b6770" stroke-width="6" stroke-linecap="round"/><text x="90" y="242.2" font-family="${FONT}" font-size="84" font-weight="900" fill="#5b6770" text-anchor="middle">6</text>
    <line x1="150" y1="150" x2="216" y2="150" stroke="#c25e12" stroke-width="5" stroke-linecap="round"/><path d="M 204 139 L 220 150 L 204 161" fill="none" stroke="#c25e12" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="275" y="155.9" font-family="${FONT}" font-size="64" font-weight="900" fill="#c25e12" text-anchor="middle">1</text><line x1="247.2" y1="170" x2="302.8" y2="170" stroke="#c25e12" stroke-width="4.6" stroke-linecap="round"/><text x="275" y="225" font-family="${FONT}" font-size="64" font-weight="900" fill="#c25e12" text-anchor="middle">2</text>
    <text x="330" y="192" font-family="${FONT}" font-size="60" font-weight="900" fill="#c25e12" text-anchor="middle">×</text>
    <text x="385" y="155.9" font-family="${FONT}" font-size="64" font-weight="900" fill="#c25e12" text-anchor="middle">1</text><line x1="357.2" y1="170" x2="412.8" y2="170" stroke="#c25e12" stroke-width="4.6" stroke-linecap="round"/><text x="385" y="225" font-family="${FONT}" font-size="64" font-weight="900" fill="#c25e12" text-anchor="middle">3</text>
  </svg>`,

  PIC_PART: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" class="w-full h-full">
    <rect x="0" y="0" width="480" height="300" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="478.5" height="298.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <rect x="40" y="50" width="80" height="66" fill="#f6c89f"/>
    <rect x="120" y="50" width="80" height="66" fill="#ffffff"/>
    <rect x="200" y="50" width="80" height="66" fill="#ffffff"/>
    <rect x="280" y="50" width="80" height="66" fill="#ffffff"/>
    <rect x="360" y="50" width="80" height="66" fill="#ffffff"/>
    <line x1="120" y1="50" x2="120" y2="116" stroke="#2b2b2b" stroke-width="4"/>
    <line x1="200" y1="50" x2="200" y2="116" stroke="#2b2b2b" stroke-width="4"/>
    <line x1="280" y1="50" x2="280" y2="116" stroke="#2b2b2b" stroke-width="4"/>
    <line x1="360" y1="50" x2="360" y2="116" stroke="#2b2b2b" stroke-width="4"/>
    <rect x="40" y="50" width="400" height="66" fill="none" stroke="#2b2b2b" stroke-width="5"/>
    <text x="240" y="166" font-family="${FONT}" font-size="52" font-weight="900" fill="#c25e12" text-anchor="middle">× 3</text>
    <rect x="40" y="222" width="80" height="66" fill="#6cbfd4"/>
    <rect x="120" y="222" width="80" height="66" fill="#6cbfd4"/>
    <rect x="200" y="222" width="80" height="66" fill="#6cbfd4"/>
    <rect x="280" y="222" width="80" height="66" fill="#ffffff"/>
    <rect x="360" y="222" width="80" height="66" fill="#ffffff"/>
    <line x1="120" y1="222" x2="120" y2="288" stroke="#2b2b2b" stroke-width="4"/>
    <line x1="200" y1="222" x2="200" y2="288" stroke="#2b2b2b" stroke-width="4"/>
    <line x1="280" y1="222" x2="280" y2="288" stroke="#2b2b2b" stroke-width="4"/>
    <line x1="360" y1="222" x2="360" y2="288" stroke="#2b2b2b" stroke-width="4"/>
    <rect x="40" y="222" width="400" height="66" fill="none" stroke="#2b2b2b" stroke-width="5"/>
  </svg>`,

  PIC_TEN: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" class="w-full h-full">
    <rect x="0" y="0" width="480" height="300" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="478.5" height="298.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <text x="130" y="157.8" font-family="${FONT}" font-size="92" font-weight="900" fill="#5b6770" text-anchor="middle">2</text><line x1="90" y1="178" x2="170" y2="178" stroke="#5b6770" stroke-width="6.6" stroke-linecap="round"/><text x="130" y="257.1" font-family="${FONT}" font-size="92" font-weight="900" fill="#5b6770" text-anchor="middle">5</text>
    <path d="M 180 120 Q 240 24 300 120" fill="none" stroke="#c25e12" stroke-width="5" stroke-linecap="round"/><path d="M 282 108 L 300 120 L 302 98" fill="none" stroke="#c25e12" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="350" y="157.8" font-family="${FONT}" font-size="92" font-weight="900" fill="#c25e12" text-anchor="middle">4</text><line x1="281.5" y1="178" x2="418.5" y2="178" stroke="#c25e12" stroke-width="6.6" stroke-linecap="round"/><text x="350" y="257.1" font-family="${FONT}" font-size="92" font-weight="900" fill="#c25e12" text-anchor="middle">10</text>
  </svg>`,

  ANS_34: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 320" class="w-full h-full">
    <rect x="0" y="0" width="720" height="320" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="718.5" height="318.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <g transform="translate(192 76) scale(-7 7)" fill="none" stroke="#1a5fa8" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"/><path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></g>
    <text x="345" y="196" font-family="${FONT}" font-size="104" font-weight="900" fill="#1a5fa8" text-anchor="middle">÷3</text>
    <line x1="438" y1="162" x2="496" y2="162" stroke="#1a5fa8" stroke-width="6" stroke-linecap="round"/><path d="M 484 151 L 500 162 L 484 173" fill="none" stroke="#1a5fa8" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="590" y="196" font-family="${FONT}" font-size="104" font-weight="900" fill="#1a5fa8" text-anchor="middle">÷4</text>
  </svg>`,

  ANS_66: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 320" class="w-full h-full">
    <rect x="0" y="0" width="720" height="320" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="718.5" height="318.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <g transform="translate(70 76) scale(7)" fill="none" stroke="#c25e12" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"/><path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></g>
    <text x="345" y="196" font-family="${FONT}" font-size="104" font-weight="900" fill="#c25e12" text-anchor="middle">÷6</text>
    <line x1="438" y1="162" x2="496" y2="162" stroke="#c25e12" stroke-width="6" stroke-linecap="round"/><path d="M 484 151 L 500 162 L 484 173" fill="none" stroke="#c25e12" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="590" y="196" font-family="${FONT}" font-size="104" font-weight="900" fill="#c25e12" text-anchor="middle">÷6</text>
  </svg>`,

  SPLIT_12: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    <rect x="0" y="0" width="840" height="560" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="838.5" height="558.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <circle cx="54" cy="150" r="30" fill="#1a5fa8"/>
    <text x="54" y="163" font-family="${FONT}" font-size="36" font-weight="900" fill="#ffffff" text-anchor="middle">A</text>
    <text x="150" y="170" font-family="${FONT}" font-size="58" font-weight="900" fill="#2b2b2b" text-anchor="middle">180</text>
    <text x="265" y="124" font-family="${FONT}" font-size="36" font-weight="900" fill="#c25e12" text-anchor="middle">÷ 3</text>
    <line x1="212" y1="150" x2="314" y2="150" stroke="#c25e12" stroke-width="5" stroke-linecap="round"/><path d="M 302 139 L 318 150 L 302 161" fill="none" stroke="#c25e12" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="370" y="170" font-family="${FONT}" font-size="58" font-weight="900" fill="#2b2b2b" text-anchor="middle">60</text>
    <text x="485" y="124" font-family="${FONT}" font-size="36" font-weight="900" fill="#c25e12" text-anchor="middle">÷ 4</text>
    <line x1="432" y1="150" x2="534" y2="150" stroke="#c25e12" stroke-width="5" stroke-linecap="round"/><path d="M 522 139 L 538 150 L 522 161" fill="none" stroke="#c25e12" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="590" y="170" font-family="${FONT}" font-size="58" font-weight="900" fill="#2f6b12" text-anchor="middle">15</text>
    <circle cx="690" cy="150" r="26" fill="#2f6b12"/><path d="M 678 150 l 9 9 l 16 -18" stroke="#ffffff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="54" cy="320" r="30" fill="#c25e12"/>
    <text x="54" y="333" font-family="${FONT}" font-size="36" font-weight="900" fill="#ffffff" text-anchor="middle">B</text>
    <text x="150" y="340" font-family="${FONT}" font-size="58" font-weight="900" fill="#2b2b2b" text-anchor="middle">180</text>
    <text x="265" y="294" font-family="${FONT}" font-size="36" font-weight="900" fill="#c25e12" text-anchor="middle">÷ 6</text>
    <line x1="212" y1="320" x2="314" y2="320" stroke="#c25e12" stroke-width="5" stroke-linecap="round"/><path d="M 302 309 L 318 320 L 302 331" fill="none" stroke="#c25e12" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="370" y="340" font-family="${FONT}" font-size="58" font-weight="900" fill="#2b2b2b" text-anchor="middle">30</text>
    <text x="485" y="294" font-family="${FONT}" font-size="36" font-weight="900" fill="#c25e12" text-anchor="middle">÷ 6</text>
    <line x1="432" y1="320" x2="534" y2="320" stroke="#c25e12" stroke-width="5" stroke-linecap="round"/><path d="M 522 309 L 538 320 L 522 331" fill="none" stroke="#c25e12" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="590" y="340" font-family="${FONT}" font-size="58" font-weight="900" fill="#c8102e" text-anchor="middle">5</text>
    <circle cx="690" cy="320" r="26" fill="#c8102e"/><path d="M 680 310 l 20 20 M 700 310 l -20 20" stroke="#ffffff" stroke-width="6" fill="none" stroke-linecap="round"/>
    <line x1="40" y1="410" x2="800" y2="410" stroke="#e2e8f0" stroke-width="3"/>
    <text x="230" y="490" font-family="${FONT}" font-size="50" font-weight="900" fill="#2f6b12" text-anchor="middle">3 × 4 = 12</text>
    <text x="620" y="490" font-family="${FONT}" font-size="50" font-weight="900" fill="#c8102e" text-anchor="middle">6 × 6 = 36</text>
  </svg>`,

  SUMS_A: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    <rect x="0" y="0" width="840" height="560" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="838.5" height="558.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <text x="80" y="110" font-family="${FONT}" font-size="46" font-weight="900" fill="#c25e12" text-anchor="middle">a</text>
    <text x="230" y="80.6" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">1</text><line x1="207.4" y1="92" x2="252.6" y2="92" stroke="#2b2b2b" stroke-width="3.7" stroke-linecap="round"/><text x="230" y="136.7" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">4</text>
    <text x="320" y="114" font-family="${FONT}" font-size="62" font-weight="900" fill="#2b2b2b" text-anchor="middle">×</text>
    <text x="370" y="122" font-family="${FONT}" font-size="84" font-weight="900" fill="#2b2b2b" text-anchor="start">132</text>
    <text x="80" y="238" font-family="${FONT}" font-size="46" font-weight="900" fill="#c25e12" text-anchor="middle">b</text>
    <text x="230" y="208.6" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">1</text><line x1="207.4" y1="220" x2="252.6" y2="220" stroke="#2b2b2b" stroke-width="3.7" stroke-linecap="round"/><text x="230" y="264.7" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">6</text>
    <text x="320" y="242" font-family="${FONT}" font-size="62" font-weight="900" fill="#2b2b2b" text-anchor="middle">×</text>
    <text x="370" y="250" font-family="${FONT}" font-size="84" font-weight="900" fill="#2b2b2b" text-anchor="start">144</text>
    <text x="80" y="366" font-family="${FONT}" font-size="46" font-weight="900" fill="#c25e12" text-anchor="middle">c</text>
    <text x="230" y="336.6" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">1</text><line x1="191.3" y1="348" x2="268.7" y2="348" stroke="#2b2b2b" stroke-width="3.7" stroke-linecap="round"/><text x="230" y="392.7" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">15</text>
    <text x="320" y="370" font-family="${FONT}" font-size="62" font-weight="900" fill="#2b2b2b" text-anchor="middle">×</text>
    <text x="370" y="378" font-family="${FONT}" font-size="84" font-weight="900" fill="#2b2b2b" text-anchor="start">240</text>
    <text x="80" y="494" font-family="${FONT}" font-size="46" font-weight="900" fill="#c25e12" text-anchor="middle">d</text>
    <text x="230" y="464.6" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">1</text><line x1="207.4" y1="476" x2="252.6" y2="476" stroke="#2b2b2b" stroke-width="3.7" stroke-linecap="round"/><text x="230" y="520.7" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">8</text>
    <text x="320" y="498" font-family="${FONT}" font-size="62" font-weight="900" fill="#2b2b2b" text-anchor="middle">×</text>
    <text x="370" y="506" font-family="${FONT}" font-size="84" font-weight="900" fill="#2b2b2b" text-anchor="start">480</text>
  </svg>`,

  SUMS_B: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    <rect x="0" y="0" width="840" height="560" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="838.5" height="558.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <text x="80" y="110" font-family="${FONT}" font-size="46" font-weight="900" fill="#c25e12" text-anchor="middle">a</text>
    <text x="230" y="80.6" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">3</text><line x1="207.4" y1="92" x2="252.6" y2="92" stroke="#2b2b2b" stroke-width="3.7" stroke-linecap="round"/><text x="230" y="136.7" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">5</text>
    <text x="320" y="114" font-family="${FONT}" font-size="62" font-weight="900" fill="#2b2b2b" text-anchor="middle">×</text>
    <text x="370" y="122" font-family="${FONT}" font-size="84" font-weight="900" fill="#2b2b2b" text-anchor="start">120</text>
    <text x="80" y="238" font-family="${FONT}" font-size="46" font-weight="900" fill="#c25e12" text-anchor="middle">b</text>
    <text x="230" y="208.6" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">7</text><line x1="191.3" y1="220" x2="268.7" y2="220" stroke="#2b2b2b" stroke-width="3.7" stroke-linecap="round"/><text x="230" y="264.7" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">20</text>
    <text x="320" y="242" font-family="${FONT}" font-size="62" font-weight="900" fill="#2b2b2b" text-anchor="middle">×</text>
    <text x="370" y="250" font-family="${FONT}" font-size="84" font-weight="900" fill="#2b2b2b" text-anchor="start">400</text>
    <text x="80" y="366" font-family="${FONT}" font-size="46" font-weight="900" fill="#c25e12" text-anchor="middle">c</text>
    <text x="230" y="336.6" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">9</text><line x1="191.3" y1="348" x2="268.7" y2="348" stroke="#2b2b2b" stroke-width="3.7" stroke-linecap="round"/><text x="230" y="392.7" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">10</text>
    <text x="320" y="370" font-family="${FONT}" font-size="62" font-weight="900" fill="#2b2b2b" text-anchor="middle">×</text>
    <text x="370" y="378" font-family="${FONT}" font-size="84" font-weight="900" fill="#2b2b2b" text-anchor="start">350</text>
    <text x="80" y="494" font-family="${FONT}" font-size="46" font-weight="900" fill="#c25e12" text-anchor="middle">d</text>
    <text x="230" y="464.6" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">11</text><line x1="191.3" y1="476" x2="268.7" y2="476" stroke="#2b2b2b" stroke-width="3.7" stroke-linecap="round"/><text x="230" y="520.7" font-family="${FONT}" font-size="52" font-weight="900" fill="#2b2b2b" text-anchor="middle">12</text>
    <text x="320" y="498" font-family="${FONT}" font-size="62" font-weight="900" fill="#2b2b2b" text-anchor="middle">×</text>
    <text x="370" y="506" font-family="${FONT}" font-size="84" font-weight="900" fill="#2b2b2b" text-anchor="start">240</text>
  </svg>`,

  FACTORS: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    <rect x="0" y="0" width="840" height="560" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="838.5" height="558.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <text x="230" y="160" font-family="${FONT}" font-size="110" font-weight="900" fill="#2b2b2b" text-anchor="middle">6</text>
    <text x="330" y="160" font-family="${FONT}" font-size="110" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <text x="430" y="160" font-family="${FONT}" font-size="110" font-weight="900" fill="#c25e12" text-anchor="middle">2</text>
    <text x="520" y="160" font-family="${FONT}" font-size="110" font-weight="900" fill="#2b2b2b" text-anchor="middle">×</text>
    <text x="610" y="160" font-family="${FONT}" font-size="110" font-weight="900" fill="#c25e12" text-anchor="middle">3</text>
    <line x1="440" y1="186" x2="488" y2="228" stroke="#c25e12" stroke-width="3"/><circle cx="440" cy="186" r="6" fill="#c25e12"/>
    <line x1="600" y1="186" x2="552" y2="228" stroke="#c25e12" stroke-width="3"/><circle cx="600" cy="186" r="6" fill="#c25e12"/>
    <text x="520" y="262" font-family="${FONT}" font-size="36" font-weight="900" fill="#c25e12" text-anchor="middle">factors</text>
    <line x1="60" y1="296" x2="780" y2="296" stroke="#e2e8f0" stroke-width="3"/>
    <text x="230" y="384.6" font-family="${FONT}" font-size="70" font-weight="900" fill="#2b2b2b" text-anchor="middle">1</text><line x1="199.6" y1="400" x2="260.4" y2="400" stroke="#2b2b2b" stroke-width="5" stroke-linecap="round"/><text x="230" y="460.2" font-family="${FONT}" font-size="70" font-weight="900" fill="#2b2b2b" text-anchor="middle">6</text>
    <text x="330" y="424" font-family="${FONT}" font-size="70" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <text x="430" y="384.6" font-family="${FONT}" font-size="70" font-weight="900" fill="#0087a8" text-anchor="middle">1</text><line x1="399.6" y1="400" x2="460.4" y2="400" stroke="#0087a8" stroke-width="5" stroke-linecap="round"/><text x="430" y="460.2" font-family="${FONT}" font-size="70" font-weight="900" fill="#0087a8" text-anchor="middle">2</text>
    <text x="520" y="424" font-family="${FONT}" font-size="70" font-weight="900" fill="#2b2b2b" text-anchor="middle">×</text>
    <text x="610" y="384.6" font-family="${FONT}" font-size="70" font-weight="900" fill="#2f6b12" text-anchor="middle">1</text><line x1="579.5" y1="400" x2="640.5" y2="400" stroke="#2f6b12" stroke-width="5" stroke-linecap="round"/><text x="610" y="460.2" font-family="${FONT}" font-size="70" font-weight="900" fill="#2f6b12" text-anchor="middle">3</text>
    <text x="430" y="538" font-family="${FONT}" font-size="44" font-weight="900" fill="#0087a8" text-anchor="middle">÷ 2</text>
    <text x="610" y="538" font-family="${FONT}" font-size="44" font-weight="900" fill="#2f6b12" text-anchor="middle">÷ 3</text>
  </svg>`,

  SEVEN_EIGHTHS: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    <rect x="0" y="0" width="840" height="560" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="838.5" height="558.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <path d="M 60 104 L 60 88 L 780 88 L 780 104" fill="none" stroke="#2b2b2b" stroke-width="4" stroke-linejoin="round"/>
    <text x="420" y="62" font-family="${FONT}" font-size="44" font-weight="900" fill="#2b2b2b" text-anchor="middle">480</text>
    <rect x="60" y="112" width="90" height="88" fill="#6cbfd4"/>
    <rect x="150" y="112" width="90" height="88" fill="#6cbfd4"/>
    <rect x="240" y="112" width="90" height="88" fill="#6cbfd4"/>
    <rect x="330" y="112" width="90" height="88" fill="#6cbfd4"/>
    <rect x="420" y="112" width="90" height="88" fill="#6cbfd4"/>
    <rect x="510" y="112" width="90" height="88" fill="#6cbfd4"/>
    <rect x="600" y="112" width="90" height="88" fill="#6cbfd4"/>
    <rect x="690" y="112" width="90" height="88" fill="#f6c89f"/>
    <line x1="150" y1="112" x2="150" y2="200" stroke="#2b2b2b" stroke-width="4"/>
    <line x1="240" y1="112" x2="240" y2="200" stroke="#2b2b2b" stroke-width="4"/>
    <line x1="330" y1="112" x2="330" y2="200" stroke="#2b2b2b" stroke-width="4"/>
    <line x1="420" y1="112" x2="420" y2="200" stroke="#2b2b2b" stroke-width="4"/>
    <line x1="510" y1="112" x2="510" y2="200" stroke="#2b2b2b" stroke-width="4"/>
    <line x1="600" y1="112" x2="600" y2="200" stroke="#2b2b2b" stroke-width="4"/>
    <line x1="690" y1="112" x2="690" y2="200" stroke="#2b2b2b" stroke-width="4"/>
    <rect x="60" y="112" width="720" height="88" fill="none" stroke="#2b2b2b" stroke-width="5"/>
    <text x="105" y="167.5" font-family="${FONT}" font-size="32" font-weight="900" fill="#2b2b2b" text-anchor="middle">60</text>
    <text x="195" y="167.5" font-family="${FONT}" font-size="32" font-weight="900" fill="#2b2b2b" text-anchor="middle">60</text>
    <text x="285" y="167.5" font-family="${FONT}" font-size="32" font-weight="900" fill="#2b2b2b" text-anchor="middle">60</text>
    <text x="375" y="167.5" font-family="${FONT}" font-size="32" font-weight="900" fill="#2b2b2b" text-anchor="middle">60</text>
    <text x="465" y="167.5" font-family="${FONT}" font-size="32" font-weight="900" fill="#2b2b2b" text-anchor="middle">60</text>
    <text x="555" y="167.5" font-family="${FONT}" font-size="32" font-weight="900" fill="#2b2b2b" text-anchor="middle">60</text>
    <text x="645" y="167.5" font-family="${FONT}" font-size="32" font-weight="900" fill="#2b2b2b" text-anchor="middle">60</text>
    <text x="735" y="167.5" font-family="${FONT}" font-size="32" font-weight="900" fill="#2b2b2b" text-anchor="middle">60</text>
    <text x="375" y="247.2" font-family="${FONT}" font-size="40" font-weight="900" fill="#0087a8" text-anchor="middle">7</text><line x1="357.6" y1="256" x2="392.4" y2="256" stroke="#0087a8" stroke-width="3" stroke-linecap="round"/><text x="375" y="290.4" font-family="${FONT}" font-size="40" font-weight="900" fill="#0087a8" text-anchor="middle">8</text>
    <text x="735" y="247.2" font-family="${FONT}" font-size="40" font-weight="900" fill="#c25e12" text-anchor="middle">1</text><line x1="717.6" y1="256" x2="752.4" y2="256" stroke="#c25e12" stroke-width="3" stroke-linecap="round"/><text x="735" y="290.4" font-family="${FONT}" font-size="40" font-weight="900" fill="#c25e12" text-anchor="middle">8</text>
    <line x1="60" y1="330" x2="780" y2="330" stroke="#e2e8f0" stroke-width="3"/>
    <text x="420" y="412" font-family="${FONT}" font-size="56" font-weight="900" fill="#2b2b2b" text-anchor="middle">60 × 7 = 420</text>
    <text x="420" y="510" font-family="${FONT}" font-size="56" font-weight="900" fill="#2b2b2b" text-anchor="middle">480 − 60 = 420</text>
  </svg>`,

  TENTHS: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    <rect x="0" y="0" width="840" height="560" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="838.5" height="558.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <text x="110" y="154.6" font-family="${FONT}" font-size="70" font-weight="900" fill="#2b2b2b" text-anchor="middle">2</text><line x1="79.5" y1="170" x2="140.4" y2="170" stroke="#2b2b2b" stroke-width="5" stroke-linecap="round"/><text x="110" y="230.2" font-family="${FONT}" font-size="70" font-weight="900" fill="#2b2b2b" text-anchor="middle">5</text>
    <text x="190" y="194" font-family="${FONT}" font-size="66" font-weight="900" fill="#2b2b2b" text-anchor="middle">×</text>
    <text x="270" y="200" font-family="${FONT}" font-size="80" font-weight="900" fill="#2b2b2b" text-anchor="middle">70</text>
    <text x="370" y="194" font-family="${FONT}" font-size="66" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <text x="470" y="154.6" font-family="${FONT}" font-size="70" font-weight="900" fill="#c25e12" text-anchor="middle">4</text><line x1="417.9" y1="170" x2="522.1" y2="170" stroke="#c25e12" stroke-width="5" stroke-linecap="round"/><text x="470" y="230.2" font-family="${FONT}" font-size="70" font-weight="900" fill="#c25e12" text-anchor="middle">10</text>
    <text x="560" y="194" font-family="${FONT}" font-size="66" font-weight="900" fill="#c25e12" text-anchor="middle">×</text>
    <text x="645" y="200" font-family="${FONT}" font-size="80" font-weight="900" fill="#c25e12" text-anchor="middle">70</text>
    <path d="M 124 100 Q 290 30 456 100" fill="none" stroke="#c25e12" stroke-width="5" stroke-linecap="round"/><path d="M 438 88 L 456 100 L 458 78" fill="none" stroke="#c25e12" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="290" y="50" font-family="${FONT}" font-size="36" font-weight="900" fill="#c25e12" text-anchor="middle">× 2</text>
    <path d="M 124 250 Q 290 312 456 250" fill="none" stroke="#c25e12" stroke-width="5" stroke-linecap="round"/><path d="M 438 262 L 456 250 L 458 272" fill="none" stroke="#c25e12" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="290" y="336" font-family="${FONT}" font-size="36" font-weight="900" fill="#c25e12" text-anchor="middle">× 2</text>
    <line x1="60" y1="366" x2="780" y2="366" stroke="#e2e8f0" stroke-width="3"/>
    <text x="420" y="444" font-family="${FONT}" font-size="56" font-weight="900" fill="#2b2b2b" text-anchor="middle">70 ÷ 10 = 7</text>
    <text x="420" y="530" font-family="${FONT}" font-size="56" font-weight="900" fill="#2f6b12" text-anchor="middle">7 × 4 = 28</text>
  </svg>`,

  CANCEL: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    <rect x="0" y="0" width="840" height="560" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="838.5" height="558.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <text x="160" y="200.2" font-family="${FONT}" font-size="90" font-weight="900" fill="#2b2b2b" text-anchor="middle">5</text><line x1="120.8" y1="220" x2="199.2" y2="220" stroke="#2b2b2b" stroke-width="6.4" stroke-linecap="round"/><text x="160" y="297.4" font-family="${FONT}" font-size="90" font-weight="900" fill="#2b2b2b" text-anchor="middle">8</text>
    <text x="290" y="248" font-family="${FONT}" font-size="84" font-weight="900" fill="#2b2b2b" text-anchor="middle">×</text>
    <text x="430" y="200.2" font-family="${FONT}" font-size="90" font-weight="900" fill="#2b2b2b" text-anchor="middle">4</text><line x1="362.9" y1="220" x2="497.1" y2="220" stroke="#2b2b2b" stroke-width="6.4" stroke-linecap="round"/><text x="430" y="297.4" font-family="${FONT}" font-size="90" font-weight="900" fill="#2b2b2b" text-anchor="middle">15</text>
    <text x="580" y="248" font-family="${FONT}" font-size="84" font-weight="900" fill="#2b2b2b" text-anchor="middle">=</text>
    <text x="700" y="200.2" font-family="${FONT}" font-size="90" font-weight="900" fill="#2f6b12" text-anchor="middle">1</text><line x1="660.9" y1="220" x2="739.1" y2="220" stroke="#2f6b12" stroke-width="6.4" stroke-linecap="round"/><text x="700" y="297.4" font-family="${FONT}" font-size="90" font-weight="900" fill="#2f6b12" text-anchor="middle">6</text>
    <line x1="126" y1="193.3" x2="194" y2="142.3" stroke="#c25e12" stroke-width="6" stroke-linecap="round"/>
    <text x="222" y="145.8" font-family="${FONT}" font-size="46" font-weight="900" fill="#c25e12" text-anchor="middle">1</text>
    <line x1="126" y1="290.5" x2="194" y2="239.5" stroke="#c25e12" stroke-width="6" stroke-linecap="round"/>
    <text x="222" y="317" font-family="${FONT}" font-size="46" font-weight="900" fill="#c25e12" text-anchor="middle">2</text>
    <line x1="396" y1="193.3" x2="464" y2="142.3" stroke="#c25e12" stroke-width="6" stroke-linecap="round"/>
    <text x="492" y="145.8" font-family="${FONT}" font-size="46" font-weight="900" fill="#c25e12" text-anchor="middle">1</text>
    <line x1="368" y1="311.5" x2="492" y2="218.5" stroke="#c25e12" stroke-width="6" stroke-linecap="round"/>
    <text x="522" y="317" font-family="${FONT}" font-size="46" font-weight="900" fill="#c25e12" text-anchor="middle">3</text>
    <line x1="60" y1="392" x2="780" y2="392" stroke="#e2e8f0" stroke-width="3"/>
    <text x="420" y="460" font-family="${FONT}" font-size="40" font-weight="900" fill="#c25e12" text-anchor="middle">5 and 15: ÷ 5</text>
    <text x="420" y="524" font-family="${FONT}" font-size="40" font-weight="900" fill="#c25e12" text-anchor="middle">4 and 8: ÷ 4</text>
  </svg>`,
}
