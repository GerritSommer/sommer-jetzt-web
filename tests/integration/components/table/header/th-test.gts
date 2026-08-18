import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-ui/tests/helpers';
import { render } from '@ember/test-helpers';
import Th from '../../../../../app/components/table/header/th';

module('Integration | Component | table/header/th', function (hooks) {
  setupRenderingTest(hooks);

  test('it renders block content', async function (assert) {
    await render(
      <template>
        <Th>
          template block text
        </Th>
      </template>,
    );

    assert.dom().hasText('template block text');
  });
});
