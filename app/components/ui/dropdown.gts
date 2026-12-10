import Component from '@glimmer/component';
import { guidFor } from '@ember/object/internals';
import UiButton from 'ember-ui/components/ui/button';
import { action } from '@ember/object';
import { on } from '@ember/modifier';

export interface UiDropdownSignature {
  Args: {
    /** Visible label for the default trigger. Ignored with a custom trigger. */
    label?: string;
  };
  // Any blocks yielded by the component
  Blocks: {
    menu: [];
    trigger: [dropdownMenuID: string];
  };
  // The element to which `...attributes` is applied in the component template
  Element: null;
}

export default class UiDropdown extends Component<UiDropdownSignature> {
  get dropdownMenuID() {
    return `dropdown-menu-${guidFor(this)}`;
  }

  @action
  closeMenu(event: MouseEvent & { currentTarget: HTMLElement }) {
    event.currentTarget.hidePopover();
  }

  <template>
    {{#if (has-block "trigger")}}
      {{yield this.dropdownMenuID to="trigger"}}
    {{else}}
      <UiButton popovertarget={{this.dropdownMenuID}}>
        {{@label}}
      </UiButton>
    {{/if}}
    <menu
      id={{this.dropdownMenuID}}
      popover
      class="dropdown-menu"
      {{on "click" this.closeMenu}}
    >
      <div class="dropdown-menu-content">
        {{yield to="menu"}}
      </div>
    </menu>
  </template>
}
