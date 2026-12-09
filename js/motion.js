/**
 * MOTION DESIGN & MICRO-INTERACTIONS SYSTEM
 * Arman Singh — Portfolio
 * Manages top scroll progress indicator, idle-aware desktop custom cursor,
 * magnetic primary CTA buttons, and staggered scroll reveals.
 */

/* ============================================================
   1. TOP SCROLL PROGRESS INDICATOR (GPU scaleX)
   ============================================================ */
function initScrollProgress() {
  const bar = document.getElementById('scroll-progress-bar');
  if (!bar) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let rafId = 0;

  const update = () => {
    rafId = 0;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const progress = maxScroll > 0 ? Math.min(Math.max(window.scrollY / maxScroll, 0), 1) : 0;
    bar.style.transform = `scaleX(${progress.toFixed(4)})`;
  };

  const onScroll = () => {
    if (!rafId) rafId = requestAnimationFrame(update);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  update();
}

/* ============================================================
   2. HIGH-CONTRAST CUSTOM CURSOR (IDLE-AWARE & TAB-SAFE)
   ============================================================ */
function initCustomCursor() {
  const isTouch = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (isTouch || prefersReducedMotion) return;

  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  if (!dot || !ring) return;

  document.body.classList.add('custom-cursor-active');

  let mouseX = -100;
  let mouseY = -100;
  let ringX = -100;
  let ringY = -100;
  let rafId = 0;
  let isVisible = false;

  const LERP = 0.16;
  const linkSelectors = 'a, button, [role="button"], label[for]';
  const cardSelectors =
    '.project-card, .cert-card, .channel-card, .contact-card, .about-info-card, .skill-category-card, .skill-acc-card, .edu-card, .armanbot-window, .kb-panel';
  const nativeInputSelectors = 'input, textarea, select';

  const moveDot = () => {
    dot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
  };

  const animateRing = () => {
    if (document.hidden || !isVisible) {
      rafId = 0;
      return;
    }

    const dx = mouseX - ringX;
    const dy = mouseY - ringY;
    ringX += dx * LERP;
    ringY += dy * LERP;
    ring.style.transform = `translate(${ringX.toFixed(2)}px, ${ringY.toFixed(2)}px) translate(-50%, -50%)`;

    if (Math.abs(dx) > 0.12 || Math.abs(dy) > 0.12) {
      rafId = requestAnimationFrame(animateRing);
    } else {
      ringX = mouseX;
      ringY = mouseY;
      ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
      rafId = 0;
    }
  };

  const ensureRingLoop = () => {
    if (!rafId && isVisible && !document.hidden) {
      rafId = requestAnimationFrame(animateRing);
    }
  };

  const onMouseMove = (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    if (!isVisible) {
      ringX = mouseX;
      ringY = mouseY;
      dot.classList.remove('is-hidden');
      ring.classList.remove('is-hidden');
      isVisible = true;
    }

    moveDot();
    ensureRingLoop();
  };

  const onMouseOver = (e) => {
    const target = e.target;
    if (target.closest(nativeInputSelectors)) {
      dot.classList.add('is-hidden');
      ring.classList.add('is-hidden');
      return;
    }

    if (isVisible) {
      dot.classList.remove('is-hidden');
      ring.classList.remove('is-hidden');
    }

    const isCard = target.closest(cardSelectors);
    const isLink = target.closest(linkSelectors);

    if (isLink) {
      dot.classList.add('is-link');
      ring.classList.add('is-link');
      dot.classList.remove('is-card');
      ring.classList.remove('is-card');
    } else if (isCard) {
      dot.classList.add('is-card');
      ring.classList.add('is-card');
      dot.classList.remove('is-link');
      ring.classList.remove('is-link');
    }
  };

  const onMouseOut = (e) => {
    const next = e.relatedTarget;
    if (!next || next === document.documentElement) return;
    if (!next.closest?.(cardSelectors) && !next.closest?.(linkSelectors)) {
      dot.classList.remove('is-link', 'is-card');
      ring.classList.remove('is-link', 'is-card');
    }
  };

  const onMouseLeave = () => {
    dot.classList.add('is-hidden');
    ring.classList.add('is-hidden');
    isVisible = false;
  };

  const onMouseDown = () => {
    dot.classList.add('is-clicking');
    ring.classList.add('is-clicking');
  };

  const onMouseUp = () => {
    dot.classList.remove('is-clicking');
    ring.classList.remove('is-clicking');
  };

  const onVisibilityChange = () => {
    if (document.hidden && rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  };

  document.addEventListener('mousemove', onMouseMove, { passive: true });
  document.addEventListener('mouseover', onMouseOver, { passive: true });
  document.addEventListener('mouseout', onMouseOut, { passive: true });
  document.addEventListener('mouseleave', onMouseLeave, { passive: true });
  document.addEventListener('mousedown', onMouseDown, { passive: true });
  document.addEventListener('mouseup', onMouseUp, { passive: true });
  document.addEventListener('visibilitychange', onVisibilityChange);

  return () => {
    document.removeEventListener('mousemove', onMouseMove);
    document.removeEventListener('mouseover', onMouseOver);
    document.removeEventListener('mouseout', onMouseOut);
    document.removeEventListener('mouseleave', onMouseLeave);
    document.removeEventListener('mousedown', onMouseDown);
    document.removeEventListener('mouseup', onMouseUp);
    document.removeEventListener('visibilitychange', onVisibilityChange);
    if (rafId) cancelAnimationFrame(rafId);
    document.body.classList.remove('custom-cursor-active');
  };
}

/* ============================================================
   3. MAGNETIC PRIMARY CTA BUTTONS (DESKTOP FINE POINTER)
   ============================================================ */
function initMagneticButtons() {
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!finePointer || prefersReducedMotion) return;

  const targets = document.querySelectorAll(
    '.hero-btn, .about-resume-btn, .contact-btn-email, .contact-btn-resume, .footer-back-top, .armanbot-send-btn'
  );

  targets.forEach((el) => {
    if (el.closest('.site-header')) return; // Navbar manages its own magnetic elements
    el.classList.add('js-magnetic-cta');

    el.addEventListener(
      'pointermove',
      (e) => {
        const rect = el.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const rx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        const ry = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        el.style.setProperty('--mag-x', `${(rx * 4).toFixed(2)}px`);
        el.style.setProperty('--mag-y', `${(ry * 4).toFixed(2)}px`);
      },
      { passive: true }
    );

    el.addEventListener('pointerleave', () => {
      el.style.setProperty('--mag-x', '0px');
      el.style.setProperty('--mag-y', '0px');
    });
  });
}

/* ============================================================
   4. SCROLL-TRIGGERED SECTION REVEALS & STAGGERED CARDS
   ============================================================ */
function initScrollReveal() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const allRevealEls = document.querySelectorAll(
    '.about-reveal, .skills-reveal, .projects-reveal, .coding-reveal, ' +
    '.education-reveal, .certifications-reveal, .ask-reveal, .activity-reveal, .contact-reveal, ' +
    '.reveal-on-scroll, .reveal-section'
  );

  if (allRevealEls.length === 0) return;

  // Assign gentle 75ms stagger among sibling cards inside grids/lists
  const staggerGroups = ['.cert-grid', '.about-stats-grid', '.projects-list', '.education-timeline'];
  staggerGroups.forEach((groupSel) => {
    const group = document.querySelector(groupSel);
    if (!group) return;
    const children = group.querySelectorAll(
      '.certifications-reveal, .about-stat-card, .projects-reveal, .education-reveal'
    );
    children.forEach((child, idx) => {
      const delayMs = Math.min(idx * 75, 300);
      child.style.transitionDelay = `${delayMs}ms`;
    });
  });

  const reveal = (el) => {
    el.classList.add('is-revealed', 'is-visible');
    const delayMs = parseInt(el.style.transitionDelay || '0', 10);
    if (delayMs > 0) {
      window.setTimeout(() => {
        el.style.transitionDelay = '0ms';
      }, delayMs + 560);
    }
  };

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    allRevealEls.forEach(reveal);
    return;
  }

  const checkInitialVisibility = () => {
    allRevealEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 100) {
        reveal(el);
      }
    });
  };

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          reveal(entry.target);
          obs.unobserve(entry.target);
        }
      });
    },
    {
      rootMargin: '40px 0px 30px 0px',
      threshold: 0.05
    }
  );

  allRevealEls.forEach((el) => observer.observe(el));
  checkInitialVisibility();

  window.addEventListener('hashchange', () => {
    setTimeout(checkInitialVisibility, 150);
  });
}

/* ============================================================
   5. PUBLIC EXPORTS
   ============================================================ */
export function initMotion() {
  initScrollProgress();
  initCustomCursor();
  initMagneticButtons();
}

export { initScrollReveal };
