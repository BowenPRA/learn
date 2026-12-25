// The Earth painted by the graphics card, from the classroom deck's NASA picture (earth.jpg) and
// its map of which piece of land is which (blocks.png). The idea is the deck's (landgl.js, which
// 6.3, 6.4 and 6.5 use); this one is the unit's own because here every piece of land can have its
// own turn (a jigsaw), its own tint, and the ball has light and a thin blue rim of air.
//
//   openEarth(canvas)  → { draw(view), close() }, or null without WebGL
//   view { ball: null | [lon, lat], cx, cy, r, scale, left, top, turns, only, tint, lit, sea, deep, out }
//     turns   { BLOCK: quaternion }   (turns.js)
//     tint    { BLOCK: [red, green, blue, how much] }, 0 to 1
//   pictures(views, w, h)   still pictures of several views, drawn once: a promise of image addresses
import earthPic from '../../../../../../classroom/content/y7-science/U06_3/images/earth.jpg'
import blocksPic from '../../../../../../classroom/content/y7-science/U06_3/images/blocks.png'
import { BLOCKS, RINGS, STILL } from './turns.js'

const N = BLOCKS.length
// A circle on the ball round each piece, so most pieces can be skipped at most points.
const CAPS = BLOCKS.map((b) => {
  const all = RINGS[b].flat()
  let c = all.reduce((s, v) => [s[0] + v[0], s[1] + v[1], s[2] + v[2]], [0, 0, 0])
  const m = Math.hypot(...c) || 1
  c = c.map((v) => v / m)
  const far = Math.min(...all.map((v) => v[0] * c[0] + v[1] * c[1] + v[2] * c[2]))
  return [...c, Math.cos(Math.min(Math.PI, Math.acos(Math.max(-1, Math.min(1, far))) + 0.09))]
})

const VERT = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'
const FRAG = `precision highp float;
uniform vec2 uOff;uniform float uScale,uTall,uLit;uniform int uKind;uniform vec3 uC;uniform vec3 uE,uN,uF;
uniform vec4 uQ[${N}];uniform vec4 uCap[${N}];uniform vec4 uTint[${N}];uniform sampler2D uTex,uId;uniform vec3 uSea,uDeep,uOut;
const float PI=3.14159265;const vec2 S=vec2(2048.,1024.);
vec3 turn(vec4 q,vec3 v){vec3 t=2.*cross(q.yzw,v);return v+q.x*t+cross(q.yzw,t);}
float is(vec2 c,float id){float g=texture2D(uId,(c+.5)/S).r*255.;return step(abs(g-id),5.);}
float cover(vec2 uv,float id){vec2 q=uv*S-.5;vec2 a=floor(q),f=q-a;
  return mix(mix(is(a,id),is(a+vec2(1,0),id),f.x),mix(is(a+vec2(0,1),id),is(a+vec2(1,1),id),f.x),f.y);}
vec3 ground(vec3 v,vec3 sea){
  vec3 sum=vec3(0.);float all=0.;
  for(int i=0;i<${N};i++){
    vec4 cap=uCap[i];if(cap.w>1.5)continue;
    vec3 u=turn(uQ[i],v);if(dot(u,cap.xyz)<cap.w)continue;
    vec2 uv=vec2(atan(u.y,u.x)/(2.*PI)+.5,.5-asin(clamp(u.z,-1.,1.))/PI);
    float a=cover(uv,float(i+1)*12.);
    if(a>0.){sum+=a*mix(texture2D(uTex,uv).rgb,uTint[i].rgb,uTint[i].a);all+=a;}
  }
  return mix(sea,all>0.?sum/all:vec3(0.),min(1.,all));
}
void main(){
  vec2 px=vec2(gl_FragCoord.x,uTall-gl_FragCoord.y);
  vec2 p=((px-uOff)/uScale-uC.xy)/uC.z;p.y=-p.y;
  if(uKind==0){ // the oval map (Hammer)
    float a=p.x,b=p.y*2.;float r2=a*a+b*b;
    float edge=clamp((1.-sqrt(r2))*uC.z*uScale*.5+.5,0.,1.);
    if(r2>1.02){gl_FragColor=vec4(uOut,1.);return;}
    float k=min(1.,1./sqrt(max(r2,1e-6)));if(r2>1.){a*=k;b*=k;}
    float z=sqrt(max(0.,1.-a*a*.5-b*b*.5));
    float lat=asin(clamp(1.41421356*b*z,-1.,1.));float lon=2.*atan(1.41421356*a*z,2.*z*z-1.);
    vec3 v=vec3(cos(lat)*cos(lon),cos(lat)*sin(lon),sin(lat));
    gl_FragColor=vec4(mix(uOut,ground(v,mix(uSea,uDeep,r2*r2)),edge),1.);return;
  }
  float r2=dot(p,p);float far=sqrt(r2);float edge=clamp((1.-far)*uC.z*uScale+.5,0.,1.);
  float glow=clamp(1.-(far-1.)/.075,0.,1.);vec3 air=mix(uOut,vec3(.36,.66,1.),uLit*glow*glow*.6);
  if(r2>1.02){gl_FragColor=vec4(air,1.);return;}
  float up=sqrt(max(0.,1.-r2));
  float light=mix(1.,.42+.66*clamp(dot(normalize(vec3(-.35,.45,.85)),vec3(p.x,p.y,up)),0.,1.),uLit);
  gl_FragColor=vec4(mix(air,ground(p.x*uE+p.y*uN+up*uF,mix(uSea,uDeep,r2*r2))*light,edge),1.);
}`

const load = (src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src })
const rgb = (h) => [1, 3, 5].map((k) => parseInt(h.slice(k, k + 2), 16) / 255)

export async function openEarth(canvas) {
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false, preserveDrawingBuffer: true })
  if (!gl) return null
  const shader = (type, text) => { const s = gl.createShader(type); gl.shaderSource(s, text); gl.compileShader(s); return s }
  const prog = gl.createProgram()
  gl.attachShader(prog, shader(gl.VERTEX_SHADER, VERT)); gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FRAG))
  gl.linkProgram(prog)
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null
  gl.useProgram(prog)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  const at = gl.getAttribLocation(prog, 'p')
  gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0)
  const [earth, blocks] = await Promise.all([load(earthPic), load(blocksPic)])
  const texture = (n, image, filter) => {
    gl.activeTexture(gl.TEXTURE0 + n); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
    gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
  }
  texture(0, earth, gl.LINEAR); texture(1, blocks, gl.NEAREST)
  const U = Object.fromEntries(['uOff', 'uScale', 'uTall', 'uLit', 'uKind', 'uC', 'uE', 'uN', 'uF', 'uQ', 'uCap', 'uTint', 'uTex', 'uId', 'uSea', 'uDeep', 'uOut'].map((n) => [n, gl.getUniformLocation(prog, n)]))
  gl.uniform1i(U.uTex, 0); gl.uniform1i(U.uId, 1)
  const q = new Float32Array(N * 4)
  const cap = new Float32Array(N * 4)
  const tints = new Float32Array(N * 4)
  return {
    draw({ ball, cx, cy, r, scale, left, top, turns, only, tint = {}, lit = 0, sea = '#1d6fa3', deep = '#0d3b63', out = '#0b1a2a' }) {
      BLOCKS.forEach((b, i) => {
        const [w, x, y, z] = turns[b] || STILL
        q.set([w, -x, -y, -z], i * 4)
        cap.set([CAPS[i][0], CAPS[i][1], CAPS[i][2], turns[b] && (!only || only.includes(b)) ? CAPS[i][3] : 2], i * 4)
        tints.set(tint[b] || [0, 0, 0, 0], i * 4)
      })
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform2f(U.uOff, left, top); gl.uniform1f(U.uScale, scale); gl.uniform1f(U.uTall, canvas.height); gl.uniform1f(U.uLit, lit)
      gl.uniform1i(U.uKind, ball ? 1 : 0); gl.uniform3f(U.uC, cx, cy, r)
      if (ball) {
        const [lo, la] = ball.map((v) => (v * Math.PI) / 180)
        gl.uniform3f(U.uF, Math.cos(la) * Math.cos(lo), Math.cos(la) * Math.sin(lo), Math.sin(la))
        gl.uniform3f(U.uE, -Math.sin(lo), Math.cos(lo), 0)
        gl.uniform3f(U.uN, -Math.sin(la) * Math.cos(lo), -Math.sin(la) * Math.sin(lo), Math.cos(la))
      }
      gl.uniform4fv(U.uQ, q); gl.uniform4fv(U.uCap, cap); gl.uniform4fv(U.uTint, tints)
      gl.uniform3fv(U.uSea, rgb(sea)); gl.uniform3fv(U.uDeep, rgb(deep)); gl.uniform3fv(U.uOut, rgb(out))
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    },
    close: () => gl.getExtension('WEBGL_lose_context')?.loseContext(),
  }
}

const kept = new Map()
/** Still pictures of several views, each `w` by `h`; kept, so asking again is free. */
export function pictures(name, views, w, h) {
  if (!kept.has(name)) {
    kept.set(name, (async () => {
      const canvas = document.createElement('canvas')
      canvas.width = w; canvas.height = h
      const land = await openEarth(canvas)
      if (!land) return null
      const list = views.map((v) => { land.draw({ scale: 1, left: 0, top: 0, ...v }); return canvas.toDataURL('image/jpeg', 0.88) })
      land.close()
      return list
    })().catch(() => null))
  }
  return kept.get(name)
}
