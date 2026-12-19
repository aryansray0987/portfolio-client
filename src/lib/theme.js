import { useSyncExternalStore } from 'react';

// index.html sets <html data-theme> before first paint; this module keeps it in sync afterwards.
const KEY = 'theme';
const root = document.documentElement;
const listeners = new Set();

// Colours for the canvas/JS-drawn components, which can't read Tailwind classes.
// Keep accent in step with --color-accent in index.css.
const PALETTES = {
  dark: { accent: '#2dd4bf', dots: '#2a2a30', page: '#09090b' },
  light: { accent: '#0f766e', dots: '#d4d4d8', page: '#fafafa' },
};

const getTheme = () => (root.dataset.theme === 'light' ? 'light' : 'dark');

function apply(theme) {
  root.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', PALETTES[theme].page);
  listeners.forEach((notify) => notify());
}

function setTheme(theme) {
  try {
    localStorage.setItem(KEY, theme);
  } catch {
    // Storage can be blocked; the toggle still works for this visit.
  }
  apply(theme);
}

// Keep other open tabs in step.
window.addEventListener('storage', (e) => {
  if (e.key === KEY) apply(e.newValue === 'light' ? 'light' : 'dark');
});

function subscribe(notify) {
  listeners.add(notify);
  return () => listeners.delete(notify);
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, getTheme);
  return { theme, colors: PALETTES[theme], toggle: () => setTheme(theme === 'light' ? 'dark' : 'light') };
}
