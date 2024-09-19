import templateOnlyComponent from '@ember/component/template-only';
import type { ComponentLike } from '@glint/template';
import type { BasicDropdownContentSignature } from 'ember-basic-dropdown/components/basic-dropdown-content';
import type { BasicDropdownTriggerSignature } from 'ember-basic-dropdown/components/basic-dropdown-trigger';

interface DropdownSignature {
  Element: HTMLElement;
  Blocks: {
    trigger: [ComponentLike<BasicDropdownTriggerSignature>];
    content: [ComponentLike<BasicDropdownContentSignature>];
  };
  Args: {
    label?: string | number;
  };
}

const Dropdown = templateOnlyComponent<DropdownSignature>();

export default Dropdown;

declare module '@glint/environment-ember-loose/registry' {
  export default interface Registry {
    Dropdown: typeof Dropdown;
  }
}
