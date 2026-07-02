/* ================================================
   ASMITRIX — Shared Site Interactions
   ================================================ */

// === Page Loader ===
window.addEventListener('load', () => {
  const loader = document.getElementById('pageLoader');
  if (loader) setTimeout(() => loader.classList.add('out'), 900);
});

// === AOS Init ===
if (window.AOS) {
  AOS.init({ duration: 750, easing: 'ease-out-cubic', once: true, offset: 60 });
}

// === Custom Cursor ===
(function initCursor() {
  const cursor = document.getElementById('cursor');
  const cursorRing = document.getElementById('cursorRing');
  if (!cursor || !cursorRing) return;
  let mx = 0, my = 0;
  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cursor.style.left = mx + 'px';
    cursor.style.top = my + 'px';
  });
  setInterval(() => {
    cursorRing.style.left = mx + 'px';
    cursorRing.style.top = my + 'px';
  }, 60);
  function bindHoverTargets() {
    document.querySelectorAll('a, button, .service-card, .why-card, .tech-item, .work-card, .project-card, .filter-btn').forEach(el => {
      el.addEventListener('mouseenter', () => { cursor.classList.add('hover'); cursorRing.classList.add('hover'); });
      el.addEventListener('mouseleave', () => { cursor.classList.remove('hover'); cursorRing.classList.remove('hover'); });
    });
  }
  bindHoverTargets();
  window._rebindCursor = bindHoverTargets;
})();

// === Navbar scroll state ===
const navbar = document.getElementById('navbar');
const scrollTopBtn = document.getElementById('scrollTop');
window.addEventListener('scroll', () => {
  if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 50);
  if (scrollTopBtn) scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
});

// === Mobile Menu ===
(function initMobileMenu() {
  const navToggle = document.getElementById('navToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const overlay = document.getElementById('mobileOverlay');
  if (!navToggle || !mobileMenu || !overlay) return;
  function openMenu() { mobileMenu.classList.add('open'); overlay.classList.add('open'); navToggle.classList.add('open'); document.body.style.overflow = 'hidden'; }
  function closeMenu() { mobileMenu.classList.remove('open'); overlay.classList.remove('open'); navToggle.classList.remove('open'); document.body.style.overflow = ''; }
  navToggle.addEventListener('click', () => mobileMenu.classList.contains('open') ? closeMenu() : openMenu());
  overlay.addEventListener('click', closeMenu);
  mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
})();

// === Scroll to Top ===
if (scrollTopBtn) {
  scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// === Counter Animation ===
(function initCounters() {
  const counters = document.querySelectorAll('.counter');
  if (!counters.length) return;
  const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.target);
      const suffix = el.dataset.suffix || '';
      const duration = 2000;
      const steps = 60;
      const inc = target / steps;
      let current = 0, step = 0;
      const timer = setInterval(() => {
        step++;
        current = Math.min(Math.round(inc * step), target);
        el.textContent = current + suffix;
        if (current >= target) clearInterval(timer);
      }, duration / steps);
      counterObserver.unobserve(el);
    });
  }, { threshold: 0.6 });
  counters.forEach(el => counterObserver.observe(el));
})();

// === FAQ Accordion ===
(function initFAQ() {
  document.querySelectorAll('.faq-q').forEach(q => {
    q.addEventListener('click', () => {
      const item = q.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });
})();

// === Testimonial Carousel ===
(function initTestimonials() {
  const track = document.getElementById('testiTrack');
  if (!track) return;
  let currentSlide = 0;
  const dots = document.querySelectorAll('.t-dot');
  const slides = document.querySelectorAll('.testi-card');
  function goTo(n) {
    currentSlide = (n + slides.length) % slides.length;
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === currentSlide));
  }
  const nextBtn = document.getElementById('testiNext');
  const prevBtn = document.getElementById('testiPrev');
  if (nextBtn) nextBtn.addEventListener('click', () => goTo(currentSlide + 1));
  if (prevBtn) prevBtn.addEventListener('click', () => goTo(currentSlide - 1));
  dots.forEach(d => d.addEventListener('click', () => goTo(parseInt(d.dataset.slide))));
  const wrap = track.closest('.testi-carousel-wrap');
  const autoSlide = setInterval(() => goTo(currentSlide + 1), 5500);
  if (wrap) wrap.addEventListener('mouseenter', () => clearInterval(autoSlide));
})();

// === Contact Form ===
(function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('.form-btn');
    btn.innerHTML = '<span>Sending...</span><i class="fa-solid fa-spinner fa-spin"></i>';
    btn.disabled = true;
    setTimeout(() => {
      btn.style.display = 'none';
      const success = document.getElementById('formSuccess');
      if (success) success.style.display = 'block';
    }, 1800);
  });
})();

// === Newsletter ===
(function initNewsletter() {
  const btn = document.querySelector('.newsletter-btn');
  if (!btn) return;
  btn.addEventListener('click', function() {
    const inp = this.previousElementSibling;
    if (inp && inp.value.includes('@')) {
      this.textContent = '✓ Subscribed!';
      inp.value = '';
      setTimeout(() => this.textContent = 'Subscribe', 3000);
    }
  });
})();

// === Smooth nav link active state (home page) ===
(function initSectionObserver() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');
  if (!sections.length || !navLinks.length) return;
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(a => {
          a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id);
        });
      }
    });
  }, { threshold: 0.4 });
  sections.forEach(s => sectionObserver.observe(s));
})();

// === GSAP Hero Animations (home page only) ===
if (window.gsap && document.querySelector('.hero')) {
  if (window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
  gsap.from('.hero-eyebrow', { duration: 0.8, y: 30, opacity: 0, ease: 'power3.out', delay: 1.1 });
  gsap.from('.hero-title .line span', {
    duration: 1, y: '110%', opacity: 0, stagger: 0.12, ease: 'power3.out', delay: 1.3
  });
  gsap.from('.hero-desc', { duration: 0.9, y: 25, opacity: 0, ease: 'power3.out', delay: 1.7 });
  gsap.from('.hero-btns', { duration: 0.8, y: 20, opacity: 0, ease: 'power3.out', delay: 1.9 });
  gsap.from('.hero-stats', { duration: 0.8, y: 20, opacity: 0, ease: 'power3.out', delay: 2.0 });
  gsap.from('.hero-illustration', { duration: 1.2, x: 60, opacity: 0, ease: 'power3.out', delay: 1.2 });
  gsap.from('.float-pill', { duration: 0.8, scale: 0.8, opacity: 0, stagger: 0.15, ease: 'back.out(1.7)', delay: 2.1 });

  if (window.ScrollTrigger) {
    gsap.to('.hero-illustration', {
      y: -40,
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1.5 }
    });
  }
}

// === GSAP Page Banner Animation (work page) ===
if (window.gsap && document.querySelector('.page-banner')) {
  gsap.from('.pb-breadcrumb', { duration: 0.7, y: 20, opacity: 0, ease: 'power3.out', delay: 0.3 });
  gsap.from('.pb-title', { duration: 0.9, y: 30, opacity: 0, ease: 'power3.out', delay: 0.45 });
  gsap.from('.pb-subtitle', { duration: 0.8, y: 20, opacity: 0, ease: 'power3.out', delay: 0.7 });
}
