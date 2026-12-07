/**
 * FEATURED PROJECTS CONTROLLER
 * Arman Singh — Portfolio
 * Manages interactive project case-study modal and focus traps.
 */

import { PROJECTS_DATA } from './projects-data.js';

export function initProjects() {
  const modalBackdrop = document.getElementById('project-modal');
  if (!modalBackdrop) return;

  const modalCloseBtn = modalBackdrop.querySelector('.project-modal-close');
  const modalDismissBtn = modalBackdrop.querySelector('.js-modal-dismiss');
  const openButtons = document.querySelectorAll('.js-open-case-study');

  // Modal element targets
  const tagEl = modalBackdrop.querySelector('.js-modal-tag');
  const titleEl = modalBackdrop.querySelector('.js-modal-title');
  const subtitleEl = modalBackdrop.querySelector('.js-modal-subtitle');
  const problemEl = modalBackdrop.querySelector('.js-modal-problem');
  const contributionEl = modalBackdrop.querySelector('.js-modal-contribution');
  const architectureListEl = modalBackdrop.querySelector('.js-modal-architecture');
  const capabilitiesEl = modalBackdrop.querySelector('.js-modal-capabilities');
  const techListEl = modalBackdrop.querySelector('.js-modal-tech');
  const githubLinkEl = modalBackdrop.querySelector('.js-modal-github');

  let lastFocusedElement = null;

  function openProjectModal(projectId) {
    const project = PROJECTS_DATA.find((p) => p.id === projectId);
    if (!project) return;

    lastFocusedElement = document.activeElement;

    // Populate data
    if (tagEl) tagEl.textContent = `${project.number} // ${project.tag}`;
    if (titleEl) titleEl.textContent = project.title;
    if (subtitleEl) subtitleEl.textContent = project.subtitle;
    if (problemEl) problemEl.textContent = project.caseStudy.problem;
    if (contributionEl) contributionEl.textContent = project.caseStudy.myContribution;
    if (capabilitiesEl) capabilitiesEl.textContent = project.caseStudy.capabilities;

    // Architecture highlights
    if (architectureListEl) {
      architectureListEl.innerHTML = project.caseStudy.architecture
        .map((item) => `<li class="modal-list-item">${item}</li>`)
        .join('');
    }

    // Tech pills
    if (techListEl) {
      techListEl.innerHTML = project.technologies
        .map((t) => `<span class="project-tech-pill">${t}</span>`)
        .join('');
    }

    // GitHub link
    if (githubLinkEl) {
      if (project.githubUrl) {
        githubLinkEl.href = project.githubUrl;
        githubLinkEl.style.display = 'inline-flex';
      } else {
        githubLinkEl.style.display = 'none';
      }
    }

    // Open modal
    modalBackdrop.classList.add('is-active');
    modalBackdrop.setAttribute('aria-hidden', 'false');
    document.body.classList.add('menu-open');

    // Focus close button for accessibility
    modalCloseBtn?.focus();
  }

  function closeProjectModal() {
    modalBackdrop.classList.remove('is-active');
    modalBackdrop.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('menu-open');

    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }

  // Bind open trigger buttons
  openButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const projectId = btn.getAttribute('data-project-id');
      if (projectId) openProjectModal(projectId);
    });
  });

  // Bind close buttons
  modalCloseBtn?.addEventListener('click', closeProjectModal);
  modalDismissBtn?.addEventListener('click', closeProjectModal);

  // Close on backdrop tap outside dialog
  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) {
      closeProjectModal();
    }
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalBackdrop.classList.contains('is-active')) {
      closeProjectModal();
    }
  });
}
