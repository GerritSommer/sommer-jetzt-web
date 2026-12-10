import { action } from '@ember/object';
import { service } from '@ember/service';
import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import Modal from '../modal';
import Input from '../forms/input';
import { on } from '@ember/modifier';
import type AccountService from '../../services/account';

/** Manages password validation, submission, and feedback in an account dialog. */
export default class UsersChangePasswordModalComponent extends Component<UsersChangePasswordModalComponentSignature> {
  @service declare account: AccountService;

  @tracked showModal = false;
  @tracked currentPassword = '';
  @tracked newPassword = '';
  @tracked confirmation = '';
  @tracked isSaving = false;
  @tracked errorMessage = '';
  @tracked successMessage = '';

  <template>
    <Modal
      @isModalOpen={{this.showModal}}
      @closeModal={{this.closeModal}}
      aria-labelledby="change-password-title"
      data-test-change-password-modal
      {{on "cancel" this.closeModal}}
    >
      <h2 id="change-password-title">Change password</h2>
      {{#if this.errorMessage}}
        <p role="alert" data-test-password-error>{{this.errorMessage}}</p>
      {{/if}}
      {{#if this.successMessage}}
        <p role="status" data-test-password-success>{{this.successMessage}}</p>
      {{/if}}
      <form {{on "submit" this.submit}} data-test-change-password-form>
        <fieldset disabled={{this.isSaving}}>
          <legend>Password details</legend>
          <label>
            Current password
            <Input
              @type="password"
              @value={{this.currentPassword}}
              name="current_password"
              autocomplete="current-password"
              required
              data-test-current-password
            />
          </label>
          <label>
            New password
            <Input
              @type="password"
              @value={{this.newPassword}}
              name="password"
              autocomplete="new-password"
              minlength="12"
              required
              aria-describedby="password-requirements"
              data-test-new-password
            />
          </label>
          <p id="password-requirements">Use at least 12 characters.</p>
          <label>
            Confirm new password
            <Input
              @type="password"
              @value={{this.confirmation}}
              name="password_confirmation"
              autocomplete="new-password"
              minlength="12"
              required
              data-test-password-confirmation
            />
          </label>
          <button type="submit" data-test-submit-password>
            {{#if this.isSaving}}Changing password…{{else}}Save password{{/if}}
          </button>
        </fieldset>
        <button
          type="button"
          disabled={{this.isSaving}}
          {{on "click" this.closeModal}}
          data-test-close-password
        >Close</button>
      </form>
    </Modal>
    {{yield this.openModal}}
  </template>

  @action
  openModal() {
    this.resetForm();
    this.showModal = true;
  }

  @action
  closeModal(event?: Event) {
    if (this.isSaving) {
      event?.preventDefault();
      return;
    }

    this.showModal = false;
    this.resetForm();
  }

  @action
  async submit(event: SubmitEvent) {
    event.preventDefault();
    if (this.isSaving) return;

    this.errorMessage = '';
    this.successMessage = '';

    if (!this.currentPassword || this.newPassword.length < 12) {
      this.errorMessage =
        'Enter your current password and a new password of at least 12 characters.';
      return;
    }
    if (this.newPassword !== this.confirmation) {
      this.errorMessage = 'The new passwords do not match.';
      return;
    }

    this.isSaving = true;
    try {
      await this.account.changePassword(this.currentPassword, this.newPassword);
      this.resetForm();
      this.successMessage =
        'Password changed. Your other sessions have been signed out.';
    } catch (error) {
      this.errorMessage =
        error instanceof Error
          ? error.message
          : 'Unable to change your password. Please try again.';
    } finally {
      this.isSaving = false;
    }
  }

  private resetForm() {
    this.currentPassword = '';
    this.newPassword = '';
    this.confirmation = '';
    this.errorMessage = '';
    this.successMessage = '';
  }
}

export interface UsersChangePasswordModalComponentSignature {
  Element: HTMLDialogElement;
  Blocks: { default: [() => void] };
}
