/* ============================================================
   GROUPE VALMONT — PREMIUM INTERACTIONS & ANIMATIONS
   ============================================================ */

gsap.registerPlugin(ScrollTrigger);

/* ============================================================
   CUSTOM CURSOR
   ============================================================ */
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursor-follower');
let mouseX = 0, mouseY = 0;
let cursorX = 0, cursorY = 0;
let followerX = 0, followerY = 0;

if (cursor && follower && window.matchMedia('(pointer: fine)').matches) {
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function animateCursor() {
    cursorX += (mouseX - cursorX) * 0.2;
    cursorY += (mouseY - cursorY) * 0.2;
    followerX += (mouseX - followerX) * 0.1;
    followerY += (mouseY - followerY) * 0.1;

    cursor.style.transform = `translate(${cursorX - 4}px, ${cursorY - 4}px)`;
    follower.style.transform = `translate(${followerX - 16}px, ${followerY - 16}px)`;

    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // Hover states
  const hoverTargets = document.querySelectorAll('a, button, .brand-card, .territory-card, .pillar-card');
  hoverTargets.forEach(el => {
    el.addEventListener('mouseenter', () => follower.classList.add('hover'));
    el.addEventListener('mouseleave', () => follower.classList.remove('hover'));
  });
}

/* ============================================================
   NAVBAR SCROLL EFFECT
   ============================================================ */
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const currentScroll = window.scrollY;
  navbar.classList.toggle('scrolled', currentScroll > 50);
  lastScroll = currentScroll;
}, { passive: true });

/* ============================================================
   PROGRESS BAR
   ============================================================ */
const progressBar = document.getElementById('progressBar');
window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollTop / docHeight;
  progressBar.style.transform = `scaleX(${progress})`;
}, { passive: true });

/* ============================================================
   MOBILE MENU
   ============================================================ */
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
const mobileLinks = document.querySelectorAll('.mobile-link');

menuToggle.addEventListener('click', () => {
  menuToggle.classList.toggle('open');
  mobileMenu.classList.toggle('open');
  document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
});

mobileLinks.forEach(link => {
  link.addEventListener('click', () => {
    menuToggle.classList.remove('open');
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  });
});

/* ============================================================
   PARTICLES
   ============================================================ */
const particlesContainer = document.getElementById('particles');
if (particlesContainer) {
  const particleCount = window.innerWidth < 768 ? 15 : 30;
  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.top = `${Math.random() * 100}%`;
    particle.style.setProperty('--tx', `${(Math.random() - 0.5) * 200}px`);
    particle.style.setProperty('--ty', `${(Math.random() - 0.5) * 200}px`);
    particle.style.animationDelay = `${Math.random() * 15}s`;
    particle.style.animationDuration = `${10 + Math.random() * 10}s`;
    const size = 2 + Math.random() * 3;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particlesContainer.appendChild(particle);
  }
}

/* ============================================================
   HERO ENTRANCE ANIMATIONS
   ============================================================ */
const heroTl = gsap.timeline({ delay: 0.3 });

heroTl
  .to('.hero-badge', {
    opacity: 1,
    y: 0,
    duration: 0.8,
    ease: 'power3.out'
  })
  .to('.hero-title span:first-child', {
    clipPath: 'inset(0 0 0% 0)',
    duration: 1,
    ease: 'power3.out'
  }, '-=0.4')
  .to('.hero-title span:last-child', {
    clipPath: 'inset(0 0 0% 0)',
    duration: 1,
    ease: 'power3.out'
  }, '-=0.7')
  .to('.hero-title', {
    opacity: 1,
    duration: 0.1
  }, '-=1')
  .to('.hero-subtitle', {
    opacity: 1,
    y: 0,
    duration: 0.8,
    ease: 'power3.out'
  }, '-=0.5')
  .to('.hero-cta', {
    opacity: 1,
    y: 0,
    duration: 0.8,
    ease: 'power3.out'
  }, '-=0.5')
  .to('.hero-brands', {
    opacity: 1,
    y: 0,
    duration: 0.8,
    ease: 'power3.out'
  }, '-=0.5');

/* ============================================================
   SCROLL REVEAL ANIMATIONS
   ============================================================ */

// Section headers
gsap.utils.toArray('.section-header').forEach(header => {
  gsap.to(header, {
    scrollTrigger: {
      trigger: header,
      start: 'top 85%',
      toggleActions: 'play none none none',
    },
    opacity: 1,
    y: 0,
    duration: 0.8,
    ease: 'power3.out'
  });
});

// Brand cards
gsap.utils.toArray('.brand-card').forEach((card, i) => {
  gsap.to(card, {
    scrollTrigger: {
      trigger: card,
      start: 'top 85%',
      toggleActions: 'play none none none',
    },
    opacity: 1,
    y: 0,
    duration: 0.8,
    delay: i * 0.15,
    ease: 'power3.out'
  });
});

// Pillar cards
gsap.utils.toArray('.pillar-card').forEach((card, i) => {
  gsap.to(card, {
    scrollTrigger: {
      trigger: card,
      start: 'top 90%',
      toggleActions: 'play none none none',
    },
    opacity: 1,
    y: 0,
    duration: 0.6,
    delay: i * 0.1,
    ease: 'power3.out'
  });
});

// Territory cards
gsap.utils.toArray('.territory-card').forEach((card, i) => {
  gsap.to(card, {
    scrollTrigger: {
      trigger: card,
      start: 'top 90%',
      toggleActions: 'play none none none',
    },
    opacity: 1,
    y: 0,
    duration: 0.7,
    delay: i * 0.08,
    ease: 'power3.out'
  });
});

// Contact info items
gsap.utils.toArray('.contact-info-item').forEach((item, i) => {
  gsap.to(item, {
    scrollTrigger: {
      trigger: item,
      start: 'top 90%',
      toggleActions: 'play none none none',
    },
    opacity: 1,
    x: 0,
    duration: 0.6,
    delay: i * 0.1,
    ease: 'power3.out'
  });
});

// Form fields
gsap.utils.toArray('.form-field').forEach((field, i) => {
  gsap.to(field, {
    scrollTrigger: {
      trigger: field,
      start: 'top 95%',
      toggleActions: 'play none none none',
    },
    opacity: 1,
    y: 0,
    duration: 0.5,
    delay: i * 0.05,
    ease: 'power3.out'
  });
});

/* ============================================================
   PARALLAX EFFECTS
   ============================================================ */
gsap.utils.toArray('.brand-card .h-64, .brand-card .h-72').forEach(el => {
  gsap.to(el.querySelector('div'), {
    scrollTrigger: {
      trigger: el,
      start: 'top bottom',
      end: 'bottom top',
      scrub: 1,
    },
    y: -20,
    ease: 'none'
  });
});

/* ============================================================
   SMOOTH SCROLL FOR ANCHOR LINKS
   ============================================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const offset = 80;
      const targetPosition = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  });
});

/* ============================================================
   ACTIVE NAV LINK ON SCROLL
   ============================================================ */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 150;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('text-gold');
    link.classList.add('text-ivory/60');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.remove('text-ivory/60');
      link.classList.add('text-gold');
    }
  });
}, { passive: true });

/* ============================================================
   CONTACT FORM
   ============================================================ */
const contactForm = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Animate button
    const originalContent = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i><span>Envoi en cours...</span>';
    submitBtn.disabled = true;
    submitBtn.classList.add('opacity-80');

    // Simulate send
    setTimeout(() => {
      submitBtn.innerHTML = '<i class="fa-solid fa-check"></i><span>Message envoyé avec succès</span>';
      submitBtn.classList.remove('bg-gold', 'hover:bg-goldLight');
      submitBtn.classList.add('bg-emerald-600', 'hover:bg-emerald-700');

      setTimeout(() => {
        submitBtn.innerHTML = originalContent;
        submitBtn.disabled = false;
        submitBtn.classList.remove('opacity-80', 'bg-emerald-600', 'hover:bg-emerald-700');
        submitBtn.classList.add('bg-gold', 'hover:bg-goldLight');
        contactForm.reset();
      }, 3000);
    }, 1500);
  });
}

/* ============================================================
   BRAND CARD TILT EFFECT (Desktop)
   ============================================================ */
if (window.matchMedia('(pointer: fine)').matches) {
  document.querySelectorAll('.brand-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / 20;
      const rotateY = (centerX - x) / 20;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
  });
}

/* ============================================================
   MAGNETIC BUTTON EFFECT
   ============================================================ */
if (window.matchMedia('(pointer: fine)').matches) {
  document.querySelectorAll('.btn-magnetic').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate(0, 0)';
    });
  });
}

/* ============================================================
   FOOTER LINK HOVER ANIMATION
   ============================================================ */
document.querySelectorAll('footer a, footer li').forEach(link => {
  link.addEventListener('mouseenter', function() {
    if (this.tagName === 'A') {
      this.style.paddingLeft = '4px';
    }
  });
  link.addEventListener('mouseleave', function() {
    if (this.tagName === 'A') {
      this.style.paddingLeft = '0';
    }
  });
});

/* ============================================================
   SCROLL VELOCITY TILT (Subtle)
   ============================================================ */
let scrollVelocity = 0;
let lastScrollY = window.scrollY;

window.addEventListener('scroll', () => {
  scrollVelocity = window.scrollY - lastScrollY;
  lastScrollY = window.scrollY;

  document.querySelectorAll('.brand-card, .territory-card').forEach(el => {
    const tilt = Math.min(Math.max(scrollVelocity * 0.02, -2), 2);
    el.style.transform = `skewY(${tilt}deg)`;
  });

  clearTimeout(window.scrollTimeout);
  window.scrollTimeout = setTimeout(() => {
    document.querySelectorAll('.brand-card, .territory-card').forEach(el => {
      el.style.transform = 'skewY(0deg)';
    });
  }, 150);
}, { passive: true });

/* ============================================================
   INTERSECTION OBSERVER FOR FADE IN
   ============================================================ */
const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

/* ============================================================
   PAGE LOAD COMPLETE
   ============================================================ */
window.addEventListener('load', () => {
  document.body.classList.add('loaded');
});
