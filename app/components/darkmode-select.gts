import Component from '@glimmer/component';
import { service } from '@ember/service';
import { action } from '@ember/object';
import type ThemeService from '../services/theme';
import type { ThemePreference } from '../services/theme';
import { on } from '@ember/modifier';
import eq from 'ember-truth-helpers/helpers/eq';
import { fn } from '@ember/helper';
import IconsComputer from './icons/computer';
import IconsSun from './icons/sun';
import IconsMoon from './icons/moon';
import DropdownMenu from './dropdown/menu';

interface DarkmodeSelectSignature {
  Element: HTMLDivElement;
}

interface ThemeOption {
  value: ThemePreference;
  label: string;
  description: string;
}

/** Lets the user choose a light, dark, or system theme. */
export default class DarkmodeSelectComponent extends Component<DarkmodeSelectSignature> {
  @service declare theme: ThemeService;

  options: ThemeOption[] = [
    {
      value: 'system',
      label: 'System',
      description: 'Use your device preference',
    },
    {
      value: 'light',
      label: 'Light',
      description: 'Bright background with dark text',
    },
    {
      value: 'dark',
      label: 'Dark',
      description: 'Dim background with light text',
    },
  ];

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
  chooseTheme(value: ThemePreference, event: MouseEvent) {
    this.theme.setPreference(value);
    const button = event.currentTarget;
    if (button instanceof HTMLElement) {
      button.closest<HTMLElement>('[popover]')?.hidePopover();
    }
  }

  <template>
    <DropdownMenu
      class="is-text"
      @label="Change theme ({{this.triggerLabel}})"
      data-test-theme-trigger
    >
      <:label>
        {{#if (eq this.theme.preference "dark")}}
          <IconsMoon class="text-size-md" />
        {{else if (eq this.theme.preference "light")}}
          <IconsSun class="text-size-md" />
        {{else}}
          <IconsComputer class="text-size-md" />
        {{/if}}
      </:label>

      <:menu>
        <ul class="darkmode-select-menu" aria-label="Theme options">
          {{#each this.options as |option|}}
            <li>
              <button
                type="button"
                class="darkmode-select-option
                  {{if (eq this.theme.preference option.value) 'is-active'}}"
                aria-pressed={{if
                  (eq this.theme.preference option.value)
                  "true"
                  "false"
                }}
                data-test-theme-option={{option.value}}
                {{on "click" (fn this.chooseTheme option.value)}}
              >
                <span class="darkmode-select-option-icon">
                  {{#if (eq option.value "dark")}}
                    <IconsMoon class="text-size-md" />
                  {{else if (eq option.value "light")}}
                    <IconsSun class="text-size-md" />
                  {{else}}
                    <IconsComputer class="text-size-md" />
                  {{/if}}
                </span>
                <span class="darkmode-select-option-body">
                  <span class="darkmode-select-option-title">
                    {{option.label}}
                  </span>
                  <small>
                    {{option.description}}
                  </small>
                </span>
              </button>
            </li>
          {{/each}}
        </ul>
      </:menu>

    </DropdownMenu>
  </template>
}

declare module '@glint/environment-ember-loose/registry' {
  export default interface Registry {
    DarkmodeSelect: typeof DarkmodeSelectComponent;
  }
}
