/**
 * PREMIUM MOTION SYSTEM
 * Arman Singh — Portfolio
 * Custom cursor, background particles, scroll reveals
 */

/* ============================================================
   CUSTOM CURSOR
   ============================================================ */
function initCustomCursor() {
  // Only activate on pointer devices (desktop/laptop)
  const isTouch = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (isTouch || prefersReducedMotion) return;

  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');

  if (!dot || !ring) return;

  // Enable custom cursor on body
  document.body.classList.add('custom-cursor-active');

  let mouseX = -100, mouseY = -100;
  let ringX = -100, ringY = -100;
  let rafId = null;
  let isVisible = false;

  // Direct position for dot (instant)
  const moveDot = () => {
    dot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
  };

  // Lerp ring position for trailing effect
  const lerp = (a, b, t) => a + (b - a) * t;
  const LERP_FACTOR = 0.12;

  const animateRing = () => {
    ringX = lerp(ringX, mouseX, LERP_FACTOR);
    ringY = lerp(ringY, mouseY, LERP_FACTOR);
    ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
    rafId = requestAnimationFrame(animateRing);
  };

  // Interactive elements that expand the ring
  const linkSelectors = 'a, button, [role="button"], input, textarea, select, label[for]';
  const cardSelectors = '.project-card, .cert-card, .channel-card, .about-info-card, .skill-category-card, .skill-acc-card, .edu-card';

  const onMouseMove = (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    if (!isVisible) {
      dot.classList.remove('is-hidden');
      ring.classList.remove('is-hidden');
      isVisible = true;
    }

    moveDot();
  };

  const onMouseOver = (e) => {
    const target = e.target;
    const isCard = target.closest(cardSelectors);
    const isLink = target.closest(linkSelectors);

    if (isCard) {
      dot.classList.add('is-card');
      ring.classList.add('is-card');
      dot.classList.remove('is-link');
      ring.classList.remove('is-link');
    } else if (isLink) {
      dot.classList.add('is-link');
      ring.classList.add('is-link');
      dot.classList.remove('is-card');
      ring.classList.remove('is-card');
    }
  };

  const onMouseOut = (e) => {
    const target = e.relatedTarget;
    if (!target || target === document.documentElement) return;
    const isCard = target.closest ? target.closest(cardSelectors) : false;
    const isLink = target.closest ? target.closest(linkSelectors) : false;

    if (!isCard && !isLink) {
      dot.classList.remove('is-link', 'is-card');
      ring.classList.remove('is-link', 'is-card');
    }
  };

  const onMouseLeave = () => {
    dot.classList.add('is-hidden');
    ring.classList.add('is-hidden');
    isVisible = false;
  };

  const onMouseEnter = () => {
    dot.classList.remove('is-hidden');
    ring.classList.remove('is-hidden');
    isVisible = true;
  };

  const onMouseDown = () => {
    dot.classList.add('is-clicking');
    ring.classList.add('is-clicking');
  };

  const onMouseUp = () => {
    dot.classList.remove('is-clicking');
    ring.classList.remove('is-clicking');
  };

  // Bind events
  document.addEventListener('mousemove', onMouseMove, { passive: true });
  document.addEventListener('mouseover', onMouseOver, { passive: true });
  document.addEventListener('mouseout', onMouseOut, { passive: true });
  document.addEventListener('mouseleave', onMouseLeave, { passive: true });
  document.addEventListener('mouseenter', onMouseEnter, { passive: true });
  document.addEventListener('mousedown', onMouseDown, { passive: true });
  document.addEventListener('mouseup', onMouseUp, { passive: true });

  // Start ring animation loop
  rafId = requestAnimationFrame(animateRing);

  // Cleanup function
  return () => {
    document.removeEventListener('mousemove', onMouseMove);
    document.removeEventListener('mouseover', onMouseOver);
    document.removeEventListener('mouseout', onMouseOut);
    document.removeEventListener('mouseleave', onMouseLeave);
    document.removeEventListener('mouseenter', onMouseEnter);
    document.removeEventListener('mousedown', onMouseDown);
    document.removeEventListener('mouseup', onMouseUp);
    if (rafId) cancelAnimationFrame(rafId);
    document.body.classList.remove('custom-cursor-active');
  };
}

/* ============================================================
   LIGHT PARTICLES — Extremely subtle floating dots
   Only on desktop, dark mode feels more premium with tiny particles
   ============================================================ */
function initLightParticles() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
  if (prefersReducedMotion || isTouch) return;

  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let rafId = null;
  let particles = [];

  const resize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };

  resize();

  const isDark = () => {
    const theme = document.documentElement.getAttribute('data-theme');
    return theme !== 'light';
  };

  // Create a small number of particles
  const createParticle = () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.2 + 0.3,
    vx: (Math.random() - 0.5) * 0.12,
    vy: (Math.random() - 0.5) * 0.12,
    alpha: Math.random() * 0.3 + 0.05,
    alphaDir: (Math.random() > 0.5 ? 1 : -1) * 0.003
  });

  const PARTICLE_COUNT = 28;
  particles = Array.from({ length: PARTICLE_COUNT }, createParticle);

  const animate = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Only draw particles on dark mode
    if (isDark()) {
      particles.forEach((p) => {
        // Move
        p.x += p.vx;
        p.y += p.vy;

        // Pulse opacity
        p.alpha += p.alphaDir;
        if (p.alpha > 0.35 || p.alpha < 0.04) p.alphaDir *= -1;

        // Wrap around edges
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        // Draw
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = '#94A3B8';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
    }

    rafId = requestAnimationFrame(animate);
  };

  animate();

  // Handle resize
  const onResize = () => {
    resize();
    particles = Array.from({ length: PARTICLE_COUNT }, createParticle);
  };

  window.addEventListener('resize', onResize, { passive: true });

  return () => {
    if (rafId) cancelAnimationFrame(rafId);
    window.removeEventListener('resize', onResize);
  };
}

/* ============================================================
   ENHANCED SCROLL REVEAL
   ============================================================ */
function initScrollReveal() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // All reveal elements including new .reveal-section class
  const allRevealEls = document.querySelectorAll(
    '.about-reveal, .skills-reveal, .projects-reveal, .coding-reveal, ' +
    '.education-reveal, .certifications-reveal, .activity-reveal, .contact-reveal, ' +
    '.reveal-on-scroll, .reveal-section'
  );

  if (allRevealEls.length === 0) return;

  const reveal = (el) => {
    el.classList.add('is-revealed', 'is-visible');
  };

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    allRevealEls.forEach(reveal);
    return;
  }

  const checkInitialVisibility = () => {
    allRevealEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 120) {
        reveal(el);
      }
    });
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        reveal(entry.target);
        obs.unobserve(entry.target);
      }
    });
  }, {
    rootMargin: '60px 0px 40px 0px',
    threshold: 0.05
  });

  allRevealEls.forEach((el) => observer.observe(el));
  checkInitialVisibility();

  window.addEventListener('hashchange', () => {
    setTimeout(checkInitialVisibility, 150);
  });
}

/* ============================================================
   EXPORT & INIT
   ============================================================ */
export function initMotion() {
  initCustomCursor();
}

export { initScrollReveal };