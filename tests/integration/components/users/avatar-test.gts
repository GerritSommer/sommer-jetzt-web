import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-ui/tests/helpers';
import { render } from '@ember/test-helpers';
import Avatar from '../../../../app/components/users/avatar';

module('Integration | Component | users/avatar', function (hooks) {
  setupRenderingTest(hooks);

  test('it renders', async function (assert) {
    // Set any properties with this.set('myProperty', 'value');
    // Handle any actions with this.set('myAction', function(val) { ... });

    await render(<template><Avatar /></template>);

    assert.dom().hasText('');

    // Template block usage:
    await render(
      <template>
        <Avatar>
          template block text
        </Avatar>
      </template>,
    );

    assert.dom().hasText('template block text');
  });
});
