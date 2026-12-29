/* ALIHSAN AI Skills Academy — accessible interactions */
(() => {
  const languageButton = document.getElementById('language');
  let language = 'en';
  function setLanguage(next) {
    language = next;
    document.documentElement.lang = next;
    document.querySelectorAll('[data-en]').forEach((el) => {
      const value = el.dataset[next];
      if (value) el.innerHTML = value;
    });
    if (languageButton) languageButton.textContent = next === 'en' ? 'HAUSA' : 'ENGLISH';
    document.querySelectorAll('input').forEach((input) => {
      const placeholders = {
        name: next === 'en' ? 'Your full name' : 'Cikakken sunanka',
        email: next === 'en' ? 'you@example.com' : 'sunanka@example.com',
        phone: '+234...'
      };
      if (placeholders[input.name]) input.placeholder = placeholders[input.name];
    });
  }
  if (languageButton) languageButton.addEventListener('click', () => setLanguage(language === 'en' ? 'ha' : 'en'));
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
  const menu = document.getElementById('menu');
  const nav = document.querySelector('.topbar nav');
  if (menu && nav) {
    menu.setAttribute('aria-expanded', 'false');
    menu.addEventListener('click', () => {
      const open = menu.getAttribute('aria-expanded') !== 'true';
      menu.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('nav-open', open);
    });
    nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
      menu.setAttribute('aria-expanded', 'false');
      nav.classList.remove('nav-open');
    }));
  }
  const form = document.getElementById('enrollForm');
  if (form) form.addEventListener('submit', (event) => {
    event.preventDefault();
    const message = document.getElementById('formMessage');
    if (message) message.textContent = language === 'en'
      ? 'Registration checkout is being connected. Payment is not active yet.'
      : 'Ana kan haɗa tsarin rajista da biyan kuɗi. Har yanzu ba a kunna biyan kuɗi ba.';
  });
  const revealItems = document.querySelectorAll('.why-card,.skill-card,.journey-steps>div,.faq-list details');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    }), { threshold: 0.12 });
    revealItems.forEach((item) => {
      item.classList.add('reveal');
      observer.observe(item);
    });
  }
  const visual = document.querySelector('.hero-visual');
  const dashboard = document.querySelector('.dashboard');
  if (visual && dashboard && !window.matchMedia('(prefers-reduced-motion: reduce)').matches && !window.matchMedia('(hover: none)').matches) {
    let frame = 0;
    visual.addEventListener('pointermove', (event) => {
      const rect = visual.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        dashboard.style.animationPlayState = 'paused';
        dashboard.style.transform = `rotateY(${-12 + x * 10}deg) rotateX(${7 - y * 8}deg) rotateZ(-1deg) translate3d(${x * 7}px,${y * -7}px,50px)`;
      });
    });
    visual.addEventListener('pointerleave', () => {
      cancelAnimationFrame(frame);
      dashboard.style.animationPlayState = '';
      dashboard.style.transform = '';
    });
  }
})();