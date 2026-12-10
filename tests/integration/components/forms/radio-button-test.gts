import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-ui/tests/helpers';
import { render } from '@ember/test-helpers';
import RadioButton from 'ember-ui/components/forms/radio-button';

module('Integration | Component | forms/radio-button', function (hooks) {
  setupRenderingTest(hooks);

  test('it renders', async function (assert) {
    // Updating values is achieved using autotracking, just like in app code. For example:
    // class State { @tracked myProperty = 0; }; const state = new State();
    // and update using state.myProperty = 1; await rerender();
    // Handle any actions with function myAction(val) { ... };

    await render(<template><RadioButton /></template>);

    assert.dom().hasText('');

    // Template block usage:
    await render(<template>
      <RadioButton>
        template block text
      </RadioButton>
    </template>);

    assert.dom().hasText('template block text');
  });
});
