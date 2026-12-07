/**
 * ABOUT SECTION INTERACTIVE CONTROLLER
 * Arman Singh — Portfolio
 * Manages verified stat count-up animations and smooth Polaroid pointer tilt.
 */

function initAboutStats() {
  const counters = document.querySelectorAll('.about-stats-grid .js-count-up');
  if (counters.length === 0) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const setFinalValue = (el) => {
    const target = parseFloat(el.getAttribute('data-target') || '0');
    const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
    el.textContent = decimals > 0 ? target.toFixed(decimals) : String(Math.round(target));
  };

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    counters.forEach(setFinalValue);
    return;
  }

  let hasAnimated = false;
  const grid = document.querySelector('.about-stats-grid');
  if (!grid) return;

  const runAnimation = () => {
    if (hasAnimated) return;
    hasAnimated = true;

    const duration = 720;
    const start = performance.now();

    function frame(now) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);

      counters.forEach((el) => {
        const target = parseFloat(el.getAttribute('data-target') || '0');
        const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
        const current = target * eased;
        el.textContent = decimals > 0 ? current.toFixed(decimals) : String(Math.round(current));
      });

      if (progress < 1) {
        window.requestAnimationFrame(frame);
      } else {
        counters.forEach(setFinalValue);
      }
    }

    window.requestAnimationFrame(frame);
  };

  const observer = new IntersectionObserver(
    (entries, obs) => {
      if (entries.some((e) => e.isIntersecting)) {
        runAnimation();
        obs.disconnect();
      }
    },
    { threshold: 0.25 }
  );

  observer.observe(grid);
}

function initPolaroidTilt() {
  const polaroid = document.getElementById('about-polaroid');
  if (!polaroid) return;

  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!finePointer || prefersReducedMotion) return;

  polaroid.addEventListener('pointermove', (e) => {
    const rect = polaroid.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    const rotX = (-y * 8).toFixed(2);
    const rotY = (x * 10).toFixed(2);
    polaroid.style.transform = `rotate(-1.5deg) translate(-3px, -4px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
  });

  polaroid.addEventListener('pointerleave', () => {
    polaroid.style.transform = '';
  });
}

export function initAbout() {
  initAboutStats();
  initPolaroidTilt();
}
