import Component from '@glimmer/component';
import { service } from '@ember/service';
import { action } from '@ember/object';
import type ThemeService from '../services/theme';
import type { ThemePreference } from '../services/theme';

interface DarkmodeSelectSignature {
  Element: HTMLDivElement;
}

interface ThemeOption {
  value: ThemePreference;
  icon: string;
  label: string;
  description: string;
}

export default class DarkmodeSelectComponent extends Component<DarkmodeSelectSignature> {
  @service declare theme: ThemeService;

  options: ThemeOption[] = [
    {
      value: 'system',
      icon: 'theme-auto',
      label: 'System',
      description: 'Use your device preference',
    },
    {
      value: 'light',
      icon: 'theme-light',
      label: 'Light',
      description: 'Bright background with dark text',
    },
    {
      value: 'dark',
      icon: 'theme-dark',
      label: 'Dark',
      description: 'Dim background with light text',
    },
  ];

  get triggerIcon() {
    if (this.theme.preference === 'system') {
      return 'theme-auto';
    }

    return this.theme.preference === 'dark' ? 'theme-dark' : 'theme-light';
  }

  get triggerLabel() {
    switch (this.theme.preference) {
      case 'dark':
        return 'Dark mode';
      case 'light':
        return 'Light mode';
      default:
        return 'System default';
    }
  }

  @action
  chooseTheme(value: ThemePreference) {
    this.theme.setPreference(value);
  }
}

declare module '@glint/environment-ember-loose/registry' {
  export default interface Registry {
    DarkmodeSelect: typeof DarkmodeSelectComponent;
  }
}
