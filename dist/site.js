const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('.navigation');
function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
}
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
nav.addEventListener('click', () => setMenu(false));
const contact = document.querySelector('#wa');
const note = document.querySelector('#wa-note');
function setContact(open) {
  note.hidden = !open;
  contact.setAttribute('aria-expanded', String(open));
}
contact.addEventListener('click', () => setContact(note.hidden));
document.addEventListener('click', e => {
  if (!contact.contains(e.target) && !note.contains(e.target)) setContact(false);
  if (!nav.contains(e.target) && !menu.contains(e.target)) setMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    if (nav.classList.contains('open')) menu.focus();
    setMenu(false);
    setContact(false);
  }
});
const film = document.querySelector('.hero-film');
const stage = film.querySelector('.hero-stage');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let frame = 0;
let pointerX = 0;
let pointerY = 0;

function paintFilm() {
  frame = 0;
  if (reducedMotion.matches) return;
  const bounds = film.getBoundingClientRect();
  if (bounds.bottom < 0 || bounds.top > innerHeight) return;
  const pinnedDistance = film.offsetHeight - stage.offsetHeight;
  const distance = pinnedDistance || stage.offsetHeight;
  const progress = Math.max(0, Math.min(1, -bounds.top / distance));
  film.style.setProperty('--travel', progress.toFixed(4));
  film.style.setProperty('--px', pointerX + 'px');
  film.style.setProperty('--py', pointerY + 'px');
}
function queueFilm() {
  if (!frame && !reducedMotion.matches) frame = requestAnimationFrame(paintFilm);
}
function setMotionPreference() {
  film.classList.toggle('motion-ready', !reducedMotion.matches);
  if (reducedMotion.matches) {
    film.style.removeProperty('--travel');
    film.style.removeProperty('--px');
    film.style.removeProperty('--py');
  } else queueFilm();
}
setMotionPreference();
reducedMotion.addEventListener('change', setMotionPreference);
window.addEventListener('scroll', queueFilm, {passive:true});
window.addEventListener('resize', queueFilm);
stage.addEventListener('pointermove', e => {
  if (e.pointerType !== 'mouse' || reducedMotion.matches) return;
  const rect = stage.getBoundingClientRect();
  pointerX = 12 * ((e.clientX - rect.left) / rect.width - .5);
  pointerY = 9 * ((e.clientY - rect.top) / rect.height - .5);
  queueFilm();
});
stage.addEventListener('pointerleave', () => {
  pointerX = pointerY = 0;
  queueFilm();
});
