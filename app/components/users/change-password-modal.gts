import { action } from '@ember/object';
import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import Modal from '../modal';
import Input from '../forms/input';
import { on } from '@ember/modifier';

export default class UsersChangePasswordModalComponent extends Component<UsersChangePasswordModalComponentSignature> {
  <template>
    <Modal @isModalOpen={{this.showModal}} @closeModal={{this.toggleModal}}>
      <div class>
        <h3 class="text-base font-semibold leading-6 mb-5 min-w-48">
          Title
        </h3>
        <form>
          <label class="block">
            <span class="text-gray-700">
              Current password
              {{this.currentPassword}}
            </span>
            <Input @value={{this.currentPassword}} />
          </label>
        </form>
        <div class="mt-2">
          <p class="text-sm text-gray-500">
            <button type="button" {{on "click" this.toggleModal}}>
              Close
            </button>
          </p>
        </div>
      </div>
    </Modal>
    {{yield this.toggleModal}}
  </template>
  @tracked showModal: boolean = false;
  @tracked currentPassword: string = '';

  @action
  toggleModal() {
    this.showModal = !this.showModal;
  }
}

declare module '@glint/environment-ember-loose/registry' {
  export default interface Registry {
    UsersChangePasswordModal: typeof UsersChangePasswordModalComponent;
    'Users::ChangePasswordModal': typeof UsersChangePasswordModalComponent;
  }
}

export interface UsersChangePasswordModalComponentSignature {
  // We have a `<table>` as our root element
  Element: HTMLDialogElement;
  // We accept two named blocks: a parameter-less `header` block
  // and a `row` block which will be invoked with each item and
  // its index sequentially.
  Blocks: { default: [UsersChangePasswordModalComponent['toggleModal']] };
}
