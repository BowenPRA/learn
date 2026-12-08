// content/y7-math/U08_2/diagrams.js
// Teaching diagrams for 8.2 Circles and polygons.
//
// House rules (docs/LESSON-PLAYBOOK.md §5): every diagram opens with a white
// plate; every <text> is written out literally, so svg-audit measures it;
// `split` diagrams are 840 x 560, vote cards 720 x 320. Colours as in the
// widgets: a chord is orange, a tangent purple, a shape light teal; labels are
// orange (a tangent's label purple, to match its line).
//
//   PIC_CIRCLE / PIC_SIDES / PIC_REGULAR   the three goals on "Today you will…"
//   PARTS        a circle with a to d: centre, radius, diameter, circumference
//   KEY_CT       a chord and a tangent
//   VOTE_A / B   a radius and a line through its end: A cuts the circle again,
//                B is at right angles (the tangent)
//   TANGENT_90   three tangents, each at 90° to its radius
//   MISTAKE      Mr Bowen's diagram: "diameter" misses the centre, "tangent"
//                cuts the circle twice; "chord" is right
//   DRAW         the Draw This: a circle with its six labels
//   NAMES        regular polygons with 5, 6, 7, 8, 9, 10 and 12 sides
//   HEX_A / B    the vote: a hexagon that is not regular / a regular heptagon
//   HEXAGONS     a hexagon beside a regular hexagon
//   SKETCH       a quick sketch of an octagon and the Workbook's sentence frame
//   OCT_CLAIM    Mr Bowen: a regular octagon of 4 cm sides, "perimeter 28 cm"
//   TABLE        Mr Bowen's "round" table: a dodecagon of twelve 50 cm planks
//
// Written by a generator in the build session's scratchpad (gen.py); edit the
// numbers here directly.
import { mrBowenSvg } from '../../../src/lib/mrBowen.js'

const FONT = "Inter, 'Segoe UI', system-ui, sans-serif"

export const DIAGRAMS = {
  PIC_CIRCLE: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" class="w-full h-full">
    <rect x="0" y="0" width="480" height="300" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="478.5" height="298.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <circle cx="240.0" cy="150.0" r="108" fill="#dff1f6" stroke="#2b2b2b" stroke-width="5"/>
    <line x1="278.0" y1="16.0" x2="378.9" y2="160.1" stroke="#5c2483" stroke-width="7" stroke-linecap="round"/>
    <line x1="203.1" y1="251.5" x2="138.5" y2="113.1" stroke="#c25e12" stroke-width="9" stroke-linecap="round"/>
    <circle cx="328.5" cy="88.1" r="9" fill="#5c2483" stroke="#ffffff" stroke-width="3"/>
    <circle cx="203.1" cy="251.5" r="8" fill="#c25e12" stroke="#ffffff" stroke-width="3"/>
    <circle cx="138.5" cy="113.1" r="8" fill="#c25e12" stroke="#ffffff" stroke-width="3"/>
  </svg>`,

  PIC_SIDES: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" class="w-full h-full">
    <rect x="0" y="0" width="480" height="300" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="478.5" height="298.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <polygon points="170.6,253.5 127.8,121.5 240.0,40.0 352.2,121.5 309.4,253.5" fill="#bfe3ee" stroke="#2b2b2b" stroke-width="5" stroke-linejoin="round"/>
    <text x="120.7" y="207.8" font-family="${FONT}" font-size="30" font-weight="900" fill="#5b6770" text-anchor="middle">1</text>
    <text x="166.3" y="67.5" font-family="${FONT}" font-size="30" font-weight="900" fill="#5b6770" text-anchor="middle">2</text>
    <text x="313.7" y="67.5" font-family="${FONT}" font-size="30" font-weight="900" fill="#5b6770" text-anchor="middle">3</text>
    <text x="359.3" y="207.8" font-family="${FONT}" font-size="30" font-weight="900" fill="#5b6770" text-anchor="middle">4</text>
    <text x="240.0" y="294.5" font-family="${FONT}" font-size="30" font-weight="900" fill="#5b6770" text-anchor="middle">5</text>
  </svg>`,

  PIC_REGULAR: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" class="w-full h-full">
    <rect x="0" y="0" width="480" height="300" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="478.5" height="298.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <polygon points="184.0,247.0 128.0,150.0 184.0,53.0 296.0,53.0 352.0,150.0 296.0,247.0" fill="#bfe3ee" stroke="#2b2b2b" stroke-width="5" stroke-linejoin="round"/>
    <line x1="172.0" y1="267.8" x2="308.0" y2="32.2" stroke="#c25e12" stroke-width="4" stroke-linecap="round" stroke-dasharray="12 8"/>
    <line x1="122.2" y1="218.0" x2="357.8" y2="82.0" stroke="#c25e12" stroke-width="4" stroke-linecap="round" stroke-dasharray="12 8"/>
    <line x1="104.0" y1="150.0" x2="376.0" y2="150.0" stroke="#c25e12" stroke-width="4" stroke-linecap="round" stroke-dasharray="12 8"/>
    <line x1="122.2" y1="82.0" x2="357.8" y2="218.0" stroke="#c25e12" stroke-width="4" stroke-linecap="round" stroke-dasharray="12 8"/>
    <line x1="172.0" y1="32.2" x2="308.0" y2="267.8" stroke="#c25e12" stroke-width="4" stroke-linecap="round" stroke-dasharray="12 8"/>
    <line x1="240.0" y1="14.0" x2="240.0" y2="286.0" stroke="#c25e12" stroke-width="4" stroke-linecap="round" stroke-dasharray="12 8"/>
  </svg>`,

  PARTS: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    <rect x="0" y="0" width="840" height="560" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="838.5" height="558.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <circle cx="330.0" cy="282.0" r="205" fill="#dff1f6" stroke="#2b2b2b" stroke-width="5"/>
    <line x1="132.0" y1="228.9" x2="528.0" y2="335.1" stroke="#2b2b2b" stroke-width="5" stroke-linecap="round"/>
    <line x1="330.0" y1="282.0" x2="212.4" y2="114.1" stroke="#2b2b2b" stroke-width="5" stroke-linecap="round"/>
    <circle cx="330.0" cy="282.0" r="9" fill="#2b2b2b"/>
    <line x1="640.0" y1="160.0" x2="336.0" y2="278.0" stroke="#c25e12" stroke-width="3" stroke-linecap="round"/><circle cx="336.0" cy="278.0" r="6" fill="#c25e12"/>
    <text x="660.0" y="174.0" font-family="${FONT}" font-size="52" font-weight="900" fill="#c25e12" text-anchor="start">a</text>
    <line x1="70.0" y1="92.0" x2="271.2" y2="198.0" stroke="#c25e12" stroke-width="3" stroke-linecap="round"/><circle cx="271.2" cy="198.0" r="6" fill="#c25e12"/>
    <text x="46.0" y="98.0" font-family="${FONT}" font-size="52" font-weight="900" fill="#c25e12" text-anchor="middle">b</text>
    <line x1="640.0" y1="300.0" x2="452.8" y2="314.9" stroke="#c25e12" stroke-width="3" stroke-linecap="round"/><circle cx="452.8" cy="314.9" r="6" fill="#c25e12"/>
    <text x="660.0" y="316.0" font-family="${FONT}" font-size="52" font-weight="900" fill="#c25e12" text-anchor="start">c</text>
    <line x1="640.0" y1="470.0" x2="456.2" y2="443.5" stroke="#c25e12" stroke-width="3" stroke-linecap="round"/><circle cx="456.2" cy="443.5" r="6" fill="#c25e12"/>
    <text x="660.0" y="486.0" font-family="${FONT}" font-size="52" font-weight="900" fill="#c25e12" text-anchor="start">d</text>
  </svg>`,

  KEY_CT: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    <rect x="0" y="0" width="840" height="560" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="838.5" height="558.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <circle cx="360.0" cy="290.0" r="200" fill="#dff1f6" stroke="#2b2b2b" stroke-width="5"/>
    <circle cx="360.0" cy="290.0" r="7" fill="#2b2b2b"/>
    <line x1="245.3" y1="453.8" x2="178.7" y2="205.5" stroke="#c25e12" stroke-width="10" stroke-linecap="round"/>
    <circle cx="245.3" cy="453.8" r="10" fill="#c25e12" stroke="#ffffff" stroke-width="3"/>
    <circle cx="178.7" cy="205.5" r="10" fill="#c25e12" stroke="#ffffff" stroke-width="3"/>
    <line x1="479.5" y1="33.7" x2="616.3" y2="409.5" stroke="#5c2483" stroke-width="7" stroke-linecap="round"/>
    <circle cx="547.9" cy="221.6" r="11" fill="#5c2483" stroke="#ffffff" stroke-width="3"/>
    <line x1="86.0" y1="486.0" x2="208.0" y2="333.7" stroke="#c25e12" stroke-width="3" stroke-linecap="round"/><circle cx="208.0" cy="333.7" r="6" fill="#c25e12"/>
    <text x="24.0" y="530.0" font-family="${FONT}" font-size="42" font-weight="900" fill="#c25e12" text-anchor="start">chord</text>
    <line x1="640.0" y1="98.0" x2="509.5" y2="99.4" stroke="#c25e12" stroke-width="3" stroke-linecap="round"/><circle cx="509.5" cy="99.4" r="6" fill="#c25e12"/>
    <text x="650.0" y="110.0" font-family="${FONT}" font-size="42" font-weight="900" fill="#5c2483" text-anchor="start">tangent</text>
  </svg>`,

  VOTE_A: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 320" class="w-full h-full">
    <rect x="0" y="0" width="720" height="320" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="718.5" height="318.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <circle cx="290.0" cy="172.0" r="122" fill="#dff1f6" stroke="#2b2b2b" stroke-width="5"/>
    <line x1="290.0" y1="172.0" x2="412.0" y2="172.0" stroke="#2b2b2b" stroke-width="5" stroke-linecap="round"/>
    <circle cx="290.0" cy="172.0" r="8" fill="#2b2b2b"/>
    <line x1="337.0" y1="42.1" x2="482.0" y2="293.2" stroke="#1a5fa8" stroke-width="7" stroke-linecap="round"/>
    <circle cx="412.0" cy="172.0" r="10" fill="#1a5fa8" stroke="#ffffff" stroke-width="3"/>
  </svg>`,

  VOTE_B: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 320" class="w-full h-full">
    <rect x="0" y="0" width="720" height="320" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="718.5" height="318.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <circle cx="290.0" cy="172.0" r="122" fill="#dff1f6" stroke="#2b2b2b" stroke-width="5"/>
    <line x1="290.0" y1="172.0" x2="412.0" y2="172.0" stroke="#2b2b2b" stroke-width="5" stroke-linecap="round"/>
    <circle cx="290.0" cy="172.0" r="8" fill="#2b2b2b"/>
    <line x1="412.0" y1="22.0" x2="412.0" y2="312.0" stroke="#1a5fa8" stroke-width="7" stroke-linecap="round"/>
    <circle cx="412.0" cy="172.0" r="10" fill="#1a5fa8" stroke="#ffffff" stroke-width="3"/>
  </svg>`,

  TANGENT_90: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    <rect x="0" y="0" width="840" height="560" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="838.5" height="558.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <circle cx="320.0" cy="290.0" r="175" fill="#dff1f6" stroke="#2b2b2b" stroke-width="5"/>
    <circle cx="320.0" cy="290.0" r="9" fill="#2b2b2b"/>
    <line x1="320.0" y1="290.0" x2="274.7" y2="121.0" stroke="#2b2b2b" stroke-width="5" stroke-linecap="round"/>
    <line x1="129.8" y1="159.8" x2="419.6" y2="82.1" stroke="#5c2483" stroke-width="7" stroke-linecap="round"/>
    <path d="M 280.9 144.1 L 304.1 137.9 L 297.9 114.8" fill="none" stroke="#c25e12" stroke-width="3"/>
    <circle cx="274.7" cy="121.0" r="9" fill="#5c2483" stroke="#ffffff" stroke-width="3"/>
    <line x1="320.0" y1="290.0" x2="489.0" y2="335.3" stroke="#2b2b2b" stroke-width="5" stroke-linecap="round"/>
    <line x1="527.9" y1="190.4" x2="450.2" y2="480.2" stroke="#5c2483" stroke-width="7" stroke-linecap="round"/>
    <path d="M 465.9 329.1 L 459.6 352.3 L 482.8 358.5" fill="none" stroke="#c25e12" stroke-width="3"/>
    <circle cx="489.0" cy="335.3" r="9" fill="#5c2483" stroke="#ffffff" stroke-width="3"/>
    <line x1="320.0" y1="290.0" x2="185.9" y2="402.5" stroke="#2b2b2b" stroke-width="5" stroke-linecap="round"/>
    <line x1="282.4" y1="517.4" x2="89.5" y2="287.6" stroke="#5c2483" stroke-width="7" stroke-linecap="round"/>
    <path d="M 204.3 387.1 L 188.9 368.7 L 170.5 384.1" fill="none" stroke="#c25e12" stroke-width="3"/>
    <circle cx="185.9" cy="402.5" r="9" fill="#5c2483" stroke="#ffffff" stroke-width="3"/>
    <line x1="640.0" y1="132.0" x2="303.4" y2="205.5" stroke="#c25e12" stroke-width="3" stroke-linecap="round"/><circle cx="303.4" cy="205.5" r="6" fill="#c25e12"/>
    <text x="650.0" y="144.0" font-family="${FONT}" font-size="40" font-weight="900" fill="#2b2b2b" text-anchor="start">radius</text>
    <line x1="640.0" y1="290.0" x2="507.2" y2="267.7" stroke="#c25e12" stroke-width="3" stroke-linecap="round"/><circle cx="507.2" cy="267.7" r="6" fill="#c25e12"/>
    <text x="650.0" y="302.0" font-family="${FONT}" font-size="40" font-weight="900" fill="#5c2483" text-anchor="start">tangent</text>
    <line x1="640.0" y1="452.0" x2="459.6" y2="352.3" stroke="#c25e12" stroke-width="3" stroke-linecap="round"/><circle cx="459.6" cy="352.3" r="6" fill="#c25e12"/>
    <text x="650.0" y="466.0" font-family="${FONT}" font-size="44" font-weight="900" fill="#c25e12" text-anchor="start">90°</text>
  </svg>`,

  MISTAKE: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    <rect x="0" y="0" width="840" height="560" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="838.5" height="558.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <rect x="20" y="24" width="580" height="512" rx="16" fill="#f7fafc" stroke="#cfd8dc" stroke-width="3"/>
    <circle cx="285.0" cy="300.0" r="165" fill="#ffffff" stroke="#2b2b2b" stroke-width="4"/>
    <circle cx="285.0" cy="300.0" r="7" fill="#2b2b2b"/>
    <line x1="130.0" y1="243.6" x2="250.7" y2="138.6" stroke="#2b2b2b" stroke-width="5" stroke-linecap="round"/>
    <line x1="128.1" y1="351.0" x2="448.4" y2="323.0" stroke="#2b2b2b" stroke-width="5" stroke-linecap="round"/>
    <line x1="389.3" y1="107.6" x2="421.1" y2="471.3" stroke="#2b2b2b" stroke-width="5" stroke-linecap="round"/>
    <line x1="112.0" y1="88.0" x2="190.3" y2="191.1" stroke="#5b6770" stroke-width="3" stroke-linecap="round"/><circle cx="190.3" cy="191.1" r="6" fill="#5b6770"/>
    <text x="44.0" y="80.0" font-family="${FONT}" font-size="34" font-weight="900" fill="#2b2b2b" text-anchor="start">chord</text>
    <line x1="122.0" y1="500.0" x2="240.2" y2="341.2" stroke="#5b6770" stroke-width="3" stroke-linecap="round"/><circle cx="240.2" cy="341.2" r="6" fill="#5b6770"/>
    <text x="44.0" y="520.0" font-family="${FONT}" font-size="34" font-weight="900" fill="#2b2b2b" text-anchor="start">diameter</text>
    <line x1="470.0" y1="96.0" x2="391.4" y2="132.1" stroke="#5b6770" stroke-width="3" stroke-linecap="round"/><circle cx="391.4" cy="132.1" r="6" fill="#5b6770"/>
    <text x="436.0" y="80.0" font-family="${FONT}" font-size="34" font-weight="900" fill="#2b2b2b" text-anchor="start">tangent</text>
    ${mrBowenSvg({ x: 724, y: 258, scale: 1.0, handLeft: [-74, 60] })}
  </svg>`,

  DRAW: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    <rect x="0" y="0" width="840" height="560" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="838.5" height="558.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <circle cx="300.0" cy="288.0" r="190" fill="#ffffff" stroke="#2b2b2b" stroke-width="5"/>
    <line x1="121.5" y1="353.0" x2="478.5" y2="223.0" stroke="#2b2b2b" stroke-width="5" stroke-linecap="round"/>
    <line x1="300.0" y1="288.0" x2="300.0" y2="98.0" stroke="#2b2b2b" stroke-width="5" stroke-linecap="round"/>
    <line x1="130.0" y1="98.0" x2="470.0" y2="98.0" stroke="#5c2483" stroke-width="6" stroke-linecap="round"/>
    <path d="M 300.0 120.0 L 322.0 120.0 L 322.0 98.0" fill="none" stroke="#2b2b2b" stroke-width="3"/>
    <line x1="480.7" y1="346.7" x2="371.2" y2="464.2" stroke="#c25e12" stroke-width="6" stroke-linecap="round"/>
    <circle cx="300.0" cy="288.0" r="9" fill="#2b2b2b"/>
    <line x1="560.0" y1="74.0" x2="450.0" y2="98.0" stroke="#c25e12" stroke-width="3" stroke-linecap="round"/><circle cx="450.0" cy="98.0" r="6" fill="#c25e12"/>
    <text x="570.0" y="84.0" font-family="${FONT}" font-size="38" font-weight="900" fill="#5c2483" text-anchor="start">tangent</text>
    <line x1="560.0" y1="168.0" x2="305.0" y2="193.0" stroke="#c25e12" stroke-width="3" stroke-linecap="round"/><circle cx="305.0" cy="193.0" r="6" fill="#c25e12"/>
    <text x="570.0" y="178.0" font-family="${FONT}" font-size="38" font-weight="900" fill="#c25e12" text-anchor="start">radius</text>
    <line x1="560.0" y1="250.0" x2="417.8" y2="245.1" stroke="#c25e12" stroke-width="3" stroke-linecap="round"/><circle cx="417.8" cy="245.1" r="6" fill="#c25e12"/>
    <text x="570.0" y="260.0" font-family="${FONT}" font-size="38" font-weight="900" fill="#c25e12" text-anchor="start">diameter</text>
    <line x1="560.0" y1="330.0" x2="307.0" y2="291.0" stroke="#c25e12" stroke-width="3" stroke-linecap="round"/><circle cx="307.0" cy="291.0" r="6" fill="#c25e12"/>
    <text x="570.0" y="340.0" font-family="${FONT}" font-size="38" font-weight="900" fill="#c25e12" text-anchor="start">centre</text>
    <line x1="560.0" y1="420.0" x2="425.9" y2="405.4" stroke="#c25e12" stroke-width="3" stroke-linecap="round"/><circle cx="425.9" cy="405.4" r="6" fill="#c25e12"/>
    <text x="570.0" y="430.0" font-family="${FONT}" font-size="38" font-weight="900" fill="#c25e12" text-anchor="start">chord</text>
    <line x1="536.0" y1="506.0" x2="241.3" y2="468.7" stroke="#c25e12" stroke-width="3" stroke-linecap="round"/><circle cx="241.3" cy="468.7" r="6" fill="#c25e12"/>
    <text x="544.0" y="518.0" font-family="${FONT}" font-size="35" font-weight="900" fill="#c25e12" text-anchor="start">circumference</text>
  </svg>`,

  NAMES: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    <rect x="0" y="0" width="840" height="560" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="838.5" height="558.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <polygon points="56.8,202.3 27.0,110.7 105.0,54.0 183.0,110.7 153.2,202.3" fill="#bfe3ee" stroke="#2b2b2b" stroke-width="4" stroke-linejoin="round"/>
    <text x="105.0" y="262.0" font-family="${FONT}" font-size="40" font-weight="900" fill="#2b2b2b" text-anchor="middle">5</text>
    <polygon points="274.0,207.0 233.0,136.0 274.0,65.0 356.0,65.0 397.0,136.0 356.0,207.0" fill="#bfe3ee" stroke="#2b2b2b" stroke-width="4" stroke-linejoin="round"/>
    <text x="315.0" y="262.0" font-family="${FONT}" font-size="40" font-weight="900" fill="#2b2b2b" text-anchor="middle">6</text>
    <polygon points="489.4,209.9 445.1,154.2 460.9,84.9 525.0,54.0 589.1,84.9 604.9,154.2 560.6,209.9" fill="#bfe3ee" stroke="#2b2b2b" stroke-width="4" stroke-linejoin="round"/>
    <text x="525.0" y="262.0" font-family="${FONT}" font-size="40" font-weight="900" fill="#2b2b2b" text-anchor="middle">7</text>
    <polygon points="703.6,211.8 659.2,167.4 659.2,104.6 703.6,60.2 766.4,60.2 810.8,104.6 810.8,167.4 766.4,211.8" fill="#bfe3ee" stroke="#2b2b2b" stroke-width="4" stroke-linejoin="round"/>
    <text x="735.0" y="262.0" font-family="${FONT}" font-size="40" font-weight="900" fill="#2b2b2b" text-anchor="middle">8</text>
    <polygon points="182.0,463.1 139.0,427.0 129.2,371.8 157.3,323.2 210.0,304.0 262.7,323.2 290.8,371.8 281.0,427.0 238.0,463.1" fill="#bfe3ee" stroke="#2b2b2b" stroke-width="4" stroke-linejoin="round"/>
    <text x="210.0" y="512.0" font-family="${FONT}" font-size="40" font-weight="900" fill="#2b2b2b" text-anchor="middle">9</text>
    <polygon points="394.7,464.0 353.7,434.2 338.0,386.0 353.7,337.8 394.7,308.0 445.3,308.0 486.3,337.8 502.0,386.0 486.3,434.2 445.3,464.0" fill="#bfe3ee" stroke="#2b2b2b" stroke-width="4" stroke-linejoin="round"/>
    <text x="420.0" y="512.0" font-family="${FONT}" font-size="40" font-weight="900" fill="#2b2b2b" text-anchor="middle">10</text>
    <polygon points="608.8,465.2 572.0,444.0 550.8,407.2 550.8,364.8 572.0,328.0 608.8,306.8 651.2,306.8 688.0,328.0 709.2,364.8 709.2,407.2 688.0,444.0 651.2,465.2" fill="#bfe3ee" stroke="#2b2b2b" stroke-width="4" stroke-linejoin="round"/>
    <text x="630.0" y="512.0" font-family="${FONT}" font-size="40" font-weight="900" fill="#2b2b2b" text-anchor="middle">12</text>
  </svg>`,

  HEX_A: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 320" class="w-full h-full">
    <rect x="0" y="0" width="720" height="320" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="718.5" height="318.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <polygon points="190.0,132.0 290.0,37.0 455.0,52.0 535.0,167.0 430.0,282.0 240.0,257.0" fill="#bfe3ee" stroke="#2b2b2b" stroke-width="5" stroke-linejoin="round"/>
  </svg>`,

  HEX_B: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 320" class="w-full h-full">
    <rect x="0" y="0" width="720" height="320" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="718.5" height="318.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <polygon points="301.4,286.6 228.4,195.0 254.5,80.8 360.0,30.0 465.5,80.8 491.6,195.0 418.6,286.6" fill="#bfe3ee" stroke="#2b2b2b" stroke-width="5" stroke-linejoin="round"/>
  </svg>`,

  HEXAGONS: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    <rect x="0" y="0" width="840" height="560" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="838.5" height="558.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <polygon points="31.5,223.5 136.5,123.8 309.8,139.5 393.8,260.2 283.5,381.0 84.0,354.8" fill="#bfe3ee" stroke="#2b2b2b" stroke-width="5" stroke-linejoin="round"/>
    <polygon points="540.0,393.6 460.0,255.0 540.0,116.4 700.0,116.4 780.0,255.0 700.0,393.6" fill="#bfe3ee" stroke="#2b2b2b" stroke-width="5" stroke-linejoin="round"/>
    <line x1="488.7" y1="330.8" x2="511.3" y2="317.8" stroke="#2b2b2b" stroke-width="4" stroke-linecap="round"/>
    <line x1="488.7" y1="179.2" x2="511.3" y2="192.2" stroke="#2b2b2b" stroke-width="4" stroke-linecap="round"/>
    <line x1="620.0" y1="103.4" x2="620.0" y2="129.4" stroke="#2b2b2b" stroke-width="4" stroke-linecap="round"/>
    <line x1="751.3" y1="179.2" x2="728.7" y2="192.2" stroke="#2b2b2b" stroke-width="4" stroke-linecap="round"/>
    <line x1="751.3" y1="330.8" x2="728.7" y2="317.8" stroke="#2b2b2b" stroke-width="4" stroke-linecap="round"/>
    <line x1="620.0" y1="406.6" x2="620.0" y2="380.6" stroke="#2b2b2b" stroke-width="4" stroke-linecap="round"/>
    <text x="210.0" y="470.0" font-family="${FONT}" font-size="40" font-weight="900" fill="#2b2b2b" text-anchor="middle">hexagon</text>
    <text x="620.0" y="470.0" font-family="${FONT}" font-size="40" font-weight="900" fill="#c25e12" text-anchor="middle">regular hexagon</text>
  </svg>`,

  SKETCH: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    <rect x="0" y="0" width="840" height="560" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="838.5" height="558.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <path d="M 129.0 314.4 Q 91.7 274.5 54.0 236.1 M 55.6 255.0 Q 52.9 197.3 55.4 144.5 M 52.2 163.1 Q 90.6 124.5 127.4 80.6 M 115.7 88.3 Q 174.4 85.6 228.7 85.5 M 206.7 79.7 Q 244.3 121.8 285.7 163.0 M 282.0 144.1 Q 279.0 196.0 281.2 251.4 M 288.7 239.0 Q 248.1 277.2 208.1 317.9 M 227.3 312.5 Q 170.3 314.2 113.0 311.5" fill="none" stroke="#2b2b2b" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
    <text x="170.0" y="384.0" font-family="${FONT}" font-size="34" font-weight="800" fill="#5b6770" text-anchor="middle">a sketch</text>
    <rect x="340" y="40" width="474" height="480" rx="16" fill="#fdf1e3" stroke="#c25e12" stroke-width="3"/>
    <text x="362.0" y="100.0" font-family="${FONT}" font-size="32" font-weight="900" fill="#2b2b2b" text-anchor="start">A regular octagon has:</text>
    <text x="364.0" y="186.0" font-family="${FONT}" font-size="32" font-weight="700" fill="#2b2b2b" text-anchor="start">… sides the same length</text>
    <text x="364.0" y="270.0" font-family="${FONT}" font-size="32" font-weight="700" fill="#2b2b2b" text-anchor="start">… angles the same size</text>
    <text x="364.0" y="354.0" font-family="${FONT}" font-size="32" font-weight="700" fill="#2b2b2b" text-anchor="start">… lines of symmetry</text>
    <text x="364.0" y="438.0" font-family="${FONT}" font-size="32" font-weight="700" fill="#2b2b2b" text-anchor="start">rotational symmetry</text>
    <text x="364.0" y="480.0" font-family="${FONT}" font-size="32" font-weight="700" fill="#2b2b2b" text-anchor="start">of order …</text>
  </svg>`,

  OCT_CLAIM: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    <rect x="0" y="0" width="840" height="560" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="838.5" height="558.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <polygon points="168.0,461.7 73.3,367.0 73.3,233.0 168.0,138.3 302.0,138.3 396.7,233.0 396.7,367.0 302.0,461.7" fill="#bfe3ee" stroke="#2b2b2b" stroke-width="5" stroke-linejoin="round"/>
    <line x1="112.2" y1="422.8" x2="129.2" y2="405.8" stroke="#2b2b2b" stroke-width="4" stroke-linecap="round"/>
    <line x1="61.3" y1="300.0" x2="85.3" y2="300.0" stroke="#2b2b2b" stroke-width="4" stroke-linecap="round"/>
    <line x1="112.2" y1="177.2" x2="129.2" y2="194.2" stroke="#2b2b2b" stroke-width="4" stroke-linecap="round"/>
    <line x1="235.0" y1="126.3" x2="235.0" y2="150.3" stroke="#2b2b2b" stroke-width="4" stroke-linecap="round"/>
    <line x1="357.8" y1="177.2" x2="340.8" y2="194.2" stroke="#2b2b2b" stroke-width="4" stroke-linecap="round"/>
    <line x1="408.7" y1="300.0" x2="384.7" y2="300.0" stroke="#2b2b2b" stroke-width="4" stroke-linecap="round"/>
    <line x1="357.8" y1="422.8" x2="340.8" y2="405.8" stroke="#2b2b2b" stroke-width="4" stroke-linecap="round"/>
    <line x1="235.0" y1="473.7" x2="235.0" y2="449.7" stroke="#2b2b2b" stroke-width="4" stroke-linecap="round"/>
    <line x1="168.0" y1="495.7" x2="302.0" y2="495.7" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <line x1="168.0" y1="485.7" x2="168.0" y2="505.7" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <line x1="302.0" y1="485.7" x2="302.0" y2="505.7" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/>
    <text x="235.0" y="539.7" font-family="${FONT}" font-size="36" font-weight="900" fill="#2b2b2b" text-anchor="middle">4 cm</text>
    <path d="M 470 40 L 820 40 Q 832 40 832 52 L 832 150 Q 832 162 820 162 L 700 162 L 676 200 L 668 162 L 482 162 Q 470 162 470 150 L 470 52 Q 470 40 482 40 Z" fill="#ffffff" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/>
    <text x="651.0" y="92.0" font-family="${FONT}" font-size="34" font-weight="800" fill="#2b2b2b" text-anchor="middle">The perimeter</text>
    <text x="651.0" y="138.0" font-family="${FONT}" font-size="34" font-weight="800" fill="#2b2b2b" text-anchor="middle">is 28 cm.</text>
    ${mrBowenSvg({ x: 700, y: 268, scale: 1.0, handLeft: [-70, 70] })}
  </svg>`,

  TABLE: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 560" class="w-full h-full">
    <rect x="0" y="0" width="840" height="560" rx="14" fill="#ffffff"/><rect x="0.75" y="0.75" width="838.5" height="558.5" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <polygon points="231.9,460.0 140.0,407.0 87.0,315.1 87.0,208.9 140.0,117.0 231.9,64.0 338.1,64.0 430.0,117.0 483.0,208.9 483.0,315.1 430.0,407.0 338.1,460.0" fill="#f3dcb4" stroke="#8a5d2e" stroke-width="4" stroke-linejoin="round"/>
    <line x1="227.6" y1="457.5" x2="144.4" y2="409.5" stroke="#a8743d" stroke-width="16" stroke-linecap="butt"/>
    <line x1="137.5" y1="402.6" x2="89.5" y2="319.4" stroke="#a8743d" stroke-width="16" stroke-linecap="butt"/>
    <line x1="87.0" y1="310.1" x2="87.0" y2="213.9" stroke="#a8743d" stroke-width="16" stroke-linecap="butt"/>
    <line x1="89.5" y1="204.6" x2="137.5" y2="121.4" stroke="#a8743d" stroke-width="16" stroke-linecap="butt"/>
    <line x1="144.4" y1="114.5" x2="227.6" y2="66.5" stroke="#a8743d" stroke-width="16" stroke-linecap="butt"/>
    <line x1="236.9" y1="64.0" x2="333.1" y2="64.0" stroke="#a8743d" stroke-width="16" stroke-linecap="butt"/>
    <line x1="342.4" y1="66.5" x2="425.6" y2="114.5" stroke="#a8743d" stroke-width="16" stroke-linecap="butt"/>
    <line x1="432.5" y1="121.4" x2="480.5" y2="204.6" stroke="#a8743d" stroke-width="16" stroke-linecap="butt"/>
    <line x1="483.0" y1="213.9" x2="483.0" y2="310.1" stroke="#a8743d" stroke-width="16" stroke-linecap="butt"/>
    <line x1="480.5" y1="319.4" x2="432.5" y2="402.6" stroke="#a8743d" stroke-width="16" stroke-linecap="butt"/>
    <line x1="425.6" y1="409.5" x2="342.4" y2="457.5" stroke="#a8743d" stroke-width="16" stroke-linecap="butt"/>
    <line x1="333.1" y1="460.0" x2="236.9" y2="460.0" stroke="#a8743d" stroke-width="16" stroke-linecap="butt"/>
    <circle cx="285" cy="152" r="44" fill="#ffffff" stroke="#cfd8dc" stroke-width="4"/>
    <circle cx="185" cy="310" r="44" fill="#ffffff" stroke="#cfd8dc" stroke-width="4"/>
    <circle cx="385" cy="310" r="44" fill="#ffffff" stroke="#cfd8dc" stroke-width="4"/>
    <text x="285.0" y="516.0" font-family="${FONT}" font-size="36" font-weight="900" fill="#2b2b2b" text-anchor="middle">50 cm</text>
    ${mrBowenSvg({ x: 700, y: 262, scale: 1.0, handLeft: [-64, 104] })}
  </svg>`,

}
