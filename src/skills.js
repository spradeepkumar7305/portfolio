// Interactive "periodic table" of skills, laid out like keyboard rows.
// Each category is one row of keycaps. Edit the data below to change what shows.

const CATS = [
  { id: 'lang',     name: 'Languages',         hue: 28  },
  { id: 'ui',       name: 'Frameworks & UI',   hue: 200 },
  { id: 'state',    name: 'State & Forms',     hue: 150 },
  { id: 'api',      name: 'API & Backend',     hue: 95  },
  { id: 'tool',     name: 'Tools & Platforms', hue: 55  },
  { id: 'build',    name: 'Build & DevOps',    hue: 270 },
  { id: 'practice', name: 'Practices',         hue: 175 },
  { id: 'test',     name: 'Testing & Debugging', hue: 340 },
];

// sym = 1–2 letter symbol on the key, at = where I used it (optional)
const SKILLS = [
  // Languages
  { cat: 'lang', sym: 'Js', name: 'JavaScript', at: ['Quess Corp', 'ZufiZ'], note: 'ES6+ at the core of everything I build.' },
  { cat: 'lang', sym: 'Ts', name: 'TypeScript', at: ['ZufiZ'], note: 'Typed React applications that stay safe to refactor.' },
  { cat: 'lang', sym: 'Ht', name: 'HTML5', at: ['Quess Corp'], note: 'Semantic markup, structured metadata and Open Graph tags that helped lift Lighthouse SEO scores by 30%.' },
  { cat: 'lang', sym: 'Cs', name: 'CSS3', at: ['Quess Corp', 'ZufiZ'], note: 'Responsive, cross-browser layouts across desktop, tablet and mobile.' },
  { cat: 'lang', sym: 'Sa', name: 'SASS', at: [], note: 'Structured, maintainable stylesheets with variables and nesting.' },

  // Frameworks & UI
  { cat: 'ui', sym: 'Re', name: 'React.js', at: ['ZufiZ', 'Quess Corp'], note: 'My main tool. Reusable components, Hooks, lazy loading and memoization on production apps.' },
  { cat: 'ui', sym: 'Tw', name: 'Tailwind CSS', at: ['ZufiZ'], note: 'Utility-first styling for responsive, consistent interfaces.' },
  { cat: 'ui', sym: 'Mu', name: 'Material UI', at: ['ZufiZ', 'MarketSpark', 'Vinayak'], note: 'Dashboards, data tables and forms built on a consistent design system.' },
  { cat: 'ui', sym: 'Bs', name: 'Bootstrap', at: [], note: 'Fast responsive grids and components.' },
  { cat: 'ui', sym: 'Sc', name: 'Styled Components', short: 'Styled Comp.', at: [], note: 'Component-scoped CSS-in-JS styling.' },

  // State & forms
  { cat: 'state', sym: 'Rx', name: 'Redux', at: [], note: 'Predictable global state for larger applications.' },
  { cat: 'state', sym: 'Cx', name: 'Context API', at: ['ZufiZ'], note: 'Minimised prop drilling and cut state-related defects by 40%.' },
  { cat: 'state', sym: 'Fm', name: 'Formik', at: ['MarketSpark'], note: 'Multi-step forms with dynamic validation.' },
  { cat: 'state', sym: 'Yp', name: 'Yup', at: ['MarketSpark'], note: 'Schema validation behind complex forms.' },

  // API & backend
  { cat: 'api', sym: 'Ap', name: 'RESTful APIs', at: ['ZufiZ', 'MarketSpark', 'Vinayak'], note: 'Integration with loading states, retries and error handling. Part of cutting runtime errors by 45%.' },
  { cat: 'api', sym: 'Nd', name: 'Node.js', at: [], note: 'Server-side JavaScript for APIs and tooling.' },
  { cat: 'api', sym: 'Ex', name: 'Express.js', at: [], note: 'Lightweight servers and API endpoints.' },
  { cat: 'api', sym: 'Mg', name: 'MongoDB', at: [], note: 'Document database for full-stack features.' },
  { cat: 'api', sym: 'Dk', name: 'Docker', at: [], note: 'Containerised environments that behave the same everywhere.' },

  // Tools & platforms
  { cat: 'tool', sym: 'Gt', name: 'Git', at: [], note: 'Branching, pull requests and code reviews.' },
  { cat: 'tool', sym: 'Vs', name: 'VS Code', at: [], note: 'My everyday editor.' },
  { cat: 'tool', sym: 'Ji', name: 'Jira', at: [], note: 'Tracking tasks and sprint progress across the team.' },
  { cat: 'tool', sym: 'Pm', name: 'Postman', at: [], note: 'Testing and debugging APIs before wiring them into the UI.' },
  { cat: 'tool', sym: 'Fg', name: 'Figma', at: ['ZufiZ', 'Quess Corp'], note: 'Pixel-accurate, responsive builds from design files with 95%+ visual accuracy.' },

  // Build & DevOps
  { cat: 'build', sym: 'Wp', name: 'Webpack', at: [], note: 'Bundling and code splitting for lean builds.' },
  { cat: 'build', sym: 'Bb', name: 'Babel', at: [], note: 'Modern JavaScript, compiled for every browser.' },
  { cat: 'build', sym: 'Gh', name: 'GitHub', at: [], note: 'Pull requests, reviews and collaboration.' },
  { cat: 'build', sym: 'Gl', name: 'GitLab', at: [], note: 'Repositories and merge requests.' },
  { cat: 'build', sym: 'Jk', name: 'Jenkins', at: [], note: 'Automated build and deploy pipelines.' },
  { cat: 'build', sym: 'Lx', name: 'Linux', at: [], note: 'Comfortable on the command line.' },
  { cat: 'build', sym: 'Ci', name: 'CI/CD Workflows', short: 'CI/CD', at: [], note: 'Automated build, test and deploy on every change.' },

  // Practices
  { cat: 'practice', sym: 'Rd', name: 'Responsive Design', short: 'Responsive', at: ['Quess Corp', 'ZufiZ'], note: 'Layouts that adapt cleanly from phones to large desktops.' },
  { cat: 'practice', sym: 'Mf', name: 'Mobile-First Design', short: 'Mobile-first', at: [], note: 'Start small, then enhance for larger screens.' },
  { cat: 'practice', sym: 'Cb', name: 'Component-based Architecture', short: 'Components', at: ['Quess Corp', 'ZufiZ'], note: 'Reusable, modular components that cut frontend effort by 35%.' },
  { cat: 'practice', sym: 'Ag', name: 'Agile / Scrum', at: ['Quess Corp', 'ZufiZ'], note: 'Sprints with designers, backend engineers and QA.' },

  // Testing & debugging
  { cat: 'test', sym: 'Cd', name: 'Console Debugging', short: 'Console', at: [], note: 'Fast diagnosis of runtime and rendering issues.' },
  { cat: 'test', sym: 'Cr', name: 'Code Review', at: ['Quess Corp'], note: 'Giving and receiving reviews to keep quality high.' },
  { cat: 'test', sym: 'Ut', name: 'Unit Testing', at: [], note: 'Tests that protect logic and components from regressions.' },
  { cat: 'test', sym: 'Us', name: 'Usability Testing', short: 'Usability', at: [], note: 'Checking real flows work for real users.' },
];

export function initPeriodicTable({ reduced = false } = {}) {
  const board = document.getElementById('ptBoard');
  const filters = document.getElementById('ptFilters');
  const detail = document.getElementById('ptDetail');
  const root = document.getElementById('pt');
  if (!board || !filters || !detail) return;

  const catById = Object.fromEntries(CATS.map(c => [c.id, c]));
  let n = 0;
  const keys = [];

  // rows
  for (const cat of CATS) {
    const row = document.createElement('div');
    row.className = 'pt__row';
    row.setAttribute('role', 'row');
    row.dataset.cat = cat.id;
    row.style.setProperty('--h', cat.hue);
    const label = document.createElement('span');
    label.className = 'pt__label';
    label.textContent = cat.name;
    row.appendChild(label);
    const wrap = document.createElement('div');
    wrap.className = 'pt__keys';
    row.appendChild(wrap);

    for (const s of SKILLS.filter(x => x.cat === cat.id)) {
      n++;
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'key';
      b.setAttribute('role', 'gridcell');
      b.setAttribute('aria-label', `${s.name}, ${cat.name}`);
      b.dataset.cat = cat.id;
      b.style.setProperty('--h', cat.hue);
      b.style.setProperty('--i', n);
      b.tabIndex = -1;
      b.innerHTML = `<i class="key__n">${n}</i><b class="key__sym">${s.sym}</b><span class="key__name">${s.short || s.name}</span>`;
      b._s = s; b._n = n; b._row = wrap;
      wrap.appendChild(b);
      keys.push(b);
    }
    board.appendChild(row);
  }

  // filters
  const mk = (id, name, hue) => {
    const c = document.createElement('button');
    c.type = 'button'; c.className = 'chip'; c.dataset.f = id; c.textContent = name;
    c.style.setProperty('--h', hue ?? 20);
    c.setAttribute('aria-pressed', id === 'all' ? 'true' : 'false');
    filters.appendChild(c);
  };
  mk('all', 'All');
  CATS.forEach(c => mk(c.id, c.name, c.hue));

  let current = null;
  function select(k, focus) {
    if (current) { current.classList.remove('is-sel'); current.tabIndex = -1; }
    current = k;
    k.classList.add('is-sel'); k.tabIndex = 0;
    if (focus) k.focus({ preventScroll: true });
    const s = k._s, c = catById[s.cat];
    detail.style.setProperty('--h', c.hue);
    detail.innerHTML = `
      <div class="dkey"><i>${k._n}</i><b>${s.sym}</b><span>${s.name}</span></div>
      <div class="dtext">
        <p class="dcat">${c.name}</p>
        <h3>${s.name}</h3>
        <p>${s.note}</p>
        ${s.at.length ? `<div class="tags">${s.at.map(a => `<span>${a}</span>`).join('')}</div>` : ''}
      </div>`;
    const dk = detail.querySelector('.dkey');
    dk.classList.remove('pop'); void dk.offsetWidth; dk.classList.add('pop');
  }

  function press(k) {
    k.classList.add('is-down');
    setTimeout(() => k.classList.remove('is-down'), 140);
  }

  board.addEventListener('click', e => {
    const k = e.target.closest('.key'); if (!k) return;
    press(k); select(k, true);
  });

  // filtering
  filters.addEventListener('click', e => {
    const c = e.target.closest('.chip'); if (!c) return;
    const f = c.dataset.f;
    filters.querySelectorAll('.chip').forEach(x => x.setAttribute('aria-pressed', x === c ? 'true' : 'false'));
    root.dataset.filter = f;
    keys.forEach(k => k.classList.toggle('is-dim', f !== 'all' && k.dataset.cat !== f));
    const first = keys.find(k => !k.classList.contains('is-dim'));
    if (first && current?.classList.contains('is-dim')) select(first, false);
  });

  // keyboard: arrows move across keys, letters jump
  const visible = () => keys.filter(k => !k.classList.contains('is-dim'));
  board.addEventListener('keydown', e => {
    const k = e.target.closest('.key'); if (!k) return;
    const list = visible(); const i = list.indexOf(k);
    let t = null;
    if (e.key === 'ArrowRight') t = list[i + 1];
    else if (e.key === 'ArrowLeft') t = list[i - 1];
    else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      // same column in the next / previous row
      const rows = [...board.querySelectorAll('.pt__row')].filter(r => !r.querySelector('.key.is-dim:only-child') && [...r.querySelectorAll('.key')].some(x => !x.classList.contains('is-dim')));
      const r = rows.findIndex(r => r.contains(k));
      const col = [...k.parentElement.children].indexOf(k);
      const nr = rows[r + (e.key === 'ArrowDown' ? 1 : -1)];
      if (nr) { const ks = [...nr.querySelectorAll('.key')].filter(x => !x.classList.contains('is-dim')); t = ks[Math.min(col, ks.length - 1)]; }
    } else if (e.key === 'Home') t = list[0];
    else if (e.key === 'End') t = list[list.length - 1];
    else if (e.key === ' ' || e.key === 'Enter') { /* button click handles it */ }
    else if (/^[a-z]$/i.test(e.key) && !e.metaKey && !e.ctrlKey && !e.altKey) {
      const ch = e.key.toLowerCase();
      const from = i + 1;
      t = [...list.slice(from), ...list.slice(0, from)].find(x => x._s.name.toLowerCase().startsWith(ch) || x._s.sym.toLowerCase().startsWith(ch));
      if (t) press(t);
    }
    if (t) { e.preventDefault(); select(t, true); }
  });

  // pointer proximity glow (fine pointers only)
  if (!reduced && matchMedia('(hover:hover) and (pointer:fine)').matches) {
    let raf = 0, px = 0, py = 0;
    board.addEventListener('pointermove', e => {
      px = e.clientX; py = e.clientY;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        for (const k of keys) {
          const r = k.getBoundingClientRect();
          const d = Math.hypot(px - (r.left + r.width / 2), py - (r.top + r.height / 2));
          k.style.setProperty('--near', Math.max(0, 1 - d / 170).toFixed(3));
        }
      });
    });
    board.addEventListener('pointerleave', () => keys.forEach(k => k.style.setProperty('--near', 0)));
  }

  // stagger-in when the table scrolls into view
  if (reduced) root.classList.add('is-on');
  else new IntersectionObserver(([e], io) => {
    if (e.isIntersecting) { root.classList.add('is-on'); io.disconnect(); }
  }, { threshold: 0.12 }).observe(root);

  select(keys.find(k => k._s.name === 'React.js') || keys[0], false);
}
