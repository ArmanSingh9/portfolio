/**
 * NAVBAR & NAVIGATION CONTROLLER
 * Arman Singh — Portfolio Visual Foundation
 */

export function initNavigation() {
  const header = document.querySelector('.site-header');
  const navToggle = document.querySelector('.nav-toggle');
  const mobileDrawer = document.querySelector('.mobile-drawer');
  const mobileOverlay = document.querySelector('.mobile-overlay');
  const mobileCloseBtn = document.querySelector('.mobile-close-btn');
  const desktopLinks = document.querySelectorAll('.nav-link');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');
  const allNavLinks = [...desktopLinks, ...mobileLinks];

  // ------------------------------------------------------------------------
  // 1. Scroll State Management (Subtle Header Backdrop on Scroll)
  // ------------------------------------------------------------------------
  let isTicking = false;

  function updateHeaderOnScroll() {
    if (!header) return;
    const scrollThreshold = 20;
    if (window.scrollY > scrollThreshold) {
      header.classList.add('site-header--scrolled');
    } else {
      header.classList.remove('site-header--scrolled');
    }
    isTicking = false;
  }

  window.addEventListener('scroll', () => {
    if (!isTicking) {
      window.requestAnimationFrame(updateHeaderOnScroll);
      isTicking = true;
    }
  }, { passive: true });

  // Initial check on load
  updateHeaderOnScroll();

  // ------------------------------------------------------------------------
  // 2. Mobile Drawer Controls
  // ------------------------------------------------------------------------
  function openMobileMenu() {
    if (!mobileDrawer || !navToggle) return;
    navToggle.setAttribute('aria-expanded', 'true');
    mobileDrawer.classList.add('is-open');
    if (mobileOverlay) mobileOverlay.classList.add('is-visible');
    document.body.classList.add('menu-open');
  }

  function closeMobileMenu() {
    if (!mobileDrawer || !navToggle) return;
    navToggle.setAttribute('aria-expanded', 'false');
    mobileDrawer.classList.remove('is-open');
    if (mobileOverlay) mobileOverlay.classList.remove('is-visible');
    document.body.classList.remove('menu-open');
  }

  function toggleMobileMenu() {
    const isExpanded = navToggle?.getAttribute('aria-expanded') === 'true';
    if (isExpanded) {
      closeMobileMenu();
    } else {
      openMobileMenu();
    }
  }

  if (navToggle) {
    navToggle.addEventListener('click', toggleMobileMenu);
  }

  if (mobileCloseBtn) {
    mobileCloseBtn.addEventListener('click', closeMobileMenu);
  }

  if (mobileOverlay) {
    mobileOverlay.addEventListener('click', closeMobileMenu);
  }

  // Close on Escape key press
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileDrawer?.classList.contains('is-open')) {
      closeMobileMenu();
      navToggle?.focus();
    }
  });

  // Close mobile menu whenever any nav link inside is clicked
  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => {
      closeMobileMenu();
    });
  });

  // ------------------------------------------------------------------------
  // 3. Active Section Detection (Intersection Observer)
  // ------------------------------------------------------------------------
  const sections = document.querySelectorAll('section[id]');

  function setActiveLink(sectionId) {
    allNavLinks.forEach((link) => {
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
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -60% 0px', // triggers when section is in comfortable reading view
      threshold: 0
    };

    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveLink(entry.target.id);
        }
      });
    }, observerOptions);

    sections.forEach((section) => sectionObserver.observe(section));
  }

  // ------------------------------------------------------------------------
  // 4. Smooth Anchor Scrolling with Header Offset
  // ------------------------------------------------------------------------
  allNavLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (!targetId || !targetId.startsWith('#')) return;

      const targetSection = document.querySelector(targetId);
      if (targetSection) {
        e.preventDefault();
        const headerHeight = header ? header.offsetHeight : 72;
        const targetPosition = targetSection.getBoundingClientRect().top + window.scrollY - headerHeight;

        window.scrollTo({
          top: Math.max(0, targetPosition),
          behavior: 'smooth'
        });

        // Update URL hash without jumping
        history.pushState(null, '', targetId);
        setActiveLink(targetId.substring(1));
      }
    });
  });
}
