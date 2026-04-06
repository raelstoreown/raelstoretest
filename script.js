/* ============================================
   RAEL STORE — script.js
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Custom Cursor ─────────────────────────── */
  const cursor     = document.getElementById('cursor');
  const cursorRing = document.getElementById('cursor-ring');
  let mouseX = 0, mouseY = 0;
  let ringX  = 0, ringY  = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top  = mouseY + 'px';
  });

  (function animateRing() {
    ringX += (mouseX - ringX) * 0.13;
    ringY += (mouseY - ringY) * 0.13;
    cursorRing.style.left = ringX + 'px';
    cursorRing.style.top  = ringY + 'px';
    requestAnimationFrame(animateRing);
  })();

  document.querySelectorAll('a, button').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.width  = '5px';
      cursor.style.height = '5px';
      cursorRing.style.width  = '52px';
      cursorRing.style.height = '52px';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.width  = '8px';
      cursor.style.height = '8px';
      cursorRing.style.width  = '32px';
      cursorRing.style.height = '32px';
    });
  });

  /* ── Navbar scroll ─────────────────────────── */
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  });

  /* ── Scroll Reveal ─────────────────────────── */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(
    '.section-header, .reveal, .reveal-x, .reveal-xr, ' +
    '.joki-card, .cat-card, .testi-card, .testi-featured, ' +
    '.why-card, .why-headline, .why-body, .fcta-title'
  ).forEach((el, i) => {
    // Stagger siblings
    const parent = el.parentElement;
    const siblings = parent
      ? [...parent.querySelectorAll('.joki-card, .cat-card, .testi-card, .why-card')]
      : [];
    const idx = siblings.indexOf(el);
    if (idx > 0) {
      el.style.transitionDelay = (idx * 0.08) + 's';
    }
    revealObserver.observe(el);
  });

  /* ── Order button feedback ─────────────────── */
  document.querySelectorAll('.joki-order').forEach(btn => {
    btn.addEventListener('click', function () {
      const original = this.textContent;
      this.textContent = '✓ Ditambahkan';
      this.style.background = 'var(--blue)';
      this.style.color = 'var(--bg)';
      this.style.borderColor = 'var(--blue)';
      setTimeout(() => {
        this.textContent = original;
        this.style.background = '';
        this.style.color = '';
        this.style.borderColor = '';
      }, 1600);
    });
  });

  /* ── Hero parallax orb ─────────────────────── */
  const heroBg = document.querySelector('.hero-bg');
  if (heroBg) {
    document.addEventListener('mousemove', e => {
      const x = (e.clientX / window.innerWidth  - 0.5) * 30;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      heroBg.style.transform = `translate(${x}px, ${y}px)`;
    });
  }

  /* ── Floating particles in hero ────────────── */
  const heroEl = document.getElementById('hero');
  if (heroEl) {
    for (let i = 0; i < 20; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      p.style.cssText = `
        left: ${Math.random() * 100}%;
        top: ${40 + Math.random() * 50}%;
        animation-duration: ${4 + Math.random() * 6}s;
        animation-delay: ${Math.random() * 6}s;
        background: ${Math.random() > 0.5 ? 'var(--blue)' : 'var(--gold)'};
        opacity: 0;
      `;
      heroEl.appendChild(p);
    }
  }

  /* ── Smooth anchor links ───────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ── Counter animation on hero stats ─────────── */
  function animateCount(el, target, suffix = '', duration = 1500) {
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        el.textContent = target + suffix;
        clearInterval(timer);
      } else {
        el.textContent = Math.floor(start) + suffix;
      }
    }, 16);
  }

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target, 10);
        const suffix = el.dataset.suffix || '';
        animateCount(el, target, suffix);
        statsObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('[data-target]').forEach(el => {
    statsObserver.observe(el);
  });

});
