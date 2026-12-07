/**
 * INTERACTIVE MULTI-THEME CONTROLLER
 * Arman Singh — Portfolio
 * Themes:
 *   - electric      (Default: Electric Blue #3030F5)
 *   - purple-mint   (Purple Mint #6226D9)
 *   - cherry-sunset (Cherry Sunset #C72749)
 *   - light         (Accessible Light Mode #F8F6FF)
 *   - dark          (Accessible Dark Mode #11142B)
 * Supports View Transitions API circular reveal + CSS fallback,
 * localStorage persistence, keyboard navigation, and compact mode menu.
 */

const THEME_STORAGE_KEY = 'portfolio-theme';
const THEMES = ['electric', 'purple-mint', 'cherry-sunset', 'light', 'dark'];
const THEME_META_COLORS = {
  'electric': '#3030F5',
  'purple-mint': '#6226D9',
  'cherry-sunset': '#C72749',
  'light': '#F8F6FF',
  'dark': '#11142B'
};

export function getPreferredTheme() {
  try {
    let stored = localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === 'paper') stored = 'light';
    if (stored === 'grape') stored = 'purple-mint';
    if (THEMES.includes(stored)) {
      return stored;
    }
  } catch (e) {}

  return 'electric';
}

function applyThemeDOM(theme) {
  const normalized = THEMES.includes(theme) ? theme : 'electric';
  const root = document.documentElement;

  root.setAttribute('data-theme', normalized);
  root.style.colorScheme = normalized === 'dark' ? 'dark' : 'light';

  try {
    localStorage.setItem(THEME_STORAGE_KEY, normalized);
  } catch (e) {}

  const metaThemeColor = document.querySelector('meta[name="theme-color"]');
  if (metaThemeColor) {
    metaThemeColor.setAttribute('content', THEME_META_COLORS[normalized]);
  }

  document.querySelectorAll('.js-theme-swatch').forEach((el) => {
    const isSelected = el.getAttribute('data-theme') === normalized;
    el.classList.toggle('is-active', isSelected);
    if (el.getAttribute('role') === 'menuitemradio') {
      el.setAttribute('aria-checked', isSelected ? 'true' : 'false');
    } else {
      el.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
    }
  });

  window.dispatchEvent(new CustomEvent('themechange', { detail: { theme: normalized } }));
}

export function setTheme(theme, triggerEl = null) {
  const normalized = THEMES.includes(theme) ? theme : 'electric';
  const current = document.documentElement.getAttribute('data-theme');
  if (current === normalized) {
    applyThemeDOM(normalized);
    return;
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canViewTransition = typeof document.startViewTransition === 'function' && !prefersReducedMotion;

  if (canViewTransition) {
    let x = window.innerWidth * 0.65;
    let y = 36;
    if (triggerEl && typeof triggerEl.getBoundingClientRect === 'function') {
      const rect = triggerEl.getBoundingClientRect();
      x = rect.left + rect.width / 2;
      y = rect.top + rect.height / 2;
    }
    document.documentElement.style.setProperty('--vt-x', `${Math.round(x)}px`);
    document.documentElement.style.setProperty('--vt-y', `${Math.round(y)}px`);

    document.startViewTransition(() => {
      applyThemeDOM(normalized);
    });
  } else {
    applyThemeDOM(normalized);
  }
}

export function initTheme() {
  const currentTheme = getPreferredTheme();
  applyThemeDOM(currentTheme);

  const menuToggle = document.getElementById('theme-menu-toggle');
  const modeMenu = document.getElementById('theme-mode-menu');
  const menuItems = modeMenu ? Array.from(modeMenu.querySelectorAll('[role="menuitemradio"]')) : [];

  function openModeMenu() {
    if (!menuToggle || !modeMenu) return;
    modeMenu.hidden = false;
    menuToggle.setAttribute('aria-expanded', 'true');
    const activeItem = menuItems.find((m) => m.classList.contains('is-active')) || menuItems[0];
    activeItem?.focus();
  }

  function closeModeMenu(restoreFocus = false) {
    if (!menuToggle || !modeMenu || modeMenu.hidden) return;
    modeMenu.hidden = true;
    menuToggle.setAttribute('aria-expanded', 'false');
    if (restoreFocus) menuToggle.focus();
  }

  menuToggle?.addEventListener('click', (e) => {
    e.stopPropagation();
    if (modeMenu?.hidden) openModeMenu();
    else closeModeMenu(false);
  });

  // Close mode menu on outside click
  document.addEventListener('click', (e) => {
    if (!modeMenu || modeMenu.hidden) return;
    if (!modeMenu.contains(e.target) && !menuToggle?.contains(e.target)) {
      closeModeMenu(false);
    }
  });

  // Keyboard navigation inside compact theme mode menu
  modeMenu?.addEventListener('keydown', (e) => {
    const idx = menuItems.indexOf(document.activeElement);
    if (e.key === 'Escape') {
      e.preventDefault();
      closeModeMenu(true);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const next = menuItems[(idx + 1) % menuItems.length];
      next?.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const prev = menuItems[(idx - 1 + menuItems.length) % menuItems.length];
      prev?.focus();
    } else if (e.key === 'Home') {
      e.preventDefault();
      menuItems[0]?.focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      menuItems[menuItems.length - 1]?.focus();
    }
  });

  // ArrowLeft / ArrowRight keyboard navigation across circular vibe dots
  document.querySelectorAll('.nav-theme-group').forEach((group) => {
    const dots = Array.from(group.querySelectorAll('.nav-theme-dot'));
    dots.forEach((dot, idx) => {
      dot.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          dots[(idx + 1) % dots.length]?.focus();
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          dots[(idx - 1 + dots.length) % dots.length]?.focus();
        }
      });
    });
  });

  // Bind all theme swatch buttons (circular vibe dots, mode menu options, mobile quick pills)
  document.querySelectorAll('.js-theme-swatch').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const chosen = btn.getAttribute('data-theme');
      if (chosen) {
        setTheme(chosen, btn);
        if (modeMenu?.contains(btn)) {
          closeModeMenu(false);
        }
      }
    });
  });

  // Keyboard shortcut: Shift + T cycles through all 5 themes
  document.addEventListener('keydown', (e) => {
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
    if (e.key === 'T' && e.shiftKey) {
      e.preventDefault();
      const active = document.documentElement.getAttribute('data-theme') || 'electric';
      const idx = THEMES.indexOf(active);
      const nextTheme = THEMES[(idx + 1) % THEMES.length];
      setTheme(nextTheme, menuToggle);
    }
  });
}
