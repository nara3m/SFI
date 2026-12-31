// Vertical scrolling deck for phones. Builds slides from SLIDES, reveals content
// as each slide enters the screen, and drives the up and down buttons.
const stage = document.getElementById('stage');
const plain = s => String(s).replace(/<[^>]*>/g, '').trim();

// Tables keep their header text on every cell (data-label) so the phone layout
// can show each row as a card.
function table(t, compact) {
  const labels = t.head.map(plain);
  const head = `<thead><tr>${t.head.map(h => `<th>${h}</th>`).join('')}</tr></thead>`;
  const body = t.rows.map(r =>
    `<tr class="step">${r.map((c, i) => `<td data-label="${labels[i]}">${c}</td>`).join('')}</tr>`).join('');
  return `<table class="${compact ? 'compact' : ''}">${head}<tbody>${body}</tbody></table>`;
}

function render(s) {
  let h = '<section class="slide">';
  h += s.hero ? `<h1>${s.title}</h1>` : `<h2>${s.title}</h2>`;
  if (s.big) h += `<p class="big step">${s.big}</p>`;
  if (s.bullets) h += `<ul>${s.bullets.map(b => `<li class="step">${b}</li>`).join('')}</ul>`;
  if (s.table) h += table(s.table, s.compact);
  if (s.cols) h += `<div class="cols">${s.cols.map(c =>
    `<div class="col step"><h3>${c.h}</h3><ul>${c.items.map(i => `<li>${i}</li>`).join('')}</ul></div>`).join('')}</div>`;
  if (s.risks) h += s.risks.map(r =>
    `<div class="risk step"><span class="dot ${r.l}"></span><span class="lvl ${r.l}">${r.l.toUpperCase()}</span><span>${r.t}</span></div>`).join('');
  if (s.note) h += `<p class="note step">${s.note}</p>`;
  return h + '</section>';
}

stage.innerHTML = SLIDES.map(render).join('');
const slides = [...document.querySelectorAll('.slide')];
const count = document.getElementById('count');
const up = document.getElementById('up');
const down = document.getElementById('down');
let current = 0;

// Stagger the reveal of each slide's items.
slides.forEach(sl => sl.querySelectorAll('.step').forEach((el, i) => el.style.setProperty('--i', Math.min(i, 8))));

// Reveal a slide once, when about a tenth of it is on screen.
const seen = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('seen'); seen.unobserve(e.target); } });
}, { threshold: 0.1 });
slides.forEach(sl => seen.observe(sl));

// Current slide is the one crossing the middle of the screen.
const where = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { current = slides.indexOf(e.target); update(); } });
}, { rootMargin: '-50% 0px -50% 0px' });
slides.forEach(sl => where.observe(sl));

function update() {
  count.textContent = `${current + 1} / ${slides.length}`;
  up.disabled = current === 0 && window.scrollY < 8;
  down.disabled = current === slides.length - 1 && atBottom(slides[current]);
}
const atBottom = sl => sl.getBoundingClientRect().bottom <= innerHeight + 24;
const atTop = sl => sl.getBoundingClientRect().top >= -24;
const go = y => scrollTo({ top: y, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });

// A slide taller than the screen scrolls in steps first, then moves on.
function next() {
  const sl = slides[current];
  if (!atBottom(sl)) return go(scrollY + innerHeight * 0.8);
  if (current < slides.length - 1) go(slides[current + 1].offsetTop);
}
function prev() {
  const sl = slides[current];
  if (!atTop(sl)) return go(Math.max(sl.offsetTop, scrollY - innerHeight * 0.8));
  if (current > 0) go(slides[current - 1].offsetTop);
}
down.addEventListener('click', next);
up.addEventListener('click', prev);
addEventListener('scroll', update, { passive: true });
document.addEventListener('keydown', e => {
  if (['ArrowDown', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); next(); }
  if (['ArrowUp', 'PageUp'].includes(e.key)) { e.preventDefault(); prev(); }
  if (e.key === 'Home') go(0);
  if (e.key === 'End') go(document.body.scrollHeight);
});
update();
