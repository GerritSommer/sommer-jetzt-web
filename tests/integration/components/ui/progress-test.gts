import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-ui/tests/helpers';
import { render } from '@ember/test-helpers';
import Progress from '../../../../app/components/ui/progress';

module('Integration | Component | ui/progress', function (hooks) {
  setupRenderingTest(hooks);

  test('it renders', async function (assert) {
    await render(<template><Progress @progress={{50}} /></template>);

    assert.dom('[role="progressbar"]').hasAttribute('aria-valuenow', '50');
  });
});
