import{a as e,j as t,r as n,s as r,t as i}from"./art-DkFOrSV7.js";import{i as a,o}from"./art-bOFVMQmK.js";import{l as s}from"./art-BLDQZRZe.js";var c=`#eef7fb`,l=`#cfe8f5`,u=`#8cc4e0`,d=`#d9ecf5`,f=`#e3c48f`,p=`#b8955a`,m=`#e0475a`,h=`#5fa8de`,g=`#ffffff`,_=`#3a3d42`,v=`#f7f1e1`,y=`#7cbf4a`,b=`#fbfaf5`,x=e=>()=>(e=e*16807%2147483647,(e-1)/2147483646),S=(n,r,i,a=f,o=0)=>`<path transform="translate(${t(n)} ${t(r)}) rotate(${o})" d="M ${-i} ${t(-i*.2)} Q ${t(-i*.9)} ${-i} ${t(-i*.1)} ${t(-i*.95)} Q ${t(i*.8)} ${t(-i*.9)} ${i} ${t(-i*.1)} Q ${t(i*1.05)} ${t(i*.8)} ${t(i*.1)} ${t(i*.9)} Q ${t(-i*.9)} ${t(i*.95)} ${-i} ${t(-i*.2)} Z" fill="${a}" stroke="${e}" stroke-width="${i>10?2.5:1.5}" stroke-linejoin="round"/>`,C=(n,i,a=1,{fill:s=l,level:c=.6,sand:d=!1,edge:m=u}={})=>{let h=t(90-164*c),g=x(11),_=d?`<path d="M -70 84 Q 0 56 70 84 Z" fill="${f}" stroke="${p}" stroke-width="2"/>`+Array.from({length:14},()=>`<circle cx="${t(-60+g()*120)}" cy="${t(82-g()*14)}" r="2.5" fill="${p}"/>`).join(``):``;return o(n,i,a,`
    ${c>0?`<path d="M -76 ${h} H 76 V 82 Q 76 90 68 90 H -68 Q -76 90 -76 82 Z" fill="${s}"/>
    <line x1="-76" y1="${h}" x2="76" y2="${h}" stroke="${m}" stroke-width="3"/>`:``}
    ${_}
    <path d="M -90 -94 Q -76 -90 -76 -76 V 82 Q -76 90 -68 90 H 68 Q 76 90 76 82 V -90" fill="none" stroke="${e}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M -62 -68 V 68" stroke="#ffffff" stroke-width="7" stroke-linecap="round" opacity="0.9"/>
    ${[.25,.5,.75].map(e=>`<line x1="50" y1="${t(90-180*e)}" x2="76" y2="${t(90-180*e)}" stroke="${r}" stroke-width="2.5"/>`).join(``)}`)},w=(n,r,i=1,{fill:a=l,level:s=.25,edge:c=u}={})=>{let d=e=>-e,f=e=>e<=150?85-59*e/150:26,p=t(150*s),m=t(f(p));return o(n,r,i,`
    ${s>0?`<path d="M ${-m} ${d(p)} H ${m} L 85 -8 Q 86 0 78 0 H -78 Q -86 0 -85 -8 Z" fill="${a}"/>
    <line x1="${-m}" y1="${d(p)}" x2="${m}" y2="${d(p)}" stroke="${c}" stroke-width="3"/>`:``}
    <path d="M -26 -230 V -150 L -85 -8 Q -86 0 -78 0 H 78 Q 86 0 85 -8 L 26 -150 V -230" fill="none" stroke="${e}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M -34 -236 H 34" stroke="${e}" stroke-width="5" stroke-linecap="round"/>
    <path d="M -50 -60 L -26 -120" stroke="#ffffff" stroke-width="7" stroke-linecap="round" opacity="0.9"/>`)},T=(n,r,i=1,{sand:a=!1,fill:s=null}={})=>{let c=x(5),l=typeof a==`string`?a:f,u=typeof a==`string`?`#1f2226`:p,d=a?`<path d="M -40 -150 Q 0 -160 40 -150 L 8 -112 Q 0 -106 -8 -112 Z" fill="${l}" stroke="${u}" stroke-width="2"/>`+Array.from({length:10},()=>`<circle cx="${t(-22+c()*44)}" cy="${t(-148+c()*26)}" r="2.5" fill="${u}"/>`).join(``):``,m=s?`<path d="M -54 -172 Q 0 -180 54 -172 L 40 -150 Q 0 -160 -40 -150 Z" fill="${s}"/>`:``;return o(n,r,i,`
    <path d="M -75 -200 L -12 -104 V 0 M 75 -200 L 12 -104 V 0" fill="none" stroke="${e}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M -12 0 H 12" stroke="${e}" stroke-width="4"/>
    <path d="M -64 -196 L 0 -104 L 64 -196 Z" fill="${b}" stroke="#b9b4a4" stroke-width="3" stroke-linejoin="round"/>
    <path d="M -64 -196 L 0 -104 L 18 -196" fill="none" stroke="#d6d1c2" stroke-width="2"/>
    ${m}${d}
    <ellipse cx="0" cy="-200" rx="75" ry="10" fill="none" stroke="${e}" stroke-width="5"/>`)},E=(n,a,s=1,{fill:c=d,salt:u=!1,spit:f=!1,level:p=.5}={})=>{let m=x(3),h=u?Array.from({length:18},()=>{let e=t(-60+m()*120),n=t(14+m()*12),i=t(4+m()*4);return`<rect x="${t(e-i)}" y="${t(n-i)}" width="${t(i*2)}" height="${t(i*2)}" fill="${g}" stroke="${r}" stroke-width="1.5" transform="rotate(${Math.round(m()*40)} ${e} ${n})"/>`}).join(``):``,_=f?[[-50,-54,7],[-16,-78,6],[24,-66,7],[60,-46,5],[4,-100,5]].map(([e,t,n])=>`<path d="M ${e} ${t-n*1.6} Q ${e+n} ${t} ${e} ${t+n} Q ${e-n} ${t} ${e} ${t-n*1.6} Z" fill="${l}" stroke="${i}" stroke-width="2"/>`).join(``)+`<path d="M -36 -24 l -10 -14 M 0 -30 v -18 M 36 -24 l 10 -14" stroke="${i}" stroke-width="3" stroke-linecap="round"/>`:``,v=t(-6+30*(1-p));return o(n,a,s,`
    <path d="M -100 -12 Q -96 40 0 40 Q 96 40 100 -12 Z" fill="#ffffff" stroke="${e}" stroke-width="5" stroke-linejoin="round"/>
    ${p>0&&!u?`<path d="M ${t(-92+20*(1-p))} ${v} Q 0 ${t(v+4)} ${t(92-20*(1-p))} ${v} Q 80 34 0 34 Q -80 34 ${t(-92+20*(1-p))} ${v} Z" fill="${c}"/>`:``}
    ${h}
    <ellipse cx="0" cy="-12" rx="100" ry="12" fill="none" stroke="${e}" stroke-width="5"/>
    <path d="M 100 -12 l 16 -8" stroke="${e}" stroke-width="5" stroke-linecap="round"/>
    ${_}`)},D=(t,n,i=1,{lit:c=!0}={})=>o(t,n,i,`
  <path d="M -110 -170 H 110" stroke="${e}" stroke-width="8" stroke-linecap="round"/>
  <path d="M -96 -168 L -128 0 M 96 -168 L 128 0 M 0 -168 L 0 -150" stroke="${e}" stroke-width="7" stroke-linecap="round"/>
  <path d="M -74 -178 L 74 -178 L 0 -164 Z" fill="none" stroke="#c9b7a2" stroke-width="7" stroke-linejoin="round"/>
  <path d="M -74 -178 L 74 -178" stroke="#e6d7c6" stroke-width="4"/>
  ${c?s(0,-82,74,`#5b9bd5`):``}
  <rect x="-13" y="-82" width="26" height="72" rx="3" fill="${a}" stroke="${e}" stroke-width="4"/>
  <rect x="-16" y="-58" width="32" height="12" fill="#9aa5ae" stroke="${e}" stroke-width="3"/>
  <path d="M -48 0 Q -48 -14 -34 -14 H 34 Q 48 -14 48 0 Z" fill="${r}" stroke="${e}" stroke-width="4"/>
  <path d="M 48 -6 Q 86 -6 120 -18" fill="none" stroke="#e8823a" stroke-width="10" stroke-linecap="round"/>`),O=(t,n,r=1)=>o(t,n,r,`
  <path d="M -100 -6 Q -100 -36 -60 -36 H 60 Q 100 -36 100 -6 V 10 Q 100 34 70 34 Q 40 34 26 14 Q 14 2 0 2 Q -14 2 -26 14 Q -40 34 -70 34 Q -100 34 -100 10 Z" fill="#d8eefa" fill-opacity="0.8" stroke="${e}" stroke-width="5" stroke-linejoin="round"/>
  <path d="M -84 -18 Q -70 -26 -50 -24 M 30 -24 Q 52 -26 70 -18" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round"/>
  <path d="M -100 -4 L -122 -10 M 100 -4 L 122 -10" stroke="${e}" stroke-width="6" stroke-linecap="round"/>`),k=(t,n,i=1,a=0)=>o(t,n,i,`<g transform="rotate(${a})">
  <path d="M 110 -6 Q 20 -10 -80 -26 Q -100 -28 -104 -16 M 110 6 Q 20 10 -80 26 Q -100 28 -104 16" fill="none" stroke="${r}" stroke-width="9" stroke-linecap="round"/>
  <path d="M 110 -6 Q 20 -10 -80 -26 Q -100 -28 -104 -16 M 110 6 Q 20 10 -80 26 Q -100 28 -104 16" fill="none" stroke="${e}" stroke-width="2" stroke-linecap="round" opacity="0.4"/>
  <circle cx="112" cy="0" r="9" fill="${r}" stroke="${e}" stroke-width="3"/></g>`),A=(n,i,a=1)=>{let s=[];for(let e=-70;e<=70;e+=14)s.push(`<line x1="${e}" y1="-6" x2="${t(e*.92)}" y2="${t(38-Math.abs(e)*.26)}" stroke="#9aa5ae" stroke-width="2"/>`);for(let e=4;e<=34;e+=10)s.push(`<path d="M ${t(-80+e*.7)} ${e} Q 0 ${e+10} ${t(80-e*.7)} ${e}" fill="none" stroke="#9aa5ae" stroke-width="2"/>`);return o(n,i,a,`
    <path d="M -84 -6 Q -80 46 0 48 Q 80 46 84 -6 Z" fill="#f4f6f8" stroke="${e}" stroke-width="4"/>
    ${s.join(``)}
    <ellipse cx="0" cy="-6" rx="84" ry="14" fill="none" stroke="${e}" stroke-width="5"/>
    <path d="M 84 -8 H 150" stroke="${e}" stroke-width="10" stroke-linecap="round"/>
    <path d="M 84 -8 H 150" stroke="${r}" stroke-width="5" stroke-linecap="round"/>`)},j=(n,r,i=1,a=[[f,5,40]],{w:s=90,h:c=50,seed:l=7,shape:u=`round`}={})=>{let d=x(l),p=[];for(let[e,n,r]of a)for(let i=0;i<r;i++){let r=d()*2-1,i=c*(1-r*r),a=t(r*s),o=t(-n-d()*Math.max(0,i-n*2));p.push({px:a,py:o,fill:e,r:n,z:d()})}return p.sort((e,t)=>e.z-t.z),o(n,r,i,p.map(n=>u===`grain`?S(n.px,n.py,n.r,n.fill,Math.round(n.z*180)):n.fill===`#7cbf4a`||n.r>=7?`<circle cx="${n.px}" cy="${n.py}" r="${n.r}" fill="${n.fill}" stroke="${e}" stroke-width="2"/>`:`<ellipse cx="${n.px}" cy="${n.py}" rx="${n.r}" ry="${t(n.r*.55)}" fill="${n.fill}" stroke="${e}" stroke-width="1.5" transform="rotate(${Math.round(n.z*180)} ${n.px} ${n.py})"/>`).join(``))},M=(t,r,i=1,a=0)=>o(t,r,i,`<g transform="rotate(${a})">
  <rect x="-10" y="-84" width="20" height="130" fill="${n}" stroke="${e}" stroke-width="3.5"/>
  <rect x="-10" y="-96" width="20" height="14" fill="#f29aa0" stroke="${e}" stroke-width="3"/>
  <path d="M -10 46 L 0 80 L 10 46 Z" fill="#f2d7b0" stroke="${e}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M -3 70 L 0 80 L 3 70 Z" fill="${e}"/></g>`),N=(e,r,i=30)=>`<g>${Array.from({length:10},(a,o)=>{let s=o*Math.PI/5;return`<line x1="${t(e+Math.cos(s)*(i+8))}" y1="${t(r+Math.sin(s)*(i+8))}" x2="${t(e+Math.cos(s)*(i+22))}" y2="${t(r+Math.sin(s)*(i+22))}" stroke="${n}" stroke-width="5" stroke-linecap="round"/>`}).join(``)}<circle cx="${e}" cy="${r}" r="${i}" fill="#ffd45c" stroke="${n}" stroke-width="4"/></g>`,P=(t,n,i=1,{lid:a=!1,steam:c=!1,soup:l=m,lit:u=!0}={})=>o(t,n,i,`
  ${u?[-50,-18,18,50].map(e=>s(e,34,34,`#5b9bd5`)).join(``):``}
  <rect x="-90" y="34" width="180" height="16" rx="5" fill="${r}" stroke="${e}" stroke-width="3"/>
  <path d="M -96 -110 V -4 Q -96 22 -70 22 H 70 Q 96 22 96 -4 V -110" fill="#c3c9d1" stroke="${e}" stroke-width="5" stroke-linejoin="round"/>
  <path d="M -96 -88 H -120 M 96 -88 H 120" stroke="${e}" stroke-width="9" stroke-linecap="round"/>
  ${a===`on`?``:`<ellipse cx="0" cy="-110" rx="96" ry="16" fill="${l}" stroke="${e}" stroke-width="5"/>`}
  <path d="M -80 -60 V 0" stroke="#ffffff" stroke-width="7" stroke-linecap="round" opacity="0.8"/>
  ${a===`on`?`<path d="M -104 -112 Q 0 -150 104 -112 Z" fill="#b2bac3" stroke="${e}" stroke-width="5" stroke-linejoin="round"/>
    <rect x="-16" y="-150" width="32" height="14" rx="6" fill="${e}"/>`:``}
  ${c?[[-60,-150],[10,-176],[70,-150]].map(([e,t])=>`<path d="M ${e} ${t} q -14 -16 0 -32 q 14 -16 0 -32" fill="none" stroke="#b9c4cd" stroke-width="7" stroke-linecap="round"/>`).join(``):``}`),F=(t,n,r=1)=>o(t,n,r,`
  <path d="M -104 0 Q 0 -40 104 0 Q 0 22 -104 0 Z" fill="#b2bac3" stroke="${e}" stroke-width="5" stroke-linejoin="round"/>
  <rect x="-16" y="-38" width="32" height="14" rx="6" fill="${e}"/>
  ${[-76,-48,-18,12,42,72].map((e,t)=>{let n=10+t%2*6;return`<path d="M ${e} ${n} Q ${e+8} ${n+14} ${e} ${n+20} Q ${e-8} ${n+14} ${e} ${n} Z" fill="${c}" stroke="${i}" stroke-width="2.5"/>`}).join(``)}`);export{P as C,k as D,N as E,D as O,j as S,A as T,T as _,b as a,F as b,d as c,p as d,l as f,w as g,C as h,c as i,g as l,E as m,h as n,y as o,u as p,m as r,v as s,_ as t,f as u,O as v,x as w,M as x,S as y};