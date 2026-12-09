/**
 * SpinSolid — a region turned around the x-axis, in 3D (Year 12 Maths 5, 10 December 2026).
 * Bowen: "so they could understand how the volume of revolutions work".
 *
 * The flat region (between `outer` and the x-axis, or between `outer` and `inner`) stands
 * up in the plane of the page; Turn sweeps it around the x-axis and the solid builds behind
 * it, so the student sees where the solid comes from. Drag the picture to look from another
 * side. Slice cuts the solid at one x: a disc of radius R = outer(x), or a ring with a hole
 * of radius r = inner(x), which is why the volume is π∫R² dx, or π∫(R² − r²) dx and never
 * π∫(R − r)² dx. Nothing here is a number the student is asked for.
 *
 *   outer, inner   (x) => radius; inner is optional (a washer when given)
 *   from, to       the ends of the region
 *   labels         { outer, inner }: the curves' names for the radius lines ('y = √x'), optional
 *   slice          offer the slice (default true); autoPlay turns it once on first sight
 *   lang           'en' | 'he'
 *
 * Drawn on a canvas (thousands of shaded faces, sorted far to near, redrawn as it turns).
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import { Play, Scissors, RotateCcw } from 'lucide-react';
import { tr } from '../../utils/lang';

const W = 640;
// The canvas is 640 × 340, or 640 × 440 for a short, fat solid, so either fills its frame.
const heightFor = (len, rMax) => (len < 2.4 * rMax ? 440 : 340);
const NX = 36;
const NT = 44;
const TEAL = [20, 184, 166];
const TEAL_DARK = [13, 148, 136];
const AMBER = [245, 158, 11];
const BLADE = [45, 212, 191];
const SLICE = '#f97316';
const INK = '#1e293b';
const FONT = 'Inter, system-ui, sans-serif';
const LIGHT = (() => { const v = [-0.3, 0.55, 0.78]; const n = Math.hypot(...v); return v.map((c) => c / n); })();

const reduced = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

export default function SpinSolid({ outer, inner = null, from, to, labels = {}, slice = true, autoPlay = false, lang = 'en' }) {
  const canvas = useRef(null);
  const [spin, setSpin] = useState(() => (autoPlay && !reduced() ? 0 : 360));
  const [yaw, setYaw] = useState(-28);
  const [pitch, setPitch] = useState(18);
  const [cut, setCut] = useState(false);
  const [sx, setSx] = useState((from + to) / 2);
  const play = useRef(null);
  const drag = useRef(null);

  // the radii along the region, sampled once
  const samples = useMemo(() => {
    const xs = [];
    for (let i = 0; i <= NX; i += 1) {
      const x = from + ((to - from) * i) / NX;
      const R = Math.max(0, outer(x) || 0);
      const r = inner ? Math.max(0, Math.min(R, inner(x) || 0)) : 0;
      xs.push({ x, R, r });
    }
    const d = (k, i) => {
      const a = xs[Math.max(0, i - 1)];
      const b = xs[Math.min(NX, i + 1)];
      return (b[k] - a[k]) / (b.x - a.x);
    };
    xs.forEach((p, i) => { p.dR = d('R', i); p.dr = d('r', i); });
    const rMax = Math.max(1e-6, ...xs.map((p) => p.R));
    return { xs, rMax, H: heightFor(to - from, rMax) };
  }, [outer, inner, from, to]);

  const turn = (target = 360, ms = 2600) => {
    cancelAnimationFrame(play.current);
    const startAt = spin >= 359.5 ? 0 : spin;
    if (reduced()) { setSpin(target); return; }
    const t0 = performance.now();
    const tick = (now) => {
      const u = Math.min(1, (now - t0) / ms);
      const e = u < 0.5 ? 2 * u * u : 1 - ((-2 * u + 2) ** 2) / 2;
      setSpin(startAt + (target - startAt) * e);
      if (u < 1) play.current = requestAnimationFrame(tick);
    };
    play.current = requestAnimationFrame(tick);
  };
  // turn it once when it first appears
  useEffect(() => {
    if (autoPlay && !reduced()) { const id = setTimeout(() => turn(360), 450); return () => { clearTimeout(id); cancelAnimationFrame(play.current); }; }
    return () => cancelAnimationFrame(play.current);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps -- once, on first sight

  useEffect(() => {
    const cv = canvas.current;
    if (!cv) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const H = samples.H;
    if (cv.width !== W * dpr || cv.height !== H * dpr) { cv.width = W * dpr; cv.height = H * dpr; }
    const ctx = cv.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw(ctx, { samples, from, to, spin, yaw, pitch, cut, sx, outer, inner, labels, lang });
  }, [samples, from, to, spin, yaw, pitch, cut, sx, outer, inner, labels, lang]);

  const down = (e) => { drag.current = { x: e.clientX, y: e.clientY, yaw, pitch }; e.currentTarget.setPointerCapture?.(e.pointerId); };
  const move = (e) => {
    if (!drag.current) return;
    const d = drag.current;
    setYaw(Math.max(-75, Math.min(75, d.yaw + (e.clientX - d.x) * 0.45)));
    setPitch(Math.max(-8, Math.min(55, d.pitch + (e.clientY - d.y) * 0.3)));
  };
  const up = () => { drag.current = null; };

  const washer = !!inner;
  const btn = 'inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border-2 border-b-[4px] text-xs font-black uppercase tracking-widest transition-all active:border-b-2 active:translate-y-[2px]';
  return (
    <div dir="ltr" className="w-full rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-white shadow-sm overflow-hidden">
      <canvas ref={canvas} className="w-full h-auto block touch-none cursor-grab active:cursor-grabbing" style={{ aspectRatio: `${W} / ${samples.H}` }}
        onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
        role="img" aria-label={tr(lang, 'The region turned around the x-axis', null, null, 'התחום מסתובב סביב ציר ה-x')} />
      <div className="px-3 py-2.5 border-t-2 border-slate-100 bg-slate-50 flex flex-wrap items-center gap-x-3 gap-y-2" dir={lang === 'he' ? 'rtl' : 'ltr'}>
        <button type="button" onClick={() => turn(360)} className={`${btn} text-white border-[#0b4f4a]`} style={{ backgroundColor: '#0f766e' }}>
          {spin >= 359.5 ? <RotateCcw className="w-4 h-4" strokeWidth={3} /> : <Play className="w-4 h-4" strokeWidth={3} />}
          {spin >= 359.5 ? tr(lang, 'Turn again', null, null, 'סובבו שוב') : tr(lang, 'Turn it', null, null, 'סובבו')}
        </button>
        <label className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-slate-500 min-w-[9rem] flex-1">
          {tr(lang, 'Turn', null, null, 'סיבוב')}
          <input type="range" min="0" max="360" step="1" value={Math.round(spin)} dir="ltr"
            onChange={(e) => { cancelAnimationFrame(play.current); setSpin(Number(e.target.value)); }} className="flex-1 accent-teal-700" />
          <span className="w-10 text-end tabular-nums text-slate-700">{Math.round(spin)}°</span>
        </label>
        {slice && (
          <>
            <button type="button" onClick={() => { setCut((c) => !c); if (spin < 359.5) turn(360, 900); }}
              className={`${btn} ${cut ? 'text-white border-[#c2410c]' : 'text-orange-700 bg-white border-orange-200 hover:bg-orange-50'}`} style={cut ? { backgroundColor: SLICE } : undefined}>
              <Scissors className="w-4 h-4" strokeWidth={3} /> {tr(lang, 'Slice', null, null, 'חתך')}
            </button>
            {cut && (
              <label className="basis-full flex items-center gap-2 text-xs font-black uppercase tracking-widest text-slate-500">
                {tr(lang, 'Move the slice', null, null, 'הזיזו את החתך')}
                <input type="range" min={from} max={to} step={(to - from) / 200} value={sx} dir="ltr"
                  onChange={(e) => setSx(Number(e.target.value))} className="flex-1 accent-orange-600" />
              </label>
            )}
          </>
        )}
      </div>
      {cut && (
        <p className="px-3 pb-2.5 bg-slate-50 text-sm font-bold text-slate-600" dir={lang === 'he' ? 'rtl' : 'ltr'}>
          {washer
            ? tr(lang, 'The slice is a ring: a disc of radius R with a hole of radius r. Its area is πR² − πr².', null, null, 'החתך הוא טבעת: עיגול ברדיוס R עם חור ברדיוס r. השטח שלה הוא πR² − πr².')
            : tr(lang, 'The slice is a disc of radius R = y. Its area is πR², so πy².', null, null, 'החתך הוא עיגול ברדיוס R = y. השטח שלו הוא πR², כלומר πy².')}
        </p>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ drawing */

function draw(ctx, o) {
  const { samples, from, to, spin, yaw, pitch, cut, sx, outer, inner, labels, lang } = o;
  const { xs, rMax, H } = samples;
  const Phi = (Math.max(0, Math.min(360, spin)) * Math.PI) / 180;
  const cy0 = Math.cos((yaw * Math.PI) / 180);
  const sy0 = Math.sin((yaw * Math.PI) / 180);
  const cp = Math.cos((pitch * Math.PI) / 180);
  const sp = Math.sin((pitch * Math.PI) / 180);
  const xc = (from + to) / 2;
  const len = to - from;
  const s = Math.min((W * 0.74) / (len * Math.abs(cy0) + 2 * rMax * Math.abs(sy0)), (H * 0.8) / (2 * rMax + len * Math.abs(sy0) * sp));
  const cx = W / 2;
  const cy = H / 2 + 6;

  const rot = (x, y, z) => {
    const x1 = x * cy0 + z * sy0;
    const z1 = -x * sy0 + z * cy0;
    return [x1, y * cp - z1 * sp, y * sp + z1 * cp];
  };
  const P = (x, rad, t) => {
    // turning away from the viewer (z < 0), so the flat region stays in front while the solid builds behind it
    const [a, b, c] = rot(x - xc, rad * Math.cos(t), -rad * Math.sin(t));
    return [cx + s * a, cy - s * b, c];
  };
  const shade = (base, n, inside = false, alpha = 1) => {
    let [nx, ny, nz] = rot(n[0], n[1], n[2]);
    const m = Math.hypot(nx, ny, nz) || 1;
    nx /= m; ny /= m; nz /= m;
    let dim = 1;
    if (nz < 0) { nx = -nx; ny = -ny; nz = -nz; dim = 0.82; }
    if (inside) dim *= 0.92;
    const lit = 0.46 + 0.56 * Math.max(0, nx * LIGHT[0] + ny * LIGHT[1] + nz * LIGHT[2]);
    const spec = Math.max(0, nz * 0.9 + ny * 0.3) ** 18 * 0.25;
    const c = base.map((v) => Math.round(Math.min(255, v * lit * dim + 255 * spec)));
    return `rgba(${c[0]},${c[1]},${c[2]},${alpha})`;
  };

  const faces = [];
  const nt = Math.max(1, Math.ceil((NT * Phi) / (2 * Math.PI)));
  const ts = Array.from({ length: nt + 1 }, (_, j) => (Phi * j) / nt);
  const ghost = cut ? 0.28 : 1;
  const quad = (pts, fill, stroke) => {
    const depth = (pts[0][2] + pts[1][2] + pts[2][2] + pts[3][2]) / 4;
    faces.push({ pts, fill, stroke, depth });
  };

  if (Phi > 0.001) {
    for (let i = 0; i < NX; i += 1) {
      const a = xs[i];
      const b = xs[i + 1];
      for (let j = 0; j < nt; j += 1) {
        const t0 = ts[j];
        const t1 = ts[j + 1];
        const tm = (t0 + t1) / 2;
        const fill = shade(TEAL, [-(a.dR + b.dR) / 2, Math.cos(tm), -Math.sin(tm)], false, ghost);
        quad([P(a.x, a.R, t0), P(b.x, b.R, t0), P(b.x, b.R, t1), P(a.x, a.R, t1)], fill);
        if (inner && (a.r > 1e-6 || b.r > 1e-6)) {
          const fin = shade(AMBER, [(a.dr + b.dr) / 2, -Math.cos(tm), Math.sin(tm)], true, ghost);
          quad([P(a.x, a.r, t0), P(b.x, b.r, t0), P(b.x, b.r, t1), P(a.x, a.r, t1)], fin);
        }
      }
    }
    // the two ends: a disc, or a ring when there is a hole
    for (const end of [xs[0], xs[NX]]) {
      if (end.R - end.r < 1e-6) continue;
      const nxv = end === xs[0] ? -1 : 1;
      for (let j = 0; j < nt; j += 1) {
        const fill = shade(TEAL_DARK, [nxv, 0, 0], false, ghost);
        quad([P(end.x, end.r, ts[j]), P(end.x, end.R, ts[j]), P(end.x, end.R, ts[j + 1]), P(end.x, end.r, ts[j + 1])], fill);
      }
    }
  }
  // the flat region: where it started, and where it is now (the blade that sweeps)
  const blades = Phi < 2 * Math.PI - 0.001 ? [0, Phi] : [];
  for (const t of blades) {
    for (let i = 0; i < NX; i += 1) {
      const a = xs[i];
      const b = xs[i + 1];
      const fill = shade(BLADE, [0, Math.sin(t), Math.cos(t)], false, t === 0 && Phi > 0.001 ? 0.55 * ghost : 0.88 * ghost);
      quad([P(a.x, a.r, t), P(b.x, b.r, t), P(b.x, b.R, t), P(a.x, a.R, t)], fill, 'blade');
    }
  }

  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, W, H);

  // the x-axis behind the solid
  const axL = P(from - len * 0.12, 0, 0);
  const axR = P(to + len * 0.16, 0, 0);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(axL[0], axL[1]); ctx.lineTo(axR[0], axR[1]); ctx.stroke();

  faces.sort((p, q) => p.depth - q.depth);
  for (const f of faces) {
    ctx.beginPath();
    ctx.moveTo(f.pts[0][0], f.pts[0][1]);
    for (let k = 1; k < 4; k += 1) ctx.lineTo(f.pts[k][0], f.pts[k][1]);
    ctx.closePath();
    ctx.fillStyle = f.fill;
    ctx.fill();
    ctx.strokeStyle = f.fill;
    ctx.lineWidth = 0.6;
    ctx.stroke();
  }

  // the edges of the region where it started and where it is now, drawn crisp so the sweep reads
  blades.forEach((t, k) => {
    ctx.strokeStyle = k === blades.length - 1 ? 'rgba(15,118,110,0.95)' : 'rgba(15,118,110,0.6)';
    ctx.lineWidth = k === blades.length - 1 ? 2.4 : 1.6;
    ctx.beginPath();
    xs.forEach((p, i) => { const q = P(p.x, p.R, t); if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); });
    [...xs].reverse().forEach((p) => { const q = P(p.x, p.r, t); ctx.lineTo(q[0], q[1]); });
    ctx.closePath();
    ctx.stroke();
  });

  // the axis again on top, dashed through the solid, and its arrow
  ctx.save();
  ctx.setLineDash([6, 5]);
  ctx.strokeStyle = 'rgba(30,41,59,0.55)';
  ctx.lineWidth = 1.6;
  const a0 = P(from, 0, 0);
  const a1 = P(to, 0, 0);
  ctx.beginPath(); ctx.moveTo(a0[0], a0[1]); ctx.lineTo(a1[0], a1[1]); ctx.stroke();
  ctx.restore();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(a1[0], a1[1]); ctx.lineTo(axR[0], axR[1]); ctx.stroke();
  const ang = Math.atan2(axR[1] - axL[1], axR[0] - axL[0]);
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.moveTo(axR[0], axR[1]);
  ctx.lineTo(axR[0] - 11 * Math.cos(ang - 0.4), axR[1] - 11 * Math.sin(ang - 0.4));
  ctx.lineTo(axR[0] - 11 * Math.cos(ang + 0.4), axR[1] - 11 * Math.sin(ang + 0.4));
  ctx.closePath(); ctx.fill();
  ctx.font = `italic 800 16px ${FONT}`;
  ctx.fillText('x', axR[0] + 6, axR[1] + 5);

  // the slice: a disc or a ring at x = sx, with its radii
  if (cut) {
    const R = Math.max(0, outer(sx) || 0);
    const r = inner ? Math.max(0, Math.min(R, inner(sx) || 0)) : 0;
    const ring = (rad) => Array.from({ length: 73 }, (_, j) => P(sx, rad, (2 * Math.PI * j) / 72));
    const out = ring(R);
    ctx.beginPath();
    out.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])));
    ctx.closePath();
    if (r > 1e-6) {
      const hole = ring(r).reverse();
      hole.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])));
      ctx.closePath();
    }
    ctx.fillStyle = 'rgba(249,115,22,0.82)';
    ctx.fill('evenodd');
    ctx.strokeStyle = '#c2410c';
    ctx.lineWidth = 2;
    ctx.stroke();
    const c0 = P(sx, 0, 0);
    const top = P(sx, R, 0);
    const label = (text, q, color, dy) => {
      ctx.font = `800 15px ${FONT}`;
      ctx.lineWidth = 4;
      ctx.strokeStyle = '#ffffff';
      ctx.strokeText(text, q[0] + 16, q[1] + dy);
      ctx.fillStyle = color;
      ctx.fillText(text, q[0] + 16, q[1] + dy);
    };
    ctx.strokeStyle = '#7c2d12';
    ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(c0[0], c0[1]); ctx.lineTo(top[0], top[1]); ctx.stroke();
    label(`R${labels.outer ? ` : ${labels.outer}` : ''}`, [(c0[0] + top[0]) / 2, (c0[1] + top[1]) / 2], '#7c2d12', 0);
    if (r > 1e-6) {
      const bot = P(sx, r, Math.PI);
      ctx.strokeStyle = '#92400e';
      ctx.beginPath(); ctx.moveTo(c0[0], c0[1]); ctx.lineTo(bot[0], bot[1]); ctx.stroke();
      label(`r${labels.inner ? ` : ${labels.inner}` : ''}`, [(c0[0] + bot[0]) / 2, (c0[1] + bot[1]) / 2], '#92400e', 6);
    }
    ctx.beginPath(); ctx.arc(c0[0], c0[1], 3.5, 0, 2 * Math.PI); ctx.fillStyle = INK; ctx.fill();
  }

  // a corner note while it is still turning
  if (Phi < 2 * Math.PI - 0.001) {
    ctx.font = `800 13px ${FONT}`;
    ctx.fillStyle = '#64748b';
    ctx.textAlign = lang === 'he' ? 'right' : 'left';
    ctx.fillText(Phi < 0.001 ? tr(lang, 'The region, before it turns', null, null, 'התחום, לפני הסיבוב') : tr(lang, 'Turning around the x-axis…', null, null, 'מסתובב סביב ציר ה-x…'), lang === 'he' ? W - 14 : 14, 22);
    ctx.textAlign = 'left';
  }
}
