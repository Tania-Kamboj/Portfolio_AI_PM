import './style.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
import { initForecast } from './forecast.js';
import { initNav } from './nav.js';

initNav();
gsap.registerPlugin(ScrollTrigger, SplitText);
gsap.ticker.lagSmoothing(0);
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const desk = () => matchMedia('(min-width: 901px)').matches;

/* ── smooth scrolling ── */
let lenis = null;
if (!reduce) {
  lenis = new Lenis({ lerp: .085, wheelMultiplier: .95, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update); window.__lenis = lenis;
  gsap.ticker.add((t) => lenis.raf(t * 1000));
}

/* ── your photo: drop public/tania.webp and it appears in both arches ── */
const probe = new Image();
probe.onload = () => $$('.arch').forEach((a) => { const im = new Image(); im.src = '/tania.webp'; im.alt = 'Tania'; im.decoding = 'async'; a.classList.add('photo'); a.append(im); a.querySelector('.mono-t')?.remove(); });
probe.src = '/tania.webp';

/* ── type and reveals ── */
document.fonts.ready.then(() => {
  if (!reduce) $$('[data-split]').forEach((el) => SplitText.create(el, { type: 'lines', mask: 'lines', autoSplit: true, onSplit: (s) => gsap.from(s.lines, { yPercent: 110, duration: 1.2, stagger: .1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%' }, onComplete: () => (s.masks || []).forEach((m) => { m.style.overflow = 'visible'; }) }) }));
  ScrollTrigger.refresh();
});
ScrollTrigger.batch('.rv', { start: 'top 94%', once: true, onEnter: (els) => els.forEach((el, i) => setTimeout(() => el.classList.add('in'), i * 90)) });


/* ── numbers: each one sits right on its thread ── */
const sg = $('#sgrid');
function placeStats() {
  if (!sg) return;
  const k = sg.clientWidth / 1200, ky = sg.clientHeight / 680;
  $$('.s', sg).forEach((el) => {
    if (!desk()) { el.style.left = el.style.top = ''; return; }
    const [id, f] = el.dataset.c.split(':'), path = $('#arc' + id), pt = path.getPointAtLength(path.getTotalLength() * parseFloat(f));
    const x = pt.x * k, y = pt.y * ky, right = pt.x > 800;
    el.classList.toggle('flip', right);
    el.style.top = (y - el.offsetHeight + 6) + 'px';
    el.style.left = right ? (x - el.offsetWidth) + 'px' : x + 'px';
  });
}
placeStats(); document.fonts.ready.then(placeStats); addEventListener('resize', placeStats);

/* ── hero portrait follows the pointer a little ── */
const portrait = $('#portrait');
if (!reduce && desk()) addEventListener('pointermove', (e) => { if (scrollY > innerHeight) return; const x = (e.clientX / innerWidth - .5), y = (e.clientY / innerHeight - .5); gsap.to(portrait, { x: x * -18, y: y * -10, duration: 1.2, ease: 'power3.out', overwrite: 'auto' }); }, { passive: true });

/* ── the tilted card ── */
const sc = $('#stagecard'), card = $('.card3d');
if (sc && !reduce && desk()) {
  sc.addEventListener('pointermove', (e) => { const r = sc.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; card.style.setProperty('--ry', `${-16 + x * 14}deg`); card.style.setProperty('--rx', `${8 - y * 12}deg`); });
  sc.addEventListener('pointerleave', () => { card.style.setProperty('--ry', '-16deg'); card.style.setProperty('--rx', '8deg'); });
}

/* ── selected work: pinned, the tilted row slides across ── */
const gal = $('#work'), track = $('#track');
let galTween = null;
function buildGallery() {
  galTween?.scrollTrigger?.kill(); galTween?.kill(); galTween = null; gsap.set(track, { clearProps: 'transform,x' });
  if (!desk() || reduce) return;
  const dist = () => Math.max(0, track.scrollWidth - innerWidth + 120);
  galTween = gsap.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: gal, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: .6, invalidateOnRefresh: true } });
  gal.addEventListener('pointermove', (e) => { const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5; track.style.transform = `rotateY(${-14 + x * 6}deg) rotateX(${2 - y * 4}deg)`; }, { passive: true });
}
buildGallery();

/* phone gallery: swipe row with a thin progress line instead of a scrollbar */
const vp3 = $('.viewport3d'), progBar = $('.gal-prog i'), galN = $('#galn');
function galProgress() {
  if (!vp3 || !progBar || desk()) return;
  const max = vp3.scrollWidth - vp3.clientWidth, w = Math.min(1, vp3.clientWidth / vp3.scrollWidth), p = max > 0 ? vp3.scrollLeft / max : 0;
  const n = $$('.wcard', vp3).length;
  progBar.style.width = (w * 100) + '%'; progBar.style.transform = `translateX(${p * (1 / w - 1) * 100}%)`;
  if (galN) galN.textContent = (Math.round(p * (n - 1)) + 1) + ' / ' + n;
}
vp3 && vp3.addEventListener('scroll', galProgress, { passive: true }); addEventListener('resize', galProgress); galProgress();
let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(buildGallery, 250); });


/* ── project index: hover a name, the preview changes ── */
const rowsEl = $$('.idx-row');
if (rowsEl.length) {
  const imgs = $$('.shots img'), idu = $('#idu'), idd = $('#idd'), ido = $('#ido');
  let cur = 0, timer = null, touched = false;
  const show = (i) => {
    if (i === cur) return; cur = i;
    rowsEl.forEach((r, k) => r.classList.toggle('on', k === i)); imgs.forEach((m, k) => m.classList.toggle('on', k === i));
    const r = rowsEl[i]; idu.textContent = r.href.replace(/^https?:\/\//, '');
    ido.href = r.href;
    if (!reduce) gsap.fromTo(idd, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: .6, ease: 'power3.out', overwrite: true });
    idd.textContent = r.dataset.d;
  };
  rowsEl.forEach((r, i) => { r.addEventListener('pointerenter', () => { touched = true; show(i); }); r.addEventListener('focus', () => { touched = true; show(i); }); });
  // until you touch it, it flips through them on its own
  const list = $('#idxlist');
  if (!reduce) {
    const tick = () => { if (!touched) show((cur + 1) % rowsEl.length); };
    ScrollTrigger.create({ trigger: list, start: 'top 80%', end: 'bottom 10%', onToggle: (st) => { clearInterval(timer); if (st.isActive) timer = setInterval(tick, 3800); } });
  }
  const view = $('.idx-view'), br = $('.browser');
  if (desk() && !reduce) view.addEventListener('pointermove', (e) => { const r = view.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; br.style.setProperty('--vy', `${-7 + x * 8}deg`); br.style.setProperty('--vx', `${2 - y * 8}deg`); });
  view.addEventListener('pointerleave', () => { br.style.setProperty('--vy', '-7deg'); br.style.setProperty('--vx', '2deg'); });
}

/* ── the forecast ── */
const fc = $('[data-forecast]'); if (fc) initForecast(fc);

/* ── the stack: bubbles you can drag ── */
const GROUPS = [
  ['b1', ['PRDs', 'User stories', 'Flow specs', 'Roadmaps', 'Priorities', 'User research', 'Usability testing', 'KPIs', 'Funnels', 'Jira', 'Notion', 'Miro', 'Figma']],
  ['b2', ['Prompt design', 'Context design', 'RAG', 'Answer quality checks', 'Human in the loop', 'Agents', 'Guardrails', 'Model choice']],
  ['b3', ['React', 'TypeScript', 'JavaScript', 'Node.js', 'Express', 'REST APIs', 'PostgreSQL', 'MySQL', 'MongoDB', 'Git', 'GitHub']],
  ['b4', ['SQL', 'A/B testing', 'Google Analytics', 'Excel']],
];
const pit = $('#pit');
function bubbles() {
  let W = pit.clientWidth, H = pit.clientHeight; const small = W < 700, items = [];
  let n = 0;
  GROUPS.forEach(([cls, list]) => list.forEach((label) => {
    const el = document.createElement('div'); el.className = 'bub ' + cls; el.textContent = label; el.setAttribute('role', 'img'); el.setAttribute('aria-label', label);
    const r = (small ? 30 : 38) + Math.min(label.length, 14) * (small ? 1.5 : 2.2) + (cls === 'b2' ? 6 : 0);
    el.style.width = el.style.height = r * 2 + 'px'; pit.append(el);
    items.push({ el, r, x: r + Math.random() * (W - r * 2), y: -r * 2 - n++ * 22 - Math.random() * 40, vx: 0, vy: 0, drag: false });
  }));
  let drag = null, last = { x: 0, y: 0 }, running = false, visible = false;
  // the floor follows the pit if the window is resized, so bubbles never sink below it
  new ResizeObserver(() => { W = pit.clientWidth; H = pit.clientHeight; items.forEach((it) => { it.x = Math.min(it.x, W - it.r); it.y = Math.min(it.y, H - it.r); }); }).observe(pit);
  const step = (dt) => {
    items.forEach((b) => { if (!b.drag) { b.vy += 1400 * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.vx *= .995; } });
    for (let it = 0; it < 4; it++) {
      for (let i = 0; i < items.length; i++) for (let j = i + 1; j < items.length; j++) {
        const a = items[i], b = items[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || .01, min = a.r + b.r;
        if (d < min) {
          const o = (min - d) / 2, nx = dx / d, ny = dy / d;
          if (!a.drag) { a.x -= nx * o; a.y -= ny * o; } if (!b.drag) { b.x += nx * o; b.y += ny * o; }
          const rel = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
          if (rel < 0) { const j2 = -rel * .45; if (!a.drag) { a.vx -= nx * j2; a.vy -= ny * j2; } if (!b.drag) { b.vx += nx * j2; b.vy += ny * j2; } }
        }
      }
      items.forEach((b) => {
        if (b.x < b.r) { b.x = b.r; b.vx = Math.abs(b.vx) * .4; } if (b.x > W - b.r) { b.x = W - b.r; b.vx = -Math.abs(b.vx) * .4; }
        if (b.y > H - b.r) { b.y = H - b.r; b.vy = -Math.abs(b.vy) * .25; b.vx *= .96; }
      });
    }
    items.forEach((b) => { b.el.style.transform = `translate(${b.x - b.r}px, ${b.y - b.r}px)`; });
  };
  let t0 = 0;
  const loop = (t) => { if (!visible) { running = false; return; } const real = Math.min((t - t0) / 1000, .12); t0 = t; const n = Math.max(1, Math.ceil(real / .017)); for (let k = 0; k < n; k++) step(real / n); requestAnimationFrame(loop); };
  const start = () => { if (!running) { running = true; t0 = performance.now(); requestAnimationFrame(loop); } };
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start(); }, { threshold: .1 }).observe(pit);
  if (reduce) { items.forEach((b, i) => { b.y = H - b.r - Math.floor(i / 9) * b.r * 1.7; b.x = b.r + (i % 9) * (W - b.r * 2) / 9; }); visible = true; for (let k = 0; k < 30; k++) step(.016); visible = false; }
  pit.addEventListener('pointerdown', (e) => {
    const el = e.target.closest('.bub'); if (!el) return; drag = items.find((b) => b.el === el); drag.drag = true; drag.vx = drag.vy = 0; el.setPointerCapture(e.pointerId); last = { x: e.clientX, y: e.clientY };
  });
  pit.addEventListener('pointermove', (e) => {
    if (!drag) return; const r = pit.getBoundingClientRect(); const nx = clampN(e.clientX - r.left, drag.r, W - drag.r), ny = clampN(e.clientY - r.top, drag.r, H - drag.r);
    drag.vx = (e.clientX - last.x) * 40; drag.vy = (e.clientY - last.y) * 40; last = { x: e.clientX, y: e.clientY }; drag.x = nx; drag.y = ny;
  });
  const up = () => { if (drag) { drag.drag = false; drag = null; } };
  pit.addEventListener('pointerup', up); pit.addEventListener('pointercancel', up);
}
const clampN = (v, a, b) => Math.max(a, Math.min(b, v));
if (pit) bubbles();

/* ── the journey dial ── */
const STOPS = [
  { c: '2022', k: 'Aug 2022', h: 'Started B.Tech', p: 'Computer Science Engineering at Baba Farid Group of Institutions, Punjab.' },
  { c: 'Teams', k: 'Along the way', h: 'Three hackathons', p: 'Core team for 3 national hackathons, 40 teams each. I designed the venue and helped plan and run the days.' },
  { c: '2025', k: 'Mar – May 2025', h: 'Front-end intern', p: 'At SoftAir Technology, remote. I turned Figma designs into working pages with a team of 8 to 9 engineers and designers.' },
  { c: 'AbKya', k: 'Built alone', h: 'AbKya', p: 'A career guide for students, from the first question to a live site, with an assistant that answers in English and Hinglish.' },
  { c: 'Taana', k: 'Built alone', h: 'Taana', p: 'A planning tool where the AI suggests and a person approves, with a forecast that tries 2,000 possible futures.' },
  { c: '2026', k: 'June 2026', h: 'Graduated, and looking', p: 'Now looking for an AI product manager role, anywhere.' },
];
const dial = $('#dial');
if (dial) {
  const NS = 'http://www.w3.org/2000/svg', R = 190, C = 2 * Math.PI * R, SPAN = 300, A0 = 120; // arc starts bottom-left and sweeps clockwise
  const pt = (deg, r) => { const a = (deg - 90) * Math.PI / 180; return [250 + Math.cos(a) * r, 250 + Math.sin(a) * r]; };
  const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('viewBox', '0 0 500 500');
  const add = (tag, at, parent = svg) => { const e = document.createElementNS(NS, tag); Object.entries(at).forEach(([k, v]) => e.setAttribute(k, v)); parent.append(e); return e; };
  for (let i = 0; i <= 60; i++) { const d = A0 + (SPAN * i) / 60, [x1, y1] = pt(d, R + 14), [x2, y2] = pt(d, R + (i % 5 ? 22 : 30)); add('line', { x1, y1, x2, y2, class: 'tick' }); }
  const base = add('path', { d: arcPath(A0, A0 + SPAN, R), class: 'ring' });
  const prog = add('path', { d: arcPath(A0, A0 + SPAN, R), class: 'prog' }); prog.style.strokeDasharray = `${(C * SPAN) / 360}`; prog.style.strokeDashoffset = `${(C * SPAN) / 360}`;
  const nodes = STOPS.map((s, i) => { const d = A0 + (SPAN * i) / (STOPS.length - 1), [cx, cy] = pt(d, R); const n = add('circle', { cx, cy, r: 11, class: 'node', tabindex: 0, role: 'button', 'aria-label': s.h }); n.addEventListener('click', () => go(i)); n.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(i); } }); return n; });
  dial.append(svg);
  const mid = document.createElement('div'); mid.className = 'dial-c'; mid.innerHTML = '<b id="dc"></b><span id="dn"></span>'; dial.append(mid);
  function arcPath(a, b, r) { const [x1, y1] = pt(a, r), [x2, y2] = pt(b, r); return `M${x1} ${y1} A${r} ${r} 0 ${b - a > 180 ? 1 : 0} 1 ${x2} ${y2}`; }
  let cur = 0, dialReady = false;
  function go(i) {
    cur = (i + STOPS.length) % STOPS.length; const s = STOPS[cur];
    nodes.forEach((n, k) => { n.classList.toggle('on', k === cur); n.classList.toggle('done', k < cur); n.setAttribute('r', k === cur ? 15 : 11); });
    const full = (C * SPAN) / 360; prog.style.strokeDashoffset = String(full * (1 - cur / (STOPS.length - 1)));
    $('#dc').textContent = s.c; $('#dc').style.fontSize = s.c.length > 4 ? 'clamp(2rem, 5vw, 3.8rem)' : ''; $('#dn').textContent = `${String(cur + 1).padStart(2, '0')} / ${String(STOPS.length).padStart(2, '0')}`;
    $('#jt').textContent = s.k; $('#jh').textContent = s.h; $('#jp').textContent = s.p;
    $('#jprev').hidden = cur === 0; $('#jnext').hidden = cur === STOPS.length - 1;
    if (!reduce && dialReady) { gsap.fromTo('#jt, #jh, #jp', { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: .7, stagger: .07, ease: 'power3.out', overwrite: true }); gsap.fromTo('#dc', { yPercent: 35, opacity: 0 }, { yPercent: 0, opacity: 1, duration: .7, ease: 'power3.out' }); }
  }
  $('#jnext').addEventListener('click', () => go(cur + 1)); $('#jprev').addEventListener('click', () => go(cur - 1));
  go(0); dialReady = true;
}

/* ── contact ── */
const form = $('#hello'), thanks = $('#thanks');
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  if (data.botcheck) return;
  // Web3Forms access keys are meant to be public (they only allow sending to the owner's inbox), so a built-in value is safe
  const key = import.meta.env.VITE_WEB3FORMS_KEY || '98a98932-da7b-4ed5-8952-f736476d7a38';
  try {
    const r = await fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ access_key: key, name: data.name, email: data.email, message: data.message, subject: 'New message from your portfolio' }) });
    if (!r.ok) throw 0;
    thanks.hidden = false; thanks.textContent = "Thank you, your message reached me. I'll write back soon."; form.reset();
  } catch { thanks.hidden = false; thanks.textContent = 'That did not send. Please write to taniapmvt@gmail.com instead.'; }
});

/* ── in-page links ── */
$$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
  const t = $(a.getAttribute('href')); if (!t) return; e.preventDefault();
  if (lenis) lenis.scrollTo(t, { duration: 1.6, easing: (x) => 1 - Math.pow(1 - x, 4) });
  else scrollTo({ top: t.getBoundingClientRect().top + scrollY, behavior: 'auto' });
}));

/* ── motion layer ── */
if (!reduce) {
  const ease = 'expo.out';
  // opening: the arch rises, the name lines follow
  const tl = gsap.timeline({ defaults: { ease } });
  tl.from('#portrait', { clipPath: 'inset(100% 0 0 0)', duration: 1.6 }, 0.1)
    .from('#portrait .arch', { scale: 1.12, duration: 2 }, 0.1)
    .from('.nav > *', { y: -20, opacity: 0, duration: 1, stagger: .08 }, .3);
  // the portrait drifts slower than the page
  gsap.to('#portrait', { yPercent: 10, ease: 'none', scrollTrigger: { trigger: '#top', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hero-copy', { yPercent: -14, opacity: .2, ease: 'none', scrollTrigger: { trigger: '#top', start: '40% top', end: 'bottom top', scrub: true } });
  // the signature writes itself in
  gsap.from('.sign', { rotate: -16, y: 30, opacity: 0, duration: 1.4, ease, scrollTrigger: { trigger: '.sign', start: 'top 90%' } });
  // threads travel edge to edge as the section scrolls in, and each number appears as the line reaches it
  const tt = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '#sgrid', start: 'top 98%', end: 'top 38%', scrub: .5 } });
  $$('.arcs path').forEach((p) => { p.style.strokeDasharray = 4000; p.style.strokeDashoffset = 4000; tt.to(p, { strokeDashoffset: 0, duration: 1 }, 0); });
  $$('.s').forEach((el) => { const f = parseFloat(el.dataset.c.split(':')[1]); tt.from(el, { y: 30, opacity: 0, duration: .22, ease: 'power2.out' }, Math.max(0, f - .14)); });
  // about portrait opens like the hero one
  gsap.from('#portrait2', { clipPath: 'inset(100% 0 0 0)', duration: 1.6, ease, scrollTrigger: { trigger: '#portrait2', start: 'top 85%' } });
  gsap.from('#portrait2 .arch', { scale: 1.12, duration: 2, ease, scrollTrigger: { trigger: '#portrait2', start: 'top 85%' } });
  // tilted card swings in
  // (animate the wrapper, not the card: GSAP's inline transform on the card would override the pointer tilt)
  gsap.from('#stagecard', { y: 80, opacity: 0, duration: 1.6, ease, scrollTrigger: { trigger: '#stagecard', start: 'top 85%' }, clearProps: 'transform,opacity' });
  // forecast card, dial and bubbles arrive softly
  gsap.from('.fcard', { y: 60, duration: 1.4, ease, scrollTrigger: { trigger: '.fcard', start: 'top 88%' } });
  gsap.from('.dial', { scale: .88, rotate: -25, opacity: 0, duration: 1.8, ease, scrollTrigger: { trigger: '.dial', start: 'top 85%' } });
  // work gallery cards rise one after another
  gsap.from('.wcard', { y: desk() ? 70 : 0, opacity: 0, duration: 1.3, stagger: .15, ease, scrollTrigger: { trigger: '#work', start: 'top 70%' } });
  // steps slide their rule in
  $$('.steps li').forEach((li) => gsap.from(li, { borderTopColor: 'rgba(236,232,225,0)', duration: 1, scrollTrigger: { trigger: li, start: 'top 90%' } }));
  // big headings drift a little against the scroll
  $$('.h1x').forEach((h) => gsap.fromTo(h, { yPercent: 6 }, { yPercent: -6, ease: 'none', scrollTrigger: { trigger: h, start: 'top bottom', end: 'bottom top', scrub: true } }));

  // buttons lean toward the pointer
  if (desk()) $$('.pill, .cv').forEach((b) => {
    const strength = .28;
    b.addEventListener('pointermove', (e) => { const r = b.getBoundingClientRect(); gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * strength, y: (e.clientY - r.top - r.height / 2) * strength, duration: .5, ease: 'power3.out', overwrite: 'auto' }); });
    b.addEventListener('pointerleave', () => gsap.to(b, { x: 0, y: 0, duration: .9, ease: 'elastic.out(1, .45)', overwrite: 'auto' }));
  });
}

/* triggers are created in code order, not page order: sort them by position so pinned sections space the page correctly */
ScrollTrigger.sort();
ScrollTrigger.refresh();
addEventListener('load', () => { ScrollTrigger.sort(); ScrollTrigger.refresh(); });
