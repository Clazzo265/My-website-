(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
    }));
  }

  const headline = document.querySelector('[data-rotate]');
  if (headline && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const words = headline.dataset.rotate.split(',');
    let index = 0;
    window.setInterval(() => {
      headline.style.opacity = '0';
      headline.style.transform = 'translateY(9px)';
      window.setTimeout(() => {
        index = (index + 1) % words.length;
        headline.textContent = words[index];
        headline.style.opacity = '1';
        headline.style.transform = 'translateY(0)';
      }, 360);
    }, 3000);
  }

  const revealTargets = document.querySelectorAll('.section-kicker, .about-grid, .section-heading, .project-card, .capability, .contact-inner');
  revealTargets.forEach(el => el.classList.add('reveal'));
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealTargets.forEach(el => observer.observe(el));
  } else {
    revealTargets.forEach(el => el.classList.add('is-visible'));
  }

  const glow = document.querySelector('.pointer-glow');
  if (glow && window.matchMedia('(pointer:fine)').matches) {
    window.addEventListener('pointermove', event => {
      glow.style.left = event.clientX + 'px';
      glow.style.top = event.clientY + 'px';
    }, { passive: true });
  }
})();