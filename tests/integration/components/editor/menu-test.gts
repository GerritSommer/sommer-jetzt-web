import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-ui/tests/helpers';
import { render } from '@ember/test-helpers';
import Menu from '../../../../app/components/editor/menu';

module('Integration | Component | editor/menu', function (hooks) {
  setupRenderingTest(hooks);

  test('it renders', async function (assert) {
    // Set any properties with this.set('myProperty', 'value');
    // Handle any actions with this.set('myAction', function(val) { ... });

    await render(<template><Menu /></template>);

    assert.dom().hasText('');

    // Template block usage:
    await render(
      <template>
        <Menu>
          template block text
        </Menu>
      </template>,
    );

    assert.dom().hasText('template block text');
  });
});
