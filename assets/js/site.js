const root = document.documentElement;
const system = matchMedia('(prefers-color-scheme: light)');
let choice;
try { choice = localStorage.getItem('theme'); } catch {}
function renderTheme() {
  root.dataset.theme = choice || (system.matches ? 'light' : 'dark');
  document.querySelector('#theme')?.setAttribute('aria-pressed', root.dataset.theme === 'dark');
}
renderTheme();
system.addEventListener('change', renderTheme);
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('#theme');
  toggle.hidden = false;
  renderTheme();
  toggle.onclick = () => {
    choice = root.dataset.theme === 'dark' ? 'light' : 'dark';
    renderTheme();
    try { localStorage.setItem('theme', choice); } catch {}
  };
  const links = [...document.querySelectorAll('nav a')];
  const language = document.querySelector('.lang');
  function update() {
    const active = links.filter(a => document.querySelector(a.hash).getBoundingClientRect().top <= 150).pop() || links[0];
    const last = window.innerHeight + scrollY >= root.scrollHeight - 2;
    const current = last ? links.at(-1) : active;
    for (const link of links) {
      if (link === current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
    language.hash = current.hash;
  }
  update();
  window.addEventListener('scroll', update, {passive: true});
  window.addEventListener('resize', update);
});
