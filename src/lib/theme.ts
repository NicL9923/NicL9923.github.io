import { useSyncExternalStore } from 'react';

export type ThemePreference = 'light' | 'dark' | 'system';
export type ResolvedTheme = 'light' | 'dark';

const STORAGE_KEY = 'theme';
const THEME_COLORS: Record<ResolvedTheme, string> = {
  light: '#ffffff',
  dark: '#0d1117',
};

const listeners = new Set<() => void>();

const notify = () => {
  listeners.forEach((listener) => listener());
};

const readSavedTheme = (): ThemePreference => {
  if (typeof window === 'undefined') return 'system';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'light' || saved === 'dark' || saved === 'system') {
      return saved;
    }
  } catch {
    // Storage blocked; treat as system preference.
  }
  return 'system';
};

const writeSavedTheme = (theme: ThemePreference) => {
  if (typeof window === 'undefined') return;
  try {
    if (theme === 'system') {
      window.localStorage.removeItem(STORAGE_KEY);
    } else {
      window.localStorage.setItem(STORAGE_KEY, theme);
    }
  } catch {
    // Storage blocked; keep the in-memory theme applied to the DOM.
  }
};

const getSystemTheme = (): ResolvedTheme => {
  if (typeof window === 'undefined') return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
};

export const resolveTheme = (preference: ThemePreference): ResolvedTheme =>
  preference === 'system' ? getSystemTheme() : preference;

export const getActiveDomTheme = (): ResolvedTheme => {
  if (typeof document === 'undefined') return 'light';
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
};

let currentPreference: ThemePreference = readSavedTheme();

const applyDomTheme = (resolved: ResolvedTheme) => {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.classList.remove('light', 'dark');
  root.classList.add(resolved);
  root.style.colorScheme = resolved;
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', THEME_COLORS[resolved]);
};

const onSystemThemeChange = () => {
  if (currentPreference === 'system') {
    applyDomTheme(getSystemTheme());
    notify();
  }
};

let mediaListening = false;
const ensureMediaListener = () => {
  if (mediaListening || typeof window === 'undefined') return;
  mediaListening = true;
  const media = window.matchMedia('(prefers-color-scheme: dark)');
  media.addEventListener('change', onSystemThemeChange);
};

interface TransitionOrigin {
  x: number;
  y: number;
}

export const setThemePreference = (
  preference: ThemePreference,
  origin?: TransitionOrigin
) => {
  currentPreference = preference;
  writeSavedTheme(preference);
  const nextResolved = resolveTheme(preference);

  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const startViewTransition =
    typeof document !== 'undefined' &&
    'startViewTransition' in document &&
    typeof document.startViewTransition === 'function'
      ? document.startViewTransition.bind(document)
      : null;

  if (
    origin &&
    !reducedMotion &&
    startViewTransition &&
    nextResolved !== getActiveDomTheme()
  ) {
    const root = document.documentElement;
    const endRadius = Math.hypot(
      Math.max(origin.x, window.innerWidth - origin.x),
      Math.max(origin.y, window.innerHeight - origin.y)
    );
    root.style.setProperty('--theme-transition-x', `${origin.x}px`);
    root.style.setProperty('--theme-transition-y', `${origin.y}px`);
    root.style.setProperty('--theme-transition-r', `${endRadius}px`);
    root.classList.add('theme-transitioning');

    const transition = startViewTransition(() => {
      applyDomTheme(nextResolved);
      notify();
    });
    void transition.finished.finally(() => {
      root.classList.remove('theme-transitioning');
    });
    return;
  }

  applyDomTheme(nextResolved);
  notify();
};

export const toggleTheme = (origin?: TransitionOrigin) => {
  const next: ResolvedTheme = getActiveDomTheme() === 'dark' ? 'light' : 'dark';
  setThemePreference(next, origin);
};

const subscribe = (listener: () => void) => {
  ensureMediaListener();
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

export const useThemePreference = (): ThemePreference =>
  useSyncExternalStore(
    subscribe,
    () => currentPreference,
    () => 'system'
  );
