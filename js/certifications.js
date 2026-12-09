/**
 * INTERACTIVE CERTIFICATION GALLERY & ZOOM VIEWER CONTROLLER
 * Arman Singh — Portfolio
 * Renders all 7 verified certifications:
 *   - 5 certificates with authentic image previews rendered on 3D flip cards
 *   - 2 information-only records without fabricated images
 * Manages desktop hover flip, mobile tap flip, keyboard flip toggle,
 * fullscreen certificate modal, zoom controls, Escape closing, and focus trap.
 */

export const CERTIFICATIONS_DATA = [
  {
    key: 'dbms-infosys',
    number: '01',
    category: 'Technical',
    status: 'Verified Credential',
    statusVariant: 'default',
    accent: 'yellow',
    title: 'Database Management System Part - 2',
    issuer: 'Infosys Springboard',
    partner: 'Infosys Limited',
    date: 'August 14, 2026',
    credentialId: null,
    verifyUrl: 'https://verify.onwingspan.com',
    verifyLabel: 'Verify on Wingspan',
    image: 'assets/certificates/cert-dbms-infosys.png',
    description:
      'Course completion certificate issued by Infosys Springboard for Database Management System Part - 2 under Senior Vice President and Head Satheesha B. Nanjappa.'
  },
  {
    key: 'dsa-neocolab',
    number: '02',
    category: 'Technical',
    status: 'Appreciation Award',
    statusVariant: 'default',
    accent: 'mint',
    title: 'Data Structure and Algorithm',
    issuer: 'neo colab',
    partner: 'Lovely Professional University',
    date: 'January 16, 2026',
    credentialId: '345P9bQ5dn7bo5dp7Bq1',
    verifyUrl: null,
    verifyLabel: null,
    image: 'assets/certificates/cert-dsa-neocolab.png',
    description:
      'Certificate of Appreciation presented for demonstrating strong commitment, consistency, and excellence throughout the course (25-Jul-2025 to 15-Jan-2026).'
  },
  {
    key: 'genai-nasscom',
    number: '03',
    category: 'Technical',
    status: 'Skill Development',
    statusVariant: 'default',
    accent: 'lavender',
    title: 'GEN AI NASSCOM',
    issuer: 'SFJ / NASSCOM',
    partner: 'National Program',
    date: 'February 19, 2026',
    credentialId: null,
    verifyUrl: null,
    verifyLabel: null,
    image: 'assets/certificates/cert-genai-nasscom.jpg',
    description:
      'Certificate of Completion awarded under the nationwide Skill Development Program for Generative AI, conducted to enhance practical industry capabilities.'
  },
  {
    key: 'programming-iamneo',
    number: '04',
    category: 'Technical',
    status: '72 Hours Track',
    statusVariant: 'default',
    accent: 'orange',
    title: 'Computer Programming on iamneo',
    issuer: 'iamneo',
    partner: 'Lovely Professional University',
    date: 'May 5, 2025',
    credentialId: '21c66Cj2dK7bL5AM0Bj1',
    verifyUrl: null,
    verifyLabel: null,
    image: 'assets/certificates/cert-programming-iamneo.png',
    description:
      'Certificate of Completion for 72 Hours of hands-on Computer Programming on the iamneo platform in collaboration with LPU (Jan 2025 to May 2025).'
  },
  {
    key: 'c-codingtantra',
    number: '05',
    category: 'Technical',
    status: 'Proctored Exam',
    statusVariant: 'proctored',
    accent: 'pink',
    title: 'C Programming with Proctored Exam',
    issuer: 'Coding Tantra',
    partner: '15+ Hours MOOC',
    date: 'January 24, 2025',
    credentialId: 'CT-01/2025-CP-141',
    verifyUrl: null,
    verifyLabel: null,
    image: 'assets/certificates/cert-c-codingtantra.jpg',
    description:
      'Certificate of Achievement in recognition of outstanding efforts in completing 15+ hours of MOOC on C Programming with a proctored examination.'
  },
  {
    key: 'cpp-infosys',
    number: '06',
    category: 'Technical',
    status: 'Course Credential',
    statusVariant: 'course',
    accent: 'yellow',
    title: 'Programming Using C++',
    issuer: 'Infosys',
    partner: 'Core Concepts',
    date: 'August 2025',
    credentialId: null,
    verifyUrl: null,
    verifyLabel: null,
    image: null,
    infoNote: 'Verified coursework covering C++ fundamentals, object-oriented programming, memory references, and standard problem solving.'
  },
  {
    key: 'smm-hplife',
    number: '07',
    category: 'Additional',
    status: 'Foundational',
    statusVariant: 'course',
    accent: 'lavender',
    title: 'Social Media Marketing',
    issuer: 'HP LIFE',
    partner: 'HP Foundation',
    date: 'September 2024',
    credentialId: null,
    verifyUrl: null,
    verifyLabel: null,
    image: null,
    infoNote: 'Completed HP LIFE foundational program on digital audience strategy, outreach planning, and content fundamentals.'
  }
];

function escapeHtml(val) {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderCertGallery(gridEl) {
  gridEl.innerHTML = CERTIFICATIONS_DATA.map((cert) => {
    const statusClass =
      cert.statusVariant === 'proctored'
        ? 'cert-status-badge cert-status-badge--proctored'
        : cert.statusVariant === 'course'
          ? 'cert-status-badge cert-status-badge--course'
          : 'cert-status-badge';

    const catClass =
      cert.category === 'Additional'
        ? 'cert-category-badge cert-category-badge--additional'
        : 'cert-category-badge cert-category-badge--technical';

    const idRowHtml = cert.credentialId
      ? `
        <div class="cert-credential-row">
          <span class="cert-id-label">ID:</span>
          <span class="cert-id-value">${escapeHtml(cert.credentialId)}</span>
          <button
            type="button"
            class="cert-copy-id-btn js-copy-id-btn"
            data-id="${escapeHtml(cert.credentialId)}"
            title="Copy Credential ID"
            aria-label="Copy Credential ID ${escapeHtml(cert.credentialId)}"
          >
            <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
            </svg>
          </button>
        </div>
      `
      : '';

    // Info-only cards for the 2 certifications without image files
    if (!cert.image) {
      return `
        <article
          class="cert-card cert-card--info cert-card--accent-${escapeHtml(cert.accent)} certifications-reveal"
          role="listitem"
          aria-label="${escapeHtml(cert.title)} — ${escapeHtml(cert.issuer)}"
        >
          <div class="cert-card-accent-strip" aria-hidden="true"></div>
          <div class="cert-front-body">
            <div class="cert-card-header">
              <div class="cert-header-left">
                <span class="cert-num">${escapeHtml(cert.number)}</span>
                <span class="${catClass}">${escapeHtml(cert.category)}</span>
              </div>
              <span class="${statusClass}">
                <span class="cert-status-dot" aria-hidden="true"></span>
                ${escapeHtml(cert.status)}
              </span>
            </div>
            <h3 class="cert-title">${escapeHtml(cert.title)}</h3>
            <div class="cert-issuer-line">
              <span>${escapeHtml(cert.issuer)}</span>
              <span class="cert-partner-tag">· ${escapeHtml(cert.partner)}</span>
            </div>
            <p class="cert-info-summary">${escapeHtml(cert.infoNote)}</p>
          </div>
          <div class="cert-footer-meta">
            <span class="cert-date">${escapeHtml(cert.date)}</span>
            <span class="cert-info-only-pill">Course Record</span>
          </div>
        </article>
      `;
    }

    // 3D Flip Cards for the 5 certificates backed by real image files
    return `
      <article
        class="cert-card-scene cert-card--accent-${escapeHtml(cert.accent)} certifications-reveal"
        role="listitem"
        data-cert-key="${escapeHtml(cert.key)}"
        aria-label="${escapeHtml(cert.title)} certificate card"
      >
        <div class="cert-card-inner">

          <!-- FRONT SIDE -->
          <div class="cert-card cert-card-face cert-card-face--front">
            <div class="cert-card-accent-strip" aria-hidden="true"></div>
            <div class="cert-front-body">
              <div class="cert-card-header">
                <div class="cert-header-left">
                  <span class="cert-num">${escapeHtml(cert.number)}</span>
                  <span class="${catClass}">${escapeHtml(cert.category)}</span>
                </div>
                <span class="${statusClass}">
                  <span class="cert-status-dot" aria-hidden="true"></span>
                  ${escapeHtml(cert.status)}
                </span>
              </div>
              <h3 class="cert-title">${escapeHtml(cert.title)}</h3>
              <div class="cert-issuer-line">
                <span>${escapeHtml(cert.issuer)}</span>
                <span class="cert-partner-tag">· ${escapeHtml(cert.partner)}</span>
              </div>
              ${idRowHtml}
              <div class="cert-preview-hint">
                <span class="cert-preview-hint-text">Hover or flip to preview image</span>
                <button
                  type="button"
                  class="cert-flip-btn js-flip-cert"
                  aria-pressed="false"
                  aria-label="Flip ${escapeHtml(cert.title)} card to view image"
                >
                  <span>Flip</span>
                  <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <polyline points="17 1 21 5 17 9"></polyline>
                    <path d="M3 11V9a4 4 0 0 1 4-4h14"></path>
                    <polyline points="7 23 3 19 7 15"></polyline>
                    <path d="M21 13v2a4 4 0 0 1-4 4H3"></path>
                  </svg>
                </button>
              </div>
            </div>
            <div class="cert-footer-meta">
              <span class="cert-date">${escapeHtml(cert.date)}</span>
              <button
                type="button"
                class="cert-view-btn js-open-cert"
                data-cert-key="${escapeHtml(cert.key)}"
                aria-haspopup="dialog"
                aria-label="View ${escapeHtml(cert.title)} certificate in fullscreen modal"
              >
                <span>View Certificate</span>
                <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                  <circle cx="12" cy="12" r="3"></circle>
                </svg>
              </button>
            </div>
          </div>

          <!-- BACK SIDE (Authentic Certificate Image) -->
          <div class="cert-card cert-card-face cert-card-face--back">
            <div class="cert-back-header">
              <span class="cert-back-label">${escapeHtml(cert.number)} · ${escapeHtml(cert.issuer)}</span>
              <button
                type="button"
                class="cert-flip-btn js-flip-cert"
                aria-pressed="false"
                aria-label="Flip ${escapeHtml(cert.title)} card back to details"
              >
                <span>Front</span>
              </button>
            </div>
            <div class="cert-back-img-wrap">
              <img
                src="${escapeHtml(cert.image)}"
                alt="${escapeHtml(cert.title)} certificate awarded to Arman Singh by ${escapeHtml(cert.issuer)}"
                class="cert-back-img"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div class="cert-back-footer">
              <button
                type="button"
                class="cert-view-btn js-open-cert"
                data-cert-key="${escapeHtml(cert.key)}"
                aria-haspopup="dialog"
              >
                <span>View Certificate</span>
                <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polyline points="15 3 21 3 21 9"></polyline>
                  <polyline points="9 21 3 21 3 15"></polyline>
                  <line x1="21" y1="3" x2="14" y2="10"></line>
                  <line x1="3" y1="21" x2="10" y2="14"></line>
                </svg>
              </button>
              ${
                cert.verifyUrl
                  ? `<a href="${escapeHtml(cert.verifyUrl)}" target="_blank" rel="noopener noreferrer" class="cert-back-verify-link">Verify ↗</a>`
                  : `<a href="${escapeHtml(cert.image)}" download class="cert-back-verify-link">Save ↗</a>`
              }
            </div>
          </div>

        </div>
      </article>
    `;
  }).join('');
}

export function initCertifications() {
  const gridEl = document.getElementById('cert-grid');
  if (gridEl) {
    renderCertGallery(gridEl);
  }

  // Flip interactions: desktop hover handles preview naturally, click/tap/Flip toggles .is-flipped
  const scenes = document.querySelectorAll('.cert-card-scene');
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  scenes.forEach((scene) => {
    const syncFlipAria = (flipped) => {
      scene.querySelectorAll('.js-flip-cert').forEach((btn) => {
        btn.setAttribute('aria-pressed', flipped ? 'true' : 'false');
      });
    };

    const toggleFlip = (fromBackBtn = false) => {
      const isHoverFlipped = canHover && scene.matches(':hover') && !scene.classList.contains('is-force-front');
      if ((fromBackBtn || isHoverFlipped) && !scene.classList.contains('is-flipped')) {
        // Flipped via desktop hover — allow user to flip back to Front cleanly while hovered
        scene.classList.add('is-force-front');
        syncFlipAria(false);
        return;
      }
      scene.classList.remove('is-force-front');
      const flipped = scene.classList.toggle('is-flipped');
      syncFlipAria(flipped);
    };

    scene.addEventListener('mouseleave', () => {
      scene.classList.remove('is-force-front');
      syncFlipAria(scene.classList.contains('is-flipped'));
    });

    scene.querySelectorAll('.js-flip-cert').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleFlip(Boolean(btn.closest('.cert-card-face--back')));
      });
    });

    // Touch / card tap flips the card unless user clicked View Certificate, Copy ID, or external link
    scene.addEventListener('click', (e) => {
      if (
        e.target.closest('.js-open-cert') ||
        e.target.closest('.js-copy-id-btn') ||
        e.target.closest('.js-flip-cert') ||
        e.target.closest('a')
      ) {
        return;
      }
      toggleFlip(false);
    });
  });

  // Modal & Zoom Viewer Setup
  const modalBackdrop = document.getElementById('cert-modal');
  if (!modalBackdrop) return;

  const modalDialog = modalBackdrop.querySelector('.cert-modal-dialog');
  const modalCloseBtn = modalBackdrop.querySelector('.cert-modal-close');
  const modalDismissBtn = modalBackdrop.querySelector('.js-cert-modal-dismiss');
  const fullscreenBtn = modalBackdrop.querySelector('.js-cert-fullscreen');
  const zoomOutBtn = modalBackdrop.querySelector('.js-cert-zoom-out');
  const zoomResetBtn = modalBackdrop.querySelector('.js-cert-zoom-reset');
  const zoomInBtn = modalBackdrop.querySelector('.js-cert-zoom-in');
  const imgStage = modalBackdrop.querySelector('.js-cert-img-stage');
  const imgEl = modalBackdrop.querySelector('.js-cert-modal-img');
  const titleEl = modalBackdrop.querySelector('.js-cert-modal-title');
  const issuerEl = modalBackdrop.querySelector('.js-cert-modal-issuer');
  const dateEl = modalBackdrop.querySelector('.js-cert-modal-date');
  const idEl = modalBackdrop.querySelector('.js-cert-modal-id');
  const descEl = modalBackdrop.querySelector('.js-cert-modal-description');
  const extEl = modalBackdrop.querySelector('.js-cert-modal-external');

  let lastActiveElement = null;
  let zoomLevel = 1;

  function applyZoom(nextZoom) {
    zoomLevel = Math.min(2.5, Math.max(1, Number(nextZoom.toFixed(2))));
    if (imgEl) {
      imgEl.style.width = `${Math.round(zoomLevel * 100)}%`;
      imgEl.style.maxWidth = zoomLevel > 1 ? 'none' : '100%';
    }
    if (imgStage) {
      imgStage.classList.toggle('is-zoomed', zoomLevel > 1);
    }
    if (zoomResetBtn) {
      zoomResetBtn.textContent = `${Math.round(zoomLevel * 100)}%`;
    }
    if (zoomOutBtn) zoomOutBtn.disabled = zoomLevel <= 1;
    if (zoomInBtn) zoomInBtn.disabled = zoomLevel >= 2.5;
  }

  function setFullscreen(enabled) {
    if (!modalDialog) return;
    modalDialog.classList.toggle('is-fullscreen', enabled);
    if (fullscreenBtn) {
      fullscreenBtn.setAttribute('aria-pressed', enabled ? 'true' : 'false');
    }
  }

  function getFocusableElements() {
    if (!modalDialog) return [];
    const selector =
      'a[href]:not([hidden]), button:not([disabled]):not([hidden]), [tabindex]:not([tabindex="-1"])';
    return Array.from(modalDialog.querySelectorAll(selector)).filter((el) => {
      return !el.hasAttribute('hidden') && el.style.display !== 'none' && el.offsetParent !== null;
    });
  }

  function openCertModal(certKey) {
    const data = CERTIFICATIONS_DATA.find((c) => c.key === certKey);
    if (!data || !data.image) return;

    lastActiveElement = document.activeElement;
    applyZoom(1);
    setFullscreen(false);

    if (titleEl) titleEl.textContent = data.title;
    if (issuerEl) issuerEl.textContent = `${data.issuer} · ${data.partner}`;
    if (dateEl) dateEl.textContent = `Issued: ${data.date}`;

    if (idEl) {
      if (data.credentialId) {
        idEl.innerHTML = `<span class="cert-id-label">Credential ID:</span> <span class="cert-id-code">${escapeHtml(data.credentialId)}</span>`;
        idEl.style.display = 'inline-flex';
      } else {
        idEl.style.display = 'none';
      }
    }

    if (imgEl) {
      imgEl.src = data.image;
      imgEl.alt = `${data.title} Certificate awarded to Arman Singh by ${data.issuer}`;
    }

    if (descEl) descEl.textContent = data.description;

    if (extEl) {
      const actionLinks = [];
      if (data.verifyUrl) {
        actionLinks.push(`
          <a href="${escapeHtml(data.verifyUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm cert-external-link">
            <span>${escapeHtml(data.verifyLabel || 'Verify Credential')}</span>
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M7 17l9.2-9.2M17 17V7.8H7.8"/>
            </svg>
          </a>
        `);
      }
      actionLinks.push(`
        <a href="${escapeHtml(data.image)}" download class="btn btn-secondary btn-sm cert-external-link">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
            <polyline points="7 10 12 15 17 10"></polyline>
            <line x1="12" y1="15" x2="12" y2="3"></line>
          </svg>
          <span>Download</span>
        </a>
      `);
      if (data.credentialId) {
        actionLinks.push(`
          <button type="button" class="btn btn-outline btn-sm js-copy-cert-id" data-id="${escapeHtml(data.credentialId)}">
            <span class="copy-text">Copy ID</span>
          </button>
        `);
      }
      extEl.innerHTML = actionLinks.join('');
    }

    modalBackdrop.classList.add('is-active');
    modalBackdrop.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');

    requestAnimationFrame(() => {
      modalCloseBtn?.focus();
    });
  }

  function closeCertModal() {
    if (!modalBackdrop.classList.contains('is-active')) return;
    modalBackdrop.classList.remove('is-active');
    modalBackdrop.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    setFullscreen(false);

    if (lastActiveElement && typeof lastActiveElement.focus === 'function') {
      lastActiveElement.focus();
    }
    lastActiveElement = null;
  }

  // Open Modal from View Certificate buttons
  document.addEventListener('click', (e) => {
    const openBtn = e.target.closest('.js-open-cert');
    if (openBtn) {
      e.preventDefault();
      e.stopPropagation();
      const key = openBtn.getAttribute('data-cert-key');
      if (key) openCertModal(key);
      return;
    }

    const copyBtn = e.target.closest('.js-copy-id-btn, .js-copy-cert-id');
    if (copyBtn) {
      e.stopPropagation();
      const idToCopy = copyBtn.getAttribute('data-id');
      if (!idToCopy || !navigator.clipboard) return;
      navigator.clipboard.writeText(idToCopy).then(() => {
        const textSpan = copyBtn.querySelector('.copy-text') || copyBtn;
        const origHtml = copyBtn.innerHTML;
        if (copyBtn.classList.contains('js-copy-cert-id')) {
          textSpan.textContent = 'Copied!';
        } else {
          copyBtn.setAttribute('aria-label', 'Copied Credential ID');
        }
        copyBtn.classList.add('is-copied');
        setTimeout(() => {
          copyBtn.innerHTML = origHtml;
          copyBtn.classList.remove('is-copied');
        }, 1800);
      }).catch(() => {});
    }
  });

  // Zoom & Fullscreen Controls
  zoomOutBtn?.addEventListener('click', () => applyZoom(zoomLevel - 0.25));
  zoomInBtn?.addEventListener('click', () => applyZoom(zoomLevel + 0.25));
  zoomResetBtn?.addEventListener('click', () => applyZoom(1));
  fullscreenBtn?.addEventListener('click', () => {
    setFullscreen(!modalDialog?.classList.contains('is-fullscreen'));
  });

  modalCloseBtn?.addEventListener('click', closeCertModal);
  modalDismissBtn?.addEventListener('click', closeCertModal);

  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) {
      closeCertModal();
    }
  });

  // Keyboard Accessibility: Escape, +/- zoom, and Tab focus trap
  document.addEventListener('keydown', (e) => {
    if (!modalBackdrop.classList.contains('is-active')) return;

    if (e.key === 'Escape') {
      e.preventDefault();
      closeCertModal();
      return;
    }

    if (e.key === '+' || e.key === '=') {
      applyZoom(zoomLevel + 0.25);
      return;
    }

    if (e.key === '-') {
      applyZoom(zoomLevel - 0.25);
      return;
    }

    if (e.key === 'Tab') {
      const focusable = getFocusableElements();
      if (focusable.length === 0) {
        e.preventDefault();
        modalDialog?.focus();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey) {
        if (document.activeElement === first || !modalDialog?.contains(document.activeElement)) {
          e.preventDefault();
          last.focus();
        }
      } else if (document.activeElement === last || !modalDialog?.contains(document.activeElement)) {
        e.preventDefault();
        first.focus();
      }
    }
  });
}
