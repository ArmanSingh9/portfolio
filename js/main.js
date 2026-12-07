/**
 * MAIN ENTRY POINT
 * Arman Singh — Portfolio
 */

import { initNavigation } from './navbar.js';
import { initProjects } from './projects.js';
import { initCertifications } from './certifications.js';
import { initTheme } from './theme.js';
import { initCodingActivity } from './coding-activity.js';
import { initMotion, initScrollReveal } from './motion.js';

function initDynamicYear() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  // Initialize theme system (Light/Dark mode)
  initTheme();
  // Initialize navigation & header behaviors
  initNavigation();
  // Initialize featured projects controller
  initProjects();
  // Initialize certifications modal controller
  initCertifications();
  // Initialize coding activity (live GitHub + LeetCode data)
  initCodingActivity();
  // Initialize premium motion system (cursor, particles)
  initMotion();
  // Initialize scroll reveals (enhanced)
  initScrollReveal();
  // Initialize dynamic copyright year
  initDynamicYear();
});
