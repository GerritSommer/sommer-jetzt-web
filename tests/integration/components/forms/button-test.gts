import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-ui/tests/helpers';
import { render } from '@ember/test-helpers';
import Button from '../../../../app/components/forms/button';

module('Integration | Component | forms/button', function (hooks) {
  setupRenderingTest(hooks);

  test('it renders', async function (assert) {
    // Set any properties with this.set('myProperty', 'value');
    // Handle any actions with this.set('myAction', function(val) { ... });

    await render(<template><Button /></template>);

    assert.dom().hasText('');

    // Template block usage:
    await render(
      <template>
        <Button>
          template block text
        </Button>
      </template>,
    );

    assert.dom().hasText('template block text');
  });
});
