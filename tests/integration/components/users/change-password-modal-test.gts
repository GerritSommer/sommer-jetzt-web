import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-ui/tests/helpers';
import { render, click, fillIn, triggerEvent } from '@ember/test-helpers';
import Service from '@ember/service';
import ChangePasswordModal from '../../../../app/components/users/change-password-modal';
import { on } from '@ember/modifier';

class AccountStub extends Service {
  calls: string[][] = [];
  errorMessage = '';

  changePassword(current: string, password: string): Promise<void> {
    this.calls.push([current, password]);
    return this.errorMessage
      ? Promise.reject(new Error(this.errorMessage))
      : Promise.resolve();
  }
}

module(
  'Integration | Component | users/change-password-modal',
  function (hooks) {
    setupRenderingTest(hooks);

    hooks.beforeEach(function () {
      this.owner.register('service:account', AccountStub);
    });

    test('masks passwords, submits matching credentials, and clears them after success', async function (assert) {
      await render(
        <template>
          <ChangePasswordModal as |open|>
            <button
              type="button"
              data-test-open-password
              {{on "click" open}}
            >Change password</button>
          </ChangePasswordModal>
        </template>,
      );
      await click('[data-test-open-password]');
      assert
        .dom('[data-test-current-password]')
        .hasAttribute('type', 'password');
      assert.dom('[data-test-new-password]').hasAttribute('type', 'password');
      assert
        .dom('[data-test-password-confirmation]')
        .hasAttribute('type', 'password');
      await fillIn('[data-test-current-password]', 'my-current-password');
      await fillIn('[data-test-new-password]', 'a-new-strong-password');
      await fillIn(
        '[data-test-password-confirmation]',
        'a-new-strong-password',
      );
      assert
        .dom('[data-test-change-password-modal]')
        .doesNotIncludeText('my-current-password');
      await click('[data-test-submit-password]');
      const service = this.owner.lookup(
        'service:account',
      ) as unknown as AccountStub;
      assert.deepEqual(service.calls, [
        ['my-current-password', 'a-new-strong-password'],
      ]);
      assert
        .dom('[data-test-password-success]')
        .includesText('Password changed');
      assert.dom('[data-test-current-password]').hasValue('');
      assert.dom('[data-test-new-password]').hasValue('');
      assert.dom('[data-test-password-confirmation]').hasValue('');
    });

    test('rejects mismatches before making a request', async function (assert) {
      await render(
        <template>
          <ChangePasswordModal as |open|>
            <button
              type="button"
              data-test-open-password
              {{on "click" open}}
            >Change password</button>
          </ChangePasswordModal>
        </template>,
      );
      await click('[data-test-open-password]');
      await fillIn('[data-test-current-password]', 'my-current-password');
      await fillIn('[data-test-new-password]', 'a-new-strong-password');
      await fillIn('[data-test-password-confirmation]', 'a-different-password');
      await click('[data-test-submit-password]');
      assert
        .dom('[data-test-password-error]')
        .hasText('The new passwords do not match.');
      const service = this.owner.lookup(
        'service:account',
      ) as unknown as AccountStub;
      assert.strictEqual(service.calls.length, 0);
    });

    test('shows server errors and clears secrets when closed', async function (assert) {
      await render(
        <template>
          <ChangePasswordModal as |open|>
            <button
              type="button"
              data-test-open-password
              {{on "click" open}}
            >Change password</button>
          </ChangePasswordModal>
        </template>,
      );
      const service = this.owner.lookup(
        'service:account',
      ) as unknown as AccountStub;
      service.errorMessage = 'Current password is incorrect';
      await click('[data-test-open-password]');
      await fillIn('[data-test-current-password]', 'wrong-password');
      await fillIn('[data-test-new-password]', 'a-new-strong-password');
      await fillIn(
        '[data-test-password-confirmation]',
        'a-new-strong-password',
      );
      await click('[data-test-submit-password]');
      assert
        .dom('[data-test-password-error]')
        .hasText('Current password is incorrect');
      assert.dom('[data-test-submit-password]').isNotDisabled();
      await click('[data-test-close-password]');
      await click('[data-test-open-password]');
      assert.dom('[data-test-current-password]').hasValue('');
      assert.dom('[data-test-new-password]').hasValue('');
      assert.dom('[data-test-password-error]').doesNotExist();
      await fillIn('[data-test-current-password]', 'discard-this-secret');
      await triggerEvent('[data-test-change-password-modal]', 'cancel');
      assert
        .dom('[data-test-change-password-modal]')
        .doesNotHaveAttribute('open');
      assert.dom('[data-test-current-password]').hasValue('');
    });
  },
);
