import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-ui/tests/helpers';
import { render } from '@ember/test-helpers';
import Link from '../../../app/components/link';

module('Integration | Component | link', function (hooks) {
  setupRenderingTest(hooks);

  test('it renders', async function (assert) {
    // Set any properties with this.set('myProperty', 'value');
    // Handle any actions with this.set('myAction', function(val) { ... });

    await render(<template><Link /></template>);

    assert.dom().hasText('');

    // Template block usage:
    await render(
      <template>
        <Link>
          template block text
        </Link>
      </template>,
    );

    assert.dom().hasText('template block text');
  });
});
