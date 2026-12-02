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
if (matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches) {
  const specimen = document.querySelector('.specimen-window');
  specimen.addEventListener('pointermove', e => {
    const rect = specimen.getBoundingClientRect();
    specimen.style.setProperty('--ox', ((e.clientX - rect.left) / rect.width - .5) * 10 + 'px');
    specimen.style.setProperty('--oy', ((e.clientY - rect.top) / rect.height - .5) * 10 + 'px');
  });
  specimen.addEventListener('pointerleave', () => {
    specimen.style.removeProperty('--ox');
    specimen.style.removeProperty('--oy');
  });
}
