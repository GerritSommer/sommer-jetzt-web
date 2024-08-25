import { action } from '@ember/object';
import Component from '@glimmer/component';

interface Args {
  toggleModal: () => void;
}

export default class ModalComponent extends Component<Args> {
  @action
  closeModal() {
    this.args.toggleModal;
  }
}
