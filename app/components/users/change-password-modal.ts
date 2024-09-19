import { action } from '@ember/object';
import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

export default class UsersChangePasswordModalComponent extends Component<UsersChangePasswordModalComponentSignature> {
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
