/**
 * INTERACTIVE FEATURED PROJECTS CONTROLLER
 * Arman Singh — Portfolio
 * Renders project showcase cards from projects-data.js, drives subtle tilt,
 * animated project numbers, and manages the accessible case-study dialog.
 */

import { PROJECTS_DATA } from './projects-data.js';

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderPreviewArea(project) {
  const { preview } = project;
  const headerHtml = `
    <div class="project-visual-header">
      <div class="project-visual-dots" aria-hidden="true">
        <span class="project-visual-dot"></span>
        <span class="project-visual-dot"></span>
        <span class="project-visual-dot"></span>
      </div>
      <span class="project-visual-header-title">${escapeHtml(preview.headerLabel)}</span>
    </div>
  `;

  if (preview.type === 'screenshot-plus-terminal') {
    const { screenshot, illustrativeTerminal } = preview;
    const termLinesHtml = illustrativeTerminal.lines
      .map(
        (line) =>
          `<div class="term-line term-line--${escapeHtml(line.kind)}">${escapeHtml(line.text)}</div>`
      )
      .join('');

    return `
      <div class="project-visual-wrapper">
        ${headerHtml}
        <div class="project-visual-image-frame">
          <img
            src="${escapeHtml(screenshot.src)}"
            alt="${escapeHtml(screenshot.alt)}"
            class="project-real-screenshot"
            loading="lazy"
            decoding="async"
            width="${Number(screenshot.width) || 1280}"
            height="${Number(screenshot.height) || 800}"
          />
        </div>
        <div class="project-terminal-panel" aria-label="Illustrative container startup terminal output">
          <div class="project-terminal-bar">
            <span class="project-illustrative-tag">${escapeHtml(illustrativeTerminal.badge)}</span>
            <span class="project-terminal-note">${escapeHtml(illustrativeTerminal.label)}</span>
          </div>
          <div class="project-terminal-lines">
            ${termLinesHtml}
          </div>
        </div>
        <div class="project-visual-caption">
          <span class="project-visual-caption-tag">
            <span class="project-visual-caption-dot" aria-hidden="true"></span>
            <span>${escapeHtml(preview.captionLeft)}</span>
          </span>
          <span>${escapeHtml(preview.captionRight)}</span>
        </div>
      </div>
    `;
  }

  if (preview.type === 'illustrative-browser') {
    const categoriesHtml = preview.categories
      .map((cat) => `<span class="browser-cat-chip">${escapeHtml(cat)}</span>`)
      .join('');
    const modulesHtml = preview.modules
      .map(
        (mod) => `
        <div class="browser-module-card">
          <span class="browser-module-title">${escapeHtml(mod.title)}</span>
          <span class="browser-module-detail">${escapeHtml(mod.detail)}</span>
        </div>
      `
      )
      .join('');

    return `
      <div class="project-visual-wrapper">
        ${headerHtml}
        <div class="project-browser-viewport" aria-label="Illustrative TemplateHub browser interface preview">
          <div class="browser-url-row">
            <div class="browser-url-pill" title="https://${escapeHtml(preview.headerLabel)}">
              https://${escapeHtml(preview.headerLabel)}
            </div>
            <span class="project-illustrative-tag">${escapeHtml(preview.illustrativeBadge)}</span>
          </div>
          <div class="browser-cats-wrap">
            <span class="browser-mini-heading">7 Curated Template Categories</span>
            <div class="browser-cat-chips">
              ${categoriesHtml}
            </div>
          </div>
          <div class="browser-modules-grid">
            ${modulesHtml}
          </div>
        </div>
        <div class="project-visual-caption">
          <span class="project-visual-caption-tag">
            <span class="project-visual-caption-dot" aria-hidden="true"></span>
            <span>${escapeHtml(preview.captionLeft)}</span>
          </span>
          <span>${escapeHtml(preview.captionRight)}</span>
        </div>
      </div>
    `;
  }

  const { screenshot } = preview;
  return `
    <div class="project-visual-wrapper">
      ${headerHtml}
      <div class="project-visual-image-frame">
        <img
          src="${escapeHtml(screenshot.src)}"
          alt="${escapeHtml(screenshot.alt)}"
          class="project-real-screenshot"
          loading="lazy"
          decoding="async"
          width="${Number(screenshot.width) || 1919}"
          height="${Number(screenshot.height) || 943}"
        />
      </div>
      <div class="project-visual-caption">
        <span class="project-visual-caption-tag">
          <span class="project-visual-caption-dot" aria-hidden="true"></span>
          <span>${escapeHtml(preview.captionLeft)}</span>
        </span>
        <span>${escapeHtml(preview.captionRight)}</span>
      </div>
    </div>
  `;
}

function renderProjectsGrid(listEl) {
  listEl.innerHTML = PROJECTS_DATA.map((project, index) => {
    const titleId = `proj-${project.number}-title`;
    const highlightsHtml = project.keyHighlights
      .map(
        (item) => `
        <li class="project-highlight-item">
          <span class="project-highlight-icon" aria-hidden="true">›</span>
          <span>${escapeHtml(item)}</span>
        </li>
      `
      )
      .join('');

    const techHtml = project.technologies
      .map((tech) => `<span class="project-tech-pill">${escapeHtml(tech)}</span>`)
      .join('');

    const liveButtonHtml = project.liveUrl
      ? `
        <a
          href="${escapeHtml(project.liveUrl)}"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-primary btn-sm"
          aria-label="Open ${escapeHtml(project.title)} ${escapeHtml(project.liveLabel || 'Live Demo')} (opens in new tab)"
        >
          <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M7 17l9.2-9.2M17 17V7.8H7.8"/>
          </svg>
          <span>${escapeHtml(project.liveLabel || 'Live Demo')}</span>
        </a>
      `
      : '';

    const githubButtonHtml = project.githubUrl
      ? `
        <a
          href="${escapeHtml(project.githubUrl)}"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-outline btn-sm"
          aria-label="View ${escapeHtml(project.title)} repository on GitHub (opens in new tab)"
        >
          <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
          </svg>
          <span>GitHub</span>
        </a>
      `
      : '';

    return `
      <article
        class="project-card project-card--${escapeHtml(project.theme)} projects-reveal"
        data-project-index="${index}"
        aria-labelledby="${titleId}"
      >
        <div class="project-content">
          <div>
            <div class="project-meta-header">
              <div class="project-meta-left">
                <span class="project-num-display" data-target-num="${escapeHtml(project.number)}" aria-label="Project ${escapeHtml(project.number)}">
                  ${escapeHtml(project.number)}
                </span>
                <div class="project-meta-badges">
                  <div class="project-badges-row">
                    <span class="project-category-badge">${escapeHtml(project.category)}</span>
                    <span class="project-role-badge">${escapeHtml(project.badge)}</span>
                  </div>
                  <span class="project-tag">${escapeHtml(project.tag)}</span>
                </div>
              </div>
            </div>

            <h3 class="project-title" id="${titleId}">${escapeHtml(project.title)}</h3>
            <p class="project-subtitle">${escapeHtml(project.subtitle)}</p>
            <p class="project-desc">${escapeHtml(project.shortDescription)}</p>

            <div class="project-contribution-box">
              <span class="project-contribution-label">My Contribution</span>
              <p class="project-contribution-text">${escapeHtml(project.contributionSummary)}</p>
            </div>

            <ul class="project-highlights-list" aria-label="Key technical highlights for ${escapeHtml(project.title)}">
              ${highlightsHtml}
            </ul>

            <div class="project-tech-list" aria-label="Technologies used in ${escapeHtml(project.title)}">
              ${techHtml}
            </div>
          </div>

          <div class="project-actions">
            ${liveButtonHtml}
            ${githubButtonHtml}
            <button
              type="button"
              class="btn btn-secondary btn-sm js-open-case-study"
              data-project-id="${escapeHtml(project.id)}"
              aria-haspopup="dialog"
            >
              <span>View Case Study</span>
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </button>
          </div>
        </div>

        ${renderPreviewArea(project)}
      </article>
    `;
  }).join('');
}

function initProjectNumbersAndTilt(listEl) {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const cards = listEl.querySelectorAll('.project-card');

  // 1. Kinetic roll-up for project numbers on viewport entry
  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    const numObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const numEl = entry.target.querySelector('.project-num-display');
          if (numEl && !numEl.dataset.animated) {
            numEl.dataset.animated = '1';
            const target = parseInt(numEl.getAttribute('data-target-num') || '1', 10);
            const steps = 12;
            let frame = 0;
            numEl.textContent = '00';
            const tick = () => {
              frame += 1;
              const progress = Math.min(frame / steps, 1);
              const val = Math.floor(progress * target);
              numEl.textContent = String(val).padStart(2, '0');
              if (frame < steps) {
                requestAnimationFrame(tick);
              } else {
                numEl.textContent = String(target).padStart(2, '0');
              }
            };
            requestAnimationFrame(tick);
          }
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.2 }
    );

    cards.forEach((card) => numObserver.observe(card));
  }

  // 2. Subtle desktop perspective tilt without jitter
  if (!prefersReducedMotion && finePointer) {
    cards.forEach((card) => {
      let rafId = 0;
      let targetX = 0;
      let targetY = 0;

      const applyTilt = () => {
        rafId = 0;
        card.style.setProperty('--tilt-x', `${targetX.toFixed(2)}deg`);
        card.style.setProperty('--tilt-y', `${targetY.toFixed(2)}deg`);
      };

      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        targetY = px * 2.4;
        targetX = -py * 2.0;
        if (!rafId) rafId = requestAnimationFrame(applyTilt);
      });

      card.addEventListener('mouseleave', () => {
        targetX = 0;
        targetY = 0;
        if (!rafId) rafId = requestAnimationFrame(applyTilt);
      });
    });
  }
}

export function initProjects() {
  const listEl = document.getElementById('projects-list');
  if (listEl) {
    renderProjectsGrid(listEl);
    initProjectNumbersAndTilt(listEl);
  }

  const modalBackdrop = document.getElementById('project-modal');
  if (!modalBackdrop) return;

  const modalDialog = modalBackdrop.querySelector('.project-modal-dialog');
  const modalHeader = modalBackdrop.querySelector('.js-modal-header');
  const modalCloseBtn = modalBackdrop.querySelector('.project-modal-close');
  const modalDismissBtn = modalBackdrop.querySelector('.js-modal-dismiss');
  const tagEl = modalBackdrop.querySelector('.js-modal-tag');
  const badgeEl = modalBackdrop.querySelector('.js-modal-badge');
  const titleEl = modalBackdrop.querySelector('.js-modal-title');
  const subtitleEl = modalBackdrop.querySelector('.js-modal-subtitle');
  const problemEl = modalBackdrop.querySelector('.js-modal-problem');
  const contributionEl = modalBackdrop.querySelector('.js-modal-contribution');
  const architectureListEl = modalBackdrop.querySelector('.js-modal-architecture');
  const capabilitiesEl = modalBackdrop.querySelector('.js-modal-capabilities');
  const techListEl = modalBackdrop.querySelector('.js-modal-tech');
  const liveLinkEl = modalBackdrop.querySelector('.js-modal-live');
  const liveLabelEl = modalBackdrop.querySelector('.js-modal-live-label');
  const githubLinkEl = modalBackdrop.querySelector('.js-modal-github');

  let lastFocusedElement = null;

  function getFocusableElements() {
    if (!modalDialog) return [];
    const selector =
      'a[href]:not([hidden]), button:not([disabled]):not([hidden]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
    return Array.from(modalDialog.querySelectorAll(selector)).filter((el) => {
      return !el.hasAttribute('hidden') && el.style.display !== 'none' && el.offsetParent !== null;
    });
  }

  function openProjectModal(projectId) {
    const project = PROJECTS_DATA.find((p) => p.id === projectId);
    if (!project) return;

    lastFocusedElement = document.activeElement;

    if (modalHeader) {
      modalHeader.classList.remove(
        'project-modal-header--orange-yellow',
        'project-modal-header--mint-lavender',
        'project-modal-header--pink-yellow'
      );
      modalHeader.classList.add(`project-modal-header--${project.theme}`);
    }

    if (tagEl) tagEl.textContent = `${project.number} // ${project.category} • ${project.tag}`;
    if (badgeEl) badgeEl.textContent = project.badge;
    if (titleEl) titleEl.textContent = project.title;
    if (subtitleEl) subtitleEl.textContent = project.subtitle;
    if (problemEl) problemEl.textContent = project.caseStudy.problem;
    if (contributionEl) contributionEl.textContent = project.caseStudy.myContribution;
    if (capabilitiesEl) capabilitiesEl.textContent = project.caseStudy.capabilities;

    if (architectureListEl) {
      architectureListEl.innerHTML = project.caseStudy.architecture
        .map((item) => `<li class="modal-list-item">${escapeHtml(item)}</li>`)
        .join('');
    }

    if (techListEl) {
      techListEl.innerHTML = project.technologies
        .map((t) => `<span class="project-tech-pill">${escapeHtml(t)}</span>`)
        .join('');
    }

    if (liveLinkEl) {
      if (project.liveUrl) {
        liveLinkEl.href = project.liveUrl;
        if (liveLabelEl) liveLabelEl.textContent = project.liveLabel || 'Live Demo';
        liveLinkEl.removeAttribute('hidden');
        liveLinkEl.style.display = 'inline-flex';
      } else {
        liveLinkEl.setAttribute('hidden', '');
        liveLinkEl.style.display = 'none';
      }
    }

    if (githubLinkEl) {
      if (project.githubUrl) {
        githubLinkEl.href = project.githubUrl;
        githubLinkEl.removeAttribute('hidden');
        githubLinkEl.style.display = 'inline-flex';
      } else {
        githubLinkEl.setAttribute('hidden', '');
        githubLinkEl.style.display = 'none';
      }
    }

    modalBackdrop.classList.add('is-active');
    modalBackdrop.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');

    requestAnimationFrame(() => {
      modalCloseBtn?.focus();
    });
  }

  function closeProjectModal() {
    if (!modalBackdrop.classList.contains('is-active')) return;
    modalBackdrop.classList.remove('is-active');
    modalBackdrop.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');

    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
    lastFocusedElement = null;
  }

  // Delegate open trigger clicks from rendered project cards
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('.js-open-case-study');
    if (!trigger) return;
    e.preventDefault();
    const projectId = trigger.getAttribute('data-project-id');
    if (projectId) openProjectModal(projectId);
  });

  modalCloseBtn?.addEventListener('click', closeProjectModal);
  modalDismissBtn?.addEventListener('click', closeProjectModal);

  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) {
      closeProjectModal();
    }
  });

  // Escape key & accessible keyboard focus trap while modal is active
  document.addEventListener('keydown', (e) => {
    if (!modalBackdrop.classList.contains('is-active')) return;

    if (e.key === 'Escape') {
      e.preventDefault();
      closeProjectModal();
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
