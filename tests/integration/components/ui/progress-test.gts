import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-ui/tests/helpers';
import { render } from '@ember/test-helpers';
import Progress from '../../../../app/components/ui/progress';

module('Integration | Component | ui/progress', function (hooks) {
  setupRenderingTest(hooks);

  test('it renders', async function (assert) {
    // Set any properties with this.set('myProperty', 'value');
    // Handle any actions with this.set('myAction', function(val) { ... });

    await render(<template><Progress /></template>);

    assert.dom().hasText('');

    // Template block usage:
    await render(
      <template>
        <Progress>
          template block text
        </Progress>
      </template>,
    );

    assert.dom().hasText('template block text');
  });
});
