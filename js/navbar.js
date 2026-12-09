/**
 * FLOATING CAPSULE NAVBAR & NAVIGATION CONTROLLER
 * Arman Singh — Portfolio
 * Manages scroll compaction, active section tracking, smooth offset scrolling,
 * subtle desktop magnetic interactions, and accessible mobile drawer focus management.
 */

export function initNavigation() {
  const header = document.getElementById('site-header') || document.querySelector('.site-header');
  const navToggle = document.querySelector('.nav-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileOverlay = document.getElementById('mobile-overlay');
  const mobileCloseBtn = document.querySelector('.mobile-close-btn');
  const desktopLinks = document.querySelectorAll('.nav-link');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');
  const anchorLinks = document.querySelectorAll('.nav-brand, .nav-link, .nav-cta-btn, .mobile-nav-link, .mobile-sayhi-btn, .hero-btn-work, .hero-btn-ask, .footer-logo, .footer-nav-link');

  let lastFocusedElement = null;

  // ------------------------------------------------------------------------
  // 1. Scroll Compaction & Boundary Active Detection
  // ------------------------------------------------------------------------
  let isTicking = false;

  function updateHeaderOnScroll() {
    if (header) {
      if (window.scrollY > 36) {
        header.classList.add('site-header--scrolled');
      } else {
        header.classList.remove('site-header--scrolled');
      }
    }

    // Highlight #home at very top and #contact at very bottom
    if (window.scrollY < 80) {
      setActiveLink('home');
    } else if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
      setActiveLink('contact');
    }

    isTicking = false;
  }

  window.addEventListener('scroll', () => {
    if (!isTicking) {
      window.requestAnimationFrame(updateHeaderOnScroll);
      isTicking = true;
    }
  }, { passive: true });

  updateHeaderOnScroll();

  // ------------------------------------------------------------------------
  // 2. Mobile Drawer Controls & Keyboard Focus Trap
  // ------------------------------------------------------------------------
  function getDrawerFocusable() {
    if (!mobileDrawer) return [];
    return Array.from(
      mobileDrawer.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    ).filter((el) => el.offsetParent !== null);
  }

  function openMobileMenu() {
    if (!mobileDrawer || !navToggle) return;
    lastFocusedElement = document.activeElement;
    navToggle.setAttribute('aria-expanded', 'true');
    mobileDrawer.classList.add('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'false');
    if (mobileOverlay) mobileOverlay.classList.add('is-visible');
    document.body.classList.add('menu-open');

    window.setTimeout(() => {
      const target = mobileCloseBtn || getDrawerFocusable()[0];
      target?.focus();
    }, 50);
  }

  function closeMobileMenu(restoreFocus = true) {
    if (!mobileDrawer || !navToggle) return;
    const wasOpen = mobileDrawer.classList.contains('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    mobileDrawer.classList.remove('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    if (mobileOverlay) mobileOverlay.classList.remove('is-visible');
    document.body.classList.remove('menu-open');

    if (restoreFocus && wasOpen) {
      const focusBack = lastFocusedElement && typeof lastFocusedElement.focus === 'function'
        ? lastFocusedElement
        : navToggle;
      focusBack?.focus();
    }
  }

  function toggleMobileMenu() {
    const isExpanded = navToggle?.getAttribute('aria-expanded') === 'true';
    if (isExpanded) {
      closeMobileMenu(true);
    } else {
      openMobileMenu();
    }
  }

  navToggle?.addEventListener('click', toggleMobileMenu);
  mobileCloseBtn?.addEventListener('click', () => closeMobileMenu(true));
  mobileOverlay?.addEventListener('click', () => closeMobileMenu(true));

  // Escape key and Tab focus trap inside open mobile drawer
  document.addEventListener('keydown', (e) => {
    if (!mobileDrawer?.classList.contains('is-open')) return;

    if (e.key === 'Escape') {
      e.preventDefault();
      closeMobileMenu(true);
      return;
    }

    if (e.key === 'Tab') {
      const focusables = getDrawerFocusable();
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  // Auto-close mobile drawer if resized to desktop breakpoint
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 960 && mobileDrawer?.classList.contains('is-open')) {
      closeMobileMenu(false);
    }
  }, { passive: true });

  // ------------------------------------------------------------------------
  // 3. Active Section Detection (IntersectionObserver)
  // ------------------------------------------------------------------------
  const sections = document.querySelectorAll('main section[id]');

  function setActiveLink(sectionId) {
    [...desktopLinks, ...mobileLinks].forEach((link) => {
      const href = link.getAttribute('href');
      if (href === `#${sectionId}`) {
        link.classList.add('is-active');
        link.setAttribute('aria-current', 'page');
      } else {
        link.classList.remove('is-active');
        link.removeAttribute('aria-current');
      }
    });
  }

  if (sections.length > 0 && 'IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveLink(entry.target.id);
          }
        });
      },
      {
        root: null,
        rootMargin: '-32% 0px -55% 0px',
        threshold: 0
      }
    );

    sections.forEach((section) => sectionObserver.observe(section));
  }

  // ------------------------------------------------------------------------
  // 4. Smooth Anchor Scrolling with Accurate Floating Capsule Offset
  // ------------------------------------------------------------------------
  anchorLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (!targetId || !targetId.startsWith('#')) return;

      const targetSection = document.querySelector(targetId);
      if (!targetSection) return;

      e.preventDefault();
      if (mobileDrawer?.classList.contains('is-open')) {
        closeMobileMenu(false);
      }

      const headerBottom = header ? header.getBoundingClientRect().bottom + 14 : 92;
      const targetPosition =
        targetId === '#home'
          ? 0
          : targetSection.getBoundingClientRect().top + window.scrollY - headerBottom;

      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({
        top: Math.max(0, targetPosition),
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });

      history.pushState(null, '', targetId);
      setActiveLink(targetId.substring(1));
    });
  });

  // ------------------------------------------------------------------------
  // 5. Subtle Magnetic Micro-Interaction on Desktop
  // ------------------------------------------------------------------------
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (finePointer && !prefersReducedMotion && header) {
    header.querySelectorAll('.js-magnetic').forEach((el) => {
      const strength = el.classList.contains('nav-theme-dot') ? 3 : 4;

      el.addEventListener('pointermove', (e) => {
        const rect = el.getBoundingClientRect();
        const relX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        const relY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        el.style.setProperty('--mag-x', `${(relX * strength).toFixed(2)}px`);
        el.style.setProperty('--mag-y', `${(relY * strength).toFixed(2)}px`);
      });

      el.addEventListener('pointerleave', () => {
        el.style.setProperty('--mag-x', '0px');
        el.style.setProperty('--mag-y', '0px');
      });
    });
  }
}
