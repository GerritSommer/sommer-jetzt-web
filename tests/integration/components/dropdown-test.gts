import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-ui/tests/helpers';
import { render } from '@ember/test-helpers';
import Dropdown from '../../../app/components/dropdown';

module('Integration | Component | dropdown', function (hooks) {
  setupRenderingTest(hooks);

  test('it renders', async function (assert) {
    // Set any properties with this.set('myProperty', 'value');
    // Handle any actions with this.set('myAction', function(val) { ... });

    await render(<template><Dropdown /></template>);

    assert.dom().hasText('');

    // Template block usage:
    await render(
      <template>
        <Dropdown>
          template block text
        </Dropdown>
      </template>,
    );

    assert.dom().hasText('template block text');
  });
});
