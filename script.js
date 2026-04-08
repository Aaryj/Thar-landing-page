/* ── script.js ── THAR 4×4 Landing Page JS ── */

/* ─── NAVBAR SCROLL ─── */
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  updateActiveNavLink();
});

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

/* ─── ACTIVE NAV LINK ─── */
const sections = document.querySelectorAll('section[id]');
const navLinkEls = document.querySelectorAll('.nav-link');

function updateActiveNavLink() {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });
  navLinkEls.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
}

/* ─── REVEAL ON SCROLL ─── */
const reveals = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, (entry.target.dataset.delay || 0));
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

reveals.forEach((el, i) => {
  el.style.transitionDelay = `${i * 0.05}s`;
  revealObserver.observe(el);
});

/* ─── COUNTER ANIMATION ─── */
function animateCounter(el) {
  const target = parseFloat(el.dataset.target || el.textContent);
  if (isNaN(target)) return;
  const duration = 2000;
  const startTime = performance.now();
  const isDecimal = el.dataset.decimal;

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = eased * target;
    el.textContent = isDecimal
      ? value.toFixed(1)
      : Math.floor(value).toLocaleString();
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('[data-target]').forEach(animateCounter);
        counterObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.3 }
);

document.querySelectorAll('.hero-stats, .specs-grid').forEach(el => {
  counterObserver.observe(el);
});

/* ─── HERO STATS (trigger immediately if in view) ─── */
const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
  const heroObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.querySelectorAll('[data-target]').forEach(animateCounter);
          }, 1200);
          heroObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );
  heroObserver.observe(heroStats);
}

/* ─── COLOUR PICKER ─── */
const colourBtns = document.querySelectorAll('.colour-btn');
const colourFilter = document.getElementById('colourFilter');
const colourName = document.getElementById('colourName');

colourBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    colourBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const color = btn.dataset.color;
    const name = btn.dataset.name;

    // Fade out
    colourFilter.style.opacity = '0';
    colourName.style.opacity = '0';

    setTimeout(() => {
      colourFilter.style.background = color;
      colourFilter.style.opacity = '1';
      colourName.textContent = name;
      colourName.style.opacity = '1';
    }, 300);
  });
});

// Set up the filter transition
if (colourFilter) {
  colourFilter.style.transition = 'background 0.6s ease, opacity 0.3s ease';
}

/* ─── SMOOTH SCROLL FOR ANCHOR LINKS ─── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (navLinks.classList.contains('open')) {
        navLinks.classList.remove('open');
      }
    }
  });
});

/* ─── PARALLAX HERO ─── */
const heroImg = document.getElementById('heroImg');
window.addEventListener('scroll', () => {
  if (heroImg && window.scrollY < window.innerHeight) {
    heroImg.style.transform = `scale(1) translateY(${window.scrollY * 0.25}px)`;
  }
}, { passive: true });

/* ─── SPEC CARDS STAGGER ─── */
const specCards = document.querySelectorAll('.spec-card');
specCards.forEach((card, i) => {
  card.style.transitionDelay = `${i * 0.08}s`;
});

/* ─── CURSOR GLOW EFFECT ─── */
const glow = document.createElement('div');
glow.style.cssText = `
  position: fixed;
  width: 300px;
  height: 300px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(201,152,42,0.07) 0%, transparent 70%);
  pointer-events: none;
  z-index: 9999;
  transform: translate(-50%, -50%);
  transition: left 0.15s ease, top 0.15s ease;
  will-change: left, top;
`;
document.body.appendChild(glow);

document.addEventListener('mousemove', (e) => {
  glow.style.left = `${e.clientX}px`;
  glow.style.top = `${e.clientY}px`;
}, { passive: true });

/* ─── PAGE LOAD ANIMATION ─── */
document.addEventListener('DOMContentLoaded', () => {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.5s ease';
  setTimeout(() => {
    document.body.style.opacity = '1';
  }, 50);
});
