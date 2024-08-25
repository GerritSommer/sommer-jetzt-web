import { action } from '@ember/object';
import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

export default class UsersChangePasswordModalComponent extends Component {
  @tracked showModal: boolean = false;
  @tracked currentPassword: string = '';

  @action
  toggleModal() {
    this.showModal = !this.showModal;
  }
}
