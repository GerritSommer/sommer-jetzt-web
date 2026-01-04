import Component from '@glimmer/component';
import { guidFor } from '@ember/object/internals';

interface DropdownSignature {
  Element: HTMLDivElement;
  Args: {
    label?: string;
  };
  Blocks: {
    default: [];
  };
}

export default class Dropdown extends Component<DropdownSignature> {
  menuId = `dropdown-menu-${guidFor(this)}`;
  anchorName = `--dropdown-anchor-${guidFor(this)}`;
}

declare module '@glint/environment-ember-loose/registry' {
  export default interface Registry {
    Dropdown: typeof Dropdown;
  }
}
