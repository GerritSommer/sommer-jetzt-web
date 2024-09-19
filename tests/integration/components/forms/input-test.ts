import { module, skip } from 'qunit';
import { setupRenderingTest } from 'ember-ui/tests/helpers';
import { render } from '@ember/test-helpers';
import { hbs } from 'ember-cli-htmlbars';

/**
 * Skipping the test. The component only adds class names yet
 */
module('Integration | Component | forms/input', function (hooks) {
  setupRenderingTest(hooks);

  skip('it renders', async function (assert) {
    // Set any properties with this.set('myProperty', 'value');
    // Handle any actions with this.set('myAction', function(val) { ... });

    await render(hbs`<Forms::Input @value="test-string" />`);

    assert.dom().hasText('');

    assert.dom().hasText('template block text');
  });
});
