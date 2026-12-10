import Component from '@glimmer/component';
import { uniqueId } from '@ember/helper';
import { cached } from '@glimmer/tracking';

export interface DropdownMenuSignature {
  Args: {
    /** Accessible name for the default trigger and fallback visible label. */
    label?: string;
    /** Requested placement, such as `bottom-start`. Currently unused. */
    placement?: string;
    /** Requested disabled state. Currently unused. */
    disabled?: boolean;
  };
  Blocks: {
    customTrigger?: [triggerId: string, popoverId: string];
    label: [];
    menu: [];
  };
  Element: HTMLButtonElement;
}

/** Native popover that supports a custom trigger or an icon with an accessible label. */
export default class DropdownMenuComponent extends Component<DropdownMenuSignature> {
  @cached
  get triggerId() {
    return uniqueId();
  }

  @cached
  get popoverId() {
    return uniqueId();
  }

  <template>
    {{#if (has-block "customTrigger")}}
      {{yield this.triggerId this.popoverId to="customTrigger"}}
    {{else}}
      <button
        type="button"
        id={{this.triggerId}}
        popovertarget={{this.popoverId}}
        class="dropdown-menu-button button"
        aria-label={{@label}}
        data-test-dropdown-menu-trigger
        ...attributes
      >
        {{#if (has-block "label")}}
          {{yield to="label"}}
        {{else}}
          {{@label}}
        {{/if}}
      </button>
    {{/if}}
    <div
      id={{this.popoverId}}
      popover=""
      class="dropdown-menu-content"
      data-test-dropdown-menu-content
    >
      {{yield to="menu"}}
    </div>
  </template>
}
