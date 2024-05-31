import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-ui/tests/helpers';
import { render } from '@ember/test-helpers';
import { hbs } from 'ember-cli-htmlbars';

module('Integration | Component | typography/h2', function (hooks) {
  setupRenderingTest(hooks);

  test('it renders', async function (assert) {
    // Set any properties with this.set('myProperty', 'value');
    // Handle any actions with this.set('myAction', function(val) { ... });

    await render(hbs`<Typography::H2 />`);

    assert.dom().hasText('');

    // Template block usage:
    await render(hbs`
      <Typography::H2>
        template block text
      </Typography::H2>
    `);

    assert.dom().hasText('template block text');
  });
});
