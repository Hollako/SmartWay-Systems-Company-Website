document.querySelectorAll('.brand-carousel').forEach(carousel => {
  const track = carousel.querySelector('.brand-track');
  const cards = Array.from(track.children);
  if (cards.length < 2) return;

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let autoDirection = 1;
  let lastInteraction = 0;
  let target = null;

  const end = () => Math.max(0, track.scrollWidth - track.clientWidth);
  const fitCards = () => {
    const width = track.getBoundingClientRect().width;
    if (!width) return;
    const gap = parseFloat(getComputedStyle(track).columnGap);
    const visible = Math.min(cards.length, Math.max(1, Math.floor((width + gap) / (160 + gap))));
    track.style.setProperty('--brand-card-width', `${(width - gap * (visible - 1)) / visible}px`);
    target = null;
  };
  fitCards();
  new ResizeObserver(fitCards).observe(track);

  const move = direction => {
    const limit = end();
    const step = cards[1].getBoundingClientRect().left - cards[0].getBoundingClientRect().left;
    const current = target ?? track.scrollLeft;
    const next = direction > 0
      ? (Math.floor((current + 1) / step) + 1) * step
      : (Math.ceil((current - 1) / step) - 1) * step;
    target = Math.min(limit, Math.max(0, next));
    track.scrollTo({ left: target, behavior: reduced.matches ? 'instant' : 'smooth' });
  };
  const manualMove = direction => {
    lastInteraction = Date.now();
    move(direction);
  };

  carousel.querySelector('[data-brand-back]').addEventListener('click', () => manualMove(-1));
  carousel.querySelector('[data-brand-next]').addEventListener('click', () => manualMove(1));
  for (const event of ['pointerdown', 'wheel', 'touchstart']) {
    track.addEventListener(event, () => {
      target = null;
      lastInteraction = Date.now();
    }, { passive: true });
  }
  track.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    manualMove(event.key === 'ArrowLeft' ? -1 : 1);
  });
  setInterval(() => {
    if (document.hidden || reduced.matches || carousel.matches(':hover, :has(:focus-visible)')
        || Date.now() - lastInteraction < 3500) return;
    const rect = carousel.getBoundingClientRect();
    const limit = end();
    if (rect.bottom <= 0 || rect.top >= innerHeight || limit <= 1) return;
    const current = track.scrollLeft;
    target = null;
    if (current >= limit - 2) autoDirection = -1;
    if (current <= 2) autoDirection = 1;
    move(autoDirection);
  }, 3200);
});
