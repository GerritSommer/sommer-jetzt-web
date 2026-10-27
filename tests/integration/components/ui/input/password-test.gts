import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-ui/tests/helpers';
import { render } from '@ember/test-helpers';
import Password from 'ember-ui/components/ui/input/password';

module('Integration | Component | ui/input/password', function (hooks) {
  setupRenderingTest(hooks);

  test('it renders', async function (assert) {
    // Updating values is achieved using autotracking, just like in app code. For example:
    // class State { @tracked myProperty = 0; }; const state = new State();
    // and update using state.myProperty = 1; await rerender();
    // Handle any actions with function myAction(val) { ... };

    await render(<template><Password /></template>);

    assert.dom().hasText('');

    // Template block usage:
    await render(<template>
      <Password>
        template block text
      </Password>
    </template>);

    assert.dom().hasText('template block text');
  });
});
