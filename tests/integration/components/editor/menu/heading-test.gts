import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-ui/tests/helpers';
import { render } from '@ember/test-helpers';
import Heading from '../../../../../app/components/editor/menu/heading';

module('Integration | Component | editor/menu/heading', function (hooks) {
  setupRenderingTest(hooks);

  test('it renders', async function (assert) {
    // Set any properties with this.set('myProperty', 'value');
    // Handle any actions with this.set('myAction', function(val) { ... });

    await render(<template><Heading /></template>);

    assert.dom().hasText('');

    // Template block usage:
    await render(
      <template>
        <Heading>
          template block text
        </Heading>
      </template>,
    );

    assert.dom().hasText('template block text');
  });
});
