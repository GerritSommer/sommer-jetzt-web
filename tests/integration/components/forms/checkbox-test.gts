import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-ui/tests/helpers';
import { render } from '@ember/test-helpers';
import Checkbox from '../../../../app/components/forms/checkbox';

module('Integration | Component | forms/checkbox', function (hooks) {
  setupRenderingTest(hooks);

  test('it renders', async function (assert) {
    // Set any properties with this.set('myProperty', 'value');
    // Handle any actions with this.set('myAction', function(val) { ... });

    await render(<template><Checkbox /></template>);

    assert.dom().hasText('');

    // Template block usage:
    await render(
      <template>
        <Checkbox>
          template block text
        </Checkbox>
      </template>,
    );

    assert.dom().hasText('template block text');
  });
});
