import './style.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { initForecast } from './forecast.js';
import { initNav } from './nav.js';

initNav();
gsap.registerPlugin(ScrollTrigger, SplitText);
gsap.ticker.lagSmoothing(0);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

document.fonts.ready.then(() => {
  const h1 = document.querySelector('.chead h1');
  if (!reduce && h1) gsap.from(h1, { yPercent: 30, opacity: 0, duration: 1.4, ease: 'expo.out' });
  if (!reduce) document.querySelectorAll('[data-split]').forEach((el) => SplitText.create(el, { type: 'lines', mask: 'lines', autoSplit: true, onSplit: (s) => gsap.from(s.lines, { yPercent: 115, duration: 1.2, stagger: .1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%' } }) }));
});
ScrollTrigger.batch('.rv', { start: 'top 93%', once: true, onEnter: (els) => els.forEach((el, i) => setTimeout(() => el.classList.add('in'), i * 90)) });
const f = document.querySelector('[data-forecast]');
if (f) initForecast(f);
document.querySelectorAll('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => { const t = document.querySelector(a.getAttribute('href')); if (t) { e.preventDefault(); t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }); } }));
