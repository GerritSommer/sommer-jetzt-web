import Component from '@glimmer/component';
import { service } from '@ember/service';
import { action } from '@ember/object';
import type ThemeService from '../services/theme';
import type { ThemePreference } from '../services/theme';
import { on } from '@ember/modifier';
import eq from 'ember-truth-helpers/helpers/eq';
import { fn } from '@ember/helper';
import and from 'ember-truth-helpers/helpers/and';
import UiDropdown from 'ember-ui/components/ui/dropdown';
import IconsComputer from './icons/computer';
import IconsSun from './icons/sun';
import IconsMoon from './icons/moon';

interface DarkmodeSelectSignature {
  Element: HTMLDivElement;
}

interface ThemeOption {
  value: ThemePreference;
  label: string;
  description: string;
}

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
    console.log(value);
    this.theme.setPreference(value);
  }

  <template>
    <UiDropdown>
      <:trigger as |id|>
        <button
          type="button"
          class="darkmode-select-trigger"
          popovertarget={{id}}
          aria-label="Change theme ({{this.triggerLabel}})"
        >
          {{#if (eq this.theme.preference "dark")}}
            <IconsMoon class="text-md" />
          {{else if (eq this.theme.preference "light")}}
            <IconsSun class="text-md" />
          {{else}}
            <IconsComputer class="text-md" />
          {{/if}}
        </button>
      </:trigger>
      <:menu>
        <ul class="darkmode-select-menu" aria-label="Theme options">
          {{#each this.options as |option|}}
            <li>
              <button
                type="button"
                class="darkmode-select-option
                  {{if (eq this.theme.preference option.value) 'is-active'}}"
                aria-pressed={{eq this.theme.preference option.value}}
                {{on "click" (fn this.chooseTheme option.value)}}
              >
                <span class="darkmode-select-option-icon">
                  {{#if (eq option.value "dark")}}
                    <IconsMoon class="text-md" />
                  {{else if (eq option.value "light")}}
                    <IconsSun class="text-md" />
                  {{else}}
                    <IconsComputer class="text-md" />
                  {{/if}}
                </span>
                <span class="darkmode-select-option-body">
                  <span class="darkmode-select-option-title">
                    {{option.label}}
                  </span>
                  <small>
                    {{option.description}}
                    {{!-- {{#if
                      (and
                        (eq option.value "system")
                        (eq this.theme.preference option.value)
                      )
                    }}
                      {{#if (eq this.theme.appliedTheme "dark")}}
                        Dark mode
                      {{else}}
                        Light mode
                      {{/if}}
                    {{/if}} --}}
                  </small>
                </span>
              </button>
            </li>
          {{/each}}
        </ul>
      </:menu>
    </UiDropdown>
    {{!-- <Dropdown @placement="bottom-end">
      <:customTrigger as |dropdown|>
        <button
          type="button"
          class="darkmode-select-trigger"
          data-ebd-id="{{dropdown.uniqueId}}-trigger"
          {{on "click" dropdown.actions.toggle}}
          aria-label="Change theme ({{this.triggerLabel}})"
        >
        </button>
      </:customTrigger>
      <:content as |DropdownContent dropdown|>
        <DropdownContent>
          <ul class="darkmode-select-menu" aria-label="Theme options">
            {{#each this.options as |option|}}
              <li>
                <button
                  type="button"
                  class="darkmode-select-option
                    {{if (eq this.theme.preference option.value) 'is-active'}}"
                  aria-pressed={{eq this.theme.preference option.value}}
                  {{on "click" (fn this.chooseTheme option.value)}}
                  {{on "click" dropdown.actions.toggle}}
                >
                  <span class="darkmode-select-option-icon">
                  </span>
                  <span class="darkmode-select-option-body">
                    <span class="darkmode-select-option-title">
                      {{option.label}}
                    </span>
                    <small>
                      {{option.description}}
                      {{#if
                        (and
                          (eq option.value "system")
                          (eq this.theme.preference option.value)
                        )
                      }}
                        {{#if (eq this.theme.appliedTheme "dark")}}
                          Dark mode
                        {{else}}
                          Light mode
                        {{/if}}
                      {{/if}}
                    </small>
                  </span>
                </button>
              </li>
            {{/each}}
          </ul>
        </DropdownContent>
      </:content>
    </Dropdown> --}}
  </template>
}

declare module '@glint/environment-ember-loose/registry' {
  export default interface Registry {
    DarkmodeSelect: typeof DarkmodeSelectComponent;
  }
}
