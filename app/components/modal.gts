import { action } from '@ember/object';
import Component from '@glimmer/component';
import modalHelper from '../modifiers/modal-helper';

/** Native modal dialog controlled by the caller. */
export default class ModalComponent extends Component<ModalSignature> {
  <template>
    <dialog
      class="relative transform rounded-lg bg-white text-center shadow-xl transition-all max-w-screen-md"
      ...attributes
      {{modalHelper open=@isModalOpen}}
    >
      {{yield this.closeModal}}
    </dialog>
  </template>
  @action
  closeModal() {
    this.args.closeModal();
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
    /** Called when content invokes the yielded close action. */
    closeModal: () => void;
    /** Whether the dialog is shown as a modal. */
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
