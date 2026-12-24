const STORAGE_KEY = 'theme';
const SWITCHING_CLASS = 'theme-switching';
const THEME_COLORS = {
  light: '#f8f7f4',
  dark: '#0b0d11',
};

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const applyThemeToDocument = (theme) => {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[theme]);
};

const persistTheme = (theme) => {
  try {
    window.localStorage.setItem(STORAGE_KEY, theme);
  } catch {}
};

const addSwitchingClass = () => {
  document.documentElement.classList.add(SWITCHING_CLASS);
};

const removeSwitchingClassAfterFrames = () => {
  window.requestAnimationFrame(() => {
    window.requestAnimationFrame(() => {
      document.documentElement.classList.remove(SWITCHING_CLASS);
    });
  });
};

const applyTheme = (theme, onChange) => {
  applyThemeToDocument(theme);
  persistTheme(theme);
  onChange?.();
};

export const getTheme = () => document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';

export function setTheme(theme, { animate = true, onChange } = {}) {
  const nextTheme = theme === 'light' ? 'light' : 'dark';
  if (getTheme() === nextTheme) return;

  const canAnimate = animate && !prefersReducedMotion() && typeof document.startViewTransition === 'function';

  if (canAnimate) {
    document.startViewTransition(() => {
      addSwitchingClass();
      applyTheme(nextTheme, onChange);
      removeSwitchingClassAfterFrames();
    });
    return;
  }

  addSwitchingClass();
  applyTheme(nextTheme, onChange);
  removeSwitchingClassAfterFrames();
}

export function toggleTheme({ onChange } = {}) {
  setTheme(getTheme() === 'dark' ? 'light' : 'dark', { onChange });
}