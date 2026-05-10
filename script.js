const navToggle = document.getElementById('navToggle');
const navbar = document.getElementById('navbar');

navToggle?.addEventListener('click', () => {
  navbar.classList.toggle('open');
  const expanded = navbar.classList.contains('open');
  navToggle.setAttribute('aria-label', expanded ? 'Close navigation' : 'Open navigation');
});

const links = document.querySelectorAll('.nav a');
links.forEach((link) => {
  link.addEventListener('click', () => {
    if (navbar.classList.contains('open')) {
      navbar.classList.remove('open');
    }
  });
});

const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      }
    });
  },
  {
    threshold: 0.15,
    rootMargin: '0px 0px -120px 0px',
  }
);

revealElements.forEach((el, index) => {
  el.style.setProperty('--delay', `${index * 0.08}s`);
  revealObserver.observe(el);
});
