import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-ui/tests/helpers';
import { render } from '@ember/test-helpers';
import File from '../../../../../app/components/files/upload/file';

module('Integration | Component | files/upload/file', function (hooks) {
  setupRenderingTest(hooks);

  test('it renders', async function (assert) {
    // Set any properties with this.set('myProperty', 'value');
    // Handle any actions with this.set('myAction', function(val) { ... });

    await render(<template><File /></template>);

    assert.dom().hasText('');

    // Template block usage:
    await render(
      <template>
        <File>
          template block text
        </File>
      </template>,
    );

    assert.dom().hasText('template block text');
  });
});
