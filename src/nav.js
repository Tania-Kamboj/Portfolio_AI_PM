/* Header: glass bar on scroll, hides going down / returns going up, active section,
   résumé menu, and a full-screen menu on phones. Shared by the home and case pages. */
export function initNav() {
  const nav = document.getElementById('nav');
  if (!nav) return;
  const doc = document.documentElement;
  const burger = nav.querySelector('.burger');
  const drawer = document.getElementById('drawer');
  const cvMenu = nav.querySelector('.cvmenu');
  const cvBtn = cvMenu && cvMenu.querySelector('.cv');

  let lastY = scrollY, menuOpen = false, cvOpen = false;

  /* ── glass bar + hide on scroll down ── */
  const onScroll = () => {
    const y = scrollY;
    nav.classList.toggle('stuck', y > 24);
    if (menuOpen || cvOpen) { lastY = y; return; }
    if (y > lastY + 6 && y > 320) nav.classList.add('hide');
    else if (y < lastY - 6 || y <= 320) nav.classList.remove('hide');
    lastY = y;
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ── résumé menu ── */
  const setCv = (v) => {
    cvOpen = v;
    if (!cvMenu) return;
    cvMenu.classList.toggle('open', v);
    cvBtn.setAttribute('aria-expanded', String(v));
    if (v) nav.classList.remove('hide');
  };
  if (cvBtn) {
    cvBtn.addEventListener('click', () => setCv(!cvOpen));
    document.addEventListener('click', (e) => { if (cvOpen && !cvMenu.contains(e.target)) setCv(false); });
    cvMenu.querySelectorAll('.cvlist a').forEach((a) => a.addEventListener('click', () => setCv(false)));
  }

  /* ── phone menu ── */
  const setMenu = (v) => {
    menuOpen = v;
    doc.classList.toggle('menu-open', v);
    drawer.classList.toggle('open', v);
    burger.setAttribute('aria-expanded', String(v));
    burger.setAttribute('aria-label', v ? 'Close menu' : 'Open menu');
    if (v) nav.classList.remove('hide');
    if (window.__lenis) v ? window.__lenis.stop() : window.__lenis.start();
  };
  if (burger && drawer) {
    burger.addEventListener('click', () => setMenu(!menuOpen));
    drawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
    matchMedia('(min-width: 901px)').addEventListener('change', (e) => { if (e.matches && menuOpen) setMenu(false); });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (menuOpen) { setMenu(false); burger.focus(); }
    else if (cvOpen) { setCv(false); cvBtn.focus(); }
  });

  /* ── which section am I in ── */
  const links = [...nav.querySelectorAll('.nav-links a[href^="#"]'), ...(drawer ? drawer.querySelectorAll('a[href^="#"]') : [])];
  const byId = new Map();
  links.forEach((a) => { const id = a.getAttribute('href').slice(1); if (!byId.has(id)) byId.set(id, []); byId.get(id).push(a); });
  const setCurrent = (id) => links.forEach((a) => (a.getAttribute('href') === '#' + id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
  if ('IntersectionObserver' in window && byId.size) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) setCurrent(en.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    byId.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
    const top = document.getElementById('top');
    if (top) new IntersectionObserver((e) => { if (e[0].isIntersecting) setCurrent(''); }, { rootMargin: '-45% 0px -50% 0px' }).observe(top);
  }
}
