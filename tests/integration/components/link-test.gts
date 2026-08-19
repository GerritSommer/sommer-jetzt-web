import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-ui/tests/helpers';
import { render } from '@ember/test-helpers';
import Link from '../../../app/components/link';

module('Integration | Component | link', function (hooks) {
  setupRenderingTest(hooks);

  test('it renders', async function (assert) {
    await render(
      <template>
        <Link @route="index">
          template block text
        </Link>
      </template>,
    );

    assert.dom().hasText('template block text');
  });
});
