const games = Array.from(document.querySelectorAll('nav a'));
const random = document.querySelector('#random');
random.addEventListener('click', () => games[Math.floor(Math.random() * games.length)].click());
random.hidden = false;
document.addEventListener('keydown', event => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  const step = event.key === 'ArrowLeft' ? -1 : event.key === 'ArrowRight' ? 1 : 0;
  if (!step) return;
  event.preventDefault();
  const current = games.indexOf(document.activeElement);
  const next = current === -1 ? (step > 0 ? 0 : games.length - 1) : (current + step + games.length) % games.length;
  games[next].focus();
});
