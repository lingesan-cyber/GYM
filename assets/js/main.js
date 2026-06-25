/* ── IRONCLAD — main.js ── */

// ── NAV SCROLL EFFECT
const nav = document.getElementById('nav');
let lastScroll = 0;
let ticking = false;

window.addEventListener('scroll', () => {
  lastScroll = window.scrollY;
  if (!ticking) {
    requestAnimationFrame(() => {
      nav.classList.toggle('scrolled', lastScroll > 60);
      // Hero parallax — GPU-accelerated via translate3d
      if (heroContent && lastScroll < window.innerHeight) {
        const offset = lastScroll * 0.22;
        heroContent.style.transform = `translate3d(0, ${offset}px, 0)`;
      }
      ticking = false;
    });
    ticking = true;
  }
}, { passive: true });

// ── MOBILE BURGER MENU
const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');
const mobileLinks = document.querySelectorAll('.mobile-link');

burger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
  burger.setAttribute('aria-expanded', mobileMenu.classList.contains('open'));
});

mobileLinks.forEach(link => {
  link.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

document.addEventListener('click', (e) => {
  if (!mobileMenu.contains(e.target) && !burger.contains(e.target)) {
    mobileMenu.classList.remove('open');
  }
});

// ── SCROLL REVEAL
const revealTargets = document.querySelectorAll(
  '.program-card, .trainer-card, .pricing-card, .testimonial, .stat, .vg-block, .gallery-item'
);

const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

revealTargets.forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translate3d(0, 20px, 0)';
  el.style.transition = `opacity 0.45s ease ${(i % 4) * 70}ms, transform 0.45s ease ${(i % 4) * 70}ms`;
  revealObs.observe(el);
});

const style = document.createElement('style');
style.textContent = '.revealed { opacity: 1 !important; transform: translate3d(0,0,0) !important; }';
document.head.appendChild(style);

// ── HERO CONTENT ref (used in scroll handler above)
const heroContent = document.querySelector('.hero__content');
if (heroContent) heroContent.style.willChange = 'transform';

// ── CONTACT FORM
const form = document.getElementById('contactForm');
const formNote = document.getElementById('formNote');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();

  if (!name || !phone) {
    formNote.textContent = 'Please fill in your name and phone.';
    formNote.style.color = '#e85c1a';
    return;
  }

  const btn = form.querySelector('button[type="submit"]');
  btn.disabled = true;
  btn.textContent = 'Booking...';

  setTimeout(() => {
    formNote.textContent = `Got it, ${name}! We'll call you within 24 hours to confirm your free trial.`;
    formNote.style.color = '#4caf50';
    form.reset();
    btn.disabled = false;
    btn.textContent = 'Book Free Trial →';
  }, 1200);
});

// ── ACTIVE NAV HIGHLIGHT
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav__links a');

const sectionObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.style.color = link.getAttribute('href') === `#${entry.target.id}` ? '#f0ece4' : '';
      });
    }
  });
}, { rootMargin: '-40% 0px -40% 0px' });

sections.forEach(s => sectionObs.observe(s));
