/**
 * INTERACTIVE 3D TECHNOLOGY GLOBE & EXPANDABLE SKILL CARDS
 * Arman Singh — Portfolio
 * Uses Fibonacci sphere projection with smooth pointer/touch drag, momentum,
 * hover pause, offscreen RAF pausing, skill cross-highlighting, and static fallback.
 */

import { SKILLS_DATA, GLOBE_SKILLS } from './skills-data.js';

export function initSkills() {
  const sphereEl = document.getElementById('skills-sphere');
  const fallbackEl = document.getElementById('skills-sphere-fallback');
  const accordionEl = document.getElementById('skills-accordion');
  const selectionBar = document.getElementById('skills-selected-readout');

  if (!accordionEl) return;

  let selectedSkillName = null;

  /* ------------------------------------------------------------------------
     1. Render Expandable Skill Category Cards from Centralized Data
     ------------------------------------------------------------------------ */
  function renderCategoryCards() {
    accordionEl.innerHTML = SKILLS_DATA.map((cat) => {
      const panelId = `skill-panel-${cat.id}`;
      const isExpanded = Boolean(cat.defaultExpanded);
      return `
        <article class="skill-acc-card skill-acc-card--${cat.accent} ${isExpanded ? 'is-open' : ''}" data-category-id="${cat.id}" role="listitem">
          <button
            type="button"
            class="skill-acc-trigger"
            aria-expanded="${isExpanded ? 'true' : 'false'}"
            aria-controls="${panelId}"
          >
            <span class="skill-acc-head-left">
              <span class="skill-category-num">${cat.number}</span>
              <span class="skill-category-title">${cat.name}</span>
            </span>
            <span class="skill-acc-head-right">
              <span class="skill-count-pill">${cat.skills.length}</span>
              <span class="skill-acc-chevron" aria-hidden="true">${isExpanded ? '−' : '+'}</span>
            </span>
          </button>
          <div class="skill-acc-panel" id="${panelId}" ${isExpanded ? '' : 'hidden'}>
            <p class="skill-category-desc">${cat.description}</p>
            <div class="skill-tags-list" aria-label="${cat.name} list">
              ${cat.skills
                .map(
                  (s) => `
                  <button
                    type="button"
                    class="skill-tag js-skill-pill"
                    data-skill="${s.name}"
                    data-category="${cat.id}"
                    aria-pressed="false"
                  >
                    <span class="skill-tag-icon">${s.icon}</span>
                    <span>${s.name}</span>
                  </button>
                `
                )
                .join('')}
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  /* ------------------------------------------------------------------------
     2. Render Accessible Static Fallback Pill List
     ------------------------------------------------------------------------ */
  function renderStaticFallback() {
    if (!fallbackEl) return;
    fallbackEl.innerHTML = GLOBE_SKILLS.map(
      (s) => `
      <button type="button" class="skill-fallback-pill js-skill-pill" data-skill="${s.name}" data-category="${s.categoryId}" aria-pressed="false">
        <span class="skill-tag-icon">${s.icon}</span>
        <span>${s.name}</span>
      </button>
    `
    ).join('');
  }

  /* ------------------------------------------------------------------------
     3. Category Expand / Collapse & Skill Selection Sync
     ------------------------------------------------------------------------ */
  function setCategoryOpen(card, open) {
    const btn = card.querySelector('.skill-acc-trigger');
    const panel = card.querySelector('.skill-acc-panel');
    const icon = card.querySelector('.skill-acc-chevron');
    if (!btn || !panel) return;

    card.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    panel.hidden = !open;
    if (icon) icon.textContent = open ? '−' : '+';
  }

  function selectSkill(skillName, categoryId = null) {
    selectedSkillName = selectedSkillName === skillName ? null : skillName;

    // Update all globe tags & category pills
    document.querySelectorAll('.js-globe-tag, .js-skill-pill').forEach((el) => {
      const match = selectedSkillName && el.getAttribute('data-skill') === selectedSkillName;
      el.classList.toggle('is-selected', Boolean(match));
      el.setAttribute('aria-pressed', match ? 'true' : 'false');
    });

    // Auto-expand matching category when selecting
    if (selectedSkillName) {
      const targetCat =
        categoryId ||
        GLOBE_SKILLS.find((g) => g.name === selectedSkillName)?.categoryId ||
        SKILLS_DATA.find((c) => c.skills.some((s) => s.name === selectedSkillName))?.id;

      if (targetCat) {
        const card = accordionEl.querySelector(`.skill-acc-card[data-category-id="${targetCat}"]`);
        if (card) setCategoryOpen(card, true);
      }
    }

    if (selectionBar) {
      if (selectedSkillName) {
        const catObj = SKILLS_DATA.find(
          (c) => c.id === categoryId || c.skills.some((s) => s.name === selectedSkillName)
        );
        selectionBar.innerHTML = `
          <span>Selected: <strong>${selectedSkillName}</strong>${catObj ? ` · ${catObj.name}` : ''}</span>
          <button type="button" class="skills-clear-btn" aria-label="Clear selected skill">Clear</button>
        `;
        selectionBar.classList.add('is-active');
        selectionBar.querySelector('.skills-clear-btn')?.addEventListener('click', () => {
          selectSkill(selectedSkillName);
        });
      } else {
        selectionBar.textContent = 'Tip: Click any skill on the globe or cards to highlight it.';
        selectionBar.classList.remove('is-active');
      }
    }
  }

  function bindAccordionEvents() {
    accordionEl.addEventListener('click', (e) => {
      const trigger = e.target.closest('.skill-acc-trigger');
      if (trigger) {
        const card = trigger.closest('.skill-acc-card');
        if (!card) return;
        const isOpen = trigger.getAttribute('aria-expanded') === 'true';
        setCategoryOpen(card, !isOpen);
        return;
      }

      const pill = e.target.closest('.js-skill-pill');
      if (pill) {
        selectSkill(pill.getAttribute('data-skill'), pill.getAttribute('data-category'));
      }
    });

    fallbackEl?.addEventListener('click', (e) => {
      const pill = e.target.closest('.js-skill-pill');
      if (pill) {
        selectSkill(pill.getAttribute('data-skill'), pill.getAttribute('data-category'));
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. Interactive 3D Fibonacci Sphere
     ------------------------------------------------------------------------ */
  function initFibonacciGlobe() {
    if (!sphereEl) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSmallScreen = () => window.innerWidth < 640;

    // Distribute points evenly using Fibonacci sphere golden angle
    const n = GLOBE_SKILLS.length;
    const points = GLOBE_SKILLS.map((skill, i) => {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / n);
      const theta = Math.PI * (1 + Math.sqrt(5)) * (i + 0.5);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `globe-tag js-globe-tag${skill.hot ? ' is-hot' : ''}`;
      btn.setAttribute('data-skill', skill.name);
      btn.setAttribute('data-category', skill.categoryId);
      btn.setAttribute('aria-pressed', 'false');
      btn.innerHTML = `<span class="skill-tag-icon">${skill.icon}</span><span>${skill.name}</span>`;

      const scaleBase = skill.weight === 3 ? 1.06 : skill.weight === 2 ? 0.96 : 0.88;

      sphereEl.appendChild(btn);

      return {
        x: Math.sin(phi) * Math.cos(theta),
        y: Math.cos(phi),
        z: Math.sin(phi) * Math.sin(theta),
        el: btn,
        skill,
        scaleBase
      };
    });

    sphereEl.classList.add('is-ready');

    let radius = 175;
    const updateRadius = () => {
      const w = sphereEl.clientWidth || 360;
      radius = w * (isSmallScreen() ? 0.36 : 0.39);
    };
    updateRadius();
    window.addEventListener('resize', updateRadius, { passive: true });

    function rotatePoints(ax, ay) {
      const cy = Math.cos(ay);
      const sy = Math.sin(ay);
      const cx = Math.cos(ax);
      const sx = Math.sin(ax);

      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        const x1 = p.x * cy + p.z * sy;
        const z1 = -p.x * sy + p.z * cy;
        const y1 = p.y * cx - z1 * sx;
        const z2 = p.y * sx + z1 * cx;
        const len = Math.hypot(x1, y1, z2) || 1;
        p.x = x1 / len;
        p.y = y1 / len;
        p.z = z2 / len;
      }
    }

    function renderPoints() {
      const small = isSmallScreen();
      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        const depth = (p.z + 1.5) / 2.5; // ~0.2 to 1.0
        const scale = (small ? 0.82 : 1) * p.scaleBase * (0.64 + 0.44 * depth);
        const opacity = Math.max(0.24, Math.min(1, 0.24 + 0.78 * depth));
        const px = p.x * radius;
        const py = p.y * radius;

        p.el.style.transform = `translate3d(-50%, -50%, 0) translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
        p.el.style.opacity = opacity.toFixed(2);
        p.el.style.zIndex = String(Math.round(depth * 100));
        // Prevent back-of-sphere labels from stealing clicks from front labels
        p.el.style.pointerEvents = p.z < -0.35 ? 'none' : 'auto';
      }
    }

    // Interaction state
    const BASE_VX = 0.0012;
    const BASE_VY = 0.0038;
    let vx = BASE_VX;
    let vy = BASE_VY;
    let isDragging = false;
    let isHovered = false;
    let movedDist = 0;
    let lastX = 0;
    let lastY = 0;
    let isVisible = true;
    let rafId = null;
    let lastTime = performance.now();

    sphereEl.addEventListener('pointerdown', (e) => {
      isDragging = true;
      movedDist = 0;
      lastX = e.clientX;
      lastY = e.clientY;
      sphereEl.classList.add('is-grabbing');
    });

    window.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      movedDist += Math.hypot(dx, dy);

      const rotX = -dy * 0.0065;
      const rotY = dx * 0.0065;
      rotatePoints(rotX, rotY);
      renderPoints();

      vx = rotX * 0.45;
      vy = rotY * 0.45;
      lastX = e.clientX;
      lastY = e.clientY;
    }, { passive: true });

    const endDrag = () => {
      if (!isDragging) return;
      isDragging = false;
      sphereEl.classList.remove('is-grabbing');
    };
    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);

    sphereEl.addEventListener('pointerenter', () => {
      isHovered = true;
    });

    sphereEl.addEventListener('pointerleave', () => {
      isHovered = false;
    });

    // Click handler (ignore drag gestures > 6px)
    sphereEl.addEventListener('click', (e) => {
      if (movedDist > 6) return;
      const btn = e.target.closest('.js-globe-tag');
      if (!btn) return;
      selectSkill(btn.getAttribute('data-skill'), btn.getAttribute('data-category'));
    });

    // Initial render
    renderPoints();

    if (prefersReducedMotion) return;

    function loop(now) {
      if (!isVisible || document.hidden) {
        rafId = null;
        return;
      }

      const dt = Math.min(now - lastTime, 50);
      lastTime = now;
      const k = dt / 16.7;

      if (!isDragging) {
        const targetVx = isHovered ? 0 : BASE_VX;
        const targetVy = isHovered ? 0 : BASE_VY;
        vx += (targetVx - vx) * 0.045;
        vy += (targetVy - vy) * 0.045;

        if (Math.abs(vx) > 0.00005 || Math.abs(vy) > 0.00005) {
          rotatePoints(vx * k, vy * k);
          renderPoints();
        }
      }

      rafId = window.requestAnimationFrame(loop);
    }

    const startLoop = () => {
      if (!rafId && isVisible && !document.hidden) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(loop);
      }
    };

    document.addEventListener('visibilitychange', () => {
      if (document.hidden && rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden && isVisible) {
        startLoop();
      }
    });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver((entries) => {
        isVisible = entries[0].isIntersecting;
        if (isVisible) startLoop();
      }, { threshold: 0.05 }).observe(sphereEl);
    } else {
      startLoop();
    }
  }

  renderCategoryCards();
  renderStaticFallback();
  bindAccordionEvents();

  try {
    initFibonacciGlobe();
  } catch (err) {
    // Static fallback remains visible if 3D projection fails
    sphereEl?.classList.add('is-fallback-only');
  }
}
