// A sample project, tried 2,000 times. Each pencil line is one way it could go.
import { gsap } from 'gsap';
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

const TASKS = [
  { n: 'Brief into plan', r: [3, 5, 9] },
  { n: 'Design', r: [4, 6, 10] },
  { n: 'Build the core', r: [8, 12, 20] },
  { n: 'Test with users', r: [3, 5, 9] },
  { n: 'Fix and polish', r: [3, 4, 8] },
  { n: 'Launch', r: [1, 2, 4] },
];
const RUNS = 2000;
const SLIP_TASK = 2;
const LEAVE_AFTER = 1;

function mulberry(a) { return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const tri = (u, [a, m, b]) => { const f = (m - a) / (b - a); return u < f ? a + Math.sqrt(u * (b - a) * (m - a)) : b - Math.sqrt((1 - u) * (b - a) * (b - m)); };

function startMonday() { const d = new Date(); d.setHours(12, 0, 0, 0); do d.setDate(d.getDate() + 1); while (d.getDay() !== 1); return d; }
function addWork(d, n) { const x = new Date(d); let k = Math.round(n); while (k > 0) { x.setDate(x.getDate() + 1); if (x.getDay() % 6) k--; } return x; }
const fmt = (d) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });

export function initForecast(root) {
  const cv = root.querySelector('canvas'), slip = root.querySelector('#slip'), leave = root.querySelector('#leave'), out = root.querySelector('#fread'), slipv = root.querySelector('#slipv');
  const dpr = Math.min(devicePixelRatio || 1, 2), W = 1000, H = 520;
  cv.width = W * dpr; cv.height = H * dpr;
  const ctx = cv.getContext('2d'); ctx.scale(dpr, dpr);
  const rnd = mulberry(7);
  const U = Array.from({ length: RUNS }, () => TASKS.map(() => rnd()));
  const base = startMonday();
  const L = 150, R = 30, T = 24, B = 96, DOM = 80, rowH = (H - T - B) / TASKS.length;
  const X = (d) => L + (d / DOM) * (W - L - R), Y = (i) => T + (i + .5) * rowH;
  let shown = reduce ? RUNS : 0;

  function runs() {
    const s = +slip.value, lv = leave.checked ? 5 : 0;
    return U.map((u) => { let t = 0; return TASKS.map((k, i) => { t += tri(u[i], k.r) + (i === SLIP_TASK ? s : 0) + (i === LEAVE_AFTER ? lv : 0); return t; }); });
  }
  function draw() {
    const rs = runs(), fin = rs.map((r) => r[r.length - 1]).sort((a, b) => a - b);
    const q = (p) => fin[Math.floor(p * (RUNS - 1))];
    ctx.clearRect(0, 0, W, H);
    ctx.font = '13px Inter, sans-serif'; ctx.textBaseline = 'middle';
    TASKS.forEach((k, i) => {
      ctx.fillStyle = i === SLIP_TASK && +slip.value > 0 ? '#e0364f' : '#8a8d93';
      ctx.fillText(k.n + (i === SLIP_TASK && +slip.value > 0 ? `  +${slip.value}d` : ''), 8, Y(i));
      ctx.strokeStyle = 'rgba(255,255,255,.09)'; ctx.beginPath(); ctx.moveTo(L, Y(i)); ctx.lineTo(W - R, Y(i)); ctx.stroke();
    });
    ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(138,141,147,.09)';
    for (let n = 0; n < shown; n++) {
      const r = rs[n]; ctx.beginPath(); let px = X(0), py = Y(0); ctx.moveTo(px, py);
      for (let i = 0; i < r.length; i++) { const x = X(r[i]), y = Y(i), mx = (px + x) / 2; ctx.bezierCurveTo(mx, py, mx, y, x, y); px = x; py = y; }
      ctx.stroke();
    }
    // spread of finish days along the bottom
    const bins = new Array(40).fill(0), lo = 0, step = DOM / 40;
    fin.forEach((v) => bins[Math.min(39, Math.floor((v - lo) / step))]++);
    const mx = Math.max(...bins);
    ctx.fillStyle = 'rgba(200,16,46,.55)';
    bins.forEach((b, i) => { const h = (b / mx) * 52; ctx.fillRect(X(i * step) + 1, H - B + 62 - h, X(step) - X(0) - 2, h); });
    const p50 = q(.5), p80 = q(.8);
    [[p50, '#f1eee8', 'half the time'], [p80, '#e0364f', '8 in 10']].forEach(([v, c, t], k) => {
      ctx.strokeStyle = c; ctx.lineWidth = 2; ctx.setLineDash([6, 5]); ctx.beginPath(); ctx.moveTo(X(v), T); ctx.lineTo(X(v), H - B + 62); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = c; ctx.font = '600 20px Caveat, cursive'; ctx.textAlign = k ? 'left' : 'right'; ctx.fillText(`${t}: ${fmt(addWork(base, v))}`, X(v) + (k ? 8 : -8), T + 10 + k * 22); ctx.textAlign = 'left';
    });
    ctx.fillStyle = '#8a8d93'; ctx.font = '12px Inter, sans-serif';
    ctx.fillText('start ' + fmt(base), L, H - 18); ctx.textAlign = 'right'; ctx.fillText('working days →', W - R, H - 18); ctx.textAlign = 'left';
    out.textContent = `Half the time it's done by ${fmt(addWork(base, p50))}. Eight times in ten, by ${fmt(addWork(base, p80))}.`;
  }
  const refresh = () => { slipv.textContent = slip.value + (+slip.value === 1 ? ' day' : ' days'); draw(); };
  slip.addEventListener('input', refresh); leave.addEventListener('change', refresh);
  refresh();
  if (!reduce) {
    const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; io.disconnect(); const o = { n: 0 }; gsap.to(o, { n: RUNS, duration: 2.2, ease: 'power2.out', onUpdate: () => { shown = Math.floor(o.n); draw(); } }); }, { threshold: .4 });
    io.observe(cv);
  }
}
