import Component from '@glimmer/component';
import { guidFor } from '@ember/object/internals';
import UiButton from 'ember-ui/components/ui/button';

export interface UiDropdownSignature {
  Args: {
    /** Visible label for the default trigger. Ignored with a custom trigger. */
    label?: string;
  };
  // Any blocks yielded by the component
  Blocks: {
    menu: [dropdownMenuID: string];
    trigger: [dropdownMenuID: string];
  };
  // The element to which `...attributes` is applied in the component template
  Element: null;
}

/** Native popover with a default or custom trigger and opt-in dismissal controls. */
export default class UiDropdown extends Component<UiDropdownSignature> {
  get dropdownMenuID() {
    return `dropdown-menu-${guidFor(this)}`;
  }

  <template>
    {{#if (has-block "trigger")}}
      {{yield this.dropdownMenuID to="trigger"}}
    {{else}}
      <UiButton popovertarget={{this.dropdownMenuID}}>
        {{@label}}
      </UiButton>
    {{/if}}
    <menu id={{this.dropdownMenuID}} popover class="dropdown-menu">
      <div class="dropdown-menu-content">
        {{yield this.dropdownMenuID to="menu"}}
      </div>
    </menu>
  </template>
}
