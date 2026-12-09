/**
 * MAIN ENTRY POINT
 * Arman Singh — Portfolio
 */

import { initNavigation } from './navbar.js';
import { initHero } from './hero.js';
import { initAbout } from './about.js';
import { initSkills } from './skills.js';
import { initEducation } from './education.js';
import { initProjects } from './projects.js';
import { initCertifications } from './certifications.js';
import { initTheme } from './theme.js';
import { initCodingActivity } from './coding-activity.js';
import { initArmanBot } from './armanbot.js';
import { initContact } from './contact.js';
import { initMotion, initScrollReveal } from './motion.js';

function initDynamicYear() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  // Initialize theme system (3-Vibe Neo-Brutalist Switcher)
  initTheme();
  // Initialize floating capsule navigation & header behaviors
  initNavigation();
  // Initialize hero role typer & 3D workspace illustration
  initHero();
  // Initialize about section counters & Polaroid interaction
  initAbout();
  // Initialize interactive 3D skills globe & expandable category cards
  initSkills();
  // Initialize education timeline scroll progress
  initEducation();
  // Initialize featured projects controller
  initProjects();
  // Initialize certifications modal controller
  initCertifications();
  // Initialize coding activity (live GitHub + LeetCode data)
  initCodingActivity();
  // Initialize ArmanBot local retrieval assistant & 3D knowledge graph
  initArmanBot();
  // Initialize contact copy interaction & footer back-to-top
  initContact();
  // Initialize premium motion system (cursor)
  initMotion();
  // Initialize scroll reveals
  initScrollReveal();
  // Initialize dynamic copyright year
  initDynamicYear();
});
