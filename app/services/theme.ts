import Service from '@ember/service';
import { registerDestructor } from '@ember/destroyable';
import { tracked } from '@glimmer/tracking';

export type ThemePreference = 'light' | 'dark' | 'system';
type AppliedTheme = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'sommer-jetzt.theme-preference';

export function isThemePreference(value: unknown): value is ThemePreference {
  return value === 'light' || value === 'dark' || value === 'system';
}

export default class ThemeService extends Service {
  @tracked preference: ThemePreference = 'system';
  @tracked appliedTheme: AppliedTheme = 'light';

  private mediaQuery?: MediaQueryList;
  private boundMediaChange?: (event: MediaQueryListEvent) => void;

  private readonly setup = this.initialize();

  setPreference(next: ThemePreference) {
    if (this.preference === next) {
      return;
    }

    this.preference = next;
    this.persistPreference(next);
    this.applyPreference();
  }

  private applyPreference() {
    if (this.preference === 'system') {
      this.applyTheme(this.currentSystemTheme());
    } else {
      this.applyTheme(this.preference);
    }
  }

  private applyTheme(theme: AppliedTheme) {
    this.appliedTheme = theme;

    if (typeof document === 'undefined') {
      return;
    }

    const root = document.documentElement;

    root.setAttribute('data-theme', theme);
    root.setAttribute('data-theme-preference', this.preference);
  }

  private currentSystemTheme(): AppliedTheme {
    return this.mediaQuery?.matches ? 'dark' : 'light';
  }

  private setupMediaQuery() {
    if (
      typeof window === 'undefined' ||
      typeof window.matchMedia !== 'function'
    ) {
      return;
    }

    this.mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    this.boundMediaChange = (event: MediaQueryListEvent) => {
      if (this.preference === 'system') {
        this.applyTheme(event.matches ? 'dark' : 'light');
      }
    };

    if (typeof this.mediaQuery.addEventListener === 'function') {
      this.mediaQuery.addEventListener('change', this.boundMediaChange);
    } else if (typeof this.mediaQuery.addListener === 'function') {
      this.mediaQuery.addListener(this.boundMediaChange);
    }
  }

  private readStoredPreference(): ThemePreference | null {
    if (typeof window === 'undefined') {
      return null;
    }

    try {
      const cached = window.localStorage.getItem(THEME_STORAGE_KEY);
      return isThemePreference(cached) ? cached : null;
    } catch {
      return null;
    }
  }

  private persistPreference(value: ThemePreference) {
    if (typeof window === 'undefined') {
      return;
    }

    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, value);
    } catch {
      return;
    }
  }

  private initialize() {
    registerDestructor(this, () => this.teardownMediaQuery());
    this.setupMediaQuery();
    const storedPreference = this.readStoredPreference();

    if (storedPreference) {
      this.preference = storedPreference;
    }

    this.applyPreference();
  }

  private teardownMediaQuery() {
    if (this.mediaQuery && this.boundMediaChange) {
      if (typeof this.mediaQuery.removeEventListener === 'function') {
        this.mediaQuery.removeEventListener('change', this.boundMediaChange);
      } else if (typeof this.mediaQuery.removeListener === 'function') {
        this.mediaQuery.removeListener(this.boundMediaChange);
      }
    }
  }
}

declare module '@ember/service' {
  interface Registry {
    theme: ThemeService;
  }
}
