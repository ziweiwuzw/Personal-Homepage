const root = document.documentElement;
const spanish = root.lang === 'es';
function syncLanguageLinks() {
  document.querySelectorAll('.languages a').forEach(link => { link.hash = location.hash; });
}
syncLanguageLinks();
window.addEventListener('hashchange', syncLanguageLinks);
const theme = document.querySelector('.theme');
function syncTheme() {
  const dark = root.dataset.theme === 'dark';
  theme.querySelector('use').setAttribute('href', dark ? '#sun' : '#moon');
  theme.setAttribute('aria-label', spanish
    ? (dark ? 'Activar el modo claro' : 'Activar el modo oscuro')
    : (dark ? 'Switch to light mode' : 'Switch to dark mode'));
}
syncTheme();
theme.onclick = () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('zoe-theme',root.dataset.theme); } catch {}
  syncTheme();
};
const menu = document.querySelector('.menu');
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', spanish
    ? (open ? 'Cerrar menú' : 'Abrir menú')
    : (open ? 'Close menu' : 'Open menu'));
  document.querySelector('.mast').classList.toggle('open',open);
}
const nav = document.querySelector('#nav');
menu.onclick = () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  setMenu(open);
  if (open) nav.querySelector('a').focus();
};
document.querySelector('.mast').addEventListener('focusout', event => {
  if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setMenu(false);
});
matchMedia('(max-width:960px)').addEventListener('change', () => setMenu(false));
document.addEventListener('keydown',event => {
  if(event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});
document.addEventListener('click',event => {
  if (!event.target.closest('.mast')) setMenu(false);
});

document.querySelectorAll('.clip').forEach(clip => {
  const video = clip.querySelector('video');
  const play = clip.querySelector('.play');
  video.controls = false;
  play.hidden = false;
  play.onclick = () => {
    play.hidden = true;
    video.controls = true;
    video.focus({preventScroll:true});
    video.play().catch(() => { video.controls = true; });
  };
});
