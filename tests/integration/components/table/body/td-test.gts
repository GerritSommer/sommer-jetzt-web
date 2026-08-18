import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-ui/tests/helpers';
import { render } from '@ember/test-helpers';
import Td from '../../../../../app/components/table/body/td';

module('Integration | Component | table/body/td', function (hooks) {
  setupRenderingTest(hooks);

  test('it renders block content', async function (assert) {
    await render(
      <template>
        <Td>
          template block text
        </Td>
      </template>,
    );

    assert.dom().hasText('template block text');
  });
});
