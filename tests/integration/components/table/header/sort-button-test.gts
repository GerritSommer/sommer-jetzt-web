import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-ui/tests/helpers';
import { render } from '@ember/test-helpers';
import SortButton from '../../../../../app/components/table/header/sort-button';

module('Integration | Component | table/header/sort-button', function (hooks) {
  setupRenderingTest(hooks);

  test('it renders', async function (assert) {
    // Set any properties with this.set('myProperty', 'value');
    // Handle any actions with this.set('myAction', function(val) { ... });

    await render(<template><SortButton /></template>);

    assert.dom().hasText('');

    // Template block usage:
    await render(
      <template>
        <SortButton>
          template block text
        </SortButton>
      </template>,
    );

    assert.dom().hasText('template block text');
  });
});
