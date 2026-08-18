import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-ui/tests/helpers';
import { render } from '@ember/test-helpers';
import Upload from '../../../../app/components/files/upload';

module('Integration | Component | files/upload', function (hooks) {
  setupRenderingTest(hooks);

  test('it renders', async function (assert) {
    // Set any properties with this.set('myProperty', 'value');
    // Handle any actions with this.set('myAction', function(val) { ... });

    await render(<template><Upload /></template>);

    assert.dom().hasText('');

    // Template block usage:
    await render(
      <template>
        <Upload>
          template block text
        </Upload>
      </template>,
    );

    assert.dom().hasText('template block text');
  });
});
