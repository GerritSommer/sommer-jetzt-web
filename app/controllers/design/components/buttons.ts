import Controller from '@ember/controller';
import { action } from '@ember/object';
import { tracked } from 'tracked-built-ins';

export default class DesignComponentsButtonsController extends Controller {
  @tracked isLoading: boolean = false;
  @tracked isDisabled: boolean = false;

  get isCleared() {
    return !this.isLoading && !this.isDisabled;
  }

  @action setDisabled(event) {
    if (this.isDisabled) {
      this.isDisabled = false;
    } else {
      this.isDisabled = true;
      this.isLoading = false;
    }
  }

  @action setLoading(event) {
    if (this.isLoading) {
      this.isLoading = false;
    } else {
      this.isLoading = true;
      this.isDisabled = false;
    }
  }

  @action clear() {
    this.isDisabled = false;
    this.isLoading = false;
  }
}
