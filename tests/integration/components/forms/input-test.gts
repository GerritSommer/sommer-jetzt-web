import { module, skip } from 'qunit';
import { setupRenderingTest } from 'ember-ui/tests/helpers';
import { render } from '@ember/test-helpers';
/**
 * Skipping the test. The component only adds class names yet
 */
import Input from '../../../../app/components/forms/input';

module('Integration | Component | forms/input', function (hooks) {
  setupRenderingTest(hooks);

  skip('it renders', async function (assert) {
    // Set any properties with this.set('myProperty', 'value');
    // Handle any actions with this.set('myAction', function(val) { ... });

    await render(<template><Input @value="test-string" /></template>);

    assert.dom().hasText('');

    assert.dom().hasText('template block text');
  });
});
