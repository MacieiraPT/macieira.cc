import { browser } from '$app/env';

export type ThemeMode = 'dark' | 'light';
export type PixelMode = '16bit' | '8bit';

const THEME_STORAGE_KEY = 'theme:v2';
const LEGACY_THEME_KEY = 'theme:v1';

/** Mirrors --bg in tokens.css and the theme-color metas in app.html */
const THEME_COLORS: Record<ThemeMode, string> = { dark: '#08080a', light: '#f4f3ee' };

let currentTheme = $state<ThemeMode>('dark');
let currentMode = $state<PixelMode>('16bit');
let toastText = $state('');
let toastVisible = $state(false);
let toastTimer: ReturnType<typeof setTimeout> | undefined;

function readSavedTheme(): ThemeMode | null {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
    const legacy = window.localStorage.getItem(LEGACY_THEME_KEY);
    if (legacy === 'mac1bit') return 'light';
    if (legacy === 'orchard' || legacy === 'dmg' || legacy === 'amber') return 'dark';
  } catch {
    /* private browsing */
  }
  return null;
}

function applyDocumentTheme(mode: ThemeMode, explicit: boolean): void {
  if (!browser) return;
  const root = document.documentElement;
  if (explicit) {
    root.dataset.theme = mode;
  } else {
    delete root.dataset.theme;
  }
  root.style.colorScheme = mode;

  for (const meta of document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')) {
    const systemMode: ThemeMode = meta.media.includes('light') ? 'light' : 'dark';
    meta.content = THEME_COLORS[explicit ? mode : systemMode];
  }
}

export const workbench = {
  get theme(): ThemeMode {
    return currentTheme;
  },
  get paletteIndex(): 0 | 1 {
    return currentTheme === 'light' ? 1 : 0;
  },
  get mode(): PixelMode {
    return currentMode;
  },
  get toastText(): string {
    return toastText;
  },
  get toastVisible(): boolean {
    return toastVisible;
  },
  showToast(msg: string): void {
    toastText = msg;
    toastVisible = true;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastVisible = false;
    }, 2200);
  },
  clearToastTimer(): void {
    clearTimeout(toastTimer);
  },
  syncFromClient(): () => void {
    if (!browser) return () => {};

    const mq = window.matchMedia('(prefers-color-scheme: light)');
    const saved = readSavedTheme();

    if (saved) {
      currentTheme = saved;
      applyDocumentTheme(saved, true);
    } else {
      currentTheme = mq.matches ? 'light' : 'dark';
      applyDocumentTheme(currentTheme, false);
    }

    const onSystemChange = (e: MediaQueryListEvent) => {
      if (readSavedTheme()) return;
      currentTheme = e.matches ? 'light' : 'dark';
      applyDocumentTheme(currentTheme, false);
    };

    mq.addEventListener('change', onSystemChange);
    return () => {
      mq.removeEventListener('change', onSystemChange);
    };
  },
  setTheme(next: ThemeMode): void {
    currentTheme = next;
    applyDocumentTheme(next, true);
    if (browser) {
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        /* non-fatal */
      }
    }
  },
  toggleTheme(): ThemeMode {
    const next: ThemeMode = currentTheme === 'dark' ? 'light' : 'dark';
    this.setTheme(next);
    return next;
  },
  setMode(next: PixelMode): void {
    currentMode = next;
  },
};
