(() => {
  const url = new URL(window.location.href);
  if (url.protocol === 'file:') {
    const siteRoot = new URL('./', document.currentScript.src);
    for (const link of document.querySelectorAll('a[href^="/"]:not([href^="//"])')) {
      const target = new URL(link.getAttribute('href').slice(1), siteRoot);
      if (target.pathname.endsWith('/')) target.pathname += 'index.html';
      link.href = target.href;
    }
  }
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

  const links = header.querySelector('.nav-links');
  const controls = header.querySelector('.nav-right');
  if (!links || !controls) return;

  const menuButton = document.createElement('button');
  menuButton.type = 'button';
  menuButton.className = 'menu-toggle';
  menuButton.textContent = '☰';
  menuButton.setAttribute('aria-label', document.documentElement.lang === 'ar' ? 'القائمة' : 'Menu');
  links.id = 'primary-menu';
  menuButton.setAttribute('aria-controls', links.id);
  const setMenuOpen = open => {
    menuButton.setAttribute('aria-expanded', String(open));
    header.classList.toggle('menu-open', open);
  };
  setMenuOpen(false);
  header.prepend(menuButton);
  header.classList.add('has-menu-toggle');

  menuButton.addEventListener('click', () => {
    const open = !header.classList.contains('menu-open');
    setMenuOpen(open);
    if (open) links.querySelector('a')?.focus();
  });
  links.addEventListener('click', event => {
    if (event.target.closest('a')) setMenuOpen(false);
  });
  document.addEventListener('click', event => {
    if (!header.contains(event.target)) setMenuOpen(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && header.classList.contains('menu-open')) {
      setMenuOpen(false);
      menuButton.focus();
    }
  });
  window.matchMedia('(max-width:600px)').addEventListener('change', () => setMenuOpen(false));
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
