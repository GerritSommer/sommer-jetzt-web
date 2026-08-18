import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-ui/tests/helpers';
import { render } from '@ember/test-helpers';
import TextColor from '../../../../../app/components/editor/menu/text-color';

module('Integration | Component | editor/menu/text-color', function (hooks) {
  setupRenderingTest(hooks);

  test('it renders', async function (assert) {
    // Set any properties with this.set('myProperty', 'value');
    // Handle any actions with this.set('myAction', function(val) { ... });

    await render(<template><TextColor /></template>);

    assert.dom().hasText('');

    // Template block usage:
    await render(
      <template>
        <TextColor>
          template block text
        </TextColor>
      </template>,
    );

    assert.dom().hasText('template block text');
  });
});
