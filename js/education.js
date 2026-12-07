/**
 * EDUCATION TIMELINE CONTROLLER
 * Arman Singh — Portfolio
 * Drives the vertical timeline progress fill naturally during scroll.
 */

export function initEducation() {
  const timeline = document.getElementById('education-timeline');
  if (!timeline) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    timeline.style.setProperty('--edu-prog', '1');
    return;
  }

  let isTicking = false;

  function updateTimelineProgress() {
    const rect = timeline.getBoundingClientRect();
    const triggerY = window.innerHeight * 0.62;
    const raw = rect.height > 0 ? (triggerY - rect.top) / rect.height : 0;
    const clamped = Math.max(0, Math.min(1, raw));
    timeline.style.setProperty('--edu-prog', clamped.toFixed(4));
    isTicking = false;
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!isTicking) {
        window.requestAnimationFrame(updateTimelineProgress);
        isTicking = true;
      }
    },
    { passive: true }
  );

  window.addEventListener('resize', updateTimelineProgress, { passive: true });
  updateTimelineProgress();
}
