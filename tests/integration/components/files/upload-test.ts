import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-ui/tests/helpers';
import { render } from '@ember/test-helpers';
import { hbs } from 'ember-cli-htmlbars';

module('Integration | Component | files/upload', function (hooks) {
  setupRenderingTest(hooks);

  test('it renders', async function (assert) {
    // Set any properties with this.set('myProperty', 'value');
    // Handle any actions with this.set('myAction', function(val) { ... });

    await render(hbs`<Files::Upload />`);

    assert.dom().hasText('');

    // Template block usage:
    await render(hbs`
      <Files::Upload>
        template block text
      </Files::Upload>
    `);

    assert.dom().hasText('template block text');
  });
});
