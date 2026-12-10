import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-ui/tests/helpers';
import { render } from '@ember/test-helpers';
import Github from 'ember-ui/components/icons/github';

module('Integration | Component | icons/github', function (hooks) {
  setupRenderingTest(hooks);

  test('it renders', async function (assert) {
    // Updating values is achieved using autotracking, just like in app code. For example:
    // class State { @tracked myProperty = 0; }; const state = new State();
    // and update using state.myProperty = 1; await rerender();
    // Handle any actions with function myAction(val) { ... };

    await render(<template><Github /></template>);

    assert.dom().hasText('');

    // Template block usage:
    await render(<template>
      <Github>
        template block text
      </Github>
    </template>);

    assert.dom().hasText('template block text');
  });
});
