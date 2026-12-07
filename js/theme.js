/**
 * THEME CONTROLLER (3-VIBE NEO-BRUTALIST SWITCHER)
 * Arman Singh — Portfolio
 * Manages Electric Blue, Cyber Grape, and Crisp Paper palettes,
 * keyboard cycling (Shift+T), aria-pressed state, and localStorage persistence.
 */

const THEME_STORAGE_KEY = 'portfolio-theme';
const THEMES = ['electric', 'grape', 'paper'];
const THEME_META_COLORS = {
  electric: '#3030F5',
  grape: '#6A2BE0',
  paper: '#F8F6FF'
};

export function getPreferredTheme() {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    if (THEMES.includes(stored)) {
      return stored;
    }
  } catch (e) {}

  return 'electric';
}

export function setTheme(theme) {
  const normalized = THEMES.includes(theme) ? theme : 'electric';
  const root = document.documentElement;

  root.setAttribute('data-theme', normalized);
  root.style.colorScheme = 'light';

  try {
    localStorage.setItem(THEME_STORAGE_KEY, normalized);
  } catch (e) {}

  const metaThemeColor = document.querySelector('meta[name="theme-color"]');
  if (metaThemeColor) {
    metaThemeColor.setAttribute('content', THEME_META_COLORS[normalized]);
  }

  document.querySelectorAll('.js-theme-swatch').forEach((btn) => {
    const isSelected = btn.getAttribute('data-theme') === normalized;
    btn.classList.toggle('is-active', isSelected);
    btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
  });

  window.dispatchEvent(new CustomEvent('themechange', { detail: { theme: normalized } }));
}

export function initTheme() {
  const currentTheme = getPreferredTheme();
  setTheme(currentTheme);

  // Bind 3 circular theme selector buttons (desktop capsule + mobile drawer)
  document.querySelectorAll('.js-theme-swatch').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const chosen = btn.getAttribute('data-theme');
      if (chosen) setTheme(chosen);
    });
  });

  // Keyboard shortcut: Shift + T cycles through the 3 themes
  document.addEventListener('keydown', (e) => {
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
    if (e.key === 'T' && e.shiftKey) {
      e.preventDefault();
      const active = document.documentElement.getAttribute('data-theme') || 'electric';
      const idx = THEMES.indexOf(active);
      const nextTheme = THEMES[(idx + 1) % THEMES.length];
      setTheme(nextTheme);
    }
  });
}
