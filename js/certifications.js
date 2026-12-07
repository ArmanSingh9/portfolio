/**
 * CERTIFICATIONS INTERACTIVE CONTROLLER
 * Arman Singh — Portfolio
 * Manages authentic certificate viewer modal, credential copying, and keyboard accessibility.
 */

const CERT_DATA = {
  'dbms-infosys': {
    title: 'Database Management System Part - 2',
    issuer: 'Infosys Springboard',
    partner: 'Infosys Limited',
    date: 'August 14, 2026',
    credentialId: null,
    verifyUrl: 'https://verify.onwingspan.com',
    image: 'assets/certificates/cert-dbms-infosys.png',
    description: 'Course completion certificate issued by Infosys Springboard for Database Management System Part - 2 under Senior Vice President and Head Satheesha B. Nanjappa.'
  },
  'dsa-neocolab': {
    title: 'Data Structure and Algorithm',
    issuer: 'neo colab',
    partner: 'iamneo (An NIIT Venture) · Lovely Professional University',
    date: 'January 16, 2026',
    credentialId: '345P9bQ5dn7bo5dp7Bq1',
    verifyUrl: null,
    image: 'assets/certificates/cert-dsa-neocolab.png',
    description: 'Certificate of Appreciation presented for demonstrating strong commitment, consistency, and excellence throughout the course (25-Jul-2025 to 15-Jan-2026).'
  },
  'genai-nasscom': {
    title: 'GEN AI NASSCOM',
    issuer: 'SFJ / NASSCOM',
    partner: 'Skill Development Program',
    date: 'February 19, 2026',
    credentialId: null,
    verifyUrl: null,
    image: 'assets/certificates/cert-genai-nasscom.jpg',
    description: 'Certificate of Completion awarded under the nationwide Skill Development Program for Generative AI, conducted to enhance practical industry capabilities.'
  },
  'programming-iamneo': {
    title: 'Computer Programming (72 Hours)',
    issuer: 'iamneo',
    partner: 'Lovely Professional University',
    date: 'May 5, 2025',
    credentialId: '21c66Cj2dK7bL5AM0Bj1',
    verifyUrl: null,
    image: 'assets/certificates/cert-programming-iamneo.png',
    description: 'Certificate of Completion for 72 Hours of hands-on Computer Programming on the iamneo platform in collaboration with LPU (Jan 2025 to May 2025).'
  },
  'c-codingtantra': {
    title: 'C Programming with Proctored Exam',
    issuer: 'Coding Tantra',
    partner: '15+ Hours MOOC',
    date: 'January 24, 2025',
    credentialId: 'CT-01/2025-CP-141',
    verifyUrl: null,
    image: 'assets/certificates/cert-c-codingtantra.jpg',
    description: 'Certificate of Achievement in recognition of outstanding efforts in completing 15+ hours of MOOC on C Programming with a proctored examination.'
  }
};

export function initCertifications() {
  const modalBackdrop = document.getElementById('cert-modal');
  if (!modalBackdrop) return;

  const modalCloseBtn = modalBackdrop.querySelector('.cert-modal-close');
  const modalDismissBtn = modalBackdrop.querySelector('.js-cert-modal-dismiss');
  const titleEl = modalBackdrop.querySelector('.js-cert-modal-title');
  const issuerEl = modalBackdrop.querySelector('.js-cert-modal-issuer');
  const dateEl = modalBackdrop.querySelector('.js-cert-modal-date');
  const idEl = modalBackdrop.querySelector('.js-cert-modal-id');
  const imgEl = modalBackdrop.querySelector('.js-cert-modal-img');
  const descEl = modalBackdrop.querySelector('.js-cert-modal-description');
  const extEl = modalBackdrop.querySelector('.js-cert-modal-external');

  let lastActiveElement = null;

  function openCertModal(certKey) {
    const data = CERT_DATA[certKey];
    if (!data) return;

    lastActiveElement = document.activeElement;

    // Populate modal content
    if (titleEl) titleEl.textContent = data.title;
    if (issuerEl) issuerEl.textContent = `${data.issuer} · ${data.partner}`;
    if (dateEl) dateEl.textContent = `Issued: ${data.date}`;
    
    if (idEl) {
      if (data.credentialId) {
        idEl.innerHTML = `<span class="cert-id-label">Credential ID:</span> <span class="cert-id-code">${data.credentialId}</span>`;
        idEl.style.display = 'inline-flex';
      } else {
        idEl.style.display = 'none';
      }
    }

    if (imgEl) {
      imgEl.src = data.image;
      imgEl.alt = `${data.title} Certificate awarded to Arman Singh by ${data.issuer}`;
    }

    if (descEl) {
      descEl.textContent = data.description;
    }

    if (extEl) {
      if (data.verifyUrl) {
        extEl.innerHTML = `
          <a href="${data.verifyUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm cert-external-link">
            <span>Verify on Wingspan</span>
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M7 17l9.2-9.2M17 17V7.8H7.8"/>
            </svg>
          </a>
        `;
      } else if (data.credentialId) {
        extEl.innerHTML = `
          <button type="button" class="btn btn-outline btn-sm js-copy-cert-id" data-id="${data.credentialId}">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
            </svg>
            <span class="copy-text">Copy Credential ID</span>
          </button>
        `;
      } else {
        extEl.innerHTML = '';
      }
    }

    // Activate modal
    modalBackdrop.classList.add('is-active');
    modalBackdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    // Focus close button
    setTimeout(() => {
      modalCloseBtn?.focus();
    }, 50);
  }

  function closeCertModal() {
    modalBackdrop.classList.remove('is-active');
    modalBackdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';

    if (lastActiveElement && typeof lastActiveElement.focus === 'function') {
      lastActiveElement.focus();
    }
  }

  // Trigger buttons
  const triggerButtons = document.querySelectorAll('.js-open-cert');
  triggerButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const certKey = btn.getAttribute('data-cert-key');
      if (certKey) openCertModal(certKey);
    });
  });

  // Cards with data-cert-key can also be clicked
  const clickableCards = document.querySelectorAll('.cert-card[data-cert-key]');
  clickableCards.forEach((card) => {
    card.addEventListener('click', (e) => {
      // If clicked on an interactive link or copy button, let that handle it
      if (e.target.closest('a') || e.target.closest('.js-copy-id-btn')) return;
      const certKey = card.getAttribute('data-cert-key');
      if (certKey) openCertModal(certKey);
    });

    // Keyboard support on card (Enter / Space)
    card.addEventListener('keydown', (e) => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target === card) {
        e.preventDefault();
        const certKey = card.getAttribute('data-cert-key');
        if (certKey) openCertModal(certKey);
      }
    });
  });

  // Copy buttons delegate
  document.addEventListener('click', (e) => {
    const copyBtn = e.target.closest('.js-copy-id-btn, .js-copy-cert-id');
    if (!copyBtn) return;
    e.stopPropagation();
    const idToCopy = copyBtn.getAttribute('data-id');
    if (!idToCopy) return;

    navigator.clipboard.writeText(idToCopy).then(() => {
      const textSpan = copyBtn.querySelector('.copy-text') || copyBtn;
      const origText = textSpan.textContent;
      textSpan.textContent = 'Copied!';
      copyBtn.classList.add('is-copied');
      setTimeout(() => {
        textSpan.textContent = origText;
        copyBtn.classList.remove('is-copied');
      }, 2000);
    }).catch(() => {
      // Fallback
    });
  });

  // Modal close handlers
  modalCloseBtn?.addEventListener('click', closeCertModal);
  modalDismissBtn?.addEventListener('click', closeCertModal);

  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) {
      closeCertModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalBackdrop.classList.contains('is-active')) {
      closeCertModal();
    }
  });
}
