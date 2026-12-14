var e=`#1e293b`,t=`#64748b`,n=`Inter, 'Segoe UI', system-ui, sans-serif`,r=`#c8102e`,i=`#fde2e4`,a=`#4338ca`,o=`#e0e7ff`,s=`#2f8f5b`,c=`#dcfce7`,l=`#94a3b8`,u=`#f1f5f9`,d=`#7c8a95`,f=`#6b7280`,p=`#bfdbfe`,m=(e,t)=>`<rect x="0" y="0" width="${e}" height="${t}" rx="14" fill="#ffffff"/>
    <rect x="0.75" y="0.75" width="${e-1.5}" height="${t-1.5}" rx="13" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>`,h=(e,t,n,r,i,a)=>`<path d="M ${e-t} ${i} L ${e-t} ${r-12} Q ${e-t} ${r} ${e-t+12} ${r} L ${e+t-12} ${r} Q ${e+t} ${r} ${e+t} ${r-12} L ${e+t} ${i} Z" fill="${a}"/>
    <line x1="${e-t}" y1="${i}" x2="${e+t}" y2="${i}" stroke="${d}" stroke-width="1" stroke-dasharray="3 3"/>
    <path d="M ${e-t-7} ${n} L ${e-t} ${n+5} L ${e-t} ${r-12} Q ${e-t} ${r} ${e-t+12} ${r} L ${e+t-12} ${r} Q ${e+t} ${r} ${e+t} ${r-12} L ${e+t} ${n}" fill="none" stroke="${d}" stroke-width="2.5" stroke-linejoin="round"/>`,g=(t,n,r)=>`<circle cx="${t}" cy="${n}" r="${r}" fill="#ffffff" stroke="${e}" stroke-width="1.3"/>`,_=e=>e.map(([e,t,n])=>g(e,t,n)).join(``),v=(e,n,r,i)=>`<line x1="${e}" y1="${n}" x2="${r}" y2="${i}" stroke="${t}" stroke-width="1.2"/><circle cx="${e}" cy="${n}" r="2.2" fill="${t}"/>`,y=(e,t,n,r)=>`<line x1="${e}" y1="${n}" x2="${t-8}" y2="${n}" stroke="${r}" stroke-width="2.4"/>
    <path d="M ${t} ${n} l -10 -6 l 0 12 z" fill="${r}"/>`,b=(e,t,n,r=7)=>`<line x1="${e-r}" y1="${t}" x2="${e+r}" y2="${t}" stroke="${n}" stroke-width="2.4" stroke-linecap="round"/>
    <line x1="${e}" y1="${t-r}" x2="${e}" y2="${t+r}" stroke="${n}" stroke-width="2.4" stroke-linecap="round"/>`,x=(e,t,n,r,i)=>`<circle cx="${e}" cy="${t}" r="${n}" fill="${r}" stroke="${i}" stroke-width="2"/>`,S={SALT_NAMER:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 262" class="w-full h-full">
    ${m(460,262)}
    <text x="230" y="26" font-family="${n}" font-size="13" font-weight="bold" fill="${e}" text-anchor="middle">The acid you start with names the salt</text>

    <rect x="16" y="42" width="150" height="52" rx="10" fill="${i}" stroke="${r}" stroke-width="1.8"/>
    <text x="91" y="64" font-family="${n}" font-size="13" font-weight="bold" fill="${r}" text-anchor="middle">hydrochloric acid</text>
    <text x="91" y="83" font-family="${n}" font-size="12" fill="${e}" text-anchor="middle">HCl</text>
    ${y(172,208,68,e)}
    <rect x="214" y="42" width="230" height="52" rx="10" fill="${c}" stroke="${s}" stroke-width="1.8"/>
    <text x="329" y="64" font-family="${n}" font-size="14" font-weight="bold" fill="${s}" text-anchor="middle">chlorides</text>
    <text x="329" y="83" font-family="${n}" font-size="11" fill="${e}" text-anchor="middle">e.g. calcium chloride, CaCl₂</text>

    <rect x="16" y="110" width="150" height="52" rx="10" fill="${i}" stroke="${r}" stroke-width="1.8"/>
    <text x="91" y="132" font-family="${n}" font-size="13" font-weight="bold" fill="${r}" text-anchor="middle">sulfuric acid</text>
    <text x="91" y="151" font-family="${n}" font-size="12" fill="${e}" text-anchor="middle">H₂SO₄</text>
    ${y(172,208,136,e)}
    <rect x="214" y="110" width="230" height="52" rx="10" fill="${c}" stroke="${s}" stroke-width="1.8"/>
    <text x="329" y="132" font-family="${n}" font-size="14" font-weight="bold" fill="${s}" text-anchor="middle">sulfates</text>
    <text x="329" y="151" font-family="${n}" font-size="11" fill="${e}" text-anchor="middle">e.g. zinc sulfate, ZnSO₄</text>

    <rect x="16" y="178" width="150" height="52" rx="10" fill="${i}" stroke="${r}" stroke-width="1.8"/>
    <text x="91" y="200" font-family="${n}" font-size="13" font-weight="bold" fill="${r}" text-anchor="middle">nitric acid</text>
    <text x="91" y="219" font-family="${n}" font-size="12" fill="${e}" text-anchor="middle">HNO₃</text>
    ${y(172,208,204,e)}
    <rect x="214" y="178" width="230" height="52" rx="10" fill="${c}" stroke="${s}" stroke-width="1.8"/>
    <text x="329" y="200" font-family="${n}" font-size="14" font-weight="bold" fill="${s}" text-anchor="middle">nitrates</text>
    <text x="329" y="219" font-family="${n}" font-size="11" fill="${e}" text-anchor="middle">e.g. potassium nitrate, KNO₃</text>

    <text x="230" y="252" font-family="${n}" font-size="12" font-weight="bold" fill="${e}" text-anchor="middle">salt name = metal name + acid family</text>
  </svg>`,ACID_METAL:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 300" class="w-full h-full">
    ${m(360,300)}
    <text x="180" y="28" font-family="${n}" font-size="13" font-weight="bold" fill="${e}" text-anchor="middle">acid + metal → salt + hydrogen</text>
    ${h(150,62,70,250,120,i)}
    <path d="M 112 240 l 14 -18 l 14 18 l 14 -18 l 14 18 l 14 -18 l 14 18" stroke="${f}" stroke-width="5" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
    ${_([[128,204,3],[146,188,4],[162,208,3],[172,174,3.5],[134,164,4],[154,146,3],[178,134,3.5],[122,132,3],[146,128,2.5],[188,196,3]])}
    ${v(180,132,228,108)}
    <text x="232" y="104" font-family="${n}" font-size="12" font-weight="bold" fill="${e}">hydrogen gas</text>
    <text x="232" y="120" font-family="${n}" font-size="11" fill="${t}">bubbles off</text>
    <text x="232" y="152" font-family="${n}" font-size="11" fill="${t}">test: lighted splint</text>
    <text x="232" y="168" font-family="${n}" font-size="11" fill="${t}">gives a squeaky pop</text>
    ${v(194,228,228,212)}
    <text x="232" y="214" font-family="${n}" font-size="12" font-weight="bold" fill="${e}">magnesium ribbon</text>
    <text x="232" y="230" font-family="${n}" font-size="11" fill="${t}">(the metal)</text>
    <text x="150" y="274" font-family="${n}" font-size="12" font-weight="bold" fill="${r}" text-anchor="middle">dilute sulfuric acid</text>
    <text x="150" y="291" font-family="${n}" font-size="11" fill="${t}" text-anchor="middle">a solution of magnesium sulfate forms</text>
  </svg>`,ACID_BASE:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 300" class="w-full h-full">
    ${m(360,300)}
    <text x="180" y="28" font-family="${n}" font-size="13" font-weight="bold" fill="${e}" text-anchor="middle">acid + base → salt + water</text>
    ${h(150,62,70,250,120,p)}
    <path d="M 108 248 Q 150 224 192 248 Z" fill="#1f2937"/>
    <circle cx="124" cy="232" r="2.5" fill="#1f2937"/><circle cx="170" cy="228" r="2" fill="#1f2937"/><circle cx="150" cy="220" r="2.2" fill="#1f2937"/>
    ${v(200,150,226,136)}
    <text x="230" y="130" font-family="${n}" font-size="12" font-weight="bold" fill="${e}">solution turns</text>
    <text x="230" y="146" font-family="${n}" font-size="12" font-weight="bold" fill="${e}">blue: copper(II)</text>
    <text x="230" y="162" font-family="${n}" font-size="12" font-weight="bold" fill="${e}">sulfate forms</text>
    <text x="230" y="186" font-family="${n}" font-size="11" fill="${t}">no gas, no fizzing</text>
    ${v(180,238,226,222)}
    <text x="230" y="220" font-family="${n}" font-size="12" font-weight="bold" fill="${e}">black copper(II)</text>
    <text x="230" y="236" font-family="${n}" font-size="11" fill="${t}">oxide (a base)</text>
    <text x="150" y="274" font-family="${n}" font-size="12" font-weight="bold" fill="${r}" text-anchor="middle">dilute sulfuric acid</text>
    <text x="150" y="291" font-family="${n}" font-size="11" fill="${t}" text-anchor="middle">the black solid disappears as it reacts</text>
  </svg>`,ACID_CARBONATE:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 300" class="w-full h-full">
    ${m(360,300)}
    <text x="180" y="28" font-family="${n}" font-size="13" font-weight="bold" fill="${e}" text-anchor="middle">acid + carbonate → salt + water + CO₂</text>
    ${h(150,62,70,250,120,i)}
    <path d="M 108 248 l 6 -18 l 18 -4 l 10 16 l -4 6 z" fill="#f8fafc" stroke="${d}" stroke-width="1.6"/>
    <path d="M 140 248 l 4 -22 l 20 -2 l 8 14 l -6 10 z" fill="#f8fafc" stroke="${d}" stroke-width="1.6"/>
    <path d="M 170 248 l 8 -16 l 16 2 l 2 14 z" fill="#f8fafc" stroke="${d}" stroke-width="1.6"/>
    ${_([[122,214,3.5],[150,206,4],[180,214,3],[132,186,4.5],[166,182,3.5],[186,160,4],[142,158,3],[120,142,4],[160,134,3.5],[182,128,3],[138,128,2.5],[196,196,3]])}
    ${v(184,134,228,108)}
    <text x="232" y="104" font-family="${n}" font-size="12" font-weight="bold" fill="${e}">carbon dioxide</text>
    <text x="232" y="120" font-family="${n}" font-size="11" fill="${t}">fizzes off</text>
    <text x="232" y="152" font-family="${n}" font-size="11" fill="${t}">test: it turns</text>
    <text x="232" y="168" font-family="${n}" font-size="11" fill="${t}">limewater milky</text>
    ${v(196,238,228,212)}
    <text x="232" y="214" font-family="${n}" font-size="12" font-weight="bold" fill="${e}">calcium carbonate</text>
    <text x="232" y="230" font-family="${n}" font-size="11" fill="${t}">(marble chips)</text>
    <text x="150" y="274" font-family="${n}" font-size="12" font-weight="bold" fill="${r}" text-anchor="middle">dilute hydrochloric acid</text>
    <text x="150" y="291" font-family="${n}" font-size="11" fill="${t}" text-anchor="middle">calcium chloride solution is left</text>
  </svg>`,THREE_REACTIONS:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 272" class="w-full h-full">
    ${m(480,272)}
    <text x="80" y="28" font-family="${n}" font-size="13" font-weight="bold" fill="${e}" text-anchor="middle">acid + metal</text>
    <text x="80" y="45" font-family="${n}" font-size="11" fill="${t}" text-anchor="middle">zinc</text>
    ${h(80,48,60,196,98,i)}
    <circle cx="62" cy="186" r="6" fill="${f}"/><circle cx="80" cy="189" r="5" fill="${f}"/><circle cx="98" cy="185" r="6" fill="${f}"/>
    ${_([[64,166,3],[82,156,3.5],[98,168,3],[72,136,3.5],[92,126,3],[62,112,2.5],[84,108,3]])}

    <text x="240" y="28" font-family="${n}" font-size="13" font-weight="bold" fill="${e}" text-anchor="middle">acid + base</text>
    <text x="240" y="45" font-family="${n}" font-size="11" fill="${t}" text-anchor="middle">zinc oxide</text>
    ${h(240,48,60,196,98,i)}
    <path d="M 206 194 Q 240 172 274 194 Z" fill="#f8fafc" stroke="${d}" stroke-width="1.6"/>

    <text x="400" y="28" font-family="${n}" font-size="13" font-weight="bold" fill="${e}" text-anchor="middle">acid + carbonate</text>
    <text x="400" y="45" font-family="${n}" font-size="11" fill="${t}" text-anchor="middle">zinc carbonate</text>
    ${h(400,48,60,196,98,i)}
    <path d="M 368 194 l 5 -14 l 14 -2 l 7 12 l -2 4 z" fill="#f8fafc" stroke="${d}" stroke-width="1.6"/>
    <path d="M 398 194 l 4 -16 l 15 0 l 6 12 l -3 4 z" fill="#f8fafc" stroke="${d}" stroke-width="1.6"/>
    ${_([[380,164,3.5],[402,158,4],[420,168,3],[388,136,4],[412,128,3.5],[372,116,3],[396,108,3],[424,112,3.5],[430,142,3]])}

    <text x="80" y="220" font-family="${n}" font-size="12" font-weight="bold" fill="${s}" text-anchor="middle">zinc sulfate</text>
    <text x="80" y="238" font-family="${n}" font-size="12" font-weight="bold" fill="${e}" text-anchor="middle">+ hydrogen</text>
    <text x="80" y="258" font-family="${n}" font-size="11" fill="${t}" text-anchor="middle">fizzes: H₂ gas</text>
    <text x="240" y="220" font-family="${n}" font-size="12" font-weight="bold" fill="${s}" text-anchor="middle">zinc sulfate</text>
    <text x="240" y="238" font-family="${n}" font-size="12" font-weight="bold" fill="${e}" text-anchor="middle">+ water</text>
    <text x="240" y="258" font-family="${n}" font-size="11" fill="${t}" text-anchor="middle">no gas</text>
    <text x="400" y="220" font-family="${n}" font-size="12" font-weight="bold" fill="${s}" text-anchor="middle">zinc sulfate</text>
    <text x="400" y="238" font-family="${n}" font-size="12" font-weight="bold" fill="${e}" text-anchor="middle">+ water + CO₂</text>
    <text x="400" y="258" font-family="${n}" font-size="11" fill="${t}" text-anchor="middle">fizzes: CO₂ gas</text>
  </svg>`,IONS_BEFORE_AFTER:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 540 300" class="w-full h-full">
    ${m(540,300)}
    <text x="90" y="30" font-family="${n}" font-size="12" font-weight="bold" fill="${r}" text-anchor="middle">hydrochloric acid</text>
    <text x="90" y="46" font-family="${n}" font-size="11" fill="${t}" text-anchor="middle">H⁺ and Cl⁻ ions</text>
    ${h(90,60,60,212,88,`#fff5f6`)}
    ${x(60,110,15,i,r)}<text x="60" y="114" font-family="${n}" font-size="10" font-weight="bold" fill="${r}" text-anchor="middle">H⁺</text>
    ${x(116,150,15,i,r)}<text x="116" y="154" font-family="${n}" font-size="10" font-weight="bold" fill="${r}" text-anchor="middle">H⁺</text>
    ${x(70,190,15,i,r)}<text x="70" y="194" font-family="${n}" font-size="10" font-weight="bold" fill="${r}" text-anchor="middle">H⁺</text>
    ${x(114,108,15,u,l)}<text x="114" y="112" font-family="${n}" font-size="10" font-weight="bold" fill="${t}" text-anchor="middle">Cl⁻</text>
    ${x(62,152,15,u,l)}<text x="62" y="156" font-family="${n}" font-size="10" font-weight="bold" fill="${t}" text-anchor="middle">Cl⁻</text>
    ${x(118,192,15,u,l)}<text x="118" y="196" font-family="${n}" font-size="10" font-weight="bold" fill="${t}" text-anchor="middle">Cl⁻</text>
    <text x="90" y="232" font-family="${n}" font-size="11" fill="${t}" text-anchor="middle">turns litmus red</text>

    ${b(172,150,e)}

    <text x="255" y="30" font-family="${n}" font-size="12" font-weight="bold" fill="${a}" text-anchor="middle">sodium hydroxide</text>
    <text x="255" y="46" font-family="${n}" font-size="11" fill="${t}" text-anchor="middle">Na⁺ and OH⁻ ions</text>
    ${h(255,60,60,212,88,`#f5f6ff`)}
    ${x(225,110,15,u,l)}<text x="225" y="114" font-family="${n}" font-size="10" font-weight="bold" fill="${t}" text-anchor="middle">Na⁺</text>
    ${x(281,150,15,u,l)}<text x="281" y="154" font-family="${n}" font-size="10" font-weight="bold" fill="${t}" text-anchor="middle">Na⁺</text>
    ${x(235,190,15,u,l)}<text x="235" y="194" font-family="${n}" font-size="10" font-weight="bold" fill="${t}" text-anchor="middle">Na⁺</text>
    ${x(279,108,15,o,a)}<text x="279" y="112" font-family="${n}" font-size="10" font-weight="bold" fill="${a}" text-anchor="middle">OH⁻</text>
    ${x(227,152,15,o,a)}<text x="227" y="156" font-family="${n}" font-size="10" font-weight="bold" fill="${a}" text-anchor="middle">OH⁻</text>
    ${x(283,192,15,o,a)}<text x="283" y="196" font-family="${n}" font-size="10" font-weight="bold" fill="${a}" text-anchor="middle">OH⁻</text>
    <text x="255" y="232" font-family="${n}" font-size="11" fill="${t}" text-anchor="middle">turns litmus blue</text>

    ${y(326,374,150,e)}
    <text x="348" y="138" font-family="${n}" font-size="11" fill="${t}" text-anchor="middle">mix</text>

    <text x="445" y="30" font-family="${n}" font-size="12" font-weight="bold" fill="${s}" text-anchor="middle">after mixing</text>
    <text x="445" y="46" font-family="${n}" font-size="11" fill="${t}" text-anchor="middle">water, Na⁺ and Cl⁻</text>
    ${h(445,60,60,212,88,`#f3fcf6`)}
    ${x(413,110,14,c,s)}<text x="413" y="113" font-family="${n}" font-size="9" font-weight="bold" fill="${s}" text-anchor="middle">H₂O</text>
    ${x(445,110,14,u,l)}<text x="445" y="114" font-family="${n}" font-size="10" font-weight="bold" fill="${t}" text-anchor="middle">Na⁺</text>
    ${x(477,110,14,u,l)}<text x="477" y="114" font-family="${n}" font-size="10" font-weight="bold" fill="${t}" text-anchor="middle">Cl⁻</text>
    ${x(413,150,14,u,l)}<text x="413" y="154" font-family="${n}" font-size="10" font-weight="bold" fill="${t}" text-anchor="middle">Cl⁻</text>
    ${x(445,150,14,c,s)}<text x="445" y="153" font-family="${n}" font-size="9" font-weight="bold" fill="${s}" text-anchor="middle">H₂O</text>
    ${x(477,150,14,u,l)}<text x="477" y="154" font-family="${n}" font-size="10" font-weight="bold" fill="${t}" text-anchor="middle">Na⁺</text>
    ${x(413,190,14,u,l)}<text x="413" y="194" font-family="${n}" font-size="10" font-weight="bold" fill="${t}" text-anchor="middle">Na⁺</text>
    ${x(445,190,14,u,l)}<text x="445" y="194" font-family="${n}" font-size="10" font-weight="bold" fill="${t}" text-anchor="middle">Cl⁻</text>
    ${x(477,190,14,c,s)}<text x="477" y="193" font-family="${n}" font-size="9" font-weight="bold" fill="${s}" text-anchor="middle">H₂O</text>
    <text x="445" y="232" font-family="${n}" font-size="11" fill="${t}" text-anchor="middle">no effect on litmus</text>

    <text x="270" y="266" font-family="${n}" font-size="12.5" font-weight="bold" fill="${e}" text-anchor="middle">H⁺ and OH⁻ join to make water molecules</text>
    <text x="270" y="286" font-family="${n}" font-size="11" fill="${t}" text-anchor="middle">Na⁺ and Cl⁻ are still there, unchanged, in the solution</text>
  </svg>`,SPECTATORS_CROSSED:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 246" class="w-full h-full">
    ${m(560,246)}
    <text x="280" y="28" font-family="${n}" font-size="13" font-weight="bold" fill="${e}" text-anchor="middle">Strike out the ions that are the same on both sides</text>

    <text x="60" y="78" font-family="${n}" font-size="15" font-weight="bold" fill="${r}" text-anchor="middle">H⁺(aq)</text>
    ${b(103,73,e,5)}
    <text x="150" y="78" font-family="${n}" font-size="15" font-weight="bold" fill="${t}" text-anchor="middle">Cl⁻(aq)</text>
    ${b(198,73,e,5)}
    <text x="246" y="78" font-family="${n}" font-size="15" font-weight="bold" fill="${t}" text-anchor="middle">Na⁺(aq)</text>
    ${b(294,73,e,5)}
    <text x="342" y="78" font-family="${n}" font-size="15" font-weight="bold" fill="${a}" text-anchor="middle">OH⁻(aq)</text>
    ${y(380,410,73,e)}
    <line x1="122" y1="73" x2="178" y2="73" stroke="${e}" stroke-width="2.4" stroke-linecap="round"/>
    <line x1="218" y1="73" x2="274" y2="73" stroke="${e}" stroke-width="2.4" stroke-linecap="round"/>
    <text x="150" y="98" font-family="${n}" font-size="10" fill="${t}" text-anchor="middle">spectator</text>
    <text x="246" y="98" font-family="${n}" font-size="10" fill="${t}" text-anchor="middle">spectator</text>

    <text x="300" y="130" font-family="${n}" font-size="15" font-weight="bold" fill="${t}" text-anchor="middle">Cl⁻(aq)</text>
    ${b(348,125,e,5)}
    <text x="396" y="130" font-family="${n}" font-size="15" font-weight="bold" fill="${t}" text-anchor="middle">Na⁺(aq)</text>
    ${b(444,125,e,5)}
    <text x="492" y="130" font-family="${n}" font-size="15" font-weight="bold" fill="${s}" text-anchor="middle">H₂O(l)</text>
    <line x1="272" y1="125" x2="328" y2="125" stroke="${e}" stroke-width="2.4" stroke-linecap="round"/>
    <line x1="368" y1="125" x2="424" y2="125" stroke="${e}" stroke-width="2.4" stroke-linecap="round"/>
    <text x="300" y="150" font-family="${n}" font-size="10" fill="${t}" text-anchor="middle">spectator</text>
    <text x="396" y="150" font-family="${n}" font-size="10" fill="${t}" text-anchor="middle">spectator</text>

    <text x="280" y="176" font-family="${n}" font-size="12" font-weight="bold" fill="${e}" text-anchor="middle">What is left is the ionic equation</text>
    <rect x="110" y="186" width="340" height="48" rx="12" fill="${c}" stroke="${s}" stroke-width="1.8"/>
    <text x="280" y="216" font-family="${n}" font-size="16" font-weight="bold" fill="${e}" text-anchor="middle">H⁺(aq) + OH⁻(aq) → H₂O(l)</text>
  </svg>`,OXIDE_LATTICE:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 540 296" class="w-full h-full">
    ${m(540,296)}
    <text x="95" y="30" font-family="${n}" font-size="12" font-weight="bold" fill="${e}" text-anchor="middle">solid magnesium oxide</text>
    ${x(50,66,14,u,l)}<text x="50" y="69" font-family="${n}" font-size="8.5" font-weight="bold" fill="${t}" text-anchor="middle">Mg²⁺</text>
    ${x(82,66,14,o,a)}<text x="82" y="69" font-family="${n}" font-size="9" font-weight="bold" fill="${a}" text-anchor="middle">O²⁻</text>
    ${x(114,66,14,u,l)}<text x="114" y="69" font-family="${n}" font-size="8.5" font-weight="bold" fill="${t}" text-anchor="middle">Mg²⁺</text>
    ${x(146,66,14,o,a)}<text x="146" y="69" font-family="${n}" font-size="9" font-weight="bold" fill="${a}" text-anchor="middle">O²⁻</text>
    ${x(50,98,14,o,a)}<text x="50" y="101" font-family="${n}" font-size="9" font-weight="bold" fill="${a}" text-anchor="middle">O²⁻</text>
    ${x(82,98,14,u,l)}<text x="82" y="101" font-family="${n}" font-size="8.5" font-weight="bold" fill="${t}" text-anchor="middle">Mg²⁺</text>
    ${x(114,98,14,o,a)}<text x="114" y="101" font-family="${n}" font-size="9" font-weight="bold" fill="${a}" text-anchor="middle">O²⁻</text>
    ${x(146,98,14,u,l)}<text x="146" y="101" font-family="${n}" font-size="8.5" font-weight="bold" fill="${t}" text-anchor="middle">Mg²⁺</text>
    ${x(50,130,14,u,l)}<text x="50" y="133" font-family="${n}" font-size="8.5" font-weight="bold" fill="${t}" text-anchor="middle">Mg²⁺</text>
    ${x(82,130,14,o,a)}<text x="82" y="133" font-family="${n}" font-size="9" font-weight="bold" fill="${a}" text-anchor="middle">O²⁻</text>
    ${x(114,130,14,u,l)}<text x="114" y="133" font-family="${n}" font-size="8.5" font-weight="bold" fill="${t}" text-anchor="middle">Mg²⁺</text>
    ${x(146,130,14,o,a)}<text x="146" y="133" font-family="${n}" font-size="9" font-weight="bold" fill="${a}" text-anchor="middle">O²⁻</text>
    ${x(50,162,14,o,a)}<text x="50" y="165" font-family="${n}" font-size="9" font-weight="bold" fill="${a}" text-anchor="middle">O²⁻</text>
    ${x(82,162,14,u,l)}<text x="82" y="165" font-family="${n}" font-size="8.5" font-weight="bold" fill="${t}" text-anchor="middle">Mg²⁺</text>
    ${x(114,162,14,o,a)}<text x="114" y="165" font-family="${n}" font-size="9" font-weight="bold" fill="${a}" text-anchor="middle">O²⁻</text>
    ${x(146,162,14,u,l)}<text x="146" y="165" font-family="${n}" font-size="8.5" font-weight="bold" fill="${t}" text-anchor="middle">Mg²⁺</text>
    <text x="95" y="204" font-family="${n}" font-size="11" fill="${t}" text-anchor="middle">a lattice of Mg²⁺ and O²⁻</text>
    <text x="95" y="220" font-family="${n}" font-size="11" fill="${t}" text-anchor="middle">insoluble in water</text>

    ${y(170,200,114,e)}

    <text x="285" y="30" font-family="${n}" font-size="12" font-weight="bold" fill="${e}" text-anchor="middle">hydrochloric acid added</text>
    ${x(222,66,14,u,l)}<text x="222" y="69" font-family="${n}" font-size="8.5" font-weight="bold" fill="${t}" text-anchor="middle">Mg²⁺</text>
    ${x(254,66,14,o,a)}<text x="254" y="69" font-family="${n}" font-size="9" font-weight="bold" fill="${a}" text-anchor="middle">O²⁻</text>
    ${x(222,98,14,o,a)}<text x="222" y="101" font-family="${n}" font-size="9" font-weight="bold" fill="${a}" text-anchor="middle">O²⁻</text>
    ${x(254,98,14,u,l)}<text x="254" y="101" font-family="${n}" font-size="8.5" font-weight="bold" fill="${t}" text-anchor="middle">Mg²⁺</text>
    ${x(286,98,14,o,a)}<text x="286" y="101" font-family="${n}" font-size="9" font-weight="bold" fill="${a}" text-anchor="middle">O²⁻</text>
    ${x(222,130,14,u,l)}<text x="222" y="133" font-family="${n}" font-size="8.5" font-weight="bold" fill="${t}" text-anchor="middle">Mg²⁺</text>
    ${x(254,130,14,o,a)}<text x="254" y="133" font-family="${n}" font-size="9" font-weight="bold" fill="${a}" text-anchor="middle">O²⁻</text>
    ${x(286,130,14,u,l)}<text x="286" y="133" font-family="${n}" font-size="8.5" font-weight="bold" fill="${t}" text-anchor="middle">Mg²⁺</text>
    ${x(222,162,14,o,a)}<text x="222" y="165" font-family="${n}" font-size="9" font-weight="bold" fill="${a}" text-anchor="middle">O²⁻</text>
    ${x(254,162,14,u,l)}<text x="254" y="165" font-family="${n}" font-size="8.5" font-weight="bold" fill="${t}" text-anchor="middle">Mg²⁺</text>
    ${x(322,82,9,i,r)}<text x="322" y="85" font-family="${n}" font-size="8.5" font-weight="bold" fill="${r}" text-anchor="middle">H⁺</text>
    ${x(324,116,9,i,r)}<text x="324" y="119" font-family="${n}" font-size="8.5" font-weight="bold" fill="${r}" text-anchor="middle">H⁺</text>
    <line x1="313" y1="86" x2="303" y2="92" stroke="${r}" stroke-width="1.8"/>
    <line x1="315" y1="112" x2="304" y2="105" stroke="${r}" stroke-width="1.8"/>
    ${x(330,52,12,u,l)}<text x="330" y="56" font-family="${n}" font-size="9.5" font-weight="bold" fill="${t}" text-anchor="middle">Cl⁻</text>
    ${x(326,158,14,c,s)}<text x="326" y="161" font-family="${n}" font-size="9" font-weight="bold" fill="${s}" text-anchor="middle">H₂O</text>
    <text x="285" y="204" font-family="${n}" font-size="11" fill="${t}" text-anchor="middle">the acid's H⁺ ions</text>
    <text x="285" y="220" font-family="${n}" font-size="11" fill="${t}" text-anchor="middle">take the O²⁻ ions</text>

    ${y(352,382,114,e)}

    <text x="455" y="30" font-family="${n}" font-size="12" font-weight="bold" fill="${e}" text-anchor="middle">the lattice is gone</text>
    ${x(412,68,14,u,l)}<text x="412" y="71" font-family="${n}" font-size="8.5" font-weight="bold" fill="${t}" text-anchor="middle">Mg²⁺</text>
    ${x(476,148,14,u,l)}<text x="476" y="151" font-family="${n}" font-size="8.5" font-weight="bold" fill="${t}" text-anchor="middle">Mg²⁺</text>
    ${x(454,60,12,u,l)}<text x="454" y="64" font-family="${n}" font-size="9.5" font-weight="bold" fill="${t}" text-anchor="middle">Cl⁻</text>
    ${x(506,92,12,u,l)}<text x="506" y="96" font-family="${n}" font-size="9.5" font-weight="bold" fill="${t}" text-anchor="middle">Cl⁻</text>
    ${x(412,160,12,u,l)}<text x="412" y="164" font-family="${n}" font-size="9.5" font-weight="bold" fill="${t}" text-anchor="middle">Cl⁻</text>
    ${x(510,176,12,u,l)}<text x="510" y="180" font-family="${n}" font-size="9.5" font-weight="bold" fill="${t}" text-anchor="middle">Cl⁻</text>
    ${x(452,108,14,c,s)}<text x="452" y="111" font-family="${n}" font-size="9" font-weight="bold" fill="${s}" text-anchor="middle">H₂O</text>
    ${x(404,116,14,c,s)}<text x="404" y="119" font-family="${n}" font-size="9" font-weight="bold" fill="${s}" text-anchor="middle">H₂O</text>
    <text x="455" y="204" font-family="${n}" font-size="11" fill="${t}" text-anchor="middle">Mg²⁺ joins the Cl⁻</text>
    <text x="455" y="220" font-family="${n}" font-size="11" fill="${t}" text-anchor="middle">water molecules made</text>

    <rect x="140" y="238" width="260" height="44" rx="12" fill="${c}" stroke="${s}" stroke-width="1.8"/>
    <text x="270" y="266" font-family="${n}" font-size="15" font-weight="bold" fill="${e}" text-anchor="middle">2H⁺(aq) + O²⁻(s) → H₂O(l)</text>
  </svg>`,PROTON:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 240" class="w-full h-full">
    ${m(440,240)}
    <text x="220" y="28" font-family="${n}" font-size="12.5" font-weight="bold" fill="${e}" text-anchor="middle">H⁺ is a hydrogen atom without its electron</text>
    <circle cx="110" cy="122" r="58" fill="none" stroke="${t}" stroke-width="1.6" stroke-dasharray="5 4"/>
    ${x(110,122,13,i,r)}
    <line x1="104" y1="122" x2="116" y2="122" stroke="${r}" stroke-width="2.4"/><line x1="110" y1="116" x2="110" y2="128" stroke="${r}" stroke-width="2.4"/>
    <circle cx="69" cy="81" r="6" fill="#fde68a" stroke="#d97706" stroke-width="2"/>
    ${v(64,76,52,66)}
    <text x="20" y="60" font-family="${n}" font-size="11" fill="${t}">electron</text>
    <text x="110" y="154" font-family="${n}" font-size="10" fill="${t}" text-anchor="middle">proton</text>

    ${y(186,262,122,e)}
    <text x="222" y="108" font-family="${n}" font-size="11" fill="${t}" text-anchor="middle">loses its electron</text>

    ${x(320,122,13,i,r)}
    <line x1="314" y1="122" x2="326" y2="122" stroke="${r}" stroke-width="2.4"/><line x1="320" y1="116" x2="320" y2="128" stroke="${r}" stroke-width="2.4"/>
    <text x="320" y="154" font-family="${n}" font-size="10" fill="${t}" text-anchor="middle">proton</text>

    <text x="110" y="206" font-family="${n}" font-size="12" font-weight="bold" fill="${e}" text-anchor="middle">a hydrogen atom</text>
    <text x="110" y="224" font-family="${n}" font-size="11" fill="${t}" text-anchor="middle">1 proton + 1 electron</text>
    <text x="320" y="206" font-family="${n}" font-size="12" font-weight="bold" fill="${r}" text-anchor="middle">a hydrogen ion, H⁺</text>
    <text x="320" y="224" font-family="${n}" font-size="11" fill="${t}" text-anchor="middle">is just a proton</text>
  </svg>`};export{S as t};