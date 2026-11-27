const filters = [...document.querySelectorAll('[data-filter]')];
const rows = [...document.querySelectorAll('[data-category]')];
const status = document.querySelector('#filter-status');
function filter(category) {
  let visible = 0;
  filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === category)));
  rows.forEach(row => {
    row.hidden = category !== 'all' && row.dataset.category !== category;
    visible += Number(!row.hidden);
  });
  status.textContent = visible + ' behandelingen getoond.';
}
filters.forEach(button => button.addEventListener('click', () => filter(button.dataset.filter)));
document.querySelectorAll('[data-select]').forEach(link => {
  link.addEventListener('click', () => filter(link.dataset.select));
});

const motion = document.querySelector('#motion');
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
let paused = false;
try { paused = localStorage.getItem('bw-pause-motion') === 'yes'; } catch {}
function setMotion() {
  const still = paused || reduced.matches;
  document.documentElement.classList.toggle('still', still);
  motion.setAttribute('aria-pressed', String(still));
  motion.textContent = reduced.matches ? 'Minder beweging ingesteld' : paused ? 'Animaties hervatten' : 'Animaties pauzeren';
  motion.disabled = reduced.matches;
}
motion.addEventListener('click', () => {
  paused = !paused;
  try { localStorage.setItem('bw-pause-motion', paused ? 'yes' : 'no'); } catch {}
  setMotion();
});
reduced.addEventListener('change', setMotion);
setMotion();
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('arrive');
      observer.unobserve(entry.target);
    }
  }), { threshold: 0.12 });
  document.querySelectorAll('.treatment,.contact,.menu h2').forEach(item => observer.observe(item));
}
