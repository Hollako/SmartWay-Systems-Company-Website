(() => {
  const url = new URL(window.location.href);
  if ((url.protocol === 'https:' || url.protocol === 'http:') && url.pathname.endsWith('/index.html')) {
    url.pathname = url.pathname.slice(0, -'index.html'.length);
    if (url.hash === '#hero') url.hash = '';
    window.history.replaceState(window.history.state, '', url.href);
  }

  const header = document.getElementById('nav');
  if (!header) return;

  const updateHeader = () => {
    header.classList.toggle('scrolled', window.scrollY > 55);
  };
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });
})();

(() => {
  if (!('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const elements = document.querySelectorAll(
    '.reveal:not(#about .about-wrap > div), #about :is(.sec-label,.sec-title,.sec-desc,.val-item), ' +
    'main .intro .wrap, main .solutions-heading > div, main .tile, main .sector-profile, ' +
    'main .service-details > section, main .service-section .actions, ' +
    'main .service-image, main .contact-wrap > div, .brand-carousel'
  );
  const observer = new IntersectionObserver(entries => {
    let solutionCardIndex = 0;
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      if (entry.target.matches('.solutions-heading + .section .tile')) {
        entry.target.style.setProperty('--reveal-delay', `${solutionCardIndex * 110}ms`);
        solutionCardIndex++;
      }
      entry.target.classList.add('in');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.08 });

  for (const element of elements) {
    element.classList.add('reveal', 'reveal-ready');
    observer.observe(element);
  }

  document.addEventListener('focusin', event => {
    let target = event.target.closest('.reveal-ready');
    while (target) {
      target.classList.add('in');
      observer.unobserve(target);
      target = target.parentElement?.closest('.reveal-ready');
    }
  });
})();
