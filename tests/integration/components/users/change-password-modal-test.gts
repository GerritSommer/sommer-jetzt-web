import { module, skip } from 'qunit';
import { setupRenderingTest } from 'ember-ui/tests/helpers';
import { render } from '@ember/test-helpers';
import ChangePasswordModal from '../../../../app/components/users/change-password-modal';
import { on } from '@ember/modifier';

module(
  'Integration | Component | users/change-password-modal',
  function (hooks) {
    setupRenderingTest(hooks);

    skip('it renders', async function (assert) {
      await render(
        <template>
          <ChangePasswordModal as |openPasswordChangeModal|>
            <button
              type="button"
              class="border rounded px-2 py-1 bg-slate-200"
              {{on "click" openPasswordChangeModal}}
            >
              Change password
            </button>
          </ChangePasswordModal>
        </template>,
      );

      assert.dom().hasText('template block text');
    });
  },
);
