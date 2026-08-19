import type ApplicationInstance from '@ember/application/instance';
import type { ThemePreference } from '../services/theme';
import { isThemePreference, THEME_STORAGE_KEY } from '../services/theme';

type AppliedTheme = 'light' | 'dark';

function readPreference(): ThemePreference {
  if (typeof window === 'undefined') {
    return 'system';
  }

  try {
    const cached = window.localStorage.getItem(THEME_STORAGE_KEY);

    if (isThemePreference(cached)) {
      return cached;
    }
  } catch {
    // Ignore storage errors (e.g. Safari private mode).
  }

  return 'system';
}

function resolveAppliedTheme(preference: ThemePreference): AppliedTheme {
  if (preference === 'system') {
    if (
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-color-scheme: dark)').matches
    ) {
      return 'dark';
    }

    return 'light';
  }

  return preference;
}

function setRootAttributes(applied: AppliedTheme, preference: ThemePreference) {
  if (typeof document === 'undefined') {
    return;
  }

  const root = document.documentElement;

  root.setAttribute('data-theme', applied);
  root.setAttribute('data-theme-preference', preference);
}

export function initialize(_appInstance: ApplicationInstance) {
  void _appInstance;
  const preference = readPreference();
  const applied = resolveAppliedTheme(preference);

  setRootAttributes(applied, preference);
}

export default {
  initialize,
};
