// A moving photograph, with no video download or third-party player.
(() => {
  const hero = document.querySelector('.hero-photo-motion');
  if (!hero) return;
  const desktop = window.matchMedia('(min-width: 901px) and (prefers-reduced-motion: no-preference)');
  const update = () => {
    hero.dataset.motion = desktop.matches ? 'on' : 'off';
    hero.dataset.paused = String(document.hidden);
  };
  desktop.addEventListener('change', update);
  document.addEventListener('visibilitychange', update);
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      hero.dataset.offscreen = String(!entries[0].isIntersecting);
    });
    observer.observe(hero);
  }
  update();
})();
