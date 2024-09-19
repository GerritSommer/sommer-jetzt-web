import { module, skip } from 'qunit';
import { setupRenderingTest } from 'ember-ui/tests/helpers';
import { render } from '@ember/test-helpers';
import { hbs } from 'ember-cli-htmlbars';

module(
  'Integration | Component | users/change-password-modal',
  function (hooks) {
    setupRenderingTest(hooks);

    skip('it renders', async function (assert) {
      await render(hbs`
      <Users::ChangePasswordModal as |openPasswordChangeModal|>
        <button
          type="button"
          class="border rounded px-2 py-1 bg-slate-200"
          {{on "click" openPasswordChangeModal}}
        >
          Change password
        </button>
      </Users::ChangePasswordModal>
    `);

      assert.dom().hasText('template block text');
    });
  },
);
