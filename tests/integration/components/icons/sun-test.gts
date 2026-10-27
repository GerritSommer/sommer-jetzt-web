import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-ui/tests/helpers';
import { render } from '@ember/test-helpers';
import Sun from 'ember-ui/components/icons/sun';

module('Integration | Component | icons/sun', function (hooks) {
  setupRenderingTest(hooks);

  test('it renders', async function (assert) {
    // Updating values is achieved using autotracking, just like in app code. For example:
    // class State { @tracked myProperty = 0; }; const state = new State();
    // and update using state.myProperty = 1; await rerender();
    // Handle any actions with function myAction(val) { ... };

    await render(<template><Sun /></template>);

    assert.dom().hasText('');

    // Template block usage:
    await render(<template>
      <Sun>
        template block text
      </Sun>
    </template>);

    assert.dom().hasText('template block text');
  });
});
