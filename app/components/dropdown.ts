import Component from '@glimmer/component';
import type { BasicDropdownDefaultBlock } from 'ember-basic-dropdown/components/basic-dropdown';

interface Signature {
  Args: {
    placement?: string; // e.g. 'bottom-start'
    disabled?: boolean;
  };
  Blocks: {
    trigger?: [];
    'custom-trigger'?: [BasicDropdownDefaultBlock];
    content: [BasicDropdownDefaultBlock];
  };
}

export default class DropdownComponent extends Component<Signature> {}

declare module '@glint/environment-ember-loose/registry' {
  export default interface Registry {
    Dropdown: typeof DropdownComponent;
  }
}
