type ResolvedTheme = 'light' | 'dark';
type ThemePreference = ResolvedTheme | 'system';

const STORAGE_KEY = 'theme';
const SYSTEM_QUERY = '(prefers-color-scheme: dark)';
const THEME_COLORS: Record<ResolvedTheme, string> = {
  light: '#ffffff',
  dark: '#0d1117',
};

const readSavedTheme = (): ThemePreference => {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // Storage blocked. Follow the system until the user chooses a theme.
  }
  return 'system';
};

let preference: ThemePreference = 'system';
let transition: ViewTransition | undefined;

const resolveTheme = (): ResolvedTheme => {
  if (preference !== 'system') return preference;
  return window.matchMedia(SYSTEM_QUERY).matches ? 'dark' : 'light';
};

const applyTheme = () => {
  const resolved = resolveTheme();
  const root = document.documentElement;
  root.classList.toggle('light', resolved === 'light');
  root.classList.toggle('dark', resolved === 'dark');
  root.style.colorScheme = resolved;
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', THEME_COLORS[resolved]);
};

export const watchSystemTheme = () => {
  const media = window.matchMedia(SYSTEM_QUERY);
  const onChange = () => {
    if (preference === 'system') applyTheme();
  };
  media.addEventListener('change', onChange);
  // The OS or stored preference may have changed since the pre-paint script.
  preference = readSavedTheme();
  applyTheme();
  return () => media.removeEventListener('change', onChange);
};

interface TransitionOrigin {
  x: number;
  y: number;
}

export const setThemePreference = (
  next: ThemePreference,
  origin?: TransitionOrigin
) => {
  preference = next;
  try {
    if (next === 'system') {
      window.localStorage.removeItem(STORAGE_KEY);
    } else {
      window.localStorage.setItem(STORAGE_KEY, next);
    }
  } catch {
    // The in-memory preference still applies when storage is blocked.
  }

  if (
    transition ||
    !origin ||
    typeof document.startViewTransition !== 'function' ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    transition?.skipTransition();
    applyTheme();
    return;
  }

  const root = document.documentElement;
  const endRadius = Math.hypot(
    Math.max(origin.x, window.innerWidth - origin.x),
    Math.max(origin.y, window.innerHeight - origin.y)
  );
  root.style.setProperty('--theme-transition-x', `${origin.x}px`);
  root.style.setProperty('--theme-transition-y', `${origin.y}px`);
  root.style.setProperty('--theme-transition-r', `${endRadius}px`);
  root.classList.add('theme-transitioning');

  // Skipping still runs the update callback, so it must read the latest choice.
  transition = document.startViewTransition(applyTheme);
  void transition.ready.catch(() => {
    // A second toggle can skip the animation before the snapshot is ready.
  });
  void transition.finished.finally(() => {
    root.classList.remove('theme-transitioning');
    transition = undefined;
  });
};

export const toggleTheme = (origin?: TransitionOrigin) => {
  setThemePreference(resolveTheme() === 'dark' ? 'light' : 'dark', origin);
};
