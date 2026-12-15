import { startHero } from './hero.js';
import { initPeriodicTable } from './skills.js';

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const root = document.documentElement;

/* ---------- hero ---------- */
const markReady = () => { root.classList.remove('is-booting'); root.classList.add('is-ready'); };
(async () => {
  try {
    await Promise.race([
      Promise.all([document.fonts.load('100px Anton'), document.fonts.ready]),
      new Promise(r => setTimeout(r, 2500)),
    ]);
    startHero({ canvas: document.getElementById('stage'), reduced, onReady: markReady });
    if (reduced) markReady();
  } catch (err) {
    console.warn('WebGL hero unavailable, using text fallback.', err);
    root.classList.add('no-webgl');
    markReady();
  }
})();

/* ---------- nav ---------- */
const nav = document.getElementById('nav');
const onScroll = () => nav.classList.toggle('is-solid', scrollY > 40);
addEventListener('scroll', onScroll, { passive: true }); onScroll();

/* ---------- reveal on scroll ---------- */
const io = new IntersectionObserver(entries => {
  for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}, { threshold: 0.14, rootMargin: '0px 0px -6% 0px' });
document.querySelectorAll('.rv').forEach((el, i) => {
  el.style.setProperty('--d', `${(i % 4) * 0.07}s`);
  io.observe(el);
});

/* ---------- animated counters ---------- */
const cio = new IntersectionObserver(entries => {
  for (const e of entries) {
    if (!e.isIntersecting) continue;
    cio.unobserve(e.target);
    const el = e.target, end = +el.dataset.count, suf = el.dataset.suffix || '', dec = +el.dataset.dec || 0;
    if (reduced) { el.textContent = end.toFixed(dec) + suf; continue; }
    const t0 = performance.now(), dur = 1400;
    (function tick(now) {
      const k = Math.min(1, (now - t0) / dur);
      el.textContent = (end * (1 - Math.pow(1 - k, 3))).toFixed(dec) + suf;
      if (k < 1) requestAnimationFrame(tick);
    })(t0);
  }
}, { threshold: 0.6 });
document.querySelectorAll('[data-count]').forEach(el => cio.observe(el));

/* ---------- journey: scroll-driven dial ---------- */
(() => {
  const wrap = document.getElementById('journeyWrap');
  const tl = document.getElementById('tl');
  const items = [...tl.querySelectorAll('.tl__item')];
  const prog = document.getElementById('dialProg');
  const hand = document.getElementById('dialHand');
  const yearEl = document.getElementById('dialYear');
  const labelEl = document.getElementById('dialLabel');
  const ticks = document.getElementById('dialTicks');
  const C = 2 * Math.PI * 88;
  prog.style.strokeDasharray = C;
  prog.style.strokeDashoffset = C;

  for (let i = 0; i < 60; i++) {
    const a = (i / 60) * Math.PI * 2, long = i % 5 === 0;
    const r1 = 78, r2 = long ? 68 : 73;
    const l = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    l.setAttribute('class', 'dial__tick');
    l.setAttribute('x1', 100 + Math.cos(a) * r1); l.setAttribute('y1', 100 + Math.sin(a) * r1);
    l.setAttribute('x2', 100 + Math.cos(a) * r2); l.setAttribute('y2', 100 + Math.sin(a) * r2);
    ticks.appendChild(l);
  }

  let active = -1;
  function update() {
    const vh = innerHeight, mid = vh * 0.45;
    const r = tl.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (mid - r.top) / r.height));
    tl.style.setProperty('--p', p.toFixed(4));
    prog.style.strokeDashoffset = C * (1 - p);
    hand.style.transform = `rotate(${p * 360}deg)`;

    let idx = 0;
    items.forEach((it, i) => { if (it.getBoundingClientRect().top < mid + 40) idx = i; });
    if (idx !== active) {
      active = idx;
      items.forEach((it, i) => it.classList.toggle('is-active', i === idx));
      yearEl.textContent = items[idx].dataset.year;
      labelEl.textContent = items[idx].dataset.label;
    }
  }
  addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  update();
})();

/* ---------- project card tilt (fine pointers only) ---------- */
if (!reduced && matchMedia('(hover:hover) and (pointer:fine)').matches) {
  document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('pointermove', e => {
      if (!card.classList.contains('in')) return;
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      card.style.transition = 'border-color .3s';
      card.style.transform = `perspective(900px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg) translateY(-4px)`;
    });
    card.addEventListener('pointerleave', () => {
      card.style.transition = '';
      card.style.transform = '';
    });
  });
}

initPeriodicTable({ reduced });

