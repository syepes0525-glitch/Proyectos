// =============================================
// MINING & ENVIRONMENT SAS ESP - Main JS
// =============================================

document.addEventListener('DOMContentLoaded', () => {

  // ---- Navbar scroll behavior ----
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    navbar?.classList.toggle('scrolled', window.scrollY > 40);
    scrollTopBtn?.classList.toggle('visible', window.scrollY > 300);
  });

  // ---- Mobile menu toggle ----
  const toggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  toggle?.addEventListener('click', () => navLinks?.classList.toggle('open'));
  document.querySelectorAll('.nav-links a').forEach(a =>
    a.addEventListener('click', () => navLinks?.classList.remove('open'))
  );

  // ---- Active nav link (current page) ----
  const currentPage = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href')?.split('/').pop();
    if (href === currentPage) a.classList.add('active');
  });

  // ---- Scroll-to-top button ----
  const scrollTopBtn = document.querySelector('.scroll-top');
  scrollTopBtn?.addEventListener('click', () =>
    window.scrollTo({ top: 0, behavior: 'smooth' })
  );

  // ---- Intersection Observer animations ----
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

  // ---- Counter animation ----
  const animateCounters = () => {
    document.querySelectorAll('[data-count]').forEach(el => {
      const target = +el.dataset.count;
      const suffix = el.dataset.suffix || '';
      const duration = 1800;
      const step = target / (duration / 16);
      let current = 0;
      const timer = setInterval(() => {
        current = Math.min(current + step, target);
        el.textContent = Math.floor(current) + suffix;
        if (current >= target) clearInterval(timer);
      }, 16);
    });
  };

  const heroSection = document.querySelector('.hero');
  if (heroSection) {
    const counterObserver = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { animateCounters(); counterObserver.disconnect(); }
    }, { threshold: 0.3 });
    counterObserver.observe(heroSection);
  }

  // ---- Contact form ----
  const form = document.getElementById('contactForm');
  form?.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const original = btn.innerHTML;
    btn.innerHTML = '✅ Mensaje enviado';
    btn.disabled = true;
    setTimeout(() => { btn.innerHTML = original; btn.disabled = false; form.reset(); }, 3000);
  });

  // ---- Add fade-in class to grid cards ----
  document.querySelectorAll(
    '.service-card, .project-card, .team-card, .cert-card, .stat-card'
  ).forEach((el, i) => {
    el.classList.add('fade-in');
    el.style.transitionDelay = `${(i % 4) * 80}ms`;
  });

});

// CSS for .fade-in is injected here to avoid an extra file
const style = document.createElement('style');
style.textContent = `
  .fade-in { opacity: 0; transform: translateY(24px); transition: opacity .6s ease, transform .6s ease; }
  .fade-in.visible { opacity: 1; transform: none; }
`;
document.head.appendChild(style);
