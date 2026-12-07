/**
 * THEME CONTROLLER (LIGHT / DARK MODE)
 * Arman Singh — Portfolio
 * Manages dual-theme toggling, accessibility attributes, persistence, and system preferences.
 */

const THEME_STORAGE_KEY = 'portfolio-theme';

export function getPreferredTheme() {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === 'light' || stored === 'dark') {
      return stored;
    }
  } catch (e) {}

  return window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches
    ? 'light'
    : 'dark';
}

export function setTheme(theme) {
  const root = document.documentElement;
  const isLight = theme === 'light';
  
  root.setAttribute('data-theme', theme);
  root.style.colorScheme = theme;

  // Persist choice
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch (e) {}

  // Update browser chrome theme-color meta tag
  const metaThemeColor = document.querySelector('meta[name="theme-color"]');
  if (metaThemeColor) {
    metaThemeColor.setAttribute('content', isLight ? '#F8FAFC' : '#090D16');
  }

  // Update all toggle button accessibility labels
  const label = isLight ? 'Switch to dark theme' : 'Switch to light theme';
  document.querySelectorAll('.js-theme-toggle').forEach((btn) => {
    btn.setAttribute('aria-label', label);
    btn.setAttribute('title', `${label} (Shift+T)`);
    btn.setAttribute('aria-pressed', isLight ? 'true' : 'false');
  });

  // Dispatch custom event for theme listeners
  window.dispatchEvent(new CustomEvent('themechange', { detail: { theme } }));
}

export function initTheme() {
  // Synchronize on initialization
  const currentTheme = getPreferredTheme();
  setTheme(currentTheme);

  // Bind click listeners on all theme toggle buttons
  document.querySelectorAll('.js-theme-toggle').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const active = document.documentElement.getAttribute('data-theme') || 'dark';
      const nextTheme = active === 'dark' ? 'light' : 'dark';
      setTheme(nextTheme);
    });
  });

  // Accessible Keyboard Shortcut: Shift + T
  document.addEventListener('keydown', (e) => {
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
    if (e.key === 'T' && e.shiftKey) {
      e.preventDefault();
      const active = document.documentElement.getAttribute('data-theme') || 'dark';
      const nextTheme = active === 'dark' ? 'light' : 'dark';
      setTheme(nextTheme);
    }
  });

  // Listen to OS system color scheme changes (if user hasn't explicitly set preference)
  if (window.matchMedia) {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: light)');
    mediaQuery.addEventListener('change', (e) => {
      try {
        if (!localStorage.getItem(THEME_STORAGE_KEY)) {
          setTheme(e.matches ? 'light' : 'dark');
        }
      } catch (err) {}
    });
  }
}
