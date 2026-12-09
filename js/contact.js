/**
 * CONTACT & FOOTER CONTROLLER
 * Arman Singh — Portfolio
 * Handles one-click email copying with animated confirmation and
 * accessible Back to Top scrolling.
 */

function copyTextFallback(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.position = 'fixed';
  ta.style.top = '-9999px';
  document.body.appendChild(ta);
  ta.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch {
    ok = false;
  }
  document.body.removeChild(ta);
  return ok;
}

export function initContact() {
  const copyBtn = document.querySelector('.js-copy-email-btn');
  const copyLabel = document.querySelector('.js-copy-email-label');
  const copyStatus = document.querySelector('.js-copy-email-status');
  const backToTopBtn = document.querySelector('.js-back-to-top');

  let resetTimer = 0;

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.getAttribute('data-email') || 'arman9ram03@email.com';
      let copied = false;

      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        try {
          await navigator.clipboard.writeText(email);
          copied = true;
        } catch {
          copied = copyTextFallback(email);
        }
      } else {
        copied = copyTextFallback(email);
      }

      if (resetTimer) clearTimeout(resetTimer);

      if (copied) {
        copyBtn.classList.add('is-copied');
        if (copyLabel) copyLabel.textContent = 'Copied!';
        if (copyStatus) copyStatus.textContent = 'Copied to clipboard';
      } else {
        if (copyStatus) copyStatus.textContent = `Copy: ${email}`;
      }

      resetTimer = window.setTimeout(() => {
        copyBtn.classList.remove('is-copied');
        if (copyLabel) copyLabel.textContent = 'Copy Email';
        if (copyStatus) copyStatus.textContent = '';
      }, 2200);
    });
  }

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });
    });
  }
}
