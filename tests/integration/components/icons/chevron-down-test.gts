import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-ui/tests/helpers';
import { render } from '@ember/test-helpers';
import ChevronDown from 'ember-ui/components/icons/chevron-down';

module('Integration | Component | icons/chevron-down', function (hooks) {
  setupRenderingTest(hooks);

  test('it renders', async function (assert) {
    // Updating values is achieved using autotracking, just like in app code. For example:
    // class State { @tracked myProperty = 0; }; const state = new State();
    // and update using state.myProperty = 1; await rerender();
    // Handle any actions with function myAction(val) { ... };

    await render(<template><ChevronDown /></template>);

    assert.dom().hasText('');

    // Template block usage:
    await render(<template>
      <ChevronDown>
        template block text
      </ChevronDown>
    </template>);

    assert.dom().hasText('template block text');
  });
});
