import { action } from '@ember/object';
import Component from '@glimmer/component';

export default class ModalComponent extends Component<ModalSignature> {
  @action
  closeModal() {
    this.args.closeModal;
  }
}

declare module '@glint/environment-ember-loose/registry' {
  export default interface Registry {
    Modal: typeof ModalComponent;
  }
}

export interface ModalSignature {
  Element: HTMLDialogElement;
  Blocks: {
    default: [ModalComponent['closeModal']];
  };
  Args: {
    closeModal: () => void;
    isModalOpen: boolean;
  };
}

// export interface UsersChangePasswordModalComponentSignature {
//   // We have a `<table>` as our root element
//   Element: HTMLDialogElement;
//   Args: {
//     isModalOpen: boolean;
//     closeModal: () => void;
//   };
//   // We accept two named blocks: a parameter-less `header` block
//   // and a `row` block which will be invoked with each item and
//   // its index sequentially.
//   Blocks: { default: [] };
// }
