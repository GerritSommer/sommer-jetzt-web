import { module, skip } from 'qunit';
import { setupRenderingTest } from 'ember-ui/tests/helpers';
import { render } from '@ember/test-helpers';
import Right from '../../../../app/components/top-navigation/right';

module('Integration | Component | app/top-navigation/right', function (hooks) {
  setupRenderingTest(hooks);

  skip('it renders', async function (assert) {
    // Set any properties with this.set('myProperty', 'value');
    // Handle any actions with this.set('myAction', function(val) { ... });

    await render(<template><Right /></template>);

    assert.dom().hasText('');
  });
});
